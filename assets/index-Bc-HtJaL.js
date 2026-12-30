(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const a of s)if(a.type==="childList")for(const r of a.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&i(r)}).observe(document,{childList:!0,subtree:!0});function t(s){const a={};return s.integrity&&(a.integrity=s.integrity),s.referrerPolicy&&(a.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?a.credentials="include":s.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function i(s){if(s.ep)return;s.ep=!0;const a=t(s);fetch(s.href,a)}})();/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const ql="188",kp=0,Wd=1,Lp=2,Na=1,Dp=2,Pa=3,ys=0,Pn=1,$t=2,Ks=0,Ua=1,Cc=2,Zd=3,$d=4,Np=5,qs=100,Up=101,Op=102,Fp=103,Bp=104,zp=200,Hp=201,Gp=202,Vp=203,Oh=204,Fh=205,Wp=206,Zp=207,$p=208,Xp=209,qp=210,Yp=211,Kp=212,Jp=213,Qp=214,Ic=0,kc=1,Lc=2,Ga=3,Dc=4,Nc=5,Uc=6,Oc=7,Bh=0,jp=1,em=2,Oi=0,zh=1,Hh=2,Gh=3,Yl=4,Vh=5,Wh=6,Zh=7,$h=300,ss=301,xs=302,Br=303,zr=304,Va=1e3,Di=1001,Fc=1002,Gt=1003,zo=1004,Xd=1005,Rn=1006,tm=1007,ta=1008,Nn=1009,Xh=1010,qh=1011,Wa=1012,Kl=1013,yi=1014,Qn=1015,xi=1016,Jl=1017,Ql=1018,na=1020,Yh=35902,Kh=35899,Jh=1021,Qh=1022,fi=1023,Vi=1026,ki=1027,jh=1028,jl=1029,Ss=1030,ed=1031,td=1033,Hr=33776,Gr=33777,Vr=33778,Wr=33779,Bc=35840,zc=35841,Hc=35842,Gc=35843,Vc=36196,Wc=37492,Zc=37496,$c=37488,Xc=37489,eo=37490,qc=37491,Yc=37808,Kc=37809,Jc=37810,Qc=37811,jc=37812,el=37813,tl=37814,nl=37815,il=37816,sl=37817,al=37818,rl=37819,ol=37820,cl=37821,ll=36492,dl=36494,ul=36495,hl=36283,fl=36284,to=36285,pl=36286,nm=3200,ml=0,im=1,ji="",on="srgb",no="srgb-linear",io="linear",St="srgb",Ho=7680,sm=519,am=512,rm=513,om=514,ef=515,cm=516,lm=517,tf=518,nf=519,sf=35044,qd="300 es",ti=2e3,Za=2001;function dm(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function so(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function um(){const n=so("canvas");return n.style.display="block",n}const Yd={};function ao(...n){const e="THREE."+n.shift();console.log(e,...n)}function af(n){const e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Ke(...n){n=af(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function mt(...n){n=af(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function ni(...n){const e=n.join(" ");e in Yd||(Yd[e]=!0,Ke(...n))}function hm(n,e,t){return new Promise(function(i,s){function a(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:i()}}setTimeout(a,t)})}const fm={[Ic]:Ic,[Lc]:Uc,[Dc]:Dc,[Ga]:Nc,[kc]:kc,[Uc]:Lc,[Oc]:Oc,[Nc]:Ga};class Ps{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const s=i[e];if(s!==void 0){const a=s.indexOf(t);a!==-1&&s.splice(a,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const s=i.slice(0);for(let a=0,r=s.length;a<r;a++)s[a].call(this,e);e.target=null}}}const pn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Go=Math.PI/180,gl=180/Math.PI;function Cs(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(pn[n&255]+pn[n>>8&255]+pn[n>>16&255]+pn[n>>24&255]+"-"+pn[e&255]+pn[e>>8&255]+"-"+pn[e>>16&15|64]+pn[e>>24&255]+"-"+pn[t&63|128]+pn[t>>8&255]+"-"+pn[t>>16&255]+pn[t>>24&255]+pn[i&255]+pn[i>>8&255]+pn[i>>16&255]+pn[i>>24&255]).toLowerCase()}function rt(n,e,t){return Math.max(e,Math.min(t,n))}function pm(n,e){return(n%e+e)%e}function Vo(n,e,t){return(1-t)*n+t*e}function _l(n){return Math.pow(2,Math.floor(Math.log2(n)))}function Eo(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function rf(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;const t=Eo(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function of(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;const t=Eo(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}class Te{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(rt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(rt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),s=Math.sin(t),a=this.x-e.x,r=this.y-e.y;return this.x=a*i-r*s+e.x,this.y=a*s+r*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class da{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,a,r,o){let c=i[s+0],l=i[s+1],d=i[s+2],u=i[s+3],h=a[r+0],p=a[r+1],_=a[r+2],v=a[r+3];if(u!==v||c!==h||l!==p||d!==_){let m=c*h+l*p+d*_+u*v;m<0&&(h=-h,p=-p,_=-_,v=-v,m=-m);let f=1-o;if(m<.9995){const y=Math.acos(m),T=Math.sin(y);f=Math.sin(f*y)/T,o=Math.sin(o*y)/T,c=c*f+h*o,l=l*f+p*o,d=d*f+_*o,u=u*f+v*o}else{c=c*f+h*o,l=l*f+p*o,d=d*f+_*o,u=u*f+v*o;const y=1/Math.sqrt(c*c+l*l+d*d+u*u);c*=y,l*=y,d*=y,u*=y}}e[t]=c,e[t+1]=l,e[t+2]=d,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,a,r){const o=i[s],c=i[s+1],l=i[s+2],d=i[s+3],u=a[r],h=a[r+1],p=a[r+2],_=a[r+3];return e[t]=o*_+d*u+c*p-l*h,e[t+1]=c*_+d*h+l*u-o*p,e[t+2]=l*_+d*p+o*h-c*u,e[t+3]=d*_-o*u-c*h-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,s=e._y,a=e._z,r=e._order,o=Math.cos,c=Math.sin,l=o(i/2),d=o(s/2),u=o(a/2),h=c(i/2),p=c(s/2),_=c(a/2);switch(r){case"XYZ":this._x=h*d*u+l*p*_,this._y=l*p*u-h*d*_,this._z=l*d*_+h*p*u,this._w=l*d*u-h*p*_;break;case"YXZ":this._x=h*d*u+l*p*_,this._y=l*p*u-h*d*_,this._z=l*d*_-h*p*u,this._w=l*d*u+h*p*_;break;case"ZXY":this._x=h*d*u-l*p*_,this._y=l*p*u+h*d*_,this._z=l*d*_+h*p*u,this._w=l*d*u-h*p*_;break;case"ZYX":this._x=h*d*u-l*p*_,this._y=l*p*u+h*d*_,this._z=l*d*_-h*p*u,this._w=l*d*u+h*p*_;break;case"YZX":this._x=h*d*u+l*p*_,this._y=l*p*u+h*d*_,this._z=l*d*_-h*p*u,this._w=l*d*u-h*p*_;break;case"XZY":this._x=h*d*u-l*p*_,this._y=l*p*u-h*d*_,this._z=l*d*_+h*p*u,this._w=l*d*u+h*p*_;break;default:Ke("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],s=t[4],a=t[8],r=t[1],o=t[5],c=t[9],l=t[2],d=t[6],u=t[10],h=i+o+u;if(h>0){const p=.5/Math.sqrt(h+1);this._w=.25/p,this._x=(d-c)*p,this._y=(a-l)*p,this._z=(r-s)*p}else if(i>o&&i>u){const p=2*Math.sqrt(1+i-o-u);this._w=(d-c)/p,this._x=.25*p,this._y=(s+r)/p,this._z=(a+l)/p}else if(o>u){const p=2*Math.sqrt(1+o-i-u);this._w=(a-l)/p,this._x=(s+r)/p,this._y=.25*p,this._z=(c+d)/p}else{const p=2*Math.sqrt(1+u-i-o);this._w=(r-s)/p,this._x=(a+l)/p,this._y=(c+d)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(rt(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,s=e._y,a=e._z,r=e._w,o=t._x,c=t._y,l=t._z,d=t._w;return this._x=i*d+r*o+s*l-a*c,this._y=s*d+r*c+a*o-i*l,this._z=a*d+r*l+i*c-s*o,this._w=r*d-i*o-s*c-a*l,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,a=e._z,r=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,a=-a,r=-r,o=-o);let c=1-t;if(o<.9995){const l=Math.acos(o),d=Math.sin(l);c=Math.sin(c*l)/d,t=Math.sin(t*l)/d,this._x=this._x*c+i*t,this._y=this._y*c+s*t,this._z=this._z*c+a*t,this._w=this._w*c+r*t,this._onChangeCallback()}else this._x=this._x*c+i*t,this._y=this._y*c+s*t,this._z=this._z*c+a*t,this._w=this._w*c+r*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class O{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Kd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Kd.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,s=this.z,a=e.elements;return this.x=a[0]*t+a[3]*i+a[6]*s,this.y=a[1]*t+a[4]*i+a[7]*s,this.z=a[2]*t+a[5]*i+a[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,a=e.elements,r=1/(a[3]*t+a[7]*i+a[11]*s+a[15]);return this.x=(a[0]*t+a[4]*i+a[8]*s+a[12])*r,this.y=(a[1]*t+a[5]*i+a[9]*s+a[13])*r,this.z=(a[2]*t+a[6]*i+a[10]*s+a[14])*r,this}applyQuaternion(e){const t=this.x,i=this.y,s=this.z,a=e.x,r=e.y,o=e.z,c=e.w,l=2*(r*s-o*i),d=2*(o*t-a*s),u=2*(a*i-r*t);return this.x=t+c*l+r*u-o*d,this.y=i+c*d+o*l-a*u,this.z=s+c*u+a*d-r*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,s=this.z,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s,this.y=a[1]*t+a[5]*i+a[9]*s,this.z=a[2]*t+a[6]*i+a[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this.z=rt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this.z=rt(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(rt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,s=e.y,a=e.z,r=t.x,o=t.y,c=t.z;return this.x=s*c-a*o,this.y=a*r-i*c,this.z=i*o-s*r,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Wo.copy(this).projectOnVector(e),this.sub(Wo)}reflect(e){return this.sub(Wo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(rt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Wo=new O,Kd=new da;class je{static{this.prototype.isMatrix3=!0}constructor(e,t,i,s,a,r,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,a,r,o,c,l)}set(e,t,i,s,a,r,o,c,l){const d=this.elements;return d[0]=e,d[1]=s,d[2]=o,d[3]=t,d[4]=a,d[5]=c,d[6]=i,d[7]=r,d[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,a=this.elements,r=i[0],o=i[3],c=i[6],l=i[1],d=i[4],u=i[7],h=i[2],p=i[5],_=i[8],v=s[0],m=s[3],f=s[6],y=s[1],T=s[4],w=s[7],P=s[2],S=s[5],g=s[8];return a[0]=r*v+o*y+c*P,a[3]=r*m+o*T+c*S,a[6]=r*f+o*w+c*g,a[1]=l*v+d*y+u*P,a[4]=l*m+d*T+u*S,a[7]=l*f+d*w+u*g,a[2]=h*v+p*y+_*P,a[5]=h*m+p*T+_*S,a[8]=h*f+p*w+_*g,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],s=e[2],a=e[3],r=e[4],o=e[5],c=e[6],l=e[7],d=e[8];return t*r*d-t*o*l-i*a*d+i*o*c+s*a*l-s*r*c}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],a=e[3],r=e[4],o=e[5],c=e[6],l=e[7],d=e[8],u=d*r-o*l,h=o*c-d*a,p=l*a-r*c,_=t*u+i*h+s*p;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/_;return e[0]=u*v,e[1]=(s*l-d*i)*v,e[2]=(o*i-s*r)*v,e[3]=h*v,e[4]=(d*t-s*c)*v,e[5]=(s*a-o*t)*v,e[6]=p*v,e[7]=(i*c-l*t)*v,e[8]=(r*t-i*a)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,a,r,o){const c=Math.cos(a),l=Math.sin(a);return this.set(i*c,i*l,-i*(c*r+l*o)+r+e,-s*l,s*c,-s*(-l*r+c*o)+o+t,0,0,1),this}scale(e,t){return ni("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Zo.makeScale(e,t)),this}rotate(e){return ni("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Zo.makeRotation(-e)),this}translate(e,t){return ni("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Zo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Zo=new je,Jd=new je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Qd=new je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function mm(){const n={enabled:!0,workingColorSpace:no,spaces:{},convert:function(s,a,r){return this.enabled===!1||a===r||!a||!r||(this.spaces[a].transfer===St&&(s.r=Fi(s.r),s.g=Fi(s.g),s.b=Fi(s.b)),this.spaces[a].primaries!==this.spaces[r].primaries&&(s.applyMatrix3(this.spaces[a].toXYZ),s.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===St&&(s.r=Js(s.r),s.g=Js(s.g),s.b=Js(s.b))),s},workingToColorSpace:function(s,a){return this.convert(s,this.workingColorSpace,a)},colorSpaceToWorking:function(s,a){return this.convert(s,a,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ji?io:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,a=this.workingColorSpace){return s.fromArray(this.spaces[a].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,a,r){return s.copy(this.spaces[r].fromXYZ).multiply(this.spaces[a].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[no]:{primaries:e,whitePoint:i,transfer:io,toXYZ:Jd,fromXYZ:Qd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:on},outputColorSpaceConfig:{drawingBufferColorSpace:on}},[on]:{primaries:e,whitePoint:i,transfer:St,toXYZ:Jd,fromXYZ:Qd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:on}}}),n}const ut=mm();function Fi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Js(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Is;class gm{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Is===void 0&&(Is=so("canvas")),Is.width=e.width,Is.height=e.height;const s=Is.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Is}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=so("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const s=i.getImageData(0,0,e.width,e.height),a=s.data;for(let r=0;r<a.length;r++)a[r]=Fi(a[r]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Fi(t[i]/255)*255):t[i]=Fi(t[i]);return{data:t,width:e.width,height:e.height}}else return Ke("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let _m=0;class nd{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:_m++}),this.uuid=Cs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let a;if(Array.isArray(s)){a=[];for(let r=0,o=s.length;r<o;r++)s[r].isDataTexture?a.push($o(s[r].image)):a.push($o(s[r]))}else a=$o(s);i.url=a}return t||(e.images[this.uuid]=i),i}}function $o(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?gm.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Ke("Texture: Unable to serialize Texture."),{})}let vm=0;const Xo=new O;class cn extends Ps{constructor(e=cn.DEFAULT_IMAGE,t=cn.DEFAULT_MAPPING,i=Di,s=Di,a=Rn,r=ta,o=fi,c=Nn,l=cn.DEFAULT_ANISOTROPY,d=ji){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:vm++}),this.uuid=Cs(),this.name="",this.source=new nd(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=a,this.minFilter=r,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Te(0,0),this.repeat=new Te(1,1),this.center=new Te(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new je,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Xo).x}get height(){return this.source.getSize(Xo).y}get depth(){return this.source.getSize(Xo).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){Ke(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Ke(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==$h)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Va:e.x=e.x-Math.floor(e.x);break;case Di:e.x=e.x<0?0:1;break;case Fc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Va:e.y=e.y-Math.floor(e.y);break;case Di:e.y=e.y<0?0:1;break;case Fc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}cn.DEFAULT_IMAGE=null;cn.DEFAULT_MAPPING=$h;cn.DEFAULT_ANISOTROPY=1;class Ot{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,a=this.w,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s+r[12]*a,this.y=r[1]*t+r[5]*i+r[9]*s+r[13]*a,this.z=r[2]*t+r[6]*i+r[10]*s+r[14]*a,this.w=r[3]*t+r[7]*i+r[11]*s+r[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){const t=rt(e.w,-1,1);this.w=2*Math.acos(t);const i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,s,a;const c=e.elements,l=c[0],d=c[4],u=c[8],h=c[1],p=c[5],_=c[9],v=c[2],m=c[6],f=c[10];if(Math.abs(d-h)<.01&&Math.abs(u-v)<.01&&Math.abs(_-m)<.01){if(Math.abs(d+h)<.1&&Math.abs(u+v)<.1&&Math.abs(_+m)<.1&&Math.abs(l+p+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const T=(l+1)/2,w=(p+1)/2,P=(f+1)/2,S=(d+h)/4,g=(u+v)/4,E=(_+m)/4;return T>w&&T>P?T<.01?(i=0,s=.707106781,a=.707106781):(i=Math.sqrt(T),s=S/i,a=g/i):w>P?w<.01?(i=.707106781,s=0,a=.707106781):(s=Math.sqrt(w),i=S/s,a=E/s):P<.01?(i=.707106781,s=.707106781,a=0):(a=Math.sqrt(P),i=g/a,s=E/a),this.set(i,s,a,t),this}let y=Math.sqrt((m-_)*(m-_)+(u-v)*(u-v)+(h-d)*(h-d));return Math.abs(y)<.001&&(y=1),this.x=(m-_)/y,this.y=(u-v)/y,this.z=(h-d)/y,this.w=Math.acos((l+p+f-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this.z=rt(this.z,e.z,t.z),this.w=rt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this.z=rt(this.z,e,t),this.w=rt(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(rt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class ym extends Ps{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Rn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Ot(0,0,e,t),this.scissorTest=!1,this.viewport=new Ot(0,0,e,t),this.textures=[];const s=i.count;for(let a=0;a<s;a++)this.textures[a]=new cn({width:e,height:t,depth:i.depth}),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:Rn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let a=0,r=this.textures.length;a<r;a++){const o=this.textures[a],c=o.images?o.images[0]:o.image;c.width=e,c.height=t,c.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=c.depth>1)}const s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new nd(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class gi extends ym{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class cf extends cn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Gt,this.minFilter=Gt,this.wrapR=Di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class xm extends cn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Gt,this.minFilter=Gt,this.wrapR=Di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}class Lt{static{this.prototype.isMatrix4=!0}constructor(e,t,i,s,a,r,o,c,l,d,u,h,p,_,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,a,r,o,c,l,d,u,h,p,_,v,m)}set(e,t,i,s,a,r,o,c,l,d,u,h,p,_,v,m){const f=this.elements;return f[0]=e,f[4]=t,f[8]=i,f[12]=s,f[1]=a,f[5]=r,f[9]=o,f[13]=c,f[2]=l,f[6]=d,f[10]=u,f[14]=h,f[3]=p,f[7]=_,f[11]=v,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Lt().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,i=e.elements,s=1/ks.setFromMatrixColumn(e,0).length(),a=1/ks.setFromMatrixColumn(e,1).length(),r=1/ks.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*a,t[5]=i[5]*a,t[6]=i[6]*a,t[7]=0,t[8]=i[8]*r,t[9]=i[9]*r,t[10]=i[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,s=e.y,a=e.z,r=Math.cos(i),o=Math.sin(i),c=Math.cos(s),l=Math.sin(s),d=Math.cos(a),u=Math.sin(a);if(e.order==="XYZ"){const h=r*d,p=r*u,_=o*d,v=o*u;t[0]=c*d,t[4]=-c*u,t[8]=l,t[1]=p+_*l,t[5]=h-v*l,t[9]=-o*c,t[2]=v-h*l,t[6]=_+p*l,t[10]=r*c}else if(e.order==="YXZ"){const h=c*d,p=c*u,_=l*d,v=l*u;t[0]=h+v*o,t[4]=_*o-p,t[8]=r*l,t[1]=r*u,t[5]=r*d,t[9]=-o,t[2]=p*o-_,t[6]=v+h*o,t[10]=r*c}else if(e.order==="ZXY"){const h=c*d,p=c*u,_=l*d,v=l*u;t[0]=h-v*o,t[4]=-r*u,t[8]=_+p*o,t[1]=p+_*o,t[5]=r*d,t[9]=v-h*o,t[2]=-r*l,t[6]=o,t[10]=r*c}else if(e.order==="ZYX"){const h=r*d,p=r*u,_=o*d,v=o*u;t[0]=c*d,t[4]=_*l-p,t[8]=h*l+v,t[1]=c*u,t[5]=v*l+h,t[9]=p*l-_,t[2]=-l,t[6]=o*c,t[10]=r*c}else if(e.order==="YZX"){const h=r*c,p=r*l,_=o*c,v=o*l;t[0]=c*d,t[4]=v-h*u,t[8]=_*u+p,t[1]=u,t[5]=r*d,t[9]=-o*d,t[2]=-l*d,t[6]=p*u+_,t[10]=h-v*u}else if(e.order==="XZY"){const h=r*c,p=r*l,_=o*c,v=o*l;t[0]=c*d,t[4]=-u,t[8]=l*d,t[1]=h*u+v,t[5]=r*d,t[9]=p*u-_,t[2]=_*u-p,t[6]=o*d,t[10]=v*u+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Sm,e,wm)}lookAt(e,t,i){const s=this.elements;return kn.subVectors(e,t),kn.lengthSq()===0&&(kn.z=1),kn.normalize(),qi.crossVectors(i,kn),qi.lengthSq()===0&&(Math.abs(i.z)===1?kn.x+=1e-4:kn.z+=1e-4,kn.normalize(),qi.crossVectors(i,kn)),qi.normalize(),ar.crossVectors(kn,qi),s[0]=qi.x,s[4]=ar.x,s[8]=kn.x,s[1]=qi.y,s[5]=ar.y,s[9]=kn.y,s[2]=qi.z,s[6]=ar.z,s[10]=kn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,a=this.elements,r=i[0],o=i[4],c=i[8],l=i[12],d=i[1],u=i[5],h=i[9],p=i[13],_=i[2],v=i[6],m=i[10],f=i[14],y=i[3],T=i[7],w=i[11],P=i[15],S=s[0],g=s[4],E=s[8],R=s[12],M=s[1],k=s[5],L=s[9],D=s[13],G=s[2],U=s[6],V=s[10],H=s[14],J=s[3],Y=s[7],ee=s[11],de=s[15];return a[0]=r*S+o*M+c*G+l*J,a[4]=r*g+o*k+c*U+l*Y,a[8]=r*E+o*L+c*V+l*ee,a[12]=r*R+o*D+c*H+l*de,a[1]=d*S+u*M+h*G+p*J,a[5]=d*g+u*k+h*U+p*Y,a[9]=d*E+u*L+h*V+p*ee,a[13]=d*R+u*D+h*H+p*de,a[2]=_*S+v*M+m*G+f*J,a[6]=_*g+v*k+m*U+f*Y,a[10]=_*E+v*L+m*V+f*ee,a[14]=_*R+v*D+m*H+f*de,a[3]=y*S+T*M+w*G+P*J,a[7]=y*g+T*k+w*U+P*Y,a[11]=y*E+T*L+w*V+P*ee,a[15]=y*R+T*D+w*H+P*de,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],s=e[8],a=e[12],r=e[1],o=e[5],c=e[9],l=e[13],d=e[2],u=e[6],h=e[10],p=e[14],_=e[3],v=e[7],m=e[11],f=e[15],y=c*p-l*h,T=o*p-l*u,w=o*h-c*u,P=r*p-l*d,S=r*h-c*d,g=r*u-o*d;return t*(v*y-m*T+f*w)-i*(_*y-m*P+f*S)+s*(_*T-v*P+f*g)-a*(_*w-v*S+m*g)}determinantAffine(){const e=this.elements,t=e[0],i=e[4],s=e[8],a=e[1],r=e[5],o=e[9],c=e[2],l=e[6],d=e[10];return t*(r*d-o*l)-i*(a*d-o*c)+s*(a*l-r*c)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],a=e[3],r=e[4],o=e[5],c=e[6],l=e[7],d=e[8],u=e[9],h=e[10],p=e[11],_=e[12],v=e[13],m=e[14],f=e[15],y=t*o-i*r,T=t*c-s*r,w=t*l-a*r,P=i*c-s*o,S=i*l-a*o,g=s*l-a*c,E=d*v-u*_,R=d*m-h*_,M=d*f-p*_,k=u*m-h*v,L=u*f-p*v,D=h*f-p*m,G=y*D-T*L+w*k+P*M-S*R+g*E;if(G===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const U=1/G;return e[0]=(o*D-c*L+l*k)*U,e[1]=(s*L-i*D-a*k)*U,e[2]=(v*g-m*S+f*P)*U,e[3]=(h*S-u*g-p*P)*U,e[4]=(c*M-r*D-l*R)*U,e[5]=(t*D-s*M+a*R)*U,e[6]=(m*w-_*g-f*T)*U,e[7]=(d*g-h*w+p*T)*U,e[8]=(r*L-o*M+l*E)*U,e[9]=(i*M-t*L-a*E)*U,e[10]=(_*S-v*w+f*y)*U,e[11]=(u*w-d*S-p*y)*U,e[12]=(o*R-r*k-c*E)*U,e[13]=(t*k-i*R+s*E)*U,e[14]=(v*T-_*P-m*y)*U,e[15]=(d*P-u*T+h*y)*U,this}scale(e){const t=this.elements,i=e.x,s=e.y,a=e.z;return t[0]*=i,t[4]*=s,t[8]*=a,t[1]*=i,t[5]*=s,t[9]*=a,t[2]*=i,t[6]*=s,t[10]*=a,t[3]*=i,t[7]*=s,t[11]*=a,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),s=Math.sin(t),a=1-i,r=e.x,o=e.y,c=e.z,l=a*r,d=a*o;return this.set(l*r+i,l*o-s*c,l*c+s*o,0,l*o+s*c,d*o+i,d*c-s*r,0,l*c-s*o,d*c+s*r,a*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,a,r){return this.set(1,i,a,0,e,1,r,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){const s=this.elements,a=t._x,r=t._y,o=t._z,c=t._w,l=a+a,d=r+r,u=o+o,h=a*l,p=a*d,_=a*u,v=r*d,m=r*u,f=o*u,y=c*l,T=c*d,w=c*u,P=i.x,S=i.y,g=i.z;return s[0]=(1-(v+f))*P,s[1]=(p+w)*P,s[2]=(_-T)*P,s[3]=0,s[4]=(p-w)*S,s[5]=(1-(h+f))*S,s[6]=(m+y)*S,s[7]=0,s[8]=(_+T)*g,s[9]=(m-y)*g,s[10]=(1-(h+v))*g,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){const s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];const a=this.determinantAffine();if(a===0)return i.set(1,1,1),t.identity(),this;let r=ks.set(s[0],s[1],s[2]).length();const o=ks.set(s[4],s[5],s[6]).length(),c=ks.set(s[8],s[9],s[10]).length();a<0&&(r=-r),Xn.copy(this);const l=1/r,d=1/o,u=1/c;return Xn.elements[0]*=l,Xn.elements[1]*=l,Xn.elements[2]*=l,Xn.elements[4]*=d,Xn.elements[5]*=d,Xn.elements[6]*=d,Xn.elements[8]*=u,Xn.elements[9]*=u,Xn.elements[10]*=u,t.setFromRotationMatrix(Xn),i.x=r,i.y=o,i.z=c,this}makePerspective(e,t,i,s,a,r,o=ti,c=!1){const l=this.elements,d=2*a/(t-e),u=2*a/(i-s),h=(t+e)/(t-e),p=(i+s)/(i-s);let _,v;if(c)_=a/(r-a),v=r*a/(r-a);else if(o===ti)_=-(r+a)/(r-a),v=-2*r*a/(r-a);else if(o===Za)_=-r/(r-a),v=-r*a/(r-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=d,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=u,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=_,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,a,r,o=ti,c=!1){const l=this.elements,d=2/(t-e),u=2/(i-s),h=-(t+e)/(t-e),p=-(i+s)/(i-s);let _,v;if(c)_=1/(r-a),v=r/(r-a);else if(o===ti)_=-2/(r-a),v=-(r+a)/(r-a);else if(o===Za)_=-1/(r-a),v=-a/(r-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=d,l[4]=0,l[8]=0,l[12]=h,l[1]=0,l[5]=u,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=_,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const ks=new O,Xn=new Lt,Sm=new O(0,0,0),wm=new O(1,1,1),qi=new O,ar=new O,kn=new O,jd=new Lt,eu=new da;class as{constructor(e=0,t=0,i=0,s=as.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const s=e.elements,a=s[0],r=s[4],o=s[8],c=s[1],l=s[5],d=s[9],u=s[2],h=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(rt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,p),this._z=Math.atan2(-r,a)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-rt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,a),this._z=0);break;case"ZXY":this._x=Math.asin(rt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-r,l)):(this._y=0,this._z=Math.atan2(c,a));break;case"ZYX":this._y=Math.asin(-rt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(h,p),this._z=Math.atan2(c,a)):(this._x=0,this._z=Math.atan2(-r,l));break;case"YZX":this._z=Math.asin(rt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-d,l),this._y=Math.atan2(-u,a)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-rt(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-d,p),this._y=0);break;default:Ke("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return jd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(jd,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return eu.setFromEuler(this),this.setFromQuaternion(eu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}as.DEFAULT_ORDER="XYZ";class id{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Mm=0;const tu=new O,Ls=new da,Ei=new Lt,rr=new O,xa=new O,bm=new O,Em=new da,nu=new O(1,0,0),iu=new O(0,1,0),su=new O(0,0,1),au={type:"added"},Tm={type:"removed"},Ds={type:"childadded",child:null},qo={type:"childremoved",child:null};let Yo=!0,Ko=!0;class Cn extends Ps{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Mm++}),this.uuid=Cs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Cn.DEFAULT_UP.clone();const e=new O,t=new as,i=new da,s=new O(1,1,1);function a(){i.setFromEuler(t,!1)}function r(){t.setFromQuaternion(i,void 0,!1)}t._onChange(a),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Lt},normalMatrix:{value:new je}}),this.matrix=new Lt,this.matrixWorld=new Lt,this.matrixAutoUpdate=Yo,this.matrixWorldAutoUpdate=Ko,this.matrixWorldNeedsUpdate=!1,this.layers=new id,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ls.setFromAxisAngle(e,t),this.quaternion.multiply(Ls),this}rotateOnWorldAxis(e,t){return Ls.setFromAxisAngle(e,t),this.quaternion.premultiply(Ls),this}rotateX(e){return this.rotateOnAxis(nu,e)}rotateY(e){return this.rotateOnAxis(iu,e)}rotateZ(e){return this.rotateOnAxis(su,e)}translateOnAxis(e,t){return tu.copy(e).applyQuaternion(this.quaternion),this.position.add(tu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(nu,e)}translateY(e){return this.translateOnAxis(iu,e)}translateZ(e){return this.translateOnAxis(su,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ei.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?rr.copy(e):rr.set(e,t,i);const s=this.parent;this.updateWorldMatrix(!0,!1),xa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ei.lookAt(xa,rr,this.up):Ei.lookAt(rr,xa,this.up),this.quaternion.setFromRotationMatrix(Ei),s&&(Ei.extractRotation(s.matrixWorld),Ls.setFromRotationMatrix(Ei),this.quaternion.premultiply(Ls.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(mt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(au),Ds.child=e,this.dispatchEvent(Ds),Ds.child=null):mt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Tm),qo.child=e,this.dispatchEvent(qo),qo.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ei.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ei.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ei),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(au),Ds.child=e,this.dispatchEvent(Ds),Ds.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){const r=this.children[i].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const s=this.children;for(let a=0,r=s.length;a<r;a++)s[a].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xa,e,bm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xa,Em,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,i=e.y,s=e.z,a=this.matrix.elements;a[12]+=t-a[0]*t-a[4]*i-a[8]*s,a[13]+=i-a[1]*t-a[5]*i-a[9]*s,a[14]+=s-a[2]*t-a[6]*i-a[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){const a=this.children;for(let r=0,o=a.length;r<o;r++)a[r].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function a(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=a(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,d=c.length;l<d;l++){const u=c[l];a(e.shapes,u)}else a(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(a(e.materials,this.material[c]));s.material=o}else s.material=a(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];s.animations.push(a(e.animations,c))}}if(t){const o=r(e.geometries),c=r(e.materials),l=r(e.textures),d=r(e.images),u=r(e.shapes),h=r(e.skeletons),p=r(e.animations),_=r(e.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),d.length>0&&(i.images=d),u.length>0&&(i.shapes=u),h.length>0&&(i.skeletons=h),p.length>0&&(i.animations=p),_.length>0&&(i.nodes=_)}return i.object=s,i;function r(o){const c=[];for(const l in o){const d=o[l];delete d.metadata,c.push(d)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ni('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Yo}static set DEFAULT_MATRIX_AUTO_UPDATE(e){ni('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Yo=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ni('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ko}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){ni('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ko=e}}Cn.DEFAULT_UP=new O(0,1,0);class Ue extends Cn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Am={type:"move"};class Jo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ue,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ue,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ue,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,a=null,r=null;const o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){r=!0;for(const v of e.hand.values()){const m=t.getJointPose(v,i),f=this._getHandJoint(l,v);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}const d=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],h=d.position.distanceTo(u.position),p=.02,_=.005;l.inputState.pinching&&h>p+_?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&h<=p-_&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,i),a!==null&&(c.matrix.fromArray(a.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,a.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(a.linearVelocity)):c.hasLinearVelocity=!1,a.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(a.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&a!==null&&(s=a),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Am)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=a!==null),l!==null&&(l.visible=r!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new Ue;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const lf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},qn={h:0,s:0,l:0},ds={h:0,s:0,l:0};function Qo(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class Qe{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=on){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ut.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=ut.workingColorSpace){return this.r=e,this.g=t,this.b=i,ut.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=ut.workingColorSpace){if(e=pm(e,1),t=rt(t,0,1),i=rt(i,0,1),t===0)this.r=this.g=this.b=i;else{const a=i<=.5?i*(1+t):i+t-i*t,r=2*i-a;this.r=Qo(r,a,e+1/3),this.g=Qo(r,a,e),this.b=Qo(r,a,e-1/3)}return ut.colorSpaceToWorking(this,s),this}setStyle(e,t=on){function i(a){a!==void 0&&parseFloat(a)<1&&Ke("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let a;const r=s[1],o=s[2];switch(r){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(100,parseFloat(a[1]))/100,Math.min(100,parseFloat(a[2]))/100,Math.min(100,parseFloat(a[3]))/100,t);break;case"hsl":case"hsla":if(a=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:Ke("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const a=s[1],r=a.length;if(r===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(r===6)return this.setHex(parseInt(a,16),t);Ke("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=on){const i=lf[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Ke("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Fi(e.r),this.g=Fi(e.g),this.b=Fi(e.b),this}copyLinearToSRGB(e){return this.r=Js(e.r),this.g=Js(e.g),this.b=Js(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=on){return ut.workingToColorSpace(mn.copy(this),e),Math.round(rt(mn.r*255,0,255))*65536+Math.round(rt(mn.g*255,0,255))*256+Math.round(rt(mn.b*255,0,255))}getHexString(e=on){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ut.workingColorSpace){ut.workingToColorSpace(mn.copy(this),t);const i=mn.r,s=mn.g,a=mn.b,r=Math.max(i,s,a),o=Math.min(i,s,a);let c,l;const d=(o+r)/2;if(o===r)c=0,l=0;else{const u=r-o;switch(l=d<=.5?u/(r+o):u/(2-r-o),r){case i:c=(s-a)/u+(s<a?6:0);break;case s:c=(a-i)/u+2;break;case a:c=(i-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=d,e}getRGB(e,t=ut.workingColorSpace){return ut.workingToColorSpace(mn.copy(this),t),e.r=mn.r,e.g=mn.g,e.b=mn.b,e}getStyle(e=on){ut.workingToColorSpace(mn.copy(this),e);const t=mn.r,i=mn.g,s=mn.b;return e!==on?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(qn),this.setHSL(qn.h+e,qn.s+t,qn.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(qn),e.getHSL(ds),qn.s===0&&(qn.h=ds.h),ds.s===0&&(ds.h=qn.h);const i=Vo(qn.h,ds.h,t),s=Vo(qn.s,ds.s,t),a=Vo(qn.l,ds.l,t);return this.setHSL(i,s,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,s=this.b,a=e.elements;return this.r=a[0]*t+a[3]*i+a[6]*s,this.g=a[1]*t+a[4]*i+a[7]*s,this.b=a[2]*t+a[5]*i+a[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const mn=new Qe;Qe.NAMES=lf;class Qa{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new Qe(e),this.near=t,this.far=i}clone(){return new Qa(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class ja extends Cn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new as,this.environmentIntensity=1,this.environmentRotation=new as,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const Yn=new O,Ti=new O,jo=new O,Ai=new O,Ns=new O,Us=new O,ru=new O,ec=new O,tc=new O,nc=new O,ic=new Ot,sc=new Ot,ac=new Ot;class Li{constructor(e=new O,t=new O,i=new O){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Yn.subVectors(e,t),s.cross(Yn);const a=s.lengthSq();return a>0?s.multiplyScalar(1/Math.sqrt(a)):s.set(0,0,0)}static getBarycoord(e,t,i,s,a){Yn.subVectors(s,t),Ti.subVectors(i,t),jo.subVectors(e,t);const r=Yn.dot(Yn),o=Yn.dot(Ti),c=Yn.dot(jo),l=Ti.dot(Ti),d=Ti.dot(jo),u=r*l-o*o;if(u===0)return a.set(0,0,0),null;const h=1/u,p=(l*c-o*d)*h,_=(r*d-o*c)*h;return a.set(1-p-_,_,p)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Ai)===null?!1:Ai.x>=0&&Ai.y>=0&&Ai.x+Ai.y<=1}static getInterpolation(e,t,i,s,a,r,o,c){return this.getBarycoord(e,t,i,s,Ai)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(a,Ai.x),c.addScaledVector(r,Ai.y),c.addScaledVector(o,Ai.z),c)}static getInterpolatedAttribute(e,t,i,s,a,r){return ic.setScalar(0),sc.setScalar(0),ac.setScalar(0),ic.fromBufferAttribute(e,t),sc.fromBufferAttribute(e,i),ac.fromBufferAttribute(e,s),r.setScalar(0),r.addScaledVector(ic,a.x),r.addScaledVector(sc,a.y),r.addScaledVector(ac,a.z),r}static isFrontFacing(e,t,i,s){return Yn.subVectors(i,t),Ti.subVectors(e,t),Yn.cross(Ti).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Yn.subVectors(this.c,this.b),Ti.subVectors(this.a,this.b),Yn.cross(Ti).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Li.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Li.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,a){return Li.getInterpolation(e,this.a,this.b,this.c,t,i,s,a)}containsPoint(e){return Li.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Li.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,s=this.b,a=this.c;let r,o;Ns.subVectors(s,i),Us.subVectors(a,i),ec.subVectors(e,i);const c=Ns.dot(ec),l=Us.dot(ec);if(c<=0&&l<=0)return t.copy(i);tc.subVectors(e,s);const d=Ns.dot(tc),u=Us.dot(tc);if(d>=0&&u<=d)return t.copy(s);const h=c*u-d*l;if(h<=0&&c>=0&&d<=0&&c-d>0)return r=c/(c-d),t.copy(i).addScaledVector(Ns,r);nc.subVectors(e,a);const p=Ns.dot(nc),_=Us.dot(nc);if(_>=0&&p<=_)return t.copy(a);const v=p*l-c*_;if(v<=0&&l>=0&&_<=0)return o=l/(l-_),t.copy(i).addScaledVector(Us,o);const m=d*_-p*u;if(m<=0&&u-d>=0&&p-_>=0)return ru.subVectors(a,s),o=(u-d)/(u-d+(p-_)),t.copy(s).addScaledVector(ru,o);const f=1/(m+v+h);return r=v*f,o=h*f,t.copy(i).addScaledVector(Ns,r).addScaledVector(Us,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class er{constructor(e=new O(1/0,1/0,1/0),t=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Kn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Kn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=Kn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const a=i.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let r=0,o=a.count;r<o;r++)e.isMesh===!0?e.getVertexPosition(r,Kn):Kn.fromBufferAttribute(a,r),Kn.applyMatrix4(e.matrixWorld),this.expandByPoint(Kn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),or.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),or.copy(i.boundingBox)),or.applyMatrix4(e.matrixWorld),this.union(or)}const s=e.children;for(let a=0,r=s.length;a<r;a++)this.expandByObject(s[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Kn),Kn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Sa),cr.subVectors(this.max,Sa),Os.subVectors(e.a,Sa),Fs.subVectors(e.b,Sa),Bs.subVectors(e.c,Sa),!rc(Rm,Os,Fs,Bs,cr)))return!1;Yi.subVectors(Fs,Os),Ki.subVectors(Bs,Fs),us.subVectors(Os,Bs);let t=[0,-Yi.z,Yi.y,0,-Ki.z,Ki.y,0,-us.z,us.y,Yi.z,0,-Yi.x,Ki.z,0,-Ki.x,us.z,0,-us.x,-Yi.y,Yi.x,0,-Ki.y,Ki.x,0,-us.y,us.x,0];return rc(t,Os,Fs,Bs,cr)?(lr.crossVectors(Yi,Ki),t=[lr.x,lr.y,lr.z],rc(t,Os,Fs,Bs,cr)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Kn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Kn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ri[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ri[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ri[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ri[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ri[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ri[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ri[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ri[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ri),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Ri=[new O,new O,new O,new O,new O,new O,new O,new O],Kn=new O,or=new er,Os=new O,Fs=new O,Bs=new O,Yi=new O,Ki=new O,us=new O,Sa=new O,cr=new O,lr=new O,hs=new O,Rm=[1,0,0,0,1,0,0,0,1];function rc(n,e,t,i,s){for(let a=0,r=n.length-3;a<=r;a+=3){hs.fromArray(n,a);const o=s.x*Math.abs(hs.x)+s.y*Math.abs(hs.y)+s.z*Math.abs(hs.z),c=e.dot(hs),l=t.dot(hs),d=i.dot(hs);if(Math.max(-Math.max(c,l,d),Math.min(c,l,d))>o)return!1}return!0}const Yt=new O,dr=new Te;let Pm=0;class is extends Ps{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Pm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=sf,this.updateRanges=[],this.gpuType=Qn,this.version=0,this._normalizationScale=e!==void 0?Eo(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,a=this.itemSize;s<a;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)dr.fromBufferAttribute(this,t),dr.applyMatrix3(e),this.setXY(t,dr.x,dr.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Yt.fromBufferAttribute(this,t),Yt.applyMatrix3(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Yt.fromBufferAttribute(this,t),Yt.applyMatrix4(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Yt.fromBufferAttribute(this,t),Yt.applyNormalMatrix(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Yt.fromBufferAttribute(this,t),Yt.transformDirection(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,a){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),a=this._normalize(a)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):rf(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):of(e,this.array)}}class df extends is{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class uf extends is{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class _t extends is{constructor(e,t,i){super(new Float32Array(e),t,i)}}const Cm=new er,wa=new O,oc=new O;class sd{constructor(e=new O,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):Cm.setFromPoints(e).getCenter(i);let s=0;for(let a=0,r=e.length;a<r;a++)s=Math.max(s,i.distanceToSquared(e[a]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;wa.subVectors(e,this.center);const t=wa.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(wa,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(oc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(wa.copy(e.center).add(oc)),this.expandByPoint(wa.copy(e.center).sub(oc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let Im=0;const Bn=new Lt,cc=new Cn,zs=new O,Ln=new er,Ma=new er,oi=new O,ur=new O,hr=new O;class _n extends Ps{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Im++}),this.uuid=Cs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(dm(e)?uf:df)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const a=new je().getNormalMatrix(e);i.applyNormalMatrix(a),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Bn.makeRotationFromQuaternion(e),this.applyMatrix4(Bn),this}rotateX(e){return Bn.makeRotationX(e),this.applyMatrix4(Bn),this}rotateY(e){return Bn.makeRotationY(e),this.applyMatrix4(Bn),this}rotateZ(e){return Bn.makeRotationZ(e),this.applyMatrix4(Bn),this}translate(e,t,i){return Bn.makeTranslation(e,t,i),this.applyMatrix4(Bn),this}scale(e,t,i){return Bn.makeScale(e,t,i),this.applyMatrix4(Bn),this}lookAt(e){return cc.lookAt(e),cc.updateMatrix(),this.applyMatrix4(cc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(zs).negate(),this.translate(zs.x,zs.y,zs.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let s=0,a=e.length;s<a;s++){const r=e[s];i.push(r.x,r.y,r.z||0)}this.setAttribute("position",new _t(i,3))}else{const i=Math.min(e.length,t.count);for(let s=0;s<i;s++){const a=e[s];t.setXYZ(s,a.x,a.y,a.z||0)}e.length>t.count&&Ke("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new er);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){mt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){const a=t[i];Ln.setFromBufferAttribute(a),this.morphTargetsRelative?(ur.addVectors(this.boundingBox.min,Ln.min),hr.addVectors(this.boundingBox.max,Ln.max),this.boundingBox.expandByPoint(ur),this.boundingBox.expandByPoint(hr)):(this.boundingBox.expandByPoint(Ln.min),this.boundingBox.expandByPoint(Ln.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&mt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new sd);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){mt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(e){const i=this.boundingSphere.center;if(Ln.setFromBufferAttribute(e),t)for(let a=0,r=t.length;a<r;a++){const o=t[a];Ma.setFromBufferAttribute(o),this.morphTargetsRelative?(ur.addVectors(Ln.min,Ma.min),hr.addVectors(Ln.max,Ma.max),Ln.expandByPoint(ur),Ln.expandByPoint(hr)):(Ln.expandByPoint(Ma.min),Ln.expandByPoint(Ma.max))}Ln.getCenter(i);let s=0;for(let a=0,r=e.count;a<r;a++)oi.fromBufferAttribute(e,a),s=Math.max(s,i.distanceToSquared(oi));if(t)for(let a=0,r=t.length;a<r;a++){const o=t[a],c=this.morphTargetsRelative;for(let l=0,d=o.count;l<d;l++)oi.fromBufferAttribute(o,l),c&&(zs.fromBufferAttribute(e,l),oi.add(zs)),s=Math.max(s,i.distanceToSquared(oi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&mt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){mt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,s=t.normal,a=t.uv;let r=this.getAttribute("tangent");(r===void 0||r.count!==i.count)&&(r=new is(new Float32Array(4*i.count),4),this.setAttribute("tangent",r));const o=[],c=[],l=new Uint8Array(i.count);for(let R=0;R<i.count;R++)o[R]=new O,c[R]=new O;const d=new O,u=new O,h=new O,p=new Te,_=new Te,v=new Te,m=new O,f=new O;function y(R,M,k){l[R]=l[M]=l[k]=1,d.fromBufferAttribute(i,R),u.fromBufferAttribute(i,M),h.fromBufferAttribute(i,k),p.fromBufferAttribute(a,R),_.fromBufferAttribute(a,M),v.fromBufferAttribute(a,k),u.sub(d),h.sub(d),_.sub(p),v.sub(p);const L=1/(_.x*v.y-v.x*_.y);isFinite(L)&&(m.copy(u).multiplyScalar(v.y).addScaledVector(h,-_.y).multiplyScalar(L),f.copy(h).multiplyScalar(_.x).addScaledVector(u,-v.x).multiplyScalar(L),o[R].add(m),o[M].add(m),o[k].add(m),c[R].add(f),c[M].add(f),c[k].add(f))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let R=0,M=T.length;R<M;++R){const k=T[R],L=k.start,D=k.count;for(let G=L,U=Math.min(e.count,L+D);G<U;G+=3)y(e.getX(G+0),e.getX(G+1),e.getX(G+2))}const w=new O,P=new O,S=new O,g=new O;function E(R){S.fromBufferAttribute(s,R),g.copy(S);const M=o[R];w.copy(M),w.sub(S.multiplyScalar(S.dot(M))).normalize(),w.lengthSq()===0&&(Math.abs(g.x)<.9?w.set(1,0,0):w.set(0,1,0),w.crossVectors(g,w).normalize()),P.crossVectors(g,M);const L=P.dot(c[R])<0?-1:1;r.setXYZW(R,w.x,w.y,w.z,L)}for(let R=0,M=i.count;R<M;++R)l[R]&&E(R);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new is(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let h=0,p=i.count;h<p;h++)i.setXYZ(h,0,0,0);const s=new O,a=new O,r=new O,o=new O,c=new O,l=new O,d=new O,u=new O;if(e)for(let h=0,p=e.count;h<p;h+=3){const _=e.getX(h+0),v=e.getX(h+1),m=e.getX(h+2);s.fromBufferAttribute(t,_),a.fromBufferAttribute(t,v),r.fromBufferAttribute(t,m),d.subVectors(r,a),u.subVectors(s,a),d.cross(u),o.fromBufferAttribute(i,_),c.fromBufferAttribute(i,v),l.fromBufferAttribute(i,m),o.add(d),c.add(d),l.add(d),i.setXYZ(_,o.x,o.y,o.z),i.setXYZ(v,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let h=0,p=t.count;h<p;h+=3)s.fromBufferAttribute(t,h+0),a.fromBufferAttribute(t,h+1),r.fromBufferAttribute(t,h+2),d.subVectors(r,a),u.subVectors(s,a),d.cross(u),i.setXYZ(h+0,d.x,d.y,d.z),i.setXYZ(h+1,d.x,d.y,d.z),i.setXYZ(h+2,d.x,d.y,d.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)oi.fromBufferAttribute(e,t),oi.normalize(),e.setXYZ(t,oi.x,oi.y,oi.z)}toNonIndexed(){function e(o,c){const l=o.array,d=o.itemSize,u=o.normalized,h=new l.constructor(c.length*d);let p=0,_=0;for(let v=0,m=c.length;v<m;v++){o.isInterleavedBufferAttribute?p=c[v]*o.data.stride+o.offset:p=c[v]*d;for(let f=0;f<d;f++)h[_++]=l[p++]}return new is(h,d,u)}if(this.index===null)return Ke("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new _n,i=this.index.array,s=this.attributes;for(const o in s){const c=s[o],l=e(c,i);t.setAttribute(o,l)}const a=this.morphAttributes;for(const o in a){const c=[],l=a[o];for(let d=0,u=l.length;d<u;d++){const h=l[d],p=e(h,i);c.push(p)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let o=0,c=r.length;o<c;o++){const l=r[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const c in i){const l=i[c];e.data.attributes[c]=l.toJSON(e.data)}const s={};let a=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],d=[];for(let u=0,h=l.length;u<h;u++){const p=l[u];d.push(p.toJSON(e.data))}d.length>0&&(s[c]=d,a=!0)}a&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const s=e.attributes;for(const l in s){const d=s[l];this.setAttribute(l,d.clone(t))}const a=e.morphAttributes;for(const l in a){const d=[],u=a[l];for(let h=0,p=u.length;h<p;h++)d.push(u[h].clone(t));this.morphAttributes[l]=d}this.morphTargetsRelative=e.morphTargetsRelative;const r=e.groups;for(let l=0,d=r.length;l<d;l++){const u=r[l];this.addGroup(u.start,u.count,u.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class km{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=sf,this.updateRanges=[],this.version=0,this.uuid=Cs()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,a=this.stride;s<a;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=ou(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);const i=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=ou(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}}function ou(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=Cs()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}const xn=new O;class ro{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s,this._normalizationScale=e!==void 0?Eo(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)xn.fromBufferAttribute(this,t),xn.applyMatrix4(e),this.setXYZ(t,xn.x,xn.y,xn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)xn.fromBufferAttribute(this,t),xn.applyNormalMatrix(e),this.setXYZ(t,xn.x,xn.y,xn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)xn.fromBufferAttribute(this,t),xn.transformDirection(e),this.setXYZ(t,xn.x,xn.y,xn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,a){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),a=this._normalize(a)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=a,this}clone(e){if(e===void 0){ao("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[s+a])}return new is(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new ro(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){ao("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[s+a])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):rf(e,this.data.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):of(e,this.data.array)}}const lc=new O,Lm=new O,Dm=new je;class Ii{constructor(e=new O(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const s=lc.subVectors(i,t).cross(Lm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){const s=e.delta(lc),a=this.normal.dot(s);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/a;return i===!0&&(r<0||r>1)?null:t.copy(e.start).addScaledVector(s,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||Dm.getNormalMatrix(e),s=this.coplanarPoint(lc).applyMatrix4(e),a=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let Nm=0;class ua extends Ps{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Nm++}),this.uuid=Cs(),this.name="",this.type="Material",this.blending=Ua,this.side=ys,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Oh,this.blendDst=Fh,this.blendEquation=qs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Qe(0,0,0),this.blendAlpha=0,this.depthFunc=Ga,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=sm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ho,this.stencilZFail=Ho,this.stencilZPass=Ho,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){Ke(`Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Ke(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(a){const r=[];for(const o in a){const c=a[o];delete c.metadata,r.push(c)}return r}if(t){const a=s(e.textures),r=s(e.images);a.length>0&&(i.textures=a),r.length>0&&(i.images=r)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Qe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Ii().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Te().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Te().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const s=t.length;i=new Array(s);for(let a=0;a!==s;++a)i[a]=t[a].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class hf extends ua{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Qe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Hs;const ba=new O,Gs=new O,Vs=new O,Ws=new Te,Ea=new Te,ff=new Lt,fr=new O,Ta=new O,pr=new O,cu=new Te,dc=new Te,lu=new Te;class pf extends Cn{constructor(e=new hf){if(super(),this.isSprite=!0,this.type="Sprite",Hs===void 0){Hs=new _n;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new km(t,5);Hs.setIndex([0,1,2,0,2,3]),Hs.setAttribute("position",new ro(i,3,0,!1)),Hs.setAttribute("uv",new ro(i,2,3,!1))}this.geometry=Hs,this.material=e,this.center=new Te(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&mt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Gs.setFromMatrixScale(this.matrixWorld),ff.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Vs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Gs.multiplyScalar(-Vs.z);const i=this.material.rotation;let s,a;i!==0&&(a=Math.cos(i),s=Math.sin(i));const r=this.center;mr(fr.set(-.5,-.5,0),Vs,r,Gs,s,a),mr(Ta.set(.5,-.5,0),Vs,r,Gs,s,a),mr(pr.set(.5,.5,0),Vs,r,Gs,s,a),cu.set(0,0),dc.set(1,0),lu.set(1,1);let o=e.ray.intersectTriangle(fr,Ta,pr,!1,ba);if(o===null&&(mr(Ta.set(-.5,.5,0),Vs,r,Gs,s,a),dc.set(0,1),o=e.ray.intersectTriangle(fr,pr,Ta,!1,ba),o===null))return;const c=e.ray.origin.distanceTo(ba);c<e.near||c>e.far||t.push({distance:c,point:ba.clone(),uv:Li.getInterpolation(ba,fr,Ta,pr,cu,dc,lu,new Te),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){const t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}}function mr(n,e,t,i,s,a){Ws.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(Ea.x=a*Ws.x-s*Ws.y,Ea.y=s*Ws.x+a*Ws.y):Ea.copy(Ws),n.copy(e),n.x+=Ea.x,n.y+=Ea.y,n.applyMatrix4(ff)}const Pi=new O,uc=new O,gr=new O,_r=new O;class mf{constructor(e=new O,t=new O(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Pi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Pi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Pi.copy(this.origin).addScaledVector(this.direction,t),Pi.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){uc.copy(e).add(t).multiplyScalar(.5),gr.copy(t).sub(e).normalize(),_r.copy(this.origin).sub(uc);const a=e.distanceTo(t)*.5,r=-this.direction.dot(gr),o=_r.dot(this.direction),c=-_r.dot(gr),l=_r.lengthSq(),d=Math.abs(1-r*r);let u,h,p,_;if(d>0)if(u=r*c-o,h=r*o-c,_=a*d,u>=0)if(h>=-_)if(h<=_){const v=1/d;u*=v,h*=v,p=u*(u+r*h+2*o)+h*(r*u+h+2*c)+l}else h=a,u=Math.max(0,-(r*h+o)),p=-u*u+h*(h+2*c)+l;else h=-a,u=Math.max(0,-(r*h+o)),p=-u*u+h*(h+2*c)+l;else h<=-_?(u=Math.max(0,-(-r*a+o)),h=u>0?-a:Math.min(Math.max(-a,-c),a),p=-u*u+h*(h+2*c)+l):h<=_?(u=0,h=Math.min(Math.max(-a,-c),a),p=h*(h+2*c)+l):(u=Math.max(0,-(r*a+o)),h=u>0?a:Math.min(Math.max(-a,-c),a),p=-u*u+h*(h+2*c)+l);else h=r>0?-a:a,u=Math.max(0,-(r*h+o)),p=-u*u+h*(h+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(uc).addScaledVector(gr,h),p}intersectSphere(e,t){if(e.radius<0)return null;Pi.subVectors(e.center,this.origin);const i=Pi.dot(this.direction),s=Pi.dot(Pi)-i*i,a=e.radius*e.radius;if(s>a)return null;const r=Math.sqrt(a-s),o=i-r,c=i+r;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,a,r,o,c;const l=1/this.direction.x,d=1/this.direction.y,u=1/this.direction.z,h=this.origin;return l>=0?(i=(e.min.x-h.x)*l,s=(e.max.x-h.x)*l):(i=(e.max.x-h.x)*l,s=(e.min.x-h.x)*l),d>=0?(a=(e.min.y-h.y)*d,r=(e.max.y-h.y)*d):(a=(e.max.y-h.y)*d,r=(e.min.y-h.y)*d),i>r||a>s||((a>i||isNaN(i))&&(i=a),(r<s||isNaN(s))&&(s=r),u>=0?(o=(e.min.z-h.z)*u,c=(e.max.z-h.z)*u):(o=(e.max.z-h.z)*u,c=(e.min.z-h.z)*u),i>c||o>s)||((o>i||i!==i)&&(i=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Pi)!==null}intersectTriangle(e,t,i,s,a){const r=this.origin,o=this.direction,c=o.x,l=o.y,d=o.z,u=e.x-r.x,h=e.y-r.y,p=e.z-r.z,_=t.x-r.x,v=t.y-r.y,m=t.z-r.z,f=i.x-r.x,y=i.y-r.y,T=i.z-r.z,w=Math.abs(c),P=Math.abs(l),S=Math.abs(d);let g,E,R,M,k,L,D,G,U,V,H,J;if(w>=P&&w>=S?(R=c,L=u,U=_,J=f,c>=0?(g=l,E=d,M=h,k=p,D=v,G=m,V=y,H=T):(g=d,E=l,M=p,k=h,D=m,G=v,V=T,H=y)):P>=S?(R=l,L=h,U=v,J=y,l>=0?(g=d,E=c,M=p,k=u,D=m,G=_,V=T,H=f):(g=c,E=d,M=u,k=p,D=_,G=m,V=f,H=T)):(R=d,L=p,U=m,J=T,d>=0?(g=c,E=l,M=u,k=h,D=_,G=v,V=f,H=y):(g=l,E=c,M=h,k=u,D=v,G=_,V=y,H=f)),R===0)return null;const Y=g/R,ee=E/R,de=1/R,Ee=M-Y*L,Je=k-ee*L,j=D-Y*U,ge=G-ee*U,Se=V-Y*J,ke=H-ee*J,fe=Se*ge-ke*j,Ge=Ee*ke-Je*Se,Nt=j*Je-ge*Ee;if(s){if(fe<0||Ge<0||Nt<0)return null}else if((fe<0||Ge<0||Nt<0)&&(fe>0||Ge>0||Nt>0))return null;const Le=fe+Ge+Nt;if(Le===0)return null;const ft=de*(fe*L+Ge*U+Nt*J);return(Le>0?ft<0:ft>0)?null:this.at(ft/Le,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Xt extends ua{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new as,this.combine=Bh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const du=new Lt,fs=new mf,vr=new sd,uu=new O,yr=new O,xr=new O,Sr=new O,hu=new O,fu=new O,pu=new O,wr=new Te,Mr=new Te,br=new Te,hc=new Ot,Er=new Ot,mu=new O,Tr=new O;class x extends Cn{constructor(e=new _n,t=new Xt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){const o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){const s=this.geometry,a=s.attributes[e],r=s.morphAttributes[e],o=s.morphTargetsRelative;i.fromBufferAttribute(a,t);const c=this.morphTargetInfluences;if(r&&c){Er.setScalar(0);for(let l=0,d=r.length;l<d;l++){const u=c[l];u!==0&&(hc.fromBufferAttribute(r[l],t),o?Er.addScaledVector(hc,u):Er.addScaledVector(hc.sub(i),u))}i.add(Er)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,s=this.material,a=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),vr.copy(i.boundingSphere),vr.applyMatrix4(a),fs.copy(e.ray).recast(e.near),!(vr.containsPoint(fs.origin)===!1&&(fs.intersectSphere(vr,uu)===null||fs.origin.distanceToSquared(uu)>(e.far-e.near)**2))&&(du.copy(a).invert(),fs.copy(e.ray).applyMatrix4(du),!(i.boundingBox!==null&&fs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,fs)))}_computeIntersections(e,t,i){let s;const a=this.geometry,r=this.material,o=a.index,c=a.attributes.position,l=a.attributes.uv,d=a.attributes.uv1,u=a.attributes.normal,h=a.groups,p=a.drawRange;if(o!==null)if(Array.isArray(r))for(let _=0,v=h.length;_<v;_++){const m=h[_],f=r[m.materialIndex],y=Math.max(m.start,p.start),T=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let w=y,P=T;w<P;w+=3){const S=o.getX(w),g=o.getX(w+1),E=o.getX(w+2);s=Ar(this,f,e,i,l,d,u,S,g,E),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const _=Math.max(0,p.start),v=Math.min(o.count,p.start+p.count);for(let m=_,f=v;m<f;m+=3){const y=o.getX(m),T=o.getX(m+1),w=o.getX(m+2);s=Ar(this,r,e,i,l,d,u,y,T,w),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(r))for(let _=0,v=h.length;_<v;_++){const m=h[_],f=r[m.materialIndex],y=Math.max(m.start,p.start),T=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let w=y,P=T;w<P;w+=3){const S=w,g=w+1,E=w+2;s=Ar(this,f,e,i,l,d,u,S,g,E),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const _=Math.max(0,p.start),v=Math.min(c.count,p.start+p.count);for(let m=_,f=v;m<f;m+=3){const y=m,T=m+1,w=m+2;s=Ar(this,r,e,i,l,d,u,y,T,w),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}}function Um(n,e,t,i,s,a,r,o){let c;if(e.side===Pn?c=i.intersectTriangle(r,a,s,!0,o):c=i.intersectTriangle(s,a,r,e.side===ys,o),c===null)return null;Tr.copy(o),Tr.applyMatrix4(n.matrixWorld);const l=t.ray.origin.distanceTo(Tr);return l<t.near||l>t.far?null:{distance:l,point:Tr.clone(),object:n}}function Ar(n,e,t,i,s,a,r,o,c,l){n.getVertexAttribute("position",o,yr),n.getVertexAttribute("position",c,xr),n.getVertexAttribute("position",l,Sr);const d=Um(n,e,t,i,yr,xr,Sr,mu);if(d){const u=new O;Li.getBarycoord(mu,yr,xr,Sr,u),s&&(n.getVertexAttribute("uv",o,wr),n.getVertexAttribute("uv",c,Mr),n.getVertexAttribute("uv",l,br),d.uv=new Te().addScaledVector(wr,u.x).addScaledVector(Mr,u.y).addScaledVector(br,u.z)),a&&(n.getVertexAttribute("uv1",o,wr),n.getVertexAttribute("uv1",c,Mr),n.getVertexAttribute("uv1",l,br),d.uv1=new Te().addScaledVector(wr,u.x).addScaledVector(Mr,u.y).addScaledVector(br,u.z)),r&&(n.getVertexAttribute("normal",o,hu),n.getVertexAttribute("normal",c,fu),n.getVertexAttribute("normal",l,pu),d.normal=new O().addScaledVector(hu,u.x).addScaledVector(fu,u.y).addScaledVector(pu,u.z),d.normal.dot(i.direction)>0&&d.normal.multiplyScalar(-1));const h={a:o,b:c,c:l,normal:new O,materialIndex:0};Li.getNormal(yr,xr,Sr,h.normal),d.face=h,d.barycoord=u}return d}class Om extends cn{constructor(e=null,t=1,i=1,s,a,r,o,c,l=Gt,d=Gt,u,h){super(null,r,o,c,l,d,s,a,u,h),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const ps=new sd,Fm=new Te(.5,.5),Rr=new O;class $a{constructor(e=new Ii,t=new Ii,i=new Ii,s=new Ii,a=new Ii,r=new Ii){this.planes=[e,t,i,s,a,r]}set(e,t,i,s,a,r){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(a),o[5].copy(r),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=ti,i=!1){const s=this.planes,a=e.elements,r=a[0],o=a[1],c=a[2],l=a[3],d=a[4],u=a[5],h=a[6],p=a[7],_=a[8],v=a[9],m=a[10],f=a[11],y=a[12],T=a[13],w=a[14],P=a[15];if(s[0].setComponents(l-r,p-d,f-_,P-y).normalize(),s[1].setComponents(l+r,p+d,f+_,P+y).normalize(),s[2].setComponents(l+o,p+u,f+v,P+T).normalize(),s[3].setComponents(l-o,p-u,f-v,P-T).normalize(),i)s[4].setComponents(c,h,m,w).normalize(),s[5].setComponents(l-c,p-h,f-m,P-w).normalize();else if(s[4].setComponents(l-c,p-h,f-m,P-w).normalize(),t===ti)s[5].setComponents(l+c,p+h,f+m,P+w).normalize();else if(t===Za)s[5].setComponents(c,h,m,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ps.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ps.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ps)}intersectsSprite(e){ps.center.set(0,0,0);const t=Fm.distanceTo(e.center);return ps.radius=.7071067811865476+t,ps.applyMatrix4(e.matrixWorld),this.intersectsSphere(ps)}intersectsSphere(e){const t=this.planes,i=e.center,s=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const s=t[i];if(Rr.x=s.normal.x>0?e.max.x:e.min.x,Rr.y=s.normal.y>0?e.max.y:e.min.y,Rr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Rr)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const gu=new Lt;class ad{constructor(){this.coordinateSystem=ti,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){const a=t[s];gu.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),i[s]===void 0&&(i[s]=new $a),i[s].setFromProjectionMatrix(gu,a.coordinateSystem,a.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new $a),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new ad().copy(this)}}class gf extends cn{constructor(e=[],t=ss,i,s,a,r,o,c,l,d){super(e,t,i,s,a,r,o,c,l,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class ha extends cn{constructor(e,t,i,s,a,r,o,c,l){super(e,t,i,s,a,r,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ia extends cn{constructor(e,t,i=yi,s,a,r,o=Gt,c=Gt,l,d=Vi,u=1){if(d!==Vi&&d!==ki)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const h={width:e,height:t,depth:u};super(h,s,a,r,o,c,d,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new nd(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class _f extends ia{constructor(e,t=yi,i=ss,s,a,r=Gt,o=Gt,c,l=Vi){const d={width:e,height:e,depth:1},u=[d,d,d,d,d,d];super(e,e,t,i,s,a,r,o,c,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class vf extends cn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class q extends _n{constructor(e=1,t=1,i=1,s=1,a=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:a,depthSegments:r};const o=this;s=Math.floor(s),a=Math.floor(a),r=Math.floor(r);const c=[],l=[],d=[],u=[];let h=0,p=0;_("z","y","x",-1,-1,i,t,e,r,a,0),_("z","y","x",1,-1,i,t,-e,r,a,1),_("x","z","y",1,1,e,i,t,s,r,2),_("x","z","y",1,-1,e,i,-t,s,r,3),_("x","y","z",1,-1,e,t,i,s,a,4),_("x","y","z",-1,-1,e,t,-i,s,a,5),this.setIndex(c),this.setAttribute("position",new _t(l,3)),this.setAttribute("normal",new _t(d,3)),this.setAttribute("uv",new _t(u,2));function _(v,m,f,y,T,w,P,S,g,E,R){const M=w/g,k=P/E,L=w/2,D=P/2,G=S/2,U=g+1,V=E+1;let H=0,J=0;const Y=new O;for(let ee=0;ee<V;ee++){const de=ee*k-D;for(let Ee=0;Ee<U;Ee++){const Je=Ee*M-L;Y[v]=Je*y,Y[m]=de*T,Y[f]=G,l.push(Y.x,Y.y,Y.z),Y[v]=0,Y[m]=0,Y[f]=S>0?1:-1,d.push(Y.x,Y.y,Y.z),u.push(Ee/g),u.push(1-ee/E),H+=1}}for(let ee=0;ee<E;ee++)for(let de=0;de<g;de++){const Ee=h+de+U*ee,Je=h+de+U*(ee+1),j=h+(de+1)+U*(ee+1),ge=h+(de+1)+U*ee;c.push(Ee,Je,ge),c.push(Je,j,ge),J+=6}o.addGroup(p,J,R),p+=J,h+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new q(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class jn extends _n{constructor(e=1,t=1,i=4,s=8,a=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:s,heightSegments:a},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),a=Math.max(1,Math.floor(a));const r=[],o=[],c=[],l=[],d=t/2,u=Math.PI/2*e,h=t,p=2*u+h,_=i*2+a,v=s+1,m=new O,f=new O;for(let y=0;y<=_;y++){let T=0,w=0,P=0,S=0;if(y<=i){const R=y/i,M=R*Math.PI/2;w=-d-e*Math.cos(M),P=e*Math.sin(M),S=-e*Math.cos(M),T=R*u}else if(y<=i+a){const R=(y-i)/a;w=-d+R*t,P=e,S=0,T=u+R*h}else{const R=(y-i-a)/i,M=R*Math.PI/2;w=d+e*Math.sin(M),P=e*Math.cos(M),S=e*Math.sin(M),T=u+h+R*u}const g=Math.max(0,Math.min(1,T/p));let E=0;y===0?E=-.5/s:y===_&&(E=.5/s);for(let R=0;R<=s;R++){const M=R/s,k=M*Math.PI*2,L=Math.sin(k),D=Math.cos(k);f.x=-P*D,f.y=w,f.z=P*L,o.push(f.x,f.y,f.z),m.set(-P*D,S,P*L),m.normalize(),c.push(m.x,m.y,m.z),l.push(M+E,g)}if(y>0){const R=(y-1)*v;for(let M=0;M<s;M++){const k=R+M,L=R+M+1,D=y*v+M,G=y*v+M+1;r.push(k,L,D),r.push(L,G,D)}}}this.setIndex(r),this.setAttribute("position",new _t(o,3)),this.setAttribute("normal",new _t(c,3)),this.setAttribute("uv",new _t(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new jn(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class To extends _n{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);const a=[],r=[],o=[],c=[],l=new O,d=new Te;r.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let u=0,h=3;u<=t;u++,h+=3){const p=i+u/t*s;l.x=e*Math.cos(p),l.y=e*Math.sin(p),r.push(l.x,l.y,l.z),o.push(0,0,1),d.x=(r[h]/e+1)/2,d.y=(r[h+1]/e+1)/2,c.push(d.x,d.y)}for(let u=1;u<=t;u++)a.push(u,u+1,0);this.setIndex(a),this.setAttribute("position",new _t(r,3)),this.setAttribute("normal",new _t(o,3)),this.setAttribute("uv",new _t(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new To(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class re extends _n{constructor(e=1,t=1,i=1,s=32,a=1,r=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:a,openEnded:r,thetaStart:o,thetaLength:c};const l=this;s=Math.floor(s),a=Math.floor(a);const d=[],u=[],h=[],p=[];let _=0;const v=[],m=i/2;let f=0;y(),r===!1&&(e>0&&T(!0),t>0&&T(!1)),this.setIndex(d),this.setAttribute("position",new _t(u,3)),this.setAttribute("normal",new _t(h,3)),this.setAttribute("uv",new _t(p,2));function y(){const w=new O,P=new O;let S=0;const g=(t-e)/i;for(let E=0;E<=a;E++){const R=[],M=E/a,k=M*(t-e)+e;for(let L=0;L<=s;L++){const D=L/s,G=D*c+o,U=Math.sin(G),V=Math.cos(G);P.x=k*U,P.y=-M*i+m,P.z=k*V,u.push(P.x,P.y,P.z),w.set(U,g,V).normalize(),h.push(w.x,w.y,w.z),p.push(D,1-M),R.push(_++)}v.push(R)}for(let E=0;E<s;E++)for(let R=0;R<a;R++){const M=v[R][E],k=v[R+1][E],L=v[R+1][E+1],D=v[R][E+1];(e>0||R!==0)&&(d.push(M,k,D),S+=3),(t>0||R!==a-1)&&(d.push(k,L,D),S+=3)}l.addGroup(f,S,0),f+=S}function T(w){const P=_,S=new Te,g=new O;let E=0;const R=w===!0?e:t,M=w===!0?1:-1;for(let L=1;L<=s;L++)u.push(0,m*M,0),h.push(0,M,0),p.push(.5,.5),_++;const k=_;for(let L=0;L<=s;L++){const G=L/s*c+o,U=Math.cos(G),V=Math.sin(G);g.x=R*V,g.y=m*M,g.z=R*U,u.push(g.x,g.y,g.z),h.push(0,M,0),S.x=U*.5+.5,S.y=V*.5*M+.5,p.push(S.x,S.y),_++}for(let L=0;L<s;L++){const D=P+L,G=k+L;w===!0?d.push(G,G+1,D):d.push(G+1,G,D),E+=3}l.addGroup(f,E,w===!0?1:2),f+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new re(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class On extends re{constructor(e=1,t=1,i=32,s=1,a=!1,r=0,o=Math.PI*2){super(0,e,t,i,s,a,r,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:a,thetaStart:r,thetaLength:o}}static fromJSON(e){return new On(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Ao extends _n{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};const a=[],r=[];o(s),l(i),d(),this.setAttribute("position",new _t(a,3)),this.setAttribute("normal",new _t(a.slice(),3)),this.setAttribute("uv",new _t(r,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(y){const T=new O,w=new O,P=new O;for(let S=0;S<t.length;S+=3)p(t[S+0],T),p(t[S+1],w),p(t[S+2],P),c(T,w,P,y)}function c(y,T,w,P){const S=P+1,g=[];for(let E=0;E<=S;E++){g[E]=[];const R=y.clone().lerp(w,E/S),M=T.clone().lerp(w,E/S),k=S-E;for(let L=0;L<=k;L++)L===0&&E===S?g[E][L]=R:g[E][L]=R.clone().lerp(M,L/k)}for(let E=0;E<S;E++)for(let R=0;R<2*(S-E)-1;R++){const M=Math.floor(R/2);R%2===0?(h(g[E][M+1]),h(g[E+1][M]),h(g[E][M])):(h(g[E][M+1]),h(g[E+1][M+1]),h(g[E+1][M]))}}function l(y){const T=new O;for(let w=0;w<a.length;w+=3)T.x=a[w+0],T.y=a[w+1],T.z=a[w+2],T.normalize().multiplyScalar(y),a[w+0]=T.x,a[w+1]=T.y,a[w+2]=T.z}function d(){const y=new O;for(let T=0;T<a.length;T+=3){y.x=a[T+0],y.y=a[T+1],y.z=a[T+2];const w=m(y)/2/Math.PI+.5,P=f(y)/Math.PI+.5;r.push(w,1-P)}_(),u()}function u(){for(let y=0;y<r.length;y+=6){const T=r[y+0],w=r[y+2],P=r[y+4],S=Math.max(T,w,P),g=Math.min(T,w,P);S>.9&&g<.1&&(T<.2&&(r[y+0]+=1),w<.2&&(r[y+2]+=1),P<.2&&(r[y+4]+=1))}}function h(y){a.push(y.x,y.y,y.z)}function p(y,T){const w=y*3;T.x=e[w+0],T.y=e[w+1],T.z=e[w+2]}function _(){const y=new O,T=new O,w=new O,P=new O,S=new Te,g=new Te,E=new Te;for(let R=0,M=0;R<a.length;R+=9,M+=6){y.set(a[R+0],a[R+1],a[R+2]),T.set(a[R+3],a[R+4],a[R+5]),w.set(a[R+6],a[R+7],a[R+8]),S.set(r[M+0],r[M+1]),g.set(r[M+2],r[M+3]),E.set(r[M+4],r[M+5]),P.copy(y).add(T).add(w).divideScalar(3);const k=m(P);v(S,M+0,y,k),v(g,M+2,T,k),v(E,M+4,w,k)}}function v(y,T,w,P){P<0&&y.x===1&&(r[T]=y.x-1),w.x===0&&w.z===0&&(r[T]=P/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function f(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ao(e.vertices,e.indices,e.radius,e.detail)}}class Ro extends Ao{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,s=1/i,a=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],r=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(a,r,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Ro(e.radius,e.detail)}}class $i{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ke("Curve: .getPoint() not implemented.")}getPointAt(e,t){const i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let i,s=this.getPoint(0),a=0;t.push(0);for(let r=1;r<=e;r++)i=this.getPoint(r/e),a+=i.distanceTo(s),t.push(a),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const i=this.getLengths();let s=0;const a=i.length;let r;t?r=t:r=e*i[a-1];let o=0,c=a-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=i[s]-r,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===r)return s/(a-1);const d=i[s],h=i[s+1]-d,p=(r-d)/h;return(s+p)/(a-1)}getTangent(e,t){let s=e-1e-4,a=e+1e-4;s<0&&(s=0),a>1&&(a=1);const r=this.getPoint(s),o=this.getPoint(a),c=t||(r.isVector2?new Te:new O);return c.copy(o).sub(r).normalize(),c}getTangentAt(e,t){const i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){const i=new O,s=[],a=[],r=[],o=new O,c=new Lt;for(let p=0;p<=e;p++){const _=p/e;s[p]=this.getTangentAt(_,new O)}a[0]=new O,r[0]=new O;let l=Number.MAX_VALUE;const d=Math.abs(s[0].x),u=Math.abs(s[0].y),h=Math.abs(s[0].z);d<=l&&(l=d,i.set(1,0,0)),u<=l&&(l=u,i.set(0,1,0)),h<=l&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),a[0].crossVectors(s[0],o),r[0].crossVectors(s[0],a[0]);for(let p=1;p<=e;p++){if(a[p]=a[p-1].clone(),r[p]=r[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();const _=Math.acos(rt(s[p-1].dot(s[p]),-1,1));a[p].applyMatrix4(c.makeRotationAxis(o,_))}r[p].crossVectors(s[p],a[p])}if(t===!0){let p=Math.acos(rt(a[0].dot(a[e]),-1,1));p/=e,s[0].dot(o.crossVectors(a[0],a[e]))>0&&(p=-p);for(let _=1;_<=e;_++)a[_].applyMatrix4(c.makeRotationAxis(s[_],p*_)),r[_].crossVectors(s[_],a[_])}return{tangents:s,normals:a,binormals:r}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class yf extends $i{constructor(e=0,t=0,i=1,s=1,a=0,r=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=a,this.aEndAngle=r,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new Te){const i=t,s=Math.PI*2;let a=this.aEndAngle-this.aStartAngle;const r=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=s;for(;a>s;)a-=s;a<Number.EPSILON&&(r?a=0:a=s),this.aClockwise===!0&&!r&&(a===s?a=-s:a=a-s);const o=this.aStartAngle+e*a;let c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const d=Math.cos(this.aRotation),u=Math.sin(this.aRotation),h=c-this.aX,p=l-this.aY;c=h*d-p*u+this.aX,l=h*u+p*d+this.aY}return i.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Bm extends yf{constructor(e,t,i,s,a,r){super(e,t,i,i,s,a,r),this.isArcCurve=!0,this.type="ArcCurve"}}function rd(){let n=0,e=0,t=0,i=0;function s(a,r,o,c){n=a,e=o,t=-3*a+3*r-2*o-c,i=2*a-2*r+o+c}return{initCatmullRom:function(a,r,o,c,l){s(r,o,l*(o-a),l*(c-r))},initNonuniformCatmullRom:function(a,r,o,c,l,d,u){let h=(r-a)/l-(o-a)/(l+d)+(o-r)/d,p=(o-r)/d-(c-r)/(d+u)+(c-o)/u;h*=d,p*=d,s(r,o,h,p)},calc:function(a){const r=a*a,o=r*a;return n+e*a+t*r+i*o}}}const _u=new O,vu=new O,fc=new rd,pc=new rd,mc=new rd;class xf extends $i{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new O){const i=t,s=this.points,a=s.length,r=(a-(this.closed?0:1))*e;let o=Math.floor(r),c=r-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/a)+1)*a:c===0&&o===a-1&&(o=a-2,c=1);let l,d;this.closed||o>0?l=s[(o-1)%a]:(vu.subVectors(s[0],s[1]).add(s[0]),l=vu);const u=s[o%a],h=s[(o+1)%a];if(this.closed||o+2<a?d=s[(o+2)%a]:(_u.subVectors(s[a-1],s[a-2]).add(s[a-1]),d=_u),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let _=Math.pow(l.distanceToSquared(u),p),v=Math.pow(u.distanceToSquared(h),p),m=Math.pow(h.distanceToSquared(d),p);v<1e-4&&(v=1),_<1e-4&&(_=v),m<1e-4&&(m=v),fc.initNonuniformCatmullRom(l.x,u.x,h.x,d.x,_,v,m),pc.initNonuniformCatmullRom(l.y,u.y,h.y,d.y,_,v,m),mc.initNonuniformCatmullRom(l.z,u.z,h.z,d.z,_,v,m)}else this.curveType==="catmullrom"&&(fc.initCatmullRom(l.x,u.x,h.x,d.x,this.tension),pc.initCatmullRom(l.y,u.y,h.y,d.y,this.tension),mc.initCatmullRom(l.z,u.z,h.z,d.z,this.tension));return i.set(fc.calc(c),pc.calc(c),mc.calc(c)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(new O().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function yu(n,e,t,i,s){const a=(i-e)*.5,r=(s-t)*.5,o=n*n,c=n*o;return(2*t-2*i+a+r)*c+(-3*t+3*i-2*a-r)*o+a*n+t}function zm(n,e){const t=1-n;return t*t*e}function Hm(n,e){return 2*(1-n)*n*e}function Gm(n,e){return n*n*e}function Oa(n,e,t,i){return zm(n,e)+Hm(n,t)+Gm(n,i)}function Vm(n,e){const t=1-n;return t*t*t*e}function Wm(n,e){const t=1-n;return 3*t*t*n*e}function Zm(n,e){return 3*(1-n)*n*n*e}function $m(n,e){return n*n*n*e}function Fa(n,e,t,i,s){return Vm(n,e)+Wm(n,t)+Zm(n,i)+$m(n,s)}class Xm extends $i{constructor(e=new Te,t=new Te,i=new Te,s=new Te){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new Te){const i=t,s=this.v0,a=this.v1,r=this.v2,o=this.v3;return i.set(Fa(e,s.x,a.x,r.x,o.x),Fa(e,s.y,a.y,r.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class qm extends $i{constructor(e=new O,t=new O,i=new O,s=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new O){const i=t,s=this.v0,a=this.v1,r=this.v2,o=this.v3;return i.set(Fa(e,s.x,a.x,r.x,o.x),Fa(e,s.y,a.y,r.y,o.y),Fa(e,s.z,a.z,r.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Ym extends $i{constructor(e=new Te,t=new Te){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Te){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Te){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Km extends $i{constructor(e=new O,t=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new O){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new O){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Jm extends $i{constructor(e=new Te,t=new Te,i=new Te){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new Te){const i=t,s=this.v0,a=this.v1,r=this.v2;return i.set(Oa(e,s.x,a.x,r.x),Oa(e,s.y,a.y,r.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Sf extends $i{constructor(e=new O,t=new O,i=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new O){const i=t,s=this.v0,a=this.v1,r=this.v2;return i.set(Oa(e,s.x,a.x,r.x),Oa(e,s.y,a.y,r.y),Oa(e,s.z,a.z,r.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Qm extends $i{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Te){const i=t,s=this.points,a=(s.length-1)*e,r=Math.floor(a),o=a-r,c=s[r===0?r:r-1],l=s[r],d=s[r>s.length-2?s.length-1:r+1],u=s[r>s.length-3?s.length-1:r+2];return i.set(yu(o,c.x,l.x,d.x,u.x),yu(o,c.y,l.y,d.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(new Te().fromArray(s))}return this}}var jm=Object.freeze({__proto__:null,ArcCurve:Bm,CatmullRomCurve3:xf,CubicBezierCurve:Xm,CubicBezierCurve3:qm,EllipseCurve:yf,LineCurve:Ym,LineCurve3:Km,QuadraticBezierCurve:Jm,QuadraticBezierCurve3:Sf,SplineCurve:Qm});class od extends Ao{constructor(e=1,t=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new od(e.radius,e.detail)}}class kt extends _n{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};const a=e/2,r=t/2,o=Math.floor(i),c=Math.floor(s),l=o+1,d=c+1,u=e/o,h=t/c,p=[],_=[],v=[],m=[];for(let f=0;f<d;f++){const y=f*h-r;for(let T=0;T<l;T++){const w=T*u-a;_.push(w,-y,0),v.push(0,0,1),m.push(T/o),m.push(1-f/c)}}for(let f=0;f<c;f++)for(let y=0;y<o;y++){const T=y+l*f,w=y+l*(f+1),P=y+1+l*(f+1),S=y+1+l*f;p.push(T,w,S),p.push(w,P,S)}this.setIndex(p),this.setAttribute("position",new _t(_,3)),this.setAttribute("normal",new _t(v,3)),this.setAttribute("uv",new _t(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new kt(e.width,e.height,e.widthSegments,e.heightSegments)}}class fa extends _n{constructor(e=.5,t=1,i=32,s=1,a=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:a,thetaLength:r},i=Math.max(3,i),s=Math.max(1,s);const o=[],c=[],l=[],d=[];let u=e;const h=(t-e)/s,p=new O,_=new Te;for(let v=0;v<=s;v++){for(let m=0;m<=i;m++){const f=a+m/i*r;p.x=u*Math.cos(f),p.y=u*Math.sin(f),c.push(p.x,p.y,p.z),l.push(0,0,1),_.x=(p.x/t+1)/2,_.y=(p.y/t+1)/2,d.push(_.x,_.y)}u+=h}for(let v=0;v<s;v++){const m=v*(i+1);for(let f=0;f<i;f++){const y=f+m,T=y,w=y+i+1,P=y+i+2,S=y+1;o.push(T,w,S),o.push(w,P,S)}}this.setIndex(o),this.setAttribute("position",new _t(c,3)),this.setAttribute("normal",new _t(l,3)),this.setAttribute("uv",new _t(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new fa(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class be extends _n{constructor(e=1,t=32,i=16,s=0,a=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:a,thetaStart:r,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const c=Math.min(r+o,Math.PI);let l=0;const d=[],u=new O,h=new O,p=[],_=[],v=[],m=[];for(let f=0;f<=i;f++){const y=[],T=f/i,w=r+T*o,P=e*Math.cos(w),S=Math.sqrt(e*e-P*P);let g=0;f===0&&r===0?g=.5/t:f===i&&c===Math.PI&&(g=-.5/t);for(let E=0;E<=t;E++){const R=E/t,M=s+R*a;u.x=-S*Math.cos(M),u.y=P,u.z=S*Math.sin(M),_.push(u.x,u.y,u.z),h.copy(u).normalize(),v.push(h.x,h.y,h.z),m.push(R+g,1-T),y.push(l++)}d.push(y)}for(let f=0;f<i;f++)for(let y=0;y<t;y++){const T=d[f][y+1],w=d[f][y],P=d[f+1][y],S=d[f+1][y+1];(f!==0||r>0)&&p.push(T,w,S),(f!==i-1||c<Math.PI)&&p.push(w,P,S)}this.setIndex(p),this.setAttribute("position",new _t(_,3)),this.setAttribute("normal",new _t(v,3)),this.setAttribute("uv",new _t(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new be(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class gn extends _n{constructor(e=1,t=.4,i=12,s=48,a=Math.PI*2,r=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:a,thetaStart:r,thetaLength:o},i=Math.floor(i),s=Math.floor(s);const c=[],l=[],d=[],u=[],h=new O,p=new O,_=new O;for(let v=0;v<=i;v++){const m=r+v/i*o;for(let f=0;f<=s;f++){const y=f/s*a;p.x=(e+t*Math.cos(m))*Math.cos(y),p.y=(e+t*Math.cos(m))*Math.sin(y),p.z=t*Math.sin(m),l.push(p.x,p.y,p.z),h.x=e*Math.cos(y),h.y=e*Math.sin(y),_.subVectors(p,h).normalize(),d.push(_.x,_.y,_.z),u.push(f/s),u.push(v/i)}}for(let v=1;v<=i;v++)for(let m=1;m<=s;m++){const f=(s+1)*v+m-1,y=(s+1)*(v-1)+m-1,T=(s+1)*(v-1)+m,w=(s+1)*v+m;c.push(f,y,w),c.push(y,T,w)}this.setIndex(c),this.setAttribute("position",new _t(l,3)),this.setAttribute("normal",new _t(d,3)),this.setAttribute("uv",new _t(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new gn(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}class cd extends _n{constructor(e=new Sf(new O(-1,-1,0),new O(-1,1,0),new O(1,1,0)),t=64,i=1,s=8,a=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:a};const r=e.computeFrenetFrames(t,a);this.tangents=r.tangents,this.normals=r.normals,this.binormals=r.binormals;const o=new O,c=new O,l=new Te;let d=new O;const u=[],h=[],p=[],_=[];v(),this.setIndex(_),this.setAttribute("position",new _t(u,3)),this.setAttribute("normal",new _t(h,3)),this.setAttribute("uv",new _t(p,2));function v(){for(let T=0;T<t;T++)m(T);m(a===!1?t:0),y(),f()}function m(T){d=e.getPointAt(T/t,d);const w=r.normals[T],P=r.binormals[T];for(let S=0;S<=s;S++){const g=S/s*Math.PI*2,E=Math.sin(g),R=-Math.cos(g);c.x=R*w.x+E*P.x,c.y=R*w.y+E*P.y,c.z=R*w.z+E*P.z,c.normalize(),h.push(c.x,c.y,c.z),o.x=d.x+i*c.x,o.y=d.y+i*c.y,o.z=d.z+i*c.z,u.push(o.x,o.y,o.z)}}function f(){for(let T=1;T<=t;T++)for(let w=1;w<=s;w++){const P=(s+1)*(T-1)+(w-1),S=(s+1)*T+(w-1),g=(s+1)*T+w,E=(s+1)*(T-1)+w;_.push(P,S,E),_.push(S,g,E)}}function y(){for(let T=0;T<=t;T++)for(let w=0;w<=s;w++)l.x=T/t,l.y=w/s,p.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new cd(new jm[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}function sa(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const s=n[t][i];if(xu(s))s.isRenderTargetTexture?(Ke("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(xu(s[0])){const a=[];for(let r=0,o=s.length;r<o;r++)a[r]=s[r].clone();e[t][i]=a}else e[t][i]=s.slice();else e[t][i]=s}}return e}function Sn(n){const e={};for(let t=0;t<n.length;t++){const i=sa(n[t]);for(const s in i)e[s]=i[s]}return e}function xu(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function e0(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function wf(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ut.workingColorSpace}const t0={clone:sa,merge:Sn};var n0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,i0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ws extends ua{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=n0,this.fragmentShader=i0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=sa(e.uniforms),this.uniformsGroups=e0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const r=this.uniforms[s].value;r&&r.isTexture?t.uniforms[s]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[s]={type:"m4",value:r.toArray()}:t.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const i in e.uniforms){const s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new Qe().setHex(s.value);break;case"v2":this.uniforms[i].value=new Te().fromArray(s.value);break;case"v3":this.uniforms[i].value=new O().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Ot().fromArray(s.value);break;case"m3":this.uniforms[i].value=new je().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Lt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class s0 extends ws{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class ze extends ua{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Qe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ml,this.normalScale=new Te(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new as,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class vt extends ze{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Te(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Qe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Qe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Qe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return rt(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return ni('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){ni('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class a0 extends ua{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=nm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class r0 extends ua{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class ld extends Cn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Qe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class dd extends ld{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Cn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Qe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const gc=new Lt,Su=new O,wu=new O;class Mf{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Te(512,512),this.mapType=Nn,this.map=null,this.mapPass=null,this.matrix=new Lt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new $a,this._frameExtents=new Te(1,1),this._viewportCount=1,this._viewports=[new Ot(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;Su.setFromMatrixPosition(e.matrixWorld),t.position.copy(Su),wu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(wu),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){gc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(gc,e.coordinateSystem,e.reversedDepth);const a=this._frameExtents,r=s?s.z/a.x:1,o=s?s.w/a.y:1,c=s?s.x/a.x:0,l=s?s.y/a.y:0;e.coordinateSystem===Za||e.reversedDepth?t.set(.5*r,0,0,.5*r+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):t.set(.5*r,0,0,.5*r+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),t.multiply(gc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Pr=new O,Cr=new da,ci=new O;class bf extends Cn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Lt,this.projectionMatrix=new Lt,this.projectionMatrixInverse=new Lt,this.coordinateSystem=ti,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Pr,Cr,ci),ci.x===1&&ci.y===1&&ci.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Pr,Cr,ci.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){const s=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(Pr,Cr,ci),ci.x===1&&ci.y===1&&ci.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Pr,Cr,ci.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}}const Ji=new O,Mu=new Te,bu=new Te;class zn extends bf{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=gl*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Go*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return gl*2*Math.atan(Math.tan(Go*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Ji.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ji.x,Ji.y).multiplyScalar(-e/Ji.z),Ji.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ji.x,Ji.y).multiplyScalar(-e/Ji.z)}getViewSize(e,t){return this.getViewBounds(e,Mu,bu),t.subVectors(bu,Mu)}setViewOffset(e,t,i,s,a,r){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Go*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,a=-.5*s;const r=this.view;if(this.view!==null&&this.view.enabled){const c=r.fullWidth,l=r.fullHeight;a+=r.offsetX*s/c,t-=r.offsetY*i/l,s*=r.width/c,i*=r.height/l}const o=this.filmOffset;o!==0&&(a+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class o0 extends Mf{constructor(){super(new zn(90,1,.5,500)),this.isPointLightShadow=!0}}class Po extends ld{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new o0}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class Ef extends bf{constructor(e=-1,t=1,i=1,s=-1,a=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=a,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,a,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let a=i-e,r=i+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=l*this.view.offsetX,r=a+l*this.view.width,o-=d*this.view.offsetY,c=o-d*this.view.height}this.projectionMatrix.makeOrthographic(a,r,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class c0 extends Mf{constructor(){super(new Ef(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class ud extends ld{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Cn.DEFAULT_UP),this.updateMatrix(),this.target=new Cn,this.shadow=new c0}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}const Zs=-90,$s=1;class hd extends Cn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new zn(Zs,$s,e,t);s.layers=this.layers,this.add(s);const a=new zn(Zs,$s,e,t);a.layers=this.layers,this.add(a);const r=new zn(Zs,$s,e,t);r.layers=this.layers,this.add(r);const o=new zn(Zs,$s,e,t);o.layers=this.layers,this.add(o);const c=new zn(Zs,$s,e,t);c.layers=this.layers,this.add(c);const l=new zn(Zs,$s,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,s,a,r,o,c]=t;for(const l of t)this.remove(l);if(e===ti)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Za)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[a,r,o,c,l,d]=this.children,u=e.getRenderTarget(),h=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;const v=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(i,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),i.texture.mipmapsAutoUpdate=v,e.setRenderTarget(i,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,d),e.setRenderTarget(u,h,p),e.xr.enabled=_,i.texture.needsPMREMUpdate=!0}}class l0 extends zn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}const Eu=new Lt;class d0{constructor(e,t,i=0,s=1/0){this.ray=new mf(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new id,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):mt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Eu.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Eu),this}intersectObject(e,t=!0,i=[]){return vl(e,this,i,t),i.sort(Tu),i}intersectObjects(e,t=!0,i=[]){for(let s=0,a=e.length;s<a;s++)vl(e[s],this,i,t);return i.sort(Tu),i}}function Tu(n,e){return n.distance-e.distance}function vl(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){const a=n.children;for(let r=0,o=a.length;r<o;r++)vl(a[r],e,t,!0)}}function Au(n,e,t,i){const s=u0(i);switch(t){case Jh:return n*e;case jh:return n*e/s.components*s.byteLength;case jl:return n*e/s.components*s.byteLength;case Ss:return n*e*2/s.components*s.byteLength;case ed:return n*e*2/s.components*s.byteLength;case Qh:return n*e*3/s.components*s.byteLength;case fi:return n*e*4/s.components*s.byteLength;case td:return n*e*4/s.components*s.byteLength;case Hr:case Gr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Vr:case Wr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case zc:case Gc:return Math.max(n,16)*Math.max(e,8)/4;case Bc:case Hc:return Math.max(n,8)*Math.max(e,8)/2;case Vc:case Wc:case $c:case Xc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Zc:case eo:case qc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Yc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Kc:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Jc:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Qc:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case jc:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case el:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case tl:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case nl:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case il:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case sl:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case al:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case rl:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case ol:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case cl:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case ll:case dl:case ul:return Math.ceil(n/4)*Math.ceil(e/4)*16;case hl:case fl:return Math.ceil(n/4)*Math.ceil(e/4)*8;case to:case pl:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function u0(n){switch(n){case Nn:case Xh:return{byteLength:1,components:1};case Wa:case qh:case xi:return{byteLength:2,components:1};case Jl:case Ql:return{byteLength:2,components:4};case yi:case Kl:case Qn:return{byteLength:4,components:1};case Yh:case Kh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ql}}));typeof window<"u"&&(window.__THREE__?Ke("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ql);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Tf(){let n=null,e=!1,t=null,i=null;function s(a,r){i=n.requestAnimationFrame(s),t(a,r)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){n=a}}}function h0(n){const e=new WeakMap;function t(c,l){const d=c.array,u=c.usage,h=d.byteLength,p=n.createBuffer();n.bindBuffer(l,p),n.bufferData(l,d,u),c.onUploadCallback();let _;if(d instanceof Float32Array)_=n.FLOAT;else if(typeof Float16Array<"u"&&d instanceof Float16Array)_=n.HALF_FLOAT;else if(d instanceof Uint16Array)_=n.UNSIGNED_SHORT;else if(d instanceof Int16Array)_=n.SHORT;else if(d instanceof Uint32Array)_=n.UNSIGNED_INT;else if(d instanceof Int32Array)_=n.INT;else if(d instanceof Int8Array)_=n.BYTE;else if(d instanceof Uint8Array)_=n.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)_=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:p,type:_,bytesPerElement:d.BYTES_PER_ELEMENT,version:c.version,size:h}}function i(c,l,d){const u=l.array,h=l.updateRanges;if(n.bindBuffer(d,c),h.length===0)n.bufferSubData(d,0,u);else{h.sort(s);let p=0;for(let _=1;_<h.length;_++){const v=h[p],m=h[_];m.start<=v.start+v.count+1?v.count=Math.max(v.count,m.start+m.count-v.start):(++p,h[p]=m)}h.length=p+1;for(let _=0,v=h.length;_<v;_++){const m=h[_];n.bufferSubData(d,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(c,l){return c.start-l.start}function a(c){return c.isInterleavedBufferAttribute&&(c=c.data),e.get(c)}function r(c){c.isInterleavedBufferAttribute&&(c=c.data);const l=e.get(c);l&&(n.deleteBuffer(l.buffer),e.delete(c))}function o(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){const u=e.get(c);(!u||u.version<c.version)&&e.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}const d=e.get(c);if(d===void 0)e.set(c,t(c,l));else if(d.version<c.version){if(d.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(d.buffer,c,l),d.version=c.version}}return{get:a,remove:r,update:o}}var f0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,p0=`#ifdef USE_ALPHAHASH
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
#endif`,m0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,g0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,_0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,v0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,y0=`#ifdef USE_AOMAP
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
#endif`,x0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,S0=`#ifdef USE_BATCHING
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
#endif`,w0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,M0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,b0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,E0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,T0=`#ifdef USE_IRIDESCENCE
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
#endif`,A0=`#ifdef USE_BUMPMAP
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
#endif`,R0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,P0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,C0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,I0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,k0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,L0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,D0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,N0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,U0=`#define PI 3.141592653589793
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
} // validated`,O0=`vec3 transformedNormal = objectNormal;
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
#endif`,F0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,B0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,z0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,H0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,G0="gl_FragColor = linearToOutputTexel( gl_FragColor );",V0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,W0=`#ifdef USE_ENVMAP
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
#endif`,Z0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,$0=`#ifdef USE_ENVMAP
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
#endif`,X0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,q0=`#ifdef USE_ENVMAP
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
#endif`,Y0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,K0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,J0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Q0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,j0=`#ifdef USE_GRADIENTMAP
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
}`,eg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,tg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ng=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ig=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,sg=`#ifdef USE_ANISOTROPY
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
#endif`,ag=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,rg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,og=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,cg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lg=`PhysicalMaterial material;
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
#endif`,dg=`uniform sampler2D dfgLUT;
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
}`,ug=`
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
#endif`,hg=`#if defined( RE_IndirectDiffuse )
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
#endif`,fg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,pg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,mg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,gg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_g=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,yg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,xg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Sg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,wg=`#if defined( USE_POINTS_UV )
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
#endif`,Mg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,bg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Eg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Tg=`#if defined( USE_MORPHCOLORS )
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
#endif`,Ag=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Rg=`#ifdef USE_MORPHTARGETS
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
#endif`,Pg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Cg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ig=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,kg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Lg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Dg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Ng=`#ifdef USE_NORMALMAP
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
#endif`,Ug=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Og=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Fg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Bg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,zg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Hg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Gg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Vg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Wg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Zg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,$g=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Xg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,qg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Yg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Kg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Jg=`float getShadowMask() {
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
}`,Qg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,jg=`#ifdef USE_SKINNING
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
#endif`,e_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,t_=`#ifdef USE_SKINNING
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
#endif`,n_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,i_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,s_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,a_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,r_=`#ifdef USE_TRANSMISSION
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
#endif`,o_=`#ifdef USE_TRANSMISSION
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
#endif`,c_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,l_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,d_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,u_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const h_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,f_=`uniform sampler2D t2D;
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
}`,p_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,m_=`uniform float backgroundBlurriness;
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
}`,g_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,__=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,v_=`#include <common>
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
}`,y_=`#if DEPTH_PACKING == 3200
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
}`,x_=`#define DISTANCE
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
}`,S_=`#define DISTANCE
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
}`,w_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,M_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,b_=`uniform float scale;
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
}`,E_=`uniform vec3 diffuse;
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
}`,T_=`#include <common>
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
}`,A_=`uniform vec3 diffuse;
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
}`,R_=`#define LAMBERT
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
}`,P_=`#define LAMBERT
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
}`,C_=`#define MATCAP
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
}`,I_=`#define MATCAP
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
}`,k_=`#define NORMAL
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
}`,L_=`#define NORMAL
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
}`,D_=`#define PHONG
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
}`,N_=`#define PHONG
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
}`,U_=`#define STANDARD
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
}`,O_=`#define STANDARD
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
}`,F_=`#define TOON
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
}`,B_=`#define TOON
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
}`,z_=`uniform float size;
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
}`,H_=`uniform vec3 diffuse;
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
}`,G_=`#include <common>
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
}`,V_=`uniform vec3 color;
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
}`,W_=`uniform float rotation;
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
}`,Z_=`uniform vec3 diffuse;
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
}`,at={alphahash_fragment:f0,alphahash_pars_fragment:p0,alphamap_fragment:m0,alphamap_pars_fragment:g0,alphatest_fragment:_0,alphatest_pars_fragment:v0,aomap_fragment:y0,aomap_pars_fragment:x0,batching_pars_vertex:S0,batching_vertex:w0,begin_vertex:M0,beginnormal_vertex:b0,bsdfs:E0,iridescence_fragment:T0,bumpmap_pars_fragment:A0,clipping_planes_fragment:R0,clipping_planes_pars_fragment:P0,clipping_planes_pars_vertex:C0,clipping_planes_vertex:I0,color_fragment:k0,color_pars_fragment:L0,color_pars_vertex:D0,color_vertex:N0,common:U0,defaultnormal_vertex:O0,displacementmap_pars_vertex:F0,displacementmap_vertex:B0,emissivemap_fragment:z0,emissivemap_pars_fragment:H0,colorspace_fragment:G0,colorspace_pars_fragment:V0,envmap_fragment:W0,envmap_common_pars_fragment:Z0,envmap_pars_fragment:$0,envmap_pars_vertex:X0,envmap_physical_pars_fragment:sg,envmap_vertex:q0,fog_vertex:Y0,fog_pars_vertex:K0,fog_fragment:J0,fog_pars_fragment:Q0,gradientmap_pars_fragment:j0,lightmap_pars_fragment:eg,lights_lambert_fragment:tg,lights_lambert_pars_fragment:ng,lights_pars_begin:ig,lights_toon_fragment:ag,lights_toon_pars_fragment:rg,lights_phong_fragment:og,lights_phong_pars_fragment:cg,lights_physical_fragment:lg,lights_physical_pars_fragment:dg,lights_fragment_begin:ug,lights_fragment_maps:hg,lights_fragment_end:fg,lightprobes_pars_fragment:pg,logdepthbuf_fragment:mg,logdepthbuf_pars_fragment:gg,logdepthbuf_pars_vertex:_g,logdepthbuf_vertex:vg,map_fragment:yg,map_pars_fragment:xg,map_particle_fragment:Sg,map_particle_pars_fragment:wg,metalnessmap_fragment:Mg,metalnessmap_pars_fragment:bg,morphinstance_vertex:Eg,morphcolor_vertex:Tg,morphnormal_vertex:Ag,morphtarget_pars_vertex:Rg,morphtarget_vertex:Pg,normal_fragment_begin:Cg,normal_fragment_maps:Ig,normal_pars_fragment:kg,normal_pars_vertex:Lg,normal_vertex:Dg,normalmap_pars_fragment:Ng,clearcoat_normal_fragment_begin:Ug,clearcoat_normal_fragment_maps:Og,clearcoat_pars_fragment:Fg,iridescence_pars_fragment:Bg,opaque_fragment:zg,packing:Hg,premultiplied_alpha_fragment:Gg,project_vertex:Vg,dithering_fragment:Wg,dithering_pars_fragment:Zg,roughnessmap_fragment:$g,roughnessmap_pars_fragment:Xg,shadowmap_pars_fragment:qg,shadowmap_pars_vertex:Yg,shadowmap_vertex:Kg,shadowmask_pars_fragment:Jg,skinbase_vertex:Qg,skinning_pars_vertex:jg,skinning_vertex:e_,skinnormal_vertex:t_,specularmap_fragment:n_,specularmap_pars_fragment:i_,tonemapping_fragment:s_,tonemapping_pars_fragment:a_,transmission_fragment:r_,transmission_pars_fragment:o_,uv_pars_fragment:c_,uv_pars_vertex:l_,uv_vertex:d_,worldpos_vertex:u_,background_vert:h_,background_frag:f_,backgroundCube_vert:p_,backgroundCube_frag:m_,cube_vert:g_,cube_frag:__,depth_vert:v_,depth_frag:y_,distance_vert:x_,distance_frag:S_,equirect_vert:w_,equirect_frag:M_,linedashed_vert:b_,linedashed_frag:E_,meshbasic_vert:T_,meshbasic_frag:A_,meshlambert_vert:R_,meshlambert_frag:P_,meshmatcap_vert:C_,meshmatcap_frag:I_,meshnormal_vert:k_,meshnormal_frag:L_,meshphong_vert:D_,meshphong_frag:N_,meshphysical_vert:U_,meshphysical_frag:O_,meshtoon_vert:F_,meshtoon_frag:B_,points_vert:z_,points_frag:H_,shadow_vert:G_,shadow_frag:V_,sprite_vert:W_,sprite_frag:Z_};class fd extends gi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new gf(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new q(5,5,5),a=new ws({name:"CubemapFromEquirect",uniforms:sa(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Pn,blending:Ks});a.uniforms.tEquirect.value=t;const r=new x(s,a),o=t.minFilter;return t.minFilter===ta&&(t.minFilter=Rn),new hd(1,10,this).update(e,r),t.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){const a=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,i,s);e.setRenderTarget(a)}}class Af{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new hd(1,10,null),this._boxMesh=new x(new q(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===ss||e.mapping===xs?(this._cubemapMaterial===null&&(this._cubemapMaterial=Pu(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Ru(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){const s=this._boxMesh,a=this._cubeCamera;s.material=i,a.renderTarget=e,a.activeMipmapLevel=t;const r=e.width>>t;e.viewport.set(0,0,r,r),a.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Pu(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ru(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function oo(n,e,t){return new fd(n,{minFilter:ta,generateMipmaps:e,type:xi,colorSpace:no,depthBuffer:t})}function pa(n,e,t){return new ws({name:n,uniforms:e,vertexShader:at.cube_vert,fragmentShader:t,side:Pn,blending:Ks,depthTest:!1,depthWrite:!1})}function Ru(n){return pa(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Pu(n){return pa(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}const $_=256,Cu=256,X_=512;class q_{constructor(e){this._cubeMapGenerator=new Af(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){const s=t*9-1,a=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,r=Math.min(Math.max(_l(6/a),16),$_),o=Math.min(2*r,Cu),c=2/o,l=2/r,d=Math.max(Math.sqrt(Math.max(a*a-l*l/3-c*c/6,0)),.25*l);i!==null&&i.width!==r&&(i.dispose(),i=null),i===null&&(i=oo(r,!1,!1),i.texture.minFilter=Rn);const u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Y_());const h=this._blurMaterial.uniforms;return h.envMap.value=u.texture,h.falloff.value=-.5/(d*d),h.level.value=Math.log2(u.width/o),h.sourceSize.value=o,h.radius.value=r>16?Math.ceil(4*d/c):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){const t=e.image,s=e.mapping===ss||e.mapping===xs?t[0].width||t[0].image.width:t.width/8,a=Math.min(Math.max(_l(s),Cu),X_);return this._sourceTarget!==null&&this._sourceTarget.width!==a&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=oo(a,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}}function Y_(){return pa("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}const xe={common:{diffuse:{value:new Qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new je}},envmap:{envMap:{value:null},envMapRotation:{value:new je},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new je},normalScale:{value:new Te(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Qe(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0},uvTransform:{value:new je}},sprite:{diffuse:{value:new Qe(16777215)},opacity:{value:1},center:{value:new Te(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}}},ui={basic:{uniforms:Sn([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.fog]),vertexShader:at.meshbasic_vert,fragmentShader:at.meshbasic_frag},lambert:{uniforms:Sn([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new Qe(0)},envMapIntensity:{value:1}}]),vertexShader:at.meshlambert_vert,fragmentShader:at.meshlambert_frag},phong:{uniforms:Sn([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new Qe(0)},specular:{value:new Qe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:at.meshphong_vert,fragmentShader:at.meshphong_frag},standard:{uniforms:Sn([xe.common,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.roughnessmap,xe.metalnessmap,xe.fog,xe.lights,{emissive:{value:new Qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:at.meshphysical_vert,fragmentShader:at.meshphysical_frag},toon:{uniforms:Sn([xe.common,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.gradientmap,xe.fog,xe.lights,{emissive:{value:new Qe(0)}}]),vertexShader:at.meshtoon_vert,fragmentShader:at.meshtoon_frag},matcap:{uniforms:Sn([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,{matcap:{value:null}}]),vertexShader:at.meshmatcap_vert,fragmentShader:at.meshmatcap_frag},points:{uniforms:Sn([xe.points,xe.fog]),vertexShader:at.points_vert,fragmentShader:at.points_frag},dashed:{uniforms:Sn([xe.common,xe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:at.linedashed_vert,fragmentShader:at.linedashed_frag},depth:{uniforms:Sn([xe.common,xe.displacementmap]),vertexShader:at.depth_vert,fragmentShader:at.depth_frag},normal:{uniforms:Sn([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,{opacity:{value:1}}]),vertexShader:at.meshnormal_vert,fragmentShader:at.meshnormal_frag},sprite:{uniforms:Sn([xe.sprite,xe.fog]),vertexShader:at.sprite_vert,fragmentShader:at.sprite_frag},background:{uniforms:{uvTransform:{value:new je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:at.background_vert,fragmentShader:at.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new je}},vertexShader:at.backgroundCube_vert,fragmentShader:at.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:at.cube_vert,fragmentShader:at.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:at.equirect_vert,fragmentShader:at.equirect_frag},distance:{uniforms:Sn([xe.common,xe.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:at.distance_vert,fragmentShader:at.distance_frag},shadow:{uniforms:Sn([xe.lights,xe.fog,{color:{value:new Qe(0)},opacity:{value:1}}]),vertexShader:at.shadow_vert,fragmentShader:at.shadow_frag}};ui.physical={uniforms:Sn([ui.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new je},clearcoatNormalScale:{value:new Te(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new je},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new je},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new je},sheen:{value:0},sheenColor:{value:new Qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new je},transmissionSamplerSize:{value:new Te},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new je},attenuationDistance:{value:0},attenuationColor:{value:new Qe(0)},specularColor:{value:new Qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new je},anisotropyVector:{value:new Te},anisotropyMap:{value:null},anisotropyMapTransform:{value:new je}}]),vertexShader:at.meshphysical_vert,fragmentShader:at.meshphysical_frag};const Ir={r:0,b:0,g:0},K_=new Lt,Rf=new je;Rf.set(-1,0,0,0,1,0,0,0,1);function J_(n,e,t,i,s,a){const r=new Qe(0);let o=s===!0?0:1,c,l,d=null,u=0,h=null,p=new WeakMap,_=null;function v(P){let S=P.isScene===!0?P.background:null;if(S&&S.isTexture){const g=S.mapping;(g===ss||g===xs||g===Br||g===zr)&&P.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=m(P):S=e.get(S)}return S}function m(P){const S=P.background;let g=p.get(P);g===void 0&&(g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},p.set(P,g));const E=P.backgroundBlurriness;if(g.texture!==S||g.version!==S.pmremVersion||g.blurriness!==E){const R=S.image;if(!(R&&(S.isCubeTexture===!0?R.length===6&&R.includes(void 0)===!1:R.height>0)))return null;_===null&&(_=new q_(n)),g.renderTarget=_.fromTexture(S,E,g.renderTarget),g.texture!==S&&(g.texture!==null&&g.texture.removeEventListener("dispose",g.onTextureDispose),S.addEventListener("dispose",g.onTextureDispose),g.texture=S),g.version=S.pmremVersion,g.blurriness=E}return g.renderTarget.texture}function f(P){let S=!1;const g=v(P);g===null?T(r,o):g&&g.isColor&&(T(g,1),S=!0);const E=n.xr.getEnvironmentBlendMode();E==="additive"?t.buffers.color.setClear(0,0,0,1,a):E==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,a),(n.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function y(P,S){const g=v(S);g&&g.isCubeTexture?(l===void 0&&(l=new x(new q(1,1,1),new ws({name:"BackgroundCubeMaterial",uniforms:sa(ui.backgroundCube.uniforms),vertexShader:ui.backgroundCube.vertexShader,fragmentShader:ui.backgroundCube.fragmentShader,side:Pn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(E,R,M){this.matrixWorld.copyPosition(M.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=g,l.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(K_.makeRotationFromEuler(S.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Rf),l.material.toneMapped=ut.getTransfer(g.colorSpace)!==St,(d!==g||u!==g.version||h!==n.toneMapping)&&(l.material.needsUpdate=!0,d=g,u=g.version,h=n.toneMapping),l.layers.enableAll(),P.unshift(l,l.geometry,l.material,0,0,null)):g&&g.isTexture&&(c===void 0&&(c=new x(new kt(2,2),new ws({name:"BackgroundMaterial",uniforms:sa(ui.background.uniforms),vertexShader:ui.background.vertexShader,fragmentShader:ui.background.fragmentShader,side:ys,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=g,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=ut.getTransfer(g.colorSpace)!==St,g.matrixAutoUpdate===!0&&g.updateMatrix(),c.material.uniforms.uvTransform.value.copy(g.matrix),(d!==g||u!==g.version||h!==n.toneMapping)&&(c.material.needsUpdate=!0,d=g,u=g.version,h=n.toneMapping),c.layers.enableAll(),P.unshift(c,c.geometry,c.material,0,0,null))}function T(P,S){P.getRGB(Ir,wf(n)),t.buffers.color.setClear(Ir.r,Ir.g,Ir.b,S,a)}function w(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,_!==null&&(_.dispose(),_=null)}return{getClearColor:function(){return r},setClearColor:function(P,S=1){r.set(P),o=S,T(r,o)},getClearAlpha:function(){return o},setClearAlpha:function(P){o=P,T(r,o)},render:f,addToRenderList:y,dispose:w}}function Q_(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=h(null);let a=s,r=!1;function o(k,L,D,G,U){let V=!1;const H=u(k,G,D,L);a!==H&&(a=H,l(a.object)),V=p(k,G,D,U),V&&_(k,G,D,U),U!==null&&e.update(U,n.ELEMENT_ARRAY_BUFFER),(V||r)&&(r=!1,w(k,L,D,G),U!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(U).buffer))}function c(){return n.createVertexArray()}function l(k){return n.bindVertexArray(k)}function d(k){return n.deleteVertexArray(k)}function u(k,L,D,G){const U=G.wireframe===!0;let V=i[L.id];V===void 0&&(V={},i[L.id]=V);const H=k.isInstancedMesh===!0?k.id:0;let J=V[H];J===void 0&&(J={},V[H]=J);let Y=J[D.id];Y===void 0&&(Y={},J[D.id]=Y);let ee=Y[U];return ee===void 0&&(ee=h(c()),Y[U]=ee),ee}function h(k){const L=[],D=[],G=[];for(let U=0;U<t;U++)L[U]=0,D[U]=0,G[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:D,attributeDivisors:G,object:k,attributes:{},index:null}}function p(k,L,D,G){const U=a.attributes,V=L.attributes;let H=0;const J=D.getAttributes();for(const Y in J)if(J[Y].location>=0){const de=U[Y];let Ee=V[Y];if(Ee===void 0&&(Y==="instanceMatrix"&&k.instanceMatrix&&(Ee=k.instanceMatrix),Y==="instanceColor"&&k.instanceColor&&(Ee=k.instanceColor)),de===void 0||de.attribute!==Ee||Ee&&de.data!==Ee.data)return!0;H++}return a.attributesNum!==H||a.index!==G}function _(k,L,D,G){const U={},V=L.attributes;let H=0;const J=D.getAttributes();for(const Y in J)if(J[Y].location>=0){let de=V[Y];de===void 0&&(Y==="instanceMatrix"&&k.instanceMatrix&&(de=k.instanceMatrix),Y==="instanceColor"&&k.instanceColor&&(de=k.instanceColor));const Ee={};Ee.attribute=de,de&&de.data&&(Ee.data=de.data),U[Y]=Ee,H++}a.attributes=U,a.attributesNum=H,a.index=G}function v(){const k=a.newAttributes;for(let L=0,D=k.length;L<D;L++)k[L]=0}function m(k){f(k,0)}function f(k,L){const D=a.newAttributes,G=a.enabledAttributes,U=a.attributeDivisors;D[k]=1,G[k]===0&&(n.enableVertexAttribArray(k),G[k]=1),U[k]!==L&&(n.vertexAttribDivisor(k,L),U[k]=L)}function y(){const k=a.newAttributes,L=a.enabledAttributes;for(let D=0,G=L.length;D<G;D++)L[D]!==k[D]&&(n.disableVertexAttribArray(D),L[D]=0)}function T(k,L,D,G,U,V,H){H===!0?n.vertexAttribIPointer(k,L,D,U,V):n.vertexAttribPointer(k,L,D,G,U,V)}function w(k,L,D,G){v();const U=G.attributes,V=D.getAttributes(),H=L.defaultAttributeValues;for(const J in V){const Y=V[J];if(Y.location>=0){let ee=U[J];if(ee===void 0&&(J==="instanceMatrix"&&k.instanceMatrix&&(ee=k.instanceMatrix),J==="instanceColor"&&k.instanceColor&&(ee=k.instanceColor)),ee!==void 0){const de=ee.normalized,Ee=ee.itemSize,Je=e.get(ee);if(Je===void 0)continue;const j=Je.buffer,ge=Je.type,Se=Je.bytesPerElement,ke=ge===n.INT||ge===n.UNSIGNED_INT||ee.gpuType===Kl;if(ee.isInterleavedBufferAttribute){const fe=ee.data,Ge=fe.isInterleavedBuffer===!0?fe.stride:fe.itemSize,Nt=ee.offset;if(fe.isInstancedInterleavedBuffer||fe.isInstancedBufferAttribute){for(let Le=0;Le<Y.locationSize;Le++)f(Y.location+Le,fe.meshPerAttribute);k.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=fe.meshPerAttribute*fe.count)}else for(let Le=0;Le<Y.locationSize;Le++)m(Y.location+Le);n.bindBuffer(n.ARRAY_BUFFER,j);for(let Le=0;Le<Y.locationSize;Le++)T(Y.location+Le,Ee/Y.locationSize,ge,de,Ge*Se,(Nt+Ee/Y.locationSize*Le)*Se,ke)}else{if(ee.isInstancedBufferAttribute){for(let fe=0;fe<Y.locationSize;fe++)f(Y.location+fe,ee.meshPerAttribute);k.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let fe=0;fe<Y.locationSize;fe++)m(Y.location+fe);n.bindBuffer(n.ARRAY_BUFFER,j);for(let fe=0;fe<Y.locationSize;fe++)T(Y.location+fe,Ee/Y.locationSize,ge,de,Ee*Se,Ee/Y.locationSize*fe*Se,ke)}}else if(H!==void 0){const de=H[J];if(de!==void 0)switch(de.length){case 2:n.vertexAttrib2fv(Y.location,de);break;case 3:n.vertexAttrib3fv(Y.location,de);break;case 4:n.vertexAttrib4fv(Y.location,de);break;default:n.vertexAttrib1fv(Y.location,de)}}}}y()}function P(){R();for(const k in i){const L=i[k];for(const D in L){const G=L[D];for(const U in G){const V=G[U];for(const H in V)d(V[H].object),delete V[H];delete G[U]}}delete i[k]}}function S(k){if(i[k.id]===void 0)return;const L=i[k.id];for(const D in L){const G=L[D];for(const U in G){const V=G[U];for(const H in V)d(V[H].object),delete V[H];delete G[U]}}delete i[k.id]}function g(k){for(const L in i){const D=i[L];for(const G in D){const U=D[G];if(U[k.id]===void 0)continue;const V=U[k.id];for(const H in V)d(V[H].object),delete V[H];delete U[k.id]}}}function E(k){for(const L in i){const D=i[L],G=k.isInstancedMesh===!0?k.id:0,U=D[G];if(U!==void 0){for(const V in U){const H=U[V];for(const J in H)d(H[J].object),delete H[J];delete U[V]}delete D[G],Object.keys(D).length===0&&delete i[L]}}}function R(){M(),r=!0,a!==s&&(a=s,l(a.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:R,resetDefaultState:M,dispose:P,releaseStatesOfGeometry:S,releaseStatesOfObject:E,releaseStatesOfProgram:g,initAttributes:v,enableAttribute:m,disableUnusedAttributes:y}}function j_(n,e,t){let i;function s(c){i=c}function a(c,l){n.drawArrays(i,c,l),t.update(l,i,1)}function r(c,l,d){d!==0&&(n.drawArraysInstanced(i,c,l,d),t.update(l,i,d))}function o(c,l,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,d);let h=0;for(let p=0;p<d;p++)h+=l[p];t.update(h,i,1)}this.setMode=s,this.render=a,this.renderInstances=r,this.renderMultiDraw=o}function ev(n,e,t,i){let s;function a(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const g=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(g){return!(g!==fi&&i.convert(g)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(g){const E=g===xi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(g!==Nn&&g!==Qn&&!E&&i.convert(g)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function c(g){if(g==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const d=c(l);d!==l&&(Ke("WebGLRenderer:",l,"not supported, using",d,"instead."),l=d);const u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&Ke("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&Ke("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),f=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),T=n.getParameter(n.MAX_VARYING_VECTORS),w=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),P=n.getParameter(n.MAX_SAMPLES),S=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:r,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:u,maxTextures:p,maxVertexTextures:_,maxTextureSize:v,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:y,maxVaryings:T,maxFragmentUniforms:w,maxSamples:P,samples:S}}function tv(n){const e=this;let t=null,i=0,s=!1,a=!1;const r=new Ii,o=new je,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,h){const p=u.length!==0||h||i!==0||s;return s=h,i=u.length,p},this.beginShadows=function(){a=!0,d(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(u,h){t=d(u,h,0)},this.setState=function(u,h,p){const _=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,f=n.get(u);if(!s||_===null||_.length===0||a&&!m)a?d(null):l();else{const y=a?0:i,T=y*4;let w=f.clippingState||null;c.value=w,w=d(_,h,T,p);for(let P=0;P!==T;++P)w[P]=t[P];f.clippingState=w,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function d(u,h,p,_){const v=u!==null?u.length:0;let m=null;if(v!==0){if(m=c.value,_!==!0||m===null){const f=p+v*4,y=h.matrixWorldInverse;o.getNormalMatrix(y),(m===null||m.length<f)&&(m=new Float32Array(f));for(let T=0,w=p;T!==v;++T,w+=4)r.copy(u[T]).applyMatrix4(y,o),r.normal.toArray(m,w),m[w+3]=r.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}const Iu=256,nv=3,iv=20,Pf=256,Cf=16,sv=3,av=new O,rv=new Qe;class aa{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Af(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,a={}){const{size:r=256,position:o=av}=a,c=this._renderer;this._setSize(r);const l=this._allocateTarget(),d=this._getSourceTarget(!0);t>0&&(d.texture.mipmapsAutoUpdate=!1);const u=c.autoClear,h=c.autoClearColor,p=c.autoClearDepth,_=c.autoClearStencil,v=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,v===null&&(e.background=c.getClearColor(rv));const m=new hd(i,s,d);return m.position.copy(o),m.update(c,e),c.autoClear=u,c.autoClearColor=h,c.autoClearDepth=p,c.autoClearStencil=_,e.background=v,t>0&&(d.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Iu,_l(e))}_fromTexture(e,t){e.mapping===ss||e.mapping===xs?this._setSize(e.image.length===0?Iu:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,t=oo(e,!1,!1),i=Math.log2(e)-nv;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=oo(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=ov(),this._integrationMaterial=cv());const t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(t/Cf);for(let r=0;r<=i;r++){const o=aa.lodToRoughness(r,i);if(r>i-sv)a.roughness.value=o,this._cubeMapGenerator.render(e,r,this._integrationMaterial);else{const c=o>0?Math.log2(t)+.5*Math.log2(6/(Pf*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._cubeMapGenerator.render(e,r,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=lv());const i=this._blurMaterial,s=i.uniforms,a=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=a.texture,this._cubeMapGenerator.render(e,0,i),s.envMap.value=e.texture,this._cubeMapGenerator.render(a,0,i)}}function ov(){return pa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Pf}u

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
	`)}function cv(){return pa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Cf}},`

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
	`)}function lv(){return pa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${iv}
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
	`)}function dv(n){let e=new WeakMap,t=new WeakMap,i=null;function s(h,p=!1){return h==null?null:p?r(h):a(h)}function a(h){if(h&&h.isTexture){const p=h.mapping;if(p===Br||p===zr)if(e.has(h)){const _=e.get(h).texture;return o(_,h.mapping)}else{const _=h.image;if(_&&_.height>0){const v=new fd(_.height);return v.fromEquirectangularTexture(n,h),e.set(h,v),h.addEventListener("dispose",l),o(v.texture,h.mapping)}else return null}}return h}function r(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){const p=h.mapping,_=p===Br||p===zr,v=p===ss||p===xs;if(_||v){let m=t.get(h);const f=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==f)return i===null&&(i=new aa(n)),m=_?i.fromEquirectangular(h,m):i.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),m.texture;if(m!==void 0)return m.texture;{const y=h.image;return _&&y&&y.height>0||v&&y&&c(y)?(i===null&&(i=new aa(n)),m=_?i.fromEquirectangular(h):i.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),h.addEventListener("dispose",d),m.texture):null}}}return h}function o(h,p){return p===Br?h.mapping=ss:p===zr&&(h.mapping=xs),h}function c(h){let p=0;const _=6;for(let v=0;v<_;v++)h[v]!==void 0&&p++;return p===_}function l(h){const p=h.target;p.removeEventListener("dispose",l);const _=e.get(p);_!==void 0&&(e.delete(p),_.dispose())}function d(h){const p=h.target;p.removeEventListener("dispose",d);const _=t.get(p);_!==void 0&&(t.delete(p),_.dispose())}function u(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:u}}function uv(n){const e={};function t(i){if(e[i]!==void 0)return e[i];const s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const s=t(i);return s===null&&ni("WebGLRenderer: "+i+" extension not supported."),s}}}function hv(n,e,t,i){const s={},a=new WeakMap,r=new FinalizationRegistry(_=>delete s[_]);function o(_){c(_.target)}function c(_){_.index!==null&&e.remove(_.index);for(const m in _.attributes)e.remove(_.attributes[m]);_.removeEventListener("dispose",o),delete s[_.id],r.unregister(_);const v=a.get(_);v&&(e.remove(v),a.delete(_)),i.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,t.memory.geometries--}function l(_,v){return s[v.id]!==void 0||(v.addEventListener("dispose",o),s[v.id]=new WeakRef(v),r.register(v,v.id,v),t.memory.geometries++),v}function d(_){const v=_.attributes;for(const m in v)e.update(v[m],n.ARRAY_BUFFER)}function u(_){const v=_.index,m=_.attributes.position;let f=0;if(m===void 0)return;const y=v!==null?v.count:m.count-1,T=m.count>=65535?uf:df,w=new T(Math.ceil(y/3)*6,1),P=w.array;if(v!==null){const g=v.array;f=v.version;for(let E=0,R=0;E<y;E+=3){const M=g[E+0],k=g[E+1],L=g[E+2];P[R++]=M,P[R++]=k,P[R++]=k,P[R++]=L,P[R++]=L,P[R++]=M}}else{f=m.version;for(let g=0,E=0;g<y;g+=3){const R=g+0,M=g+1,k=g+2;P[E++]=R,P[E++]=M,P[E++]=M,P[E++]=k,P[E++]=k,P[E++]=R}}w.version=f;const S=a.get(_);S&&e.remove(S),a.set(_,w)}function h(_){const v=a.get(_);if(v){const m=_.index;m!==null&&v.version<m.version&&u(_)}else u(_);return a.get(_)}function p(){for(const _ in s){const v=s[_].deref();v!==void 0&&c(v)}}return{get:l,update:d,getWireframeAttribute:h,dispose:p}}function fv(n,e,t){let i;function s(u){i=u}let a,r;function o(u){a=u.type,r=u.bytesPerElement}function c(u,h){n.drawElements(i,h,a,u*r),t.update(h,i,1)}function l(u,h,p){p!==0&&(n.drawElementsInstanced(i,h,a,u*r,p),t.update(h,i,p))}function d(u,h,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,a,u,0,p);let v=0;for(let m=0;m<p;m++)v+=h[m];t.update(v,i,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=d}function pv(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(a,r,o){switch(t.calls++,r){case n.TRIANGLES:t.triangles+=o*(a/3);break;case n.LINES:t.lines+=o*(a/2);break;case n.LINE_STRIP:t.lines+=o*(a-1);break;case n.LINE_LOOP:t.lines+=o*a;break;case n.POINTS:t.points+=o*a;break;default:mt("WebGLInfo: Unknown draw mode:",r);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function mv(n,e,t){const i=new WeakMap,s=new Ot;function a(r,o,c){const l=r.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=d!==void 0?d.length:0;let h=i.get(o);if(h===void 0||h.count!==u){let M=function(){E.dispose(),i.delete(o),o.removeEventListener("dispose",M)};var p=M;h!==void 0&&h.texture.dispose();const _=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],y=o.morphAttributes.normal||[],T=o.morphAttributes.color||[];let w=0;_===!0&&(w=1),v===!0&&(w=2),m===!0&&(w=3);let P=o.attributes.position.count*w,S=1;P>e.maxTextureSize&&(S=Math.ceil(P/e.maxTextureSize),P=e.maxTextureSize);const g=new Float32Array(P*S*4*u),E=new cf(g,P,S,u);E.type=Qn,E.needsUpdate=!0;const R=w*4;for(let k=0;k<u;k++){const L=f[k],D=y[k],G=T[k],U=P*S*4*k;for(let V=0;V<L.count;V++){const H=V*R;_===!0&&(s.fromBufferAttribute(L,V),g[U+H+0]=s.x,g[U+H+1]=s.y,g[U+H+2]=s.z,g[U+H+3]=0),v===!0&&(s.fromBufferAttribute(D,V),g[U+H+4]=s.x,g[U+H+5]=s.y,g[U+H+6]=s.z,g[U+H+7]=0),m===!0&&(s.fromBufferAttribute(G,V),g[U+H+8]=s.x,g[U+H+9]=s.y,g[U+H+10]=s.z,g[U+H+11]=G.itemSize===4?s.w:1)}}h={count:u,texture:E,size:new Te(P,S)},i.set(o,h),o.addEventListener("dispose",M)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",r.morphTexture,t);else{let _=0;for(let m=0;m<l.length;m++)_+=l[m];const v=o.morphTargetsRelative?1:1-_;c.getUniforms().setValue(n,"morphTargetBaseInfluence",v),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",h.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:a}}function gv(n,e,t,i,s){let a=new WeakMap;function r(l){const d=s.render.frame,u=l.geometry,h=e.get(l,u);if(a.get(h)!==d&&(e.update(h),a.set(h,d)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),a.get(l)!==d&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),a.set(l,d))),l.isSkinnedMesh){const p=l.skeleton;a.get(p)!==d&&(p.update(),a.set(p,d))}return h}function o(){a=new WeakMap}function c(l){const d=l.target;d.removeEventListener("dispose",c),i.releaseStatesOfObject(d),t.remove(d.instanceMatrix),d.instanceColor!==null&&t.remove(d.instanceColor)}return{update:r,dispose:o}}const _v={[zh]:"LINEAR_TONE_MAPPING",[Hh]:"REINHARD_TONE_MAPPING",[Gh]:"CINEON_TONE_MAPPING",[Yl]:"ACES_FILMIC_TONE_MAPPING",[Wh]:"AGX_TONE_MAPPING",[Zh]:"NEUTRAL_TONE_MAPPING",[Vh]:"CUSTOM_TONE_MAPPING"};function vv(n,e,t,i,s,a){const r=new gi(e,t,{type:n,depthBuffer:s,stencilBuffer:a,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,c=null,l=null;const d=new _n;d.setAttribute("position",new _t([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute("uv",new _t([0,2,0,0,2,0],2));const u=new s0({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new x(d,u),p=new Ef(-1,1,1,-1,0,1);let _=null,v=null,m=!1,f,y=null,T=[],w=!1,P=performance.now();this.setSize=function(S,g){r.setSize(S,g),o!==null&&o.setSize(S,g),c!==null&&c.setSize(S,g);for(let E=0;E<T.length;E++){const R=T[E];R.setSize&&R.setSize(S,g)}},this.setEffects=function(S){T=S,w=T.length>0&&T[0].isRenderPass===!0;const g=r.width,E=r.height;T.length>0&&o===null&&(o=new gi(g,E,{type:xi,depthBuffer:!1,stencilBuffer:!1}),c=new gi(g,E,{type:xi,depthBuffer:!1,stencilBuffer:!1}));const R=s===!0&&T.some(M=>M.needsDepthTexture===!0);R!==(r.depthTexture!==null)&&(R===!0&&l===null&&(l=new ia(g,E),a===!0&&(l.format=ki,l.type=na)),r.dispose(),r.depthTexture=R?l:null,r.resolveDepthBuffer=R,r.storeMultisampledDepthBuffer=R);for(let M=0;M<T.length;M++){const k=T[M];k.setSize&&k.setSize(g,E),R&&k.needsDepthTexture===!0&&k.setDepthTexture&&k.setDepthTexture(l)}},this.begin=function(S,g){if(m||S.toneMapping===Oi&&T.length===0)return!1;if(y=g,g!==null){const E=g.width,R=g.height;(r.width!==E||r.height!==R)&&this.setSize(E,R)}return w===!1&&S.setRenderTarget(r),f=S.toneMapping,S.toneMapping=Oi,!0},this.hasRenderPass=function(){return w},this.end=function(S){S.toneMapping=f,m=!0;const g=performance.now(),E=(g-P)/1e3;P=g;let R=r,M=o;for(let k=0;k<T.length;k++){const L=T[k];L.enabled!==!1&&(L.render(S,M,R,E),L.needsSwap!==!1&&(R=M,M=M===o?c:o))}if(_!==S.outputColorSpace||v!==S.toneMapping){_=S.outputColorSpace,v=S.toneMapping,u.defines={},ut.getTransfer(_)===St&&(u.defines.SRGB_TRANSFER="");const k=_v[v];k&&(u.defines[k]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=R.texture,S.setRenderTarget(y),S.render(h,p),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){r.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),d.dispose(),u.dispose()}}const If=new cn,kf=new ia(1,1),Lf=new _f(1),Df=new cf,Nf=new xm,Uf=new gf,ku=[],Lu=[],Du=new Float32Array(16),Nu=new Float32Array(9),Uu=new Float32Array(4);function ma(n,e,t){const i=n[0];if(i<=0||i>0)return n;const s=e*t;let a=ku[s];if(a===void 0&&(a=new Float32Array(s),ku[s]=a),e!==0){i.toArray(a,0);for(let r=1,o=0;r!==e;++r)o+=t,n[r].toArray(a,o)}return a}function tn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function nn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Co(n,e){let t=Lu[e];t===void 0&&(t=new Int32Array(e),Lu[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function yv(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function xv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(tn(t,e))return;n.uniform2fv(this.addr,e),nn(t,e)}}function Sv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(tn(t,e))return;n.uniform3fv(this.addr,e),nn(t,e)}}function wv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(tn(t,e))return;n.uniform4fv(this.addr,e),nn(t,e)}}function Mv(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(tn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),nn(t,e)}else{if(tn(t,i))return;Uu.set(i),n.uniformMatrix2fv(this.addr,!1,Uu),nn(t,i)}}function bv(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(tn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),nn(t,e)}else{if(tn(t,i))return;Nu.set(i),n.uniformMatrix3fv(this.addr,!1,Nu),nn(t,i)}}function Ev(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(tn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),nn(t,e)}else{if(tn(t,i))return;Du.set(i),n.uniformMatrix4fv(this.addr,!1,Du),nn(t,i)}}function Tv(n,e){const t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Av(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(tn(t,e))return;n.uniform2iv(this.addr,e),nn(t,e)}}function Rv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(tn(t,e))return;n.uniform3iv(this.addr,e),nn(t,e)}}function Pv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(tn(t,e))return;n.uniform4iv(this.addr,e),nn(t,e)}}function Cv(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Iv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(tn(t,e))return;n.uniform2uiv(this.addr,e),nn(t,e)}}function kv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(tn(t,e))return;n.uniform3uiv(this.addr,e),nn(t,e)}}function Lv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(tn(t,e))return;n.uniform4uiv(this.addr,e),nn(t,e)}}function Io(n){return n.version===0&&(n.compareFunction=nf,n.needsUpdate=!0),n}function Dv(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let a;this.type===n.SAMPLER_2D_SHADOW?a=Io(kf):a=If,t.setTexture2D(e||a,s)}function Nv(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Nf,s)}function Uv(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let a;this.type===n.SAMPLER_CUBE_SHADOW?a=Io(Lf):a=Uf,t.setTextureCube(e||a,s)}function Ov(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Df,s)}function Fv(n){switch(n){case 5126:return yv;case 35664:return xv;case 35665:return Sv;case 35666:return wv;case 35674:return Mv;case 35675:return bv;case 35676:return Ev;case 5124:case 35670:return Tv;case 35667:case 35671:return Av;case 35668:case 35672:return Rv;case 35669:case 35673:return Pv;case 5125:return Cv;case 36294:return Iv;case 36295:return kv;case 36296:return Lv;case 35678:case 36198:case 36298:case 36306:case 35682:return Dv;case 35679:case 36299:case 36307:return Nv;case 35680:case 36300:case 36308:case 36293:return Uv;case 36289:case 36303:case 36311:case 36292:return Ov}}function Bv(n,e){n.uniform1fv(this.addr,e)}function zv(n,e){const t=ma(e,this.size,2);n.uniform2fv(this.addr,t)}function Hv(n,e){const t=ma(e,this.size,3);n.uniform3fv(this.addr,t)}function Gv(n,e){const t=ma(e,this.size,4);n.uniform4fv(this.addr,t)}function Vv(n,e){const t=ma(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Wv(n,e){const t=ma(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Zv(n,e){const t=ma(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function $v(n,e){n.uniform1iv(this.addr,e)}function Xv(n,e){n.uniform2iv(this.addr,e)}function qv(n,e){n.uniform3iv(this.addr,e)}function Yv(n,e){n.uniform4iv(this.addr,e)}function Kv(n,e){n.uniform1uiv(this.addr,e)}function Jv(n,e){n.uniform2uiv(this.addr,e)}function Qv(n,e){n.uniform3uiv(this.addr,e)}function jv(n,e){n.uniform4uiv(this.addr,e)}function e1(n,e,t){const i=this.cache,s=e.length,a=Co(t,s);tn(i,a)||(n.uniform1iv(this.addr,a),nn(i,a));let r;this.type===n.SAMPLER_2D_SHADOW?r=Io(kf):r=If;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||r,a[o])}function t1(n,e,t){const i=this.cache,s=e.length,a=Co(t,s);tn(i,a)||(n.uniform1iv(this.addr,a),nn(i,a));for(let r=0;r!==s;++r)t.setTexture3D(e[r]||Nf,a[r])}function n1(n,e,t){const i=this.cache,s=e.length,a=Co(t,s);tn(i,a)||(n.uniform1iv(this.addr,a),nn(i,a));let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Io(Lf):r=Uf;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||r,a[o])}function i1(n,e,t){const i=this.cache,s=e.length,a=Co(t,s);tn(i,a)||(n.uniform1iv(this.addr,a),nn(i,a));for(let r=0;r!==s;++r)t.setTexture2DArray(e[r]||Df,a[r])}function s1(n){switch(n){case 5126:return Bv;case 35664:return zv;case 35665:return Hv;case 35666:return Gv;case 35674:return Vv;case 35675:return Wv;case 35676:return Zv;case 5124:case 35670:return $v;case 35667:case 35671:return Xv;case 35668:case 35672:return qv;case 35669:case 35673:return Yv;case 5125:return Kv;case 36294:return Jv;case 36295:return Qv;case 36296:return jv;case 35678:case 36198:case 36298:case 36306:case 35682:return e1;case 35679:case 36299:case 36307:return t1;case 35680:case 36300:case 36308:case 36293:return n1;case 36289:case 36303:case 36311:case 36292:return i1}}class a1{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Fv(t.type)}}class r1{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=s1(t.type)}}class o1{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const s=this.seq;for(let a=0,r=s.length;a!==r;++a){const o=s[a];o.setValue(e,t[o.id],i)}}}const _c=/(\w+)(\])?(\[|\.)?/g;function Ou(n,e){n.seq.push(e),n.map[e.id]=e}function c1(n,e,t){const i=n.name,s=i.length;for(_c.lastIndex=0;;){const a=_c.exec(i),r=_c.lastIndex;let o=a[1];const c=a[2]==="]",l=a[3];if(c&&(o=o|0),l===void 0||l==="["&&r+2===s){Ou(t,l===void 0?new a1(o,n,e):new r1(o,n,e));break}else{let u=t.map[o];u===void 0&&(u=new o1(o),Ou(t,u)),t=u}}}class Zr{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const o=e.getActiveUniform(t,r),c=e.getUniformLocation(t,o.name);c1(o,c,this)}const s=[],a=[];for(const r of this.seq)r.type===e.SAMPLER_2D_SHADOW||r.type===e.SAMPLER_CUBE_SHADOW||r.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(r):a.push(r);s.length>0&&(this.seq=s.concat(a))}setValue(e,t,i,s){const a=this.map[t];a!==void 0&&a.setValue(e,i,s)}setOptional(e,t,i){const s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let a=0,r=t.length;a!==r;++a){const o=t[a],c=i[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){const i=[];for(let s=0,a=e.length;s!==a;++s){const r=e[s];r.id in t&&i.push(r)}return i}}function Fu(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const l1=37297;let d1=0;function u1(n,e){const t=n.split(`
`),i=[],s=Math.max(e-6,0),a=Math.min(e+6,t.length);for(let r=s;r<a;r++){const o=r+1;i.push(`${o===e?">":" "} ${o}: ${t[r]}`)}return i.join(`
`)}const Bu=new je;function h1(n){ut._getMatrix(Bu,ut.workingColorSpace,n);const e=`mat3( ${Bu.elements.map(t=>t.toFixed(4))} )`;switch(ut.getTransfer(n)){case io:return[e,"LinearTransferOETF"];case St:return[e,"sRGBTransferOETF"];default:return Ke("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function zu(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),a=(n.getShaderInfoLog(e)||"").trim();if(i&&a==="")return"";const r=/ERROR: 0:(\d+)/.exec(a);if(r){const o=parseInt(r[1]);return t.toUpperCase()+`

`+a+`

`+u1(n.getShaderSource(e),o)}else return a}function f1(n,e){const t=h1(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const p1={[zh]:"Linear",[Hh]:"Reinhard",[Gh]:"Cineon",[Yl]:"ACESFilmic",[Wh]:"AgX",[Zh]:"Neutral",[Vh]:"Custom"};function m1(n,e){const t=p1[e];return t===void 0?(Ke("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const kr=new O;function g1(){ut.getLuminanceCoefficients(kr);const n=kr.x.toFixed(4),e=kr.y.toFixed(4),t=kr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function _1(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ca).join(`
`)}function v1(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function y1(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const a=n.getActiveAttrib(e,s),r=a.name;let o=1;a.type===n.FLOAT_MAT2&&(o=2),a.type===n.FLOAT_MAT3&&(o=3),a.type===n.FLOAT_MAT4&&(o=4),t[r]={type:a.type,location:n.getAttribLocation(e,r),locationSize:o}}return t}function Ca(n){return n!==""}function Hu(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Gu(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const x1=/^[ \t]*#include +<([\w\d./]+)>/gm;function yl(n){return n.replace(x1,S1)}function S1(n,e){const t=at[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return yl(t)}const w1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Vu(n){return n.replace(w1,M1)}function M1(n,e,t,i){let s="";for(let a=parseInt(e);a<parseInt(t);a++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return s}function Wu(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const b1={[Na]:"SHADOWMAP_TYPE_PCF",[Pa]:"SHADOWMAP_TYPE_VSM"};function E1(n){return b1[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const T1={[xs]:"ENVMAP_MODE_REFRACTION"};function A1(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":T1[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const R1={[Bh]:"ENVMAP_BLENDING_MULTIPLY",[jp]:"ENVMAP_BLENDING_MIX",[em]:"ENVMAP_BLENDING_ADD"};function P1(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":R1[n.combine]||"ENVMAP_BLENDING_NONE"}function C1(n,e,t,i){const s=n.getContext(),a=t.defines;let r=t.vertexShader,o=t.fragmentShader;const c=E1(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",d=A1(t),u=P1(t),h=_1(t),p=v1(a),_=s.createProgram();let v,m,f=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Ca).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Ca).join(`
`),m.length>0&&(m+=`
`)):(v=[Wu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ca).join(`
`),m=[Wu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+d:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Oi?"#define TONE_MAPPING":"",t.toneMapping!==Oi?at.tonemapping_pars_fragment:"",t.toneMapping!==Oi?m1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",at.colorspace_pars_fragment,f1("linearToOutputTexel",t.outputColorSpace),g1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ca).join(`
`)),r=yl(r),r=Hu(r,t),r=Gu(r,t),o=yl(o),o=Hu(o,t),o=Gu(o,t),r=Vu(r),o=Vu(o),t.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,v=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",t.glslVersion===qd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===qd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const y=f+v+r,T=f+m+o,w=Fu(s,s.VERTEX_SHADER,y),P=Fu(s,s.FRAGMENT_SHADER,T);s.attachShader(_,w),s.attachShader(_,P),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function S(M){if(n.debug.checkShaderErrors){const k=s.getProgramInfoLog(_)||"",L=s.getShaderInfoLog(w)||"",D=s.getShaderInfoLog(P)||"",G=k.trim(),U=L.trim(),V=D.trim();let H=!0,J=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(H=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,_,w,P);else{const Y=zu(s,w,"vertex"),ee=zu(s,P,"fragment");mt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+M.name+`
Material Type: `+M.type+`

Program Info Log: `+G+`
`+Y+`
`+ee)}else G!==""?Ke("WebGLProgram: Program Info Log:",G):(U===""||V==="")&&(J=!1);J&&(M.diagnostics={runnable:H,programLog:G,vertexShader:{log:U,prefix:v},fragmentShader:{log:V,prefix:m}})}s.deleteShader(w),s.deleteShader(P),g=new Zr(s,_),E=y1(s,_)}let g;this.getUniforms=function(){return g===void 0&&S(this),g};let E;this.getAttributes=function(){return E===void 0&&S(this),E};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(_,l1)),R},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=d1++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=w,this.fragmentShader=P,this}let I1=0;class k1{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){const s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new L1(e),t.set(e,i)),i}}class L1{constructor(e){this.id=I1++,this.code=e,this.usedTimes=0}}function D1(n){return n===Ss||n===eo||n===to}function N1(n,e,t,i,s,a){const r=new id,o=new k1,c=new Set,l=[],d=new Map,u=i.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(g){return c.add(g),g===0?"uv":`uv${g}`}function _(g,E,R,M,k,L){const D=M.fog,G=k.geometry,U=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?M.environment:null,V=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,H=e.get(g.envMap||U,V),J=h[g.type];let Y=i.precision;g.precision!==null&&(Y=i.getMaxPrecision(g.precision),Y!==g.precision&&Ke("WebGLProgram.getParameters:",g.precision,"not supported, using",Y,"instead."));const ee=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,de=ee!==void 0?ee.length:0;let Ee=0;G.morphAttributes.position!==void 0&&(Ee=1),G.morphAttributes.normal!==void 0&&(Ee=2),G.morphAttributes.color!==void 0&&(Ee=3);let Je,j,ge,Se;if(J){const _e=ui[J];Je=_e.vertexShader,j=_e.fragmentShader}else{Je=g.vertexShader,j=g.fragmentShader;const _e=o.getVertexShaderStage(g),it=o.getFragmentShaderStage(g);o.update(g,_e,it),ge=_e.id,Se=it.id}const ke=n.getRenderTarget(),fe=n.state.buffers.depth.getReversed(),Ge=k.isInstancedMesh===!0,Nt=k.isBatchedMesh===!0,Le=!!g.map,ft=!!g.matcap,wt=!!H,nt=wt&&H.isPMREMTexture===!0,Wt=!!g.aoMap,Et=!!g.lightMap,dn=!!g.bumpMap&&g.wireframe===!1,Tt=!!g.normalMap,sn=!!g.displacementMap,Bt=!!g.emissiveMap,vn=!!g.metalnessMap,An=!!g.roughnessMap,an=g.anisotropy>0,B=g.clearcoat>0,un=g.diffuseRoughness>0,Mt=g.dispersion>0,At=g.retroreflectivity>0,pe=g.iridescence>0,xt=g.sheen>0,He=g.transmission>0,We=an&&!!g.anisotropyMap,I=B&&!!g.clearcoatMap,b=B&&!!g.clearcoatNormalMap,W=B&&!!g.clearcoatRoughnessMap,ce=un&&!!g.diffuseRoughnessMap,ie=pe&&!!g.iridescenceMap,ue=pe&&!!g.iridescenceThicknessMap,me=xt&&!!g.sheenColorMap,te=xt&&!!g.sheenRoughnessMap,ne=!!g.specularMap,N=!!g.specularColorMap,$=!!g.specularIntensityMap,C=He&&!!g.transmissionMap,z=He&&!!g.thicknessMap,K=!!g.gradientMap,ae=!!g.alphaMap,oe=g.alphaTest>0,he=!!g.alphaHash,Pe=!!g.extensions;let se=Oi;g.toneMapped&&(ke===null||ke.isXRRenderTarget===!0)&&(se=n.toneMapping);const Ye=nt?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,Ae={shaderID:J,shaderType:g.type,shaderName:g.name,vertexShader:Je,fragmentShader:j,defines:g.defines,customVertexShaderID:ge,customFragmentShaderID:Se,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:Y,batching:Nt,batchingColor:Nt&&k._colorsTexture!==null,instancing:Ge,instancingColor:Ge&&k.instanceColor!==null,instancingMorph:Ge&&k.morphTexture!==null,outputColorSpace:ke===null?n.outputColorSpace:ke.isXRRenderTarget===!0?ke.texture.colorSpace:ut.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:Le,matcap:ft,envMap:wt,envMapMode:wt&&H.mapping,envMapPMREM:nt,envMapMaxLod:nt?Ye.length-1:null,envMapSize:nt?Ye[0].width:null,aoMap:Wt,lightMap:Et,bumpMap:dn,normalMap:Tt,displacementMap:sn,emissiveMap:Bt,normalMapObjectSpace:Tt&&g.normalMapType===im,normalMapTangentSpace:Tt&&g.normalMapType===ml,packedNormalMap:Tt&&g.normalMapType===ml&&D1(g.normalMap.format),metalnessMap:vn,roughnessMap:An,anisotropy:an,anisotropyMap:We,clearcoat:B,clearcoatMap:I,clearcoatNormalMap:b,clearcoatRoughnessMap:W,diffuseRoughness:un,diffuseRoughnessMap:ce,dispersion:Mt,retroreflection:At,iridescence:pe,iridescenceMap:ie,iridescenceThicknessMap:ue,sheen:xt,sheenColorMap:me,sheenRoughnessMap:te,specularMap:ne,specularColorMap:N,specularIntensityMap:$,transmission:He,transmissionMap:C,thicknessMap:z,gradientMap:K,opaque:g.transparent===!1&&g.blending===Ua&&g.alphaToCoverage===!1,alphaMap:ae,alphaTest:oe,alphaHash:he,combine:g.combine,mapUv:Le&&p(g.map.channel),aoMapUv:Wt&&p(g.aoMap.channel),lightMapUv:Et&&p(g.lightMap.channel),bumpMapUv:dn&&p(g.bumpMap.channel),normalMapUv:Tt&&p(g.normalMap.channel),displacementMapUv:sn&&p(g.displacementMap.channel),emissiveMapUv:Bt&&p(g.emissiveMap.channel),metalnessMapUv:vn&&p(g.metalnessMap.channel),roughnessMapUv:An&&p(g.roughnessMap.channel),anisotropyMapUv:We&&p(g.anisotropyMap.channel),clearcoatMapUv:I&&p(g.clearcoatMap.channel),clearcoatNormalMapUv:b&&p(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&p(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ce&&p(g.diffuseRoughnessMap.channel),iridescenceMapUv:ie&&p(g.iridescenceMap.channel),iridescenceThicknessMapUv:ue&&p(g.iridescenceThicknessMap.channel),sheenColorMapUv:me&&p(g.sheenColorMap.channel),sheenRoughnessMapUv:te&&p(g.sheenRoughnessMap.channel),specularMapUv:ne&&p(g.specularMap.channel),specularColorMapUv:N&&p(g.specularColorMap.channel),specularIntensityMapUv:$&&p(g.specularIntensityMap.channel),transmissionMapUv:C&&p(g.transmissionMap.channel),thicknessMapUv:z&&p(g.thicknessMap.channel),alphaMapUv:ae&&p(g.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(Tt||an),vertexNormals:!!G.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!G.attributes.uv&&(Le||ae),fog:!!D,useFog:g.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||G.attributes.normal===void 0&&Tt===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:fe,skinning:k.isSkinnedMesh===!0,hasPositionAttribute:G.attributes.position!==void 0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:de,morphTextureStride:Ee,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbeGrids:L.filter(_e=>_e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:g.dithering,shadowMapEnabled:n.shadowMap.enabled&&R.length>0,shadowMapType:n.shadowMap.type,toneMapping:se,decodeVideoTexture:Le&&g.map.isVideoTexture===!0&&ut.getTransfer(g.map.colorSpace)===St,decodeVideoTextureEmissive:Bt&&g.emissiveMap.isVideoTexture===!0&&ut.getTransfer(g.emissiveMap.colorSpace)===St,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===$t,flipSided:g.side===Pn,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:Pe&&g.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Pe&&g.extensions.multiDraw===!0||Nt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Ae.vertexUv1s=c.has(1),Ae.vertexUv2s=c.has(2),Ae.vertexUv3s=c.has(3),c.clear(),Ae}function v(g){const E=[];if(g.shaderID?E.push(g.shaderID):(E.push(g.customVertexShaderID),E.push(g.customFragmentShaderID)),g.defines!==void 0)for(const R in g.defines)E.push(R),E.push(g.defines[R]);return g.isRawShaderMaterial===!1&&(m(E,g),f(E,g)),E.push(g.customProgramCacheKey),E.join()}function m(g,E){g.push(E.precision),g.push(E.outputColorSpace),g.push(E.envMapMode),g.push(E.envMapPMREM),g.push(E.envMapMaxLod),g.push(E.envMapSize),g.push(E.mapUv),g.push(E.alphaMapUv),g.push(E.lightMapUv),g.push(E.aoMapUv),g.push(E.bumpMapUv),g.push(E.normalMapUv),g.push(E.displacementMapUv),g.push(E.emissiveMapUv),g.push(E.metalnessMapUv),g.push(E.roughnessMapUv),g.push(E.anisotropyMapUv),g.push(E.clearcoatMapUv),g.push(E.clearcoatNormalMapUv),g.push(E.clearcoatRoughnessMapUv),g.push(E.diffuseRoughnessMapUv),g.push(E.iridescenceMapUv),g.push(E.iridescenceThicknessMapUv),g.push(E.sheenColorMapUv),g.push(E.sheenRoughnessMapUv),g.push(E.specularMapUv),g.push(E.specularColorMapUv),g.push(E.specularIntensityMapUv),g.push(E.transmissionMapUv),g.push(E.thicknessMapUv),g.push(E.combine),g.push(E.fogExp2),g.push(E.sizeAttenuation),g.push(E.morphTargetsCount),g.push(E.numSunLights),g.push(E.numDirLights),g.push(E.numPointLights),g.push(E.numSpotLights),g.push(E.numSpotLightMaps),g.push(E.numHemiLights),g.push(E.numRectAreaLights),g.push(E.numSunLightShadows),g.push(E.numDirLightShadows),g.push(E.numPointLightShadows),g.push(E.numSpotLightShadows),g.push(E.numSpotLightShadowsWithMaps),g.push(E.numLightProbeGrids),g.push(E.shadowMapType),g.push(E.toneMapping),g.push(E.numClippingPlanes),g.push(E.numClipIntersection),g.push(E.depthPacking)}function f(g,E){r.disableAll(),E.instancing&&r.enable(0),E.instancingColor&&r.enable(1),E.instancingMorph&&r.enable(2),E.matcap&&r.enable(3),E.envMap&&r.enable(4),E.normalMapObjectSpace&&r.enable(5),E.normalMapTangentSpace&&r.enable(6),E.clearcoat&&r.enable(7),E.iridescence&&r.enable(8),E.alphaTest&&r.enable(9),E.vertexColors&&r.enable(10),E.vertexAlphas&&r.enable(11),E.vertexUv1s&&r.enable(12),E.vertexUv2s&&r.enable(13),E.vertexUv3s&&r.enable(14),E.vertexTangents&&r.enable(15),E.anisotropy&&r.enable(16),E.alphaHash&&r.enable(17),E.batching&&r.enable(18),E.dispersion&&r.enable(19),E.retroreflection&&r.enable(24),E.diffuseRoughness&&r.enable(25),E.batchingColor&&r.enable(20),E.gradientMap&&r.enable(21),E.packedNormalMap&&r.enable(22),E.vertexNormals&&r.enable(23),g.push(r.mask),r.disableAll(),E.fog&&r.enable(0),E.useFog&&r.enable(1),E.flatShading&&r.enable(2),E.logarithmicDepthBuffer&&r.enable(3),E.reversedDepthBuffer&&r.enable(4),E.skinning&&r.enable(5),E.morphTargets&&r.enable(6),E.morphNormals&&r.enable(7),E.morphColors&&r.enable(8),E.premultipliedAlpha&&r.enable(9),E.shadowMapEnabled&&r.enable(10),E.doubleSided&&r.enable(11),E.flipSided&&r.enable(12),E.useDepthPacking&&r.enable(13),E.dithering&&r.enable(14),E.transmission&&r.enable(15),E.sheen&&r.enable(16),E.opaque&&r.enable(17),E.pointsUvs&&r.enable(18),E.decodeVideoTexture&&r.enable(19),E.decodeVideoTextureEmissive&&r.enable(20),E.alphaToCoverage&&r.enable(21),E.numLightProbeGrids>0&&r.enable(22),E.hasPositionAttribute&&r.enable(23),g.push(r.mask)}function y(g){const E=h[g.type];let R;if(E){const M=ui[E];R=t0.clone(M.uniforms)}else R=g.uniforms;return R}function T(g,E){let R=d.get(E);return R!==void 0?++R.usedTimes:(R=new C1(n,E,g,s),l.push(R),d.set(E,R)),R}function w(g){if(--g.usedTimes===0){const E=l.indexOf(g);l[E]=l[l.length-1],l.pop(),d.delete(g.cacheKey),g.destroy()}}function P(g){o.remove(g)}function S(){o.dispose()}return{getParameters:_,getProgramCacheKey:v,getUniforms:y,acquireProgram:T,releaseProgram:w,releaseShaderCache:P,programs:l,dispose:S}}function U1(){let n=new WeakMap;function e(r){return n.has(r)}function t(r){let o=n.get(r);return o===void 0&&(o={},n.set(r,o)),o}function i(r){n.delete(r)}function s(r,o,c){n.get(r)[o]=c}function a(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:a}}function O1(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Zu(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function $u(){const n=[];let e=0;const t=[],i=[],s=[];function a(){e=0,t.length=0,i.length=0,s.length=0}function r(h){let p=0;return h.isInstancedMesh&&(p+=2),h.isSkinnedMesh&&(p+=1),p}function o(h,p,_,v,m,f){let y=n[e];return y===void 0?(y={id:h.id,object:h,geometry:p,material:_,materialVariant:r(h),groupOrder:v,renderOrder:h.renderOrder,z:m,group:f},n[e]=y):(y.id=h.id,y.object=h,y.geometry=p,y.material=_,y.materialVariant=r(h),y.groupOrder=v,y.renderOrder=h.renderOrder,y.z=m,y.group=f),e++,y}function c(h,p,_,v,m,f,y){y.reversedDepth===!0&&(m=-m);const T=o(h,p,_,v,m,f);_.transmission>0?i.push(T):_.transparent===!0?s.push(T):t.push(T)}function l(h,p,_,v,m,f){const y=o(h,p,_,v,m,f);_.transmission>0?i.unshift(y):_.transparent===!0?s.unshift(y):t.unshift(y)}function d(h,p){t.length>1&&t.sort(h||O1),i.length>1&&i.sort(p||Zu),s.length>1&&s.sort(p||Zu)}function u(){for(let h=e,p=n.length;h<p;h++){const _=n[h];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:t,transmissive:i,transparent:s,init:a,push:c,unshift:l,finish:u,sort:d}}function F1(){let n=new WeakMap;function e(i,s){const a=n.get(i);let r;return a===void 0?(r=new $u,n.set(i,[r])):s>=a.length?(r=new $u,a.push(r)):r=a[s],r}function t(){n=new WeakMap}return{get:e,dispose:t}}function B1(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new O,color:new Qe};break;case"SpotLight":t={position:new O,direction:new O,color:new Qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new O,color:new Qe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new O,skyColor:new Qe,groundColor:new Qe};break;case"RectAreaLight":t={color:new Qe,position:new O,halfWidth:new O,halfHeight:new O};break}return n[e.id]=t,t}}}function z1(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let H1=0;function G1(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function V1(n){const e=new B1,t=z1(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new O,a=new Lt,r=new Lt;function o(l){let d=0,u=0,h=0,p=0,_=0,v=0,m=0,f=0,y=0,T=0,w=0,P=0,S=0,g=0,E=0,R=0;l.sort(G1);for(let k=0,L=l.length;k<L;k++){const D=l[k],G=D.color,U=D.intensity,V=D.distance;let H=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===Ss?H=D.shadow.map.texture:H=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)d+=G.r*U,u+=G.g*U,h+=G.b*U;else if(D.isSunLight){const J=e.get(D);if(J.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const Y=D.shadow,ee=t.get(D);ee.shadowIntensity=Y.intensity,ee.shadowBias=Y.bias,ee.shadowNormalBias=Y.normalBias,ee.shadowRadius=Y.radius,ee.shadowMapSize.copy(Y.mapSize).multiply(Y.getFrameExtents()),i.sunShadow[_]=ee,i.sunShadowMap[_]=H;const de=Y.getViewportCount();for(let Ee=0;Ee<de;Ee++)i.sunShadowMatrix[v+Ee]=Y.getMatrix(Ee),i.sunShadowCascade[v+Ee]=Y._cascadeData[Ee];v+=de,_++}i.sun[p]=J,p++}else if(D.isDirectionalLight){const J=e.get(D);if(J.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const Y=D.shadow,ee=t.get(D);ee.shadowIntensity=Y.intensity,ee.shadowBias=Y.bias,ee.shadowNormalBias=Y.normalBias,ee.shadowRadius=Y.radius,ee.shadowMapSize=Y.mapSize,i.directionalShadow[m]=ee,i.directionalShadowMap[m]=H,i.directionalShadowMatrix[m]=D.shadow.matrix,P++}i.directional[m]=J,m++}else if(D.isSpotLight){const J=e.get(D);J.position.setFromMatrixPosition(D.matrixWorld),J.color.copy(G).multiplyScalar(U),J.distance=V,J.coneCos=Math.cos(D.angle),J.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),J.decay=D.decay,i.spot[y]=J;const Y=D.shadow;if(D.map&&(i.spotLightMap[E]=D.map,E++,Y.updateMatrices(D),D.castShadow&&R++),i.spotLightMatrix[y]=Y.matrix,D.castShadow){const ee=t.get(D);ee.shadowIntensity=Y.intensity,ee.shadowBias=Y.bias,ee.shadowNormalBias=Y.normalBias,ee.shadowRadius=Y.radius,ee.shadowMapSize=Y.mapSize,i.spotShadow[y]=ee,i.spotShadowMap[y]=H,g++}y++}else if(D.isRectAreaLight){const J=e.get(D);J.color.copy(G).multiplyScalar(U),J.halfWidth.set(D.width*.5,0,0),J.halfHeight.set(0,D.height*.5,0),i.rectArea[T]=J,T++}else if(D.isPointLight){const J=e.get(D);if(J.color.copy(D.color).multiplyScalar(D.intensity),J.distance=D.distance,J.decay=D.decay,D.castShadow){const Y=D.shadow,ee=t.get(D);ee.shadowIntensity=Y.intensity,ee.shadowBias=Y.bias,ee.shadowNormalBias=Y.normalBias,ee.shadowRadius=Y.radius,ee.shadowMapSize=Y.mapSize,ee.shadowCameraNear=Y.camera.near,ee.shadowCameraFar=Y.camera.far,i.pointShadow[f]=ee,i.pointShadowMap[f]=H,i.pointShadowMatrix[f]=D.shadow.matrix,S++}i.point[f]=J,f++}else if(D.isHemisphereLight){const J=e.get(D);J.skyColor.copy(D.color).multiplyScalar(U),J.groundColor.copy(D.groundColor).multiplyScalar(U),i.hemi[w]=J,w++}}T>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=xe.LTC_FLOAT_1,i.rectAreaLTC2=xe.LTC_FLOAT_2):(i.rectAreaLTC1=xe.LTC_HALF_1,i.rectAreaLTC2=xe.LTC_HALF_2)),i.ambient[0]=d,i.ambient[1]=u,i.ambient[2]=h;const M=i.hash;(M.sunLength!==p||M.directionalLength!==m||M.pointLength!==f||M.spotLength!==y||M.rectAreaLength!==T||M.hemiLength!==w||M.numSunShadows!==_||M.numDirectionalShadows!==P||M.numPointShadows!==S||M.numSpotShadows!==g||M.numSpotMaps!==E)&&(i.sun.length=p,i.directional.length=m,i.spot.length=y,i.rectArea.length=T,i.point.length=f,i.hemi.length=w,i.sunShadow.length=_,i.sunShadowMap.length=_,i.sunShadowMatrix.length=v,i.sunShadowCascade.length=v,i.directionalShadow.length=P,i.directionalShadowMap.length=P,i.directionalShadowMatrix.length=P,i.pointShadow.length=S,i.pointShadowMap.length=S,i.pointShadowMatrix.length=S,i.spotShadow.length=g,i.spotShadowMap.length=g,i.spotLightMatrix.length=g+E-R,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=R,M.sunLength=p,M.directionalLength=m,M.pointLength=f,M.spotLength=y,M.rectAreaLength=T,M.hemiLength=w,M.numSunShadows=_,M.numDirectionalShadows=P,M.numPointShadows=S,M.numSpotShadows=g,M.numSpotMaps=E,i.version=H1++)}function c(l,d){let u=0,h=0,p=0,_=0,v=0,m=0;const f=d.matrixWorldInverse;for(let y=0,T=l.length;y<T;y++){const w=l[y];if(w.isSunLight){const P=i.sun[u];P.direction.setFromMatrixPosition(w.matrixWorld),P.direction.transformDirection(f),u++}else if(w.isDirectionalLight){const P=i.directional[h];P.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),P.direction.sub(s),P.direction.transformDirection(f),h++}else if(w.isSpotLight){const P=i.spot[_];P.position.setFromMatrixPosition(w.matrixWorld),P.position.applyMatrix4(f),P.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),P.direction.sub(s),P.direction.transformDirection(f),_++}else if(w.isRectAreaLight){const P=i.rectArea[v];P.position.setFromMatrixPosition(w.matrixWorld),P.position.applyMatrix4(f),r.identity(),a.copy(w.matrixWorld),a.premultiply(f),r.extractRotation(a),P.halfWidth.set(w.width*.5,0,0),P.halfHeight.set(0,w.height*.5,0),P.halfWidth.applyMatrix4(r),P.halfHeight.applyMatrix4(r),v++}else if(w.isPointLight){const P=i.point[p];P.position.setFromMatrixPosition(w.matrixWorld),P.position.applyMatrix4(f),p++}else if(w.isHemisphereLight){const P=i.hemi[m];P.direction.setFromMatrixPosition(w.matrixWorld),P.direction.transformDirection(f),m++}}}return{setup:o,setupView:c,state:i}}function Xu(n){const e=new V1(n),t=[],i=[],s=[];function a(u){d.camera=u,t.length=0,i.length=0,s.length=0}function r(u){u.isLightProbeGrid?s.push(u):t.push(u)}function o(u){i.push(u)}function c(){e.setup(t),s.sort((u,h)=>u.priority-h.priority||u.id-h.id)}function l(u){e.setupView(t,u)}const d={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:d,setupLights:c,setupLightsView:l,pushLight:r,pushShadow:o}}function W1(n){let e=new WeakMap;function t(s,a=0){const r=e.get(s);let o;return r===void 0?(o=new Xu(n),e.set(s,[o])):a>=r.length?(o=new Xu(n),r.push(o)):o=r[a],o}function i(){e=new WeakMap}return{get:t,dispose:i}}const Z1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,$1=`uniform sampler2D shadow_pass;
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
}`,X1=[new O(1,0,0),new O(-1,0,0),new O(0,1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1)],q1=[new O(0,-1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1),new O(0,-1,0),new O(0,-1,0)],qu=new Lt,Aa=new O,vc=new O;function Y1(n,e,t){let i=new $a;const s=new Te,a=new Te,r=new Ot,o=new a0,c=new r0,l={},d=t.maxTextureSize,u={[ys]:Pn,[Pn]:ys,[$t]:$t},h=new ws({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Te},radius:{value:4}},vertexShader:Z1,fragmentShader:$1}),p=h.clone();p.defines.HORIZONTAL_PASS=1;const _=new _n;_.setAttribute("position",new is(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new x(_,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Na;let f=this.type;this.render=function(S,g,E){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;this.type===Dp&&(Ke("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Na);const R=n.getRenderTarget(),M=n.getActiveCubeFace(),k=n.getActiveMipmapLevel(),L=n.state;L.setBlending(Ks),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);const D=f!==this.type;D&&g.traverse(function(G){G.material&&(Array.isArray(G.material)?G.material.forEach(U=>U.needsUpdate=!0):G.material.needsUpdate=!0)});for(let G=0,U=S.length;G<U;G++){const V=S[G],H=V.shadow;if(H===void 0){Ke("WebGLShadowMap:",V,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);const J=H.getFrameExtents();s.multiply(J),a.copy(H.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(a.x=Math.floor(d/J.x),s.x=a.x*J.x,H.mapSize.x=a.x),s.y>d&&(a.y=Math.floor(d/J.y),s.y=a.y*J.y,H.mapSize.y=a.y));const Y=n.state.buffers.depth.getReversed();if(H.camera._reversedDepth=Y,H.map===null||D===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===Pa){if(V.isPointLight){Ke("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new gi(s.x,s.y,{format:Ss,type:xi,minFilter:Rn,magFilter:Rn,generateMipmaps:!1}),H.map.texture.name=V.name+".shadowMap",H.map.depthTexture=new ia(s.x,s.y,Qn),H.map.depthTexture.name=V.name+".shadowMapDepth",H.map.depthTexture.format=Vi,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Gt,H.map.depthTexture.magFilter=Gt}else V.isPointLight?(H.map=new fd(s.x),H.map.depthTexture=new _f(s.x,yi)):(H.map=new gi(s.x,s.y),H.map.depthTexture=new ia(s.x,s.y,yi)),H.map.depthTexture.name=V.name+".shadowMap",H.map.depthTexture.format=Vi,this.type===Na?(H.map.depthTexture.compareFunction=Y?tf:ef,H.map.depthTexture.minFilter=Rn,H.map.depthTexture.magFilter=Rn):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Gt,H.map.depthTexture.magFilter=Gt);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==s.x||H.map.height!==s.y)&&H.map.setSize(s.x,s.y);const ee=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();V.isPointLight!==!0&&H.updateMatrices(V,E);const de=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:E.layers;for(let Ee=0;Ee<ee;Ee++){const Je=H.getCamera(Ee);if(V.isPointLight){const j=H.camera,ge=H.matrix,Se=V.distance||j.far;Se!==j.far&&(j.far=Se,j.updateProjectionMatrix()),Aa.setFromMatrixPosition(V.matrixWorld),j.position.copy(Aa),vc.copy(j.position),vc.add(X1[Ee]),j.up.copy(q1[Ee]),j.lookAt(vc),j.updateMatrixWorld(),ge.makeTranslation(-Aa.x,-Aa.y,-Aa.z),qu.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),H._frustum.setFromProjectionMatrix(qu,j.coordinateSystem,j.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)n.setRenderTarget(H.map,Ee),n.clear();else{Ee===0&&(n.setRenderTarget(H.map),n.clear());const j=H.getViewport(Ee);r.set(a.x*j.x,a.y*j.y,a.x*j.z,a.y*j.w),L.viewport(r)}i=H.getFrustum(Ee),w(g,E,Je,V,de,this.type)}H.isPointLightShadow!==!0&&this.type===Pa&&y(H,E),H.needsUpdate=!1}f=this.type,m.needsUpdate=!1,n.setRenderTarget(R,M,k)};function y(S,g){const E=e.update(v);h.defines.VSM_SAMPLES!==S.blurSamples&&(h.defines.VSM_SAMPLES=S.blurSamples,p.defines.VSM_SAMPLES=S.blurSamples,h.needsUpdate=!0,p.needsUpdate=!0),S.mapPass===null?S.mapPass=new gi(s.x,s.y,{format:Ss,type:xi}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),h.uniforms.shadow_pass.value=S.map.depthTexture,h.uniforms.resolution.value.set(S.map.width,S.map.height),h.uniforms.radius.value=S.radius,n.setRenderTarget(S.mapPass),n.clear(),n.renderBufferDirect(g,null,E,h,v,null),p.uniforms.shadow_pass.value=S.mapPass.texture,p.uniforms.resolution.value.set(S.map.width,S.map.height),p.uniforms.radius.value=S.radius,n.setRenderTarget(S.map),n.clear(),n.renderBufferDirect(g,null,E,p,v,null)}function T(S,g,E,R){let M=null;const k=E.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(k!==void 0)M=k;else if(M=E.isPointLight===!0?c:o,n.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){const L=M.uuid,D=g.uuid;let G=l[L];G===void 0&&(G={},l[L]=G);let U=G[D];U===void 0&&(U=M.clone(),G[D]=U,g.addEventListener("dispose",P)),M=U}if(M.visible=g.visible,M.wireframe=g.wireframe,R===Pa?M.side=g.shadowSide!==null?g.shadowSide:g.side:M.side=g.shadowSide!==null?g.shadowSide:u[g.side],M.alphaMap=g.alphaMap,M.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,M.map=g.map,M.clipShadows=g.clipShadows,M.clippingPlanes=g.clippingPlanes,M.clipIntersection=g.clipIntersection,M.displacementMap=g.displacementMap,M.displacementScale=g.displacementScale,M.displacementBias=g.displacementBias,M.wireframeLinewidth=g.wireframeLinewidth,M.linewidth=g.linewidth,E.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const L=n.properties.get(M);L.light=E}return M}function w(S,g,E,R,M,k){if(S.visible===!1)return;if(S.layers.test(M)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&k===Pa)&&(!S.frustumCulled||S.intersectsFrustum(i))){S.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,S.matrixWorld);const G=e.update(S),U=S.material;if(Array.isArray(U)){const V=G.groups;for(let H=0,J=V.length;H<J;H++){const Y=V[H],ee=U[Y.materialIndex];if(ee&&ee.visible){const de=T(S,ee,R,k);S.onBeforeShadow(n,S,g,E,G,de,Y),n.renderBufferDirect(E,null,G,de,S,Y),S.onAfterShadow(n,S,g,E,G,de,Y)}}}else if(U.visible){const V=T(S,U,R,k);S.onBeforeShadow(n,S,g,E,G,V,null),n.renderBufferDirect(E,null,G,V,S,null),S.onAfterShadow(n,S,g,E,G,V,null)}}const D=S.children;for(let G=0,U=D.length;G<U;G++)w(D[G],g,E,R,M,k)}function P(S){S.target.removeEventListener("dispose",P);for(const E in l){const R=l[E],M=S.target.uuid;M in R&&(R[M].dispose(),delete R[M])}}}function K1(n,e){function t(){let C=!1;const z=new Ot;let K=null;const ae=new Ot(0,0,0,0);return{setMask:function(oe){K!==oe&&!C&&(n.colorMask(oe,oe,oe,oe),K=oe)},setLocked:function(oe){C=oe},setClear:function(oe,he,Pe,se,Ye){Ye===!0&&(oe*=se,he*=se,Pe*=se),z.set(oe,he,Pe,se),ae.equals(z)===!1&&(n.clearColor(oe,he,Pe,se),ae.copy(z))},reset:function(){C=!1,K=null,ae.set(-1,0,0,0)}}}function i(){let C=!1,z=!1,K=null,ae=null,oe=null;return{setReversed:function(he){if(z!==he){const Pe=e.get("EXT_clip_control");he?Pe.clipControlEXT(Pe.LOWER_LEFT_EXT,Pe.ZERO_TO_ONE_EXT):Pe.clipControlEXT(Pe.LOWER_LEFT_EXT,Pe.NEGATIVE_ONE_TO_ONE_EXT),z=he;const se=oe;oe=null,this.setClear(se)}},getReversed:function(){return z},setTest:function(he){he?fe(n.DEPTH_TEST):Ge(n.DEPTH_TEST)},setMask:function(he){K!==he&&!C&&(n.depthMask(he),K=he)},setFunc:function(he){if(z&&(he=fm[he]),ae!==he){switch(he){case Ic:n.depthFunc(n.NEVER);break;case kc:n.depthFunc(n.ALWAYS);break;case Lc:n.depthFunc(n.LESS);break;case Ga:n.depthFunc(n.LEQUAL);break;case Dc:n.depthFunc(n.EQUAL);break;case Nc:n.depthFunc(n.GEQUAL);break;case Uc:n.depthFunc(n.GREATER);break;case Oc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ae=he}},setLocked:function(he){C=he},setClear:function(he){oe!==he&&(oe=he,z&&(he=1-he),n.clearDepth(he))},reset:function(){C=!1,K=null,ae=null,oe=null,z=!1}}}function s(){let C=!1,z=null,K=null,ae=null,oe=null,he=null,Pe=null,se=null,Ye=null;return{setTest:function(Ae){C||(Ae?fe(n.STENCIL_TEST):Ge(n.STENCIL_TEST))},setMask:function(Ae){z!==Ae&&!C&&(n.stencilMask(Ae),z=Ae)},setFunc:function(Ae,_e,it){(K!==Ae||ae!==_e||oe!==it)&&(n.stencilFunc(Ae,_e,it),K=Ae,ae=_e,oe=it)},setOp:function(Ae,_e,it){(he!==Ae||Pe!==_e||se!==it)&&(n.stencilOp(Ae,_e,it),he=Ae,Pe=_e,se=it)},setLocked:function(Ae){C=Ae},setClear:function(Ae){Ye!==Ae&&(n.clearStencil(Ae),Ye=Ae)},reset:function(){C=!1,z=null,K=null,ae=null,oe=null,he=null,Pe=null,se=null,Ye=null}}}const a=new t,r=new i,o=new s;let c={};const l=new WeakMap;let d={},u={},h={},p=new WeakMap,_=[],v=null,m=!1,f=null,y=null,T=null,w=null,P=null,S=null,g=null,E=new Qe(0,0,0),R=0,M=!1,k=null,L=null,D=null,G=null,U=null;const V=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let H=!1,J=0;const Y=n.getParameter(n.VERSION);Y.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(Y)[1]),H=J>=1):Y.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),H=J>=2);let ee=null,de={};const Ee=n.getParameter(n.SCISSOR_BOX),Je=n.getParameter(n.VIEWPORT),j=new Ot().fromArray(Ee),ge=new Ot().fromArray(Je);function Se(C,z,K,ae){const oe=new Uint8Array(4),he=n.createTexture();n.bindTexture(C,he),n.texParameteri(C,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(C,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Pe=0;Pe<K;Pe++)C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY?n.texImage3D(z,0,n.RGBA,1,1,ae,0,n.RGBA,n.UNSIGNED_BYTE,oe):n.texImage2D(z+Pe,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,oe);return he}const ke={};ke[n.TEXTURE_2D]=Se(n.TEXTURE_2D,n.TEXTURE_2D,1),ke[n.TEXTURE_CUBE_MAP]=Se(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ke[n.TEXTURE_2D_ARRAY]=Se(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ke[n.TEXTURE_3D]=Se(n.TEXTURE_3D,n.TEXTURE_3D,1,1),a.setClear(0,0,0,1),r.setClear(1),o.setClear(0),fe(n.DEPTH_TEST),r.setFunc(Ga),Tt(!1),sn(Wd),fe(n.CULL_FACE),Et(Ks);function fe(C){d[C]!==!0&&(n.enable(C),d[C]=!0)}function Ge(C){d[C]!==!1&&(n.disable(C),d[C]=!1)}function Nt(C,z){return C===n.FRAMEBUFFER?h[n.DRAW_FRAMEBUFFER]===z&&h[n.READ_FRAMEBUFFER]===z?!1:(n.bindFramebuffer(n.FRAMEBUFFER,z),h[n.DRAW_FRAMEBUFFER]=z,h[n.READ_FRAMEBUFFER]=z,!0):h[C]===z?!1:(n.bindFramebuffer(C,z),h[C]=z,!0)}function Le(C){return C===n.FRAMEBUFFER&&(C=n.DRAW_FRAMEBUFFER),h[C]||null}function ft(C,z){let K=_,ae=!1;if(C){K=p.get(z),K===void 0&&(K=[],p.set(z,K));const oe=C.textures;if(K.length!==oe.length||K[0]!==n.COLOR_ATTACHMENT0){for(let he=0,Pe=oe.length;he<Pe;he++)K[he]=n.COLOR_ATTACHMENT0+he;K.length=oe.length,ae=!0}}else K[0]!==n.BACK&&(K[0]=n.BACK,ae=!0);ae&&n.drawBuffers(K)}function wt(C){return v!==C?(n.useProgram(C),v=C,!0):!1}const nt={[qs]:n.FUNC_ADD,[Up]:n.FUNC_SUBTRACT,[Op]:n.FUNC_REVERSE_SUBTRACT};nt[Fp]=n.MIN,nt[Bp]=n.MAX;const Wt={[zp]:n.ZERO,[Hp]:n.ONE,[Gp]:n.SRC_COLOR,[Oh]:n.SRC_ALPHA,[qp]:n.SRC_ALPHA_SATURATE,[$p]:n.DST_COLOR,[Wp]:n.DST_ALPHA,[Vp]:n.ONE_MINUS_SRC_COLOR,[Fh]:n.ONE_MINUS_SRC_ALPHA,[Xp]:n.ONE_MINUS_DST_COLOR,[Zp]:n.ONE_MINUS_DST_ALPHA,[Yp]:n.CONSTANT_COLOR,[Kp]:n.ONE_MINUS_CONSTANT_COLOR,[Jp]:n.CONSTANT_ALPHA,[Qp]:n.ONE_MINUS_CONSTANT_ALPHA};function Et(C,z,K,ae,oe,he,Pe,se,Ye,Ae){if(C===Ks){m===!0&&(Ge(n.BLEND),m=!1);return}if(m===!1&&(fe(n.BLEND),m=!0),C!==Np){if(C!==f||Ae!==M){if((y!==qs||P!==qs)&&(n.blendEquation(n.FUNC_ADD),y=qs,P=qs),Ae)switch(C){case Ua:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Cc:n.blendFunc(n.ONE,n.ONE);break;case Zd:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case $d:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:mt("WebGLState: Invalid blending: ",C);break}else switch(C){case Ua:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Cc:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Zd:mt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case $d:mt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:mt("WebGLState: Invalid blending: ",C);break}T=null,w=null,S=null,g=null,E.set(0,0,0),R=0,f=C,M=Ae}return}oe=oe||z,he=he||K,Pe=Pe||ae,(z!==y||oe!==P)&&(n.blendEquationSeparate(nt[z],nt[oe]),y=z,P=oe),(K!==T||ae!==w||he!==S||Pe!==g)&&(n.blendFuncSeparate(Wt[K],Wt[ae],Wt[he],Wt[Pe]),T=K,w=ae,S=he,g=Pe),(se.equals(E)===!1||Ye!==R)&&(n.blendColor(se.r,se.g,se.b,Ye),E.copy(se),R=Ye),f=C,M=!1}function dn(C,z){C.side===$t?Ge(n.CULL_FACE):fe(n.CULL_FACE);let K=C.side===Pn;z&&(K=!K),Tt(K),C.blending===Ua&&C.transparent===!1?Et(Ks):Et(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),r.setFunc(C.depthFunc),r.setTest(C.depthTest),r.setMask(C.depthWrite),a.setMask(C.colorWrite);const ae=C.stencilWrite;o.setTest(ae),ae&&(o.setMask(C.stencilWriteMask),o.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),o.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass)),vn(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?fe(n.SAMPLE_ALPHA_TO_COVERAGE):Ge(n.SAMPLE_ALPHA_TO_COVERAGE)}function Tt(C){k!==C&&(C?n.frontFace(n.CW):n.frontFace(n.CCW),k=C)}function sn(C){C!==kp?(fe(n.CULL_FACE),C!==L&&(C===Wd?n.cullFace(n.BACK):C===Lp?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ge(n.CULL_FACE),L=C}function Bt(C){C!==D&&(H&&n.lineWidth(C),D=C)}function vn(C,z,K){C?(fe(n.POLYGON_OFFSET_FILL),(G!==z||U!==K)&&(G=z,U=K,r.getReversed()&&(z=-z,K=-K),n.polygonOffset(z,K))):Ge(n.POLYGON_OFFSET_FILL)}function An(C){C?fe(n.SCISSOR_TEST):Ge(n.SCISSOR_TEST)}function an(C){C===void 0&&(C=n.TEXTURE0+V-1),ee!==C&&(n.activeTexture(C),ee=C)}function B(C,z,K){K===void 0&&(ee===null?K=n.TEXTURE0+V-1:K=ee);let ae=de[K];ae===void 0&&(ae={type:void 0,texture:void 0},de[K]=ae),(ae.type!==C||ae.texture!==z)&&(ee!==K&&(n.activeTexture(K),ee=K),n.bindTexture(C,z||ke[C]),ae.type=C,ae.texture=z)}function un(){const C=de[ee];C!==void 0&&C.type!==void 0&&(n.bindTexture(C.type,null),C.type=void 0,C.texture=void 0)}function Mt(){try{n.compressedTexImage2D(...arguments)}catch(C){mt("WebGLState:",C)}}function At(){try{n.compressedTexImage3D(...arguments)}catch(C){mt("WebGLState:",C)}}function pe(){try{n.texSubImage2D(...arguments)}catch(C){mt("WebGLState:",C)}}function xt(){try{n.texSubImage3D(...arguments)}catch(C){mt("WebGLState:",C)}}function He(){try{n.compressedTexSubImage2D(...arguments)}catch(C){mt("WebGLState:",C)}}function We(){try{n.compressedTexSubImage3D(...arguments)}catch(C){mt("WebGLState:",C)}}function I(){try{n.texStorage2D(...arguments)}catch(C){mt("WebGLState:",C)}}function b(){try{n.texStorage3D(...arguments)}catch(C){mt("WebGLState:",C)}}function W(){try{n.texImage2D(...arguments)}catch(C){mt("WebGLState:",C)}}function ce(){try{n.texImage3D(...arguments)}catch(C){mt("WebGLState:",C)}}function ie(C){return u[C]!==void 0?u[C]:n.getParameter(C)}function ue(C,z){u[C]!==z&&(n.pixelStorei(C,z),u[C]=z)}function me(C){j.equals(C)===!1&&(n.scissor(C.x,C.y,C.z,C.w),j.copy(C))}function te(C){ge.equals(C)===!1&&(n.viewport(C.x,C.y,C.z,C.w),ge.copy(C))}function ne(C,z){let K=l.get(z);K===void 0&&(K=new WeakMap,l.set(z,K));let ae=K.get(C);ae===void 0&&(ae=n.getUniformBlockIndex(z,C.name),n.uniformBlockBinding(z,ae,ae),K.set(C,ae))}function N(C,z,K){const oe=l.get(z).get(C);c[oe]!==K&&(n.bindBufferBase(n.UNIFORM_BUFFER,oe,K),c[oe]=K)}function $(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),r.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),d={},u={},ee=null,de={},h={},c={},p=new WeakMap,_=[],v=null,m=!1,f=null,y=null,T=null,w=null,P=null,S=null,g=null,E=new Qe(0,0,0),R=0,M=!1,k=null,L=null,D=null,G=null,U=null,j.set(0,0,n.canvas.width,n.canvas.height),ge.set(0,0,n.canvas.width,n.canvas.height),a.reset(),r.reset(),o.reset()}return{buffers:{color:a,depth:r,stencil:o},enable:fe,disable:Ge,bindFramebuffer:Nt,getBoundFramebuffer:Le,drawBuffers:ft,useProgram:wt,setBlending:Et,setMaterial:dn,setFlipSided:Tt,setCullFace:sn,setLineWidth:Bt,setPolygonOffset:vn,setScissorTest:An,activeTexture:an,bindTexture:B,unbindTexture:un,compressedTexImage2D:Mt,compressedTexImage3D:At,texImage2D:W,texImage3D:ce,pixelStorei:ue,getParameter:ie,updateUBOMapping:ne,uniformBlockBinding:N,texStorage2D:I,texStorage3D:b,texSubImage2D:pe,texSubImage3D:xt,compressedTexSubImage2D:He,compressedTexSubImage3D:We,scissor:me,viewport:te,reset:$}}function J1(n,e,t,i,s,a,r){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Te,d=new WeakMap,u=new Set;let h;const p=new WeakMap,_=new Set,v=new FinalizationRegistry(I=>_.delete(I));let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(I,b){return m?new OffscreenCanvas(I,b):so("canvas")}function y(I,b,W){let ce=1;const ie=We(I);if((ie.width>W||ie.height>W)&&(ce=W/Math.max(ie.width,ie.height)),ce<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){const ue=Math.floor(ce*ie.width),me=Math.floor(ce*ie.height);h===void 0&&(h=f(ue,me));const te=b?f(ue,me):h;return te.width=ue,te.height=me,te.getContext("2d").drawImage(I,0,0,ue,me),Ke("WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+ue+"x"+me+")."),te}else return"data"in I&&Ke("WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+")."),I;return I}function T(I){return I.type===Qn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:I.generateMipmaps}function w(I){n.generateMipmap(I)}function P(I){return I.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?n.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function S(I,b,W,ce,ie,ue=!1){if(I!==null){if(n[I]!==void 0)return n[I];Ke("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let me;ce&&(me=e.get("EXT_texture_norm16"),me||Ke("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let te=b;if(b===n.RED&&(W===n.FLOAT&&(te=n.R32F),W===n.HALF_FLOAT&&(te=n.R16F),W===n.UNSIGNED_BYTE&&(te=n.R8),W===n.UNSIGNED_SHORT&&me&&(te=me.R16_EXT),W===n.SHORT&&me&&(te=me.R16_SNORM_EXT)),b===n.RED_INTEGER&&(W===n.UNSIGNED_BYTE&&(te=n.R8UI),W===n.UNSIGNED_SHORT&&(te=n.R16UI),W===n.UNSIGNED_INT&&(te=n.R32UI),W===n.BYTE&&(te=n.R8I),W===n.SHORT&&(te=n.R16I),W===n.INT&&(te=n.R32I)),b===n.RG&&(W===n.FLOAT&&(te=n.RG32F),W===n.HALF_FLOAT&&(te=n.RG16F),W===n.UNSIGNED_BYTE&&(te=n.RG8),W===n.UNSIGNED_SHORT&&me&&(te=me.RG16_EXT),W===n.SHORT&&me&&(te=me.RG16_SNORM_EXT)),b===n.RG_INTEGER&&(W===n.UNSIGNED_BYTE&&(te=n.RG8UI),W===n.UNSIGNED_SHORT&&(te=n.RG16UI),W===n.UNSIGNED_INT&&(te=n.RG32UI),W===n.BYTE&&(te=n.RG8I),W===n.SHORT&&(te=n.RG16I),W===n.INT&&(te=n.RG32I)),b===n.RGB_INTEGER&&(W===n.UNSIGNED_BYTE&&(te=n.RGB8UI),W===n.UNSIGNED_SHORT&&(te=n.RGB16UI),W===n.UNSIGNED_INT&&(te=n.RGB32UI),W===n.BYTE&&(te=n.RGB8I),W===n.SHORT&&(te=n.RGB16I),W===n.INT&&(te=n.RGB32I)),b===n.RGBA_INTEGER&&(W===n.UNSIGNED_BYTE&&(te=n.RGBA8UI),W===n.UNSIGNED_SHORT&&(te=n.RGBA16UI),W===n.UNSIGNED_INT&&(te=n.RGBA32UI),W===n.BYTE&&(te=n.RGBA8I),W===n.SHORT&&(te=n.RGBA16I),W===n.INT&&(te=n.RGBA32I)),b===n.RGB&&(W===n.UNSIGNED_SHORT&&me&&(te=me.RGB16_EXT),W===n.SHORT&&me&&(te=me.RGB16_SNORM_EXT),W===n.UNSIGNED_INT_5_9_9_9_REV&&(te=n.RGB9_E5),W===n.UNSIGNED_INT_10F_11F_11F_REV&&(te=n.R11F_G11F_B10F)),b===n.RGBA){const ne=ue?io:ut.getTransfer(ie);W===n.FLOAT&&(te=n.RGBA32F),W===n.HALF_FLOAT&&(te=n.RGBA16F),W===n.UNSIGNED_BYTE&&(te=ne===St?n.SRGB8_ALPHA8:n.RGBA8),W===n.UNSIGNED_SHORT&&me&&(te=me.RGBA16_EXT),W===n.SHORT&&me&&(te=me.RGBA16_SNORM_EXT),W===n.UNSIGNED_SHORT_4_4_4_4&&(te=n.RGBA4),W===n.UNSIGNED_SHORT_5_5_5_1&&(te=n.RGB5_A1)}return(te===n.R16F||te===n.R32F||te===n.RG16F||te===n.RG32F||te===n.RGBA16F||te===n.RGBA32F)&&e.get("EXT_color_buffer_float"),te}function g(I,b){let W;return I?b===null||b===yi||b===na?W=n.DEPTH24_STENCIL8:b===Qn?W=n.DEPTH32F_STENCIL8:b===Wa&&(W=n.DEPTH24_STENCIL8,Ke("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===yi||b===na?W=n.DEPTH_COMPONENT24:b===Qn?W=n.DEPTH_COMPONENT32F:b===Wa&&(W=n.DEPTH_COMPONENT16),W}function E(I,b){return T(I)===!0||I.isFramebufferTexture&&I.minFilter!==Gt&&I.minFilter!==Rn?Math.log2(Math.max(b.width,b.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?b.mipmaps.length:1}function R(I){const b=new WeakRef(I);i.get(I).__ref=b,_.add(b),v.register(I,b,b)}function M(I){const b=i.get(I).__ref;b!==void 0&&(_.delete(b),v.unregister(b))}function k(I){D(I.target)}function L(I){G(I.target)}function D(I){I.removeEventListener("dispose",k),M(I),V(I),I.isVideoTexture&&d.delete(I),I.isHTMLTexture&&u.delete(I)}function G(I){I.removeEventListener("dispose",L),M(I),J(I)}function U(){for(const I of _){const b=I.deref();b!==void 0&&(b.isRenderTarget===!0?G(b):D(b))}_.clear(),u.clear()}function V(I){const b=i.get(I);if(b.__webglInit===void 0)return;const W=I.source,ce=p.get(W);if(ce){const ie=ce[b.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&H(I),Object.keys(ce).length===0&&p.delete(W)}i.remove(I)}function H(I){const b=i.get(I);n.deleteTexture(b.__webglTexture);const W=I.source,ce=p.get(W);delete ce[b.__cacheKey],r.memory.textures--}function J(I){const b=i.get(I);b.__depthDisposeCallback&&b.__depthDisposeCallback();const W=I.depthTexture;if(W&&W.renderTarget===I&&D(W),I.isWebGLCubeRenderTarget)for(let ie=0;ie<6;ie++){if(Array.isArray(b.__webglFramebuffer[ie]))for(let ue=0;ue<b.__webglFramebuffer[ie].length;ue++)n.deleteFramebuffer(b.__webglFramebuffer[ie][ue]);else n.deleteFramebuffer(b.__webglFramebuffer[ie]);b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer[ie])}else{if(Array.isArray(b.__webglFramebuffer))for(let ie=0;ie<b.__webglFramebuffer.length;ie++)n.deleteFramebuffer(b.__webglFramebuffer[ie]);else n.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&n.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let ie=0;ie<b.__webglColorRenderbuffer.length;ie++)b.__webglColorRenderbuffer[ie]&&n.deleteRenderbuffer(b.__webglColorRenderbuffer[ie]);b.__webglDepthRenderbuffer&&n.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const ce=I.textures;for(let ie=0,ue=ce.length;ie<ue;ie++){const me=i.get(ce[ie]);me.__webglTexture&&(n.deleteTexture(me.__webglTexture),r.memory.textures--),i.remove(ce[ie])}i.remove(I)}let Y=0;function ee(){Y=0}function de(){return Y}function Ee(I){Y=I}function Je(){const I=Y;return I>=s.maxTextures&&Ke("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+s.maxTextures),Y+=1,I}function j(I){const b=[];return b.push(I.wrapS),b.push(I.wrapT),b.push(I.wrapR||0),b.push(I.magFilter),b.push(I.minFilter),b.push(I.anisotropy),b.push(I.internalFormat),b.push(I.format),b.push(I.type),b.push(I.generateMipmaps),b.push(I.mipmapsAutoUpdate),b.push(I.premultiplyAlpha),b.push(I.flipY),b.push(I.unpackAlignment),b.push(I.colorSpace),b.join()}function ge(I,b){const W=i.get(I);if(I.isVideoTexture&&xt(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&W.__version!==I.version){const ce=I.image;if(ce===null)Ke("WebGLRenderer: Texture marked for update but no image data found.");else if(ce.complete===!1)Ke("WebGLRenderer: Texture marked for update but image is incomplete");else{Et(W,I,b);return}}else I.isExternalTexture&&(W.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,W.__webglTexture,n.TEXTURE0+b)}function Se(I,b){const W=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&W.__version!==I.version){Et(W,I,b);return}else I.isExternalTexture&&(W.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,W.__webglTexture,n.TEXTURE0+b)}function ke(I,b){const W=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&W.__version!==I.version){Et(W,I,b);return}t.bindTexture(n.TEXTURE_3D,W.__webglTexture,n.TEXTURE0+b)}function fe(I,b){const W=i.get(I);if(I.version>0&&W.__version!==I.version){dn(W,I,b);return}t.bindTexture(n.TEXTURE_CUBE_MAP,W.__webglTexture,n.TEXTURE0+b)}const Ge={[Va]:n.REPEAT,[Di]:n.CLAMP_TO_EDGE,[Fc]:n.MIRRORED_REPEAT},Nt={[Gt]:n.NEAREST,[zo]:n.NEAREST_MIPMAP_NEAREST,[Xd]:n.NEAREST_MIPMAP_LINEAR,[Rn]:n.LINEAR,[tm]:n.LINEAR_MIPMAP_NEAREST,[ta]:n.LINEAR_MIPMAP_LINEAR},Le={[am]:n.NEVER,[nf]:n.ALWAYS,[rm]:n.LESS,[ef]:n.LEQUAL,[om]:n.EQUAL,[tf]:n.GEQUAL,[cm]:n.GREATER,[lm]:n.NOTEQUAL};function ft(I,b){let W=b.magFilter,ce=b.minFilter;if(b.type===Qn&&b.format!==Vi&&b.format!==ki&&e.has("OES_texture_float_linear")===!1&&((W!==Gt||ce!==Gt&&ce!==zo)&&ni("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),W=Gt,ce=ce!==Gt&&ce!==Rn&&b.mipmaps.length>0?zo:Gt),n.texParameteri(I,n.TEXTURE_WRAP_S,Ge[b.wrapS]),n.texParameteri(I,n.TEXTURE_WRAP_T,Ge[b.wrapT]),(I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY)&&n.texParameteri(I,n.TEXTURE_WRAP_R,Ge[b.wrapR]),n.texParameteri(I,n.TEXTURE_MAG_FILTER,Nt[W]),n.texParameteri(I,n.TEXTURE_MIN_FILTER,Nt[ce]),b.compareFunction&&(n.texParameteri(I,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(I,n.TEXTURE_COMPARE_FUNC,Le[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Gt||b.minFilter!==Xd&&b.minFilter!==ta||b.type===Qn&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){const ie=e.get("EXT_texture_filter_anisotropic");n.texParameterf(I,ie.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function wt(I,b){let W=!1;I.__webglInit===void 0&&(I.__webglInit=!0,b.addEventListener("dispose",k),R(b));const ce=b.source;let ie=p.get(ce);ie===void 0&&(ie={},p.set(ce,ie));const ue=j(b);if(ue!==I.__cacheKey){ie[ue]===void 0&&(ie[ue]={texture:n.createTexture(),usedTimes:0},r.memory.textures++,W=!0),ie[ue].usedTimes++;const me=ie[I.__cacheKey];me!==void 0&&(ie[I.__cacheKey].usedTimes--,me.usedTimes===0&&H(b)),I.__cacheKey=ue,I.__webglTexture=ie[ue].texture}return W}function nt(I,b,W){return Math.floor(Math.floor(I/W)/b)}function Wt(I,b,W,ce){const ue=I.updateRanges;if(ue.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,b.width,b.height,W,ce,b.data);else{ue.sort(($,C)=>$.start-C.start);let me=0;for(let $=1;$<ue.length;$++){const C=ue[me],z=ue[$],K=C.start+C.count,ae=nt(z.start,b.width,4),oe=nt(C.start,b.width,4);z.start<=K+1&&ae===oe&&nt(z.start+z.count-1,b.width,4)===ae?C.count=Math.max(C.count,z.start+z.count-C.start):(++me,ue[me]=z)}ue.length=me+1;const te=t.getParameter(n.UNPACK_ROW_LENGTH),ne=t.getParameter(n.UNPACK_SKIP_PIXELS),N=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,b.width);for(let $=0,C=ue.length;$<C;$++){const z=ue[$],K=Math.floor(z.start/4),ae=Math.ceil(z.count/4),oe=K%b.width,he=Math.floor(K/b.width),Pe=ae,se=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,oe),t.pixelStorei(n.UNPACK_SKIP_ROWS,he),t.texSubImage2D(n.TEXTURE_2D,0,oe,he,Pe,se,W,ce,b.data)}I.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,te),t.pixelStorei(n.UNPACK_SKIP_PIXELS,ne),t.pixelStorei(n.UNPACK_SKIP_ROWS,N)}}function Et(I,b,W){let ce=n.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(ce=n.TEXTURE_2D_ARRAY),b.isData3DTexture&&(ce=n.TEXTURE_3D);const ie=wt(I,b),ue=b.source;t.bindTexture(ce,I.__webglTexture,n.TEXTURE0+W);const me=i.get(ue);if(ue.version!==me.__version||ie===!0){if(t.activeTexture(n.TEXTURE0+W),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){const se=ut.getPrimaries(ut.workingColorSpace),Ye=b.colorSpace===ji?null:ut.getPrimaries(b.colorSpace),Ae=b.colorSpace===ji||se===Ye?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ae)}t.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment);let ne=y(b.image,!1,s.maxTextureSize);ne=He(b,ne);const N=a.convert(b.format,b.colorSpace),$=a.convert(b.type);let C=S(b.internalFormat,N,$,b.normalized,b.colorSpace,b.isVideoTexture);ft(ce,b);let z;const K=b.mipmaps,ae=b.isVideoTexture!==!0,oe=me.__version===void 0||ie===!0,he=ue.dataReady,Pe=E(b,ne);if(b.isDepthTexture)C=g(b.format===ki,b.type),oe&&(ae?t.texStorage2D(n.TEXTURE_2D,1,C,ne.width,ne.height):t.texImage2D(n.TEXTURE_2D,0,C,ne.width,ne.height,0,N,$,null));else if(b.isDataTexture)if(K.length>0){ae&&oe&&t.texStorage2D(n.TEXTURE_2D,Pe,C,K[0].width,K[0].height);for(let se=0,Ye=K.length;se<Ye;se++)z=K[se],ae?he&&t.texSubImage2D(n.TEXTURE_2D,se,0,0,z.width,z.height,N,$,z.data):t.texImage2D(n.TEXTURE_2D,se,C,z.width,z.height,0,N,$,z.data);b.generateMipmaps=!1}else ae?(oe&&t.texStorage2D(n.TEXTURE_2D,Pe,C,ne.width,ne.height),he&&Wt(b,ne,N,$)):t.texImage2D(n.TEXTURE_2D,0,C,ne.width,ne.height,0,N,$,ne.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){ae&&oe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Pe,C,K[0].width,K[0].height,ne.depth);for(let se=0,Ye=K.length;se<Ye;se++)if(z=K[se],b.format!==fi)if(N!==null)if(ae){if(he)if(b.layerUpdates.size>0){const Ae=Au(z.width,z.height,b.format,b.type);for(const _e of b.layerUpdates){const it=z.data.subarray(_e*Ae/z.data.BYTES_PER_ELEMENT,(_e+1)*Ae/z.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,se,0,0,_e,z.width,z.height,1,N,it)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,se,0,0,0,z.width,z.height,ne.depth,N,z.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,se,C,z.width,z.height,ne.depth,0,z.data,0,0);else Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ae?he&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,se,0,0,0,z.width,z.height,ne.depth,N,$,z.data):t.texImage3D(n.TEXTURE_2D_ARRAY,se,C,z.width,z.height,ne.depth,0,N,$,z.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{ae&&oe&&t.texStorage2D(n.TEXTURE_2D,Pe,C,K[0].width,K[0].height);for(let se=0,Ye=K.length;se<Ye;se++)z=K[se],b.format!==fi?N!==null?ae?he&&t.compressedTexSubImage2D(n.TEXTURE_2D,se,0,0,z.width,z.height,N,z.data):t.compressedTexImage2D(n.TEXTURE_2D,se,C,z.width,z.height,0,z.data):Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ae?he&&t.texSubImage2D(n.TEXTURE_2D,se,0,0,z.width,z.height,N,$,z.data):t.texImage2D(n.TEXTURE_2D,se,C,z.width,z.height,0,N,$,z.data)}else if(b.isDataArrayTexture)if(ae){if(oe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Pe,C,ne.width,ne.height,ne.depth),he)if(b.layerUpdates.size>0){const se=Au(ne.width,ne.height,b.format,b.type);for(const Ye of b.layerUpdates){const Ae=ne.data.subarray(Ye*se/ne.data.BYTES_PER_ELEMENT,(Ye+1)*se/ne.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Ye,ne.width,ne.height,1,N,$,Ae)}b.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ne.width,ne.height,ne.depth,N,$,ne.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,C,ne.width,ne.height,ne.depth,0,N,$,ne.data);else if(b.isData3DTexture)ae?(oe&&t.texStorage3D(n.TEXTURE_3D,Pe,C,ne.width,ne.height,ne.depth),he&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ne.width,ne.height,ne.depth,N,$,ne.data)):t.texImage3D(n.TEXTURE_3D,0,C,ne.width,ne.height,ne.depth,0,N,$,ne.data);else if(b.isFramebufferTexture){if(oe)if(ae)t.texStorage2D(n.TEXTURE_2D,Pe,C,ne.width,ne.height);else{let se=ne.width,Ye=ne.height;for(let Ae=0;Ae<Pe;Ae++)t.texImage2D(n.TEXTURE_2D,Ae,C,se,Ye,0,N,$,null),se>>=1,Ye>>=1}}else if(b.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){const se=n.canvas;if(se.getAttribute("content")!=="drawable"&&se.setAttribute("content","drawable"),ne.hasAttribute("drawable")||ne.setAttribute("drawable",""),ne.parentNode!==se){se.appendChild(ne),u.add(b),se.onpaint=it=>{const qt=it.changedElements;for(const Zn of u)qt.includes(Zn.image)&&(Zn.needsUpdate=!0)},se.requestPaint();return}let Ye;try{Ye=se.getElementImageDefaultSize(ne)}catch(it){if(it.name!=="InvalidStateError")throw it;se.requestPaint();return}const Ae=Math.ceil(Ye.width),_e=Math.ceil(Ye.height);if(Ae===0||_e===0)return;(oe||I.__width!==Ae||I.__height!==_e)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Ae,_e,0,n.RGBA,n.UNSIGNED_BYTE,null),I.__width=Ae,I.__height=_e),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,ne,{width:Ae,height:_e}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(K.length>0){if(ae&&oe){const se=We(K[0]);t.texStorage2D(n.TEXTURE_2D,Pe,C,se.width,se.height)}for(let se=0,Ye=K.length;se<Ye;se++)z=K[se],ae?he&&t.texSubImage2D(n.TEXTURE_2D,se,0,0,N,$,z):t.texImage2D(n.TEXTURE_2D,se,C,N,$,z);b.generateMipmaps=!1}else if(ae){if(oe){const se=We(ne);t.texStorage2D(n.TEXTURE_2D,Pe,C,se.width,se.height)}he&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,N,$,ne)}else t.texImage2D(n.TEXTURE_2D,0,C,N,$,ne);T(b)&&b.mipmapsAutoUpdate===!0&&w(ce),me.__version=ue.version,b.onUpdate&&b.onUpdate(b)}I.__version=b.version}function dn(I,b,W){if(b.image.length!==6)return;const ce=wt(I,b),ie=b.source;t.bindTexture(n.TEXTURE_CUBE_MAP,I.__webglTexture,n.TEXTURE0+W);const ue=i.get(ie);if(ie.version!==ue.__version||ce===!0){t.activeTexture(n.TEXTURE0+W);const me=ut.getPrimaries(ut.workingColorSpace),te=b.colorSpace===ji?null:ut.getPrimaries(b.colorSpace),ne=b.colorSpace===ji||me===te?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ne);const N=b.isCompressedTexture||b.image[0].isCompressedTexture,$=b.image[0]&&b.image[0].isDataTexture,C=[];for(let _e=0;_e<6;_e++)!N&&!$?C[_e]=y(b.image[_e],!0,s.maxCubemapSize):C[_e]=$?b.image[_e].image:b.image[_e],C[_e]=He(b,C[_e]);const z=C[0],K=a.convert(b.format,b.colorSpace),ae=a.convert(b.type);let oe=S(b.internalFormat,K,ae,b.normalized,b.colorSpace);const he=b.isVideoTexture!==!0,Pe=ue.__version===void 0||ce===!0,se=ie.dataReady;let Ye=E(b,z);ft(n.TEXTURE_CUBE_MAP,b);let Ae;if(b.isDepthTexture){if(oe=g(b.format===ki,b.type),Pe)if(he)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,oe,z.width,z.height);else for(let _e=0;_e<6;_e++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,oe,z.width,z.height,0,K,ae,null)}else if(N){he&&Pe&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ye,oe,z.width,z.height);for(let _e=0;_e<6;_e++){Ae=C[_e].mipmaps;for(let it=0;it<Ae.length;it++){const qt=Ae[it];b.format!==fi?K!==null?he?se&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,it,0,0,qt.width,qt.height,K,qt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,it,oe,qt.width,qt.height,0,qt.data):Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):he?se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,it,0,0,qt.width,qt.height,K,ae,qt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,it,oe,qt.width,qt.height,0,K,ae,qt.data)}}}else{if(Ae=b.mipmaps,he&&Pe){Ae.length>0&&Ye++;const _e=We(C[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ye,oe,_e.width,_e.height)}for(let _e=0;_e<6;_e++)if($){he?se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,C[_e].width,C[_e].height,K,ae,C[_e].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,oe,C[_e].width,C[_e].height,0,K,ae,C[_e].data);for(let it=0;it<Ae.length;it++){const Zn=Ae[it].image[_e].image;he?se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,it+1,0,0,Zn.width,Zn.height,K,ae,Zn.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,it+1,oe,Zn.width,Zn.height,0,K,ae,Zn.data)}}else{he?se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,K,ae,C[_e]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,oe,K,ae,C[_e]);for(let it=0;it<Ae.length;it++){const qt=Ae[it];he?se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,it+1,0,0,K,ae,qt.image[_e]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,it+1,oe,K,ae,qt.image[_e])}}}T(b)&&b.mipmapsAutoUpdate===!0&&w(n.TEXTURE_CUBE_MAP),ue.__version=ie.version,b.onUpdate&&b.onUpdate(b)}I.__version=b.version}function Tt(I,b,W,ce,ie,ue){const me=a.convert(W.format,W.colorSpace),te=a.convert(W.type),ne=S(W.internalFormat,me,te,W.normalized,W.colorSpace),N=i.get(b),$=i.get(W);if($.__renderTarget=b,!N.__hasExternalTextures){const C=Math.max(1,b.width>>ue),z=Math.max(1,b.height>>ue);ie===n.TEXTURE_3D||ie===n.TEXTURE_2D_ARRAY?t.texImage3D(ie,ue,ne,C,z,b.depth,0,me,te,null):t.texImage2D(ie,ue,ne,C,z,0,me,te,null)}t.bindFramebuffer(n.FRAMEBUFFER,I),pe(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ce,ie,$.__webglTexture,0,At(b)):(ie===n.TEXTURE_2D||ie>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ce,ie,$.__webglTexture,ue),t.bindFramebuffer(n.FRAMEBUFFER,null)}function sn(I,b,W){if(n.bindRenderbuffer(n.RENDERBUFFER,I),b.depthBuffer){const ce=b.depthTexture,ie=ce&&ce.isDepthTexture?ce.type:null,ue=g(b.stencilBuffer,ie),me=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;pe(b)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,At(b),ue,b.width,b.height):W?n.renderbufferStorageMultisample(n.RENDERBUFFER,At(b),ue,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,ue,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,me,n.RENDERBUFFER,I)}else{const ce=b.textures;for(let ie=0;ie<ce.length;ie++){const ue=ce[ie],me=a.convert(ue.format,ue.colorSpace),te=a.convert(ue.type),ne=S(ue.internalFormat,me,te,ue.normalized,ue.colorSpace);pe(b)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,At(b),ne,b.width,b.height):W?n.renderbufferStorageMultisample(n.RENDERBUFFER,At(b),ne,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,ne,b.width,b.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Bt(I,b,W){const ce=b.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,I),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const ie=i.get(b.depthTexture);ie.__renderTarget=b;const ue=ce?b.depthTexture.image[0]:b.depthTexture.image;(!ie.__webglTexture||ue.width!==b.width||ue.height!==b.height)&&(ue.width=b.width,ue.height=b.height,b.depthTexture.needsUpdate=!0),ce?fe(b.depthTexture,0):ge(b.depthTexture,0);const me=ie.__webglTexture,te=At(b),ne=ce?n.TEXTURE_CUBE_MAP_POSITIVE_X+W:n.TEXTURE_2D,N=b.depthTexture.format===ki?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(b.depthTexture.format===Vi)pe(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,N,ne,me,0,te):n.framebufferTexture2D(n.FRAMEBUFFER,N,ne,me,0);else if(b.depthTexture.format===ki)pe(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,N,ne,me,0,te):n.framebufferTexture2D(n.FRAMEBUFFER,N,ne,me,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function vn(I){const b=i.get(I),W=I.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==I.depthTexture){const ce=I.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),ce){const ie=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,ce.removeEventListener("dispose",ie)};ce.addEventListener("dispose",ie),b.__depthDisposeCallback=ie}b.__boundDepthTexture=ce}if(I.depthTexture&&!b.__autoAllocateDepthBuffer)if(W)for(let ce=0;ce<6;ce++)Bt(b.__webglFramebuffer[ce],I,ce);else I.texture.mipmaps.length>0?Bt(b.__webglFramebuffer[0],I,0):Bt(b.__webglFramebuffer,I,0);else if(W){b.__webglDepthbuffer=[];for(let ce=0;ce<6;ce++)if(t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[ce]),b.__webglDepthbuffer[ce]===void 0)b.__webglDepthbuffer[ce]=n.createRenderbuffer(),sn(b.__webglDepthbuffer[ce],I,!1);else{const ie=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ue=b.__webglDepthbuffer[ce];n.bindRenderbuffer(n.RENDERBUFFER,ue),n.framebufferRenderbuffer(n.FRAMEBUFFER,ie,n.RENDERBUFFER,ue)}}else if(I.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=n.createRenderbuffer(),sn(b.__webglDepthbuffer,I,!1);else{const ie=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ue=b.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ue),n.framebufferRenderbuffer(n.FRAMEBUFFER,ie,n.RENDERBUFFER,ue)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function An(I,b,W){const ce=i.get(I);b!==void 0&&Tt(ce.__webglFramebuffer,I,I.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),W!==void 0&&vn(I)}function an(I){const b=I.texture,W=i.get(I),ce=i.get(b);I.addEventListener("dispose",L),R(I);const ie=I.textures,ue=I.isWebGLCubeRenderTarget===!0,me=ie.length>1;if(me||(ce.__webglTexture===void 0&&(ce.__webglTexture=n.createTexture()),ce.__version=b.version,r.memory.textures++),ue){W.__webglFramebuffer=[];for(let te=0;te<6;te++)if(b.mipmaps.length>0){W.__webglFramebuffer[te]=[];for(let ne=0;ne<b.mipmaps.length;ne++)W.__webglFramebuffer[te][ne]=n.createFramebuffer()}else W.__webglFramebuffer[te]=n.createFramebuffer()}else{if(b.mipmaps.length>0){W.__webglFramebuffer=[];for(let te=0;te<b.mipmaps.length;te++)W.__webglFramebuffer[te]=n.createFramebuffer()}else W.__webglFramebuffer=n.createFramebuffer();if(me)for(let te=0,ne=ie.length;te<ne;te++){const N=i.get(ie[te]);N.__webglTexture===void 0&&(N.__webglTexture=n.createTexture(),r.memory.textures++)}if(I.samples>0&&pe(I)===!1){W.__webglMultisampledFramebuffer=n.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let te=0;te<ie.length;te++){const ne=ie[te];W.__webglColorRenderbuffer[te]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,W.__webglColorRenderbuffer[te]);const N=a.convert(ne.format,ne.colorSpace),$=a.convert(ne.type),C=S(ne.internalFormat,N,$,ne.normalized,ne.colorSpace,I.isXRRenderTarget===!0),z=At(I);n.renderbufferStorageMultisample(n.RENDERBUFFER,z,C,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+te,n.RENDERBUFFER,W.__webglColorRenderbuffer[te])}n.bindRenderbuffer(n.RENDERBUFFER,null),I.depthBuffer&&(W.__webglDepthRenderbuffer=n.createRenderbuffer(),sn(W.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ue){t.bindTexture(n.TEXTURE_CUBE_MAP,ce.__webglTexture),ft(n.TEXTURE_CUBE_MAP,b);for(let te=0;te<6;te++)if(b.mipmaps.length>0)for(let ne=0;ne<b.mipmaps.length;ne++)Tt(W.__webglFramebuffer[te][ne],I,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+te,ne);else Tt(W.__webglFramebuffer[te],I,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+te,0);T(b)?w(n.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}else if(me){for(let te=0,ne=ie.length;te<ne;te++){const N=ie[te],$=i.get(N);let C=n.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(C=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(C,$.__webglTexture),ft(C,N),Tt(W.__webglFramebuffer,I,N,n.COLOR_ATTACHMENT0+te,C,0),T(N)&&w(C)}t.unbindTexture()}else{let te=n.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(te=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(te,ce.__webglTexture),ft(te,b),b.mipmaps.length>0)for(let ne=0;ne<b.mipmaps.length;ne++)Tt(W.__webglFramebuffer[ne],I,b,n.COLOR_ATTACHMENT0,te,ne);else Tt(W.__webglFramebuffer,I,b,n.COLOR_ATTACHMENT0,te,0);T(b)?w(te):b.mipmaps.length>0&&n.texParameteri(te,n.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}I.depthBuffer&&vn(I)}function B(I){const b=I.textures;for(let W=0,ce=b.length;W<ce;W++){const ie=b[W];if(T(ie)&&ie.mipmapsAutoUpdate===!0){const ue=P(I),me=i.get(ie).__webglTexture;t.bindTexture(ue,me),w(ue),t.unbindTexture()}}}const un=[];function Mt(I){if(I.samples>0){if(pe(I)===!1){const b=I.textures,W=I.width,ce=I.height;let ie=n.COLOR_BUFFER_BIT;const ue=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,me=i.get(I),te=b.length>1;if(te)for(let N=0;N<b.length;N++)t.bindFramebuffer(n.FRAMEBUFFER,me.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+N,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,me.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+N,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,me.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,me.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,me.__webglFramebuffer);for(let N=0;N<b.length;N++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(ie|=n.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(ie|=n.STENCIL_BUFFER_BIT)),te){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,me.__webglColorRenderbuffer[N]);const $=i.get(b[N]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,$,0)}n.blitFramebuffer(0,0,W,ce,0,0,W,ce,ie,n.NEAREST),c===!0&&(un.length=0,un.push(n.COLOR_ATTACHMENT0+N),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&un.push(ue),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,un))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),te)for(let N=0;N<b.length;N++){t.bindFramebuffer(n.FRAMEBUFFER,me.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+N,n.RENDERBUFFER,me.__webglColorRenderbuffer[N]);const $=i.get(b[N]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,me.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+N,n.TEXTURE_2D,$,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,me.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&c){const b=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[b])}}}function At(I){return Math.min(s.maxSamples,I.samples)}function pe(I){const b=i.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function xt(I){const b=r.render.frame;d.get(I)!==b&&(d.set(I,b),I.update())}function He(I,b){const W=I.colorSpace,ce=I.format,ie=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||W!==no&&W!==ji&&(ut.getTransfer(W)===St?(ce!==fi||ie!==Nn)&&Ke("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):mt("WebGLTextures: Unsupported texture color space:",W)),b}function We(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(l.width=I.naturalWidth||I.width,l.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(l.width=I.displayWidth,l.height=I.displayHeight):(l.width=I.width,l.height=I.height),l}this.allocateTextureUnit=Je,this.resetTextureUnits=ee,this.getTextureUnits=de,this.setTextureUnits=Ee,this.setTexture2D=ge,this.setTexture2DArray=Se,this.setTexture3D=ke,this.setTextureCube=fe,this.rebindTextures=An,this.setupRenderTarget=an,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=Mt,this.setupDepthRenderbuffer=vn,this.setupFrameBufferTexture=Tt,this.useMultisampledRTT=pe,this.dispose=U}function Q1(n,e){function t(i,s=ji){let a;const r=ut.getTransfer(s);if(i===Nn)return n.UNSIGNED_BYTE;if(i===Jl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Ql)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Yh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Kh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Xh)return n.BYTE;if(i===qh)return n.SHORT;if(i===Wa)return n.UNSIGNED_SHORT;if(i===Kl)return n.INT;if(i===yi)return n.UNSIGNED_INT;if(i===Qn)return n.FLOAT;if(i===xi)return n.HALF_FLOAT;if(i===Jh)return n.ALPHA;if(i===Qh)return n.RGB;if(i===fi)return n.RGBA;if(i===Vi)return n.DEPTH_COMPONENT;if(i===ki)return n.DEPTH_STENCIL;if(i===jh)return n.RED;if(i===jl)return n.RED_INTEGER;if(i===Ss)return n.RG;if(i===ed)return n.RG_INTEGER;if(i===td)return n.RGBA_INTEGER;if(i===Hr||i===Gr||i===Vr||i===Wr)if(r===St)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(i===Hr)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Gr)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Vr)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Wr)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(i===Hr)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Gr)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Vr)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Wr)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Bc||i===zc||i===Hc||i===Gc)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(i===Bc)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===zc)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Hc)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Gc)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Vc||i===Wc||i===Zc||i===$c||i===Xc||i===eo||i===qc)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(i===Vc||i===Wc)return r===St?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===Zc)return r===St?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(i===$c)return a.COMPRESSED_R11_EAC;if(i===Xc)return a.COMPRESSED_SIGNED_R11_EAC;if(i===eo)return a.COMPRESSED_RG11_EAC;if(i===qc)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Yc||i===Kc||i===Jc||i===Qc||i===jc||i===el||i===tl||i===nl||i===il||i===sl||i===al||i===rl||i===ol||i===cl)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(i===Yc)return r===St?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Kc)return r===St?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Jc)return r===St?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Qc)return r===St?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===jc)return r===St?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===el)return r===St?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===tl)return r===St?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===nl)return r===St?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===il)return r===St?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===sl)return r===St?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===al)return r===St?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===rl)return r===St?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===ol)return r===St?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===cl)return r===St?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ll||i===dl||i===ul)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(i===ll)return r===St?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===dl)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===ul)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===hl||i===fl||i===to||i===pl)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(i===hl)return a.COMPRESSED_RED_RGTC1_EXT;if(i===fl)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===to)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===pl)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===na?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const j1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ey=`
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

}`;class ty{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new vf(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new ws({vertexShader:j1,fragmentShader:ey,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new x(new kt(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class ny extends Ps{constructor(e,t){super();const i=this;let s=null,a=1,r=null,o="local-floor",c=1,l=null,d=null,u=null,h=null,p=null,_=null;const v=typeof XRWebGLBinding<"u",m=new ty,f={},y=t.getContextAttributes();let T=null,w=null;const P=[],S=[],g=new Te;let E=null,R=null;const M=new zn;M.viewport=new Ot;const k=new zn;k.viewport=new Ot;const L=[M,k],D=new l0;let G=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let ge=P[j];return ge===void 0&&(ge=new Jo,P[j]=ge),ge.getTargetRaySpace()},this.getControllerGrip=function(j){let ge=P[j];return ge===void 0&&(ge=new Jo,P[j]=ge),ge.getGripSpace()},this.getHand=function(j){let ge=P[j];return ge===void 0&&(ge=new Jo,P[j]=ge),ge.getHandSpace()};function V(j){const ge=S.indexOf(j.inputSource);if(ge===-1)return;const Se=P[ge];Se!==void 0&&(Se.update(j.inputSource,j.frame,l||r),Se.dispatchEvent({type:j.type,data:j.inputSource}))}function H(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",J);for(let j=0;j<P.length;j++){const ge=S[j];ge!==null&&(S[j]=null,P[j].disconnect(ge))}G=null,U=null,m.reset();for(const j in f)delete f[j];if(e.setRenderTarget(T),p=null,h=null,u=null,s=null,w=null,Je.stop(),i.isPresenting=!1,e.setPixelRatio(E),e.setSize(g.width,g.height,!1),R!==null){const j=R.camera;j.fov=R.fov,j.zoom=R.zoom,j.updateProjectionMatrix(),R=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){a=j,i.isPresenting===!0&&Ke("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){o=j,i.isPresenting===!0&&Ke("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(j){l=j},this.getBaseLayer=function(){return h!==null?h:p},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(T=e.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",H),s.addEventListener("inputsourceschange",J),y.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(g),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Se=null,ke=null,fe=null;y.depth&&(fe=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Se=y.stencil?ki:Vi,ke=y.stencil?na:yi);const Ge={colorFormat:t.RGBA8,depthFormat:fe,scaleFactor:a};u=this.getBinding(),h=u.createProjectionLayer(Ge),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),w=new gi(h.textureWidth,h.textureHeight,{format:fi,type:Nn,depthTexture:new ia(h.textureWidth,h.textureHeight,ke,void 0,void 0,void 0,void 0,void 0,void 0,Se),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{const Se={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:a};p=new XRWebGLLayer(s,t,Se),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),w=new gi(p.framebufferWidth,p.framebufferHeight,{format:fi,type:Nn,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(c),l=null,r=await s.requestReferenceSpace(o),Je.setContext(s),Je.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function J(j){for(let ge=0;ge<j.removed.length;ge++){const Se=j.removed[ge],ke=S.indexOf(Se);ke>=0&&(S[ke]=null,P[ke].disconnect(Se))}for(let ge=0;ge<j.added.length;ge++){const Se=j.added[ge];let ke=S.indexOf(Se);if(ke===-1){for(let Ge=0;Ge<P.length;Ge++)if(Ge>=S.length){S.push(Se),ke=Ge;break}else if(S[Ge]===null){S[Ge]=Se,ke=Ge;break}if(ke===-1)break}const fe=P[ke];fe&&fe.connect(Se)}}function Y(j,ge){ge===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(ge.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let ge=j.near,Se=j.far;m.texture!==null&&(m.depthNear>0&&(ge=m.depthNear),m.depthFar>0&&(Se=m.depthFar)),D.near=k.near=M.near=ge,D.far=k.far=M.far=Se,(G!==D.near||U!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),G=D.near,U=D.far),D.layers.mask=j.layers.mask|6,M.layers.mask=D.layers.mask&-5,k.layers.mask=D.layers.mask&-3;const ke=j.parent,fe=D.cameras;Y(D,ke);for(let Ge=0;Ge<fe.length;Ge++)Y(fe[Ge],ke);D.projectionMatrix.copy(M.projectionMatrix),D.projectionMatrixInverse.copy(M.projectionMatrixInverse),R===null&&j.isPerspectiveCamera&&(R={camera:j,fov:j.fov,zoom:j.zoom}),ee(j,D,ke)};function ee(j,ge,Se){Se===null?j.matrix.copy(ge.matrixWorld):(j.matrix.copy(Se.matrixWorld),j.matrix.invert(),j.matrix.multiply(ge.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(ge.projectionMatrix),j.projectionMatrixInverse.copy(ge.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=gl*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(h===null&&p===null))return c},this.setFoveation=function(j){c=j,h!==null&&(h.fixedFoveation=j),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=j)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(D)},this.getCameraTexture=function(j){return f[j]};let de=null;function Ee(j,ge){if(d=ge.getViewerPose(l||r),_=ge,d!==null){const Se=d.views;p!==null&&(e.setRenderTargetFramebuffer(w,p.framebuffer),e.setRenderTarget(w));let ke=!1;Se.length!==D.cameras.length&&(D.cameras.length=0,ke=!0);for(let Le=0;Le<Se.length;Le++){const ft=Se[Le];let wt=null;if(p!==null)wt=p.getViewport(ft);else{const Wt=u.getViewSubImage(h,ft);wt=Wt.viewport,Le===0&&(e.setRenderTargetTextures(w,Wt.colorTexture,Wt.depthStencilTexture),e.setRenderTarget(w))}let nt=L[Le];nt===void 0&&(nt=new zn,nt.layers.enable(Le),nt.viewport=new Ot,L[Le]=nt),nt.matrix.fromArray(ft.transform.matrix),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.projectionMatrix.fromArray(ft.projectionMatrix),nt.projectionMatrixInverse.copy(nt.projectionMatrix).invert(),nt.viewport.set(wt.x,wt.y,wt.width,wt.height),Le===0&&(D.matrix.copy(nt.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),ke===!0&&D.cameras.push(nt)}const fe=s.enabledFeatures;if(fe&&fe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){u=i.getBinding();const Le=u.getDepthInformation(Se[0]);Le&&Le.isValid&&Le.texture&&m.init(Le,s.renderState)}if(fe&&fe.includes("camera-access")&&v){e.state.unbindTexture(),u=i.getBinding();for(let Le=0;Le<Se.length;Le++){const ft=Se[Le].camera;if(ft){let wt=f[ft];wt||(wt=new vf,f[ft]=wt);const nt=u.getCameraImage(ft);wt.sourceTexture=nt}}}}for(let Se=0;Se<P.length;Se++){const ke=S[Se],fe=P[Se];ke!==null&&fe!==void 0&&fe.update(ke,ge,l||r)}de&&de(j,ge),ge.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ge}),_=null}const Je=new Tf;Je.setAnimationLoop(Ee),this.setAnimationLoop=function(j){de=j},this.dispose=function(){}}}const iy=new Lt,Of=new je;Of.set(-1,0,0,0,1,0,0,0,1);function sy(n,e){function t(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function i(m,f){f.color.getRGB(m.fogColor.value,wf(n)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,y,T,w){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?a(m,f):f.isMeshLambertMaterial?(a(m,f),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(a(m,f),u(m,f)):f.isMeshPhongMaterial?(a(m,f),d(m,f),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(a(m,f),h(m,f),f.isMeshPhysicalMaterial&&p(m,f,w)):f.isMeshMatcapMaterial?(a(m,f),_(m,f)):f.isMeshDepthMaterial?a(m,f):f.isMeshDistanceMaterial?(a(m,f),v(m,f)):f.isMeshNormalMaterial?a(m,f):f.isLineBasicMaterial?(r(m,f),f.isLineDashedMaterial&&o(m,f)):f.isPointsMaterial?c(m,f,y,T):f.isSpriteMaterial?l(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function a(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,t(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===Pn&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,t(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===Pn&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,t(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,t(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);const y=e.get(f),T=y.envMap,w=y.envMapRotation;T&&(m.envMap.value=T,m.envMapRotation.value.setFromMatrix4(iy.makeRotationFromEuler(w)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Of),m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,m.aoMapTransform))}function r(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform))}function o(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function c(m,f,y,T){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*y,m.scale.value=T*.5,f.map&&(m.map.value=f.map,t(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function l(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function d(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function u(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function h(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,y){m.ior.value=f.ior,f.diffuseRoughness>0&&(m.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=f.diffuseRoughnessMap,t(f.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Pn&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.retroreflectivity>0&&(m.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,m.specularIntensityMapTransform))}function _(m,f){f.matcap&&(m.matcap.value=f.matcap)}function v(m,f){const y=e.get(f).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function ay(n,e,t,i){let s={},a={};function r(y,T){const w=T.program;i.uniformBlockBinding(y,w,s[y.id])}function o(y,T){let w=s[y.id];w===void 0&&(_(y),w=c(y),s[y.id]=w,y.addEventListener("dispose",m));const P=T.program;i.updateUBOMapping(y,P);const S=e.render.frame;a[y.id]!==S&&(l(y),a[y.id]=S)}function c(y){const T=n.createBuffer(),w=y.__size,P=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,T),n.bufferData(n.UNIFORM_BUFFER,w,P),n.bindBuffer(n.UNIFORM_BUFFER,null),T}function l(y){const T=s[y.id],w=y.uniforms,P=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,T);for(let S=0,g=w.length;S<g;S++){const E=w[S];if(Array.isArray(E))for(let R=0,M=E.length;R<M;R++)d(E[R],S,R,P);else d(E,S,0,P)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(y,T,w,P){if(h(y,T,w,P)===!0){const S=y.__offset,g=y.value;if(Array.isArray(g)){let E=0;for(let R=0;R<g.length;R++){const M=g[R],k=v(M,!0);u(M,y.__data,E),E+=k.storage/Float32Array.BYTES_PER_ELEMENT}}else u(g,y.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,S,y.__data)}}function u(y,T,w){typeof y=="number"||typeof y=="boolean"?T[w]=y:y.isMatrix3?(T[w]=y.elements[0],T[w+1]=y.elements[1],T[w+2]=y.elements[2],T[w+3]=0,T[w+4]=y.elements[3],T[w+5]=y.elements[4],T[w+6]=y.elements[5],T[w+7]=0,T[w+8]=y.elements[6],T[w+9]=y.elements[7],T[w+10]=y.elements[8],T[w+11]=0):ArrayBuffer.isView(y)?T.set(y.subarray(0,T.length-w),w):y.toArray(T,w)}function h(y,T,w,P){const S=y.value,g=T+"_"+w;if(Array.isArray(S)){P[g]===void 0&&(P[g]=[]);const E=P[g];let R=!1;for(let M=0;M<S.length;M++)p(S[M],E,M)===!0&&(R=!0);return R}return p(S,P,g)}function p(y,T,w){if(T[w]===void 0)return typeof y=="number"||typeof y=="boolean"?T[w]=y:ArrayBuffer.isView(y)?T[w]=y.slice():T[w]=y.clone(),!0;{const P=T[w];if(typeof y=="number"||typeof y=="boolean"){if(P!==y)return T[w]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(P.equals(y)===!1)return P.copy(y),!0}}return!1}function _(y){const T=y.uniforms;let w=0;const P=16;for(let g=0,E=T.length;g<E;g++){const R=Array.isArray(T[g])?T[g]:[T[g]];for(let M=0,k=R.length;M<k;M++){const L=R[M],D=Array.isArray(L.value)?L.value:[L.value],G=Array.isArray(T[g])||Array.isArray(L.value);let U=w;for(let H=0,J=D.length;H<J;H++){const Y=D[H],ee=v(Y,G),de=w%P,Ee=de%ee.boundary,Je=de+Ee;w+=Ee,Je!==0&&P-Je<ee.storage&&(w+=P-Je),H===0&&(U=w),w+=ee.storage}const V=L.type==="int"?Int32Array:L.type==="uint"?Uint32Array:Float32Array;L.__data=new V((w-U)/Float32Array.BYTES_PER_ELEMENT),L.__offset=U}}const S=w%P;return S>0&&(w+=P-S),y.__size=w,y.__cache={},this}function v(y,T){const w={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(w.boundary=4,w.storage=4):y.isVector2?(w.boundary=8,w.storage=8):y.isVector3||y.isColor?(w.boundary=16,w.storage=12):y.isVector4?(w.boundary=16,w.storage=16):y.isMatrix3?(w.boundary=16,w.storage=48):y.isMatrix4?(w.boundary=16,w.storage=64):y.isTexture?Ke("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(w.boundary=16,w.storage=y.byteLength):Ke("WebGLRenderer: Unsupported uniform value type.",y),T===!0&&(w.boundary=16,w.storage=Math.ceil(w.storage/16)*16),w}function m(y){const T=y.target;T.removeEventListener("dispose",m),n.deleteBuffer(s[T.id]),delete s[T.id],delete a[T.id]}function f(){for(const y in s)n.deleteBuffer(s[y]);s={},a={}}return{bind:r,update:o,dispose:f}}const ry=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let li=null;function oy(){return li===null&&(li=new Om(ry,16,16,Ss,xi),li.name="DFG_LUT",li.minFilter=Rn,li.magFilter=Rn,li.wrapS=Di,li.wrapT=Di,li.generateMipmaps=!1,li.needsUpdate=!0),li}class cy{constructor(e={}){const{canvas:t=um(),context:i=null,depth:s=!0,stencil:a=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:h=!1,outputBufferType:p=Nn}=e;this.isWebGLRenderer=!0;let _;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=i.getContextAttributes().alpha}else _=r;const v=p,m=new Set([td,ed,jl]),f=new Set([Nn,yi,Wa,na,Jl,Ql]),y=new Uint32Array(4),T=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[],intensity:[]};let P=null,S=null;const g=[],E=[];let R=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Oi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const M=this;let k=!1,L=null,D=null,G=null,U=null;this._outputColorSpace=on;let V=0,H=0,J=null,Y=-1,ee=null;const de=new Ot,Ee=new Ot;let Je=null;const j=new Qe(0);let ge=0,Se=t.width,ke=t.height,fe=1,Ge=null,Nt=null;const Le=new Ot(0,0,Se,ke),ft=new Ot(0,0,Se,ke);let wt=!1;const nt=new $a,Wt=new ad;let Et=!1,dn=!1;const Tt=new Lt,sn=new O,Bt=new Ot,vn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let An=!1;function an(){return J===null?fe:1}let B=i;function un(A,F){return t.getContext(A,F)}let Mt,At,pe,xt,He,We,I,b,W,ce,ie,ue,me,te,ne,N,$,C,z,K,ae,oe,he;try{const A={alpha:!0,depth:s,stencil:a,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:d,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${ql}`),t.addEventListener("webglcontextlost",Ye,!1),t.addEventListener("webglcontextrestored",Ae,!1),t.addEventListener("webglcontextcreationerror",_e,!1),B===null){const F="webgl2";if(B=un(F,A),B===null)throw un(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Pe()}catch(A){throw t.removeEventListener("webglcontextlost",Ye,!1),t.removeEventListener("webglcontextrestored",Ae,!1),t.removeEventListener("webglcontextcreationerror",_e,!1),mt("WebGLRenderer: "+A.message),A}function Pe(){Mt=new uv(B),Mt.init(),ae=new Q1(B,Mt),At=new ev(B,Mt,e,ae),pe=new K1(B,Mt),At.reversedDepthBuffer&&h&&pe.buffers.depth.setReversed(!0),D=B.createFramebuffer(),G=B.createFramebuffer(),U=B.createFramebuffer(),xt=new pv(B),He=new U1,We=new J1(B,Mt,pe,He,At,ae,xt),I=new dv(M),b=new h0(B),oe=new Q_(B,b),W=new hv(B,b,xt,oe),ce=new gv(B,W,b,oe,xt),C=new mv(B,At,We),ne=new tv(He),ie=new N1(M,I,Mt,At,oe,ne),ue=new sy(M,He),me=new F1,te=new W1(Mt),$=new J_(M,I,pe,ce,_,c),N=new Y1(M,ce,At),he=new ay(B,xt,At,pe),z=new j_(B,Mt,xt),K=new fv(B,Mt,xt),xt.programs=ie.programs,M.capabilities=At,M.extensions=Mt,M.properties=He,M.renderLists=me,M.shadowMap=N,M.state=pe,M.info=xt}v!==Nn&&(R=new vv(v,t.width,t.height,o,s,a));const se=new ny(M,B);this.xr=se,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){const A=Mt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=Mt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return fe},this.setPixelRatio=function(A){A===void 0||A===fe||(fe=A,this.setSize(Se,ke,!1))},this.getSize=function(A){return A.set(Se,ke)},this.setSize=function(A,F,Q=!0){if(se.isPresenting){Ke("WebGLRenderer: Can't change size while VR device is presenting.");return}Se=A,ke=F,t.width=Math.floor(A*fe),t.height=Math.floor(F*fe),Q===!0&&(t.style.width=A+"px",t.style.height=F+"px"),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,A,F)},this.getDrawingBufferSize=function(A){return A.set(Se*fe,ke*fe).floor()},this.setDrawingBufferSize=function(A,F,Q){Se=A,ke=F,fe=Q,t.width=Math.floor(A*Q),t.height=Math.floor(F*Q),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,A,F)},this.setEffects=function(A){if(v===Nn){mt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let F=0;F<A.length;F++)if(A[F].isOutputPass===!0){Ke("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(de)},this.getViewport=function(A){return A.copy(Le)},this.setViewport=function(A,F,Q,Z){A.isVector4?Le.set(A.x,A.y,A.z,A.w):Le.set(A,F,Q,Z),pe.viewport(de.copy(Le).multiplyScalar(an()).round())},this.getScissor=function(A){return A.copy(ft)},this.setScissor=function(A,F,Q,Z){A.isVector4?ft.set(A.x,A.y,A.z,A.w):ft.set(A,F,Q,Z),pe.scissor(Ee.copy(ft).multiplyScalar(an()).round())},this.getScissorTest=function(){return wt},this.setScissorTest=function(A){pe.setScissorTest(wt=A)},this.setOpaqueSort=function(A){Ge=A},this.setTransparentSort=function(A){Nt=A},this.getClearColor=function(A){return A.copy($.getClearColor())},this.setClearColor=function(){$.setClearColor(...arguments)},this.getClearAlpha=function(){return $.getClearAlpha()},this.setClearAlpha=function(){$.setClearAlpha(...arguments)},this.clear=function(A=!0,F=!0,Q=!0){let Z=0;if(A){let X=!1;if(J!==null){const ve=J.texture.format;X=m.has(ve)}if(X){const ve=J.texture.type,Ce=f.has(ve),ye=$.getClearColor(),we=$.getClearAlpha(),Be=ye.r,Ze=ye.g,lt=ye.b;Ce?(y[0]=Be,y[1]=Ze,y[2]=lt,y[3]=we,B.clearBufferuiv(B.COLOR,0,y)):(T[0]=Be,T[1]=Ze,T[2]=lt,T[3]=we,B.clearBufferiv(B.COLOR,0,T))}else Z|=B.COLOR_BUFFER_BIT}F&&(Z|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Q&&(Z|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Z!==0&&B.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),L=A},this.dispose=function(){t.removeEventListener("webglcontextlost",Ye,!1),t.removeEventListener("webglcontextrestored",Ae,!1),t.removeEventListener("webglcontextcreationerror",_e,!1),R!==null&&R.dispose(),$.dispose(),me.dispose(),te.dispose(),We.dispose(),He.dispose(),I.dispose(),ce.dispose(),W.dispose(),oe.dispose(),he.dispose(),ie.dispose(),se.dispose(),se.removeEventListener("sessionstart",Dd),se.removeEventListener("sessionend",Nd),os.stop()};function Ye(A){A.preventDefault(),ao("WebGLRenderer: Context Lost."),k=!0}function Ae(){ao("WebGLRenderer: Context Restored."),k=!1;const A=xt.autoReset,F=N.enabled,Q=N.autoUpdate,Z=N.needsUpdate,X=N.type;Pe(),xt.autoReset=A,N.enabled=F,N.autoUpdate=Q,N.needsUpdate=Z,N.type=X}function _e(A){mt("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function it(A){const F=A.target;F.removeEventListener("dispose",it),qt(F)}function qt(A){Zn(A),He.remove(A)}function Zn(A){const F=He.get(A).programs;F!==void 0&&(F.forEach(function(Q){ie.releaseProgram(Q)}),(A.isShaderMaterial||A.isNodeMaterial)&&ie.releaseShaderCache(A))}this.renderBufferDirect=function(A,F,Q,Z,X,ve){F===null&&(F=vn);const Ce=X.isMesh&&X.matrixWorld.determinantAffine()<0,ye=Pp(A,F,Q,Z,X);pe.setMaterial(Z,Ce);let we=Q.index,Be=1;if(Z.wireframe===!0){if(we=W.getWireframeAttribute(Q),we===void 0)return;Be=2}const Ze=Q.drawRange,lt=Q.attributes.position;let De=Ze.start*Be,ot=(Ze.start+Ze.count)*Be;ve!==null&&(De=Math.max(De,ve.start*Be),ot=Math.min(ot,(ve.start+ve.count)*Be)),we!==null?(De=Math.max(De,0),ot=Math.min(ot,we.count)):lt!=null&&(De=Math.max(De,0),ot=Math.min(ot,lt.count));const zt=ot-De;if(zt<0||zt===1/0)return;oe.setup(X,Z,ye,Q,we);let Pt,Rt=z;if(we!==null&&(Pt=b.get(we),Rt=K,Rt.setIndex(Pt)),X.isMesh)Z.wireframe===!0?(pe.setLineWidth(Z.wireframeLinewidth*an()),Rt.setMode(B.LINES)):Rt.setMode(B.TRIANGLES);else if(X.isLine){let hn=Z.linewidth;hn===void 0&&(hn=1),pe.setLineWidth(hn*an()),X.isLineSegments?Rt.setMode(B.LINES):X.isLineLoop?Rt.setMode(B.LINE_LOOP):Rt.setMode(B.LINE_STRIP)}else X.isPoints?Rt.setMode(B.POINTS):X.isSprite&&Rt.setMode(B.TRIANGLES);if(X.isBatchedMesh)if(Mt.get("WEBGL_multi_draw"))Rt.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{const hn=X._multiDrawStarts,Ie=X._multiDrawCounts,yn=X._multiDrawCount,yt=we?b.get(we).bytesPerElement:1,cs=He.get(Z).currentProgram.getUniforms();for(let fn=0;fn<yn;fn++)cs.setValue(B,"_gl_DrawID",fn),Rt.render(hn[fn]/yt,Ie[fn])}else if(X.isInstancedMesh)Rt.renderInstances(De,zt,X.count);else if(Q.isInstancedBufferGeometry){const hn=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,Ie=Math.min(Q.instanceCount,hn);Rt.renderInstances(De,zt,Ie)}else Rt.render(De,zt)};function Ld(A,F,Q,Z){L!==null&&A.isNodeMaterial&&L.setObject(Z,A),Et===!0&&ne.setState(A,Q,!1),A.transparent===!0&&A.side===$t&&A.forceSinglePass===!1?(A.side=Pn,A.needsUpdate=!0,ya(A,F,Z),A.side=ys,A.needsUpdate=!0,ya(A,F,Z),A.side=$t):ya(A,F,Z)}this.compile=function(A,F,Q=null){Q===null&&(Q=A),L!==null&&L.renderStart(A,F,Q),S=te.get(Q),S.init(F),E.push(S),Q.traverseVisible(function(X){X.isLight&&X.layers.test(F.layers)&&(S.pushLight(X),X.castShadow&&S.pushShadow(X))}),A!==Q&&A.traverseVisible(function(X){X.isLight&&X.layers.test(F.layers)&&(S.pushLight(X),X.castShadow&&S.pushShadow(X))}),S.setupLights(),L!==null&&L.updateLights(S.state.lightsArray),dn=this.localClippingEnabled,Et=ne.init(this.clippingPlanes,dn),Et===!0&&ne.setGlobalState(this.clippingPlanes,F),L!==null&&N.render(S.state.shadowsArray,Q,F);const Z=new Set;return A.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;const ve=X.material;if(ve)if(Array.isArray(ve))for(let Ce=0;Ce<ve.length;Ce++){const ye=ve[Ce];Ld(ye,Q,F,X),Z.add(ye)}else Ld(ve,Q,F,X),Z.add(ve)}),S=E.pop(),L!==null&&L.renderEnd(),Z},this.compileAsync=function(A,F,Q=null){const Z=this.compile(A,F,Q);return new Promise(X=>{function ve(){if(Z.forEach(function(Ce){const we=He.get(Ce).currentProgram;(we===void 0||we.isReady())&&Z.delete(Ce)}),Z.size===0){X(A);return}setTimeout(ve,10)}Mt.get("KHR_parallel_shader_compile")!==null?ve():setTimeout(ve,10)})};let Fo=null;function Ap(A){Fo&&Fo(A)}function Dd(){os.stop()}function Nd(){os.start()}const os=new Tf;os.setAnimationLoop(Ap),typeof self<"u"&&os.setContext(self),this.setAnimationLoop=function(A){Fo=A,se.setAnimationLoop(A),A===null?os.stop():os.start()},se.addEventListener("sessionstart",Dd),se.addEventListener("sessionend",Nd),this.render=function(A,F){if(F!==void 0&&F.isCamera!==!0){mt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(k===!0)return;L!==null&&L.renderStart(A,F);const Q=se.enabled===!0&&se.isPresenting===!0,Z=R!==null&&(J===null||Q)&&R.begin(M,J);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),se.enabled===!0&&se.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(se.cameraAutoUpdate===!0&&se.updateCamera(F),F=se.getCamera()),A.isScene===!0&&A.onBeforeRender(M,A,F,J),S=te.get(A,E.length),S.init(F),S.state.textureUnits=We.getTextureUnits(),E.push(S),Tt.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?Wt.setFromArrayCamera(F):nt.setFromProjectionMatrix(Tt,ti,F.reversedDepth),dn=this.localClippingEnabled,Et=ne.init(this.clippingPlanes,dn),P=me.get(A,g.length),P.init(),g.push(P),this.info.render.frame++,se.enabled===!0&&se.isPresenting===!0){const Ce=M.xr.getDepthSensingMesh();Ce!==null&&Bo(Ce,F,-1/0,M.sortObjects)}Bo(A,F,0,M.sortObjects),P.finish(),L!==null&&L.updateLights(S.state.lightsArray),M.sortObjects===!0&&P.sort(Ge,Nt),An=se.enabled===!1||se.isPresenting===!1||se.hasDepthSensing()===!1,An&&$.addToRenderList(P,A),this.info.autoReset===!0&&this.info.reset(),Et===!0&&ne.beginShadows();const X=S.state.shadowsArray;if(N.render(X,A,F),Et===!0&&ne.endShadows(),(Z&&R.hasRenderPass())===!1){const Ce=P.opaque,ye=P.transmissive;if(S.setupLights(),F.isArrayCamera){const we=F.cameras;if(ye.length>0)for(let Be=0,Ze=we.length;Be<Ze;Be++){const lt=we[Be];Od(Ce,ye,A,lt)}An&&$.render(A);for(let Be=0,Ze=we.length;Be<Ze;Be++){const lt=we[Be];Ud(P,A,lt,lt.viewport)}}else ye.length>0&&Od(Ce,ye,A,F),An&&$.render(A),Ud(P,A,F)}J!==null&&H===0&&(We.updateMultisampleRenderTarget(J),We.updateRenderTargetMipmap(J)),Z&&R.end(M),A.isScene===!0&&A.onAfterRender(M,A,F),oe.resetDefaultState(),Y=-1,ee=null,E.pop(),E.length>0?(S=E[E.length-1],We.setTextureUnits(S.state.textureUnits),Et===!0&&ne.setGlobalState(M.clippingPlanes,S.state.camera)):S=null,g.pop(),g.length>0?P=g[g.length-1]:P=null,L!==null&&L.renderEnd()};function Bo(A,F,Q,Z){if(A.visible===!1)return;if(A.layers.test(F.layers)){if(A.isGroup)Q=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(F);else if(A.isLight)S.pushLight(A),A.castShadow&&S.pushShadow(A);else if(A.isSprite){const Ce=F.isArrayCamera?Wt:nt;if(!A.frustumCulled||A.intersectsFrustum(Ce)){Z&&Bt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Tt);const ye=ce.update(A),we=A.material;we.visible&&P.push(A,ye,we,Q,Bt.z,null,F)}}else if(A.isMesh||A.isLine||A.isPoints){const Ce=F.isArrayCamera?Wt:nt;if(!A.frustumCulled||A.intersectsFrustum(Ce)){const ye=ce.update(A),we=A.material;if(Z&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Bt.copy(A.boundingSphere.center)):(ye.boundingSphere===null&&ye.computeBoundingSphere(),Bt.copy(ye.boundingSphere.center)),Bt.applyMatrix4(A.matrixWorld).applyMatrix4(Tt)),Array.isArray(we)){const Be=ye.groups;for(let Ze=0,lt=Be.length;Ze<lt;Ze++){const De=Be[Ze],ot=we[De.materialIndex];ot&&ot.visible&&P.push(A,ye,ot,Q,Bt.z,De,F)}}else we.visible&&P.push(A,ye,we,Q,Bt.z,null,F)}}}const ve=A.children;for(let Ce=0,ye=ve.length;Ce<ye;Ce++)Bo(ve[Ce],F,Q,Z)}function Ud(A,F,Q,Z){const{opaque:X,transmissive:ve,transparent:Ce}=A;S.setupLightsView(Q),Et===!0&&ne.setGlobalState(M.clippingPlanes,Q),Z&&pe.viewport(de.copy(Z)),X.length>0&&ir(X,F,Q),ve.length>0&&ir(ve,F,Q),Ce.length>0&&ir(Ce,F,Q),pe.buffers.depth.setTest(!0),pe.buffers.depth.setMask(!0),pe.buffers.color.setMask(!0),pe.setPolygonOffset(!1)}function Od(A,F,Q,Z){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[Z.id]===void 0){const De=Mt.has("EXT_color_buffer_half_float")||Mt.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[Z.id]=new gi(1,1,{generateMipmaps:!0,type:De?xi:Nn,minFilter:ta,samples:Math.max(4,At.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ut.workingColorSpace})}const ve=S.state.transmissionRenderTarget[Z.id],Ce=Z.viewport||de;ve.setSize(Ce.z*M.transmissionResolutionScale,Ce.w*M.transmissionResolutionScale);const ye=M.getRenderTarget(),we=M.getActiveCubeFace(),Be=M.getActiveMipmapLevel();M.setRenderTarget(ve),M.getClearColor(j),ge=M.getClearAlpha(),ge<1&&M.setClearColor(16777215,.5),M.clear(),An&&$.render(Q);const Ze=M.toneMapping;M.toneMapping=Oi;const lt=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),S.setupLightsView(Z),Et===!0&&ne.setGlobalState(M.clippingPlanes,Z),ir(A,Q,Z),We.updateMultisampleRenderTarget(ve),We.updateRenderTargetMipmap(ve),Mt.has("WEBGL_multisampled_render_to_texture")===!1){let De=!1;for(let ot=0,zt=F.length;ot<zt;ot++){const Pt=F[ot],{object:Rt,geometry:hn,material:Ie,group:yn}=Pt;if(Ie.side===$t&&Rt.layers.test(Z.layers)){const yt=Ie.side;Ie.side=Pn,Ie.needsUpdate=!0,Fd(Rt,Q,Z,hn,Ie,yn),Ie.side=yt,Ie.needsUpdate=!0,De=!0}}De===!0&&(We.updateMultisampleRenderTarget(ve),We.updateRenderTargetMipmap(ve))}M.setRenderTarget(ye,we,Be),M.setClearColor(j,ge),lt!==void 0&&(Z.viewport=lt),M.toneMapping=Ze}function ir(A,F,Q){const Z=F.isScene===!0?F.overrideMaterial:null;for(let X=0,ve=A.length;X<ve;X++){const Ce=A[X],{object:ye,geometry:we,group:Be}=Ce;let Ze=Ce.material;Ze.allowOverride===!0&&Z!==null&&(Ze=Z),ye.layers.test(Q.layers)&&Fd(ye,F,Q,we,Ze,Be)}}function Fd(A,F,Q,Z,X,ve){L!==null&&X.isNodeMaterial&&L.setObject(A,X),A.onBeforeRender(M,F,Q,Z,X,ve),A.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),X.onBeforeRender(M,F,Q,Z,A,ve),X.transparent===!0&&X.side===$t&&X.forceSinglePass===!1?(X.side=Pn,X.needsUpdate=!0,M.renderBufferDirect(Q,F,Z,X,A,ve),X.side=ys,X.needsUpdate=!0,M.renderBufferDirect(Q,F,Z,X,A,ve),X.side=$t):M.renderBufferDirect(Q,F,Z,X,A,ve),A.onAfterRender(M,F,Q,Z,X,ve)}function Bd(A){let F=0;for(const Q of A)Q.texture!==null&&F++;return F}function ya(A,F,Q){F.isScene!==!0&&(F=vn);const Z=He.get(A),X=S.state.lights,ve=S.state.shadowsArray,Ce=X.state.version,ye=ie.getParameters(A,X.state,ve,F,Q,S.state.lightProbeGridArray),we=ie.getProgramCacheKey(ye);let Be=Z.programs;Z.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?F.environment:null,Z.fog=F.fog;const Ze=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;Z.envMap=I.get(A.envMap||Z.environment,Ze),Z.envMapRotation=Z.environment!==null&&A.envMap===null?F.environmentRotation:A.envMapRotation,Be===void 0&&(A.addEventListener("dispose",it),Be=new Map,Z.programs=Be,Z.programVariants=new Map);let lt=Be.get(we);if(lt!==void 0){if(Z.currentProgram===lt&&Z.lightsStateVersion===Ce)return Hd(A,ye),lt}else ye.uniforms=ie.getUniforms(A),L!==null&&A.isNodeMaterial&&L.build(A,Q,ye),A.onBeforeCompile(ye,M),lt=ie.acquireProgram(ye,we),Be.set(we,lt),Z.uniforms=ye.uniforms;const De=Z.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(De.clippingPlanes=ne.uniform),Hd(A,ye),Z.needsLights=Ip(A),Z.lightsStateVersion=Ce,Z.needsLights&&(De.ambientLightColor.value=X.state.ambient,De.sunLights.value=X.state.sun,De.sunLightShadows.value=X.state.sunShadow,De.directionalLights.value=X.state.directional,De.directionalLightShadows.value=X.state.directionalShadow,De.spotLights.value=X.state.spot,De.spotLightShadows.value=X.state.spotShadow,De.rectAreaLights.value=X.state.rectArea,De.ltc_1.value=X.state.rectAreaLTC1,De.ltc_2.value=X.state.rectAreaLTC2,De.pointLights.value=X.state.point,De.pointLightShadows.value=X.state.pointShadow,De.hemisphereLights.value=X.state.hemi,De.sunShadowMatrix.value=X.state.sunShadowMatrix,De.sunShadowCascade.value=X.state.sunShadowCascade,De.directionalShadowMatrix.value=X.state.directionalShadowMatrix,De.spotLightMatrix.value=X.state.spotLightMatrix,De.spotLightMap.value=X.state.spotLightMap,De.pointShadowMatrix.value=X.state.pointShadowMatrix),Z.numLightProbeGrids=Bd(S.state.lightProbeGridArray),Z.currentProgram=lt,Z.uniformsList=null,lt}function Rp(A,F,Q,Z,X){const ve=He.get(A),Ce=ve.currentProgram.id+","+Z+","+X;let ye=ve.programVariants.get(Ce);return ye===void 0?(ye=ya(A,F,Q),ve.programVariants.set(Ce,ye)):(ve.currentProgram=ye,ve.uniformsList=null,ve.outputColorSpace=Z,ve.toneMapping=X),ye}function zd(A){if(A.uniformsList===null){const F=A.currentProgram.getUniforms();A.uniformsList=Zr.seqWithValue(F.seq,A.uniforms)}return A.uniformsList}function Hd(A,F){const Q=He.get(A);Q.outputColorSpace=F.outputColorSpace,Q.batching=F.batching,Q.batchingColor=F.batchingColor,Q.instancing=F.instancing,Q.instancingColor=F.instancingColor,Q.instancingMorph=F.instancingMorph,Q.skinning=F.skinning,Q.morphTargets=F.morphTargets,Q.morphNormals=F.morphNormals,Q.morphColors=F.morphColors,Q.morphTargetsCount=F.morphTargetsCount,Q.numClippingPlanes=F.numClippingPlanes,Q.numIntersection=F.numClipIntersection,Q.vertexAlphas=F.vertexAlphas,Q.vertexTangents=F.vertexTangents,Q.toneMapping=F.toneMapping}function Pp(A,F,Q,Z,X){F.isScene!==!0&&(F=vn),We.resetTextureUnits();const ve=F.fog,Ce=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial?F.environment:null,ye=J===null?M.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:ut.workingColorSpace,we=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial&&!Z.envMap||Z.isMeshPhongMaterial&&!Z.envMap,Be=I.get(Z.envMap||Ce,we),Ze=Z.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,lt=!!Q.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),De=!!Q.morphAttributes.position,ot=!!Q.morphAttributes.normal,zt=!!Q.morphAttributes.color;let Pt=Oi;Z.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(Pt=M.toneMapping);const Rt=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,hn=Rt!==void 0?Rt.length:0,Ie=He.get(Z),yn=S.state.lights;if(Et===!0&&(dn===!0||A!==ee)){const Dt=A===ee&&Z.id===Y;ne.setState(Z,A,Dt)}let yt=!1,cs=!1;Z.version===Ie.__version?Ie.needsLights&&Ie.lightsStateVersion!==yn.state.version||X.isBatchedMesh&&Ie.batching===!1||!X.isBatchedMesh&&Ie.batching===!0||X.isBatchedMesh&&Ie.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&Ie.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&Ie.instancing===!1||!X.isInstancedMesh&&Ie.instancing===!0||X.isSkinnedMesh&&Ie.skinning===!1||!X.isSkinnedMesh&&Ie.skinning===!0||X.isInstancedMesh&&Ie.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Ie.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Ie.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Ie.instancingMorph===!1&&X.morphTexture!==null||Ie.envMap!==Be||Z.fog===!0&&Ie.fog!==ve||Ie.numClippingPlanes!==void 0&&(Ie.numClippingPlanes!==ne.numPlanes||Ie.numIntersection!==ne.numIntersection)||Ie.vertexAlphas!==Ze||Ie.vertexTangents!==lt||Ie.morphTargets!==De||Ie.morphNormals!==ot||Ie.morphColors!==zt||Ie.morphTargetsCount!==hn||Ie.numLightProbeGrids!==Bd(S.state.lightProbeGridArray)?yt=!0:(Ie.outputColorSpace!==ye||Ie.toneMapping!==Pt)&&(cs=!0):(yt=!0,Ie.__version=Z.version);let fn=Ie.currentProgram;(yt===!0||cs===!0)&&(fn=cs===!0?Rp(Z,F,X,ye,Pt):ya(Z,F,X),L&&Z.isNodeMaterial&&L.onUpdateProgram(Z,fn,Ie));let sr=!1,Xi=!1,ls=!1;const pt=fn.getUniforms(),rn=Ie.uniforms;if(pe.useProgram(fn.program)&&(sr=!0,Xi=!0,ls=!0),Z.id!==Y&&(Y=Z.id,Xi=!0),sr||ee!==A){pe.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),pt.setValue(B,"projectionMatrix",A.projectionMatrix),pt.setValue(B,"viewMatrix",A.matrixWorldInverse);const jt=pt.map.cameraPosition;jt!==void 0&&jt.setValue(B,sn.setFromMatrixPosition(A.matrixWorld)),At.logarithmicDepthBuffer&&pt.setValue(B,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&pt.setValue(B,"isOrthographic",A.isOrthographicCamera===!0),ee!==A&&(ee=A,Xi=!0,ls=!0)}if(Ie.needsLights&&(yn.state.sunShadowMap.length>0&&pt.setValue(B,"sunShadowMap",yn.state.sunShadowMap,We),yn.state.directionalShadowMap.length>0&&pt.setValue(B,"directionalShadowMap",yn.state.directionalShadowMap,We),yn.state.spotShadowMap.length>0&&pt.setValue(B,"spotShadowMap",yn.state.spotShadowMap,We),yn.state.pointShadowMap.length>0&&pt.setValue(B,"pointShadowMap",yn.state.pointShadowMap,We)),X.isSkinnedMesh){pt.setOptional(B,X,"bindMatrix"),pt.setOptional(B,X,"bindMatrixInverse");const Dt=X.skeleton;Dt&&(Dt.boneTexture===null&&Dt.computeBoneTexture(),pt.setValue(B,"boneTexture",Dt.boneTexture,We))}X.isBatchedMesh&&(pt.setOptional(B,X,"batchingTexture"),pt.setValue(B,"batchingTexture",X._matricesTexture,We),pt.setOptional(B,X,"batchingIdTexture"),pt.setValue(B,"batchingIdTexture",X._indirectTexture,We),pt.setOptional(B,X,"batchingColorTexture"),X._colorsTexture!==null&&pt.setValue(B,"batchingColorTexture",X._colorsTexture,We));const $n=Q.morphAttributes;if(($n.position!==void 0||$n.normal!==void 0||$n.color!==void 0)&&C.update(X,Q,fn),(Xi||Ie.receiveShadow!==X.receiveShadow)&&(Ie.receiveShadow=X.receiveShadow,pt.setValue(B,"receiveShadow",X.receiveShadow)),(Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial)&&Z.envMap===null&&F.environment!==null&&(rn.envMapIntensity.value=F.environmentIntensity),rn.dfgLUT!==void 0&&(rn.dfgLUT.value=oy()),Xi){if(pt.setValue(B,"toneMappingExposure",M.toneMappingExposure),Ie.needsLights&&Cp(rn,ls),ve&&Z.fog===!0&&ue.refreshFogUniforms(rn,ve),ue.refreshMaterialUniforms(rn,Z,fe,ke,S.state.transmissionRenderTarget[A.id]),Ie.needsLights&&Ie.numLightProbeGrids>0){const Dt=w;let jt=0;for(const ri of S.state.lightProbeGridArray)ri.texture!==null&&(Dt.textures[jt]=ri.texture,Dt.min[jt]=ri.boundingBox.min,Dt.max[jt]=ri.boundingBox.max,Dt.resolution[jt]=ri.resolution,Dt.intensity[jt]=ri.intensity,jt++);for(const ri in Dt)Dt[ri].length=jt;rn.probesSH.value=Dt.textures,rn.probesMin.value=Dt.min,rn.probesMax.value=Dt.max,rn.probesResolution.value=Dt.resolution,rn.probesIntensity.value=Dt.intensity}Zr.upload(B,zd(Ie),rn,We)}if(Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(Zr.upload(B,zd(Ie),rn,We),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&pt.setValue(B,"center",X.center),pt.setValue(B,"modelViewMatrix",X.modelViewMatrix),pt.setValue(B,"normalMatrix",X.normalMatrix),pt.setValue(B,"modelMatrix",X.matrixWorld),Z.uniformsGroups!==void 0){const Dt=Z.uniformsGroups;for(let jt=0,ri=Dt.length;jt<ri;jt++){const Vd=Dt[jt];he.update(Vd,fn),he.bind(Vd,fn)}}return fn}function Cp(A,F){A.ambientLightColor.needsUpdate=F,A.sunLights.needsUpdate=F,A.sunLightShadows.needsUpdate=F,A.directionalLights.needsUpdate=F,A.directionalLightShadows.needsUpdate=F,A.pointLights.needsUpdate=F,A.pointLightShadows.needsUpdate=F,A.spotLights.needsUpdate=F,A.spotLightShadows.needsUpdate=F,A.rectAreaLights.needsUpdate=F,A.hemisphereLights.needsUpdate=F}function Ip(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return J},this.setRenderTargetTextures=function(A,F,Q){const Z=He.get(A);Z.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),He.get(A.texture).__webglTexture=F,He.get(A.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:Q,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,F){const Q=He.get(A);Q.__webglFramebuffer=F,Q.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(A,F=0,Q=0){J=A,V=F,H=Q;let Z=null,X=!1,ve=!1;if(A){const ye=He.get(A);if(ye.__useDefaultFramebuffer!==void 0){pe.bindFramebuffer(B.FRAMEBUFFER,ye.__webglFramebuffer),de.copy(A.viewport),Ee.copy(A.scissor),Je=A.scissorTest,pe.viewport(de),pe.scissor(Ee),pe.setScissorTest(Je),Y=-1;return}else if(ye.__webglFramebuffer===void 0)We.setupRenderTarget(A);else if(ye.__hasExternalTextures)We.rebindTextures(A,He.get(A.texture).__webglTexture,He.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const Ze=A.depthTexture;if(ye.__boundDepthTexture!==Ze){if(Ze!==null&&He.has(Ze)&&(A.width!==Ze.image.width||A.height!==Ze.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");We.setupDepthRenderbuffer(A)}}const we=A.texture;(we.isData3DTexture||we.isDataArrayTexture||we.isCompressedArrayTexture)&&(ve=!0);const Be=He.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Be[F])?Z=Be[F][Q]:Z=Be[F],X=!0):A.samples>0&&We.useMultisampledRTT(A)===!1?Z=He.get(A).__webglMultisampledFramebuffer:Array.isArray(Be)?Z=Be[Q]:Z=Be,de.copy(A.viewport),Ee.copy(A.scissor),Je=A.scissorTest}else de.copy(Le).multiplyScalar(fe).round(),Ee.copy(ft).multiplyScalar(fe).round(),Je=wt;if(Q!==0&&(Z=D),pe.bindFramebuffer(B.FRAMEBUFFER,Z)&&pe.drawBuffers(A,Z),pe.viewport(de),pe.scissor(Ee),pe.setScissorTest(Je),X){const ye=He.get(A.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+F,ye.__webglTexture,Q)}else if(ve){const ye=F;for(let we=0;we<A.textures.length;we++){const Be=He.get(A.textures[we]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+we,Be.__webglTexture,Q,ye)}}else if(A!==null&&Q!==0){const ye=He.get(A.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,ye.__webglTexture,Q)}Y=-1};function Gd(A){const F=He.get(A);return(F.__readFormat!==A.format||F.__readType!==A.type)&&(F.__readFormat=A.format,F.__readType=A.type,F.__formatReadable=At.textureFormatReadable(A.format),F.__typeReadable=At.textureTypeReadable(A.type)),F}this.readRenderTargetPixels=function(A,F,Q,Z,X,ve,Ce,ye=0){if(!(A&&A.isWebGLRenderTarget)){mt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let we=He.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ce!==void 0&&(we=we[Ce]),Array.isArray(we)&&(we=we[0]),we){const Be=pe.getBoundFramebuffer(B.READ_FRAMEBUFFER);pe.bindFramebuffer(B.READ_FRAMEBUFFER,we);try{const Ze=A.textures[ye],lt=Ze.format,De=Ze.type;A.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+ye);const ot=Gd(Ze);if(ot.__formatReadable===!1){mt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ot.__typeReadable===!1){mt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=A.width-Z&&Q>=0&&Q<=A.height-X&&B.readPixels(F,Q,Z,X,ae.convert(lt),ae.convert(De),ve)}finally{pe.bindFramebuffer(B.READ_FRAMEBUFFER,Be)}}},this.readRenderTargetPixelsAsync=async function(A,F,Q,Z,X,ve,Ce,ye=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let we=He.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ce!==void 0&&(we=we[Ce]),Array.isArray(we)&&(we=we[0]),we)if(F>=0&&F<=A.width-Z&&Q>=0&&Q<=A.height-X){const Be=pe.getBoundFramebuffer(B.READ_FRAMEBUFFER);pe.bindFramebuffer(B.READ_FRAMEBUFFER,we);const Ze=A.textures[ye],lt=Ze.format,De=Ze.type;A.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+ye);const ot=Gd(Ze);if(ot.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ot.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const zt=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,zt),B.bufferData(B.PIXEL_PACK_BUFFER,ve.byteLength,B.STREAM_READ),B.readPixels(F,Q,Z,X,ae.convert(lt),ae.convert(De),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),pe.bindFramebuffer(B.READ_FRAMEBUFFER,Be);const Pt=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await hm(B,Pt,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,zt),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,ve),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(zt),B.deleteSync(Pt),ve}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,F=null,Q=0){const Z=Math.pow(2,-Q),X=Math.floor(A.image.width*Z),ve=Math.floor(A.image.height*Z),Ce=F!==null?F.x:0,ye=F!==null?F.y:0;We.setTexture2D(A,0),pe.activeTexture(B.TEXTURE0),B.copyTexSubImage2D(B.TEXTURE_2D,Q,0,0,Ce,ye,X,ve),pe.unbindTexture()},this.copyTextureToTexture=function(A,F,Q=null,Z=null,X=0,ve=0){let Ce,ye,we,Be,Ze,lt,De,ot,zt;const Pt=A.isCompressedTexture?A.mipmaps[ve]:A.image;if(Q!==null)Ce=Q.max.x-Q.min.x,ye=Q.max.y-Q.min.y,we=Q.isBox3?Q.max.z-Q.min.z:1,Be=Q.min.x,Ze=Q.min.y,lt=Q.isBox3?Q.min.z:0;else{const pt=Math.pow(2,-X);Ce=Math.floor(A.width*pt),ye=Math.floor(A.height*pt),A.isDataArrayTexture?we=Pt.depth:A.isData3DTexture?we=Math.floor(Pt.depth*pt):we=1,Be=0,Ze=0,lt=0}Z!==null?(De=Z.x,ot=Z.y,zt=Z.z):(De=0,ot=0,zt=0);const Rt=ae.convert(F.format),hn=ae.convert(F.type);let Ie;F.isData3DTexture?(We.setTexture3D(F,0),Ie=B.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(We.setTexture2DArray(F,0),Ie=B.TEXTURE_2D_ARRAY):(We.setTexture2D(F,0),Ie=B.TEXTURE_2D),pe.activeTexture(B.TEXTURE0),pe.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,F.flipY),pe.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),pe.pixelStorei(B.UNPACK_ALIGNMENT,F.unpackAlignment);const yn=pe.getParameter(B.UNPACK_ROW_LENGTH),yt=pe.getParameter(B.UNPACK_IMAGE_HEIGHT),cs=pe.getParameter(B.UNPACK_SKIP_PIXELS),fn=pe.getParameter(B.UNPACK_SKIP_ROWS),sr=pe.getParameter(B.UNPACK_SKIP_IMAGES);pe.pixelStorei(B.UNPACK_ROW_LENGTH,Pt.width),pe.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Pt.height),pe.pixelStorei(B.UNPACK_SKIP_PIXELS,Be),pe.pixelStorei(B.UNPACK_SKIP_ROWS,Ze),pe.pixelStorei(B.UNPACK_SKIP_IMAGES,lt);const Xi=A.isDataArrayTexture||A.isData3DTexture,ls=F.isDataArrayTexture||F.isData3DTexture;if(A.isDepthTexture){const pt=He.get(A),rn=He.get(F),$n=He.get(pt.__renderTarget),Dt=He.get(rn.__renderTarget);pe.bindFramebuffer(B.READ_FRAMEBUFFER,$n.__webglFramebuffer),pe.bindFramebuffer(B.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer);for(let jt=0;jt<we;jt++)Xi&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,He.get(A).__webglTexture,X,lt+jt),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,He.get(F).__webglTexture,ve,zt+jt)),B.blitFramebuffer(Be,Ze,Be+Ce,Ze+ye,De,ot,De+Ce,ot+ye,B.DEPTH_BUFFER_BIT,B.NEAREST);pe.bindFramebuffer(B.READ_FRAMEBUFFER,null),pe.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(X!==0||A.isRenderTargetTexture||He.has(A)){const pt=He.get(A),rn=He.get(F);pe.bindFramebuffer(B.READ_FRAMEBUFFER,G),pe.bindFramebuffer(B.DRAW_FRAMEBUFFER,U);for(let $n=0;$n<we;$n++)Xi?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,pt.__webglTexture,X,lt+$n):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,pt.__webglTexture,X),ls?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,rn.__webglTexture,ve,zt+$n):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,rn.__webglTexture,ve),X!==0?B.blitFramebuffer(Be,Ze,Be+Ce,Ze+ye,De,ot,De+Ce,ot+ye,B.COLOR_BUFFER_BIT,B.NEAREST):ls?B.copyTexSubImage3D(Ie,ve,De,ot,zt+$n,Be,Ze,Ce,ye):B.copyTexSubImage2D(Ie,ve,De,ot,Be,Ze,Ce,ye);pe.bindFramebuffer(B.READ_FRAMEBUFFER,null),pe.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else ls?A.isDataTexture||A.isData3DTexture?B.texSubImage3D(Ie,ve,De,ot,zt,Ce,ye,we,Rt,hn,Pt.data):F.isCompressedArrayTexture?B.compressedTexSubImage3D(Ie,ve,De,ot,zt,Pt.width,Pt.height,we,Rt,Pt.data):B.texSubImage3D(Ie,ve,De,ot,zt,Ce,ye,we,Rt,hn,Pt):A.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,ve,De,ot,Ce,ye,Rt,hn,Pt.data):A.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,ve,De,ot,Pt.width,Pt.height,Rt,Pt.data):B.texSubImage2D(B.TEXTURE_2D,ve,De,ot,Ce,ye,Rt,hn,Pt);pe.pixelStorei(B.UNPACK_ROW_LENGTH,yn),pe.pixelStorei(B.UNPACK_IMAGE_HEIGHT,yt),pe.pixelStorei(B.UNPACK_SKIP_PIXELS,cs),pe.pixelStorei(B.UNPACK_SKIP_ROWS,fn),pe.pixelStorei(B.UNPACK_SKIP_IMAGES,sr),ve===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&B.generateMipmap(Ie),pe.unbindTexture()},this.initRenderTarget=function(A){He.get(A).__webglFramebuffer===void 0&&We.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?We.setTextureCube(A,0):A.isData3DTexture?We.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?We.setTexture2DArray(A,0):We.setTexture2D(A,0),pe.unbindTexture()},this.resetState=function(){V=0,H=0,J=null,pe.reset(),oe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ti}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=ut._getDrawingBufferColorSpace(e),t.unpackColorSpace=ut._getUnpackColorSpace()}}const ly=JSON.parse('[{"id":"veg_01","name":"土豆","category":"veg","categoryZh":"后院果蔬","seasons":"春秋","flavor":{"xian":1,"xiang":1},"basePrice":3,"unlockStage":1,"source":"种地","prank":false},{"id":"veg_02","name":"西红柿","category":"veg","categoryZh":"后院果蔬","seasons":"夏","flavor":{"xian":2,"tian":1,"suan":1},"basePrice":3,"unlockStage":1,"source":"种地","prank":false},{"id":"veg_03","name":"红辣椒","category":"veg","categoryZh":"后院果蔬","seasons":"夏秋","flavor":{"la":3},"basePrice":4,"unlockStage":2,"source":"种地","prank":false},{"id":"veg_04","name":"黄瓜","category":"veg","categoryZh":"后院果蔬","seasons":"夏","flavor":{"cui":2},"basePrice":3,"unlockStage":2,"source":"种地","prank":false},{"id":"veg_05","name":"豌豆","category":"veg","categoryZh":"后院果蔬","seasons":"春","flavor":{"tian":1,"xian":1},"basePrice":3,"unlockStage":2,"source":"种地","prank":false},{"id":"veg_06","name":"白萝卜","category":"veg","categoryZh":"后院果蔬","seasons":"冬","flavor":{"cui":1,"tian":1},"basePrice":3,"unlockStage":2,"source":"种地","prank":false},{"id":"veg_07","name":"胡萝卜","category":"veg","categoryZh":"后院果蔬","seasons":"秋冬","flavor":{"tian":2,"cui":1},"basePrice":3,"unlockStage":1,"source":"种地","prank":false},{"id":"veg_08","name":"甜玉米","category":"veg","categoryZh":"后院果蔬","seasons":"秋","flavor":{"tian":3},"basePrice":4,"unlockStage":2,"source":"种地","prank":false},{"id":"veg_09","name":"紫薯","category":"veg","categoryZh":"后院果蔬","seasons":"秋","flavor":{"tian":2},"basePrice":4,"unlockStage":3,"source":"种地","prank":false},{"id":"veg_10","name":"冬瓜","category":"veg","categoryZh":"后院果蔬","seasons":"夏","flavor":{"xian":1},"basePrice":3,"unlockStage":3,"source":"种地","prank":false},{"id":"veg_11","name":"脆藕","category":"veg","categoryZh":"后院果蔬","seasons":"冬","flavor":{"cui":3},"basePrice":5,"unlockStage":3,"source":"种地","prank":false},{"id":"veg_12","name":"娃娃菜","category":"veg","categoryZh":"后院果蔬","seasons":"冬","flavor":{"xian":1,"cui":1},"basePrice":3,"unlockStage":2,"source":"种地","prank":false},{"id":"veg_13","name":"大白菜","category":"veg","categoryZh":"后院果蔬","seasons":"冬","flavor":{"xian":1},"basePrice":2,"unlockStage":1,"source":"种地","prank":false},{"id":"veg_14","name":"生菜","category":"veg","categoryZh":"后院果蔬","seasons":"春","flavor":{"cui":2},"basePrice":2,"unlockStage":1,"source":"种地","prank":false},{"id":"veg_15","name":"油麦菜","category":"veg","categoryZh":"后院果蔬","seasons":"春","flavor":{"cui":1},"basePrice":2,"unlockStage":2,"source":"种地","prank":false},{"id":"veg_16","name":"花菜","category":"veg","categoryZh":"后院果蔬","seasons":"秋冬","flavor":{"xian":1,"cui":1},"basePrice":3,"unlockStage":2,"source":"种地","prank":false},{"id":"veg_17","name":"西兰花","category":"veg","categoryZh":"后院果蔬","seasons":"春冬","flavor":{"xian":1,"cui":1},"basePrice":4,"unlockStage":2,"source":"种地","prank":false},{"id":"veg_18","name":"小葱","category":"veg","categoryZh":"后院果蔬","seasons":"四季","flavor":{"xiang":1},"basePrice":1,"unlockStage":1,"source":"种地","prank":false},{"id":"veg_19","name":"香菜","category":"veg","categoryZh":"后院果蔬","seasons":"四季","flavor":{"xiang":1},"basePrice":1,"unlockStage":1,"source":"种地","prank":false},{"id":"veg_20","name":"洋葱","category":"veg","categoryZh":"后院果蔬","seasons":"春","flavor":{"tian":1,"xiang":1},"basePrice":2,"unlockStage":2,"source":"种地","prank":false},{"id":"veg_21","name":"生姜","category":"veg","categoryZh":"后院果蔬","seasons":"秋","flavor":{"la":1,"xiang":1},"basePrice":2,"unlockStage":2,"source":"种地","prank":false},{"id":"veg_22","name":"草莓","category":"veg","categoryZh":"后院果蔬","seasons":"春","flavor":{"tian":3,"suan":1},"basePrice":6,"unlockStage":1,"source":"种地","prank":false},{"id":"veg_23","name":"西瓜","category":"veg","categoryZh":"后院果蔬","seasons":"夏","flavor":{"tian":3},"basePrice":8,"unlockStage":2,"source":"种地","prank":false},{"id":"veg_24","name":"哈密瓜","category":"veg","categoryZh":"后院果蔬","seasons":"夏","flavor":{"tian":3},"basePrice":8,"unlockStage":3,"source":"种地","prank":false},{"id":"grain_01","name":"小麦","category":"grain","categoryZh":"粮油豆制","seasons":"秋","flavor":{"tian":1},"basePrice":2,"unlockStage":1,"source":"种地","prank":false},{"id":"grain_02","name":"水稻","category":"grain","categoryZh":"粮油豆制","seasons":"秋","flavor":{"tian":1},"basePrice":2,"unlockStage":1,"source":"种地","prank":false},{"id":"grain_03","name":"糯米","category":"grain","categoryZh":"粮油豆制","seasons":"秋","flavor":{"tian":2},"basePrice":3,"unlockStage":3,"source":"种地","prank":false},{"id":"grain_04","name":"黄豆","category":"grain","categoryZh":"粮油豆制","seasons":"夏","flavor":{"xian":1,"xiang":1},"basePrice":2,"unlockStage":2,"source":"种地","prank":false},{"id":"grain_05","name":"红豆","category":"grain","categoryZh":"粮油豆制","seasons":"夏","flavor":{"tian":2},"basePrice":3,"unlockStage":2,"source":"种地","prank":false},{"id":"grain_06","name":"绿豆","category":"grain","categoryZh":"粮油豆制","seasons":"夏","flavor":{"tian":1},"basePrice":3,"unlockStage":2,"source":"种地","prank":false},{"id":"grain_07","name":"燕麦","category":"grain","categoryZh":"粮油豆制","seasons":"春","flavor":{"tian":1,"xiang":1},"basePrice":3,"unlockStage":3,"source":"种地","prank":false},{"id":"grain_08","name":"面粉","category":"grain","categoryZh":"粮油豆制","seasons":"-","flavor":{"tian":1},"basePrice":3,"unlockStage":1,"source":"石磨:小麦","prank":false},{"id":"grain_09","name":"手擀面","category":"grain","categoryZh":"粮油豆制","seasons":"-","flavor":{"xiang":1},"basePrice":4,"unlockStage":2,"source":"案板:面粉","prank":false},{"id":"grain_10","name":"米线","category":"grain","categoryZh":"粮油豆制","seasons":"-","flavor":{"xian":1},"basePrice":4,"unlockStage":3,"source":"石磨:水稻","prank":false},{"id":"grain_11","name":"红薯粉丝","category":"grain","categoryZh":"粮油豆制","seasons":"-","flavor":{"xian":1},"basePrice":4,"unlockStage":2,"source":"石磨:紫薯","prank":false},{"id":"grain_12","name":"年糕","category":"grain","categoryZh":"粮油豆制","seasons":"-","flavor":{"tian":1},"basePrice":5,"unlockStage":3,"source":"石磨:糯米","prank":false},{"id":"grain_13","name":"水豆腐","category":"grain","categoryZh":"粮油豆制","seasons":"-","flavor":{"xian":1},"basePrice":3,"unlockStage":2,"source":"石磨:黄豆","prank":false},{"id":"grain_14","name":"豆皮","category":"grain","categoryZh":"粮油豆制","seasons":"-","flavor":{"xian":1,"cui":1},"basePrice":4,"unlockStage":2,"source":"石磨:黄豆","prank":false},{"id":"grain_15","name":"腐竹","category":"grain","categoryZh":"粮油豆制","seasons":"-","flavor":{"xian":1,"xiang":1},"basePrice":4,"unlockStage":3,"source":"石磨:黄豆","prank":false},{"id":"grain_16","name":"炸响铃卷","category":"grain","categoryZh":"粮油豆制","seasons":"-","flavor":{"cui":3},"basePrice":6,"unlockStage":3,"source":"油锅:豆皮","prank":false},{"id":"grain_17","name":"魔芋结","category":"grain","categoryZh":"粮油豆制","seasons":"-","flavor":{"cui":2},"basePrice":4,"unlockStage":3,"source":"集市","prank":false},{"id":"meat_01","name":"五花肉","category":"meat","categoryZh":"畜牧肉蛋","seasons":"四季","flavor":{"xiang":3,"xian":1},"basePrice":8,"unlockStage":2,"source":"肉铺","prank":false},{"id":"meat_02","name":"排骨","category":"meat","categoryZh":"畜牧肉蛋","seasons":"四季","flavor":{"xian":2,"xiang":2},"basePrice":10,"unlockStage":2,"source":"肉铺","prank":false},{"id":"meat_03","name":"猪脚","category":"meat","categoryZh":"畜牧肉蛋","seasons":"四季","flavor":{"xiang":3},"basePrice":9,"unlockStage":3,"source":"肉铺","prank":false},{"id":"meat_04","name":"牛腩","category":"meat","categoryZh":"畜牧肉蛋","seasons":"四季","flavor":{"xian":3,"xiang":2},"basePrice":12,"unlockStage":2,"source":"肉铺","prank":false},{"id":"meat_05","name":"肥牛卷","category":"meat","categoryZh":"畜牧肉蛋","seasons":"四季","flavor":{"xiang":3,"xian":2},"basePrice":12,"unlockStage":3,"source":"切肉机:牛腩","prank":false},{"id":"meat_06","name":"羊肉卷","category":"meat","categoryZh":"畜牧肉蛋","seasons":"四季","flavor":{"xiang":3,"xian":1},"basePrice":12,"unlockStage":3,"source":"切肉机","prank":false},{"id":"meat_07","name":"鸡腿肉","category":"meat","categoryZh":"畜牧肉蛋","seasons":"四季","flavor":{"xian":3,"xiang":1},"basePrice":7,"unlockStage":2,"source":"养殖:鸡","prank":false},{"id":"meat_08","name":"鸭肉","category":"meat","categoryZh":"畜牧肉蛋","seasons":"四季","flavor":{"xian":2,"xiang":2},"basePrice":8,"unlockStage":3,"source":"养殖:鸭","prank":false},{"id":"meat_09","name":"鸡爪","category":"meat","categoryZh":"畜牧肉蛋","seasons":"四季","flavor":{"xiang":2},"basePrice":5,"unlockStage":2,"source":"养殖:鸡","prank":false},{"id":"meat_10","name":"鸭翅","category":"meat","categoryZh":"畜牧肉蛋","seasons":"四季","flavor":{"xiang":2},"basePrice":6,"unlockStage":3,"source":"养殖:鸭","prank":false},{"id":"meat_11","name":"鸭掌","category":"meat","categoryZh":"畜牧肉蛋","seasons":"四季","flavor":{"cui":2},"basePrice":6,"unlockStage":3,"source":"养殖:鸭","prank":false},{"id":"meat_12","name":"毛肚","category":"meat","categoryZh":"畜牧肉蛋","seasons":"四季","flavor":{"cui":3},"basePrice":10,"unlockStage":3,"source":"肉铺","prank":false},{"id":"meat_13","name":"黄喉","category":"meat","categoryZh":"畜牧肉蛋","seasons":"四季","flavor":{"cui":3},"basePrice":10,"unlockStage":4,"source":"肉铺","prank":false},{"id":"meat_14","name":"鸭血","category":"meat","categoryZh":"畜牧肉蛋","seasons":"四季","flavor":{"xian":2},"basePrice":5,"unlockStage":3,"source":"肉铺","prank":false},{"id":"meat_15","name":"猪大肠","category":"meat","categoryZh":"畜牧肉蛋","seasons":"四季","flavor":{"xiang":3},"basePrice":8,"unlockStage":4,"source":"肉铺","prank":false},{"id":"meat_16","name":"鸡胗","category":"meat","categoryZh":"畜牧肉蛋","seasons":"四季","flavor":{"cui":2,"xian":1},"basePrice":6,"unlockStage":3,"source":"养殖:鸡","prank":false},{"id":"meat_17","name":"手打牛肉丸","category":"meat","categoryZh":"畜牧肉蛋","seasons":"-","flavor":{"xian":2,"cui":1},"basePrice":9,"unlockStage":3,"source":"案板:牛腩","prank":false},{"id":"meat_18","name":"小酥肉","category":"meat","categoryZh":"畜牧肉蛋","seasons":"-","flavor":{"xiang":2,"cui":2},"basePrice":8,"unlockStage":2,"source":"油锅:五花肉","prank":false},{"id":"meat_19","name":"午餐肉","category":"meat","categoryZh":"畜牧肉蛋","seasons":"-","flavor":{"xiang":2},"basePrice":6,"unlockStage":3,"source":"集市","prank":false},{"id":"meat_20","name":"鸡蛋","category":"meat","categoryZh":"畜牧肉蛋","seasons":"四季","flavor":{"xian":2},"basePrice":2,"unlockStage":1,"source":"养殖:鸡","prank":false},{"id":"meat_21","name":"鹌鹑蛋","category":"meat","categoryZh":"畜牧肉蛋","seasons":"四季","flavor":{"xian":1},"basePrice":3,"unlockStage":3,"source":"养殖:鹌鹑","prank":false},{"id":"meat_22","name":"鹅蛋","category":"meat","categoryZh":"畜牧肉蛋","seasons":"四季","flavor":{"xian":2},"basePrice":5,"unlockStage":4,"source":"养殖:鹅","prank":false},{"id":"meat_23","name":"鲜牛奶","category":"meat","categoryZh":"畜牧肉蛋","seasons":"四季","flavor":{"tian":2,"xiang":1},"basePrice":4,"unlockStage":2,"source":"养殖:牛","prank":false},{"id":"meat_24","name":"黄油","category":"meat","categoryZh":"畜牧肉蛋","seasons":"-","flavor":{"xiang":3},"basePrice":6,"unlockStage":3,"source":"搅拌桶:鲜牛奶","prank":false},{"id":"meat_25","name":"发酵芝士","category":"meat","categoryZh":"畜牧肉蛋","seasons":"-","flavor":{"xiang":3,"suan":1},"basePrice":8,"unlockStage":3,"source":"发酵桶:鲜牛奶","prank":false},{"id":"sea_01","name":"三文鱼","category":"sea","categoryZh":"鱼塘海鲜","seasons":"秋冬","flavor":{"xian":3,"xiang":2},"basePrice":18,"unlockStage":3,"source":"远海栈桥","prank":false},{"id":"sea_02","name":"银鳕鱼","category":"sea","categoryZh":"鱼塘海鲜","seasons":"冬","flavor":{"xian":3},"basePrice":18,"unlockStage":4,"source":"远海栈桥","prank":false},{"id":"sea_03","name":"海鲈鱼","category":"sea","categoryZh":"鱼塘海鲜","seasons":"四季","flavor":{"xian":3},"basePrice":12,"unlockStage":3,"source":"东海浅滩","prank":false},{"id":"sea_04","name":"带鱼","category":"sea","categoryZh":"鱼塘海鲜","seasons":"秋冬","flavor":{"xian":2,"xiang":1},"basePrice":10,"unlockStage":3,"source":"东海浅滩","prank":false},{"id":"sea_05","name":"金枪鱼","category":"sea","categoryZh":"鱼塘海鲜","seasons":"夏","flavor":{"xian":3,"xiang":1},"basePrice":22,"unlockStage":4,"source":"远海栈桥","prank":false},{"id":"sea_06","name":"鱼籽","category":"sea","categoryZh":"鱼塘海鲜","seasons":"-","flavor":{"xian":2,"cui":1},"basePrice":8,"unlockStage":3,"source":"处理鱼获","prank":false},{"id":"sea_07","name":"手打鱼丸","category":"sea","categoryZh":"鱼塘海鲜","seasons":"-","flavor":{"xian":2,"cui":1},"basePrice":8,"unlockStage":3,"source":"案板:海鲈鱼","prank":false},{"id":"sea_08","name":"大明虾","category":"sea","categoryZh":"鱼塘海鲜","seasons":"夏","flavor":{"xian":3,"tian":1},"basePrice":12,"unlockStage":3,"source":"东海浅滩","prank":false},{"id":"sea_09","name":"小龙虾","category":"sea","categoryZh":"鱼塘海鲜","seasons":"夏秋","flavor":{"xian":2},"basePrice":8,"unlockStage":2,"source":"后院鱼塘","prank":false},{"id":"sea_10","name":"梭子蟹","category":"sea","categoryZh":"鱼塘海鲜","seasons":"秋","flavor":{"xian":3,"tian":1},"basePrice":16,"unlockStage":3,"source":"东海浅滩","prank":false},{"id":"sea_11","name":"蟹黄膏","category":"sea","categoryZh":"鱼塘海鲜","seasons":"-","flavor":{"xian":3,"xiang":2},"basePrice":20,"unlockStage":4,"source":"处理:梭子蟹","prank":false},{"id":"sea_12","name":"手打虾滑","category":"sea","categoryZh":"鱼塘海鲜","seasons":"-","flavor":{"xian":2,"cui":1},"basePrice":10,"unlockStage":3,"source":"案板:大明虾","prank":false},{"id":"sea_13","name":"蟹柳","category":"sea","categoryZh":"鱼塘海鲜","seasons":"-","flavor":{"xian":1,"tian":1},"basePrice":5,"unlockStage":3,"source":"集市","prank":false},{"id":"sea_14","name":"扇贝","category":"sea","categoryZh":"鱼塘海鲜","seasons":"四季","flavor":{"xian":3},"basePrice":10,"unlockStage":3,"source":"赶海","prank":false},{"id":"sea_15","name":"花甲","category":"sea","categoryZh":"鱼塘海鲜","seasons":"四季","flavor":{"xian":2},"basePrice":6,"unlockStage":3,"source":"赶海","prank":false},{"id":"sea_16","name":"田螺","category":"sea","categoryZh":"鱼塘海鲜","seasons":"四季","flavor":{"xian":2},"basePrice":4,"unlockStage":1,"source":"后院鱼塘","prank":false},{"id":"sea_17","name":"生蚝","category":"sea","categoryZh":"鱼塘海鲜","seasons":"秋冬","flavor":{"xian":3},"basePrice":12,"unlockStage":4,"source":"赶海","prank":false},{"id":"sea_18","name":"鱿鱼须","category":"sea","categoryZh":"鱼塘海鲜","seasons":"夏","flavor":{"xian":2,"cui":2},"basePrice":9,"unlockStage":3,"source":"东海浅滩","prank":false},{"id":"sea_19","name":"海带","category":"sea","categoryZh":"鱼塘海鲜","seasons":"四季","flavor":{"xian":1},"basePrice":3,"unlockStage":3,"source":"赶海","prank":false},{"id":"wild_01","name":"香菇","category":"wild","categoryZh":"山野果林","seasons":"四季","flavor":{"xian":3},"basePrice":4,"unlockStage":1,"source":"森林","prank":false},{"id":"wild_02","name":"金针菇","category":"wild","categoryZh":"山野果林","seasons":"四季","flavor":{"xian":1,"cui":2},"basePrice":3,"unlockStage":2,"source":"森林","prank":false},{"id":"wild_03","name":"黑木耳","category":"wild","categoryZh":"山野果林","seasons":"四季","flavor":{"cui":2},"basePrice":3,"unlockStage":2,"source":"森林","prank":false},{"id":"wild_04","name":"口蘑","category":"wild","categoryZh":"山野果林","seasons":"春秋","flavor":{"xian":2},"basePrice":4,"unlockStage":3,"source":"森林","prank":false},{"id":"wild_05","name":"杏鲍菇","category":"wild","categoryZh":"山野果林","seasons":"秋","flavor":{"xian":2,"cui":1},"basePrice":4,"unlockStage":3,"source":"森林","prank":false},{"id":"wild_06","name":"松茸","category":"wild","categoryZh":"山野果林","seasons":"秋","flavor":{"xian":4},"basePrice":30,"unlockStage":4,"source":"森林深处","prank":false},{"id":"wild_07","name":"黑松露","category":"wild","categoryZh":"山野果林","seasons":"秋冬","flavor":{"xian":3,"xiang":3},"basePrice":40,"unlockStage":5,"source":"小狗寻宝","prank":false},{"id":"wild_08","name":"春笋","category":"wild","categoryZh":"山野果林","seasons":"春","flavor":{"cui":3,"xian":1},"basePrice":6,"unlockStage":3,"source":"森林","prank":false},{"id":"wild_09","name":"苹果","category":"wild","categoryZh":"山野果林","seasons":"秋","flavor":{"tian":2,"suan":1},"basePrice":4,"unlockStage":2,"source":"果树","prank":false},{"id":"wild_10","name":"蜜橘","category":"wild","categoryZh":"山野果林","seasons":"冬","flavor":{"tian":2,"suan":1},"basePrice":4,"unlockStage":2,"source":"果树","prank":false},{"id":"wild_11","name":"西柚","category":"wild","categoryZh":"山野果林","seasons":"冬","flavor":{"suan":2,"tian":1},"basePrice":5,"unlockStage":3,"source":"果树","prank":false},{"id":"wild_12","name":"猕猴桃","category":"wild","categoryZh":"山野果林","seasons":"秋","flavor":{"suan":2,"tian":2},"basePrice":5,"unlockStage":3,"source":"果树","prank":false},{"id":"wild_13","name":"大芒果","category":"wild","categoryZh":"山野果林","seasons":"夏","flavor":{"tian":3},"basePrice":7,"unlockStage":3,"source":"果树","prank":false},{"id":"wild_14","name":"水蜜桃","category":"wild","categoryZh":"山野果林","seasons":"夏","flavor":{"tian":3},"basePrice":6,"unlockStage":3,"source":"果树","prank":false},{"id":"wild_15","name":"樱桃","category":"wild","categoryZh":"山野果林","seasons":"春","flavor":{"tian":2,"suan":1},"basePrice":8,"unlockStage":3,"source":"果树","prank":false},{"id":"wild_16","name":"金枕榴莲","category":"wild","categoryZh":"山野果林","seasons":"夏","flavor":{"tian":3,"xiang":2},"basePrice":25,"unlockStage":4,"source":"南方商人","prank":false},{"id":"wild_17","name":"椰子","category":"wild","categoryZh":"山野果林","seasons":"夏","flavor":{"tian":2},"basePrice":6,"unlockStage":3,"source":"海滩","prank":false},{"id":"wild_18","name":"柠檬","category":"wild","categoryZh":"山野果林","seasons":"四季","flavor":{"suan":3},"basePrice":3,"unlockStage":2,"source":"果树","prank":false},{"id":"wild_19","name":"蓝莓","category":"wild","categoryZh":"山野果林","seasons":"夏","flavor":{"tian":2,"suan":1},"basePrice":6,"unlockStage":3,"source":"森林","prank":false},{"id":"wild_20","name":"山楂","category":"wild","categoryZh":"山野果林","seasons":"秋","flavor":{"suan":3},"basePrice":3,"unlockStage":3,"source":"森林","prank":false},{"id":"wild_21","name":"野蜂蜜","category":"wild","categoryZh":"山野果林","seasons":"春夏","flavor":{"tian":4},"basePrice":8,"unlockStage":3,"source":"蜂箱","prank":false},{"id":"wild_22","name":"咖啡豆","category":"wild","categoryZh":"山野果林","seasons":"四季","flavor":{"xiang":3},"basePrice":6,"unlockStage":3,"source":"温室","prank":false},{"id":"wild_23","name":"鲜茶叶","category":"wild","categoryZh":"山野果林","seasons":"春","flavor":{"xiang":2},"basePrice":4,"unlockStage":2,"source":"茶树","prank":false},{"id":"seasoning_01","name":"海盐","category":"seasoning","categoryZh":"底料调味","seasons":"-","flavor":{"xian":1},"basePrice":1,"unlockStage":1,"source":"杂货铺","prank":false},{"id":"seasoning_02","name":"蔗糖","category":"seasoning","categoryZh":"底料调味","seasons":"-","flavor":{"tian":2},"basePrice":1,"unlockStage":1,"source":"杂货铺","prank":false},{"id":"seasoning_03","name":"酱油","category":"seasoning","categoryZh":"底料调味","seasons":"-","flavor":{"xian":2},"basePrice":2,"unlockStage":1,"source":"发酵桶:黄豆","prank":false},{"id":"seasoning_04","name":"香醋","category":"seasoning","categoryZh":"底料调味","seasons":"-","flavor":{"suan":3},"basePrice":2,"unlockStage":2,"source":"发酵桶:糯米","prank":false},{"id":"seasoning_05","name":"猪油","category":"seasoning","categoryZh":"底料调味","seasons":"-","flavor":{"xiang":3},"basePrice":2,"unlockStage":1,"source":"熬油:五花肉","prank":false},{"id":"seasoning_06","name":"红油辣子","category":"seasoning","categoryZh":"底料调味","seasons":"-","flavor":{"la":3,"xiang":2},"basePrice":3,"unlockStage":2,"source":"炒锅:红辣椒","prank":false},{"id":"seasoning_07","name":"花椒香料","category":"seasoning","categoryZh":"底料调味","seasons":"-","flavor":{"la":2,"xiang":2},"basePrice":3,"unlockStage":2,"source":"杂货铺","prank":false},{"id":"seasoning_08","name":"韩式春酱","category":"seasoning","categoryZh":"底料调味","seasons":"-","flavor":{"xian":2,"tian":1},"basePrice":4,"unlockStage":3,"source":"杂货铺","prank":false},{"id":"seasoning_09","name":"咖喱块","category":"seasoning","categoryZh":"底料调味","seasons":"-","flavor":{"la":1,"xiang":3},"basePrice":4,"unlockStage":3,"source":"杂货铺","prank":false},{"id":"seasoning_10","name":"酸笋","category":"seasoning","categoryZh":"底料调味","seasons":"-","flavor":{"suan":3},"basePrice":3,"unlockStage":4,"source":"发酵桶:春笋","prank":false},{"id":"seasoning_11","name":"牛油麻辣锅底","category":"seasoning","categoryZh":"底料调味","seasons":"-","flavor":{"la":4,"xiang":3},"basePrice":10,"unlockStage":3,"source":"炒锅:红辣椒+黄油","prank":false},{"id":"seasoning_12","name":"浓白骨汤底","category":"seasoning","categoryZh":"底料调味","seasons":"-","flavor":{"xian":4},"basePrice":8,"unlockStage":3,"source":"大铜锅:排骨","prank":false},{"id":"seasoning_13","name":"糟粕醋酸辣底","category":"seasoning","categoryZh":"底料调味","seasons":"-","flavor":{"suan":3,"la":2},"basePrice":8,"unlockStage":4,"source":"发酵桶:糯米","prank":false},{"id":"seasoning_14","name":"菌菇高汤底","category":"seasoning","categoryZh":"底料调味","seasons":"-","flavor":{"xian":4},"basePrice":8,"unlockStage":3,"source":"大铜锅:香菇+口蘑","prank":false},{"id":"rare_01","name":"发光浆果","category":"rare","categoryZh":"奇幻稀有","seasons":"-","flavor":{"tian":3},"basePrice":30,"unlockStage":4,"source":"深矿洞","prank":false},{"id":"rare_02","name":"岩浆火椒","category":"rare","categoryZh":"奇幻稀有","seasons":"-","flavor":{"la":5},"basePrice":35,"unlockStage":5,"source":"深矿洞岩浆层","prank":false},{"id":"rare_03","name":"冰晶薄荷","category":"rare","categoryZh":"奇幻稀有","seasons":"-","flavor":{"tian":1,"suan":1},"basePrice":30,"unlockStage":5,"source":"雪山冰窟","prank":false},{"id":"rare_04","name":"月光蘑菇","category":"rare","categoryZh":"奇幻稀有","seasons":"-","flavor":{"xian":4},"basePrice":30,"unlockStage":4,"source":"深夜森林","prank":false},{"id":"rare_05","name":"黄金胡萝卜","category":"rare","categoryZh":"奇幻稀有","seasons":"-","flavor":{"tian":4},"basePrice":50,"unlockStage":5,"source":"丰收祭坛","prank":false},{"id":"rare_06","name":"蜜汁琥珀","category":"rare","categoryZh":"奇幻稀有","seasons":"-","flavor":{"tian":5},"basePrice":40,"unlockStage":5,"source":"深夜精怪","prank":false},{"id":"rare_07","name":"迷雾茶芽","category":"rare","categoryZh":"奇幻稀有","seasons":"-","flavor":{"xiang":3},"basePrice":35,"unlockStage":5,"source":"迷雾森林","prank":false},{"id":"rare_08","name":"深海珍珠贝","category":"rare","categoryZh":"奇幻稀有","seasons":"-","flavor":{"xian":5},"basePrice":45,"unlockStage":5,"source":"矿洞暗河","prank":false},{"id":"rare_09","name":"星露花蜜","category":"rare","categoryZh":"奇幻稀有","seasons":"-","flavor":{"tian":5},"basePrice":45,"unlockStage":5,"source":"流星夜","prank":false},{"id":"rare_10","name":"幻彩跳跳糖","category":"rare","categoryZh":"奇幻稀有","seasons":"-","flavor":{"tian":3,"cui":3},"basePrice":30,"unlockStage":4,"source":"行脚商人","prank":false},{"id":"prank_01","name":"野生青椒","category":"prank","categoryZh":"整蛊黑暗","seasons":"-","flavor":{"la":1},"basePrice":0,"unlockStage":1,"source":"荒草丛","prank":true},{"id":"prank_02","name":"癞皮苦瓜","category":"prank","categoryZh":"整蛊黑暗","seasons":"-","flavor":{"suan":1},"basePrice":0,"unlockStage":2,"source":"荒草丛","prank":true},{"id":"prank_03","name":"折耳根","category":"prank","categoryZh":"整蛊黑暗","seasons":"-","flavor":{"suan":1},"basePrice":0,"unlockStage":2,"source":"荒草丛","prank":true},{"id":"prank_04","name":"野香椿","category":"prank","categoryZh":"整蛊黑暗","seasons":"-","flavor":{"xiang":1},"basePrice":0,"unlockStage":3,"source":"荒草丛","prank":true},{"id":"prank_05","name":"毒土豆","category":"prank","categoryZh":"整蛊黑暗","seasons":"-","flavor":{"xian":1},"basePrice":0,"unlockStage":2,"source":"荒草丛","prank":true},{"id":"prank_06","name":"怪味臭蘑菇","category":"prank","categoryZh":"整蛊黑暗","seasons":"-","flavor":{"xian":1},"basePrice":0,"unlockStage":3,"source":"荒草丛","prank":true}]'),dy=[{id:"board",name:"木砧板 · 刀工台",unlockStage:1,ops:"切厚块 / 切薄片 / 切细丝 / 手工剁馅摔打",desc:"厚块耐炖吸汤，薄片快炒爽脆，细丝适合拌面凉拌，牛腩/海鲈鱼/大明虾剁打成手打丸子或虾滑"},{id:"mill",name:"石磨与擀面台",unlockStage:2,ops:"磨粉 / 擀面 / 压豆制",desc:"小麦→面粉→手擀面，水稻→米线，糯米→年糕，紫薯→红薯粉丝，黄豆→浓豆浆/卤水豆腐/豆皮/腐竹"},{id:"jar",name:"腌制陶瓮与拌料盆",unlockStage:2,ops:"码味腌制 / 醒面",desc:"肉禽下锅或上烤架前用酱油、生姜、花椒或野蜂蜜腌制，赋予「入味」工序标记"},{id:"slicer",name:"切肉刨片机与搅打桶",unlockStage:3,ops:"薄切刨卷 / 搅打乳脂",desc:"牛腩→肥牛卷、羊肉卷；鲜牛奶搅打→黄油"},{id:"oilpot",name:"熬油与底料小锅",unlockStage:2,ops:"熬油 / 泼辣子 / 吊高汤",desc:"五花肉熬猪油（附赠猪油渣），红辣椒泼红油辣子，黄油炒辣料熬牛油麻辣锅底，吊浓白骨汤底与菌菇高汤底"}],uy=JSON.parse('[{"id":"campfire_01","name":"番茄炒蛋","station":"campfire","stationZh":"营火铁锅","need":["veg_02","meat_20"],"needZh":"西红柿 鸡蛋","unlockStage":1,"basePrice":22,"buff":null,"feast":false},{"id":"campfire_02","name":"番茄土豆汤","station":"campfire","stationZh":"营火铁锅","need":["veg_02","veg_01"],"needZh":"西红柿 土豆","unlockStage":1,"basePrice":18,"buff":null,"feast":false},{"id":"campfire_03","name":"白菜蛋花汤","station":"campfire","stationZh":"营火铁锅","need":["veg_13","meat_20"],"needZh":"大白菜 鸡蛋","unlockStage":1,"basePrice":16,"buff":null,"feast":false},{"id":"campfire_04","name":"胡萝卜土豆炖菜","station":"campfire","stationZh":"营火铁锅","need":["veg_07","veg_01","wild_01"],"needZh":"胡萝卜 土豆 香菇","unlockStage":1,"basePrice":20,"buff":null,"feast":false},{"id":"claypot_01","name":"土豆排骨炖粉条","station":"claypot","stationZh":"砂锅汤煲","need":["meat_02","veg_01","grain_11"],"needZh":"排骨 土豆 红薯粉丝","unlockStage":2,"basePrice":48,"buff":"暖胃驱寒","feast":false},{"id":"claypot_02","name":"秘制无青椒黄焖鸡","station":"claypot","stationZh":"砂锅汤煲","need":["meat_07","veg_01","wild_01","seasoning_03"],"needZh":"鸡腿肉 土豆 香菇 酱油","unlockStage":2,"basePrice":46,"buff":"暖胃驱寒","feast":false},{"id":"claypot_03","name":"浓汤番茄炖牛腩","station":"claypot","stationZh":"砂锅汤煲","need":["meat_04","veg_02","veg_01"],"needZh":"牛腩 西红柿 土豆","unlockStage":2,"basePrice":52,"buff":"大力牛腩","feast":false},{"id":"claypot_04","name":"酸汤肥牛金针菇","station":"claypot","stationZh":"砂锅汤煲","need":["meat_05","wild_02","seasoning_10"],"needZh":"肥牛卷 金针菇 酸笋","unlockStage":4,"basePrice":56,"buff":"喷火火箭","feast":false},{"id":"claypot_05","name":"菌菇老鸭煲","station":"claypot","stationZh":"砂锅汤煲","need":["meat_08","seasoning_14","wild_04"],"needZh":"鸭肉 菌菇高汤底 口蘑","unlockStage":3,"basePrice":62,"buff":"暖胃驱寒","feast":false},{"id":"claypot_06","name":"蒜蓉粉丝扇贝煲","station":"claypot","stationZh":"砂锅汤煲","need":["sea_14","grain_11","veg_18"],"needZh":"扇贝 红薯粉丝 小葱","unlockStage":3,"basePrice":64,"buff":"海神眷顾","feast":false},{"id":"claypot_07","name":"奶油海鲜浓汤","station":"claypot","stationZh":"砂锅汤煲","need":["meat_23","meat_24","sea_08","sea_14"],"needZh":"鲜牛奶 黄油 大明虾 扇贝","unlockStage":4,"basePrice":66,"buff":"海神眷顾","feast":false},{"id":"copperpot_01","name":"牛油满贯火锅","station":"copperpot","stationZh":"铜火锅与大蒸笼","need":["seasoning_11","grain_14","veg_01","meat_05"],"needZh":"牛油麻辣锅底 豆皮 土豆 肥牛卷","unlockStage":3,"basePrice":88,"buff":"喷火火箭","feast":true},{"id":"copperpot_02","name":"浓香骨汤火锅","station":"copperpot","stationZh":"铜火锅与大蒸笼","need":["seasoning_12","veg_12","meat_06","grain_14"],"needZh":"浓白骨汤底 娃娃菜 羊肉卷 豆皮","unlockStage":3,"basePrice":76,"buff":"暖胃驱寒","feast":true},{"id":"copperpot_03","name":"暖胃猪肚鸡锅","station":"copperpot","stationZh":"铜火锅与大蒸笼","need":["seasoning_12","meat_07","veg_21","wild_01"],"needZh":"浓白骨汤底 鸡腿肉 生姜 香菇","unlockStage":3,"basePrice":70,"buff":"暖胃驱寒","feast":true},{"id":"copperpot_04","name":"糟粕醋海鲜锅","station":"copperpot","stationZh":"铜火锅与大蒸笼","need":["seasoning_13","sea_15","sea_08","sea_18"],"needZh":"糟粕醋酸辣底 花甲 大明虾 鱿鱼须","unlockStage":4,"basePrice":92,"buff":"海神眷顾","feast":true},{"id":"copperpot_05","name":"韩式年糕部队锅","station":"copperpot","stationZh":"铜火锅与大蒸笼","need":["seasoning_08","grain_12","meat_19","meat_25"],"needZh":"韩式春酱 年糕 午餐肉 发酵芝士","unlockStage":4,"basePrice":68,"buff":null,"feast":true},{"id":"copperpot_06","name":"寿喜烧肥牛锅","station":"copperpot","stationZh":"铜火锅与大蒸笼","need":["seasoning_03","seasoning_02","meat_05","meat_20"],"needZh":"酱油 蔗糖 肥牛卷 鸡蛋","unlockStage":4,"basePrice":72,"buff":null,"feast":true},{"id":"copperpot_07","name":"毛血旺大盆","station":"copperpot","stationZh":"铜火锅与大蒸笼","need":["meat_14","meat_12","meat_13","seasoning_06"],"needZh":"鸭血 毛肚 黄喉 红油辣子","unlockStage":4,"basePrice":80,"buff":"喷火火箭","feast":true},{"id":"copperpot_08","name":"麻辣小龙虾盆","station":"copperpot","stationZh":"铜火锅与大蒸笼","need":["sea_09","seasoning_06","seasoning_07"],"needZh":"小龙虾 红油辣子 花椒香料","unlockStage":2,"basePrice":70,"buff":"喷火火箭","feast":false},{"id":"copperpot_09","name":"迷之乱炖锅","station":"copperpot","stationZh":"铜火锅与大蒸笼","need":[],"needZh":"任意 + 任一整蛊食材","unlockStage":1,"basePrice":1,"buff":"试毒翻车","feast":false},{"id":"wok_01","name":"招牌土豆牛腩饭","station":"wok","stationZh":"大铁炒锅","need":["meat_04","veg_01","grain_02"],"needZh":"牛腩 土豆 水稻","unlockStage":2,"basePrice":42,"buff":"大力牛腩","feast":false},{"id":"wok_02","name":"金尊蟹黄拌饭","station":"wok","stationZh":"大铁炒锅","need":["sea_11","grain_02","veg_18"],"needZh":"蟹黄膏 水稻 小葱","unlockStage":4,"basePrice":58,"buff":"海神眷顾","feast":false},{"id":"wok_03","name":"黄焖鸡米饭","station":"wok","stationZh":"大铁炒锅","need":["meat_07","veg_01","wild_01","grain_02"],"needZh":"鸡腿肉 土豆 香菇 水稻","unlockStage":2,"basePrice":40,"buff":"暖胃驱寒","feast":false},{"id":"wok_04","name":"台式慢炖卤肉饭","station":"wok","stationZh":"大铁炒锅","need":["meat_01","seasoning_03","seasoning_02","grain_02"],"needZh":"五花肉 酱油 蔗糖 水稻","unlockStage":2,"basePrice":36,"buff":null,"feast":false},{"id":"wok_05","name":"照烧蜜汁鸡腿饭","station":"wok","stationZh":"大铁炒锅","need":["meat_07","wild_21","seasoning_03","grain_02"],"needZh":"鸡腿肉 野蜂蜜 酱油 水稻","unlockStage":3,"basePrice":40,"buff":null,"feast":false},{"id":"wok_06","name":"滑蛋虾仁盖饭","station":"wok","stationZh":"大铁炒锅","need":["meat_20","sea_08","grain_02"],"needZh":"鸡蛋 大明虾 水稻","unlockStage":3,"basePrice":38,"buff":null,"feast":false},{"id":"wok_07","name":"日式肥牛丼","station":"wok","stationZh":"大铁炒锅","need":["meat_05","veg_20","seasoning_03","grain_02"],"needZh":"肥牛卷 洋葱 酱油 水稻","unlockStage":3,"basePrice":38,"buff":null,"feast":false},{"id":"wok_08","name":"麻婆豆腐饭","station":"wok","stationZh":"大铁炒锅","need":["grain_13","seasoning_07","seasoning_06","grain_02"],"needZh":"水豆腐 花椒香料 红油辣子 水稻","unlockStage":2,"basePrice":30,"buff":"喷火火箭","feast":false},{"id":"wok_09","name":"鱼香肉丝饭","station":"wok","stationZh":"大铁炒锅","need":["meat_01","wild_03","veg_07","grain_02"],"needZh":"五花肉 黑木耳 胡萝卜 水稻","unlockStage":2,"basePrice":32,"buff":null,"feast":false},{"id":"wok_10","name":"猪油渣酱油拌饭","station":"wok","stationZh":"大铁炒锅","need":["seasoning_05","seasoning_03","grain_02"],"needZh":"猪油 酱油 水稻","unlockStage":1,"basePrice":18,"buff":null,"feast":false},{"id":"wok_11","name":"扬州什锦炒饭","station":"wok","stationZh":"大铁炒锅","need":["meat_20","veg_05","veg_07","grain_02"],"needZh":"鸡蛋 豌豆 胡萝卜 水稻","unlockStage":2,"basePrice":24,"buff":null,"feast":false},{"id":"wok_12","name":"拉丝芝士海鲜焗饭","station":"wok","stationZh":"大铁炒锅","need":["meat_25","sea_08","sea_18","grain_02"],"needZh":"发酵芝士 大明虾 鱿鱼须 水稻","unlockStage":4,"basePrice":56,"buff":null,"feast":false},{"id":"wok_13","name":"西班牙海鲜铁盘饭","station":"wok","stationZh":"大铁炒锅","need":["sea_15","sea_08","veg_02","grain_02"],"needZh":"花甲 大明虾 西红柿 水稻","unlockStage":4,"basePrice":62,"buff":"海神眷顾","feast":false},{"id":"wok_14","name":"鲜竹筒糯米饭","station":"wok","stationZh":"大铁炒锅","need":["grain_03","wild_08","meat_01"],"needZh":"糯米 春笋 五花肉","unlockStage":3,"basePrice":44,"buff":null,"feast":false},{"id":"wok_15","name":"黑松露牛排烩饭","station":"wok","stationZh":"大铁炒锅","need":["wild_07","meat_04","meat_24","grain_02"],"needZh":"黑松露 牛腩 黄油 水稻","unlockStage":5,"basePrice":98,"buff":"大力牛腩","feast":false},{"id":"noodle_01","name":"浓香蟹黄拌面","station":"noodle","stationZh":"煮面大釜","need":["sea_11","grain_09","veg_18"],"needZh":"蟹黄膏 手擀面 小葱","unlockStage":4,"basePrice":56,"buff":"海神眷顾","feast":false},{"id":"noodle_02","name":"韩式黑酱炸酱面","station":"noodle","stationZh":"煮面大釜","need":["seasoning_08","grain_09","meat_01","veg_04"],"needZh":"韩式春酱 手擀面 五花肉 黄瓜","unlockStage":3,"basePrice":34,"buff":null,"feast":false},{"id":"noodle_03","name":"老北京炸酱面","station":"noodle","stationZh":"煮面大釜","need":["seasoning_03","grain_09","meat_01","veg_04"],"needZh":"酱油 手擀面 五花肉 黄瓜","unlockStage":3,"basePrice":32,"buff":null,"feast":false},{"id":"noodle_04","name":"麻酱鸡丝凉面","station":"noodle","stationZh":"煮面大釜","need":["meat_07","veg_04","grain_09","grain_04"],"needZh":"鸡腿肉 黄瓜 手擀面 黄豆","unlockStage":3,"basePrice":30,"buff":null,"feast":false},{"id":"noodle_05","name":"芝麻热干面","station":"noodle","stationZh":"煮面大釜","need":["grain_09","grain_04","veg_18"],"needZh":"手擀面 黄豆 小葱","unlockStage":2,"basePrice":22,"buff":null,"feast":false},{"id":"noodle_06","name":"开洋葱油拌面","station":"noodle","stationZh":"煮面大釜","need":["grain_09","veg_18","seasoning_05","seasoning_03"],"needZh":"手擀面 小葱 猪油 酱油","unlockStage":2,"basePrice":22,"buff":null,"feast":false},{"id":"noodle_07","name":"骨汤麻辣烫","station":"noodle","stationZh":"煮面大釜","need":["seasoning_12","grain_14","veg_01","meat_17","grain_11"],"needZh":"浓白骨汤底 豆皮 土豆 手打牛肉丸 红薯粉丝","unlockStage":3,"basePrice":46,"buff":"暖胃驱寒","feast":false},{"id":"noodle_08","name":"柳州酸笋螺蛳粉","station":"noodle","stationZh":"煮面大釜","need":["grain_10","seasoning_10","sea_16","grain_15"],"needZh":"米线 酸笋 田螺 腐竹","unlockStage":4,"basePrice":42,"buff":"喷火火箭","feast":false},{"id":"noodle_09","name":"牛肉板面","station":"noodle","stationZh":"煮面大釜","need":["grain_09","meat_04","seasoning_06"],"needZh":"手擀面 牛腩 红油辣子","unlockStage":3,"basePrice":36,"buff":null,"feast":false},{"id":"noodle_10","name":"重庆麻辣小面","station":"noodle","stationZh":"煮面大釜","need":["grain_09","seasoning_06","seasoning_07","veg_15"],"needZh":"手擀面 红油辣子 花椒香料 油麦菜","unlockStage":2,"basePrice":24,"buff":"喷火火箭","feast":false},{"id":"noodle_11","name":"番茄鸡蛋手擀面","station":"noodle","stationZh":"煮面大釜","need":["grain_09","veg_02","meat_20"],"needZh":"手擀面 西红柿 鸡蛋","unlockStage":2,"basePrice":24,"buff":null,"feast":false},{"id":"noodle_12","name":"豚骨叉烧拉面","station":"noodle","stationZh":"煮面大釜","need":["seasoning_12","meat_01","meat_20","grain_09"],"needZh":"浓白骨汤底 五花肉 鸡蛋 手擀面","unlockStage":4,"basePrice":48,"buff":null,"feast":false},{"id":"noodle_13","name":"鲜虾云吞面","station":"noodle","stationZh":"煮面大釜","need":["grain_08","sea_08","grain_09","veg_18"],"needZh":"面粉 大明虾 手擀面 小葱","unlockStage":4,"basePrice":40,"buff":null,"feast":false},{"id":"noodle_14","name":"鲜汤过桥米线","station":"noodle","stationZh":"煮面大釜","need":["grain_10","seasoning_14","meat_21","meat_07"],"needZh":"米线 菌菇高汤底 鹌鹑蛋 鸡腿肉","unlockStage":3,"basePrice":42,"buff":null,"feast":false},{"id":"noodle_15","name":"奶油培根意面","station":"noodle","stationZh":"煮面大釜","need":["grain_09","meat_23","meat_24","meat_01"],"needZh":"手擀面 鲜牛奶 黄油 五花肉","unlockStage":4,"basePrice":44,"buff":null,"feast":false},{"id":"grill_01","name":"炭烤滋油五花肉","station":"grill","stationZh":"果木炭烤架","need":["meat_01","veg_14"],"needZh":"五花肉 生菜","unlockStage":2,"basePrice":30,"buff":null,"feast":false},{"id":"grill_02","name":"铁板烤鱿鱼须","station":"grill","stationZh":"果木炭烤架","need":["sea_18","seasoning_06"],"needZh":"鱿鱼须 红油辣子","unlockStage":3,"basePrice":28,"buff":null,"feast":false},{"id":"grill_03","name":"蒜蓉烤花甲","station":"grill","stationZh":"果木炭烤架","need":["sea_15","veg_18"],"needZh":"花甲 小葱","unlockStage":3,"basePrice":26,"buff":"海神眷顾","feast":false},{"id":"grill_04","name":"炭烤生蚝","station":"grill","stationZh":"果木炭烤架","need":["sea_17","veg_18"],"needZh":"生蚝 小葱","unlockStage":4,"basePrice":34,"buff":"海神眷顾","feast":false},{"id":"grill_05","name":"秘制辣烤鸡爪","station":"grill","stationZh":"果木炭烤架","need":["meat_09","seasoning_06"],"needZh":"鸡爪 红油辣子","unlockStage":2,"basePrice":22,"buff":"喷火火箭","feast":false},{"id":"grill_06","name":"蜜汁烤鸭翅","station":"grill","stationZh":"果木炭烤架","need":["meat_10","wild_21"],"needZh":"鸭翅 野蜂蜜","unlockStage":3,"basePrice":26,"buff":null,"feast":false},{"id":"grill_07","name":"孜然羊肉串","station":"grill","stationZh":"果木炭烤架","need":["meat_06","seasoning_07"],"needZh":"羊肉卷 花椒香料","unlockStage":3,"basePrice":28,"buff":"喷火火箭","feast":false},{"id":"grill_08","name":"黑椒厚切牛排","station":"grill","stationZh":"果木炭烤架","need":["meat_04","meat_24","seasoning_01"],"needZh":"牛腩 黄油 海盐","unlockStage":3,"basePrice":58,"buff":"大力牛腩","feast":false},{"id":"grill_09","name":"香煎三文鱼排","station":"grill","stationZh":"果木炭烤架","need":["sea_01","wild_18","seasoning_01"],"needZh":"三文鱼 柠檬 海盐","unlockStage":4,"basePrice":56,"buff":"海神眷顾","feast":false},{"id":"grill_10","name":"黄油烤甜玉米","station":"grill","stationZh":"果木炭烤架","need":["veg_08","meat_24"],"needZh":"甜玉米 黄油","unlockStage":2,"basePrice":16,"buff":null,"feast":false},{"id":"grill_11","name":"烤豆皮金针菇卷","station":"grill","stationZh":"果木炭烤架","need":["grain_14","wild_02"],"needZh":"豆皮 金针菇","unlockStage":2,"basePrice":18,"buff":null,"feast":false},{"id":"grill_12","name":"芝士烤榴莲碗","station":"grill","stationZh":"果木炭烤架","need":["wild_16","meat_25"],"needZh":"金枕榴莲 发酵芝士","unlockStage":4,"basePrice":52,"buff":"花香亲和","feast":false},{"id":"fryer_01","name":"椒盐小酥肉","station":"fryer","stationZh":"滚油炸锅","need":["meat_18","seasoning_07"],"needZh":"小酥肉 花椒香料","unlockStage":2,"basePrice":24,"buff":null,"feast":false},{"id":"fryer_02","name":"爆浆芝士虾球","station":"fryer","stationZh":"滚油炸锅","need":["sea_08","meat_25","grain_08"],"needZh":"大明虾 发酵芝士 面粉","unlockStage":4,"basePrice":38,"buff":null,"feast":false},{"id":"fryer_03","name":"脆炸土豆片薯条","station":"fryer","stationZh":"滚油炸锅","need":["veg_01","seasoning_05","seasoning_01"],"needZh":"土豆 猪油 海盐","unlockStage":1,"basePrice":14,"buff":null,"feast":false},{"id":"fryer_04","name":"黄金炸鸡块","station":"fryer","stationZh":"滚油炸锅","need":["meat_07","grain_08","seasoning_05"],"needZh":"鸡腿肉 面粉 猪油","unlockStage":2,"basePrice":26,"buff":null,"feast":false},{"id":"oven_01","name":"金枕榴莲芝士披萨","station":"oven","stationZh":"砖石烘焙窑","need":["wild_16","meat_25","grain_08"],"needZh":"金枕榴莲 发酵芝士 面粉","unlockStage":4,"basePrice":68,"buff":"花香亲和","feast":false},{"id":"oven_02","name":"培根口蘑披萨","station":"oven","stationZh":"砖石烘焙窑","need":["meat_01","wild_04","meat_25","grain_08"],"needZh":"五花肉 口蘑 发酵芝士 面粉","unlockStage":3,"basePrice":52,"buff":null,"feast":false},{"id":"oven_03","name":"蜜汁烤全鸡","station":"oven","stationZh":"砖石烘焙窑","need":["meat_07","wild_21","veg_21"],"needZh":"鸡腿肉 野蜂蜜 生姜","unlockStage":4,"basePrice":96,"buff":"招财金光","feast":true},{"id":"oven_04","name":"脆皮烤鸭","station":"oven","stationZh":"砖石烘焙窑","need":["meat_08","wild_21","seasoning_02"],"needZh":"鸭肉 野蜂蜜 蔗糖","unlockStage":4,"basePrice":86,"buff":null,"feast":true},{"id":"oven_05","name":"草莓奶油舒芙蕾","station":"oven","stationZh":"砖石烘焙窑","need":["veg_22","meat_20","meat_23"],"needZh":"草莓 鸡蛋 鲜牛奶","unlockStage":2,"basePrice":36,"buff":"花香亲和","feast":false},{"id":"oven_06","name":"水蜜桃水果塔","station":"oven","stationZh":"砖石烘焙窑","need":["wild_14","grain_08","meat_24"],"needZh":"水蜜桃 面粉 黄油","unlockStage":3,"basePrice":34,"buff":"花香亲和","feast":false},{"id":"oven_07","name":"焦糖鸡蛋布丁","station":"oven","stationZh":"砖石烘焙窑","need":["meat_20","meat_23","seasoning_02"],"needZh":"鸡蛋 鲜牛奶 蔗糖","unlockStage":2,"basePrice":22,"buff":null,"feast":false},{"id":"oven_08","name":"芒果千层蛋糕","station":"oven","stationZh":"砖石烘焙窑","need":["wild_13","grain_08","meat_23","meat_20"],"needZh":"大芒果 面粉 鲜牛奶 鸡蛋","unlockStage":3,"basePrice":40,"buff":null,"feast":false},{"id":"oven_09","name":"黄油可颂","station":"oven","stationZh":"砖石烘焙窑","need":["grain_08","meat_24"],"needZh":"面粉 黄油","unlockStage":3,"basePrice":18,"buff":null,"feast":false},{"id":"oven_10","name":"爆浆咖啡巧克力蛋糕","station":"oven","stationZh":"砖石烘焙窑","need":["wild_22","grain_08","meat_20","seasoning_02"],"needZh":"咖啡豆 面粉 鸡蛋 蔗糖","unlockStage":3,"basePrice":38,"buff":null,"feast":false},{"id":"oven_11","name":"野蜂蜜松饼","station":"oven","stationZh":"砖石烘焙窑","need":["grain_08","meat_20","wild_21"],"needZh":"面粉 鸡蛋 野蜂蜜","unlockStage":3,"basePrice":24,"buff":"花香亲和","feast":false},{"id":"oven_12","name":"红豆双皮奶","station":"oven","stationZh":"砖石烘焙窑","need":["meat_23","grain_05","seasoning_02"],"needZh":"鲜牛奶 红豆 蔗糖","unlockStage":2,"basePrice":22,"buff":null,"feast":false},{"id":"oven_13","name":"桂花烤年糕串","station":"oven","stationZh":"砖石烘焙窑","need":["grain_12","seasoning_02","wild_21"],"needZh":"年糕 蔗糖 野蜂蜜","unlockStage":3,"basePrice":20,"buff":null,"feast":false},{"id":"oven_14","name":"星露发光果派","station":"oven","stationZh":"砖石烘焙窑","need":["rare_01","grain_08","meat_24","rare_09"],"needZh":"发光浆果 面粉 黄油 星露花蜜","unlockStage":5,"basePrice":88,"buff":"暗夜猫眼","feast":false}]'),hy=JSON.parse('[{"id":"teabar_01","name":"椰奶清补凉","station":"teabar","stationZh":"冰爽果茶铺","need":["wild_17","grain_05","grain_06","veg_23"],"needZh":"椰子 红豆 绿豆 西瓜","unlockStage":3,"basePrice":22,"buff":"踏浪疾行","cold":true,"aging":false},{"id":"teabar_02","name":"手打暴柠茶","station":"teabar","stationZh":"冰爽果茶铺","need":["wild_18","wild_23","seasoning_02"],"needZh":"柠檬 鲜茶叶 蔗糖","unlockStage":2,"basePrice":16,"buff":"消食开胃","cold":true,"aging":false},{"id":"teabar_03","name":"芝士草莓果茶","station":"teabar","stationZh":"冰爽果茶铺","need":["veg_22","meat_25","wild_23"],"needZh":"草莓 发酵芝士 鲜茶叶","unlockStage":3,"basePrice":20,"buff":null,"cold":true,"aging":false},{"id":"teabar_04","name":"满杯多肉水蜜桃","station":"teabar","stationZh":"冰爽果茶铺","need":["wild_14","wild_23"],"needZh":"水蜜桃 鲜茶叶","unlockStage":3,"basePrice":20,"buff":null,"cold":true,"aging":false},{"id":"teabar_05","name":"杨枝甘露芒果饮","station":"teabar","stationZh":"冰爽果茶铺","need":["wild_13","wild_11","meat_23"],"needZh":"大芒果 西柚 鲜牛奶","unlockStage":3,"basePrice":22,"buff":null,"cold":true,"aging":false},{"id":"teabar_06","name":"鲜榨冰西瓜汁","station":"teabar","stationZh":"冰爽果茶铺","need":["veg_23"],"needZh":"西瓜","unlockStage":2,"basePrice":12,"buff":null,"cold":true,"aging":false},{"id":"teabar_07","name":"蜂蜜西柚冰饮","station":"teabar","stationZh":"冰爽果茶铺","need":["wild_11","wild_21"],"needZh":"西柚 野蜂蜜","unlockStage":3,"basePrice":16,"buff":null,"cold":true,"aging":false},{"id":"teabar_08","name":"冰糖苹果水","station":"teabar","stationZh":"冰爽果茶铺","need":["wild_09","seasoning_02"],"needZh":"苹果 蔗糖","unlockStage":2,"basePrice":12,"buff":null,"cold":true,"aging":false},{"id":"teabar_09","name":"满杯樱桃冰茶","station":"teabar","stationZh":"冰爽果茶铺","need":["wild_15","wild_23"],"needZh":"樱桃 鲜茶叶","unlockStage":3,"basePrice":18,"buff":null,"cold":true,"aging":false},{"id":"teabar_10","name":"猕猴桃翡翠冰沙","station":"teabar","stationZh":"冰爽果茶铺","need":["wild_12","seasoning_02"],"needZh":"猕猴桃 蔗糖","unlockStage":3,"basePrice":16,"buff":null,"cold":true,"aging":false},{"id":"teabar_11","name":"哈密瓜椰椰冰","station":"teabar","stationZh":"冰爽果茶铺","need":["veg_24","wild_17"],"needZh":"哈密瓜 椰子","unlockStage":3,"basePrice":20,"buff":null,"cold":true,"aging":false},{"id":"teabar_12","name":"薄荷冰晶气泡水","station":"teabar","stationZh":"冰爽果茶铺","need":["rare_03","wild_18"],"needZh":"冰晶薄荷 柠檬","unlockStage":5,"basePrice":28,"buff":"踏浪疾行","cold":true,"aging":false},{"id":"coffee_01","name":"冰镇小黄油拿铁","station":"coffee","stationZh":"咖啡鲜奶吧","need":["wild_22","meat_23","meat_24"],"needZh":"咖啡豆 鲜牛奶 黄油","unlockStage":3,"basePrice":20,"buff":"丝滑醒脑","cold":true,"aging":false},{"id":"coffee_02","name":"生椰冰拿铁","station":"coffee","stationZh":"咖啡鲜奶吧","need":["wild_22","wild_17"],"needZh":"咖啡豆 椰子","unlockStage":3,"basePrice":20,"buff":"丝滑醒脑","cold":true,"aging":false},{"id":"coffee_03","name":"海盐焦糖玛奇朵","station":"coffee","stationZh":"咖啡鲜奶吧","need":["wild_22","meat_23","seasoning_01","seasoning_02"],"needZh":"咖啡豆 鲜牛奶 海盐 蔗糖","unlockStage":3,"basePrice":22,"buff":"丝滑醒脑","cold":true,"aging":false},{"id":"coffee_04","name":"冰镇美式","station":"coffee","stationZh":"咖啡鲜奶吧","need":["wild_22"],"needZh":"咖啡豆","unlockStage":3,"basePrice":14,"buff":"丝滑醒脑","cold":true,"aging":false},{"id":"coffee_05","name":"热可可鲜奶","station":"coffee","stationZh":"咖啡鲜奶吧","need":["meat_23","seasoning_02","wild_22"],"needZh":"鲜牛奶 蔗糖 咖啡豆","unlockStage":3,"basePrice":16,"buff":"暖胃驱寒","cold":false,"aging":false},{"id":"coffee_06","name":"草莓厚牛乳","station":"coffee","stationZh":"咖啡鲜奶吧","need":["veg_22","meat_23"],"needZh":"草莓 鲜牛奶","unlockStage":2,"basePrice":16,"buff":null,"cold":true,"aging":false},{"id":"coffee_07","name":"黑糖珍珠鲜奶茶","station":"coffee","stationZh":"咖啡鲜奶吧","need":["wild_23","meat_23","seasoning_02","grain_03"],"needZh":"鲜茶叶 鲜牛奶 蔗糖 糯米","unlockStage":3,"basePrice":18,"buff":null,"cold":true,"aging":false},{"id":"coffee_08","name":"抹茶奶盖冰","station":"coffee","stationZh":"咖啡鲜奶吧","need":["wild_23","meat_23","meat_25"],"needZh":"鲜茶叶 鲜牛奶 发酵芝士","unlockStage":3,"basePrice":20,"buff":null,"cold":true,"aging":false},{"id":"teapot_01","name":"桂花乌龙热茶","station":"teapot","stationZh":"暖炉煮茶壶","need":["wild_23"],"needZh":"鲜茶叶","unlockStage":2,"basePrice":10,"buff":null,"cold":false,"aging":false},{"id":"teapot_02","name":"红枣生姜驱寒茶","station":"teapot","stationZh":"暖炉煮茶壶","need":["veg_21","seasoning_02"],"needZh":"生姜 蔗糖","unlockStage":2,"basePrice":12,"buff":"暖胃驱寒","cold":false,"aging":false},{"id":"teapot_03","name":"蜂蜜蜜橘热饮","station":"teapot","stationZh":"暖炉煮茶壶","need":["wild_10","wild_21"],"needZh":"蜜橘 野蜂蜜","unlockStage":2,"basePrice":14,"buff":"暖胃驱寒","cold":false,"aging":false},{"id":"teapot_04","name":"陈皮山楂消食茶","station":"teapot","stationZh":"暖炉煮茶壶","need":["wild_20","wild_10"],"needZh":"山楂 蜜橘","unlockStage":3,"basePrice":12,"buff":"消食开胃","cold":false,"aging":false},{"id":"teapot_05","name":"茉莉绿茶","station":"teapot","stationZh":"暖炉煮茶壶","need":["wild_23","seasoning_02"],"needZh":"鲜茶叶 蔗糖","unlockStage":2,"basePrice":10,"buff":null,"cold":false,"aging":false},{"id":"teapot_06","name":"浓香热豆浆","station":"teapot","stationZh":"暖炉煮茶壶","need":["grain_04"],"needZh":"黄豆","unlockStage":2,"basePrice":8,"buff":null,"cold":false,"aging":false},{"id":"teapot_07","name":"甜酒酿小圆子","station":"teapot","stationZh":"暖炉煮茶壶","need":["grain_03","seasoning_02"],"needZh":"糯米 蔗糖","unlockStage":3,"basePrice":14,"buff":"微醺脸红","cold":false,"aging":false},{"id":"teapot_08","name":"迷雾灵茶","station":"teapot","stationZh":"暖炉煮茶壶","need":["rare_07"],"needZh":"迷雾茶芽","unlockStage":5,"basePrice":30,"buff":"迷雾灵视","cold":false,"aging":false},{"id":"cellar_01","name":"水蜜桃微醺甜酒","station":"cellar","stationZh":"地窖发酵桶（越陈越好）","need":["wild_14","seasoning_02"],"needZh":"水蜜桃 蔗糖","unlockStage":4,"basePrice":30,"buff":"微醺脸红","cold":false,"aging":true},{"id":"cellar_02","name":"山楂果酒","station":"cellar","stationZh":"地窖发酵桶（越陈越好）","need":["wild_20","seasoning_02"],"needZh":"山楂 蔗糖","unlockStage":4,"basePrice":26,"buff":"微醺脸红","cold":false,"aging":true},{"id":"cellar_03","name":"樱桃红酒","station":"cellar","stationZh":"地窖发酵桶（越陈越好）","need":["wild_15","seasoning_02"],"needZh":"樱桃 蔗糖","unlockStage":4,"basePrice":34,"buff":"微醺脸红","cold":false,"aging":true},{"id":"cellar_04","name":"冰镇小麦精酿","station":"cellar","stationZh":"地窖发酵桶（越陈越好）","need":["grain_01"],"needZh":"小麦","unlockStage":4,"basePrice":22,"buff":"微醺脸红","cold":true,"aging":true},{"id":"cellar_05","name":"野蜂蜜麦芽酒","station":"cellar","stationZh":"地窖发酵桶（越陈越好）","need":["grain_01","wild_21"],"needZh":"小麦 野蜂蜜","unlockStage":4,"basePrice":28,"buff":"微醺脸红","cold":false,"aging":true},{"id":"cellar_06","name":"草莓果酿","station":"cellar","stationZh":"地窖发酵桶（越陈越好）","need":["veg_22","seasoning_02"],"needZh":"草莓 蔗糖","unlockStage":4,"basePrice":26,"buff":"微醺脸红","cold":false,"aging":true},{"id":"cellar_07","name":"苹果起泡酒","station":"cellar","stationZh":"地窖发酵桶（越陈越好）","need":["wild_09","seasoning_02"],"needZh":"苹果 蔗糖","unlockStage":4,"basePrice":26,"buff":"微醺脸红","cold":true,"aging":true},{"id":"cellar_08","name":"星露月光仙酿","station":"cellar","stationZh":"地窖发酵桶（越陈越好）","need":["rare_09","rare_01"],"needZh":"星露花蜜 发光浆果","unlockStage":5,"basePrice":120,"buff":"微醺脸红","cold":false,"aging":true}]'),fy=[{id:"chill_combo",name:"冰火爽透",slot:"combo",duration:180,desc:"辣菜后喝冰饮触发：切菜/收割/挥工具速度 +35%",params:{workSpeed:1.35}},{id:"silky",name:"丝滑醒脑",slot:"drink",duration:240,desc:"移速 +20%，钓鱼判定窗口 +40%",params:{moveSpeed:1.2,fishWindow:1.4}},{id:"beef_power",name:"大力牛腩",slot:"food",duration:300,desc:"挖矿砍树伤害 ×2",params:{toolPower:2}},{id:"sea_blessing",name:"海神眷顾",slot:"food",duration:300,desc:"稀有鱼咬钩率 ×2，赶海点高亮",params:{rareFish:2}},{id:"warm",name:"暖胃驱寒",slot:"food",duration:300,desc:"雨雪天不减速，体力缓慢回复",params:{weatherSlowImmune:!0}},{id:"night_eye",name:"暗夜猫眼",slot:"food",duration:300,desc:"夜间与矿洞自带光圈",params:{lightRadius:4}},{id:"wave_run",name:"踏浪疾行",slot:"drink",duration:240,desc:"沙地浅水移速等同平地，耐力消耗减半",params:{sandSpeed:1}},{id:"fortune",name:"招财金光",slot:"food",duration:600,desc:"当天客人小费随机翻倍",params:{tipMul:2}},{id:"floral",name:"花香亲和",slot:"food",duration:300,desc:"小动物不躲人并主动送野果种子",params:{animalGift:!0}},{id:"digest",name:"消食开胃",slot:"drink",duration:0,desc:"立即清空食物位 Buff 和饱腹上限占用",params:{clearFood:!0}},{id:"feast_bond",name:"同心盛宴",slot:"social",duration:600,desc:"同桌分食盛宴：同图队友共享移速 +15% 与采集双倍",params:{moveSpeed:1.15,gatherMul:2}},{id:"tipsy",name:"微醺脸红",slot:"drink",duration:180,desc:"走路发飘，商人处买东西八折，挨近队友会傻笑",params:{shopDiscount:.8}},{id:"rocket",name:"喷火火箭",slot:"food",duration:120,desc:"移速 +45%，口渴消耗 ×2.2",params:{moveSpeed:1.45,thirstDrain:2.2}},{id:"frog",name:"试毒翻车",slot:"food",duration:10,desc:"变成小青蛙原地蹦（纯整活，无负面数值）",params:{frog:!0}},{id:"duo",name:"双厨默契",slot:"social",duration:120,desc:"和队友 3 格内一起做饭：出锅额外 +1 星概率 50%",params:{bonusStarChance:.5}},{id:"mist_sight",name:"迷雾灵视",slot:"drink",duration:300,desc:"显示附近隐藏采集点与精怪足迹",params:{revealHidden:!0}}],py=[{id:"npc_lu",name:"老鲁",role:"木匠铺师父",birthday:"春 8",schedule:"白天木匠铺刨木头，傍晚河边看桥",persona:"耿直话少",loves:["土豆排骨炖粉条","浓香热豆浆"],hates:["野生青椒"],reward:"扩建折扣、传家木工家具图纸、连灶木架蓝图",ai:!1},{id:"npc_tieshan",name:"铁山",role:"铁匠大叔",birthday:"夏 14",schedule:"白天打铁，16:00 收锤来街上找饭吃",persona:"嗓门大爱吃肉喝酒",loves:["台式慢炖卤肉饭","黑椒厚切牛排","野蜂蜜麦芽酒"],hates:["草莓奶油舒芙蕾"],reward:"农具蓄力升级折扣、厚壁猛火铁锅改装法",ai:!1},{id:"npc_chunshen",name:"春婶",role:"种子杂货铺老板娘",birthday:"春 21",schedule:"全天守铺，午休逛商业街听八卦",persona:"热心爱唠嗑，熟知游客风向",loves:["菌菇老鸭煲","桂花乌龙热茶"],hates:["癞皮苦瓜"],reward:"换季前提前寄下季种子包、家传腌菜陶瓮方子",ai:!1},{id:"npc_alang",name:"阿浪",role:"东海老渔夫",birthday:"秋 6",schedule:"常年蹲浅滩和栈桥看潮水，雨夜回镇喝酒",persona:"寡言老练",loves:["糟粕醋海鲜锅","蒜蓉烤花甲","冰镇小麦精酿"],hates:["折耳根"],reward:"独门海钓拟饵、雷暴夜鱼王钓点暗号、海鲜糟粕醋老方子",ai:!1},{id:"npc_suzhen",name:"苏针",role:"裁缝铺姑娘",birthday:"冬 12",schedule:"白天裁衣，午后来店里点甜品下午茶",persona:"外冷内热审美挑剔",loves:["草莓奶油舒芙蕾","芝士草莓果茶","冰镇小黄油拿铁"],hates:["猪油渣酱油拌饭"],reward:"稀有服装版型、刺绣徽章边框、48 色隐藏布料色盘",ai:!1},{id:"npc_bai",name:"白爷爷",role:"农渔展览馆馆长",birthday:"秋 19",schedule:"守展览馆，爱在广场看巨型瓜果与奇鱼",persona:"博学健忘",loves:["金尊蟹黄拌饭","鲜汤过桥米线"],hates:["怪味臭蘑菇"],reward:"玻璃温室核心图纸、古早食谱残页",ai:!1},{id:"npc_xiaoman",name:"小满",role:"小火车站邮差兼旅游引导员",birthday:"夏 3",schedule:"早晚吹哨接游客进镇，其余时间派信贴告示",persona:"元气话痨",loves:["黄金炸鸡块","椰奶清补凉","手打暴柠茶"],hates:["毒土豆"],reward:"提前一天预告特色游客团、移动餐车涂装图纸",ai:!1},{id:"npc_laochen",name:"老陈头",role:"牧场与肉铺行家",birthday:"冬 25",schedule:"清早赶牛羊放牧，白天守肉铺切肉",persona:"实在护短，懂牲畜脾气",loves:["招牌土豆牛腩饭","牛油满贯火锅"],hates:["野香椿"],reward:"高产奶牛饲养诀窍、秘制卤料与切肉刨片改装图",ai:!1},{id:"npc_ali",name:"阿狸",role:"后山温泉旅馆少东家",birthday:"秋 28",schedule:"夜猫子，下午才起、半夜在街口溜达",persona:"散漫敏锐，认识山里小狐狸和精怪",loves:["水蜜桃微醺甜酒","炭烤滋油五花肉","芝士烤榴莲碗"],hates:["野生青椒"],reward:"深夜奇幻食客引路灯笼、后山温泉采摘近道",ai:!1},{id:"npc_pangju",name:"胖橘掌柜",role:"驻店毒舌老饕猫（AI NPC）",birthday:"冬 1",schedule:"阶段 2 起蹲驻玩家店吧台晒太阳",persona:"嘴毒心软，最懂风味门道",loves:["香煎三文鱼排","浓香蟹黄拌面"],hates:["癞皮苦瓜"],reward:"风味推理点拨、离线看店手记、阶段 5 压箱底秘境古图",ai:!0}],Ff=ly,xl=dy,ra=uy,my=hy,gy=fy,Sl=py,si=new Map(Ff.map(n=>[n.id,n]));new Map(Ff.map(n=>[n.name,n]));new Map(ra.map(n=>[n.id,n]));new Map(my.map(n=>[n.id,n]));new Map(Sl.map(n=>[n.id,n]));new Map(gy.map(n=>[n.name,n]));new Map(xl.map(n=>[n.id,n]));const wl=30,Bf=4,_y=wl*Bf,vy=["spring","summer","autumn","winter"],yy=["春","夏","秋","冬"],xy={spring:"春茶花朝会",summer:"夏夜海滩烧烤节",autumn:"秋收蟹肥品鉴会",winter:"冬至千人铜锅宴"},Sy={sunny:"晴",rain:"雨",storm:"雷暴",snow:"雪",blizzard:"暴风雪",sakura:"樱花雨",meteor:"流星萤火",maple:"红叶风",aurora:"极光"};function wy(n){let e=(n^1831565813)>>>0;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function My(n,e,t=2027){const i=wy(t+e*9973);switch(n){case"spring":return i<.55?"sunny":i<.9?"rain":"sakura";case"summer":return i<.5?"sunny":i<.75?"rain":i<.85?"storm":"meteor";case"autumn":return i<.6?"sunny":i<.9?"rain":"maple";case"winter":return i<.4?"sunny":i<.7?"snow":i<.85?"blizzard":"aurora"}}function by(n,e){return e===15?xy[n]:e===8||e===22?"周末旅游专列大集 · 食神悬赏车":e>=28?"换季清仓集市":null}function zf(n,e,t=60,i=2027){const s=Math.max(0,n-e),a=t*6e4/1440,r=Math.floor(s/a),o=Math.floor(r/1440),c=r%1440,l=Math.floor(c/60),d=c%60,u=Math.floor(o/_y)+1,h=Math.floor(o/wl)%Bf,p=vy[h]??"spring",_=yy[h]??"春",v=o%wl+1,m=l>=6&&l<18?"day":l>=18&&l<20?"dusk":"night",f=My(p,o,i);return{totalMinutes:r,gameDay:o,year:u,seasonIndex:h,season:p,seasonZh:_,dayOfSeason:v,hour:l,minute:d,phase:m,isTransitionDay:v>=28,townEvent:by(p,v),weather:f,weatherZh:Sy[f]}}function Ey(n){return`${String(n.hour).padStart(2,"0")}:${String(n.minute).padStart(2,"0")}`}const Ty=1.65,Ay=2.45,Ry=12,Py={down:{dx:0,dy:1},up:{dx:0,dy:-1},left:{dx:-1,dy:0},right:{dx:1,dy:0}},Hf=new Set(["prep","tray","stove","table_order","table_dirty","sink","barrel"]),Cy=new Set(["pet_dog","ai_cat","npc","teammate"]);function Iy(n){if(typeof n.yaw=="number")return{fx:Math.sin(n.yaw),fy:-Math.cos(n.yaw)};const e=Py[n.dir];return{fx:e.dx,fy:e.dy}}function Yu(n,e){if(e.enabled===!1)return!1;if(n.buildMode)return e.kind==="decor"||e.kind==="stove"||e.kind==="prep"||e.kind==="tray";switch(n.heldKind){case"dish":case"drink":return e.kind==="table_order"||e.kind==="tray"||e.kind==="teammate"||e.kind==="npc"||e.kind==="ai_cat"||e.kind==="portal"||e.kind==="flea_stall"||e.kind==="gourmet_cart";case"dirty_plate":return e.kind==="sink";case"seed":case"tool_farm":return n.inKitchenOrDining?!0:e.kind==="plot"||e.kind==="water"||e.kind==="sign"||e.kind==="bridge"||e.kind==="portal"||e.kind==="forage"||e.kind==="altar";default:return!0}}function ky(n,e){const t=e.x-n.x,i=e.y-n.y,s=Math.hypot(t,i),a=n.viewMode==="1p"&&typeof n.yaw=="number",{fx:r,fy:o}=Iy(n);if(a){if(s<.001)return null;const l=(t*r+i*o)/s;return l<.15?null:l>=.95?2.5:l>=.78?1.15:.5}if(s<.45)return 1.3;const c=(t*r+i*o)/s;return c>=.6?1.8:c>=-.15?1:.55}function Ly(n,e){const t=n.heldKind==="ingredient"||n.heldKind==="dish"||n.heldKind==="drink"||n.heldKind==="dirty_plate";return n.inKitchenOrDining||t?Hf.has(e.kind)?1.25:Cy.has(e.kind)?(n.heldKind==="dish"||n.heldKind==="drink"||n.heldKind==="gift")&&(e.kind==="teammate"||e.kind==="npc"||e.kind==="ai_cat")?1:.35:1:1}function Dy(n,e,t=null,i){if(n.buildMode)return{primary:null,alternatives:[],yieldPetIds:[],reason:"build_mode"};const s=i??(n.viewMode==="1p"&&typeof n.yaw=="number"?Ay:Ty),a=[],r=e.filter(c=>Hf.has(c.kind));for(const c of e){if(c.kind!=="pet_dog"&&c.kind!=="ai_cat"||Math.hypot(c.x-n.x,c.y-n.y)>2.2)continue;r.some(u=>Math.hypot(u.x-c.x,u.y-c.y)<=1.25)&&a.push(c.id)}if(t){const c=e.find(l=>l.id===t&&l.enabled!==!1);if(c&&Math.hypot(c.x-n.x,c.y-n.y)<=Ry){const l=e.filter(d=>d.id!==c.id&&Yu(n,d)&&Math.hypot(d.x-n.x,d.y-n.y)<=s).slice(0,2);return{primary:c,alternatives:l,yieldPetIds:a,reason:"manual_lock"}}}const o=[];for(const c of e){if(!Yu(n,c))continue;const l=Math.hypot(c.x-n.x,c.y-n.y);if(l>s)continue;const d=ky(n,c);if(d===null)continue;const h=1/(.35+l)*d*Ly(n,c);o.push({entity:c,score:h})}return o.length===0?{primary:null,alternatives:[],yieldPetIds:a,reason:"empty"}:(o.sort((c,l)=>l.score-c.score),{primary:o[0].entity,alternatives:o.slice(1,3).map(c=>c.entity),yieldPetIds:a,reason:"auto"})}const Ny={xian:"鲜",la:"辣",tian:"甜",xiang:"香",cui:"脆",suan:"酸"},Ku=new Set(["seasoning_05","seasoning_06","seasoning_11","meat_24"]),Ju=new Set(["seasoning_12","seasoning_13","seasoning_14"]),Uy=new Set(["veg_18","veg_19","seasoning_07","veg_21","wild_18"]),Oy={campfire:4,wok:3,claypot:10,copperpot:12,noodle:5,grill:6,fryer:4,oven:9};function Fy(n,e){const t={...n};switch(e){case"cut_chunk":t.cut="chunk";break;case"cut_slice":t.cut="slice";break;case"cut_shred":t.cut="shred";break;case"cut_mince":t.cut="mince";break;case"mill":t.milled=!0;break;case"marinate":t.marinated=!0;break;case"slice_roll":t.cut="slice";break;case"render_oil":t.oilBase=!0;break;case"simmer_broth":t.brothBase=!0;break}return t}function By(n,e){if(e.length===0)return!1;switch(n){case"claypot":case"copperpot":return e.some(t=>t.prep?.cut==="chunk"||t.prep?.cut==="mince"||t.prep?.cut==="slice");case"wok":case"fryer":return e.some(t=>t.prep?.cut==="slice"||t.prep?.marinated);case"noodle":return e.some(t=>t.prep?.cut==="shred"||t.prep?.milled);case"grill":case"oven":return e.some(t=>t.prep?.marinated||t.prep?.milled);case"campfire":return e.some(t=>!!t.prep?.cut)}}function zy(n,e,t){const i=t?[...e,t]:[...e];switch(n){case"wok":return i.some(s=>Ku.has(s));case"claypot":case"copperpot":return i.some(s=>Ju.has(s)||Ku.has(s));case"grill":case"oven":return!!t||i.includes("meat_24")||i.includes("wild_21");case"noodle":return i.some(s=>Ju.has(s)||s==="seasoning_03"||s==="seasoning_08");case"fryer":return i.includes("seasoning_05")||i.includes("grain_08");case"campfire":return i.length>=2}}function Gf(n){const{station:e,items:t,baseId:i,garnishId:s,duoBonus:a=!1}=n,r=t.map(R=>R.id),o=[...r,...i?[i]:[],...s?[s]:[]],c=new Set(o);if(o.some(R=>si.get(R)?.prank))return{recipeId:"copperpot_09",name:"迷之乱炖锅",station:e,isPrank:!0,isCustom:!1,stars:1,breakdown:{ingredientScore:0,prepScore:0,stationAndBaseScore:0,garnishOrDuoScore:0,totalStars:1,notes:["误放了整蛊黑暗食材，炖成迷之乱炖锅（可拿去喂队友试毒）"]},basePrice:1,buff:"试毒翻车",feast:!1};const d=ra.filter(R=>R.id!=="copperpot_09"&&R.need.length>0&&R.need.every(M=>c.has(M))),u=d.filter(R=>R.station===e).sort((R,M)=>M.need.length-R.need.length)[0],h=u??d.sort((R,M)=>M.need.length-R.need.length)[0],p=t.length>0?t.reduce((R,M)=>R+M.stars,0)/t.length:1,_=p>=3.5?1:p>=2.5?.5:0,v=By(e,t)?1:0,m=u||zy(e,r,i)?1:0,y=!!(s&&Uy.has(s))||a?1:0,T=Math.min(4,Math.max(1,Math.round(1+_+v+m+y))),w=[];w.push(_>=1?"食材底子极鲜 (+1)":_>=.5?"食材底子不错 (+0.5)":"食材星级普通，换银/金星食材还能升档"),w.push(v>0?"刀工 / 腌制备菜对路 (+1)":"下锅前先用砧板切配或陶瓮腌制还能再 +1 星"),w.push(m>0?"厨具与底油/汤底/果木契合 (+1)":"搭配对应锅底、底油或果木炭可触发额外加成"),w.push(y>0?a?"双厨默契加成 (+1)":"出锅点睛小料提香 (+1)":"出锅撒小葱/香菜/花椒，或拉队友 3 格内同做可再 +1 星");const P={ingredientScore:_,prepScore:v,stationAndBaseScore:m,garnishOrDuoScore:y,totalStars:T,notes:w};if(h){const R=t.filter(M=>!h.need.includes(M.id)).length;return{recipeId:h.id,name:h.name,station:e,isPrank:!1,isCustom:!1,stars:T,breakdown:P,basePrice:h.basePrice+R*3,buff:h.buff,feast:h.feast}}const S={};let g=0;for(const R of t){const M=si.get(R.id);if(M){g+=M.basePrice;for(const[k,L]of Object.entries(M.flavor))S[k]=(S[k]??0)+L}}return{recipeId:null,name:`${Object.entries(S).sort((R,M)=>M[1]-R[1]).slice(0,2).map(([R])=>Ny[R]).join("")||"家常"}小院自创菜`,station:e,isPrank:!1,isCustom:!0,stars:T,breakdown:P,basePrice:Math.max(10,Math.round(g*1.4)),buff:null,feast:!1}}const Hy={1:1,2:1.3,3:1.7,4:2.5};function Gy(n,e,t){let i=n*Hy[e];return t?.inSeason&&(i*=1.2),t?.orderMatch&&(i*=1.5),t?.tipMultiplier&&(i*=t.tipMultiplier),Math.round(i)}const Ml={board:[{op:"cut_chunk",label:"切厚块",hint:"炖煮/火锅吸汤 +1 星"},{op:"cut_slice",label:"切薄片",hint:"爆炒/炸锅/火锅脆爽 +1 星"},{op:"cut_shred",label:"切细丝",hint:"汤粉拌面入味 +1 星"},{op:"cut_mince",label:"剁馅摔打",hint:"火锅丸滑弹牙 +1 星"}],mill:[{op:"mill",label:"石磨擀压",hint:"粉面/烘焙/豆腐面点 +1 星"}],jar:[{op:"marinate",label:"陶瓮腌制",hint:"快炒/炭烤/烘焙入味 +1 星"}],slicer:[{op:"slice_roll",label:"刨片成卷",hint:"肉卷薄片快炒/涮锅 +1 星"}],oilpot:[{op:"render_oil",label:"熬炼底油",hint:"赋予油底标记"},{op:"simmer_broth",label:"吊煮高汤",hint:"赋予汤底标记"}]};function bl(n){if(!n)return"";const e=[];return n.cut&&e.push(`c:${n.cut}`),n.marinated&&e.push("m:1"),n.milled&&e.push("l:1"),n.oilBase&&e.push("o:1"),n.brothBase&&e.push("b:1"),e.join("|")}function El(n){if(!n)return"";const e=[];return n.cut==="chunk"&&e.push("厚块"),n.cut==="slice"&&e.push("薄片"),n.cut==="shred"&&e.push("细丝"),n.cut==="mince"&&e.push("剁馅"),n.marinated&&e.push("腌制"),n.milled&&e.push("石磨"),n.oilBase&&e.push("底油"),n.brothBase&&e.push("高汤"),e.join("·")}function ii(n){return`${n.kind}:${n.itemId}:${n.stars}:${bl(n.prep)}:${n.kind==="dish"?n.name??"":""}`}function ga(n,e){if(e.count<=0)return[...n];const t=ii(e),i=n.map(a=>({...a,prep:a.prep?{...a.prep}:void 0})),s=i.find(a=>ii(a)===t);return s?(s.count+=e.count,i):(i.push({...e,prep:e.prep?{...e.prep}:void 0}),i)}function Bi(n,e,t=1){if(t<=0)return{ok:!0,items:[...n]};const i=n.findIndex(o=>ii(o)===e);if(i<0||n[i].count<t)return{ok:!1,items:[...n]};const s=n[i],a={...s,count:t,prep:s.prep?{...s.prep}:void 0},r=n.map(o=>({...o,prep:o.prep?{...o.prep}:void 0}));return r[i].count===t?r.splice(i,1):r[i].count-=t,{ok:!0,items:r,consumed:a}}function yc(n,e,t,i){const s=bl(t),a=n.findIndex(o=>o.kind==="ingredient"&&o.itemId===e&&o.count>0&&bl(o.prep)===s&&!0),r=a>=0?a:n.findIndex(o=>o.kind==="ingredient"&&o.itemId===e&&o.count>0);return r<0?{ok:!1,items:[...n]}:Bi(n,ii(n[r]),1)}function Vy(n,e,t,i){if(!Ml[e]?.some(l=>l.op===t))return{ok:!1,error:"当前备菜台不支持这个工序",items:[...n]};const a=Bi(n,i,1);if(!a.ok||!a.consumed)return{ok:!1,error:"原料数量不足",items:[...n]};if(a.consumed.kind!=="ingredient")return{ok:!1,error:"只有食材可以进行备菜预处理",items:[...n]};const r=Fy(a.consumed.prep,t),o=si.get(a.consumed.itemId),c={itemId:a.consumed.itemId,name:o?.name??a.consumed.name??a.consumed.itemId,stars:a.consumed.stars,count:1,kind:"ingredient",prep:r};return{ok:!0,items:ga(a.items,c),output:c}}function Wy(n,e,t,i){const s=n[t.stationId];if(s&&s.status!=="idle")return{ok:!1,error:"这口锅正在忙，先取菜或等它保温出锅",stoves:n,items:[...e]};if(t.ingredientKeys.length===0)return{ok:!1,error:"至少放 1 样食材才能开做",stoves:n,items:[...e]};if(t.ingredientKeys.length>5)return{ok:!1,error:"单锅最多放 5 样食材",stoves:n,items:[...e]};let a=[...e];const r=[];for(const h of t.ingredientKeys){const p=Bi(a,h,1);if(!p.ok||!p.consumed||p.consumed.kind!=="ingredient")return{ok:!1,error:"所选食材数量不够",stoves:n,items:[...e]};a=p.items,r.push({id:p.consumed.itemId,stars:p.consumed.stars,prep:p.consumed.prep})}let o;if(t.baseKey){const h=Bi(a,t.baseKey,1);if(!h.ok||!h.consumed)return{ok:!1,error:"底料数量不够",stoves:n,items:[...e]};a=h.items,o=h.consumed.itemId}let c;if(t.garnishKey){const h=Bi(a,t.garnishKey,1);if(!h.ok||!h.consumed)return{ok:!1,error:"点睛小料数量不够",stoves:n,items:[...e]};a=h.items,c=h.consumed.itemId}const l=Gf({station:t.stationId,items:r,baseId:o,garnishId:c,duoBonus:t.duoBonus}),d=Oy[t.stationId];return{ok:!0,stoves:{...n,[t.stationId]:{stationId:t.stationId,status:"cooking",startedAtMs:i,finishAtMs:i+d*1e3,durationSec:d,result:l}},items:a,result:l,memoryCandidate:{stationId:t.stationId,name:l.name,stars:l.stars,itemIds:r.map(h=>h.id),itemPreps:r.map(h=>h.prep),baseId:o,garnishId:c}}}function Zy(n,e){const t=[];let i=!1;const s={...n};for(const a of Object.keys(n)){const r=n[a];if(r.status==="cooking"&&r.finishAtMs!==void 0&&e>=r.finishAtMs){const o={...r,status:"ready"};s[a]=o,t.push(o),i=!0}}return{stoves:i?s:n,newlyReady:t}}function $y(n,e,t){const i=n[t];if(!i||i.status!=="ready"||!i.result)return{ok:!1,stoves:n,items:[...e]};const s={itemId:i.result.recipeId??`custom_${i.result.name}`,name:i.result.name,stars:i.result.stars,count:1,kind:"dish"};return{ok:!0,stoves:{...n,[t]:{stationId:t,status:"idle"}},items:ga(e,s),dish:s}}function Xy(n,e){const t=n.findIndex(o=>o.stationId===e.stationId&&o.name===e.name),i={...e,id:t>=0?n[t].id:`mem_${e.stationId}_${Date.now()}_${n.length}`},s=n.filter((o,c)=>c!==t),a=s.filter(o=>o.stationId===e.stationId);return[...s.filter(o=>o.stationId!==e.stationId),i,...a.slice(0,5)]}function qy(n,e){let t=[...n];const i=[],s=[];for(let o=0;o<e.itemIds.length;o++){const c=e.itemIds[o],l=e.itemPreps[o],d=yc(t,c,l);!d.ok||!d.consumed?s.push(si.get(c)?.name??c):(t=d.items,i.push(ii(d.consumed)))}let a;if(e.baseId){const o=yc(t,e.baseId);o.ok&&o.consumed&&(t=o.items,a=ii(o.consumed))}let r;if(e.garnishId){const o=yc(t,e.garnishId);o.ok&&o.consumed&&(t=o.items,r=ii(o.consumed))}return s.length>0?{ok:!1,missing:s}:{ok:!0,missing:[],req:{stationId:e.stationId,ingredientKeys:i,baseKey:a,garnishKey:r}}}function Yy(n,e,t){return e<=0?n:{hunger:Math.max(0,n.hunger-100/1200*e),thirst:Math.max(0,n.thirst-100/900*e)}}function Tl(n){const e=Math.min(n.hunger,n.thirst);return e<5?.7:e<20?.85:1}function Ky(n,e){return e.kind==="dish"?{hunger:Math.min(100,n.hunger+30+e.stars*8),thirst:n.thirst}:e.kind==="drink"?{hunger:n.hunger,thirst:Math.min(100,n.thirst+40)}:e.kind==="ingredient"?{hunger:Math.min(100,n.hunger+8),thirst:Math.min(100,n.thirst+8)}:n}const Qu=[{name:"老鲁（木匠）",type:"local"},{name:"春婶（杂货）",type:"local"},{name:"小满（站务）",type:"local"},{name:"阿浪（渔夫）",type:"local"},{name:"海钓游客",type:"tourist"},{name:"背包驴友",type:"tourist"}];function xc(n,e,t=2){const i=ra.filter(r=>r.id!=="copperpot_09"&&r.unlockStage<=t),s=i[Math.abs(e)%i.length]??ra[0],a=Qu[Math.abs(e*3+1)%Qu.length];return{tableId:n,guestName:a.name,guestType:a.type,recipeId:s.id,recipeName:s.name,basePrice:s.basePrice,patienceSec:35,maxPatienceSec:35}}function Jy(n,e){const t=si.get(n);if(!t)return!1;const i=t.seasons;if(i==="四季"||i==="-")return!0;const s=e==="spring"?"春":e==="summer"?"夏":e==="autumn"?"秋":"冬";return i.includes(s)}function Qy(n,e,t){const i=e.itemId===n.recipeId||e.name===n.recipeName,s=ra.find(u=>u.id===e.itemId),a=s?.basePrice??n.basePrice,r=s?s.need.some(u=>Jy(u,t)):!1,o=n.guestType==="tourist"?1.15:1,c=Gy(a,e.stars,{inSeason:r,orderMatch:i,tipMultiplier:o}),l=i?2+e.stars:1+Math.floor(e.stars/2),d=i?`正中「${n.recipeName}」点单（×1.5）`:`客人改尝了「${e.name??e.itemId}」，也吃得很开心`;return{earnedCoins:c,repGain:l,matched:i,note:d}}function Vf(n){return n.harvestedCount>=2&&n.cookedCount>=1&&n.openedShop&&n.servedCount>=1}function Wf(){return{campfire:{stationId:"campfire",status:"idle"},claypot:{stationId:"claypot",status:"idle"},copperpot:{stationId:"copperpot",status:"idle"},wok:{stationId:"wok",status:"idle"},noodle:{stationId:"noodle",status:"idle"},grill:{stationId:"grill",status:"idle"},fryer:{stationId:"fryer",status:"idle"},oven:{stationId:"oven",status:"idle"}}}function jy(){const n=(e,t,i=2,s)=>({itemId:e,name:si.get(e)?.name??e,stars:i,count:t,kind:"ingredient",prep:s});return[n("veg_01",6,3),n("veg_02",6,3),n("meat_20",4,2),n("meat_04",3,3),n("meat_02",3,3),n("meat_07",3,3),n("wild_01",3,2),n("grain_02",4,2),n("grain_11",3,2),n("grain_14",4,2),n("meat_05",3,3),n("seasoning_03",4,2),n("seasoning_05",4,2),n("seasoning_12",3,2),n("seasoning_11",2,3),n("veg_18",5,2),n("veg_19",4,2)]}function ju(n,e=Date.now()){return{schemaVersion:2,savedAtMs:e,coins:120,rep:12,shopOpen:!0,vitals:{hunger:82,thirst:74},inventory:jy(),stoves:Wf(),memories:[],discoveredRecipes:[],journal:{harvestedCount:0,preppedCount:0,cookedCount:0,openedShop:!0,servedCount:0,rewardClaimed:!1},crops:n.map(t=>({...t})),trays:{tray_croissant:9,tray_cupcake:8,tray_waffle:10,tray_tomato:9}}}function ex(n){return JSON.stringify({...n,savedAtMs:Date.now()})}function tx(n,e){if(!n)return e;try{const t=JSON.parse(n);return t.schemaVersion!==2||!Array.isArray(t.inventory)||!t.vitals||!t.journal?e:{schemaVersion:2,savedAtMs:typeof t.savedAtMs=="number"?t.savedAtMs:e.savedAtMs,coins:typeof t.coins=="number"&&Number.isFinite(t.coins)?Math.max(0,Math.floor(t.coins)):e.coins,rep:typeof t.rep=="number"&&Number.isFinite(t.rep)?Math.max(0,Math.floor(t.rep)):e.rep,shopOpen:typeof t.shopOpen=="boolean"?t.shopOpen:e.shopOpen,vitals:{hunger:typeof t.vitals.hunger=="number"?Math.max(0,Math.min(100,t.vitals.hunger)):e.vitals.hunger,thirst:typeof t.vitals.thirst=="number"?Math.max(0,Math.min(100,t.vitals.thirst)):e.vitals.thirst},inventory:t.inventory,stoves:{...Wf(),...t.stoves??{}},memories:Array.isArray(t.memories)?t.memories:[],discoveredRecipes:Array.isArray(t.discoveredRecipes)?t.discoveredRecipes:[],journal:{harvestedCount:Number(t.journal.harvestedCount)||0,preppedCount:Number(t.journal.preppedCount)||0,cookedCount:Number(t.journal.cookedCount)||0,openedShop:!!t.journal.openedShop,servedCount:Number(t.journal.servedCount)||0,rewardClaimed:!!t.journal.rewardClaimed},crops:Array.isArray(t.crops)&&t.crops.length>0?t.crops:e.crops,trays:t.trays&&typeof t.trays=="object"?{...e.trays,...t.trays}:e.trays}}catch{return e}}const eh=44,th=18,nh=92,nx=62;function ix(n){const e=nh-th,t=e*2,s=Math.max(0,n/1e3)*nx%t;return s<=e?nh-s:th+(s-e)}const sx=["sea_16","sea_09","sea_03"],ax=["sea_15","sea_08","sea_14","sea_01"],rx=["sea_16","sea_09"];function ox(n,e,t){const i=Number.isFinite(e)?Math.abs(e):99;if(i>=17)return{ok:!1,grade:"miss",note:"收竿偏了，鱼儿摆尾溜走了"};const s=n==="fish_pier"?ax:n==="fish_stream"?sx:rx,a=Math.abs(Math.floor(t))%s.length,r=s[a],o=si.get(r),c=i<7,l=c?a%2===0?4:3:a%2===0?3:2,d=Math.round((c?28:18)+Math.abs(Math.floor(t*13))%36),u=o?.name??r;return{ok:!0,grade:c?"perfect":"good",item:{itemId:r,name:u,stars:l,count:1,kind:"ingredient"},lengthCm:d,note:c?`完美收竿！钓到 ${"★".repeat(l)} ${u}（${d} cm）`:`不错！钓到 ${"★".repeat(l)} ${u}（${d} cm）`}}const cx={forage_mushroom_1:{itemId:"wild_01",count:2,stars:3},forage_mushroom_2:{itemId:"wild_04",count:2,stars:3},forage_apple:{itemId:"wild_09",count:2,stars:3}},lx=["veg_01","veg_02","veg_07","grain_01","grain_02","grain_08","veg_18","veg_19","seasoning_03","seasoning_05","seasoning_12","seasoning_11"],Al=lx.map(n=>{const e=si.get(n);return{itemId:n,name:e?.name??n,unitPrice:Math.max(2,(e?.basePrice??4)*2)}});new Map(Al.map(n=>[n.itemId,n]));const dx=["bakery_main","qixia_street","forest_stream"],Qs={bakery_main:{id:"bakery_main",name:"暖阳烘焙馆",subtitle:"前厅陈列 · 开放厨房 · 后院菜地",indoor:!0,defaultSpawn:{x:14.35,y:11.35,yaw:.08},portals:[{propId:"portal_to_street",toZone:"qixia_street",spawnX:18,spawnY:14,spawnYaw:0},{propId:"bridge_east",toZone:"forest_stream",spawnX:4,spawnY:12,spawnYaw:Math.PI/2}]},qixia_street:{id:"qixia_street",name:"栖霞镇主街广场",subtitle:"小火车站台 · 喷泉市集 · 邻居店铺",indoor:!1,defaultSpawn:{x:18,y:14,yaw:0},portals:[{propId:"portal_to_bakery",toZone:"bakery_main",spawnX:15,spawnY:7,spawnYaw:Math.PI},{propId:"portal_street_forest",toZone:"forest_stream",spawnX:4,spawnY:12,spawnYaw:Math.PI/2}]},forest_stream:{id:"forest_stream",name:"森林溪流与东海栈桥",subtitle:"瀑布垂钓 · 采菇拾果 · 丰收花篮祭坛",indoor:!1,defaultSpawn:{x:4,y:12,yaw:Math.PI/2},portals:[{propId:"portal_forest_bakery",toZone:"bakery_main",spawnX:24,spawnY:18,spawnYaw:-Math.PI/2}]}};function ux(){const t=Array.from({length:22},(d,u)=>Array.from({length:32},(h,p)=>(p*7+u*13)%11===0?"grass_flower":"grass")),i=new Set,s=(d,u,h,p=!1)=>{u<0||u>=22||d<0||d>=32||(t[u][d]=h,p?i.add(`${d},${u}`):i.delete(`${d},${u}`))},a=(d,u,h,p,_,v=!1)=>{for(let m=u;m<=p;m++)for(let f=d;f<=h;f++)s(f,m,_,v)};a(0,0,31,0,"rail",!0),a(0,1,31,2,"platform"),a(0,3,31,5,"cobble"),a(8,6,22,13,"wood"),a(8,6,13,6,"wall",!0),a(17,6,22,6,"wall",!0),a(8,13,13,13,"wall",!0),a(17,13,22,13,"wall",!0),a(8,6,8,13,"wall",!0),a(22,6,22,13,"wall",!0),a(5,14,5,20,"fence",!0),a(25,14,25,17,"fence",!0),a(5,20,25,20,"fence",!0);const r=[];for(let d=15;d<=16;d++)for(let u=9;u<=12;u++)s(u,d,u<=10?"soil_wet":"soil_dry"),r.push({x:u,y:d,crop:u%2===0?"tomato":"potato",stage:d===15?2:1,watered:u<=10});a(18,16,22,18,"water",!0),a(28,6,29,21,"water",!0),a(27,17,30,18,"bridge",!1),i.add("12,9");const o=[{id:"prep_slicer",kind:"prep",stationId:"slicer",x:9,y:7,label:"切肉刨片机",zoneTag:"kitchen"},{id:"prep_board",kind:"prep",stationId:"board",x:10,y:7,label:"木砧板",zoneTag:"kitchen"},{id:"prep_mill",kind:"prep",stationId:"mill",x:11,y:7,label:"石磨台",zoneTag:"kitchen"},{id:"prep_jar",kind:"prep",stationId:"jar",x:12,y:7,label:"腌制陶瓮",zoneTag:"kitchen"},{id:"prep_oilpot",kind:"prep",stationId:"oilpot",x:13,y:7,label:"熬油小锅",zoneTag:"kitchen"},{id:"tray_croissant",kind:"tray",x:13,y:9,label:"可颂托盘",zoneTag:"kitchen",trayInfo:{itemName:"黄油可颂",count:9,capacity:12}},{id:"tray_cupcake",kind:"tray",x:14,y:9,label:"奶油杯盘",zoneTag:"kitchen",trayInfo:{itemName:"薄荷奶油杯",count:8,capacity:12}},{id:"tray_waffle",kind:"tray",x:15,y:9,label:"华夫饼盘",zoneTag:"kitchen",trayInfo:{itemName:"金黄华夫饼",count:10,capacity:12}},{id:"tray_tomato",kind:"tray",x:16,y:9,label:"鲜蔬托盘",zoneTag:"kitchen",trayInfo:{itemName:"水润番茄",count:9,capacity:12}},{id:"stove_wok",kind:"stove",stationId:"wok",x:18,y:7,label:"大铁炒锅",zoneTag:"kitchen"},{id:"stove_claypot",kind:"stove",stationId:"claypot",x:19,y:7,label:"砂锅汤煲",zoneTag:"kitchen"},{id:"stove_copperpot",kind:"stove",stationId:"copperpot",x:20,y:7,label:"铜火锅",zoneTag:"kitchen"},{id:"stove_noodle",kind:"stove",stationId:"noodle",x:21,y:7,label:"煮面大釜",zoneTag:"kitchen"},{id:"stove_grill",kind:"stove",stationId:"grill",x:18,y:10,label:"果木炭烤架",zoneTag:"kitchen"},{id:"stove_fryer",kind:"stove",stationId:"fryer",x:19,y:10,label:"滚油炸锅",zoneTag:"kitchen"},{id:"stove_oven",kind:"stove",stationId:"oven",x:20,y:10,label:"砖石烘焙窑",zoneTag:"kitchen"},{id:"sink_1",kind:"sink",x:21,y:10,label:"水槽洗碗",zoneTag:"kitchen"},{id:"stove_campfire",kind:"stove",stationId:"campfire",x:16,y:15,label:"营火铁锅",zoneTag:"farm"},{id:"table_1",kind:"table_order",x:10,y:11,label:"1号桌（等菜）",zoneTag:"dining"},{id:"table_2",kind:"table_dirty",x:18,y:12,label:"2号桌（待收）",zoneTag:"dining"},{id:"shop_sign",kind:"sign",x:13,y:5,label:"营业木牌",zoneTag:"town"},{id:"town_board",kind:"board",x:7,y:4,label:"社区告示板",zoneTag:"town"},{id:"portal_to_street",kind:"portal",x:15,y:4,label:"去栖霞镇主街",zoneTag:"town"},{id:"bridge_east",kind:"portal",x:27,y:18,label:"过桥去森林溪流",zoneTag:"town"},{id:"pond_edge",kind:"water",x:18,y:16,label:"后院鱼塘",zoneTag:"farm"}];for(const d of o)d.kind!=="water"&&d.kind!=="bridge"&&d.kind!=="sign"&&d.kind!=="portal"&&i.add(`${d.x},${d.y}`);for(const d of r)o.push({id:`plot_${d.x}_${d.y}`,kind:"plot",x:d.x,y:d.y,label:d.stage===2?`收${d.crop==="tomato"?"番茄":"土豆"}`:d.watered?"生长中":"浇水",zoneTag:"farm"});const c=[{x:2,y:7},{x:4,y:10},{x:24,y:8},{x:26,y:12},{x:3,y:17}];for(const d of c)i.add(`${d.x},${d.y}`);return{zoneId:"bakery_main",w:32,h:22,tiles:t,solidTiles:i,props:o,crops:r,trees:c,lamps:[{x:11.5,y:8.5},{x:18.5,y:8.5},{x:11.5,y:11.2},{x:18.5,y:11.2}]}}function hx(){const t=Array.from({length:24},(l,d)=>Array.from({length:36},(u,h)=>(h*5+d*11)%9===0?"grass_flower":"grass")),i=new Set,s=(l,d,u,h=!1)=>{d<0||d>=24||l<0||l>=36||(t[d][l]=u,h?i.add(`${l},${d}`):i.delete(`${l},${d}`))},a=(l,d,u,h,p,_=!1)=>{for(let v=d;v<=h;v++)for(let m=l;m<=u;m++)s(m,v,p,_)};a(0,0,35,1,"rail",!0),a(0,2,35,3,"platform",!1),a(0,4,35,15,"cobble",!1),a(17,8,19,10,"water",!0),a(0,17,35,23,"wall",!0),a(17,17,19,17,"wood",!1),a(0,16,35,16,"cobble",!1),a(0,2,0,16,"fence",!0),a(35,2,35,16,"fence",!0);const r=[{id:"portal_to_bakery",kind:"portal",x:18,y:16,label:"回自家暖阳烘焙馆",zoneTag:"town"},{id:"stall_chunshen",kind:"shop_stall",x:9,y:6,label:"春婶种子杂货档",zoneTag:"town"},{id:"stall_lu",kind:"shop_stall",x:14,y:6,label:"老鲁木匠工坊档",zoneTag:"town"},{id:"stall_tieshan",kind:"shop_stall",x:23,y:6,label:"铁山铁匠炉铺",zoneTag:"town"},{id:"gourmet_cart",kind:"gourmet_cart",x:28,y:5,label:"食神悬赏餐车",zoneTag:"town"},{id:"street_board",kind:"board",x:16,y:11,label:"广场社区告示板",zoneTag:"town"},{id:"flea_west",kind:"flea_stall",x:11,y:15,label:"左邻跳蚤货架",zoneTag:"town"},{id:"flea_east",kind:"flea_stall",x:25,y:15,label:"右邻跳蚤货架",zoneTag:"town"},{id:"portal_street_forest",kind:"portal",x:33,y:10,label:"东出小镇去森林溪流",zoneTag:"town"}];for(const l of r)l.kind!=="portal"&&i.add(`${l.x},${l.y}`);const o=[{x:2,y:7},{x:2,y:13},{x:33,y:5},{x:33,y:14}];for(const l of o)i.add(`${l.x},${l.y}`);return{zoneId:"qixia_street",w:36,h:24,tiles:t,solidTiles:i,props:r,crops:[],trees:o,lamps:[{x:7,y:11},{x:13,y:11},{x:23,y:11},{x:29,y:11}]}}function fx(){const t=Array.from({length:24},(l,d)=>Array.from({length:34},(u,h)=>(h*7+d*17)%10===0?"grass_flower":"grass")),i=new Set,s=(l,d,u,h=!1)=>{d<0||d>=24||l<0||l>=34||(t[d][l]=u,h?i.add(`${l},${d}`):i.delete(`${l},${d}`))},a=(l,d,u,h,p,_=!1)=>{for(let v=d;v<=h;v++)for(let m=l;m<=u;m++)s(m,v,p,_)};a(0,0,33,0,"fence",!0),a(0,23,33,23,"fence",!0),a(0,0,0,23,"fence",!0),a(0,11,0,13,"bridge",!1),a(7,2,21,6,"water",!0),a(23,3,25,22,"sand",!1),a(26,4,33,22,"water",!0),a(24,13,30,14,"bridge",!1),a(1,11,4,13,"bridge",!1);const r=[{id:"portal_forest_bakery",kind:"portal",x:2,y:12,label:"过木桥回自家后院",zoneTag:"town"},{id:"fish_stream",kind:"water",x:14,y:7,label:"森林瀑布溪流钓点",zoneTag:"farm"},{id:"fish_pier",kind:"water",x:30,y:13,label:"东海深水栈桥钓点",zoneTag:"farm"},{id:"forage_mushroom_1",kind:"forage",x:9,y:10,label:"采林间香菇",zoneTag:"farm"},{id:"forage_mushroom_2",kind:"forage",x:18,y:16,label:"采松树口蘑",zoneTag:"farm"},{id:"forage_apple",kind:"forage",x:13,y:15,label:"摘山野甜果",zoneTag:"farm"},{id:"harvest_altar",kind:"altar",x:17,y:11,label:"四季丰收花篮祭坛",zoneTag:"farm"}];i.add("17,11");const o=[{x:5,y:5},{x:6,y:16},{x:11,y:19},{x:16,y:20},{x:21,y:18},{x:22,y:8}];for(const l of o)i.add(`${l.x},${l.y}`);return{zoneId:"forest_stream",w:34,h:24,tiles:t,solidTiles:i,props:r,crops:[],trees:o,lamps:[{x:25,y:12.5},{x:29,y:12.5},{x:16,y:10.5}]}}function Sc(n){switch(n){case"qixia_street":return hx();case"forest_stream":return fx();case"bakery_main":default:return ux()}}function px(n,e){return Qs[n].portals.find(t=>t.propId===e)}var gt;(function(n){n.assertEqual=s=>{};function e(s){}n.assertIs=e;function t(s){throw new Error}n.assertNever=t,n.arrayToEnum=s=>{const a={};for(const r of s)a[r]=r;return a},n.getValidEnumValues=s=>{const a=n.objectKeys(s).filter(o=>typeof s[s[o]]!="number"),r={};for(const o of a)r[o]=s[o];return n.objectValues(r)},n.objectValues=s=>n.objectKeys(s).map(function(a){return s[a]}),n.objectKeys=typeof Object.keys=="function"?s=>Object.keys(s):s=>{const a=[];for(const r in s)Object.prototype.hasOwnProperty.call(s,r)&&a.push(r);return a},n.find=(s,a)=>{for(const r of s)if(a(r))return r},n.isInteger=typeof Number.isInteger=="function"?s=>Number.isInteger(s):s=>typeof s=="number"&&Number.isFinite(s)&&Math.floor(s)===s;function i(s,a=" | "){return s.map(r=>typeof r=="string"?`'${r}'`:r).join(a)}n.joinValues=i,n.jsonStringifyReplacer=(s,a)=>typeof a=="bigint"?a.toString():a})(gt||(gt={}));var ih;(function(n){n.mergeShapes=(e,t)=>({...e,...t})})(ih||(ih={}));const Re=gt.arrayToEnum(["string","nan","number","integer","float","boolean","date","bigint","symbol","function","undefined","null","array","object","unknown","promise","void","never","map","set"]),Qi=n=>{switch(typeof n){case"undefined":return Re.undefined;case"string":return Re.string;case"number":return Number.isNaN(n)?Re.nan:Re.number;case"boolean":return Re.boolean;case"function":return Re.function;case"bigint":return Re.bigint;case"symbol":return Re.symbol;case"object":return Array.isArray(n)?Re.array:n===null?Re.null:n.then&&typeof n.then=="function"&&n.catch&&typeof n.catch=="function"?Re.promise:typeof Map<"u"&&n instanceof Map?Re.map:typeof Set<"u"&&n instanceof Set?Re.set:typeof Date<"u"&&n instanceof Date?Re.date:Re.object;default:return Re.unknown}},le=gt.arrayToEnum(["invalid_type","invalid_literal","custom","invalid_union","invalid_union_discriminator","invalid_enum_value","unrecognized_keys","invalid_arguments","invalid_return_type","invalid_date","invalid_string","too_small","too_big","invalid_intersection_types","not_multiple_of","not_finite"]);class Wi extends Error{get errors(){return this.issues}constructor(e){super(),this.issues=[],this.addIssue=i=>{this.issues=[...this.issues,i]},this.addIssues=(i=[])=>{this.issues=[...this.issues,...i]};const t=new.target.prototype;Object.setPrototypeOf?Object.setPrototypeOf(this,t):this.__proto__=t,this.name="ZodError",this.issues=e}format(e){const t=e||function(a){return a.message},i={_errors:[]},s=a=>{for(const r of a.issues)if(r.code==="invalid_union")r.unionErrors.map(s);else if(r.code==="invalid_return_type")s(r.returnTypeError);else if(r.code==="invalid_arguments")s(r.argumentsError);else if(r.path.length===0)i._errors.push(t(r));else{let o=i,c=0;for(;c<r.path.length;){const l=r.path[c];c===r.path.length-1?(o[l]=o[l]||{_errors:[]},o[l]._errors.push(t(r))):o[l]=o[l]||{_errors:[]},o=o[l],c++}}};return s(this),i}static assert(e){if(!(e instanceof Wi))throw new Error(`Not a ZodError: ${e}`)}toString(){return this.message}get message(){return JSON.stringify(this.issues,gt.jsonStringifyReplacer,2)}get isEmpty(){return this.issues.length===0}flatten(e=t=>t.message){const t={},i=[];for(const s of this.issues)if(s.path.length>0){const a=s.path[0];t[a]=t[a]||[],t[a].push(e(s))}else i.push(e(s));return{formErrors:i,fieldErrors:t}}get formErrors(){return this.flatten()}}Wi.create=n=>new Wi(n);const Rl=(n,e)=>{let t;switch(n.code){case le.invalid_type:n.received===Re.undefined?t="Required":t=`Expected ${n.expected}, received ${n.received}`;break;case le.invalid_literal:t=`Invalid literal value, expected ${JSON.stringify(n.expected,gt.jsonStringifyReplacer)}`;break;case le.unrecognized_keys:t=`Unrecognized key(s) in object: ${gt.joinValues(n.keys,", ")}`;break;case le.invalid_union:t="Invalid input";break;case le.invalid_union_discriminator:t=`Invalid discriminator value. Expected ${gt.joinValues(n.options)}`;break;case le.invalid_enum_value:t=`Invalid enum value. Expected ${gt.joinValues(n.options)}, received '${n.received}'`;break;case le.invalid_arguments:t="Invalid function arguments";break;case le.invalid_return_type:t="Invalid function return type";break;case le.invalid_date:t="Invalid date";break;case le.invalid_string:typeof n.validation=="object"?"includes"in n.validation?(t=`Invalid input: must include "${n.validation.includes}"`,typeof n.validation.position=="number"&&(t=`${t} at one or more positions greater than or equal to ${n.validation.position}`)):"startsWith"in n.validation?t=`Invalid input: must start with "${n.validation.startsWith}"`:"endsWith"in n.validation?t=`Invalid input: must end with "${n.validation.endsWith}"`:gt.assertNever(n.validation):n.validation!=="regex"?t=`Invalid ${n.validation}`:t="Invalid";break;case le.too_small:n.type==="array"?t=`Array must contain ${n.exact?"exactly":n.inclusive?"at least":"more than"} ${n.minimum} element(s)`:n.type==="string"?t=`String must contain ${n.exact?"exactly":n.inclusive?"at least":"over"} ${n.minimum} character(s)`:n.type==="number"?t=`Number must be ${n.exact?"exactly equal to ":n.inclusive?"greater than or equal to ":"greater than "}${n.minimum}`:n.type==="bigint"?t=`Number must be ${n.exact?"exactly equal to ":n.inclusive?"greater than or equal to ":"greater than "}${n.minimum}`:n.type==="date"?t=`Date must be ${n.exact?"exactly equal to ":n.inclusive?"greater than or equal to ":"greater than "}${new Date(Number(n.minimum))}`:t="Invalid input";break;case le.too_big:n.type==="array"?t=`Array must contain ${n.exact?"exactly":n.inclusive?"at most":"less than"} ${n.maximum} element(s)`:n.type==="string"?t=`String must contain ${n.exact?"exactly":n.inclusive?"at most":"under"} ${n.maximum} character(s)`:n.type==="number"?t=`Number must be ${n.exact?"exactly":n.inclusive?"less than or equal to":"less than"} ${n.maximum}`:n.type==="bigint"?t=`BigInt must be ${n.exact?"exactly":n.inclusive?"less than or equal to":"less than"} ${n.maximum}`:n.type==="date"?t=`Date must be ${n.exact?"exactly":n.inclusive?"smaller than or equal to":"smaller than"} ${new Date(Number(n.maximum))}`:t="Invalid input";break;case le.custom:t="Invalid input";break;case le.invalid_intersection_types:t="Intersection results could not be merged";break;case le.not_multiple_of:t=`Number must be a multiple of ${n.multipleOf}`;break;case le.not_finite:t="Number must be finite";break;default:t=e.defaultError,gt.assertNever(n)}return{message:t}};let mx=Rl;function gx(){return mx}const _x=n=>{const{data:e,path:t,errorMaps:i,issueData:s}=n,a=[...t,...s.path||[]],r={...s,path:a};if(s.message!==void 0)return{...s,path:a,message:s.message};let o="";const c=i.filter(l=>!!l).slice().reverse();for(const l of c)o=l(r,{data:e,defaultError:o}).message;return{...s,path:a,message:o}};function Me(n,e){const t=gx(),i=_x({issueData:e,data:n.data,path:n.path,errorMaps:[n.common.contextualErrorMap,n.schemaErrorMap,t,t===Rl?void 0:Rl].filter(s=>!!s)});n.common.issues.push(i)}class En{constructor(){this.value="valid"}dirty(){this.value==="valid"&&(this.value="dirty")}abort(){this.value!=="aborted"&&(this.value="aborted")}static mergeArray(e,t){const i=[];for(const s of t){if(s.status==="aborted")return Xe;s.status==="dirty"&&e.dirty(),i.push(s.value)}return{status:e.value,value:i}}static async mergeObjectAsync(e,t){const i=[];for(const s of t){const a=await s.key,r=await s.value;i.push({key:a,value:r})}return En.mergeObjectSync(e,i)}static mergeObjectSync(e,t){const i={};for(const s of t){const{key:a,value:r}=s;if(a.status==="aborted"||r.status==="aborted")return Xe;a.status==="dirty"&&e.dirty(),r.status==="dirty"&&e.dirty(),a.value!=="__proto__"&&(typeof r.value<"u"||s.alwaysSet)&&(i[a.value]=r.value)}return{status:e.value,value:i}}}const Xe=Object.freeze({status:"aborted"}),Ia=n=>({status:"dirty",value:n}),Wn=n=>({status:"valid",value:n}),sh=n=>n.status==="aborted",ah=n=>n.status==="dirty",oa=n=>n.status==="valid",co=n=>typeof Promise<"u"&&n instanceof Promise;var Ne;(function(n){n.errToObj=e=>typeof e=="string"?{message:e}:e||{},n.toString=e=>typeof e=="string"?e:e?.message})(Ne||(Ne={}));class Si{constructor(e,t,i,s){this._cachedPath=[],this.parent=e,this.data=t,this._path=i,this._key=s}get path(){return this._cachedPath.length||(Array.isArray(this._key)?this._cachedPath.push(...this._path,...this._key):this._cachedPath.push(...this._path,this._key)),this._cachedPath}}const rh=(n,e)=>{if(oa(e))return{success:!0,data:e.value};if(!n.common.issues.length)throw new Error("Validation failed but no issues detected.");return{success:!1,get error(){if(this._error)return this._error;const t=new Wi(n.common.issues);return this._error=t,this._error}}};function tt(n){if(!n)return{};const{errorMap:e,invalid_type_error:t,required_error:i,description:s}=n;if(e&&(t||i))throw new Error(`Can't use "invalid_type_error" or "required_error" in conjunction with custom error map.`);return e?{errorMap:e,description:s}:{errorMap:(r,o)=>{const{message:c}=n;return r.code==="invalid_enum_value"?{message:c??o.defaultError}:typeof o.data>"u"?{message:c??i??o.defaultError}:r.code!=="invalid_type"?{message:o.defaultError}:{message:c??t??o.defaultError}},description:s}}class dt{get description(){return this._def.description}_getType(e){return Qi(e.data)}_getOrReturnCtx(e,t){return t||{common:e.parent.common,data:e.data,parsedType:Qi(e.data),schemaErrorMap:this._def.errorMap,path:e.path,parent:e.parent}}_processInputParams(e){return{status:new En,ctx:{common:e.parent.common,data:e.data,parsedType:Qi(e.data),schemaErrorMap:this._def.errorMap,path:e.path,parent:e.parent}}}_parseSync(e){const t=this._parse(e);if(co(t))throw new Error("Synchronous parse encountered promise.");return t}_parseAsync(e){const t=this._parse(e);return Promise.resolve(t)}parse(e,t){const i=this.safeParse(e,t);if(i.success)return i.data;throw i.error}safeParse(e,t){const i={common:{issues:[],async:t?.async??!1,contextualErrorMap:t?.errorMap},path:t?.path||[],schemaErrorMap:this._def.errorMap,parent:null,data:e,parsedType:Qi(e)},s=this._parseSync({data:e,path:i.path,parent:i});return rh(i,s)}"~validate"(e){const t={common:{issues:[],async:!!this["~standard"].async},path:[],schemaErrorMap:this._def.errorMap,parent:null,data:e,parsedType:Qi(e)};if(!this["~standard"].async)try{const i=this._parseSync({data:e,path:[],parent:t});return oa(i)?{value:i.value}:{issues:t.common.issues}}catch(i){i?.message?.toLowerCase()?.includes("encountered")&&(this["~standard"].async=!0),t.common={issues:[],async:!0}}return this._parseAsync({data:e,path:[],parent:t}).then(i=>oa(i)?{value:i.value}:{issues:t.common.issues})}async parseAsync(e,t){const i=await this.safeParseAsync(e,t);if(i.success)return i.data;throw i.error}async safeParseAsync(e,t){const i={common:{issues:[],contextualErrorMap:t?.errorMap,async:!0},path:t?.path||[],schemaErrorMap:this._def.errorMap,parent:null,data:e,parsedType:Qi(e)},s=this._parse({data:e,path:i.path,parent:i}),a=await(co(s)?s:Promise.resolve(s));return rh(i,a)}refine(e,t){const i=s=>typeof t=="string"||typeof t>"u"?{message:t}:typeof t=="function"?t(s):t;return this._refinement((s,a)=>{const r=e(s),o=()=>a.addIssue({code:le.custom,...i(s)});return typeof Promise<"u"&&r instanceof Promise?r.then(c=>c?!0:(o(),!1)):r?!0:(o(),!1)})}refinement(e,t){return this._refinement((i,s)=>e(i)?!0:(s.addIssue(typeof t=="function"?t(i,s):t),!1))}_refinement(e){return new Es({schema:this,typeName:qe.ZodEffects,effect:{type:"refinement",refinement:e}})}superRefine(e){return this._refinement(e)}constructor(e){this.spa=this.safeParseAsync,this._def=e,this.parse=this.parse.bind(this),this.safeParse=this.safeParse.bind(this),this.parseAsync=this.parseAsync.bind(this),this.safeParseAsync=this.safeParseAsync.bind(this),this.spa=this.spa.bind(this),this.refine=this.refine.bind(this),this.refinement=this.refinement.bind(this),this.superRefine=this.superRefine.bind(this),this.optional=this.optional.bind(this),this.nullable=this.nullable.bind(this),this.nullish=this.nullish.bind(this),this.array=this.array.bind(this),this.promise=this.promise.bind(this),this.or=this.or.bind(this),this.and=this.and.bind(this),this.transform=this.transform.bind(this),this.brand=this.brand.bind(this),this.default=this.default.bind(this),this.catch=this.catch.bind(this),this.describe=this.describe.bind(this),this.pipe=this.pipe.bind(this),this.readonly=this.readonly.bind(this),this.isNullable=this.isNullable.bind(this),this.isOptional=this.isOptional.bind(this),this["~standard"]={version:1,vendor:"zod",validate:t=>this["~validate"](t)}}optional(){return zi.create(this,this._def)}nullable(){return Ts.create(this,this._def)}nullish(){return this.nullable().optional()}array(){return _i.create(this)}promise(){return mo.create(this,this._def)}or(e){return uo.create([this,e],this._def)}and(e){return ho.create(this,e,this._def)}transform(e){return new Es({...tt(this._def),schema:this,typeName:qe.ZodEffects,effect:{type:"transform",transform:e}})}default(e){const t=typeof e=="function"?e:()=>e;return new go({...tt(this._def),innerType:this,defaultValue:t,typeName:qe.ZodDefault})}brand(){return new qf({typeName:qe.ZodBranded,type:this,...tt(this._def)})}catch(e){const t=typeof e=="function"?e:()=>e;return new _o({...tt(this._def),innerType:this,catchValue:t,typeName:qe.ZodCatch})}describe(e){const t=this.constructor;return new t({...this._def,description:e})}pipe(e){return md.create(this,e)}readonly(){return vo.create(this)}isOptional(){return this.safeParse(void 0).success}isNullable(){return this.safeParse(null).success}}const vx=/^c[^\s-]{8,}$/i,yx=/^[0-9a-z]+$/,xx=/^[0-9A-HJKMNP-TV-Z]{26}$/i,Sx=/^[0-9a-fA-F]{8}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{12}$/i,wx=/^[a-z0-9_-]{21}$/i,Mx=/^[A-Za-z0-9-_]+\.[A-Za-z0-9-_]+\.[A-Za-z0-9-_]*$/,bx=/^[-+]?P(?!$)(?:(?:[-+]?\d+Y)|(?:[-+]?\d+[.,]\d+Y$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:(?:[-+]?\d+W)|(?:[-+]?\d+[.,]\d+W$))?(?:(?:[-+]?\d+D)|(?:[-+]?\d+[.,]\d+D$))?(?:T(?=[\d+-])(?:(?:[-+]?\d+H)|(?:[-+]?\d+[.,]\d+H$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:[-+]?\d+(?:[.,]\d+)?S)?)??$/,Ex=/^(?!\.)(?!.*\.\.)([A-Z0-9_'+\-\.]*)[A-Z0-9_+-]@([A-Z0-9][A-Z0-9\-]*\.)+[A-Z]{2,}$/i,Tx="^(\\p{Extended_Pictographic}|\\p{Emoji_Component})+$";let wc;const Ax=/^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,Rx=/^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/(3[0-2]|[12]?[0-9])$/,Px=/^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))$/,Cx=/^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/,Ix=/^([0-9a-zA-Z+/]{4})*(([0-9a-zA-Z+/]{2}==)|([0-9a-zA-Z+/]{3}=))?$/,kx=/^([0-9a-zA-Z-_]{4})*(([0-9a-zA-Z-_]{2}(==)?)|([0-9a-zA-Z-_]{3}(=)?))?$/,Zf="((\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-((0[13578]|1[02])-(0[1-9]|[12]\\d|3[01])|(0[469]|11)-(0[1-9]|[12]\\d|30)|(02)-(0[1-9]|1\\d|2[0-8])))",Lx=new RegExp(`^${Zf}$`);function $f(n){let e="[0-5]\\d";n.precision?e=`${e}\\.\\d{${n.precision}}`:n.precision==null&&(e=`${e}(\\.\\d+)?`);const t=n.precision?"+":"?";return`([01]\\d|2[0-3]):[0-5]\\d(:${e})${t}`}function Dx(n){return new RegExp(`^${$f(n)}$`)}function Nx(n){let e=`${Zf}T${$f(n)}`;const t=[];return t.push(n.local?"Z?":"Z"),n.offset&&t.push("([+-]\\d{2}:?\\d{2})"),e=`${e}(${t.join("|")})`,new RegExp(`^${e}$`)}function Ux(n,e){return!!((e==="v4"||!e)&&Ax.test(n)||(e==="v6"||!e)&&Px.test(n))}function Ox(n,e){if(!Mx.test(n))return!1;try{const[t]=n.split(".");if(!t)return!1;const i=t.replace(/-/g,"+").replace(/_/g,"/").padEnd(t.length+(4-t.length%4)%4,"="),s=JSON.parse(atob(i));return!(typeof s!="object"||s===null||"typ"in s&&s?.typ!=="JWT"||!s.alg||e&&s.alg!==e)}catch{return!1}}function Fx(n,e){return!!((e==="v4"||!e)&&Rx.test(n)||(e==="v6"||!e)&&Cx.test(n))}class Ni extends dt{_parse(e){if(this._def.coerce&&(e.data=String(e.data)),this._getType(e)!==Re.string){const a=this._getOrReturnCtx(e);return Me(a,{code:le.invalid_type,expected:Re.string,received:a.parsedType}),Xe}const i=new En;let s;for(const a of this._def.checks)if(a.kind==="min")e.data.length<a.value&&(s=this._getOrReturnCtx(e,s),Me(s,{code:le.too_small,minimum:a.value,type:"string",inclusive:!0,exact:!1,message:a.message}),i.dirty());else if(a.kind==="max")e.data.length>a.value&&(s=this._getOrReturnCtx(e,s),Me(s,{code:le.too_big,maximum:a.value,type:"string",inclusive:!0,exact:!1,message:a.message}),i.dirty());else if(a.kind==="length"){const r=e.data.length>a.value,o=e.data.length<a.value;(r||o)&&(s=this._getOrReturnCtx(e,s),r?Me(s,{code:le.too_big,maximum:a.value,type:"string",inclusive:!0,exact:!0,message:a.message}):o&&Me(s,{code:le.too_small,minimum:a.value,type:"string",inclusive:!0,exact:!0,message:a.message}),i.dirty())}else if(a.kind==="email")Ex.test(e.data)||(s=this._getOrReturnCtx(e,s),Me(s,{validation:"email",code:le.invalid_string,message:a.message}),i.dirty());else if(a.kind==="emoji")wc||(wc=new RegExp(Tx,"u")),wc.test(e.data)||(s=this._getOrReturnCtx(e,s),Me(s,{validation:"emoji",code:le.invalid_string,message:a.message}),i.dirty());else if(a.kind==="uuid")Sx.test(e.data)||(s=this._getOrReturnCtx(e,s),Me(s,{validation:"uuid",code:le.invalid_string,message:a.message}),i.dirty());else if(a.kind==="nanoid")wx.test(e.data)||(s=this._getOrReturnCtx(e,s),Me(s,{validation:"nanoid",code:le.invalid_string,message:a.message}),i.dirty());else if(a.kind==="cuid")vx.test(e.data)||(s=this._getOrReturnCtx(e,s),Me(s,{validation:"cuid",code:le.invalid_string,message:a.message}),i.dirty());else if(a.kind==="cuid2")yx.test(e.data)||(s=this._getOrReturnCtx(e,s),Me(s,{validation:"cuid2",code:le.invalid_string,message:a.message}),i.dirty());else if(a.kind==="ulid")xx.test(e.data)||(s=this._getOrReturnCtx(e,s),Me(s,{validation:"ulid",code:le.invalid_string,message:a.message}),i.dirty());else if(a.kind==="url")try{new URL(e.data)}catch{s=this._getOrReturnCtx(e,s),Me(s,{validation:"url",code:le.invalid_string,message:a.message}),i.dirty()}else a.kind==="regex"?(a.regex.lastIndex=0,a.regex.test(e.data)||(s=this._getOrReturnCtx(e,s),Me(s,{validation:"regex",code:le.invalid_string,message:a.message}),i.dirty())):a.kind==="trim"?e.data=e.data.trim():a.kind==="includes"?e.data.includes(a.value,a.position)||(s=this._getOrReturnCtx(e,s),Me(s,{code:le.invalid_string,validation:{includes:a.value,position:a.position},message:a.message}),i.dirty()):a.kind==="toLowerCase"?e.data=e.data.toLowerCase():a.kind==="toUpperCase"?e.data=e.data.toUpperCase():a.kind==="startsWith"?e.data.startsWith(a.value)||(s=this._getOrReturnCtx(e,s),Me(s,{code:le.invalid_string,validation:{startsWith:a.value},message:a.message}),i.dirty()):a.kind==="endsWith"?e.data.endsWith(a.value)||(s=this._getOrReturnCtx(e,s),Me(s,{code:le.invalid_string,validation:{endsWith:a.value},message:a.message}),i.dirty()):a.kind==="datetime"?Nx(a).test(e.data)||(s=this._getOrReturnCtx(e,s),Me(s,{code:le.invalid_string,validation:"datetime",message:a.message}),i.dirty()):a.kind==="date"?Lx.test(e.data)||(s=this._getOrReturnCtx(e,s),Me(s,{code:le.invalid_string,validation:"date",message:a.message}),i.dirty()):a.kind==="time"?Dx(a).test(e.data)||(s=this._getOrReturnCtx(e,s),Me(s,{code:le.invalid_string,validation:"time",message:a.message}),i.dirty()):a.kind==="duration"?bx.test(e.data)||(s=this._getOrReturnCtx(e,s),Me(s,{validation:"duration",code:le.invalid_string,message:a.message}),i.dirty()):a.kind==="ip"?Ux(e.data,a.version)||(s=this._getOrReturnCtx(e,s),Me(s,{validation:"ip",code:le.invalid_string,message:a.message}),i.dirty()):a.kind==="jwt"?Ox(e.data,a.alg)||(s=this._getOrReturnCtx(e,s),Me(s,{validation:"jwt",code:le.invalid_string,message:a.message}),i.dirty()):a.kind==="cidr"?Fx(e.data,a.version)||(s=this._getOrReturnCtx(e,s),Me(s,{validation:"cidr",code:le.invalid_string,message:a.message}),i.dirty()):a.kind==="base64"?Ix.test(e.data)||(s=this._getOrReturnCtx(e,s),Me(s,{validation:"base64",code:le.invalid_string,message:a.message}),i.dirty()):a.kind==="base64url"?kx.test(e.data)||(s=this._getOrReturnCtx(e,s),Me(s,{validation:"base64url",code:le.invalid_string,message:a.message}),i.dirty()):gt.assertNever(a);return{status:i.value,value:e.data}}_regex(e,t,i){return this.refinement(s=>e.test(s),{validation:t,code:le.invalid_string,...Ne.errToObj(i)})}_addCheck(e){return new Ni({...this._def,checks:[...this._def.checks,e]})}email(e){return this._addCheck({kind:"email",...Ne.errToObj(e)})}url(e){return this._addCheck({kind:"url",...Ne.errToObj(e)})}emoji(e){return this._addCheck({kind:"emoji",...Ne.errToObj(e)})}uuid(e){return this._addCheck({kind:"uuid",...Ne.errToObj(e)})}nanoid(e){return this._addCheck({kind:"nanoid",...Ne.errToObj(e)})}cuid(e){return this._addCheck({kind:"cuid",...Ne.errToObj(e)})}cuid2(e){return this._addCheck({kind:"cuid2",...Ne.errToObj(e)})}ulid(e){return this._addCheck({kind:"ulid",...Ne.errToObj(e)})}base64(e){return this._addCheck({kind:"base64",...Ne.errToObj(e)})}base64url(e){return this._addCheck({kind:"base64url",...Ne.errToObj(e)})}jwt(e){return this._addCheck({kind:"jwt",...Ne.errToObj(e)})}ip(e){return this._addCheck({kind:"ip",...Ne.errToObj(e)})}cidr(e){return this._addCheck({kind:"cidr",...Ne.errToObj(e)})}datetime(e){return typeof e=="string"?this._addCheck({kind:"datetime",precision:null,offset:!1,local:!1,message:e}):this._addCheck({kind:"datetime",precision:typeof e?.precision>"u"?null:e?.precision,offset:e?.offset??!1,local:e?.local??!1,...Ne.errToObj(e?.message)})}date(e){return this._addCheck({kind:"date",message:e})}time(e){return typeof e=="string"?this._addCheck({kind:"time",precision:null,message:e}):this._addCheck({kind:"time",precision:typeof e?.precision>"u"?null:e?.precision,...Ne.errToObj(e?.message)})}duration(e){return this._addCheck({kind:"duration",...Ne.errToObj(e)})}regex(e,t){return this._addCheck({kind:"regex",regex:e,...Ne.errToObj(t)})}includes(e,t){return this._addCheck({kind:"includes",value:e,position:t?.position,...Ne.errToObj(t?.message)})}startsWith(e,t){return this._addCheck({kind:"startsWith",value:e,...Ne.errToObj(t)})}endsWith(e,t){return this._addCheck({kind:"endsWith",value:e,...Ne.errToObj(t)})}min(e,t){return this._addCheck({kind:"min",value:e,...Ne.errToObj(t)})}max(e,t){return this._addCheck({kind:"max",value:e,...Ne.errToObj(t)})}length(e,t){return this._addCheck({kind:"length",value:e,...Ne.errToObj(t)})}nonempty(e){return this.min(1,Ne.errToObj(e))}trim(){return new Ni({...this._def,checks:[...this._def.checks,{kind:"trim"}]})}toLowerCase(){return new Ni({...this._def,checks:[...this._def.checks,{kind:"toLowerCase"}]})}toUpperCase(){return new Ni({...this._def,checks:[...this._def.checks,{kind:"toUpperCase"}]})}get isDatetime(){return!!this._def.checks.find(e=>e.kind==="datetime")}get isDate(){return!!this._def.checks.find(e=>e.kind==="date")}get isTime(){return!!this._def.checks.find(e=>e.kind==="time")}get isDuration(){return!!this._def.checks.find(e=>e.kind==="duration")}get isEmail(){return!!this._def.checks.find(e=>e.kind==="email")}get isURL(){return!!this._def.checks.find(e=>e.kind==="url")}get isEmoji(){return!!this._def.checks.find(e=>e.kind==="emoji")}get isUUID(){return!!this._def.checks.find(e=>e.kind==="uuid")}get isNANOID(){return!!this._def.checks.find(e=>e.kind==="nanoid")}get isCUID(){return!!this._def.checks.find(e=>e.kind==="cuid")}get isCUID2(){return!!this._def.checks.find(e=>e.kind==="cuid2")}get isULID(){return!!this._def.checks.find(e=>e.kind==="ulid")}get isIP(){return!!this._def.checks.find(e=>e.kind==="ip")}get isCIDR(){return!!this._def.checks.find(e=>e.kind==="cidr")}get isBase64(){return!!this._def.checks.find(e=>e.kind==="base64")}get isBase64url(){return!!this._def.checks.find(e=>e.kind==="base64url")}get minLength(){let e=null;for(const t of this._def.checks)t.kind==="min"&&(e===null||t.value>e)&&(e=t.value);return e}get maxLength(){let e=null;for(const t of this._def.checks)t.kind==="max"&&(e===null||t.value<e)&&(e=t.value);return e}}Ni.create=n=>new Ni({checks:[],typeName:qe.ZodString,coerce:n?.coerce??!1,...tt(n)});function Bx(n,e){const t=(n.toString().split(".")[1]||"").length,i=(e.toString().split(".")[1]||"").length,s=t>i?t:i,a=Number.parseInt(n.toFixed(s).replace(".","")),r=Number.parseInt(e.toFixed(s).replace(".",""));return a%r/10**s}class ca extends dt{constructor(){super(...arguments),this.min=this.gte,this.max=this.lte,this.step=this.multipleOf}_parse(e){if(this._def.coerce&&(e.data=Number(e.data)),this._getType(e)!==Re.number){const a=this._getOrReturnCtx(e);return Me(a,{code:le.invalid_type,expected:Re.number,received:a.parsedType}),Xe}let i;const s=new En;for(const a of this._def.checks)a.kind==="int"?gt.isInteger(e.data)||(i=this._getOrReturnCtx(e,i),Me(i,{code:le.invalid_type,expected:"integer",received:"float",message:a.message}),s.dirty()):a.kind==="min"?(a.inclusive?e.data<a.value:e.data<=a.value)&&(i=this._getOrReturnCtx(e,i),Me(i,{code:le.too_small,minimum:a.value,type:"number",inclusive:a.inclusive,exact:!1,message:a.message}),s.dirty()):a.kind==="max"?(a.inclusive?e.data>a.value:e.data>=a.value)&&(i=this._getOrReturnCtx(e,i),Me(i,{code:le.too_big,maximum:a.value,type:"number",inclusive:a.inclusive,exact:!1,message:a.message}),s.dirty()):a.kind==="multipleOf"?Bx(e.data,a.value)!==0&&(i=this._getOrReturnCtx(e,i),Me(i,{code:le.not_multiple_of,multipleOf:a.value,message:a.message}),s.dirty()):a.kind==="finite"?Number.isFinite(e.data)||(i=this._getOrReturnCtx(e,i),Me(i,{code:le.not_finite,message:a.message}),s.dirty()):gt.assertNever(a);return{status:s.value,value:e.data}}gte(e,t){return this.setLimit("min",e,!0,Ne.toString(t))}gt(e,t){return this.setLimit("min",e,!1,Ne.toString(t))}lte(e,t){return this.setLimit("max",e,!0,Ne.toString(t))}lt(e,t){return this.setLimit("max",e,!1,Ne.toString(t))}setLimit(e,t,i,s){return new ca({...this._def,checks:[...this._def.checks,{kind:e,value:t,inclusive:i,message:Ne.toString(s)}]})}_addCheck(e){return new ca({...this._def,checks:[...this._def.checks,e]})}int(e){return this._addCheck({kind:"int",message:Ne.toString(e)})}positive(e){return this._addCheck({kind:"min",value:0,inclusive:!1,message:Ne.toString(e)})}negative(e){return this._addCheck({kind:"max",value:0,inclusive:!1,message:Ne.toString(e)})}nonpositive(e){return this._addCheck({kind:"max",value:0,inclusive:!0,message:Ne.toString(e)})}nonnegative(e){return this._addCheck({kind:"min",value:0,inclusive:!0,message:Ne.toString(e)})}multipleOf(e,t){return this._addCheck({kind:"multipleOf",value:e,message:Ne.toString(t)})}finite(e){return this._addCheck({kind:"finite",message:Ne.toString(e)})}safe(e){return this._addCheck({kind:"min",inclusive:!0,value:Number.MIN_SAFE_INTEGER,message:Ne.toString(e)})._addCheck({kind:"max",inclusive:!0,value:Number.MAX_SAFE_INTEGER,message:Ne.toString(e)})}get minValue(){let e=null;for(const t of this._def.checks)t.kind==="min"&&(e===null||t.value>e)&&(e=t.value);return e}get maxValue(){let e=null;for(const t of this._def.checks)t.kind==="max"&&(e===null||t.value<e)&&(e=t.value);return e}get isInt(){return!!this._def.checks.find(e=>e.kind==="int"||e.kind==="multipleOf"&&gt.isInteger(e.value))}get isFinite(){let e=null,t=null;for(const i of this._def.checks){if(i.kind==="finite"||i.kind==="int"||i.kind==="multipleOf")return!0;i.kind==="min"?(t===null||i.value>t)&&(t=i.value):i.kind==="max"&&(e===null||i.value<e)&&(e=i.value)}return Number.isFinite(t)&&Number.isFinite(e)}}ca.create=n=>new ca({checks:[],typeName:qe.ZodNumber,coerce:n?.coerce||!1,...tt(n)});class Xa extends dt{constructor(){super(...arguments),this.min=this.gte,this.max=this.lte}_parse(e){if(this._def.coerce)try{e.data=BigInt(e.data)}catch{return this._getInvalidInput(e)}if(this._getType(e)!==Re.bigint)return this._getInvalidInput(e);let i;const s=new En;for(const a of this._def.checks)a.kind==="min"?(a.inclusive?e.data<a.value:e.data<=a.value)&&(i=this._getOrReturnCtx(e,i),Me(i,{code:le.too_small,type:"bigint",minimum:a.value,inclusive:a.inclusive,message:a.message}),s.dirty()):a.kind==="max"?(a.inclusive?e.data>a.value:e.data>=a.value)&&(i=this._getOrReturnCtx(e,i),Me(i,{code:le.too_big,type:"bigint",maximum:a.value,inclusive:a.inclusive,message:a.message}),s.dirty()):a.kind==="multipleOf"?e.data%a.value!==BigInt(0)&&(i=this._getOrReturnCtx(e,i),Me(i,{code:le.not_multiple_of,multipleOf:a.value,message:a.message}),s.dirty()):gt.assertNever(a);return{status:s.value,value:e.data}}_getInvalidInput(e){const t=this._getOrReturnCtx(e);return Me(t,{code:le.invalid_type,expected:Re.bigint,received:t.parsedType}),Xe}gte(e,t){return this.setLimit("min",e,!0,Ne.toString(t))}gt(e,t){return this.setLimit("min",e,!1,Ne.toString(t))}lte(e,t){return this.setLimit("max",e,!0,Ne.toString(t))}lt(e,t){return this.setLimit("max",e,!1,Ne.toString(t))}setLimit(e,t,i,s){return new Xa({...this._def,checks:[...this._def.checks,{kind:e,value:t,inclusive:i,message:Ne.toString(s)}]})}_addCheck(e){return new Xa({...this._def,checks:[...this._def.checks,e]})}positive(e){return this._addCheck({kind:"min",value:BigInt(0),inclusive:!1,message:Ne.toString(e)})}negative(e){return this._addCheck({kind:"max",value:BigInt(0),inclusive:!1,message:Ne.toString(e)})}nonpositive(e){return this._addCheck({kind:"max",value:BigInt(0),inclusive:!0,message:Ne.toString(e)})}nonnegative(e){return this._addCheck({kind:"min",value:BigInt(0),inclusive:!0,message:Ne.toString(e)})}multipleOf(e,t){return this._addCheck({kind:"multipleOf",value:e,message:Ne.toString(t)})}get minValue(){let e=null;for(const t of this._def.checks)t.kind==="min"&&(e===null||t.value>e)&&(e=t.value);return e}get maxValue(){let e=null;for(const t of this._def.checks)t.kind==="max"&&(e===null||t.value<e)&&(e=t.value);return e}}Xa.create=n=>new Xa({checks:[],typeName:qe.ZodBigInt,coerce:n?.coerce??!1,...tt(n)});class Pl extends dt{_parse(e){if(this._def.coerce&&(e.data=!!e.data),this._getType(e)!==Re.boolean){const i=this._getOrReturnCtx(e);return Me(i,{code:le.invalid_type,expected:Re.boolean,received:i.parsedType}),Xe}return Wn(e.data)}}Pl.create=n=>new Pl({typeName:qe.ZodBoolean,coerce:n?.coerce||!1,...tt(n)});class lo extends dt{_parse(e){if(this._def.coerce&&(e.data=new Date(e.data)),this._getType(e)!==Re.date){const a=this._getOrReturnCtx(e);return Me(a,{code:le.invalid_type,expected:Re.date,received:a.parsedType}),Xe}if(Number.isNaN(e.data.getTime())){const a=this._getOrReturnCtx(e);return Me(a,{code:le.invalid_date}),Xe}const i=new En;let s;for(const a of this._def.checks)a.kind==="min"?e.data.getTime()<a.value&&(s=this._getOrReturnCtx(e,s),Me(s,{code:le.too_small,message:a.message,inclusive:!0,exact:!1,minimum:a.value,type:"date"}),i.dirty()):a.kind==="max"?e.data.getTime()>a.value&&(s=this._getOrReturnCtx(e,s),Me(s,{code:le.too_big,message:a.message,inclusive:!0,exact:!1,maximum:a.value,type:"date"}),i.dirty()):gt.assertNever(a);return{status:i.value,value:new Date(e.data.getTime())}}_addCheck(e){return new lo({...this._def,checks:[...this._def.checks,e]})}min(e,t){return this._addCheck({kind:"min",value:e.getTime(),message:Ne.toString(t)})}max(e,t){return this._addCheck({kind:"max",value:e.getTime(),message:Ne.toString(t)})}get minDate(){let e=null;for(const t of this._def.checks)t.kind==="min"&&(e===null||t.value>e)&&(e=t.value);return e!=null?new Date(e):null}get maxDate(){let e=null;for(const t of this._def.checks)t.kind==="max"&&(e===null||t.value<e)&&(e=t.value);return e!=null?new Date(e):null}}lo.create=n=>new lo({checks:[],coerce:n?.coerce||!1,typeName:qe.ZodDate,...tt(n)});class oh extends dt{_parse(e){if(this._getType(e)!==Re.symbol){const i=this._getOrReturnCtx(e);return Me(i,{code:le.invalid_type,expected:Re.symbol,received:i.parsedType}),Xe}return Wn(e.data)}}oh.create=n=>new oh({typeName:qe.ZodSymbol,...tt(n)});class Cl extends dt{_parse(e){if(this._getType(e)!==Re.undefined){const i=this._getOrReturnCtx(e);return Me(i,{code:le.invalid_type,expected:Re.undefined,received:i.parsedType}),Xe}return Wn(e.data)}}Cl.create=n=>new Cl({typeName:qe.ZodUndefined,...tt(n)});class Il extends dt{_parse(e){if(this._getType(e)!==Re.null){const i=this._getOrReturnCtx(e);return Me(i,{code:le.invalid_type,expected:Re.null,received:i.parsedType}),Xe}return Wn(e.data)}}Il.create=n=>new Il({typeName:qe.ZodNull,...tt(n)});class ch extends dt{constructor(){super(...arguments),this._any=!0}_parse(e){return Wn(e.data)}}ch.create=n=>new ch({typeName:qe.ZodAny,...tt(n)});class kl extends dt{constructor(){super(...arguments),this._unknown=!0}_parse(e){return Wn(e.data)}}kl.create=n=>new kl({typeName:qe.ZodUnknown,...tt(n)});class rs extends dt{_parse(e){const t=this._getOrReturnCtx(e);return Me(t,{code:le.invalid_type,expected:Re.never,received:t.parsedType}),Xe}}rs.create=n=>new rs({typeName:qe.ZodNever,...tt(n)});class lh extends dt{_parse(e){if(this._getType(e)!==Re.undefined){const i=this._getOrReturnCtx(e);return Me(i,{code:le.invalid_type,expected:Re.void,received:i.parsedType}),Xe}return Wn(e.data)}}lh.create=n=>new lh({typeName:qe.ZodVoid,...tt(n)});class _i extends dt{_parse(e){const{ctx:t,status:i}=this._processInputParams(e),s=this._def;if(t.parsedType!==Re.array)return Me(t,{code:le.invalid_type,expected:Re.array,received:t.parsedType}),Xe;if(s.exactLength!==null){const r=t.data.length>s.exactLength.value,o=t.data.length<s.exactLength.value;(r||o)&&(Me(t,{code:r?le.too_big:le.too_small,minimum:o?s.exactLength.value:void 0,maximum:r?s.exactLength.value:void 0,type:"array",inclusive:!0,exact:!0,message:s.exactLength.message}),i.dirty())}if(s.minLength!==null&&t.data.length<s.minLength.value&&(Me(t,{code:le.too_small,minimum:s.minLength.value,type:"array",inclusive:!0,exact:!1,message:s.minLength.message}),i.dirty()),s.maxLength!==null&&t.data.length>s.maxLength.value&&(Me(t,{code:le.too_big,maximum:s.maxLength.value,type:"array",inclusive:!0,exact:!1,message:s.maxLength.message}),i.dirty()),t.common.async)return Promise.all([...t.data].map((r,o)=>s.type._parseAsync(new Si(t,r,t.path,o)))).then(r=>En.mergeArray(i,r));const a=[...t.data].map((r,o)=>s.type._parseSync(new Si(t,r,t.path,o)));return En.mergeArray(i,a)}get element(){return this._def.type}min(e,t){return new _i({...this._def,minLength:{value:e,message:Ne.toString(t)}})}max(e,t){return new _i({...this._def,maxLength:{value:e,message:Ne.toString(t)}})}length(e,t){return new _i({...this._def,exactLength:{value:e,message:Ne.toString(t)}})}nonempty(e){return this.min(1,e)}}_i.create=(n,e)=>new _i({type:n,minLength:null,maxLength:null,exactLength:null,typeName:qe.ZodArray,...tt(e)});function Ys(n){if(n instanceof Kt){const e={};for(const t in n.shape){const i=n.shape[t];e[t]=zi.create(Ys(i))}return new Kt({...n._def,shape:()=>e})}else return n instanceof _i?new _i({...n._def,type:Ys(n.element)}):n instanceof zi?zi.create(Ys(n.unwrap())):n instanceof Ts?Ts.create(Ys(n.unwrap())):n instanceof Ms?Ms.create(n.items.map(e=>Ys(e))):n}class Kt extends dt{constructor(){super(...arguments),this._cached=null,this.nonstrict=this.passthrough,this.augment=this.extend}_getCached(){if(this._cached!==null)return this._cached;const e=this._def.shape(),t=gt.objectKeys(e);return this._cached={shape:e,keys:t},this._cached}_parse(e){if(this._getType(e)!==Re.object){const l=this._getOrReturnCtx(e);return Me(l,{code:le.invalid_type,expected:Re.object,received:l.parsedType}),Xe}const{status:i,ctx:s}=this._processInputParams(e),{shape:a,keys:r}=this._getCached(),o=[];if(!(this._def.catchall instanceof rs&&this._def.unknownKeys==="strip"))for(const l in s.data)r.includes(l)||o.push(l);const c=[];for(const l of r){const d=a[l],u=s.data[l];c.push({key:{status:"valid",value:l},value:d._parse(new Si(s,u,s.path,l)),alwaysSet:l in s.data})}if(this._def.catchall instanceof rs){const l=this._def.unknownKeys;if(l==="passthrough")for(const d of o)c.push({key:{status:"valid",value:d},value:{status:"valid",value:s.data[d]}});else if(l==="strict")o.length>0&&(Me(s,{code:le.unrecognized_keys,keys:o}),i.dirty());else if(l!=="strip")throw new Error("Internal ZodObject error: invalid unknownKeys value.")}else{const l=this._def.catchall;for(const d of o){const u=s.data[d];c.push({key:{status:"valid",value:d},value:l._parse(new Si(s,u,s.path,d)),alwaysSet:d in s.data})}}return s.common.async?Promise.resolve().then(async()=>{const l=[];for(const d of c){const u=await d.key,h=await d.value;l.push({key:u,value:h,alwaysSet:d.alwaysSet})}return l}).then(l=>En.mergeObjectSync(i,l)):En.mergeObjectSync(i,c)}get shape(){return this._def.shape()}strict(e){return Ne.errToObj,new Kt({...this._def,unknownKeys:"strict",...e!==void 0?{errorMap:(t,i)=>{const s=this._def.errorMap?.(t,i).message??i.defaultError;return t.code==="unrecognized_keys"?{message:Ne.errToObj(e).message??s}:{message:s}}}:{}})}strip(){return new Kt({...this._def,unknownKeys:"strip"})}passthrough(){return new Kt({...this._def,unknownKeys:"passthrough"})}extend(e){return new Kt({...this._def,shape:()=>({...this._def.shape(),...e})})}merge(e){return new Kt({unknownKeys:e._def.unknownKeys,catchall:e._def.catchall,shape:()=>({...this._def.shape(),...e._def.shape()}),typeName:qe.ZodObject})}setKey(e,t){return this.augment({[e]:t})}catchall(e){return new Kt({...this._def,catchall:e})}pick(e){const t={};for(const i of gt.objectKeys(e))e[i]&&this.shape[i]&&(t[i]=this.shape[i]);return new Kt({...this._def,shape:()=>t})}omit(e){const t={};for(const i of gt.objectKeys(this.shape))e[i]||(t[i]=this.shape[i]);return new Kt({...this._def,shape:()=>t})}deepPartial(){return Ys(this)}partial(e){const t={};for(const i of gt.objectKeys(this.shape)){const s=this.shape[i];e&&!e[i]?t[i]=s:t[i]=s.optional()}return new Kt({...this._def,shape:()=>t})}required(e){const t={};for(const i of gt.objectKeys(this.shape))if(e&&!e[i])t[i]=this.shape[i];else{let a=this.shape[i];for(;a instanceof zi;)a=a._def.innerType;t[i]=a}return new Kt({...this._def,shape:()=>t})}keyof(){return Xf(gt.objectKeys(this.shape))}}Kt.create=(n,e)=>new Kt({shape:()=>n,unknownKeys:"strip",catchall:rs.create(),typeName:qe.ZodObject,...tt(e)});Kt.strictCreate=(n,e)=>new Kt({shape:()=>n,unknownKeys:"strict",catchall:rs.create(),typeName:qe.ZodObject,...tt(e)});Kt.lazycreate=(n,e)=>new Kt({shape:n,unknownKeys:"strip",catchall:rs.create(),typeName:qe.ZodObject,...tt(e)});class uo extends dt{_parse(e){const{ctx:t}=this._processInputParams(e),i=this._def.options;function s(a){for(const o of a)if(o.result.status==="valid")return o.result;for(const o of a)if(o.result.status==="dirty")return t.common.issues.push(...o.ctx.common.issues),o.result;const r=a.map(o=>new Wi(o.ctx.common.issues));return Me(t,{code:le.invalid_union,unionErrors:r}),Xe}if(t.common.async)return Promise.all(i.map(async a=>{const r={...t,common:{...t.common,issues:[]},parent:null};return{result:await a._parseAsync({data:t.data,path:t.path,parent:r}),ctx:r}})).then(s);{let a;const r=[];for(const c of i){const l={...t,common:{...t.common,issues:[]},parent:null},d=c._parseSync({data:t.data,path:t.path,parent:l});if(d.status==="valid")return d;d.status==="dirty"&&!a&&(a={result:d,ctx:l}),l.common.issues.length&&r.push(l.common.issues)}if(a)return t.common.issues.push(...a.ctx.common.issues),a.result;const o=r.map(c=>new Wi(c));return Me(t,{code:le.invalid_union,unionErrors:o}),Xe}}get options(){return this._def.options}}uo.create=(n,e)=>new uo({options:n,typeName:qe.ZodUnion,...tt(e)});const Ci=n=>n instanceof Dl?Ci(n.schema):n instanceof Es?Ci(n.innerType()):n instanceof po?[n.value]:n instanceof bs?n.options:n instanceof Nl?gt.objectValues(n.enum):n instanceof go?Ci(n._def.innerType):n instanceof Cl?[void 0]:n instanceof Il?[null]:n instanceof zi?[void 0,...Ci(n.unwrap())]:n instanceof Ts?[null,...Ci(n.unwrap())]:n instanceof qf||n instanceof vo?Ci(n.unwrap()):n instanceof _o?Ci(n._def.innerType):[];class pd extends dt{_parse(e){const{ctx:t}=this._processInputParams(e);if(t.parsedType!==Re.object)return Me(t,{code:le.invalid_type,expected:Re.object,received:t.parsedType}),Xe;const i=this.discriminator,s=t.data[i],a=this.optionsMap.get(s);return a?t.common.async?a._parseAsync({data:t.data,path:t.path,parent:t}):a._parseSync({data:t.data,path:t.path,parent:t}):(Me(t,{code:le.invalid_union_discriminator,options:Array.from(this.optionsMap.keys()),path:[i]}),Xe)}get discriminator(){return this._def.discriminator}get options(){return this._def.options}get optionsMap(){return this._def.optionsMap}static create(e,t,i){const s=new Map;for(const a of t){const r=Ci(a.shape[e]);if(!r.length)throw new Error(`A discriminator value for key \`${e}\` could not be extracted from all schema options`);for(const o of r){if(s.has(o))throw new Error(`Discriminator property ${String(e)} has duplicate value ${String(o)}`);s.set(o,a)}}return new pd({typeName:qe.ZodDiscriminatedUnion,discriminator:e,options:t,optionsMap:s,...tt(i)})}}function Ll(n,e){const t=Qi(n),i=Qi(e);if(n===e)return{valid:!0,data:n};if(t===Re.object&&i===Re.object){const s=gt.objectKeys(e),a=gt.objectKeys(n).filter(o=>s.indexOf(o)!==-1),r={...n,...e};for(const o of a){const c=Ll(n[o],e[o]);if(!c.valid)return{valid:!1};r[o]=c.data}return{valid:!0,data:r}}else if(t===Re.array&&i===Re.array){if(n.length!==e.length)return{valid:!1};const s=[];for(let a=0;a<n.length;a++){const r=n[a],o=e[a],c=Ll(r,o);if(!c.valid)return{valid:!1};s.push(c.data)}return{valid:!0,data:s}}else return t===Re.date&&i===Re.date&&+n==+e?{valid:!0,data:n}:{valid:!1}}class ho extends dt{_parse(e){const{status:t,ctx:i}=this._processInputParams(e),s=(a,r)=>{if(sh(a)||sh(r))return Xe;const o=Ll(a.value,r.value);return o.valid?((ah(a)||ah(r))&&t.dirty(),{status:t.value,value:o.data}):(Me(i,{code:le.invalid_intersection_types}),Xe)};return i.common.async?Promise.all([this._def.left._parseAsync({data:i.data,path:i.path,parent:i}),this._def.right._parseAsync({data:i.data,path:i.path,parent:i})]).then(([a,r])=>s(a,r)):s(this._def.left._parseSync({data:i.data,path:i.path,parent:i}),this._def.right._parseSync({data:i.data,path:i.path,parent:i}))}}ho.create=(n,e,t)=>new ho({left:n,right:e,typeName:qe.ZodIntersection,...tt(t)});class Ms extends dt{_parse(e){const{status:t,ctx:i}=this._processInputParams(e);if(i.parsedType!==Re.array)return Me(i,{code:le.invalid_type,expected:Re.array,received:i.parsedType}),Xe;if(i.data.length<this._def.items.length)return Me(i,{code:le.too_small,minimum:this._def.items.length,inclusive:!0,exact:!1,type:"array"}),Xe;!this._def.rest&&i.data.length>this._def.items.length&&(Me(i,{code:le.too_big,maximum:this._def.items.length,inclusive:!0,exact:!1,type:"array"}),t.dirty());const a=[...i.data].map((r,o)=>{const c=this._def.items[o]||this._def.rest;return c?c._parse(new Si(i,r,i.path,o)):null}).filter(r=>!!r);return i.common.async?Promise.all(a).then(r=>En.mergeArray(t,r)):En.mergeArray(t,a)}get items(){return this._def.items}rest(e){return new Ms({...this._def,rest:e})}}Ms.create=(n,e)=>{if(!Array.isArray(n))throw new Error("You must pass an array of schemas to z.tuple([ ... ])");return new Ms({items:n,typeName:qe.ZodTuple,rest:null,...tt(e)})};class fo extends dt{get keySchema(){return this._def.keyType}get valueSchema(){return this._def.valueType}_parse(e){const{status:t,ctx:i}=this._processInputParams(e);if(i.parsedType!==Re.object)return Me(i,{code:le.invalid_type,expected:Re.object,received:i.parsedType}),Xe;const s=[],a=this._def.keyType,r=this._def.valueType;for(const o in i.data)s.push({key:a._parse(new Si(i,o,i.path,o)),value:r._parse(new Si(i,i.data[o],i.path,o)),alwaysSet:o in i.data});return i.common.async?En.mergeObjectAsync(t,s):En.mergeObjectSync(t,s)}get element(){return this._def.valueType}static create(e,t,i){return t instanceof dt?new fo({keyType:e,valueType:t,typeName:qe.ZodRecord,...tt(i)}):new fo({keyType:Ni.create(),valueType:e,typeName:qe.ZodRecord,...tt(t)})}}class dh extends dt{get keySchema(){return this._def.keyType}get valueSchema(){return this._def.valueType}_parse(e){const{status:t,ctx:i}=this._processInputParams(e);if(i.parsedType!==Re.map)return Me(i,{code:le.invalid_type,expected:Re.map,received:i.parsedType}),Xe;const s=this._def.keyType,a=this._def.valueType,r=[...i.data.entries()].map(([o,c],l)=>({key:s._parse(new Si(i,o,i.path,[l,"key"])),value:a._parse(new Si(i,c,i.path,[l,"value"]))}));if(i.common.async){const o=new Map;return Promise.resolve().then(async()=>{for(const c of r){const l=await c.key,d=await c.value;if(l.status==="aborted"||d.status==="aborted")return Xe;(l.status==="dirty"||d.status==="dirty")&&t.dirty(),o.set(l.value,d.value)}return{status:t.value,value:o}})}else{const o=new Map;for(const c of r){const l=c.key,d=c.value;if(l.status==="aborted"||d.status==="aborted")return Xe;(l.status==="dirty"||d.status==="dirty")&&t.dirty(),o.set(l.value,d.value)}return{status:t.value,value:o}}}}dh.create=(n,e,t)=>new dh({valueType:e,keyType:n,typeName:qe.ZodMap,...tt(t)});class qa extends dt{_parse(e){const{status:t,ctx:i}=this._processInputParams(e);if(i.parsedType!==Re.set)return Me(i,{code:le.invalid_type,expected:Re.set,received:i.parsedType}),Xe;const s=this._def;s.minSize!==null&&i.data.size<s.minSize.value&&(Me(i,{code:le.too_small,minimum:s.minSize.value,type:"set",inclusive:!0,exact:!1,message:s.minSize.message}),t.dirty()),s.maxSize!==null&&i.data.size>s.maxSize.value&&(Me(i,{code:le.too_big,maximum:s.maxSize.value,type:"set",inclusive:!0,exact:!1,message:s.maxSize.message}),t.dirty());const a=this._def.valueType;function r(c){const l=new Set;for(const d of c){if(d.status==="aborted")return Xe;d.status==="dirty"&&t.dirty(),l.add(d.value)}return{status:t.value,value:l}}const o=[...i.data.values()].map((c,l)=>a._parse(new Si(i,c,i.path,l)));return i.common.async?Promise.all(o).then(c=>r(c)):r(o)}min(e,t){return new qa({...this._def,minSize:{value:e,message:Ne.toString(t)}})}max(e,t){return new qa({...this._def,maxSize:{value:e,message:Ne.toString(t)}})}size(e,t){return this.min(e,t).max(e,t)}nonempty(e){return this.min(1,e)}}qa.create=(n,e)=>new qa({valueType:n,minSize:null,maxSize:null,typeName:qe.ZodSet,...tt(e)});class Dl extends dt{get schema(){return this._def.getter()}_parse(e){const{ctx:t}=this._processInputParams(e);return this._def.getter()._parse({data:t.data,path:t.path,parent:t})}}Dl.create=(n,e)=>new Dl({getter:n,typeName:qe.ZodLazy,...tt(e)});class po extends dt{_parse(e){if(e.data!==this._def.value){const t=this._getOrReturnCtx(e);return Me(t,{received:t.data,code:le.invalid_literal,expected:this._def.value}),Xe}return{status:"valid",value:e.data}}get value(){return this._def.value}}po.create=(n,e)=>new po({value:n,typeName:qe.ZodLiteral,...tt(e)});function Xf(n,e){return new bs({values:n,typeName:qe.ZodEnum,...tt(e)})}class bs extends dt{_parse(e){if(typeof e.data!="string"){const t=this._getOrReturnCtx(e),i=this._def.values;return Me(t,{expected:gt.joinValues(i),received:t.parsedType,code:le.invalid_type}),Xe}if(this._cache||(this._cache=new Set(this._def.values)),!this._cache.has(e.data)){const t=this._getOrReturnCtx(e),i=this._def.values;return Me(t,{received:t.data,code:le.invalid_enum_value,options:i}),Xe}return Wn(e.data)}get options(){return this._def.values}get enum(){const e={};for(const t of this._def.values)e[t]=t;return e}get Values(){const e={};for(const t of this._def.values)e[t]=t;return e}get Enum(){const e={};for(const t of this._def.values)e[t]=t;return e}extract(e,t=this._def){return bs.create(e,{...this._def,...t})}exclude(e,t=this._def){return bs.create(this.options.filter(i=>!e.includes(i)),{...this._def,...t})}}bs.create=Xf;class Nl extends dt{_parse(e){const t=gt.getValidEnumValues(this._def.values),i=this._getOrReturnCtx(e);if(i.parsedType!==Re.string&&i.parsedType!==Re.number){const s=gt.objectValues(t);return Me(i,{expected:gt.joinValues(s),received:i.parsedType,code:le.invalid_type}),Xe}if(this._cache||(this._cache=new Set(gt.getValidEnumValues(this._def.values))),!this._cache.has(e.data)){const s=gt.objectValues(t);return Me(i,{received:i.data,code:le.invalid_enum_value,options:s}),Xe}return Wn(e.data)}get enum(){return this._def.values}}Nl.create=(n,e)=>new Nl({values:n,typeName:qe.ZodNativeEnum,...tt(e)});class mo extends dt{unwrap(){return this._def.type}_parse(e){const{ctx:t}=this._processInputParams(e);if(t.parsedType!==Re.promise&&t.common.async===!1)return Me(t,{code:le.invalid_type,expected:Re.promise,received:t.parsedType}),Xe;const i=t.parsedType===Re.promise?t.data:Promise.resolve(t.data);return Wn(i.then(s=>this._def.type.parseAsync(s,{path:t.path,errorMap:t.common.contextualErrorMap})))}}mo.create=(n,e)=>new mo({type:n,typeName:qe.ZodPromise,...tt(e)});class Es extends dt{innerType(){return this._def.schema}sourceType(){return this._def.schema._def.typeName===qe.ZodEffects?this._def.schema.sourceType():this._def.schema}_parse(e){const{status:t,ctx:i}=this._processInputParams(e),s=this._def.effect||null,a={addIssue:r=>{Me(i,r),r.fatal?t.abort():t.dirty()},get path(){return i.path}};if(a.addIssue=a.addIssue.bind(a),s.type==="preprocess"){const r=s.transform(i.data,a);if(i.common.async)return Promise.resolve(r).then(async o=>{if(t.value==="aborted")return Xe;const c=await this._def.schema._parseAsync({data:o,path:i.path,parent:i});return c.status==="aborted"?Xe:c.status==="dirty"||t.value==="dirty"?Ia(c.value):c});{if(t.value==="aborted")return Xe;const o=this._def.schema._parseSync({data:r,path:i.path,parent:i});return o.status==="aborted"?Xe:o.status==="dirty"||t.value==="dirty"?Ia(o.value):o}}if(s.type==="refinement"){const r=o=>{const c=s.refinement(o,a);if(i.common.async)return Promise.resolve(c);if(c instanceof Promise)throw new Error("Async refinement encountered during synchronous parse operation. Use .parseAsync instead.");return o};if(i.common.async===!1){const o=this._def.schema._parseSync({data:i.data,path:i.path,parent:i});return o.status==="aborted"?Xe:(o.status==="dirty"&&t.dirty(),r(o.value),{status:t.value,value:o.value})}else return this._def.schema._parseAsync({data:i.data,path:i.path,parent:i}).then(o=>o.status==="aborted"?Xe:(o.status==="dirty"&&t.dirty(),r(o.value).then(()=>({status:t.value,value:o.value}))))}if(s.type==="transform")if(i.common.async===!1){const r=this._def.schema._parseSync({data:i.data,path:i.path,parent:i});if(!oa(r))return Xe;const o=s.transform(r.value,a);if(o instanceof Promise)throw new Error("Asynchronous transform encountered during synchronous parse operation. Use .parseAsync instead.");return{status:t.value,value:o}}else return this._def.schema._parseAsync({data:i.data,path:i.path,parent:i}).then(r=>oa(r)?Promise.resolve(s.transform(r.value,a)).then(o=>({status:t.value,value:o})):Xe);gt.assertNever(s)}}Es.create=(n,e,t)=>new Es({schema:n,typeName:qe.ZodEffects,effect:e,...tt(t)});Es.createWithPreprocess=(n,e,t)=>new Es({schema:e,effect:{type:"preprocess",transform:n},typeName:qe.ZodEffects,...tt(t)});class zi extends dt{_parse(e){return this._getType(e)===Re.undefined?Wn(void 0):this._def.innerType._parse(e)}unwrap(){return this._def.innerType}}zi.create=(n,e)=>new zi({innerType:n,typeName:qe.ZodOptional,...tt(e)});class Ts extends dt{_parse(e){return this._getType(e)===Re.null?Wn(null):this._def.innerType._parse(e)}unwrap(){return this._def.innerType}}Ts.create=(n,e)=>new Ts({innerType:n,typeName:qe.ZodNullable,...tt(e)});class go extends dt{_parse(e){const{ctx:t}=this._processInputParams(e);let i=t.data;return t.parsedType===Re.undefined&&(i=this._def.defaultValue()),this._def.innerType._parse({data:i,path:t.path,parent:t})}removeDefault(){return this._def.innerType}}go.create=(n,e)=>new go({innerType:n,typeName:qe.ZodDefault,defaultValue:typeof e.default=="function"?e.default:()=>e.default,...tt(e)});class _o extends dt{_parse(e){const{ctx:t}=this._processInputParams(e),i={...t,common:{...t.common,issues:[]}},s=this._def.innerType._parse({data:i.data,path:i.path,parent:{...i}});return co(s)?s.then(a=>({status:"valid",value:a.status==="valid"?a.value:this._def.catchValue({get error(){return new Wi(i.common.issues)},input:i.data})})):{status:"valid",value:s.status==="valid"?s.value:this._def.catchValue({get error(){return new Wi(i.common.issues)},input:i.data})}}removeCatch(){return this._def.innerType}}_o.create=(n,e)=>new _o({innerType:n,typeName:qe.ZodCatch,catchValue:typeof e.catch=="function"?e.catch:()=>e.catch,...tt(e)});class uh extends dt{_parse(e){if(this._getType(e)!==Re.nan){const i=this._getOrReturnCtx(e);return Me(i,{code:le.invalid_type,expected:Re.nan,received:i.parsedType}),Xe}return{status:"valid",value:e.data}}}uh.create=n=>new uh({typeName:qe.ZodNaN,...tt(n)});class qf extends dt{_parse(e){const{ctx:t}=this._processInputParams(e),i=t.data;return this._def.type._parse({data:i,path:t.path,parent:t})}unwrap(){return this._def.type}}class md extends dt{_parse(e){const{status:t,ctx:i}=this._processInputParams(e);if(i.common.async)return(async()=>{const a=await this._def.in._parseAsync({data:i.data,path:i.path,parent:i});return a.status==="aborted"?Xe:a.status==="dirty"?(t.dirty(),Ia(a.value)):this._def.out._parseAsync({data:a.value,path:i.path,parent:i})})();{const s=this._def.in._parseSync({data:i.data,path:i.path,parent:i});return s.status==="aborted"?Xe:s.status==="dirty"?(t.dirty(),{status:"dirty",value:s.value}):this._def.out._parseSync({data:s.value,path:i.path,parent:i})}}static create(e,t){return new md({in:e,out:t,typeName:qe.ZodPipeline})}}class vo extends dt{_parse(e){const t=this._def.innerType._parse(e),i=s=>(oa(s)&&(s.value=Object.freeze(s.value)),s);return co(t)?t.then(s=>i(s)):i(t)}unwrap(){return this._def.innerType}}vo.create=(n,e)=>new vo({innerType:n,typeName:qe.ZodReadonly,...tt(e)});var qe;(function(n){n.ZodString="ZodString",n.ZodNumber="ZodNumber",n.ZodNaN="ZodNaN",n.ZodBigInt="ZodBigInt",n.ZodBoolean="ZodBoolean",n.ZodDate="ZodDate",n.ZodSymbol="ZodSymbol",n.ZodUndefined="ZodUndefined",n.ZodNull="ZodNull",n.ZodAny="ZodAny",n.ZodUnknown="ZodUnknown",n.ZodNever="ZodNever",n.ZodVoid="ZodVoid",n.ZodArray="ZodArray",n.ZodObject="ZodObject",n.ZodUnion="ZodUnion",n.ZodDiscriminatedUnion="ZodDiscriminatedUnion",n.ZodIntersection="ZodIntersection",n.ZodTuple="ZodTuple",n.ZodRecord="ZodRecord",n.ZodMap="ZodMap",n.ZodSet="ZodSet",n.ZodFunction="ZodFunction",n.ZodLazy="ZodLazy",n.ZodLiteral="ZodLiteral",n.ZodEnum="ZodEnum",n.ZodEffects="ZodEffects",n.ZodNativeEnum="ZodNativeEnum",n.ZodOptional="ZodOptional",n.ZodNullable="ZodNullable",n.ZodDefault="ZodDefault",n.ZodCatch="ZodCatch",n.ZodPromise="ZodPromise",n.ZodBranded="ZodBranded",n.ZodPipeline="ZodPipeline",n.ZodReadonly="ZodReadonly"})(qe||(qe={}));const Ct=Ni.create,ms=ca.create,Lr=Pl.create,zx=kl.create;rs.create;const Hx=_i.create,st=Kt.create,Gx=uo.create,Vx=pd.create;ho.create;Ms.create;const Wx=fo.create,Ut=po.create,ei=bs.create;mo.create;zi.create;Ts.create;const hh=ei(["bakery_main","qixia_street","forest_stream"]),Zx=ei(["down","up","left","right"]),fh=ei(["campfire","claypot","copperpot","wok","noodle","grill","fryer","oven"]),$x=ei(["board","mill","jar","slicer","oilpot"]),Xx=ei(["cut_chunk","cut_slice","cut_shred","cut_mince","mill","marinate","slice_roll","render_oil","simmer_broth"]),qx=st({cut:ei(["chunk","slice","shred","mince"]).optional(),marinated:Lr().optional(),milled:Lr().optional(),oilBase:Lr().optional(),brothBase:Lr().optional()}).optional(),en=ms().int().safe().nonnegative().max(1e9);Vx("t",[st({t:Ut("hello"),seq:en,d:st({token:Ct().max(128).optional(),invite:Ct().max(64).optional(),nickname:Ct().min(1).max(16).optional(),clientVersion:Ct().max(24).default("0.1.0")})}),st({t:Ut("move"),seq:en,d:st({x:ms().finite(),y:ms().finite(),dir:Zx,yaw:ms().finite().optional(),viewMode:ei(["1p","3p"]).optional(),anim:ei(["idle","walk","work"]).default("idle")})}),st({t:Ut("zone.enter"),seq:en,d:st({zoneId:hh,fromZone:hh.optional(),portalId:Ct().min(1).max(64).optional()})}),st({t:Ut("tray.interact"),seq:en,d:st({trayId:Ct().min(1).max(64),mode:ei(["put","take"]),putKind:ei(["sort","dish"]).optional(),dishStackKey:Ct().min(1).max(160).optional()})}),st({t:Ut("act"),seq:en,d:st({target:Ct().min(1).max(64),action:Ct().min(1).max(40),extra:Wx(zx()).optional()})}),st({t:Ut("prep.submit"),seq:en,d:st({stationId:$x,op:Xx,itemId:Ct().min(1).max(64),stackKey:Ct().min(1).max(160).optional()})}),st({t:Ut("cook.submit"),seq:en,d:st({stationId:fh,items:Hx(st({id:Ct().min(1).max(64),stars:Gx([Ut(1),Ut(2),Ut(3),Ut(4)]),prep:qx})).min(1).max(5),baseId:Ct().min(1).max(64).optional(),garnishId:Ct().min(1).max(64).optional()})}),st({t:Ut("cook.claim"),seq:en,d:st({stationId:fh})}),st({t:Ut("fish.cast"),seq:en,d:st({spotId:Ct().min(1).max(64)})}),st({t:Ut("fish.catch"),seq:en,d:st({spotId:Ct().min(1).max(64),castId:Ct().min(1).max(40).optional(),ringDelta:ms().finite().min(0).max(100)})}),st({t:Ut("forage.pick"),seq:en,d:st({propId:Ct().min(1).max(64)})}),st({t:Ut("shop.buy"),seq:en,d:st({itemId:Ct().min(1).max(64),count:ms().int().min(1).max(20).default(1)})}),st({t:Ut("item.eat"),seq:en,d:st({stackKey:Ct().min(1).max(160)})}),st({t:Ut("flea.sell"),seq:en,d:st({stallId:Ct().min(1).max(64),stackKey:Ct().min(1).max(160)})}),st({t:Ut("gourmet.deliver"),seq:en,d:st({stackKey:Ct().min(1).max(160)})}),st({t:Ut("npc.talk"),seq:en,d:st({npcId:Ct().min(1).max(64)})}),st({t:Ut("npc.gift"),seq:en,d:st({npcId:Ct().min(1).max(64),itemId:Ct().min(1).max(64)})}),st({t:Ut("shop.toggle"),seq:en,d:st({mode:ei(["closed","open","managed"])})}),st({t:Ut("ping"),seq:en,d:st({ts:ms().finite()})})]);function Yx(n){const e=Math.max(0,Math.min(1,n));return e*e*(3-2*e)}class Kx{camera;heldAnchor;mode="1p";yaw=-Math.PI*.18;pitch=-.22;thirdPersonDist=3.55;blend=0;transitionFrom=0;transitionProgress=1;transitionDuration=.35;bobTime=0;constructor(e){this.camera=new zn(70,e,.1,120),this.heldAnchor=new Ue,this.heldAnchor.position.set(.38,-.25,-.68),this.heldAnchor.rotation.set(.24,-.45,.08),this.camera.add(this.heldAnchor)}getBlend(){return this.blend}toggleMode(){return this.setMode(this.mode==="1p"?"3p":"1p"),this.mode}setMode(e){this.mode!==e&&(this.mode=e,this.transitionFrom=this.blend,this.transitionProgress=0,e==="1p"&&(this.pitch=Math.max(-.55,Math.min(.45,this.pitch))))}rotate(e,t){this.yaw+=e;const i=this.mode==="1p"?-.95:-.82,s=this.mode==="1p"?.65:-.18;this.pitch=Math.max(i,Math.min(s,this.pitch+t))}zoom(e){this.thirdPersonDist=Math.max(3,Math.min(7.2,this.thirdPersonDist+e))}getForwardXZ(){return{fx:Math.sin(this.yaw),fz:-Math.cos(this.yaw)}}update(e,t,i,s,a,r=!0){const o=this.mode==="1p"?0:1;if(this.transitionProgress<1){this.transitionProgress=Math.min(1,this.transitionProgress+e/this.transitionDuration);const y=Yx(this.transitionProgress);this.blend=this.transitionFrom+(o-this.transitionFrom)*y}else this.blend=o;const{fx:c,fz:l}=this.getForwardXZ(),d=new O(t,1.52,i),u=new O(t+c*Math.cos(this.pitch)*4,1.52+Math.sin(this.pitch)*4,i+l*Math.cos(this.pitch)*4),h=Math.max(.32,Math.min(.72,-this.pitch+.18)),p=this.thirdPersonDist;let _=p;for(let y=.8;y<=p;y+=.25){const T=t-c*y*Math.cos(h),w=i-l*y*Math.cos(h);if(!(r&&Math.abs(w-13.15)<.7&&T>=8&&T<=22)&&s(Math.floor(T+.5),Math.floor(w+.5))){_=Math.max(1.6,y-.35);break}}const v=new O(t-c*_*Math.cos(h),1.05+_*Math.sin(h),i-l*_*Math.cos(h)),m=new O(t+c*1.15,.96,i+l*1.15);this.camera.position.lerpVectors(d,v,this.blend);const f=new O().lerpVectors(u,m,this.blend);this.camera.lookAt(f),a.visible=this.blend>.14,this.heldAnchor.visible=this.blend<.35,this.bobTime+=e,this.heldAnchor.position.y=-.25+Math.sin(this.bobTime*2.2)*.008,this.heldAnchor.rotation.z=.08+Math.sin(this.bobTime*1.4)*.02}resize(e){this.camera.aspect=e,this.camera.updateProjectionMatrix()}}const ph=[{dx:0,dy:1,dir:"down"},{dx:0,dy:-1,dir:"up"},{dx:-1,dy:0,dir:"left"},{dx:1,dy:0,dir:"right"}];function Jx(n,e,t,i,s,a=400){const r=Math.max(0,Math.min(n-1,Math.round(i.x))),o=Math.max(0,Math.min(e-1,Math.round(i.y))),c=Math.max(0,Math.min(n-1,Math.round(s.x))),l=Math.max(0,Math.min(e-1,Math.round(s.y)));let d=[];if(t(c,l))d=[{x:c,y:l}];else{for(const f of ph){const y=c+f.dx,T=l+f.dy;y>=0&&T>=0&&y<n&&T<e&&t(y,T)&&d.push({x:y,y:T})}d.sort((f,y)=>Math.hypot(f.x-r,f.y-o)-Math.hypot(y.x-r,y.y-o))}if(d.length===0)return[];const u=new Set(d.map(f=>`${f.x},${f.y}`)),h=`${r},${o}`;if(u.has(h))return[];const p=[{x:r,y:o}],_=new Set([h]),v=new Map;let m=0;for(;p.length>0&&m<a;){m+=1;const f=p.shift(),y=`${f.x},${f.y}`;if(u.has(y)){const T=[];let w=y;for(;w&&w!==h;){const[P,S]=w.split(",").map(Number);T.push({x:P??0,y:S??0}),w=v.get(w)}return T.reverse(),T}for(const T of ph){const w=f.x+T.dx,P=f.y+T.dy;if(w<0||P<0||w>=n||P>=e||!t(w,P))continue;const S=`${w},${P}`;_.has(S)||(_.add(S),v.set(S,y),p.push({x:w,y:P}))}}return[]}const Yf="nongfu_mp_last_url",Kf="nongfu_mp_last_nick",mh="ws://127.0.0.1:8080/ws",Qx={tauri:"桌面客户端 (Tauri)","capacitor-android":"安卓客户端 (Capacitor)","capacitor-ios":"iOS 客户端 (Capacitor)","pwa-standalone":"全屏桌面应用 (PWA)",browser:"浏览器网页版"},jx={windows:"Windows",android:"Android",ios:"iPhone / iPadOS",macos:"macOS",linux:"Linux"};let js=null,gh=!1;function eS(){if(typeof window>"u")return{userAgent:"",platform:"",maxTouchPoints:0,isTauri:!1,capacitorPlatform:null,displayModeStandalone:!1,navigatorStandalone:!1,coarsePointer:!1};const n=window,e=typeof navigator<"u"?navigator:void 0,t=window.location?.hostname??"",i=window.location?.protocol??"",s=!!(n.__TAURI_INTERNALS__||n.__TAURI__||t==="tauri.localhost");let a=null;const r=n.Capacitor;if(r&&typeof r.getPlatform=="function"){const d=r.getPlatform();(typeof r.isNativePlatform=="function"?r.isNativePlatform():d==="android"||d==="ios")&&(d==="android"||d==="ios")&&(a=d)}else i==="capacitor:"&&(a="ios");const o=typeof window.matchMedia=="function"?window.matchMedia("(display-mode: standalone)").matches:!1,c=!!e?.standalone,l=typeof window.matchMedia=="function"?window.matchMedia("(pointer: coarse)").matches:!1;return{userAgent:e?.userAgent??"",platform:e?.platform??"",maxTouchPoints:e?.maxTouchPoints??0,isTauri:s,capacitorPlatform:a,displayModeStandalone:o,navigatorStandalone:c,coarsePointer:l}}function ko(n){const e=eS(),t=e.userAgent,i=e.platform,s=e.capacitorPlatform?e.capacitorPlatform.toLowerCase():null;let a="linux";s==="android"||/android/i.test(t)?a="android":s==="ios"||/iphone|ipad|ipod/i.test(t)||i==="MacIntel"&&e.maxTouchPoints>1?a="ios":/win/i.test(i)||/windows/i.test(t)?a="windows":(/mac/i.test(i)||/macintosh|mac os x/i.test(t))&&(a="macos");let r="browser";e.isTauri?r="tauri":s==="android"?r="capacitor-android":s==="ios"?r="capacitor-ios":(e.displayModeStandalone||e.navigatorStandalone)&&(r="pwa-standalone");const o=r==="tauri"||r==="capacitor-android"||r==="capacitor-ios",c=o||r==="pwa-standalone",l=a==="android"||a==="ios",d=e.coarsePointer||e.maxTouchPoints>0||l;return{shell:r,os:a,isTouch:d,isNativeShell:o,isStandalone:c,isMobileOS:l,shellLabel:Qx[r],osLabel:jx[a]}}function Hi(n){if(!n)return null;const e=n.trim();if(!e||/^wss?:\/\/(?:[/?#]|$)/i.test(e))return null;try{const t=new URL(e);return t.protocol!=="ws:"&&t.protocol!=="wss:"||!t.hostname||t.username||t.password?null:t.toString()}catch{return null}}function tS(n){const e=Hi(n.currentUrl);if(e)return e;const t=Hi(n.savedUrl);if(t)return t;const i=Hi(n.presetUrl);if(i)return i;const s=n.shell??"browser",a=s==="tauri"||s==="capacitor-android"||s==="capacitor-ios",r=(n.locationProtocol??"").trim().toLowerCase(),o=(n.locationHostname??"").trim().toLowerCase(),c=(n.locationHost??o).trim(),l=(n.locationPort??"").trim();return!a&&o.length>0&&o!=="localhost"&&o!=="127.0.0.1"&&o!=="tauri.localhost"&&!o.endsWith(".github.io")&&(r==="http:"||r==="https:")?l==="5173"||l==="4173"?r==="http:"?`ws://${o.includes(":")&&!o.startsWith("[")?`[${o}]`:o}:8080/ws`:mh:`${r==="https:"?"wss":"ws"}://${c||o}/ws`:mh}function Jf(n,e){return(e==="browser"||e==="pwa-standalone")&&n.toLowerCase()==="https:"}function $r(n,e,t){if(!Jf(e,t))return!1;const i=Hi(n);return!!(i&&i.startsWith("ws://"))}function nS(n,e,t){if(t==="tauri"||t==="capacitor-android"||t==="capacitor-ios")return!1;const i=n.trim().toLowerCase(),s=e.trim().toLowerCase();return i==="https:"||s==="localhost"||s==="127.0.0.1"}function iS(){if(typeof window>"u")return null;try{return Hi(window.localStorage.getItem(Yf))}catch{return null}}function sS(n){if(typeof window>"u")return;const e=Hi(n);if(e)try{window.localStorage.setItem(Yf,e)}catch{}}function aS(){if(typeof window>"u")return null;try{const n=window.localStorage.getItem(Kf)?.trim();return n?n.slice(0,16):null}catch{return null}}function rS(n){if(typeof window>"u")return;const e=n.trim().slice(0,16);if(e)try{window.localStorage.setItem(Kf,e)}catch{}}function oS(){return js!==null}async function cS(){if(!js)return"unavailable";const n=js;js=null;try{return await n.prompt(),(await n.userChoice).outcome==="accepted"?"accepted":"dismissed"}catch{return"unavailable"}}function lS(){if(gh||typeof window>"u")return;gh=!0;const n=ko();if(n.isNativeShell)return;window.addEventListener("beforeinstallprompt",s=>{s.preventDefault(),js=s}),window.addEventListener("appinstalled",()=>{js=null});const e=window.location?.protocol??"",t=window.location?.hostname??"";if(nS(e,t,n.shell)&&typeof navigator<"u"&&"serviceWorker"in navigator){const s=()=>{navigator.serviceWorker.register("./sw.js",{scope:"./"}).catch(()=>{})};document.readyState==="complete"?s():window.addEventListener("load",s,{once:!0})}}const dS={},Ul={campfire:"营火铁锅",claypot:"砂锅汤煲",copperpot:"铜火锅",wok:"大铁炒锅",noodle:"煮面大釜",grill:"果木炭烤架",fryer:"滚油炸锅",oven:"砖石烘焙窑"},uS=new Set(["seasoning_05","seasoning_06","seasoning_11","seasoning_12","seasoning_13","seasoning_14","seasoning_03","seasoning_08","meat_24","grain_08"]),hS=new Set(["seasoning_03","seasoning_05","seasoning_06","seasoning_08","seasoning_11","seasoning_12","seasoning_13","seasoning_14"]),_h=new Set(["veg_18","veg_19","seasoning_07","veg_21","wild_18"]);function ct(n){return n.replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e])}function Gi(n){const e=El(n.prep),t=n.name??si.get(n.itemId)?.name??n.itemId;return`${"★".repeat(n.stars)} ${t}${e?`<span class="m2-badge prep">${ct(e)}</span>`:""}`}function yo(n){const{store:e}=n,t=e.getDishes(),i=e.getIngredients(),s=Math.round(Tl(e.save.vitals)*100),a=t.length===0?'<p style="color:#755843;font-size:12px;">还没有成品菜，去厨房备菜下锅做一道吧</p>':t.map(({key:o,item:c})=>`
            <div class="m2-row">
              <div><strong>${Gi(c)}</strong> <span class="m2-badge">×${c.count}</span></div>
              <div style="display:flex;gap:6px;">
                <button class="paper-btn secondary" data-bag-hold="${ct(o)}" data-bag-name="${ct(c.name??"")}">端手上</button>
                <button class="paper-btn" data-bag-eat="${ct(o)}">吃掉</button>
              </div>
            </div>`).join(""),r=i.map(({key:o,item:c})=>`
      <div class="m2-cell">
        <span class="m2-cell-name">${Gi(c)} <span class="m2-badge">×${c.count}</span></span>
        <button class="paper-btn secondary" data-bag-eat="${ct(o)}" style="padding:3px 8px;font-size:11px;flex-shrink:0;">尝一口</button>
      </div>`).join("");n.openModal("🎒 随身背包",`<div class="m2-kpi-strip">
       <div class="m2-kpi">
         <span class="m2-kpi-label">🍙 饱腹</span>
         <span class="m2-kpi-val">${Math.round(e.save.vitals.hunger)} / 100</span>
       </div>
       <div class="m2-kpi">
         <span class="m2-kpi-label">💧 口渴</span>
         <span class="m2-kpi-val">${Math.round(e.save.vitals.thirst)} / 100</span>
       </div>
       <div class="m2-kpi">
         <span class="m2-kpi-label">🏃 移速</span>
         <span class="m2-kpi-val">${s}%</span>
       </div>
     </div>
     <div class="m2-section">
       <div class="m2-section-title">🍲 成品料理（${t.reduce((o,c)=>o+c.item.count,0)}）</div>
       <div class="m2-card">${a}</div>
     </div>
     <div class="m2-section">
       <div class="m2-section-title">🥬 食材与半成品（共 ${i.reduce((o,c)=>o+c.item.count,0)} 份）</div>
       <div class="m2-card">${r?`<div class="m2-grid-2">${r}</div>`:'<p style="color:#755843;">背包空空如也，去后院收点菜</p>'}</div>
     </div>`),document.querySelectorAll("[data-bag-hold]").forEach(o=>{o.addEventListener("click",()=>{const c=o.dataset.bagHold,l=o.dataset.bagName||"成品菜";n.setHeldItem("dish",l,c),n.closeModal(),n.showToast(`已端起「${l}」，走到等菜餐桌按 E 即可上菜`)})}),document.querySelectorAll("[data-bag-eat]").forEach(o=>{o.addEventListener("click",()=>{const c=o.dataset.bagEat;if(n.mp?.isConnected()){n.mp.request("item.eat",{stackKey:c}).then(d=>{d.ok?(n.store.save.vitals.hunger=Math.min(100,n.store.save.vitals.hunger+18),n.store.save.vitals.thirst=Math.min(100,n.store.save.vitals.thirst+10),n.showToast(`吃掉了「${String(d.d.name??"食物")}」，饱腹/口渴已回复`),yo(n)):n.showToast(String(d.d.error??"进食失败"))});return}const l=e.eatItemByKey(c);l.ok&&(n.showToast(`吃掉了「${l.name}」，饱腹/口渴已回复`),yo(n))})})}function Qf(n,e){const t=xl.find(c=>c.id===e)??xl[0],i=Ml[e]??Ml.board,s=n.store.getIngredients();let a=s[0]?.key??"",r=i[0].op;const o=()=>{const c=s.map(({key:u,item:h})=>`<button class="paper-btn secondary ${a===u?"active":""}" data-prep-item="${ct(u)}">${Gi(h)} ×${h.count}</button>`).join(""),l=i.map(u=>`<button class="paper-btn secondary ${r===u.op?"active":""}" data-prep-op="${u.op}">${ct(u.label)}</button>`).join(""),d=i.find(u=>u.op===r)??i[0];n.openModal(`🔪 ${t.name}`,`<p style="color:#755843;font-size:12px;">${ct(t.desc)}（每次消耗 1 份原料，产出带工序标记的半成品）</p>
       <div class="m2-section">
         <div class="m2-section-title">① 选食材</div>
         <div class="chip-grid">${c||'<span style="color:#755843;">没有食材了</span>'}</div>
       </div>
       <div class="m2-section">
         <div class="m2-section-title">② 选工序</div>
         <div class="chip-grid">${l}</div>
         <p style="margin-top:6px;font-size:12px;color:#2f695e;">${ct(d.hint)}</p>
       </div>
       <div style="margin-top:12px;display:flex;justify-content:flex-end;">
         <button class="paper-btn mint" id="confirmPrepBtn" ${a?"":"disabled"}>开始备菜</button>
       </div>`),document.querySelectorAll("[data-prep-item]").forEach(u=>{u.addEventListener("click",()=>{a=u.dataset.prepItem,o()})}),document.querySelectorAll("[data-prep-op]").forEach(u=>{u.addEventListener("click",()=>{r=u.dataset.prepOp,o()})}),document.getElementById("confirmPrepBtn")?.addEventListener("click",()=>{if(n.mp?.isConnected()){const p=s.find(_=>_.key===a);if(!p)return;n.mp.request("prep.submit",{stationId:e,op:r,itemId:p.item.itemId,stackKey:a}).then(_=>{if(!_.ok){n.showToast(String(_.d.error??"备菜失败"));return}const v=_.d.output;n.showToast(`备菜完成：「${v?.name??p.item.name??"食材"}」已标记为【${El(v?.prep)}】`),n.closeModal()});return}const u=n.store.runPrep(e,r,a);if(!u.ok){n.showToast(u.error??"备菜失败");return}const h=El(u.output?.prep);n.showToast(`备菜完成：「${u.output?.name}」已标记为【${h}】`),n.closeModal()})};o()}function jf(n,e,t=Date.now()){const{store:i}=n,s=i.save.stoves[e],a=Ul[e]??e;if(s.status==="cooking"&&s.result){const v=Math.max(1e3,(s.durationSec??4)*1e3),m=Math.max(1,Math.ceil(((s.finishAtMs??t)-t)/1e3)),f=Math.min(100,Math.max(4,Math.round((t-(s.startedAtMs??t))/v*100)));n.openModal(`🍲 ${a} · 烹调中`,`<div class="m2-card">
         <strong>${ct(s.result.name)}</strong>
         <span class="m2-badge cooking">剩余约 ${m} 秒</span>
         <div class="m2-progress"><i style="width:${f}%"></i></div>
         <p style="margin-top:8px;font-size:12px;color:#755843;">无需盯火候条，你可以直接关弹窗去种菜或整理托盘，熟了会自动保温冒热气，永不糊锅。</p>
       </div>`);return}if(s.status==="ready"&&s.result){const v=s.result;n.openModal(`✨ ${a} · 已保温出锅`,`<div class="m2-card">
         <div style="font-size:15px;font-weight:800;">${ct(v.name)} <span class="m2-badge ready">${"★".repeat(v.stars)}</span></div>
         <p style="margin-top:4px;font-size:12px;color:#755843;">基础价 ${v.basePrice} 金币 · 已自动保温</p>
         <ul style="margin:6px 0 0 18px;font-size:12px;">
           ${v.breakdown.notes.map(f=>`<li>${ct(f)}</li>`).join("")}
         </ul>
         <div style="margin-top:12px;display:flex;gap:8px;flex-wrap:wrap;">
           <button class="paper-btn mint" id="claimDishBtn">取出并端在手上</button>
           <button class="paper-btn secondary" id="claimDishToBagBtn">收入背包</button>
         </div>
       </div>`);const m=f=>{n.mp.request("cook.claim",{stationId:e}).then(y=>{if(!y.ok){n.showToast(String(y.d.error??"取菜失败"));return}const T=y.d.dish;T&&(f?(n.setHeldItem("dish",T.name,ii(T)),n.showToast(`端起了「${"★".repeat(T.stars)} ${T.name}」，去餐桌或跳蚤货架用吧`)):n.showToast(`已将「${T.name}」收入背包`)),n.closeModal()})};document.getElementById("claimDishBtn")?.addEventListener("click",()=>{if(n.mp?.isConnected()){m(!0);return}const f=i.claimStove(e);f.ok&&f.dish&&(n.setHeldItem("dish",f.dish.name,ii(f.dish)),n.showToast(`端起了「${"★".repeat(f.dish.stars)} ${f.dish.name}」，去餐桌按 E 上菜`)),n.closeModal()}),document.getElementById("claimDishToBagBtn")?.addEventListener("click",()=>{if(n.mp?.isConnected()){m(!1);return}const f=i.claimStove(e);f.ok&&f.dish&&n.showToast(`已将「${f.dish.name}」收入背包`),n.closeModal()});return}const r=i.getIngredients(),o=r.filter(({item:v})=>uS.has(v.itemId)),c=r.filter(({item:v})=>_h.has(v.itemId)),l=ra.filter(v=>v.station===e).slice(0,4),d=i.save.memories.filter(v=>v.stationId===e),u=new Set;let h="",p="";const _=()=>{const v=r.filter(({key:S})=>u.has(S)).map(({item:S})=>({id:S.itemId,stars:S.stars,prep:S.prep})),m=o.find(S=>S.key===h)?.item,f=c.find(S=>S.key===p)?.item,y=v.length>0?Gf({station:e,items:v,baseId:m?.itemId,garnishId:f?.itemId}):null,T=d.length===0?"":`<div class="m2-section">
             <div class="m2-section-title">📒 本锅记忆谱（一键按原工序复刻）</div>
             <div class="chip-grid">
               ${d.map(S=>`<button class="paper-btn secondary" data-mem-id="${ct(S.id)}">${ct(S.name)} ${"★".repeat(S.stars)}</button>`).join("")}
             </div>
           </div>`,w=l.map(S=>`<span class="m2-badge" style="margin-left:0;">${ct(S.name)}：${ct(S.needZh)}</span>`).join(""),P=y?[y.breakdown.ingredientScore>0,y.breakdown.prepScore>0,y.breakdown.stationAndBaseScore>0,y.breakdown.garnishOrDuoScore>0]:[];n.openModal(`🍳 ${a}（无火候条 · 永不糊锅）`,`${T}
       <div class="m2-section" style="margin-top:${d.length?"10px":"0"};">
         <div class="m2-section-title">✨ 推荐菜谱速查</div>
         <div class="m2-recipe-hints">${w}</div>
       </div>
       <div class="m2-section">
         <div class="m2-section-title">① 主辅料（点选 1–5 样）</div>
         <div class="chip-grid">
           ${r.filter(({item:S})=>!_h.has(S.itemId)&&!hS.has(S.itemId)).map(({key:S,item:g})=>`<button class="paper-btn secondary ${u.has(S)?"active":""}" data-cook-ing="${ct(S)}">${Gi(g)} ×${g.count}</button>`).join("")}
         </div>
       </div>
       <div class="m2-section">
         <div class="m2-section-title">② 底油 / 高汤 / 酱底（可选，契合厨具 +1 星）</div>
         <div class="chip-grid">
           <button class="paper-btn secondary ${h===""?"active":""}" data-cook-base="">不放</button>
           ${o.map(({key:S,item:g})=>`<button class="paper-btn secondary ${h===S?"active":""}" data-cook-base="${ct(S)}">${Gi(g)} ×${g.count}</button>`).join("")}
         </div>
       </div>
       <div class="m2-section">
         <div class="m2-section-title">③ 点睛小料（可选，提香 +1 星）</div>
         <div class="chip-grid">
           <button class="paper-btn secondary ${p===""?"active":""}" data-cook-garnish="">不撒</button>
           ${c.map(({key:S,item:g})=>`<button class="paper-btn secondary ${p===S?"active":""}" data-cook-garnish="${ct(S)}">${Gi(g)} ×${g.count}</button>`).join("")}
         </div>
       </div>
       <div class="m2-card">
         ${y?`<strong>预期出锅：${ct(y.name)} <span class="m2-badge ready">${"★".repeat(y.stars)}</span></strong>
                <div class="m2-star-grid">
                  ${y.breakdown.notes.map((S,g)=>`<div class="m2-star-cell ${P[g]?"hit":""}">${P[g]?"✓ ":"· "}${ct(S)}</div>`).join("")}
                </div>`:'<span style="font-size:12px;color:#755843;">先选 1–5 样主辅料，这里会实时亮出四维厨艺得分卡片</span>'}
       </div>
       <div class="m2-footer-bar">
         <label style="font-size:12px;color:#755843;">
           <input type="checkbox" id="saveMemoryChk" checked /> 存入本锅记忆谱
         </label>
         <button class="paper-btn mint" id="startCookBtn" ${u.size===0?"disabled":""}>开做（自动保温）</button>
       </div>`),document.querySelectorAll("[data-cook-ing]").forEach(S=>{S.addEventListener("click",()=>{const g=S.dataset.cookIng;u.has(g)?u.delete(g):u.size<5?u.add(g):n.showToast("单锅最多放 5 样食材"),_()})}),document.querySelectorAll("[data-cook-base]").forEach(S=>{S.addEventListener("click",()=>{h=S.dataset.cookBase,_()})}),document.querySelectorAll("[data-cook-garnish]").forEach(S=>{S.addEventListener("click",()=>{p=S.dataset.cookGarnish,_()})}),document.querySelectorAll("[data-mem-id]").forEach(S=>{S.addEventListener("click",()=>{if(n.mp?.isConnected()){n.showToast("联机模式下请手动选料提交服务端校验");return}const g=d.find(R=>R.id===S.dataset.memId);if(!g)return;const E=i.cookFromMemory(g,Date.now());if(!E.ok){n.showToast(E.error??"复刻失败");return}n.showToast(`按记忆谱开做「${g.name}」，熟了自动保温`),n.closeModal()})}),document.getElementById("startCookBtn")?.addEventListener("click",()=>{if(n.mp?.isConnected()){const E=Array.from(u).map(k=>r.find(L=>L.key===k)?.item).filter(k=>!!k).map(k=>({id:k.itemId,stars:k.stars,prep:k.prep})),R=h?r.find(k=>k.key===h)?.item:void 0,M=p?r.find(k=>k.key===p)?.item:void 0;if(E.length===0){n.showToast("至少选 1 样食材再下锅");return}n.mp.request("cook.submit",{stationId:e,items:E,baseId:R?.itemId,garnishId:M?.itemId}).then(k=>{if(!k.ok){n.showToast(String(k.d.error??"开做失败"));return}const L=k.d.result;n.showToast(`「${L?.name??"料理"}」下锅啦！服务端已锁定火候，熟了自动保温`),n.closeModal()});return}const S=document.getElementById("saveMemoryChk")?.checked,g=i.startCook(e,Array.from(u),h||void 0,p||void 0,Date.now());if(!g.ok){n.showToast(g.error??"开做失败");return}S&&g.memoryCandidate&&i.saveMemory(g.memoryCandidate),n.showToast(`「${g.result?.name}」下锅啦！无需盯火候，熟了自动提醒保温`),n.closeModal()})};_()}function fS(n,e){const t=n.store.tables[e];if(!t||!t.order)return;const i=n.store.getDishes(),s=n.getHeldDishKey(),a=t.order;n.openModal(`🍽 ${e==="table_1"?"1":"2"}号桌 · ${ct(a.guestName)}`,`<div class="m2-card">
       <p>客人想吃：<strong>${ct(a.recipeName)}</strong>（正中点单结算 <strong>×1.5</strong>）</p>
       <p style="margin-top:4px;font-size:12px;color:#755843;">${a.guestType==="tourist"?"外地游客 · 小费 ×1.15":"栖霞镇街坊熟客"}</p>
     </div>
     <div class="m2-section">
       <div class="m2-section-title">选择要端上的成品菜</div>
       <div class="m2-card">
         ${i.length===0?'<p style="font-size:12px;color:#755843;">背包里还没有成品菜，先去厨房做一锅吧</p>':i.map(({key:r,item:o})=>`
                   <div class="m2-row">
                     <div>${Gi(o)} <span class="m2-badge">×${o.count}</span>${o.itemId===a.recipeId?'<span class="m2-badge ready">正中点单</span>':""}</div>
                     <button class="paper-btn mint" data-serve-key="${ct(r)}">${s===r?"端上这盘":"上菜"}</button>
                   </div>`).join("")}
       </div>
     </div>`),document.querySelectorAll("[data-serve-key]").forEach(r=>{r.addEventListener("click",()=>{const o=n.store.serveDish(e,r.dataset.serveKey,n.getSeason());if(!o.ok){n.showToast(o.error??"上菜失败");return}n.setHeldItem("none"),n.onWorldSync?.(),n.showToast(`上菜成功！${o.note}，金币 +${o.earnedCoins}，口碑 +${o.repGain}`),n.closeModal()})})}function gd(n,e=Date.now()){const{store:t}=n,i=t.save.journal,s=Vf(i),a=Object.keys(Ul).map(r=>{const o=t.save.stoves[r],c=o.status==="ready"?'<span class="m2-badge ready">已保温</span>':o.status==="cooking"?`<span class="m2-badge cooking">${Math.max(1,Math.ceil(((o.finishAtMs??e)-e)/1e3))}s</span>`:'<span class="m2-badge">空闲</span>';return`<div class="m2-cell"><span class="m2-cell-name">${Ul[r]}</span>${c}</div>`}).join("");n.openModal("📖 《农夫乐事》手账 · 阶段 1",`<div class="m2-kpi-strip">
       <div class="m2-kpi">
         <span class="m2-kpi-label">当前阶段</span>
         <span class="m2-kpi-val">1 荒铺一口锅</span>
       </div>
       <div class="m2-kpi">
         <span class="m2-kpi-label">图鉴点亮</span>
         <span class="m2-kpi-val">${t.save.discoveredRecipes.length} 道</span>
       </div>
       <div class="m2-kpi">
         <span class="m2-kpi-label">厨锅记忆谱</span>
         <span class="m2-kpi-val">${t.save.memories.length} 条</span>
       </div>
     </div>
     <div class="m2-section">
       <div class="m2-section-title">目标清单 ${s?'<span class="m2-badge ready">已达成</span>':'<span class="m2-badge">进行中</span>'}</div>
       <div class="m2-card">
         <div class="m2-grid-2">
           <div class="m2-check ${i.harvestedCount>=2?"done":""}">${i.harvestedCount>=2?"✅":"⬜"} 后院收菜（${Math.min(2,i.harvestedCount)}/2）</div>
           <div class="m2-check ${i.cookedCount>=1?"done":""}">${i.cookedCount>=1?"✅":"⬜"} 出锅 1 菜（${Math.min(1,i.cookedCount)}/1，备菜 ${i.preppedCount}）</div>
           <div class="m2-check ${i.openedShop?"done":""}">${i.openedShop?"✅":"⬜"} 门口翻牌营业</div>
           <div class="m2-check ${i.servedCount>=1?"done":""}">${i.servedCount>=1?"✅":"⬜"} 招待首位客人（${Math.min(1,i.servedCount)}/1）</div>
         </div>
       </div>
     </div>
     <div class="m2-section">
       <div class="m2-section-title">🍳 8 口厨具实时状态（熟了自动保温不糊锅）</div>
       <div class="m2-card">
         <div class="m2-grid-2">${a}</div>
       </div>
     </div>
     <div class="m2-footer-bar" style="font-size:11.5px;color:#755843;">
       <span><code>WASD</code> 移动 · <code>V</code> 1P/3P · <code>E</code> 交互 · <code>B</code> 背包 · <code>M</code> 装修 · 自动存本地</span>
       <button class="paper-btn danger" id="resetSaveBtn">重置本地档</button>
     </div>`),document.getElementById("resetSaveBtn")?.addEventListener("click",()=>{if(n.mp?.isConnected()){n.showToast("请先断开联机再重置本地单机存档");return}t.resetSave(),n.setHeldItem("none"),n.onWorldSync?.(),n.showToast("已重置本地存档到开店初期状态"),n.closeModal()})}function tr(n){const e=n.currentZone?.()??"bakery_main",t=dx.map(i=>{const s=Qs[i],a=i===e;return`
      <div class="m3-zone-card ${a?"current":""}">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
          <strong>${ct(s.name)}</strong>
          <span class="m2-badge ${a?"ready":""}">${a?"当前所在":s.indoor?"室内+院子":"户外箱庭"}</span>
        </div>
        <div style="font-size:12px;color:#755843;">${ct(s.subtitle)}</div>
        <div style="display:flex;justify-content:flex-end;">
          <button class="paper-btn ${a?"secondary":""}" data-travel-zone="${i}" ${a?"disabled":""}>
            ${a?"就在这里":"立即前往"}
          </button>
        </div>
      </div>`}).join("");n.openModal("🗺 栖霞镇箱庭地图",`<p style="font-size:12px;color:#755843;margin-bottom:10px;">
       按 <code>G</code> 随时打开地图切换三个独立暖阳箱庭场景，也可以直接走到门口/木桥传送牌按 <code>E</code> 过去
     </p>
     <div style="display:grid;gap:8px;">${t}</div>`),document.querySelectorAll("[data-travel-zone]").forEach(i=>{i.addEventListener("click",()=>{const s=i.dataset.travelZone;n.closeModal(),n.enterZone?.(s)})})}function Lo(n){const e=n.mp,t=!!e?.isConnected(),i=n.getRemotePeers?.()??[],s=ko(),a=t?null:n.getMpPrefill?.()??null,r=a?.url||tS({currentUrl:e?.getUrl(),savedUrl:iS(),presetUrl:dS?.VITE_DEFAULT_WS_URL,locationProtocol:window.location.protocol,locationHostname:window.location.hostname,locationHost:window.location.host,locationPort:window.location.port,shell:s.shell}),o=a?.invite??(e?.getInvite()||""),c=e?.getNickname(),l=a?.nickname||(t||e?.getUrl()?c:aS()||c)||"阿熙",d=Jf(window.location.protocol,s.shell),u=$r(r,window.location.protocol,s.shell),h=a?`<div class="m3-hint-banner">
         已从链接预填联机地址，为防误连陌生服务器，请确认来源可信后再点击「连接小镇服务器」。
       </div>`:"",p=(T,w)=>{T.classList.toggle("danger",w),T.replaceChildren();const P=S=>{const g=document.createElement("code");g.textContent=S,T.appendChild(g)};w?(T.append(document.createTextNode("⚠️ 当前是 HTTPS 网页且目标为明文 ")),P("ws://"),T.append(document.createTextNode("，浏览器会拦截此连接。请改填 ")),P("wss://"),T.append(document.createTextNode(" 服务器地址，或使用本地 HTTP / Windows ")),P(".exe"),T.append(document.createTextNode(" 游玩（正式版安卓 ")),P(".apk"),T.append(document.createTextNode(" 默认同样禁止明文流量，建议优先使用 ")),P("wss://"),T.append(document.createTextNode("）。"))):(T.append(document.createTextNode("HTTPS 网页端与正式版安卓 ")),P(".apk"),T.append(document.createTextNode(" 联机请填 ")),P("wss://"),T.append(document.createTextNode(" 加密地址（单机模式已完整内置无需联网；Windows 桌面版 ")),P(".exe"),T.append(document.createTextNode(" 可同时直连 ")),P("wss://"),T.append(document.createTextNode(" 公网服与 ")),P("ws://"),T.append(document.createTextNode(" 局域网服）。")))},_=d?`<div id="mpMixedBanner" class="m3-hint-banner${u?" danger":""}"></div>`:"",v=t?i.length>0?i.map(T=>`<div class="m2-cell"><span class="m2-cell-name">🧑‍🍳 ${ct(T.nickname)}</span><span class="m2-badge ready">同场景</span></div>`).join(""):'<p style="font-size:12px;color:#755843;">当前场景暂时只有你一人，快叫朋友过来逛主街吧</p>':'<p style="font-size:12px;color:#755843;">连接后可在 3 个场景实时看到好友 3D 形象、头顶昵称与共享原木托盘</p>';n.openModal("🌐 栖霞镇好友联机",`${h}${_}
     <div class="m2-kpi-strip">
       <div class="m2-kpi">
         <span class="m2-kpi-label">联机状态</span>
         <span class="m2-kpi-val">${t?"🟢 已连线":"⚪ 单机模式"}</span>
       </div>
       <div class="m2-kpi">
         <span class="m2-kpi-label">在线人数</span>
         <span class="m2-kpi-val">${t?`${e?.getOnlineCount()??1} 人`:"—"}</span>
       </div>
       <div class="m2-kpi">
         <span class="m2-kpi-label">同景好友</span>
         <span class="m2-kpi-val">${t?`${i.length} 人`:"0 人"}</span>
       </div>
     </div>
     <div class="m3-form-grid">
       <label class="m3-field">
         <span>服务端 WebSocket 地址</span>
         <input id="mpUrlInput" class="m3-input" type="text" value="${ct(r)}" placeholder="wss://play.example.com/ws" />
       </label>
       <div class="m2-grid-2">
         <label class="m3-field">
           <span>进服邀请码（可选）</span>
           <input id="mpInviteInput" class="m3-input" type="text" value="${ct(o)}" placeholder="留空表示无口令" />
         </label>
         <label class="m3-field">
           <span>你的昵称</span>
           <input id="mpNickInput" class="m3-input" type="text" maxlength="16" value="${ct(l)}" placeholder="阿熙 / 花卷" />
         </label>
       </div>
     </div>
     <div style="display:flex;gap:8px;justify-content:flex-end;margin-bottom:12px;">
       ${t?'<button id="mpDisconnectBtn" class="paper-btn danger" type="button">断开联机</button>':""}
       <button id="mpConnectBtn" class="paper-btn" type="button">${t?"重新连接":"连接小镇服务器"}</button>
     </div>
     <div class="m2-section">
       <div class="m2-section-title">同场景好友列表</div>
       <div class="m2-card">${v}</div>
     </div>`);const m=document.getElementById("mpUrlInput"),f=document.getElementById("mpMixedBanner"),y=()=>{if(!d||!f||!m)return;const T=$r(m.value,window.location.protocol,s.shell);p(f,T)};d&&f&&p(f,u),m?.addEventListener("input",y),document.getElementById("mpDisconnectBtn")?.addEventListener("click",()=>{e?.disconnect(),n.showToast("已切回单机模式"),Lo(n)}),document.getElementById("mpConnectBtn")?.addEventListener("click",async()=>{if(!e)return;const T=document.getElementById("mpUrlInput").value,w=Hi(T);if(!w){n.showToast("地址无效：请输入合法的 ws:// 或 wss:// 地址（不能空主机或包含账号密码）");return}if($r(w,window.location.protocol,s.shell)){y(),n.showToast("HTTPS 网页端已拦截明文 ws:// 连接，请改填 wss:// 服务器地址或使用本地 HTTP / 桌面版游玩");return}const P=document.getElementById("mpInviteInput").value,S=document.getElementById("mpNickInput").value,g=document.getElementById("mpConnectBtn");g.disabled=!0,g.textContent="连接中...";const E=await e.connect({url:w,invite:P,nickname:S});E.ok?(sS(w),rS(e.getNickname()),n.clearMpPrefill?.(),n.showToast(`已连上栖霞镇联机服，欢迎「${e.getNickname()}」`),document.getElementById("mpConnectBtn")===g&&n.closeModal()):(n.showToast(`联机失败：${E.error??"请检查地址或邀请码"}`),g.disabled=!1,g.textContent="连接小镇服务器")})}function _d(n,e,t){let i=92,s=!0,a=0,r=performance.now(),o;n.openModal(`🎣 ${t}`,`<p style="font-size:12px;color:#755843;text-align:center;">
       等金色光圈缩到白色虚线圆上时按下「立即收竿」，差值 &lt;7 触发完美提竿
     </p>
     <div class="fish-arena">
       <div class="fish-target-ring"></div>
       <div id="fishShrinkRing" class="fish-shrink-ring"></div>
       <div class="fish-bobber">🎣</div>
     </div>
     <div id="fishGrade" class="fish-grade">浮漂轻轻晃动，准备收竿...</div>
     <div style="display:flex;gap:8px;justify-content:center;">
       <button id="fishPullBtn" class="paper-btn" type="button">🎣 立即收竿 (Space)</button>
       <button id="fishRetryBtn" class="paper-btn secondary" type="button" style="display:none;">再来一竿</button>
     </div>`);const c=document.getElementById("fishShrinkRing"),l=document.getElementById("fishGrade"),d=document.getElementById("fishPullBtn"),u=document.getElementById("fishRetryBtn"),h=()=>{s=!1,a&&cancelAnimationFrame(a),a=0};n.onModalCloseCleanup?.(h),n.mp?.isConnected()&&n.mp.request("fish.cast",{spotId:e}).then(v=>{s&&(v.ok?(o=String(v.d.castId??""),r=performance.now()):l&&(l.textContent=String(v.d.error??"暂时无法抛竿")))});const p=v=>{if(s){if(i=ix(Math.max(0,v-r)),c){const m=i*2;c.style.width=`${m}px`,c.style.height=`${m}px`;const f=Math.abs(i-eh);c.style.borderColor=f<7?"#52f078":f<17?"#ffe066":"#ff9f70"}a=requestAnimationFrame(p)}};a=requestAnimationFrame(p);const _=async()=>{if(!s)return;h(),d&&(d.disabled=!0);const v=Math.round(Math.abs(i-eh)*10)/10;let m="";if(n.mp?.isConnected()){const f=await n.mp.request("fish.catch",{spotId:e,castId:o,ringDelta:v});f.ok&&f.d.outcome&&typeof f.d.outcome=="object"?m=String(f.d.outcome.note??"收竿完成"):m=String(f.d.error??"收竿失败，稍后再试")}else{const f=ox(e,v,Date.now());m=f.note,f.ok&&f.item&&(n.store.save.inventory=ga(n.store.save.inventory,f.item),n.store.markDirty(!0))}l&&(l.textContent=m),n.showToast(m),u&&(u.style.display="inline-flex")};d?.addEventListener("click",()=>{_()}),u?.addEventListener("click",()=>{_d(n,e,t)})}function pS(n,e){if(e==="stall_lu"){n.openModal("🪚 老鲁 · 木匠工坊档",`<div class="portrait-row">
         <div class="portrait-box">🪚</div>
         <div>
           <p><strong>老鲁</strong> · 栖霞镇老木匠</p>
           <p style="margin-top:4px;">「小店长来逛街啦。备菜台、原木托盘和东侧木栈桥都是我敲的，等镇上口碑再涨起来，我帮你扩建二楼包厢和露台茶座。」</p>
         </div>
       </div>`);return}if(e==="stall_tieshan"){n.openModal("🔨 铁山 · 铁匠炉铺",`<div class="portrait-row">
         <div class="portrait-box">🔨</div>
         <div>
           <p><strong>铁山</strong> · 铁匠大师</p>
           <p style="margin-top:4px;">「好锅出好菜，铜火锅和大铁炒锅的火候都靠厚铁传热。后续还能给你打精钢刨片机和双头旺火灶。」</p>
         </div>
       </div>`);return}const t=Al.map(i=>`
      <div class="m2-cell" style="flex-wrap:wrap;gap:6px;">
        <span class="m2-cell-name"><strong>${ct(i.name)}</strong> <span class="m2-badge">${i.unitPrice} 金/份</span></span>
        <div style="display:flex;gap:4px;">
          <button class="paper-btn secondary" data-buy-id="${ct(i.itemId)}" data-buy-count="1" style="padding:3px 8px;font-size:11px;">买1</button>
          <button class="paper-btn" data-buy-id="${ct(i.itemId)}" data-buy-count="5" style="padding:3px 8px;font-size:11px;">买5</button>
        </div>
      </div>`).join("");n.openModal("🌻 春婶种子杂货档",`<div class="m2-kpi-strip">
       <div class="m2-kpi">
         <span class="m2-kpi-label">当前金币</span>
         <span class="m2-kpi-val" id="shopCoinVal">🪙 ${n.store.save.coins}</span>
       </div>
       <div class="m2-kpi">
         <span class="m2-kpi-label">联机权威校验</span>
         <span class="m2-kpi-val">${n.mp?.isConnected()?"🟢 服务端扣款":"⚪ 本地记账"}</span>
       </div>
     </div>
     <div class="m2-card"><div class="m2-grid-2">${t}</div></div>`),document.querySelectorAll("[data-buy-id]").forEach(i=>{i.addEventListener("click",async()=>{const s=i.dataset.buyId,a=Number(i.dataset.buyCount??1),r=Al.find(c=>c.itemId===s);if(!r)return;if(n.mp?.isConnected()){const c=await n.mp.request("shop.buy",{itemId:s,count:a});c.ok?n.showToast(`买到 ${r.name} ×${a}，花费 ${r.unitPrice*a} 金币`):n.showToast(String(c.d.error??"购买失败"))}else{const c=r.unitPrice*a;if(n.store.save.coins<c){n.showToast("金币不够啦，先回去做菜招待客人吧");return}n.store.save.coins-=c,n.store.save.inventory=ga(n.store.save.inventory,{itemId:r.itemId,name:r.name,stars:2,count:a,kind:"ingredient"}),n.store.markDirty(!0),n.showToast(`买到 ${r.name} ×${a}，花费 ${c} 金币`)}const o=document.getElementById("shopCoinVal");o&&(o.textContent=`🪙 ${n.store.save.coins}`)})})}function Ol(n,e){const t=n.store.getDishes(),i=t.length===0?'<p style="font-size:12px;color:#755843;">背包里暂时没有可寄售的成品菜，先回烘焙馆做一道吧</p>':t.map(({key:s,item:a})=>`
            <div class="m2-row">
              <div><strong>${Gi(a)}</strong> <span class="m2-badge">×${a.count}</span></div>
              <button class="paper-btn" data-consign-key="${ct(s)}">寄售 +${18*a.stars} 金</button>
            </div>`).join("");n.openModal(e==="flea_west"?"🛍 左邻跳蚤货架":"🛍 右邻跳蚤货架",`<p style="font-size:12px;color:#755843;margin-bottom:10px;">
       把多余的成品料理摆上邻居货架，过路游客很快就会买走
     </p>
     <div class="m2-card">${i}</div>`),document.querySelectorAll("[data-consign-key]").forEach(s=>{s.addEventListener("click",()=>{const a=s.dataset.consignKey;if(n.mp?.isConnected()){n.mp.request("flea.sell",{stallId:e,stackKey:a}).then(c=>{c.ok?(n.showToast(`寄售「${String(c.d.name??"料理")}」成功，+${c.d.gain} 金币 / +1 口碑`),Ol(n,e)):n.showToast(String(c.d.error??"寄售失败"))});return}const r=Bi(n.store.save.inventory,a,1);if(!r.ok||!r.consumed)return;const o=18*r.consumed.stars;n.store.save.inventory=r.items,n.store.save.coins+=o,n.store.save.rep+=1,n.store.markDirty(!0),n.showToast(`寄售「${r.consumed.name??"料理"}」成功，+${o} 金币 / +1 口碑`),Ol(n,e)})})}function Fl(n){const e=n.store.getDishes().filter(i=>i.item.stars>=3),t=e.length===0?'<p style="font-size:12px;color:#755843;">陆子昂只收 3★ 及以上的精致料理，回去备好菜再试试</p>':e.map(({key:i,item:s})=>`
            <div class="m2-row">
              <div><strong>${Gi(s)}</strong> <span class="m2-badge">×${s.count}</span></div>
              <button class="paper-btn" data-bounty-key="${ct(i)}">交悬赏 +${35*s.stars} 金</button>
            </div>`).join("");n.openModal("🚚 陆子昂 · 食神悬赏餐车",`<div class="portrait-row" style="margin-bottom:10px;">
       <div class="portrait-box">🧑‍🍳</div>
       <div>
         <p><strong>今日悬赏：</strong>任意 3★ 或 4★ 成品热菜</p>
         <p style="font-size:12px;color:#755843;">悬赏赏金丰厚，还能快速提升小镇口碑</p>
       </div>
     </div>
     <div class="m2-card">${t}</div>`),document.querySelectorAll("[data-bounty-key]").forEach(i=>{i.addEventListener("click",()=>{const s=i.dataset.bountyKey;if(n.mp?.isConnected()){n.mp.request("gourmet.deliver",{stackKey:s}).then(o=>{o.ok?(n.showToast(`食神陆子昂赞不绝口！+${o.d.gain} 金币 / +3 口碑`),Fl(n)):n.showToast(String(o.d.error??"交付悬赏失败"))});return}const a=Bi(n.store.save.inventory,s,1);if(!a.ok||!a.consumed)return;const r=35*a.consumed.stars;n.store.save.inventory=a.items,n.store.save.coins+=r,n.store.save.rep+=3,n.store.markDirty(!0),n.showToast(`食神陆子昂赞不绝口！+${r} 金币 / +3 口碑`),Fl(n)})})}function mS(n){n.openModal("🧺 四季丰收花篮祭坛",`<p style="font-size:13px;line-height:1.55;margin-bottom:10px;">
       林间石台上摆着一只编满四季瓜果的丰收花篮，四根符文石柱静静发光
     </p>
     <div class="m2-card" style="margin-bottom:10px;">
       <div class="m2-grid-2">
         <div class="m2-check done">🌱 春 · 鲜笋 / 香椿</div>
         <div class="m2-check done">☀️ 夏 · 番茄 / 南瓜</div>
         <div class="m2-check">🍂 秋 · 香菇 / 苹果</div>
         <div class="m2-check">❄️ 冬 · 大白菜 / 羊肉</div>
       </div>
     </div>
     <div style="display:flex;justify-content:flex-end;">
       <button id="altarBlessBtn" class="paper-btn" type="button">祈愿丰收祝福（补满饱腹口渴）</button>
     </div>`),document.getElementById("altarBlessBtn")?.addEventListener("click",()=>{n.store.save.vitals.hunger=100,n.store.save.vitals.thirst=100,n.store.markDirty(!0),n.showToast("暖风拂过丰收花篮，饱腹与口渴都回满啦"),n.closeModal()})}function vd(n,e){const{platform:t}=e,i=e.canInstallPwa(),s=!t.isMobileOS,a=e.isPointerLocked();n.openModal("📱 三端畅玩与全屏设置",`<div class="m2-kpi-strip">
       <div class="m2-kpi">
         <span class="m2-kpi-label">当前运行端</span>
         <span class="m2-kpi-val">${ct(t.shellLabel)}</span>
       </div>
       <div class="m2-kpi">
         <span class="m2-kpi-label">操作系统</span>
         <span class="m2-kpi-val">${ct(t.osLabel)}</span>
       </div>
       <div class="m2-kpi">
         <span class="m2-kpi-label">交互方式</span>
         <span class="m2-kpi-val">${t.isTouch?"触控 / 手柄":"键鼠 / 手柄"}</span>
       </div>
     </div>
     <div class="platform-actions">
       <button id="platFullscreenBtn" class="paper-btn mint" type="button">⛶ 切换全屏</button>
       ${s?`<button id="platPointerLockBtn" class="paper-btn secondary" type="button">${a?"🔓 退出鼠标锁定 (Esc)":"🖱 第一人称鼠标锁定 (L)"}</button>`:""}
       ${i?'<button id="platInstallBtn" class="paper-btn" type="button">📲 一键安装到桌面/手机</button>':""}
     </div>
     <div class="m2-section">
       <div class="m2-section-title">三端操作与安装指引</div>
       <div class="platform-grid">
         <div class="platform-card">
           <strong>🪟 Windows 桌面</strong>
           <ul>
             <li><code>WASD</code> 走位，<code>右键拖拽</code> 或按 <code>L</code> 锁鼠转视角</li>
             <li><code>E</code> / 锁鼠左键交互，<code>Tab</code> / <code>Q</code> / 锁鼠右键切邻格</li>
             <li><code>V</code> 切 1P/3P，<code>F</code> 全屏，<code>G</code> 地图，<code>B</code> 背包</li>
             <li>可装桌面版 <code>.exe</code>，支持直连 <code>wss://</code> 与局域网 <code>ws://</code></li>
           </ul>
         </div>
         <div class="platform-card">
           <strong>🤖 安卓手机 / 平板</strong>
           <ul>
             <li>左半屏按住出现隐形摇杆移动，右半屏单指滑动转视角</li>
             <li>第三人称下双指捏合缩放镜头，轻点地面自动寻路</li>
             <li>物理返回键可快速关闭弹窗，长按大圆键连发拿放托盘</li>
             <li>支持一键安装 PWA 或 <code>.apk</code> 客户端全屏畅玩</li>
           </ul>
         </div>
         <div class="platform-card">
           <strong>🍎 iPhone / iPad</strong>
           <ul>
             <li>点击 Safari 底部分享 ⬆️ → <strong>添加到主屏幕</strong>，两步免签全屏畅玩</li>
             <li>横屏自动避开灵动岛，支持左摇杆 + 右滑视角并发</li>
             <li>第三人称支持双指捏合缩放与轻点地面寻路</li>
             <li>连接蓝牙手柄即可用双摇杆 + <code>A/B/X/Y</code> 玩</li>
           </ul>
         </div>
       </div>
     </div>
     <div class="m2-card" style="font-size:12px;color:#755843;">
       <strong>🎮 手柄按键：</strong>左摇杆移动 · 右摇杆视角 · <code>A</code> 交互 · <code>B</code> 关弹窗 · <code>X</code> 切邻格 · <code>Y</code> 背包 · <code>LB/RB</code> 切手持物 · <code>Select</code> 地图 · <code>Start</code> 手账 · <code>R3</code> 切 1P/3P
     </div>`),document.getElementById("platFullscreenBtn")?.addEventListener("click",()=>{e.toggleFullscreen()}),document.getElementById("platPointerLockBtn")?.addEventListener("click",()=>{e.togglePointerLock()}),document.getElementById("platInstallBtn")?.addEventListener("click",async()=>{const r=await e.installPwa();r==="accepted"?n.showToast("已开始安装「农夫乐事」到主屏幕/桌面"):r==="dismissed"?n.showToast("已取消安装，随时可以在这里再点"):n.showToast("当前环境暂不可触发自动安装，请使用浏览器菜单添加到主屏幕"),vd(n,e)})}const Mc="nongfu_leshi_save_v2";class gS{constructor(e){this.map=e;const t=ju(e.crops);let i=null;try{i=window.localStorage.getItem(Mc)}catch{i=null}this.save=tx(i,t),this.applySaveToMap(),this.tables={table_1:{tableId:"table_1",state:"order",order:xc("table_1",0,1),spawnCooldownSec:0},table_2:{tableId:"table_2",state:"dirty",order:null,spawnCooldownSec:0}},this.syncTableProps()}save;tables;orderSeq=0;saveTimer=0;dirty=!1;onlineMode=!1;offlineBackup=null;isOnlineMode(){return this.onlineMode}enterOnlineMode(){this.onlineMode||(this.flushSave(),this.offlineBackup=JSON.parse(JSON.stringify(this.save)),this.onlineMode=!0,this.dirty=!1)}exitOnlineMode(){this.onlineMode&&(this.onlineMode=!1,this.offlineBackup&&(this.save=this.offlineBackup,this.offlineBackup=null,this.applySaveToMap(),this.syncTableProps()),this.dirty=!1)}applySaveToMap(){for(const e of this.save.crops){const t=this.map.crops.find(s=>s.x===e.x&&s.y===e.y);t&&(t.crop=e.crop,t.stage=e.stage,t.watered=e.watered);const i=this.map.props.find(s=>s.id===`plot_${e.x}_${e.y}`);i&&(i.label=e.stage===2?`收${e.crop==="tomato"?"番茄":"土豆"}`:e.watered?"生长中":e.crop?"浇水":"待播种")}for(const e of this.map.props)e.kind==="tray"&&e.trayInfo&&typeof this.save.trays[e.id]=="number"&&(e.trayInfo.count=Math.max(0,Math.min(e.trayInfo.capacity,this.save.trays[e.id])))}syncTableProps(){for(const e of["table_1","table_2"]){const t=this.map.props.find(s=>s.id===e),i=this.tables[e];!t||!i||(i.state==="order"&&i.order?(t.kind="table_order",t.label=`${e==="table_1"?"1":"2"}号桌 · 等${i.order.recipeName}`):i.state==="dirty"?(t.kind="table_dirty",t.label=`${e==="table_1"?"1":"2"}号桌（待收脏盘）`):(t.kind="table_empty",t.label=`${e==="table_1"?"1":"2"}号桌（空座）`))}}markDirty(e=!1){this.onlineMode||(this.dirty=!0,e&&this.flushSave())}flushSave(){if(!(this.onlineMode||!this.dirty)){this.save.crops=this.map.crops.map(e=>({...e}));for(const e of this.map.props)e.kind==="tray"&&e.trayInfo&&(this.save.trays[e.id]=e.trayInfo.count);try{window.localStorage.setItem(Mc,ex(this.save))}catch{}this.dirty=!1,this.saveTimer=0}}resetSave(){try{window.localStorage.removeItem(Mc)}catch{}const e=this.map.crops.map((t,i)=>({x:t.x,y:t.y,crop:i%2===0?"tomato":"potato",stage:t.y===15?2:1,watered:t.x<=10}));this.save=ju(e),this.applySaveToMap(),this.tables.table_1={tableId:"table_1",state:"order",order:xc("table_1",0,1),spawnCooldownSec:0},this.tables.table_2={tableId:"table_2",state:"dirty",order:null,spawnCooldownSec:0},this.syncTableProps(),this.markDirty(!0)}tick(e,t){const i=Zy(this.save.stoves,t);i.newlyReady.length>0&&(this.save.stoves=i.stoves,this.markDirty(!0)),this.save.vitals=Yy(this.save.vitals,e);let s;if(this.save.shopOpen)for(const r of["table_1","table_2"]){const o=this.tables[r];o.state==="empty"&&(o.spawnCooldownSec-=e,o.spawnCooldownSec<=0&&(this.orderSeq+=1,o.state="order",o.order=xc(r,this.orderSeq,this.save.rep>=30?2:1),s=`${r==="table_1"?"1":"2"}号桌来了新客人「${o.order.guestName}」，点单「${o.order.recipeName}」`,this.syncTableProps()))}this.saveTimer+=e,this.saveTimer>=3&&this.flushSave();let a;return!this.save.journal.rewardClaimed&&Vf(this.save.journal)&&(this.save.journal.rewardClaimed=!0,this.save.coins+=50,this.save.rep+=8,a="🎉 阶段 1 手账「荒铺一口锅」完成！奖励金币 +50、口碑 +8",this.markDirty(!0)),{newlyReady:i.newlyReady,newOrderTable:s,stage1RewardMsg:a}}getStoveLabelSuffix(e,t){const i=this.save.stoves[e];return!i||i.status==="idle"?"":i.status==="ready"?" · 已保温可取":` · ${Math.max(1,Math.ceil(((i.finishAtMs??t)-t)/1e3))}s`}runPrep(e,t,i){const s=Vy(this.save.inventory,e,t,i);return s.ok&&(this.save.inventory=s.items,this.save.journal.preppedCount+=1,this.markDirty(!0)),s}startCook(e,t,i,s,a){const r=Wy(this.save.stoves,this.save.inventory,{stationId:e,ingredientKeys:t,baseKey:i,garnishKey:s},a);return r.ok&&(this.save.stoves=r.stoves,this.save.inventory=r.items,r.result?.recipeId&&!this.save.discoveredRecipes.includes(r.result.recipeId)&&this.save.discoveredRecipes.push(r.result.recipeId),this.markDirty(!0)),r}claimStove(e){const t=this.save.stoves[e],i=$y(this.save.stoves,this.save.inventory,e);return i.ok&&i.dish&&(this.save.stoves=i.stoves,this.save.inventory=i.items,this.save.journal.cookedCount+=1,this.markDirty(!0)),{...i,resultMeta:t?.result}}saveMemory(e){return this.save.memories=Xy(this.save.memories,e),this.markDirty(!0),this.save.memories}cookFromMemory(e,t){const i=qy(this.save.inventory,e);return!i.ok||!i.req?{ok:!1,error:`背包缺少：${i.missing.join("、")}`}:this.startCook(i.req.stationId,i.req.ingredientKeys,i.req.baseKey,i.req.garnishKey,t)}eatItemByKey(e){const t=Bi(this.save.inventory,e,1);return!t.ok||!t.consumed?{ok:!1}:(this.save.inventory=t.items,this.save.vitals=Ky(this.save.vitals,t.consumed),this.markDirty(!0),{ok:!0,name:t.consumed.name??t.consumed.itemId})}serveDish(e,t,i){const s=this.tables[e];if(!s||s.state!=="order"||!s.order)return{ok:!1,error:"这张桌目前没有等菜的客人"};const a=Bi(this.save.inventory,t,1);if(!a.ok||!a.consumed||a.consumed.kind!=="dish")return{ok:!1,error:"手里/背包里没有可上的成品菜"};const r=Qy(s.order,a.consumed,i);return this.save.inventory=a.items,this.save.coins+=r.earnedCoins,this.save.rep+=r.repGain,this.save.journal.servedCount+=1,s.state="dirty",s.order=null,this.syncTableProps(),this.markDirty(!0),{ok:!0,...r,dishName:a.consumed.name??a.consumed.itemId}}clearDirtyTable(e){const t=this.tables[e];return!t||t.state!=="dirty"?!1:(t.state="empty",t.order=null,t.spawnCooldownSec=8,this.syncTableProps(),this.markDirty(!0),!0)}washDishes(){return this.save.coins+=6,this.markDirty(!0),6}interactPlot(e){const t=this.map.crops.find(i=>`plot_${i.x}_${i.y}`===e);if(!t)return{ok:!1,msg:"找不到这块地",newLabel:"菜地"};if(t.stage===2){const i=t.crop==="potato"?"veg_01":"veg_02",s=si.get(i),a=t.watered?3:2;return this.save.inventory=ga(this.save.inventory,{itemId:i,name:s?.name??i,stars:a,count:2,kind:"ingredient"}),this.save.journal.harvestedCount+=2,t.stage=0,t.crop=null,t.watered=!1,this.markDirty(!0),{ok:!0,msg:`收到了 2 颗 ${"★".repeat(a)} ${s?.name??i}，已放进随身背包`,newLabel:"待播种"}}return t.crop?t.watered?(t.stage=2,this.markDirty(!0),{ok:!0,msg:"作物已经熟透等收啦",newLabel:`收${t.crop==="tomato"?"番茄":"土豆"}`}):(t.watered=!0,t.stage=2,this.markDirty(!0),{ok:!0,msg:`已浇水！${t.crop==="tomato"?"西红柿":"土豆"}饱满成熟了`,newLabel:`收${t.crop==="tomato"?"番茄":"土豆"}`}):(t.crop=t.x%2===0?"tomato":"potato",t.stage=1,t.watered=!1,this.markDirty(!0),{ok:!0,msg:`种下了${t.crop==="tomato"?"西红柿":"土豆"}，记得浇水`,newLabel:"浇水"})}getDishes(){return this.save.inventory.filter(e=>e.kind==="dish").map(e=>({key:ii(e),item:e}))}getIngredients(){return this.save.inventory.filter(e=>e.kind==="ingredient").map(e=>({key:ii(e),item:e}))}}function _S(n,e){return`nongfu_mp_token:${n}:${e}`}class vS{constructor(e={}){this.callbacks=e}ws=null;seq=0;connected=!1;url="";invite="";nickname="店长";playerId=null;onlineCount=0;pending=new Map;lastMoveSentAt=0;lastAnim="idle";isConnected(){return this.connected&&this.ws?.readyState===WebSocket.OPEN}getUrl(){return this.url}getInvite(){return this.invite}getPlayerId(){return this.playerId}getNickname(){return this.nickname}getOnlineCount(){return this.onlineCount}nextSeq(){return this.seq+=1,this.seq}emitStatus(){this.callbacks.onStatusChange?.(this.isConnected(),this.onlineCount)}sendRaw(e,t,i=this.nextSeq()){return this.ws?.readyState===WebSocket.OPEN&&this.ws.send(JSON.stringify({t:e,seq:i,d:t})),i}disconnect(){for(const e of this.pending.values())window.clearTimeout(e.timer),e.resolve({ok:!1,d:{error:"连接已断开"}});if(this.pending.clear(),this.ws){const e=this.ws;this.ws=null,e.close()}this.connected=!1,this.playerId=null,this.onlineCount=0,this.emitStatus()}async connect(e){const t=Hi(e.url),i=(e.nickname.trim()||"店长").slice(0,16),s=(e.invite??"").trim();return t?typeof window<"u"&&$r(t,window.location?.protocol??"",ko().shell)?{ok:!1,error:"HTTPS 网页端无法直连明文 ws://，请改填 wss:// 服务器地址或使用本地/桌面版/APK"}:(this.disconnect(),this.url=t,this.invite=s,this.nickname=i,this.seq=0,new Promise(a=>{let r=!1,o=!1;const c=_S(t,i);let l=null;try{l=window.localStorage.getItem(c)}catch{l=null}const d=(_,v)=>{r||(r=!0,a({ok:_,error:v}))};let u;try{u=new WebSocket(t)}catch(_){d(!1,_ instanceof Error?_.message:"无法建立 WebSocket 连接");return}this.ws=u;const h=window.setTimeout(()=>{r||(this.disconnect(),d(!1,"连接服务器超时"))},15e3),p=_=>{const v={nickname:i,clientVersion:"0.2.0"};_?v.token=_:s&&(v.invite=s),this.sendRaw("hello",v)};u.addEventListener("open",()=>{p(l)}),u.addEventListener("message",_=>{let v;try{v=JSON.parse(String(_.data))}catch{return}if(v.t==="welcome"){if(window.clearTimeout(h),this.connected=!0,this.playerId=String(v.d.playerId),this.nickname=String(v.d.nickname??i),this.onlineCount=Number(v.d.onlineCount??1),typeof v.d.token=="string"&&v.d.token.length>0)try{window.localStorage.setItem(c,v.d.token)}catch{}this.emitStatus(),d(!0);return}if(v.t==="ack"){const m=typeof v.seq=="number"?v.seq:-1;if(!r&&!o&&v.d.ok===!1&&v.d.code==="INVALID_TOKEN"){o=!0;try{window.localStorage.removeItem(c)}catch{}p(null);return}if(!r&&v.d.ok===!1){window.clearTimeout(h);const y=String(v.d.error??"登录失败");this.disconnect(),d(!1,y);return}v.d.code==="INVALID_MOVE"&&typeof v.d.snapX=="number"&&typeof v.d.snapY=="number"&&this.callbacks.onSnapBack?.(v.d.snapX,v.d.snapY);const f=this.pending.get(m);f&&(this.pending.delete(m),window.clearTimeout(f.timer),f.resolve({ok:!!v.d.ok,d:v.d}));return}if(v.t==="snap"){this.onlineCount=Number(v.d.onlineCount??this.onlineCount),this.emitStatus(),this.callbacks.onSnap?.(v.d);return}if(v.t==="zone.diff"){typeof v.d.onlineCount=="number"&&(this.onlineCount=v.d.onlineCount,this.emitStatus()),this.callbacks.onZoneDiff?.(v.d);return}v.t==="inv"&&this.callbacks.onInv?.(v.d)}),u.addEventListener("close",()=>{if(window.clearTimeout(h),this.ws===u){for(const _ of this.pending.values())window.clearTimeout(_.timer),_.resolve({ok:!1,d:{error:"连接已断开"}});this.pending.clear(),this.ws=null,this.connected=!1,this.playerId=null,this.onlineCount=0,this.emitStatus()}d(!1,"服务器连接已关闭")}),u.addEventListener("error",()=>{window.clearTimeout(h),d(!1,"无法连接到联机服务器")})})):{ok:!1,error:"请输入有效的 ws:// 或 wss:// 地址（不能空主机或包含账号密码）"}}sendMove(e,t,i,s,a,r,o=!1){if(!this.isConnected())return;const c=performance.now(),l=this.lastAnim==="walk"&&r!=="walk";!o&&!l&&c-this.lastMoveSentAt<66||(this.lastMoveSentAt=c,this.lastAnim=r,this.sendRaw("move",{x:e,y:t,dir:i,yaw:s,viewMode:a,anim:r}))}request(e,t,i=3500){if(!this.isConnected())return Promise.resolve({ok:!1,d:{error:"当前处于单机模式"}});const s=this.nextSeq();return new Promise(a=>{const r=window.setTimeout(()=>{this.pending.delete(s),a({ok:!1,d:{error:"服务端响应超时"}})},i);this.pending.set(s,{resolve:a,timer:r}),this.sendRaw(e,t,s)})}}const yS=.16;function Dr(n,e=yS){if(!Number.isFinite(n))return 0;const t=Math.abs(n);if(t<=e)return 0;const i=(t-e)/(1-e);return Math.sign(n)*Math.min(1,i)}function bc(){return{connected:!1,id:null,moveX:0,moveY:0,lookX:0,lookY:0,interact:!1,back:!1,cycleAlt:!1,bag:!1,prevHeld:!1,nextHeld:!1,map:!1,journal:!1,toggleView:!1}}class xS{prevButtons=[];activePadId=null;reset(){this.prevButtons=[],this.activePadId=null}poll(){if(typeof navigator>"u"||typeof navigator.getGamepads!="function")return this.reset(),bc();let e;try{e=navigator.getGamepads()}catch{return this.reset(),bc()}let t=null;for(let o=0;o<e.length;o+=1){const c=e[o];if(c&&c.connected){t=c;break}}if(!t)return this.reset(),bc();this.activePadId!==t.id&&(this.activePadId=t.id,this.prevButtons=[]);const i=o=>!!t.buttons[o]?.pressed,s=o=>i(o)&&!this.prevButtons[o],a={connected:!0,id:t.id,moveX:Dr(t.axes[0]??0),moveY:Dr(t.axes[1]??0),lookX:Dr(t.axes[2]??0),lookY:Dr(t.axes[3]??0),interact:s(0),back:s(1),cycleAlt:s(2),bag:s(3),prevHeld:s(4),nextHeld:s(5),map:s(8),journal:s(9),toggleView:s(11)},r=[];for(let o=0;o<t.buttons.length;o+=1)r[o]=!!t.buttons[o]?.pressed;return this.prevButtons=r,a}}function ln(n,e){const t=document.createElement("canvas");t.width=n,t.height=e;const i=t.getContext("2d");return[t,i]}function Tn(n,e=1,t=1,i=!0){const s=new ha(n);return s.wrapS=Va,s.wrapT=Va,s.repeat.set(e,t),i&&(s.colorSpace=on),s.anisotropy=4,s}function nr(n){let e=n>>>0;return()=>(e=e*1664525+1013904223>>>0,e/4294967296)}function SS(n=6,e=3.5){const[t,i]=ln(1024,1024),[s,a]=ln(1024,1024),r=nr(1024),o=128,c=512,l=["#dca96f","#d39c62","#e2b27b","#cc9357","#d8a268","#e5ba85","#cf985c"];a.fillStyle="#c8c8c8",a.fillRect(0,0,1024,1024);for(let d=0;d<8;d++){const u=d%2===0?0:256;for(let h=-1;h<=2;h++){const p=h*c+u,_=d*o,v=l[Math.floor(r()*l.length)];i.fillStyle=v,i.fillRect(p,_,c,o);const m=i.createLinearGradient(p,_,p,_+o);m.addColorStop(0,"rgba(255,244,224,0.12)"),m.addColorStop(.5,"rgba(255,244,224,0)"),m.addColorStop(1,"rgba(92,52,20,0.10)"),i.fillStyle=m,i.fillRect(p,_,c,o);for(let f=0;f<28;f++){const y=_+4+r()*(o-8),T=.04+r()*.08;i.strokeStyle=r()>.4?`rgba(128,78,34,${T})`:`rgba(255,232,196,${T*.9})`,i.lineWidth=1+r()*1.8,i.beginPath(),i.moveTo(p,y),i.bezierCurveTo(p+c*.33,y+(r()-.5)*9,p+c*.66,y+(r()-.5)*9,p+c,y+(r()-.5)*4),i.stroke(),a.strokeStyle=r()>.5?"#d8d8d8":"#b2b2b2",a.lineWidth=1,a.beginPath(),a.moveTo(p,y),a.lineTo(p+c,y),a.stroke()}if(r()<.35){const f=p+60+r()*(c-120),y=_+24+r()*(o-48),T=8+r()*8;i.fillStyle="rgba(120,70,30,0.22)",i.beginPath(),i.ellipse(f,y,T*1.6,T*.65,0,0,Math.PI*2),i.fill(),i.strokeStyle="rgba(98,54,22,0.26)",i.lineWidth=1.4,i.stroke()}i.strokeStyle="rgba(95,56,24,0.48)",i.lineWidth=3,i.strokeRect(p+1.5,_+1.5,c-3,o-3),a.strokeStyle="#3c3c3c",a.lineWidth=4,a.strokeRect(p+1,_+1,c-2,o-2)}}return{map:Tn(t,n,e,!0),bumpMap:Tn(s,n,e,!1)}}function wS(n=2,e=1){const[t,i]=ln(512,512),[s,a]=ln(512,512);i.fillStyle="#fbf3e4",i.fillRect(0,0,512,286),a.fillStyle="#c8c8c8",a.fillRect(0,0,512,286),i.strokeStyle="rgba(196,174,142,0.42)",i.lineWidth=1.5,a.strokeStyle="#a0a0a0",a.lineWidth=1.5;for(let l=0;l<=512;l+=24)i.beginPath(),i.moveTo(l,0),i.lineTo(l,286),i.stroke(),a.beginPath(),a.moveTo(l,0),a.lineTo(l,286),a.stroke();for(let l=0;l<=286;l+=24)i.beginPath(),i.moveTo(0,l),i.lineTo(512,l),i.stroke();const r=i.createLinearGradient(0,282,0,308);r.addColorStop(0,"#eac18d"),r.addColorStop(.5,"#d39e62"),r.addColorStop(1,"#aa7640"),i.fillStyle=r,i.fillRect(0,282,512,26),a.fillStyle="#ffffff",a.fillRect(0,282,512,26),i.fillStyle="#ece3d5",i.fillRect(0,308,512,204),a.fillStyle="#525252",a.fillRect(0,308,512,204);const o=34,c=64;for(let l=0;l<6;l++){const d=308+l*o,u=l%2===0?0:32;for(let h=-32;h<544;h+=c)i.fillStyle=l%2===0?"#fdf9f2":"#f9f3e9",i.fillRect(h+2+u,d+2,c-4,o-4),i.fillStyle="rgba(255,255,255,0.65)",i.fillRect(h+3+u,d+3,c-6,4),a.fillStyle="#e6e6e6",a.fillRect(h+3+u,d+3,c-6,o-6)}return{map:Tn(t,n,e,!0),bumpMap:Tn(s,n,e,!1)}}function MS(n=1,e=1){const[t,i]=ln(256,256),[s,a]=ln(256,256);i.fillStyle="#f8f1e4",i.fillRect(0,0,256,256),a.fillStyle="#dcdcdc",a.fillRect(0,0,256,256);for(let r=0;r<256;r+=28)i.fillStyle="rgba(182,158,128,0.34)",i.fillRect(r,0,3,256),i.fillStyle="rgba(255,255,255,0.7)",i.fillRect(r+3,0,2,256),a.fillStyle="#4f4f4f",a.fillRect(r,0,4,256);return{map:Tn(t,n,e,!0),bumpMap:Tn(s,n,e,!1)}}function bS(n){const[e,t]=ln(256,256);t.fillStyle="#f8eedc",t.beginPath(),t.arc(128,128,120,0,Math.PI*2),t.fill();const i=t.createRadialGradient(128,110,20,128,128,118);if(i.addColorStop(0,"#fff9ee"),i.addColorStop(1,"#e8d0ab"),t.fillStyle=i,t.beginPath(),t.arc(128,128,114,0,Math.PI*2),t.fill(),t.strokeStyle="#c18a52",t.lineWidth=18,t.beginPath(),t.arc(128,128,114,0,Math.PI*2),t.stroke(),t.strokeStyle="#8b592c",t.lineWidth=4,t.beginPath(),t.arc(128,128,105,0,Math.PI*2),t.stroke(),t.textAlign="center",t.textBaseline="middle",n==="croissant"){t.fillStyle="#d98a36",t.beginPath(),t.ellipse(128,134,62,34,-.1,Math.PI,Math.PI*2),t.quadraticCurveTo(154,150,128,136),t.quadraticCurveTo(102,150,66,134),t.fill(),t.strokeStyle="#9a541a",t.lineWidth=5,t.stroke();for(const s of[-24,0,24])t.beginPath(),t.moveTo(128+s,102),t.quadraticCurveTo(128+s*1.1,126,128+s*.7,146),t.stroke()}else if(n==="cupcake")t.fillStyle="#e5bd8c",t.beginPath(),t.moveTo(86,132),t.lineTo(170,132),t.lineTo(158,196),t.lineTo(98,196),t.closePath(),t.fill(),t.strokeStyle="#9e703f",t.lineWidth=4,t.stroke(),t.fillStyle="#8dd9c4",t.beginPath(),t.ellipse(128,124,48,22,0,0,Math.PI*2),t.fill(),t.beginPath(),t.ellipse(128,98,34,18,0,0,Math.PI*2),t.fill(),t.beginPath(),t.ellipse(128,76,18,14,0,0,Math.PI*2),t.fill(),t.fillStyle="#e25846",t.beginPath(),t.arc(134,58,12,0,Math.PI*2),t.fill();else if(n==="waffle"){t.save(),t.translate(128,130),t.rotate(-.12),t.fillStyle="#df9a3c",t.beginPath(),t.roundRect(-54,-46,108,92,16),t.fill(),t.strokeStyle="#9f601d",t.lineWidth=5,t.stroke(),t.fillStyle="#b96f21";for(let s=0;s<3;s++)for(let a=0;a<3;a++)t.fillRect(-38+a*28,-32+s*24,20,16);t.fillStyle="#fff0a8",t.fillRect(-16,-12,32,24),t.restore()}else{t.fillStyle="#df4836",t.beginPath(),t.ellipse(128,138,56,48,0,0,Math.PI*2),t.fill(),t.fillStyle="rgba(255,235,220,0.45)",t.beginPath(),t.ellipse(104,118,16,10,-.5,0,Math.PI*2),t.fill(),t.fillStyle="#4c8e3c";for(let s=0;s<5;s++){const a=s/5*Math.PI*2-Math.PI/2;t.beginPath(),t.ellipse(128+Math.cos(a)*18,92+Math.sin(a)*8,14,6,a,0,Math.PI*2),t.fill()}}return Tn(e,1,1,!0)}function ES(){const[n,e]=ln(256,256);e.fillStyle="#fbf0dc",e.fillRect(0,0,256,256),e.fillStyle="rgba(188,68,52,0.52)";for(let t=0;t<256;t+=32)e.fillRect(t,0,14,256),e.fillRect(0,t,256,14);e.fillStyle="rgba(142,38,28,0.42)";for(let t=8;t<256;t+=32)e.fillRect(t,0,4,256),e.fillRect(0,t,256,4);e.fillStyle="rgba(220,168,112,0.22)";for(let t=18;t<256;t+=32)e.fillRect(t,0,3,256),e.fillRect(0,t,256,3);return Tn(n,2,3,!0)}function ep(n=12,e=2){const[t,i]=ln(256,256),s=nr(404);i.fillStyle="#979184",i.fillRect(0,0,256,256);const a=["#c7c1b3","#bdb6a7","#d2cbbe","#b3aca0"];for(let r=0;r<8;r++){const o=r%2===0?0:16;for(let c=-1;c<9;c++)i.fillStyle=a[Math.floor(s()*a.length)],i.beginPath(),i.roundRect(c*32+o+2,r*32+2,28,28,5),i.fill()}return Tn(t,n,e,!0)}function yd(n=14,e=10){const[t,i]=ln(256,256),s=nr(777);i.fillStyle="#8ec269",i.fillRect(0,0,256,256);for(let a=0;a<420;a++)i.fillStyle=s()>.5?"#80b65c":"#9ed077",i.fillRect(s()*256,s()*256,3+s()*4,3+s()*5);for(let a=0;a<16;a++)i.fillStyle=a%2===0?"#fff6d6":"#f7b2aa",i.beginPath(),i.arc(s()*256,s()*256,2.5,0,Math.PI*2),i.fill();return Tn(t,n,e,!0)}function TS(n="kitchen"){const[e,t]=ln(512,340);t.fillStyle="#25312c",t.fillRect(0,0,512,340);const i=nr(n==="bakery"?11:22);for(let r=0;r<80;r++)t.fillStyle="rgba(255,252,240,0.03)",t.beginPath(),t.arc(i()*512,i()*340,12+i()*32,0,Math.PI*2),t.fill();t.strokeStyle="rgba(255,244,218,0.62)",t.lineWidth=4,t.strokeRect(18,18,476,304),t.strokeStyle="rgba(255,244,218,0.28)",t.lineWidth=2,t.strokeRect(26,26,460,288),t.fillStyle="#ffe59c",t.font='bold 34px "PingFang SC", sans-serif',t.textAlign="center",t.fillText(n==="bakery"?"今日现烤 · BAKERY":"农夫乐事 · 今日热菜",256,74),t.strokeStyle="rgba(255,229,156,0.55)",t.beginPath(),t.moveTo(82,92),t.lineTo(430,92),t.stroke();const s=n==="bakery"?["🥐  黄油可颂 .......... 18","🧁  薄荷奶油杯 ........ 22","🧇  金黄华夫饼 ........ 24","🍩  莓果糖霜圈 ........ 16"]:["🍅  番茄牛腩煲 ........ 48","🥘  土豆排骨砂锅 ...... 52","🫕  牛油满贯铜锅 ...... 88","🍜  手擀阳春面 ........ 20"];t.fillStyle="#fff9eb",t.font='bold 26px "PingFang SC", sans-serif',t.textAlign="left",s.forEach((r,o)=>{t.fillText(r,56,146+o*44)});const a=new ha(e);return a.colorSpace=on,a}function AS(){const[n,e]=ln(1024,512),[t,i]=ln(1024,512);e.fillStyle="#8b3727",e.fillRect(0,0,1024,512),e.strokeStyle="#3b1e16",e.lineWidth=22,e.strokeRect(20,20,984,472),e.strokeStyle="#dfae64",e.lineWidth=26,e.strokeRect(52,52,920,408),e.strokeStyle="#5a2319",e.lineWidth=10,e.strokeRect(72,72,880,368),e.strokeStyle="#f2dfc0",e.lineWidth=6,e.strokeRect(86,86,852,340);for(let s=84;s<=940;s+=48)for(const a of[52,460])e.fillStyle=s%96===0?"#7c2b1e":"#325a52",e.beginPath(),e.moveTo(s,a-10),e.lineTo(s+11,a),e.lineTo(s,a+10),e.lineTo(s-11,a),e.closePath(),e.fill();for(let s=104;s<=408;s+=48)for(const a of[52,972])e.fillStyle="#7c2b1e",e.beginPath(),e.moveTo(a,s-10),e.lineTo(a+10,s),e.lineTo(a,s+10),e.lineTo(a-10,s),e.closePath(),e.fill();for(const[s,a]of[[136,134],[888,134],[136,378],[888,378]])e.fillStyle="#d79b4e",e.beginPath(),e.arc(s,a,34,0,Math.PI*2),e.fill(),e.fillStyle="#385f57",e.beginPath(),e.arc(s,a,18,0,Math.PI*2),e.fill();e.fillStyle="#e0aa5d",e.beginPath(),e.moveTo(512,108),e.lineTo(748,256),e.lineTo(512,404),e.lineTo(276,256),e.closePath(),e.fill(),e.strokeStyle="#3b1e16",e.lineWidth=6,e.stroke(),e.fillStyle="#2f5750",e.beginPath(),e.moveTo(512,148),e.lineTo(676,256),e.lineTo(512,364),e.lineTo(348,256),e.closePath(),e.fill(),e.fillStyle="#f5e4c4",e.beginPath(),e.arc(512,256,56,0,Math.PI*2),e.fill(),e.fillStyle="#a44630";for(let s=0;s<8;s++){const a=s/8*Math.PI*2;e.beginPath(),e.ellipse(512+Math.cos(a)*28,256+Math.sin(a)*28,18,9,a,0,Math.PI*2),e.fill()}e.fillStyle="#e3b25a",e.beginPath(),e.arc(512,256,15,0,Math.PI*2),e.fill(),i.fillStyle="#909090",i.fillRect(0,0,1024,512),i.fillStyle="#b8b8b8";for(let s=0;s<512;s+=6)i.fillRect(0,s,1024,2);for(let s=0;s<1024;s+=6)i.fillRect(s,0,2,512);return{map:Tn(n,1,1,!0),bumpMap:Tn(t,1,1,!1)}}function RS(n){const[e,t]=ln(256,256);t.fillStyle="#fbf4e6",t.fillRect(0,0,256,256);const i=n%4;if(i===0)t.fillStyle="#9ad0e5",t.fillRect(28,28,200,118),t.fillStyle="#fff5cf",t.beginPath(),t.arc(178,72,26,0,Math.PI*2),t.fill(),t.fillStyle="#79a864",t.beginPath(),t.moveTo(28,158),t.quadraticCurveTo(118,108,228,154),t.lineTo(228,228),t.lineTo(28,228),t.fill(),t.fillStyle="#e8c48d",t.fillRect(28,174,200,54);else if(i===1){t.fillStyle="#f6e7cb",t.fillRect(28,28,200,200),t.strokeStyle="#7e9958",t.lineWidth=6;for(const s of[-32,0,32]){t.beginPath(),t.moveTo(128+s*.3,210),t.quadraticCurveTo(128+s,140,128+s*1.4,72),t.stroke(),t.fillStyle="#dfa03b";for(let a=0;a<5;a++)t.beginPath(),t.ellipse(128+s*.9+(a%2===0?-8:8),86+a*14,10,5,a%2===0?-.6:.6,0,Math.PI*2),t.fill()}}else i===2?(t.fillStyle="#eff5f1",t.fillRect(28,28,200,200),t.fillStyle="#6db3a6",t.beginPath(),t.roundRect(76,122,104,74,[8,8,36,36]),t.fill(),t.strokeStyle="#4a857a",t.lineWidth=8,t.beginPath(),t.arc(182,152,20,-Math.PI/2,Math.PI/2),t.stroke(),t.fillStyle="#d98842",t.beginPath(),t.ellipse(128,124,48,12,0,0,Math.PI*2),t.fill()):(t.fillStyle="#faebd4",t.fillRect(28,28,200,200),t.fillStyle="#e59244",t.beginPath(),t.arc(128,148,52,0,Math.PI*2),t.fill(),t.beginPath(),t.arc(128,96,34,0,Math.PI*2),t.fill(),t.fillStyle="#60a69a",t.fillRect(102,120,52,10));return Tn(e,1,1,!0)}function PS(){const[n,e]=ln(256,256);e.fillStyle="#f8eed6",e.beginPath(),e.arc(128,128,120,0,Math.PI*2),e.fill(),e.strokeStyle="#3d2a1b",e.lineWidth=4;for(let t=0;t<12;t++){const i=t/12*Math.PI*2,s=t%3===0?84:96;e.beginPath(),e.moveTo(128+Math.cos(i)*s,128+Math.sin(i)*s),e.lineTo(128+Math.cos(i)*108,128+Math.sin(i)*108),e.stroke()}return e.lineCap="round",e.strokeStyle="#2d1e14",e.lineWidth=9,e.beginPath(),e.moveTo(128,128),e.lineTo(80,120),e.stroke(),e.lineWidth=6,e.beginPath(),e.moveTo(128,128),e.lineTo(192,168),e.stroke(),e.fillStyle="#c18a52",e.beginPath(),e.arc(128,128,10,0,Math.PI*2),e.fill(),Tn(n,1,1,!0)}function CS(){const[n,e]=ln(256,256),t=nr(333);e.fillStyle="#e79846",e.fillRect(0,0,256,256);for(let i=12;i<256;i+=30)e.strokeStyle="rgba(170,84,22,0.52)",e.lineWidth=10,e.beginPath(),e.moveTo(0,i),e.bezierCurveTo(85,i+12,170,i-10,256,i+4),e.stroke();for(let i=0;i<600;i++)e.fillStyle=t()>.5?"rgba(255,228,184,0.22)":"rgba(148,74,18,0.16)",e.fillRect(t()*256,t()*256,2,7+t()*5);return Tn(n,1,1,!0)}function tp(n,e,t,i){const[s,a]=ln(320,96),r=a.createLinearGradient(0,0,0,96);r.addColorStop(0,"#edd0a4"),r.addColorStop(1,"#cf995c"),a.fillStyle=r,a.fillRect(0,0,320,96),a.strokeStyle="rgba(128,78,34,0.14)",a.lineWidth=2;for(let u=10;u<96;u+=14)a.beginPath(),a.moveTo(0,u),a.lineTo(320,u+2),a.stroke();a.strokeStyle="#8b5729",a.lineWidth=6,a.strokeRect(3,3,314,90),a.strokeStyle="rgba(255,244,220,0.45)",a.lineWidth=2,a.strokeRect(8,8,304,80),a.fillStyle="#3d2616",a.font='bold 28px "PingFang SC", sans-serif',a.textAlign="left",a.textBaseline="middle",a.fillText(`${n} ${e}`,16,49,178);const o=t>=i,c=o?"#4f9c64":"#fff8ec",l=o?"#fffdf8":"#3d2616";a.fillStyle=c,a.beginPath(),a.roundRect(204,18,98,60,14),a.fill(),a.strokeStyle=o?"#2e6a40":"#7d4d25",a.lineWidth=3.5,a.stroke(),a.fillStyle=l,a.font="bold 27px system-ui, sans-serif",a.textAlign="center",a.fillText(`${t}/${i}`,253,49);const d=new ha(s);return d.colorSpace=on,d.anisotropy=4,d}function Jt(n,e=.72,t=0){return new ze({color:n,roughness:e,metalness:t})}function As(n){const e=new Ue,t=Jt(n.skin??16176048,.62),i=Jt(n.hair,.72),s=Jt(n.top,.8),a=Jt(n.apron,.82),r=Jt(n.bottom,.8),o=Jt(6505519,.56),c=new vt({color:2760472,roughness:.16,clearcoat:.6}),l=Jt(n.accent??15906155,.7),d=new jn(.082,.28,6,12),u=new x(d,r);u.position.set(-.115,.28,0),u.castShadow=!0;const h=new x(d,r);h.position.set(.115,.28,0),h.castShadow=!0;const p=new be(.095,12,10);for(const Nt of[u,h]){const Le=new x(p,o);Le.scale.set(.92,.62,1.35),Le.position.set(0,-.22,-.045),Le.castShadow=!0,Nt.add(Le)}const _=new x(new jn(.225,.34,8,16),s);_.position.set(0,.76,0),_.scale.set(1.06,1,.76),_.castShadow=!0;const v=new x(new gn(.135,.032,8,16),Jt(16775922,.78));v.rotation.x=Math.PI/2,v.position.set(0,1.03,0);const m=new x(new re(.21,.24,.44,16,1,!1,Math.PI*.55,Math.PI*.9),a);m.position.set(0,.65,0),m.castShadow=!0;const f=new x(new gn(.205,.028,8,18),a);f.rotation.x=Math.PI/2,f.scale.set(1.08,.85,1),f.position.set(0,.72,0);const y=new x(new be(.062,10,8),a);y.scale.set(1.3,.72,.55),y.position.set(-.072,.72,.19),y.rotation.z=.28;const T=y.clone();T.position.x=.072,T.rotation.z=-.28;const w=new x(new jn(.02,.14,4,6),a);w.position.set(-.04,.62,.2),w.rotation.z=.22;const P=w.clone();P.position.x=.04,P.rotation.z=-.22;const S=new x(new q(.16,.11,.03),l);S.position.set(0,.62,-.22);const g=new jn(.072,.26,6,12),E=new be(.068,10,10),R=new x(g,s);R.position.set(-.295,.8,0),R.rotation.z=.18,R.castShadow=!0;const M=new x(E,t);M.position.set(0,-.18,0),R.add(M);const k=new x(g,s);k.position.set(.295,.8,0),k.rotation.z=-.18,k.castShadow=!0;const L=new x(E,t);L.position.set(0,-.18,0),k.add(L);const D=new x(new be(.26,22,18),t);D.position.set(0,1.32,0),D.castShadow=!0;const G=new x(new be(.285,22,18),i);G.position.set(0,1.345,.035),G.scale.set(1.03,.98,1.02),G.castShadow=!0;const U=new x(new be(.22,18,14),i);U.position.set(0,1.15,.14),U.scale.set(1.16,.86,.72),U.castShadow=!0;const V=new x(new be(.18,16,12),i);V.position.set(0,1.46,-.17),V.scale.set(1.25,.56,.65);const H=new jn(.055,.18,6,8),J=new x(H,i);J.position.set(-.225,1.24,-.07);const Y=J.clone();Y.position.x=.225;const ee=Jt(n.beret??16050904,.86),de=new x(new be(.295,20,14),ee);de.scale.set(1.14,.36,1.1),de.position.set(.02,1.56,.02),de.rotation.set(.12,0,-.14),de.castShadow=!0;const Ee=new x(new re(.022,.016,.06,6),ee);Ee.position.set(.03,1.66,.04);const Je=new be(.028,10,10),j=new x(Je,c);j.position.set(-.09,1.32,-.242);const ge=new x(Je,c);ge.position.set(.09,1.32,-.242);const Se=Jt(15506580,.82),ke=new be(.034,8,8),fe=new x(ke,Se);fe.scale.set(1.2,.56,.32),fe.position.set(-.14,1.255,-.225);const Ge=new x(ke,Se);return Ge.scale.set(1.2,.56,.32),Ge.position.set(.14,1.255,-.225),e.add(u,h,_,v,m,f,y,T,w,P,S,R,k,D,G,U,V,J,Y,de,Ee,j,ge,fe,Ge),{root:e,leftLeg:u,rightLeg:h,leftArm:R,rightArm:k}}function IS(){const n=new Ue,e=CS(),t=new ze({map:e,roughness:.88}),i=Jt(12610852,.9),s=Jt(16774110,.9),a=Jt(15771302,.72),r=Jt(6269083,.55),o=new ze({color:16042333,roughness:.28,metalness:.72}),c=new vt({color:16775920,roughness:.14,clearcoat:.8}),l=Jt(10860876,.22),d=new vt({color:1906192,roughness:.08,clearcoat:.9}),u=Jt(16774628,.7),h=new x(new be(.215,22,18),t);h.scale.set(1,1.12,.94),h.position.set(0,.22,0),h.castShadow=!0;const p=new x(new be(.145,16,14),s);p.position.set(0,.22,.125),p.scale.set(.95,1.05,.7);const _=new be(.056,10,10);for(const R of[-.085,.085]){const M=new x(new jn(.044,.12,6,10),t);M.position.set(R,.1,.14),M.castShadow=!0;const k=new x(_,s);k.scale.set(1.05,.62,1.25),k.position.set(R,.035,.16),n.add(M,k)}const v=new x(new gn(.125,.028,10,20),r);v.rotation.x=Math.PI/2,v.position.set(0,.39,.02);const m=new x(new be(.032,10,10),o);m.position.set(0,.365,.145);const f=new Ue;f.position.set(0,.5,.04);const y=new x(new be(.168,22,18),t);y.scale.set(1.12,.96,1),y.castShadow=!0,f.add(y);const T=new On(.064,.13,8),w=new On(.038,.086,6);for(const R of[-1,1]){const M=new x(T,i);M.position.set(R*.115,.145,0),M.rotation.z=-R*.24;const k=new x(w,a);k.position.set(R*.114,.138,.026),k.rotation.z=-R*.24,f.add(M,k)}const P=new be(.056,12,10);for(const R of[-.042,.042]){const M=new x(P,s);M.position.set(R,-.045,.138),M.scale.set(1.05,.85,.72),f.add(M)}const S=new x(new be(.02,8,8),a);S.position.set(0,-.022,.178),f.add(S);const g=new re(.0025,.0025,.14,4);for(const R of[-1,1])for(const[M,k]of[[-.03,1.38],[-.048,1.56],[-.066,1.72]]){const L=new x(g,u);L.position.set(R*.12,M,.145),L.rotation.z=R*k,f.add(L)}for(const R of[-.068,.068]){const M=new x(new be(.046,14,12),c);M.position.set(R,.022,.136);const k=new x(new be(.035,12,10),l);k.position.set(R,.024,.156);const L=new x(new be(.022,10,10),d);L.position.set(R,.026,.174);const D=new x(new be(.009,6,6),c);D.position.set(R+.011,.04,.188),f.add(M,k,L,D)}const E=new x(new jn(.036,.28,6,10),i);return E.position.set(.18,.23,-.14),E.rotation.z=-.6,E.castShadow=!0,n.add(h,p,v,m,f,E),{root:n,head:f,tail:E}}function kS(){const n=new Ue,e=Jt(14654544,.85),t=Jt(16773590,.88),i=Jt(14244418,.65),s=new ze({color:16042333,roughness:.28,metalness:.72}),a=Jt(3811870,.28),r=new x(new jn(.16,.3,8,14),e);r.rotation.x=Math.PI/2,r.position.set(0,.24,0),r.castShadow=!0;const o=new x(new gn(.12,.024,8,16),i);o.rotation.x=Math.PI*.42,o.position.set(0,.3,-.14);const c=new x(new be(.026,8,8),s);c.position.set(0,.24,-.24);const l=new x(new be(.16,16,14),e);l.position.set(0,.38,-.2),l.castShadow=!0;const d=new x(new be(.078,12,10),t);d.scale.set(1.05,.82,1.12),d.position.set(0,.34,-.34);const u=new x(new be(.022,8,8),a);u.position.set(0,.36,-.42);for(const f of[-.06,.06]){const y=new x(new be(.022,8,8),a);y.position.set(f,.42,-.33),n.add(y)}const h=new On(.055,.1,6),p=new x(h,e);p.position.set(-.09,.52,-.18),p.rotation.z=.25;const _=new x(h,e);_.position.set(.09,.52,-.18),_.rotation.z=-.25;const v=new re(.042,.036,.18,8);for(const[f,y]of[[-.1,-.14],[.1,-.14],[-.1,.14],[.1,.14]]){const T=new x(v,t);T.position.set(f,.09,y),T.castShadow=!0,n.add(T)}const m=new x(new gn(.07,.032,8,12,Math.PI*1.4),e);return m.position.set(0,.35,.24),m.rotation.y=Math.PI/2,n.add(r,o,c,l,d,u,p,_,m),{root:n,tail:m}}let Nr=null;function LS(){const n=new re(.082,.062,.095,28,2,!1),e=n.attributes.position;for(let t=0;t<e.count;t++){const i=e.getX(t),s=e.getZ(t);if(Math.hypot(i,s)>.01){const r=Math.atan2(s,i),o=1+Math.sin(r*14)*.055;e.setX(t,i*o),e.setZ(t,s*o)}}return n.computeVertexNormals(),n}function DS(){const n=[];for(let s=0;s<=28;s++){const a=s/28,r=a*2.5*Math.PI*2,o=(1-a*.92)*.056,c=.008+a*.115;n.push(new O(Math.cos(r)*o,c,Math.sin(r)*o))}const i=new xf(n);return new cd(i,26,.025,7,!1)}function NS(){const n=new be(.082,20,14),e=n.attributes.position;for(let t=0;t<e.count;t++){const i=e.getX(t),s=e.getY(t),a=e.getZ(t),r=Math.atan2(a,i),o=1+Math.cos(r*6)*.048*(1-Math.abs(s/.082));e.setX(t,i*1.06*o),e.setY(t,s*.82),e.setZ(t,a*1.06*o)}return n.computeVertexNormals(),n}function US(){return Nr||(Nr={mats:{croissantTop:new vt({color:14255917,roughness:.34,clearcoat:.32,clearcoatRoughness:.25}),croissantEdge:new ze({color:12150813,roughness:.56}),paperCup:new ze({color:15851202,roughness:.88}),muffin:new ze({color:13924402,roughness:.72}),mintCream:new vt({color:9953232,roughness:.32,clearcoat:.22}),heartTopper:new vt({color:15227468,roughness:.2,clearcoat:.55}),waffleBase:new ze({color:14455600,roughness:.62}),waffleRib:new ze({color:15707718,roughness:.5}),butter:new vt({color:16773280,roughness:.24,clearcoat:.45}),dough:new ze({color:14063184,roughness:.66}),glazePink:new vt({color:15495059,roughness:.16,clearcoat:.65}),glazeChoc:new vt({color:6043169,roughness:.22,clearcoat:.48}),cookie:new ze({color:14458956,roughness:.72}),chocChip:new ze({color:4531734,roughness:.45}),tomato:new vt({color:14236973,roughness:.18,clearcoat:.7,clearcoatRoughness:.14}),leaf:new ze({color:5082681,roughness:.6}),bowl:new vt({color:16578282,roughness:.22,clearcoat:.5}),bowlRim:new ze({color:12742212,roughness:.45}),broth:new vt({color:13915690,roughness:.16,clearcoat:.65}),beef:new ze({color:8142626,roughness:.42}),tofu:new ze({color:15780222,roughness:.52}),eggWhite:new ze({color:16776437,roughness:.32}),eggYolk:new vt({color:16093731,roughness:.2,clearcoat:.45}),scallion:new ze({color:5218116,roughness:.48}),plate:new vt({color:15920352,roughness:.28,clearcoat:.4}),stain:new ze({color:10908738,roughness:.7}),silver:new ze({color:13620956,roughness:.22,metalness:.85}),seedBag:new ze({color:15126436,roughness:.86}),seedLabel:new ze({color:6070098,roughness:.7}),sprinkleA:new ze({color:16774338,roughness:.35}),sprinkleB:new ze({color:7591102,roughness:.35}),sprinkleC:new ze({color:16363870,roughness:.35})},geos:{segSphere:new be(.056,12,10),flutedCup:LS(),muffinDome:new be(.08,14,10,0,Math.PI*2,0,Math.PI*.58),creamSwirl:DS(),topper:new be(.024,10,8),waffleBody:new q(.16,.036,.16),waffleRibH:new q(.162,.015,.018),waffleRibV:new q(.018,.015,.162),butterPat:new q(.044,.02,.044),donutRing:new gn(.068,.032,10,20),donutGlaze:new gn(.068,.029,10,20,Math.PI*2),sprinkle:new re(.005,.005,.024,5),cookieBase:new re(.082,.088,.024,16),cookieTop:new be(.082,14,8,0,Math.PI*2,0,Math.PI*.42),chip:new On(.014,.016,6),tomato:NS(),stem:new re(.008,.013,.042,6),calyx:new On(.038,.014,4),bowl:new re(.15,.095,.092,20),bowlRim:new gn(.148,.011,8,20),broth:new re(.132,.132,.024,18),cube:new q(.042,.028,.038),eggHalf:new be(.032,10,8),eggYolk:new be(.018,8,6),scallion:new gn(.011,.004,5,8),plate:new re(.145,.115,.026,20),plateStain:new re(.075,.075,.006,12),fork:new q(.014,.008,.2),seedBag:new q(.135,.185,.042),seedLabel:new q(.098,.092,.046)}},Nr)}function wn(n){const e=US(),t=new Ue;if(n==="croissant")for(let i=0;i<7;i++){const s=(i-3)/3,a=1-Math.abs(s)*.48,r=new x(e.geos.segSphere,i%2===0?e.mats.croissantTop:e.mats.croissantEdge);r.position.set(s*.092,.036+(1-Math.abs(s))*.014,s*s*.038),r.scale.set(.76*a,.72*a,.92*a),r.rotation.y=-s*.45,r.castShadow=!0,t.add(r)}else if(n==="cupcake"){const i=new x(e.geos.flutedCup,e.mats.paperCup);i.position.y=.0475,i.castShadow=!0;const s=new x(e.geos.muffinDome,e.mats.muffin);s.position.y=.088,s.scale.y=.56;const a=new x(e.geos.creamSwirl,e.mats.mintCream);a.position.y=.098,a.castShadow=!0;const r=new x(e.geos.topper,e.mats.heartTopper);r.position.set(.016,.23,0),r.scale.set(1.05,1.15,.7),r.rotation.z=-.25,t.add(i,s,a,r)}else if(n==="waffle"){const i=new x(e.geos.waffleBody,e.mats.waffleBase);i.position.y=.018,i.castShadow=!0,t.add(i);for(const a of[-.068,-.022,.022,.068]){const r=new x(e.geos.waffleRibH,e.mats.waffleRib);r.position.set(0,.038,a);const o=new x(e.geos.waffleRibV,e.mats.waffleRib);o.position.set(a,.038,0),t.add(r,o)}const s=new x(e.geos.butterPat,e.mats.butter);s.position.set(0,.052,0),s.rotation.y=.4,t.add(s)}else if(n==="donut"){const i=new x(e.geos.donutRing,e.mats.dough);i.rotation.x=Math.PI/2,i.position.y=.032,i.castShadow=!0;const s=new x(e.geos.donutGlaze,e.mats.glazePink);s.rotation.x=Math.PI/2,s.position.y=.044,s.scale.z=.72,t.add(i,s);const a=[e.mats.sprinkleA,e.mats.sprinkleB,e.mats.sprinkleC];for(let r=0;r<12;r++){const o=r/12*Math.PI*2,c=r%2===0?.064:.072,l=new x(e.geos.sprinkle,a[r%3]);l.position.set(Math.cos(o)*c,.067,Math.sin(o)*c),l.rotation.set(Math.PI/2,o*1.7,r*.5),t.add(l)}}else if(n==="cookie"){const i=new x(e.geos.cookieBase,e.mats.cookie);i.position.y=.012,i.castShadow=!0;const s=new x(e.geos.cookieTop,e.mats.cookie);s.position.y=.012,s.scale.y=.42,t.add(i,s);const a=[[0,.01],[.04,.02],[-.042,.015],[.02,-.042],[-.024,-.036],[.046,-.024],[-.01,.048],[-.052,-.015]];for(const[r,o]of a){const c=new x(e.geos.chip,e.mats.chocChip);c.position.set(r,.044,o),c.rotation.z=r*2.2,t.add(c)}}else if(n==="tomato"){const i=new x(e.geos.tomato,e.mats.tomato);i.position.y=.068,i.castShadow=!0;const s=new x(e.geos.stem,e.mats.leaf);s.position.y=.145,t.add(i,s);for(let a=0;a<5;a++){const r=a/5*Math.PI*2,o=new x(e.geos.calyx,e.mats.leaf);o.position.set(Math.cos(r)*.024,.132,Math.sin(r)*.024),o.rotation.set(.35,-r,.25),t.add(o)}}else if(n==="dish"){const i=new x(e.geos.bowl,e.mats.bowl);i.position.y=.046,i.castShadow=!0;const s=new x(e.geos.bowlRim,e.mats.bowlRim);s.rotation.x=Math.PI/2,s.position.y=.092;const a=new x(e.geos.broth,e.mats.broth);a.position.y=.078;const r=new x(e.geos.cube,e.mats.beef);r.position.set(-.048,.096,.015),r.rotation.y=.5;const o=new x(e.geos.cube,e.mats.beef);o.position.set(-.01,.096,-.052),o.rotation.y=-.35;const c=new x(e.geos.cube,e.mats.tofu);c.position.set(.055,.096,.032);const l=new x(e.geos.eggHalf,e.mats.eggWhite);l.scale.set(1.15,.48,.9),l.position.set(.045,.096,-.038);const d=new x(e.geos.eggYolk,e.mats.eggYolk);d.scale.set(1,.52,1),d.position.set(.045,.106,-.038),t.add(i,s,a,r,o,c,l,d);for(const[u,h]of[[.01,.055],[-.02,.012],[.018,-.01]]){const p=new x(e.geos.scallion,e.mats.scallion);p.rotation.x=Math.PI/2,p.position.set(u,.094,h),t.add(p)}}else if(n==="dirty_plate"){const i=new x(e.geos.plate,e.mats.plate);i.position.y=.013;const s=new x(e.geos.plateStain,e.mats.stain);s.position.set(.02,.028,.01);const a=new x(e.geos.fork,e.mats.silver);a.position.set(-.04,.032,.01),a.rotation.y=.52,t.add(i,s,a)}else{const i=new x(e.geos.seedBag,e.mats.seedBag);i.position.y=.092;const s=new x(e.geos.seedLabel,e.mats.seedLabel);s.position.y=.1,t.add(i,s)}return t.traverse(i=>{i.userData.sharedAsset=!0}),t}function Fe(n,e=.72,t=0,i){return new ze({color:n,roughness:e,metalness:t,...i})}let Ra=null;function OS(){if(Ra)return Ra;const n=MS(1,1);return Ra=new ze({map:n.map,bumpMap:n.bumpMap,bumpScale:.015,roughness:.76}),Ra.userData.sharedMat=!0,Ra}const wi=Fe(14197608,.52),Ft=Fe(12946770,.58),Zt=Fe(9329713,.65),Bl=Fe(6111016,.8),es=Fe(14332508,.25,.82),vi=new vt({color:16513007,roughness:.18,clearcoat:.55}),Ya=new vt({color:15398644,transparent:!0,opacity:.24,roughness:.06,metalness:.05,reflectivity:.9});for(const n of[wi,Ft,Zt,Bl,es,vi,Ya])n.userData.sharedMat=!0;function Ec(n){const e=new Ue,t=new x(new q(.9,.09,.84),Bl);t.position.y=.045,t.receiveShadow=!0;const i=new x(new q(.96,.72,.9),OS());i.position.y=.45,i.castShadow=!0,i.receiveShadow=!0;const s=new x(new q(1.02,.075,.98),wi);s.position.y=.845,s.castShadow=!0,s.receiveShadow=!0;const a=new x(new q(1.03,.032,.04),Ft);if(a.position.set(0,.815,.48),e.add(t,i,s,a),n.frontStyle==="medallion"&&n.medallionKind){const r=new x(new re(.24,.24,.036,24),Ft);r.rotation.x=Math.PI/2,r.position.set(0,.44,.462);const o=new x(new To(.215,24),new ze({map:bS(n.medallionKind),roughness:.56}));o.position.set(0,.44,.482),e.add(r,o)}else if(n.frontStyle==="drawers")for(let r=0;r<3;r++){const o=.22+r*.22,c=new x(new q(.76,.18,.045),Ft);c.position.set(0,o,.455),c.castShadow=!0;const l=new x(new q(.24,.04,.032),Zt);l.position.set(0,o+.02,.482),e.add(c,l)}else{const r=new x(new q(.76,.18,.045),Ft);r.position.set(0,.66,.455);const o=new x(new q(.22,.038,.032),Zt);o.position.set(0,.67,.482);const c=new x(new q(.78,.42,.04),Bl);c.position.set(0,.31,.442),e.add(r,o,c);for(let d=0;d<4;d++){const u=new x(new re(.14,.12,.022,16),vi);u.position.set(-.18,.14+d*.028,.44),e.add(u)}const l=new x(new re(.11,.08,.08,14),vi);l.position.set(.19,.16,.44),e.add(l)}return e}function FS(n,e,t,i){const s=new x(new q(.92,.05,.76),Ft);s.position.y=.905,s.castShadow=!0,s.receiveShadow=!0,n.add(s);const a=new x(new q(.92,.08,.045),wi);a.position.set(0,.955,.358);const r=a.clone();r.position.z=-.358;const o=new x(new q(.045,.095,.76),wi);o.position.set(-.438,.96,0);const c=o.clone();c.position.x=.438;const l=new x(new q(.052,.028,.18),Zt);l.position.set(-.442,.97,0);const d=l.clone();d.position.x=.442,n.add(a,r,o,c,l,d);const u=e.trayInfo??{itemName:"点心",count:8,capacity:12},h=new ze({map:tp(i,u.itemName,u.count,u.capacity),roughness:.48}),p=new x(new q(.64,.2,.036),Zt);p.position.set(0,.99,.42),p.rotation.x=-.32;const _=new x(new kt(.6,.18),h);_.position.set(0,.995,.44),_.rotation.x=-.32,n.add(p,_);const v=[];for(let f=0;f<3;f++)for(let y=0;y<4;y++)v.push(new O(-.3+y*.2,.935,-.22+f*.215));const m=new Ue;return n.add(m),{id:e.id,foodKind:t,itemName:u.itemName,icon:i,capacity:u.capacity,slots:v,itemsGroup:m,plaqueMat:h}}function BS(){const n=new Ue,e=.86,t=.64,i=.88,s=new q(.055,i,.055);for(const[p,_]of[[-e/2+.028,-t/2+.028],[e/2-.028,-t/2+.028],[-e/2+.028,t/2-.028],[e/2-.028,t/2-.028]]){const v=new x(s,Zt);v.position.set(p,i/2,_),v.castShadow=!0,n.add(v)}const a=new x(new q(e,.055,t),Ft);a.position.y=.028;const r=new x(new q(e+.03,.055,t+.03),Ft);r.position.y=i,r.castShadow=!0,n.add(a,r);const o=new x(new q(e-.08,i-.1,.015),Ya);o.position.set(0,i/2,t/2-.018);const c=o.clone();c.position.z=-t/2+.018;const l=new x(new q(.015,i-.1,t-.08),Ya);l.position.set(-e/2+.018,i/2,0);const d=l.clone();d.position.x=e/2-.018,n.add(o,c,l,d);const u=[["cupcake","cupcake","cupcake"],["donut","donut","donut"],["cookie","croissant","cookie"]];for(let p=0;p<3;p++){const _=.06+p*.27;if(p>0){const m=new x(new q(e-.08,.028,t-.08),wi);m.position.y=_,n.add(m)}u[p].forEach((m,f)=>{const y=wn(m);y.scale.setScalar(.88),y.position.set(-.23+f*.23,_+.016,0),n.add(y)})}for(let p=0;p<3;p++){const _=wn("cookie");_.position.set(-.22,i+.028+p*.036,.04),_.scale.setScalar(.95),n.add(_)}const h=wn("donut");return h.position.set(.22,i+.028,-.02),n.add(h),n}function Ur(n=1){const e=new Ue,t=1.52,i=.42,s=2.15,a=new x(new q(t,s,.04),Ft);a.position.set(0,s/2,-i/2+.02),e.add(a);for(const o of[-t/2+.03,t/2-.03]){const c=new x(new q(.06,s,i),Zt);c.position.set(o,s/2,0),c.castShadow=!0,e.add(c)}const r=[15231838,15906116,7125158,10190018,8304738,15241384];for(let o=0;o<5;o++){const c=.1+o*.48,l=new x(new q(t-.04,.048,i),wi);if(l.position.y=c,l.receiveShadow=!0,e.add(l),o<4)for(let d=0;d<6;d++){const u=-.56+d*.22,h=(o*7+d+n)%3;if(h===0){const p=new x(new re(.062,.066,.18,12),new vt({color:r[(d+o+n)%r.length],roughness:.22,clearcoat:.65}));p.position.set(u,c+.115,.02);const _=new x(new re(.056,.056,.036,12),Fe(16511453,.8));_.position.set(u,c+.215,.02),e.add(p,_)}else if(h===1){const p=new x(new q(.16,.14,.16),Fe(r[(d+o*2+n)%r.length],.72));p.position.set(u,c+.095,.02);const _=new x(new q(.166,.024,.04),Fe(16774628,.6));_.position.set(u,c+.1,.02),e.add(p,_)}else{const p=new x(new q(.14,.22,.11),Fe(15720902,.88));p.position.set(u,c+.135,.02);const _=new x(new q(.144,.06,.114),Fe(d%2===0?6269083:13925700,.78));_.position.set(u,c+.15,.02),e.add(p,_)}}}return e}function vh(n){const e=new Ue,t=new x(new q(1.18,.072,.92),wi);t.position.y=.75,t.castShadow=!0,t.receiveShadow=!0;const i=new x(new q(1,.08,.74),Ft);i.position.y=.69,e.add(t,i);const s=new re(.036,.028,.72,10);for(const[r,o]of[[-.46,-.34],[.46,-.34],[-.46,.34],[.46,.34]]){const c=new x(s,Zt);c.position.set(r,.36,o),c.castShadow=!0,e.add(c)}function a(r,o){const c=new Ue,l=new x(new q(.42,.048,.42),Ft);l.position.y=.44,l.castShadow=!0,c.add(l);for(const[u,h]of[[-.16,-.16],[.16,-.16],[-.16,.16],[.16,.16]]){const p=new x(new re(.02,.016,.44,6),Zt);p.position.set(u,.22,h),p.castShadow=!0,c.add(p)}for(const u of[-.14,-.05,.05,.14]){const h=new x(new re(.012,.012,.42,6),Zt);h.position.set(u,.66,-.17),c.add(h)}const d=new x(new q(.42,.068,.055),Ft);return d.position.set(0,.87,-.17),d.castShadow=!0,c.add(d),c.position.set(r,0,0),c.rotation.y=o,c}if(e.add(a(-.74,-Math.PI/2),a(.74,Math.PI/2)),n==="lamp"){const r=new x(new re(.065,.09,.04,12),es);r.position.set(-.22,.806,0);const o=new x(new re(.016,.016,.22,8),es);o.position.set(-.22,.92,0);const c=new x(new re(.08,.145,.16,14),Fe(16773583,.6,0,{emissive:16766340,emissiveIntensity:.72}));c.position.set(-.22,1.07,0);const l=new Po(16765572,.75,4.2,1.6);l.position.set(-.22,1.02,0);const d=new x(new re(.042,.034,.07,12),vi);d.position.set(.24,.82,.12),e.add(r,o,c,l,d)}else if(n==="flowers"){const r=new x(new re(.055,.082,.18,14),new vt({color:3893870,roughness:.2,clearcoat:.65}));r.position.set(0,.875,0),e.add(r);const o=[9120810,13193800,15906156,5406529];for(let l=0;l<7;l++){const d=l/7*Math.PI*2,u=new x(new be(.052,10,8),Fe(o[l%4],.75));u.position.set(Math.cos(d)*.075,1.01+l%2*.045,Math.sin(d)*.075),e.add(u)}const c=wn("donut");c.scale.setScalar(.85),c.position.set(.28,.785,.14),e.add(c)}else{const r=wn("dirty_plate");r.position.set(.18,.785,.06);const o=new x(new re(.042,.034,.072,12),vi);o.position.set(-.22,.82,-.08),e.add(r,o)}return e}function zl(n,e){const t=new Ue,i=Fe(6269083,.48),s=3,a=Fe(16511972,.8),r=new x(new q(.22,2.58,.36),i);r.position.set(-s/2+.11,1.29,0),r.castShadow=!0;const o=r.clone();o.position.x=s/2-.11;const c=new x(new q(s+.24,.24,.4),i);c.position.set(0,2.6,0),c.castShadow=!0;const l=new x(new q(s+.2,.52,.3),a);l.position.set(0,2.96,0);const d=new x(new q(s,.06,.44),Zt);d.position.set(0,.03,0),t.add(r,o,c,l,d);function u(p){const _=new Ue,v=1.26,m=2.46;_.position.set(p*(s/2-.22),.04,0);const f=new Ue,y=new x(new q(v,.92,.075),i);y.position.set(-p*(v/2),.46,0),y.castShadow=!0;const T=new x(new q(v,.18,.075),i);T.position.set(-p*(v/2),m-.09,0);const w=new x(new q(.14,m,.075),i);w.position.set(-p*.07,m/2,0);const P=new x(new q(.14,m,.075),i);P.position.set(-p*(v-.07),m/2,0);const S=new x(new q(v-.26,1.38,.02),Ya);S.position.set(-p*(v/2),1.6,0);const g=new x(new q(.045,1.38,.045),i);g.position.set(-p*(v/2),1.6,0);const E=new x(new q(v-.26,.045,.045),i);E.position.set(-p*(v/2),1.35,0);const R=E.clone();R.position.y=1.85;const M=new x(new q(.04,.18,.1),es);return M.position.set(-p*(v-.12),1.05,.055),f.add(y,T,w,P,S,g,E,R,M),_.add(f),_.rotation.y=p*.58,_}t.add(u(-1),u(1));const h=new x(new q(.68,.24,.04),Ft);return h.position.set(0,2.28,.16),t.add(h),t.position.set(n,0,e),t}function Tc(n,e,t,i,s,a){const r=new Ue,o=new x(new q(t,.96,.3),i);o.position.set(0,.48,0),o.castShadow=!0,o.receiveShadow=!0;const c=new x(new q(t,.62,.3),i);c.position.set(0,2.91,0),c.castShadow=!0;const l=.62;for(const T of[-t/2+l/2,t/2-l/2]){const w=new x(new q(l,1.66,.3),i);w.position.set(T,1.79,0),w.castShadow=!0,r.add(w)}const d=new x(new q(t-.8,.085,.42),wi);d.position.set(0,.98,a*.04),d.castShadow=!0;const u=new x(new q(t-.88,.075,.34),Ft);u.position.set(0,2.58,0);const h=new x(new q(.065,1.62,.12),Ft);h.position.set(0,1.78,0),h.castShadow=!0;const p=new x(new q(t-1.2,.055,.1),Ft);p.position.set(0,1.84,0),p.castShadow=!0;const _=new x(new q(t-1.24,1.56,.015),Ya);_.position.set(0,1.78,0),r.add(o,c,d,u,h,p,_);const v=a*.24,m=new x(new re(.025,.025,t-.35,8),Zt);m.rotation.z=Math.PI/2,m.position.set(0,2.68,v);for(const T of[-(t-.32)/2,(t-.32)/2]){const w=new x(new be(.048,10,8),Zt);w.position.set(T,2.68,v),r.add(w)}r.add(m);const f=new ze({map:s,roughness:.94,side:$t});function y(T){const w=new kt(.88,1.78,22,6),P=w.attributes.position;for(let g=0;g<P.count;g++){const E=P.getX(g),M=(P.getY(g)+.89)/1.78,k=Math.sin((E+.44)*Math.PI*7)*.048,L=(1-M)*.06*(E>0?1:-1);P.setX(g,E+L*.4),P.setZ(g,k+(1-M)*.025)}w.computeVertexNormals();const S=new x(w,f);return S.position.set(T*(t/2-1.04),1.8,v),S.castShadow=!0,S}return r.add(y(-1),y(1)),r.position.set(n,0,e),r}function yh(){const n=new Ue,e=new x(new q(.95,.045,.24),wi);e.castShadow=!0,n.add(e);for(const a of[-.32,.32]){const r=new x(new q(.04,.16,.18),Zt);r.position.set(a,-.1,-.02),r.rotation.x=.28,n.add(r)}const t=new x(new re(.068,.054,.12,12),vi);t.position.set(.28,.082,0),n.add(t);for(let a=0;a<4;a++){const r=new x(new On(.024,.24,5),Fe(a%2===0?5407300:7250004,.65));r.position.set(.28+(a-1.5)*.025,.22,a%2*.02-.01),r.rotation.z=(a-1.5)*.14,n.add(r)}const i=[13197900,6269083,14988636];for(let a=0;a<3;a++){const r=new x(new q(.045,.2+a*.02,.15),Fe(i[a],.8));r.position.set(-.34+a*.052,.12+a*.01,0),n.add(r)}const s=new x(new re(.042,.038,.088,12),vi);return s.position.set(.02,.068,.02),n.add(s),n}function Or(n,e=.56,t=.68){const i=new Ue,s=new x(new q(e+.06,t+.06,.045),Ft);s.castShadow=!0;const a=new x(new kt(e,t),new ze({map:RS(n),roughness:.78}));return a.position.z=.025,i.add(s,a),i}function zS(){const n=new Ue,e=new x(new re(.32,.32,.055,28),Ft);e.rotation.x=Math.PI/2;const t=new x(new To(.285,28),new ze({map:PS(),roughness:.55}));return t.position.z=.03,n.add(e,t),n}function xh(n){const e=new Ue,t=new x(new q(2.15,1.42,.08),Ft);t.castShadow=!0;const i=new x(new kt(1.96,1.24),new ze({map:TS(n),roughness:.9}));i.position.z=.045;const s=new x(new q(1.8,.045,.09),Zt);s.position.set(0,-.68,.06);const a=new x(new re(.012,.012,.1,6),Fe(16775920,.9));return a.rotation.z=Math.PI/2,a.position.set(.3,-.645,.075),e.add(t,i,s,a),e}function HS(n,e){const t=new Ue;if(n==="prep"){if(e==="board"){const i=new x(new q(.64,.052,.48),Fe(14990468,.62));i.position.y=.91;const s=wn("tomato");s.position.set(-.15,.935,.04);const a=new x(new q(.18,.22,.16),Zt);a.position.set(.24,.99,-.18);const r=new x(new q(.28,.012,.068),Fe(14476006,.18,.85));r.position.set(.1,.945,.08),r.rotation.y=.45;const o=new x(new q(.1,.022,.032),Zt);o.position.set(.26,.95,.01),o.rotation.y=.45,t.add(i,s,a,r,o)}else if(e==="mill"){const i=new x(new re(.32,.34,.08,18),Ft);i.position.y=.92;const s=new x(new re(.26,.28,.16,18),Fe(10265254,.88));s.position.y=1.03;const a=new x(new re(.22,.22,.14,18),Fe(12172994,.82));a.position.y=1.18;const r=new x(new re(.024,.024,.18,8),Zt);r.position.set(.14,1.32,0),t.add(i,s,a,r)}else if(e==="jar")for(const[i,s,a,r]of[[-.18,0,1,13193792],[.2,.08,.78,6269083]]){const o=new x(new re(.16*a,.2*a,.38*a,18),new vt({color:10641212,roughness:.36,clearcoat:.35}));o.position.set(i,.88+.19*a,s);const c=new x(new re(.17*a,.18*a,.07*a,18),Fe(r,.9));c.position.set(i,.88+.37*a,s);const l=new x(new gn(.165*a,.012,6,16),Fe(15254664,.8));l.rotation.x=Math.PI/2,l.position.set(i,.88+.345*a,s),t.add(o,c,l)}else if(e==="slicer"){const i=new x(new q(.42,.06,.34),Ft);i.position.set(-.14,.91,0);const s=new x(new q(.28,.14,.24),Fe(15067370,.28,.65));s.position.set(-.16,1,-.02);const a=new x(new re(.14,.14,.02,20),Fe(13950434,.18,.88));a.rotation.x=Math.PI/2,a.position.set(-.16,1.05,.11);const r=new x(new q(.22,.03,.22),vi);r.position.set(.02,.955,.12);const o=new x(new re(.1,.12,.24,14),Zt);o.position.set(.25,1,-.04);const c=new x(new re(.105,.105,.03,14),wi);c.position.set(.25,1.13,-.04);const l=new x(new re(.014,.014,.18,8),Zt);l.position.set(.25,1.21,-.04),t.add(i,s,a,r,o,c,l)}else{const i=new x(new re(.24,.2,.17,18),Fe(13204290,.26,.72));i.position.set(-.08,.96,0);const s=new x(new re(.21,.21,.02,16),new vt({color:14237478,roughness:.12,clearcoat:.8}));s.position.set(-.08,1.04,0);const a=new x(new re(.09,.06,.07,12),vi);a.position.set(.26,.92,.12),t.add(i,s,a)}return t}if(n==="sink"){const i=new x(new q(.72,.1,.56),vi);i.position.y=.88;const s=new x(new q(.6,.02,.44),new vt({color:8377068,roughness:.1,transparent:!0,opacity:.82}));s.position.y=.925;const a=new x(new re(.024,.024,.28,10),es);a.position.set(0,1.05,-.22);const r=new x(new gn(.08,.02,8,12,Math.PI),es);r.position.set(0,1.18,-.14),r.rotation.y=Math.PI/2;const o=new x(new re(.036,.038,.12,10),Fe(6269083,.3));return o.position.set(.28,.95,-.16),t.add(i,s,a,r,o),t}if(e==="copperpot"){const i=new x(new re(.32,.34,.08,18),Fe(3815478,.6));i.position.y=.91;const s=new x(new re(.3,.25,.24,22),Fe(14456644,.22,.78));s.position.y=1.05;const a=new x(new re(.27,.27,.03,20),new vt({color:14237220,roughness:.14,clearcoat:.75}));a.position.y=1.16;const r=new x(new re(.075,.11,.38,16),Fe(15050068,.2,.8));r.position.y=1.28;const o=new x(new gn(.055,.015,6,12),es);o.position.set(-.31,1.07,0);const c=o.clone();c.position.x=.31,t.add(i,s,a,r,o,c)}else if(e==="claypot"){const i=new x(new re(.26,.28,.05,16),Fe(3814706,.75));i.position.y=.9;const s=new x(new re(.24,.21,.22,18),new vt({color:9327410,roughness:.42,clearcoat:.25}));s.position.y=1.02;const a=new x(new be(.23,16,10,0,Math.PI*2,0,Math.PI*.5),new vt({color:12678213,roughness:.36,clearcoat:.3}));a.position.y=1.1;const r=new x(new be(.045,10,8),Fe(5386267,.6));r.position.y=1.32,t.add(i,s,a,r)}else if(e==="oven"){const i=new x(new q(.86,.34,.78),Fe(12545360,.8));i.position.y=1.04;const s=new x(new be(.42,18,12,0,Math.PI*2,0,Math.PI*.55),Fe(13204316,.76));s.position.y=1.2;const a=new x(new re(.18,.18,.22,14),Fe(2824979,.92));a.rotation.x=Math.PI/2,a.position.set(0,1.12,.34);const r=new x(new q(.28,.12,.04),Fe(16751678,.3,0,{emissive:16740384,emissiveIntensity:1.35}));r.position.set(0,1.06,.42);const o=new x(new re(.08,.09,.52,12),Fe(7227192,.82));o.position.set(-.22,1.68,-.14),t.add(i,s,a,r,o)}else if(e==="fryer"){const i=new x(new q(.68,.24,.62),Fe(12371660,.24,.78));i.position.y=.98;const s=new x(new q(.56,.03,.5),new vt({color:15774256,roughness:.14,clearcoat:.8}));s.position.y=1.095;const a=new x(new q(.055,.045,.28),Fe(3813934,.6));a.position.set(0,1.135,.34),a.rotation.x=-.32,t.add(i,s,a)}else if(e==="grill"){const i=new x(new q(.8,.22,.6),Fe(4868686,.6,.45));i.position.y=.98;const s=new x(new q(.68,.04,.46),Fe(16739118,.4,0,{emissive:16734746,emissiveIntensity:1.05}));s.position.y=1.09,t.add(i,s);for(let a=0;a<4;a++){const r=new x(new re(.012,.012,.58,6),es);r.rotation.x=Math.PI/2,r.position.set(-.22+a*.145,1.145,0),t.add(r)}}else{const i=e==="noodle"?13620956:3093048,s=new x(new q(.72,.06,.68),Fe(4210756,.65,.4));s.position.y=.9;const a=new x(new re(.32,.22,.19,20),Fe(i,.3,.72));a.position.y=1;const r=new x(new re(.28,.28,.02,18),new vt({color:e==="noodle"?16313536:8145451,roughness:.18,clearcoat:.6}));r.position.y=1.08;const o=new x(new re(.024,.028,.28,8),Zt);o.rotation.z=Math.PI*.36,o.position.set(.36,1.1,0),t.add(s,a,r,o)}return t}function GS(){const n=new Ue,e=[{x:6,w:6.2,h:4.8,wall:16444370,awning:13196876},{x:13.5,w:6.8,h:5.2,wall:15134694,awning:6269083},{x:21,w:6.5,h:4.6,wall:16244432,awning:14458956}];for(const r of e){const o=new x(new q(r.w,r.h,2.2),Fe(r.wall,.85));o.position.set(r.x,r.h/2,-2.6);const c=new x(new q(r.w+.4,.42,2.6),Fe(11035722,.8));c.position.set(r.x,r.h+.2,-2.5);const l=new x(new q(r.w-.8,.14,1.2),Fe(r.awning,.82));l.position.set(r.x,2.45,-1.05),l.rotation.x=.28,n.add(o,c,l);for(const d of[-r.w*.26,r.w*.26]){const u=new x(new q(1.1,1.2,.08),Fe(10471640,.25));u.position.set(r.x+d,3.6,-1.48);const h=new x(new q(1.24,1.34,.05),Fe(16512228,.8));h.position.set(r.x+d,3.6,-1.5),n.add(h,u)}}for(const r of[9.5,20.5]){const o=new x(new re(.06,.09,3.2,8),Fe(3818048,.55,.6));o.position.set(r,1.6,3);const c=new x(new be(.18,12,10),Fe(16774356,.2,0,{emissive:16766340,emissiveIntensity:.7}));c.position.set(r,3.25,3),n.add(o,c)}const t=new Ue,i=new x(new q(.62,.88,.05),Ft);i.rotation.x=-.18,i.position.set(0,.44,.08);const s=new x(new q(.62,.88,.05),Ft);s.rotation.x=.18,s.position.set(0,.44,-.08);const a=new x(new kt(.5,.66),Fe(2634798,.92));return a.position.set(0,.48,.115),a.rotation.x=-.18,t.add(i,s,a),t.position.set(16.7,.01,4.9),t.rotation.y=-.35,n.add(t),n}function VS(){const n=new Ue,e=Fe(9343380,.9);for(let o=0;o<8;o++){const c=o/8*Math.PI*2,l=new x(new Ro(.11,0),e);l.scale.set(1.2,.72,1),l.position.set(Math.cos(c)*.36,.06,Math.sin(c)*.36),l.castShadow=!0,l.receiveShadow=!0,n.add(l)}const t=new x(new re(.24,.28,.05,12),Fe(16740902,.55,0,{emissive:16738336,emissiveIntensity:1.15}));t.position.y=.03,n.add(t);const i=Fe(7030571,.9);for(let o=0;o<3;o++){const c=o/3*Math.PI*2+.3,l=new x(new re(.024,.03,1.12,7),i);l.position.set(Math.cos(c)*.22,.5,Math.sin(c)*.22),l.rotation.z=-Math.cos(c)*.36,l.rotation.x=Math.sin(c)*.36,l.castShadow=!0,n.add(l)}const s=new x(new re(.24,.19,.22,18),Fe(3093304,.42,.7));s.position.y=.44,s.castShadow=!0;const a=new x(new re(.2,.2,.025,16),new vt({color:14641973,roughness:.18,clearcoat:.65}));a.position.y=.54;const r=new x(new re(.012,.012,.4,6),Fe(3817026,.4,.8));return r.position.y=.72,n.add(s,a,r),n}function Ka(n){n.traverse(e=>{if(!e.userData?.sharedAsset&&(e instanceof x||e instanceof pf)){e instanceof x&&e.geometry?.dispose();const t=Array.isArray(e.material)?e.material:[e.material];for(const i of t)!i||i.userData?.sharedMat||("map"in i&&i.map&&i.map instanceof cn&&i.map.dispose(),i.dispose())}})}function np(n,e=14676472){const t=new aa(n),i=new ja;i.background=new Qe(e);const s=new x(new kt(24,24),new Xt({color:16775920,side:$t}));s.position.set(0,9,0),s.rotation.x=Math.PI/2;const a=new x(new be(3.2,12,10),new Xt({color:16773056}));a.position.set(-6,7,8);const r=new x(new kt(24,24),new Xt({color:10074750,side:$t}));r.position.set(0,-6,0),r.rotation.x=Math.PI/2,i.add(s,a,r);const o=t.fromScene(i,.04);return Ka(i),t.dispose(),o.texture}function xd(n,e=5024153){const t=new Ue,i=new ze({color:9068347,roughness:.78}),s=new ze({color:e,roughness:.56}),a=new x(new re(.065,.08,1.95,10),i);a.position.set(-.62,.975,0),a.castShadow=!0;const r=a.clone();r.position.x=.62;const o=new x(new q(1.52,.14,.16),s);o.position.set(0,1.95,0),o.castShadow=!0;const c=document.createElement("canvas");c.width=512,c.height=128;const l=c.getContext("2d");l.fillStyle="#fdf4e1",l.fillRect(0,0,512,128),l.strokeStyle="#6d4c31",l.lineWidth=10,l.strokeRect(8,8,496,112),l.fillStyle="#2d4739",l.font='bold 46px system-ui, "PingFang SC", "Noto Sans CJK SC", sans-serif',l.textAlign="center",l.textBaseline="middle",l.fillText(n.slice(0,10),256,66);const d=new ha(c);d.colorSpace=on;const u=new x(new q(1.18,.34,.07),new ze({map:d,roughness:.62}));u.position.set(0,1.62,0),u.castShadow=!0;const h=new x(new be(.11,12,10),new ze({color:16773830,emissive:16765562,emissiveIntensity:.95,roughness:.3}));return h.position.set(.62,1.66,.12),t.add(a,r,o,u,h),t}function la(n,e="rgba(255, 250, 238, 0.92)",t="#2d241c"){const i=document.createElement("canvas");i.width=256,i.height=64;const s=i.getContext("2d");s.clearRect(0,0,256,64);const a=24;s.fillStyle=e,s.beginPath(),s.moveTo(a+12,10),s.lineTo(244-a,10),s.quadraticCurveTo(244,10,244,10+a),s.lineTo(244,54-a),s.quadraticCurveTo(244,54,244-a,54),s.lineTo(a+12,54),s.quadraticCurveTo(12,54,12,54-a),s.lineTo(12,10+a),s.quadraticCurveTo(12,10,a+12,10),s.closePath(),s.fill(),s.strokeStyle="rgba(95, 68, 42, 0.28)",s.lineWidth=3,s.stroke(),s.fillStyle=t,s.font='bold 28px system-ui, "PingFang SC", "Noto Sans CJK SC", sans-serif',s.textAlign="center",s.textBaseline="middle",s.fillText(n.slice(0,12),128,33);const r=new ha(i);r.colorSpace=on;const o=new hf({map:r,transparent:!0,depthTest:!1}),c=new pf(o);return c.scale.set(1.42,.355,1),c.renderOrder=20,c}function Sd(n){return n==="dish"||n==="drink"?"dish":n==="dirty_plate"?"dirty_plate":n==="seed"||n==="tool_farm"?"seed":"croissant"}function Ht(n,e=.72,t=0,i){return new ze({color:n,roughness:e,metalness:t,...i})}function WS(n){const e=new aa(n),t=new ja;t.background=new Qe(16182232);const i=new x(new kt(20,20),new Xt({color:16775398,side:$t}));i.position.set(0,8,0),i.rotation.x=Math.PI/2;const s=new x(new be(2.8,12,10),new Xt({color:16773056}));s.position.set(-4,5,9);const a=new x(new kt(20,20),new Xt({color:14263922,side:$t}));a.position.set(0,-6,0),a.rotation.x=Math.PI/2,t.add(i,s,a);const r=e.fromScene(t,.04);return Ka(t),e.dispose(),r.texture}function ZS(n,e){const t=new ja;t.background=new Qe(14609909),t.fog=new Qa(15919320,24,54),t.environment=WS(e),"environmentIntensity"in t&&(t.environmentIntensity=.42);const i=new dd(16775920,14201480,1.32);t.add(i);const s=new ud(16773067,2.8);s.position.set(10,14,21),s.target.position.set(15,0,9),s.castShadow=!0,s.shadow.mapSize.set(2048,2048),s.shadow.camera.near=2,s.shadow.camera.far=48,s.shadow.camera.left=-16,s.shadow.camera.right=16,s.shadow.camera.top=14,s.shadow.camera.bottom=-14,s.shadow.bias=-45e-5,t.add(s,s.target);const a=[];for(const N of n.lamps){const $=new Po(16766608,.95,8.5,1.6);$.position.set(N.x,2.95,N.y),t.add($),a.push($)}const r=new Ue,o=new Ue;t.add(r,o);const c=SS(6,3.4),l=wS(2,1),d=AS(),u=ES(),h=ep(14,2),p=yd(14,10),_=new x(new kt(44,34),new ze({map:p,roughness:.92}));_.rotation.x=-Math.PI/2,_.position.set(15.5,-.02,11),_.receiveShadow=!0,t.add(_);const v=new x(new kt(34,3.2),new ze({map:h,roughness:.86}));v.rotation.x=-Math.PI/2,v.position.set(15.5,.005,4.2),v.receiveShadow=!0,t.add(v);const m=new x(new q(34,.24,2.4),Ht(12944748,.82));m.position.set(15.5,.1,1.6),m.receiveShadow=!0,t.add(m);const f=new x(new q(34,.02,.16),Ht(16238932,.65));f.position.set(15.5,.22,.55),t.add(f);for(const N of[-.15,.25]){const $=new x(new q(34,.06,.08),Ht(8160394,.45,.45));$.position.set(15.5,.03,N),t.add($)}t.add(GS());const y=new x(new q(15.2,.06,8),new ze({map:c.map,bumpMap:c.bumpMap,bumpScale:.02,roughness:.56}));y.position.set(15,.01,9.5),y.receiveShadow=!0,t.add(y);const T=new x(new kt(4.4,2.6),new ze({map:d.map,bumpMap:d.bumpMap,bumpScale:.015,roughness:.92}));T.rotation.x=-Math.PI/2,T.position.set(10.6,.046,11.2),T.receiveShadow=!0,t.add(T);const w=new vt({color:7259101,roughness:.12,clearcoat:.7,transparent:!0,opacity:.9}),P=new x(new q(5,.05,3),w);P.position.set(20,.01,17),t.add(P);const S=new x(new q(2.2,.05,16),w);S.position.set(28.5,.01,13.5),t.add(S);const g=new x(new q(3.6,.14,2.2),Ht(12684892,.72));g.position.set(28.5,.08,17.5),g.castShadow=!0,g.receiveShadow=!0,t.add(g);const E=new ze({map:l.map,bumpMap:l.bumpMap,bumpScale:.016,roughness:.76}),R=Ht(14000744,.6);function M(N,$,C,z,K=3.2,ae=t){const oe=new x(new q(C,K,z),E);oe.position.set(N,K/2,$),oe.castShadow=!0,oe.receiveShadow=!0,ae.add(oe)}t.add(Tc(10.5,5.85,5,E,u,1)),M(7.78,5.85,.56,.3,3.2),M(13.25,5.85,.56,.3,3.2),t.add(zl(15,5.85)),M(19.45,5.85,5.9,.3,3.2),r.add(Tc(10.5,13.15,6,E,u,-1)),r.add(zl(15,13.15)),r.add(Tc(19.5,13.15,6,E,u,-1));const k=new x(new q(15.2,.12,.32),R);k.position.set(15,.08,13.15),k.receiveShadow=!0,t.add(k),M(7.55,9.5,.3,7.6),M(22.45,9.5,.3,7.6);const L=Ht(12946770,.65),D=new x(new q(5.9,.14,.06),L);D.position.set(10.5,.1,6.02);const G=D.clone();G.position.set(19.45,.1,6.02),t.add(D,G);const U=xh("bakery");U.position.set(17.95,2.02,6.05);const V=xh("kitchen");V.position.set(20.32,2.02,6.05);const H=zS();H.position.set(15,2.94,6.03),H.scale.setScalar(.86);const J=Or(0,.44,.56);J.position.set(13.2,1.98,6.02);const Y=Or(1,.58,.68);Y.rotation.y=Math.PI/2,Y.position.set(7.73,2.15,9.45);const ee=Or(2,.44,.52);ee.rotation.y=Math.PI/2,ee.position.set(7.73,1.72,10.18);const de=Or(3,.48,.56);de.rotation.y=Math.PI/2,de.position.set(7.73,2.28,8.75);const Ee=yh();Ee.rotation.y=Math.PI/2,Ee.position.set(7.82,1.38,9.45);const Je=yh();Je.position.set(19.1,1.16,6.14),Je.scale.setScalar(1.08),t.add(U,V,H,J,Y,ee,de,Ee,Je);const j=new x(new kt(15.2,7.6),Ht(16512230,.9));j.rotation.x=Math.PI/2,j.position.set(15,3.24,9.5),j.castShadow=!1,o.add(j);for(const N of[9.6,12.6,15.6,18.6,21]){const $=new x(new q(.18,.16,7.6),R);$.position.set(N,3.16,9.5),$.castShadow=!1,o.add($)}for(const N of n.lamps){const $=new x(new re(.28,.3,.06,20),R);$.position.set(N.x,3.2,N.y);const C=new x(new be(.23,18,12,0,Math.PI*2,0,Math.PI*.55),Ht(16774876,.35,0,{emissive:16766340,emissiveIntensity:.92}));C.rotation.x=Math.PI,C.position.set(N.x,3.18,N.y),o.add($,C)}const ge=document.createElement("canvas");ge.width=128,ge.height=256;const Se=ge.getContext("2d"),ke=Se.createLinearGradient(0,0,128,0);ke.addColorStop(0,"rgba(255,238,184,0)"),ke.addColorStop(.28,"rgba(255,238,184,0.85)"),ke.addColorStop(.5,"rgba(255,238,184,1)"),ke.addColorStop(.72,"rgba(255,238,184,0.85)"),ke.addColorStop(1,"rgba(255,238,184,0)"),Se.fillStyle=ke,Se.fillRect(0,0,128,256),Se.globalCompositeOperation="destination-in";const fe=Se.createLinearGradient(0,0,0,256);fe.addColorStop(0,"rgba(255,255,255,0)"),fe.addColorStop(.22,"rgba(255,255,255,0.9)"),fe.addColorStop(.78,"rgba(255,255,255,0.55)"),fe.addColorStop(1,"rgba(255,255,255,0)"),Se.fillStyle=fe,Se.fillRect(0,0,128,256);const Ge=new ha(ge),Nt=new Xt({map:Ge,transparent:!0,opacity:.14,depthWrite:!1,blending:Cc,side:$t}),Le=[];for(const N of[10.4,15,19.3]){const $=new x(new kt(2.6,4.6),Nt);$.position.set(N,1.55,11.1),$.rotation.set(-.55,.35,.25),t.add($),Le.push($)}const ft=Ur(1);ft.rotation.y=Math.PI/2,ft.position.set(7.92,.04,7.6);const wt=Ur(2);wt.rotation.y=Math.PI/2,wt.position.set(7.92,.04,11.35);const nt=Ur(3);nt.rotation.y=-Math.PI/2,nt.position.set(22.08,.04,8.6);const Wt=Ur(4);Wt.rotation.y=-Math.PI/2,Wt.position.set(22.08,.04,11.65),t.add(ft,wt,nt,Wt);function Et(N,$,C=1){const z=new Ue,K=new x(new re(.24,.17,.38,16),Ht(16249318,.58));K.position.y=.19,K.castShadow=!0;const ae=new x(new re(.22,.22,.03,14),Ht(5387810,.95));ae.position.y=.37;const oe=new x(new re(.03,.042,1.15,8),Ht(8148020,.85));oe.position.y=.82,z.add(K,ae,oe);const he=Ht(5209660,.52);for(let Pe=0;Pe<9;Pe++){const se=Pe/9*Math.PI*2,Ye=.72+Pe%3*.26,Ae=new x(new be(.22,12,8),he);Ae.scale.set(1.25,.24,.82),Ae.position.set(Math.cos(se)*.24,Ye,Math.sin(se)*.24),Ae.rotation.set(.2,-se,Math.cos(se)*.35),Ae.castShadow=!0,z.add(Ae)}z.scale.setScalar(C),z.position.set(N,.04,$),t.add(z)}Et(8.42,9.75,.86),Et(21.45,6.55,.96),Et(16.75,6.45,.82),Et(8.55,12.55,.92);for(const N of n.trees){const $=new x(new re(.18,.24,1.6,8),Ht(9068347,.85));$.position.set(N.x,.8,N.y),$.castShadow=!0;const C=new x(new be(1.18,16,12),Ht(7186003,.82));C.position.set(N.x,2.25,N.y),C.castShadow=!0,t.add($,C)}const dn=Ec({frontStyle:"cubby"});dn.position.set(12,.04,9);const Tt=BS();Tt.position.set(0,.88,0),dn.add(Tt),t.add(dn);const sn=new Ue,Bt=new x(new re(.42,.4,.045,20),R);Bt.position.y=.36,Bt.receiveShadow=!0,Bt.castShadow=!0,sn.add(Bt);const vn=new re(.032,.024,.34,10),An=Ht(11895373,.68);for(const[N,$]of[[-.24,-.24],[.24,-.24],[-.24,.24],[.24,.24]]){const C=new x(vn,An);C.position.set(N,.17,$),C.castShadow=!0,sn.add(C)}const an=new x(new q(.58,.028,.44),R);an.position.y=.395,an.rotation.y=.22,an.receiveShadow=!0,an.castShadow=!0,sn.add(an);for(const[N,$,C]of[["donut",-.14,-.08],["cookie",.14,-.05],["cupcake",.01,.1]]){const z=wn(N);z.scale.setScalar(.88),z.position.set($,.41,C),sn.add(z)}sn.position.set(11.85,.04,11.95),t.add(sn);const B=new Map,un=new Map,Mt=[];function At(N,$){N.itemsGroup.clear();const C=Math.max(0,Math.min(N.capacity,$));for(let K=0;K<C;K++){const ae=N.slots[K];if(!ae)continue;const oe=wn(N.foodKind);oe.position.copy(ae),oe.rotation.y=(K*37%10-5)*.04,N.itemsGroup.add(oe)}const z=N.plaqueMat.map;N.plaqueMat.map=tp(N.icon,N.itemName,C,N.capacity),N.plaqueMat.needsUpdate=!0,z?.dispose()}for(const N of n.props)if(!(N.kind==="water"||N.kind==="bridge")){if(N.kind==="plot"){const $=n.crops.find(z=>`plot_${z.x}_${z.y}`===N.id),C=new x(new q(.92,.12,.92),Ht($?.watered?7029542:10185539,.9));if(C.position.set(N.x,.04,N.y),C.receiveShadow=!0,$&&$.stage>=1){const z=$.stage===2?$.crop==="potato"?(()=>{const K=new Ue;for(const[ae,oe,he]of[[-.14,-.06,.11],[.12,.08,.12],[.02,-.14,.09]]){const Pe=new x(new be(he,10,8),Ht(13212766,.8));Pe.scale.set(1.2,.8,.95),Pe.position.set(ae,.06,oe),K.add(Pe)}return K})():wn("tomato"):new x(new be(.14,10,8),Ht(6925392,.72));z.position.set(0,.1,0),C.add(z)}t.add(C),B.set(N.id,C);continue}if(N.kind==="tray"){const $=N.id.includes("cupcake")?"cupcake":N.id.includes("waffle")?"waffle":N.id.includes("tomato")?"tomato":"croissant",C=$==="cupcake"?"🧁":$==="waffle"?"🧇":$==="tomato"?"🍅":"🥐",z=Ec({frontStyle:"medallion",medallionKind:$==="cupcake"?"cupcake":$==="waffle"?"waffle":$==="tomato"?"tomato":"croissant"});z.position.set(N.x,.04,N.y);const K=FS(z,N,$,C);At(K,N.trayInfo?.count??8),un.set(N.id,K),t.add(z),B.set(N.id,z);continue}if(N.kind==="stove"&&N.stationId==="campfire"){const $=VS();$.position.set(N.x,.02,N.y),t.add($);const C=new x(new be(.1,8,8),new Xt({color:16775920,transparent:!0,opacity:.34}));C.position.set(N.x,.95,N.y),t.add(C),Mt.push({mesh:C,baseX:N.x,baseZ:N.y,phase:N.x*1.1+N.y}),B.set(N.id,$);continue}if(N.kind==="prep"||N.kind==="stove"||N.kind==="sink"){const $=Ec({frontStyle:N.kind==="prep"||N.x%2===0?"drawers":"cubby"});if($.position.set(N.x,.04,N.y),$.add(HS(N.kind,N.stationId)),N.kind==="stove"){const C=new x(new be(.11,8,8),new Xt({color:16775920,transparent:!0,opacity:.36}));C.position.set(N.x,1.38,N.y),t.add(C),Mt.push({mesh:C,baseX:N.x,baseZ:N.y,phase:N.x*1.3+N.y})}t.add($),B.set(N.id,$);continue}if(N.kind==="table_order"||N.kind==="table_dirty"||N.kind==="table_empty"){const $=vh(N.kind==="table_dirty"?"dirty":"lamp");$.position.set(N.x,.04,N.y),t.add($),B.set(N.id,$);continue}if(N.kind==="sign"||N.kind==="board"){const $=new Ue,C=new x(new q(.12,1.35,.12),Ht(9330747,.76));C.position.y=.675;const z=new x(new q(.92,.62,.08),Ht(N.kind==="sign"?16182228:13013596,.7));z.position.y=1.25,z.castShadow=!0,$.add(C,z),$.position.set(N.x,.02,N.y),t.add($),B.set(N.id,$);continue}if(N.kind==="portal"){const $=xd(N.label,6269083);$.position.set(N.x,.02,N.y),N.id==="bridge_east"&&($.rotation.y=-Math.PI/2),t.add($),B.set(N.id,$)}}const pe=new Xt({color:3794783,transparent:!0,opacity:.48,depthWrite:!1}),xt=new Ue;xt.visible=!1,t.add(xt);function He(N){xt.clear();const $=wn(N);$.traverse(C=>{C instanceof x&&(C.material=pe,C.castShadow=!1)}),$.scale.setScalar(1.22),xt.add($)}let We=null;const I=new x(new fa(.46,.57,32),new Xt({color:3794783,transparent:!0,opacity:.78,side:$t}));I.rotation.x=-Math.PI/2,I.position.y=.065,I.visible=!1,t.add(I);const b=[];function W(N,$,C,z){const K=wn(C);K.position.copy(N),t.add(K);const ae=new O($.x,$.kind==="tray"?1.04:1.08,$.y);b.push({mesh:K,start:N.clone(),end:ae,t:0,duration:.28,onDone:z})}function ce(N){const $=un.get(N.id);!$||!N.trayInfo||At($,N.trayInfo.count)}function ie(N,$){const C=n.crops.find(K=>K.x===N&&K.y===$),z=B.get(`plot_${N}_${$}`);if(!(!C||!(z instanceof x))){z.material instanceof ze&&z.material.color.setHex(C.watered?7029542:10185539);for(const K of[...z.children])z.remove(K),Ka(K);if(C.stage>=1){const K=C.stage===2?C.crop==="potato"?(()=>{const ae=new Ue;for(const[oe,he,Pe]of[[-.14,-.06,.11],[.12,.08,.12],[.02,-.14,.09]]){const se=new x(new be(Pe,10,8),Ht(13212766,.8));se.scale.set(1.2,.8,.95),se.position.set(oe,.06,he),ae.add(se)}return ae})():wn("tomato"):new x(new be(.14,10,8),Ht(6925392,.72));K.position.set(0,.1,0),z.add(K)}}}function ue(N){const $=n.props.find(K=>K.id===N);if(!$)return;const C=B.get(N);C&&(t.remove(C),Ka(C));const z=vh($.kind==="table_dirty"?"dirty":"lamp");z.position.set($.x,.04,$.y),t.add(z),B.set(N,z)}function me(N,$,C,z,K){if(!N){xt.visible=!1,I.visible=!1;return}if(I.visible=z==="3p",I.visible){I.position.set(N.x,.065,N.y);const oe=1+Math.sin(K*5)*.06;I.scale.set(oe,oe,1)}if(N.kind==="tray"||N.kind==="prep"||N.kind==="stove"||N.kind==="table_order"||N.kind==="sink"){const oe=un.get(N.id),he=oe?oe.foodKind:C??Sd($);We!==he&&(He(he),We=he),xt.visible=!0;let Pe=N.x,se=N.kind==="table_order"?.85:N.stationId==="campfire"?.65:1.04,Ye=N.y;if(oe&&N.trayInfo){const Ae=Math.min(oe.capacity-1,Math.max(0,N.trayInfo.count)),_e=oe.slots[Ae];_e&&(Pe=N.x+_e.x,se=.04+_e.y+.025,Ye=N.y+_e.z)}xt.position.set(Pe,se+Math.sin(K*4)*.032,Ye),xt.rotation.y=K*1.1}else xt.visible=!1}function te(N,$,C){C==="day"?(s.color.setHex(16773067),s.intensity=2.85,i.intensity=1.32,t.background.setHex(14609909),a.forEach(z=>z.intensity=.92),Le.forEach(z=>z.material.opacity=.14)):C==="dusk"?(s.color.setHex(16760706),s.intensity=2.15,i.intensity=.98,t.background.setHex(16043944),a.forEach(z=>z.intensity=1.8),Le.forEach(z=>z.material.opacity=.09)):(s.color.setHex(10467552),s.intensity=.85,i.intensity=.58,t.background.setHex(2766157),a.forEach(z=>z.intensity=3),Le.forEach(z=>z.material.opacity=0));for(const z of Mt){const K=(($*.7+z.phase)%1+1)%1,ae=z.baseZ>=14?.62:1.22;z.mesh.position.set(z.baseX+Math.sin($*2+z.phase)*.07,ae+K*.72,z.baseZ+Math.cos($*1.7+z.phase)*.06);const oe=.65+K*.95;z.mesh.scale.setScalar(oe),z.mesh.material.opacity=(1-K)*.34}for(let z=b.length-1;z>=0;z--){const K=b[z];K.t+=N;const ae=Math.min(1,K.t/K.duration);K.mesh.position.lerpVectors(K.start,K.end,ae),K.mesh.position.y+=Math.sin(ae*Math.PI)*.55,K.mesh.rotation.y+=N*7,ae>=1&&(t.remove(K.mesh),K.onDone?.(),b.splice(z,1))}}function ne(N,$){r.visible=!N,o.visible=!$,Le.forEach(C=>C.visible=!$)}return{zoneId:"bakery_main",map:n,scene:t,entityMeshes:B,ghostGroup:xt,groundRing:I,setCutaway:ne,updateTrayVisual:ce,updateCropVisual:ie,updateTableVisual:ue,spawnFlyToTarget:W,setHighlight:me,updateEffects:te}}function bt(n,e=.78,t=0,i){return new ze({color:n,roughness:e,metalness:t,...i})}function $S(){const n=new Ue,e=new x(new re(.16,.24,1.5,8),bt(8147763,.88));e.position.y=.75,e.castShadow=!0,n.add(e);for(let t=0;t<3;t++){const i=new x(new On(1.18-t*.24,1.45-t*.16,9),bt(4619340+t*725512,.82));i.position.y=1.65+t*.82,i.castShadow=!0,n.add(i)}return n}function XS(n=11103301){const e=new Ue,t=new x(new re(.16,.18,.92,10),bt(8082485,.92));t.rotation.z=Math.PI/2,t.position.y=.14,t.castShadow=!0;const i=new x(new be(.22,10,8),bt(6921036,.88));i.scale.set(1.6,.45,.9),i.position.set(.08,.22,.02),e.add(t,i);for(const[s,a,r]of[[-.22,.08,1],[.08,.12,1.25],[.28,-.05,.82]]){const o=new x(new re(.05*r,.065*r,.24*r,8),bt(16116437,.72));o.position.set(s,.26+.08*r,a);const c=new x(new be(.14*r,12,8,0,Math.PI*2,0,Math.PI*.62),bt(n,.56));c.position.set(s,.36+.1*r,a),c.castShadow=!0,e.add(o,c)}return e}function qS(){const n=new Ue,e=new x(new re(.18,.25,1.6,8),bt(8542006,.86));e.position.y=.8,e.castShadow=!0;const t=new x(new be(1.18,14,12),bt(6069065,.82));t.position.y=2.18,t.castShadow=!0,n.add(e,t);const i=bt(14436920,.38);for(const[r,o,c]of[[-.65,2,.76],[.45,2.35,.85],[.12,1.75,.92],[-.3,2.55,.72],[.75,2.05,.45]]){const l=new x(new be(.11,10,8),i);l.position.set(r,o,c),n.add(l)}const s=new x(new re(.32,.24,.32,12),bt(12947538,.8));s.position.set(.45,.16,.65),s.castShadow=!0;const a=new x(new be(.11,10,8),i);return a.position.set(.45,.34,.65),n.add(s,a),n}function YS(){const n=new Ue,e=bt(15787214,.74),t=new x(new re(1.22,1.38,.28,18),e);t.position.y=.14,t.receiveShadow=!0,t.castShadow=!0;const i=new x(new re(.66,.78,.56,16),e);i.position.y=.54,i.castShadow=!0;const s=new x(new re(.56,.38,.42,14),bt(13144143,.82));s.position.y=1.02,s.castShadow=!0;const a=new x(new be(.24,12,10),bt(15042354,.52));a.scale.set(1.15,.85,1.15),a.position.set(-.18,1.28,.04);const r=new x(new be(.14,10,8),bt(14176060,.4));r.position.set(.2,1.26,.14);const o=new x(new On(.16,.46,8),bt(15254616,.78));o.position.set(.12,1.36,-.16),o.rotation.z=-.25,n.add(t,i,s,a,r,o),[8571264,15906155,14184012,9226728].forEach((h,p)=>{const _=p/4*Math.PI*2+Math.PI/4,v=new x(new re(.12,.15,1.1,8),e);v.position.set(Math.cos(_)*1.12,.58,Math.sin(_)*1.12),v.castShadow=!0;const m=new x(new od(.14,0),bt(h,.25,.15,{emissive:h,emissiveIntensity:.7}));m.position.set(Math.cos(_)*1.12,1.3,Math.sin(_)*1.12),n.add(v,m)});const l=new Xt({color:16771222,transparent:!0,opacity:.85}),d=[];for(let h=0;h<6;h++){const p=new x(new be(.055,8,8),l);n.add(p),d.push(p)}const u=la("四季丰收花篮祭坛","rgba(255, 248, 224, 0.94)","#4c381f");return u.position.set(0,2.25,0),n.add(u),{group:n,motes:d}}function KS(){const n=new Ue,e=new x(new be(.1,10,8,0,Math.PI*2,0,Math.PI/2),bt(14436920,.35)),t=new x(new be(.1,10,8,0,Math.PI*2,Math.PI/2,Math.PI/2),bt(16775920,.35)),i=new x(new re(.015,.015,.24,6),bt(15913307,.4));i.position.y=.16;const s=new x(new fa(.18,.25,20),new Xt({color:16777215,transparent:!0,opacity:.55,side:$t}));return s.rotation.x=-Math.PI/2,s.position.y=.02,n.add(e,t,i,s),n}function JS(n,e){const t=new ja;t.background=new Qe(14479350),t.fog=new Qa(15853780,24,56),t.environment=np(e,14479350),"environmentIntensity"in t&&(t.environmentIntensity=.45);const i=new dd(16775398,9349485,1.32),s=new ud(16773064,2.7);s.position.set(-12,22,16),s.castShadow=!0,s.shadow.mapSize.set(2048,2048),s.shadow.camera.left=-22,s.shadow.camera.right=22,s.shadow.camera.top=20,s.shadow.camera.bottom=-20,s.shadow.camera.near=2,s.shadow.camera.far=65,s.shadow.bias=-5e-4,s.shadow.normalBias=.025,s.target.position.set(17,0,12),t.add(i,s,s.target);const a=new x(new kt(54,48),new ze({map:yd(8,7),roughness:.94}));a.rotation.x=-Math.PI/2,a.position.set(12,-.02,12),a.receiveShadow=!0,t.add(a);const r=new x(new q(3.8,.14,24),bt(15917764,.9));r.position.set(24.1,-.04,12.2),r.receiveShadow=!0,t.add(r);const o=new vt({color:5220546,roughness:.1,clearcoat:.9,transparent:!0,opacity:.85}),c=new vt({color:2981534,roughness:.12,clearcoat:.85,transparent:!0,opacity:.9}),l=new x(new kt(5.2,34),o);l.rotation.x=-Math.PI/2,l.position.set(28.2,-.01,12.5);const d=new x(new kt(16,36),c);d.rotation.x=-Math.PI/2,d.position.set(38.8,-.02,12.5),t.add(l,d);const u=new x(new kt(15.2,5.2),o);u.rotation.x=-Math.PI/2,u.position.set(14,.01,4.2),t.add(u);const h=bt(9340540,.88);for(const[U,V,H,J,Y,ee]of[[10.2,1.5,1.4,2.2,1.9,1.5],[14,2.2,.8,3,2.7,1.8],[17.8,1.6,1.4,2.4,2,1.6],[7.4,.9,2.8,1.5,1.1,1.2],[20.8,.85,3,1.4,1,1.3]]){const de=new x(new Ro(1.1,1),h);de.scale.set(J,Y,ee),de.position.set(U,V,H),de.castShadow=!0,de.receiveShadow=!0,t.add(de)}const p=new x(new kt(2.8,4.4),new Xt({color:15137023,transparent:!0,opacity:.72,side:$t}));p.position.set(14,2.2,2.35),p.rotation.x=-.18,t.add(p);const _=[];for(let U=0;U<6;U++){const V=new x(new be(.42,10,8),new Xt({color:15793151,transparent:!0,opacity:.36}));t.add(V),_.push({mesh:V,phase:U/6})}const v=new Ue,m=new x(new q(5.2,.16,3),bt(12946770,.72));m.position.set(2.2,.08,12),m.receiveShadow=!0,v.add(m);for(const U of[10.6,13.4]){const V=new x(new q(5.2,.12,.12),bt(9068347,.78));V.position.set(2.2,.75,U),v.add(V)}t.add(v);const f=new x(new q(7.2,.18,2.4),bt(12157516,.74));f.position.set(27.2,.14,13.5),f.receiveShadow=!0,f.castShadow=!0,t.add(f);const y=bt(7228208,.88);for(const U of[24.2,26.2,28.2,30.2])for(const V of[12.45,14.55]){const H=new x(new re(.11,.12,1.35,8),y);H.position.set(U,-.1,V),H.castShadow=!0,t.add(H)}const T=As({hair:3880242,top:5075850,apron:14467995,bottom:4145994,accent:14912069});T.root.position.set(28.5,.23,12.75),T.root.rotation.y=Math.PI*.72;const w=la("阿浪 · 老渔夫","rgba(232, 248, 255, 0.94)","#1d465c");w.position.set(28.5,2.15,12.75),t.add(T.root,w);const P=[];for(const U of n.lamps){const V=new x(new re(.05,.06,1.85,8),y);V.position.set(U.x,.925,U.y);const H=new x(new be(.14,10,8),bt(16773572,.28,0,{emissive:16764526,emissiveIntensity:1}));H.position.set(U.x,1.92,U.y);const J=new Po(16765578,.55,7,1.8);J.position.set(U.x,1.9,U.y),t.add(V,H,J),P.push(J)}const S=new Ue,g=new x(new kt(1.8,2.8),new Xt({color:13349618,transparent:!0,opacity:.48,side:$t}));g.position.set(4.2,1.5,1.5);const E=la("食野雾缝（敬请期待）","rgba(244, 236, 255, 0.88)","#4e3375");E.position.set(4.2,3.05,1.5),S.add(g,E),t.add(S),n.trees.forEach((U,V)=>{const H=V%2===0?$S():(()=>{const J=new Ue,Y=new x(new re(.18,.24,1.6,8),bt(8542006,.86));Y.position.y=.8,Y.castShadow=!0;const ee=new x(new be(1.22,14,12),bt(7186003,.82));return ee.position.y=2.25,ee.castShadow=!0,J.add(Y,ee),J})();H.position.set(U.x,0,U.y),t.add(H)});const R=new Map,M=[];let k=[];for(const U of n.props){if(U.kind==="portal"){const V=xd(U.label,6269083);V.position.set(U.x,.02,U.y),V.rotation.y=Math.PI/2,t.add(V),R.set(U.id,V);continue}if(U.kind==="water"){const V=KS(),H=U.id==="fish_stream"?14:31.3,J=U.id==="fish_stream"?5.6:13.5;V.position.set(H,.04,J),t.add(V),M.push({group:V,baseY:.04,phase:H}),R.set(U.id,V);continue}if(U.kind==="forage"){const V=U.id==="forage_apple"?qS():XS(U.id==="forage_mushroom_1"?10839357:14470326);V.position.set(U.x,.02,U.y),t.add(V),R.set(U.id,V);continue}if(U.kind==="altar"){const V=YS();V.group.position.set(U.x,.02,U.y),t.add(V.group),k=V.motes,R.set(U.id,V.group)}}const L=new x(new fa(.46,.58,32),new Xt({color:3794783,transparent:!0,opacity:.8,side:$t}));L.rotation.x=-Math.PI/2,L.position.y=.08,L.visible=!1,t.add(L);function D(U,V,H,J,Y){if(L.visible=!!(U&&J==="3p"),L.visible&&U){L.position.set(U.x,U.id==="fish_pier"?.24:.08,U.y);const ee=1+Math.sin(Y*5)*.06;L.scale.set(ee,ee,1)}}function G(U,V,H){H==="day"?(s.color.setHex(16773064),s.intensity=2.7,i.intensity=1.32,t.background.setHex(14479350),t.fog.color.setHex(15853780),P.forEach(J=>J.intensity=.35)):H==="dusk"?(s.color.setHex(16759936),s.intensity=2,i.intensity=.96,t.background.setHex(15779742),t.fog.color.setHex(15253400),P.forEach(J=>J.intensity=1.55)):(s.color.setHex(10467552),s.intensity=.82,i.intensity=.56,t.background.setHex(2109511),t.fog.color.setHex(2240581),P.forEach(J=>J.intensity=2.6));for(const J of _){const Y=((V*.5+J.phase)%1+1)%1;J.mesh.position.set(14+Math.sin(V*1.4+J.phase*12)*1.2,.3+Y*1.35,2.75+Y*1.15);const ee=.7+Y*1.3;J.mesh.scale.setScalar(ee),J.mesh.material.opacity=(1-Y)*.36}p.material.opacity=.62+Math.sin(V*8)*.1;for(const J of M)J.group.position.y=J.baseY+Math.sin(V*3.1+J.phase)*.055;k.forEach((J,Y)=>{const ee=V*.85+Y/Math.max(1,k.length)*Math.PI*2;J.position.set(Math.cos(ee)*.72,1.42+Math.sin(V*2.2+Y)*.18,Math.sin(ee)*.72)}),g.material.opacity=.38+Math.sin(V*2.1)*.14}return{zoneId:"forest_stream",map:n,scene:t,entityMeshes:R,setCutaway:()=>{},setHighlight:D,updateEffects:G}}const Sh=[{hair:2892320,top:16048086,apron:8104082,bottom:5199458,accent:15906155,beret:15785426},{hair:4994342,top:15134454,apron:14256735,bottom:4541785,accent:16765286,beret:14411504},{hair:3811876,top:15723003,apron:9142200,bottom:4999255,accent:16105594,beret:14998517},{hair:6045226,top:16511966,apron:13204331,bottom:5917763,accent:8307355,beret:16049348},{hair:2369067,top:15070188,apron:5214115,bottom:4016212,accent:16033900,beret:14018783},{hair:4534569,top:16378348,apron:7119734,bottom:5393480,accent:15912806,beret:15915486}];function QS(n,e){let t=(e-n+Math.PI)%(Math.PI*2);return t<0&&(t+=Math.PI*2),t-Math.PI}class jS{group=new Ue;actors=new Map;syncSnapshot(e,t){const i=new Set;for(const s of e)t&&s.id===t||(i.add(s.id),this.upsertPeer(s,t));for(const s of Array.from(this.actors.keys()))i.has(s)||this.removePeer(s)}upsertPeer(e,t){if(t&&e.id===t)return;const i=this.actors.get(e.id);if(i){i.state={...e};return}const s=Sh[Math.abs(e.paletteSeed)%Sh.length],a=As(s);a.root.position.set(e.x,.04,e.y),a.root.rotation.y=-(e.yaw??0);const r=la(e.nickname,"rgba(255, 248, 236, 0.94)","#2f473c");r.position.set(0,1.88,0),a.root.add(r),this.group.add(a.root),this.actors.set(e.id,{state:{...e},model:a,nametag:r,walkAcc:0})}removePeer(e){const t=this.actors.get(e);t&&(this.group.remove(t.model.root),Ka(t.model.root),this.actors.delete(e))}getPeers(){return Array.from(this.actors.values()).map(e=>({...e.state}))}clear(){for(const e of Array.from(this.actors.keys()))this.removePeer(e)}update(e){const t=Math.min(1,e*10);for(const i of this.actors.values()){const s=i.model.root,a=i.state.x-s.position.x,r=i.state.y-s.position.z,o=Math.hypot(a,r)>.02||i.state.anim==="walk";s.position.x+=a*t,s.position.z+=r*t;const c=-(i.state.yaw??0);s.rotation.y+=QS(s.rotation.y,c)*t,o&&(i.walkAcc+=e*9);const l=o?Math.sin(i.walkAcc)*.42:0;i.model.leftLeg.rotation.x=l,i.model.rightLeg.rotation.x=-l,i.model.leftArm.rotation.x=-l*.65,i.model.rightArm.rotation.x=l*.65}}}function Ve(n,e=.74,t=0,i){return new ze({color:n,roughness:e,metalness:t,...i})}function Ba(n,e,t,i=16775403){const s=new Ue,a=6,r=n/a;for(let c=0;c<a;c++){const l=new x(new q(r+.01,.09,e),Ve(c%2===0?t:i,.76));l.position.set(-n/2+r*(c+.5),0,0),l.castShadow=!0,l.receiveShadow=!0,s.add(l)}const o=new x(new q(n,.2,.06),Ve(t,.76));return o.position.set(0,-.1,e/2-.03),s.add(o),s.rotation.x=.24,s}function ew(n){const e=new Ue,t=Ve(12946770,.66),i=Ve(8148020,.78),s=new x(new q(2.3,.88,1.05),t);s.position.y=.44,s.castShadow=!0,s.receiveShadow=!0;const a=new x(new q(2.46,.09,1.2),Ve(14658930,.54));a.position.y=.9,a.castShadow=!0,a.receiveShadow=!0,e.add(s,a);for(const o of[-1.06,1.06]){const c=new x(new re(.055,.065,2.25,8),i);c.position.set(o,1.125,-.38),c.castShadow=!0,e.add(c);const l=new x(new re(.045,.055,1.92,8),i);l.position.set(o,.96,.44),l.castShadow=!0,e.add(l)}const r=Ba(2.68,1.48,n.awningHex);if(r.position.set(0,2.15,.08),e.add(r),n.kind==="chunshen"){for(const[c,l]of[[-.65,14177599],[0,7580242],[.65,15249483]]){const d=new x(new q(.56,.24,.44),i);d.position.set(c,1.06,.1),d.castShadow=!0;const u=new x(new be(.2,12,8),Ve(l,.55));u.scale.set(1.25,.55,.9),u.position.set(c,1.2,.1),e.add(d,u)}const o=new x(new jn(.18,.28,6,10),Ve(14467734,.88));o.position.set(-1.38,.3,.25),o.castShadow=!0,e.add(o)}else if(n.kind==="lu"){for(let c=0;c<3;c++){const l=new x(new q(1.15,.08,.28),Ve(14461296-c*722692,.72));l.position.set(-.2,.99+c*.085,.04),l.rotation.y=(c-1)*.08,l.castShadow=!0,e.add(l)}const o=new x(new re(.06,.06,.28,8),i);o.rotation.z=Math.PI/2,o.position.set(.68,1.01,.16),e.add(o)}else{const o=new x(new q(.95,.75,.65),Ve(7236198,.85));o.position.set(-.62,1.32,-.1),o.castShadow=!0;const c=new x(new q(.54,.24,.28),Ve(16739115,.4,0,{emissive:16734751,emissiveIntensity:1.4}));c.position.set(-.62,1.18,.16);const l=new x(new q(.55,.34,.26),Ve(4145994,.38,.78));l.position.set(.58,1.11,.08),l.castShadow=!0,e.add(o,c,l)}return e}function tw(){const n=new Ue,e=new x(new q(1.45,.08,.44),Ve(12946770,.64));e.position.y=.44,e.castShadow=!0;const t=new x(new q(1.45,.42,.07),Ve(12157513,.66));t.position.set(0,.72,-.2),t.rotation.x=-.12,t.castShadow=!0;const i=Ve(4608601,.45,.65);for(const s of[-.58,.58]){const a=new x(new q(.08,.44,.38),i);a.position.set(s,.22,0),a.castShadow=!0,n.add(a)}return n.add(e,t),n}function nw(){const n=new Ue,e=Ve(5003350,.42,.68),t=new x(new re(.05,.085,2.85,10),e);t.position.y=1.425,t.castShadow=!0;const i=new x(new q(.45,.06,.06),e);i.position.set(.18,2.82,0);const s=Ve(16774351,.25,0,{emissive:16765048,emissiveIntensity:.7}),a=new x(new be(.16,12,10),s);a.position.set(.36,2.66,0);const r=new x(new On(.22,.16,12),e);r.position.set(.36,2.84,0);const o=new Po(16766354,.45,8,1.8);return o.position.set(.36,2.6,0),n.add(t,i,a,r,o),{group:n,light:o,globeMat:s}}function iw(){const n=new Ue,e=Ve(14048844,.48,.08),t=Ve(16511452,.54),i=Ve(14332508,.25,.85),s=Ve(3883078,.45,.7),a=new vt({color:14479862,roughness:.08,clearcoat:.85}),r=new x(new q(4.4,.36,1.56),s);r.position.set(-1.6,.46,0),r.castShadow=!0,n.add(r);for(const T of[-3.1,-2,-.7,.2])for(const w of[-.72,.72]){const P=new x(new re(.29,.29,.12,14),s);P.rotation.x=Math.PI/2,P.position.set(T,.32,w),n.add(P)}const o=new x(new re(.58,.58,2.6,18),e);o.rotation.z=Math.PI/2,o.position.set(-2.25,1.18,0),o.castShadow=!0,n.add(o);for(const T of[-3.1,-2.25,-1.35]){const w=new x(new gn(.59,.035,8,20),i);w.rotation.y=Math.PI/2,w.position.set(T,1.18,0),n.add(w)}const c=new x(new q(1.45,1.55,1.56),t);c.position.set(-.22,1.4,0),c.castShadow=!0;const l=new x(new q(1.75,.14,1.82),e);l.position.set(-.22,2.22,0),l.castShadow=!0;const d=new x(new q(.86,.56,1.6),a);d.position.set(-.22,1.65,0),n.add(c,l,d);const u=new x(new re(.16,.12,.72,12),i);u.position.set(-3.12,1.98,0),u.castShadow=!0;const h=new x(new be(.14,12,10),Ve(16774603,.2,0,{emissive:16766320,emissiveIntensity:1.4}));h.position.set(-3.6,1.24,0);const p=new x(new On(.62,.65,4),s);p.rotation.set(0,Math.PI/4,Math.PI/2),p.position.set(-3.98,.56,0),n.add(u,h,p);const _=new x(new q(4.8,.34,1.54),s);_.position.set(3.4,.45,0);const v=new x(new q(4.65,1.38,1.52),t);v.position.set(3.4,1.3,0),v.castShadow=!0;const m=new x(new q(4.7,.28,1.56),e);m.position.set(3.4,.9,0);const f=new x(new q(4.95,.18,1.72),e);f.position.set(3.4,2.06,0),f.castShadow=!0,n.add(_,v,m,f);for(let T=0;T<4;T++){const w=new x(new q(.76,.52,1.56),a);w.position.set(1.85+T*1.04,1.45,0),n.add(w)}for(const T of[1.8,2.8,4,5])for(const w of[-.72,.72]){const P=new x(new re(.27,.27,.12,12),s);P.rotation.x=Math.PI/2,P.position.set(T,.3,w),n.add(P)}const y=new x(new q(.8,.12,.22),s);return y.position.set(.82,.48,0),n.add(y),n.position.set(19,.04,.9),{group:n,chimneyTip:new O(19-3.12,2.42,.9)}}function sw(){const n=new Ue,e=new x(new q(2.1,4.8,1.9),Ve(13208428,.8));e.position.y=2.4,e.castShadow=!0,e.receiveShadow=!0;const t=new x(new q(2.36,.26,2.16),Ve(16116434,.72));t.position.y=4.78;const i=new x(new On(1.75,1.95,4),Ve(4946806,.62));i.rotation.y=Math.PI/4,i.position.y=5.85,i.castShadow=!0;const s=new x(new re(.56,.56,.08,20),Ve(16775920,.35));s.rotation.x=Math.PI/2,s.position.set(0,3.65,.97);const a=new x(new gn(.58,.055,8,20),Ve(14332508,.25,.82));a.position.set(0,3.65,1);const r=new x(new q(.05,.36,.03),Ve(3811871,.5));r.position.set(0,3.78,1.03);const o=new x(new q(.28,.045,.03),Ve(3811871,.5));return o.position.set(.11,3.65,1.03),n.add(e,t,i,s,a,r,o),n.position.set(6.2,0,2.4),n}function aw(){const n=new Ue,e=Ve(15919319,.72),t=new x(new re(1.85,1.98,.62,24),e);t.position.y=.31,t.castShadow=!0,t.receiveShadow=!0;const i=new vt({color:6537675,roughness:.08,metalness:.05,clearcoat:.9,transparent:!0,opacity:.82}),s=new x(new re(1.64,1.64,.08,24),i);s.position.y=.58;const a=new x(new re(.24,.36,1.25,16),e);a.position.y=.98,a.castShadow=!0;const r=new x(new re(.68,.28,.24,18),e);r.position.y=1.56;const o=new x(new re(.58,.58,.06,18),i);o.position.y=1.68;const c=new x(new re(.08,.12,.38,10),Ve(14332508,.26,.82));c.position.y=1.88,n.add(t,s,a,r,o,c);const l=new Xt({color:15268863,transparent:!0,opacity:.82}),d=[];for(let u=0;u<12;u++){const h=new x(new be(.06,8,8),l);n.add(h),d.push(h)}return n.position.set(18,0,9),{group:n,drops:d}}function rw(n){const e=new Ue,t=Ve(13145436,.68),i=new x(new q(1.75,.82,.68),t);i.position.y=.41,i.castShadow=!0;const s=Ba(1.92,.85,n);s.position.set(0,1.55,0);for(const a of[-.78,.78]){const r=new x(new re(.04,.045,1.55,8),Ve(9068347,.76));r.position.set(a,.775,-.24),e.add(r)}for(const[a,r]of[[-.5,"croissant"],[0,"cupcake"],[.5,"waffle"]]){const o=wn(r);o.scale.setScalar(1.05),o.position.set(a,.88,.04),e.add(o)}return e.add(i,s),e}function ow(n,e){const t=new ja;t.background=new Qe(14676216),t.fog=new Qa(16050904,28,62),t.environment=np(e,14676216),"environmentIntensity"in t&&(t.environmentIntensity=.45);const i=new dd(16775658,13149308,1.35),s=new ud(16773067,2.75);s.position.set(-14,24,16),s.castShadow=!0,s.shadow.mapSize.set(2048,2048),s.shadow.camera.left=-22,s.shadow.camera.right=22,s.shadow.camera.top=20,s.shadow.camera.bottom=-20,s.shadow.camera.near=2,s.shadow.camera.far=65,s.shadow.bias=-5e-4,s.shadow.normalBias=.025,s.target.position.set(18,0,10),t.add(i,s,s.target);const a=new x(new kt(80,64),new ze({map:yd(10,8),roughness:.92}));a.rotation.x=-Math.PI/2,a.position.set(n.w/2,-.02,n.h/2),a.receiveShadow=!0,t.add(a);const r=new x(new kt(n.w,13.4),new ze({map:ep(12,5),roughness:.86}));r.rotation.x=-Math.PI/2,r.position.set(n.w/2-.5,.02,10.2),r.receiveShadow=!0,t.add(r);const o=new x(new q(n.w,.24,2.2),Ve(13868157,.82));o.position.set(n.w/2-.5,.04,2.55),o.receiveShadow=!0,t.add(o);const c=new x(new q(n.w+8,.1,2.1),Ve(9339768,.95));c.position.set(n.w/2-.5,.01,.9),t.add(c);for(let R=-2;R<n.w+3;R+=1.1){const M=new x(new q(.24,.08,1.55),Ve(7228981,.9));M.position.set(R,.08,.9),t.add(M)}const l=Ve(7370621,.35,.8);for(const R of[.32,1.48]){const M=new x(new q(n.w+10,.07,.09),l);M.position.set(n.w/2-.5,.15,R),t.add(M)}const d=iw();t.add(d.group);const u=[];for(let R=0;R<6;R++){const M=new x(new be(.22,10,8),new Xt({color:16775922,transparent:!0,opacity:.42}));t.add(M),u.push({mesh:M,phase:R/6})}t.add(sw());const h=aw();t.add(h.group);const p=new Ue,_=new x(new q(9.2,4.4,4.6),Ve(16511712,.78));_.position.set(18,2.2,19.6),_.castShadow=!0,_.receiveShadow=!0;const v=new x(new q(9.8,.46,5.2),Ve(13994085,.72));v.position.set(18,4.55,19.5),v.castShadow=!0;const m=Ba(4.2,1.25,6269083);m.position.set(18,2.55,16.95);const f=zl(18,17.28);p.add(_,v,m,f);for(const[R,M,k]of[[9.4,16179156,14187364],[26.6,14938088,14394707]]){const L=new x(new q(7.2,3.85,4.2),Ve(M,.8));L.position.set(R,1.925,19.6),L.castShadow=!0,L.receiveShadow=!0;const D=new x(new q(7.7,.4,4.7),Ve(9333588,.76));D.position.set(R,4,19.55);const G=Ba(4.6,1,k);G.position.set(R,2.35,17.2),p.add(L,D,G)}t.add(p);for(const R of[13.5,22.5]){const M=tw();M.position.set(R,.02,9),M.rotation.y=Math.PI/2*(R<18?1:-1),t.add(M)}const y=Ve(9068347,.8);for(let R=3;R<=16;R++){const M=new x(new q(.18,.95,.18),y);if(M.position.set(.3,.475,R),t.add(M),R<=8||R>=12){const k=M.clone();k.position.set(n.w-.5,.475,R),t.add(k)}}for(const R of n.trees){const M=new x(new re(.18,.24,1.65,8),Ve(9068347,.85));M.position.set(R.x,.825,R.y),M.castShadow=!0;const k=new x(new be(1.22,16,12),Ve(7186003,.82));k.position.set(R.x,2.3,R.y),k.castShadow=!0,t.add(M,k)}const T=[],w=[];for(const R of n.lamps){const M=nw();M.group.position.set(R.x,.02,R.y),t.add(M.group),T.push(M.light),w.push(M.globeMat)}const P=new Map;for(const R of n.props){if(R.kind==="shop_stall"){const M=R.id==="stall_chunshen"?"chunshen":R.id==="stall_lu"?"lu":"tieshan",L=ew({awningHex:M==="chunshen"?7119734:M==="lu"?14261059:14051925,kind:M});L.position.set(R.x,.02,R.y);const D=As(M==="chunshen"?{hair:3877408,top:10183791,apron:16049351,bottom:6048580,accent:14241334}:M==="lu"?{hair:4863269,top:7176031,apron:13083767,bottom:5128246,accent:16765286}:{hair:2827554,top:5064260,apron:9197111,bottom:3420464,accent:15108166});D.root.position.set(0,.02,-.78),D.root.rotation.y=Math.PI;const U=la(M==="chunshen"?"春婶 · 种子杂货":M==="lu"?"老鲁 · 木匠工坊":"铁山 · 铁匠炉铺");U.position.set(0,2.75,.15),L.add(D.root,U),t.add(L),P.set(R.id,L);continue}if(R.kind==="gourmet_cart"){const M=new Ue,k=new x(new q(2.1,.96,1.15),Ve(6269083,.56));k.position.y=.72,k.castShadow=!0;const L=new x(new q(2.26,.09,1.28),Ve(15520939,.5));L.position.y=1.22;const D=Ba(2.38,1.38,14255176);D.position.set(0,2.25,0);const G=new x(new re(.24,.2,.26,14),Ve(13206602,.26,.8));G.position.set(-.45,1.38,0);for(const H of[-.72,.72]){const J=new x(new re(.32,.32,.1,14),Ve(7228981,.78));J.rotation.x=Math.PI/2,J.position.set(H,.34,.62),M.add(J)}const U=As({hair:2892832,top:16380902,apron:3886426,bottom:4540754,accent:14332508});U.root.position.set(.1,.02,-.82),U.root.rotation.y=Math.PI;const V=la("陆子昂 · 食神餐车","rgba(255, 240, 212, 0.94)","#5c3416");V.position.set(0,2.8,0),M.add(k,L,D,G,U.root,V),M.position.set(R.x,.02,R.y),t.add(M),P.set(R.id,M);continue}if(R.kind==="flea_stall"){const M=rw(R.id==="flea_west"?14187364:14394707);M.position.set(R.x,.02,R.y),M.rotation.y=Math.PI,t.add(M),P.set(R.id,M);continue}if(R.kind==="board"){const M=new Ue,k=new x(new q(.14,1.4,.14),Ve(9330747,.76));k.position.y=.7;const L=new x(new q(1,.68,.09),Ve(13013596,.7));L.position.y=1.3,L.castShadow=!0,M.add(k,L),M.position.set(R.x,.02,R.y),t.add(M),P.set(R.id,M);continue}if(R.kind==="portal"){const M=xd(R.label,R.id==="portal_to_bakery"?6269083:7580242);M.position.set(R.x,.02,R.y),R.id==="portal_street_forest"&&(M.rotation.y=-Math.PI/2),t.add(M),P.set(R.id,M)}}const S=new x(new fa(.46,.58,32),new Xt({color:3794783,transparent:!0,opacity:.8,side:$t}));S.rotation.x=-Math.PI/2,S.position.y=.065,S.visible=!1,t.add(S);function g(R,M,k,L,D){if(S.visible=!!(R&&L==="3p"),S.visible&&R){S.position.set(R.x,.065,R.y);const G=1+Math.sin(D*5)*.06;S.scale.set(G,G,1)}}function E(R,M,k){k==="day"?(s.color.setHex(16773067),s.intensity=2.75,i.intensity=1.35,t.background.setHex(14676216),t.fog.color.setHex(16050904),T.forEach(L=>L.intensity=.35),w.forEach(L=>L.emissiveIntensity=.5)):k==="dusk"?(s.color.setHex(16760706),s.intensity=2.05,i.intensity=1,t.background.setHex(15977121),t.fog.color.setHex(15385503),T.forEach(L=>L.intensity=1.45),w.forEach(L=>L.emissiveIntensity=1.25)):(s.color.setHex(10467552),s.intensity=.8,i.intensity=.55,t.background.setHex(2371656),t.fog.color.setHex(2502982),T.forEach(L=>L.intensity=2.6),w.forEach(L=>L.emissiveIntensity=1.65));for(const L of u){const D=((M*.55+L.phase)%1+1)%1;L.mesh.position.set(d.chimneyTip.x+D*1.45+Math.sin(M*2+L.phase*6)*.12,d.chimneyTip.y+D*1.65,d.chimneyTip.z+Math.cos(M*1.6+L.phase*4)*.1);const G=.65+D*1.8;L.mesh.scale.setScalar(G),L.mesh.material.opacity=(1-D)*.42}h.drops.forEach((L,D)=>{const G=D/h.drops.length*Math.PI*2+M*.6,U=((M*1.45+D%4*.25)%1+1)%1,V=U*.56;L.position.set(Math.cos(G)*V,2.02+Math.sin(U*Math.PI)*.52-U*.42,Math.sin(G)*V)})}return{zoneId:"qixia_street",map:n,scene:t,entityMeshes:P,setCutaway:()=>{},setHighlight:g,updateEffects:E}}const ka=[{id:"none",kind:"none",icon:"✋",name:"空手"},{id:"croissant",kind:"ingredient",visual:"croissant",icon:"🥐",name:"可颂"},{id:"cupcake",kind:"ingredient",visual:"cupcake",icon:"🧁",name:"奶油杯"},{id:"waffle",kind:"ingredient",visual:"waffle",icon:"🧇",name:"华夫饼"},{id:"dish",kind:"dish",visual:"dish",icon:"🍲",name:"成品菜"},{id:"dirty_plate",kind:"dirty_plate",visual:"dirty_plate",icon:"🍽",name:"脏盘子"},{id:"seed",kind:"seed",visual:"seed",icon:"🌱",name:"种子"}],cw={sunny:"☀️",rain:"🌧",storm:"⛈",snow:"❄️",blizzard:"🌨",sakura:"🌸",meteor:"🌠",maple:"🍁",aurora:"✨"},wd=ko();lS();const ip=new xS,In=document.getElementById("gameCanvas"),ai=new cy({canvas:In,antialias:!0,powerPreference:"high-performance"});ai.setPixelRatio(Math.min(wd.isTouch?1.75:2,window.devicePixelRatio||1));ai.outputColorSpace=on;ai.toneMapping=Yl;ai.toneMappingExposure=1.04;ai.shadowMap.enabled=!0;ai.shadowMap.type=Na;const Zi={bakery_main:Sc("bakery_main"),qixia_street:Sc("qixia_street"),forest_stream:Sc("forest_stream")};let Vn="bakery_main",Un=Zi.bakery_main;const ht=new gS(Zi.bakery_main),Qt=ZS(Zi.bakery_main,ai),wh=new Map([["bakery_main",Qt]]);let Hn=Qt;function lw(n){const e=wh.get(n);if(e)return e;const t=n==="qixia_street"?ow(Zi.qixia_street,ai):n==="forest_stream"?JS(Zi.forest_stream,ai):Qt;return wh.set(n,t),t}const $e=new Kx(window.innerWidth/Math.max(1,window.innerHeight));Hn.scene.add($e.camera);$e.setMode("1p");$e.yaw=.08;$e.pitch=-.15;const di=As({hair:3877925,top:16512232,apron:6269083,bottom:5594987,accent:15906155,beret:16050904});Hn.scene.add(di.root);const pi=new jS;Hn.scene.add(pi.group);const Do=new Ue,No=new x(new re(.32,.3,.08,18),new ze({color:14198383,roughness:.54}));No.position.y=.46;No.castShadow=!0;No.receiveShadow=!0;Do.add(No);const dw=new re(.036,.03,.46,8);for(const[n,e]of[[-.17,-.15],[.17,-.15],[-.17,.15],[.17,.15]]){const t=new x(dw,new ze({color:11895373,roughness:.68}));t.position.set(n,.23,e),t.castShadow=!0,Do.add(t)}Do.position.set(17,.04,8.95);Qt.scene.add(Do);const za=IS();za.root.position.set(17,.54,8.95);Qt.scene.add(za.root);const xo=kS();xo.root.position.set(17.15,.04,8.1);Qt.scene.add(xo.root);const sp=[{id:"npc_lu",x:11.4,z:4.3,model:As({hair:4863269,top:7176031,apron:13083767,bottom:5128246,accent:16765286})},{id:"npc_chunshen",x:18.8,z:4.4,model:As({hair:3877408,top:10183791,apron:16049351,bottom:6048580,accent:14241334})}];for(const n of sp)n.model.root.position.set(n.x,.04,n.z),n.model.root.rotation.y=Math.PI,Qt.scene.add(n.model.root);const Ja=new Ue;Ja.position.set(.32,.88,-.34);di.root.add(Ja);const Mh=document.getElementById("reticle"),Ac=document.getElementById("targetPill"),bh=document.getElementById("heldStrip"),uw=document.getElementById("seasonText"),hw=document.getElementById("timeText"),Rc=document.getElementById("eventToast"),ap=document.getElementById("zoneMapBtn"),Hl=document.getElementById("onlineBtn"),Eh=document.getElementById("zoneTransition"),fw=document.getElementById("zoneTransitionTitle"),So=document.getElementById("shopToggleBtn"),Gl=document.getElementById("viewToggleBtn"),pw=document.getElementById("journalBtn"),Vl=document.getElementById("buildBtn"),mw=document.getElementById("platformBtn"),Md=document.getElementById("bagBtn"),Wl=document.getElementById("actionBtn"),Th=document.getElementById("actionIcon"),Ah=document.getElementById("actionLabel"),Rh=document.getElementById("altDots"),Zl=document.getElementById("toast"),Fn=document.getElementById("modalOverlay"),gw=document.getElementById("modalTitle"),_w=document.getElementById("modalBody"),vw=document.getElementById("modalClose"),$l=document.getElementById("joystickZone"),Xr=document.getElementById("joystickBase"),rp=document.getElementById("joystickKnob"),yw=document.getElementById("hungerBar"),xw=document.getElementById("thirstBar"),Ph=document.getElementById("bagBadge");let ts=!1,ns="cupcake",Gn="ingredient",_s="cupcake",gs=null,Mi=null,bi=null,mi=[],qr=0,Yr=null;const Ch=new Map;let Fr=0,Ih="",Xl=null;const Oe={x:14.35,y:11.35,dir:"up",walkAcc:0,moving:!1},Dn={x:18.2,y:8.65,homeX:17.5,homeY:8.15,yielding:!1},wo={x:17,y:8.95},op=Date.now()-560*(60*6e4/1440),cp=60,lp=7;function dp(){return zf(Date.now(),op,cp,lp).season}function Kr(n,e){return n<0||e<0||n>=Un.w||e>=Un.h?!0:Un.solidTiles.has(`${n},${e}`)}function et(n){Zl.textContent=n,Zl.classList.remove("hidden"),qr=3}function up(){if(Yr){const n=Yr;Yr=null,n()}}function _a(){return document.pointerLockElement===In}function bd(){if(_a()&&typeof document.exitPointerLock=="function")try{document.exitPointerLock()}catch{}}function Jr(n,e){bd(),up(),gw.textContent=n,_w.innerHTML=e,Fn.classList.remove("hidden")}function va(){up(),Fn.classList.add("hidden")}vw.addEventListener("click",va);Fn.addEventListener("click",n=>{n.target===Fn&&va()});function Qr(){const n=Vt.isConnected(),e=Vt.getOnlineCount();Hl.textContent=n?`🟢 在线 ${e}`:"⚪ 单机",Hl.classList.toggle("online",n)}function kh(n){for(const e of Zi.bakery_main.props)e.kind==="tray"&&e.trayInfo&&n[e.id]&&(e.trayInfo.count=Math.max(0,Math.min(e.trayInfo.capacity,n[e.id].count)),Qt.updateTrayVisual(e))}let Ha=0;function Ed(n,e,t=!0,i){const s=Ha;Vn=n,Un=Zi[n],Hn=lw(n),Hn.scene.add($e.camera),Hn.scene.add(di.root),Hn.scene.add(pi.group);const a=e??Qs[n].defaultSpawn;if(Oe.x=a.x,Oe.y=a.y,$e.yaw=a.yaw,mi=[],Mi=null,bi=null,ap.textContent=`🗺 ${Qs[n].name}`,n==="bakery_main"&&Hn.setCutaway($e.camera.position.z>12.1&&$e.getBlend()>.15,$e.getBlend()>.3),t&&Vt.isConnected()){pi.clear();const r={zoneId:n};i&&(r.fromZone=i.fromZone,r.portalId=i.portalId),Vt.request("zone.enter",r).then(()=>{if(s!==Ha||Vn!==n)return;const o=Qs[n].defaultSpawn;!i&&Math.hypot(a.x-o.x,a.y-o.y)>.2&&Vt.sendMove(a.x,a.y,Oe.dir,a.yaw,$e.mode,"idle",!0)})}}function hp(n,e,t){const i=++Ha,s=Qs[n];fw.textContent=`前往 · ${s.name}`,Eh.classList.add("active"),window.setTimeout(()=>{if(i===Ha)try{Ed(n,e,!0,t),et(`已抵达「${s.name}」`)}catch(a){console.error("Zone switch failed:",a),et("切换场景失败，请重试")}finally{window.setTimeout(()=>{i===Ha&&Eh.classList.remove("active")},180)}},180)}const Vt=new vS({onStatusChange:n=>{Qr(),n?ht.enterOnlineMode():(ht.exitOnlineMode(),fp(),pi.clear())},onSnap:n=>{n.zoneId!==Vn?Ed(n.zoneId,{x:n.x,y:n.y,yaw:n.yaw},!1):(Oe.x=n.x,Oe.y=n.y),n.trays&&Object.keys(n.trays).length>0&&kh(n.trays),pi.syncSnapshot(n.peers,Vt.getPlayerId()),Qr()},onZoneDiff:n=>{const e=n.event;if(e==="player.join"||e==="player.move"){const t=n.peer;t&&t.zoneId===Vn&&pi.upsertPeer(t,Vt.getPlayerId())}else if(e==="player.leave"){const t=String(n.id??"");t&&pi.removePeer(t)}else if(e==="tray.sync"){const t=n.tray;t&&kh({[t.id]:t})}Qr()},onInv:n=>{ht.save.coins=n.coins,ht.save.rep=n.rep,ht.save.inventory=n.inventory,ht.save.stoves=n.stoves},onSnapBack:(n,e)=>{Oe.x=n,Oe.y=e,mi=[]}});function Uo(){if($e.heldAnchor.clear(),Ja.clear(),Gn!=="none"){const n=_s??Sd(Gn),e=wn(n);e.scale.setScalar(.68),e.traverse(i=>{i instanceof x&&(i.castShadow=!1)}),$e.heldAnchor.add(e);const t=wn(n);t.scale.setScalar(.95),Ja.add(t)}}function La(n,e,t){Gn=n,gs=n==="dish"?t??null:null,n==="none"?ns="none":n==="dish"?(ns="dish",_s="dish"):n==="dirty_plate"?(ns="dirty_plate",_s="dirty_plate"):(ns="croissant",_s="croissant"),Oo(),Uo()}function fp(){Qt.updateTableVisual("table_1"),Qt.updateTableVisual("table_2");for(const n of Zi.bakery_main.props)n.kind==="tray"&&Qt.updateTrayVisual(n);for(const n of Zi.bakery_main.crops)Qt.updateCropVisual(n.x,n.y)}const It={store:ht,getSeason:dp,openModal:Jr,closeModal:va,showToast:et,setHeldItem:La,getHeldDishKey:()=>gs,onWorldSync:fp,currentZone:()=>Vn,enterZone:hp,mp:Vt,getRemotePeers:()=>pi.getPeers(),getMpPrefill:()=>Xl,clearMpPrefill:()=>{Xl=null},onModalCloseCleanup:n=>{Yr=n}};function pp(n){ns=n.id,Gn=n.kind,_s=n.visual??Sd(n.kind),n.kind!=="dish"&&(gs=null),Mi=null,bi=null,Oo(),Uo(),et(`已切换手持：${n.name}（同步更新 1P 3D 手持物与过滤规则）`)}function Lh(n){const e=ka.findIndex(s=>s.id===ns),i=((e>=0?e:0)+n+ka.length)%ka.length;pp(ka[i])}function Oo(){bh.innerHTML="";for(const n of ka){const e=document.createElement("button");e.type="button",e.className=`held-chip ${ns===n.id?"active":""}`,e.textContent=`${n.icon} ${n.name}`,e.addEventListener("click",()=>{pp(n)}),bh.appendChild(e)}}function Td(n){Gl.innerHTML=n==="1p"?"🎥 第一人称 <kbd>V</kbd>":"🎥 第三人称 <kbd>V</kbd>",Gl.classList.toggle("is-3p",n==="3p")}function mp(){const n=ht.save.shopOpen;So.textContent=n?"营业中":"打烊中",So.classList.toggle("closed",!n)}function Ad(){const n=$e.toggleMode();Td(n),et(n==="1p"?"已切回第一人称：视线准星精准吸附托盘与厨具":"已切到第三人称：可拖动转动视角或点地面寻路")}function gp(){const n=document,e=document.documentElement,t=!!(document.fullscreenElement||n.webkitFullscreenElement);try{if(t){const i=document.exitFullscreen?.bind(document)??n.webkitExitFullscreen?.bind(n);if(!i){et("当前环境不支持网页全屏切换");return}Promise.resolve(i()).catch(()=>{et("退出全屏失败，请按 Esc 或使用系统手势")})}else{const i=e.requestFullscreen?.bind(e)??e.webkitRequestFullscreen?.bind(e);if(!i){et("当前浏览器不支持网页全屏，可通过「添加到主屏幕」获得全屏体验");return}Promise.resolve(i()).catch(()=>{et("无法进入全屏，请重试或添加到主屏幕游玩")})}}catch{et("当前环境暂不支持切换全屏")}}function _p(){const n=_a();In.classList.toggle("is-pointer-locked",n);const e=document.getElementById("platPointerLockBtn");e&&(e.textContent=n?"🔓 退出鼠标锁定 (Esc)":"🖱 第一人称鼠标锁定 (L)")}function vp(){if(wd.isMobileOS){et("触屏设备请直接右滑转动视角");return}if(_a()){bd();return}if(Fn.classList.contains("hidden")||va(),typeof In.requestPointerLock!="function"){et("当前环境不支持鼠标锁定，可按住右键/左键拖拽转动视角");return}try{const n=In.requestPointerLock();n&&typeof n.catch=="function"&&n.catch(()=>{et("未能锁定鼠标，可点击画布后按 L 重试或拖拽转视角")})}catch{et("未能锁定鼠标，可按住鼠标拖拽转视角")}}document.addEventListener("pointerlockchange",_p);document.addEventListener("pointerlockerror",()=>{_p(),et("鼠标锁定被浏览器拒绝，可拖拽转视角继续游玩")});const yp={platform:wd,toggleFullscreen:gp,togglePointerLock:vp,isPointerLocked:_a,canInstallPwa:oS,installPwa:cS};Oo();Uo();Td($e.mode);mp();Qr();Gl.addEventListener("click",Ad);ap.addEventListener("click",()=>tr(It));Hl.addEventListener("click",()=>Lo(It));So.addEventListener("click",()=>{ht.save.shopOpen=!ht.save.shopOpen,ht.save.shopOpen&&(ht.save.journal.openedShop=!0),ht.markDirty(!0),mp(),et(ht.save.shopOpen?"门口翻牌营业，街坊和游客要进店了":"已打烊，安心种菜摆盘改装修")});Vl.addEventListener("click",()=>{ts=!ts,Vl.classList.toggle("active",ts),Mi=null,et(ts?"已进入装修模式：做菜与对话已上锁防误拆":"已退出装修模式")});pw.addEventListener("click",()=>{gd(It)});mw.addEventListener("click",()=>{vd(It,yp)});Md.addEventListener("click",()=>{yo(It)});const Jn=new Set;window.addEventListener("keydown",n=>{if(n.key==="Escape"){va();return}const e=n.target?.tagName;if(e==="INPUT"||e==="TEXTAREA"||e==="SELECT")return;const t=n.key.toLowerCase(),i=!Fn.classList.contains("hidden");if(n.key===" "||t==="e"){if(n.preventDefault(),i){const s=document.getElementById("fishPullBtn");s&&!s.disabled&&s.click();return}Rs();return}if(t==="f"){n.preventDefault(),gp();return}i||(["w","a","s","d","arrowup","arrowdown","arrowleft","arrowright"].includes(t)?(Jn.add(t),Mi=null,bi=null,mi=[]):t==="v"?Ad():t==="l"?vp():t==="g"?tr(It):t==="m"?Vl.click():t==="b"?Md.click():(t==="tab"||t==="q")&&(n.preventDefault(),Id()))});window.addEventListener("keyup",n=>Jn.delete(n.key.toLowerCase()));const Dh=new d0,bn=new Map;let vs=null,Mn=null,ea=null;function xp(){if(bn.size<2)return null;const n=bn.values(),e=n.next().value,t=n.next().value;return Math.hypot(e.x-t.x,e.y-t.y)}function Rd(n){if(bn.delete(n),bn.size<2&&(ea=null),vs===n&&(vs=null,Mn=null,bn.size===1)){const e=bn.entries().next().value;vs=e[0],Mn={startX:e[1].x,startY:e[1].y,lastX:e[1].x,lastY:e[1].y,moved:99,button:0}}}function Sp(){Ui=null,Mo={x:0,y:0},Xr.classList.add("hidden"),rp.style.transform="translate(-50%, -50%)"}function wp(){Jn.clear(),bn.clear(),vs=null,Mn=null,ea=null,Sp(),kd(),ip.reset()}window.addEventListener("blur",wp);document.addEventListener("visibilitychange",()=>{document.hidden&&(wp(),bd())});In.addEventListener("contextmenu",n=>{n.preventDefault()});document.addEventListener("mousemove",n=>{!_a()||!Fn.classList.contains("hidden")||$e.rotate(-n.movementX*.0032,-n.movementY*.0028)});In.addEventListener("pointerdown",n=>{if(!Fn.classList.contains("hidden"))return;if(_a()){n.button===0?Rs():n.button===2&&Id();return}if(!(!(n.button===0||n.button===2)&&n.pointerType!=="touch")){bn.set(n.pointerId,{x:n.clientX,y:n.clientY});try{In.setPointerCapture(n.pointerId)}catch{}bn.size===1?(vs=n.pointerId,Mn={startX:n.clientX,startY:n.clientY,lastX:n.clientX,lastY:n.clientY,moved:0,button:n.button}):bn.size>=2&&(ea=xp(),Mn&&(Mn.moved=99))}});In.addEventListener("pointermove",n=>{if(!bn.has(n.pointerId))return;if(bn.set(n.pointerId,{x:n.clientX,y:n.clientY}),bn.size>=2){const i=xp();$e.mode==="3p"&&i!==null&&ea!==null&&$e.zoom((ea-i)*.015),ea=i;return}if(vs!==n.pointerId||!Mn)return;const e=n.clientX-Mn.lastX,t=n.clientY-Mn.lastY;Mn.lastX=n.clientX,Mn.lastY=n.clientY,Mn.moved+=Math.hypot(e,t),$e.rotate(-e*.0045,-t*.0038)});In.addEventListener("pointerup",n=>{if(!bn.has(n.pointerId))return;const e=vs===n.pointerId&&Mn!==null&&Mn.moved<8&&Mn.button===0&&bn.size===1;if(Rd(n.pointerId),!e||$e.mode!=="3p"||!Fn.classList.contains("hidden"))return;const t=In.getBoundingClientRect(),i=new Te((n.clientX-t.left)/t.width*2-1,-((n.clientY-t.top)/t.height)*2+1);Dh.setFromCamera(i,$e.camera);const s=new Ii(new O(0,1,0),-.04),a=new O;if(!Dh.ray.intersectPlane(s,a))return;const r=a.x,o=a.z,c=Math.round(r),l=Math.round(o),d=Mp().find(u=>Math.hypot(u.x-r,u.y-o)<=.85);d?(Mi=d.id,bi=null,et(`已锁定「${d.label}」，自动寻路过去`)):(Mi=null,bi=null),mi=Jx(Un.w,Un.h,(u,h)=>!Kr(u,h),{x:Math.round(Oe.x),y:Math.round(Oe.y)},{x:c,y:l}),mi.length===0&&d&&Math.hypot(d.x-Oe.x,d.y-Oe.y)<=1.85&&(hi=Cd(),Rs())});In.addEventListener("pointercancel",n=>{Rd(n.pointerId)});In.addEventListener("lostpointercapture",n=>{Rd(n.pointerId)});In.addEventListener("wheel",n=>{$e.mode==="3p"&&(n.preventDefault(),$e.zoom(n.deltaY>0?.35:-.35))},{passive:!1});let Mo={x:0,y:0},Ui=null;$l.addEventListener("pointerdown",n=>{if(!(!Fn.classList.contains("hidden")||Ui!==null)){Ui={id:n.pointerId,x:n.clientX,y:n.clientY};try{$l.setPointerCapture(n.pointerId)}catch{}Xr.style.left=`${n.clientX}px`,Xr.style.top=`${n.clientY-86}px`,Xr.classList.remove("hidden"),Mi=null,bi=null,mi=[]}});window.addEventListener("pointermove",n=>{if(!Ui||n.pointerId!==Ui.id)return;const e=n.clientX-Ui.x,t=n.clientY-Ui.y,i=Math.hypot(e,t),s=38,a=i>s?s/i:1;Mo={x:e*a/s,y:t*a/s},rp.style.transform=`translate(calc(-50% + ${e*a}px), calc(-50% + ${t*a}px))`});const Pd=n=>{Ui&&n.pointerId===Ui.id&&Sp()};$l.addEventListener("lostpointercapture",Pd);window.addEventListener("pointerup",Pd);window.addEventListener("pointercancel",Pd);function Mp(){return Vn!=="bakery_main"?[...Un.props]:[...Un.props,{id:"dog_1",kind:"pet_dog",x:Dn.x,y:Dn.y,label:"小狗",zoneTag:"kitchen"},{id:"cat_pangju",kind:"ai_cat",x:wo.x,y:wo.y,label:"胖橘掌柜",zoneTag:"dining"},...sp.map(n=>({id:n.id,kind:"npc",x:n.x,y:n.z,label:n.id==="npc_lu"?"老鲁":"春婶",zoneTag:"town"}))]}function Cd(){const n=Vn==="bakery_main"&&Oe.x>=8&&Oe.x<=22&&Oe.y>=6&&Oe.y<=13,e=Dy({x:Oe.x,y:Oe.y,dir:Oe.dir,heldKind:Gn,inKitchenOrDining:n,buildMode:ts,viewMode:$e.mode,yaw:$e.yaw},Mp(),Mi,$e.mode==="1p"?2.7:2.45);if(bi){const t=[e.primary,...e.alternatives].find(i=>i?.id===bi);if(t)return{...e,primary:t,alternatives:[e.primary,...e.alternatives].filter(i=>!!(i&&i.id!==t.id))}}return e}let hi=Cd();function Id(){const n=hi.alternatives[0];n&&(bi=n.id,et(`已切换到邻格：「${n.label}」`))}function Pc(n){switch(n.kind){case"tray":return n.id.includes("cupcake")?"🧁":n.id.includes("waffle")?"🧇":n.id.includes("tomato")?"🍅":"🥐";case"stove":switch(n.stationId){case"claypot":return"🍲";case"copperpot":return"🫕";case"noodle":return"🍜";case"grill":return"🍢";case"fryer":return"🍤";case"oven":return"🍕";case"campfire":return"🔥";default:return"🍳"}case"prep":switch(n.stationId){case"mill":return"⚙️";case"jar":return"🏺";case"oilpot":return"🌶";case"slicer":return"🥩";default:return"🔪"}case"plot":return"🌱";case"sink":return"🫧";case"table_order":return"🍽";case"table_dirty":return"🧹";case"water":return"🎣";case"sign":return"🪵";case"board":return"📌";case"bridge":case"portal":return"🚪";case"shop_stall":return"🛒";case"forage":return n.id.includes("apple")?"🍎":"🍄";case"altar":return"🧺";case"flea_stall":return"🛍";case"gourmet_cart":return"🚚";case"pet_dog":return"🐶";case"ai_cat":return"🐱";case"npc":return"💬";default:return"✨"}}function Sw(){const n=new O;return $e.mode==="1p"&&$e.heldAnchor.visible?($e.heldAnchor.getWorldPosition(n),n):(Ja.getWorldPosition(n),n)}function Rs(){const n=hi.primary;if(!n){et(ts?"装修模式已开启（做菜对话上锁）":"附近没有匹配手持物的目标");return}if(n.kind==="tray"&&n.trayInfo){const e=n.id.includes("cupcake")?"cupcake":n.id.includes("waffle")?"waffle":n.id.includes("tomato")?"tomato":"croissant",t=Gn==="none"?"take":"put",i=(a,r)=>{if(n.trayInfo)if(t==="take")n.trayInfo.count=a??Math.max(0,n.trayInfo.count-1),Vt.isConnected()||(Fr+=1),Qt.updateTrayVisual(n),ht.markDirty(!0),ns=e==="tomato"?"croissant":e,Gn="ingredient",_s=e,Oo(),Uo(),et(`从「${n.label}」取出 1 个${n.trayInfo.itemName}（${n.trayInfo.count}/${n.trayInfo.capacity}）`);else{const o=a??Math.min(n.trayInfo.capacity,n.trayInfo.count+1),c=Sw();n.trayInfo.count=o,!Vt.isConnected()&&r!==!0&&Fr<=0&&(ht.save.coins+=5),ht.markDirty(!0),Qt.spawnFlyToTarget(c,n,e,()=>{Qt.updateTrayVisual(n)}),et(Vt.isConnected()?r?`已摆回「${n.label}」（${o}/${n.trayInfo.capacity}）`:`成品已摆进「${n.label}」（${o}/${n.trayInfo.capacity}），赏金 +5`:r?`已摆回「${n.label}」（${o}/${n.trayInfo.capacity}）`:`摆进「${n.label}」（${o}/${n.trayInfo.capacity}），整理赏金 +5`)}};if(Vt.isConnected()){const a={trayId:n.id,mode:t};t==="put"&&(Gn==="dish"&&gs?(a.putKind="dish",a.dishStackKey=gs):a.putKind="sort"),Vt.request("tray.interact",a).then(r=>{if(!r.ok){et(String(r.d.error??"托盘操作失败"));return}t==="put"&&a.putKind==="dish"&&La("none");const o=r.d.tray;i(o?.count,!!r.d.sorted)});return}if(t==="take"&&n.trayInfo.count<=0){et(`「${n.label}」已经空啦`);return}if(t==="put"&&n.trayInfo.count>=n.trayInfo.capacity){et(`「${n.label}」已摆满（${n.trayInfo.count}/${n.trayInfo.capacity}）`);return}const s=t==="put"&&Fr>0;s&&(Fr-=1),i(void 0,s);return}if(n.kind==="portal"){const e=px(Vn,n.id);e?hp(e.toZone,{x:e.spawnX,y:e.spawnY,yaw:e.spawnYaw},{fromZone:Vn,portalId:n.id}):tr(It)}else if(n.kind==="water")_d(It,n.id,n.label);else if(n.kind==="forage"){if(Vt.isConnected()){Vt.request("forage.pick",{propId:n.id}).then(a=>{if(a.ok&&a.d.item){const r=a.d.item;et(`采到了 ${r.name??"野货"} ×${r.count??1}`)}else et(String(a.d.error??"暂时采不了"))});return}const e=cx[n.id],t=Date.now(),i=Ch.get(n.id)??0;if(!e){et("这处暂时没有可采的野货");return}if(t<i){et("这丛野货刚采过，过会儿再来");return}Ch.set(n.id,t+15e3);const s=si.get(e.itemId)?.name??e.itemId;ht.save.inventory=ga(ht.save.inventory,{itemId:e.itemId,name:s,stars:e.stars,count:e.count,kind:"ingredient"}),ht.markDirty(!0),et(`采到了 ${"★".repeat(e.stars)} ${s} ×${e.count}`)}else if(n.kind==="shop_stall")pS(It,n.id);else if(n.kind==="flea_stall")Ol(It,n.id);else if(n.kind==="gourmet_cart")Fl(It);else if(n.kind==="altar")mS(It);else if(n.kind==="prep"){const e=n.stationId??"board";Qf(It,e)}else if(n.kind==="stove"){const e=n.stationId??"wok";jf(It,e,Date.now())}else if(n.kind==="plot"){const e=ht.interactPlot(n.id);n.label=e.newLabel;const t=Un.crops.find(i=>`plot_${i.x}_${i.y}`===n.id);t&&Qt.updateCropVisual(t.x,t.y),et(e.msg)}else if(n.kind==="table_order"){if(Gn==="dish"&&gs){const e=ht.serveDish(n.id,gs,dp());if(e.ok){La("none"),Qt.updateTableVisual(n.id),et(`上菜成功！${e.note}，金币 +${e.earnedCoins}，口碑 +${e.repGain}`);return}}fS(It,n.id)}else if(n.kind==="table_dirty")ht.clearDirtyTable(n.id)&&(La("dirty_plate"),Qt.updateTableVisual(n.id),et("已收起脏盘子，端去右侧水槽按 E 洗碗吧"));else if(n.kind==="sink")if(Gn==="dirty_plate"){const e=ht.washDishes();La("none"),et(`盘子洗得锃亮！清洁赏金 +${e}`)}else et("水槽空着，手里端着脏盘子时按 E 洗碗");else if(n.kind==="ai_cat")Jr("🐱 胖橘掌柜（AI 毒舌老饕）",`<div class="portrait-row">
         <div class="portrait-box">🐱</div>
         <div>
           <p><strong>胖橘掌柜</strong> · 驻店猫</p>
           <p style="margin-top:4px;">「喵，新刷的奶白墙和蜂蜜橡木地板还算配得上本掌柜。先把食材切配腌制再下锅，配点底油和高汤轻松出高星，别糊弄客人。」</p>
         </div>
       </div>`);else if(n.kind==="npc"){const e=Sl.find(t=>t.id===n.id)??Sl[0];Jr(`${e.name} · ${e.role}`,`<div class="portrait-row">
         <div class="portrait-box">${e.id==="npc_lu"?"🪚":"🌻"}</div>
         <div>
           <p><strong>生日：</strong>${e.birthday}（当天送礼 4 倍好感）</p>
           <p><strong>作息：</strong>${e.schedule}</p>
           <p><strong>最爱：</strong>${e.loves.join("、")}</p>
           <p><strong>好感回礼：</strong>${e.reward}</p>
         </div>
       </div>`)}else n.kind==="board"?Jr("📌 栖霞镇社区告示板",`<p><strong>今日小委托：</strong></p>
       <ul style="margin:6px 0 0 18px;">
         <li>老鲁：想喝 1 碗「浓香热豆浆」（奖励 80 金币 + 好感）</li>
         <li>小满：明日 <strong>春·第 8 日</strong> 将有周末旅游专列大集进镇</li>
       </ul>`):n.kind==="sign"?So.click():et(`已执行：${n.label}`)}let jr=null,bo=null;function kd(){jr!==null&&(window.clearInterval(jr),jr=null),bo=null}Wl.addEventListener("pointerdown",n=>{Fn.classList.contains("hidden")&&(Rs(),kd(),bo=n.pointerId,jr=window.setInterval(()=>{if(!Fn.classList.contains("hidden"))return;const e=hi.primary?.kind;(e==="tray"||e==="plot")&&Rs()},280))});const bp=n=>{bo!==null&&n.pointerId===bo&&kd()};window.addEventListener("pointerup",bp);window.addEventListener("pointercancel",bp);function Ep(){const n=window.innerWidth,e=Math.max(1,window.innerHeight);ai.setSize(n,e,!1),$e.resize(n/e)}window.addEventListener("resize",Ep);Ep();let Nh=performance.now(),Xs=0;function Tp(n){const e=Math.max(0,Math.min(.05,(n-Nh)/1e3));Nh=n,Xs+=e;const t=document.hidden?null:ip.poll(),i=!Fn.classList.contains("hidden");if(t?.connected)if(i){if(t.back)va();else if(t.interact){const v=document.getElementById("fishPullBtn");v&&!v.disabled&&v.click()}}else(t.lookX!==0||t.lookY!==0)&&$e.rotate(-t.lookX*2.2*e,-t.lookY*1.7*e),t.interact&&Rs(),t.cycleAlt&&Id(),t.bag&&Md.click(),t.prevHeld&&Lh(-1),t.nextHeld&&Lh(1),t.map&&tr(It),t.journal&&gd(It),t.toggleView&&Ad();let s=Mo.x+(!i&&t?.connected?t.moveX:0),a=-Mo.y+(!i&&t?.connected?-t.moveY:0);if((Jn.has("w")||Jn.has("arrowup"))&&(a+=1),(Jn.has("s")||Jn.has("arrowdown"))&&(a-=1),(Jn.has("a")||Jn.has("arrowleft"))&&(s-=1),(Jn.has("d")||Jn.has("arrowright"))&&(s+=1),Oe.moving=!1,Math.hypot(s,a)>.1){const v=Math.hypot(s,a),m=a/v,f=s/v,{fx:y,fz:T}=$e.getForwardXZ(),w=-T,P=y,S=y*m+w*f,g=T*m+P*f,E=4.4*Tl(ht.save.vitals),R=Math.max(.5,Math.min(Un.w-1.5,Oe.x+S*E*e)),M=Math.max(.5,Math.min(Un.h-1.5,Oe.y+g*E*e));Kr(Math.floor(R+.5),Math.floor(Oe.y+.5))||(Oe.x=R),Kr(Math.floor(Oe.x+.5),Math.floor(M+.5))||(Oe.y=M),Math.abs(S)>Math.abs(g)?Oe.dir=S>0?"right":"left":Oe.dir=g>0?"down":"up",Oe.moving=!0,Oe.walkAcc+=e*9}else if(mi.length>0){const v=mi[0],m=v.x-Oe.x,f=v.y-Oe.y,y=Math.hypot(m,f);if(y<.08)Oe.x=v.x,Oe.y=v.y,mi.shift(),mi.length===0&&Mi&&(Rs(),Mi=null);else{const T=Math.min(y,4.6*Tl(ht.save.vitals)*e);Oe.x=Math.max(.5,Math.min(Un.w-1.5,Oe.x+m/y*T)),Oe.y=Math.max(.5,Math.min(Un.h-1.5,Oe.y+f/y*T)),Math.abs(m)>Math.abs(f)?Oe.dir=m>0?"right":"left":Oe.dir=f>0?"down":"up",Oe.moving=!0,Oe.walkAcc+=e*9}}const r=Date.now(),o=ht.tick(e,r);if(o.newlyReady.length>0){const v=o.newlyReady[0];et(`🍲「${v.result?.name??"料理"}」出锅并自动保温啦，随时来端`)}else o.stage1RewardMsg?et(o.stage1RewardMsg):o.newOrderTable&&(Qt.updateTableVisual("table_1"),Qt.updateTableVisual("table_2"),et(o.newOrderTable));di.root.position.set(Oe.x,.04,Oe.y),di.root.rotation.y=-$e.yaw;const c=Oe.moving?Math.sin(Oe.walkAcc)*.42:0;if(di.leftLeg.rotation.x=c,di.rightLeg.rotation.x=-c,di.leftArm.rotation.x=-c*.65,di.rightArm.rotation.x=Gn!=="none"?.55:c*.65,$e.update(e,Oe.x,Oe.y,Kr,di.root,Vn==="bakery_main"),Hn.setCutaway($e.camera.position.z>12.1&&$e.getBlend()>.15,$e.getBlend()>.3),hi=Cd(),Vn==="bakery_main"){const v=Math.atan2(Oe.x-wo.x,Oe.y-wo.y);za.root.rotation.y=v,za.head.rotation.x=-.18+Math.sin(Xs*2.1)*.06,za.tail.rotation.z=-.6+Math.sin(Xs*3.5)*.22,Dn.yielding=hi.yieldPetIds.includes("dog_1");const m=Dn.yielding?Dn.homeX:18.2,f=Dn.yielding?Dn.homeY:8.65;Dn.x+=(m-Dn.x)*Math.min(1,e*6),Dn.y+=(f-Dn.y)*Math.min(1,e*6),xo.root.position.set(Dn.x,.04,Dn.y),xo.tail.rotation.x=Math.sin(Xs*7)*.25}pi.update(e),Vt.isConnected()&&Vt.sendMove(Oe.x,Oe.y,Oe.dir,$e.yaw,$e.mode,Oe.moving?"walk":"idle");const l=zf(r,op,cp,lp);Hn.setHighlight(hi.primary,Gn,_s,$e.mode,Xs),Hn.updateEffects(e,Xs,l.phase),uw.textContent=`${cw[l.weather]??"☀️"} ${l.seasonZh} · 第 ${l.dayOfSeason} 天 · ${l.weatherZh}`,hw.textContent=Ey(l),l.townEvent?(Rc.textContent=l.townEvent,Rc.classList.remove("hidden")):Rc.classList.add("hidden"),document.getElementById("coinText").textContent=`🪙 ${ht.save.coins}`,document.getElementById("repText").textContent=`★ 口碑 ${ht.save.rep}`,yw.style.width=`${Math.round(ht.save.vitals.hunger)}%`,xw.style.width=`${Math.round(ht.save.vitals.thirst)}%`;const d=ht.getDishes().reduce((v,m)=>v+m.item.count,0);Ph.textContent=String(d),Ph.classList.toggle("hidden",d<=0);const u=hi.primary,h=$e.mode==="1p";if(Mh.classList.toggle("hidden",!h),Mh.classList.toggle("locked",!!u),h&&u){const v=u.trayInfo?` · ${u.trayInfo.count}/${u.trayInfo.capacity}`:u.kind==="stove"&&u.stationId?ht.getStoveLabelSuffix(u.stationId,r):"";Ac.textContent=`${Pc(u)} ${u.label}${v} · E`,Ac.classList.remove("hidden")}else Ac.classList.add("hidden");u?(Wl.classList.remove("dim"),Th.textContent=Pc(u),Ah.textContent=u.trayInfo?`${u.trayInfo.count}/${u.trayInfo.capacity}`:u.kind==="stove"&&u.stationId?`${u.label}${ht.getStoveLabelSuffix(u.stationId,r)}`:u.label):(Wl.classList.add("dim"),Th.textContent=ts?"🛠":"·",Ah.textContent=ts?"装修锁定":"靠近试试");const p=hi.alternatives.slice(0,2),_=p.map(v=>v.id).join(",");_!==Ih&&(Ih=_,Rh.innerHTML="",p.forEach((v,m)=>{const f=document.createElement("button");f.type="button",f.className="alt-dot",f.dataset.idx=String(m),f.title=`切换到：${v.label}`,f.textContent=Pc(v),f.addEventListener("pointerdown",y=>{y.stopPropagation(),bi=v.id,et(`已切换到邻格：「${v.label}」`)}),Rh.appendChild(f)})),qr>0&&(qr-=e,qr<=0&&Zl.classList.add("hidden")),ai.render(Hn.scene,$e.camera),requestAnimationFrame(Tp)}const Da=new URLSearchParams(window.location.search),Uh=Da.get("ws");if(Uh){const n=Hi(Uh);n?(Xl={url:n,invite:(Da.get("invite")??"").trim().slice(0,64),nickname:(Da.get("nick")??"").trim().slice(0,16)||"店长"},window.setTimeout(()=>{Lo(It),et("已从链接预填联机地址，请确认来源可信后手动点击连接")},0)):et("链接中的联机地址无效或不受支持，已安全忽略");const e=new URL(window.location.href);e.searchParams.delete("invite"),e.searchParams.delete("ws"),e.searchParams.delete("nick"),window.history.replaceState(null,"",e.toString())}else if(Da.has("invite")||Da.has("nick")){const n=new URL(window.location.href);n.searchParams.delete("invite"),n.searchParams.delete("nick"),window.history.replaceState(null,"",n.toString())}window.__nongfuDebug={getMode:()=>$e.mode,getBlend:()=>$e.getBlend(),getPrimary:()=>hi.primary?.id??null,getZone:()=>Vn,enterZone:(n,e)=>Ed(n,e,!0),connect:(n,e,t)=>Vt.connect({url:n,invite:e,nickname:t}),openStove:n=>jf(It,n,Date.now()),openPrep:n=>Qf(It,n),openJournal:()=>gd(It,Date.now()),openBag:()=>yo(It),openZoneMap:()=>tr(It),openOnline:()=>Lo(It),openPlatform:()=>vd(It,yp),openFishing:(n="fish_stream")=>_d(It,n,n==="fish_pier"?"东海深水栈桥钓点":"森林瀑布溪流钓点"),getOnlineInfo:()=>({connected:Vt.isConnected(),onlineCount:Vt.getOnlineCount(),peerCount:pi.getPeers().length}),setPose:(n,e,t,i,s)=>{Oe.x=n,Oe.y=e,$e.yaw=t,$e.pitch=i,s&&($e.setMode(s),Td(s)),Vt.isConnected()&&Vt.sendMove(n,e,Oe.dir,t,$e.mode,"idle",!0)}};requestAnimationFrame(Tp);
