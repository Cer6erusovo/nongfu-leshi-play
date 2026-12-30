(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const a of s)if(a.type==="childList")for(const r of a.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&i(r)}).observe(document,{childList:!0,subtree:!0});function t(s){const a={};return s.integrity&&(a.integrity=s.integrity),s.referrerPolicy&&(a.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?a.credentials="include":s.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function i(s){if(s.ep)return;s.ep=!0;const a=t(s);fetch(s.href,a)}})();/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const pd="188",qp=0,uu=1,Yp=2,Va=1,Kp=2,Oa=3,bs=0,Dn=1,Xt=2,ia=0,Wa=1,qc=2,fu=3,hu=4,Jp=5,js=100,Qp=101,jp=102,em=103,tm=104,nm=200,im=201,sm=202,am=203,sh=204,ah=205,rm=206,om=207,cm=208,lm=209,dm=210,um=211,fm=212,hm=213,pm=214,Yc=0,Kc=1,Jc=2,Ya=3,Qc=4,jc=5,el=6,tl=7,rh=0,mm=1,gm=2,zi=0,oh=1,ch=2,lh=3,md=4,dh=5,uh=6,fh=7,hh=300,cs=301,Es=302,Jr=303,Qr=304,Ka=1e3,Oi=1001,nl=1002,Gt=1003,ic=1004,pu=1005,In=1006,_m=1007,ca=1008,Gn=1009,ph=1010,mh=1011,Ja=1012,gd=1013,wi=1014,ii=1015,Mi=1016,_d=1017,vd=1018,la=1020,gh=35902,_h=35899,vh=1021,yh=1022,_i=1023,$i=1026,Ni=1027,xh=1028,yd=1029,Ts=1030,xd=1031,Sd=1033,jr=33776,eo=33777,to=33778,no=33779,il=35840,sl=35841,al=35842,rl=35843,ol=36196,cl=37492,ll=37496,dl=37488,ul=37489,mo=37490,fl=37491,hl=37808,pl=37809,ml=37810,gl=37811,_l=37812,vl=37813,yl=37814,xl=37815,Sl=37816,wl=37817,Ml=37818,bl=37819,El=37820,Tl=37821,Al=36492,Rl=36494,Pl=36495,Cl=36283,Il=36284,go=36285,kl=36286,vm=3200,Ll=0,ym=1,is="",on="srgb",_o="srgb-linear",vo="linear",St="srgb",sc=7680,xm=519,Sm=512,wm=513,Mm=514,Sh=515,bm=516,Em=517,wh=518,Mh=519,bh=35044,mu="300 es",ri=2e3,Qa=2001;function Tm(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function yo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Am(){const n=yo("canvas");return n.style.display="block",n}const gu={};function xo(...n){const e="THREE."+n.shift();console.log(e,...n)}function Eh(n){const e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Je(...n){n=Eh(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function mt(...n){n=Eh(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function oi(...n){const e=n.join(" ");e in gu||(gu[e]=!0,Je(...n))}function Rm(n,e,t){return new Promise(function(i,s){function a(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:i()}}setTimeout(a,t)})}const Pm={[Yc]:Yc,[Jc]:el,[Qc]:Qc,[Ya]:jc,[Kc]:Kc,[el]:Jc,[tl]:tl,[jc]:Ya};class Ds{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const s=i[e];if(s!==void 0){const a=s.indexOf(t);a!==-1&&s.splice(a,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const s=i.slice(0);for(let a=0,r=s.length;a<r;a++)s[a].call(this,e);e.target=null}}}const pn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ac=Math.PI/180,Dl=180/Math.PI;function Ns(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(pn[n&255]+pn[n>>8&255]+pn[n>>16&255]+pn[n>>24&255]+"-"+pn[e&255]+pn[e>>8&255]+"-"+pn[e>>16&15|64]+pn[e>>24&255]+"-"+pn[t&63|128]+pn[t>>8&255]+"-"+pn[t>>16&255]+pn[t>>24&255]+pn[i&255]+pn[i>>8&255]+pn[i>>16&255]+pn[i>>24&255]).toLowerCase()}function ot(n,e,t){return Math.max(e,Math.min(t,n))}function Cm(n,e){return(n%e+e)%e}function rc(n,e,t){return(1-t)*n+t*e}function Nl(n){return Math.pow(2,Math.floor(Math.log2(n)))}function Ho(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Th(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;const t=Ho(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function Ah(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;const t=Ho(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}class Te{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ot(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(ot(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),s=Math.sin(t),a=this.x-e.x,r=this.y-e.y;return this.x=a*i-r*s+e.x,this.y=a*s+r*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ya{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,a,r,o){let c=i[s+0],l=i[s+1],d=i[s+2],f=i[s+3],u=a[r+0],h=a[r+1],_=a[r+2],y=a[r+3];if(f!==y||c!==u||l!==h||d!==_){let m=c*u+l*h+d*_+f*y;m<0&&(u=-u,h=-h,_=-_,y=-y,m=-m);let p=1-o;if(m<.9995){const v=Math.acos(m),b=Math.sin(v);p=Math.sin(p*v)/b,o=Math.sin(o*v)/b,c=c*p+u*o,l=l*p+h*o,d=d*p+_*o,f=f*p+y*o}else{c=c*p+u*o,l=l*p+h*o,d=d*p+_*o,f=f*p+y*o;const v=1/Math.sqrt(c*c+l*l+d*d+f*f);c*=v,l*=v,d*=v,f*=v}}e[t]=c,e[t+1]=l,e[t+2]=d,e[t+3]=f}static multiplyQuaternionsFlat(e,t,i,s,a,r){const o=i[s],c=i[s+1],l=i[s+2],d=i[s+3],f=a[r],u=a[r+1],h=a[r+2],_=a[r+3];return e[t]=o*_+d*f+c*h-l*u,e[t+1]=c*_+d*u+l*f-o*h,e[t+2]=l*_+d*h+o*u-c*f,e[t+3]=d*_-o*f-c*u-l*h,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,s=e._y,a=e._z,r=e._order,o=Math.cos,c=Math.sin,l=o(i/2),d=o(s/2),f=o(a/2),u=c(i/2),h=c(s/2),_=c(a/2);switch(r){case"XYZ":this._x=u*d*f+l*h*_,this._y=l*h*f-u*d*_,this._z=l*d*_+u*h*f,this._w=l*d*f-u*h*_;break;case"YXZ":this._x=u*d*f+l*h*_,this._y=l*h*f-u*d*_,this._z=l*d*_-u*h*f,this._w=l*d*f+u*h*_;break;case"ZXY":this._x=u*d*f-l*h*_,this._y=l*h*f+u*d*_,this._z=l*d*_+u*h*f,this._w=l*d*f-u*h*_;break;case"ZYX":this._x=u*d*f-l*h*_,this._y=l*h*f+u*d*_,this._z=l*d*_-u*h*f,this._w=l*d*f+u*h*_;break;case"YZX":this._x=u*d*f+l*h*_,this._y=l*h*f+u*d*_,this._z=l*d*_-u*h*f,this._w=l*d*f-u*h*_;break;case"XZY":this._x=u*d*f-l*h*_,this._y=l*h*f-u*d*_,this._z=l*d*_+u*h*f,this._w=l*d*f+u*h*_;break;default:Je("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],s=t[4],a=t[8],r=t[1],o=t[5],c=t[9],l=t[2],d=t[6],f=t[10],u=i+o+f;if(u>0){const h=.5/Math.sqrt(u+1);this._w=.25/h,this._x=(d-c)*h,this._y=(a-l)*h,this._z=(r-s)*h}else if(i>o&&i>f){const h=2*Math.sqrt(1+i-o-f);this._w=(d-c)/h,this._x=.25*h,this._y=(s+r)/h,this._z=(a+l)/h}else if(o>f){const h=2*Math.sqrt(1+o-i-f);this._w=(a-l)/h,this._x=(s+r)/h,this._y=.25*h,this._z=(c+d)/h}else{const h=2*Math.sqrt(1+f-i-o);this._w=(r-s)/h,this._x=(a+l)/h,this._y=(c+d)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ot(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,s=e._y,a=e._z,r=e._w,o=t._x,c=t._y,l=t._z,d=t._w;return this._x=i*d+r*o+s*l-a*c,this._y=s*d+r*c+a*o-i*l,this._z=a*d+r*l+i*c-s*o,this._w=r*d-i*o-s*c-a*l,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,a=e._z,r=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,a=-a,r=-r,o=-o);let c=1-t;if(o<.9995){const l=Math.acos(o),d=Math.sin(l);c=Math.sin(c*l)/d,t=Math.sin(t*l)/d,this._x=this._x*c+i*t,this._y=this._y*c+s*t,this._z=this._z*c+a*t,this._w=this._w*c+r*t,this._onChangeCallback()}else this._x=this._x*c+i*t,this._y=this._y*c+s*t,this._z=this._z*c+a*t,this._w=this._w*c+r*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class O{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(_u.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(_u.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,s=this.z,a=e.elements;return this.x=a[0]*t+a[3]*i+a[6]*s,this.y=a[1]*t+a[4]*i+a[7]*s,this.z=a[2]*t+a[5]*i+a[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,a=e.elements,r=1/(a[3]*t+a[7]*i+a[11]*s+a[15]);return this.x=(a[0]*t+a[4]*i+a[8]*s+a[12])*r,this.y=(a[1]*t+a[5]*i+a[9]*s+a[13])*r,this.z=(a[2]*t+a[6]*i+a[10]*s+a[14])*r,this}applyQuaternion(e){const t=this.x,i=this.y,s=this.z,a=e.x,r=e.y,o=e.z,c=e.w,l=2*(r*s-o*i),d=2*(o*t-a*s),f=2*(a*i-r*t);return this.x=t+c*l+r*f-o*d,this.y=i+c*d+o*l-a*f,this.z=s+c*f+a*d-r*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,s=this.z,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s,this.y=a[1]*t+a[5]*i+a[9]*s,this.z=a[2]*t+a[6]*i+a[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this.z=ot(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this.z=ot(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ot(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,s=e.y,a=e.z,r=t.x,o=t.y,c=t.z;return this.x=s*c-a*o,this.y=a*r-i*c,this.z=i*o-s*r,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return oc.copy(this).projectOnVector(e),this.sub(oc)}reflect(e){return this.sub(oc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(ot(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const oc=new O,_u=new ya;class tt{static{this.prototype.isMatrix3=!0}constructor(e,t,i,s,a,r,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,a,r,o,c,l)}set(e,t,i,s,a,r,o,c,l){const d=this.elements;return d[0]=e,d[1]=s,d[2]=o,d[3]=t,d[4]=a,d[5]=c,d[6]=i,d[7]=r,d[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,a=this.elements,r=i[0],o=i[3],c=i[6],l=i[1],d=i[4],f=i[7],u=i[2],h=i[5],_=i[8],y=s[0],m=s[3],p=s[6],v=s[1],b=s[4],w=s[7],P=s[2],S=s[5],g=s[8];return a[0]=r*y+o*v+c*P,a[3]=r*m+o*b+c*S,a[6]=r*p+o*w+c*g,a[1]=l*y+d*v+f*P,a[4]=l*m+d*b+f*S,a[7]=l*p+d*w+f*g,a[2]=u*y+h*v+_*P,a[5]=u*m+h*b+_*S,a[8]=u*p+h*w+_*g,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],s=e[2],a=e[3],r=e[4],o=e[5],c=e[6],l=e[7],d=e[8];return t*r*d-t*o*l-i*a*d+i*o*c+s*a*l-s*r*c}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],a=e[3],r=e[4],o=e[5],c=e[6],l=e[7],d=e[8],f=d*r-o*l,u=o*c-d*a,h=l*a-r*c,_=t*f+i*u+s*h;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const y=1/_;return e[0]=f*y,e[1]=(s*l-d*i)*y,e[2]=(o*i-s*r)*y,e[3]=u*y,e[4]=(d*t-s*c)*y,e[5]=(s*a-o*t)*y,e[6]=h*y,e[7]=(i*c-l*t)*y,e[8]=(r*t-i*a)*y,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,a,r,o){const c=Math.cos(a),l=Math.sin(a);return this.set(i*c,i*l,-i*(c*r+l*o)+r+e,-s*l,s*c,-s*(-l*r+c*o)+o+t,0,0,1),this}scale(e,t){return oi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(cc.makeScale(e,t)),this}rotate(e){return oi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(cc.makeRotation(-e)),this}translate(e,t){return oi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(cc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const cc=new tt,vu=new tt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),yu=new tt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Im(){const n={enabled:!0,workingColorSpace:_o,spaces:{},convert:function(s,a,r){return this.enabled===!1||a===r||!a||!r||(this.spaces[a].transfer===St&&(s.r=Hi(s.r),s.g=Hi(s.g),s.b=Hi(s.b)),this.spaces[a].primaries!==this.spaces[r].primaries&&(s.applyMatrix3(this.spaces[a].toXYZ),s.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===St&&(s.r=sa(s.r),s.g=sa(s.g),s.b=sa(s.b))),s},workingToColorSpace:function(s,a){return this.convert(s,this.workingColorSpace,a)},colorSpaceToWorking:function(s,a){return this.convert(s,a,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===is?vo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,a=this.workingColorSpace){return s.fromArray(this.spaces[a].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,a,r){return s.copy(this.spaces[r].fromXYZ).multiply(this.spaces[a].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[_o]:{primaries:e,whitePoint:i,transfer:vo,toXYZ:vu,fromXYZ:yu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:on},outputColorSpaceConfig:{drawingBufferColorSpace:on}},[on]:{primaries:e,whitePoint:i,transfer:St,toXYZ:vu,fromXYZ:yu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:on}}}),n}const ft=Im();function Hi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function sa(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Os;class km{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Os===void 0&&(Os=yo("canvas")),Os.width=e.width,Os.height=e.height;const s=Os.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Os}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=yo("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const s=i.getImageData(0,0,e.width,e.height),a=s.data;for(let r=0;r<a.length;r++)a[r]=Hi(a[r]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Hi(t[i]/255)*255):t[i]=Hi(t[i]);return{data:t,width:e.width,height:e.height}}else return Je("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Lm=0;class wd{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Lm++}),this.uuid=Ns(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let a;if(Array.isArray(s)){a=[];for(let r=0,o=s.length;r<o;r++)s[r].isDataTexture?a.push(lc(s[r].image)):a.push(lc(s[r]))}else a=lc(s);i.url=a}return t||(e.images[this.uuid]=i),i}}function lc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?km.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Je("Texture: Unable to serialize Texture."),{})}let Dm=0;const dc=new O;class cn extends Ds{constructor(e=cn.DEFAULT_IMAGE,t=cn.DEFAULT_MAPPING,i=Oi,s=Oi,a=In,r=ca,o=_i,c=Gn,l=cn.DEFAULT_ANISOTROPY,d=is){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Dm++}),this.uuid=Ns(),this.name="",this.source=new wd(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=a,this.minFilter=r,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Te(0,0),this.repeat=new Te(1,1),this.center=new Te(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new tt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(dc).x}get height(){return this.source.getSize(dc).y}get depth(){return this.source.getSize(dc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){Je(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Je(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==hh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ka:e.x=e.x-Math.floor(e.x);break;case Oi:e.x=e.x<0?0:1;break;case nl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ka:e.y=e.y-Math.floor(e.y);break;case Oi:e.y=e.y<0?0:1;break;case nl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}cn.DEFAULT_IMAGE=null;cn.DEFAULT_MAPPING=hh;cn.DEFAULT_ANISOTROPY=1;class Ot{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,a=this.w,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s+r[12]*a,this.y=r[1]*t+r[5]*i+r[9]*s+r[13]*a,this.z=r[2]*t+r[6]*i+r[10]*s+r[14]*a,this.w=r[3]*t+r[7]*i+r[11]*s+r[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){const t=ot(e.w,-1,1);this.w=2*Math.acos(t);const i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,s,a;const c=e.elements,l=c[0],d=c[4],f=c[8],u=c[1],h=c[5],_=c[9],y=c[2],m=c[6],p=c[10];if(Math.abs(d-u)<.01&&Math.abs(f-y)<.01&&Math.abs(_-m)<.01){if(Math.abs(d+u)<.1&&Math.abs(f+y)<.1&&Math.abs(_+m)<.1&&Math.abs(l+h+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const b=(l+1)/2,w=(h+1)/2,P=(p+1)/2,S=(d+u)/4,g=(f+y)/4,T=(_+m)/4;return b>w&&b>P?b<.01?(i=0,s=.707106781,a=.707106781):(i=Math.sqrt(b),s=S/i,a=g/i):w>P?w<.01?(i=.707106781,s=0,a=.707106781):(s=Math.sqrt(w),i=S/s,a=T/s):P<.01?(i=.707106781,s=.707106781,a=0):(a=Math.sqrt(P),i=g/a,s=T/a),this.set(i,s,a,t),this}let v=Math.sqrt((m-_)*(m-_)+(f-y)*(f-y)+(u-d)*(u-d));return Math.abs(v)<.001&&(v=1),this.x=(m-_)/v,this.y=(f-y)/v,this.z=(u-d)/v,this.w=Math.acos((l+h+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this.z=ot(this.z,e.z,t.z),this.w=ot(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this.z=ot(this.z,e,t),this.w=ot(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ot(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Nm extends Ds{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:In,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Ot(0,0,e,t),this.scissorTest=!1,this.viewport=new Ot(0,0,e,t),this.textures=[];const s=i.count;for(let a=0;a<s;a++)this.textures[a]=new cn({width:e,height:t,depth:i.depth}),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:In,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let a=0,r=this.textures.length;a<r;a++){const o=this.textures[a],c=o.images?o.images[0]:o.image;c.width=e,c.height=t,c.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=c.depth>1)}const s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new wd(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class yi extends Nm{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class Rh extends cn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Gt,this.minFilter=Gt,this.wrapR=Oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Um extends cn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Gt,this.minFilter=Gt,this.wrapR=Oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}class Lt{static{this.prototype.isMatrix4=!0}constructor(e,t,i,s,a,r,o,c,l,d,f,u,h,_,y,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,a,r,o,c,l,d,f,u,h,_,y,m)}set(e,t,i,s,a,r,o,c,l,d,f,u,h,_,y,m){const p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=a,p[5]=r,p[9]=o,p[13]=c,p[2]=l,p[6]=d,p[10]=f,p[14]=u,p[3]=h,p[7]=_,p[11]=y,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Lt().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,i=e.elements,s=1/Fs.setFromMatrixColumn(e,0).length(),a=1/Fs.setFromMatrixColumn(e,1).length(),r=1/Fs.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*a,t[5]=i[5]*a,t[6]=i[6]*a,t[7]=0,t[8]=i[8]*r,t[9]=i[9]*r,t[10]=i[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,s=e.y,a=e.z,r=Math.cos(i),o=Math.sin(i),c=Math.cos(s),l=Math.sin(s),d=Math.cos(a),f=Math.sin(a);if(e.order==="XYZ"){const u=r*d,h=r*f,_=o*d,y=o*f;t[0]=c*d,t[4]=-c*f,t[8]=l,t[1]=h+_*l,t[5]=u-y*l,t[9]=-o*c,t[2]=y-u*l,t[6]=_+h*l,t[10]=r*c}else if(e.order==="YXZ"){const u=c*d,h=c*f,_=l*d,y=l*f;t[0]=u+y*o,t[4]=_*o-h,t[8]=r*l,t[1]=r*f,t[5]=r*d,t[9]=-o,t[2]=h*o-_,t[6]=y+u*o,t[10]=r*c}else if(e.order==="ZXY"){const u=c*d,h=c*f,_=l*d,y=l*f;t[0]=u-y*o,t[4]=-r*f,t[8]=_+h*o,t[1]=h+_*o,t[5]=r*d,t[9]=y-u*o,t[2]=-r*l,t[6]=o,t[10]=r*c}else if(e.order==="ZYX"){const u=r*d,h=r*f,_=o*d,y=o*f;t[0]=c*d,t[4]=_*l-h,t[8]=u*l+y,t[1]=c*f,t[5]=y*l+u,t[9]=h*l-_,t[2]=-l,t[6]=o*c,t[10]=r*c}else if(e.order==="YZX"){const u=r*c,h=r*l,_=o*c,y=o*l;t[0]=c*d,t[4]=y-u*f,t[8]=_*f+h,t[1]=f,t[5]=r*d,t[9]=-o*d,t[2]=-l*d,t[6]=h*f+_,t[10]=u-y*f}else if(e.order==="XZY"){const u=r*c,h=r*l,_=o*c,y=o*l;t[0]=c*d,t[4]=-f,t[8]=l*d,t[1]=u*f+y,t[5]=r*d,t[9]=h*f-_,t[2]=_*f-h,t[6]=o*d,t[10]=y*f+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Om,e,Fm)}lookAt(e,t,i){const s=this.elements;return On.subVectors(e,t),On.lengthSq()===0&&(On.z=1),On.normalize(),Ji.crossVectors(i,On),Ji.lengthSq()===0&&(Math.abs(i.z)===1?On.x+=1e-4:On.z+=1e-4,On.normalize(),Ji.crossVectors(i,On)),Ji.normalize(),gr.crossVectors(On,Ji),s[0]=Ji.x,s[4]=gr.x,s[8]=On.x,s[1]=Ji.y,s[5]=gr.y,s[9]=On.y,s[2]=Ji.z,s[6]=gr.z,s[10]=On.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,a=this.elements,r=i[0],o=i[4],c=i[8],l=i[12],d=i[1],f=i[5],u=i[9],h=i[13],_=i[2],y=i[6],m=i[10],p=i[14],v=i[3],b=i[7],w=i[11],P=i[15],S=s[0],g=s[4],T=s[8],R=s[12],M=s[1],k=s[5],L=s[9],D=s[13],G=s[2],U=s[6],V=s[10],H=s[14],J=s[3],Y=s[7],ee=s[11],de=s[15];return a[0]=r*S+o*M+c*G+l*J,a[4]=r*g+o*k+c*U+l*Y,a[8]=r*T+o*L+c*V+l*ee,a[12]=r*R+o*D+c*H+l*de,a[1]=d*S+f*M+u*G+h*J,a[5]=d*g+f*k+u*U+h*Y,a[9]=d*T+f*L+u*V+h*ee,a[13]=d*R+f*D+u*H+h*de,a[2]=_*S+y*M+m*G+p*J,a[6]=_*g+y*k+m*U+p*Y,a[10]=_*T+y*L+m*V+p*ee,a[14]=_*R+y*D+m*H+p*de,a[3]=v*S+b*M+w*G+P*J,a[7]=v*g+b*k+w*U+P*Y,a[11]=v*T+b*L+w*V+P*ee,a[15]=v*R+b*D+w*H+P*de,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],s=e[8],a=e[12],r=e[1],o=e[5],c=e[9],l=e[13],d=e[2],f=e[6],u=e[10],h=e[14],_=e[3],y=e[7],m=e[11],p=e[15],v=c*h-l*u,b=o*h-l*f,w=o*u-c*f,P=r*h-l*d,S=r*u-c*d,g=r*f-o*d;return t*(y*v-m*b+p*w)-i*(_*v-m*P+p*S)+s*(_*b-y*P+p*g)-a*(_*w-y*S+m*g)}determinantAffine(){const e=this.elements,t=e[0],i=e[4],s=e[8],a=e[1],r=e[5],o=e[9],c=e[2],l=e[6],d=e[10];return t*(r*d-o*l)-i*(a*d-o*c)+s*(a*l-r*c)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],a=e[3],r=e[4],o=e[5],c=e[6],l=e[7],d=e[8],f=e[9],u=e[10],h=e[11],_=e[12],y=e[13],m=e[14],p=e[15],v=t*o-i*r,b=t*c-s*r,w=t*l-a*r,P=i*c-s*o,S=i*l-a*o,g=s*l-a*c,T=d*y-f*_,R=d*m-u*_,M=d*p-h*_,k=f*m-u*y,L=f*p-h*y,D=u*p-h*m,G=v*D-b*L+w*k+P*M-S*R+g*T;if(G===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const U=1/G;return e[0]=(o*D-c*L+l*k)*U,e[1]=(s*L-i*D-a*k)*U,e[2]=(y*g-m*S+p*P)*U,e[3]=(u*S-f*g-h*P)*U,e[4]=(c*M-r*D-l*R)*U,e[5]=(t*D-s*M+a*R)*U,e[6]=(m*w-_*g-p*b)*U,e[7]=(d*g-u*w+h*b)*U,e[8]=(r*L-o*M+l*T)*U,e[9]=(i*M-t*L-a*T)*U,e[10]=(_*S-y*w+p*v)*U,e[11]=(f*w-d*S-h*v)*U,e[12]=(o*R-r*k-c*T)*U,e[13]=(t*k-i*R+s*T)*U,e[14]=(y*b-_*P-m*v)*U,e[15]=(d*P-f*b+u*v)*U,this}scale(e){const t=this.elements,i=e.x,s=e.y,a=e.z;return t[0]*=i,t[4]*=s,t[8]*=a,t[1]*=i,t[5]*=s,t[9]*=a,t[2]*=i,t[6]*=s,t[10]*=a,t[3]*=i,t[7]*=s,t[11]*=a,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),s=Math.sin(t),a=1-i,r=e.x,o=e.y,c=e.z,l=a*r,d=a*o;return this.set(l*r+i,l*o-s*c,l*c+s*o,0,l*o+s*c,d*o+i,d*c-s*r,0,l*c-s*o,d*c+s*r,a*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,a,r){return this.set(1,i,a,0,e,1,r,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){const s=this.elements,a=t._x,r=t._y,o=t._z,c=t._w,l=a+a,d=r+r,f=o+o,u=a*l,h=a*d,_=a*f,y=r*d,m=r*f,p=o*f,v=c*l,b=c*d,w=c*f,P=i.x,S=i.y,g=i.z;return s[0]=(1-(y+p))*P,s[1]=(h+w)*P,s[2]=(_-b)*P,s[3]=0,s[4]=(h-w)*S,s[5]=(1-(u+p))*S,s[6]=(m+v)*S,s[7]=0,s[8]=(_+b)*g,s[9]=(m-v)*g,s[10]=(1-(u+y))*g,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){const s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];const a=this.determinantAffine();if(a===0)return i.set(1,1,1),t.identity(),this;let r=Fs.set(s[0],s[1],s[2]).length();const o=Fs.set(s[4],s[5],s[6]).length(),c=Fs.set(s[8],s[9],s[10]).length();a<0&&(r=-r),Qn.copy(this);const l=1/r,d=1/o,f=1/c;return Qn.elements[0]*=l,Qn.elements[1]*=l,Qn.elements[2]*=l,Qn.elements[4]*=d,Qn.elements[5]*=d,Qn.elements[6]*=d,Qn.elements[8]*=f,Qn.elements[9]*=f,Qn.elements[10]*=f,t.setFromRotationMatrix(Qn),i.x=r,i.y=o,i.z=c,this}makePerspective(e,t,i,s,a,r,o=ri,c=!1){const l=this.elements,d=2*a/(t-e),f=2*a/(i-s),u=(t+e)/(t-e),h=(i+s)/(i-s);let _,y;if(c)_=a/(r-a),y=r*a/(r-a);else if(o===ri)_=-(r+a)/(r-a),y=-2*r*a/(r-a);else if(o===Qa)_=-r/(r-a),y=-r*a/(r-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=d,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=f,l[9]=h,l[13]=0,l[2]=0,l[6]=0,l[10]=_,l[14]=y,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,a,r,o=ri,c=!1){const l=this.elements,d=2/(t-e),f=2/(i-s),u=-(t+e)/(t-e),h=-(i+s)/(i-s);let _,y;if(c)_=1/(r-a),y=r/(r-a);else if(o===ri)_=-2/(r-a),y=-(r+a)/(r-a);else if(o===Qa)_=-1/(r-a),y=-a/(r-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=d,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=f,l[9]=0,l[13]=h,l[2]=0,l[6]=0,l[10]=_,l[14]=y,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const Fs=new O,Qn=new Lt,Om=new O(0,0,0),Fm=new O(1,1,1),Ji=new O,gr=new O,On=new O,xu=new Lt,Su=new ya;class ls{constructor(e=0,t=0,i=0,s=ls.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const s=e.elements,a=s[0],r=s[4],o=s[8],c=s[1],l=s[5],d=s[9],f=s[2],u=s[6],h=s[10];switch(t){case"XYZ":this._y=Math.asin(ot(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,h),this._z=Math.atan2(-r,a)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ot(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,h),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,a),this._z=0);break;case"ZXY":this._x=Math.asin(ot(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,h),this._z=Math.atan2(-r,l)):(this._y=0,this._z=Math.atan2(c,a));break;case"ZYX":this._y=Math.asin(-ot(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,h),this._z=Math.atan2(c,a)):(this._x=0,this._z=Math.atan2(-r,l));break;case"YZX":this._z=Math.asin(ot(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-d,l),this._y=Math.atan2(-f,a)):(this._x=0,this._y=Math.atan2(o,h));break;case"XZY":this._z=Math.asin(-ot(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-d,h),this._y=0);break;default:Je("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return xu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(xu,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Su.setFromEuler(this),this.setFromQuaternion(Su,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ls.DEFAULT_ORDER="XYZ";class Md{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Bm=0;const wu=new O,Bs=new ya,Ri=new Lt,_r=new O,Ra=new O,zm=new O,Hm=new ya,Mu=new O(1,0,0),bu=new O(0,1,0),Eu=new O(0,0,1),Tu={type:"added"},Gm={type:"removed"},zs={type:"childadded",child:null},uc={type:"childremoved",child:null};let fc=!0,hc=!0;class Nn extends Ds{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Bm++}),this.uuid=Ns(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Nn.DEFAULT_UP.clone();const e=new O,t=new ls,i=new ya,s=new O(1,1,1);function a(){i.setFromEuler(t,!1)}function r(){t.setFromQuaternion(i,void 0,!1)}t._onChange(a),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Lt},normalMatrix:{value:new tt}}),this.matrix=new Lt,this.matrixWorld=new Lt,this.matrixAutoUpdate=fc,this.matrixWorldAutoUpdate=hc,this.matrixWorldNeedsUpdate=!1,this.layers=new Md,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Bs.setFromAxisAngle(e,t),this.quaternion.multiply(Bs),this}rotateOnWorldAxis(e,t){return Bs.setFromAxisAngle(e,t),this.quaternion.premultiply(Bs),this}rotateX(e){return this.rotateOnAxis(Mu,e)}rotateY(e){return this.rotateOnAxis(bu,e)}rotateZ(e){return this.rotateOnAxis(Eu,e)}translateOnAxis(e,t){return wu.copy(e).applyQuaternion(this.quaternion),this.position.add(wu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Mu,e)}translateY(e){return this.translateOnAxis(bu,e)}translateZ(e){return this.translateOnAxis(Eu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ri.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?_r.copy(e):_r.set(e,t,i);const s=this.parent;this.updateWorldMatrix(!0,!1),Ra.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ri.lookAt(Ra,_r,this.up):Ri.lookAt(_r,Ra,this.up),this.quaternion.setFromRotationMatrix(Ri),s&&(Ri.extractRotation(s.matrixWorld),Bs.setFromRotationMatrix(Ri),this.quaternion.premultiply(Bs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(mt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Tu),zs.child=e,this.dispatchEvent(zs),zs.child=null):mt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Gm),uc.child=e,this.dispatchEvent(uc),uc.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ri.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ri.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ri),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Tu),zs.child=e,this.dispatchEvent(zs),zs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){const r=this.children[i].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const s=this.children;for(let a=0,r=s.length;a<r;a++)s[a].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ra,e,zm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ra,Hm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,i=e.y,s=e.z,a=this.matrix.elements;a[12]+=t-a[0]*t-a[4]*i-a[8]*s,a[13]+=i-a[1]*t-a[5]*i-a[9]*s,a[14]+=s-a[2]*t-a[6]*i-a[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){const a=this.children;for(let r=0,o=a.length;r<o;r++)a[r].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function a(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=a(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,d=c.length;l<d;l++){const f=c[l];a(e.shapes,f)}else a(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(a(e.materials,this.material[c]));s.material=o}else s.material=a(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];s.animations.push(a(e.animations,c))}}if(t){const o=r(e.geometries),c=r(e.materials),l=r(e.textures),d=r(e.images),f=r(e.shapes),u=r(e.skeletons),h=r(e.animations),_=r(e.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),d.length>0&&(i.images=d),f.length>0&&(i.shapes=f),u.length>0&&(i.skeletons=u),h.length>0&&(i.animations=h),_.length>0&&(i.nodes=_)}return i.object=s,i;function r(o){const c=[];for(const l in o){const d=o[l];delete d.metadata,c.push(d)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return oi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),fc}static set DEFAULT_MATRIX_AUTO_UPDATE(e){oi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),fc=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return oi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),hc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){oi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),hc=e}}Nn.DEFAULT_UP=new O(0,1,0);class Oe extends Nn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Vm={type:"move"};class pc{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Oe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Oe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Oe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,a=null,r=null;const o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){r=!0;for(const y of e.hand.values()){const m=t.getJointPose(y,i),p=this._getHandJoint(l,y);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const d=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],u=d.position.distanceTo(f.position),h=.02,_=.005;l.inputState.pinching&&u>h+_?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&u<=h-_&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,i),a!==null&&(c.matrix.fromArray(a.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,a.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(a.linearVelocity)):c.hasLinearVelocity=!1,a.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(a.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&a!==null&&(s=a),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Vm)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=a!==null),l!==null&&(l.visible=r!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new Oe;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const Ph={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},jn={h:0,s:0,l:0},ps={h:0,s:0,l:0};function mc(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class et{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=on){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ft.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=ft.workingColorSpace){return this.r=e,this.g=t,this.b=i,ft.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=ft.workingColorSpace){if(e=Cm(e,1),t=ot(t,0,1),i=ot(i,0,1),t===0)this.r=this.g=this.b=i;else{const a=i<=.5?i*(1+t):i+t-i*t,r=2*i-a;this.r=mc(r,a,e+1/3),this.g=mc(r,a,e),this.b=mc(r,a,e-1/3)}return ft.colorSpaceToWorking(this,s),this}setStyle(e,t=on){function i(a){a!==void 0&&parseFloat(a)<1&&Je("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let a;const r=s[1],o=s[2];switch(r){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(100,parseFloat(a[1]))/100,Math.min(100,parseFloat(a[2]))/100,Math.min(100,parseFloat(a[3]))/100,t);break;case"hsl":case"hsla":if(a=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:Je("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const a=s[1],r=a.length;if(r===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(r===6)return this.setHex(parseInt(a,16),t);Je("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=on){const i=Ph[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Je("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Hi(e.r),this.g=Hi(e.g),this.b=Hi(e.b),this}copyLinearToSRGB(e){return this.r=sa(e.r),this.g=sa(e.g),this.b=sa(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=on){return ft.workingToColorSpace(mn.copy(this),e),Math.round(ot(mn.r*255,0,255))*65536+Math.round(ot(mn.g*255,0,255))*256+Math.round(ot(mn.b*255,0,255))}getHexString(e=on){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ft.workingColorSpace){ft.workingToColorSpace(mn.copy(this),t);const i=mn.r,s=mn.g,a=mn.b,r=Math.max(i,s,a),o=Math.min(i,s,a);let c,l;const d=(o+r)/2;if(o===r)c=0,l=0;else{const f=r-o;switch(l=d<=.5?f/(r+o):f/(2-r-o),r){case i:c=(s-a)/f+(s<a?6:0);break;case s:c=(a-i)/f+2;break;case a:c=(i-s)/f+4;break}c/=6}return e.h=c,e.s=l,e.l=d,e}getRGB(e,t=ft.workingColorSpace){return ft.workingToColorSpace(mn.copy(this),t),e.r=mn.r,e.g=mn.g,e.b=mn.b,e}getStyle(e=on){ft.workingToColorSpace(mn.copy(this),e);const t=mn.r,i=mn.g,s=mn.b;return e!==on?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(jn),this.setHSL(jn.h+e,jn.s+t,jn.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(jn),e.getHSL(ps),jn.s===0&&(jn.h=ps.h),ps.s===0&&(ps.h=jn.h);const i=rc(jn.h,ps.h,t),s=rc(jn.s,ps.s,t),a=rc(jn.l,ps.l,t);return this.setHSL(i,s,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,s=this.b,a=e.elements;return this.r=a[0]*t+a[3]*i+a[6]*s,this.g=a[1]*t+a[4]*i+a[7]*s,this.b=a[2]*t+a[5]*i+a[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const mn=new et;et.NAMES=Ph;class cr{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new et(e),this.near=t,this.far=i}clone(){return new cr(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class lr extends Nn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ls,this.environmentIntensity=1,this.environmentRotation=new ls,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const ei=new O,Pi=new O,gc=new O,Ci=new O,Hs=new O,Gs=new O,Au=new O,_c=new O,vc=new O,yc=new O,xc=new Ot,Sc=new Ot,wc=new Ot;class Ui{constructor(e=new O,t=new O,i=new O){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),ei.subVectors(e,t),s.cross(ei);const a=s.lengthSq();return a>0?s.multiplyScalar(1/Math.sqrt(a)):s.set(0,0,0)}static getBarycoord(e,t,i,s,a){ei.subVectors(s,t),Pi.subVectors(i,t),gc.subVectors(e,t);const r=ei.dot(ei),o=ei.dot(Pi),c=ei.dot(gc),l=Pi.dot(Pi),d=Pi.dot(gc),f=r*l-o*o;if(f===0)return a.set(0,0,0),null;const u=1/f,h=(l*c-o*d)*u,_=(r*d-o*c)*u;return a.set(1-h-_,_,h)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Ci)===null?!1:Ci.x>=0&&Ci.y>=0&&Ci.x+Ci.y<=1}static getInterpolation(e,t,i,s,a,r,o,c){return this.getBarycoord(e,t,i,s,Ci)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(a,Ci.x),c.addScaledVector(r,Ci.y),c.addScaledVector(o,Ci.z),c)}static getInterpolatedAttribute(e,t,i,s,a,r){return xc.setScalar(0),Sc.setScalar(0),wc.setScalar(0),xc.fromBufferAttribute(e,t),Sc.fromBufferAttribute(e,i),wc.fromBufferAttribute(e,s),r.setScalar(0),r.addScaledVector(xc,a.x),r.addScaledVector(Sc,a.y),r.addScaledVector(wc,a.z),r}static isFrontFacing(e,t,i,s){return ei.subVectors(i,t),Pi.subVectors(e,t),ei.cross(Pi).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ei.subVectors(this.c,this.b),Pi.subVectors(this.a,this.b),ei.cross(Pi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Ui.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Ui.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,a){return Ui.getInterpolation(e,this.a,this.b,this.c,t,i,s,a)}containsPoint(e){return Ui.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Ui.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,s=this.b,a=this.c;let r,o;Hs.subVectors(s,i),Gs.subVectors(a,i),_c.subVectors(e,i);const c=Hs.dot(_c),l=Gs.dot(_c);if(c<=0&&l<=0)return t.copy(i);vc.subVectors(e,s);const d=Hs.dot(vc),f=Gs.dot(vc);if(d>=0&&f<=d)return t.copy(s);const u=c*f-d*l;if(u<=0&&c>=0&&d<=0&&c-d>0)return r=c/(c-d),t.copy(i).addScaledVector(Hs,r);yc.subVectors(e,a);const h=Hs.dot(yc),_=Gs.dot(yc);if(_>=0&&h<=_)return t.copy(a);const y=h*l-c*_;if(y<=0&&l>=0&&_<=0)return o=l/(l-_),t.copy(i).addScaledVector(Gs,o);const m=d*_-h*f;if(m<=0&&f-d>=0&&h-_>=0)return Au.subVectors(a,s),o=(f-d)/(f-d+(h-_)),t.copy(s).addScaledVector(Au,o);const p=1/(m+y+u);return r=y*p,o=u*p,t.copy(i).addScaledVector(Hs,r).addScaledVector(Gs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class dr{constructor(e=new O(1/0,1/0,1/0),t=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(ti.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(ti.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=ti.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const a=i.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let r=0,o=a.count;r<o;r++)e.isMesh===!0?e.getVertexPosition(r,ti):ti.fromBufferAttribute(a,r),ti.applyMatrix4(e.matrixWorld),this.expandByPoint(ti);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),vr.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),vr.copy(i.boundingBox)),vr.applyMatrix4(e.matrixWorld),this.union(vr)}const s=e.children;for(let a=0,r=s.length;a<r;a++)this.expandByObject(s[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,ti),ti.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Pa),yr.subVectors(this.max,Pa),Vs.subVectors(e.a,Pa),Ws.subVectors(e.b,Pa),Zs.subVectors(e.c,Pa),!Mc(Wm,Vs,Ws,Zs,yr)))return!1;Qi.subVectors(Ws,Vs),ji.subVectors(Zs,Ws),ms.subVectors(Vs,Zs);let t=[0,-Qi.z,Qi.y,0,-ji.z,ji.y,0,-ms.z,ms.y,Qi.z,0,-Qi.x,ji.z,0,-ji.x,ms.z,0,-ms.x,-Qi.y,Qi.x,0,-ji.y,ji.x,0,-ms.y,ms.x,0];return Mc(t,Vs,Ws,Zs,yr)?(xr.crossVectors(Qi,ji),t=[xr.x,xr.y,xr.z],Mc(t,Vs,Ws,Zs,yr)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ti).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ti).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ii[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ii[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ii[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ii[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ii[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ii[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ii[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ii[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ii),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Ii=[new O,new O,new O,new O,new O,new O,new O,new O],ti=new O,vr=new dr,Vs=new O,Ws=new O,Zs=new O,Qi=new O,ji=new O,ms=new O,Pa=new O,yr=new O,xr=new O,gs=new O,Wm=[1,0,0,0,1,0,0,0,1];function Mc(n,e,t,i,s){for(let a=0,r=n.length-3;a<=r;a+=3){gs.fromArray(n,a);const o=s.x*Math.abs(gs.x)+s.y*Math.abs(gs.y)+s.z*Math.abs(gs.z),c=e.dot(gs),l=t.dot(gs),d=i.dot(gs);if(Math.max(-Math.max(c,l,d),Math.min(c,l,d))>o)return!1}return!0}const Kt=new O,Sr=new Te;let Zm=0;class os extends Ds{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Zm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=bh,this.updateRanges=[],this.gpuType=ii,this.version=0,this._normalizationScale=e!==void 0?Ho(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,a=this.itemSize;s<a;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Sr.fromBufferAttribute(this,t),Sr.applyMatrix3(e),this.setXY(t,Sr.x,Sr.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix3(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix4(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Kt.fromBufferAttribute(this,t),Kt.applyNormalMatrix(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Kt.fromBufferAttribute(this,t),Kt.transformDirection(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,a){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),a=this._normalize(a)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Th(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):Ah(e,this.array)}}class Ch extends os{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class Ih extends os{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class _t extends os{constructor(e,t,i){super(new Float32Array(e),t,i)}}const $m=new dr,Ca=new O,bc=new O;class bd{constructor(e=new O,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):$m.setFromPoints(e).getCenter(i);let s=0;for(let a=0,r=e.length;a<r;a++)s=Math.max(s,i.distanceToSquared(e[a]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ca.subVectors(e,this.center);const t=Ca.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Ca,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(bc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ca.copy(e.center).add(bc)),this.expandByPoint(Ca.copy(e.center).sub(bc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let Xm=0;const Wn=new Lt,Ec=new Nn,$s=new O,Fn=new dr,Ia=new dr,fi=new O,wr=new O,Mr=new O;class vn extends Ds{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Xm++}),this.uuid=Ns(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Tm(e)?Ih:Ch)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const a=new tt().getNormalMatrix(e);i.applyNormalMatrix(a),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Wn.makeRotationFromQuaternion(e),this.applyMatrix4(Wn),this}rotateX(e){return Wn.makeRotationX(e),this.applyMatrix4(Wn),this}rotateY(e){return Wn.makeRotationY(e),this.applyMatrix4(Wn),this}rotateZ(e){return Wn.makeRotationZ(e),this.applyMatrix4(Wn),this}translate(e,t,i){return Wn.makeTranslation(e,t,i),this.applyMatrix4(Wn),this}scale(e,t,i){return Wn.makeScale(e,t,i),this.applyMatrix4(Wn),this}lookAt(e){return Ec.lookAt(e),Ec.updateMatrix(),this.applyMatrix4(Ec.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter($s).negate(),this.translate($s.x,$s.y,$s.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let s=0,a=e.length;s<a;s++){const r=e[s];i.push(r.x,r.y,r.z||0)}this.setAttribute("position",new _t(i,3))}else{const i=Math.min(e.length,t.count);for(let s=0;s<i;s++){const a=e[s];t.setXYZ(s,a.x,a.y,a.z||0)}e.length>t.count&&Je("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new dr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){mt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){const a=t[i];Fn.setFromBufferAttribute(a),this.morphTargetsRelative?(wr.addVectors(this.boundingBox.min,Fn.min),Mr.addVectors(this.boundingBox.max,Fn.max),this.boundingBox.expandByPoint(wr),this.boundingBox.expandByPoint(Mr)):(this.boundingBox.expandByPoint(Fn.min),this.boundingBox.expandByPoint(Fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&mt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new bd);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){mt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(e){const i=this.boundingSphere.center;if(Fn.setFromBufferAttribute(e),t)for(let a=0,r=t.length;a<r;a++){const o=t[a];Ia.setFromBufferAttribute(o),this.morphTargetsRelative?(wr.addVectors(Fn.min,Ia.min),Mr.addVectors(Fn.max,Ia.max),Fn.expandByPoint(wr),Fn.expandByPoint(Mr)):(Fn.expandByPoint(Ia.min),Fn.expandByPoint(Ia.max))}Fn.getCenter(i);let s=0;for(let a=0,r=e.count;a<r;a++)fi.fromBufferAttribute(e,a),s=Math.max(s,i.distanceToSquared(fi));if(t)for(let a=0,r=t.length;a<r;a++){const o=t[a],c=this.morphTargetsRelative;for(let l=0,d=o.count;l<d;l++)fi.fromBufferAttribute(o,l),c&&($s.fromBufferAttribute(e,l),fi.add($s)),s=Math.max(s,i.distanceToSquared(fi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&mt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){mt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,s=t.normal,a=t.uv;let r=this.getAttribute("tangent");(r===void 0||r.count!==i.count)&&(r=new os(new Float32Array(4*i.count),4),this.setAttribute("tangent",r));const o=[],c=[],l=new Uint8Array(i.count);for(let R=0;R<i.count;R++)o[R]=new O,c[R]=new O;const d=new O,f=new O,u=new O,h=new Te,_=new Te,y=new Te,m=new O,p=new O;function v(R,M,k){l[R]=l[M]=l[k]=1,d.fromBufferAttribute(i,R),f.fromBufferAttribute(i,M),u.fromBufferAttribute(i,k),h.fromBufferAttribute(a,R),_.fromBufferAttribute(a,M),y.fromBufferAttribute(a,k),f.sub(d),u.sub(d),_.sub(h),y.sub(h);const L=1/(_.x*y.y-y.x*_.y);isFinite(L)&&(m.copy(f).multiplyScalar(y.y).addScaledVector(u,-_.y).multiplyScalar(L),p.copy(u).multiplyScalar(_.x).addScaledVector(f,-y.x).multiplyScalar(L),o[R].add(m),o[M].add(m),o[k].add(m),c[R].add(p),c[M].add(p),c[k].add(p))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let R=0,M=b.length;R<M;++R){const k=b[R],L=k.start,D=k.count;for(let G=L,U=Math.min(e.count,L+D);G<U;G+=3)v(e.getX(G+0),e.getX(G+1),e.getX(G+2))}const w=new O,P=new O,S=new O,g=new O;function T(R){S.fromBufferAttribute(s,R),g.copy(S);const M=o[R];w.copy(M),w.sub(S.multiplyScalar(S.dot(M))).normalize(),w.lengthSq()===0&&(Math.abs(g.x)<.9?w.set(1,0,0):w.set(0,1,0),w.crossVectors(g,w).normalize()),P.crossVectors(g,M);const L=P.dot(c[R])<0?-1:1;r.setXYZW(R,w.x,w.y,w.z,L)}for(let R=0,M=i.count;R<M;++R)l[R]&&T(R);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new os(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let u=0,h=i.count;u<h;u++)i.setXYZ(u,0,0,0);const s=new O,a=new O,r=new O,o=new O,c=new O,l=new O,d=new O,f=new O;if(e)for(let u=0,h=e.count;u<h;u+=3){const _=e.getX(u+0),y=e.getX(u+1),m=e.getX(u+2);s.fromBufferAttribute(t,_),a.fromBufferAttribute(t,y),r.fromBufferAttribute(t,m),d.subVectors(r,a),f.subVectors(s,a),d.cross(f),o.fromBufferAttribute(i,_),c.fromBufferAttribute(i,y),l.fromBufferAttribute(i,m),o.add(d),c.add(d),l.add(d),i.setXYZ(_,o.x,o.y,o.z),i.setXYZ(y,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let u=0,h=t.count;u<h;u+=3)s.fromBufferAttribute(t,u+0),a.fromBufferAttribute(t,u+1),r.fromBufferAttribute(t,u+2),d.subVectors(r,a),f.subVectors(s,a),d.cross(f),i.setXYZ(u+0,d.x,d.y,d.z),i.setXYZ(u+1,d.x,d.y,d.z),i.setXYZ(u+2,d.x,d.y,d.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)fi.fromBufferAttribute(e,t),fi.normalize(),e.setXYZ(t,fi.x,fi.y,fi.z)}toNonIndexed(){function e(o,c){const l=o.array,d=o.itemSize,f=o.normalized,u=new l.constructor(c.length*d);let h=0,_=0;for(let y=0,m=c.length;y<m;y++){o.isInterleavedBufferAttribute?h=c[y]*o.data.stride+o.offset:h=c[y]*d;for(let p=0;p<d;p++)u[_++]=l[h++]}return new os(u,d,f)}if(this.index===null)return Je("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new vn,i=this.index.array,s=this.attributes;for(const o in s){const c=s[o],l=e(c,i);t.setAttribute(o,l)}const a=this.morphAttributes;for(const o in a){const c=[],l=a[o];for(let d=0,f=l.length;d<f;d++){const u=l[d],h=e(u,i);c.push(h)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let o=0,c=r.length;o<c;o++){const l=r[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const c in i){const l=i[c];e.data.attributes[c]=l.toJSON(e.data)}const s={};let a=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],d=[];for(let f=0,u=l.length;f<u;f++){const h=l[f];d.push(h.toJSON(e.data))}d.length>0&&(s[c]=d,a=!0)}a&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const s=e.attributes;for(const l in s){const d=s[l];this.setAttribute(l,d.clone(t))}const a=e.morphAttributes;for(const l in a){const d=[],f=a[l];for(let u=0,h=f.length;u<h;u++)d.push(f[u].clone(t));this.morphAttributes[l]=d}this.morphTargetsRelative=e.morphTargetsRelative;const r=e.groups;for(let l=0,d=r.length;l<d;l++){const f=r[l];this.addGroup(f.start,f.count,f.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class qm{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=bh,this.updateRanges=[],this.version=0,this.uuid=Ns()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,a=this.stride;s<a;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=Ru(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);const i=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=Ru(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}}function Ru(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=Ns()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}const Sn=new O;class So{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s,this._normalizationScale=e!==void 0?Ho(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Sn.fromBufferAttribute(this,t),Sn.applyMatrix4(e),this.setXYZ(t,Sn.x,Sn.y,Sn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Sn.fromBufferAttribute(this,t),Sn.applyNormalMatrix(e),this.setXYZ(t,Sn.x,Sn.y,Sn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Sn.fromBufferAttribute(this,t),Sn.transformDirection(e),this.setXYZ(t,Sn.x,Sn.y,Sn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,a){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),a=this._normalize(a)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=a,this}clone(e){if(e===void 0){xo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[s+a])}return new os(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new So(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){xo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[s+a])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Th(e,this.data.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):Ah(e,this.data.array)}}const Tc=new O,Ym=new O,Km=new tt;class Di{constructor(e=new O(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const s=Tc.subVectors(i,t).cross(Ym.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){const s=e.delta(Tc),a=this.normal.dot(s);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/a;return i===!0&&(r<0||r>1)?null:t.copy(e.start).addScaledVector(s,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||Km.getNormalMatrix(e),s=this.coplanarPoint(Tc).applyMatrix4(e),a=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let Jm=0;class xa extends Ds{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Jm++}),this.uuid=Ns(),this.name="",this.type="Material",this.blending=Wa,this.side=bs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=sh,this.blendDst=ah,this.blendEquation=js,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new et(0,0,0),this.blendAlpha=0,this.depthFunc=Ya,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=xm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=sc,this.stencilZFail=sc,this.stencilZPass=sc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){Je(`Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Je(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(a){const r=[];for(const o in a){const c=a[o];delete c.metadata,r.push(c)}return r}if(t){const a=s(e.textures),r=s(e.images);a.length>0&&(i.textures=a),r.length>0&&(i.images=r)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new et().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Di().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Te().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Te().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const s=t.length;i=new Array(s);for(let a=0;a!==s;++a)i[a]=t[a].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class kh extends xa{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new et(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Xs;const ka=new O,qs=new O,Ys=new O,Ks=new Te,La=new Te,Lh=new Lt,br=new O,Da=new O,Er=new O,Pu=new Te,Ac=new Te,Cu=new Te;class Dh extends Nn{constructor(e=new kh){if(super(),this.isSprite=!0,this.type="Sprite",Xs===void 0){Xs=new vn;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new qm(t,5);Xs.setIndex([0,1,2,0,2,3]),Xs.setAttribute("position",new So(i,3,0,!1)),Xs.setAttribute("uv",new So(i,2,3,!1))}this.geometry=Xs,this.material=e,this.center=new Te(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&mt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),qs.setFromMatrixScale(this.matrixWorld),Lh.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ys.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&qs.multiplyScalar(-Ys.z);const i=this.material.rotation;let s,a;i!==0&&(a=Math.cos(i),s=Math.sin(i));const r=this.center;Tr(br.set(-.5,-.5,0),Ys,r,qs,s,a),Tr(Da.set(.5,-.5,0),Ys,r,qs,s,a),Tr(Er.set(.5,.5,0),Ys,r,qs,s,a),Pu.set(0,0),Ac.set(1,0),Cu.set(1,1);let o=e.ray.intersectTriangle(br,Da,Er,!1,ka);if(o===null&&(Tr(Da.set(-.5,.5,0),Ys,r,qs,s,a),Ac.set(0,1),o=e.ray.intersectTriangle(br,Er,Da,!1,ka),o===null))return;const c=e.ray.origin.distanceTo(ka);c<e.near||c>e.far||t.push({distance:c,point:ka.clone(),uv:Ui.getInterpolation(ka,br,Da,Er,Pu,Ac,Cu,new Te),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){const t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}}function Tr(n,e,t,i,s,a){Ks.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(La.x=a*Ks.x-s*Ks.y,La.y=s*Ks.x+a*Ks.y):La.copy(Ks),n.copy(e),n.x+=La.x,n.y+=La.y,n.applyMatrix4(Lh)}const ki=new O,Rc=new O,Ar=new O,Rr=new O;class Nh{constructor(e=new O,t=new O(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ki)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=ki.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ki.copy(this.origin).addScaledVector(this.direction,t),ki.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Rc.copy(e).add(t).multiplyScalar(.5),Ar.copy(t).sub(e).normalize(),Rr.copy(this.origin).sub(Rc);const a=e.distanceTo(t)*.5,r=-this.direction.dot(Ar),o=Rr.dot(this.direction),c=-Rr.dot(Ar),l=Rr.lengthSq(),d=Math.abs(1-r*r);let f,u,h,_;if(d>0)if(f=r*c-o,u=r*o-c,_=a*d,f>=0)if(u>=-_)if(u<=_){const y=1/d;f*=y,u*=y,h=f*(f+r*u+2*o)+u*(r*f+u+2*c)+l}else u=a,f=Math.max(0,-(r*u+o)),h=-f*f+u*(u+2*c)+l;else u=-a,f=Math.max(0,-(r*u+o)),h=-f*f+u*(u+2*c)+l;else u<=-_?(f=Math.max(0,-(-r*a+o)),u=f>0?-a:Math.min(Math.max(-a,-c),a),h=-f*f+u*(u+2*c)+l):u<=_?(f=0,u=Math.min(Math.max(-a,-c),a),h=u*(u+2*c)+l):(f=Math.max(0,-(r*a+o)),u=f>0?a:Math.min(Math.max(-a,-c),a),h=-f*f+u*(u+2*c)+l);else u=r>0?-a:a,f=Math.max(0,-(r*u+o)),h=-f*f+u*(u+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Rc).addScaledVector(Ar,u),h}intersectSphere(e,t){if(e.radius<0)return null;ki.subVectors(e.center,this.origin);const i=ki.dot(this.direction),s=ki.dot(ki)-i*i,a=e.radius*e.radius;if(s>a)return null;const r=Math.sqrt(a-s),o=i-r,c=i+r;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,a,r,o,c;const l=1/this.direction.x,d=1/this.direction.y,f=1/this.direction.z,u=this.origin;return l>=0?(i=(e.min.x-u.x)*l,s=(e.max.x-u.x)*l):(i=(e.max.x-u.x)*l,s=(e.min.x-u.x)*l),d>=0?(a=(e.min.y-u.y)*d,r=(e.max.y-u.y)*d):(a=(e.max.y-u.y)*d,r=(e.min.y-u.y)*d),i>r||a>s||((a>i||isNaN(i))&&(i=a),(r<s||isNaN(s))&&(s=r),f>=0?(o=(e.min.z-u.z)*f,c=(e.max.z-u.z)*f):(o=(e.max.z-u.z)*f,c=(e.min.z-u.z)*f),i>c||o>s)||((o>i||i!==i)&&(i=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,ki)!==null}intersectTriangle(e,t,i,s,a){const r=this.origin,o=this.direction,c=o.x,l=o.y,d=o.z,f=e.x-r.x,u=e.y-r.y,h=e.z-r.z,_=t.x-r.x,y=t.y-r.y,m=t.z-r.z,p=i.x-r.x,v=i.y-r.y,b=i.z-r.z,w=Math.abs(c),P=Math.abs(l),S=Math.abs(d);let g,T,R,M,k,L,D,G,U,V,H,J;if(w>=P&&w>=S?(R=c,L=f,U=_,J=p,c>=0?(g=l,T=d,M=u,k=h,D=y,G=m,V=v,H=b):(g=d,T=l,M=h,k=u,D=m,G=y,V=b,H=v)):P>=S?(R=l,L=u,U=y,J=v,l>=0?(g=d,T=c,M=h,k=f,D=m,G=_,V=b,H=p):(g=c,T=d,M=f,k=h,D=_,G=m,V=p,H=b)):(R=d,L=h,U=m,J=b,d>=0?(g=c,T=l,M=f,k=u,D=_,G=y,V=p,H=v):(g=l,T=c,M=u,k=f,D=y,G=_,V=v,H=p)),R===0)return null;const Y=g/R,ee=T/R,de=1/R,Ee=M-Y*L,je=k-ee*L,j=D-Y*U,ge=G-ee*U,Se=V-Y*J,Le=H-ee*J,he=Se*ge-Le*j,We=Ee*Le-je*Se,Nt=j*je-ge*Ee;if(s){if(he<0||We<0||Nt<0)return null}else if((he<0||We<0||Nt<0)&&(he>0||We>0||Nt>0))return null;const De=he+We+Nt;if(De===0)return null;const ht=de*(he*L+We*U+Nt*J);return(De>0?ht<0:ht>0)?null:this.at(ht/De,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class qt extends xa{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new et(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ls,this.combine=rh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Iu=new Lt,_s=new Nh,Pr=new bd,ku=new O,Cr=new O,Ir=new O,kr=new O,Lu=new O,Du=new O,Nu=new O,Lr=new Te,Dr=new Te,Nr=new Te,Pc=new Ot,Ur=new Ot,Uu=new O,Or=new O;class x extends Nn{constructor(e=new vn,t=new qt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){const o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){const s=this.geometry,a=s.attributes[e],r=s.morphAttributes[e],o=s.morphTargetsRelative;i.fromBufferAttribute(a,t);const c=this.morphTargetInfluences;if(r&&c){Ur.setScalar(0);for(let l=0,d=r.length;l<d;l++){const f=c[l];f!==0&&(Pc.fromBufferAttribute(r[l],t),o?Ur.addScaledVector(Pc,f):Ur.addScaledVector(Pc.sub(i),f))}i.add(Ur)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,s=this.material,a=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Pr.copy(i.boundingSphere),Pr.applyMatrix4(a),_s.copy(e.ray).recast(e.near),!(Pr.containsPoint(_s.origin)===!1&&(_s.intersectSphere(Pr,ku)===null||_s.origin.distanceToSquared(ku)>(e.far-e.near)**2))&&(Iu.copy(a).invert(),_s.copy(e.ray).applyMatrix4(Iu),!(i.boundingBox!==null&&_s.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,_s)))}_computeIntersections(e,t,i){let s;const a=this.geometry,r=this.material,o=a.index,c=a.attributes.position,l=a.attributes.uv,d=a.attributes.uv1,f=a.attributes.normal,u=a.groups,h=a.drawRange;if(o!==null)if(Array.isArray(r))for(let _=0,y=u.length;_<y;_++){const m=u[_],p=r[m.materialIndex],v=Math.max(m.start,h.start),b=Math.min(o.count,Math.min(m.start+m.count,h.start+h.count));for(let w=v,P=b;w<P;w+=3){const S=o.getX(w),g=o.getX(w+1),T=o.getX(w+2);s=Fr(this,p,e,i,l,d,f,S,g,T),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const _=Math.max(0,h.start),y=Math.min(o.count,h.start+h.count);for(let m=_,p=y;m<p;m+=3){const v=o.getX(m),b=o.getX(m+1),w=o.getX(m+2);s=Fr(this,r,e,i,l,d,f,v,b,w),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(r))for(let _=0,y=u.length;_<y;_++){const m=u[_],p=r[m.materialIndex],v=Math.max(m.start,h.start),b=Math.min(c.count,Math.min(m.start+m.count,h.start+h.count));for(let w=v,P=b;w<P;w+=3){const S=w,g=w+1,T=w+2;s=Fr(this,p,e,i,l,d,f,S,g,T),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const _=Math.max(0,h.start),y=Math.min(c.count,h.start+h.count);for(let m=_,p=y;m<p;m+=3){const v=m,b=m+1,w=m+2;s=Fr(this,r,e,i,l,d,f,v,b,w),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}}function Qm(n,e,t,i,s,a,r,o){let c;if(e.side===Dn?c=i.intersectTriangle(r,a,s,!0,o):c=i.intersectTriangle(s,a,r,e.side===bs,o),c===null)return null;Or.copy(o),Or.applyMatrix4(n.matrixWorld);const l=t.ray.origin.distanceTo(Or);return l<t.near||l>t.far?null:{distance:l,point:Or.clone(),object:n}}function Fr(n,e,t,i,s,a,r,o,c,l){n.getVertexAttribute("position",o,Cr),n.getVertexAttribute("position",c,Ir),n.getVertexAttribute("position",l,kr);const d=Qm(n,e,t,i,Cr,Ir,kr,Uu);if(d){const f=new O;Ui.getBarycoord(Uu,Cr,Ir,kr,f),s&&(n.getVertexAttribute("uv",o,Lr),n.getVertexAttribute("uv",c,Dr),n.getVertexAttribute("uv",l,Nr),d.uv=new Te().addScaledVector(Lr,f.x).addScaledVector(Dr,f.y).addScaledVector(Nr,f.z)),a&&(n.getVertexAttribute("uv1",o,Lr),n.getVertexAttribute("uv1",c,Dr),n.getVertexAttribute("uv1",l,Nr),d.uv1=new Te().addScaledVector(Lr,f.x).addScaledVector(Dr,f.y).addScaledVector(Nr,f.z)),r&&(n.getVertexAttribute("normal",o,Lu),n.getVertexAttribute("normal",c,Du),n.getVertexAttribute("normal",l,Nu),d.normal=new O().addScaledVector(Lu,f.x).addScaledVector(Du,f.y).addScaledVector(Nu,f.z),d.normal.dot(i.direction)>0&&d.normal.multiplyScalar(-1));const u={a:o,b:c,c:l,normal:new O,materialIndex:0};Ui.getNormal(Cr,Ir,kr,u.normal),d.face=u,d.barycoord=f}return d}class jm extends cn{constructor(e=null,t=1,i=1,s,a,r,o,c,l=Gt,d=Gt,f,u){super(null,r,o,c,l,d,s,a,f,u),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const vs=new bd,e0=new Te(.5,.5),Br=new O;class ja{constructor(e=new Di,t=new Di,i=new Di,s=new Di,a=new Di,r=new Di){this.planes=[e,t,i,s,a,r]}set(e,t,i,s,a,r){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(a),o[5].copy(r),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=ri,i=!1){const s=this.planes,a=e.elements,r=a[0],o=a[1],c=a[2],l=a[3],d=a[4],f=a[5],u=a[6],h=a[7],_=a[8],y=a[9],m=a[10],p=a[11],v=a[12],b=a[13],w=a[14],P=a[15];if(s[0].setComponents(l-r,h-d,p-_,P-v).normalize(),s[1].setComponents(l+r,h+d,p+_,P+v).normalize(),s[2].setComponents(l+o,h+f,p+y,P+b).normalize(),s[3].setComponents(l-o,h-f,p-y,P-b).normalize(),i)s[4].setComponents(c,u,m,w).normalize(),s[5].setComponents(l-c,h-u,p-m,P-w).normalize();else if(s[4].setComponents(l-c,h-u,p-m,P-w).normalize(),t===ri)s[5].setComponents(l+c,h+u,p+m,P+w).normalize();else if(t===Qa)s[5].setComponents(c,u,m,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),vs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),vs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(vs)}intersectsSprite(e){vs.center.set(0,0,0);const t=e0.distanceTo(e.center);return vs.radius=.7071067811865476+t,vs.applyMatrix4(e.matrixWorld),this.intersectsSphere(vs)}intersectsSphere(e){const t=this.planes,i=e.center,s=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const s=t[i];if(Br.x=s.normal.x>0?e.max.x:e.min.x,Br.y=s.normal.y>0?e.max.y:e.min.y,Br.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Br)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Ou=new Lt;class Ed{constructor(){this.coordinateSystem=ri,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){const a=t[s];Ou.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),i[s]===void 0&&(i[s]=new ja),i[s].setFromProjectionMatrix(Ou,a.coordinateSystem,a.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new ja),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new Ed().copy(this)}}class Uh extends cn{constructor(e=[],t=cs,i,s,a,r,o,c,l,d){super(e,t,i,s,a,r,o,c,l,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Sa extends cn{constructor(e,t,i,s,a,r,o,c,l){super(e,t,i,s,a,r,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class da extends cn{constructor(e,t,i=wi,s,a,r,o=Gt,c=Gt,l,d=$i,f=1){if(d!==$i&&d!==Ni)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:e,height:t,depth:f};super(u,s,a,r,o,c,d,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new wd(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class Oh extends da{constructor(e,t=wi,i=cs,s,a,r=Gt,o=Gt,c,l=$i){const d={width:e,height:e,depth:1},f=[d,d,d,d,d,d];super(e,e,t,i,s,a,r,o,c,l),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Fh extends cn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class q extends vn{constructor(e=1,t=1,i=1,s=1,a=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:a,depthSegments:r};const o=this;s=Math.floor(s),a=Math.floor(a),r=Math.floor(r);const c=[],l=[],d=[],f=[];let u=0,h=0;_("z","y","x",-1,-1,i,t,e,r,a,0),_("z","y","x",1,-1,i,t,-e,r,a,1),_("x","z","y",1,1,e,i,t,s,r,2),_("x","z","y",1,-1,e,i,-t,s,r,3),_("x","y","z",1,-1,e,t,i,s,a,4),_("x","y","z",-1,-1,e,t,-i,s,a,5),this.setIndex(c),this.setAttribute("position",new _t(l,3)),this.setAttribute("normal",new _t(d,3)),this.setAttribute("uv",new _t(f,2));function _(y,m,p,v,b,w,P,S,g,T,R){const M=w/g,k=P/T,L=w/2,D=P/2,G=S/2,U=g+1,V=T+1;let H=0,J=0;const Y=new O;for(let ee=0;ee<V;ee++){const de=ee*k-D;for(let Ee=0;Ee<U;Ee++){const je=Ee*M-L;Y[y]=je*v,Y[m]=de*b,Y[p]=G,l.push(Y.x,Y.y,Y.z),Y[y]=0,Y[m]=0,Y[p]=S>0?1:-1,d.push(Y.x,Y.y,Y.z),f.push(Ee/g),f.push(1-ee/T),H+=1}}for(let ee=0;ee<T;ee++)for(let de=0;de<g;de++){const Ee=u+de+U*ee,je=u+de+U*(ee+1),j=u+(de+1)+U*(ee+1),ge=u+(de+1)+U*ee;c.push(Ee,je,ge),c.push(je,j,ge),J+=6}o.addGroup(h,J,R),h+=J,u+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new q(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class si extends vn{constructor(e=1,t=1,i=4,s=8,a=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:s,heightSegments:a},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),a=Math.max(1,Math.floor(a));const r=[],o=[],c=[],l=[],d=t/2,f=Math.PI/2*e,u=t,h=2*f+u,_=i*2+a,y=s+1,m=new O,p=new O;for(let v=0;v<=_;v++){let b=0,w=0,P=0,S=0;if(v<=i){const R=v/i,M=R*Math.PI/2;w=-d-e*Math.cos(M),P=e*Math.sin(M),S=-e*Math.cos(M),b=R*f}else if(v<=i+a){const R=(v-i)/a;w=-d+R*t,P=e,S=0,b=f+R*u}else{const R=(v-i-a)/i,M=R*Math.PI/2;w=d+e*Math.sin(M),P=e*Math.cos(M),S=e*Math.sin(M),b=f+u+R*f}const g=Math.max(0,Math.min(1,b/h));let T=0;v===0?T=-.5/s:v===_&&(T=.5/s);for(let R=0;R<=s;R++){const M=R/s,k=M*Math.PI*2,L=Math.sin(k),D=Math.cos(k);p.x=-P*D,p.y=w,p.z=P*L,o.push(p.x,p.y,p.z),m.set(-P*D,S,P*L),m.normalize(),c.push(m.x,m.y,m.z),l.push(M+T,g)}if(v>0){const R=(v-1)*y;for(let M=0;M<s;M++){const k=R+M,L=R+M+1,D=v*y+M,G=v*y+M+1;r.push(k,L,D),r.push(L,G,D)}}}this.setIndex(r),this.setAttribute("position",new _t(o,3)),this.setAttribute("normal",new _t(c,3)),this.setAttribute("uv",new _t(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new si(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class Go extends vn{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);const a=[],r=[],o=[],c=[],l=new O,d=new Te;r.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let f=0,u=3;f<=t;f++,u+=3){const h=i+f/t*s;l.x=e*Math.cos(h),l.y=e*Math.sin(h),r.push(l.x,l.y,l.z),o.push(0,0,1),d.x=(r[u]/e+1)/2,d.y=(r[u+1]/e+1)/2,c.push(d.x,d.y)}for(let f=1;f<=t;f++)a.push(f,f+1,0);this.setIndex(a),this.setAttribute("position",new _t(r,3)),this.setAttribute("normal",new _t(o,3)),this.setAttribute("uv",new _t(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Go(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class re extends vn{constructor(e=1,t=1,i=1,s=32,a=1,r=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:a,openEnded:r,thetaStart:o,thetaLength:c};const l=this;s=Math.floor(s),a=Math.floor(a);const d=[],f=[],u=[],h=[];let _=0;const y=[],m=i/2;let p=0;v(),r===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(d),this.setAttribute("position",new _t(f,3)),this.setAttribute("normal",new _t(u,3)),this.setAttribute("uv",new _t(h,2));function v(){const w=new O,P=new O;let S=0;const g=(t-e)/i;for(let T=0;T<=a;T++){const R=[],M=T/a,k=M*(t-e)+e;for(let L=0;L<=s;L++){const D=L/s,G=D*c+o,U=Math.sin(G),V=Math.cos(G);P.x=k*U,P.y=-M*i+m,P.z=k*V,f.push(P.x,P.y,P.z),w.set(U,g,V).normalize(),u.push(w.x,w.y,w.z),h.push(D,1-M),R.push(_++)}y.push(R)}for(let T=0;T<s;T++)for(let R=0;R<a;R++){const M=y[R][T],k=y[R+1][T],L=y[R+1][T+1],D=y[R][T+1];(e>0||R!==0)&&(d.push(M,k,D),S+=3),(t>0||R!==a-1)&&(d.push(k,L,D),S+=3)}l.addGroup(p,S,0),p+=S}function b(w){const P=_,S=new Te,g=new O;let T=0;const R=w===!0?e:t,M=w===!0?1:-1;for(let L=1;L<=s;L++)f.push(0,m*M,0),u.push(0,M,0),h.push(.5,.5),_++;const k=_;for(let L=0;L<=s;L++){const G=L/s*c+o,U=Math.cos(G),V=Math.sin(G);g.x=R*V,g.y=m*M,g.z=R*U,f.push(g.x,g.y,g.z),u.push(0,M,0),S.x=U*.5+.5,S.y=V*.5*M+.5,h.push(S.x,S.y),_++}for(let L=0;L<s;L++){const D=P+L,G=k+L;w===!0?d.push(G,G+1,D):d.push(G+1,G,D),T+=3}l.addGroup(p,T,w===!0?1:2),p+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new re(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Vn extends re{constructor(e=1,t=1,i=32,s=1,a=!1,r=0,o=Math.PI*2){super(0,e,t,i,s,a,r,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:a,thetaStart:r,thetaLength:o}}static fromJSON(e){return new Vn(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Vo extends vn{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};const a=[],r=[];o(s),l(i),d(),this.setAttribute("position",new _t(a,3)),this.setAttribute("normal",new _t(a.slice(),3)),this.setAttribute("uv",new _t(r,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){const b=new O,w=new O,P=new O;for(let S=0;S<t.length;S+=3)h(t[S+0],b),h(t[S+1],w),h(t[S+2],P),c(b,w,P,v)}function c(v,b,w,P){const S=P+1,g=[];for(let T=0;T<=S;T++){g[T]=[];const R=v.clone().lerp(w,T/S),M=b.clone().lerp(w,T/S),k=S-T;for(let L=0;L<=k;L++)L===0&&T===S?g[T][L]=R:g[T][L]=R.clone().lerp(M,L/k)}for(let T=0;T<S;T++)for(let R=0;R<2*(S-T)-1;R++){const M=Math.floor(R/2);R%2===0?(u(g[T][M+1]),u(g[T+1][M]),u(g[T][M])):(u(g[T][M+1]),u(g[T+1][M+1]),u(g[T+1][M]))}}function l(v){const b=new O;for(let w=0;w<a.length;w+=3)b.x=a[w+0],b.y=a[w+1],b.z=a[w+2],b.normalize().multiplyScalar(v),a[w+0]=b.x,a[w+1]=b.y,a[w+2]=b.z}function d(){const v=new O;for(let b=0;b<a.length;b+=3){v.x=a[b+0],v.y=a[b+1],v.z=a[b+2];const w=m(v)/2/Math.PI+.5,P=p(v)/Math.PI+.5;r.push(w,1-P)}_(),f()}function f(){for(let v=0;v<r.length;v+=6){const b=r[v+0],w=r[v+2],P=r[v+4],S=Math.max(b,w,P),g=Math.min(b,w,P);S>.9&&g<.1&&(b<.2&&(r[v+0]+=1),w<.2&&(r[v+2]+=1),P<.2&&(r[v+4]+=1))}}function u(v){a.push(v.x,v.y,v.z)}function h(v,b){const w=v*3;b.x=e[w+0],b.y=e[w+1],b.z=e[w+2]}function _(){const v=new O,b=new O,w=new O,P=new O,S=new Te,g=new Te,T=new Te;for(let R=0,M=0;R<a.length;R+=9,M+=6){v.set(a[R+0],a[R+1],a[R+2]),b.set(a[R+3],a[R+4],a[R+5]),w.set(a[R+6],a[R+7],a[R+8]),S.set(r[M+0],r[M+1]),g.set(r[M+2],r[M+3]),T.set(r[M+4],r[M+5]),P.copy(v).add(b).add(w).divideScalar(3);const k=m(P);y(S,M+0,v,k),y(g,M+2,b,k),y(T,M+4,w,k)}}function y(v,b,w,P){P<0&&v.x===1&&(r[b]=v.x-1),w.x===0&&w.z===0&&(r[b]=P/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function p(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Vo(e.vertices,e.indices,e.radius,e.detail)}}class Wo extends Vo{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,s=1/i,a=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],r=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(a,r,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Wo(e.radius,e.detail)}}class Yi{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Je("Curve: .getPoint() not implemented.")}getPointAt(e,t){const i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let i,s=this.getPoint(0),a=0;t.push(0);for(let r=1;r<=e;r++)i=this.getPoint(r/e),a+=i.distanceTo(s),t.push(a),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const i=this.getLengths();let s=0;const a=i.length;let r;t?r=t:r=e*i[a-1];let o=0,c=a-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=i[s]-r,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===r)return s/(a-1);const d=i[s],u=i[s+1]-d,h=(r-d)/u;return(s+h)/(a-1)}getTangent(e,t){let s=e-1e-4,a=e+1e-4;s<0&&(s=0),a>1&&(a=1);const r=this.getPoint(s),o=this.getPoint(a),c=t||(r.isVector2?new Te:new O);return c.copy(o).sub(r).normalize(),c}getTangentAt(e,t){const i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){const i=new O,s=[],a=[],r=[],o=new O,c=new Lt;for(let h=0;h<=e;h++){const _=h/e;s[h]=this.getTangentAt(_,new O)}a[0]=new O,r[0]=new O;let l=Number.MAX_VALUE;const d=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);d<=l&&(l=d,i.set(1,0,0)),f<=l&&(l=f,i.set(0,1,0)),u<=l&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),a[0].crossVectors(s[0],o),r[0].crossVectors(s[0],a[0]);for(let h=1;h<=e;h++){if(a[h]=a[h-1].clone(),r[h]=r[h-1].clone(),o.crossVectors(s[h-1],s[h]),o.length()>Number.EPSILON){o.normalize();const _=Math.acos(ot(s[h-1].dot(s[h]),-1,1));a[h].applyMatrix4(c.makeRotationAxis(o,_))}r[h].crossVectors(s[h],a[h])}if(t===!0){let h=Math.acos(ot(a[0].dot(a[e]),-1,1));h/=e,s[0].dot(o.crossVectors(a[0],a[e]))>0&&(h=-h);for(let _=1;_<=e;_++)a[_].applyMatrix4(c.makeRotationAxis(s[_],h*_)),r[_].crossVectors(s[_],a[_])}return{tangents:s,normals:a,binormals:r}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class Bh extends Yi{constructor(e=0,t=0,i=1,s=1,a=0,r=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=a,this.aEndAngle=r,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new Te){const i=t,s=Math.PI*2;let a=this.aEndAngle-this.aStartAngle;const r=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=s;for(;a>s;)a-=s;a<Number.EPSILON&&(r?a=0:a=s),this.aClockwise===!0&&!r&&(a===s?a=-s:a=a-s);const o=this.aStartAngle+e*a;let c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const d=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=c-this.aX,h=l-this.aY;c=u*d-h*f+this.aX,l=u*f+h*d+this.aY}return i.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class t0 extends Bh{constructor(e,t,i,s,a,r){super(e,t,i,i,s,a,r),this.isArcCurve=!0,this.type="ArcCurve"}}function Td(){let n=0,e=0,t=0,i=0;function s(a,r,o,c){n=a,e=o,t=-3*a+3*r-2*o-c,i=2*a-2*r+o+c}return{initCatmullRom:function(a,r,o,c,l){s(r,o,l*(o-a),l*(c-r))},initNonuniformCatmullRom:function(a,r,o,c,l,d,f){let u=(r-a)/l-(o-a)/(l+d)+(o-r)/d,h=(o-r)/d-(c-r)/(d+f)+(c-o)/f;u*=d,h*=d,s(r,o,u,h)},calc:function(a){const r=a*a,o=r*a;return n+e*a+t*r+i*o}}}const Fu=new O,Bu=new O,Cc=new Td,Ic=new Td,kc=new Td;class zh extends Yi{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new O){const i=t,s=this.points,a=s.length,r=(a-(this.closed?0:1))*e;let o=Math.floor(r),c=r-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/a)+1)*a:c===0&&o===a-1&&(o=a-2,c=1);let l,d;this.closed||o>0?l=s[(o-1)%a]:(Bu.subVectors(s[0],s[1]).add(s[0]),l=Bu);const f=s[o%a],u=s[(o+1)%a];if(this.closed||o+2<a?d=s[(o+2)%a]:(Fu.subVectors(s[a-1],s[a-2]).add(s[a-1]),d=Fu),this.curveType==="centripetal"||this.curveType==="chordal"){const h=this.curveType==="chordal"?.5:.25;let _=Math.pow(l.distanceToSquared(f),h),y=Math.pow(f.distanceToSquared(u),h),m=Math.pow(u.distanceToSquared(d),h);y<1e-4&&(y=1),_<1e-4&&(_=y),m<1e-4&&(m=y),Cc.initNonuniformCatmullRom(l.x,f.x,u.x,d.x,_,y,m),Ic.initNonuniformCatmullRom(l.y,f.y,u.y,d.y,_,y,m),kc.initNonuniformCatmullRom(l.z,f.z,u.z,d.z,_,y,m)}else this.curveType==="catmullrom"&&(Cc.initCatmullRom(l.x,f.x,u.x,d.x,this.tension),Ic.initCatmullRom(l.y,f.y,u.y,d.y,this.tension),kc.initCatmullRom(l.z,f.z,u.z,d.z,this.tension));return i.set(Cc.calc(c),Ic.calc(c),kc.calc(c)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(new O().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function zu(n,e,t,i,s){const a=(i-e)*.5,r=(s-t)*.5,o=n*n,c=n*o;return(2*t-2*i+a+r)*c+(-3*t+3*i-2*a-r)*o+a*n+t}function n0(n,e){const t=1-n;return t*t*e}function i0(n,e){return 2*(1-n)*n*e}function s0(n,e){return n*n*e}function Za(n,e,t,i){return n0(n,e)+i0(n,t)+s0(n,i)}function a0(n,e){const t=1-n;return t*t*t*e}function r0(n,e){const t=1-n;return 3*t*t*n*e}function o0(n,e){return 3*(1-n)*n*n*e}function c0(n,e){return n*n*n*e}function $a(n,e,t,i,s){return a0(n,e)+r0(n,t)+o0(n,i)+c0(n,s)}class l0 extends Yi{constructor(e=new Te,t=new Te,i=new Te,s=new Te){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new Te){const i=t,s=this.v0,a=this.v1,r=this.v2,o=this.v3;return i.set($a(e,s.x,a.x,r.x,o.x),$a(e,s.y,a.y,r.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class d0 extends Yi{constructor(e=new O,t=new O,i=new O,s=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new O){const i=t,s=this.v0,a=this.v1,r=this.v2,o=this.v3;return i.set($a(e,s.x,a.x,r.x,o.x),$a(e,s.y,a.y,r.y,o.y),$a(e,s.z,a.z,r.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class u0 extends Yi{constructor(e=new Te,t=new Te){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Te){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Te){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class f0 extends Yi{constructor(e=new O,t=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new O){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new O){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class h0 extends Yi{constructor(e=new Te,t=new Te,i=new Te){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new Te){const i=t,s=this.v0,a=this.v1,r=this.v2;return i.set(Za(e,s.x,a.x,r.x),Za(e,s.y,a.y,r.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Hh extends Yi{constructor(e=new O,t=new O,i=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new O){const i=t,s=this.v0,a=this.v1,r=this.v2;return i.set(Za(e,s.x,a.x,r.x),Za(e,s.y,a.y,r.y),Za(e,s.z,a.z,r.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class p0 extends Yi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Te){const i=t,s=this.points,a=(s.length-1)*e,r=Math.floor(a),o=a-r,c=s[r===0?r:r-1],l=s[r],d=s[r>s.length-2?s.length-1:r+1],f=s[r>s.length-3?s.length-1:r+2];return i.set(zu(o,c.x,l.x,d.x,f.x),zu(o,c.y,l.y,d.y,f.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(new Te().fromArray(s))}return this}}var m0=Object.freeze({__proto__:null,ArcCurve:t0,CatmullRomCurve3:zh,CubicBezierCurve:l0,CubicBezierCurve3:d0,EllipseCurve:Bh,LineCurve:u0,LineCurve3:f0,QuadraticBezierCurve:h0,QuadraticBezierCurve3:Hh,SplineCurve:p0});class Ad extends Vo{constructor(e=1,t=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Ad(e.radius,e.detail)}}class kt extends vn{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};const a=e/2,r=t/2,o=Math.floor(i),c=Math.floor(s),l=o+1,d=c+1,f=e/o,u=t/c,h=[],_=[],y=[],m=[];for(let p=0;p<d;p++){const v=p*u-r;for(let b=0;b<l;b++){const w=b*f-a;_.push(w,-v,0),y.push(0,0,1),m.push(b/o),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let v=0;v<o;v++){const b=v+l*p,w=v+l*(p+1),P=v+1+l*(p+1),S=v+1+l*p;h.push(b,w,S),h.push(w,P,S)}this.setIndex(h),this.setAttribute("position",new _t(_,3)),this.setAttribute("normal",new _t(y,3)),this.setAttribute("uv",new _t(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new kt(e.width,e.height,e.widthSegments,e.heightSegments)}}class wa extends vn{constructor(e=.5,t=1,i=32,s=1,a=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:a,thetaLength:r},i=Math.max(3,i),s=Math.max(1,s);const o=[],c=[],l=[],d=[];let f=e;const u=(t-e)/s,h=new O,_=new Te;for(let y=0;y<=s;y++){for(let m=0;m<=i;m++){const p=a+m/i*r;h.x=f*Math.cos(p),h.y=f*Math.sin(p),c.push(h.x,h.y,h.z),l.push(0,0,1),_.x=(h.x/t+1)/2,_.y=(h.y/t+1)/2,d.push(_.x,_.y)}f+=u}for(let y=0;y<s;y++){const m=y*(i+1);for(let p=0;p<i;p++){const v=p+m,b=v,w=v+i+1,P=v+i+2,S=v+1;o.push(b,w,S),o.push(w,P,S)}}this.setIndex(o),this.setAttribute("position",new _t(c,3)),this.setAttribute("normal",new _t(l,3)),this.setAttribute("uv",new _t(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new wa(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class be extends vn{constructor(e=1,t=32,i=16,s=0,a=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:a,thetaStart:r,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const c=Math.min(r+o,Math.PI);let l=0;const d=[],f=new O,u=new O,h=[],_=[],y=[],m=[];for(let p=0;p<=i;p++){const v=[],b=p/i,w=r+b*o,P=e*Math.cos(w),S=Math.sqrt(e*e-P*P);let g=0;p===0&&r===0?g=.5/t:p===i&&c===Math.PI&&(g=-.5/t);for(let T=0;T<=t;T++){const R=T/t,M=s+R*a;f.x=-S*Math.cos(M),f.y=P,f.z=S*Math.sin(M),_.push(f.x,f.y,f.z),u.copy(f).normalize(),y.push(u.x,u.y,u.z),m.push(R+g,1-b),v.push(l++)}d.push(v)}for(let p=0;p<i;p++)for(let v=0;v<t;v++){const b=d[p][v+1],w=d[p][v],P=d[p+1][v],S=d[p+1][v+1];(p!==0||r>0)&&h.push(b,w,S),(p!==i-1||c<Math.PI)&&h.push(w,P,S)}this.setIndex(h),this.setAttribute("position",new _t(_,3)),this.setAttribute("normal",new _t(y,3)),this.setAttribute("uv",new _t(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new be(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class _n extends vn{constructor(e=1,t=.4,i=12,s=48,a=Math.PI*2,r=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:a,thetaStart:r,thetaLength:o},i=Math.floor(i),s=Math.floor(s);const c=[],l=[],d=[],f=[],u=new O,h=new O,_=new O;for(let y=0;y<=i;y++){const m=r+y/i*o;for(let p=0;p<=s;p++){const v=p/s*a;h.x=(e+t*Math.cos(m))*Math.cos(v),h.y=(e+t*Math.cos(m))*Math.sin(v),h.z=t*Math.sin(m),l.push(h.x,h.y,h.z),u.x=e*Math.cos(v),u.y=e*Math.sin(v),_.subVectors(h,u).normalize(),d.push(_.x,_.y,_.z),f.push(p/s),f.push(y/i)}}for(let y=1;y<=i;y++)for(let m=1;m<=s;m++){const p=(s+1)*y+m-1,v=(s+1)*(y-1)+m-1,b=(s+1)*(y-1)+m,w=(s+1)*y+m;c.push(p,v,w),c.push(v,b,w)}this.setIndex(c),this.setAttribute("position",new _t(l,3)),this.setAttribute("normal",new _t(d,3)),this.setAttribute("uv",new _t(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new _n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}class Rd extends vn{constructor(e=new Hh(new O(-1,-1,0),new O(-1,1,0),new O(1,1,0)),t=64,i=1,s=8,a=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:a};const r=e.computeFrenetFrames(t,a);this.tangents=r.tangents,this.normals=r.normals,this.binormals=r.binormals;const o=new O,c=new O,l=new Te;let d=new O;const f=[],u=[],h=[],_=[];y(),this.setIndex(_),this.setAttribute("position",new _t(f,3)),this.setAttribute("normal",new _t(u,3)),this.setAttribute("uv",new _t(h,2));function y(){for(let b=0;b<t;b++)m(b);m(a===!1?t:0),v(),p()}function m(b){d=e.getPointAt(b/t,d);const w=r.normals[b],P=r.binormals[b];for(let S=0;S<=s;S++){const g=S/s*Math.PI*2,T=Math.sin(g),R=-Math.cos(g);c.x=R*w.x+T*P.x,c.y=R*w.y+T*P.y,c.z=R*w.z+T*P.z,c.normalize(),u.push(c.x,c.y,c.z),o.x=d.x+i*c.x,o.y=d.y+i*c.y,o.z=d.z+i*c.z,f.push(o.x,o.y,o.z)}}function p(){for(let b=1;b<=t;b++)for(let w=1;w<=s;w++){const P=(s+1)*(b-1)+(w-1),S=(s+1)*b+(w-1),g=(s+1)*b+w,T=(s+1)*(b-1)+w;_.push(P,S,T),_.push(S,g,T)}}function v(){for(let b=0;b<=t;b++)for(let w=0;w<=s;w++)l.x=b/t,l.y=w/s,h.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new Rd(new m0[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}function ua(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const s=n[t][i];if(Hu(s))s.isRenderTargetTexture?(Je("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(Hu(s[0])){const a=[];for(let r=0,o=s.length;r<o;r++)a[r]=s[r].clone();e[t][i]=a}else e[t][i]=s.slice();else e[t][i]=s}}return e}function wn(n){const e={};for(let t=0;t<n.length;t++){const i=ua(n[t]);for(const s in i)e[s]=i[s]}return e}function Hu(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function g0(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Gh(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ft.workingColorSpace}const _0={clone:ua,merge:wn};var v0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,y0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class As extends xa{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=v0,this.fragmentShader=y0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ua(e.uniforms),this.uniformsGroups=g0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const r=this.uniforms[s].value;r&&r.isTexture?t.uniforms[s]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[s]={type:"m4",value:r.toArray()}:t.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const i in e.uniforms){const s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new et().setHex(s.value);break;case"v2":this.uniforms[i].value=new Te().fromArray(s.value);break;case"v3":this.uniforms[i].value=new O().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Ot().fromArray(s.value);break;case"m3":this.uniforms[i].value=new tt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Lt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class x0 extends As{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class He extends xa{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new et(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new et(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ll,this.normalScale=new Te(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ls,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class vt extends He{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Te(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new et(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new et(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new et(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return ot(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return oi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){oi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class S0 extends xa{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=vm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class w0 extends xa{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Pd extends Nn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new et(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class Cd extends Pd{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Nn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new et(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const Lc=new Lt,Gu=new O,Vu=new O;class Vh{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Te(512,512),this.mapType=Gn,this.map=null,this.mapPass=null,this.matrix=new Lt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ja,this._frameExtents=new Te(1,1),this._viewportCount=1,this._viewports=[new Ot(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;Gu.setFromMatrixPosition(e.matrixWorld),t.position.copy(Gu),Vu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Vu),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){Lc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Lc,e.coordinateSystem,e.reversedDepth);const a=this._frameExtents,r=s?s.z/a.x:1,o=s?s.w/a.y:1,c=s?s.x/a.x:0,l=s?s.y/a.y:0;e.coordinateSystem===Qa||e.reversedDepth?t.set(.5*r,0,0,.5*r+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):t.set(.5*r,0,0,.5*r+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),t.multiply(Lc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const zr=new O,Hr=new ya,hi=new O;class Wh extends Nn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Lt,this.projectionMatrix=new Lt,this.projectionMatrixInverse=new Lt,this.coordinateSystem=ri,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(zr,Hr,hi),hi.x===1&&hi.y===1&&hi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(zr,Hr,hi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){const s=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(zr,Hr,hi),hi.x===1&&hi.y===1&&hi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(zr,Hr,hi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}}const es=new O,Wu=new Te,Zu=new Te;class Zn extends Wh{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Dl*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(ac*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Dl*2*Math.atan(Math.tan(ac*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){es.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(es.x,es.y).multiplyScalar(-e/es.z),es.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(es.x,es.y).multiplyScalar(-e/es.z)}getViewSize(e,t){return this.getViewBounds(e,Wu,Zu),t.subVectors(Zu,Wu)}setViewOffset(e,t,i,s,a,r){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(ac*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,a=-.5*s;const r=this.view;if(this.view!==null&&this.view.enabled){const c=r.fullWidth,l=r.fullHeight;a+=r.offsetX*s/c,t-=r.offsetY*i/l,s*=r.width/c,i*=r.height/l}const o=this.filmOffset;o!==0&&(a+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class M0 extends Vh{constructor(){super(new Zn(90,1,.5,500)),this.isPointLightShadow=!0}}class Zo extends Pd{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new M0}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class Zh extends Wh{constructor(e=-1,t=1,i=1,s=-1,a=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=a,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,a,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let a=i-e,r=i+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=l*this.view.offsetX,r=a+l*this.view.width,o-=d*this.view.offsetY,c=o-d*this.view.height}this.projectionMatrix.makeOrthographic(a,r,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class b0 extends Vh{constructor(){super(new Zh(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Id extends Pd{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Nn.DEFAULT_UP),this.updateMatrix(),this.target=new Nn,this.shadow=new b0}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}const Js=-90,Qs=1;class kd extends Nn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Zn(Js,Qs,e,t);s.layers=this.layers,this.add(s);const a=new Zn(Js,Qs,e,t);a.layers=this.layers,this.add(a);const r=new Zn(Js,Qs,e,t);r.layers=this.layers,this.add(r);const o=new Zn(Js,Qs,e,t);o.layers=this.layers,this.add(o);const c=new Zn(Js,Qs,e,t);c.layers=this.layers,this.add(c);const l=new Zn(Js,Qs,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,s,a,r,o,c]=t;for(const l of t)this.remove(l);if(e===ri)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Qa)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[a,r,o,c,l,d]=this.children,f=e.getRenderTarget(),u=e.getActiveCubeFace(),h=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;const y=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(i,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),i.texture.mipmapsAutoUpdate=y,e.setRenderTarget(i,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,d),e.setRenderTarget(f,u,h),e.xr.enabled=_,i.texture.needsPMREMUpdate=!0}}class E0 extends Zn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}const $u=new Lt;class T0{constructor(e,t,i=0,s=1/0){this.ray=new Nh(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new Md,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):mt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return $u.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4($u),this}intersectObject(e,t=!0,i=[]){return Ul(e,this,i,t),i.sort(Xu),i}intersectObjects(e,t=!0,i=[]){for(let s=0,a=e.length;s<a;s++)Ul(e[s],this,i,t);return i.sort(Xu),i}}function Xu(n,e){return n.distance-e.distance}function Ul(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){const a=n.children;for(let r=0,o=a.length;r<o;r++)Ul(a[r],e,t,!0)}}function qu(n,e,t,i){const s=A0(i);switch(t){case vh:return n*e;case xh:return n*e/s.components*s.byteLength;case yd:return n*e/s.components*s.byteLength;case Ts:return n*e*2/s.components*s.byteLength;case xd:return n*e*2/s.components*s.byteLength;case yh:return n*e*3/s.components*s.byteLength;case _i:return n*e*4/s.components*s.byteLength;case Sd:return n*e*4/s.components*s.byteLength;case jr:case eo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case to:case no:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case sl:case rl:return Math.max(n,16)*Math.max(e,8)/4;case il:case al:return Math.max(n,8)*Math.max(e,8)/2;case ol:case cl:case dl:case ul:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ll:case mo:case fl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case hl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case pl:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case ml:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case gl:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case _l:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case vl:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case yl:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case xl:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Sl:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case wl:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Ml:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case bl:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case El:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Tl:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Al:case Rl:case Pl:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Cl:case Il:return Math.ceil(n/4)*Math.ceil(e/4)*8;case go:case kl:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function A0(n){switch(n){case Gn:case ph:return{byteLength:1,components:1};case Ja:case mh:case Mi:return{byteLength:2,components:1};case _d:case vd:return{byteLength:2,components:4};case wi:case gd:case ii:return{byteLength:4,components:1};case gh:case _h:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:pd}}));typeof window<"u"&&(window.__THREE__?Je("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=pd);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function $h(){let n=null,e=!1,t=null,i=null;function s(a,r){i=n.requestAnimationFrame(s),t(a,r)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){n=a}}}function R0(n){const e=new WeakMap;function t(c,l){const d=c.array,f=c.usage,u=d.byteLength,h=n.createBuffer();n.bindBuffer(l,h),n.bufferData(l,d,f),c.onUploadCallback();let _;if(d instanceof Float32Array)_=n.FLOAT;else if(typeof Float16Array<"u"&&d instanceof Float16Array)_=n.HALF_FLOAT;else if(d instanceof Uint16Array)_=n.UNSIGNED_SHORT;else if(d instanceof Int16Array)_=n.SHORT;else if(d instanceof Uint32Array)_=n.UNSIGNED_INT;else if(d instanceof Int32Array)_=n.INT;else if(d instanceof Int8Array)_=n.BYTE;else if(d instanceof Uint8Array)_=n.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)_=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:h,type:_,bytesPerElement:d.BYTES_PER_ELEMENT,version:c.version,size:u}}function i(c,l,d){const f=l.array,u=l.updateRanges;if(n.bindBuffer(d,c),u.length===0)n.bufferSubData(d,0,f);else{u.sort(s);let h=0;for(let _=1;_<u.length;_++){const y=u[h],m=u[_];m.start<=y.start+y.count+1?y.count=Math.max(y.count,m.start+m.count-y.start):(++h,u[h]=m)}u.length=h+1;for(let _=0,y=u.length;_<y;_++){const m=u[_];n.bufferSubData(d,m.start*f.BYTES_PER_ELEMENT,f,m.start,m.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(c,l){return c.start-l.start}function a(c){return c.isInterleavedBufferAttribute&&(c=c.data),e.get(c)}function r(c){c.isInterleavedBufferAttribute&&(c=c.data);const l=e.get(c);l&&(n.deleteBuffer(l.buffer),e.delete(c))}function o(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){const f=e.get(c);(!f||f.version<c.version)&&e.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}const d=e.get(c);if(d===void 0)e.set(c,t(c,l));else if(d.version<c.version){if(d.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(d.buffer,c,l),d.version=c.version}}return{get:a,remove:r,update:o}}var P0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,C0=`#ifdef USE_ALPHAHASH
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
#endif`,I0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,k0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,L0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,D0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,N0=`#ifdef USE_AOMAP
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
#endif`,U0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,O0=`#ifdef USE_BATCHING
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
#endif`,F0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,B0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,z0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,H0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,G0=`#ifdef USE_IRIDESCENCE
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
#endif`,V0=`#ifdef USE_BUMPMAP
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
#endif`,W0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Z0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,$0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,X0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,q0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Y0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,K0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,J0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Q0=`#define PI 3.141592653589793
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
} // validated`,j0=`vec3 transformedNormal = objectNormal;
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
#endif`,eg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,tg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ng=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ig=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,sg="gl_FragColor = linearToOutputTexel( gl_FragColor );",ag=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,rg=`#ifdef USE_ENVMAP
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
#endif`,og=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,cg=`#ifdef USE_ENVMAP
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
#endif`,lg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,dg=`#ifdef USE_ENVMAP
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
#endif`,ug=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,hg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,pg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,mg=`#ifdef USE_GRADIENTMAP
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
}`,gg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,_g=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,vg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,yg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,xg=`#ifdef USE_ANISOTROPY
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
#endif`,Sg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,wg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Mg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,bg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Eg=`PhysicalMaterial material;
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
#endif`,Tg=`uniform sampler2D dfgLUT;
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
}`,Ag=`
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
#endif`,Rg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Pg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Cg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Ig=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,kg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Lg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Dg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ng=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ug=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Og=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Fg=`#if defined( USE_POINTS_UV )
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
#endif`,Bg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,zg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Hg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Gg=`#if defined( USE_MORPHCOLORS )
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
#endif`,Vg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Wg=`#ifdef USE_MORPHTARGETS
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
#endif`,Zg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$g=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Xg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,qg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Yg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Kg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Jg=`#ifdef USE_NORMALMAP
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
#endif`,Qg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,jg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,e_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,t_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,n_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,i_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,s_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,a_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,r_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,o_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,c_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,l_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,d_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,u_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,f_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,h_=`float getShadowMask() {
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
}`,p_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,m_=`#ifdef USE_SKINNING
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
#endif`,g_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,__=`#ifdef USE_SKINNING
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
#endif`,v_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,y_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,x_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,S_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,w_=`#ifdef USE_TRANSMISSION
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
#endif`,M_=`#ifdef USE_TRANSMISSION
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
#endif`,b_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,E_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,T_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,A_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const R_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,P_=`uniform sampler2D t2D;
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
}`,C_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,I_=`uniform float backgroundBlurriness;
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
}`,k_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,L_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,D_=`#include <common>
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
}`,N_=`#if DEPTH_PACKING == 3200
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
}`,U_=`#define DISTANCE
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
}`,O_=`#define DISTANCE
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
}`,F_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,B_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,z_=`uniform float scale;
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
}`,H_=`uniform vec3 diffuse;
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
}`,G_=`#include <common>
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
}`,V_=`uniform vec3 diffuse;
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
}`,W_=`#define LAMBERT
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
}`,Z_=`#define LAMBERT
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
}`,$_=`#define MATCAP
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
}`,X_=`#define MATCAP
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
}`,q_=`#define NORMAL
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
}`,Y_=`#define NORMAL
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
}`,K_=`#define PHONG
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
}`,J_=`#define PHONG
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
}`,Q_=`#define STANDARD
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
}`,j_=`#define STANDARD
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
}`,ev=`#define TOON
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
}`,tv=`#define TOON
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
}`,nv=`uniform float size;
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
}`,iv=`uniform vec3 diffuse;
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
}`,sv=`#include <common>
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
}`,av=`uniform vec3 color;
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
}`,rv=`uniform float rotation;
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
}`,ov=`uniform vec3 diffuse;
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
}`,rt={alphahash_fragment:P0,alphahash_pars_fragment:C0,alphamap_fragment:I0,alphamap_pars_fragment:k0,alphatest_fragment:L0,alphatest_pars_fragment:D0,aomap_fragment:N0,aomap_pars_fragment:U0,batching_pars_vertex:O0,batching_vertex:F0,begin_vertex:B0,beginnormal_vertex:z0,bsdfs:H0,iridescence_fragment:G0,bumpmap_pars_fragment:V0,clipping_planes_fragment:W0,clipping_planes_pars_fragment:Z0,clipping_planes_pars_vertex:$0,clipping_planes_vertex:X0,color_fragment:q0,color_pars_fragment:Y0,color_pars_vertex:K0,color_vertex:J0,common:Q0,defaultnormal_vertex:j0,displacementmap_pars_vertex:eg,displacementmap_vertex:tg,emissivemap_fragment:ng,emissivemap_pars_fragment:ig,colorspace_fragment:sg,colorspace_pars_fragment:ag,envmap_fragment:rg,envmap_common_pars_fragment:og,envmap_pars_fragment:cg,envmap_pars_vertex:lg,envmap_physical_pars_fragment:xg,envmap_vertex:dg,fog_vertex:ug,fog_pars_vertex:fg,fog_fragment:hg,fog_pars_fragment:pg,gradientmap_pars_fragment:mg,lightmap_pars_fragment:gg,lights_lambert_fragment:_g,lights_lambert_pars_fragment:vg,lights_pars_begin:yg,lights_toon_fragment:Sg,lights_toon_pars_fragment:wg,lights_phong_fragment:Mg,lights_phong_pars_fragment:bg,lights_physical_fragment:Eg,lights_physical_pars_fragment:Tg,lights_fragment_begin:Ag,lights_fragment_maps:Rg,lights_fragment_end:Pg,lightprobes_pars_fragment:Cg,logdepthbuf_fragment:Ig,logdepthbuf_pars_fragment:kg,logdepthbuf_pars_vertex:Lg,logdepthbuf_vertex:Dg,map_fragment:Ng,map_pars_fragment:Ug,map_particle_fragment:Og,map_particle_pars_fragment:Fg,metalnessmap_fragment:Bg,metalnessmap_pars_fragment:zg,morphinstance_vertex:Hg,morphcolor_vertex:Gg,morphnormal_vertex:Vg,morphtarget_pars_vertex:Wg,morphtarget_vertex:Zg,normal_fragment_begin:$g,normal_fragment_maps:Xg,normal_pars_fragment:qg,normal_pars_vertex:Yg,normal_vertex:Kg,normalmap_pars_fragment:Jg,clearcoat_normal_fragment_begin:Qg,clearcoat_normal_fragment_maps:jg,clearcoat_pars_fragment:e_,iridescence_pars_fragment:t_,opaque_fragment:n_,packing:i_,premultiplied_alpha_fragment:s_,project_vertex:a_,dithering_fragment:r_,dithering_pars_fragment:o_,roughnessmap_fragment:c_,roughnessmap_pars_fragment:l_,shadowmap_pars_fragment:d_,shadowmap_pars_vertex:u_,shadowmap_vertex:f_,shadowmask_pars_fragment:h_,skinbase_vertex:p_,skinning_pars_vertex:m_,skinning_vertex:g_,skinnormal_vertex:__,specularmap_fragment:v_,specularmap_pars_fragment:y_,tonemapping_fragment:x_,tonemapping_pars_fragment:S_,transmission_fragment:w_,transmission_pars_fragment:M_,uv_pars_fragment:b_,uv_pars_vertex:E_,uv_vertex:T_,worldpos_vertex:A_,background_vert:R_,background_frag:P_,backgroundCube_vert:C_,backgroundCube_frag:I_,cube_vert:k_,cube_frag:L_,depth_vert:D_,depth_frag:N_,distance_vert:U_,distance_frag:O_,equirect_vert:F_,equirect_frag:B_,linedashed_vert:z_,linedashed_frag:H_,meshbasic_vert:G_,meshbasic_frag:V_,meshlambert_vert:W_,meshlambert_frag:Z_,meshmatcap_vert:$_,meshmatcap_frag:X_,meshnormal_vert:q_,meshnormal_frag:Y_,meshphong_vert:K_,meshphong_frag:J_,meshphysical_vert:Q_,meshphysical_frag:j_,meshtoon_vert:ev,meshtoon_frag:tv,points_vert:nv,points_frag:iv,shadow_vert:sv,shadow_frag:av,sprite_vert:rv,sprite_frag:ov};class Ld extends yi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Uh(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new q(5,5,5),a=new As({name:"CubemapFromEquirect",uniforms:ua(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Dn,blending:ia});a.uniforms.tEquirect.value=t;const r=new x(s,a),o=t.minFilter;return t.minFilter===ca&&(t.minFilter=In),new kd(1,10,this).update(e,r),t.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){const a=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,i,s);e.setRenderTarget(a)}}class Xh{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new kd(1,10,null),this._boxMesh=new x(new q(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===cs||e.mapping===Es?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ku(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Yu(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){const s=this._boxMesh,a=this._cubeCamera;s.material=i,a.renderTarget=e,a.activeMipmapLevel=t;const r=e.width>>t;e.viewport.set(0,0,r,r),a.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ku(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Yu(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function wo(n,e,t){return new Ld(n,{minFilter:ca,generateMipmaps:e,type:Mi,colorSpace:_o,depthBuffer:t})}function Ma(n,e,t){return new As({name:n,uniforms:e,vertexShader:rt.cube_vert,fragmentShader:t,side:Dn,blending:ia,depthTest:!1,depthWrite:!1})}function Yu(n){return Ma(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Ku(n){return Ma(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}const cv=256,Ju=256,lv=512;class dv{constructor(e){this._cubeMapGenerator=new Xh(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){const s=t*9-1,a=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,r=Math.min(Math.max(Nl(6/a),16),cv),o=Math.min(2*r,Ju),c=2/o,l=2/r,d=Math.max(Math.sqrt(Math.max(a*a-l*l/3-c*c/6,0)),.25*l);i!==null&&i.width!==r&&(i.dispose(),i=null),i===null&&(i=wo(r,!1,!1),i.texture.minFilter=In);const f=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=uv());const u=this._blurMaterial.uniforms;return u.envMap.value=f.texture,u.falloff.value=-.5/(d*d),u.level.value=Math.log2(f.width/o),u.sourceSize.value=o,u.radius.value=r>16?Math.ceil(4*d/c):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){const t=e.image,s=e.mapping===cs||e.mapping===Es?t[0].width||t[0].image.width:t.width/8,a=Math.min(Math.max(Nl(s),Ju),lv);return this._sourceTarget!==null&&this._sourceTarget.width!==a&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=wo(a,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}}function uv(){return Ma("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}const xe={common:{diffuse:{value:new et(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new tt}},envmap:{envMap:{value:null},envMapRotation:{value:new tt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new tt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new tt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new tt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new tt},normalScale:{value:new Te(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new tt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new tt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new tt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new tt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new et(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new et(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0},uvTransform:{value:new tt}},sprite:{diffuse:{value:new et(16777215)},opacity:{value:1},center:{value:new Te(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}}},mi={basic:{uniforms:wn([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.fog]),vertexShader:rt.meshbasic_vert,fragmentShader:rt.meshbasic_frag},lambert:{uniforms:wn([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new et(0)},envMapIntensity:{value:1}}]),vertexShader:rt.meshlambert_vert,fragmentShader:rt.meshlambert_frag},phong:{uniforms:wn([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new et(0)},specular:{value:new et(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:rt.meshphong_vert,fragmentShader:rt.meshphong_frag},standard:{uniforms:wn([xe.common,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.roughnessmap,xe.metalnessmap,xe.fog,xe.lights,{emissive:{value:new et(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag},toon:{uniforms:wn([xe.common,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.gradientmap,xe.fog,xe.lights,{emissive:{value:new et(0)}}]),vertexShader:rt.meshtoon_vert,fragmentShader:rt.meshtoon_frag},matcap:{uniforms:wn([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,{matcap:{value:null}}]),vertexShader:rt.meshmatcap_vert,fragmentShader:rt.meshmatcap_frag},points:{uniforms:wn([xe.points,xe.fog]),vertexShader:rt.points_vert,fragmentShader:rt.points_frag},dashed:{uniforms:wn([xe.common,xe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:rt.linedashed_vert,fragmentShader:rt.linedashed_frag},depth:{uniforms:wn([xe.common,xe.displacementmap]),vertexShader:rt.depth_vert,fragmentShader:rt.depth_frag},normal:{uniforms:wn([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,{opacity:{value:1}}]),vertexShader:rt.meshnormal_vert,fragmentShader:rt.meshnormal_frag},sprite:{uniforms:wn([xe.sprite,xe.fog]),vertexShader:rt.sprite_vert,fragmentShader:rt.sprite_frag},background:{uniforms:{uvTransform:{value:new tt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:rt.background_vert,fragmentShader:rt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new tt}},vertexShader:rt.backgroundCube_vert,fragmentShader:rt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:rt.cube_vert,fragmentShader:rt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:rt.equirect_vert,fragmentShader:rt.equirect_frag},distance:{uniforms:wn([xe.common,xe.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:rt.distance_vert,fragmentShader:rt.distance_frag},shadow:{uniforms:wn([xe.lights,xe.fog,{color:{value:new et(0)},opacity:{value:1}}]),vertexShader:rt.shadow_vert,fragmentShader:rt.shadow_frag}};mi.physical={uniforms:wn([mi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new tt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new tt},clearcoatNormalScale:{value:new Te(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new tt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new tt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new tt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new tt},sheen:{value:0},sheenColor:{value:new et(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new tt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new tt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new tt},transmissionSamplerSize:{value:new Te},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new tt},attenuationDistance:{value:0},attenuationColor:{value:new et(0)},specularColor:{value:new et(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new tt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new tt},anisotropyVector:{value:new Te},anisotropyMap:{value:null},anisotropyMapTransform:{value:new tt}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag};const Gr={r:0,b:0,g:0},fv=new Lt,qh=new tt;qh.set(-1,0,0,0,1,0,0,0,1);function hv(n,e,t,i,s,a){const r=new et(0);let o=s===!0?0:1,c,l,d=null,f=0,u=null,h=new WeakMap,_=null;function y(P){let S=P.isScene===!0?P.background:null;if(S&&S.isTexture){const g=S.mapping;(g===cs||g===Es||g===Jr||g===Qr)&&P.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=m(P):S=e.get(S)}return S}function m(P){const S=P.background;let g=h.get(P);g===void 0&&(g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},h.set(P,g));const T=P.backgroundBlurriness;if(g.texture!==S||g.version!==S.pmremVersion||g.blurriness!==T){const R=S.image;if(!(R&&(S.isCubeTexture===!0?R.length===6&&R.includes(void 0)===!1:R.height>0)))return null;_===null&&(_=new dv(n)),g.renderTarget=_.fromTexture(S,T,g.renderTarget),g.texture!==S&&(g.texture!==null&&g.texture.removeEventListener("dispose",g.onTextureDispose),S.addEventListener("dispose",g.onTextureDispose),g.texture=S),g.version=S.pmremVersion,g.blurriness=T}return g.renderTarget.texture}function p(P){let S=!1;const g=y(P);g===null?b(r,o):g&&g.isColor&&(b(g,1),S=!0);const T=n.xr.getEnvironmentBlendMode();T==="additive"?t.buffers.color.setClear(0,0,0,1,a):T==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,a),(n.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function v(P,S){const g=y(S);g&&g.isCubeTexture?(l===void 0&&(l=new x(new q(1,1,1),new As({name:"BackgroundCubeMaterial",uniforms:ua(mi.backgroundCube.uniforms),vertexShader:mi.backgroundCube.vertexShader,fragmentShader:mi.backgroundCube.fragmentShader,side:Dn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(T,R,M){this.matrixWorld.copyPosition(M.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=g,l.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(fv.makeRotationFromEuler(S.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(qh),l.material.toneMapped=ft.getTransfer(g.colorSpace)!==St,(d!==g||f!==g.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,d=g,f=g.version,u=n.toneMapping),l.layers.enableAll(),P.unshift(l,l.geometry,l.material,0,0,null)):g&&g.isTexture&&(c===void 0&&(c=new x(new kt(2,2),new As({name:"BackgroundMaterial",uniforms:ua(mi.background.uniforms),vertexShader:mi.background.vertexShader,fragmentShader:mi.background.fragmentShader,side:bs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=g,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=ft.getTransfer(g.colorSpace)!==St,g.matrixAutoUpdate===!0&&g.updateMatrix(),c.material.uniforms.uvTransform.value.copy(g.matrix),(d!==g||f!==g.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,d=g,f=g.version,u=n.toneMapping),c.layers.enableAll(),P.unshift(c,c.geometry,c.material,0,0,null))}function b(P,S){P.getRGB(Gr,Gh(n)),t.buffers.color.setClear(Gr.r,Gr.g,Gr.b,S,a)}function w(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),h=new WeakMap,_!==null&&(_.dispose(),_=null)}return{getClearColor:function(){return r},setClearColor:function(P,S=1){r.set(P),o=S,b(r,o)},getClearAlpha:function(){return o},setClearAlpha:function(P){o=P,b(r,o)},render:p,addToRenderList:v,dispose:w}}function pv(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null);let a=s,r=!1;function o(k,L,D,G,U){let V=!1;const H=f(k,G,D,L);a!==H&&(a=H,l(a.object)),V=h(k,G,D,U),V&&_(k,G,D,U),U!==null&&e.update(U,n.ELEMENT_ARRAY_BUFFER),(V||r)&&(r=!1,w(k,L,D,G),U!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(U).buffer))}function c(){return n.createVertexArray()}function l(k){return n.bindVertexArray(k)}function d(k){return n.deleteVertexArray(k)}function f(k,L,D,G){const U=G.wireframe===!0;let V=i[L.id];V===void 0&&(V={},i[L.id]=V);const H=k.isInstancedMesh===!0?k.id:0;let J=V[H];J===void 0&&(J={},V[H]=J);let Y=J[D.id];Y===void 0&&(Y={},J[D.id]=Y);let ee=Y[U];return ee===void 0&&(ee=u(c()),Y[U]=ee),ee}function u(k){const L=[],D=[],G=[];for(let U=0;U<t;U++)L[U]=0,D[U]=0,G[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:D,attributeDivisors:G,object:k,attributes:{},index:null}}function h(k,L,D,G){const U=a.attributes,V=L.attributes;let H=0;const J=D.getAttributes();for(const Y in J)if(J[Y].location>=0){const de=U[Y];let Ee=V[Y];if(Ee===void 0&&(Y==="instanceMatrix"&&k.instanceMatrix&&(Ee=k.instanceMatrix),Y==="instanceColor"&&k.instanceColor&&(Ee=k.instanceColor)),de===void 0||de.attribute!==Ee||Ee&&de.data!==Ee.data)return!0;H++}return a.attributesNum!==H||a.index!==G}function _(k,L,D,G){const U={},V=L.attributes;let H=0;const J=D.getAttributes();for(const Y in J)if(J[Y].location>=0){let de=V[Y];de===void 0&&(Y==="instanceMatrix"&&k.instanceMatrix&&(de=k.instanceMatrix),Y==="instanceColor"&&k.instanceColor&&(de=k.instanceColor));const Ee={};Ee.attribute=de,de&&de.data&&(Ee.data=de.data),U[Y]=Ee,H++}a.attributes=U,a.attributesNum=H,a.index=G}function y(){const k=a.newAttributes;for(let L=0,D=k.length;L<D;L++)k[L]=0}function m(k){p(k,0)}function p(k,L){const D=a.newAttributes,G=a.enabledAttributes,U=a.attributeDivisors;D[k]=1,G[k]===0&&(n.enableVertexAttribArray(k),G[k]=1),U[k]!==L&&(n.vertexAttribDivisor(k,L),U[k]=L)}function v(){const k=a.newAttributes,L=a.enabledAttributes;for(let D=0,G=L.length;D<G;D++)L[D]!==k[D]&&(n.disableVertexAttribArray(D),L[D]=0)}function b(k,L,D,G,U,V,H){H===!0?n.vertexAttribIPointer(k,L,D,U,V):n.vertexAttribPointer(k,L,D,G,U,V)}function w(k,L,D,G){y();const U=G.attributes,V=D.getAttributes(),H=L.defaultAttributeValues;for(const J in V){const Y=V[J];if(Y.location>=0){let ee=U[J];if(ee===void 0&&(J==="instanceMatrix"&&k.instanceMatrix&&(ee=k.instanceMatrix),J==="instanceColor"&&k.instanceColor&&(ee=k.instanceColor)),ee!==void 0){const de=ee.normalized,Ee=ee.itemSize,je=e.get(ee);if(je===void 0)continue;const j=je.buffer,ge=je.type,Se=je.bytesPerElement,Le=ge===n.INT||ge===n.UNSIGNED_INT||ee.gpuType===gd;if(ee.isInterleavedBufferAttribute){const he=ee.data,We=he.isInterleavedBuffer===!0?he.stride:he.itemSize,Nt=ee.offset;if(he.isInstancedInterleavedBuffer||he.isInstancedBufferAttribute){for(let De=0;De<Y.locationSize;De++)p(Y.location+De,he.meshPerAttribute);k.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=he.meshPerAttribute*he.count)}else for(let De=0;De<Y.locationSize;De++)m(Y.location+De);n.bindBuffer(n.ARRAY_BUFFER,j);for(let De=0;De<Y.locationSize;De++)b(Y.location+De,Ee/Y.locationSize,ge,de,We*Se,(Nt+Ee/Y.locationSize*De)*Se,Le)}else{if(ee.isInstancedBufferAttribute){for(let he=0;he<Y.locationSize;he++)p(Y.location+he,ee.meshPerAttribute);k.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let he=0;he<Y.locationSize;he++)m(Y.location+he);n.bindBuffer(n.ARRAY_BUFFER,j);for(let he=0;he<Y.locationSize;he++)b(Y.location+he,Ee/Y.locationSize,ge,de,Ee*Se,Ee/Y.locationSize*he*Se,Le)}}else if(H!==void 0){const de=H[J];if(de!==void 0)switch(de.length){case 2:n.vertexAttrib2fv(Y.location,de);break;case 3:n.vertexAttrib3fv(Y.location,de);break;case 4:n.vertexAttrib4fv(Y.location,de);break;default:n.vertexAttrib1fv(Y.location,de)}}}}v()}function P(){R();for(const k in i){const L=i[k];for(const D in L){const G=L[D];for(const U in G){const V=G[U];for(const H in V)d(V[H].object),delete V[H];delete G[U]}}delete i[k]}}function S(k){if(i[k.id]===void 0)return;const L=i[k.id];for(const D in L){const G=L[D];for(const U in G){const V=G[U];for(const H in V)d(V[H].object),delete V[H];delete G[U]}}delete i[k.id]}function g(k){for(const L in i){const D=i[L];for(const G in D){const U=D[G];if(U[k.id]===void 0)continue;const V=U[k.id];for(const H in V)d(V[H].object),delete V[H];delete U[k.id]}}}function T(k){for(const L in i){const D=i[L],G=k.isInstancedMesh===!0?k.id:0,U=D[G];if(U!==void 0){for(const V in U){const H=U[V];for(const J in H)d(H[J].object),delete H[J];delete U[V]}delete D[G],Object.keys(D).length===0&&delete i[L]}}}function R(){M(),r=!0,a!==s&&(a=s,l(a.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:R,resetDefaultState:M,dispose:P,releaseStatesOfGeometry:S,releaseStatesOfObject:T,releaseStatesOfProgram:g,initAttributes:y,enableAttribute:m,disableUnusedAttributes:v}}function mv(n,e,t){let i;function s(c){i=c}function a(c,l){n.drawArrays(i,c,l),t.update(l,i,1)}function r(c,l,d){d!==0&&(n.drawArraysInstanced(i,c,l,d),t.update(l,i,d))}function o(c,l,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,d);let u=0;for(let h=0;h<d;h++)u+=l[h];t.update(u,i,1)}this.setMode=s,this.render=a,this.renderInstances=r,this.renderMultiDraw=o}function gv(n,e,t,i){let s;function a(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const g=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(g){return!(g!==_i&&i.convert(g)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(g){const T=g===Mi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(g!==Gn&&g!==ii&&!T&&i.convert(g)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function c(g){if(g==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const d=c(l);d!==l&&(Je("WebGLRenderer:",l,"not supported, using",d,"instead."),l=d);const f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&Je("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&Je("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const h=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),w=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),P=n.getParameter(n.MAX_SAMPLES),S=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:r,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:h,maxVertexTextures:_,maxTextureSize:y,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:v,maxVaryings:b,maxFragmentUniforms:w,maxSamples:P,samples:S}}function _v(n){const e=this;let t=null,i=0,s=!1,a=!1;const r=new Di,o=new tt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){const h=f.length!==0||u||i!==0||s;return s=u,i=f.length,h},this.beginShadows=function(){a=!0,d(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(f,u){t=d(f,u,0)},this.setState=function(f,u,h){const _=f.clippingPlanes,y=f.clipIntersection,m=f.clipShadows,p=n.get(f);if(!s||_===null||_.length===0||a&&!m)a?d(null):l();else{const v=a?0:i,b=v*4;let w=p.clippingState||null;c.value=w,w=d(_,u,b,h);for(let P=0;P!==b;++P)w[P]=t[P];p.clippingState=w,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function d(f,u,h,_){const y=f!==null?f.length:0;let m=null;if(y!==0){if(m=c.value,_!==!0||m===null){const p=h+y*4,v=u.matrixWorldInverse;o.getNormalMatrix(v),(m===null||m.length<p)&&(m=new Float32Array(p));for(let b=0,w=h;b!==y;++b,w+=4)r.copy(f[b]).applyMatrix4(v,o),r.normal.toArray(m,w),m[w+3]=r.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,m}}const Qu=256,vv=3,yv=20,Yh=256,Kh=16,xv=3,Sv=new O,wv=new et;class fa{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Xh(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,a={}){const{size:r=256,position:o=Sv}=a,c=this._renderer;this._setSize(r);const l=this._allocateTarget(),d=this._getSourceTarget(!0);t>0&&(d.texture.mipmapsAutoUpdate=!1);const f=c.autoClear,u=c.autoClearColor,h=c.autoClearDepth,_=c.autoClearStencil,y=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,y===null&&(e.background=c.getClearColor(wv));const m=new kd(i,s,d);return m.position.copy(o),m.update(c,e),c.autoClear=f,c.autoClearColor=u,c.autoClearDepth=h,c.autoClearStencil=_,e.background=y,t>0&&(d.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Qu,Nl(e))}_fromTexture(e,t){e.mapping===cs||e.mapping===Es?this._setSize(e.image.length===0?Qu:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,t=wo(e,!1,!1),i=Math.log2(e)-vv;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=wo(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Mv(),this._integrationMaterial=bv());const t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(t/Kh);for(let r=0;r<=i;r++){const o=fa.lodToRoughness(r,i);if(r>i-xv)a.roughness.value=o,this._cubeMapGenerator.render(e,r,this._integrationMaterial);else{const c=o>0?Math.log2(t)+.5*Math.log2(6/(Yh*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._cubeMapGenerator.render(e,r,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Ev());const i=this._blurMaterial,s=i.uniforms,a=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=a.texture,this._cubeMapGenerator.render(e,0,i),s.envMap.value=e.texture,this._cubeMapGenerator.render(a,0,i)}}function Mv(){return Ma("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Yh}u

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
	`)}function bv(){return Ma("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Kh}},`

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
	`)}function Ev(){return Ma("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${yv}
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
	`)}function Tv(n){let e=new WeakMap,t=new WeakMap,i=null;function s(u,h=!1){return u==null?null:h?r(u):a(u)}function a(u){if(u&&u.isTexture){const h=u.mapping;if(h===Jr||h===Qr)if(e.has(u)){const _=e.get(u).texture;return o(_,u.mapping)}else{const _=u.image;if(_&&_.height>0){const y=new Ld(_.height);return y.fromEquirectangularTexture(n,u),e.set(u,y),u.addEventListener("dispose",l),o(y.texture,u.mapping)}else return null}}return u}function r(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){const h=u.mapping,_=h===Jr||h===Qr,y=h===cs||h===Es;if(_||y){let m=t.get(u);const p=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==p)return i===null&&(i=new fa(n)),m=_?i.fromEquirectangular(u,m):i.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),m.texture;if(m!==void 0)return m.texture;{const v=u.image;return _&&v&&v.height>0||y&&v&&c(v)?(i===null&&(i=new fa(n)),m=_?i.fromEquirectangular(u):i.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),u.addEventListener("dispose",d),m.texture):null}}}return u}function o(u,h){return h===Jr?u.mapping=cs:h===Qr&&(u.mapping=Es),u}function c(u){let h=0;const _=6;for(let y=0;y<_;y++)u[y]!==void 0&&h++;return h===_}function l(u){const h=u.target;h.removeEventListener("dispose",l);const _=e.get(h);_!==void 0&&(e.delete(h),_.dispose())}function d(u){const h=u.target;h.removeEventListener("dispose",d);const _=t.get(h);_!==void 0&&(t.delete(h),_.dispose())}function f(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:f}}function Av(n){const e={};function t(i){if(e[i]!==void 0)return e[i];const s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const s=t(i);return s===null&&oi("WebGLRenderer: "+i+" extension not supported."),s}}}function Rv(n,e,t,i){const s={},a=new WeakMap,r=new FinalizationRegistry(_=>delete s[_]);function o(_){c(_.target)}function c(_){_.index!==null&&e.remove(_.index);for(const m in _.attributes)e.remove(_.attributes[m]);_.removeEventListener("dispose",o),delete s[_.id],r.unregister(_);const y=a.get(_);y&&(e.remove(y),a.delete(_)),i.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,t.memory.geometries--}function l(_,y){return s[y.id]!==void 0||(y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),r.register(y,y.id,y),t.memory.geometries++),y}function d(_){const y=_.attributes;for(const m in y)e.update(y[m],n.ARRAY_BUFFER)}function f(_){const y=_.index,m=_.attributes.position;let p=0;if(m===void 0)return;const v=y!==null?y.count:m.count-1,b=m.count>=65535?Ih:Ch,w=new b(Math.ceil(v/3)*6,1),P=w.array;if(y!==null){const g=y.array;p=y.version;for(let T=0,R=0;T<v;T+=3){const M=g[T+0],k=g[T+1],L=g[T+2];P[R++]=M,P[R++]=k,P[R++]=k,P[R++]=L,P[R++]=L,P[R++]=M}}else{p=m.version;for(let g=0,T=0;g<v;g+=3){const R=g+0,M=g+1,k=g+2;P[T++]=R,P[T++]=M,P[T++]=M,P[T++]=k,P[T++]=k,P[T++]=R}}w.version=p;const S=a.get(_);S&&e.remove(S),a.set(_,w)}function u(_){const y=a.get(_);if(y){const m=_.index;m!==null&&y.version<m.version&&f(_)}else f(_);return a.get(_)}function h(){for(const _ in s){const y=s[_].deref();y!==void 0&&c(y)}}return{get:l,update:d,getWireframeAttribute:u,dispose:h}}function Pv(n,e,t){let i;function s(f){i=f}let a,r;function o(f){a=f.type,r=f.bytesPerElement}function c(f,u){n.drawElements(i,u,a,f*r),t.update(u,i,1)}function l(f,u,h){h!==0&&(n.drawElementsInstanced(i,u,a,f*r,h),t.update(u,i,h))}function d(f,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,a,f,0,h);let y=0;for(let m=0;m<h;m++)y+=u[m];t.update(y,i,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=d}function Cv(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(a,r,o){switch(t.calls++,r){case n.TRIANGLES:t.triangles+=o*(a/3);break;case n.LINES:t.lines+=o*(a/2);break;case n.LINE_STRIP:t.lines+=o*(a-1);break;case n.LINE_LOOP:t.lines+=o*a;break;case n.POINTS:t.points+=o*a;break;default:mt("WebGLInfo: Unknown draw mode:",r);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function Iv(n,e,t){const i=new WeakMap,s=new Ot;function a(r,o,c){const l=r.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=d!==void 0?d.length:0;let u=i.get(o);if(u===void 0||u.count!==f){let M=function(){T.dispose(),i.delete(o),o.removeEventListener("dispose",M)};var h=M;u!==void 0&&u.texture.dispose();const _=o.morphAttributes.position!==void 0,y=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],v=o.morphAttributes.normal||[],b=o.morphAttributes.color||[];let w=0;_===!0&&(w=1),y===!0&&(w=2),m===!0&&(w=3);let P=o.attributes.position.count*w,S=1;P>e.maxTextureSize&&(S=Math.ceil(P/e.maxTextureSize),P=e.maxTextureSize);const g=new Float32Array(P*S*4*f),T=new Rh(g,P,S,f);T.type=ii,T.needsUpdate=!0;const R=w*4;for(let k=0;k<f;k++){const L=p[k],D=v[k],G=b[k],U=P*S*4*k;for(let V=0;V<L.count;V++){const H=V*R;_===!0&&(s.fromBufferAttribute(L,V),g[U+H+0]=s.x,g[U+H+1]=s.y,g[U+H+2]=s.z,g[U+H+3]=0),y===!0&&(s.fromBufferAttribute(D,V),g[U+H+4]=s.x,g[U+H+5]=s.y,g[U+H+6]=s.z,g[U+H+7]=0),m===!0&&(s.fromBufferAttribute(G,V),g[U+H+8]=s.x,g[U+H+9]=s.y,g[U+H+10]=s.z,g[U+H+11]=G.itemSize===4?s.w:1)}}u={count:f,texture:T,size:new Te(P,S)},i.set(o,u),o.addEventListener("dispose",M)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",r.morphTexture,t);else{let _=0;for(let m=0;m<l.length;m++)_+=l[m];const y=o.morphTargetsRelative?1:1-_;c.getUniforms().setValue(n,"morphTargetBaseInfluence",y),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",u.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:a}}function kv(n,e,t,i,s){let a=new WeakMap;function r(l){const d=s.render.frame,f=l.geometry,u=e.get(l,f);if(a.get(u)!==d&&(e.update(u),a.set(u,d)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),a.get(l)!==d&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),a.set(l,d))),l.isSkinnedMesh){const h=l.skeleton;a.get(h)!==d&&(h.update(),a.set(h,d))}return u}function o(){a=new WeakMap}function c(l){const d=l.target;d.removeEventListener("dispose",c),i.releaseStatesOfObject(d),t.remove(d.instanceMatrix),d.instanceColor!==null&&t.remove(d.instanceColor)}return{update:r,dispose:o}}const Lv={[oh]:"LINEAR_TONE_MAPPING",[ch]:"REINHARD_TONE_MAPPING",[lh]:"CINEON_TONE_MAPPING",[md]:"ACES_FILMIC_TONE_MAPPING",[uh]:"AGX_TONE_MAPPING",[fh]:"NEUTRAL_TONE_MAPPING",[dh]:"CUSTOM_TONE_MAPPING"};function Dv(n,e,t,i,s,a){const r=new yi(e,t,{type:n,depthBuffer:s,stencilBuffer:a,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,c=null,l=null;const d=new vn;d.setAttribute("position",new _t([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute("uv",new _t([0,2,0,0,2,0],2));const f=new x0({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new x(d,f),h=new Zh(-1,1,1,-1,0,1);let _=null,y=null,m=!1,p,v=null,b=[],w=!1,P=performance.now();this.setSize=function(S,g){r.setSize(S,g),o!==null&&o.setSize(S,g),c!==null&&c.setSize(S,g);for(let T=0;T<b.length;T++){const R=b[T];R.setSize&&R.setSize(S,g)}},this.setEffects=function(S){b=S,w=b.length>0&&b[0].isRenderPass===!0;const g=r.width,T=r.height;b.length>0&&o===null&&(o=new yi(g,T,{type:Mi,depthBuffer:!1,stencilBuffer:!1}),c=new yi(g,T,{type:Mi,depthBuffer:!1,stencilBuffer:!1}));const R=s===!0&&b.some(M=>M.needsDepthTexture===!0);R!==(r.depthTexture!==null)&&(R===!0&&l===null&&(l=new da(g,T),a===!0&&(l.format=Ni,l.type=la)),r.dispose(),r.depthTexture=R?l:null,r.resolveDepthBuffer=R,r.storeMultisampledDepthBuffer=R);for(let M=0;M<b.length;M++){const k=b[M];k.setSize&&k.setSize(g,T),R&&k.needsDepthTexture===!0&&k.setDepthTexture&&k.setDepthTexture(l)}},this.begin=function(S,g){if(m||S.toneMapping===zi&&b.length===0)return!1;if(v=g,g!==null){const T=g.width,R=g.height;(r.width!==T||r.height!==R)&&this.setSize(T,R)}return w===!1&&S.setRenderTarget(r),p=S.toneMapping,S.toneMapping=zi,!0},this.hasRenderPass=function(){return w},this.end=function(S){S.toneMapping=p,m=!0;const g=performance.now(),T=(g-P)/1e3;P=g;let R=r,M=o;for(let k=0;k<b.length;k++){const L=b[k];L.enabled!==!1&&(L.render(S,M,R,T),L.needsSwap!==!1&&(R=M,M=M===o?c:o))}if(_!==S.outputColorSpace||y!==S.toneMapping){_=S.outputColorSpace,y=S.toneMapping,f.defines={},ft.getTransfer(_)===St&&(f.defines.SRGB_TRANSFER="");const k=Lv[y];k&&(f.defines[k]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=R.texture,S.setRenderTarget(v),S.render(u,h),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){r.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),d.dispose(),f.dispose()}}const Jh=new cn,Qh=new da(1,1),jh=new Oh(1),ep=new Rh,tp=new Um,np=new Uh,ju=[],ef=[],tf=new Float32Array(16),nf=new Float32Array(9),sf=new Float32Array(4);function ba(n,e,t){const i=n[0];if(i<=0||i>0)return n;const s=e*t;let a=ju[s];if(a===void 0&&(a=new Float32Array(s),ju[s]=a),e!==0){i.toArray(a,0);for(let r=1,o=0;r!==e;++r)o+=t,n[r].toArray(a,o)}return a}function tn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function nn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function $o(n,e){let t=ef[e];t===void 0&&(t=new Int32Array(e),ef[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Nv(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Uv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(tn(t,e))return;n.uniform2fv(this.addr,e),nn(t,e)}}function Ov(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(tn(t,e))return;n.uniform3fv(this.addr,e),nn(t,e)}}function Fv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(tn(t,e))return;n.uniform4fv(this.addr,e),nn(t,e)}}function Bv(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(tn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),nn(t,e)}else{if(tn(t,i))return;sf.set(i),n.uniformMatrix2fv(this.addr,!1,sf),nn(t,i)}}function zv(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(tn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),nn(t,e)}else{if(tn(t,i))return;nf.set(i),n.uniformMatrix3fv(this.addr,!1,nf),nn(t,i)}}function Hv(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(tn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),nn(t,e)}else{if(tn(t,i))return;tf.set(i),n.uniformMatrix4fv(this.addr,!1,tf),nn(t,i)}}function Gv(n,e){const t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Vv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(tn(t,e))return;n.uniform2iv(this.addr,e),nn(t,e)}}function Wv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(tn(t,e))return;n.uniform3iv(this.addr,e),nn(t,e)}}function Zv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(tn(t,e))return;n.uniform4iv(this.addr,e),nn(t,e)}}function $v(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Xv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(tn(t,e))return;n.uniform2uiv(this.addr,e),nn(t,e)}}function qv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(tn(t,e))return;n.uniform3uiv(this.addr,e),nn(t,e)}}function Yv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(tn(t,e))return;n.uniform4uiv(this.addr,e),nn(t,e)}}function Xo(n){return n.version===0&&(n.compareFunction=Mh,n.needsUpdate=!0),n}function Kv(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let a;this.type===n.SAMPLER_2D_SHADOW?a=Xo(Qh):a=Jh,t.setTexture2D(e||a,s)}function Jv(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||tp,s)}function Qv(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let a;this.type===n.SAMPLER_CUBE_SHADOW?a=Xo(jh):a=np,t.setTextureCube(e||a,s)}function jv(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||ep,s)}function e1(n){switch(n){case 5126:return Nv;case 35664:return Uv;case 35665:return Ov;case 35666:return Fv;case 35674:return Bv;case 35675:return zv;case 35676:return Hv;case 5124:case 35670:return Gv;case 35667:case 35671:return Vv;case 35668:case 35672:return Wv;case 35669:case 35673:return Zv;case 5125:return $v;case 36294:return Xv;case 36295:return qv;case 36296:return Yv;case 35678:case 36198:case 36298:case 36306:case 35682:return Kv;case 35679:case 36299:case 36307:return Jv;case 35680:case 36300:case 36308:case 36293:return Qv;case 36289:case 36303:case 36311:case 36292:return jv}}function t1(n,e){n.uniform1fv(this.addr,e)}function n1(n,e){const t=ba(e,this.size,2);n.uniform2fv(this.addr,t)}function i1(n,e){const t=ba(e,this.size,3);n.uniform3fv(this.addr,t)}function s1(n,e){const t=ba(e,this.size,4);n.uniform4fv(this.addr,t)}function a1(n,e){const t=ba(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function r1(n,e){const t=ba(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function o1(n,e){const t=ba(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function c1(n,e){n.uniform1iv(this.addr,e)}function l1(n,e){n.uniform2iv(this.addr,e)}function d1(n,e){n.uniform3iv(this.addr,e)}function u1(n,e){n.uniform4iv(this.addr,e)}function f1(n,e){n.uniform1uiv(this.addr,e)}function h1(n,e){n.uniform2uiv(this.addr,e)}function p1(n,e){n.uniform3uiv(this.addr,e)}function m1(n,e){n.uniform4uiv(this.addr,e)}function g1(n,e,t){const i=this.cache,s=e.length,a=$o(t,s);tn(i,a)||(n.uniform1iv(this.addr,a),nn(i,a));let r;this.type===n.SAMPLER_2D_SHADOW?r=Xo(Qh):r=Jh;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||r,a[o])}function _1(n,e,t){const i=this.cache,s=e.length,a=$o(t,s);tn(i,a)||(n.uniform1iv(this.addr,a),nn(i,a));for(let r=0;r!==s;++r)t.setTexture3D(e[r]||tp,a[r])}function v1(n,e,t){const i=this.cache,s=e.length,a=$o(t,s);tn(i,a)||(n.uniform1iv(this.addr,a),nn(i,a));let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Xo(jh):r=np;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||r,a[o])}function y1(n,e,t){const i=this.cache,s=e.length,a=$o(t,s);tn(i,a)||(n.uniform1iv(this.addr,a),nn(i,a));for(let r=0;r!==s;++r)t.setTexture2DArray(e[r]||ep,a[r])}function x1(n){switch(n){case 5126:return t1;case 35664:return n1;case 35665:return i1;case 35666:return s1;case 35674:return a1;case 35675:return r1;case 35676:return o1;case 5124:case 35670:return c1;case 35667:case 35671:return l1;case 35668:case 35672:return d1;case 35669:case 35673:return u1;case 5125:return f1;case 36294:return h1;case 36295:return p1;case 36296:return m1;case 35678:case 36198:case 36298:case 36306:case 35682:return g1;case 35679:case 36299:case 36307:return _1;case 35680:case 36300:case 36308:case 36293:return v1;case 36289:case 36303:case 36311:case 36292:return y1}}class S1{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=e1(t.type)}}class w1{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=x1(t.type)}}class M1{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const s=this.seq;for(let a=0,r=s.length;a!==r;++a){const o=s[a];o.setValue(e,t[o.id],i)}}}const Dc=/(\w+)(\])?(\[|\.)?/g;function af(n,e){n.seq.push(e),n.map[e.id]=e}function b1(n,e,t){const i=n.name,s=i.length;for(Dc.lastIndex=0;;){const a=Dc.exec(i),r=Dc.lastIndex;let o=a[1];const c=a[2]==="]",l=a[3];if(c&&(o=o|0),l===void 0||l==="["&&r+2===s){af(t,l===void 0?new S1(o,n,e):new w1(o,n,e));break}else{let f=t.map[o];f===void 0&&(f=new M1(o),af(t,f)),t=f}}}class io{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const o=e.getActiveUniform(t,r),c=e.getUniformLocation(t,o.name);b1(o,c,this)}const s=[],a=[];for(const r of this.seq)r.type===e.SAMPLER_2D_SHADOW||r.type===e.SAMPLER_CUBE_SHADOW||r.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(r):a.push(r);s.length>0&&(this.seq=s.concat(a))}setValue(e,t,i,s){const a=this.map[t];a!==void 0&&a.setValue(e,i,s)}setOptional(e,t,i){const s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let a=0,r=t.length;a!==r;++a){const o=t[a],c=i[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){const i=[];for(let s=0,a=e.length;s!==a;++s){const r=e[s];r.id in t&&i.push(r)}return i}}function rf(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const E1=37297;let T1=0;function A1(n,e){const t=n.split(`
`),i=[],s=Math.max(e-6,0),a=Math.min(e+6,t.length);for(let r=s;r<a;r++){const o=r+1;i.push(`${o===e?">":" "} ${o}: ${t[r]}`)}return i.join(`
`)}const of=new tt;function R1(n){ft._getMatrix(of,ft.workingColorSpace,n);const e=`mat3( ${of.elements.map(t=>t.toFixed(4))} )`;switch(ft.getTransfer(n)){case vo:return[e,"LinearTransferOETF"];case St:return[e,"sRGBTransferOETF"];default:return Je("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function cf(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),a=(n.getShaderInfoLog(e)||"").trim();if(i&&a==="")return"";const r=/ERROR: 0:(\d+)/.exec(a);if(r){const o=parseInt(r[1]);return t.toUpperCase()+`

`+a+`

`+A1(n.getShaderSource(e),o)}else return a}function P1(n,e){const t=R1(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const C1={[oh]:"Linear",[ch]:"Reinhard",[lh]:"Cineon",[md]:"ACESFilmic",[uh]:"AgX",[fh]:"Neutral",[dh]:"Custom"};function I1(n,e){const t=C1[e];return t===void 0?(Je("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Vr=new O;function k1(){ft.getLuminanceCoefficients(Vr);const n=Vr.x.toFixed(4),e=Vr.y.toFixed(4),t=Vr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function L1(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Fa).join(`
`)}function D1(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function N1(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const a=n.getActiveAttrib(e,s),r=a.name;let o=1;a.type===n.FLOAT_MAT2&&(o=2),a.type===n.FLOAT_MAT3&&(o=3),a.type===n.FLOAT_MAT4&&(o=4),t[r]={type:a.type,location:n.getAttribLocation(e,r),locationSize:o}}return t}function Fa(n){return n!==""}function lf(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function df(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const U1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ol(n){return n.replace(U1,O1)}function O1(n,e){const t=rt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Ol(t)}const F1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function uf(n){return n.replace(F1,B1)}function B1(n,e,t,i){let s="";for(let a=parseInt(e);a<parseInt(t);a++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return s}function ff(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}const z1={[Va]:"SHADOWMAP_TYPE_PCF",[Oa]:"SHADOWMAP_TYPE_VSM"};function H1(n){return z1[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const G1={[Es]:"ENVMAP_MODE_REFRACTION"};function V1(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":G1[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const W1={[rh]:"ENVMAP_BLENDING_MULTIPLY",[mm]:"ENVMAP_BLENDING_MIX",[gm]:"ENVMAP_BLENDING_ADD"};function Z1(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":W1[n.combine]||"ENVMAP_BLENDING_NONE"}function $1(n,e,t,i){const s=n.getContext(),a=t.defines;let r=t.vertexShader,o=t.fragmentShader;const c=H1(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",d=V1(t),f=Z1(t),u=L1(t),h=D1(a),_=s.createProgram();let y,m,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h].filter(Fa).join(`
`),y.length>0&&(y+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h].filter(Fa).join(`
`),m.length>0&&(m+=`
`)):(y=[ff(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Fa).join(`
`),m=[ff(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+d:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==zi?"#define TONE_MAPPING":"",t.toneMapping!==zi?rt.tonemapping_pars_fragment:"",t.toneMapping!==zi?I1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",rt.colorspace_pars_fragment,P1("linearToOutputTexel",t.outputColorSpace),k1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Fa).join(`
`)),r=Ol(r),r=lf(r,t),r=df(r,t),o=Ol(o),o=lf(o,t),o=df(o,t),r=uf(r),o=uf(o),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,y=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,m=["#define varying in",t.glslVersion===mu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===mu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const v=p+y+r,b=p+m+o,w=rf(s,s.VERTEX_SHADER,v),P=rf(s,s.FRAGMENT_SHADER,b);s.attachShader(_,w),s.attachShader(_,P),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function S(M){if(n.debug.checkShaderErrors){const k=s.getProgramInfoLog(_)||"",L=s.getShaderInfoLog(w)||"",D=s.getShaderInfoLog(P)||"",G=k.trim(),U=L.trim(),V=D.trim();let H=!0,J=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(H=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,_,w,P);else{const Y=cf(s,w,"vertex"),ee=cf(s,P,"fragment");mt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+M.name+`
Material Type: `+M.type+`

Program Info Log: `+G+`
`+Y+`
`+ee)}else G!==""?Je("WebGLProgram: Program Info Log:",G):(U===""||V==="")&&(J=!1);J&&(M.diagnostics={runnable:H,programLog:G,vertexShader:{log:U,prefix:y},fragmentShader:{log:V,prefix:m}})}s.deleteShader(w),s.deleteShader(P),g=new io(s,_),T=N1(s,_)}let g;this.getUniforms=function(){return g===void 0&&S(this),g};let T;this.getAttributes=function(){return T===void 0&&S(this),T};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(_,E1)),R},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=T1++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=w,this.fragmentShader=P,this}let X1=0;class q1{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){const s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new Y1(e),t.set(e,i)),i}}class Y1{constructor(e){this.id=X1++,this.code=e,this.usedTimes=0}}function K1(n){return n===Ts||n===mo||n===go}function J1(n,e,t,i,s,a){const r=new Md,o=new q1,c=new Set,l=[],d=new Map,f=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function h(g){return c.add(g),g===0?"uv":`uv${g}`}function _(g,T,R,M,k,L){const D=M.fog,G=k.geometry,U=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?M.environment:null,V=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,H=e.get(g.envMap||U,V),J=u[g.type];let Y=i.precision;g.precision!==null&&(Y=i.getMaxPrecision(g.precision),Y!==g.precision&&Je("WebGLProgram.getParameters:",g.precision,"not supported, using",Y,"instead."));const ee=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,de=ee!==void 0?ee.length:0;let Ee=0;G.morphAttributes.position!==void 0&&(Ee=1),G.morphAttributes.normal!==void 0&&(Ee=2),G.morphAttributes.color!==void 0&&(Ee=3);let je,j,ge,Se;if(J){const _e=mi[J];je=_e.vertexShader,j=_e.fragmentShader}else{je=g.vertexShader,j=g.fragmentShader;const _e=o.getVertexShaderStage(g),st=o.getFragmentShaderStage(g);o.update(g,_e,st),ge=_e.id,Se=st.id}const Le=n.getRenderTarget(),he=n.state.buffers.depth.getReversed(),We=k.isInstancedMesh===!0,Nt=k.isBatchedMesh===!0,De=!!g.map,ht=!!g.matcap,wt=!!H,it=wt&&H.isPMREMTexture===!0,Zt=!!g.aoMap,Et=!!g.lightMap,dn=!!g.bumpMap&&g.wireframe===!1,Tt=!!g.normalMap,sn=!!g.displacementMap,Bt=!!g.emissiveMap,yn=!!g.metalnessMap,Cn=!!g.roughnessMap,an=g.anisotropy>0,B=g.clearcoat>0,un=g.diffuseRoughness>0,Mt=g.dispersion>0,At=g.retroreflectivity>0,pe=g.iridescence>0,xt=g.sheen>0,Ge=g.transmission>0,$e=an&&!!g.anisotropyMap,I=B&&!!g.clearcoatMap,E=B&&!!g.clearcoatNormalMap,W=B&&!!g.clearcoatRoughnessMap,ce=un&&!!g.diffuseRoughnessMap,ie=pe&&!!g.iridescenceMap,ue=pe&&!!g.iridescenceThicknessMap,me=xt&&!!g.sheenColorMap,te=xt&&!!g.sheenRoughnessMap,ne=!!g.specularMap,N=!!g.specularColorMap,$=!!g.specularIntensityMap,C=Ge&&!!g.transmissionMap,z=Ge&&!!g.thicknessMap,K=!!g.gradientMap,ae=!!g.alphaMap,oe=g.alphaTest>0,fe=!!g.alphaHash,Ce=!!g.extensions;let se=zi;g.toneMapped&&(Le===null||Le.isXRRenderTarget===!0)&&(se=n.toneMapping);const Ke=it?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,Ae={shaderID:J,shaderType:g.type,shaderName:g.name,vertexShader:je,fragmentShader:j,defines:g.defines,customVertexShaderID:ge,customFragmentShaderID:Se,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:Y,batching:Nt,batchingColor:Nt&&k._colorsTexture!==null,instancing:We,instancingColor:We&&k.instanceColor!==null,instancingMorph:We&&k.morphTexture!==null,outputColorSpace:Le===null?n.outputColorSpace:Le.isXRRenderTarget===!0?Le.texture.colorSpace:ft.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:De,matcap:ht,envMap:wt,envMapMode:wt&&H.mapping,envMapPMREM:it,envMapMaxLod:it?Ke.length-1:null,envMapSize:it?Ke[0].width:null,aoMap:Zt,lightMap:Et,bumpMap:dn,normalMap:Tt,displacementMap:sn,emissiveMap:Bt,normalMapObjectSpace:Tt&&g.normalMapType===ym,normalMapTangentSpace:Tt&&g.normalMapType===Ll,packedNormalMap:Tt&&g.normalMapType===Ll&&K1(g.normalMap.format),metalnessMap:yn,roughnessMap:Cn,anisotropy:an,anisotropyMap:$e,clearcoat:B,clearcoatMap:I,clearcoatNormalMap:E,clearcoatRoughnessMap:W,diffuseRoughness:un,diffuseRoughnessMap:ce,dispersion:Mt,retroreflection:At,iridescence:pe,iridescenceMap:ie,iridescenceThicknessMap:ue,sheen:xt,sheenColorMap:me,sheenRoughnessMap:te,specularMap:ne,specularColorMap:N,specularIntensityMap:$,transmission:Ge,transmissionMap:C,thicknessMap:z,gradientMap:K,opaque:g.transparent===!1&&g.blending===Wa&&g.alphaToCoverage===!1,alphaMap:ae,alphaTest:oe,alphaHash:fe,combine:g.combine,mapUv:De&&h(g.map.channel),aoMapUv:Zt&&h(g.aoMap.channel),lightMapUv:Et&&h(g.lightMap.channel),bumpMapUv:dn&&h(g.bumpMap.channel),normalMapUv:Tt&&h(g.normalMap.channel),displacementMapUv:sn&&h(g.displacementMap.channel),emissiveMapUv:Bt&&h(g.emissiveMap.channel),metalnessMapUv:yn&&h(g.metalnessMap.channel),roughnessMapUv:Cn&&h(g.roughnessMap.channel),anisotropyMapUv:$e&&h(g.anisotropyMap.channel),clearcoatMapUv:I&&h(g.clearcoatMap.channel),clearcoatNormalMapUv:E&&h(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&h(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ce&&h(g.diffuseRoughnessMap.channel),iridescenceMapUv:ie&&h(g.iridescenceMap.channel),iridescenceThicknessMapUv:ue&&h(g.iridescenceThicknessMap.channel),sheenColorMapUv:me&&h(g.sheenColorMap.channel),sheenRoughnessMapUv:te&&h(g.sheenRoughnessMap.channel),specularMapUv:ne&&h(g.specularMap.channel),specularColorMapUv:N&&h(g.specularColorMap.channel),specularIntensityMapUv:$&&h(g.specularIntensityMap.channel),transmissionMapUv:C&&h(g.transmissionMap.channel),thicknessMapUv:z&&h(g.thicknessMap.channel),alphaMapUv:ae&&h(g.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(Tt||an),vertexNormals:!!G.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!G.attributes.uv&&(De||ae),fog:!!D,useFog:g.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||G.attributes.normal===void 0&&Tt===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:he,skinning:k.isSkinnedMesh===!0,hasPositionAttribute:G.attributes.position!==void 0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:de,morphTextureStride:Ee,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbeGrids:L.filter(_e=>_e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:g.dithering,shadowMapEnabled:n.shadowMap.enabled&&R.length>0,shadowMapType:n.shadowMap.type,toneMapping:se,decodeVideoTexture:De&&g.map.isVideoTexture===!0&&ft.getTransfer(g.map.colorSpace)===St,decodeVideoTextureEmissive:Bt&&g.emissiveMap.isVideoTexture===!0&&ft.getTransfer(g.emissiveMap.colorSpace)===St,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===Xt,flipSided:g.side===Dn,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:Ce&&g.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ce&&g.extensions.multiDraw===!0||Nt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Ae.vertexUv1s=c.has(1),Ae.vertexUv2s=c.has(2),Ae.vertexUv3s=c.has(3),c.clear(),Ae}function y(g){const T=[];if(g.shaderID?T.push(g.shaderID):(T.push(g.customVertexShaderID),T.push(g.customFragmentShaderID)),g.defines!==void 0)for(const R in g.defines)T.push(R),T.push(g.defines[R]);return g.isRawShaderMaterial===!1&&(m(T,g),p(T,g)),T.push(g.customProgramCacheKey),T.join()}function m(g,T){g.push(T.precision),g.push(T.outputColorSpace),g.push(T.envMapMode),g.push(T.envMapPMREM),g.push(T.envMapMaxLod),g.push(T.envMapSize),g.push(T.mapUv),g.push(T.alphaMapUv),g.push(T.lightMapUv),g.push(T.aoMapUv),g.push(T.bumpMapUv),g.push(T.normalMapUv),g.push(T.displacementMapUv),g.push(T.emissiveMapUv),g.push(T.metalnessMapUv),g.push(T.roughnessMapUv),g.push(T.anisotropyMapUv),g.push(T.clearcoatMapUv),g.push(T.clearcoatNormalMapUv),g.push(T.clearcoatRoughnessMapUv),g.push(T.diffuseRoughnessMapUv),g.push(T.iridescenceMapUv),g.push(T.iridescenceThicknessMapUv),g.push(T.sheenColorMapUv),g.push(T.sheenRoughnessMapUv),g.push(T.specularMapUv),g.push(T.specularColorMapUv),g.push(T.specularIntensityMapUv),g.push(T.transmissionMapUv),g.push(T.thicknessMapUv),g.push(T.combine),g.push(T.fogExp2),g.push(T.sizeAttenuation),g.push(T.morphTargetsCount),g.push(T.numSunLights),g.push(T.numDirLights),g.push(T.numPointLights),g.push(T.numSpotLights),g.push(T.numSpotLightMaps),g.push(T.numHemiLights),g.push(T.numRectAreaLights),g.push(T.numSunLightShadows),g.push(T.numDirLightShadows),g.push(T.numPointLightShadows),g.push(T.numSpotLightShadows),g.push(T.numSpotLightShadowsWithMaps),g.push(T.numLightProbeGrids),g.push(T.shadowMapType),g.push(T.toneMapping),g.push(T.numClippingPlanes),g.push(T.numClipIntersection),g.push(T.depthPacking)}function p(g,T){r.disableAll(),T.instancing&&r.enable(0),T.instancingColor&&r.enable(1),T.instancingMorph&&r.enable(2),T.matcap&&r.enable(3),T.envMap&&r.enable(4),T.normalMapObjectSpace&&r.enable(5),T.normalMapTangentSpace&&r.enable(6),T.clearcoat&&r.enable(7),T.iridescence&&r.enable(8),T.alphaTest&&r.enable(9),T.vertexColors&&r.enable(10),T.vertexAlphas&&r.enable(11),T.vertexUv1s&&r.enable(12),T.vertexUv2s&&r.enable(13),T.vertexUv3s&&r.enable(14),T.vertexTangents&&r.enable(15),T.anisotropy&&r.enable(16),T.alphaHash&&r.enable(17),T.batching&&r.enable(18),T.dispersion&&r.enable(19),T.retroreflection&&r.enable(24),T.diffuseRoughness&&r.enable(25),T.batchingColor&&r.enable(20),T.gradientMap&&r.enable(21),T.packedNormalMap&&r.enable(22),T.vertexNormals&&r.enable(23),g.push(r.mask),r.disableAll(),T.fog&&r.enable(0),T.useFog&&r.enable(1),T.flatShading&&r.enable(2),T.logarithmicDepthBuffer&&r.enable(3),T.reversedDepthBuffer&&r.enable(4),T.skinning&&r.enable(5),T.morphTargets&&r.enable(6),T.morphNormals&&r.enable(7),T.morphColors&&r.enable(8),T.premultipliedAlpha&&r.enable(9),T.shadowMapEnabled&&r.enable(10),T.doubleSided&&r.enable(11),T.flipSided&&r.enable(12),T.useDepthPacking&&r.enable(13),T.dithering&&r.enable(14),T.transmission&&r.enable(15),T.sheen&&r.enable(16),T.opaque&&r.enable(17),T.pointsUvs&&r.enable(18),T.decodeVideoTexture&&r.enable(19),T.decodeVideoTextureEmissive&&r.enable(20),T.alphaToCoverage&&r.enable(21),T.numLightProbeGrids>0&&r.enable(22),T.hasPositionAttribute&&r.enable(23),g.push(r.mask)}function v(g){const T=u[g.type];let R;if(T){const M=mi[T];R=_0.clone(M.uniforms)}else R=g.uniforms;return R}function b(g,T){let R=d.get(T);return R!==void 0?++R.usedTimes:(R=new $1(n,T,g,s),l.push(R),d.set(T,R)),R}function w(g){if(--g.usedTimes===0){const T=l.indexOf(g);l[T]=l[l.length-1],l.pop(),d.delete(g.cacheKey),g.destroy()}}function P(g){o.remove(g)}function S(){o.dispose()}return{getParameters:_,getProgramCacheKey:y,getUniforms:v,acquireProgram:b,releaseProgram:w,releaseShaderCache:P,programs:l,dispose:S}}function Q1(){let n=new WeakMap;function e(r){return n.has(r)}function t(r){let o=n.get(r);return o===void 0&&(o={},n.set(r,o)),o}function i(r){n.delete(r)}function s(r,o,c){n.get(r)[o]=c}function a(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:a}}function j1(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function hf(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function pf(){const n=[];let e=0;const t=[],i=[],s=[];function a(){e=0,t.length=0,i.length=0,s.length=0}function r(u){let h=0;return u.isInstancedMesh&&(h+=2),u.isSkinnedMesh&&(h+=1),h}function o(u,h,_,y,m,p){let v=n[e];return v===void 0?(v={id:u.id,object:u,geometry:h,material:_,materialVariant:r(u),groupOrder:y,renderOrder:u.renderOrder,z:m,group:p},n[e]=v):(v.id=u.id,v.object=u,v.geometry=h,v.material=_,v.materialVariant=r(u),v.groupOrder=y,v.renderOrder=u.renderOrder,v.z=m,v.group=p),e++,v}function c(u,h,_,y,m,p,v){v.reversedDepth===!0&&(m=-m);const b=o(u,h,_,y,m,p);_.transmission>0?i.push(b):_.transparent===!0?s.push(b):t.push(b)}function l(u,h,_,y,m,p){const v=o(u,h,_,y,m,p);_.transmission>0?i.unshift(v):_.transparent===!0?s.unshift(v):t.unshift(v)}function d(u,h){t.length>1&&t.sort(u||j1),i.length>1&&i.sort(h||hf),s.length>1&&s.sort(h||hf)}function f(){for(let u=e,h=n.length;u<h;u++){const _=n[u];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:t,transmissive:i,transparent:s,init:a,push:c,unshift:l,finish:f,sort:d}}function ey(){let n=new WeakMap;function e(i,s){const a=n.get(i);let r;return a===void 0?(r=new pf,n.set(i,[r])):s>=a.length?(r=new pf,a.push(r)):r=a[s],r}function t(){n=new WeakMap}return{get:e,dispose:t}}function ty(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new O,color:new et};break;case"SpotLight":t={position:new O,direction:new O,color:new et,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new O,color:new et,distance:0,decay:0};break;case"HemisphereLight":t={direction:new O,skyColor:new et,groundColor:new et};break;case"RectAreaLight":t={color:new et,position:new O,halfWidth:new O,halfHeight:new O};break}return n[e.id]=t,t}}}function ny(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let iy=0;function sy(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function ay(n){const e=new ty,t=ny(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new O,a=new Lt,r=new Lt;function o(l){let d=0,f=0,u=0,h=0,_=0,y=0,m=0,p=0,v=0,b=0,w=0,P=0,S=0,g=0,T=0,R=0;l.sort(sy);for(let k=0,L=l.length;k<L;k++){const D=l[k],G=D.color,U=D.intensity,V=D.distance;let H=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===Ts?H=D.shadow.map.texture:H=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)d+=G.r*U,f+=G.g*U,u+=G.b*U;else if(D.isSunLight){const J=e.get(D);if(J.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const Y=D.shadow,ee=t.get(D);ee.shadowIntensity=Y.intensity,ee.shadowBias=Y.bias,ee.shadowNormalBias=Y.normalBias,ee.shadowRadius=Y.radius,ee.shadowMapSize.copy(Y.mapSize).multiply(Y.getFrameExtents()),i.sunShadow[_]=ee,i.sunShadowMap[_]=H;const de=Y.getViewportCount();for(let Ee=0;Ee<de;Ee++)i.sunShadowMatrix[y+Ee]=Y.getMatrix(Ee),i.sunShadowCascade[y+Ee]=Y._cascadeData[Ee];y+=de,_++}i.sun[h]=J,h++}else if(D.isDirectionalLight){const J=e.get(D);if(J.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const Y=D.shadow,ee=t.get(D);ee.shadowIntensity=Y.intensity,ee.shadowBias=Y.bias,ee.shadowNormalBias=Y.normalBias,ee.shadowRadius=Y.radius,ee.shadowMapSize=Y.mapSize,i.directionalShadow[m]=ee,i.directionalShadowMap[m]=H,i.directionalShadowMatrix[m]=D.shadow.matrix,P++}i.directional[m]=J,m++}else if(D.isSpotLight){const J=e.get(D);J.position.setFromMatrixPosition(D.matrixWorld),J.color.copy(G).multiplyScalar(U),J.distance=V,J.coneCos=Math.cos(D.angle),J.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),J.decay=D.decay,i.spot[v]=J;const Y=D.shadow;if(D.map&&(i.spotLightMap[T]=D.map,T++,Y.updateMatrices(D),D.castShadow&&R++),i.spotLightMatrix[v]=Y.matrix,D.castShadow){const ee=t.get(D);ee.shadowIntensity=Y.intensity,ee.shadowBias=Y.bias,ee.shadowNormalBias=Y.normalBias,ee.shadowRadius=Y.radius,ee.shadowMapSize=Y.mapSize,i.spotShadow[v]=ee,i.spotShadowMap[v]=H,g++}v++}else if(D.isRectAreaLight){const J=e.get(D);J.color.copy(G).multiplyScalar(U),J.halfWidth.set(D.width*.5,0,0),J.halfHeight.set(0,D.height*.5,0),i.rectArea[b]=J,b++}else if(D.isPointLight){const J=e.get(D);if(J.color.copy(D.color).multiplyScalar(D.intensity),J.distance=D.distance,J.decay=D.decay,D.castShadow){const Y=D.shadow,ee=t.get(D);ee.shadowIntensity=Y.intensity,ee.shadowBias=Y.bias,ee.shadowNormalBias=Y.normalBias,ee.shadowRadius=Y.radius,ee.shadowMapSize=Y.mapSize,ee.shadowCameraNear=Y.camera.near,ee.shadowCameraFar=Y.camera.far,i.pointShadow[p]=ee,i.pointShadowMap[p]=H,i.pointShadowMatrix[p]=D.shadow.matrix,S++}i.point[p]=J,p++}else if(D.isHemisphereLight){const J=e.get(D);J.skyColor.copy(D.color).multiplyScalar(U),J.groundColor.copy(D.groundColor).multiplyScalar(U),i.hemi[w]=J,w++}}b>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=xe.LTC_FLOAT_1,i.rectAreaLTC2=xe.LTC_FLOAT_2):(i.rectAreaLTC1=xe.LTC_HALF_1,i.rectAreaLTC2=xe.LTC_HALF_2)),i.ambient[0]=d,i.ambient[1]=f,i.ambient[2]=u;const M=i.hash;(M.sunLength!==h||M.directionalLength!==m||M.pointLength!==p||M.spotLength!==v||M.rectAreaLength!==b||M.hemiLength!==w||M.numSunShadows!==_||M.numDirectionalShadows!==P||M.numPointShadows!==S||M.numSpotShadows!==g||M.numSpotMaps!==T)&&(i.sun.length=h,i.directional.length=m,i.spot.length=v,i.rectArea.length=b,i.point.length=p,i.hemi.length=w,i.sunShadow.length=_,i.sunShadowMap.length=_,i.sunShadowMatrix.length=y,i.sunShadowCascade.length=y,i.directionalShadow.length=P,i.directionalShadowMap.length=P,i.directionalShadowMatrix.length=P,i.pointShadow.length=S,i.pointShadowMap.length=S,i.pointShadowMatrix.length=S,i.spotShadow.length=g,i.spotShadowMap.length=g,i.spotLightMatrix.length=g+T-R,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=R,M.sunLength=h,M.directionalLength=m,M.pointLength=p,M.spotLength=v,M.rectAreaLength=b,M.hemiLength=w,M.numSunShadows=_,M.numDirectionalShadows=P,M.numPointShadows=S,M.numSpotShadows=g,M.numSpotMaps=T,i.version=iy++)}function c(l,d){let f=0,u=0,h=0,_=0,y=0,m=0;const p=d.matrixWorldInverse;for(let v=0,b=l.length;v<b;v++){const w=l[v];if(w.isSunLight){const P=i.sun[f];P.direction.setFromMatrixPosition(w.matrixWorld),P.direction.transformDirection(p),f++}else if(w.isDirectionalLight){const P=i.directional[u];P.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),P.direction.sub(s),P.direction.transformDirection(p),u++}else if(w.isSpotLight){const P=i.spot[_];P.position.setFromMatrixPosition(w.matrixWorld),P.position.applyMatrix4(p),P.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),P.direction.sub(s),P.direction.transformDirection(p),_++}else if(w.isRectAreaLight){const P=i.rectArea[y];P.position.setFromMatrixPosition(w.matrixWorld),P.position.applyMatrix4(p),r.identity(),a.copy(w.matrixWorld),a.premultiply(p),r.extractRotation(a),P.halfWidth.set(w.width*.5,0,0),P.halfHeight.set(0,w.height*.5,0),P.halfWidth.applyMatrix4(r),P.halfHeight.applyMatrix4(r),y++}else if(w.isPointLight){const P=i.point[h];P.position.setFromMatrixPosition(w.matrixWorld),P.position.applyMatrix4(p),h++}else if(w.isHemisphereLight){const P=i.hemi[m];P.direction.setFromMatrixPosition(w.matrixWorld),P.direction.transformDirection(p),m++}}}return{setup:o,setupView:c,state:i}}function mf(n){const e=new ay(n),t=[],i=[],s=[];function a(f){d.camera=f,t.length=0,i.length=0,s.length=0}function r(f){f.isLightProbeGrid?s.push(f):t.push(f)}function o(f){i.push(f)}function c(){e.setup(t),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function l(f){e.setupView(t,f)}const d={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:d,setupLights:c,setupLightsView:l,pushLight:r,pushShadow:o}}function ry(n){let e=new WeakMap;function t(s,a=0){const r=e.get(s);let o;return r===void 0?(o=new mf(n),e.set(s,[o])):a>=r.length?(o=new mf(n),r.push(o)):o=r[a],o}function i(){e=new WeakMap}return{get:t,dispose:i}}const oy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,cy=`uniform sampler2D shadow_pass;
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
}`,ly=[new O(1,0,0),new O(-1,0,0),new O(0,1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1)],dy=[new O(0,-1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1),new O(0,-1,0),new O(0,-1,0)],gf=new Lt,Na=new O,Nc=new O;function uy(n,e,t){let i=new ja;const s=new Te,a=new Te,r=new Ot,o=new S0,c=new w0,l={},d=t.maxTextureSize,f={[bs]:Dn,[Dn]:bs,[Xt]:Xt},u=new As({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Te},radius:{value:4}},vertexShader:oy,fragmentShader:cy}),h=u.clone();h.defines.HORIZONTAL_PASS=1;const _=new vn;_.setAttribute("position",new os(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const y=new x(_,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Va;let p=this.type;this.render=function(S,g,T){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;this.type===Kp&&(Je("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Va);const R=n.getRenderTarget(),M=n.getActiveCubeFace(),k=n.getActiveMipmapLevel(),L=n.state;L.setBlending(ia),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);const D=p!==this.type;D&&g.traverse(function(G){G.material&&(Array.isArray(G.material)?G.material.forEach(U=>U.needsUpdate=!0):G.material.needsUpdate=!0)});for(let G=0,U=S.length;G<U;G++){const V=S[G],H=V.shadow;if(H===void 0){Je("WebGLShadowMap:",V,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);const J=H.getFrameExtents();s.multiply(J),a.copy(H.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(a.x=Math.floor(d/J.x),s.x=a.x*J.x,H.mapSize.x=a.x),s.y>d&&(a.y=Math.floor(d/J.y),s.y=a.y*J.y,H.mapSize.y=a.y));const Y=n.state.buffers.depth.getReversed();if(H.camera._reversedDepth=Y,H.map===null||D===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===Oa){if(V.isPointLight){Je("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new yi(s.x,s.y,{format:Ts,type:Mi,minFilter:In,magFilter:In,generateMipmaps:!1}),H.map.texture.name=V.name+".shadowMap",H.map.depthTexture=new da(s.x,s.y,ii),H.map.depthTexture.name=V.name+".shadowMapDepth",H.map.depthTexture.format=$i,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Gt,H.map.depthTexture.magFilter=Gt}else V.isPointLight?(H.map=new Ld(s.x),H.map.depthTexture=new Oh(s.x,wi)):(H.map=new yi(s.x,s.y),H.map.depthTexture=new da(s.x,s.y,wi)),H.map.depthTexture.name=V.name+".shadowMap",H.map.depthTexture.format=$i,this.type===Va?(H.map.depthTexture.compareFunction=Y?wh:Sh,H.map.depthTexture.minFilter=In,H.map.depthTexture.magFilter=In):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Gt,H.map.depthTexture.magFilter=Gt);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==s.x||H.map.height!==s.y)&&H.map.setSize(s.x,s.y);const ee=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();V.isPointLight!==!0&&H.updateMatrices(V,T);const de=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:T.layers;for(let Ee=0;Ee<ee;Ee++){const je=H.getCamera(Ee);if(V.isPointLight){const j=H.camera,ge=H.matrix,Se=V.distance||j.far;Se!==j.far&&(j.far=Se,j.updateProjectionMatrix()),Na.setFromMatrixPosition(V.matrixWorld),j.position.copy(Na),Nc.copy(j.position),Nc.add(ly[Ee]),j.up.copy(dy[Ee]),j.lookAt(Nc),j.updateMatrixWorld(),ge.makeTranslation(-Na.x,-Na.y,-Na.z),gf.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),H._frustum.setFromProjectionMatrix(gf,j.coordinateSystem,j.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)n.setRenderTarget(H.map,Ee),n.clear();else{Ee===0&&(n.setRenderTarget(H.map),n.clear());const j=H.getViewport(Ee);r.set(a.x*j.x,a.y*j.y,a.x*j.z,a.y*j.w),L.viewport(r)}i=H.getFrustum(Ee),w(g,T,je,V,de,this.type)}H.isPointLightShadow!==!0&&this.type===Oa&&v(H,T),H.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(R,M,k)};function v(S,g){const T=e.update(y);u.defines.VSM_SAMPLES!==S.blurSamples&&(u.defines.VSM_SAMPLES=S.blurSamples,h.defines.VSM_SAMPLES=S.blurSamples,u.needsUpdate=!0,h.needsUpdate=!0),S.mapPass===null?S.mapPass=new yi(s.x,s.y,{format:Ts,type:Mi}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),u.uniforms.shadow_pass.value=S.map.depthTexture,u.uniforms.resolution.value.set(S.map.width,S.map.height),u.uniforms.radius.value=S.radius,n.setRenderTarget(S.mapPass),n.clear(),n.renderBufferDirect(g,null,T,u,y,null),h.uniforms.shadow_pass.value=S.mapPass.texture,h.uniforms.resolution.value.set(S.map.width,S.map.height),h.uniforms.radius.value=S.radius,n.setRenderTarget(S.map),n.clear(),n.renderBufferDirect(g,null,T,h,y,null)}function b(S,g,T,R){let M=null;const k=T.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(k!==void 0)M=k;else if(M=T.isPointLight===!0?c:o,n.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){const L=M.uuid,D=g.uuid;let G=l[L];G===void 0&&(G={},l[L]=G);let U=G[D];U===void 0&&(U=M.clone(),G[D]=U,g.addEventListener("dispose",P)),M=U}if(M.visible=g.visible,M.wireframe=g.wireframe,R===Oa?M.side=g.shadowSide!==null?g.shadowSide:g.side:M.side=g.shadowSide!==null?g.shadowSide:f[g.side],M.alphaMap=g.alphaMap,M.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,M.map=g.map,M.clipShadows=g.clipShadows,M.clippingPlanes=g.clippingPlanes,M.clipIntersection=g.clipIntersection,M.displacementMap=g.displacementMap,M.displacementScale=g.displacementScale,M.displacementBias=g.displacementBias,M.wireframeLinewidth=g.wireframeLinewidth,M.linewidth=g.linewidth,T.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const L=n.properties.get(M);L.light=T}return M}function w(S,g,T,R,M,k){if(S.visible===!1)return;if(S.layers.test(M)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&k===Oa)&&(!S.frustumCulled||S.intersectsFrustum(i))){S.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,S.matrixWorld);const G=e.update(S),U=S.material;if(Array.isArray(U)){const V=G.groups;for(let H=0,J=V.length;H<J;H++){const Y=V[H],ee=U[Y.materialIndex];if(ee&&ee.visible){const de=b(S,ee,R,k);S.onBeforeShadow(n,S,g,T,G,de,Y),n.renderBufferDirect(T,null,G,de,S,Y),S.onAfterShadow(n,S,g,T,G,de,Y)}}}else if(U.visible){const V=b(S,U,R,k);S.onBeforeShadow(n,S,g,T,G,V,null),n.renderBufferDirect(T,null,G,V,S,null),S.onAfterShadow(n,S,g,T,G,V,null)}}const D=S.children;for(let G=0,U=D.length;G<U;G++)w(D[G],g,T,R,M,k)}function P(S){S.target.removeEventListener("dispose",P);for(const T in l){const R=l[T],M=S.target.uuid;M in R&&(R[M].dispose(),delete R[M])}}}function fy(n,e){function t(){let C=!1;const z=new Ot;let K=null;const ae=new Ot(0,0,0,0);return{setMask:function(oe){K!==oe&&!C&&(n.colorMask(oe,oe,oe,oe),K=oe)},setLocked:function(oe){C=oe},setClear:function(oe,fe,Ce,se,Ke){Ke===!0&&(oe*=se,fe*=se,Ce*=se),z.set(oe,fe,Ce,se),ae.equals(z)===!1&&(n.clearColor(oe,fe,Ce,se),ae.copy(z))},reset:function(){C=!1,K=null,ae.set(-1,0,0,0)}}}function i(){let C=!1,z=!1,K=null,ae=null,oe=null;return{setReversed:function(fe){if(z!==fe){const Ce=e.get("EXT_clip_control");fe?Ce.clipControlEXT(Ce.LOWER_LEFT_EXT,Ce.ZERO_TO_ONE_EXT):Ce.clipControlEXT(Ce.LOWER_LEFT_EXT,Ce.NEGATIVE_ONE_TO_ONE_EXT),z=fe;const se=oe;oe=null,this.setClear(se)}},getReversed:function(){return z},setTest:function(fe){fe?he(n.DEPTH_TEST):We(n.DEPTH_TEST)},setMask:function(fe){K!==fe&&!C&&(n.depthMask(fe),K=fe)},setFunc:function(fe){if(z&&(fe=Pm[fe]),ae!==fe){switch(fe){case Yc:n.depthFunc(n.NEVER);break;case Kc:n.depthFunc(n.ALWAYS);break;case Jc:n.depthFunc(n.LESS);break;case Ya:n.depthFunc(n.LEQUAL);break;case Qc:n.depthFunc(n.EQUAL);break;case jc:n.depthFunc(n.GEQUAL);break;case el:n.depthFunc(n.GREATER);break;case tl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ae=fe}},setLocked:function(fe){C=fe},setClear:function(fe){oe!==fe&&(oe=fe,z&&(fe=1-fe),n.clearDepth(fe))},reset:function(){C=!1,K=null,ae=null,oe=null,z=!1}}}function s(){let C=!1,z=null,K=null,ae=null,oe=null,fe=null,Ce=null,se=null,Ke=null;return{setTest:function(Ae){C||(Ae?he(n.STENCIL_TEST):We(n.STENCIL_TEST))},setMask:function(Ae){z!==Ae&&!C&&(n.stencilMask(Ae),z=Ae)},setFunc:function(Ae,_e,st){(K!==Ae||ae!==_e||oe!==st)&&(n.stencilFunc(Ae,_e,st),K=Ae,ae=_e,oe=st)},setOp:function(Ae,_e,st){(fe!==Ae||Ce!==_e||se!==st)&&(n.stencilOp(Ae,_e,st),fe=Ae,Ce=_e,se=st)},setLocked:function(Ae){C=Ae},setClear:function(Ae){Ke!==Ae&&(n.clearStencil(Ae),Ke=Ae)},reset:function(){C=!1,z=null,K=null,ae=null,oe=null,fe=null,Ce=null,se=null,Ke=null}}}const a=new t,r=new i,o=new s;let c={};const l=new WeakMap;let d={},f={},u={},h=new WeakMap,_=[],y=null,m=!1,p=null,v=null,b=null,w=null,P=null,S=null,g=null,T=new et(0,0,0),R=0,M=!1,k=null,L=null,D=null,G=null,U=null;const V=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let H=!1,J=0;const Y=n.getParameter(n.VERSION);Y.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(Y)[1]),H=J>=1):Y.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),H=J>=2);let ee=null,de={};const Ee=n.getParameter(n.SCISSOR_BOX),je=n.getParameter(n.VIEWPORT),j=new Ot().fromArray(Ee),ge=new Ot().fromArray(je);function Se(C,z,K,ae){const oe=new Uint8Array(4),fe=n.createTexture();n.bindTexture(C,fe),n.texParameteri(C,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(C,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ce=0;Ce<K;Ce++)C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY?n.texImage3D(z,0,n.RGBA,1,1,ae,0,n.RGBA,n.UNSIGNED_BYTE,oe):n.texImage2D(z+Ce,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,oe);return fe}const Le={};Le[n.TEXTURE_2D]=Se(n.TEXTURE_2D,n.TEXTURE_2D,1),Le[n.TEXTURE_CUBE_MAP]=Se(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Le[n.TEXTURE_2D_ARRAY]=Se(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Le[n.TEXTURE_3D]=Se(n.TEXTURE_3D,n.TEXTURE_3D,1,1),a.setClear(0,0,0,1),r.setClear(1),o.setClear(0),he(n.DEPTH_TEST),r.setFunc(Ya),Tt(!1),sn(uu),he(n.CULL_FACE),Et(ia);function he(C){d[C]!==!0&&(n.enable(C),d[C]=!0)}function We(C){d[C]!==!1&&(n.disable(C),d[C]=!1)}function Nt(C,z){return C===n.FRAMEBUFFER?u[n.DRAW_FRAMEBUFFER]===z&&u[n.READ_FRAMEBUFFER]===z?!1:(n.bindFramebuffer(n.FRAMEBUFFER,z),u[n.DRAW_FRAMEBUFFER]=z,u[n.READ_FRAMEBUFFER]=z,!0):u[C]===z?!1:(n.bindFramebuffer(C,z),u[C]=z,!0)}function De(C){return C===n.FRAMEBUFFER&&(C=n.DRAW_FRAMEBUFFER),u[C]||null}function ht(C,z){let K=_,ae=!1;if(C){K=h.get(z),K===void 0&&(K=[],h.set(z,K));const oe=C.textures;if(K.length!==oe.length||K[0]!==n.COLOR_ATTACHMENT0){for(let fe=0,Ce=oe.length;fe<Ce;fe++)K[fe]=n.COLOR_ATTACHMENT0+fe;K.length=oe.length,ae=!0}}else K[0]!==n.BACK&&(K[0]=n.BACK,ae=!0);ae&&n.drawBuffers(K)}function wt(C){return y!==C?(n.useProgram(C),y=C,!0):!1}const it={[js]:n.FUNC_ADD,[Qp]:n.FUNC_SUBTRACT,[jp]:n.FUNC_REVERSE_SUBTRACT};it[em]=n.MIN,it[tm]=n.MAX;const Zt={[nm]:n.ZERO,[im]:n.ONE,[sm]:n.SRC_COLOR,[sh]:n.SRC_ALPHA,[dm]:n.SRC_ALPHA_SATURATE,[cm]:n.DST_COLOR,[rm]:n.DST_ALPHA,[am]:n.ONE_MINUS_SRC_COLOR,[ah]:n.ONE_MINUS_SRC_ALPHA,[lm]:n.ONE_MINUS_DST_COLOR,[om]:n.ONE_MINUS_DST_ALPHA,[um]:n.CONSTANT_COLOR,[fm]:n.ONE_MINUS_CONSTANT_COLOR,[hm]:n.CONSTANT_ALPHA,[pm]:n.ONE_MINUS_CONSTANT_ALPHA};function Et(C,z,K,ae,oe,fe,Ce,se,Ke,Ae){if(C===ia){m===!0&&(We(n.BLEND),m=!1);return}if(m===!1&&(he(n.BLEND),m=!0),C!==Jp){if(C!==p||Ae!==M){if((v!==js||P!==js)&&(n.blendEquation(n.FUNC_ADD),v=js,P=js),Ae)switch(C){case Wa:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case qc:n.blendFunc(n.ONE,n.ONE);break;case fu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case hu:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:mt("WebGLState: Invalid blending: ",C);break}else switch(C){case Wa:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case qc:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case fu:mt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case hu:mt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:mt("WebGLState: Invalid blending: ",C);break}b=null,w=null,S=null,g=null,T.set(0,0,0),R=0,p=C,M=Ae}return}oe=oe||z,fe=fe||K,Ce=Ce||ae,(z!==v||oe!==P)&&(n.blendEquationSeparate(it[z],it[oe]),v=z,P=oe),(K!==b||ae!==w||fe!==S||Ce!==g)&&(n.blendFuncSeparate(Zt[K],Zt[ae],Zt[fe],Zt[Ce]),b=K,w=ae,S=fe,g=Ce),(se.equals(T)===!1||Ke!==R)&&(n.blendColor(se.r,se.g,se.b,Ke),T.copy(se),R=Ke),p=C,M=!1}function dn(C,z){C.side===Xt?We(n.CULL_FACE):he(n.CULL_FACE);let K=C.side===Dn;z&&(K=!K),Tt(K),C.blending===Wa&&C.transparent===!1?Et(ia):Et(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),r.setFunc(C.depthFunc),r.setTest(C.depthTest),r.setMask(C.depthWrite),a.setMask(C.colorWrite);const ae=C.stencilWrite;o.setTest(ae),ae&&(o.setMask(C.stencilWriteMask),o.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),o.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass)),yn(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?he(n.SAMPLE_ALPHA_TO_COVERAGE):We(n.SAMPLE_ALPHA_TO_COVERAGE)}function Tt(C){k!==C&&(C?n.frontFace(n.CW):n.frontFace(n.CCW),k=C)}function sn(C){C!==qp?(he(n.CULL_FACE),C!==L&&(C===uu?n.cullFace(n.BACK):C===Yp?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):We(n.CULL_FACE),L=C}function Bt(C){C!==D&&(H&&n.lineWidth(C),D=C)}function yn(C,z,K){C?(he(n.POLYGON_OFFSET_FILL),(G!==z||U!==K)&&(G=z,U=K,r.getReversed()&&(z=-z,K=-K),n.polygonOffset(z,K))):We(n.POLYGON_OFFSET_FILL)}function Cn(C){C?he(n.SCISSOR_TEST):We(n.SCISSOR_TEST)}function an(C){C===void 0&&(C=n.TEXTURE0+V-1),ee!==C&&(n.activeTexture(C),ee=C)}function B(C,z,K){K===void 0&&(ee===null?K=n.TEXTURE0+V-1:K=ee);let ae=de[K];ae===void 0&&(ae={type:void 0,texture:void 0},de[K]=ae),(ae.type!==C||ae.texture!==z)&&(ee!==K&&(n.activeTexture(K),ee=K),n.bindTexture(C,z||Le[C]),ae.type=C,ae.texture=z)}function un(){const C=de[ee];C!==void 0&&C.type!==void 0&&(n.bindTexture(C.type,null),C.type=void 0,C.texture=void 0)}function Mt(){try{n.compressedTexImage2D(...arguments)}catch(C){mt("WebGLState:",C)}}function At(){try{n.compressedTexImage3D(...arguments)}catch(C){mt("WebGLState:",C)}}function pe(){try{n.texSubImage2D(...arguments)}catch(C){mt("WebGLState:",C)}}function xt(){try{n.texSubImage3D(...arguments)}catch(C){mt("WebGLState:",C)}}function Ge(){try{n.compressedTexSubImage2D(...arguments)}catch(C){mt("WebGLState:",C)}}function $e(){try{n.compressedTexSubImage3D(...arguments)}catch(C){mt("WebGLState:",C)}}function I(){try{n.texStorage2D(...arguments)}catch(C){mt("WebGLState:",C)}}function E(){try{n.texStorage3D(...arguments)}catch(C){mt("WebGLState:",C)}}function W(){try{n.texImage2D(...arguments)}catch(C){mt("WebGLState:",C)}}function ce(){try{n.texImage3D(...arguments)}catch(C){mt("WebGLState:",C)}}function ie(C){return f[C]!==void 0?f[C]:n.getParameter(C)}function ue(C,z){f[C]!==z&&(n.pixelStorei(C,z),f[C]=z)}function me(C){j.equals(C)===!1&&(n.scissor(C.x,C.y,C.z,C.w),j.copy(C))}function te(C){ge.equals(C)===!1&&(n.viewport(C.x,C.y,C.z,C.w),ge.copy(C))}function ne(C,z){let K=l.get(z);K===void 0&&(K=new WeakMap,l.set(z,K));let ae=K.get(C);ae===void 0&&(ae=n.getUniformBlockIndex(z,C.name),n.uniformBlockBinding(z,ae,ae),K.set(C,ae))}function N(C,z,K){const oe=l.get(z).get(C);c[oe]!==K&&(n.bindBufferBase(n.UNIFORM_BUFFER,oe,K),c[oe]=K)}function $(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),r.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),d={},f={},ee=null,de={},u={},c={},h=new WeakMap,_=[],y=null,m=!1,p=null,v=null,b=null,w=null,P=null,S=null,g=null,T=new et(0,0,0),R=0,M=!1,k=null,L=null,D=null,G=null,U=null,j.set(0,0,n.canvas.width,n.canvas.height),ge.set(0,0,n.canvas.width,n.canvas.height),a.reset(),r.reset(),o.reset()}return{buffers:{color:a,depth:r,stencil:o},enable:he,disable:We,bindFramebuffer:Nt,getBoundFramebuffer:De,drawBuffers:ht,useProgram:wt,setBlending:Et,setMaterial:dn,setFlipSided:Tt,setCullFace:sn,setLineWidth:Bt,setPolygonOffset:yn,setScissorTest:Cn,activeTexture:an,bindTexture:B,unbindTexture:un,compressedTexImage2D:Mt,compressedTexImage3D:At,texImage2D:W,texImage3D:ce,pixelStorei:ue,getParameter:ie,updateUBOMapping:ne,uniformBlockBinding:N,texStorage2D:I,texStorage3D:E,texSubImage2D:pe,texSubImage3D:xt,compressedTexSubImage2D:Ge,compressedTexSubImage3D:$e,scissor:me,viewport:te,reset:$}}function hy(n,e,t,i,s,a,r){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Te,d=new WeakMap,f=new Set;let u;const h=new WeakMap,_=new Set,y=new FinalizationRegistry(I=>_.delete(I));let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(I,E){return m?new OffscreenCanvas(I,E):yo("canvas")}function v(I,E,W){let ce=1;const ie=$e(I);if((ie.width>W||ie.height>W)&&(ce=W/Math.max(ie.width,ie.height)),ce<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){const ue=Math.floor(ce*ie.width),me=Math.floor(ce*ie.height);u===void 0&&(u=p(ue,me));const te=E?p(ue,me):u;return te.width=ue,te.height=me,te.getContext("2d").drawImage(I,0,0,ue,me),Je("WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+ue+"x"+me+")."),te}else return"data"in I&&Je("WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+")."),I;return I}function b(I){return I.type===ii&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:I.generateMipmaps}function w(I){n.generateMipmap(I)}function P(I){return I.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?n.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function S(I,E,W,ce,ie,ue=!1){if(I!==null){if(n[I]!==void 0)return n[I];Je("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let me;ce&&(me=e.get("EXT_texture_norm16"),me||Je("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let te=E;if(E===n.RED&&(W===n.FLOAT&&(te=n.R32F),W===n.HALF_FLOAT&&(te=n.R16F),W===n.UNSIGNED_BYTE&&(te=n.R8),W===n.UNSIGNED_SHORT&&me&&(te=me.R16_EXT),W===n.SHORT&&me&&(te=me.R16_SNORM_EXT)),E===n.RED_INTEGER&&(W===n.UNSIGNED_BYTE&&(te=n.R8UI),W===n.UNSIGNED_SHORT&&(te=n.R16UI),W===n.UNSIGNED_INT&&(te=n.R32UI),W===n.BYTE&&(te=n.R8I),W===n.SHORT&&(te=n.R16I),W===n.INT&&(te=n.R32I)),E===n.RG&&(W===n.FLOAT&&(te=n.RG32F),W===n.HALF_FLOAT&&(te=n.RG16F),W===n.UNSIGNED_BYTE&&(te=n.RG8),W===n.UNSIGNED_SHORT&&me&&(te=me.RG16_EXT),W===n.SHORT&&me&&(te=me.RG16_SNORM_EXT)),E===n.RG_INTEGER&&(W===n.UNSIGNED_BYTE&&(te=n.RG8UI),W===n.UNSIGNED_SHORT&&(te=n.RG16UI),W===n.UNSIGNED_INT&&(te=n.RG32UI),W===n.BYTE&&(te=n.RG8I),W===n.SHORT&&(te=n.RG16I),W===n.INT&&(te=n.RG32I)),E===n.RGB_INTEGER&&(W===n.UNSIGNED_BYTE&&(te=n.RGB8UI),W===n.UNSIGNED_SHORT&&(te=n.RGB16UI),W===n.UNSIGNED_INT&&(te=n.RGB32UI),W===n.BYTE&&(te=n.RGB8I),W===n.SHORT&&(te=n.RGB16I),W===n.INT&&(te=n.RGB32I)),E===n.RGBA_INTEGER&&(W===n.UNSIGNED_BYTE&&(te=n.RGBA8UI),W===n.UNSIGNED_SHORT&&(te=n.RGBA16UI),W===n.UNSIGNED_INT&&(te=n.RGBA32UI),W===n.BYTE&&(te=n.RGBA8I),W===n.SHORT&&(te=n.RGBA16I),W===n.INT&&(te=n.RGBA32I)),E===n.RGB&&(W===n.UNSIGNED_SHORT&&me&&(te=me.RGB16_EXT),W===n.SHORT&&me&&(te=me.RGB16_SNORM_EXT),W===n.UNSIGNED_INT_5_9_9_9_REV&&(te=n.RGB9_E5),W===n.UNSIGNED_INT_10F_11F_11F_REV&&(te=n.R11F_G11F_B10F)),E===n.RGBA){const ne=ue?vo:ft.getTransfer(ie);W===n.FLOAT&&(te=n.RGBA32F),W===n.HALF_FLOAT&&(te=n.RGBA16F),W===n.UNSIGNED_BYTE&&(te=ne===St?n.SRGB8_ALPHA8:n.RGBA8),W===n.UNSIGNED_SHORT&&me&&(te=me.RGBA16_EXT),W===n.SHORT&&me&&(te=me.RGBA16_SNORM_EXT),W===n.UNSIGNED_SHORT_4_4_4_4&&(te=n.RGBA4),W===n.UNSIGNED_SHORT_5_5_5_1&&(te=n.RGB5_A1)}return(te===n.R16F||te===n.R32F||te===n.RG16F||te===n.RG32F||te===n.RGBA16F||te===n.RGBA32F)&&e.get("EXT_color_buffer_float"),te}function g(I,E){let W;return I?E===null||E===wi||E===la?W=n.DEPTH24_STENCIL8:E===ii?W=n.DEPTH32F_STENCIL8:E===Ja&&(W=n.DEPTH24_STENCIL8,Je("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===wi||E===la?W=n.DEPTH_COMPONENT24:E===ii?W=n.DEPTH_COMPONENT32F:E===Ja&&(W=n.DEPTH_COMPONENT16),W}function T(I,E){return b(I)===!0||I.isFramebufferTexture&&I.minFilter!==Gt&&I.minFilter!==In?Math.log2(Math.max(E.width,E.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?E.mipmaps.length:1}function R(I){const E=new WeakRef(I);i.get(I).__ref=E,_.add(E),y.register(I,E,E)}function M(I){const E=i.get(I).__ref;E!==void 0&&(_.delete(E),y.unregister(E))}function k(I){D(I.target)}function L(I){G(I.target)}function D(I){I.removeEventListener("dispose",k),M(I),V(I),I.isVideoTexture&&d.delete(I),I.isHTMLTexture&&f.delete(I)}function G(I){I.removeEventListener("dispose",L),M(I),J(I)}function U(){for(const I of _){const E=I.deref();E!==void 0&&(E.isRenderTarget===!0?G(E):D(E))}_.clear(),f.clear()}function V(I){const E=i.get(I);if(E.__webglInit===void 0)return;const W=I.source,ce=h.get(W);if(ce){const ie=ce[E.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&H(I),Object.keys(ce).length===0&&h.delete(W)}i.remove(I)}function H(I){const E=i.get(I);n.deleteTexture(E.__webglTexture);const W=I.source,ce=h.get(W);delete ce[E.__cacheKey],r.memory.textures--}function J(I){const E=i.get(I);E.__depthDisposeCallback&&E.__depthDisposeCallback();const W=I.depthTexture;if(W&&W.renderTarget===I&&D(W),I.isWebGLCubeRenderTarget)for(let ie=0;ie<6;ie++){if(Array.isArray(E.__webglFramebuffer[ie]))for(let ue=0;ue<E.__webglFramebuffer[ie].length;ue++)n.deleteFramebuffer(E.__webglFramebuffer[ie][ue]);else n.deleteFramebuffer(E.__webglFramebuffer[ie]);E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer[ie])}else{if(Array.isArray(E.__webglFramebuffer))for(let ie=0;ie<E.__webglFramebuffer.length;ie++)n.deleteFramebuffer(E.__webglFramebuffer[ie]);else n.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&n.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let ie=0;ie<E.__webglColorRenderbuffer.length;ie++)E.__webglColorRenderbuffer[ie]&&n.deleteRenderbuffer(E.__webglColorRenderbuffer[ie]);E.__webglDepthRenderbuffer&&n.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const ce=I.textures;for(let ie=0,ue=ce.length;ie<ue;ie++){const me=i.get(ce[ie]);me.__webglTexture&&(n.deleteTexture(me.__webglTexture),r.memory.textures--),i.remove(ce[ie])}i.remove(I)}let Y=0;function ee(){Y=0}function de(){return Y}function Ee(I){Y=I}function je(){const I=Y;return I>=s.maxTextures&&Je("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+s.maxTextures),Y+=1,I}function j(I){const E=[];return E.push(I.wrapS),E.push(I.wrapT),E.push(I.wrapR||0),E.push(I.magFilter),E.push(I.minFilter),E.push(I.anisotropy),E.push(I.internalFormat),E.push(I.format),E.push(I.type),E.push(I.generateMipmaps),E.push(I.mipmapsAutoUpdate),E.push(I.premultiplyAlpha),E.push(I.flipY),E.push(I.unpackAlignment),E.push(I.colorSpace),E.join()}function ge(I,E){const W=i.get(I);if(I.isVideoTexture&&xt(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&W.__version!==I.version){const ce=I.image;if(ce===null)Je("WebGLRenderer: Texture marked for update but no image data found.");else if(ce.complete===!1)Je("WebGLRenderer: Texture marked for update but image is incomplete");else{Et(W,I,E);return}}else I.isExternalTexture&&(W.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,W.__webglTexture,n.TEXTURE0+E)}function Se(I,E){const W=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&W.__version!==I.version){Et(W,I,E);return}else I.isExternalTexture&&(W.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,W.__webglTexture,n.TEXTURE0+E)}function Le(I,E){const W=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&W.__version!==I.version){Et(W,I,E);return}t.bindTexture(n.TEXTURE_3D,W.__webglTexture,n.TEXTURE0+E)}function he(I,E){const W=i.get(I);if(I.version>0&&W.__version!==I.version){dn(W,I,E);return}t.bindTexture(n.TEXTURE_CUBE_MAP,W.__webglTexture,n.TEXTURE0+E)}const We={[Ka]:n.REPEAT,[Oi]:n.CLAMP_TO_EDGE,[nl]:n.MIRRORED_REPEAT},Nt={[Gt]:n.NEAREST,[ic]:n.NEAREST_MIPMAP_NEAREST,[pu]:n.NEAREST_MIPMAP_LINEAR,[In]:n.LINEAR,[_m]:n.LINEAR_MIPMAP_NEAREST,[ca]:n.LINEAR_MIPMAP_LINEAR},De={[Sm]:n.NEVER,[Mh]:n.ALWAYS,[wm]:n.LESS,[Sh]:n.LEQUAL,[Mm]:n.EQUAL,[wh]:n.GEQUAL,[bm]:n.GREATER,[Em]:n.NOTEQUAL};function ht(I,E){let W=E.magFilter,ce=E.minFilter;if(E.type===ii&&E.format!==$i&&E.format!==Ni&&e.has("OES_texture_float_linear")===!1&&((W!==Gt||ce!==Gt&&ce!==ic)&&oi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),W=Gt,ce=ce!==Gt&&ce!==In&&E.mipmaps.length>0?ic:Gt),n.texParameteri(I,n.TEXTURE_WRAP_S,We[E.wrapS]),n.texParameteri(I,n.TEXTURE_WRAP_T,We[E.wrapT]),(I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY)&&n.texParameteri(I,n.TEXTURE_WRAP_R,We[E.wrapR]),n.texParameteri(I,n.TEXTURE_MAG_FILTER,Nt[W]),n.texParameteri(I,n.TEXTURE_MIN_FILTER,Nt[ce]),E.compareFunction&&(n.texParameteri(I,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(I,n.TEXTURE_COMPARE_FUNC,De[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Gt||E.minFilter!==pu&&E.minFilter!==ca||E.type===ii&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){const ie=e.get("EXT_texture_filter_anisotropic");n.texParameterf(I,ie.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function wt(I,E){let W=!1;I.__webglInit===void 0&&(I.__webglInit=!0,E.addEventListener("dispose",k),R(E));const ce=E.source;let ie=h.get(ce);ie===void 0&&(ie={},h.set(ce,ie));const ue=j(E);if(ue!==I.__cacheKey){ie[ue]===void 0&&(ie[ue]={texture:n.createTexture(),usedTimes:0},r.memory.textures++,W=!0),ie[ue].usedTimes++;const me=ie[I.__cacheKey];me!==void 0&&(ie[I.__cacheKey].usedTimes--,me.usedTimes===0&&H(E)),I.__cacheKey=ue,I.__webglTexture=ie[ue].texture}return W}function it(I,E,W){return Math.floor(Math.floor(I/W)/E)}function Zt(I,E,W,ce){const ue=I.updateRanges;if(ue.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,E.width,E.height,W,ce,E.data);else{ue.sort(($,C)=>$.start-C.start);let me=0;for(let $=1;$<ue.length;$++){const C=ue[me],z=ue[$],K=C.start+C.count,ae=it(z.start,E.width,4),oe=it(C.start,E.width,4);z.start<=K+1&&ae===oe&&it(z.start+z.count-1,E.width,4)===ae?C.count=Math.max(C.count,z.start+z.count-C.start):(++me,ue[me]=z)}ue.length=me+1;const te=t.getParameter(n.UNPACK_ROW_LENGTH),ne=t.getParameter(n.UNPACK_SKIP_PIXELS),N=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,E.width);for(let $=0,C=ue.length;$<C;$++){const z=ue[$],K=Math.floor(z.start/4),ae=Math.ceil(z.count/4),oe=K%E.width,fe=Math.floor(K/E.width),Ce=ae,se=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,oe),t.pixelStorei(n.UNPACK_SKIP_ROWS,fe),t.texSubImage2D(n.TEXTURE_2D,0,oe,fe,Ce,se,W,ce,E.data)}I.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,te),t.pixelStorei(n.UNPACK_SKIP_PIXELS,ne),t.pixelStorei(n.UNPACK_SKIP_ROWS,N)}}function Et(I,E,W){let ce=n.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(ce=n.TEXTURE_2D_ARRAY),E.isData3DTexture&&(ce=n.TEXTURE_3D);const ie=wt(I,E),ue=E.source;t.bindTexture(ce,I.__webglTexture,n.TEXTURE0+W);const me=i.get(ue);if(ue.version!==me.__version||ie===!0){if(t.activeTexture(n.TEXTURE0+W),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){const se=ft.getPrimaries(ft.workingColorSpace),Ke=E.colorSpace===is?null:ft.getPrimaries(E.colorSpace),Ae=E.colorSpace===is||se===Ke?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ae)}t.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment);let ne=v(E.image,!1,s.maxTextureSize);ne=Ge(E,ne);const N=a.convert(E.format,E.colorSpace),$=a.convert(E.type);let C=S(E.internalFormat,N,$,E.normalized,E.colorSpace,E.isVideoTexture);ht(ce,E);let z;const K=E.mipmaps,ae=E.isVideoTexture!==!0,oe=me.__version===void 0||ie===!0,fe=ue.dataReady,Ce=T(E,ne);if(E.isDepthTexture)C=g(E.format===Ni,E.type),oe&&(ae?t.texStorage2D(n.TEXTURE_2D,1,C,ne.width,ne.height):t.texImage2D(n.TEXTURE_2D,0,C,ne.width,ne.height,0,N,$,null));else if(E.isDataTexture)if(K.length>0){ae&&oe&&t.texStorage2D(n.TEXTURE_2D,Ce,C,K[0].width,K[0].height);for(let se=0,Ke=K.length;se<Ke;se++)z=K[se],ae?fe&&t.texSubImage2D(n.TEXTURE_2D,se,0,0,z.width,z.height,N,$,z.data):t.texImage2D(n.TEXTURE_2D,se,C,z.width,z.height,0,N,$,z.data);E.generateMipmaps=!1}else ae?(oe&&t.texStorage2D(n.TEXTURE_2D,Ce,C,ne.width,ne.height),fe&&Zt(E,ne,N,$)):t.texImage2D(n.TEXTURE_2D,0,C,ne.width,ne.height,0,N,$,ne.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){ae&&oe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ce,C,K[0].width,K[0].height,ne.depth);for(let se=0,Ke=K.length;se<Ke;se++)if(z=K[se],E.format!==_i)if(N!==null)if(ae){if(fe)if(E.layerUpdates.size>0){const Ae=qu(z.width,z.height,E.format,E.type);for(const _e of E.layerUpdates){const st=z.data.subarray(_e*Ae/z.data.BYTES_PER_ELEMENT,(_e+1)*Ae/z.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,se,0,0,_e,z.width,z.height,1,N,st)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,se,0,0,0,z.width,z.height,ne.depth,N,z.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,se,C,z.width,z.height,ne.depth,0,z.data,0,0);else Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ae?fe&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,se,0,0,0,z.width,z.height,ne.depth,N,$,z.data):t.texImage3D(n.TEXTURE_2D_ARRAY,se,C,z.width,z.height,ne.depth,0,N,$,z.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{ae&&oe&&t.texStorage2D(n.TEXTURE_2D,Ce,C,K[0].width,K[0].height);for(let se=0,Ke=K.length;se<Ke;se++)z=K[se],E.format!==_i?N!==null?ae?fe&&t.compressedTexSubImage2D(n.TEXTURE_2D,se,0,0,z.width,z.height,N,z.data):t.compressedTexImage2D(n.TEXTURE_2D,se,C,z.width,z.height,0,z.data):Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ae?fe&&t.texSubImage2D(n.TEXTURE_2D,se,0,0,z.width,z.height,N,$,z.data):t.texImage2D(n.TEXTURE_2D,se,C,z.width,z.height,0,N,$,z.data)}else if(E.isDataArrayTexture)if(ae){if(oe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ce,C,ne.width,ne.height,ne.depth),fe)if(E.layerUpdates.size>0){const se=qu(ne.width,ne.height,E.format,E.type);for(const Ke of E.layerUpdates){const Ae=ne.data.subarray(Ke*se/ne.data.BYTES_PER_ELEMENT,(Ke+1)*se/ne.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Ke,ne.width,ne.height,1,N,$,Ae)}E.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ne.width,ne.height,ne.depth,N,$,ne.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,C,ne.width,ne.height,ne.depth,0,N,$,ne.data);else if(E.isData3DTexture)ae?(oe&&t.texStorage3D(n.TEXTURE_3D,Ce,C,ne.width,ne.height,ne.depth),fe&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ne.width,ne.height,ne.depth,N,$,ne.data)):t.texImage3D(n.TEXTURE_3D,0,C,ne.width,ne.height,ne.depth,0,N,$,ne.data);else if(E.isFramebufferTexture){if(oe)if(ae)t.texStorage2D(n.TEXTURE_2D,Ce,C,ne.width,ne.height);else{let se=ne.width,Ke=ne.height;for(let Ae=0;Ae<Ce;Ae++)t.texImage2D(n.TEXTURE_2D,Ae,C,se,Ke,0,N,$,null),se>>=1,Ke>>=1}}else if(E.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){const se=n.canvas;if(se.getAttribute("content")!=="drawable"&&se.setAttribute("content","drawable"),ne.hasAttribute("drawable")||ne.setAttribute("drawable",""),ne.parentNode!==se){se.appendChild(ne),f.add(E),se.onpaint=st=>{const Yt=st.changedElements;for(const Kn of f)Yt.includes(Kn.image)&&(Kn.needsUpdate=!0)},se.requestPaint();return}let Ke;try{Ke=se.getElementImageDefaultSize(ne)}catch(st){if(st.name!=="InvalidStateError")throw st;se.requestPaint();return}const Ae=Math.ceil(Ke.width),_e=Math.ceil(Ke.height);if(Ae===0||_e===0)return;(oe||I.__width!==Ae||I.__height!==_e)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Ae,_e,0,n.RGBA,n.UNSIGNED_BYTE,null),I.__width=Ae,I.__height=_e),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,ne,{width:Ae,height:_e}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(K.length>0){if(ae&&oe){const se=$e(K[0]);t.texStorage2D(n.TEXTURE_2D,Ce,C,se.width,se.height)}for(let se=0,Ke=K.length;se<Ke;se++)z=K[se],ae?fe&&t.texSubImage2D(n.TEXTURE_2D,se,0,0,N,$,z):t.texImage2D(n.TEXTURE_2D,se,C,N,$,z);E.generateMipmaps=!1}else if(ae){if(oe){const se=$e(ne);t.texStorage2D(n.TEXTURE_2D,Ce,C,se.width,se.height)}fe&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,N,$,ne)}else t.texImage2D(n.TEXTURE_2D,0,C,N,$,ne);b(E)&&E.mipmapsAutoUpdate===!0&&w(ce),me.__version=ue.version,E.onUpdate&&E.onUpdate(E)}I.__version=E.version}function dn(I,E,W){if(E.image.length!==6)return;const ce=wt(I,E),ie=E.source;t.bindTexture(n.TEXTURE_CUBE_MAP,I.__webglTexture,n.TEXTURE0+W);const ue=i.get(ie);if(ie.version!==ue.__version||ce===!0){t.activeTexture(n.TEXTURE0+W);const me=ft.getPrimaries(ft.workingColorSpace),te=E.colorSpace===is?null:ft.getPrimaries(E.colorSpace),ne=E.colorSpace===is||me===te?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ne);const N=E.isCompressedTexture||E.image[0].isCompressedTexture,$=E.image[0]&&E.image[0].isDataTexture,C=[];for(let _e=0;_e<6;_e++)!N&&!$?C[_e]=v(E.image[_e],!0,s.maxCubemapSize):C[_e]=$?E.image[_e].image:E.image[_e],C[_e]=Ge(E,C[_e]);const z=C[0],K=a.convert(E.format,E.colorSpace),ae=a.convert(E.type);let oe=S(E.internalFormat,K,ae,E.normalized,E.colorSpace);const fe=E.isVideoTexture!==!0,Ce=ue.__version===void 0||ce===!0,se=ie.dataReady;let Ke=T(E,z);ht(n.TEXTURE_CUBE_MAP,E);let Ae;if(E.isDepthTexture){if(oe=g(E.format===Ni,E.type),Ce)if(fe)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,oe,z.width,z.height);else for(let _e=0;_e<6;_e++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,oe,z.width,z.height,0,K,ae,null)}else if(N){fe&&Ce&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ke,oe,z.width,z.height);for(let _e=0;_e<6;_e++){Ae=C[_e].mipmaps;for(let st=0;st<Ae.length;st++){const Yt=Ae[st];E.format!==_i?K!==null?fe?se&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,st,0,0,Yt.width,Yt.height,K,Yt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,st,oe,Yt.width,Yt.height,0,Yt.data):Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):fe?se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,st,0,0,Yt.width,Yt.height,K,ae,Yt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,st,oe,Yt.width,Yt.height,0,K,ae,Yt.data)}}}else{if(Ae=E.mipmaps,fe&&Ce){Ae.length>0&&Ke++;const _e=$e(C[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ke,oe,_e.width,_e.height)}for(let _e=0;_e<6;_e++)if($){fe?se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,C[_e].width,C[_e].height,K,ae,C[_e].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,oe,C[_e].width,C[_e].height,0,K,ae,C[_e].data);for(let st=0;st<Ae.length;st++){const Kn=Ae[st].image[_e].image;fe?se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,st+1,0,0,Kn.width,Kn.height,K,ae,Kn.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,st+1,oe,Kn.width,Kn.height,0,K,ae,Kn.data)}}else{fe?se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,K,ae,C[_e]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,oe,K,ae,C[_e]);for(let st=0;st<Ae.length;st++){const Yt=Ae[st];fe?se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,st+1,0,0,K,ae,Yt.image[_e]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,st+1,oe,K,ae,Yt.image[_e])}}}b(E)&&E.mipmapsAutoUpdate===!0&&w(n.TEXTURE_CUBE_MAP),ue.__version=ie.version,E.onUpdate&&E.onUpdate(E)}I.__version=E.version}function Tt(I,E,W,ce,ie,ue){const me=a.convert(W.format,W.colorSpace),te=a.convert(W.type),ne=S(W.internalFormat,me,te,W.normalized,W.colorSpace),N=i.get(E),$=i.get(W);if($.__renderTarget=E,!N.__hasExternalTextures){const C=Math.max(1,E.width>>ue),z=Math.max(1,E.height>>ue);ie===n.TEXTURE_3D||ie===n.TEXTURE_2D_ARRAY?t.texImage3D(ie,ue,ne,C,z,E.depth,0,me,te,null):t.texImage2D(ie,ue,ne,C,z,0,me,te,null)}t.bindFramebuffer(n.FRAMEBUFFER,I),pe(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ce,ie,$.__webglTexture,0,At(E)):(ie===n.TEXTURE_2D||ie>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ce,ie,$.__webglTexture,ue),t.bindFramebuffer(n.FRAMEBUFFER,null)}function sn(I,E,W){if(n.bindRenderbuffer(n.RENDERBUFFER,I),E.depthBuffer){const ce=E.depthTexture,ie=ce&&ce.isDepthTexture?ce.type:null,ue=g(E.stencilBuffer,ie),me=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;pe(E)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,At(E),ue,E.width,E.height):W?n.renderbufferStorageMultisample(n.RENDERBUFFER,At(E),ue,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,ue,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,me,n.RENDERBUFFER,I)}else{const ce=E.textures;for(let ie=0;ie<ce.length;ie++){const ue=ce[ie],me=a.convert(ue.format,ue.colorSpace),te=a.convert(ue.type),ne=S(ue.internalFormat,me,te,ue.normalized,ue.colorSpace);pe(E)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,At(E),ne,E.width,E.height):W?n.renderbufferStorageMultisample(n.RENDERBUFFER,At(E),ne,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,ne,E.width,E.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Bt(I,E,W){const ce=E.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,I),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const ie=i.get(E.depthTexture);ie.__renderTarget=E;const ue=ce?E.depthTexture.image[0]:E.depthTexture.image;(!ie.__webglTexture||ue.width!==E.width||ue.height!==E.height)&&(ue.width=E.width,ue.height=E.height,E.depthTexture.needsUpdate=!0),ce?he(E.depthTexture,0):ge(E.depthTexture,0);const me=ie.__webglTexture,te=At(E),ne=ce?n.TEXTURE_CUBE_MAP_POSITIVE_X+W:n.TEXTURE_2D,N=E.depthTexture.format===Ni?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(E.depthTexture.format===$i)pe(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,N,ne,me,0,te):n.framebufferTexture2D(n.FRAMEBUFFER,N,ne,me,0);else if(E.depthTexture.format===Ni)pe(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,N,ne,me,0,te):n.framebufferTexture2D(n.FRAMEBUFFER,N,ne,me,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function yn(I){const E=i.get(I),W=I.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==I.depthTexture){const ce=I.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),ce){const ie=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,ce.removeEventListener("dispose",ie)};ce.addEventListener("dispose",ie),E.__depthDisposeCallback=ie}E.__boundDepthTexture=ce}if(I.depthTexture&&!E.__autoAllocateDepthBuffer)if(W)for(let ce=0;ce<6;ce++)Bt(E.__webglFramebuffer[ce],I,ce);else I.texture.mipmaps.length>0?Bt(E.__webglFramebuffer[0],I,0):Bt(E.__webglFramebuffer,I,0);else if(W){E.__webglDepthbuffer=[];for(let ce=0;ce<6;ce++)if(t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[ce]),E.__webglDepthbuffer[ce]===void 0)E.__webglDepthbuffer[ce]=n.createRenderbuffer(),sn(E.__webglDepthbuffer[ce],I,!1);else{const ie=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ue=E.__webglDepthbuffer[ce];n.bindRenderbuffer(n.RENDERBUFFER,ue),n.framebufferRenderbuffer(n.FRAMEBUFFER,ie,n.RENDERBUFFER,ue)}}else if(I.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=n.createRenderbuffer(),sn(E.__webglDepthbuffer,I,!1);else{const ie=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ue=E.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ue),n.framebufferRenderbuffer(n.FRAMEBUFFER,ie,n.RENDERBUFFER,ue)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Cn(I,E,W){const ce=i.get(I);E!==void 0&&Tt(ce.__webglFramebuffer,I,I.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),W!==void 0&&yn(I)}function an(I){const E=I.texture,W=i.get(I),ce=i.get(E);I.addEventListener("dispose",L),R(I);const ie=I.textures,ue=I.isWebGLCubeRenderTarget===!0,me=ie.length>1;if(me||(ce.__webglTexture===void 0&&(ce.__webglTexture=n.createTexture()),ce.__version=E.version,r.memory.textures++),ue){W.__webglFramebuffer=[];for(let te=0;te<6;te++)if(E.mipmaps.length>0){W.__webglFramebuffer[te]=[];for(let ne=0;ne<E.mipmaps.length;ne++)W.__webglFramebuffer[te][ne]=n.createFramebuffer()}else W.__webglFramebuffer[te]=n.createFramebuffer()}else{if(E.mipmaps.length>0){W.__webglFramebuffer=[];for(let te=0;te<E.mipmaps.length;te++)W.__webglFramebuffer[te]=n.createFramebuffer()}else W.__webglFramebuffer=n.createFramebuffer();if(me)for(let te=0,ne=ie.length;te<ne;te++){const N=i.get(ie[te]);N.__webglTexture===void 0&&(N.__webglTexture=n.createTexture(),r.memory.textures++)}if(I.samples>0&&pe(I)===!1){W.__webglMultisampledFramebuffer=n.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let te=0;te<ie.length;te++){const ne=ie[te];W.__webglColorRenderbuffer[te]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,W.__webglColorRenderbuffer[te]);const N=a.convert(ne.format,ne.colorSpace),$=a.convert(ne.type),C=S(ne.internalFormat,N,$,ne.normalized,ne.colorSpace,I.isXRRenderTarget===!0),z=At(I);n.renderbufferStorageMultisample(n.RENDERBUFFER,z,C,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+te,n.RENDERBUFFER,W.__webglColorRenderbuffer[te])}n.bindRenderbuffer(n.RENDERBUFFER,null),I.depthBuffer&&(W.__webglDepthRenderbuffer=n.createRenderbuffer(),sn(W.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ue){t.bindTexture(n.TEXTURE_CUBE_MAP,ce.__webglTexture),ht(n.TEXTURE_CUBE_MAP,E);for(let te=0;te<6;te++)if(E.mipmaps.length>0)for(let ne=0;ne<E.mipmaps.length;ne++)Tt(W.__webglFramebuffer[te][ne],I,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+te,ne);else Tt(W.__webglFramebuffer[te],I,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+te,0);b(E)?w(n.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}else if(me){for(let te=0,ne=ie.length;te<ne;te++){const N=ie[te],$=i.get(N);let C=n.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(C=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(C,$.__webglTexture),ht(C,N),Tt(W.__webglFramebuffer,I,N,n.COLOR_ATTACHMENT0+te,C,0),b(N)&&w(C)}t.unbindTexture()}else{let te=n.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(te=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(te,ce.__webglTexture),ht(te,E),E.mipmaps.length>0)for(let ne=0;ne<E.mipmaps.length;ne++)Tt(W.__webglFramebuffer[ne],I,E,n.COLOR_ATTACHMENT0,te,ne);else Tt(W.__webglFramebuffer,I,E,n.COLOR_ATTACHMENT0,te,0);b(E)?w(te):E.mipmaps.length>0&&n.texParameteri(te,n.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}I.depthBuffer&&yn(I)}function B(I){const E=I.textures;for(let W=0,ce=E.length;W<ce;W++){const ie=E[W];if(b(ie)&&ie.mipmapsAutoUpdate===!0){const ue=P(I),me=i.get(ie).__webglTexture;t.bindTexture(ue,me),w(ue),t.unbindTexture()}}}const un=[];function Mt(I){if(I.samples>0){if(pe(I)===!1){const E=I.textures,W=I.width,ce=I.height;let ie=n.COLOR_BUFFER_BIT;const ue=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,me=i.get(I),te=E.length>1;if(te)for(let N=0;N<E.length;N++)t.bindFramebuffer(n.FRAMEBUFFER,me.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+N,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,me.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+N,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,me.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,me.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,me.__webglFramebuffer);for(let N=0;N<E.length;N++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(ie|=n.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(ie|=n.STENCIL_BUFFER_BIT)),te){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,me.__webglColorRenderbuffer[N]);const $=i.get(E[N]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,$,0)}n.blitFramebuffer(0,0,W,ce,0,0,W,ce,ie,n.NEAREST),c===!0&&(un.length=0,un.push(n.COLOR_ATTACHMENT0+N),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&un.push(ue),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,un))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),te)for(let N=0;N<E.length;N++){t.bindFramebuffer(n.FRAMEBUFFER,me.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+N,n.RENDERBUFFER,me.__webglColorRenderbuffer[N]);const $=i.get(E[N]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,me.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+N,n.TEXTURE_2D,$,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,me.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&c){const E=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[E])}}}function At(I){return Math.min(s.maxSamples,I.samples)}function pe(I){const E=i.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function xt(I){const E=r.render.frame;d.get(I)!==E&&(d.set(I,E),I.update())}function Ge(I,E){const W=I.colorSpace,ce=I.format,ie=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||W!==_o&&W!==is&&(ft.getTransfer(W)===St?(ce!==_i||ie!==Gn)&&Je("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):mt("WebGLTextures: Unsupported texture color space:",W)),E}function $e(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(l.width=I.naturalWidth||I.width,l.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(l.width=I.displayWidth,l.height=I.displayHeight):(l.width=I.width,l.height=I.height),l}this.allocateTextureUnit=je,this.resetTextureUnits=ee,this.getTextureUnits=de,this.setTextureUnits=Ee,this.setTexture2D=ge,this.setTexture2DArray=Se,this.setTexture3D=Le,this.setTextureCube=he,this.rebindTextures=Cn,this.setupRenderTarget=an,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=Mt,this.setupDepthRenderbuffer=yn,this.setupFrameBufferTexture=Tt,this.useMultisampledRTT=pe,this.dispose=U}function py(n,e){function t(i,s=is){let a;const r=ft.getTransfer(s);if(i===Gn)return n.UNSIGNED_BYTE;if(i===_d)return n.UNSIGNED_SHORT_4_4_4_4;if(i===vd)return n.UNSIGNED_SHORT_5_5_5_1;if(i===gh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===_h)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===ph)return n.BYTE;if(i===mh)return n.SHORT;if(i===Ja)return n.UNSIGNED_SHORT;if(i===gd)return n.INT;if(i===wi)return n.UNSIGNED_INT;if(i===ii)return n.FLOAT;if(i===Mi)return n.HALF_FLOAT;if(i===vh)return n.ALPHA;if(i===yh)return n.RGB;if(i===_i)return n.RGBA;if(i===$i)return n.DEPTH_COMPONENT;if(i===Ni)return n.DEPTH_STENCIL;if(i===xh)return n.RED;if(i===yd)return n.RED_INTEGER;if(i===Ts)return n.RG;if(i===xd)return n.RG_INTEGER;if(i===Sd)return n.RGBA_INTEGER;if(i===jr||i===eo||i===to||i===no)if(r===St)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(i===jr)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===eo)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===to)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===no)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(i===jr)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===eo)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===to)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===no)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===il||i===sl||i===al||i===rl)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(i===il)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===sl)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===al)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===rl)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ol||i===cl||i===ll||i===dl||i===ul||i===mo||i===fl)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(i===ol||i===cl)return r===St?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===ll)return r===St?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(i===dl)return a.COMPRESSED_R11_EAC;if(i===ul)return a.COMPRESSED_SIGNED_R11_EAC;if(i===mo)return a.COMPRESSED_RG11_EAC;if(i===fl)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===hl||i===pl||i===ml||i===gl||i===_l||i===vl||i===yl||i===xl||i===Sl||i===wl||i===Ml||i===bl||i===El||i===Tl)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(i===hl)return r===St?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===pl)return r===St?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ml)return r===St?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===gl)return r===St?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===_l)return r===St?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===vl)return r===St?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===yl)return r===St?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===xl)return r===St?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Sl)return r===St?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===wl)return r===St?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ml)return r===St?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===bl)return r===St?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===El)return r===St?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Tl)return r===St?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Al||i===Rl||i===Pl)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(i===Al)return r===St?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Rl)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Pl)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Cl||i===Il||i===go||i===kl)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(i===Cl)return a.COMPRESSED_RED_RGTC1_EXT;if(i===Il)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===go)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===kl)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===la?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const my=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,gy=`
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

}`;class _y{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new Fh(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new As({vertexShader:my,fragmentShader:gy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new x(new kt(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class vy extends Ds{constructor(e,t){super();const i=this;let s=null,a=1,r=null,o="local-floor",c=1,l=null,d=null,f=null,u=null,h=null,_=null;const y=typeof XRWebGLBinding<"u",m=new _y,p={},v=t.getContextAttributes();let b=null,w=null;const P=[],S=[],g=new Te;let T=null,R=null;const M=new Zn;M.viewport=new Ot;const k=new Zn;k.viewport=new Ot;const L=[M,k],D=new E0;let G=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let ge=P[j];return ge===void 0&&(ge=new pc,P[j]=ge),ge.getTargetRaySpace()},this.getControllerGrip=function(j){let ge=P[j];return ge===void 0&&(ge=new pc,P[j]=ge),ge.getGripSpace()},this.getHand=function(j){let ge=P[j];return ge===void 0&&(ge=new pc,P[j]=ge),ge.getHandSpace()};function V(j){const ge=S.indexOf(j.inputSource);if(ge===-1)return;const Se=P[ge];Se!==void 0&&(Se.update(j.inputSource,j.frame,l||r),Se.dispatchEvent({type:j.type,data:j.inputSource}))}function H(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",J);for(let j=0;j<P.length;j++){const ge=S[j];ge!==null&&(S[j]=null,P[j].disconnect(ge))}G=null,U=null,m.reset();for(const j in p)delete p[j];if(e.setRenderTarget(b),h=null,u=null,f=null,s=null,w=null,je.stop(),i.isPresenting=!1,e.setPixelRatio(T),e.setSize(g.width,g.height,!1),R!==null){const j=R.camera;j.fov=R.fov,j.zoom=R.zoom,j.updateProjectionMatrix(),R=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){a=j,i.isPresenting===!0&&Je("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){o=j,i.isPresenting===!0&&Je("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(j){l=j},this.getBaseLayer=function(){return u!==null?u:h},this.getBinding=function(){return f===null&&y&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(b=e.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",H),s.addEventListener("inputsourceschange",J),v.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(g),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let Se=null,Le=null,he=null;v.depth&&(he=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Se=v.stencil?Ni:$i,Le=v.stencil?la:wi);const We={colorFormat:t.RGBA8,depthFormat:he,scaleFactor:a};f=this.getBinding(),u=f.createProjectionLayer(We),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),w=new yi(u.textureWidth,u.textureHeight,{format:_i,type:Gn,depthTexture:new da(u.textureWidth,u.textureHeight,Le,void 0,void 0,void 0,void 0,void 0,void 0,Se),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{const Se={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:a};h=new XRWebGLLayer(s,t,Se),s.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),w=new yi(h.framebufferWidth,h.framebufferHeight,{format:_i,type:Gn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(c),l=null,r=await s.requestReferenceSpace(o),je.setContext(s),je.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function J(j){for(let ge=0;ge<j.removed.length;ge++){const Se=j.removed[ge],Le=S.indexOf(Se);Le>=0&&(S[Le]=null,P[Le].disconnect(Se))}for(let ge=0;ge<j.added.length;ge++){const Se=j.added[ge];let Le=S.indexOf(Se);if(Le===-1){for(let We=0;We<P.length;We++)if(We>=S.length){S.push(Se),Le=We;break}else if(S[We]===null){S[We]=Se,Le=We;break}if(Le===-1)break}const he=P[Le];he&&he.connect(Se)}}function Y(j,ge){ge===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(ge.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let ge=j.near,Se=j.far;m.texture!==null&&(m.depthNear>0&&(ge=m.depthNear),m.depthFar>0&&(Se=m.depthFar)),D.near=k.near=M.near=ge,D.far=k.far=M.far=Se,(G!==D.near||U!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),G=D.near,U=D.far),D.layers.mask=j.layers.mask|6,M.layers.mask=D.layers.mask&-5,k.layers.mask=D.layers.mask&-3;const Le=j.parent,he=D.cameras;Y(D,Le);for(let We=0;We<he.length;We++)Y(he[We],Le);D.projectionMatrix.copy(M.projectionMatrix),D.projectionMatrixInverse.copy(M.projectionMatrixInverse),R===null&&j.isPerspectiveCamera&&(R={camera:j,fov:j.fov,zoom:j.zoom}),ee(j,D,Le)};function ee(j,ge,Se){Se===null?j.matrix.copy(ge.matrixWorld):(j.matrix.copy(Se.matrixWorld),j.matrix.invert(),j.matrix.multiply(ge.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(ge.projectionMatrix),j.projectionMatrixInverse.copy(ge.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=Dl*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(u===null&&h===null))return c},this.setFoveation=function(j){c=j,u!==null&&(u.fixedFoveation=j),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=j)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(D)},this.getCameraTexture=function(j){return p[j]};let de=null;function Ee(j,ge){if(d=ge.getViewerPose(l||r),_=ge,d!==null){const Se=d.views;h!==null&&(e.setRenderTargetFramebuffer(w,h.framebuffer),e.setRenderTarget(w));let Le=!1;Se.length!==D.cameras.length&&(D.cameras.length=0,Le=!0);for(let De=0;De<Se.length;De++){const ht=Se[De];let wt=null;if(h!==null)wt=h.getViewport(ht);else{const Zt=f.getViewSubImage(u,ht);wt=Zt.viewport,De===0&&(e.setRenderTargetTextures(w,Zt.colorTexture,Zt.depthStencilTexture),e.setRenderTarget(w))}let it=L[De];it===void 0&&(it=new Zn,it.layers.enable(De),it.viewport=new Ot,L[De]=it),it.matrix.fromArray(ht.transform.matrix),it.matrix.decompose(it.position,it.quaternion,it.scale),it.projectionMatrix.fromArray(ht.projectionMatrix),it.projectionMatrixInverse.copy(it.projectionMatrix).invert(),it.viewport.set(wt.x,wt.y,wt.width,wt.height),De===0&&(D.matrix.copy(it.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),Le===!0&&D.cameras.push(it)}const he=s.enabledFeatures;if(he&&he.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){f=i.getBinding();const De=f.getDepthInformation(Se[0]);De&&De.isValid&&De.texture&&m.init(De,s.renderState)}if(he&&he.includes("camera-access")&&y){e.state.unbindTexture(),f=i.getBinding();for(let De=0;De<Se.length;De++){const ht=Se[De].camera;if(ht){let wt=p[ht];wt||(wt=new Fh,p[ht]=wt);const it=f.getCameraImage(ht);wt.sourceTexture=it}}}}for(let Se=0;Se<P.length;Se++){const Le=S[Se],he=P[Se];Le!==null&&he!==void 0&&he.update(Le,ge,l||r)}de&&de(j,ge),ge.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ge}),_=null}const je=new $h;je.setAnimationLoop(Ee),this.setAnimationLoop=function(j){de=j},this.dispose=function(){}}}const yy=new Lt,ip=new tt;ip.set(-1,0,0,0,1,0,0,0,1);function xy(n,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,Gh(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,v,b,w){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?a(m,p):p.isMeshLambertMaterial?(a(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(a(m,p),f(m,p)):p.isMeshPhongMaterial?(a(m,p),d(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(a(m,p),u(m,p),p.isMeshPhysicalMaterial&&h(m,p,w)):p.isMeshMatcapMaterial?(a(m,p),_(m,p)):p.isMeshDepthMaterial?a(m,p):p.isMeshDistanceMaterial?(a(m,p),y(m,p)):p.isMeshNormalMaterial?a(m,p):p.isLineBasicMaterial?(r(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?c(m,p,v,b):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function a(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Dn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Dn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const v=e.get(p),b=v.envMap,w=v.envMapRotation;b&&(m.envMap.value=b,m.envMapRotation.value.setFromMatrix4(yy.makeRotationFromEuler(w)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(ip),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function r(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,v,b){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*v,m.scale.value=b*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function d(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function f(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function h(m,p,v){m.ior.value=p.ior,p.diffuseRoughness>0&&(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Dn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function _(m,p){p.matcap&&(m.matcap.value=p.matcap)}function y(m,p){const v=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Sy(n,e,t,i){let s={},a={};function r(v,b){const w=b.program;i.uniformBlockBinding(v,w,s[v.id])}function o(v,b){let w=s[v.id];w===void 0&&(_(v),w=c(v),s[v.id]=w,v.addEventListener("dispose",m));const P=b.program;i.updateUBOMapping(v,P);const S=e.render.frame;a[v.id]!==S&&(l(v),a[v.id]=S)}function c(v){const b=n.createBuffer(),w=v.__size,P=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,b),n.bufferData(n.UNIFORM_BUFFER,w,P),n.bindBuffer(n.UNIFORM_BUFFER,null),b}function l(v){const b=s[v.id],w=v.uniforms,P=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let S=0,g=w.length;S<g;S++){const T=w[S];if(Array.isArray(T))for(let R=0,M=T.length;R<M;R++)d(T[R],S,R,P);else d(T,S,0,P)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(v,b,w,P){if(u(v,b,w,P)===!0){const S=v.__offset,g=v.value;if(Array.isArray(g)){let T=0;for(let R=0;R<g.length;R++){const M=g[R],k=y(M,!0);f(M,v.__data,T),T+=k.storage/Float32Array.BYTES_PER_ELEMENT}}else f(g,v.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,S,v.__data)}}function f(v,b,w){typeof v=="number"||typeof v=="boolean"?b[w]=v:v.isMatrix3?(b[w]=v.elements[0],b[w+1]=v.elements[1],b[w+2]=v.elements[2],b[w+3]=0,b[w+4]=v.elements[3],b[w+5]=v.elements[4],b[w+6]=v.elements[5],b[w+7]=0,b[w+8]=v.elements[6],b[w+9]=v.elements[7],b[w+10]=v.elements[8],b[w+11]=0):ArrayBuffer.isView(v)?b.set(v.subarray(0,b.length-w),w):v.toArray(b,w)}function u(v,b,w,P){const S=v.value,g=b+"_"+w;if(Array.isArray(S)){P[g]===void 0&&(P[g]=[]);const T=P[g];let R=!1;for(let M=0;M<S.length;M++)h(S[M],T,M)===!0&&(R=!0);return R}return h(S,P,g)}function h(v,b,w){if(b[w]===void 0)return typeof v=="number"||typeof v=="boolean"?b[w]=v:ArrayBuffer.isView(v)?b[w]=v.slice():b[w]=v.clone(),!0;{const P=b[w];if(typeof v=="number"||typeof v=="boolean"){if(P!==v)return b[w]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(P.equals(v)===!1)return P.copy(v),!0}}return!1}function _(v){const b=v.uniforms;let w=0;const P=16;for(let g=0,T=b.length;g<T;g++){const R=Array.isArray(b[g])?b[g]:[b[g]];for(let M=0,k=R.length;M<k;M++){const L=R[M],D=Array.isArray(L.value)?L.value:[L.value],G=Array.isArray(b[g])||Array.isArray(L.value);let U=w;for(let H=0,J=D.length;H<J;H++){const Y=D[H],ee=y(Y,G),de=w%P,Ee=de%ee.boundary,je=de+Ee;w+=Ee,je!==0&&P-je<ee.storage&&(w+=P-je),H===0&&(U=w),w+=ee.storage}const V=L.type==="int"?Int32Array:L.type==="uint"?Uint32Array:Float32Array;L.__data=new V((w-U)/Float32Array.BYTES_PER_ELEMENT),L.__offset=U}}const S=w%P;return S>0&&(w+=P-S),v.__size=w,v.__cache={},this}function y(v,b){const w={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(w.boundary=4,w.storage=4):v.isVector2?(w.boundary=8,w.storage=8):v.isVector3||v.isColor?(w.boundary=16,w.storage=12):v.isVector4?(w.boundary=16,w.storage=16):v.isMatrix3?(w.boundary=16,w.storage=48):v.isMatrix4?(w.boundary=16,w.storage=64):v.isTexture?Je("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(w.boundary=16,w.storage=v.byteLength):Je("WebGLRenderer: Unsupported uniform value type.",v),b===!0&&(w.boundary=16,w.storage=Math.ceil(w.storage/16)*16),w}function m(v){const b=v.target;b.removeEventListener("dispose",m),n.deleteBuffer(s[b.id]),delete s[b.id],delete a[b.id]}function p(){for(const v in s)n.deleteBuffer(s[v]);s={},a={}}return{bind:r,update:o,dispose:p}}const wy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let pi=null;function My(){return pi===null&&(pi=new jm(wy,16,16,Ts,Mi),pi.name="DFG_LUT",pi.minFilter=In,pi.magFilter=In,pi.wrapS=Oi,pi.wrapT=Oi,pi.generateMipmaps=!1,pi.needsUpdate=!0),pi}class by{constructor(e={}){const{canvas:t=Am(),context:i=null,depth:s=!0,stencil:a=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:h=Gn}=e;this.isWebGLRenderer=!0;let _;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=i.getContextAttributes().alpha}else _=r;const y=h,m=new Set([Sd,xd,yd]),p=new Set([Gn,wi,Ja,la,_d,vd]),v=new Uint32Array(4),b=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[],intensity:[]};let P=null,S=null;const g=[],T=[];let R=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=zi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const M=this;let k=!1,L=null,D=null,G=null,U=null;this._outputColorSpace=on;let V=0,H=0,J=null,Y=-1,ee=null;const de=new Ot,Ee=new Ot;let je=null;const j=new et(0);let ge=0,Se=t.width,Le=t.height,he=1,We=null,Nt=null;const De=new Ot(0,0,Se,Le),ht=new Ot(0,0,Se,Le);let wt=!1;const it=new ja,Zt=new Ed;let Et=!1,dn=!1;const Tt=new Lt,sn=new O,Bt=new Ot,yn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Cn=!1;function an(){return J===null?he:1}let B=i;function un(A,F){return t.getContext(A,F)}let Mt,At,pe,xt,Ge,$e,I,E,W,ce,ie,ue,me,te,ne,N,$,C,z,K,ae,oe,fe;try{const A={alpha:!0,depth:s,stencil:a,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:d,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${pd}`),t.addEventListener("webglcontextlost",Ke,!1),t.addEventListener("webglcontextrestored",Ae,!1),t.addEventListener("webglcontextcreationerror",_e,!1),B===null){const F="webgl2";if(B=un(F,A),B===null)throw un(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ce()}catch(A){throw t.removeEventListener("webglcontextlost",Ke,!1),t.removeEventListener("webglcontextrestored",Ae,!1),t.removeEventListener("webglcontextcreationerror",_e,!1),mt("WebGLRenderer: "+A.message),A}function Ce(){Mt=new Av(B),Mt.init(),ae=new py(B,Mt),At=new gv(B,Mt,e,ae),pe=new fy(B,Mt),At.reversedDepthBuffer&&u&&pe.buffers.depth.setReversed(!0),D=B.createFramebuffer(),G=B.createFramebuffer(),U=B.createFramebuffer(),xt=new Cv(B),Ge=new Q1,$e=new hy(B,Mt,pe,Ge,At,ae,xt),I=new Tv(M),E=new R0(B),oe=new pv(B,E),W=new Rv(B,E,xt,oe),ce=new kv(B,W,E,oe,xt),C=new Iv(B,At,$e),ne=new _v(Ge),ie=new J1(M,I,Mt,At,oe,ne),ue=new xy(M,Ge),me=new ey,te=new ry(Mt),$=new hv(M,I,pe,ce,_,c),N=new uy(M,ce,At),fe=new Sy(B,xt,At,pe),z=new mv(B,Mt,xt),K=new Pv(B,Mt,xt),xt.programs=ie.programs,M.capabilities=At,M.extensions=Mt,M.properties=Ge,M.renderLists=me,M.shadowMap=N,M.state=pe,M.info=xt}y!==Gn&&(R=new Dv(y,t.width,t.height,o,s,a));const se=new vy(M,B);this.xr=se,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){const A=Mt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=Mt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return he},this.setPixelRatio=function(A){A===void 0||A===he||(he=A,this.setSize(Se,Le,!1))},this.getSize=function(A){return A.set(Se,Le)},this.setSize=function(A,F,Q=!0){if(se.isPresenting){Je("WebGLRenderer: Can't change size while VR device is presenting.");return}Se=A,Le=F,t.width=Math.floor(A*he),t.height=Math.floor(F*he),Q===!0&&(t.style.width=A+"px",t.style.height=F+"px"),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,A,F)},this.getDrawingBufferSize=function(A){return A.set(Se*he,Le*he).floor()},this.setDrawingBufferSize=function(A,F,Q){Se=A,Le=F,he=Q,t.width=Math.floor(A*Q),t.height=Math.floor(F*Q),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,A,F)},this.setEffects=function(A){if(y===Gn){mt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let F=0;F<A.length;F++)if(A[F].isOutputPass===!0){Je("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(de)},this.getViewport=function(A){return A.copy(De)},this.setViewport=function(A,F,Q,Z){A.isVector4?De.set(A.x,A.y,A.z,A.w):De.set(A,F,Q,Z),pe.viewport(de.copy(De).multiplyScalar(an()).round())},this.getScissor=function(A){return A.copy(ht)},this.setScissor=function(A,F,Q,Z){A.isVector4?ht.set(A.x,A.y,A.z,A.w):ht.set(A,F,Q,Z),pe.scissor(Ee.copy(ht).multiplyScalar(an()).round())},this.getScissorTest=function(){return wt},this.setScissorTest=function(A){pe.setScissorTest(wt=A)},this.setOpaqueSort=function(A){We=A},this.setTransparentSort=function(A){Nt=A},this.getClearColor=function(A){return A.copy($.getClearColor())},this.setClearColor=function(){$.setClearColor(...arguments)},this.getClearAlpha=function(){return $.getClearAlpha()},this.setClearAlpha=function(){$.setClearAlpha(...arguments)},this.clear=function(A=!0,F=!0,Q=!0){let Z=0;if(A){let X=!1;if(J!==null){const ve=J.texture.format;X=m.has(ve)}if(X){const ve=J.texture.type,Ie=p.has(ve),ye=$.getClearColor(),we=$.getClearAlpha(),Be=ye.r,Xe=ye.g,dt=ye.b;Ie?(v[0]=Be,v[1]=Xe,v[2]=dt,v[3]=we,B.clearBufferuiv(B.COLOR,0,v)):(b[0]=Be,b[1]=Xe,b[2]=dt,b[3]=we,B.clearBufferiv(B.COLOR,0,b))}else Z|=B.COLOR_BUFFER_BIT}F&&(Z|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Q&&(Z|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Z!==0&&B.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),L=A},this.dispose=function(){t.removeEventListener("webglcontextlost",Ke,!1),t.removeEventListener("webglcontextrestored",Ae,!1),t.removeEventListener("webglcontextcreationerror",_e,!1),R!==null&&R.dispose(),$.dispose(),me.dispose(),te.dispose(),$e.dispose(),Ge.dispose(),I.dispose(),ce.dispose(),W.dispose(),oe.dispose(),fe.dispose(),ie.dispose(),se.dispose(),se.removeEventListener("sessionstart",tu),se.removeEventListener("sessionend",nu),us.stop()};function Ke(A){A.preventDefault(),xo("WebGLRenderer: Context Lost."),k=!0}function Ae(){xo("WebGLRenderer: Context Restored."),k=!1;const A=xt.autoReset,F=N.enabled,Q=N.autoUpdate,Z=N.needsUpdate,X=N.type;Ce(),xt.autoReset=A,N.enabled=F,N.autoUpdate=Q,N.needsUpdate=Z,N.type=X}function _e(A){mt("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function st(A){const F=A.target;F.removeEventListener("dispose",st),Yt(F)}function Yt(A){Kn(A),Ge.remove(A)}function Kn(A){const F=Ge.get(A).programs;F!==void 0&&(F.forEach(function(Q){ie.releaseProgram(Q)}),(A.isShaderMaterial||A.isNodeMaterial)&&ie.releaseShaderCache(A))}this.renderBufferDirect=function(A,F,Q,Z,X,ve){F===null&&(F=yn);const Ie=X.isMesh&&X.matrixWorld.determinantAffine()<0,ye=Zp(A,F,Q,Z,X);pe.setMaterial(Z,Ie);let we=Q.index,Be=1;if(Z.wireframe===!0){if(we=W.getWireframeAttribute(Q),we===void 0)return;Be=2}const Xe=Q.drawRange,dt=Q.attributes.position;let Ne=Xe.start*Be,ct=(Xe.start+Xe.count)*Be;ve!==null&&(Ne=Math.max(Ne,ve.start*Be),ct=Math.min(ct,(ve.start+ve.count)*Be)),we!==null?(Ne=Math.max(Ne,0),ct=Math.min(ct,we.count)):dt!=null&&(Ne=Math.max(Ne,0),ct=Math.min(ct,dt.count));const zt=ct-Ne;if(zt<0||zt===1/0)return;oe.setup(X,Z,ye,Q,we);let Pt,Rt=z;if(we!==null&&(Pt=E.get(we),Rt=K,Rt.setIndex(Pt)),X.isMesh)Z.wireframe===!0?(pe.setLineWidth(Z.wireframeLinewidth*an()),Rt.setMode(B.LINES)):Rt.setMode(B.TRIANGLES);else if(X.isLine){let fn=Z.linewidth;fn===void 0&&(fn=1),pe.setLineWidth(fn*an()),X.isLineSegments?Rt.setMode(B.LINES):X.isLineLoop?Rt.setMode(B.LINE_LOOP):Rt.setMode(B.LINE_STRIP)}else X.isPoints?Rt.setMode(B.POINTS):X.isSprite&&Rt.setMode(B.TRIANGLES);if(X.isBatchedMesh)if(Mt.get("WEBGL_multi_draw"))Rt.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{const fn=X._multiDrawStarts,ke=X._multiDrawCounts,xn=X._multiDrawCount,yt=we?E.get(we).bytesPerElement:1,fs=Ge.get(Z).currentProgram.getUniforms();for(let hn=0;hn<xn;hn++)fs.setValue(B,"_gl_DrawID",hn),Rt.render(fn[hn]/yt,ke[hn])}else if(X.isInstancedMesh)Rt.renderInstances(Ne,zt,X.count);else if(Q.isInstancedBufferGeometry){const fn=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,ke=Math.min(Q.instanceCount,fn);Rt.renderInstances(Ne,zt,ke)}else Rt.render(Ne,zt)};function eu(A,F,Q,Z){L!==null&&A.isNodeMaterial&&L.setObject(Z,A),Et===!0&&ne.setState(A,Q,!1),A.transparent===!0&&A.side===Xt&&A.forceSinglePass===!1?(A.side=Dn,A.needsUpdate=!0,Aa(A,F,Z),A.side=bs,A.needsUpdate=!0,Aa(A,F,Z),A.side=Xt):Aa(A,F,Z)}this.compile=function(A,F,Q=null){Q===null&&(Q=A),L!==null&&L.renderStart(A,F,Q),S=te.get(Q),S.init(F),T.push(S),Q.traverseVisible(function(X){X.isLight&&X.layers.test(F.layers)&&(S.pushLight(X),X.castShadow&&S.pushShadow(X))}),A!==Q&&A.traverseVisible(function(X){X.isLight&&X.layers.test(F.layers)&&(S.pushLight(X),X.castShadow&&S.pushShadow(X))}),S.setupLights(),L!==null&&L.updateLights(S.state.lightsArray),dn=this.localClippingEnabled,Et=ne.init(this.clippingPlanes,dn),Et===!0&&ne.setGlobalState(this.clippingPlanes,F),L!==null&&N.render(S.state.shadowsArray,Q,F);const Z=new Set;return A.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;const ve=X.material;if(ve)if(Array.isArray(ve))for(let Ie=0;Ie<ve.length;Ie++){const ye=ve[Ie];eu(ye,Q,F,X),Z.add(ye)}else eu(ve,Q,F,X),Z.add(ve)}),S=T.pop(),L!==null&&L.renderEnd(),Z},this.compileAsync=function(A,F,Q=null){const Z=this.compile(A,F,Q);return new Promise(X=>{function ve(){if(Z.forEach(function(Ie){const we=Ge.get(Ie).currentProgram;(we===void 0||we.isReady())&&Z.delete(Ie)}),Z.size===0){X(A);return}setTimeout(ve,10)}Mt.get("KHR_parallel_shader_compile")!==null?ve():setTimeout(ve,10)})};let tc=null;function Vp(A){tc&&tc(A)}function tu(){us.stop()}function nu(){us.start()}const us=new $h;us.setAnimationLoop(Vp),typeof self<"u"&&us.setContext(self),this.setAnimationLoop=function(A){tc=A,se.setAnimationLoop(A),A===null?us.stop():us.start()},se.addEventListener("sessionstart",tu),se.addEventListener("sessionend",nu),this.render=function(A,F){if(F!==void 0&&F.isCamera!==!0){mt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(k===!0)return;L!==null&&L.renderStart(A,F);const Q=se.enabled===!0&&se.isPresenting===!0,Z=R!==null&&(J===null||Q)&&R.begin(M,J);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),se.enabled===!0&&se.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(se.cameraAutoUpdate===!0&&se.updateCamera(F),F=se.getCamera()),A.isScene===!0&&A.onBeforeRender(M,A,F,J),S=te.get(A,T.length),S.init(F),S.state.textureUnits=$e.getTextureUnits(),T.push(S),Tt.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?Zt.setFromArrayCamera(F):it.setFromProjectionMatrix(Tt,ri,F.reversedDepth),dn=this.localClippingEnabled,Et=ne.init(this.clippingPlanes,dn),P=me.get(A,g.length),P.init(),g.push(P),this.info.render.frame++,se.enabled===!0&&se.isPresenting===!0){const Ie=M.xr.getDepthSensingMesh();Ie!==null&&nc(Ie,F,-1/0,M.sortObjects)}nc(A,F,0,M.sortObjects),P.finish(),L!==null&&L.updateLights(S.state.lightsArray),M.sortObjects===!0&&P.sort(We,Nt),Cn=se.enabled===!1||se.isPresenting===!1||se.hasDepthSensing()===!1,Cn&&$.addToRenderList(P,A),this.info.autoReset===!0&&this.info.reset(),Et===!0&&ne.beginShadows();const X=S.state.shadowsArray;if(N.render(X,A,F),Et===!0&&ne.endShadows(),(Z&&R.hasRenderPass())===!1){const Ie=P.opaque,ye=P.transmissive;if(S.setupLights(),F.isArrayCamera){const we=F.cameras;if(ye.length>0)for(let Be=0,Xe=we.length;Be<Xe;Be++){const dt=we[Be];su(Ie,ye,A,dt)}Cn&&$.render(A);for(let Be=0,Xe=we.length;Be<Xe;Be++){const dt=we[Be];iu(P,A,dt,dt.viewport)}}else ye.length>0&&su(Ie,ye,A,F),Cn&&$.render(A),iu(P,A,F)}J!==null&&H===0&&($e.updateMultisampleRenderTarget(J),$e.updateRenderTargetMipmap(J)),Z&&R.end(M),A.isScene===!0&&A.onAfterRender(M,A,F),oe.resetDefaultState(),Y=-1,ee=null,T.pop(),T.length>0?(S=T[T.length-1],$e.setTextureUnits(S.state.textureUnits),Et===!0&&ne.setGlobalState(M.clippingPlanes,S.state.camera)):S=null,g.pop(),g.length>0?P=g[g.length-1]:P=null,L!==null&&L.renderEnd()};function nc(A,F,Q,Z){if(A.visible===!1)return;if(A.layers.test(F.layers)){if(A.isGroup)Q=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(F);else if(A.isLight)S.pushLight(A),A.castShadow&&S.pushShadow(A);else if(A.isSprite){const Ie=F.isArrayCamera?Zt:it;if(!A.frustumCulled||A.intersectsFrustum(Ie)){Z&&Bt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Tt);const ye=ce.update(A),we=A.material;we.visible&&P.push(A,ye,we,Q,Bt.z,null,F)}}else if(A.isMesh||A.isLine||A.isPoints){const Ie=F.isArrayCamera?Zt:it;if(!A.frustumCulled||A.intersectsFrustum(Ie)){const ye=ce.update(A),we=A.material;if(Z&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Bt.copy(A.boundingSphere.center)):(ye.boundingSphere===null&&ye.computeBoundingSphere(),Bt.copy(ye.boundingSphere.center)),Bt.applyMatrix4(A.matrixWorld).applyMatrix4(Tt)),Array.isArray(we)){const Be=ye.groups;for(let Xe=0,dt=Be.length;Xe<dt;Xe++){const Ne=Be[Xe],ct=we[Ne.materialIndex];ct&&ct.visible&&P.push(A,ye,ct,Q,Bt.z,Ne,F)}}else we.visible&&P.push(A,ye,we,Q,Bt.z,null,F)}}}const ve=A.children;for(let Ie=0,ye=ve.length;Ie<ye;Ie++)nc(ve[Ie],F,Q,Z)}function iu(A,F,Q,Z){const{opaque:X,transmissive:ve,transparent:Ie}=A;S.setupLightsView(Q),Et===!0&&ne.setGlobalState(M.clippingPlanes,Q),Z&&pe.viewport(de.copy(Z)),X.length>0&&pr(X,F,Q),ve.length>0&&pr(ve,F,Q),Ie.length>0&&pr(Ie,F,Q),pe.buffers.depth.setTest(!0),pe.buffers.depth.setMask(!0),pe.buffers.color.setMask(!0),pe.setPolygonOffset(!1)}function su(A,F,Q,Z){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[Z.id]===void 0){const Ne=Mt.has("EXT_color_buffer_half_float")||Mt.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[Z.id]=new yi(1,1,{generateMipmaps:!0,type:Ne?Mi:Gn,minFilter:ca,samples:Math.max(4,At.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ft.workingColorSpace})}const ve=S.state.transmissionRenderTarget[Z.id],Ie=Z.viewport||de;ve.setSize(Ie.z*M.transmissionResolutionScale,Ie.w*M.transmissionResolutionScale);const ye=M.getRenderTarget(),we=M.getActiveCubeFace(),Be=M.getActiveMipmapLevel();M.setRenderTarget(ve),M.getClearColor(j),ge=M.getClearAlpha(),ge<1&&M.setClearColor(16777215,.5),M.clear(),Cn&&$.render(Q);const Xe=M.toneMapping;M.toneMapping=zi;const dt=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),S.setupLightsView(Z),Et===!0&&ne.setGlobalState(M.clippingPlanes,Z),pr(A,Q,Z),$e.updateMultisampleRenderTarget(ve),$e.updateRenderTargetMipmap(ve),Mt.has("WEBGL_multisampled_render_to_texture")===!1){let Ne=!1;for(let ct=0,zt=F.length;ct<zt;ct++){const Pt=F[ct],{object:Rt,geometry:fn,material:ke,group:xn}=Pt;if(ke.side===Xt&&Rt.layers.test(Z.layers)){const yt=ke.side;ke.side=Dn,ke.needsUpdate=!0,au(Rt,Q,Z,fn,ke,xn),ke.side=yt,ke.needsUpdate=!0,Ne=!0}}Ne===!0&&($e.updateMultisampleRenderTarget(ve),$e.updateRenderTargetMipmap(ve))}M.setRenderTarget(ye,we,Be),M.setClearColor(j,ge),dt!==void 0&&(Z.viewport=dt),M.toneMapping=Xe}function pr(A,F,Q){const Z=F.isScene===!0?F.overrideMaterial:null;for(let X=0,ve=A.length;X<ve;X++){const Ie=A[X],{object:ye,geometry:we,group:Be}=Ie;let Xe=Ie.material;Xe.allowOverride===!0&&Z!==null&&(Xe=Z),ye.layers.test(Q.layers)&&au(ye,F,Q,we,Xe,Be)}}function au(A,F,Q,Z,X,ve){L!==null&&X.isNodeMaterial&&L.setObject(A,X),A.onBeforeRender(M,F,Q,Z,X,ve),A.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),X.onBeforeRender(M,F,Q,Z,A,ve),X.transparent===!0&&X.side===Xt&&X.forceSinglePass===!1?(X.side=Dn,X.needsUpdate=!0,M.renderBufferDirect(Q,F,Z,X,A,ve),X.side=bs,X.needsUpdate=!0,M.renderBufferDirect(Q,F,Z,X,A,ve),X.side=Xt):M.renderBufferDirect(Q,F,Z,X,A,ve),A.onAfterRender(M,F,Q,Z,X,ve)}function ru(A){let F=0;for(const Q of A)Q.texture!==null&&F++;return F}function Aa(A,F,Q){F.isScene!==!0&&(F=yn);const Z=Ge.get(A),X=S.state.lights,ve=S.state.shadowsArray,Ie=X.state.version,ye=ie.getParameters(A,X.state,ve,F,Q,S.state.lightProbeGridArray),we=ie.getProgramCacheKey(ye);let Be=Z.programs;Z.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?F.environment:null,Z.fog=F.fog;const Xe=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;Z.envMap=I.get(A.envMap||Z.environment,Xe),Z.envMapRotation=Z.environment!==null&&A.envMap===null?F.environmentRotation:A.envMapRotation,Be===void 0&&(A.addEventListener("dispose",st),Be=new Map,Z.programs=Be,Z.programVariants=new Map);let dt=Be.get(we);if(dt!==void 0){if(Z.currentProgram===dt&&Z.lightsStateVersion===Ie)return cu(A,ye),dt}else ye.uniforms=ie.getUniforms(A),L!==null&&A.isNodeMaterial&&L.build(A,Q,ye),A.onBeforeCompile(ye,M),dt=ie.acquireProgram(ye,we),Be.set(we,dt),Z.uniforms=ye.uniforms;const Ne=Z.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Ne.clippingPlanes=ne.uniform),cu(A,ye),Z.needsLights=Xp(A),Z.lightsStateVersion=Ie,Z.needsLights&&(Ne.ambientLightColor.value=X.state.ambient,Ne.sunLights.value=X.state.sun,Ne.sunLightShadows.value=X.state.sunShadow,Ne.directionalLights.value=X.state.directional,Ne.directionalLightShadows.value=X.state.directionalShadow,Ne.spotLights.value=X.state.spot,Ne.spotLightShadows.value=X.state.spotShadow,Ne.rectAreaLights.value=X.state.rectArea,Ne.ltc_1.value=X.state.rectAreaLTC1,Ne.ltc_2.value=X.state.rectAreaLTC2,Ne.pointLights.value=X.state.point,Ne.pointLightShadows.value=X.state.pointShadow,Ne.hemisphereLights.value=X.state.hemi,Ne.sunShadowMatrix.value=X.state.sunShadowMatrix,Ne.sunShadowCascade.value=X.state.sunShadowCascade,Ne.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Ne.spotLightMatrix.value=X.state.spotLightMatrix,Ne.spotLightMap.value=X.state.spotLightMap,Ne.pointShadowMatrix.value=X.state.pointShadowMatrix),Z.numLightProbeGrids=ru(S.state.lightProbeGridArray),Z.currentProgram=dt,Z.uniformsList=null,dt}function Wp(A,F,Q,Z,X){const ve=Ge.get(A),Ie=ve.currentProgram.id+","+Z+","+X;let ye=ve.programVariants.get(Ie);return ye===void 0?(ye=Aa(A,F,Q),ve.programVariants.set(Ie,ye)):(ve.currentProgram=ye,ve.uniformsList=null,ve.outputColorSpace=Z,ve.toneMapping=X),ye}function ou(A){if(A.uniformsList===null){const F=A.currentProgram.getUniforms();A.uniformsList=io.seqWithValue(F.seq,A.uniforms)}return A.uniformsList}function cu(A,F){const Q=Ge.get(A);Q.outputColorSpace=F.outputColorSpace,Q.batching=F.batching,Q.batchingColor=F.batchingColor,Q.instancing=F.instancing,Q.instancingColor=F.instancingColor,Q.instancingMorph=F.instancingMorph,Q.skinning=F.skinning,Q.morphTargets=F.morphTargets,Q.morphNormals=F.morphNormals,Q.morphColors=F.morphColors,Q.morphTargetsCount=F.morphTargetsCount,Q.numClippingPlanes=F.numClippingPlanes,Q.numIntersection=F.numClipIntersection,Q.vertexAlphas=F.vertexAlphas,Q.vertexTangents=F.vertexTangents,Q.toneMapping=F.toneMapping}function Zp(A,F,Q,Z,X){F.isScene!==!0&&(F=yn),$e.resetTextureUnits();const ve=F.fog,Ie=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial?F.environment:null,ye=J===null?M.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:ft.workingColorSpace,we=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial&&!Z.envMap||Z.isMeshPhongMaterial&&!Z.envMap,Be=I.get(Z.envMap||Ie,we),Xe=Z.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,dt=!!Q.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),Ne=!!Q.morphAttributes.position,ct=!!Q.morphAttributes.normal,zt=!!Q.morphAttributes.color;let Pt=zi;Z.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(Pt=M.toneMapping);const Rt=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,fn=Rt!==void 0?Rt.length:0,ke=Ge.get(Z),xn=S.state.lights;if(Et===!0&&(dn===!0||A!==ee)){const Dt=A===ee&&Z.id===Y;ne.setState(Z,A,Dt)}let yt=!1,fs=!1;Z.version===ke.__version?ke.needsLights&&ke.lightsStateVersion!==xn.state.version||X.isBatchedMesh&&ke.batching===!1||!X.isBatchedMesh&&ke.batching===!0||X.isBatchedMesh&&ke.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&ke.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&ke.instancing===!1||!X.isInstancedMesh&&ke.instancing===!0||X.isSkinnedMesh&&ke.skinning===!1||!X.isSkinnedMesh&&ke.skinning===!0||X.isInstancedMesh&&ke.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&ke.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&ke.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&ke.instancingMorph===!1&&X.morphTexture!==null||ke.envMap!==Be||Z.fog===!0&&ke.fog!==ve||ke.numClippingPlanes!==void 0&&(ke.numClippingPlanes!==ne.numPlanes||ke.numIntersection!==ne.numIntersection)||ke.vertexAlphas!==Xe||ke.vertexTangents!==dt||ke.morphTargets!==Ne||ke.morphNormals!==ct||ke.morphColors!==zt||ke.morphTargetsCount!==fn||ke.numLightProbeGrids!==ru(S.state.lightProbeGridArray)?yt=!0:(ke.outputColorSpace!==ye||ke.toneMapping!==Pt)&&(fs=!0):(yt=!0,ke.__version=Z.version);let hn=ke.currentProgram;(yt===!0||fs===!0)&&(hn=fs===!0?Wp(Z,F,X,ye,Pt):Aa(Z,F,X),L&&Z.isNodeMaterial&&L.onUpdateProgram(Z,hn,ke));let mr=!1,Ki=!1,hs=!1;const pt=hn.getUniforms(),rn=ke.uniforms;if(pe.useProgram(hn.program)&&(mr=!0,Ki=!0,hs=!0),Z.id!==Y&&(Y=Z.id,Ki=!0),mr||ee!==A){pe.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),pt.setValue(B,"projectionMatrix",A.projectionMatrix),pt.setValue(B,"viewMatrix",A.matrixWorldInverse);const jt=pt.map.cameraPosition;jt!==void 0&&jt.setValue(B,sn.setFromMatrixPosition(A.matrixWorld)),At.logarithmicDepthBuffer&&pt.setValue(B,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&pt.setValue(B,"isOrthographic",A.isOrthographicCamera===!0),ee!==A&&(ee=A,Ki=!0,hs=!0)}if(ke.needsLights&&(xn.state.sunShadowMap.length>0&&pt.setValue(B,"sunShadowMap",xn.state.sunShadowMap,$e),xn.state.directionalShadowMap.length>0&&pt.setValue(B,"directionalShadowMap",xn.state.directionalShadowMap,$e),xn.state.spotShadowMap.length>0&&pt.setValue(B,"spotShadowMap",xn.state.spotShadowMap,$e),xn.state.pointShadowMap.length>0&&pt.setValue(B,"pointShadowMap",xn.state.pointShadowMap,$e)),X.isSkinnedMesh){pt.setOptional(B,X,"bindMatrix"),pt.setOptional(B,X,"bindMatrixInverse");const Dt=X.skeleton;Dt&&(Dt.boneTexture===null&&Dt.computeBoneTexture(),pt.setValue(B,"boneTexture",Dt.boneTexture,$e))}X.isBatchedMesh&&(pt.setOptional(B,X,"batchingTexture"),pt.setValue(B,"batchingTexture",X._matricesTexture,$e),pt.setOptional(B,X,"batchingIdTexture"),pt.setValue(B,"batchingIdTexture",X._indirectTexture,$e),pt.setOptional(B,X,"batchingColorTexture"),X._colorsTexture!==null&&pt.setValue(B,"batchingColorTexture",X._colorsTexture,$e));const Jn=Q.morphAttributes;if((Jn.position!==void 0||Jn.normal!==void 0||Jn.color!==void 0)&&C.update(X,Q,hn),(Ki||ke.receiveShadow!==X.receiveShadow)&&(ke.receiveShadow=X.receiveShadow,pt.setValue(B,"receiveShadow",X.receiveShadow)),(Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial)&&Z.envMap===null&&F.environment!==null&&(rn.envMapIntensity.value=F.environmentIntensity),rn.dfgLUT!==void 0&&(rn.dfgLUT.value=My()),Ki){if(pt.setValue(B,"toneMappingExposure",M.toneMappingExposure),ke.needsLights&&$p(rn,hs),ve&&Z.fog===!0&&ue.refreshFogUniforms(rn,ve),ue.refreshMaterialUniforms(rn,Z,he,Le,S.state.transmissionRenderTarget[A.id]),ke.needsLights&&ke.numLightProbeGrids>0){const Dt=w;let jt=0;for(const ui of S.state.lightProbeGridArray)ui.texture!==null&&(Dt.textures[jt]=ui.texture,Dt.min[jt]=ui.boundingBox.min,Dt.max[jt]=ui.boundingBox.max,Dt.resolution[jt]=ui.resolution,Dt.intensity[jt]=ui.intensity,jt++);for(const ui in Dt)Dt[ui].length=jt;rn.probesSH.value=Dt.textures,rn.probesMin.value=Dt.min,rn.probesMax.value=Dt.max,rn.probesResolution.value=Dt.resolution,rn.probesIntensity.value=Dt.intensity}io.upload(B,ou(ke),rn,$e)}if(Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(io.upload(B,ou(ke),rn,$e),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&pt.setValue(B,"center",X.center),pt.setValue(B,"modelViewMatrix",X.modelViewMatrix),pt.setValue(B,"normalMatrix",X.normalMatrix),pt.setValue(B,"modelMatrix",X.matrixWorld),Z.uniformsGroups!==void 0){const Dt=Z.uniformsGroups;for(let jt=0,ui=Dt.length;jt<ui;jt++){const du=Dt[jt];fe.update(du,hn),fe.bind(du,hn)}}return hn}function $p(A,F){A.ambientLightColor.needsUpdate=F,A.sunLights.needsUpdate=F,A.sunLightShadows.needsUpdate=F,A.directionalLights.needsUpdate=F,A.directionalLightShadows.needsUpdate=F,A.pointLights.needsUpdate=F,A.pointLightShadows.needsUpdate=F,A.spotLights.needsUpdate=F,A.spotLightShadows.needsUpdate=F,A.rectAreaLights.needsUpdate=F,A.hemisphereLights.needsUpdate=F}function Xp(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return J},this.setRenderTargetTextures=function(A,F,Q){const Z=Ge.get(A);Z.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),Ge.get(A.texture).__webglTexture=F,Ge.get(A.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:Q,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,F){const Q=Ge.get(A);Q.__webglFramebuffer=F,Q.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(A,F=0,Q=0){J=A,V=F,H=Q;let Z=null,X=!1,ve=!1;if(A){const ye=Ge.get(A);if(ye.__useDefaultFramebuffer!==void 0){pe.bindFramebuffer(B.FRAMEBUFFER,ye.__webglFramebuffer),de.copy(A.viewport),Ee.copy(A.scissor),je=A.scissorTest,pe.viewport(de),pe.scissor(Ee),pe.setScissorTest(je),Y=-1;return}else if(ye.__webglFramebuffer===void 0)$e.setupRenderTarget(A);else if(ye.__hasExternalTextures)$e.rebindTextures(A,Ge.get(A.texture).__webglTexture,Ge.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const Xe=A.depthTexture;if(ye.__boundDepthTexture!==Xe){if(Xe!==null&&Ge.has(Xe)&&(A.width!==Xe.image.width||A.height!==Xe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");$e.setupDepthRenderbuffer(A)}}const we=A.texture;(we.isData3DTexture||we.isDataArrayTexture||we.isCompressedArrayTexture)&&(ve=!0);const Be=Ge.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Be[F])?Z=Be[F][Q]:Z=Be[F],X=!0):A.samples>0&&$e.useMultisampledRTT(A)===!1?Z=Ge.get(A).__webglMultisampledFramebuffer:Array.isArray(Be)?Z=Be[Q]:Z=Be,de.copy(A.viewport),Ee.copy(A.scissor),je=A.scissorTest}else de.copy(De).multiplyScalar(he).round(),Ee.copy(ht).multiplyScalar(he).round(),je=wt;if(Q!==0&&(Z=D),pe.bindFramebuffer(B.FRAMEBUFFER,Z)&&pe.drawBuffers(A,Z),pe.viewport(de),pe.scissor(Ee),pe.setScissorTest(je),X){const ye=Ge.get(A.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+F,ye.__webglTexture,Q)}else if(ve){const ye=F;for(let we=0;we<A.textures.length;we++){const Be=Ge.get(A.textures[we]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+we,Be.__webglTexture,Q,ye)}}else if(A!==null&&Q!==0){const ye=Ge.get(A.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,ye.__webglTexture,Q)}Y=-1};function lu(A){const F=Ge.get(A);return(F.__readFormat!==A.format||F.__readType!==A.type)&&(F.__readFormat=A.format,F.__readType=A.type,F.__formatReadable=At.textureFormatReadable(A.format),F.__typeReadable=At.textureTypeReadable(A.type)),F}this.readRenderTargetPixels=function(A,F,Q,Z,X,ve,Ie,ye=0){if(!(A&&A.isWebGLRenderTarget)){mt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let we=Ge.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ie!==void 0&&(we=we[Ie]),Array.isArray(we)&&(we=we[0]),we){const Be=pe.getBoundFramebuffer(B.READ_FRAMEBUFFER);pe.bindFramebuffer(B.READ_FRAMEBUFFER,we);try{const Xe=A.textures[ye],dt=Xe.format,Ne=Xe.type;A.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+ye);const ct=lu(Xe);if(ct.__formatReadable===!1){mt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ct.__typeReadable===!1){mt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=A.width-Z&&Q>=0&&Q<=A.height-X&&B.readPixels(F,Q,Z,X,ae.convert(dt),ae.convert(Ne),ve)}finally{pe.bindFramebuffer(B.READ_FRAMEBUFFER,Be)}}},this.readRenderTargetPixelsAsync=async function(A,F,Q,Z,X,ve,Ie,ye=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let we=Ge.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ie!==void 0&&(we=we[Ie]),Array.isArray(we)&&(we=we[0]),we)if(F>=0&&F<=A.width-Z&&Q>=0&&Q<=A.height-X){const Be=pe.getBoundFramebuffer(B.READ_FRAMEBUFFER);pe.bindFramebuffer(B.READ_FRAMEBUFFER,we);const Xe=A.textures[ye],dt=Xe.format,Ne=Xe.type;A.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+ye);const ct=lu(Xe);if(ct.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ct.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const zt=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,zt),B.bufferData(B.PIXEL_PACK_BUFFER,ve.byteLength,B.STREAM_READ),B.readPixels(F,Q,Z,X,ae.convert(dt),ae.convert(Ne),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),pe.bindFramebuffer(B.READ_FRAMEBUFFER,Be);const Pt=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await Rm(B,Pt,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,zt),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,ve),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(zt),B.deleteSync(Pt),ve}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,F=null,Q=0){const Z=Math.pow(2,-Q),X=Math.floor(A.image.width*Z),ve=Math.floor(A.image.height*Z),Ie=F!==null?F.x:0,ye=F!==null?F.y:0;$e.setTexture2D(A,0),pe.activeTexture(B.TEXTURE0),B.copyTexSubImage2D(B.TEXTURE_2D,Q,0,0,Ie,ye,X,ve),pe.unbindTexture()},this.copyTextureToTexture=function(A,F,Q=null,Z=null,X=0,ve=0){let Ie,ye,we,Be,Xe,dt,Ne,ct,zt;const Pt=A.isCompressedTexture?A.mipmaps[ve]:A.image;if(Q!==null)Ie=Q.max.x-Q.min.x,ye=Q.max.y-Q.min.y,we=Q.isBox3?Q.max.z-Q.min.z:1,Be=Q.min.x,Xe=Q.min.y,dt=Q.isBox3?Q.min.z:0;else{const pt=Math.pow(2,-X);Ie=Math.floor(A.width*pt),ye=Math.floor(A.height*pt),A.isDataArrayTexture?we=Pt.depth:A.isData3DTexture?we=Math.floor(Pt.depth*pt):we=1,Be=0,Xe=0,dt=0}Z!==null?(Ne=Z.x,ct=Z.y,zt=Z.z):(Ne=0,ct=0,zt=0);const Rt=ae.convert(F.format),fn=ae.convert(F.type);let ke;F.isData3DTexture?($e.setTexture3D(F,0),ke=B.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?($e.setTexture2DArray(F,0),ke=B.TEXTURE_2D_ARRAY):($e.setTexture2D(F,0),ke=B.TEXTURE_2D),pe.activeTexture(B.TEXTURE0),pe.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,F.flipY),pe.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),pe.pixelStorei(B.UNPACK_ALIGNMENT,F.unpackAlignment);const xn=pe.getParameter(B.UNPACK_ROW_LENGTH),yt=pe.getParameter(B.UNPACK_IMAGE_HEIGHT),fs=pe.getParameter(B.UNPACK_SKIP_PIXELS),hn=pe.getParameter(B.UNPACK_SKIP_ROWS),mr=pe.getParameter(B.UNPACK_SKIP_IMAGES);pe.pixelStorei(B.UNPACK_ROW_LENGTH,Pt.width),pe.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Pt.height),pe.pixelStorei(B.UNPACK_SKIP_PIXELS,Be),pe.pixelStorei(B.UNPACK_SKIP_ROWS,Xe),pe.pixelStorei(B.UNPACK_SKIP_IMAGES,dt);const Ki=A.isDataArrayTexture||A.isData3DTexture,hs=F.isDataArrayTexture||F.isData3DTexture;if(A.isDepthTexture){const pt=Ge.get(A),rn=Ge.get(F),Jn=Ge.get(pt.__renderTarget),Dt=Ge.get(rn.__renderTarget);pe.bindFramebuffer(B.READ_FRAMEBUFFER,Jn.__webglFramebuffer),pe.bindFramebuffer(B.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer);for(let jt=0;jt<we;jt++)Ki&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ge.get(A).__webglTexture,X,dt+jt),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ge.get(F).__webglTexture,ve,zt+jt)),B.blitFramebuffer(Be,Xe,Be+Ie,Xe+ye,Ne,ct,Ne+Ie,ct+ye,B.DEPTH_BUFFER_BIT,B.NEAREST);pe.bindFramebuffer(B.READ_FRAMEBUFFER,null),pe.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(X!==0||A.isRenderTargetTexture||Ge.has(A)){const pt=Ge.get(A),rn=Ge.get(F);pe.bindFramebuffer(B.READ_FRAMEBUFFER,G),pe.bindFramebuffer(B.DRAW_FRAMEBUFFER,U);for(let Jn=0;Jn<we;Jn++)Ki?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,pt.__webglTexture,X,dt+Jn):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,pt.__webglTexture,X),hs?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,rn.__webglTexture,ve,zt+Jn):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,rn.__webglTexture,ve),X!==0?B.blitFramebuffer(Be,Xe,Be+Ie,Xe+ye,Ne,ct,Ne+Ie,ct+ye,B.COLOR_BUFFER_BIT,B.NEAREST):hs?B.copyTexSubImage3D(ke,ve,Ne,ct,zt+Jn,Be,Xe,Ie,ye):B.copyTexSubImage2D(ke,ve,Ne,ct,Be,Xe,Ie,ye);pe.bindFramebuffer(B.READ_FRAMEBUFFER,null),pe.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else hs?A.isDataTexture||A.isData3DTexture?B.texSubImage3D(ke,ve,Ne,ct,zt,Ie,ye,we,Rt,fn,Pt.data):F.isCompressedArrayTexture?B.compressedTexSubImage3D(ke,ve,Ne,ct,zt,Pt.width,Pt.height,we,Rt,Pt.data):B.texSubImage3D(ke,ve,Ne,ct,zt,Ie,ye,we,Rt,fn,Pt):A.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,ve,Ne,ct,Ie,ye,Rt,fn,Pt.data):A.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,ve,Ne,ct,Pt.width,Pt.height,Rt,Pt.data):B.texSubImage2D(B.TEXTURE_2D,ve,Ne,ct,Ie,ye,Rt,fn,Pt);pe.pixelStorei(B.UNPACK_ROW_LENGTH,xn),pe.pixelStorei(B.UNPACK_IMAGE_HEIGHT,yt),pe.pixelStorei(B.UNPACK_SKIP_PIXELS,fs),pe.pixelStorei(B.UNPACK_SKIP_ROWS,hn),pe.pixelStorei(B.UNPACK_SKIP_IMAGES,mr),ve===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&B.generateMipmap(ke),pe.unbindTexture()},this.initRenderTarget=function(A){Ge.get(A).__webglFramebuffer===void 0&&$e.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?$e.setTextureCube(A,0):A.isData3DTexture?$e.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?$e.setTexture2DArray(A,0):$e.setTexture2D(A,0),pe.unbindTexture()},this.resetState=function(){V=0,H=0,J=null,pe.reset(),oe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ri}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=ft._getDrawingBufferColorSpace(e),t.unpackColorSpace=ft._getUnpackColorSpace()}}const Ey=JSON.parse('[{"id":"veg_01","name":"土豆","category":"veg","categoryZh":"后院果蔬","seasons":"春秋","flavor":{"xian":1,"xiang":1},"basePrice":3,"unlockStage":1,"source":"种地","prank":false},{"id":"veg_02","name":"西红柿","category":"veg","categoryZh":"后院果蔬","seasons":"夏","flavor":{"xian":2,"tian":1,"suan":1},"basePrice":3,"unlockStage":1,"source":"种地","prank":false},{"id":"veg_03","name":"红辣椒","category":"veg","categoryZh":"后院果蔬","seasons":"夏秋","flavor":{"la":3},"basePrice":4,"unlockStage":2,"source":"种地","prank":false},{"id":"veg_04","name":"黄瓜","category":"veg","categoryZh":"后院果蔬","seasons":"夏","flavor":{"cui":2},"basePrice":3,"unlockStage":2,"source":"种地","prank":false},{"id":"veg_05","name":"豌豆","category":"veg","categoryZh":"后院果蔬","seasons":"春","flavor":{"tian":1,"xian":1},"basePrice":3,"unlockStage":2,"source":"种地","prank":false},{"id":"veg_06","name":"白萝卜","category":"veg","categoryZh":"后院果蔬","seasons":"冬","flavor":{"cui":1,"tian":1},"basePrice":3,"unlockStage":2,"source":"种地","prank":false},{"id":"veg_07","name":"胡萝卜","category":"veg","categoryZh":"后院果蔬","seasons":"秋冬","flavor":{"tian":2,"cui":1},"basePrice":3,"unlockStage":1,"source":"种地","prank":false},{"id":"veg_08","name":"甜玉米","category":"veg","categoryZh":"后院果蔬","seasons":"秋","flavor":{"tian":3},"basePrice":4,"unlockStage":2,"source":"种地","prank":false},{"id":"veg_09","name":"紫薯","category":"veg","categoryZh":"后院果蔬","seasons":"秋","flavor":{"tian":2},"basePrice":4,"unlockStage":3,"source":"种地","prank":false},{"id":"veg_10","name":"冬瓜","category":"veg","categoryZh":"后院果蔬","seasons":"夏","flavor":{"xian":1},"basePrice":3,"unlockStage":3,"source":"种地","prank":false},{"id":"veg_11","name":"脆藕","category":"veg","categoryZh":"后院果蔬","seasons":"冬","flavor":{"cui":3},"basePrice":5,"unlockStage":3,"source":"种地","prank":false},{"id":"veg_12","name":"娃娃菜","category":"veg","categoryZh":"后院果蔬","seasons":"冬","flavor":{"xian":1,"cui":1},"basePrice":3,"unlockStage":2,"source":"种地","prank":false},{"id":"veg_13","name":"大白菜","category":"veg","categoryZh":"后院果蔬","seasons":"冬","flavor":{"xian":1},"basePrice":2,"unlockStage":1,"source":"种地","prank":false},{"id":"veg_14","name":"生菜","category":"veg","categoryZh":"后院果蔬","seasons":"春","flavor":{"cui":2},"basePrice":2,"unlockStage":1,"source":"种地","prank":false},{"id":"veg_15","name":"油麦菜","category":"veg","categoryZh":"后院果蔬","seasons":"春","flavor":{"cui":1},"basePrice":2,"unlockStage":2,"source":"种地","prank":false},{"id":"veg_16","name":"花菜","category":"veg","categoryZh":"后院果蔬","seasons":"秋冬","flavor":{"xian":1,"cui":1},"basePrice":3,"unlockStage":2,"source":"种地","prank":false},{"id":"veg_17","name":"西兰花","category":"veg","categoryZh":"后院果蔬","seasons":"春冬","flavor":{"xian":1,"cui":1},"basePrice":4,"unlockStage":2,"source":"种地","prank":false},{"id":"veg_18","name":"小葱","category":"veg","categoryZh":"后院果蔬","seasons":"四季","flavor":{"xiang":1},"basePrice":1,"unlockStage":1,"source":"种地","prank":false},{"id":"veg_19","name":"香菜","category":"veg","categoryZh":"后院果蔬","seasons":"四季","flavor":{"xiang":1},"basePrice":1,"unlockStage":1,"source":"种地","prank":false},{"id":"veg_20","name":"洋葱","category":"veg","categoryZh":"后院果蔬","seasons":"春","flavor":{"tian":1,"xiang":1},"basePrice":2,"unlockStage":2,"source":"种地","prank":false},{"id":"veg_21","name":"生姜","category":"veg","categoryZh":"后院果蔬","seasons":"秋","flavor":{"la":1,"xiang":1},"basePrice":2,"unlockStage":2,"source":"种地","prank":false},{"id":"veg_22","name":"草莓","category":"veg","categoryZh":"后院果蔬","seasons":"春","flavor":{"tian":3,"suan":1},"basePrice":6,"unlockStage":1,"source":"种地","prank":false},{"id":"veg_23","name":"西瓜","category":"veg","categoryZh":"后院果蔬","seasons":"夏","flavor":{"tian":3},"basePrice":8,"unlockStage":2,"source":"种地","prank":false},{"id":"veg_24","name":"哈密瓜","category":"veg","categoryZh":"后院果蔬","seasons":"夏","flavor":{"tian":3},"basePrice":8,"unlockStage":3,"source":"种地","prank":false},{"id":"grain_01","name":"小麦","category":"grain","categoryZh":"粮油豆制","seasons":"秋","flavor":{"tian":1},"basePrice":2,"unlockStage":1,"source":"种地","prank":false},{"id":"grain_02","name":"水稻","category":"grain","categoryZh":"粮油豆制","seasons":"秋","flavor":{"tian":1},"basePrice":2,"unlockStage":1,"source":"种地","prank":false},{"id":"grain_03","name":"糯米","category":"grain","categoryZh":"粮油豆制","seasons":"秋","flavor":{"tian":2},"basePrice":3,"unlockStage":3,"source":"种地","prank":false},{"id":"grain_04","name":"黄豆","category":"grain","categoryZh":"粮油豆制","seasons":"夏","flavor":{"xian":1,"xiang":1},"basePrice":2,"unlockStage":2,"source":"种地","prank":false},{"id":"grain_05","name":"红豆","category":"grain","categoryZh":"粮油豆制","seasons":"夏","flavor":{"tian":2},"basePrice":3,"unlockStage":2,"source":"种地","prank":false},{"id":"grain_06","name":"绿豆","category":"grain","categoryZh":"粮油豆制","seasons":"夏","flavor":{"tian":1},"basePrice":3,"unlockStage":2,"source":"种地","prank":false},{"id":"grain_07","name":"燕麦","category":"grain","categoryZh":"粮油豆制","seasons":"春","flavor":{"tian":1,"xiang":1},"basePrice":3,"unlockStage":3,"source":"种地","prank":false},{"id":"grain_08","name":"面粉","category":"grain","categoryZh":"粮油豆制","seasons":"-","flavor":{"tian":1},"basePrice":3,"unlockStage":1,"source":"石磨:小麦","prank":false},{"id":"grain_09","name":"手擀面","category":"grain","categoryZh":"粮油豆制","seasons":"-","flavor":{"xiang":1},"basePrice":4,"unlockStage":2,"source":"案板:面粉","prank":false},{"id":"grain_10","name":"米线","category":"grain","categoryZh":"粮油豆制","seasons":"-","flavor":{"xian":1},"basePrice":4,"unlockStage":3,"source":"石磨:水稻","prank":false},{"id":"grain_11","name":"红薯粉丝","category":"grain","categoryZh":"粮油豆制","seasons":"-","flavor":{"xian":1},"basePrice":4,"unlockStage":2,"source":"石磨:紫薯","prank":false},{"id":"grain_12","name":"年糕","category":"grain","categoryZh":"粮油豆制","seasons":"-","flavor":{"tian":1},"basePrice":5,"unlockStage":3,"source":"石磨:糯米","prank":false},{"id":"grain_13","name":"水豆腐","category":"grain","categoryZh":"粮油豆制","seasons":"-","flavor":{"xian":1},"basePrice":3,"unlockStage":2,"source":"石磨:黄豆","prank":false},{"id":"grain_14","name":"豆皮","category":"grain","categoryZh":"粮油豆制","seasons":"-","flavor":{"xian":1,"cui":1},"basePrice":4,"unlockStage":2,"source":"石磨:黄豆","prank":false},{"id":"grain_15","name":"腐竹","category":"grain","categoryZh":"粮油豆制","seasons":"-","flavor":{"xian":1,"xiang":1},"basePrice":4,"unlockStage":3,"source":"石磨:黄豆","prank":false},{"id":"grain_16","name":"炸响铃卷","category":"grain","categoryZh":"粮油豆制","seasons":"-","flavor":{"cui":3},"basePrice":6,"unlockStage":3,"source":"油锅:豆皮","prank":false},{"id":"grain_17","name":"魔芋结","category":"grain","categoryZh":"粮油豆制","seasons":"-","flavor":{"cui":2},"basePrice":4,"unlockStage":3,"source":"集市","prank":false},{"id":"meat_01","name":"五花肉","category":"meat","categoryZh":"畜牧肉蛋","seasons":"四季","flavor":{"xiang":3,"xian":1},"basePrice":8,"unlockStage":2,"source":"肉铺","prank":false},{"id":"meat_02","name":"排骨","category":"meat","categoryZh":"畜牧肉蛋","seasons":"四季","flavor":{"xian":2,"xiang":2},"basePrice":10,"unlockStage":2,"source":"肉铺","prank":false},{"id":"meat_03","name":"猪脚","category":"meat","categoryZh":"畜牧肉蛋","seasons":"四季","flavor":{"xiang":3},"basePrice":9,"unlockStage":3,"source":"肉铺","prank":false},{"id":"meat_04","name":"牛腩","category":"meat","categoryZh":"畜牧肉蛋","seasons":"四季","flavor":{"xian":3,"xiang":2},"basePrice":12,"unlockStage":2,"source":"肉铺","prank":false},{"id":"meat_05","name":"肥牛卷","category":"meat","categoryZh":"畜牧肉蛋","seasons":"四季","flavor":{"xiang":3,"xian":2},"basePrice":12,"unlockStage":3,"source":"切肉机:牛腩","prank":false},{"id":"meat_06","name":"羊肉卷","category":"meat","categoryZh":"畜牧肉蛋","seasons":"四季","flavor":{"xiang":3,"xian":1},"basePrice":12,"unlockStage":3,"source":"切肉机","prank":false},{"id":"meat_07","name":"鸡腿肉","category":"meat","categoryZh":"畜牧肉蛋","seasons":"四季","flavor":{"xian":3,"xiang":1},"basePrice":7,"unlockStage":2,"source":"养殖:鸡","prank":false},{"id":"meat_08","name":"鸭肉","category":"meat","categoryZh":"畜牧肉蛋","seasons":"四季","flavor":{"xian":2,"xiang":2},"basePrice":8,"unlockStage":3,"source":"养殖:鸭","prank":false},{"id":"meat_09","name":"鸡爪","category":"meat","categoryZh":"畜牧肉蛋","seasons":"四季","flavor":{"xiang":2},"basePrice":5,"unlockStage":2,"source":"养殖:鸡","prank":false},{"id":"meat_10","name":"鸭翅","category":"meat","categoryZh":"畜牧肉蛋","seasons":"四季","flavor":{"xiang":2},"basePrice":6,"unlockStage":3,"source":"养殖:鸭","prank":false},{"id":"meat_11","name":"鸭掌","category":"meat","categoryZh":"畜牧肉蛋","seasons":"四季","flavor":{"cui":2},"basePrice":6,"unlockStage":3,"source":"养殖:鸭","prank":false},{"id":"meat_12","name":"毛肚","category":"meat","categoryZh":"畜牧肉蛋","seasons":"四季","flavor":{"cui":3},"basePrice":10,"unlockStage":3,"source":"肉铺","prank":false},{"id":"meat_13","name":"黄喉","category":"meat","categoryZh":"畜牧肉蛋","seasons":"四季","flavor":{"cui":3},"basePrice":10,"unlockStage":4,"source":"肉铺","prank":false},{"id":"meat_14","name":"鸭血","category":"meat","categoryZh":"畜牧肉蛋","seasons":"四季","flavor":{"xian":2},"basePrice":5,"unlockStage":3,"source":"肉铺","prank":false},{"id":"meat_15","name":"猪大肠","category":"meat","categoryZh":"畜牧肉蛋","seasons":"四季","flavor":{"xiang":3},"basePrice":8,"unlockStage":4,"source":"肉铺","prank":false},{"id":"meat_16","name":"鸡胗","category":"meat","categoryZh":"畜牧肉蛋","seasons":"四季","flavor":{"cui":2,"xian":1},"basePrice":6,"unlockStage":3,"source":"养殖:鸡","prank":false},{"id":"meat_17","name":"手打牛肉丸","category":"meat","categoryZh":"畜牧肉蛋","seasons":"-","flavor":{"xian":2,"cui":1},"basePrice":9,"unlockStage":3,"source":"案板:牛腩","prank":false},{"id":"meat_18","name":"小酥肉","category":"meat","categoryZh":"畜牧肉蛋","seasons":"-","flavor":{"xiang":2,"cui":2},"basePrice":8,"unlockStage":2,"source":"油锅:五花肉","prank":false},{"id":"meat_19","name":"午餐肉","category":"meat","categoryZh":"畜牧肉蛋","seasons":"-","flavor":{"xiang":2},"basePrice":6,"unlockStage":3,"source":"集市","prank":false},{"id":"meat_20","name":"鸡蛋","category":"meat","categoryZh":"畜牧肉蛋","seasons":"四季","flavor":{"xian":2},"basePrice":2,"unlockStage":1,"source":"养殖:鸡","prank":false},{"id":"meat_21","name":"鹌鹑蛋","category":"meat","categoryZh":"畜牧肉蛋","seasons":"四季","flavor":{"xian":1},"basePrice":3,"unlockStage":3,"source":"养殖:鹌鹑","prank":false},{"id":"meat_22","name":"鹅蛋","category":"meat","categoryZh":"畜牧肉蛋","seasons":"四季","flavor":{"xian":2},"basePrice":5,"unlockStage":4,"source":"养殖:鹅","prank":false},{"id":"meat_23","name":"鲜牛奶","category":"meat","categoryZh":"畜牧肉蛋","seasons":"四季","flavor":{"tian":2,"xiang":1},"basePrice":4,"unlockStage":2,"source":"养殖:牛","prank":false},{"id":"meat_24","name":"黄油","category":"meat","categoryZh":"畜牧肉蛋","seasons":"-","flavor":{"xiang":3},"basePrice":6,"unlockStage":3,"source":"搅拌桶:鲜牛奶","prank":false},{"id":"meat_25","name":"发酵芝士","category":"meat","categoryZh":"畜牧肉蛋","seasons":"-","flavor":{"xiang":3,"suan":1},"basePrice":8,"unlockStage":3,"source":"发酵桶:鲜牛奶","prank":false},{"id":"sea_01","name":"三文鱼","category":"sea","categoryZh":"鱼塘海鲜","seasons":"秋冬","flavor":{"xian":3,"xiang":2},"basePrice":18,"unlockStage":3,"source":"远海栈桥","prank":false},{"id":"sea_02","name":"银鳕鱼","category":"sea","categoryZh":"鱼塘海鲜","seasons":"冬","flavor":{"xian":3},"basePrice":18,"unlockStage":4,"source":"远海栈桥","prank":false},{"id":"sea_03","name":"海鲈鱼","category":"sea","categoryZh":"鱼塘海鲜","seasons":"四季","flavor":{"xian":3},"basePrice":12,"unlockStage":3,"source":"东海浅滩","prank":false},{"id":"sea_04","name":"带鱼","category":"sea","categoryZh":"鱼塘海鲜","seasons":"秋冬","flavor":{"xian":2,"xiang":1},"basePrice":10,"unlockStage":3,"source":"东海浅滩","prank":false},{"id":"sea_05","name":"金枪鱼","category":"sea","categoryZh":"鱼塘海鲜","seasons":"夏","flavor":{"xian":3,"xiang":1},"basePrice":22,"unlockStage":4,"source":"远海栈桥","prank":false},{"id":"sea_06","name":"鱼籽","category":"sea","categoryZh":"鱼塘海鲜","seasons":"-","flavor":{"xian":2,"cui":1},"basePrice":8,"unlockStage":3,"source":"处理鱼获","prank":false},{"id":"sea_07","name":"手打鱼丸","category":"sea","categoryZh":"鱼塘海鲜","seasons":"-","flavor":{"xian":2,"cui":1},"basePrice":8,"unlockStage":3,"source":"案板:海鲈鱼","prank":false},{"id":"sea_08","name":"大明虾","category":"sea","categoryZh":"鱼塘海鲜","seasons":"夏","flavor":{"xian":3,"tian":1},"basePrice":12,"unlockStage":3,"source":"东海浅滩","prank":false},{"id":"sea_09","name":"小龙虾","category":"sea","categoryZh":"鱼塘海鲜","seasons":"夏秋","flavor":{"xian":2},"basePrice":8,"unlockStage":2,"source":"后院鱼塘","prank":false},{"id":"sea_10","name":"梭子蟹","category":"sea","categoryZh":"鱼塘海鲜","seasons":"秋","flavor":{"xian":3,"tian":1},"basePrice":16,"unlockStage":3,"source":"东海浅滩","prank":false},{"id":"sea_11","name":"蟹黄膏","category":"sea","categoryZh":"鱼塘海鲜","seasons":"-","flavor":{"xian":3,"xiang":2},"basePrice":20,"unlockStage":4,"source":"处理:梭子蟹","prank":false},{"id":"sea_12","name":"手打虾滑","category":"sea","categoryZh":"鱼塘海鲜","seasons":"-","flavor":{"xian":2,"cui":1},"basePrice":10,"unlockStage":3,"source":"案板:大明虾","prank":false},{"id":"sea_13","name":"蟹柳","category":"sea","categoryZh":"鱼塘海鲜","seasons":"-","flavor":{"xian":1,"tian":1},"basePrice":5,"unlockStage":3,"source":"集市","prank":false},{"id":"sea_14","name":"扇贝","category":"sea","categoryZh":"鱼塘海鲜","seasons":"四季","flavor":{"xian":3},"basePrice":10,"unlockStage":3,"source":"赶海","prank":false},{"id":"sea_15","name":"花甲","category":"sea","categoryZh":"鱼塘海鲜","seasons":"四季","flavor":{"xian":2},"basePrice":6,"unlockStage":3,"source":"赶海","prank":false},{"id":"sea_16","name":"田螺","category":"sea","categoryZh":"鱼塘海鲜","seasons":"四季","flavor":{"xian":2},"basePrice":4,"unlockStage":1,"source":"后院鱼塘","prank":false},{"id":"sea_17","name":"生蚝","category":"sea","categoryZh":"鱼塘海鲜","seasons":"秋冬","flavor":{"xian":3},"basePrice":12,"unlockStage":4,"source":"赶海","prank":false},{"id":"sea_18","name":"鱿鱼须","category":"sea","categoryZh":"鱼塘海鲜","seasons":"夏","flavor":{"xian":2,"cui":2},"basePrice":9,"unlockStage":3,"source":"东海浅滩","prank":false},{"id":"sea_19","name":"海带","category":"sea","categoryZh":"鱼塘海鲜","seasons":"四季","flavor":{"xian":1},"basePrice":3,"unlockStage":3,"source":"赶海","prank":false},{"id":"wild_01","name":"香菇","category":"wild","categoryZh":"山野果林","seasons":"四季","flavor":{"xian":3},"basePrice":4,"unlockStage":1,"source":"森林","prank":false},{"id":"wild_02","name":"金针菇","category":"wild","categoryZh":"山野果林","seasons":"四季","flavor":{"xian":1,"cui":2},"basePrice":3,"unlockStage":2,"source":"森林","prank":false},{"id":"wild_03","name":"黑木耳","category":"wild","categoryZh":"山野果林","seasons":"四季","flavor":{"cui":2},"basePrice":3,"unlockStage":2,"source":"森林","prank":false},{"id":"wild_04","name":"口蘑","category":"wild","categoryZh":"山野果林","seasons":"春秋","flavor":{"xian":2},"basePrice":4,"unlockStage":3,"source":"森林","prank":false},{"id":"wild_05","name":"杏鲍菇","category":"wild","categoryZh":"山野果林","seasons":"秋","flavor":{"xian":2,"cui":1},"basePrice":4,"unlockStage":3,"source":"森林","prank":false},{"id":"wild_06","name":"松茸","category":"wild","categoryZh":"山野果林","seasons":"秋","flavor":{"xian":4},"basePrice":30,"unlockStage":4,"source":"森林深处","prank":false},{"id":"wild_07","name":"黑松露","category":"wild","categoryZh":"山野果林","seasons":"秋冬","flavor":{"xian":3,"xiang":3},"basePrice":40,"unlockStage":5,"source":"小狗寻宝","prank":false},{"id":"wild_08","name":"春笋","category":"wild","categoryZh":"山野果林","seasons":"春","flavor":{"cui":3,"xian":1},"basePrice":6,"unlockStage":3,"source":"森林","prank":false},{"id":"wild_09","name":"苹果","category":"wild","categoryZh":"山野果林","seasons":"秋","flavor":{"tian":2,"suan":1},"basePrice":4,"unlockStage":2,"source":"果树","prank":false},{"id":"wild_10","name":"蜜橘","category":"wild","categoryZh":"山野果林","seasons":"冬","flavor":{"tian":2,"suan":1},"basePrice":4,"unlockStage":2,"source":"果树","prank":false},{"id":"wild_11","name":"西柚","category":"wild","categoryZh":"山野果林","seasons":"冬","flavor":{"suan":2,"tian":1},"basePrice":5,"unlockStage":3,"source":"果树","prank":false},{"id":"wild_12","name":"猕猴桃","category":"wild","categoryZh":"山野果林","seasons":"秋","flavor":{"suan":2,"tian":2},"basePrice":5,"unlockStage":3,"source":"果树","prank":false},{"id":"wild_13","name":"大芒果","category":"wild","categoryZh":"山野果林","seasons":"夏","flavor":{"tian":3},"basePrice":7,"unlockStage":3,"source":"果树","prank":false},{"id":"wild_14","name":"水蜜桃","category":"wild","categoryZh":"山野果林","seasons":"夏","flavor":{"tian":3},"basePrice":6,"unlockStage":3,"source":"果树","prank":false},{"id":"wild_15","name":"樱桃","category":"wild","categoryZh":"山野果林","seasons":"春","flavor":{"tian":2,"suan":1},"basePrice":8,"unlockStage":3,"source":"果树","prank":false},{"id":"wild_16","name":"金枕榴莲","category":"wild","categoryZh":"山野果林","seasons":"夏","flavor":{"tian":3,"xiang":2},"basePrice":25,"unlockStage":4,"source":"南方商人","prank":false},{"id":"wild_17","name":"椰子","category":"wild","categoryZh":"山野果林","seasons":"夏","flavor":{"tian":2},"basePrice":6,"unlockStage":3,"source":"海滩","prank":false},{"id":"wild_18","name":"柠檬","category":"wild","categoryZh":"山野果林","seasons":"四季","flavor":{"suan":3},"basePrice":3,"unlockStage":2,"source":"果树","prank":false},{"id":"wild_19","name":"蓝莓","category":"wild","categoryZh":"山野果林","seasons":"夏","flavor":{"tian":2,"suan":1},"basePrice":6,"unlockStage":3,"source":"森林","prank":false},{"id":"wild_20","name":"山楂","category":"wild","categoryZh":"山野果林","seasons":"秋","flavor":{"suan":3},"basePrice":3,"unlockStage":3,"source":"森林","prank":false},{"id":"wild_21","name":"野蜂蜜","category":"wild","categoryZh":"山野果林","seasons":"春夏","flavor":{"tian":4},"basePrice":8,"unlockStage":3,"source":"蜂箱","prank":false},{"id":"wild_22","name":"咖啡豆","category":"wild","categoryZh":"山野果林","seasons":"四季","flavor":{"xiang":3},"basePrice":6,"unlockStage":3,"source":"温室","prank":false},{"id":"wild_23","name":"鲜茶叶","category":"wild","categoryZh":"山野果林","seasons":"春","flavor":{"xiang":2},"basePrice":4,"unlockStage":2,"source":"茶树","prank":false},{"id":"seasoning_01","name":"海盐","category":"seasoning","categoryZh":"底料调味","seasons":"-","flavor":{"xian":1},"basePrice":1,"unlockStage":1,"source":"杂货铺","prank":false},{"id":"seasoning_02","name":"蔗糖","category":"seasoning","categoryZh":"底料调味","seasons":"-","flavor":{"tian":2},"basePrice":1,"unlockStage":1,"source":"杂货铺","prank":false},{"id":"seasoning_03","name":"酱油","category":"seasoning","categoryZh":"底料调味","seasons":"-","flavor":{"xian":2},"basePrice":2,"unlockStage":1,"source":"发酵桶:黄豆","prank":false},{"id":"seasoning_04","name":"香醋","category":"seasoning","categoryZh":"底料调味","seasons":"-","flavor":{"suan":3},"basePrice":2,"unlockStage":2,"source":"发酵桶:糯米","prank":false},{"id":"seasoning_05","name":"猪油","category":"seasoning","categoryZh":"底料调味","seasons":"-","flavor":{"xiang":3},"basePrice":2,"unlockStage":1,"source":"熬油:五花肉","prank":false},{"id":"seasoning_06","name":"红油辣子","category":"seasoning","categoryZh":"底料调味","seasons":"-","flavor":{"la":3,"xiang":2},"basePrice":3,"unlockStage":2,"source":"炒锅:红辣椒","prank":false},{"id":"seasoning_07","name":"花椒香料","category":"seasoning","categoryZh":"底料调味","seasons":"-","flavor":{"la":2,"xiang":2},"basePrice":3,"unlockStage":2,"source":"杂货铺","prank":false},{"id":"seasoning_08","name":"韩式春酱","category":"seasoning","categoryZh":"底料调味","seasons":"-","flavor":{"xian":2,"tian":1},"basePrice":4,"unlockStage":3,"source":"杂货铺","prank":false},{"id":"seasoning_09","name":"咖喱块","category":"seasoning","categoryZh":"底料调味","seasons":"-","flavor":{"la":1,"xiang":3},"basePrice":4,"unlockStage":3,"source":"杂货铺","prank":false},{"id":"seasoning_10","name":"酸笋","category":"seasoning","categoryZh":"底料调味","seasons":"-","flavor":{"suan":3},"basePrice":3,"unlockStage":4,"source":"发酵桶:春笋","prank":false},{"id":"seasoning_11","name":"牛油麻辣锅底","category":"seasoning","categoryZh":"底料调味","seasons":"-","flavor":{"la":4,"xiang":3},"basePrice":10,"unlockStage":3,"source":"炒锅:红辣椒+黄油","prank":false},{"id":"seasoning_12","name":"浓白骨汤底","category":"seasoning","categoryZh":"底料调味","seasons":"-","flavor":{"xian":4},"basePrice":8,"unlockStage":3,"source":"大铜锅:排骨","prank":false},{"id":"seasoning_13","name":"糟粕醋酸辣底","category":"seasoning","categoryZh":"底料调味","seasons":"-","flavor":{"suan":3,"la":2},"basePrice":8,"unlockStage":4,"source":"发酵桶:糯米","prank":false},{"id":"seasoning_14","name":"菌菇高汤底","category":"seasoning","categoryZh":"底料调味","seasons":"-","flavor":{"xian":4},"basePrice":8,"unlockStage":3,"source":"大铜锅:香菇+口蘑","prank":false},{"id":"rare_01","name":"发光浆果","category":"rare","categoryZh":"奇幻稀有","seasons":"-","flavor":{"tian":3},"basePrice":30,"unlockStage":4,"source":"深矿洞","prank":false},{"id":"rare_02","name":"岩浆火椒","category":"rare","categoryZh":"奇幻稀有","seasons":"-","flavor":{"la":5},"basePrice":35,"unlockStage":5,"source":"深矿洞岩浆层","prank":false},{"id":"rare_03","name":"冰晶薄荷","category":"rare","categoryZh":"奇幻稀有","seasons":"-","flavor":{"tian":1,"suan":1},"basePrice":30,"unlockStage":5,"source":"雪山冰窟","prank":false},{"id":"rare_04","name":"月光蘑菇","category":"rare","categoryZh":"奇幻稀有","seasons":"-","flavor":{"xian":4},"basePrice":30,"unlockStage":4,"source":"深夜森林","prank":false},{"id":"rare_05","name":"黄金胡萝卜","category":"rare","categoryZh":"奇幻稀有","seasons":"-","flavor":{"tian":4},"basePrice":50,"unlockStage":5,"source":"丰收祭坛","prank":false},{"id":"rare_06","name":"蜜汁琥珀","category":"rare","categoryZh":"奇幻稀有","seasons":"-","flavor":{"tian":5},"basePrice":40,"unlockStage":5,"source":"深夜精怪","prank":false},{"id":"rare_07","name":"迷雾茶芽","category":"rare","categoryZh":"奇幻稀有","seasons":"-","flavor":{"xiang":3},"basePrice":35,"unlockStage":5,"source":"迷雾森林","prank":false},{"id":"rare_08","name":"深海珍珠贝","category":"rare","categoryZh":"奇幻稀有","seasons":"-","flavor":{"xian":5},"basePrice":45,"unlockStage":5,"source":"矿洞暗河","prank":false},{"id":"rare_09","name":"星露花蜜","category":"rare","categoryZh":"奇幻稀有","seasons":"-","flavor":{"tian":5},"basePrice":45,"unlockStage":5,"source":"流星夜","prank":false},{"id":"rare_10","name":"幻彩跳跳糖","category":"rare","categoryZh":"奇幻稀有","seasons":"-","flavor":{"tian":3,"cui":3},"basePrice":30,"unlockStage":4,"source":"行脚商人","prank":false},{"id":"prank_01","name":"野生青椒","category":"prank","categoryZh":"整蛊黑暗","seasons":"-","flavor":{"la":1},"basePrice":0,"unlockStage":1,"source":"荒草丛","prank":true},{"id":"prank_02","name":"癞皮苦瓜","category":"prank","categoryZh":"整蛊黑暗","seasons":"-","flavor":{"suan":1},"basePrice":0,"unlockStage":2,"source":"荒草丛","prank":true},{"id":"prank_03","name":"折耳根","category":"prank","categoryZh":"整蛊黑暗","seasons":"-","flavor":{"suan":1},"basePrice":0,"unlockStage":2,"source":"荒草丛","prank":true},{"id":"prank_04","name":"野香椿","category":"prank","categoryZh":"整蛊黑暗","seasons":"-","flavor":{"xiang":1},"basePrice":0,"unlockStage":3,"source":"荒草丛","prank":true},{"id":"prank_05","name":"毒土豆","category":"prank","categoryZh":"整蛊黑暗","seasons":"-","flavor":{"xian":1},"basePrice":0,"unlockStage":2,"source":"荒草丛","prank":true},{"id":"prank_06","name":"怪味臭蘑菇","category":"prank","categoryZh":"整蛊黑暗","seasons":"-","flavor":{"xian":1},"basePrice":0,"unlockStage":3,"source":"荒草丛","prank":true}]'),Ty=[{id:"board",name:"木砧板 · 刀工台",unlockStage:1,ops:"切厚块 / 切薄片 / 切细丝 / 手工剁馅摔打",desc:"厚块耐炖吸汤，薄片快炒爽脆，细丝适合拌面凉拌，牛腩/海鲈鱼/大明虾剁打成手打丸子或虾滑"},{id:"mill",name:"石磨与擀面台",unlockStage:2,ops:"磨粉 / 擀面 / 压豆制",desc:"小麦→面粉→手擀面，水稻→米线，糯米→年糕，紫薯→红薯粉丝，黄豆→浓豆浆/卤水豆腐/豆皮/腐竹"},{id:"jar",name:"腌制陶瓮与拌料盆",unlockStage:2,ops:"码味腌制 / 醒面",desc:"肉禽下锅或上烤架前用酱油、生姜、花椒或野蜂蜜腌制，赋予「入味」工序标记"},{id:"slicer",name:"切肉刨片机与搅打桶",unlockStage:3,ops:"薄切刨卷 / 搅打乳脂",desc:"牛腩→肥牛卷、羊肉卷；鲜牛奶搅打→黄油"},{id:"oilpot",name:"熬油与底料小锅",unlockStage:2,ops:"熬油 / 泼辣子 / 吊高汤",desc:"五花肉熬猪油（附赠猪油渣），红辣椒泼红油辣子，黄油炒辣料熬牛油麻辣锅底，吊浓白骨汤底与菌菇高汤底"}],Ay=JSON.parse('[{"id":"campfire_01","name":"番茄炒蛋","station":"campfire","stationZh":"营火铁锅","need":["veg_02","meat_20"],"needZh":"西红柿 鸡蛋","unlockStage":1,"basePrice":22,"buff":null,"feast":false},{"id":"campfire_02","name":"番茄土豆汤","station":"campfire","stationZh":"营火铁锅","need":["veg_02","veg_01"],"needZh":"西红柿 土豆","unlockStage":1,"basePrice":18,"buff":null,"feast":false},{"id":"campfire_03","name":"白菜蛋花汤","station":"campfire","stationZh":"营火铁锅","need":["veg_13","meat_20"],"needZh":"大白菜 鸡蛋","unlockStage":1,"basePrice":16,"buff":null,"feast":false},{"id":"campfire_04","name":"胡萝卜土豆炖菜","station":"campfire","stationZh":"营火铁锅","need":["veg_07","veg_01","wild_01"],"needZh":"胡萝卜 土豆 香菇","unlockStage":1,"basePrice":20,"buff":null,"feast":false},{"id":"claypot_01","name":"土豆排骨炖粉条","station":"claypot","stationZh":"砂锅汤煲","need":["meat_02","veg_01","grain_11"],"needZh":"排骨 土豆 红薯粉丝","unlockStage":2,"basePrice":48,"buff":"暖胃驱寒","feast":false},{"id":"claypot_02","name":"秘制无青椒黄焖鸡","station":"claypot","stationZh":"砂锅汤煲","need":["meat_07","veg_01","wild_01","seasoning_03"],"needZh":"鸡腿肉 土豆 香菇 酱油","unlockStage":2,"basePrice":46,"buff":"暖胃驱寒","feast":false},{"id":"claypot_03","name":"浓汤番茄炖牛腩","station":"claypot","stationZh":"砂锅汤煲","need":["meat_04","veg_02","veg_01"],"needZh":"牛腩 西红柿 土豆","unlockStage":2,"basePrice":52,"buff":"大力牛腩","feast":false},{"id":"claypot_04","name":"酸汤肥牛金针菇","station":"claypot","stationZh":"砂锅汤煲","need":["meat_05","wild_02","seasoning_10"],"needZh":"肥牛卷 金针菇 酸笋","unlockStage":4,"basePrice":56,"buff":"喷火火箭","feast":false},{"id":"claypot_05","name":"菌菇老鸭煲","station":"claypot","stationZh":"砂锅汤煲","need":["meat_08","seasoning_14","wild_04"],"needZh":"鸭肉 菌菇高汤底 口蘑","unlockStage":3,"basePrice":62,"buff":"暖胃驱寒","feast":false},{"id":"claypot_06","name":"蒜蓉粉丝扇贝煲","station":"claypot","stationZh":"砂锅汤煲","need":["sea_14","grain_11","veg_18"],"needZh":"扇贝 红薯粉丝 小葱","unlockStage":3,"basePrice":64,"buff":"海神眷顾","feast":false},{"id":"claypot_07","name":"奶油海鲜浓汤","station":"claypot","stationZh":"砂锅汤煲","need":["meat_23","meat_24","sea_08","sea_14"],"needZh":"鲜牛奶 黄油 大明虾 扇贝","unlockStage":4,"basePrice":66,"buff":"海神眷顾","feast":false},{"id":"copperpot_01","name":"牛油满贯火锅","station":"copperpot","stationZh":"铜火锅与大蒸笼","need":["seasoning_11","grain_14","veg_01","meat_05"],"needZh":"牛油麻辣锅底 豆皮 土豆 肥牛卷","unlockStage":3,"basePrice":88,"buff":"喷火火箭","feast":true},{"id":"copperpot_02","name":"浓香骨汤火锅","station":"copperpot","stationZh":"铜火锅与大蒸笼","need":["seasoning_12","veg_12","meat_06","grain_14"],"needZh":"浓白骨汤底 娃娃菜 羊肉卷 豆皮","unlockStage":3,"basePrice":76,"buff":"暖胃驱寒","feast":true},{"id":"copperpot_03","name":"暖胃猪肚鸡锅","station":"copperpot","stationZh":"铜火锅与大蒸笼","need":["seasoning_12","meat_07","veg_21","wild_01"],"needZh":"浓白骨汤底 鸡腿肉 生姜 香菇","unlockStage":3,"basePrice":70,"buff":"暖胃驱寒","feast":true},{"id":"copperpot_04","name":"糟粕醋海鲜锅","station":"copperpot","stationZh":"铜火锅与大蒸笼","need":["seasoning_13","sea_15","sea_08","sea_18"],"needZh":"糟粕醋酸辣底 花甲 大明虾 鱿鱼须","unlockStage":4,"basePrice":92,"buff":"海神眷顾","feast":true},{"id":"copperpot_05","name":"韩式年糕部队锅","station":"copperpot","stationZh":"铜火锅与大蒸笼","need":["seasoning_08","grain_12","meat_19","meat_25"],"needZh":"韩式春酱 年糕 午餐肉 发酵芝士","unlockStage":4,"basePrice":68,"buff":null,"feast":true},{"id":"copperpot_06","name":"寿喜烧肥牛锅","station":"copperpot","stationZh":"铜火锅与大蒸笼","need":["seasoning_03","seasoning_02","meat_05","meat_20"],"needZh":"酱油 蔗糖 肥牛卷 鸡蛋","unlockStage":4,"basePrice":72,"buff":null,"feast":true},{"id":"copperpot_07","name":"毛血旺大盆","station":"copperpot","stationZh":"铜火锅与大蒸笼","need":["meat_14","meat_12","meat_13","seasoning_06"],"needZh":"鸭血 毛肚 黄喉 红油辣子","unlockStage":4,"basePrice":80,"buff":"喷火火箭","feast":true},{"id":"copperpot_08","name":"麻辣小龙虾盆","station":"copperpot","stationZh":"铜火锅与大蒸笼","need":["sea_09","seasoning_06","seasoning_07"],"needZh":"小龙虾 红油辣子 花椒香料","unlockStage":2,"basePrice":70,"buff":"喷火火箭","feast":false},{"id":"copperpot_09","name":"迷之乱炖锅","station":"copperpot","stationZh":"铜火锅与大蒸笼","need":[],"needZh":"任意 + 任一整蛊食材","unlockStage":1,"basePrice":1,"buff":"试毒翻车","feast":false},{"id":"wok_01","name":"招牌土豆牛腩饭","station":"wok","stationZh":"大铁炒锅","need":["meat_04","veg_01","grain_02"],"needZh":"牛腩 土豆 水稻","unlockStage":2,"basePrice":42,"buff":"大力牛腩","feast":false},{"id":"wok_02","name":"金尊蟹黄拌饭","station":"wok","stationZh":"大铁炒锅","need":["sea_11","grain_02","veg_18"],"needZh":"蟹黄膏 水稻 小葱","unlockStage":4,"basePrice":58,"buff":"海神眷顾","feast":false},{"id":"wok_03","name":"黄焖鸡米饭","station":"wok","stationZh":"大铁炒锅","need":["meat_07","veg_01","wild_01","grain_02"],"needZh":"鸡腿肉 土豆 香菇 水稻","unlockStage":2,"basePrice":40,"buff":"暖胃驱寒","feast":false},{"id":"wok_04","name":"台式慢炖卤肉饭","station":"wok","stationZh":"大铁炒锅","need":["meat_01","seasoning_03","seasoning_02","grain_02"],"needZh":"五花肉 酱油 蔗糖 水稻","unlockStage":2,"basePrice":36,"buff":null,"feast":false},{"id":"wok_05","name":"照烧蜜汁鸡腿饭","station":"wok","stationZh":"大铁炒锅","need":["meat_07","wild_21","seasoning_03","grain_02"],"needZh":"鸡腿肉 野蜂蜜 酱油 水稻","unlockStage":3,"basePrice":40,"buff":null,"feast":false},{"id":"wok_06","name":"滑蛋虾仁盖饭","station":"wok","stationZh":"大铁炒锅","need":["meat_20","sea_08","grain_02"],"needZh":"鸡蛋 大明虾 水稻","unlockStage":3,"basePrice":38,"buff":null,"feast":false},{"id":"wok_07","name":"日式肥牛丼","station":"wok","stationZh":"大铁炒锅","need":["meat_05","veg_20","seasoning_03","grain_02"],"needZh":"肥牛卷 洋葱 酱油 水稻","unlockStage":3,"basePrice":38,"buff":null,"feast":false},{"id":"wok_08","name":"麻婆豆腐饭","station":"wok","stationZh":"大铁炒锅","need":["grain_13","seasoning_07","seasoning_06","grain_02"],"needZh":"水豆腐 花椒香料 红油辣子 水稻","unlockStage":2,"basePrice":30,"buff":"喷火火箭","feast":false},{"id":"wok_09","name":"鱼香肉丝饭","station":"wok","stationZh":"大铁炒锅","need":["meat_01","wild_03","veg_07","grain_02"],"needZh":"五花肉 黑木耳 胡萝卜 水稻","unlockStage":2,"basePrice":32,"buff":null,"feast":false},{"id":"wok_10","name":"猪油渣酱油拌饭","station":"wok","stationZh":"大铁炒锅","need":["seasoning_05","seasoning_03","grain_02"],"needZh":"猪油 酱油 水稻","unlockStage":1,"basePrice":18,"buff":null,"feast":false},{"id":"wok_11","name":"扬州什锦炒饭","station":"wok","stationZh":"大铁炒锅","need":["meat_20","veg_05","veg_07","grain_02"],"needZh":"鸡蛋 豌豆 胡萝卜 水稻","unlockStage":2,"basePrice":24,"buff":null,"feast":false},{"id":"wok_12","name":"拉丝芝士海鲜焗饭","station":"wok","stationZh":"大铁炒锅","need":["meat_25","sea_08","sea_18","grain_02"],"needZh":"发酵芝士 大明虾 鱿鱼须 水稻","unlockStage":4,"basePrice":56,"buff":null,"feast":false},{"id":"wok_13","name":"西班牙海鲜铁盘饭","station":"wok","stationZh":"大铁炒锅","need":["sea_15","sea_08","veg_02","grain_02"],"needZh":"花甲 大明虾 西红柿 水稻","unlockStage":4,"basePrice":62,"buff":"海神眷顾","feast":false},{"id":"wok_14","name":"鲜竹筒糯米饭","station":"wok","stationZh":"大铁炒锅","need":["grain_03","wild_08","meat_01"],"needZh":"糯米 春笋 五花肉","unlockStage":3,"basePrice":44,"buff":null,"feast":false},{"id":"wok_15","name":"黑松露牛排烩饭","station":"wok","stationZh":"大铁炒锅","need":["wild_07","meat_04","meat_24","grain_02"],"needZh":"黑松露 牛腩 黄油 水稻","unlockStage":5,"basePrice":98,"buff":"大力牛腩","feast":false},{"id":"noodle_01","name":"浓香蟹黄拌面","station":"noodle","stationZh":"煮面大釜","need":["sea_11","grain_09","veg_18"],"needZh":"蟹黄膏 手擀面 小葱","unlockStage":4,"basePrice":56,"buff":"海神眷顾","feast":false},{"id":"noodle_02","name":"韩式黑酱炸酱面","station":"noodle","stationZh":"煮面大釜","need":["seasoning_08","grain_09","meat_01","veg_04"],"needZh":"韩式春酱 手擀面 五花肉 黄瓜","unlockStage":3,"basePrice":34,"buff":null,"feast":false},{"id":"noodle_03","name":"老北京炸酱面","station":"noodle","stationZh":"煮面大釜","need":["seasoning_03","grain_09","meat_01","veg_04"],"needZh":"酱油 手擀面 五花肉 黄瓜","unlockStage":3,"basePrice":32,"buff":null,"feast":false},{"id":"noodle_04","name":"麻酱鸡丝凉面","station":"noodle","stationZh":"煮面大釜","need":["meat_07","veg_04","grain_09","grain_04"],"needZh":"鸡腿肉 黄瓜 手擀面 黄豆","unlockStage":3,"basePrice":30,"buff":null,"feast":false},{"id":"noodle_05","name":"芝麻热干面","station":"noodle","stationZh":"煮面大釜","need":["grain_09","grain_04","veg_18"],"needZh":"手擀面 黄豆 小葱","unlockStage":2,"basePrice":22,"buff":null,"feast":false},{"id":"noodle_06","name":"开洋葱油拌面","station":"noodle","stationZh":"煮面大釜","need":["grain_09","veg_18","seasoning_05","seasoning_03"],"needZh":"手擀面 小葱 猪油 酱油","unlockStage":2,"basePrice":22,"buff":null,"feast":false},{"id":"noodle_07","name":"骨汤麻辣烫","station":"noodle","stationZh":"煮面大釜","need":["seasoning_12","grain_14","veg_01","meat_17","grain_11"],"needZh":"浓白骨汤底 豆皮 土豆 手打牛肉丸 红薯粉丝","unlockStage":3,"basePrice":46,"buff":"暖胃驱寒","feast":false},{"id":"noodle_08","name":"柳州酸笋螺蛳粉","station":"noodle","stationZh":"煮面大釜","need":["grain_10","seasoning_10","sea_16","grain_15"],"needZh":"米线 酸笋 田螺 腐竹","unlockStage":4,"basePrice":42,"buff":"喷火火箭","feast":false},{"id":"noodle_09","name":"牛肉板面","station":"noodle","stationZh":"煮面大釜","need":["grain_09","meat_04","seasoning_06"],"needZh":"手擀面 牛腩 红油辣子","unlockStage":3,"basePrice":36,"buff":null,"feast":false},{"id":"noodle_10","name":"重庆麻辣小面","station":"noodle","stationZh":"煮面大釜","need":["grain_09","seasoning_06","seasoning_07","veg_15"],"needZh":"手擀面 红油辣子 花椒香料 油麦菜","unlockStage":2,"basePrice":24,"buff":"喷火火箭","feast":false},{"id":"noodle_11","name":"番茄鸡蛋手擀面","station":"noodle","stationZh":"煮面大釜","need":["grain_09","veg_02","meat_20"],"needZh":"手擀面 西红柿 鸡蛋","unlockStage":2,"basePrice":24,"buff":null,"feast":false},{"id":"noodle_12","name":"豚骨叉烧拉面","station":"noodle","stationZh":"煮面大釜","need":["seasoning_12","meat_01","meat_20","grain_09"],"needZh":"浓白骨汤底 五花肉 鸡蛋 手擀面","unlockStage":4,"basePrice":48,"buff":null,"feast":false},{"id":"noodle_13","name":"鲜虾云吞面","station":"noodle","stationZh":"煮面大釜","need":["grain_08","sea_08","grain_09","veg_18"],"needZh":"面粉 大明虾 手擀面 小葱","unlockStage":4,"basePrice":40,"buff":null,"feast":false},{"id":"noodle_14","name":"鲜汤过桥米线","station":"noodle","stationZh":"煮面大釜","need":["grain_10","seasoning_14","meat_21","meat_07"],"needZh":"米线 菌菇高汤底 鹌鹑蛋 鸡腿肉","unlockStage":3,"basePrice":42,"buff":null,"feast":false},{"id":"noodle_15","name":"奶油培根意面","station":"noodle","stationZh":"煮面大釜","need":["grain_09","meat_23","meat_24","meat_01"],"needZh":"手擀面 鲜牛奶 黄油 五花肉","unlockStage":4,"basePrice":44,"buff":null,"feast":false},{"id":"grill_01","name":"炭烤滋油五花肉","station":"grill","stationZh":"果木炭烤架","need":["meat_01","veg_14"],"needZh":"五花肉 生菜","unlockStage":2,"basePrice":30,"buff":null,"feast":false},{"id":"grill_02","name":"铁板烤鱿鱼须","station":"grill","stationZh":"果木炭烤架","need":["sea_18","seasoning_06"],"needZh":"鱿鱼须 红油辣子","unlockStage":3,"basePrice":28,"buff":null,"feast":false},{"id":"grill_03","name":"蒜蓉烤花甲","station":"grill","stationZh":"果木炭烤架","need":["sea_15","veg_18"],"needZh":"花甲 小葱","unlockStage":3,"basePrice":26,"buff":"海神眷顾","feast":false},{"id":"grill_04","name":"炭烤生蚝","station":"grill","stationZh":"果木炭烤架","need":["sea_17","veg_18"],"needZh":"生蚝 小葱","unlockStage":4,"basePrice":34,"buff":"海神眷顾","feast":false},{"id":"grill_05","name":"秘制辣烤鸡爪","station":"grill","stationZh":"果木炭烤架","need":["meat_09","seasoning_06"],"needZh":"鸡爪 红油辣子","unlockStage":2,"basePrice":22,"buff":"喷火火箭","feast":false},{"id":"grill_06","name":"蜜汁烤鸭翅","station":"grill","stationZh":"果木炭烤架","need":["meat_10","wild_21"],"needZh":"鸭翅 野蜂蜜","unlockStage":3,"basePrice":26,"buff":null,"feast":false},{"id":"grill_07","name":"孜然羊肉串","station":"grill","stationZh":"果木炭烤架","need":["meat_06","seasoning_07"],"needZh":"羊肉卷 花椒香料","unlockStage":3,"basePrice":28,"buff":"喷火火箭","feast":false},{"id":"grill_08","name":"黑椒厚切牛排","station":"grill","stationZh":"果木炭烤架","need":["meat_04","meat_24","seasoning_01"],"needZh":"牛腩 黄油 海盐","unlockStage":3,"basePrice":58,"buff":"大力牛腩","feast":false},{"id":"grill_09","name":"香煎三文鱼排","station":"grill","stationZh":"果木炭烤架","need":["sea_01","wild_18","seasoning_01"],"needZh":"三文鱼 柠檬 海盐","unlockStage":4,"basePrice":56,"buff":"海神眷顾","feast":false},{"id":"grill_10","name":"黄油烤甜玉米","station":"grill","stationZh":"果木炭烤架","need":["veg_08","meat_24"],"needZh":"甜玉米 黄油","unlockStage":2,"basePrice":16,"buff":null,"feast":false},{"id":"grill_11","name":"烤豆皮金针菇卷","station":"grill","stationZh":"果木炭烤架","need":["grain_14","wild_02"],"needZh":"豆皮 金针菇","unlockStage":2,"basePrice":18,"buff":null,"feast":false},{"id":"grill_12","name":"芝士烤榴莲碗","station":"grill","stationZh":"果木炭烤架","need":["wild_16","meat_25"],"needZh":"金枕榴莲 发酵芝士","unlockStage":4,"basePrice":52,"buff":"花香亲和","feast":false},{"id":"fryer_01","name":"椒盐小酥肉","station":"fryer","stationZh":"滚油炸锅","need":["meat_18","seasoning_07"],"needZh":"小酥肉 花椒香料","unlockStage":2,"basePrice":24,"buff":null,"feast":false},{"id":"fryer_02","name":"爆浆芝士虾球","station":"fryer","stationZh":"滚油炸锅","need":["sea_08","meat_25","grain_08"],"needZh":"大明虾 发酵芝士 面粉","unlockStage":4,"basePrice":38,"buff":null,"feast":false},{"id":"fryer_03","name":"脆炸土豆片薯条","station":"fryer","stationZh":"滚油炸锅","need":["veg_01","seasoning_05","seasoning_01"],"needZh":"土豆 猪油 海盐","unlockStage":1,"basePrice":14,"buff":null,"feast":false},{"id":"fryer_04","name":"黄金炸鸡块","station":"fryer","stationZh":"滚油炸锅","need":["meat_07","grain_08","seasoning_05"],"needZh":"鸡腿肉 面粉 猪油","unlockStage":2,"basePrice":26,"buff":null,"feast":false},{"id":"oven_01","name":"金枕榴莲芝士披萨","station":"oven","stationZh":"砖石烘焙窑","need":["wild_16","meat_25","grain_08"],"needZh":"金枕榴莲 发酵芝士 面粉","unlockStage":4,"basePrice":68,"buff":"花香亲和","feast":false},{"id":"oven_02","name":"培根口蘑披萨","station":"oven","stationZh":"砖石烘焙窑","need":["meat_01","wild_04","meat_25","grain_08"],"needZh":"五花肉 口蘑 发酵芝士 面粉","unlockStage":3,"basePrice":52,"buff":null,"feast":false},{"id":"oven_03","name":"蜜汁烤全鸡","station":"oven","stationZh":"砖石烘焙窑","need":["meat_07","wild_21","veg_21"],"needZh":"鸡腿肉 野蜂蜜 生姜","unlockStage":4,"basePrice":96,"buff":"招财金光","feast":true},{"id":"oven_04","name":"脆皮烤鸭","station":"oven","stationZh":"砖石烘焙窑","need":["meat_08","wild_21","seasoning_02"],"needZh":"鸭肉 野蜂蜜 蔗糖","unlockStage":4,"basePrice":86,"buff":null,"feast":true},{"id":"oven_05","name":"草莓奶油舒芙蕾","station":"oven","stationZh":"砖石烘焙窑","need":["veg_22","meat_20","meat_23"],"needZh":"草莓 鸡蛋 鲜牛奶","unlockStage":2,"basePrice":36,"buff":"花香亲和","feast":false},{"id":"oven_06","name":"水蜜桃水果塔","station":"oven","stationZh":"砖石烘焙窑","need":["wild_14","grain_08","meat_24"],"needZh":"水蜜桃 面粉 黄油","unlockStage":3,"basePrice":34,"buff":"花香亲和","feast":false},{"id":"oven_07","name":"焦糖鸡蛋布丁","station":"oven","stationZh":"砖石烘焙窑","need":["meat_20","meat_23","seasoning_02"],"needZh":"鸡蛋 鲜牛奶 蔗糖","unlockStage":2,"basePrice":22,"buff":null,"feast":false},{"id":"oven_08","name":"芒果千层蛋糕","station":"oven","stationZh":"砖石烘焙窑","need":["wild_13","grain_08","meat_23","meat_20"],"needZh":"大芒果 面粉 鲜牛奶 鸡蛋","unlockStage":3,"basePrice":40,"buff":null,"feast":false},{"id":"oven_09","name":"黄油可颂","station":"oven","stationZh":"砖石烘焙窑","need":["grain_08","meat_24"],"needZh":"面粉 黄油","unlockStage":3,"basePrice":18,"buff":null,"feast":false},{"id":"oven_10","name":"爆浆咖啡巧克力蛋糕","station":"oven","stationZh":"砖石烘焙窑","need":["wild_22","grain_08","meat_20","seasoning_02"],"needZh":"咖啡豆 面粉 鸡蛋 蔗糖","unlockStage":3,"basePrice":38,"buff":null,"feast":false},{"id":"oven_11","name":"野蜂蜜松饼","station":"oven","stationZh":"砖石烘焙窑","need":["grain_08","meat_20","wild_21"],"needZh":"面粉 鸡蛋 野蜂蜜","unlockStage":3,"basePrice":24,"buff":"花香亲和","feast":false},{"id":"oven_12","name":"红豆双皮奶","station":"oven","stationZh":"砖石烘焙窑","need":["meat_23","grain_05","seasoning_02"],"needZh":"鲜牛奶 红豆 蔗糖","unlockStage":2,"basePrice":22,"buff":null,"feast":false},{"id":"oven_13","name":"桂花烤年糕串","station":"oven","stationZh":"砖石烘焙窑","need":["grain_12","seasoning_02","wild_21"],"needZh":"年糕 蔗糖 野蜂蜜","unlockStage":3,"basePrice":20,"buff":null,"feast":false},{"id":"oven_14","name":"星露发光果派","station":"oven","stationZh":"砖石烘焙窑","need":["rare_01","grain_08","meat_24","rare_09"],"needZh":"发光浆果 面粉 黄油 星露花蜜","unlockStage":5,"basePrice":88,"buff":"暗夜猫眼","feast":false}]'),Ry=JSON.parse('[{"id":"teabar_01","name":"椰奶清补凉","station":"teabar","stationZh":"冰爽果茶铺","need":["wild_17","grain_05","grain_06","veg_23"],"needZh":"椰子 红豆 绿豆 西瓜","unlockStage":3,"basePrice":22,"buff":"踏浪疾行","cold":true,"aging":false},{"id":"teabar_02","name":"手打暴柠茶","station":"teabar","stationZh":"冰爽果茶铺","need":["wild_18","wild_23","seasoning_02"],"needZh":"柠檬 鲜茶叶 蔗糖","unlockStage":2,"basePrice":16,"buff":"消食开胃","cold":true,"aging":false},{"id":"teabar_03","name":"芝士草莓果茶","station":"teabar","stationZh":"冰爽果茶铺","need":["veg_22","meat_25","wild_23"],"needZh":"草莓 发酵芝士 鲜茶叶","unlockStage":3,"basePrice":20,"buff":null,"cold":true,"aging":false},{"id":"teabar_04","name":"满杯多肉水蜜桃","station":"teabar","stationZh":"冰爽果茶铺","need":["wild_14","wild_23"],"needZh":"水蜜桃 鲜茶叶","unlockStage":3,"basePrice":20,"buff":null,"cold":true,"aging":false},{"id":"teabar_05","name":"杨枝甘露芒果饮","station":"teabar","stationZh":"冰爽果茶铺","need":["wild_13","wild_11","meat_23"],"needZh":"大芒果 西柚 鲜牛奶","unlockStage":3,"basePrice":22,"buff":null,"cold":true,"aging":false},{"id":"teabar_06","name":"鲜榨冰西瓜汁","station":"teabar","stationZh":"冰爽果茶铺","need":["veg_23"],"needZh":"西瓜","unlockStage":2,"basePrice":12,"buff":null,"cold":true,"aging":false},{"id":"teabar_07","name":"蜂蜜西柚冰饮","station":"teabar","stationZh":"冰爽果茶铺","need":["wild_11","wild_21"],"needZh":"西柚 野蜂蜜","unlockStage":3,"basePrice":16,"buff":null,"cold":true,"aging":false},{"id":"teabar_08","name":"冰糖苹果水","station":"teabar","stationZh":"冰爽果茶铺","need":["wild_09","seasoning_02"],"needZh":"苹果 蔗糖","unlockStage":2,"basePrice":12,"buff":null,"cold":true,"aging":false},{"id":"teabar_09","name":"满杯樱桃冰茶","station":"teabar","stationZh":"冰爽果茶铺","need":["wild_15","wild_23"],"needZh":"樱桃 鲜茶叶","unlockStage":3,"basePrice":18,"buff":null,"cold":true,"aging":false},{"id":"teabar_10","name":"猕猴桃翡翠冰沙","station":"teabar","stationZh":"冰爽果茶铺","need":["wild_12","seasoning_02"],"needZh":"猕猴桃 蔗糖","unlockStage":3,"basePrice":16,"buff":null,"cold":true,"aging":false},{"id":"teabar_11","name":"哈密瓜椰椰冰","station":"teabar","stationZh":"冰爽果茶铺","need":["veg_24","wild_17"],"needZh":"哈密瓜 椰子","unlockStage":3,"basePrice":20,"buff":null,"cold":true,"aging":false},{"id":"teabar_12","name":"薄荷冰晶气泡水","station":"teabar","stationZh":"冰爽果茶铺","need":["rare_03","wild_18"],"needZh":"冰晶薄荷 柠檬","unlockStage":5,"basePrice":28,"buff":"踏浪疾行","cold":true,"aging":false},{"id":"coffee_01","name":"冰镇小黄油拿铁","station":"coffee","stationZh":"咖啡鲜奶吧","need":["wild_22","meat_23","meat_24"],"needZh":"咖啡豆 鲜牛奶 黄油","unlockStage":3,"basePrice":20,"buff":"丝滑醒脑","cold":true,"aging":false},{"id":"coffee_02","name":"生椰冰拿铁","station":"coffee","stationZh":"咖啡鲜奶吧","need":["wild_22","wild_17"],"needZh":"咖啡豆 椰子","unlockStage":3,"basePrice":20,"buff":"丝滑醒脑","cold":true,"aging":false},{"id":"coffee_03","name":"海盐焦糖玛奇朵","station":"coffee","stationZh":"咖啡鲜奶吧","need":["wild_22","meat_23","seasoning_01","seasoning_02"],"needZh":"咖啡豆 鲜牛奶 海盐 蔗糖","unlockStage":3,"basePrice":22,"buff":"丝滑醒脑","cold":true,"aging":false},{"id":"coffee_04","name":"冰镇美式","station":"coffee","stationZh":"咖啡鲜奶吧","need":["wild_22"],"needZh":"咖啡豆","unlockStage":3,"basePrice":14,"buff":"丝滑醒脑","cold":true,"aging":false},{"id":"coffee_05","name":"热可可鲜奶","station":"coffee","stationZh":"咖啡鲜奶吧","need":["meat_23","seasoning_02","wild_22"],"needZh":"鲜牛奶 蔗糖 咖啡豆","unlockStage":3,"basePrice":16,"buff":"暖胃驱寒","cold":false,"aging":false},{"id":"coffee_06","name":"草莓厚牛乳","station":"coffee","stationZh":"咖啡鲜奶吧","need":["veg_22","meat_23"],"needZh":"草莓 鲜牛奶","unlockStage":2,"basePrice":16,"buff":null,"cold":true,"aging":false},{"id":"coffee_07","name":"黑糖珍珠鲜奶茶","station":"coffee","stationZh":"咖啡鲜奶吧","need":["wild_23","meat_23","seasoning_02","grain_03"],"needZh":"鲜茶叶 鲜牛奶 蔗糖 糯米","unlockStage":3,"basePrice":18,"buff":null,"cold":true,"aging":false},{"id":"coffee_08","name":"抹茶奶盖冰","station":"coffee","stationZh":"咖啡鲜奶吧","need":["wild_23","meat_23","meat_25"],"needZh":"鲜茶叶 鲜牛奶 发酵芝士","unlockStage":3,"basePrice":20,"buff":null,"cold":true,"aging":false},{"id":"teapot_01","name":"桂花乌龙热茶","station":"teapot","stationZh":"暖炉煮茶壶","need":["wild_23"],"needZh":"鲜茶叶","unlockStage":2,"basePrice":10,"buff":null,"cold":false,"aging":false},{"id":"teapot_02","name":"红枣生姜驱寒茶","station":"teapot","stationZh":"暖炉煮茶壶","need":["veg_21","seasoning_02"],"needZh":"生姜 蔗糖","unlockStage":2,"basePrice":12,"buff":"暖胃驱寒","cold":false,"aging":false},{"id":"teapot_03","name":"蜂蜜蜜橘热饮","station":"teapot","stationZh":"暖炉煮茶壶","need":["wild_10","wild_21"],"needZh":"蜜橘 野蜂蜜","unlockStage":2,"basePrice":14,"buff":"暖胃驱寒","cold":false,"aging":false},{"id":"teapot_04","name":"陈皮山楂消食茶","station":"teapot","stationZh":"暖炉煮茶壶","need":["wild_20","wild_10"],"needZh":"山楂 蜜橘","unlockStage":3,"basePrice":12,"buff":"消食开胃","cold":false,"aging":false},{"id":"teapot_05","name":"茉莉绿茶","station":"teapot","stationZh":"暖炉煮茶壶","need":["wild_23","seasoning_02"],"needZh":"鲜茶叶 蔗糖","unlockStage":2,"basePrice":10,"buff":null,"cold":false,"aging":false},{"id":"teapot_06","name":"浓香热豆浆","station":"teapot","stationZh":"暖炉煮茶壶","need":["grain_04"],"needZh":"黄豆","unlockStage":2,"basePrice":8,"buff":null,"cold":false,"aging":false},{"id":"teapot_07","name":"甜酒酿小圆子","station":"teapot","stationZh":"暖炉煮茶壶","need":["grain_03","seasoning_02"],"needZh":"糯米 蔗糖","unlockStage":3,"basePrice":14,"buff":"微醺脸红","cold":false,"aging":false},{"id":"teapot_08","name":"迷雾灵茶","station":"teapot","stationZh":"暖炉煮茶壶","need":["rare_07"],"needZh":"迷雾茶芽","unlockStage":5,"basePrice":30,"buff":"迷雾灵视","cold":false,"aging":false},{"id":"cellar_01","name":"水蜜桃微醺甜酒","station":"cellar","stationZh":"地窖发酵桶（越陈越好）","need":["wild_14","seasoning_02"],"needZh":"水蜜桃 蔗糖","unlockStage":4,"basePrice":30,"buff":"微醺脸红","cold":false,"aging":true},{"id":"cellar_02","name":"山楂果酒","station":"cellar","stationZh":"地窖发酵桶（越陈越好）","need":["wild_20","seasoning_02"],"needZh":"山楂 蔗糖","unlockStage":4,"basePrice":26,"buff":"微醺脸红","cold":false,"aging":true},{"id":"cellar_03","name":"樱桃红酒","station":"cellar","stationZh":"地窖发酵桶（越陈越好）","need":["wild_15","seasoning_02"],"needZh":"樱桃 蔗糖","unlockStage":4,"basePrice":34,"buff":"微醺脸红","cold":false,"aging":true},{"id":"cellar_04","name":"冰镇小麦精酿","station":"cellar","stationZh":"地窖发酵桶（越陈越好）","need":["grain_01"],"needZh":"小麦","unlockStage":4,"basePrice":22,"buff":"微醺脸红","cold":true,"aging":true},{"id":"cellar_05","name":"野蜂蜜麦芽酒","station":"cellar","stationZh":"地窖发酵桶（越陈越好）","need":["grain_01","wild_21"],"needZh":"小麦 野蜂蜜","unlockStage":4,"basePrice":28,"buff":"微醺脸红","cold":false,"aging":true},{"id":"cellar_06","name":"草莓果酿","station":"cellar","stationZh":"地窖发酵桶（越陈越好）","need":["veg_22","seasoning_02"],"needZh":"草莓 蔗糖","unlockStage":4,"basePrice":26,"buff":"微醺脸红","cold":false,"aging":true},{"id":"cellar_07","name":"苹果起泡酒","station":"cellar","stationZh":"地窖发酵桶（越陈越好）","need":["wild_09","seasoning_02"],"needZh":"苹果 蔗糖","unlockStage":4,"basePrice":26,"buff":"微醺脸红","cold":true,"aging":true},{"id":"cellar_08","name":"星露月光仙酿","station":"cellar","stationZh":"地窖发酵桶（越陈越好）","need":["rare_09","rare_01"],"needZh":"星露花蜜 发光浆果","unlockStage":5,"basePrice":120,"buff":"微醺脸红","cold":false,"aging":true}]'),Py=[{id:"chill_combo",name:"冰火爽透",slot:"combo",duration:180,desc:"辣菜后喝冰饮触发：切菜/收割/挥工具速度 +35%",params:{workSpeed:1.35}},{id:"silky",name:"丝滑醒脑",slot:"drink",duration:240,desc:"移速 +20%，钓鱼判定窗口 +40%",params:{moveSpeed:1.2,fishWindow:1.4}},{id:"beef_power",name:"大力牛腩",slot:"food",duration:300,desc:"挖矿砍树伤害 ×2",params:{toolPower:2}},{id:"sea_blessing",name:"海神眷顾",slot:"food",duration:300,desc:"稀有鱼咬钩率 ×2，赶海点高亮",params:{rareFish:2}},{id:"warm",name:"暖胃驱寒",slot:"food",duration:300,desc:"雨雪天不减速，体力缓慢回复",params:{weatherSlowImmune:!0}},{id:"night_eye",name:"暗夜猫眼",slot:"food",duration:300,desc:"夜间与矿洞自带光圈",params:{lightRadius:4}},{id:"wave_run",name:"踏浪疾行",slot:"drink",duration:240,desc:"沙地浅水移速等同平地，耐力消耗减半",params:{sandSpeed:1}},{id:"fortune",name:"招财金光",slot:"food",duration:600,desc:"当天客人小费随机翻倍",params:{tipMul:2}},{id:"floral",name:"花香亲和",slot:"food",duration:300,desc:"小动物不躲人并主动送野果种子",params:{animalGift:!0}},{id:"digest",name:"消食开胃",slot:"drink",duration:0,desc:"立即清空食物位 Buff 和饱腹上限占用",params:{clearFood:!0}},{id:"feast_bond",name:"同心盛宴",slot:"social",duration:600,desc:"同桌分食盛宴：同图队友共享移速 +15% 与采集双倍",params:{moveSpeed:1.15,gatherMul:2}},{id:"tipsy",name:"微醺脸红",slot:"drink",duration:180,desc:"走路发飘，商人处买东西八折，挨近队友会傻笑",params:{shopDiscount:.8}},{id:"rocket",name:"喷火火箭",slot:"food",duration:120,desc:"移速 +45%，口渴消耗 ×2.2",params:{moveSpeed:1.45,thirstDrain:2.2}},{id:"frog",name:"试毒翻车",slot:"food",duration:10,desc:"变成小青蛙原地蹦（纯整活，无负面数值）",params:{frog:!0}},{id:"duo",name:"双厨默契",slot:"social",duration:120,desc:"和队友 3 格内一起做饭：出锅额外 +1 星概率 50%",params:{bonusStarChance:.5}},{id:"mist_sight",name:"迷雾灵视",slot:"drink",duration:300,desc:"显示附近隐藏采集点与精怪足迹",params:{revealHidden:!0}}],Cy=[{id:"npc_lu",name:"老鲁",role:"木匠铺师父",birthday:"春 8",schedule:"白天木匠铺刨木头，傍晚河边看桥",persona:"耿直话少",loves:["土豆排骨炖粉条","浓香热豆浆"],hates:["野生青椒"],reward:"扩建折扣、传家木工家具图纸、连灶木架蓝图",ai:!1},{id:"npc_tieshan",name:"铁山",role:"铁匠大叔",birthday:"夏 14",schedule:"白天打铁，16:00 收锤来街上找饭吃",persona:"嗓门大爱吃肉喝酒",loves:["台式慢炖卤肉饭","黑椒厚切牛排","野蜂蜜麦芽酒"],hates:["草莓奶油舒芙蕾"],reward:"农具蓄力升级折扣、厚壁猛火铁锅改装法",ai:!1},{id:"npc_chunshen",name:"春婶",role:"种子杂货铺老板娘",birthday:"春 21",schedule:"全天守铺，午休逛商业街听八卦",persona:"热心爱唠嗑，熟知游客风向",loves:["菌菇老鸭煲","桂花乌龙热茶"],hates:["癞皮苦瓜"],reward:"换季前提前寄下季种子包、家传腌菜陶瓮方子",ai:!1},{id:"npc_alang",name:"阿浪",role:"东海老渔夫",birthday:"秋 6",schedule:"常年蹲浅滩和栈桥看潮水，雨夜回镇喝酒",persona:"寡言老练",loves:["糟粕醋海鲜锅","蒜蓉烤花甲","冰镇小麦精酿"],hates:["折耳根"],reward:"独门海钓拟饵、雷暴夜鱼王钓点暗号、海鲜糟粕醋老方子",ai:!1},{id:"npc_suzhen",name:"苏针",role:"裁缝铺姑娘",birthday:"冬 12",schedule:"白天裁衣，午后来店里点甜品下午茶",persona:"外冷内热审美挑剔",loves:["草莓奶油舒芙蕾","芝士草莓果茶","冰镇小黄油拿铁"],hates:["猪油渣酱油拌饭"],reward:"稀有服装版型、刺绣徽章边框、48 色隐藏布料色盘",ai:!1},{id:"npc_bai",name:"白爷爷",role:"农渔展览馆馆长",birthday:"秋 19",schedule:"守展览馆，爱在广场看巨型瓜果与奇鱼",persona:"博学健忘",loves:["金尊蟹黄拌饭","鲜汤过桥米线"],hates:["怪味臭蘑菇"],reward:"玻璃温室核心图纸、古早食谱残页",ai:!1},{id:"npc_xiaoman",name:"小满",role:"小火车站邮差兼旅游引导员",birthday:"夏 3",schedule:"早晚吹哨接游客进镇，其余时间派信贴告示",persona:"元气话痨",loves:["黄金炸鸡块","椰奶清补凉","手打暴柠茶"],hates:["毒土豆"],reward:"提前一天预告特色游客团、移动餐车涂装图纸",ai:!1},{id:"npc_laochen",name:"老陈头",role:"牧场与肉铺行家",birthday:"冬 25",schedule:"清早赶牛羊放牧，白天守肉铺切肉",persona:"实在护短，懂牲畜脾气",loves:["招牌土豆牛腩饭","牛油满贯火锅"],hates:["野香椿"],reward:"高产奶牛饲养诀窍、秘制卤料与切肉刨片改装图",ai:!1},{id:"npc_ali",name:"阿狸",role:"后山温泉旅馆少东家",birthday:"秋 28",schedule:"夜猫子，下午才起、半夜在街口溜达",persona:"散漫敏锐，认识山里小狐狸和精怪",loves:["水蜜桃微醺甜酒","炭烤滋油五花肉","芝士烤榴莲碗"],hates:["野生青椒"],reward:"深夜奇幻食客引路灯笼、后山温泉采摘近道",ai:!1},{id:"npc_pangju",name:"胖橘掌柜",role:"驻店毒舌老饕猫（AI NPC）",birthday:"冬 1",schedule:"阶段 2 起蹲驻玩家店吧台晒太阳",persona:"嘴毒心软，最懂风味门道",loves:["香煎三文鱼排","浓香蟹黄拌面"],hates:["癞皮苦瓜"],reward:"风味推理点拨、离线看店手记、阶段 5 压箱底秘境古图",ai:!0}],sp=Ey,Fl=Ty,ha=Ay,Iy=Ry,ky=Py,Bl=Cy,di=new Map(sp.map(n=>[n.id,n]));new Map(sp.map(n=>[n.name,n]));new Map(ha.map(n=>[n.id,n]));new Map(Iy.map(n=>[n.id,n]));new Map(Bl.map(n=>[n.id,n]));new Map(ky.map(n=>[n.name,n]));new Map(Fl.map(n=>[n.id,n]));const zl=30,ap=4,Ly=zl*ap,Dy=["spring","summer","autumn","winter"],Ny=["春","夏","秋","冬"],Uy={spring:"春茶花朝会",summer:"夏夜海滩烧烤节",autumn:"秋收蟹肥品鉴会",winter:"冬至千人铜锅宴"},Oy={sunny:"晴",rain:"雨",storm:"雷暴",snow:"雪",blizzard:"暴风雪",sakura:"樱花雨",meteor:"流星萤火",maple:"红叶风",aurora:"极光"};function Fy(n){let e=(n^1831565813)>>>0;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function By(n,e,t=2027){const i=Fy(t+e*9973);switch(n){case"spring":return i<.55?"sunny":i<.9?"rain":"sakura";case"summer":return i<.5?"sunny":i<.75?"rain":i<.85?"storm":"meteor";case"autumn":return i<.6?"sunny":i<.9?"rain":"maple";case"winter":return i<.4?"sunny":i<.7?"snow":i<.85?"blizzard":"aurora"}}function zy(n,e){return e===15?Uy[n]:e===8||e===22?"周末旅游专列大集 · 食神悬赏车":e>=28?"换季清仓集市":null}function Mo(n,e,t=60,i=2027){const s=Math.max(0,n-e),a=t*6e4/1440,r=Math.floor(s/a),o=Math.floor(r/1440),c=r%1440,l=Math.floor(c/60),d=c%60,f=Math.floor(o/Ly)+1,u=Math.floor(o/zl)%ap,h=Dy[u]??"spring",_=Ny[u]??"春",y=o%zl+1,m=l>=6&&l<18?"day":l>=18&&l<20?"dusk":"night",p=By(h,o,i);return{totalMinutes:r,gameDay:o,year:f,seasonIndex:u,season:h,seasonZh:_,dayOfSeason:y,hour:l,minute:d,phase:m,isTransitionDay:y>=28,townEvent:zy(h,y),weather:p,weatherZh:Oy[p]}}function rp(n){return`${String(n.hour).padStart(2,"0")}:${String(n.minute).padStart(2,"0")}`}const Hy=1.65,Gy=2.45,Vy=12,Wy={down:{dx:0,dy:1},up:{dx:0,dy:-1},left:{dx:-1,dy:0},right:{dx:1,dy:0}},op=new Set(["prep","tray","stove","table_order","table_dirty","sink","barrel"]),Zy=new Set(["pet_dog","ai_cat","npc","teammate"]);function $y(n){if(typeof n.yaw=="number")return{fx:Math.sin(n.yaw),fy:-Math.cos(n.yaw)};const e=Wy[n.dir];return{fx:e.dx,fy:e.dy}}function _f(n,e){if(e.enabled===!1)return!1;if(n.buildMode)return e.kind==="decor"||e.kind==="stove"||e.kind==="prep"||e.kind==="tray";switch(n.heldKind){case"dish":case"drink":return e.kind==="table_order"||e.kind==="tray"||e.kind==="teammate"||e.kind==="npc"||e.kind==="ai_cat"||e.kind==="portal"||e.kind==="flea_stall"||e.kind==="gourmet_cart";case"dirty_plate":return e.kind==="sink";case"seed":case"tool_farm":return n.inKitchenOrDining?!0:e.kind==="plot"||e.kind==="water"||e.kind==="sign"||e.kind==="bridge"||e.kind==="portal"||e.kind==="forage"||e.kind==="altar";default:return!0}}function Xy(n,e){const t=e.x-n.x,i=e.y-n.y,s=Math.hypot(t,i),a=n.viewMode==="1p"&&typeof n.yaw=="number",{fx:r,fy:o}=$y(n);if(a){if(s<.001)return null;const l=(t*r+i*o)/s;return l<.15?null:l>=.95?2.5:l>=.78?1.15:.5}if(s<.45)return 1.3;const c=(t*r+i*o)/s;return c>=.6?1.8:c>=-.15?1:.55}function qy(n,e){const t=n.heldKind==="ingredient"||n.heldKind==="dish"||n.heldKind==="drink"||n.heldKind==="dirty_plate";return n.inKitchenOrDining||t?op.has(e.kind)?1.25:Zy.has(e.kind)?(n.heldKind==="dish"||n.heldKind==="drink"||n.heldKind==="gift")&&(e.kind==="teammate"||e.kind==="npc"||e.kind==="ai_cat")?1:.35:1:1}function Yy(n,e,t=null,i){if(n.buildMode)return{primary:null,alternatives:[],yieldPetIds:[],reason:"build_mode"};const s=i??(n.viewMode==="1p"&&typeof n.yaw=="number"?Gy:Hy),a=[],r=e.filter(c=>op.has(c.kind));for(const c of e){if(c.kind!=="pet_dog"&&c.kind!=="ai_cat"||Math.hypot(c.x-n.x,c.y-n.y)>2.2)continue;r.some(f=>Math.hypot(f.x-c.x,f.y-c.y)<=1.25)&&a.push(c.id)}if(t){const c=e.find(l=>l.id===t&&l.enabled!==!1);if(c&&Math.hypot(c.x-n.x,c.y-n.y)<=Vy){const l=e.filter(d=>d.id!==c.id&&_f(n,d)&&Math.hypot(d.x-n.x,d.y-n.y)<=s).slice(0,2);return{primary:c,alternatives:l,yieldPetIds:a,reason:"manual_lock"}}}const o=[];for(const c of e){if(!_f(n,c))continue;const l=Math.hypot(c.x-n.x,c.y-n.y);if(l>s)continue;const d=Xy(n,c);if(d===null)continue;const u=1/(.35+l)*d*qy(n,c);o.push({entity:c,score:u})}return o.length===0?{primary:null,alternatives:[],yieldPetIds:a,reason:"empty"}:(o.sort((c,l)=>l.score-c.score),{primary:o[0].entity,alternatives:o.slice(1,3).map(c=>c.entity),yieldPetIds:a,reason:"auto"})}const Ky={xian:"鲜",la:"辣",tian:"甜",xiang:"香",cui:"脆",suan:"酸"},vf=new Set(["seasoning_05","seasoning_06","seasoning_11","meat_24"]),yf=new Set(["seasoning_12","seasoning_13","seasoning_14"]),Jy=new Set(["veg_18","veg_19","seasoning_07","veg_21","wild_18"]),Qy={campfire:4,wok:3,claypot:10,copperpot:12,noodle:5,grill:6,fryer:4,oven:9};function jy(n,e){const t={...n};switch(e){case"cut_chunk":t.cut="chunk";break;case"cut_slice":t.cut="slice";break;case"cut_shred":t.cut="shred";break;case"cut_mince":t.cut="mince";break;case"mill":t.milled=!0;break;case"marinate":t.marinated=!0;break;case"slice_roll":t.cut="slice";break;case"render_oil":t.oilBase=!0;break;case"simmer_broth":t.brothBase=!0;break}return t}function ex(n,e){if(e.length===0)return!1;switch(n){case"claypot":case"copperpot":return e.some(t=>t.prep?.cut==="chunk"||t.prep?.cut==="mince"||t.prep?.cut==="slice");case"wok":case"fryer":return e.some(t=>t.prep?.cut==="slice"||t.prep?.marinated);case"noodle":return e.some(t=>t.prep?.cut==="shred"||t.prep?.milled);case"grill":case"oven":return e.some(t=>t.prep?.marinated||t.prep?.milled);case"campfire":return e.some(t=>!!t.prep?.cut)}}function tx(n,e,t){const i=t?[...e,t]:[...e];switch(n){case"wok":return i.some(s=>vf.has(s));case"claypot":case"copperpot":return i.some(s=>yf.has(s)||vf.has(s));case"grill":case"oven":return!!t||i.includes("meat_24")||i.includes("wild_21");case"noodle":return i.some(s=>yf.has(s)||s==="seasoning_03"||s==="seasoning_08");case"fryer":return i.includes("seasoning_05")||i.includes("grain_08");case"campfire":return i.length>=2}}function cp(n){const{station:e,items:t,baseId:i,garnishId:s,duoBonus:a=!1}=n,r=t.map(R=>R.id),o=[...r,...i?[i]:[],...s?[s]:[]],c=new Set(o);if(o.some(R=>di.get(R)?.prank))return{recipeId:"copperpot_09",name:"迷之乱炖锅",station:e,isPrank:!0,isCustom:!1,stars:1,breakdown:{ingredientScore:0,prepScore:0,stationAndBaseScore:0,garnishOrDuoScore:0,totalStars:1,notes:["误放了整蛊黑暗食材，炖成迷之乱炖锅（可拿去喂队友试毒）"]},basePrice:1,buff:"试毒翻车",feast:!1};const d=ha.filter(R=>R.id!=="copperpot_09"&&R.need.length>0&&R.need.every(M=>c.has(M))),f=d.filter(R=>R.station===e).sort((R,M)=>M.need.length-R.need.length)[0],u=f??d.sort((R,M)=>M.need.length-R.need.length)[0],h=t.length>0?t.reduce((R,M)=>R+M.stars,0)/t.length:1,_=h>=3.5?1:h>=2.5?.5:0,y=ex(e,t)?1:0,m=f||tx(e,r,i)?1:0,v=!!(s&&Jy.has(s))||a?1:0,b=Math.min(4,Math.max(1,Math.round(1+_+y+m+v))),w=[];w.push(_>=1?"食材底子极鲜 (+1)":_>=.5?"食材底子不错 (+0.5)":"食材星级普通，换银/金星食材还能升档"),w.push(y>0?"刀工 / 腌制备菜对路 (+1)":"下锅前先用砧板切配或陶瓮腌制还能再 +1 星"),w.push(m>0?"厨具与底油/汤底/果木契合 (+1)":"搭配对应锅底、底油或果木炭可触发额外加成"),w.push(v>0?a?"双厨默契加成 (+1)":"出锅点睛小料提香 (+1)":"出锅撒小葱/香菜/花椒，或拉队友 3 格内同做可再 +1 星");const P={ingredientScore:_,prepScore:y,stationAndBaseScore:m,garnishOrDuoScore:v,totalStars:b,notes:w};if(u){const R=t.filter(M=>!u.need.includes(M.id)).length;return{recipeId:u.id,name:u.name,station:e,isPrank:!1,isCustom:!1,stars:b,breakdown:P,basePrice:u.basePrice+R*3,buff:u.buff,feast:u.feast}}const S={};let g=0;for(const R of t){const M=di.get(R.id);if(M){g+=M.basePrice;for(const[k,L]of Object.entries(M.flavor))S[k]=(S[k]??0)+L}}return{recipeId:null,name:`${Object.entries(S).sort((R,M)=>M[1]-R[1]).slice(0,2).map(([R])=>Ky[R]).join("")||"家常"}小院自创菜`,station:e,isPrank:!1,isCustom:!0,stars:b,breakdown:P,basePrice:Math.max(10,Math.round(g*1.4)),buff:null,feast:!1}}const nx={1:1,2:1.3,3:1.7,4:2.5};function ix(n,e,t){let i=n*nx[e];return t?.inSeason&&(i*=1.2),t?.orderMatch&&(i*=1.5),t?.tipMultiplier&&(i*=t.tipMultiplier),Math.round(i)}const Hl={board:[{op:"cut_chunk",label:"切厚块",hint:"炖煮/火锅吸汤 +1 星"},{op:"cut_slice",label:"切薄片",hint:"爆炒/炸锅/火锅脆爽 +1 星"},{op:"cut_shred",label:"切细丝",hint:"汤粉拌面入味 +1 星"},{op:"cut_mince",label:"剁馅摔打",hint:"火锅丸滑弹牙 +1 星"}],mill:[{op:"mill",label:"石磨擀压",hint:"粉面/烘焙/豆腐面点 +1 星"}],jar:[{op:"marinate",label:"陶瓮腌制",hint:"快炒/炭烤/烘焙入味 +1 星"}],slicer:[{op:"slice_roll",label:"刨片成卷",hint:"肉卷薄片快炒/涮锅 +1 星"}],oilpot:[{op:"render_oil",label:"熬炼底油",hint:"赋予油底标记"},{op:"simmer_broth",label:"吊煮高汤",hint:"赋予汤底标记"}]};function Gl(n){if(!n)return"";const e=[];return n.cut&&e.push(`c:${n.cut}`),n.marinated&&e.push("m:1"),n.milled&&e.push("l:1"),n.oilBase&&e.push("o:1"),n.brothBase&&e.push("b:1"),e.join("|")}function Vl(n){if(!n)return"";const e=[];return n.cut==="chunk"&&e.push("厚块"),n.cut==="slice"&&e.push("薄片"),n.cut==="shred"&&e.push("细丝"),n.cut==="mince"&&e.push("剁馅"),n.marinated&&e.push("腌制"),n.milled&&e.push("石磨"),n.oilBase&&e.push("底油"),n.brothBase&&e.push("高汤"),e.join("·")}function li(n){return`${n.kind}:${n.itemId}:${n.stars}:${Gl(n.prep)}:${n.kind==="dish"?n.name??"":""}`}function Ea(n,e){if(e.count<=0)return[...n];const t=li(e),i=n.map(a=>({...a,prep:a.prep?{...a.prep}:void 0})),s=i.find(a=>li(a)===t);return s?(s.count+=e.count,i):(i.push({...e,prep:e.prep?{...e.prep}:void 0}),i)}function Gi(n,e,t=1){if(t<=0)return{ok:!0,items:[...n]};const i=n.findIndex(o=>li(o)===e);if(i<0||n[i].count<t)return{ok:!1,items:[...n]};const s=n[i],a={...s,count:t,prep:s.prep?{...s.prep}:void 0},r=n.map(o=>({...o,prep:o.prep?{...o.prep}:void 0}));return r[i].count===t?r.splice(i,1):r[i].count-=t,{ok:!0,items:r,consumed:a}}function Uc(n,e,t,i){const s=Gl(t),a=n.findIndex(o=>o.kind==="ingredient"&&o.itemId===e&&o.count>0&&Gl(o.prep)===s&&!0),r=a>=0?a:n.findIndex(o=>o.kind==="ingredient"&&o.itemId===e&&o.count>0);return r<0?{ok:!1,items:[...n]}:Gi(n,li(n[r]),1)}function sx(n,e,t,i){if(!Hl[e]?.some(l=>l.op===t))return{ok:!1,error:"当前备菜台不支持这个工序",items:[...n]};const a=Gi(n,i,1);if(!a.ok||!a.consumed)return{ok:!1,error:"原料数量不足",items:[...n]};if(a.consumed.kind!=="ingredient")return{ok:!1,error:"只有食材可以进行备菜预处理",items:[...n]};const r=jy(a.consumed.prep,t),o=di.get(a.consumed.itemId),c={itemId:a.consumed.itemId,name:o?.name??a.consumed.name??a.consumed.itemId,stars:a.consumed.stars,count:1,kind:"ingredient",prep:r};return{ok:!0,items:Ea(a.items,c),output:c}}function ax(n,e,t,i){const s=n[t.stationId];if(s&&s.status!=="idle")return{ok:!1,error:"这口锅正在忙，先取菜或等它保温出锅",stoves:n,items:[...e]};if(t.ingredientKeys.length===0)return{ok:!1,error:"至少放 1 样食材才能开做",stoves:n,items:[...e]};if(t.ingredientKeys.length>5)return{ok:!1,error:"单锅最多放 5 样食材",stoves:n,items:[...e]};let a=[...e];const r=[];for(const u of t.ingredientKeys){const h=Gi(a,u,1);if(!h.ok||!h.consumed||h.consumed.kind!=="ingredient")return{ok:!1,error:"所选食材数量不够",stoves:n,items:[...e]};a=h.items,r.push({id:h.consumed.itemId,stars:h.consumed.stars,prep:h.consumed.prep})}let o;if(t.baseKey){const u=Gi(a,t.baseKey,1);if(!u.ok||!u.consumed)return{ok:!1,error:"底料数量不够",stoves:n,items:[...e]};a=u.items,o=u.consumed.itemId}let c;if(t.garnishKey){const u=Gi(a,t.garnishKey,1);if(!u.ok||!u.consumed)return{ok:!1,error:"点睛小料数量不够",stoves:n,items:[...e]};a=u.items,c=u.consumed.itemId}const l=cp({station:t.stationId,items:r,baseId:o,garnishId:c,duoBonus:t.duoBonus}),d=Qy[t.stationId];return{ok:!0,stoves:{...n,[t.stationId]:{stationId:t.stationId,status:"cooking",startedAtMs:i,finishAtMs:i+d*1e3,durationSec:d,result:l}},items:a,result:l,memoryCandidate:{stationId:t.stationId,name:l.name,stars:l.stars,itemIds:r.map(u=>u.id),itemPreps:r.map(u=>u.prep),baseId:o,garnishId:c}}}function rx(n,e){const t=[];let i=!1;const s={...n};for(const a of Object.keys(n)){const r=n[a];if(r.status==="cooking"&&r.finishAtMs!==void 0&&e>=r.finishAtMs){const o={...r,status:"ready"};s[a]=o,t.push(o),i=!0}}return{stoves:i?s:n,newlyReady:t}}function ox(n,e,t){const i=n[t];if(!i||i.status!=="ready"||!i.result)return{ok:!1,stoves:n,items:[...e]};const s={itemId:i.result.recipeId??`custom_${i.result.name}`,name:i.result.name,stars:i.result.stars,count:1,kind:"dish"};return{ok:!0,stoves:{...n,[t]:{stationId:t,status:"idle"}},items:Ea(e,s),dish:s}}function cx(n,e){const t=n.findIndex(o=>o.stationId===e.stationId&&o.name===e.name),i={...e,id:t>=0?n[t].id:`mem_${e.stationId}_${Date.now()}_${n.length}`},s=n.filter((o,c)=>c!==t),a=s.filter(o=>o.stationId===e.stationId);return[...s.filter(o=>o.stationId!==e.stationId),i,...a.slice(0,5)]}function lx(n,e){let t=[...n];const i=[],s=[];for(let o=0;o<e.itemIds.length;o++){const c=e.itemIds[o],l=e.itemPreps[o],d=Uc(t,c,l);!d.ok||!d.consumed?s.push(di.get(c)?.name??c):(t=d.items,i.push(li(d.consumed)))}let a;if(e.baseId){const o=Uc(t,e.baseId);o.ok&&o.consumed&&(t=o.items,a=li(o.consumed))}let r;if(e.garnishId){const o=Uc(t,e.garnishId);o.ok&&o.consumed&&(t=o.items,r=li(o.consumed))}return s.length>0?{ok:!1,missing:s}:{ok:!0,missing:[],req:{stationId:e.stationId,ingredientKeys:i,baseKey:a,garnishKey:r}}}function dx(n,e,t){return e<=0?n:{hunger:Math.max(0,n.hunger-100/1200*e),thirst:Math.max(0,n.thirst-100/900*e)}}function Wl(n){const e=Math.min(n.hunger,n.thirst);return e<5?.7:e<20?.85:1}function ux(n,e){return e.kind==="dish"?{hunger:Math.min(100,n.hunger+30+e.stars*8),thirst:n.thirst}:e.kind==="drink"?{hunger:n.hunger,thirst:Math.min(100,n.thirst+40)}:e.kind==="ingredient"?{hunger:Math.min(100,n.hunger+8),thirst:Math.min(100,n.thirst+8)}:n}const xf=[{name:"老鲁（木匠）",type:"local"},{name:"春婶（杂货）",type:"local"},{name:"小满（站务）",type:"local"},{name:"阿浪（渔夫）",type:"local"},{name:"海钓游客",type:"tourist"},{name:"背包驴友",type:"tourist"}];function Oc(n,e,t=2){const i=ha.filter(r=>r.id!=="copperpot_09"&&r.unlockStage<=t),s=i[Math.abs(e)%i.length]??ha[0],a=xf[Math.abs(e*3+1)%xf.length];return{tableId:n,guestName:a.name,guestType:a.type,recipeId:s.id,recipeName:s.name,basePrice:s.basePrice,patienceSec:35,maxPatienceSec:35}}function fx(n,e){const t=di.get(n);if(!t)return!1;const i=t.seasons;if(i==="四季"||i==="-")return!0;const s=e==="spring"?"春":e==="summer"?"夏":e==="autumn"?"秋":"冬";return i.includes(s)}function hx(n,e,t){const i=e.itemId===n.recipeId||e.name===n.recipeName,s=ha.find(f=>f.id===e.itemId),a=s?.basePrice??n.basePrice,r=s?s.need.some(f=>fx(f,t)):!1,o=n.guestType==="tourist"?1.15:1,c=ix(a,e.stars,{inSeason:r,orderMatch:i,tipMultiplier:o}),l=i?2+e.stars:1+Math.floor(e.stars/2),d=i?`正中「${n.recipeName}」点单（×1.5）`:`客人改尝了「${e.name??e.itemId}」，也吃得很开心`;return{earnedCoins:c,repGain:l,matched:i,note:d}}function lp(n){return n.harvestedCount>=2&&n.cookedCount>=1&&n.openedShop&&n.servedCount>=1}function dp(){return{campfire:{stationId:"campfire",status:"idle"},claypot:{stationId:"claypot",status:"idle"},copperpot:{stationId:"copperpot",status:"idle"},wok:{stationId:"wok",status:"idle"},noodle:{stationId:"noodle",status:"idle"},grill:{stationId:"grill",status:"idle"},fryer:{stationId:"fryer",status:"idle"},oven:{stationId:"oven",status:"idle"}}}function px(){const n=(e,t,i=2,s)=>({itemId:e,name:di.get(e)?.name??e,stars:i,count:t,kind:"ingredient",prep:s});return[n("veg_01",6,3),n("veg_02",6,3),n("meat_20",4,2),n("meat_04",3,3),n("meat_02",3,3),n("meat_07",3,3),n("wild_01",3,2),n("grain_02",4,2),n("grain_11",3,2),n("grain_14",4,2),n("meat_05",3,3),n("seasoning_03",4,2),n("seasoning_05",4,2),n("seasoning_12",3,2),n("seasoning_11",2,3),n("veg_18",5,2),n("veg_19",4,2)]}function Sf(n,e=Date.now()){return{schemaVersion:2,savedAtMs:e,coins:120,rep:12,shopOpen:!0,vitals:{hunger:82,thirst:74},inventory:px(),stoves:dp(),memories:[],discoveredRecipes:[],journal:{harvestedCount:0,preppedCount:0,cookedCount:0,openedShop:!0,servedCount:0,rewardClaimed:!1},crops:n.map(t=>({...t})),trays:{tray_croissant:9,tray_cupcake:8,tray_waffle:10,tray_tomato:9}}}function mx(n){return JSON.stringify({...n,savedAtMs:Date.now()})}function gx(n,e){if(!n)return e;try{const t=JSON.parse(n);return t.schemaVersion!==2||!Array.isArray(t.inventory)||!t.vitals||!t.journal?e:{schemaVersion:2,savedAtMs:typeof t.savedAtMs=="number"?t.savedAtMs:e.savedAtMs,coins:typeof t.coins=="number"&&Number.isFinite(t.coins)?Math.max(0,Math.floor(t.coins)):e.coins,rep:typeof t.rep=="number"&&Number.isFinite(t.rep)?Math.max(0,Math.floor(t.rep)):e.rep,shopOpen:typeof t.shopOpen=="boolean"?t.shopOpen:e.shopOpen,vitals:{hunger:typeof t.vitals.hunger=="number"?Math.max(0,Math.min(100,t.vitals.hunger)):e.vitals.hunger,thirst:typeof t.vitals.thirst=="number"?Math.max(0,Math.min(100,t.vitals.thirst)):e.vitals.thirst},inventory:t.inventory,stoves:{...dp(),...t.stoves??{}},memories:Array.isArray(t.memories)?t.memories:[],discoveredRecipes:Array.isArray(t.discoveredRecipes)?t.discoveredRecipes:[],journal:{harvestedCount:Number(t.journal.harvestedCount)||0,preppedCount:Number(t.journal.preppedCount)||0,cookedCount:Number(t.journal.cookedCount)||0,openedShop:!!t.journal.openedShop,servedCount:Number(t.journal.servedCount)||0,rewardClaimed:!!t.journal.rewardClaimed},crops:Array.isArray(t.crops)&&t.crops.length>0?t.crops:e.crops,trays:t.trays&&typeof t.trays=="object"?{...e.trays,...t.trays}:e.trays}}catch{return e}}const wf=44,Mf=18,bf=92,_x=62;function vx(n){const e=bf-Mf,t=e*2,s=Math.max(0,n/1e3)*_x%t;return s<=e?bf-s:Mf+(s-e)}const yx=["sea_16","sea_09","sea_03"],xx=["sea_15","sea_08","sea_14","sea_01"],Sx=["sea_16","sea_09"];function wx(n,e,t){const i=Number.isFinite(e)?Math.abs(e):99;if(i>=17)return{ok:!1,grade:"miss",note:"收竿偏了，鱼儿摆尾溜走了"};const s=n==="fish_pier"?xx:n==="fish_stream"?yx:Sx,a=Math.abs(Math.floor(t))%s.length,r=s[a],o=di.get(r),c=i<7,l=c?a%2===0?4:3:a%2===0?3:2,d=Math.round((c?28:18)+Math.abs(Math.floor(t*13))%36),f=o?.name??r;return{ok:!0,grade:c?"perfect":"good",item:{itemId:r,name:f,stars:l,count:1,kind:"ingredient"},lengthCm:d,note:c?`完美收竿！钓到 ${"★".repeat(l)} ${f}（${d} cm）`:`不错！钓到 ${"★".repeat(l)} ${f}（${d} cm）`}}const Mx={forage_mushroom_1:{itemId:"wild_01",count:2,stars:3},forage_mushroom_2:{itemId:"wild_04",count:2,stars:3},forage_apple:{itemId:"wild_09",count:2,stars:3}},bx=["veg_01","veg_02","veg_07","grain_01","grain_02","grain_08","veg_18","veg_19","seasoning_03","seasoning_05","seasoning_12","seasoning_11"],Zl=bx.map(n=>{const e=di.get(n);return{itemId:n,name:e?.name??n,unitPrice:Math.max(2,(e?.basePrice??4)*2)}});new Map(Zl.map(n=>[n.itemId,n]));const Ex=["bakery_main","qixia_street","forest_stream"],aa={bakery_main:{id:"bakery_main",name:"暖阳烘焙馆",subtitle:"前厅陈列 · 开放厨房 · 后院菜地",indoor:!0,defaultSpawn:{x:14.35,y:11.35,yaw:.08},portals:[{propId:"portal_to_street",toZone:"qixia_street",spawnX:18,spawnY:14,spawnYaw:0},{propId:"bridge_east",toZone:"forest_stream",spawnX:4,spawnY:12,spawnYaw:Math.PI/2}]},qixia_street:{id:"qixia_street",name:"栖霞镇主街广场",subtitle:"小火车站台 · 喷泉市集 · 邻居店铺",indoor:!1,defaultSpawn:{x:18,y:14,yaw:0},portals:[{propId:"portal_to_bakery",toZone:"bakery_main",spawnX:15,spawnY:7,spawnYaw:Math.PI},{propId:"portal_street_forest",toZone:"forest_stream",spawnX:4,spawnY:12,spawnYaw:Math.PI/2}]},forest_stream:{id:"forest_stream",name:"森林溪流与东海栈桥",subtitle:"瀑布垂钓 · 采菇拾果 · 丰收花篮祭坛",indoor:!1,defaultSpawn:{x:4,y:12,yaw:Math.PI/2},portals:[{propId:"portal_forest_bakery",toZone:"bakery_main",spawnX:24,spawnY:18,spawnYaw:-Math.PI/2}]}};function Tx(){const t=Array.from({length:22},(d,f)=>Array.from({length:32},(u,h)=>(h*7+f*13)%11===0?"grass_flower":"grass")),i=new Set,s=(d,f,u,h=!1)=>{f<0||f>=22||d<0||d>=32||(t[f][d]=u,h?i.add(`${d},${f}`):i.delete(`${d},${f}`))},a=(d,f,u,h,_,y=!1)=>{for(let m=f;m<=h;m++)for(let p=d;p<=u;p++)s(p,m,_,y)};a(0,0,31,0,"rail",!0),a(0,1,31,2,"platform"),a(0,3,31,5,"cobble"),a(8,6,22,13,"wood"),a(8,6,13,6,"wall",!0),a(17,6,22,6,"wall",!0),a(8,13,13,13,"wall",!0),a(17,13,22,13,"wall",!0),a(8,6,8,13,"wall",!0),a(22,6,22,13,"wall",!0),a(5,14,5,20,"fence",!0),a(25,14,25,17,"fence",!0),a(5,20,25,20,"fence",!0);const r=[];for(let d=15;d<=16;d++)for(let f=9;f<=12;f++)s(f,d,f<=10?"soil_wet":"soil_dry"),r.push({x:f,y:d,crop:f%2===0?"tomato":"potato",stage:d===15?2:1,watered:f<=10});a(18,16,22,18,"water",!0),a(28,6,29,21,"water",!0),a(27,17,30,18,"bridge",!1),i.add("12,9");const o=[{id:"prep_slicer",kind:"prep",stationId:"slicer",x:9,y:7,label:"切肉刨片机",zoneTag:"kitchen"},{id:"prep_board",kind:"prep",stationId:"board",x:10,y:7,label:"木砧板",zoneTag:"kitchen"},{id:"prep_mill",kind:"prep",stationId:"mill",x:11,y:7,label:"石磨台",zoneTag:"kitchen"},{id:"prep_jar",kind:"prep",stationId:"jar",x:12,y:7,label:"腌制陶瓮",zoneTag:"kitchen"},{id:"prep_oilpot",kind:"prep",stationId:"oilpot",x:13,y:7,label:"熬油小锅",zoneTag:"kitchen"},{id:"tray_croissant",kind:"tray",x:13,y:9,label:"可颂托盘",zoneTag:"kitchen",trayInfo:{itemName:"黄油可颂",count:9,capacity:12}},{id:"tray_cupcake",kind:"tray",x:14,y:9,label:"奶油杯盘",zoneTag:"kitchen",trayInfo:{itemName:"薄荷奶油杯",count:8,capacity:12}},{id:"tray_waffle",kind:"tray",x:15,y:9,label:"华夫饼盘",zoneTag:"kitchen",trayInfo:{itemName:"金黄华夫饼",count:10,capacity:12}},{id:"tray_tomato",kind:"tray",x:16,y:9,label:"鲜蔬托盘",zoneTag:"kitchen",trayInfo:{itemName:"水润番茄",count:9,capacity:12}},{id:"stove_wok",kind:"stove",stationId:"wok",x:18,y:7,label:"大铁炒锅",zoneTag:"kitchen"},{id:"stove_claypot",kind:"stove",stationId:"claypot",x:19,y:7,label:"砂锅汤煲",zoneTag:"kitchen"},{id:"stove_copperpot",kind:"stove",stationId:"copperpot",x:20,y:7,label:"铜火锅",zoneTag:"kitchen"},{id:"stove_noodle",kind:"stove",stationId:"noodle",x:21,y:7,label:"煮面大釜",zoneTag:"kitchen"},{id:"stove_grill",kind:"stove",stationId:"grill",x:18,y:10,label:"果木炭烤架",zoneTag:"kitchen"},{id:"stove_fryer",kind:"stove",stationId:"fryer",x:19,y:10,label:"滚油炸锅",zoneTag:"kitchen"},{id:"stove_oven",kind:"stove",stationId:"oven",x:20,y:10,label:"砖石烘焙窑",zoneTag:"kitchen"},{id:"sink_1",kind:"sink",x:21,y:10,label:"水槽洗碗",zoneTag:"kitchen"},{id:"stove_campfire",kind:"stove",stationId:"campfire",x:16,y:15,label:"营火铁锅",zoneTag:"farm"},{id:"table_1",kind:"table_order",x:10,y:11,label:"1号桌（等菜）",zoneTag:"dining"},{id:"table_2",kind:"table_dirty",x:18,y:12,label:"2号桌（待收）",zoneTag:"dining"},{id:"shop_sign",kind:"sign",x:13,y:5,label:"营业木牌",zoneTag:"town"},{id:"town_board",kind:"board",x:7,y:4,label:"社区告示板",zoneTag:"town"},{id:"portal_to_street",kind:"portal",x:15,y:4,label:"去栖霞镇主街",zoneTag:"town"},{id:"bridge_east",kind:"portal",x:27,y:18,label:"过桥去森林溪流",zoneTag:"town"},{id:"pond_edge",kind:"water",x:18,y:16,label:"后院鱼塘",zoneTag:"farm"}];for(const d of o)d.kind!=="water"&&d.kind!=="bridge"&&d.kind!=="sign"&&d.kind!=="portal"&&i.add(`${d.x},${d.y}`);for(const d of r)o.push({id:`plot_${d.x}_${d.y}`,kind:"plot",x:d.x,y:d.y,label:d.stage===2?`收${d.crop==="tomato"?"番茄":"土豆"}`:d.watered?"生长中":"浇水",zoneTag:"farm"});const c=[{x:2,y:7},{x:4,y:10},{x:24,y:8},{x:26,y:12},{x:3,y:17}];for(const d of c)i.add(`${d.x},${d.y}`);return{zoneId:"bakery_main",w:32,h:22,tiles:t,solidTiles:i,props:o,crops:r,trees:c,lamps:[{x:11.5,y:8.5},{x:18.5,y:8.5},{x:11.5,y:11.2},{x:18.5,y:11.2}]}}function Ax(){const t=Array.from({length:24},(l,d)=>Array.from({length:36},(f,u)=>(u*5+d*11)%9===0?"grass_flower":"grass")),i=new Set,s=(l,d,f,u=!1)=>{d<0||d>=24||l<0||l>=36||(t[d][l]=f,u?i.add(`${l},${d}`):i.delete(`${l},${d}`))},a=(l,d,f,u,h,_=!1)=>{for(let y=d;y<=u;y++)for(let m=l;m<=f;m++)s(m,y,h,_)};a(0,0,35,1,"rail",!0),a(0,2,35,3,"platform",!1),a(0,4,35,15,"cobble",!1),a(17,8,19,10,"water",!0),a(0,17,35,23,"wall",!0),a(17,17,19,17,"wood",!1),a(0,16,35,16,"cobble",!1),a(0,2,0,16,"fence",!0),a(35,2,35,16,"fence",!0);const r=[{id:"portal_to_bakery",kind:"portal",x:18,y:16,label:"回自家暖阳烘焙馆",zoneTag:"town"},{id:"stall_chunshen",kind:"shop_stall",x:9,y:6,label:"春婶种子杂货档",zoneTag:"town"},{id:"stall_lu",kind:"shop_stall",x:14,y:6,label:"老鲁木匠工坊档",zoneTag:"town"},{id:"stall_tieshan",kind:"shop_stall",x:23,y:6,label:"铁山铁匠炉铺",zoneTag:"town"},{id:"gourmet_cart",kind:"gourmet_cart",x:28,y:5,label:"食神悬赏餐车",zoneTag:"town"},{id:"street_board",kind:"board",x:16,y:11,label:"广场社区告示板",zoneTag:"town"},{id:"flea_west",kind:"flea_stall",x:11,y:15,label:"左邻跳蚤货架",zoneTag:"town"},{id:"flea_east",kind:"flea_stall",x:25,y:15,label:"右邻跳蚤货架",zoneTag:"town"},{id:"portal_street_forest",kind:"portal",x:33,y:10,label:"东出小镇去森林溪流",zoneTag:"town"}];for(const l of r)l.kind!=="portal"&&i.add(`${l.x},${l.y}`);const o=[{x:2,y:7},{x:2,y:13},{x:33,y:5},{x:33,y:14}];for(const l of o)i.add(`${l.x},${l.y}`);return{zoneId:"qixia_street",w:36,h:24,tiles:t,solidTiles:i,props:r,crops:[],trees:o,lamps:[{x:7,y:11},{x:13,y:11},{x:23,y:11},{x:29,y:11}]}}function Rx(){const t=Array.from({length:24},(l,d)=>Array.from({length:34},(f,u)=>(u*7+d*17)%10===0?"grass_flower":"grass")),i=new Set,s=(l,d,f,u=!1)=>{d<0||d>=24||l<0||l>=34||(t[d][l]=f,u?i.add(`${l},${d}`):i.delete(`${l},${d}`))},a=(l,d,f,u,h,_=!1)=>{for(let y=d;y<=u;y++)for(let m=l;m<=f;m++)s(m,y,h,_)};a(0,0,33,0,"fence",!0),a(0,23,33,23,"fence",!0),a(0,0,0,23,"fence",!0),a(0,11,0,13,"bridge",!1),a(7,2,21,6,"water",!0),a(23,3,25,22,"sand",!1),a(26,4,33,22,"water",!0),a(24,13,30,14,"bridge",!1),a(1,11,4,13,"bridge",!1);const r=[{id:"portal_forest_bakery",kind:"portal",x:2,y:12,label:"过木桥回自家后院",zoneTag:"town"},{id:"fish_stream",kind:"water",x:14,y:7,label:"森林瀑布溪流钓点",zoneTag:"farm"},{id:"fish_pier",kind:"water",x:30,y:13,label:"东海深水栈桥钓点",zoneTag:"farm"},{id:"forage_mushroom_1",kind:"forage",x:9,y:10,label:"采林间香菇",zoneTag:"farm"},{id:"forage_mushroom_2",kind:"forage",x:18,y:16,label:"采松树口蘑",zoneTag:"farm"},{id:"forage_apple",kind:"forage",x:13,y:15,label:"摘山野甜果",zoneTag:"farm"},{id:"harvest_altar",kind:"altar",x:17,y:11,label:"四季丰收花篮祭坛",zoneTag:"farm"}];i.add("17,11");const o=[{x:5,y:5},{x:6,y:16},{x:11,y:19},{x:16,y:20},{x:21,y:18},{x:22,y:8}];for(const l of o)i.add(`${l.x},${l.y}`);return{zoneId:"forest_stream",w:34,h:24,tiles:t,solidTiles:i,props:r,crops:[],trees:o,lamps:[{x:25,y:12.5},{x:29,y:12.5},{x:16,y:10.5}]}}function Fc(n){switch(n){case"qixia_street":return Ax();case"forest_stream":return Rx();case"bakery_main":default:return Tx()}}function Px(n,e){return aa[n].portals.find(t=>t.propId===e)}var gt;(function(n){n.assertEqual=s=>{};function e(s){}n.assertIs=e;function t(s){throw new Error}n.assertNever=t,n.arrayToEnum=s=>{const a={};for(const r of s)a[r]=r;return a},n.getValidEnumValues=s=>{const a=n.objectKeys(s).filter(o=>typeof s[s[o]]!="number"),r={};for(const o of a)r[o]=s[o];return n.objectValues(r)},n.objectValues=s=>n.objectKeys(s).map(function(a){return s[a]}),n.objectKeys=typeof Object.keys=="function"?s=>Object.keys(s):s=>{const a=[];for(const r in s)Object.prototype.hasOwnProperty.call(s,r)&&a.push(r);return a},n.find=(s,a)=>{for(const r of s)if(a(r))return r},n.isInteger=typeof Number.isInteger=="function"?s=>Number.isInteger(s):s=>typeof s=="number"&&Number.isFinite(s)&&Math.floor(s)===s;function i(s,a=" | "){return s.map(r=>typeof r=="string"?`'${r}'`:r).join(a)}n.joinValues=i,n.jsonStringifyReplacer=(s,a)=>typeof a=="bigint"?a.toString():a})(gt||(gt={}));var Ef;(function(n){n.mergeShapes=(e,t)=>({...e,...t})})(Ef||(Ef={}));const Re=gt.arrayToEnum(["string","nan","number","integer","float","boolean","date","bigint","symbol","function","undefined","null","array","object","unknown","promise","void","never","map","set"]),ts=n=>{switch(typeof n){case"undefined":return Re.undefined;case"string":return Re.string;case"number":return Number.isNaN(n)?Re.nan:Re.number;case"boolean":return Re.boolean;case"function":return Re.function;case"bigint":return Re.bigint;case"symbol":return Re.symbol;case"object":return Array.isArray(n)?Re.array:n===null?Re.null:n.then&&typeof n.then=="function"&&n.catch&&typeof n.catch=="function"?Re.promise:typeof Map<"u"&&n instanceof Map?Re.map:typeof Set<"u"&&n instanceof Set?Re.set:typeof Date<"u"&&n instanceof Date?Re.date:Re.object;default:return Re.unknown}},le=gt.arrayToEnum(["invalid_type","invalid_literal","custom","invalid_union","invalid_union_discriminator","invalid_enum_value","unrecognized_keys","invalid_arguments","invalid_return_type","invalid_date","invalid_string","too_small","too_big","invalid_intersection_types","not_multiple_of","not_finite"]);class Xi extends Error{get errors(){return this.issues}constructor(e){super(),this.issues=[],this.addIssue=i=>{this.issues=[...this.issues,i]},this.addIssues=(i=[])=>{this.issues=[...this.issues,...i]};const t=new.target.prototype;Object.setPrototypeOf?Object.setPrototypeOf(this,t):this.__proto__=t,this.name="ZodError",this.issues=e}format(e){const t=e||function(a){return a.message},i={_errors:[]},s=a=>{for(const r of a.issues)if(r.code==="invalid_union")r.unionErrors.map(s);else if(r.code==="invalid_return_type")s(r.returnTypeError);else if(r.code==="invalid_arguments")s(r.argumentsError);else if(r.path.length===0)i._errors.push(t(r));else{let o=i,c=0;for(;c<r.path.length;){const l=r.path[c];c===r.path.length-1?(o[l]=o[l]||{_errors:[]},o[l]._errors.push(t(r))):o[l]=o[l]||{_errors:[]},o=o[l],c++}}};return s(this),i}static assert(e){if(!(e instanceof Xi))throw new Error(`Not a ZodError: ${e}`)}toString(){return this.message}get message(){return JSON.stringify(this.issues,gt.jsonStringifyReplacer,2)}get isEmpty(){return this.issues.length===0}flatten(e=t=>t.message){const t={},i=[];for(const s of this.issues)if(s.path.length>0){const a=s.path[0];t[a]=t[a]||[],t[a].push(e(s))}else i.push(e(s));return{formErrors:i,fieldErrors:t}}get formErrors(){return this.flatten()}}Xi.create=n=>new Xi(n);const $l=(n,e)=>{let t;switch(n.code){case le.invalid_type:n.received===Re.undefined?t="Required":t=`Expected ${n.expected}, received ${n.received}`;break;case le.invalid_literal:t=`Invalid literal value, expected ${JSON.stringify(n.expected,gt.jsonStringifyReplacer)}`;break;case le.unrecognized_keys:t=`Unrecognized key(s) in object: ${gt.joinValues(n.keys,", ")}`;break;case le.invalid_union:t="Invalid input";break;case le.invalid_union_discriminator:t=`Invalid discriminator value. Expected ${gt.joinValues(n.options)}`;break;case le.invalid_enum_value:t=`Invalid enum value. Expected ${gt.joinValues(n.options)}, received '${n.received}'`;break;case le.invalid_arguments:t="Invalid function arguments";break;case le.invalid_return_type:t="Invalid function return type";break;case le.invalid_date:t="Invalid date";break;case le.invalid_string:typeof n.validation=="object"?"includes"in n.validation?(t=`Invalid input: must include "${n.validation.includes}"`,typeof n.validation.position=="number"&&(t=`${t} at one or more positions greater than or equal to ${n.validation.position}`)):"startsWith"in n.validation?t=`Invalid input: must start with "${n.validation.startsWith}"`:"endsWith"in n.validation?t=`Invalid input: must end with "${n.validation.endsWith}"`:gt.assertNever(n.validation):n.validation!=="regex"?t=`Invalid ${n.validation}`:t="Invalid";break;case le.too_small:n.type==="array"?t=`Array must contain ${n.exact?"exactly":n.inclusive?"at least":"more than"} ${n.minimum} element(s)`:n.type==="string"?t=`String must contain ${n.exact?"exactly":n.inclusive?"at least":"over"} ${n.minimum} character(s)`:n.type==="number"?t=`Number must be ${n.exact?"exactly equal to ":n.inclusive?"greater than or equal to ":"greater than "}${n.minimum}`:n.type==="bigint"?t=`Number must be ${n.exact?"exactly equal to ":n.inclusive?"greater than or equal to ":"greater than "}${n.minimum}`:n.type==="date"?t=`Date must be ${n.exact?"exactly equal to ":n.inclusive?"greater than or equal to ":"greater than "}${new Date(Number(n.minimum))}`:t="Invalid input";break;case le.too_big:n.type==="array"?t=`Array must contain ${n.exact?"exactly":n.inclusive?"at most":"less than"} ${n.maximum} element(s)`:n.type==="string"?t=`String must contain ${n.exact?"exactly":n.inclusive?"at most":"under"} ${n.maximum} character(s)`:n.type==="number"?t=`Number must be ${n.exact?"exactly":n.inclusive?"less than or equal to":"less than"} ${n.maximum}`:n.type==="bigint"?t=`BigInt must be ${n.exact?"exactly":n.inclusive?"less than or equal to":"less than"} ${n.maximum}`:n.type==="date"?t=`Date must be ${n.exact?"exactly":n.inclusive?"smaller than or equal to":"smaller than"} ${new Date(Number(n.maximum))}`:t="Invalid input";break;case le.custom:t="Invalid input";break;case le.invalid_intersection_types:t="Intersection results could not be merged";break;case le.not_multiple_of:t=`Number must be a multiple of ${n.multipleOf}`;break;case le.not_finite:t="Number must be finite";break;default:t=e.defaultError,gt.assertNever(n)}return{message:t}};let Cx=$l;function Ix(){return Cx}const kx=n=>{const{data:e,path:t,errorMaps:i,issueData:s}=n,a=[...t,...s.path||[]],r={...s,path:a};if(s.message!==void 0)return{...s,path:a,message:s.message};let o="";const c=i.filter(l=>!!l).slice().reverse();for(const l of c)o=l(r,{data:e,defaultError:o}).message;return{...s,path:a,message:o}};function Me(n,e){const t=Ix(),i=kx({issueData:e,data:n.data,path:n.path,errorMaps:[n.common.contextualErrorMap,n.schemaErrorMap,t,t===$l?void 0:$l].filter(s=>!!s)});n.common.issues.push(i)}class An{constructor(){this.value="valid"}dirty(){this.value==="valid"&&(this.value="dirty")}abort(){this.value!=="aborted"&&(this.value="aborted")}static mergeArray(e,t){const i=[];for(const s of t){if(s.status==="aborted")return qe;s.status==="dirty"&&e.dirty(),i.push(s.value)}return{status:e.value,value:i}}static async mergeObjectAsync(e,t){const i=[];for(const s of t){const a=await s.key,r=await s.value;i.push({key:a,value:r})}return An.mergeObjectSync(e,i)}static mergeObjectSync(e,t){const i={};for(const s of t){const{key:a,value:r}=s;if(a.status==="aborted"||r.status==="aborted")return qe;a.status==="dirty"&&e.dirty(),r.status==="dirty"&&e.dirty(),a.value!=="__proto__"&&(typeof r.value<"u"||s.alwaysSet)&&(i[a.value]=r.value)}return{status:e.value,value:i}}}const qe=Object.freeze({status:"aborted"}),Ba=n=>({status:"dirty",value:n}),Yn=n=>({status:"valid",value:n}),Tf=n=>n.status==="aborted",Af=n=>n.status==="dirty",pa=n=>n.status==="valid",bo=n=>typeof Promise<"u"&&n instanceof Promise;var Ue;(function(n){n.errToObj=e=>typeof e=="string"?{message:e}:e||{},n.toString=e=>typeof e=="string"?e:e?.message})(Ue||(Ue={}));class bi{constructor(e,t,i,s){this._cachedPath=[],this.parent=e,this.data=t,this._path=i,this._key=s}get path(){return this._cachedPath.length||(Array.isArray(this._key)?this._cachedPath.push(...this._path,...this._key):this._cachedPath.push(...this._path,this._key)),this._cachedPath}}const Rf=(n,e)=>{if(pa(e))return{success:!0,data:e.value};if(!n.common.issues.length)throw new Error("Validation failed but no issues detected.");return{success:!1,get error(){if(this._error)return this._error;const t=new Xi(n.common.issues);return this._error=t,this._error}}};function nt(n){if(!n)return{};const{errorMap:e,invalid_type_error:t,required_error:i,description:s}=n;if(e&&(t||i))throw new Error(`Can't use "invalid_type_error" or "required_error" in conjunction with custom error map.`);return e?{errorMap:e,description:s}:{errorMap:(r,o)=>{const{message:c}=n;return r.code==="invalid_enum_value"?{message:c??o.defaultError}:typeof o.data>"u"?{message:c??i??o.defaultError}:r.code!=="invalid_type"?{message:o.defaultError}:{message:c??t??o.defaultError}},description:s}}class ut{get description(){return this._def.description}_getType(e){return ts(e.data)}_getOrReturnCtx(e,t){return t||{common:e.parent.common,data:e.data,parsedType:ts(e.data),schemaErrorMap:this._def.errorMap,path:e.path,parent:e.parent}}_processInputParams(e){return{status:new An,ctx:{common:e.parent.common,data:e.data,parsedType:ts(e.data),schemaErrorMap:this._def.errorMap,path:e.path,parent:e.parent}}}_parseSync(e){const t=this._parse(e);if(bo(t))throw new Error("Synchronous parse encountered promise.");return t}_parseAsync(e){const t=this._parse(e);return Promise.resolve(t)}parse(e,t){const i=this.safeParse(e,t);if(i.success)return i.data;throw i.error}safeParse(e,t){const i={common:{issues:[],async:t?.async??!1,contextualErrorMap:t?.errorMap},path:t?.path||[],schemaErrorMap:this._def.errorMap,parent:null,data:e,parsedType:ts(e)},s=this._parseSync({data:e,path:i.path,parent:i});return Rf(i,s)}"~validate"(e){const t={common:{issues:[],async:!!this["~standard"].async},path:[],schemaErrorMap:this._def.errorMap,parent:null,data:e,parsedType:ts(e)};if(!this["~standard"].async)try{const i=this._parseSync({data:e,path:[],parent:t});return pa(i)?{value:i.value}:{issues:t.common.issues}}catch(i){i?.message?.toLowerCase()?.includes("encountered")&&(this["~standard"].async=!0),t.common={issues:[],async:!0}}return this._parseAsync({data:e,path:[],parent:t}).then(i=>pa(i)?{value:i.value}:{issues:t.common.issues})}async parseAsync(e,t){const i=await this.safeParseAsync(e,t);if(i.success)return i.data;throw i.error}async safeParseAsync(e,t){const i={common:{issues:[],contextualErrorMap:t?.errorMap,async:!0},path:t?.path||[],schemaErrorMap:this._def.errorMap,parent:null,data:e,parsedType:ts(e)},s=this._parse({data:e,path:i.path,parent:i}),a=await(bo(s)?s:Promise.resolve(s));return Rf(i,a)}refine(e,t){const i=s=>typeof t=="string"||typeof t>"u"?{message:t}:typeof t=="function"?t(s):t;return this._refinement((s,a)=>{const r=e(s),o=()=>a.addIssue({code:le.custom,...i(s)});return typeof Promise<"u"&&r instanceof Promise?r.then(c=>c?!0:(o(),!1)):r?!0:(o(),!1)})}refinement(e,t){return this._refinement((i,s)=>e(i)?!0:(s.addIssue(typeof t=="function"?t(i,s):t),!1))}_refinement(e){return new Cs({schema:this,typeName:Ye.ZodEffects,effect:{type:"refinement",refinement:e}})}superRefine(e){return this._refinement(e)}constructor(e){this.spa=this.safeParseAsync,this._def=e,this.parse=this.parse.bind(this),this.safeParse=this.safeParse.bind(this),this.parseAsync=this.parseAsync.bind(this),this.safeParseAsync=this.safeParseAsync.bind(this),this.spa=this.spa.bind(this),this.refine=this.refine.bind(this),this.refinement=this.refinement.bind(this),this.superRefine=this.superRefine.bind(this),this.optional=this.optional.bind(this),this.nullable=this.nullable.bind(this),this.nullish=this.nullish.bind(this),this.array=this.array.bind(this),this.promise=this.promise.bind(this),this.or=this.or.bind(this),this.and=this.and.bind(this),this.transform=this.transform.bind(this),this.brand=this.brand.bind(this),this.default=this.default.bind(this),this.catch=this.catch.bind(this),this.describe=this.describe.bind(this),this.pipe=this.pipe.bind(this),this.readonly=this.readonly.bind(this),this.isNullable=this.isNullable.bind(this),this.isOptional=this.isOptional.bind(this),this["~standard"]={version:1,vendor:"zod",validate:t=>this["~validate"](t)}}optional(){return Vi.create(this,this._def)}nullable(){return Is.create(this,this._def)}nullish(){return this.nullable().optional()}array(){return xi.create(this)}promise(){return Co.create(this,this._def)}or(e){return To.create([this,e],this._def)}and(e){return Ao.create(this,e,this._def)}transform(e){return new Cs({...nt(this._def),schema:this,typeName:Ye.ZodEffects,effect:{type:"transform",transform:e}})}default(e){const t=typeof e=="function"?e:()=>e;return new Io({...nt(this._def),innerType:this,defaultValue:t,typeName:Ye.ZodDefault})}brand(){return new pp({typeName:Ye.ZodBranded,type:this,...nt(this._def)})}catch(e){const t=typeof e=="function"?e:()=>e;return new ko({...nt(this._def),innerType:this,catchValue:t,typeName:Ye.ZodCatch})}describe(e){const t=this.constructor;return new t({...this._def,description:e})}pipe(e){return Nd.create(this,e)}readonly(){return Lo.create(this)}isOptional(){return this.safeParse(void 0).success}isNullable(){return this.safeParse(null).success}}const Lx=/^c[^\s-]{8,}$/i,Dx=/^[0-9a-z]+$/,Nx=/^[0-9A-HJKMNP-TV-Z]{26}$/i,Ux=/^[0-9a-fA-F]{8}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{12}$/i,Ox=/^[a-z0-9_-]{21}$/i,Fx=/^[A-Za-z0-9-_]+\.[A-Za-z0-9-_]+\.[A-Za-z0-9-_]*$/,Bx=/^[-+]?P(?!$)(?:(?:[-+]?\d+Y)|(?:[-+]?\d+[.,]\d+Y$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:(?:[-+]?\d+W)|(?:[-+]?\d+[.,]\d+W$))?(?:(?:[-+]?\d+D)|(?:[-+]?\d+[.,]\d+D$))?(?:T(?=[\d+-])(?:(?:[-+]?\d+H)|(?:[-+]?\d+[.,]\d+H$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:[-+]?\d+(?:[.,]\d+)?S)?)??$/,zx=/^(?!\.)(?!.*\.\.)([A-Z0-9_'+\-\.]*)[A-Z0-9_+-]@([A-Z0-9][A-Z0-9\-]*\.)+[A-Z]{2,}$/i,Hx="^(\\p{Extended_Pictographic}|\\p{Emoji_Component})+$";let Bc;const Gx=/^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,Vx=/^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/(3[0-2]|[12]?[0-9])$/,Wx=/^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))$/,Zx=/^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/,$x=/^([0-9a-zA-Z+/]{4})*(([0-9a-zA-Z+/]{2}==)|([0-9a-zA-Z+/]{3}=))?$/,Xx=/^([0-9a-zA-Z-_]{4})*(([0-9a-zA-Z-_]{2}(==)?)|([0-9a-zA-Z-_]{3}(=)?))?$/,up="((\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-((0[13578]|1[02])-(0[1-9]|[12]\\d|3[01])|(0[469]|11)-(0[1-9]|[12]\\d|30)|(02)-(0[1-9]|1\\d|2[0-8])))",qx=new RegExp(`^${up}$`);function fp(n){let e="[0-5]\\d";n.precision?e=`${e}\\.\\d{${n.precision}}`:n.precision==null&&(e=`${e}(\\.\\d+)?`);const t=n.precision?"+":"?";return`([01]\\d|2[0-3]):[0-5]\\d(:${e})${t}`}function Yx(n){return new RegExp(`^${fp(n)}$`)}function Kx(n){let e=`${up}T${fp(n)}`;const t=[];return t.push(n.local?"Z?":"Z"),n.offset&&t.push("([+-]\\d{2}:?\\d{2})"),e=`${e}(${t.join("|")})`,new RegExp(`^${e}$`)}function Jx(n,e){return!!((e==="v4"||!e)&&Gx.test(n)||(e==="v6"||!e)&&Wx.test(n))}function Qx(n,e){if(!Fx.test(n))return!1;try{const[t]=n.split(".");if(!t)return!1;const i=t.replace(/-/g,"+").replace(/_/g,"/").padEnd(t.length+(4-t.length%4)%4,"="),s=JSON.parse(atob(i));return!(typeof s!="object"||s===null||"typ"in s&&s?.typ!=="JWT"||!s.alg||e&&s.alg!==e)}catch{return!1}}function jx(n,e){return!!((e==="v4"||!e)&&Vx.test(n)||(e==="v6"||!e)&&Zx.test(n))}class Fi extends ut{_parse(e){if(this._def.coerce&&(e.data=String(e.data)),this._getType(e)!==Re.string){const a=this._getOrReturnCtx(e);return Me(a,{code:le.invalid_type,expected:Re.string,received:a.parsedType}),qe}const i=new An;let s;for(const a of this._def.checks)if(a.kind==="min")e.data.length<a.value&&(s=this._getOrReturnCtx(e,s),Me(s,{code:le.too_small,minimum:a.value,type:"string",inclusive:!0,exact:!1,message:a.message}),i.dirty());else if(a.kind==="max")e.data.length>a.value&&(s=this._getOrReturnCtx(e,s),Me(s,{code:le.too_big,maximum:a.value,type:"string",inclusive:!0,exact:!1,message:a.message}),i.dirty());else if(a.kind==="length"){const r=e.data.length>a.value,o=e.data.length<a.value;(r||o)&&(s=this._getOrReturnCtx(e,s),r?Me(s,{code:le.too_big,maximum:a.value,type:"string",inclusive:!0,exact:!0,message:a.message}):o&&Me(s,{code:le.too_small,minimum:a.value,type:"string",inclusive:!0,exact:!0,message:a.message}),i.dirty())}else if(a.kind==="email")zx.test(e.data)||(s=this._getOrReturnCtx(e,s),Me(s,{validation:"email",code:le.invalid_string,message:a.message}),i.dirty());else if(a.kind==="emoji")Bc||(Bc=new RegExp(Hx,"u")),Bc.test(e.data)||(s=this._getOrReturnCtx(e,s),Me(s,{validation:"emoji",code:le.invalid_string,message:a.message}),i.dirty());else if(a.kind==="uuid")Ux.test(e.data)||(s=this._getOrReturnCtx(e,s),Me(s,{validation:"uuid",code:le.invalid_string,message:a.message}),i.dirty());else if(a.kind==="nanoid")Ox.test(e.data)||(s=this._getOrReturnCtx(e,s),Me(s,{validation:"nanoid",code:le.invalid_string,message:a.message}),i.dirty());else if(a.kind==="cuid")Lx.test(e.data)||(s=this._getOrReturnCtx(e,s),Me(s,{validation:"cuid",code:le.invalid_string,message:a.message}),i.dirty());else if(a.kind==="cuid2")Dx.test(e.data)||(s=this._getOrReturnCtx(e,s),Me(s,{validation:"cuid2",code:le.invalid_string,message:a.message}),i.dirty());else if(a.kind==="ulid")Nx.test(e.data)||(s=this._getOrReturnCtx(e,s),Me(s,{validation:"ulid",code:le.invalid_string,message:a.message}),i.dirty());else if(a.kind==="url")try{new URL(e.data)}catch{s=this._getOrReturnCtx(e,s),Me(s,{validation:"url",code:le.invalid_string,message:a.message}),i.dirty()}else a.kind==="regex"?(a.regex.lastIndex=0,a.regex.test(e.data)||(s=this._getOrReturnCtx(e,s),Me(s,{validation:"regex",code:le.invalid_string,message:a.message}),i.dirty())):a.kind==="trim"?e.data=e.data.trim():a.kind==="includes"?e.data.includes(a.value,a.position)||(s=this._getOrReturnCtx(e,s),Me(s,{code:le.invalid_string,validation:{includes:a.value,position:a.position},message:a.message}),i.dirty()):a.kind==="toLowerCase"?e.data=e.data.toLowerCase():a.kind==="toUpperCase"?e.data=e.data.toUpperCase():a.kind==="startsWith"?e.data.startsWith(a.value)||(s=this._getOrReturnCtx(e,s),Me(s,{code:le.invalid_string,validation:{startsWith:a.value},message:a.message}),i.dirty()):a.kind==="endsWith"?e.data.endsWith(a.value)||(s=this._getOrReturnCtx(e,s),Me(s,{code:le.invalid_string,validation:{endsWith:a.value},message:a.message}),i.dirty()):a.kind==="datetime"?Kx(a).test(e.data)||(s=this._getOrReturnCtx(e,s),Me(s,{code:le.invalid_string,validation:"datetime",message:a.message}),i.dirty()):a.kind==="date"?qx.test(e.data)||(s=this._getOrReturnCtx(e,s),Me(s,{code:le.invalid_string,validation:"date",message:a.message}),i.dirty()):a.kind==="time"?Yx(a).test(e.data)||(s=this._getOrReturnCtx(e,s),Me(s,{code:le.invalid_string,validation:"time",message:a.message}),i.dirty()):a.kind==="duration"?Bx.test(e.data)||(s=this._getOrReturnCtx(e,s),Me(s,{validation:"duration",code:le.invalid_string,message:a.message}),i.dirty()):a.kind==="ip"?Jx(e.data,a.version)||(s=this._getOrReturnCtx(e,s),Me(s,{validation:"ip",code:le.invalid_string,message:a.message}),i.dirty()):a.kind==="jwt"?Qx(e.data,a.alg)||(s=this._getOrReturnCtx(e,s),Me(s,{validation:"jwt",code:le.invalid_string,message:a.message}),i.dirty()):a.kind==="cidr"?jx(e.data,a.version)||(s=this._getOrReturnCtx(e,s),Me(s,{validation:"cidr",code:le.invalid_string,message:a.message}),i.dirty()):a.kind==="base64"?$x.test(e.data)||(s=this._getOrReturnCtx(e,s),Me(s,{validation:"base64",code:le.invalid_string,message:a.message}),i.dirty()):a.kind==="base64url"?Xx.test(e.data)||(s=this._getOrReturnCtx(e,s),Me(s,{validation:"base64url",code:le.invalid_string,message:a.message}),i.dirty()):gt.assertNever(a);return{status:i.value,value:e.data}}_regex(e,t,i){return this.refinement(s=>e.test(s),{validation:t,code:le.invalid_string,...Ue.errToObj(i)})}_addCheck(e){return new Fi({...this._def,checks:[...this._def.checks,e]})}email(e){return this._addCheck({kind:"email",...Ue.errToObj(e)})}url(e){return this._addCheck({kind:"url",...Ue.errToObj(e)})}emoji(e){return this._addCheck({kind:"emoji",...Ue.errToObj(e)})}uuid(e){return this._addCheck({kind:"uuid",...Ue.errToObj(e)})}nanoid(e){return this._addCheck({kind:"nanoid",...Ue.errToObj(e)})}cuid(e){return this._addCheck({kind:"cuid",...Ue.errToObj(e)})}cuid2(e){return this._addCheck({kind:"cuid2",...Ue.errToObj(e)})}ulid(e){return this._addCheck({kind:"ulid",...Ue.errToObj(e)})}base64(e){return this._addCheck({kind:"base64",...Ue.errToObj(e)})}base64url(e){return this._addCheck({kind:"base64url",...Ue.errToObj(e)})}jwt(e){return this._addCheck({kind:"jwt",...Ue.errToObj(e)})}ip(e){return this._addCheck({kind:"ip",...Ue.errToObj(e)})}cidr(e){return this._addCheck({kind:"cidr",...Ue.errToObj(e)})}datetime(e){return typeof e=="string"?this._addCheck({kind:"datetime",precision:null,offset:!1,local:!1,message:e}):this._addCheck({kind:"datetime",precision:typeof e?.precision>"u"?null:e?.precision,offset:e?.offset??!1,local:e?.local??!1,...Ue.errToObj(e?.message)})}date(e){return this._addCheck({kind:"date",message:e})}time(e){return typeof e=="string"?this._addCheck({kind:"time",precision:null,message:e}):this._addCheck({kind:"time",precision:typeof e?.precision>"u"?null:e?.precision,...Ue.errToObj(e?.message)})}duration(e){return this._addCheck({kind:"duration",...Ue.errToObj(e)})}regex(e,t){return this._addCheck({kind:"regex",regex:e,...Ue.errToObj(t)})}includes(e,t){return this._addCheck({kind:"includes",value:e,position:t?.position,...Ue.errToObj(t?.message)})}startsWith(e,t){return this._addCheck({kind:"startsWith",value:e,...Ue.errToObj(t)})}endsWith(e,t){return this._addCheck({kind:"endsWith",value:e,...Ue.errToObj(t)})}min(e,t){return this._addCheck({kind:"min",value:e,...Ue.errToObj(t)})}max(e,t){return this._addCheck({kind:"max",value:e,...Ue.errToObj(t)})}length(e,t){return this._addCheck({kind:"length",value:e,...Ue.errToObj(t)})}nonempty(e){return this.min(1,Ue.errToObj(e))}trim(){return new Fi({...this._def,checks:[...this._def.checks,{kind:"trim"}]})}toLowerCase(){return new Fi({...this._def,checks:[...this._def.checks,{kind:"toLowerCase"}]})}toUpperCase(){return new Fi({...this._def,checks:[...this._def.checks,{kind:"toUpperCase"}]})}get isDatetime(){return!!this._def.checks.find(e=>e.kind==="datetime")}get isDate(){return!!this._def.checks.find(e=>e.kind==="date")}get isTime(){return!!this._def.checks.find(e=>e.kind==="time")}get isDuration(){return!!this._def.checks.find(e=>e.kind==="duration")}get isEmail(){return!!this._def.checks.find(e=>e.kind==="email")}get isURL(){return!!this._def.checks.find(e=>e.kind==="url")}get isEmoji(){return!!this._def.checks.find(e=>e.kind==="emoji")}get isUUID(){return!!this._def.checks.find(e=>e.kind==="uuid")}get isNANOID(){return!!this._def.checks.find(e=>e.kind==="nanoid")}get isCUID(){return!!this._def.checks.find(e=>e.kind==="cuid")}get isCUID2(){return!!this._def.checks.find(e=>e.kind==="cuid2")}get isULID(){return!!this._def.checks.find(e=>e.kind==="ulid")}get isIP(){return!!this._def.checks.find(e=>e.kind==="ip")}get isCIDR(){return!!this._def.checks.find(e=>e.kind==="cidr")}get isBase64(){return!!this._def.checks.find(e=>e.kind==="base64")}get isBase64url(){return!!this._def.checks.find(e=>e.kind==="base64url")}get minLength(){let e=null;for(const t of this._def.checks)t.kind==="min"&&(e===null||t.value>e)&&(e=t.value);return e}get maxLength(){let e=null;for(const t of this._def.checks)t.kind==="max"&&(e===null||t.value<e)&&(e=t.value);return e}}Fi.create=n=>new Fi({checks:[],typeName:Ye.ZodString,coerce:n?.coerce??!1,...nt(n)});function eS(n,e){const t=(n.toString().split(".")[1]||"").length,i=(e.toString().split(".")[1]||"").length,s=t>i?t:i,a=Number.parseInt(n.toFixed(s).replace(".","")),r=Number.parseInt(e.toFixed(s).replace(".",""));return a%r/10**s}class ma extends ut{constructor(){super(...arguments),this.min=this.gte,this.max=this.lte,this.step=this.multipleOf}_parse(e){if(this._def.coerce&&(e.data=Number(e.data)),this._getType(e)!==Re.number){const a=this._getOrReturnCtx(e);return Me(a,{code:le.invalid_type,expected:Re.number,received:a.parsedType}),qe}let i;const s=new An;for(const a of this._def.checks)a.kind==="int"?gt.isInteger(e.data)||(i=this._getOrReturnCtx(e,i),Me(i,{code:le.invalid_type,expected:"integer",received:"float",message:a.message}),s.dirty()):a.kind==="min"?(a.inclusive?e.data<a.value:e.data<=a.value)&&(i=this._getOrReturnCtx(e,i),Me(i,{code:le.too_small,minimum:a.value,type:"number",inclusive:a.inclusive,exact:!1,message:a.message}),s.dirty()):a.kind==="max"?(a.inclusive?e.data>a.value:e.data>=a.value)&&(i=this._getOrReturnCtx(e,i),Me(i,{code:le.too_big,maximum:a.value,type:"number",inclusive:a.inclusive,exact:!1,message:a.message}),s.dirty()):a.kind==="multipleOf"?eS(e.data,a.value)!==0&&(i=this._getOrReturnCtx(e,i),Me(i,{code:le.not_multiple_of,multipleOf:a.value,message:a.message}),s.dirty()):a.kind==="finite"?Number.isFinite(e.data)||(i=this._getOrReturnCtx(e,i),Me(i,{code:le.not_finite,message:a.message}),s.dirty()):gt.assertNever(a);return{status:s.value,value:e.data}}gte(e,t){return this.setLimit("min",e,!0,Ue.toString(t))}gt(e,t){return this.setLimit("min",e,!1,Ue.toString(t))}lte(e,t){return this.setLimit("max",e,!0,Ue.toString(t))}lt(e,t){return this.setLimit("max",e,!1,Ue.toString(t))}setLimit(e,t,i,s){return new ma({...this._def,checks:[...this._def.checks,{kind:e,value:t,inclusive:i,message:Ue.toString(s)}]})}_addCheck(e){return new ma({...this._def,checks:[...this._def.checks,e]})}int(e){return this._addCheck({kind:"int",message:Ue.toString(e)})}positive(e){return this._addCheck({kind:"min",value:0,inclusive:!1,message:Ue.toString(e)})}negative(e){return this._addCheck({kind:"max",value:0,inclusive:!1,message:Ue.toString(e)})}nonpositive(e){return this._addCheck({kind:"max",value:0,inclusive:!0,message:Ue.toString(e)})}nonnegative(e){return this._addCheck({kind:"min",value:0,inclusive:!0,message:Ue.toString(e)})}multipleOf(e,t){return this._addCheck({kind:"multipleOf",value:e,message:Ue.toString(t)})}finite(e){return this._addCheck({kind:"finite",message:Ue.toString(e)})}safe(e){return this._addCheck({kind:"min",inclusive:!0,value:Number.MIN_SAFE_INTEGER,message:Ue.toString(e)})._addCheck({kind:"max",inclusive:!0,value:Number.MAX_SAFE_INTEGER,message:Ue.toString(e)})}get minValue(){let e=null;for(const t of this._def.checks)t.kind==="min"&&(e===null||t.value>e)&&(e=t.value);return e}get maxValue(){let e=null;for(const t of this._def.checks)t.kind==="max"&&(e===null||t.value<e)&&(e=t.value);return e}get isInt(){return!!this._def.checks.find(e=>e.kind==="int"||e.kind==="multipleOf"&&gt.isInteger(e.value))}get isFinite(){let e=null,t=null;for(const i of this._def.checks){if(i.kind==="finite"||i.kind==="int"||i.kind==="multipleOf")return!0;i.kind==="min"?(t===null||i.value>t)&&(t=i.value):i.kind==="max"&&(e===null||i.value<e)&&(e=i.value)}return Number.isFinite(t)&&Number.isFinite(e)}}ma.create=n=>new ma({checks:[],typeName:Ye.ZodNumber,coerce:n?.coerce||!1,...nt(n)});class er extends ut{constructor(){super(...arguments),this.min=this.gte,this.max=this.lte}_parse(e){if(this._def.coerce)try{e.data=BigInt(e.data)}catch{return this._getInvalidInput(e)}if(this._getType(e)!==Re.bigint)return this._getInvalidInput(e);let i;const s=new An;for(const a of this._def.checks)a.kind==="min"?(a.inclusive?e.data<a.value:e.data<=a.value)&&(i=this._getOrReturnCtx(e,i),Me(i,{code:le.too_small,type:"bigint",minimum:a.value,inclusive:a.inclusive,message:a.message}),s.dirty()):a.kind==="max"?(a.inclusive?e.data>a.value:e.data>=a.value)&&(i=this._getOrReturnCtx(e,i),Me(i,{code:le.too_big,type:"bigint",maximum:a.value,inclusive:a.inclusive,message:a.message}),s.dirty()):a.kind==="multipleOf"?e.data%a.value!==BigInt(0)&&(i=this._getOrReturnCtx(e,i),Me(i,{code:le.not_multiple_of,multipleOf:a.value,message:a.message}),s.dirty()):gt.assertNever(a);return{status:s.value,value:e.data}}_getInvalidInput(e){const t=this._getOrReturnCtx(e);return Me(t,{code:le.invalid_type,expected:Re.bigint,received:t.parsedType}),qe}gte(e,t){return this.setLimit("min",e,!0,Ue.toString(t))}gt(e,t){return this.setLimit("min",e,!1,Ue.toString(t))}lte(e,t){return this.setLimit("max",e,!0,Ue.toString(t))}lt(e,t){return this.setLimit("max",e,!1,Ue.toString(t))}setLimit(e,t,i,s){return new er({...this._def,checks:[...this._def.checks,{kind:e,value:t,inclusive:i,message:Ue.toString(s)}]})}_addCheck(e){return new er({...this._def,checks:[...this._def.checks,e]})}positive(e){return this._addCheck({kind:"min",value:BigInt(0),inclusive:!1,message:Ue.toString(e)})}negative(e){return this._addCheck({kind:"max",value:BigInt(0),inclusive:!1,message:Ue.toString(e)})}nonpositive(e){return this._addCheck({kind:"max",value:BigInt(0),inclusive:!0,message:Ue.toString(e)})}nonnegative(e){return this._addCheck({kind:"min",value:BigInt(0),inclusive:!0,message:Ue.toString(e)})}multipleOf(e,t){return this._addCheck({kind:"multipleOf",value:e,message:Ue.toString(t)})}get minValue(){let e=null;for(const t of this._def.checks)t.kind==="min"&&(e===null||t.value>e)&&(e=t.value);return e}get maxValue(){let e=null;for(const t of this._def.checks)t.kind==="max"&&(e===null||t.value<e)&&(e=t.value);return e}}er.create=n=>new er({checks:[],typeName:Ye.ZodBigInt,coerce:n?.coerce??!1,...nt(n)});class Xl extends ut{_parse(e){if(this._def.coerce&&(e.data=!!e.data),this._getType(e)!==Re.boolean){const i=this._getOrReturnCtx(e);return Me(i,{code:le.invalid_type,expected:Re.boolean,received:i.parsedType}),qe}return Yn(e.data)}}Xl.create=n=>new Xl({typeName:Ye.ZodBoolean,coerce:n?.coerce||!1,...nt(n)});class Eo extends ut{_parse(e){if(this._def.coerce&&(e.data=new Date(e.data)),this._getType(e)!==Re.date){const a=this._getOrReturnCtx(e);return Me(a,{code:le.invalid_type,expected:Re.date,received:a.parsedType}),qe}if(Number.isNaN(e.data.getTime())){const a=this._getOrReturnCtx(e);return Me(a,{code:le.invalid_date}),qe}const i=new An;let s;for(const a of this._def.checks)a.kind==="min"?e.data.getTime()<a.value&&(s=this._getOrReturnCtx(e,s),Me(s,{code:le.too_small,message:a.message,inclusive:!0,exact:!1,minimum:a.value,type:"date"}),i.dirty()):a.kind==="max"?e.data.getTime()>a.value&&(s=this._getOrReturnCtx(e,s),Me(s,{code:le.too_big,message:a.message,inclusive:!0,exact:!1,maximum:a.value,type:"date"}),i.dirty()):gt.assertNever(a);return{status:i.value,value:new Date(e.data.getTime())}}_addCheck(e){return new Eo({...this._def,checks:[...this._def.checks,e]})}min(e,t){return this._addCheck({kind:"min",value:e.getTime(),message:Ue.toString(t)})}max(e,t){return this._addCheck({kind:"max",value:e.getTime(),message:Ue.toString(t)})}get minDate(){let e=null;for(const t of this._def.checks)t.kind==="min"&&(e===null||t.value>e)&&(e=t.value);return e!=null?new Date(e):null}get maxDate(){let e=null;for(const t of this._def.checks)t.kind==="max"&&(e===null||t.value<e)&&(e=t.value);return e!=null?new Date(e):null}}Eo.create=n=>new Eo({checks:[],coerce:n?.coerce||!1,typeName:Ye.ZodDate,...nt(n)});class Pf extends ut{_parse(e){if(this._getType(e)!==Re.symbol){const i=this._getOrReturnCtx(e);return Me(i,{code:le.invalid_type,expected:Re.symbol,received:i.parsedType}),qe}return Yn(e.data)}}Pf.create=n=>new Pf({typeName:Ye.ZodSymbol,...nt(n)});class ql extends ut{_parse(e){if(this._getType(e)!==Re.undefined){const i=this._getOrReturnCtx(e);return Me(i,{code:le.invalid_type,expected:Re.undefined,received:i.parsedType}),qe}return Yn(e.data)}}ql.create=n=>new ql({typeName:Ye.ZodUndefined,...nt(n)});class Yl extends ut{_parse(e){if(this._getType(e)!==Re.null){const i=this._getOrReturnCtx(e);return Me(i,{code:le.invalid_type,expected:Re.null,received:i.parsedType}),qe}return Yn(e.data)}}Yl.create=n=>new Yl({typeName:Ye.ZodNull,...nt(n)});class Cf extends ut{constructor(){super(...arguments),this._any=!0}_parse(e){return Yn(e.data)}}Cf.create=n=>new Cf({typeName:Ye.ZodAny,...nt(n)});class Kl extends ut{constructor(){super(...arguments),this._unknown=!0}_parse(e){return Yn(e.data)}}Kl.create=n=>new Kl({typeName:Ye.ZodUnknown,...nt(n)});class ds extends ut{_parse(e){const t=this._getOrReturnCtx(e);return Me(t,{code:le.invalid_type,expected:Re.never,received:t.parsedType}),qe}}ds.create=n=>new ds({typeName:Ye.ZodNever,...nt(n)});class If extends ut{_parse(e){if(this._getType(e)!==Re.undefined){const i=this._getOrReturnCtx(e);return Me(i,{code:le.invalid_type,expected:Re.void,received:i.parsedType}),qe}return Yn(e.data)}}If.create=n=>new If({typeName:Ye.ZodVoid,...nt(n)});class xi extends ut{_parse(e){const{ctx:t,status:i}=this._processInputParams(e),s=this._def;if(t.parsedType!==Re.array)return Me(t,{code:le.invalid_type,expected:Re.array,received:t.parsedType}),qe;if(s.exactLength!==null){const r=t.data.length>s.exactLength.value,o=t.data.length<s.exactLength.value;(r||o)&&(Me(t,{code:r?le.too_big:le.too_small,minimum:o?s.exactLength.value:void 0,maximum:r?s.exactLength.value:void 0,type:"array",inclusive:!0,exact:!0,message:s.exactLength.message}),i.dirty())}if(s.minLength!==null&&t.data.length<s.minLength.value&&(Me(t,{code:le.too_small,minimum:s.minLength.value,type:"array",inclusive:!0,exact:!1,message:s.minLength.message}),i.dirty()),s.maxLength!==null&&t.data.length>s.maxLength.value&&(Me(t,{code:le.too_big,maximum:s.maxLength.value,type:"array",inclusive:!0,exact:!1,message:s.maxLength.message}),i.dirty()),t.common.async)return Promise.all([...t.data].map((r,o)=>s.type._parseAsync(new bi(t,r,t.path,o)))).then(r=>An.mergeArray(i,r));const a=[...t.data].map((r,o)=>s.type._parseSync(new bi(t,r,t.path,o)));return An.mergeArray(i,a)}get element(){return this._def.type}min(e,t){return new xi({...this._def,minLength:{value:e,message:Ue.toString(t)}})}max(e,t){return new xi({...this._def,maxLength:{value:e,message:Ue.toString(t)}})}length(e,t){return new xi({...this._def,exactLength:{value:e,message:Ue.toString(t)}})}nonempty(e){return this.min(1,e)}}xi.create=(n,e)=>new xi({type:n,minLength:null,maxLength:null,exactLength:null,typeName:Ye.ZodArray,...nt(e)});function ea(n){if(n instanceof Jt){const e={};for(const t in n.shape){const i=n.shape[t];e[t]=Vi.create(ea(i))}return new Jt({...n._def,shape:()=>e})}else return n instanceof xi?new xi({...n._def,type:ea(n.element)}):n instanceof Vi?Vi.create(ea(n.unwrap())):n instanceof Is?Is.create(ea(n.unwrap())):n instanceof Rs?Rs.create(n.items.map(e=>ea(e))):n}class Jt extends ut{constructor(){super(...arguments),this._cached=null,this.nonstrict=this.passthrough,this.augment=this.extend}_getCached(){if(this._cached!==null)return this._cached;const e=this._def.shape(),t=gt.objectKeys(e);return this._cached={shape:e,keys:t},this._cached}_parse(e){if(this._getType(e)!==Re.object){const l=this._getOrReturnCtx(e);return Me(l,{code:le.invalid_type,expected:Re.object,received:l.parsedType}),qe}const{status:i,ctx:s}=this._processInputParams(e),{shape:a,keys:r}=this._getCached(),o=[];if(!(this._def.catchall instanceof ds&&this._def.unknownKeys==="strip"))for(const l in s.data)r.includes(l)||o.push(l);const c=[];for(const l of r){const d=a[l],f=s.data[l];c.push({key:{status:"valid",value:l},value:d._parse(new bi(s,f,s.path,l)),alwaysSet:l in s.data})}if(this._def.catchall instanceof ds){const l=this._def.unknownKeys;if(l==="passthrough")for(const d of o)c.push({key:{status:"valid",value:d},value:{status:"valid",value:s.data[d]}});else if(l==="strict")o.length>0&&(Me(s,{code:le.unrecognized_keys,keys:o}),i.dirty());else if(l!=="strip")throw new Error("Internal ZodObject error: invalid unknownKeys value.")}else{const l=this._def.catchall;for(const d of o){const f=s.data[d];c.push({key:{status:"valid",value:d},value:l._parse(new bi(s,f,s.path,d)),alwaysSet:d in s.data})}}return s.common.async?Promise.resolve().then(async()=>{const l=[];for(const d of c){const f=await d.key,u=await d.value;l.push({key:f,value:u,alwaysSet:d.alwaysSet})}return l}).then(l=>An.mergeObjectSync(i,l)):An.mergeObjectSync(i,c)}get shape(){return this._def.shape()}strict(e){return Ue.errToObj,new Jt({...this._def,unknownKeys:"strict",...e!==void 0?{errorMap:(t,i)=>{const s=this._def.errorMap?.(t,i).message??i.defaultError;return t.code==="unrecognized_keys"?{message:Ue.errToObj(e).message??s}:{message:s}}}:{}})}strip(){return new Jt({...this._def,unknownKeys:"strip"})}passthrough(){return new Jt({...this._def,unknownKeys:"passthrough"})}extend(e){return new Jt({...this._def,shape:()=>({...this._def.shape(),...e})})}merge(e){return new Jt({unknownKeys:e._def.unknownKeys,catchall:e._def.catchall,shape:()=>({...this._def.shape(),...e._def.shape()}),typeName:Ye.ZodObject})}setKey(e,t){return this.augment({[e]:t})}catchall(e){return new Jt({...this._def,catchall:e})}pick(e){const t={};for(const i of gt.objectKeys(e))e[i]&&this.shape[i]&&(t[i]=this.shape[i]);return new Jt({...this._def,shape:()=>t})}omit(e){const t={};for(const i of gt.objectKeys(this.shape))e[i]||(t[i]=this.shape[i]);return new Jt({...this._def,shape:()=>t})}deepPartial(){return ea(this)}partial(e){const t={};for(const i of gt.objectKeys(this.shape)){const s=this.shape[i];e&&!e[i]?t[i]=s:t[i]=s.optional()}return new Jt({...this._def,shape:()=>t})}required(e){const t={};for(const i of gt.objectKeys(this.shape))if(e&&!e[i])t[i]=this.shape[i];else{let a=this.shape[i];for(;a instanceof Vi;)a=a._def.innerType;t[i]=a}return new Jt({...this._def,shape:()=>t})}keyof(){return hp(gt.objectKeys(this.shape))}}Jt.create=(n,e)=>new Jt({shape:()=>n,unknownKeys:"strip",catchall:ds.create(),typeName:Ye.ZodObject,...nt(e)});Jt.strictCreate=(n,e)=>new Jt({shape:()=>n,unknownKeys:"strict",catchall:ds.create(),typeName:Ye.ZodObject,...nt(e)});Jt.lazycreate=(n,e)=>new Jt({shape:n,unknownKeys:"strip",catchall:ds.create(),typeName:Ye.ZodObject,...nt(e)});class To extends ut{_parse(e){const{ctx:t}=this._processInputParams(e),i=this._def.options;function s(a){for(const o of a)if(o.result.status==="valid")return o.result;for(const o of a)if(o.result.status==="dirty")return t.common.issues.push(...o.ctx.common.issues),o.result;const r=a.map(o=>new Xi(o.ctx.common.issues));return Me(t,{code:le.invalid_union,unionErrors:r}),qe}if(t.common.async)return Promise.all(i.map(async a=>{const r={...t,common:{...t.common,issues:[]},parent:null};return{result:await a._parseAsync({data:t.data,path:t.path,parent:r}),ctx:r}})).then(s);{let a;const r=[];for(const c of i){const l={...t,common:{...t.common,issues:[]},parent:null},d=c._parseSync({data:t.data,path:t.path,parent:l});if(d.status==="valid")return d;d.status==="dirty"&&!a&&(a={result:d,ctx:l}),l.common.issues.length&&r.push(l.common.issues)}if(a)return t.common.issues.push(...a.ctx.common.issues),a.result;const o=r.map(c=>new Xi(c));return Me(t,{code:le.invalid_union,unionErrors:o}),qe}}get options(){return this._def.options}}To.create=(n,e)=>new To({options:n,typeName:Ye.ZodUnion,...nt(e)});const Li=n=>n instanceof Ql?Li(n.schema):n instanceof Cs?Li(n.innerType()):n instanceof Po?[n.value]:n instanceof Ps?n.options:n instanceof jl?gt.objectValues(n.enum):n instanceof Io?Li(n._def.innerType):n instanceof ql?[void 0]:n instanceof Yl?[null]:n instanceof Vi?[void 0,...Li(n.unwrap())]:n instanceof Is?[null,...Li(n.unwrap())]:n instanceof pp||n instanceof Lo?Li(n.unwrap()):n instanceof ko?Li(n._def.innerType):[];class Dd extends ut{_parse(e){const{ctx:t}=this._processInputParams(e);if(t.parsedType!==Re.object)return Me(t,{code:le.invalid_type,expected:Re.object,received:t.parsedType}),qe;const i=this.discriminator,s=t.data[i],a=this.optionsMap.get(s);return a?t.common.async?a._parseAsync({data:t.data,path:t.path,parent:t}):a._parseSync({data:t.data,path:t.path,parent:t}):(Me(t,{code:le.invalid_union_discriminator,options:Array.from(this.optionsMap.keys()),path:[i]}),qe)}get discriminator(){return this._def.discriminator}get options(){return this._def.options}get optionsMap(){return this._def.optionsMap}static create(e,t,i){const s=new Map;for(const a of t){const r=Li(a.shape[e]);if(!r.length)throw new Error(`A discriminator value for key \`${e}\` could not be extracted from all schema options`);for(const o of r){if(s.has(o))throw new Error(`Discriminator property ${String(e)} has duplicate value ${String(o)}`);s.set(o,a)}}return new Dd({typeName:Ye.ZodDiscriminatedUnion,discriminator:e,options:t,optionsMap:s,...nt(i)})}}function Jl(n,e){const t=ts(n),i=ts(e);if(n===e)return{valid:!0,data:n};if(t===Re.object&&i===Re.object){const s=gt.objectKeys(e),a=gt.objectKeys(n).filter(o=>s.indexOf(o)!==-1),r={...n,...e};for(const o of a){const c=Jl(n[o],e[o]);if(!c.valid)return{valid:!1};r[o]=c.data}return{valid:!0,data:r}}else if(t===Re.array&&i===Re.array){if(n.length!==e.length)return{valid:!1};const s=[];for(let a=0;a<n.length;a++){const r=n[a],o=e[a],c=Jl(r,o);if(!c.valid)return{valid:!1};s.push(c.data)}return{valid:!0,data:s}}else return t===Re.date&&i===Re.date&&+n==+e?{valid:!0,data:n}:{valid:!1}}class Ao extends ut{_parse(e){const{status:t,ctx:i}=this._processInputParams(e),s=(a,r)=>{if(Tf(a)||Tf(r))return qe;const o=Jl(a.value,r.value);return o.valid?((Af(a)||Af(r))&&t.dirty(),{status:t.value,value:o.data}):(Me(i,{code:le.invalid_intersection_types}),qe)};return i.common.async?Promise.all([this._def.left._parseAsync({data:i.data,path:i.path,parent:i}),this._def.right._parseAsync({data:i.data,path:i.path,parent:i})]).then(([a,r])=>s(a,r)):s(this._def.left._parseSync({data:i.data,path:i.path,parent:i}),this._def.right._parseSync({data:i.data,path:i.path,parent:i}))}}Ao.create=(n,e,t)=>new Ao({left:n,right:e,typeName:Ye.ZodIntersection,...nt(t)});class Rs extends ut{_parse(e){const{status:t,ctx:i}=this._processInputParams(e);if(i.parsedType!==Re.array)return Me(i,{code:le.invalid_type,expected:Re.array,received:i.parsedType}),qe;if(i.data.length<this._def.items.length)return Me(i,{code:le.too_small,minimum:this._def.items.length,inclusive:!0,exact:!1,type:"array"}),qe;!this._def.rest&&i.data.length>this._def.items.length&&(Me(i,{code:le.too_big,maximum:this._def.items.length,inclusive:!0,exact:!1,type:"array"}),t.dirty());const a=[...i.data].map((r,o)=>{const c=this._def.items[o]||this._def.rest;return c?c._parse(new bi(i,r,i.path,o)):null}).filter(r=>!!r);return i.common.async?Promise.all(a).then(r=>An.mergeArray(t,r)):An.mergeArray(t,a)}get items(){return this._def.items}rest(e){return new Rs({...this._def,rest:e})}}Rs.create=(n,e)=>{if(!Array.isArray(n))throw new Error("You must pass an array of schemas to z.tuple([ ... ])");return new Rs({items:n,typeName:Ye.ZodTuple,rest:null,...nt(e)})};class Ro extends ut{get keySchema(){return this._def.keyType}get valueSchema(){return this._def.valueType}_parse(e){const{status:t,ctx:i}=this._processInputParams(e);if(i.parsedType!==Re.object)return Me(i,{code:le.invalid_type,expected:Re.object,received:i.parsedType}),qe;const s=[],a=this._def.keyType,r=this._def.valueType;for(const o in i.data)s.push({key:a._parse(new bi(i,o,i.path,o)),value:r._parse(new bi(i,i.data[o],i.path,o)),alwaysSet:o in i.data});return i.common.async?An.mergeObjectAsync(t,s):An.mergeObjectSync(t,s)}get element(){return this._def.valueType}static create(e,t,i){return t instanceof ut?new Ro({keyType:e,valueType:t,typeName:Ye.ZodRecord,...nt(i)}):new Ro({keyType:Fi.create(),valueType:e,typeName:Ye.ZodRecord,...nt(t)})}}class kf extends ut{get keySchema(){return this._def.keyType}get valueSchema(){return this._def.valueType}_parse(e){const{status:t,ctx:i}=this._processInputParams(e);if(i.parsedType!==Re.map)return Me(i,{code:le.invalid_type,expected:Re.map,received:i.parsedType}),qe;const s=this._def.keyType,a=this._def.valueType,r=[...i.data.entries()].map(([o,c],l)=>({key:s._parse(new bi(i,o,i.path,[l,"key"])),value:a._parse(new bi(i,c,i.path,[l,"value"]))}));if(i.common.async){const o=new Map;return Promise.resolve().then(async()=>{for(const c of r){const l=await c.key,d=await c.value;if(l.status==="aborted"||d.status==="aborted")return qe;(l.status==="dirty"||d.status==="dirty")&&t.dirty(),o.set(l.value,d.value)}return{status:t.value,value:o}})}else{const o=new Map;for(const c of r){const l=c.key,d=c.value;if(l.status==="aborted"||d.status==="aborted")return qe;(l.status==="dirty"||d.status==="dirty")&&t.dirty(),o.set(l.value,d.value)}return{status:t.value,value:o}}}}kf.create=(n,e,t)=>new kf({valueType:e,keyType:n,typeName:Ye.ZodMap,...nt(t)});class tr extends ut{_parse(e){const{status:t,ctx:i}=this._processInputParams(e);if(i.parsedType!==Re.set)return Me(i,{code:le.invalid_type,expected:Re.set,received:i.parsedType}),qe;const s=this._def;s.minSize!==null&&i.data.size<s.minSize.value&&(Me(i,{code:le.too_small,minimum:s.minSize.value,type:"set",inclusive:!0,exact:!1,message:s.minSize.message}),t.dirty()),s.maxSize!==null&&i.data.size>s.maxSize.value&&(Me(i,{code:le.too_big,maximum:s.maxSize.value,type:"set",inclusive:!0,exact:!1,message:s.maxSize.message}),t.dirty());const a=this._def.valueType;function r(c){const l=new Set;for(const d of c){if(d.status==="aborted")return qe;d.status==="dirty"&&t.dirty(),l.add(d.value)}return{status:t.value,value:l}}const o=[...i.data.values()].map((c,l)=>a._parse(new bi(i,c,i.path,l)));return i.common.async?Promise.all(o).then(c=>r(c)):r(o)}min(e,t){return new tr({...this._def,minSize:{value:e,message:Ue.toString(t)}})}max(e,t){return new tr({...this._def,maxSize:{value:e,message:Ue.toString(t)}})}size(e,t){return this.min(e,t).max(e,t)}nonempty(e){return this.min(1,e)}}tr.create=(n,e)=>new tr({valueType:n,minSize:null,maxSize:null,typeName:Ye.ZodSet,...nt(e)});class Ql extends ut{get schema(){return this._def.getter()}_parse(e){const{ctx:t}=this._processInputParams(e);return this._def.getter()._parse({data:t.data,path:t.path,parent:t})}}Ql.create=(n,e)=>new Ql({getter:n,typeName:Ye.ZodLazy,...nt(e)});class Po extends ut{_parse(e){if(e.data!==this._def.value){const t=this._getOrReturnCtx(e);return Me(t,{received:t.data,code:le.invalid_literal,expected:this._def.value}),qe}return{status:"valid",value:e.data}}get value(){return this._def.value}}Po.create=(n,e)=>new Po({value:n,typeName:Ye.ZodLiteral,...nt(e)});function hp(n,e){return new Ps({values:n,typeName:Ye.ZodEnum,...nt(e)})}class Ps extends ut{_parse(e){if(typeof e.data!="string"){const t=this._getOrReturnCtx(e),i=this._def.values;return Me(t,{expected:gt.joinValues(i),received:t.parsedType,code:le.invalid_type}),qe}if(this._cache||(this._cache=new Set(this._def.values)),!this._cache.has(e.data)){const t=this._getOrReturnCtx(e),i=this._def.values;return Me(t,{received:t.data,code:le.invalid_enum_value,options:i}),qe}return Yn(e.data)}get options(){return this._def.values}get enum(){const e={};for(const t of this._def.values)e[t]=t;return e}get Values(){const e={};for(const t of this._def.values)e[t]=t;return e}get Enum(){const e={};for(const t of this._def.values)e[t]=t;return e}extract(e,t=this._def){return Ps.create(e,{...this._def,...t})}exclude(e,t=this._def){return Ps.create(this.options.filter(i=>!e.includes(i)),{...this._def,...t})}}Ps.create=hp;class jl extends ut{_parse(e){const t=gt.getValidEnumValues(this._def.values),i=this._getOrReturnCtx(e);if(i.parsedType!==Re.string&&i.parsedType!==Re.number){const s=gt.objectValues(t);return Me(i,{expected:gt.joinValues(s),received:i.parsedType,code:le.invalid_type}),qe}if(this._cache||(this._cache=new Set(gt.getValidEnumValues(this._def.values))),!this._cache.has(e.data)){const s=gt.objectValues(t);return Me(i,{received:i.data,code:le.invalid_enum_value,options:s}),qe}return Yn(e.data)}get enum(){return this._def.values}}jl.create=(n,e)=>new jl({values:n,typeName:Ye.ZodNativeEnum,...nt(e)});class Co extends ut{unwrap(){return this._def.type}_parse(e){const{ctx:t}=this._processInputParams(e);if(t.parsedType!==Re.promise&&t.common.async===!1)return Me(t,{code:le.invalid_type,expected:Re.promise,received:t.parsedType}),qe;const i=t.parsedType===Re.promise?t.data:Promise.resolve(t.data);return Yn(i.then(s=>this._def.type.parseAsync(s,{path:t.path,errorMap:t.common.contextualErrorMap})))}}Co.create=(n,e)=>new Co({type:n,typeName:Ye.ZodPromise,...nt(e)});class Cs extends ut{innerType(){return this._def.schema}sourceType(){return this._def.schema._def.typeName===Ye.ZodEffects?this._def.schema.sourceType():this._def.schema}_parse(e){const{status:t,ctx:i}=this._processInputParams(e),s=this._def.effect||null,a={addIssue:r=>{Me(i,r),r.fatal?t.abort():t.dirty()},get path(){return i.path}};if(a.addIssue=a.addIssue.bind(a),s.type==="preprocess"){const r=s.transform(i.data,a);if(i.common.async)return Promise.resolve(r).then(async o=>{if(t.value==="aborted")return qe;const c=await this._def.schema._parseAsync({data:o,path:i.path,parent:i});return c.status==="aborted"?qe:c.status==="dirty"||t.value==="dirty"?Ba(c.value):c});{if(t.value==="aborted")return qe;const o=this._def.schema._parseSync({data:r,path:i.path,parent:i});return o.status==="aborted"?qe:o.status==="dirty"||t.value==="dirty"?Ba(o.value):o}}if(s.type==="refinement"){const r=o=>{const c=s.refinement(o,a);if(i.common.async)return Promise.resolve(c);if(c instanceof Promise)throw new Error("Async refinement encountered during synchronous parse operation. Use .parseAsync instead.");return o};if(i.common.async===!1){const o=this._def.schema._parseSync({data:i.data,path:i.path,parent:i});return o.status==="aborted"?qe:(o.status==="dirty"&&t.dirty(),r(o.value),{status:t.value,value:o.value})}else return this._def.schema._parseAsync({data:i.data,path:i.path,parent:i}).then(o=>o.status==="aborted"?qe:(o.status==="dirty"&&t.dirty(),r(o.value).then(()=>({status:t.value,value:o.value}))))}if(s.type==="transform")if(i.common.async===!1){const r=this._def.schema._parseSync({data:i.data,path:i.path,parent:i});if(!pa(r))return qe;const o=s.transform(r.value,a);if(o instanceof Promise)throw new Error("Asynchronous transform encountered during synchronous parse operation. Use .parseAsync instead.");return{status:t.value,value:o}}else return this._def.schema._parseAsync({data:i.data,path:i.path,parent:i}).then(r=>pa(r)?Promise.resolve(s.transform(r.value,a)).then(o=>({status:t.value,value:o})):qe);gt.assertNever(s)}}Cs.create=(n,e,t)=>new Cs({schema:n,typeName:Ye.ZodEffects,effect:e,...nt(t)});Cs.createWithPreprocess=(n,e,t)=>new Cs({schema:e,effect:{type:"preprocess",transform:n},typeName:Ye.ZodEffects,...nt(t)});class Vi extends ut{_parse(e){return this._getType(e)===Re.undefined?Yn(void 0):this._def.innerType._parse(e)}unwrap(){return this._def.innerType}}Vi.create=(n,e)=>new Vi({innerType:n,typeName:Ye.ZodOptional,...nt(e)});class Is extends ut{_parse(e){return this._getType(e)===Re.null?Yn(null):this._def.innerType._parse(e)}unwrap(){return this._def.innerType}}Is.create=(n,e)=>new Is({innerType:n,typeName:Ye.ZodNullable,...nt(e)});class Io extends ut{_parse(e){const{ctx:t}=this._processInputParams(e);let i=t.data;return t.parsedType===Re.undefined&&(i=this._def.defaultValue()),this._def.innerType._parse({data:i,path:t.path,parent:t})}removeDefault(){return this._def.innerType}}Io.create=(n,e)=>new Io({innerType:n,typeName:Ye.ZodDefault,defaultValue:typeof e.default=="function"?e.default:()=>e.default,...nt(e)});class ko extends ut{_parse(e){const{ctx:t}=this._processInputParams(e),i={...t,common:{...t.common,issues:[]}},s=this._def.innerType._parse({data:i.data,path:i.path,parent:{...i}});return bo(s)?s.then(a=>({status:"valid",value:a.status==="valid"?a.value:this._def.catchValue({get error(){return new Xi(i.common.issues)},input:i.data})})):{status:"valid",value:s.status==="valid"?s.value:this._def.catchValue({get error(){return new Xi(i.common.issues)},input:i.data})}}removeCatch(){return this._def.innerType}}ko.create=(n,e)=>new ko({innerType:n,typeName:Ye.ZodCatch,catchValue:typeof e.catch=="function"?e.catch:()=>e.catch,...nt(e)});class Lf extends ut{_parse(e){if(this._getType(e)!==Re.nan){const i=this._getOrReturnCtx(e);return Me(i,{code:le.invalid_type,expected:Re.nan,received:i.parsedType}),qe}return{status:"valid",value:e.data}}}Lf.create=n=>new Lf({typeName:Ye.ZodNaN,...nt(n)});class pp extends ut{_parse(e){const{ctx:t}=this._processInputParams(e),i=t.data;return this._def.type._parse({data:i,path:t.path,parent:t})}unwrap(){return this._def.type}}class Nd extends ut{_parse(e){const{status:t,ctx:i}=this._processInputParams(e);if(i.common.async)return(async()=>{const a=await this._def.in._parseAsync({data:i.data,path:i.path,parent:i});return a.status==="aborted"?qe:a.status==="dirty"?(t.dirty(),Ba(a.value)):this._def.out._parseAsync({data:a.value,path:i.path,parent:i})})();{const s=this._def.in._parseSync({data:i.data,path:i.path,parent:i});return s.status==="aborted"?qe:s.status==="dirty"?(t.dirty(),{status:"dirty",value:s.value}):this._def.out._parseSync({data:s.value,path:i.path,parent:i})}}static create(e,t){return new Nd({in:e,out:t,typeName:Ye.ZodPipeline})}}class Lo extends ut{_parse(e){const t=this._def.innerType._parse(e),i=s=>(pa(s)&&(s.value=Object.freeze(s.value)),s);return bo(t)?t.then(s=>i(s)):i(t)}unwrap(){return this._def.innerType}}Lo.create=(n,e)=>new Lo({innerType:n,typeName:Ye.ZodReadonly,...nt(e)});var Ye;(function(n){n.ZodString="ZodString",n.ZodNumber="ZodNumber",n.ZodNaN="ZodNaN",n.ZodBigInt="ZodBigInt",n.ZodBoolean="ZodBoolean",n.ZodDate="ZodDate",n.ZodSymbol="ZodSymbol",n.ZodUndefined="ZodUndefined",n.ZodNull="ZodNull",n.ZodAny="ZodAny",n.ZodUnknown="ZodUnknown",n.ZodNever="ZodNever",n.ZodVoid="ZodVoid",n.ZodArray="ZodArray",n.ZodObject="ZodObject",n.ZodUnion="ZodUnion",n.ZodDiscriminatedUnion="ZodDiscriminatedUnion",n.ZodIntersection="ZodIntersection",n.ZodTuple="ZodTuple",n.ZodRecord="ZodRecord",n.ZodMap="ZodMap",n.ZodSet="ZodSet",n.ZodFunction="ZodFunction",n.ZodLazy="ZodLazy",n.ZodLiteral="ZodLiteral",n.ZodEnum="ZodEnum",n.ZodEffects="ZodEffects",n.ZodNativeEnum="ZodNativeEnum",n.ZodOptional="ZodOptional",n.ZodNullable="ZodNullable",n.ZodDefault="ZodDefault",n.ZodCatch="ZodCatch",n.ZodPromise="ZodPromise",n.ZodBranded="ZodBranded",n.ZodPipeline="ZodPipeline",n.ZodReadonly="ZodReadonly"})(Ye||(Ye={}));const Ct=Fi.create,ys=ma.create,Wr=Xl.create,tS=Kl.create;ds.create;const nS=xi.create,at=Jt.create,iS=To.create,sS=Dd.create;Ao.create;Rs.create;const aS=Ro.create,Ut=Po.create,ai=Ps.create;Co.create;Vi.create;Is.create;const Df=ai(["bakery_main","qixia_street","forest_stream"]),rS=ai(["down","up","left","right"]),Nf=ai(["campfire","claypot","copperpot","wok","noodle","grill","fryer","oven"]),oS=ai(["board","mill","jar","slicer","oilpot"]),cS=ai(["cut_chunk","cut_slice","cut_shred","cut_mince","mill","marinate","slice_roll","render_oil","simmer_broth"]),lS=at({cut:ai(["chunk","slice","shred","mince"]).optional(),marinated:Wr().optional(),milled:Wr().optional(),oilBase:Wr().optional(),brothBase:Wr().optional()}).optional(),en=ys().int().safe().nonnegative().max(1e9);sS("t",[at({t:Ut("hello"),seq:en,d:at({token:Ct().max(128).optional(),invite:Ct().max(64).optional(),nickname:Ct().min(1).max(16).optional(),clientVersion:Ct().max(24).default("0.1.0")})}),at({t:Ut("move"),seq:en,d:at({x:ys().finite(),y:ys().finite(),dir:rS,yaw:ys().finite().optional(),viewMode:ai(["1p","3p"]).optional(),anim:ai(["idle","walk","work"]).default("idle")})}),at({t:Ut("zone.enter"),seq:en,d:at({zoneId:Df,fromZone:Df.optional(),portalId:Ct().min(1).max(64).optional()})}),at({t:Ut("tray.interact"),seq:en,d:at({trayId:Ct().min(1).max(64),mode:ai(["put","take"]),putKind:ai(["sort","dish"]).optional(),dishStackKey:Ct().min(1).max(160).optional()})}),at({t:Ut("act"),seq:en,d:at({target:Ct().min(1).max(64),action:Ct().min(1).max(40),extra:aS(tS()).optional()})}),at({t:Ut("prep.submit"),seq:en,d:at({stationId:oS,op:cS,itemId:Ct().min(1).max(64),stackKey:Ct().min(1).max(160).optional()})}),at({t:Ut("cook.submit"),seq:en,d:at({stationId:Nf,items:nS(at({id:Ct().min(1).max(64),stars:iS([Ut(1),Ut(2),Ut(3),Ut(4)]),prep:lS})).min(1).max(5),baseId:Ct().min(1).max(64).optional(),garnishId:Ct().min(1).max(64).optional()})}),at({t:Ut("cook.claim"),seq:en,d:at({stationId:Nf})}),at({t:Ut("fish.cast"),seq:en,d:at({spotId:Ct().min(1).max(64)})}),at({t:Ut("fish.catch"),seq:en,d:at({spotId:Ct().min(1).max(64),castId:Ct().min(1).max(40).optional(),ringDelta:ys().finite().min(0).max(100)})}),at({t:Ut("forage.pick"),seq:en,d:at({propId:Ct().min(1).max(64)})}),at({t:Ut("shop.buy"),seq:en,d:at({itemId:Ct().min(1).max(64),count:ys().int().min(1).max(20).default(1)})}),at({t:Ut("item.eat"),seq:en,d:at({stackKey:Ct().min(1).max(160)})}),at({t:Ut("flea.sell"),seq:en,d:at({stallId:Ct().min(1).max(64),stackKey:Ct().min(1).max(160)})}),at({t:Ut("gourmet.deliver"),seq:en,d:at({stackKey:Ct().min(1).max(160)})}),at({t:Ut("npc.talk"),seq:en,d:at({npcId:Ct().min(1).max(64)})}),at({t:Ut("npc.gift"),seq:en,d:at({npcId:Ct().min(1).max(64),itemId:Ct().min(1).max(64)})}),at({t:Ut("shop.toggle"),seq:en,d:at({mode:ai(["closed","open","managed"])})}),at({t:Ut("ping"),seq:en,d:at({ts:ys().finite()})})]);function dS(n){const e=Math.max(0,Math.min(1,n));return e*e*(3-2*e)}class uS{camera;heldAnchor;mode="1p";yaw=-Math.PI*.18;pitch=-.22;thirdPersonDist=3.55;blend=0;transitionFrom=0;transitionProgress=1;transitionDuration=.35;bobTime=0;constructor(e){this.camera=new Zn(70,e,.1,120),this.heldAnchor=new Oe,this.heldAnchor.position.set(.38,-.25,-.68),this.heldAnchor.rotation.set(.24,-.45,.08),this.camera.add(this.heldAnchor)}getBlend(){return this.blend}toggleMode(){return this.setMode(this.mode==="1p"?"3p":"1p"),this.mode}setMode(e){this.mode!==e&&(this.mode=e,this.transitionFrom=this.blend,this.transitionProgress=0,e==="1p"&&(this.pitch=Math.max(-.55,Math.min(.45,this.pitch))))}rotate(e,t){this.yaw+=e;const i=this.mode==="1p"?-.95:-.82,s=this.mode==="1p"?.65:-.18;this.pitch=Math.max(i,Math.min(s,this.pitch+t))}zoom(e){this.thirdPersonDist=Math.max(3,Math.min(7.2,this.thirdPersonDist+e))}getForwardXZ(){return{fx:Math.sin(this.yaw),fz:-Math.cos(this.yaw)}}update(e,t,i,s,a,r=!0){const o=this.mode==="1p"?0:1;if(this.transitionProgress<1){this.transitionProgress=Math.min(1,this.transitionProgress+e/this.transitionDuration);const v=dS(this.transitionProgress);this.blend=this.transitionFrom+(o-this.transitionFrom)*v}else this.blend=o;const{fx:c,fz:l}=this.getForwardXZ(),d=new O(t,1.52,i),f=new O(t+c*Math.cos(this.pitch)*4,1.52+Math.sin(this.pitch)*4,i+l*Math.cos(this.pitch)*4),u=Math.max(.32,Math.min(.72,-this.pitch+.18)),h=this.thirdPersonDist;let _=h;for(let v=.8;v<=h;v+=.25){const b=t-c*v*Math.cos(u),w=i-l*v*Math.cos(u);if(!(r&&Math.abs(w-13.15)<.7&&b>=8&&b<=22)&&s(Math.floor(b+.5),Math.floor(w+.5))){_=Math.max(1.6,v-.35);break}}const y=new O(t-c*_*Math.cos(u),1.05+_*Math.sin(u),i-l*_*Math.cos(u)),m=new O(t+c*1.15,.96,i+l*1.15);this.camera.position.lerpVectors(d,y,this.blend);const p=new O().lerpVectors(f,m,this.blend);this.camera.lookAt(p),a.visible=this.blend>.14,this.heldAnchor.visible=this.blend<.35,this.bobTime+=e,this.heldAnchor.position.y=-.25+Math.sin(this.bobTime*2.2)*.008,this.heldAnchor.rotation.z=.08+Math.sin(this.bobTime*1.4)*.02}resize(e){this.camera.aspect=e,this.camera.updateProjectionMatrix()}}const Uf=[{dx:0,dy:1,dir:"down"},{dx:0,dy:-1,dir:"up"},{dx:-1,dy:0,dir:"left"},{dx:1,dy:0,dir:"right"}];function fS(n,e,t,i,s,a=400){const r=Math.max(0,Math.min(n-1,Math.round(i.x))),o=Math.max(0,Math.min(e-1,Math.round(i.y))),c=Math.max(0,Math.min(n-1,Math.round(s.x))),l=Math.max(0,Math.min(e-1,Math.round(s.y)));let d=[];if(t(c,l))d=[{x:c,y:l}];else{for(const p of Uf){const v=c+p.dx,b=l+p.dy;v>=0&&b>=0&&v<n&&b<e&&t(v,b)&&d.push({x:v,y:b})}d.sort((p,v)=>Math.hypot(p.x-r,p.y-o)-Math.hypot(v.x-r,v.y-o))}if(d.length===0)return[];const f=new Set(d.map(p=>`${p.x},${p.y}`)),u=`${r},${o}`;if(f.has(u))return[];const h=[{x:r,y:o}],_=new Set([u]),y=new Map;let m=0;for(;h.length>0&&m<a;){m+=1;const p=h.shift(),v=`${p.x},${p.y}`;if(f.has(v)){const b=[];let w=v;for(;w&&w!==u;){const[P,S]=w.split(",").map(Number);b.push({x:P??0,y:S??0}),w=y.get(w)}return b.reverse(),b}for(const b of Uf){const w=p.x+b.dx,P=p.y+b.dy;if(w<0||P<0||w>=n||P>=e||!t(w,P))continue;const S=`${w},${P}`;_.has(S)||(_.add(S),y.set(S,v),h.push({x:w,y:P}))}}return[]}const mp="nongfu_mp_last_url",gp="nongfu_mp_last_nick",Of="ws://127.0.0.1:8080/ws",hS={tauri:"桌面客户端 (Tauri)","capacitor-android":"安卓客户端 (Capacitor)","capacitor-ios":"iOS 客户端 (Capacitor)","pwa-standalone":"全屏桌面应用 (PWA)",browser:"浏览器网页版"},pS={windows:"Windows",android:"Android",ios:"iPhone / iPadOS",macos:"macOS",linux:"Linux"};let ra=null,Ff=!1;function mS(){if(typeof window>"u")return{userAgent:"",platform:"",maxTouchPoints:0,isTauri:!1,capacitorPlatform:null,displayModeStandalone:!1,navigatorStandalone:!1,coarsePointer:!1};const n=window,e=typeof navigator<"u"?navigator:void 0,t=window.location?.hostname??"",i=window.location?.protocol??"",s=!!(n.__TAURI_INTERNALS__||n.__TAURI__||t==="tauri.localhost");let a=null;const r=n.Capacitor;if(r&&typeof r.getPlatform=="function"){const d=r.getPlatform();(typeof r.isNativePlatform=="function"?r.isNativePlatform():d==="android"||d==="ios")&&(d==="android"||d==="ios")&&(a=d)}else i==="capacitor:"&&(a="ios");const o=typeof window.matchMedia=="function"?window.matchMedia("(display-mode: standalone)").matches:!1,c=!!e?.standalone,l=typeof window.matchMedia=="function"?window.matchMedia("(pointer: coarse)").matches:!1;return{userAgent:e?.userAgent??"",platform:e?.platform??"",maxTouchPoints:e?.maxTouchPoints??0,isTauri:s,capacitorPlatform:a,displayModeStandalone:o,navigatorStandalone:c,coarsePointer:l}}function qo(n){const e=mS(),t=e.userAgent,i=e.platform,s=e.capacitorPlatform?e.capacitorPlatform.toLowerCase():null;let a="linux";s==="android"||/android/i.test(t)?a="android":s==="ios"||/iphone|ipad|ipod/i.test(t)||i==="MacIntel"&&e.maxTouchPoints>1?a="ios":/win/i.test(i)||/windows/i.test(t)?a="windows":(/mac/i.test(i)||/macintosh|mac os x/i.test(t))&&(a="macos");let r="browser";e.isTauri?r="tauri":s==="android"?r="capacitor-android":s==="ios"?r="capacitor-ios":(e.displayModeStandalone||e.navigatorStandalone)&&(r="pwa-standalone");const o=r==="tauri"||r==="capacitor-android"||r==="capacitor-ios",c=o||r==="pwa-standalone",l=a==="android"||a==="ios",d=e.coarsePointer||e.maxTouchPoints>0||l;return{shell:r,os:a,isTouch:d,isNativeShell:o,isStandalone:c,isMobileOS:l,shellLabel:hS[r],osLabel:pS[a]}}function Wi(n){if(!n)return null;const e=n.trim();if(!e||/^wss?:\/\/(?:[/?#]|$)/i.test(e))return null;try{const t=new URL(e);return t.protocol!=="ws:"&&t.protocol!=="wss:"||!t.hostname||t.username||t.password?null:t.toString()}catch{return null}}function gS(n){const e=Wi(n.currentUrl);if(e)return e;const t=Wi(n.savedUrl);if(t)return t;const i=Wi(n.presetUrl);if(i)return i;const s=n.shell??"browser",a=s==="tauri"||s==="capacitor-android"||s==="capacitor-ios",r=(n.locationProtocol??"").trim().toLowerCase(),o=(n.locationHostname??"").trim().toLowerCase(),c=(n.locationHost??o).trim(),l=(n.locationPort??"").trim();return!a&&o.length>0&&o!=="localhost"&&o!=="127.0.0.1"&&o!=="tauri.localhost"&&!o.endsWith(".github.io")&&(r==="http:"||r==="https:")?l==="5173"||l==="4173"?r==="http:"?`ws://${o.includes(":")&&!o.startsWith("[")?`[${o}]`:o}:8080/ws`:Of:`${r==="https:"?"wss":"ws"}://${c||o}/ws`:Of}function _p(n,e){return(e==="browser"||e==="pwa-standalone")&&n.toLowerCase()==="https:"}function so(n,e,t){if(!_p(e,t))return!1;const i=Wi(n);return!!(i&&i.startsWith("ws://"))}function _S(n,e,t){if(t==="tauri"||t==="capacitor-android"||t==="capacitor-ios")return!1;const i=n.trim().toLowerCase(),s=e.trim().toLowerCase();return i==="https:"||s==="localhost"||s==="127.0.0.1"}function vS(){if(typeof window>"u")return null;try{return Wi(window.localStorage.getItem(mp))}catch{return null}}function yS(n){if(typeof window>"u")return;const e=Wi(n);if(e)try{window.localStorage.setItem(mp,e)}catch{}}function xS(){if(typeof window>"u")return null;try{const n=window.localStorage.getItem(gp)?.trim();return n?n.slice(0,16):null}catch{return null}}function SS(n){if(typeof window>"u")return;const e=n.trim().slice(0,16);if(e)try{window.localStorage.setItem(gp,e)}catch{}}function wS(){return ra!==null}async function MS(){if(!ra)return"unavailable";const n=ra;ra=null;try{return await n.prompt(),(await n.userChoice).outcome==="accepted"?"accepted":"dismissed"}catch{return"unavailable"}}function bS(){if(Ff||typeof window>"u")return;Ff=!0;const n=qo();if(n.isNativeShell)return;window.addEventListener("beforeinstallprompt",s=>{s.preventDefault(),ra=s}),window.addEventListener("appinstalled",()=>{ra=null});const e=window.location?.protocol??"",t=window.location?.hostname??"";if(_S(e,t,n.shell)&&typeof navigator<"u"&&"serviceWorker"in navigator){const s=()=>{navigator.serviceWorker.register("./sw.js",{scope:"./"}).catch(()=>{})};document.readyState==="complete"?s():window.addEventListener("load",s,{once:!0})}}function ES(n){if(n.afkMode)return"afk-view";const e=Math.min(Math.max(0,n.width),Math.max(0,n.height));return n.isMobileOS||n.coarsePointer&&e<=600?n.height>n.width?"mobile-portrait-prompt":"mobile-landscape-play":"desktop-free"}function TS(n){if(!(typeof window>"u")){try{window.NongfuNativeOrientation?.setAfkPortraitAllowed?.(n)}catch{}try{const e=window.screen?.orientation;if(!e)return;n?e.unlock?.():typeof e.lock=="function"&&e.lock("landscape").catch(()=>{})}catch{}}}const ed={campfire:"营火铁锅",claypot:"砂锅汤煲",copperpot:"铜火锅",wok:"大铁炒锅",noodle:"煮面大釜",grill:"果木炭烤架",fryer:"滚油炸锅",oven:"砖石烘焙窑"},AS=new Set(["seasoning_05","seasoning_06","seasoning_11","seasoning_12","seasoning_13","seasoning_14","seasoning_03","seasoning_08","meat_24","grain_08"]),RS=new Set(["seasoning_03","seasoning_05","seasoning_06","seasoning_08","seasoning_11","seasoning_12","seasoning_13","seasoning_14"]),Bf=new Set(["veg_18","veg_19","seasoning_07","veg_21","wild_18"]);function lt(n){return n.replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e])}function Zi(n){const e=Vl(n.prep),t=n.name??di.get(n.itemId)?.name??n.itemId;return`${"★".repeat(n.stars)} ${t}${e?`<span class="m2-badge prep">${lt(e)}</span>`:""}`}function Do(n){const{store:e}=n,t=e.getDishes(),i=e.getIngredients(),s=Math.round(Wl(e.save.vitals)*100),a=t.length===0?'<p style="color:#755843;font-size:12px;">还没有成品菜，去厨房备菜下锅做一道吧</p>':t.map(({key:o,item:c})=>`
            <div class="m2-row">
              <div><strong>${Zi(c)}</strong> <span class="m2-badge">×${c.count}</span></div>
              <div style="display:flex;gap:6px;">
                <button class="paper-btn secondary" data-bag-hold="${lt(o)}" data-bag-name="${lt(c.name??"")}">端手上</button>
                <button class="paper-btn" data-bag-eat="${lt(o)}">吃掉</button>
              </div>
            </div>`).join(""),r=i.map(({key:o,item:c})=>`
      <div class="m2-cell">
        <span class="m2-cell-name">${Zi(c)} <span class="m2-badge">×${c.count}</span></span>
        <button class="paper-btn secondary" data-bag-eat="${lt(o)}" style="padding:3px 8px;font-size:11px;flex-shrink:0;">尝一口</button>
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
     </div>`),document.querySelectorAll("[data-bag-hold]").forEach(o=>{o.addEventListener("click",()=>{const c=o.dataset.bagHold,l=o.dataset.bagName||"成品菜";n.setHeldItem("dish",l,c),n.closeModal(),n.showToast(`已端起「${l}」，走到等菜餐桌按 E 即可上菜`)})}),document.querySelectorAll("[data-bag-eat]").forEach(o=>{o.addEventListener("click",()=>{const c=o.dataset.bagEat;if(n.mp?.isConnected()){n.mp.request("item.eat",{stackKey:c}).then(d=>{d.ok?(n.store.save.vitals.hunger=Math.min(100,n.store.save.vitals.hunger+18),n.store.save.vitals.thirst=Math.min(100,n.store.save.vitals.thirst+10),n.showToast(`吃掉了「${String(d.d.name??"食物")}」，饱腹/口渴已回复`),Do(n)):n.showToast(String(d.d.error??"进食失败"))});return}const l=e.eatItemByKey(c);l.ok&&(n.showToast(`吃掉了「${l.name}」，饱腹/口渴已回复`),Do(n))})})}function vp(n,e){const t=Fl.find(c=>c.id===e)??Fl[0],i=Hl[e]??Hl.board,s=n.store.getIngredients();let a=s[0]?.key??"",r=i[0].op;const o=()=>{const c=s.map(({key:f,item:u})=>`<button class="paper-btn secondary ${a===f?"active":""}" data-prep-item="${lt(f)}">${Zi(u)} ×${u.count}</button>`).join(""),l=i.map(f=>`<button class="paper-btn secondary ${r===f.op?"active":""}" data-prep-op="${f.op}">${lt(f.label)}</button>`).join(""),d=i.find(f=>f.op===r)??i[0];n.openModal(`🔪 ${t.name}`,`<p style="color:#755843;font-size:12px;">${lt(t.desc)}（每次消耗 1 份原料，产出带工序标记的半成品）</p>
       <div class="m2-section">
         <div class="m2-section-title">① 选食材</div>
         <div class="chip-grid">${c||'<span style="color:#755843;">没有食材了</span>'}</div>
       </div>
       <div class="m2-section">
         <div class="m2-section-title">② 选工序</div>
         <div class="chip-grid">${l}</div>
         <p style="margin-top:6px;font-size:12px;color:#2f695e;">${lt(d.hint)}</p>
       </div>
       <div style="margin-top:12px;display:flex;justify-content:flex-end;">
         <button class="paper-btn mint" id="confirmPrepBtn" ${a?"":"disabled"}>开始备菜</button>
       </div>`),document.querySelectorAll("[data-prep-item]").forEach(f=>{f.addEventListener("click",()=>{a=f.dataset.prepItem,o()})}),document.querySelectorAll("[data-prep-op]").forEach(f=>{f.addEventListener("click",()=>{r=f.dataset.prepOp,o()})}),document.getElementById("confirmPrepBtn")?.addEventListener("click",()=>{if(n.mp?.isConnected()){const h=s.find(_=>_.key===a);if(!h)return;n.mp.request("prep.submit",{stationId:e,op:r,itemId:h.item.itemId,stackKey:a}).then(_=>{if(!_.ok){n.showToast(String(_.d.error??"备菜失败"));return}const y=_.d.output;n.showToast(`备菜完成：「${y?.name??h.item.name??"食材"}」已标记为【${Vl(y?.prep)}】`),n.closeModal()});return}const f=n.store.runPrep(e,r,a);if(!f.ok){n.showToast(f.error??"备菜失败");return}const u=Vl(f.output?.prep);n.showToast(`备菜完成：「${f.output?.name}」已标记为【${u}】`),n.closeModal()})};o()}function yp(n,e,t=Date.now()){const{store:i}=n,s=i.save.stoves[e],a=ed[e]??e;if(s.status==="cooking"&&s.result){const y=Math.max(1e3,(s.durationSec??4)*1e3),m=Math.max(1,Math.ceil(((s.finishAtMs??t)-t)/1e3)),p=Math.min(100,Math.max(4,Math.round((t-(s.startedAtMs??t))/y*100)));n.openModal(`🍲 ${a} · 烹调中`,`<div class="m2-card">
         <strong>${lt(s.result.name)}</strong>
         <span class="m2-badge cooking">剩余约 ${m} 秒</span>
         <div class="m2-progress"><i style="width:${p}%"></i></div>
         <p style="margin-top:8px;font-size:12px;color:#755843;">无需盯火候条，你可以直接关弹窗去种菜或整理托盘，熟了会自动保温冒热气，永不糊锅。</p>
       </div>`);return}if(s.status==="ready"&&s.result){const y=s.result;n.openModal(`✨ ${a} · 已保温出锅`,`<div class="m2-card">
         <div style="font-size:15px;font-weight:800;">${lt(y.name)} <span class="m2-badge ready">${"★".repeat(y.stars)}</span></div>
         <p style="margin-top:4px;font-size:12px;color:#755843;">基础价 ${y.basePrice} 金币 · 已自动保温</p>
         <ul style="margin:6px 0 0 18px;font-size:12px;">
           ${y.breakdown.notes.map(p=>`<li>${lt(p)}</li>`).join("")}
         </ul>
         <div style="margin-top:12px;display:flex;gap:8px;flex-wrap:wrap;">
           <button class="paper-btn mint" id="claimDishBtn">取出并端在手上</button>
           <button class="paper-btn secondary" id="claimDishToBagBtn">收入背包</button>
         </div>
       </div>`);const m=p=>{n.mp.request("cook.claim",{stationId:e}).then(v=>{if(!v.ok){n.showToast(String(v.d.error??"取菜失败"));return}const b=v.d.dish;b&&(p?(n.setHeldItem("dish",b.name,li(b)),n.showToast(`端起了「${"★".repeat(b.stars)} ${b.name}」，去餐桌或跳蚤货架用吧`)):n.showToast(`已将「${b.name}」收入背包`)),n.closeModal()})};document.getElementById("claimDishBtn")?.addEventListener("click",()=>{if(n.mp?.isConnected()){m(!0);return}const p=i.claimStove(e);p.ok&&p.dish&&(n.setHeldItem("dish",p.dish.name,li(p.dish)),n.showToast(`端起了「${"★".repeat(p.dish.stars)} ${p.dish.name}」，去餐桌按 E 上菜`)),n.closeModal()}),document.getElementById("claimDishToBagBtn")?.addEventListener("click",()=>{if(n.mp?.isConnected()){m(!1);return}const p=i.claimStove(e);p.ok&&p.dish&&n.showToast(`已将「${p.dish.name}」收入背包`),n.closeModal()});return}const r=i.getIngredients(),o=r.filter(({item:y})=>AS.has(y.itemId)),c=r.filter(({item:y})=>Bf.has(y.itemId)),l=ha.filter(y=>y.station===e).slice(0,4),d=i.save.memories.filter(y=>y.stationId===e),f=new Set;let u="",h="";const _=()=>{const y=r.filter(({key:S})=>f.has(S)).map(({item:S})=>({id:S.itemId,stars:S.stars,prep:S.prep})),m=o.find(S=>S.key===u)?.item,p=c.find(S=>S.key===h)?.item,v=y.length>0?cp({station:e,items:y,baseId:m?.itemId,garnishId:p?.itemId}):null,b=d.length===0?"":`<div class="m2-section">
             <div class="m2-section-title">📒 本锅记忆谱（一键按原工序复刻）</div>
             <div class="chip-grid">
               ${d.map(S=>`<button class="paper-btn secondary" data-mem-id="${lt(S.id)}">${lt(S.name)} ${"★".repeat(S.stars)}</button>`).join("")}
             </div>
           </div>`,w=l.map(S=>`<span class="m2-badge" style="margin-left:0;">${lt(S.name)}：${lt(S.needZh)}</span>`).join(""),P=v?[v.breakdown.ingredientScore>0,v.breakdown.prepScore>0,v.breakdown.stationAndBaseScore>0,v.breakdown.garnishOrDuoScore>0]:[];n.openModal(`🍳 ${a}（无火候条 · 永不糊锅）`,`${b}
       <div class="m2-section" style="margin-top:${d.length?"10px":"0"};">
         <div class="m2-section-title">✨ 推荐菜谱速查</div>
         <div class="m2-recipe-hints">${w}</div>
       </div>
       <div class="m2-section">
         <div class="m2-section-title">① 主辅料（点选 1–5 样）</div>
         <div class="chip-grid">
           ${r.filter(({item:S})=>!Bf.has(S.itemId)&&!RS.has(S.itemId)).map(({key:S,item:g})=>`<button class="paper-btn secondary ${f.has(S)?"active":""}" data-cook-ing="${lt(S)}">${Zi(g)} ×${g.count}</button>`).join("")}
         </div>
       </div>
       <div class="m2-section">
         <div class="m2-section-title">② 底油 / 高汤 / 酱底（可选，契合厨具 +1 星）</div>
         <div class="chip-grid">
           <button class="paper-btn secondary ${u===""?"active":""}" data-cook-base="">不放</button>
           ${o.map(({key:S,item:g})=>`<button class="paper-btn secondary ${u===S?"active":""}" data-cook-base="${lt(S)}">${Zi(g)} ×${g.count}</button>`).join("")}
         </div>
       </div>
       <div class="m2-section">
         <div class="m2-section-title">③ 点睛小料（可选，提香 +1 星）</div>
         <div class="chip-grid">
           <button class="paper-btn secondary ${h===""?"active":""}" data-cook-garnish="">不撒</button>
           ${c.map(({key:S,item:g})=>`<button class="paper-btn secondary ${h===S?"active":""}" data-cook-garnish="${lt(S)}">${Zi(g)} ×${g.count}</button>`).join("")}
         </div>
       </div>
       <div class="m2-card">
         ${v?`<strong>预期出锅：${lt(v.name)} <span class="m2-badge ready">${"★".repeat(v.stars)}</span></strong>
                <div class="m2-star-grid">
                  ${v.breakdown.notes.map((S,g)=>`<div class="m2-star-cell ${P[g]?"hit":""}">${P[g]?"✓ ":"· "}${lt(S)}</div>`).join("")}
                </div>`:'<span style="font-size:12px;color:#755843;">先选 1–5 样主辅料，这里会实时亮出四维厨艺得分卡片</span>'}
       </div>
       <div class="m2-footer-bar">
         <label style="font-size:12px;color:#755843;">
           <input type="checkbox" id="saveMemoryChk" checked /> 存入本锅记忆谱
         </label>
         <button class="paper-btn mint" id="startCookBtn" ${f.size===0?"disabled":""}>开做（自动保温）</button>
       </div>`),document.querySelectorAll("[data-cook-ing]").forEach(S=>{S.addEventListener("click",()=>{const g=S.dataset.cookIng;f.has(g)?f.delete(g):f.size<5?f.add(g):n.showToast("单锅最多放 5 样食材"),_()})}),document.querySelectorAll("[data-cook-base]").forEach(S=>{S.addEventListener("click",()=>{u=S.dataset.cookBase,_()})}),document.querySelectorAll("[data-cook-garnish]").forEach(S=>{S.addEventListener("click",()=>{h=S.dataset.cookGarnish,_()})}),document.querySelectorAll("[data-mem-id]").forEach(S=>{S.addEventListener("click",()=>{if(n.mp?.isConnected()){n.showToast("联机模式下请手动选料提交服务端校验");return}const g=d.find(R=>R.id===S.dataset.memId);if(!g)return;const T=i.cookFromMemory(g,Date.now());if(!T.ok){n.showToast(T.error??"复刻失败");return}n.showToast(`按记忆谱开做「${g.name}」，熟了自动保温`),n.closeModal()})}),document.getElementById("startCookBtn")?.addEventListener("click",()=>{if(n.mp?.isConnected()){const T=Array.from(f).map(k=>r.find(L=>L.key===k)?.item).filter(k=>!!k).map(k=>({id:k.itemId,stars:k.stars,prep:k.prep})),R=u?r.find(k=>k.key===u)?.item:void 0,M=h?r.find(k=>k.key===h)?.item:void 0;if(T.length===0){n.showToast("至少选 1 样食材再下锅");return}n.mp.request("cook.submit",{stationId:e,items:T,baseId:R?.itemId,garnishId:M?.itemId}).then(k=>{if(!k.ok){n.showToast(String(k.d.error??"开做失败"));return}const L=k.d.result;n.showToast(`「${L?.name??"料理"}」下锅啦！服务端已锁定火候，熟了自动保温`),n.closeModal()});return}const S=document.getElementById("saveMemoryChk")?.checked,g=i.startCook(e,Array.from(f),u||void 0,h||void 0,Date.now());if(!g.ok){n.showToast(g.error??"开做失败");return}S&&g.memoryCandidate&&i.saveMemory(g.memoryCandidate),n.showToast(`「${g.result?.name}」下锅啦！无需盯火候，熟了自动提醒保温`),n.closeModal()})};_()}function PS(n,e){const t=n.store.tables[e];if(!t||!t.order)return;const i=n.store.getDishes(),s=n.getHeldDishKey(),a=t.order;n.openModal(`🍽 ${e==="table_1"?"1":"2"}号桌 · ${lt(a.guestName)}`,`<div class="m2-card">
       <p>客人想吃：<strong>${lt(a.recipeName)}</strong>（正中点单结算 <strong>×1.5</strong>）</p>
       <p style="margin-top:4px;font-size:12px;color:#755843;">${a.guestType==="tourist"?"外地游客 · 小费 ×1.15":"栖霞镇街坊熟客"}</p>
     </div>
     <div class="m2-section">
       <div class="m2-section-title">选择要端上的成品菜</div>
       <div class="m2-card">
         ${i.length===0?'<p style="font-size:12px;color:#755843;">背包里还没有成品菜，先去厨房做一锅吧</p>':i.map(({key:r,item:o})=>`
                   <div class="m2-row">
                     <div>${Zi(o)} <span class="m2-badge">×${o.count}</span>${o.itemId===a.recipeId?'<span class="m2-badge ready">正中点单</span>':""}</div>
                     <button class="paper-btn mint" data-serve-key="${lt(r)}">${s===r?"端上这盘":"上菜"}</button>
                   </div>`).join("")}
       </div>
     </div>`),document.querySelectorAll("[data-serve-key]").forEach(r=>{r.addEventListener("click",()=>{const o=n.store.serveDish(e,r.dataset.serveKey,n.getSeason());if(!o.ok){n.showToast(o.error??"上菜失败");return}n.setHeldItem("none"),n.onWorldSync?.(),n.showToast(`上菜成功！${o.note}，金币 +${o.earnedCoins}，口碑 +${o.repGain}`),n.closeModal()})})}function Ud(n,e=Date.now()){const{store:t}=n,i=t.save.journal,s=lp(i),a=Object.keys(ed).map(r=>{const o=t.save.stoves[r],c=o.status==="ready"?'<span class="m2-badge ready">已保温</span>':o.status==="cooking"?`<span class="m2-badge cooking">${Math.max(1,Math.ceil(((o.finishAtMs??e)-e)/1e3))}s</span>`:'<span class="m2-badge">空闲</span>';return`<div class="m2-cell"><span class="m2-cell-name">${ed[r]}</span>${c}</div>`}).join("");n.openModal("📖 《农夫乐事》手账 · 阶段 1",`<div class="m2-kpi-strip">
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
     </div>`),document.getElementById("resetSaveBtn")?.addEventListener("click",()=>{if(n.mp?.isConnected()){n.showToast("请先断开联机再重置本地单机存档");return}t.resetSave(),n.setHeldItem("none"),n.onWorldSync?.(),n.showToast("已重置本地存档到开店初期状态"),n.closeModal()})}function ur(n){const e=n.currentZone?.()??"bakery_main",t=Ex.map(i=>{const s=aa[i],a=i===e;return`
      <div class="m3-zone-card ${a?"current":""}">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
          <strong>${lt(s.name)}</strong>
          <span class="m2-badge ${a?"ready":""}">${a?"当前所在":s.indoor?"室内+院子":"户外箱庭"}</span>
        </div>
        <div style="font-size:12px;color:#755843;">${lt(s.subtitle)}</div>
        <div style="display:flex;justify-content:flex-end;">
          <button class="paper-btn ${a?"secondary":""}" data-travel-zone="${i}" ${a?"disabled":""}>
            ${a?"就在这里":"立即前往"}
          </button>
        </div>
      </div>`}).join("");n.openModal("🗺 栖霞镇箱庭地图",`<p style="font-size:12px;color:#755843;margin-bottom:10px;">
       按 <code>G</code> 随时打开地图切换三个独立暖阳箱庭场景，也可以直接走到门口/木桥传送牌按 <code>E</code> 过去
     </p>
     <div style="display:grid;gap:8px;">${t}</div>`),document.querySelectorAll("[data-travel-zone]").forEach(i=>{i.addEventListener("click",()=>{const s=i.dataset.travelZone;n.closeModal(),n.enterZone?.(s)})})}function Yo(n){const e=n.mp,t=!!e?.isConnected(),i=n.getRemotePeers?.()??[],s=qo(),a=t?null:n.getMpPrefill?.()??null,r=a?.url||gS({currentUrl:e?.getUrl(),savedUrl:vS(),presetUrl:"wss://34-80-70-191.sslip.io/ws",locationProtocol:window.location.protocol,locationHostname:window.location.hostname,locationHost:window.location.host,locationPort:window.location.port,shell:s.shell}),o=a?.invite??(e?.getInvite()||""),c=e?.getNickname(),l=a?.nickname||(t||e?.getUrl()?c:xS()||c)||"阿熙",d=_p(window.location.protocol,s.shell),f=so(r,window.location.protocol,s.shell),u=a?`<div class="m3-hint-banner">
         已从链接预填联机地址，为防误连陌生服务器，请确认来源可信后再点击「连接小镇服务器」。
       </div>`:"",h=(b,w)=>{b.classList.toggle("danger",w),b.replaceChildren();const P=S=>{const g=document.createElement("code");g.textContent=S,b.appendChild(g)};w?(b.append(document.createTextNode("⚠️ 当前是 HTTPS 网页且目标为明文 ")),P("ws://"),b.append(document.createTextNode("，浏览器会拦截此连接。请改填 ")),P("wss://"),b.append(document.createTextNode(" 服务器地址，或使用本地 HTTP / Windows ")),P(".exe"),b.append(document.createTextNode(" 游玩（正式版安卓 ")),P(".apk"),b.append(document.createTextNode(" 默认同样禁止明文流量，建议优先使用 ")),P("wss://"),b.append(document.createTextNode("）。"))):(b.append(document.createTextNode("HTTPS 网页端与正式版安卓 ")),P(".apk"),b.append(document.createTextNode(" 联机请填 ")),P("wss://"),b.append(document.createTextNode(" 加密地址（单机模式已完整内置无需联网；Windows 桌面版 ")),P(".exe"),b.append(document.createTextNode(" 可同时直连 ")),P("wss://"),b.append(document.createTextNode(" 公网服与 ")),P("ws://"),b.append(document.createTextNode(" 局域网服）。")))},_=d?`<div id="mpMixedBanner" class="m3-hint-banner${f?" danger":""}"></div>`:"",y=t?i.length>0?i.map(b=>`<div class="m2-cell"><span class="m2-cell-name">🧑‍🍳 ${lt(b.nickname)}</span><span class="m2-badge ready">同场景</span></div>`).join(""):'<p style="font-size:12px;color:#755843;">当前场景暂时只有你一人，快叫朋友过来逛主街吧</p>':'<p style="font-size:12px;color:#755843;">连接后可在 3 个场景实时看到好友 3D 形象、头顶昵称与共享原木托盘</p>';n.openModal("🌐 栖霞镇好友联机",`${u}${_}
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
         <input id="mpUrlInput" class="m3-input" type="text" value="${lt(r)}" placeholder="wss://play.example.com/ws" />
       </label>
       <div class="m2-grid-2">
         <label class="m3-field">
           <span>进服邀请码（可选）</span>
           <input id="mpInviteInput" class="m3-input" type="text" value="${lt(o)}" placeholder="留空表示无口令" />
         </label>
         <label class="m3-field">
           <span>你的昵称</span>
           <input id="mpNickInput" class="m3-input" type="text" maxlength="16" value="${lt(l)}" placeholder="阿熙 / 花卷" />
         </label>
       </div>
     </div>
     <div style="display:flex;gap:8px;justify-content:flex-end;margin-bottom:12px;">
       ${t?'<button id="mpDisconnectBtn" class="paper-btn danger" type="button">断开联机</button>':""}
       <button id="mpConnectBtn" class="paper-btn" type="button">${t?"重新连接":"连接小镇服务器"}</button>
     </div>
     <div class="m2-section">
       <div class="m2-section-title">同场景好友列表</div>
       <div class="m2-card">${y}</div>
     </div>`);const m=document.getElementById("mpUrlInput"),p=document.getElementById("mpMixedBanner"),v=()=>{if(!d||!p||!m)return;const b=so(m.value,window.location.protocol,s.shell);h(p,b)};d&&p&&h(p,f),m?.addEventListener("input",v),document.getElementById("mpDisconnectBtn")?.addEventListener("click",()=>{e?.disconnect(),n.showToast("已切回单机模式"),Yo(n)}),document.getElementById("mpConnectBtn")?.addEventListener("click",async()=>{if(!e)return;const b=document.getElementById("mpUrlInput").value,w=Wi(b);if(!w){n.showToast("地址无效：请输入合法的 ws:// 或 wss:// 地址（不能空主机或包含账号密码）");return}if(so(w,window.location.protocol,s.shell)){v(),n.showToast("HTTPS 网页端已拦截明文 ws:// 连接，请改填 wss:// 服务器地址或使用本地 HTTP / 桌面版游玩");return}const P=document.getElementById("mpInviteInput").value,S=document.getElementById("mpNickInput").value,g=document.getElementById("mpConnectBtn");g.disabled=!0,g.textContent="连接中...";const T=await e.connect({url:w,invite:P,nickname:S});T.ok?(yS(w),SS(e.getNickname()),n.clearMpPrefill?.(),n.showToast(`已连上栖霞镇联机服，欢迎「${e.getNickname()}」`),document.getElementById("mpConnectBtn")===g&&n.closeModal()):(n.showToast(`联机失败：${T.error??"请检查地址或邀请码"}`),g.disabled=!1,g.textContent="连接小镇服务器")})}function Od(n,e,t){let i=92,s=!0,a=0,r=performance.now(),o;n.openModal(`🎣 ${t}`,`<p style="font-size:12px;color:#755843;text-align:center;">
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
     </div>`);const c=document.getElementById("fishShrinkRing"),l=document.getElementById("fishGrade"),d=document.getElementById("fishPullBtn"),f=document.getElementById("fishRetryBtn"),u=()=>{s=!1,a&&cancelAnimationFrame(a),a=0};n.onModalCloseCleanup?.(u),n.mp?.isConnected()&&n.mp.request("fish.cast",{spotId:e}).then(y=>{s&&(y.ok?(o=String(y.d.castId??""),r=performance.now()):l&&(l.textContent=String(y.d.error??"暂时无法抛竿")))});const h=y=>{if(s){if(i=vx(Math.max(0,y-r)),c){const m=i*2;c.style.width=`${m}px`,c.style.height=`${m}px`;const p=Math.abs(i-wf);c.style.borderColor=p<7?"#52f078":p<17?"#ffe066":"#ff9f70"}a=requestAnimationFrame(h)}};a=requestAnimationFrame(h);const _=async()=>{if(!s)return;u(),d&&(d.disabled=!0);const y=Math.round(Math.abs(i-wf)*10)/10;let m="";if(n.mp?.isConnected()){const p=await n.mp.request("fish.catch",{spotId:e,castId:o,ringDelta:y});p.ok&&p.d.outcome&&typeof p.d.outcome=="object"?m=String(p.d.outcome.note??"收竿完成"):m=String(p.d.error??"收竿失败，稍后再试")}else{const p=wx(e,y,Date.now());m=p.note,p.ok&&p.item&&(n.store.save.inventory=Ea(n.store.save.inventory,p.item),n.store.markDirty(!0))}l&&(l.textContent=m),n.showToast(m),f&&(f.style.display="inline-flex")};d?.addEventListener("click",()=>{_()}),f?.addEventListener("click",()=>{Od(n,e,t)})}function CS(n,e){if(e==="stall_lu"){n.openModal("🪚 老鲁 · 木匠工坊档",`<div class="portrait-row">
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
       </div>`);return}const t=Zl.map(i=>`
      <div class="m2-cell" style="flex-wrap:wrap;gap:6px;">
        <span class="m2-cell-name"><strong>${lt(i.name)}</strong> <span class="m2-badge">${i.unitPrice} 金/份</span></span>
        <div style="display:flex;gap:4px;">
          <button class="paper-btn secondary" data-buy-id="${lt(i.itemId)}" data-buy-count="1" style="padding:3px 8px;font-size:11px;">买1</button>
          <button class="paper-btn" data-buy-id="${lt(i.itemId)}" data-buy-count="5" style="padding:3px 8px;font-size:11px;">买5</button>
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
     <div class="m2-card"><div class="m2-grid-2">${t}</div></div>`),document.querySelectorAll("[data-buy-id]").forEach(i=>{i.addEventListener("click",async()=>{const s=i.dataset.buyId,a=Number(i.dataset.buyCount??1),r=Zl.find(c=>c.itemId===s);if(!r)return;if(n.mp?.isConnected()){const c=await n.mp.request("shop.buy",{itemId:s,count:a});c.ok?n.showToast(`买到 ${r.name} ×${a}，花费 ${r.unitPrice*a} 金币`):n.showToast(String(c.d.error??"购买失败"))}else{const c=r.unitPrice*a;if(n.store.save.coins<c){n.showToast("金币不够啦，先回去做菜招待客人吧");return}n.store.save.coins-=c,n.store.save.inventory=Ea(n.store.save.inventory,{itemId:r.itemId,name:r.name,stars:2,count:a,kind:"ingredient"}),n.store.markDirty(!0),n.showToast(`买到 ${r.name} ×${a}，花费 ${c} 金币`)}const o=document.getElementById("shopCoinVal");o&&(o.textContent=`🪙 ${n.store.save.coins}`)})})}function td(n,e){const t=n.store.getDishes(),i=t.length===0?'<p style="font-size:12px;color:#755843;">背包里暂时没有可寄售的成品菜，先回烘焙馆做一道吧</p>':t.map(({key:s,item:a})=>`
            <div class="m2-row">
              <div><strong>${Zi(a)}</strong> <span class="m2-badge">×${a.count}</span></div>
              <button class="paper-btn" data-consign-key="${lt(s)}">寄售 +${18*a.stars} 金</button>
            </div>`).join("");n.openModal(e==="flea_west"?"🛍 左邻跳蚤货架":"🛍 右邻跳蚤货架",`<p style="font-size:12px;color:#755843;margin-bottom:10px;">
       把多余的成品料理摆上邻居货架，过路游客很快就会买走
     </p>
     <div class="m2-card">${i}</div>`),document.querySelectorAll("[data-consign-key]").forEach(s=>{s.addEventListener("click",()=>{const a=s.dataset.consignKey;if(n.mp?.isConnected()){n.mp.request("flea.sell",{stallId:e,stackKey:a}).then(c=>{c.ok?(n.showToast(`寄售「${String(c.d.name??"料理")}」成功，+${c.d.gain} 金币 / +1 口碑`),td(n,e)):n.showToast(String(c.d.error??"寄售失败"))});return}const r=Gi(n.store.save.inventory,a,1);if(!r.ok||!r.consumed)return;const o=18*r.consumed.stars;n.store.save.inventory=r.items,n.store.save.coins+=o,n.store.save.rep+=1,n.store.markDirty(!0),n.showToast(`寄售「${r.consumed.name??"料理"}」成功，+${o} 金币 / +1 口碑`),td(n,e)})})}function nd(n){const e=n.store.getDishes().filter(i=>i.item.stars>=3),t=e.length===0?'<p style="font-size:12px;color:#755843;">陆子昂只收 3★ 及以上的精致料理，回去备好菜再试试</p>':e.map(({key:i,item:s})=>`
            <div class="m2-row">
              <div><strong>${Zi(s)}</strong> <span class="m2-badge">×${s.count}</span></div>
              <button class="paper-btn" data-bounty-key="${lt(i)}">交悬赏 +${35*s.stars} 金</button>
            </div>`).join("");n.openModal("🚚 陆子昂 · 食神悬赏餐车",`<div class="portrait-row" style="margin-bottom:10px;">
       <div class="portrait-box">🧑‍🍳</div>
       <div>
         <p><strong>今日悬赏：</strong>任意 3★ 或 4★ 成品热菜</p>
         <p style="font-size:12px;color:#755843;">悬赏赏金丰厚，还能快速提升小镇口碑</p>
       </div>
     </div>
     <div class="m2-card">${t}</div>`),document.querySelectorAll("[data-bounty-key]").forEach(i=>{i.addEventListener("click",()=>{const s=i.dataset.bountyKey;if(n.mp?.isConnected()){n.mp.request("gourmet.deliver",{stackKey:s}).then(o=>{o.ok?(n.showToast(`食神陆子昂赞不绝口！+${o.d.gain} 金币 / +3 口碑`),nd(n)):n.showToast(String(o.d.error??"交付悬赏失败"))});return}const a=Gi(n.store.save.inventory,s,1);if(!a.ok||!a.consumed)return;const r=35*a.consumed.stars;n.store.save.inventory=a.items,n.store.save.coins+=r,n.store.save.rep+=3,n.store.markDirty(!0),n.showToast(`食神陆子昂赞不绝口！+${r} 金币 / +3 口碑`),nd(n)})})}function IS(n){n.openModal("🧺 四季丰收花篮祭坛",`<p style="font-size:13px;line-height:1.55;margin-bottom:10px;">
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
     </div>`),document.getElementById("altarBlessBtn")?.addEventListener("click",()=>{n.store.save.vitals.hunger=100,n.store.save.vitals.thirst=100,n.store.markDirty(!0),n.showToast("暖风拂过丰收花篮，饱腹与口渴都回满啦"),n.closeModal()})}function Fd(n,e){const{platform:t}=e,i=e.canInstallPwa(),s=!t.isMobileOS,a=e.isPointerLocked();n.openModal("📱 三端畅玩与全屏设置",`<div class="m2-kpi-strip">
       <div class="m2-kpi">
         <span class="m2-kpi-label">当前运行端</span>
         <span class="m2-kpi-val">${lt(t.shellLabel)}</span>
       </div>
       <div class="m2-kpi">
         <span class="m2-kpi-label">操作系统</span>
         <span class="m2-kpi-val">${lt(t.osLabel)}</span>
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
             <li><strong>主玩锁横屏视野</strong>：左摇杆移动 + 右滑视角并发</li>
             <li>点顶栏 <code>🌙</code> 或竖握手机可切入<strong>竖屏挂机看店/看景</strong></li>
             <li>第三人称支持双指捏合缩放与轻点地面寻路，长按大圆键连发</li>
             <li>支持安装 PWA 或 <code>.apk</code> 客户端（正式包默认走 <code>wss://</code>）</li>
           </ul>
         </div>
         <div class="platform-card">
           <strong>🍎 iPhone / iPad</strong>
           <ul>
             <li>Safari 底部分享 ⬆️ → <strong>添加到主屏幕</strong>，两步免签全屏游玩</li>
             <li><strong>主玩仅横屏</strong>并避开灵动岛；点 <code>🌙</code> 或竖握可切<strong>竖屏挂机看店/看景</strong></li>
             <li>第三人称支持双指捏合缩放与轻点地面寻路</li>
             <li>连接蓝牙手柄即可用双摇杆 + <code>A/B/X/Y</code> 玩</li>
           </ul>
         </div>
       </div>
     </div>
     <div class="m2-card" style="font-size:12px;color:#755843;">
       <strong>🎮 手柄按键：</strong>左摇杆移动 · 右摇杆视角 · <code>A</code> 交互 · <code>B</code> 关弹窗 · <code>X</code> 切邻格 · <code>Y</code> 背包 · <code>LB/RB</code> 切手持物 · <code>Select</code> 地图 · <code>Start</code> 手账 · <code>R3</code> 切 1P/3P
     </div>`),document.getElementById("platFullscreenBtn")?.addEventListener("click",()=>{e.toggleFullscreen()}),document.getElementById("platPointerLockBtn")?.addEventListener("click",()=>{e.togglePointerLock()}),document.getElementById("platInstallBtn")?.addEventListener("click",async()=>{const r=await e.installPwa();r==="accepted"?n.showToast("已开始安装「农夫乐事」到主屏幕/桌面"):r==="dismissed"?n.showToast("已取消安装，随时可以在这里再点"):n.showToast("当前环境暂不可触发自动安装，请使用浏览器菜单添加到主屏幕"),Fd(n,e)})}const zc="nongfu_leshi_save_v2";class kS{constructor(e){this.map=e;const t=Sf(e.crops);let i=null;try{i=window.localStorage.getItem(zc)}catch{i=null}this.save=gx(i,t),this.applySaveToMap(),this.tables={table_1:{tableId:"table_1",state:"order",order:Oc("table_1",0,1),spawnCooldownSec:0},table_2:{tableId:"table_2",state:"dirty",order:null,spawnCooldownSec:0}},this.syncTableProps()}save;tables;orderSeq=0;saveTimer=0;dirty=!1;onlineMode=!1;offlineBackup=null;isOnlineMode(){return this.onlineMode}enterOnlineMode(){this.onlineMode||(this.flushSave(),this.offlineBackup=JSON.parse(JSON.stringify(this.save)),this.onlineMode=!0,this.dirty=!1)}exitOnlineMode(){this.onlineMode&&(this.onlineMode=!1,this.offlineBackup&&(this.save=this.offlineBackup,this.offlineBackup=null,this.applySaveToMap(),this.syncTableProps()),this.dirty=!1)}applySaveToMap(){for(const e of this.save.crops){const t=this.map.crops.find(s=>s.x===e.x&&s.y===e.y);t&&(t.crop=e.crop,t.stage=e.stage,t.watered=e.watered);const i=this.map.props.find(s=>s.id===`plot_${e.x}_${e.y}`);i&&(i.label=e.stage===2?`收${e.crop==="tomato"?"番茄":"土豆"}`:e.watered?"生长中":e.crop?"浇水":"待播种")}for(const e of this.map.props)e.kind==="tray"&&e.trayInfo&&typeof this.save.trays[e.id]=="number"&&(e.trayInfo.count=Math.max(0,Math.min(e.trayInfo.capacity,this.save.trays[e.id])))}syncTableProps(){for(const e of["table_1","table_2"]){const t=this.map.props.find(s=>s.id===e),i=this.tables[e];!t||!i||(i.state==="order"&&i.order?(t.kind="table_order",t.label=`${e==="table_1"?"1":"2"}号桌 · 等${i.order.recipeName}`):i.state==="dirty"?(t.kind="table_dirty",t.label=`${e==="table_1"?"1":"2"}号桌（待收脏盘）`):(t.kind="table_empty",t.label=`${e==="table_1"?"1":"2"}号桌（空座）`))}}markDirty(e=!1){this.onlineMode||(this.dirty=!0,e&&this.flushSave())}flushSave(){if(!(this.onlineMode||!this.dirty)){this.save.crops=this.map.crops.map(e=>({...e}));for(const e of this.map.props)e.kind==="tray"&&e.trayInfo&&(this.save.trays[e.id]=e.trayInfo.count);try{window.localStorage.setItem(zc,mx(this.save))}catch{}this.dirty=!1,this.saveTimer=0}}resetSave(){try{window.localStorage.removeItem(zc)}catch{}const e=this.map.crops.map((t,i)=>({x:t.x,y:t.y,crop:i%2===0?"tomato":"potato",stage:t.y===15?2:1,watered:t.x<=10}));this.save=Sf(e),this.applySaveToMap(),this.tables.table_1={tableId:"table_1",state:"order",order:Oc("table_1",0,1),spawnCooldownSec:0},this.tables.table_2={tableId:"table_2",state:"dirty",order:null,spawnCooldownSec:0},this.syncTableProps(),this.markDirty(!0)}tick(e,t){const i=rx(this.save.stoves,t);i.newlyReady.length>0&&(this.save.stoves=i.stoves,this.markDirty(!0)),this.save.vitals=dx(this.save.vitals,e);let s;if(this.save.shopOpen)for(const r of["table_1","table_2"]){const o=this.tables[r];o.state==="empty"&&(o.spawnCooldownSec-=e,o.spawnCooldownSec<=0&&(this.orderSeq+=1,o.state="order",o.order=Oc(r,this.orderSeq,this.save.rep>=30?2:1),s=`${r==="table_1"?"1":"2"}号桌来了新客人「${o.order.guestName}」，点单「${o.order.recipeName}」`,this.syncTableProps()))}this.saveTimer+=e,this.saveTimer>=3&&this.flushSave();let a;return!this.save.journal.rewardClaimed&&lp(this.save.journal)&&(this.save.journal.rewardClaimed=!0,this.save.coins+=50,this.save.rep+=8,a="🎉 阶段 1 手账「荒铺一口锅」完成！奖励金币 +50、口碑 +8",this.markDirty(!0)),{newlyReady:i.newlyReady,newOrderTable:s,stage1RewardMsg:a}}getStoveLabelSuffix(e,t){const i=this.save.stoves[e];return!i||i.status==="idle"?"":i.status==="ready"?" · 已保温可取":` · ${Math.max(1,Math.ceil(((i.finishAtMs??t)-t)/1e3))}s`}runPrep(e,t,i){const s=sx(this.save.inventory,e,t,i);return s.ok&&(this.save.inventory=s.items,this.save.journal.preppedCount+=1,this.markDirty(!0)),s}startCook(e,t,i,s,a){const r=ax(this.save.stoves,this.save.inventory,{stationId:e,ingredientKeys:t,baseKey:i,garnishKey:s},a);return r.ok&&(this.save.stoves=r.stoves,this.save.inventory=r.items,r.result?.recipeId&&!this.save.discoveredRecipes.includes(r.result.recipeId)&&this.save.discoveredRecipes.push(r.result.recipeId),this.markDirty(!0)),r}claimStove(e){const t=this.save.stoves[e],i=ox(this.save.stoves,this.save.inventory,e);return i.ok&&i.dish&&(this.save.stoves=i.stoves,this.save.inventory=i.items,this.save.journal.cookedCount+=1,this.markDirty(!0)),{...i,resultMeta:t?.result}}saveMemory(e){return this.save.memories=cx(this.save.memories,e),this.markDirty(!0),this.save.memories}cookFromMemory(e,t){const i=lx(this.save.inventory,e);return!i.ok||!i.req?{ok:!1,error:`背包缺少：${i.missing.join("、")}`}:this.startCook(i.req.stationId,i.req.ingredientKeys,i.req.baseKey,i.req.garnishKey,t)}eatItemByKey(e){const t=Gi(this.save.inventory,e,1);return!t.ok||!t.consumed?{ok:!1}:(this.save.inventory=t.items,this.save.vitals=ux(this.save.vitals,t.consumed),this.markDirty(!0),{ok:!0,name:t.consumed.name??t.consumed.itemId})}serveDish(e,t,i){const s=this.tables[e];if(!s||s.state!=="order"||!s.order)return{ok:!1,error:"这张桌目前没有等菜的客人"};const a=Gi(this.save.inventory,t,1);if(!a.ok||!a.consumed||a.consumed.kind!=="dish")return{ok:!1,error:"手里/背包里没有可上的成品菜"};const r=hx(s.order,a.consumed,i);return this.save.inventory=a.items,this.save.coins+=r.earnedCoins,this.save.rep+=r.repGain,this.save.journal.servedCount+=1,s.state="dirty",s.order=null,this.syncTableProps(),this.markDirty(!0),{ok:!0,...r,dishName:a.consumed.name??a.consumed.itemId}}clearDirtyTable(e){const t=this.tables[e];return!t||t.state!=="dirty"?!1:(t.state="empty",t.order=null,t.spawnCooldownSec=8,this.syncTableProps(),this.markDirty(!0),!0)}washDishes(){return this.save.coins+=6,this.markDirty(!0),6}interactPlot(e){const t=this.map.crops.find(i=>`plot_${i.x}_${i.y}`===e);if(!t)return{ok:!1,msg:"找不到这块地",newLabel:"菜地"};if(t.stage===2){const i=t.crop==="potato"?"veg_01":"veg_02",s=di.get(i),a=t.watered?3:2;return this.save.inventory=Ea(this.save.inventory,{itemId:i,name:s?.name??i,stars:a,count:2,kind:"ingredient"}),this.save.journal.harvestedCount+=2,t.stage=0,t.crop=null,t.watered=!1,this.markDirty(!0),{ok:!0,msg:`收到了 2 颗 ${"★".repeat(a)} ${s?.name??i}，已放进随身背包`,newLabel:"待播种"}}return t.crop?t.watered?(t.stage=2,this.markDirty(!0),{ok:!0,msg:"作物已经熟透等收啦",newLabel:`收${t.crop==="tomato"?"番茄":"土豆"}`}):(t.watered=!0,t.stage=2,this.markDirty(!0),{ok:!0,msg:`已浇水！${t.crop==="tomato"?"西红柿":"土豆"}饱满成熟了`,newLabel:`收${t.crop==="tomato"?"番茄":"土豆"}`}):(t.crop=t.x%2===0?"tomato":"potato",t.stage=1,t.watered=!1,this.markDirty(!0),{ok:!0,msg:`种下了${t.crop==="tomato"?"西红柿":"土豆"}，记得浇水`,newLabel:"浇水"})}getDishes(){return this.save.inventory.filter(e=>e.kind==="dish").map(e=>({key:li(e),item:e}))}getIngredients(){return this.save.inventory.filter(e=>e.kind==="ingredient").map(e=>({key:li(e),item:e}))}}function LS(n,e){return`nongfu_mp_token:${n}:${e}`}class DS{constructor(e={}){this.callbacks=e}ws=null;seq=0;connected=!1;url="";invite="";nickname="店长";playerId=null;onlineCount=0;pending=new Map;lastMoveSentAt=0;lastAnim="idle";isConnected(){return this.connected&&this.ws?.readyState===WebSocket.OPEN}getUrl(){return this.url}getInvite(){return this.invite}getPlayerId(){return this.playerId}getNickname(){return this.nickname}getOnlineCount(){return this.onlineCount}nextSeq(){return this.seq+=1,this.seq}emitStatus(){this.callbacks.onStatusChange?.(this.isConnected(),this.onlineCount)}sendRaw(e,t,i=this.nextSeq()){return this.ws?.readyState===WebSocket.OPEN&&this.ws.send(JSON.stringify({t:e,seq:i,d:t})),i}disconnect(){for(const e of this.pending.values())window.clearTimeout(e.timer),e.resolve({ok:!1,d:{error:"连接已断开"}});if(this.pending.clear(),this.ws){const e=this.ws;this.ws=null,e.close()}this.connected=!1,this.playerId=null,this.onlineCount=0,this.emitStatus()}async connect(e){const t=Wi(e.url),i=(e.nickname.trim()||"店长").slice(0,16),s=(e.invite??"").trim();return t?typeof window<"u"&&so(t,window.location?.protocol??"",qo().shell)?{ok:!1,error:"HTTPS 网页端无法直连明文 ws://，请改填 wss:// 服务器地址或使用本地/桌面版/APK"}:(this.disconnect(),this.url=t,this.invite=s,this.nickname=i,this.seq=0,new Promise(a=>{let r=!1,o=!1;const c=LS(t,i);let l=null;try{l=window.localStorage.getItem(c)}catch{l=null}const d=(_,y)=>{r||(r=!0,a({ok:_,error:y}))};let f;try{f=new WebSocket(t)}catch(_){d(!1,_ instanceof Error?_.message:"无法建立 WebSocket 连接");return}this.ws=f;const u=window.setTimeout(()=>{r||(this.disconnect(),d(!1,"连接服务器超时"))},15e3),h=_=>{const y={nickname:i,clientVersion:"0.2.0"};_?y.token=_:s&&(y.invite=s),this.sendRaw("hello",y)};f.addEventListener("open",()=>{h(l)}),f.addEventListener("message",_=>{let y;try{y=JSON.parse(String(_.data))}catch{return}if(y.t==="welcome"){if(window.clearTimeout(u),this.connected=!0,this.playerId=String(y.d.playerId),this.nickname=String(y.d.nickname??i),this.onlineCount=Number(y.d.onlineCount??1),typeof y.d.token=="string"&&y.d.token.length>0)try{window.localStorage.setItem(c,y.d.token)}catch{}this.emitStatus(),d(!0);return}if(y.t==="ack"){const m=typeof y.seq=="number"?y.seq:-1;if(!r&&!o&&y.d.ok===!1&&y.d.code==="INVALID_TOKEN"){o=!0;try{window.localStorage.removeItem(c)}catch{}h(null);return}if(!r&&y.d.ok===!1){window.clearTimeout(u);const v=String(y.d.error??"登录失败");this.disconnect(),d(!1,v);return}y.d.code==="INVALID_MOVE"&&typeof y.d.snapX=="number"&&typeof y.d.snapY=="number"&&this.callbacks.onSnapBack?.(y.d.snapX,y.d.snapY);const p=this.pending.get(m);p&&(this.pending.delete(m),window.clearTimeout(p.timer),p.resolve({ok:!!y.d.ok,d:y.d}));return}if(y.t==="snap"){this.onlineCount=Number(y.d.onlineCount??this.onlineCount),this.emitStatus(),this.callbacks.onSnap?.(y.d);return}if(y.t==="zone.diff"){typeof y.d.onlineCount=="number"&&(this.onlineCount=y.d.onlineCount,this.emitStatus()),this.callbacks.onZoneDiff?.(y.d);return}y.t==="inv"&&this.callbacks.onInv?.(y.d)}),f.addEventListener("close",()=>{if(window.clearTimeout(u),this.ws===f){for(const _ of this.pending.values())window.clearTimeout(_.timer),_.resolve({ok:!1,d:{error:"连接已断开"}});this.pending.clear(),this.ws=null,this.connected=!1,this.playerId=null,this.onlineCount=0,this.emitStatus()}d(!1,"服务器连接已关闭")}),f.addEventListener("error",()=>{window.clearTimeout(u),d(!1,"无法连接到联机服务器")})})):{ok:!1,error:"请输入有效的 ws:// 或 wss:// 地址（不能空主机或包含账号密码）"}}sendMove(e,t,i,s,a,r,o=!1){if(!this.isConnected())return;const c=performance.now(),l=this.lastAnim==="walk"&&r!=="walk";!o&&!l&&c-this.lastMoveSentAt<66||(this.lastMoveSentAt=c,this.lastAnim=r,this.sendRaw("move",{x:e,y:t,dir:i,yaw:s,viewMode:a,anim:r}))}request(e,t,i=3500){if(!this.isConnected())return Promise.resolve({ok:!1,d:{error:"当前处于单机模式"}});const s=this.nextSeq();return new Promise(a=>{const r=window.setTimeout(()=>{this.pending.delete(s),a({ok:!1,d:{error:"服务端响应超时"}})},i);this.pending.set(s,{resolve:a,timer:r}),this.sendRaw(e,t,s)})}}const NS=.16;function Zr(n,e=NS){if(!Number.isFinite(n))return 0;const t=Math.abs(n);if(t<=e)return 0;const i=(t-e)/(1-e);return Math.sign(n)*Math.min(1,i)}function Hc(){return{connected:!1,id:null,moveX:0,moveY:0,lookX:0,lookY:0,interact:!1,back:!1,cycleAlt:!1,bag:!1,prevHeld:!1,nextHeld:!1,map:!1,journal:!1,toggleView:!1}}class US{prevButtons=[];activePadId=null;reset(){this.prevButtons=[],this.activePadId=null}poll(){if(typeof navigator>"u"||typeof navigator.getGamepads!="function")return this.reset(),Hc();let e;try{e=navigator.getGamepads()}catch{return this.reset(),Hc()}let t=null;for(let o=0;o<e.length;o+=1){const c=e[o];if(c&&c.connected){t=c;break}}if(!t)return this.reset(),Hc();this.activePadId!==t.id&&(this.activePadId=t.id,this.prevButtons=[]);const i=o=>!!t.buttons[o]?.pressed,s=o=>i(o)&&!this.prevButtons[o],a={connected:!0,id:t.id,moveX:Zr(t.axes[0]??0),moveY:Zr(t.axes[1]??0),lookX:Zr(t.axes[2]??0),lookY:Zr(t.axes[3]??0),interact:s(0),back:s(1),cycleAlt:s(2),bag:s(3),prevHeld:s(4),nextHeld:s(5),map:s(8),journal:s(9),toggleView:s(11)},r=[];for(let o=0;o<t.buttons.length;o+=1)r[o]=!!t.buttons[o]?.pressed;return this.prevButtons=r,a}}function ln(n,e){const t=document.createElement("canvas");t.width=n,t.height=e;const i=t.getContext("2d");return[t,i]}function Rn(n,e=1,t=1,i=!0){const s=new Sa(n);return s.wrapS=Ka,s.wrapT=Ka,s.repeat.set(e,t),i&&(s.colorSpace=on),s.anisotropy=4,s}function fr(n){let e=n>>>0;return()=>(e=e*1664525+1013904223>>>0,e/4294967296)}function OS(n=6,e=3.5){const[t,i]=ln(1024,1024),[s,a]=ln(1024,1024),r=fr(1024),o=128,c=512,l=["#dca96f","#d39c62","#e2b27b","#cc9357","#d8a268","#e5ba85","#cf985c"];a.fillStyle="#c8c8c8",a.fillRect(0,0,1024,1024);for(let d=0;d<8;d++){const f=d%2===0?0:256;for(let u=-1;u<=2;u++){const h=u*c+f,_=d*o,y=l[Math.floor(r()*l.length)];i.fillStyle=y,i.fillRect(h,_,c,o);const m=i.createLinearGradient(h,_,h,_+o);m.addColorStop(0,"rgba(255,244,224,0.12)"),m.addColorStop(.5,"rgba(255,244,224,0)"),m.addColorStop(1,"rgba(92,52,20,0.10)"),i.fillStyle=m,i.fillRect(h,_,c,o);for(let p=0;p<28;p++){const v=_+4+r()*(o-8),b=.04+r()*.08;i.strokeStyle=r()>.4?`rgba(128,78,34,${b})`:`rgba(255,232,196,${b*.9})`,i.lineWidth=1+r()*1.8,i.beginPath(),i.moveTo(h,v),i.bezierCurveTo(h+c*.33,v+(r()-.5)*9,h+c*.66,v+(r()-.5)*9,h+c,v+(r()-.5)*4),i.stroke(),a.strokeStyle=r()>.5?"#d8d8d8":"#b2b2b2",a.lineWidth=1,a.beginPath(),a.moveTo(h,v),a.lineTo(h+c,v),a.stroke()}if(r()<.35){const p=h+60+r()*(c-120),v=_+24+r()*(o-48),b=8+r()*8;i.fillStyle="rgba(120,70,30,0.22)",i.beginPath(),i.ellipse(p,v,b*1.6,b*.65,0,0,Math.PI*2),i.fill(),i.strokeStyle="rgba(98,54,22,0.26)",i.lineWidth=1.4,i.stroke()}i.strokeStyle="rgba(95,56,24,0.48)",i.lineWidth=3,i.strokeRect(h+1.5,_+1.5,c-3,o-3),a.strokeStyle="#3c3c3c",a.lineWidth=4,a.strokeRect(h+1,_+1,c-2,o-2)}}return{map:Rn(t,n,e,!0),bumpMap:Rn(s,n,e,!1)}}function FS(n=2,e=1){const[t,i]=ln(512,512),[s,a]=ln(512,512);i.fillStyle="#fbf3e4",i.fillRect(0,0,512,286),a.fillStyle="#c8c8c8",a.fillRect(0,0,512,286),i.strokeStyle="rgba(196,174,142,0.42)",i.lineWidth=1.5,a.strokeStyle="#a0a0a0",a.lineWidth=1.5;for(let l=0;l<=512;l+=24)i.beginPath(),i.moveTo(l,0),i.lineTo(l,286),i.stroke(),a.beginPath(),a.moveTo(l,0),a.lineTo(l,286),a.stroke();for(let l=0;l<=286;l+=24)i.beginPath(),i.moveTo(0,l),i.lineTo(512,l),i.stroke();const r=i.createLinearGradient(0,282,0,308);r.addColorStop(0,"#eac18d"),r.addColorStop(.5,"#d39e62"),r.addColorStop(1,"#aa7640"),i.fillStyle=r,i.fillRect(0,282,512,26),a.fillStyle="#ffffff",a.fillRect(0,282,512,26),i.fillStyle="#ece3d5",i.fillRect(0,308,512,204),a.fillStyle="#525252",a.fillRect(0,308,512,204);const o=34,c=64;for(let l=0;l<6;l++){const d=308+l*o,f=l%2===0?0:32;for(let u=-32;u<544;u+=c)i.fillStyle=l%2===0?"#fdf9f2":"#f9f3e9",i.fillRect(u+2+f,d+2,c-4,o-4),i.fillStyle="rgba(255,255,255,0.65)",i.fillRect(u+3+f,d+3,c-6,4),a.fillStyle="#e6e6e6",a.fillRect(u+3+f,d+3,c-6,o-6)}return{map:Rn(t,n,e,!0),bumpMap:Rn(s,n,e,!1)}}function BS(n=1,e=1){const[t,i]=ln(256,256),[s,a]=ln(256,256);i.fillStyle="#f8f1e4",i.fillRect(0,0,256,256),a.fillStyle="#dcdcdc",a.fillRect(0,0,256,256);for(let r=0;r<256;r+=28)i.fillStyle="rgba(182,158,128,0.34)",i.fillRect(r,0,3,256),i.fillStyle="rgba(255,255,255,0.7)",i.fillRect(r+3,0,2,256),a.fillStyle="#4f4f4f",a.fillRect(r,0,4,256);return{map:Rn(t,n,e,!0),bumpMap:Rn(s,n,e,!1)}}function zS(n){const[e,t]=ln(256,256);t.fillStyle="#f8eedc",t.beginPath(),t.arc(128,128,120,0,Math.PI*2),t.fill();const i=t.createRadialGradient(128,110,20,128,128,118);if(i.addColorStop(0,"#fff9ee"),i.addColorStop(1,"#e8d0ab"),t.fillStyle=i,t.beginPath(),t.arc(128,128,114,0,Math.PI*2),t.fill(),t.strokeStyle="#c18a52",t.lineWidth=18,t.beginPath(),t.arc(128,128,114,0,Math.PI*2),t.stroke(),t.strokeStyle="#8b592c",t.lineWidth=4,t.beginPath(),t.arc(128,128,105,0,Math.PI*2),t.stroke(),t.textAlign="center",t.textBaseline="middle",n==="croissant"){t.fillStyle="#d98a36",t.beginPath(),t.ellipse(128,134,62,34,-.1,Math.PI,Math.PI*2),t.quadraticCurveTo(154,150,128,136),t.quadraticCurveTo(102,150,66,134),t.fill(),t.strokeStyle="#9a541a",t.lineWidth=5,t.stroke();for(const s of[-24,0,24])t.beginPath(),t.moveTo(128+s,102),t.quadraticCurveTo(128+s*1.1,126,128+s*.7,146),t.stroke()}else if(n==="cupcake")t.fillStyle="#e5bd8c",t.beginPath(),t.moveTo(86,132),t.lineTo(170,132),t.lineTo(158,196),t.lineTo(98,196),t.closePath(),t.fill(),t.strokeStyle="#9e703f",t.lineWidth=4,t.stroke(),t.fillStyle="#8dd9c4",t.beginPath(),t.ellipse(128,124,48,22,0,0,Math.PI*2),t.fill(),t.beginPath(),t.ellipse(128,98,34,18,0,0,Math.PI*2),t.fill(),t.beginPath(),t.ellipse(128,76,18,14,0,0,Math.PI*2),t.fill(),t.fillStyle="#e25846",t.beginPath(),t.arc(134,58,12,0,Math.PI*2),t.fill();else if(n==="waffle"){t.save(),t.translate(128,130),t.rotate(-.12),t.fillStyle="#df9a3c",t.beginPath(),t.roundRect(-54,-46,108,92,16),t.fill(),t.strokeStyle="#9f601d",t.lineWidth=5,t.stroke(),t.fillStyle="#b96f21";for(let s=0;s<3;s++)for(let a=0;a<3;a++)t.fillRect(-38+a*28,-32+s*24,20,16);t.fillStyle="#fff0a8",t.fillRect(-16,-12,32,24),t.restore()}else{t.fillStyle="#df4836",t.beginPath(),t.ellipse(128,138,56,48,0,0,Math.PI*2),t.fill(),t.fillStyle="rgba(255,235,220,0.45)",t.beginPath(),t.ellipse(104,118,16,10,-.5,0,Math.PI*2),t.fill(),t.fillStyle="#4c8e3c";for(let s=0;s<5;s++){const a=s/5*Math.PI*2-Math.PI/2;t.beginPath(),t.ellipse(128+Math.cos(a)*18,92+Math.sin(a)*8,14,6,a,0,Math.PI*2),t.fill()}}return Rn(e,1,1,!0)}function HS(){const[n,e]=ln(256,256);e.fillStyle="#fbf0dc",e.fillRect(0,0,256,256),e.fillStyle="rgba(188,68,52,0.52)";for(let t=0;t<256;t+=32)e.fillRect(t,0,14,256),e.fillRect(0,t,256,14);e.fillStyle="rgba(142,38,28,0.42)";for(let t=8;t<256;t+=32)e.fillRect(t,0,4,256),e.fillRect(0,t,256,4);e.fillStyle="rgba(220,168,112,0.22)";for(let t=18;t<256;t+=32)e.fillRect(t,0,3,256),e.fillRect(0,t,256,3);return Rn(n,2,3,!0)}function xp(n=12,e=2){const[t,i]=ln(256,256),s=fr(404);i.fillStyle="#979184",i.fillRect(0,0,256,256);const a=["#c7c1b3","#bdb6a7","#d2cbbe","#b3aca0"];for(let r=0;r<8;r++){const o=r%2===0?0:16;for(let c=-1;c<9;c++)i.fillStyle=a[Math.floor(s()*a.length)],i.beginPath(),i.roundRect(c*32+o+2,r*32+2,28,28,5),i.fill()}return Rn(t,n,e,!0)}function Bd(n=14,e=10){const[t,i]=ln(256,256),s=fr(777);i.fillStyle="#8ec269",i.fillRect(0,0,256,256);for(let a=0;a<420;a++)i.fillStyle=s()>.5?"#80b65c":"#9ed077",i.fillRect(s()*256,s()*256,3+s()*4,3+s()*5);for(let a=0;a<16;a++)i.fillStyle=a%2===0?"#fff6d6":"#f7b2aa",i.beginPath(),i.arc(s()*256,s()*256,2.5,0,Math.PI*2),i.fill();return Rn(t,n,e,!0)}function GS(n="kitchen"){const[e,t]=ln(512,340);t.fillStyle="#25312c",t.fillRect(0,0,512,340);const i=fr(n==="bakery"?11:22);for(let r=0;r<80;r++)t.fillStyle="rgba(255,252,240,0.03)",t.beginPath(),t.arc(i()*512,i()*340,12+i()*32,0,Math.PI*2),t.fill();t.strokeStyle="rgba(255,244,218,0.62)",t.lineWidth=4,t.strokeRect(18,18,476,304),t.strokeStyle="rgba(255,244,218,0.28)",t.lineWidth=2,t.strokeRect(26,26,460,288),t.fillStyle="#ffe59c",t.font='bold 34px "PingFang SC", sans-serif',t.textAlign="center",t.fillText(n==="bakery"?"今日现烤 · BAKERY":"农夫乐事 · 今日热菜",256,74),t.strokeStyle="rgba(255,229,156,0.55)",t.beginPath(),t.moveTo(82,92),t.lineTo(430,92),t.stroke();const s=n==="bakery"?["🥐  黄油可颂 .......... 18","🧁  薄荷奶油杯 ........ 22","🧇  金黄华夫饼 ........ 24","🍩  莓果糖霜圈 ........ 16"]:["🍅  番茄牛腩煲 ........ 48","🥘  土豆排骨砂锅 ...... 52","🫕  牛油满贯铜锅 ...... 88","🍜  手擀阳春面 ........ 20"];t.fillStyle="#fff9eb",t.font='bold 26px "PingFang SC", sans-serif',t.textAlign="left",s.forEach((r,o)=>{t.fillText(r,56,146+o*44)});const a=new Sa(e);return a.colorSpace=on,a}function VS(){const[n,e]=ln(1024,512),[t,i]=ln(1024,512);e.fillStyle="#8b3727",e.fillRect(0,0,1024,512),e.strokeStyle="#3b1e16",e.lineWidth=22,e.strokeRect(20,20,984,472),e.strokeStyle="#dfae64",e.lineWidth=26,e.strokeRect(52,52,920,408),e.strokeStyle="#5a2319",e.lineWidth=10,e.strokeRect(72,72,880,368),e.strokeStyle="#f2dfc0",e.lineWidth=6,e.strokeRect(86,86,852,340);for(let s=84;s<=940;s+=48)for(const a of[52,460])e.fillStyle=s%96===0?"#7c2b1e":"#325a52",e.beginPath(),e.moveTo(s,a-10),e.lineTo(s+11,a),e.lineTo(s,a+10),e.lineTo(s-11,a),e.closePath(),e.fill();for(let s=104;s<=408;s+=48)for(const a of[52,972])e.fillStyle="#7c2b1e",e.beginPath(),e.moveTo(a,s-10),e.lineTo(a+10,s),e.lineTo(a,s+10),e.lineTo(a-10,s),e.closePath(),e.fill();for(const[s,a]of[[136,134],[888,134],[136,378],[888,378]])e.fillStyle="#d79b4e",e.beginPath(),e.arc(s,a,34,0,Math.PI*2),e.fill(),e.fillStyle="#385f57",e.beginPath(),e.arc(s,a,18,0,Math.PI*2),e.fill();e.fillStyle="#e0aa5d",e.beginPath(),e.moveTo(512,108),e.lineTo(748,256),e.lineTo(512,404),e.lineTo(276,256),e.closePath(),e.fill(),e.strokeStyle="#3b1e16",e.lineWidth=6,e.stroke(),e.fillStyle="#2f5750",e.beginPath(),e.moveTo(512,148),e.lineTo(676,256),e.lineTo(512,364),e.lineTo(348,256),e.closePath(),e.fill(),e.fillStyle="#f5e4c4",e.beginPath(),e.arc(512,256,56,0,Math.PI*2),e.fill(),e.fillStyle="#a44630";for(let s=0;s<8;s++){const a=s/8*Math.PI*2;e.beginPath(),e.ellipse(512+Math.cos(a)*28,256+Math.sin(a)*28,18,9,a,0,Math.PI*2),e.fill()}e.fillStyle="#e3b25a",e.beginPath(),e.arc(512,256,15,0,Math.PI*2),e.fill(),i.fillStyle="#909090",i.fillRect(0,0,1024,512),i.fillStyle="#b8b8b8";for(let s=0;s<512;s+=6)i.fillRect(0,s,1024,2);for(let s=0;s<1024;s+=6)i.fillRect(s,0,2,512);return{map:Rn(n,1,1,!0),bumpMap:Rn(t,1,1,!1)}}function WS(n){const[e,t]=ln(256,256);t.fillStyle="#fbf4e6",t.fillRect(0,0,256,256);const i=n%4;if(i===0)t.fillStyle="#9ad0e5",t.fillRect(28,28,200,118),t.fillStyle="#fff5cf",t.beginPath(),t.arc(178,72,26,0,Math.PI*2),t.fill(),t.fillStyle="#79a864",t.beginPath(),t.moveTo(28,158),t.quadraticCurveTo(118,108,228,154),t.lineTo(228,228),t.lineTo(28,228),t.fill(),t.fillStyle="#e8c48d",t.fillRect(28,174,200,54);else if(i===1){t.fillStyle="#f6e7cb",t.fillRect(28,28,200,200),t.strokeStyle="#7e9958",t.lineWidth=6;for(const s of[-32,0,32]){t.beginPath(),t.moveTo(128+s*.3,210),t.quadraticCurveTo(128+s,140,128+s*1.4,72),t.stroke(),t.fillStyle="#dfa03b";for(let a=0;a<5;a++)t.beginPath(),t.ellipse(128+s*.9+(a%2===0?-8:8),86+a*14,10,5,a%2===0?-.6:.6,0,Math.PI*2),t.fill()}}else i===2?(t.fillStyle="#eff5f1",t.fillRect(28,28,200,200),t.fillStyle="#6db3a6",t.beginPath(),t.roundRect(76,122,104,74,[8,8,36,36]),t.fill(),t.strokeStyle="#4a857a",t.lineWidth=8,t.beginPath(),t.arc(182,152,20,-Math.PI/2,Math.PI/2),t.stroke(),t.fillStyle="#d98842",t.beginPath(),t.ellipse(128,124,48,12,0,0,Math.PI*2),t.fill()):(t.fillStyle="#faebd4",t.fillRect(28,28,200,200),t.fillStyle="#e59244",t.beginPath(),t.arc(128,148,52,0,Math.PI*2),t.fill(),t.beginPath(),t.arc(128,96,34,0,Math.PI*2),t.fill(),t.fillStyle="#60a69a",t.fillRect(102,120,52,10));return Rn(e,1,1,!0)}function ZS(){const[n,e]=ln(256,256);e.fillStyle="#f8eed6",e.beginPath(),e.arc(128,128,120,0,Math.PI*2),e.fill(),e.strokeStyle="#3d2a1b",e.lineWidth=4;for(let t=0;t<12;t++){const i=t/12*Math.PI*2,s=t%3===0?84:96;e.beginPath(),e.moveTo(128+Math.cos(i)*s,128+Math.sin(i)*s),e.lineTo(128+Math.cos(i)*108,128+Math.sin(i)*108),e.stroke()}return e.lineCap="round",e.strokeStyle="#2d1e14",e.lineWidth=9,e.beginPath(),e.moveTo(128,128),e.lineTo(80,120),e.stroke(),e.lineWidth=6,e.beginPath(),e.moveTo(128,128),e.lineTo(192,168),e.stroke(),e.fillStyle="#c18a52",e.beginPath(),e.arc(128,128,10,0,Math.PI*2),e.fill(),Rn(n,1,1,!0)}function $S(){const[n,e]=ln(256,256),t=fr(333);e.fillStyle="#e79846",e.fillRect(0,0,256,256);for(let i=12;i<256;i+=30)e.strokeStyle="rgba(170,84,22,0.52)",e.lineWidth=10,e.beginPath(),e.moveTo(0,i),e.bezierCurveTo(85,i+12,170,i-10,256,i+4),e.stroke();for(let i=0;i<600;i++)e.fillStyle=t()>.5?"rgba(255,228,184,0.22)":"rgba(148,74,18,0.16)",e.fillRect(t()*256,t()*256,2,7+t()*5);return Rn(n,1,1,!0)}function Sp(n,e,t,i){const[s,a]=ln(320,96),r=a.createLinearGradient(0,0,0,96);r.addColorStop(0,"#edd0a4"),r.addColorStop(1,"#cf995c"),a.fillStyle=r,a.fillRect(0,0,320,96),a.strokeStyle="rgba(128,78,34,0.14)",a.lineWidth=2;for(let f=10;f<96;f+=14)a.beginPath(),a.moveTo(0,f),a.lineTo(320,f+2),a.stroke();a.strokeStyle="#8b5729",a.lineWidth=6,a.strokeRect(3,3,314,90),a.strokeStyle="rgba(255,244,220,0.45)",a.lineWidth=2,a.strokeRect(8,8,304,80),a.fillStyle="#3d2616",a.font='bold 28px "PingFang SC", sans-serif',a.textAlign="left",a.textBaseline="middle",a.fillText(`${n} ${e}`,16,49,178);const o=t>=i,c=o?"#4f9c64":"#fff8ec",l=o?"#fffdf8":"#3d2616";a.fillStyle=c,a.beginPath(),a.roundRect(204,18,98,60,14),a.fill(),a.strokeStyle=o?"#2e6a40":"#7d4d25",a.lineWidth=3.5,a.stroke(),a.fillStyle=l,a.font="bold 27px system-ui, sans-serif",a.textAlign="center",a.fillText(`${t}/${i}`,253,49);const d=new Sa(s);return d.colorSpace=on,d.anisotropy=4,d}function Qt(n,e=.72,t=0){return new He({color:n,roughness:e,metalness:t})}function ks(n){const e=new Oe,t=Qt(n.skin??16176048,.62),i=Qt(n.hair,.72),s=Qt(n.top,.8),a=Qt(n.apron,.82),r=Qt(n.bottom,.8),o=Qt(6505519,.56),c=new vt({color:2760472,roughness:.16,clearcoat:.6}),l=Qt(n.accent??15906155,.7),d=new si(.082,.28,6,12),f=new x(d,r);f.position.set(-.115,.28,0),f.castShadow=!0;const u=new x(d,r);u.position.set(.115,.28,0),u.castShadow=!0;const h=new be(.095,12,10);for(const Nt of[f,u]){const De=new x(h,o);De.scale.set(.92,.62,1.35),De.position.set(0,-.22,-.045),De.castShadow=!0,Nt.add(De)}const _=new x(new si(.225,.34,8,16),s);_.position.set(0,.76,0),_.scale.set(1.06,1,.76),_.castShadow=!0;const y=new x(new _n(.135,.032,8,16),Qt(16775922,.78));y.rotation.x=Math.PI/2,y.position.set(0,1.03,0);const m=new x(new re(.21,.24,.44,16,1,!1,Math.PI*.55,Math.PI*.9),a);m.position.set(0,.65,0),m.castShadow=!0;const p=new x(new _n(.205,.028,8,18),a);p.rotation.x=Math.PI/2,p.scale.set(1.08,.85,1),p.position.set(0,.72,0);const v=new x(new be(.062,10,8),a);v.scale.set(1.3,.72,.55),v.position.set(-.072,.72,.19),v.rotation.z=.28;const b=v.clone();b.position.x=.072,b.rotation.z=-.28;const w=new x(new si(.02,.14,4,6),a);w.position.set(-.04,.62,.2),w.rotation.z=.22;const P=w.clone();P.position.x=.04,P.rotation.z=-.22;const S=new x(new q(.16,.11,.03),l);S.position.set(0,.62,-.22);const g=new si(.072,.26,6,12),T=new be(.068,10,10),R=new x(g,s);R.position.set(-.295,.8,0),R.rotation.z=.18,R.castShadow=!0;const M=new x(T,t);M.position.set(0,-.18,0),R.add(M);const k=new x(g,s);k.position.set(.295,.8,0),k.rotation.z=-.18,k.castShadow=!0;const L=new x(T,t);L.position.set(0,-.18,0),k.add(L);const D=new x(new be(.26,22,18),t);D.position.set(0,1.32,0),D.castShadow=!0;const G=new x(new be(.285,22,18),i);G.position.set(0,1.345,.035),G.scale.set(1.03,.98,1.02),G.castShadow=!0;const U=new x(new be(.22,18,14),i);U.position.set(0,1.15,.14),U.scale.set(1.16,.86,.72),U.castShadow=!0;const V=new x(new be(.18,16,12),i);V.position.set(0,1.46,-.17),V.scale.set(1.25,.56,.65);const H=new si(.055,.18,6,8),J=new x(H,i);J.position.set(-.225,1.24,-.07);const Y=J.clone();Y.position.x=.225;const ee=Qt(n.beret??16050904,.86),de=new x(new be(.295,20,14),ee);de.scale.set(1.14,.36,1.1),de.position.set(.02,1.56,.02),de.rotation.set(.12,0,-.14),de.castShadow=!0;const Ee=new x(new re(.022,.016,.06,6),ee);Ee.position.set(.03,1.66,.04);const je=new be(.028,10,10),j=new x(je,c);j.position.set(-.09,1.32,-.242);const ge=new x(je,c);ge.position.set(.09,1.32,-.242);const Se=Qt(15506580,.82),Le=new be(.034,8,8),he=new x(Le,Se);he.scale.set(1.2,.56,.32),he.position.set(-.14,1.255,-.225);const We=new x(Le,Se);return We.scale.set(1.2,.56,.32),We.position.set(.14,1.255,-.225),e.add(f,u,_,y,m,p,v,b,w,P,S,R,k,D,G,U,V,J,Y,de,Ee,j,ge,he,We),{root:e,leftLeg:f,rightLeg:u,leftArm:R,rightArm:k}}function XS(){const n=new Oe,e=$S(),t=new He({map:e,roughness:.88}),i=Qt(12610852,.9),s=Qt(16774110,.9),a=Qt(15771302,.72),r=Qt(6269083,.55),o=new He({color:16042333,roughness:.28,metalness:.72}),c=new vt({color:16775920,roughness:.14,clearcoat:.8}),l=Qt(10860876,.22),d=new vt({color:1906192,roughness:.08,clearcoat:.9}),f=Qt(16774628,.7),u=new x(new be(.215,22,18),t);u.scale.set(1,1.12,.94),u.position.set(0,.22,0),u.castShadow=!0;const h=new x(new be(.145,16,14),s);h.position.set(0,.22,.125),h.scale.set(.95,1.05,.7);const _=new be(.056,10,10);for(const R of[-.085,.085]){const M=new x(new si(.044,.12,6,10),t);M.position.set(R,.1,.14),M.castShadow=!0;const k=new x(_,s);k.scale.set(1.05,.62,1.25),k.position.set(R,.035,.16),n.add(M,k)}const y=new x(new _n(.125,.028,10,20),r);y.rotation.x=Math.PI/2,y.position.set(0,.39,.02);const m=new x(new be(.032,10,10),o);m.position.set(0,.365,.145);const p=new Oe;p.position.set(0,.5,.04);const v=new x(new be(.168,22,18),t);v.scale.set(1.12,.96,1),v.castShadow=!0,p.add(v);const b=new Vn(.064,.13,8),w=new Vn(.038,.086,6);for(const R of[-1,1]){const M=new x(b,i);M.position.set(R*.115,.145,0),M.rotation.z=-R*.24;const k=new x(w,a);k.position.set(R*.114,.138,.026),k.rotation.z=-R*.24,p.add(M,k)}const P=new be(.056,12,10);for(const R of[-.042,.042]){const M=new x(P,s);M.position.set(R,-.045,.138),M.scale.set(1.05,.85,.72),p.add(M)}const S=new x(new be(.02,8,8),a);S.position.set(0,-.022,.178),p.add(S);const g=new re(.0025,.0025,.14,4);for(const R of[-1,1])for(const[M,k]of[[-.03,1.38],[-.048,1.56],[-.066,1.72]]){const L=new x(g,f);L.position.set(R*.12,M,.145),L.rotation.z=R*k,p.add(L)}for(const R of[-.068,.068]){const M=new x(new be(.046,14,12),c);M.position.set(R,.022,.136);const k=new x(new be(.035,12,10),l);k.position.set(R,.024,.156);const L=new x(new be(.022,10,10),d);L.position.set(R,.026,.174);const D=new x(new be(.009,6,6),c);D.position.set(R+.011,.04,.188),p.add(M,k,L,D)}const T=new x(new si(.036,.28,6,10),i);return T.position.set(.18,.23,-.14),T.rotation.z=-.6,T.castShadow=!0,n.add(u,h,y,m,p,T),{root:n,head:p,tail:T}}function qS(){const n=new Oe,e=Qt(14654544,.85),t=Qt(16773590,.88),i=Qt(14244418,.65),s=new He({color:16042333,roughness:.28,metalness:.72}),a=Qt(3811870,.28),r=new x(new si(.16,.3,8,14),e);r.rotation.x=Math.PI/2,r.position.set(0,.24,0),r.castShadow=!0;const o=new x(new _n(.12,.024,8,16),i);o.rotation.x=Math.PI*.42,o.position.set(0,.3,-.14);const c=new x(new be(.026,8,8),s);c.position.set(0,.24,-.24);const l=new x(new be(.16,16,14),e);l.position.set(0,.38,-.2),l.castShadow=!0;const d=new x(new be(.078,12,10),t);d.scale.set(1.05,.82,1.12),d.position.set(0,.34,-.34);const f=new x(new be(.022,8,8),a);f.position.set(0,.36,-.42);for(const p of[-.06,.06]){const v=new x(new be(.022,8,8),a);v.position.set(p,.42,-.33),n.add(v)}const u=new Vn(.055,.1,6),h=new x(u,e);h.position.set(-.09,.52,-.18),h.rotation.z=.25;const _=new x(u,e);_.position.set(.09,.52,-.18),_.rotation.z=-.25;const y=new re(.042,.036,.18,8);for(const[p,v]of[[-.1,-.14],[.1,-.14],[-.1,.14],[.1,.14]]){const b=new x(y,t);b.position.set(p,.09,v),b.castShadow=!0,n.add(b)}const m=new x(new _n(.07,.032,8,12,Math.PI*1.4),e);return m.position.set(0,.35,.24),m.rotation.y=Math.PI/2,n.add(r,o,c,l,d,f,h,_,m),{root:n,tail:m}}let $r=null;function YS(){const n=new re(.082,.062,.095,28,2,!1),e=n.attributes.position;for(let t=0;t<e.count;t++){const i=e.getX(t),s=e.getZ(t);if(Math.hypot(i,s)>.01){const r=Math.atan2(s,i),o=1+Math.sin(r*14)*.055;e.setX(t,i*o),e.setZ(t,s*o)}}return n.computeVertexNormals(),n}function KS(){const n=[];for(let s=0;s<=28;s++){const a=s/28,r=a*2.5*Math.PI*2,o=(1-a*.92)*.056,c=.008+a*.115;n.push(new O(Math.cos(r)*o,c,Math.sin(r)*o))}const i=new zh(n);return new Rd(i,26,.025,7,!1)}function JS(){const n=new be(.082,20,14),e=n.attributes.position;for(let t=0;t<e.count;t++){const i=e.getX(t),s=e.getY(t),a=e.getZ(t),r=Math.atan2(a,i),o=1+Math.cos(r*6)*.048*(1-Math.abs(s/.082));e.setX(t,i*1.06*o),e.setY(t,s*.82),e.setZ(t,a*1.06*o)}return n.computeVertexNormals(),n}function QS(){return $r||($r={mats:{croissantTop:new vt({color:14255917,roughness:.34,clearcoat:.32,clearcoatRoughness:.25}),croissantEdge:new He({color:12150813,roughness:.56}),paperCup:new He({color:15851202,roughness:.88}),muffin:new He({color:13924402,roughness:.72}),mintCream:new vt({color:9953232,roughness:.32,clearcoat:.22}),heartTopper:new vt({color:15227468,roughness:.2,clearcoat:.55}),waffleBase:new He({color:14455600,roughness:.62}),waffleRib:new He({color:15707718,roughness:.5}),butter:new vt({color:16773280,roughness:.24,clearcoat:.45}),dough:new He({color:14063184,roughness:.66}),glazePink:new vt({color:15495059,roughness:.16,clearcoat:.65}),glazeChoc:new vt({color:6043169,roughness:.22,clearcoat:.48}),cookie:new He({color:14458956,roughness:.72}),chocChip:new He({color:4531734,roughness:.45}),tomato:new vt({color:14236973,roughness:.18,clearcoat:.7,clearcoatRoughness:.14}),leaf:new He({color:5082681,roughness:.6}),bowl:new vt({color:16578282,roughness:.22,clearcoat:.5}),bowlRim:new He({color:12742212,roughness:.45}),broth:new vt({color:13915690,roughness:.16,clearcoat:.65}),beef:new He({color:8142626,roughness:.42}),tofu:new He({color:15780222,roughness:.52}),eggWhite:new He({color:16776437,roughness:.32}),eggYolk:new vt({color:16093731,roughness:.2,clearcoat:.45}),scallion:new He({color:5218116,roughness:.48}),plate:new vt({color:15920352,roughness:.28,clearcoat:.4}),stain:new He({color:10908738,roughness:.7}),silver:new He({color:13620956,roughness:.22,metalness:.85}),seedBag:new He({color:15126436,roughness:.86}),seedLabel:new He({color:6070098,roughness:.7}),sprinkleA:new He({color:16774338,roughness:.35}),sprinkleB:new He({color:7591102,roughness:.35}),sprinkleC:new He({color:16363870,roughness:.35})},geos:{segSphere:new be(.056,12,10),flutedCup:YS(),muffinDome:new be(.08,14,10,0,Math.PI*2,0,Math.PI*.58),creamSwirl:KS(),topper:new be(.024,10,8),waffleBody:new q(.16,.036,.16),waffleRibH:new q(.162,.015,.018),waffleRibV:new q(.018,.015,.162),butterPat:new q(.044,.02,.044),donutRing:new _n(.068,.032,10,20),donutGlaze:new _n(.068,.029,10,20,Math.PI*2),sprinkle:new re(.005,.005,.024,5),cookieBase:new re(.082,.088,.024,16),cookieTop:new be(.082,14,8,0,Math.PI*2,0,Math.PI*.42),chip:new Vn(.014,.016,6),tomato:JS(),stem:new re(.008,.013,.042,6),calyx:new Vn(.038,.014,4),bowl:new re(.15,.095,.092,20),bowlRim:new _n(.148,.011,8,20),broth:new re(.132,.132,.024,18),cube:new q(.042,.028,.038),eggHalf:new be(.032,10,8),eggYolk:new be(.018,8,6),scallion:new _n(.011,.004,5,8),plate:new re(.145,.115,.026,20),plateStain:new re(.075,.075,.006,12),fork:new q(.014,.008,.2),seedBag:new q(.135,.185,.042),seedLabel:new q(.098,.092,.046)}},$r)}function bn(n){const e=QS(),t=new Oe;if(n==="croissant")for(let i=0;i<7;i++){const s=(i-3)/3,a=1-Math.abs(s)*.48,r=new x(e.geos.segSphere,i%2===0?e.mats.croissantTop:e.mats.croissantEdge);r.position.set(s*.092,.036+(1-Math.abs(s))*.014,s*s*.038),r.scale.set(.76*a,.72*a,.92*a),r.rotation.y=-s*.45,r.castShadow=!0,t.add(r)}else if(n==="cupcake"){const i=new x(e.geos.flutedCup,e.mats.paperCup);i.position.y=.0475,i.castShadow=!0;const s=new x(e.geos.muffinDome,e.mats.muffin);s.position.y=.088,s.scale.y=.56;const a=new x(e.geos.creamSwirl,e.mats.mintCream);a.position.y=.098,a.castShadow=!0;const r=new x(e.geos.topper,e.mats.heartTopper);r.position.set(.016,.23,0),r.scale.set(1.05,1.15,.7),r.rotation.z=-.25,t.add(i,s,a,r)}else if(n==="waffle"){const i=new x(e.geos.waffleBody,e.mats.waffleBase);i.position.y=.018,i.castShadow=!0,t.add(i);for(const a of[-.068,-.022,.022,.068]){const r=new x(e.geos.waffleRibH,e.mats.waffleRib);r.position.set(0,.038,a);const o=new x(e.geos.waffleRibV,e.mats.waffleRib);o.position.set(a,.038,0),t.add(r,o)}const s=new x(e.geos.butterPat,e.mats.butter);s.position.set(0,.052,0),s.rotation.y=.4,t.add(s)}else if(n==="donut"){const i=new x(e.geos.donutRing,e.mats.dough);i.rotation.x=Math.PI/2,i.position.y=.032,i.castShadow=!0;const s=new x(e.geos.donutGlaze,e.mats.glazePink);s.rotation.x=Math.PI/2,s.position.y=.044,s.scale.z=.72,t.add(i,s);const a=[e.mats.sprinkleA,e.mats.sprinkleB,e.mats.sprinkleC];for(let r=0;r<12;r++){const o=r/12*Math.PI*2,c=r%2===0?.064:.072,l=new x(e.geos.sprinkle,a[r%3]);l.position.set(Math.cos(o)*c,.067,Math.sin(o)*c),l.rotation.set(Math.PI/2,o*1.7,r*.5),t.add(l)}}else if(n==="cookie"){const i=new x(e.geos.cookieBase,e.mats.cookie);i.position.y=.012,i.castShadow=!0;const s=new x(e.geos.cookieTop,e.mats.cookie);s.position.y=.012,s.scale.y=.42,t.add(i,s);const a=[[0,.01],[.04,.02],[-.042,.015],[.02,-.042],[-.024,-.036],[.046,-.024],[-.01,.048],[-.052,-.015]];for(const[r,o]of a){const c=new x(e.geos.chip,e.mats.chocChip);c.position.set(r,.044,o),c.rotation.z=r*2.2,t.add(c)}}else if(n==="tomato"){const i=new x(e.geos.tomato,e.mats.tomato);i.position.y=.068,i.castShadow=!0;const s=new x(e.geos.stem,e.mats.leaf);s.position.y=.145,t.add(i,s);for(let a=0;a<5;a++){const r=a/5*Math.PI*2,o=new x(e.geos.calyx,e.mats.leaf);o.position.set(Math.cos(r)*.024,.132,Math.sin(r)*.024),o.rotation.set(.35,-r,.25),t.add(o)}}else if(n==="dish"){const i=new x(e.geos.bowl,e.mats.bowl);i.position.y=.046,i.castShadow=!0;const s=new x(e.geos.bowlRim,e.mats.bowlRim);s.rotation.x=Math.PI/2,s.position.y=.092;const a=new x(e.geos.broth,e.mats.broth);a.position.y=.078;const r=new x(e.geos.cube,e.mats.beef);r.position.set(-.048,.096,.015),r.rotation.y=.5;const o=new x(e.geos.cube,e.mats.beef);o.position.set(-.01,.096,-.052),o.rotation.y=-.35;const c=new x(e.geos.cube,e.mats.tofu);c.position.set(.055,.096,.032);const l=new x(e.geos.eggHalf,e.mats.eggWhite);l.scale.set(1.15,.48,.9),l.position.set(.045,.096,-.038);const d=new x(e.geos.eggYolk,e.mats.eggYolk);d.scale.set(1,.52,1),d.position.set(.045,.106,-.038),t.add(i,s,a,r,o,c,l,d);for(const[f,u]of[[.01,.055],[-.02,.012],[.018,-.01]]){const h=new x(e.geos.scallion,e.mats.scallion);h.rotation.x=Math.PI/2,h.position.set(f,.094,u),t.add(h)}}else if(n==="dirty_plate"){const i=new x(e.geos.plate,e.mats.plate);i.position.y=.013;const s=new x(e.geos.plateStain,e.mats.stain);s.position.set(.02,.028,.01);const a=new x(e.geos.fork,e.mats.silver);a.position.set(-.04,.032,.01),a.rotation.y=.52,t.add(i,s,a)}else{const i=new x(e.geos.seedBag,e.mats.seedBag);i.position.y=.092;const s=new x(e.geos.seedLabel,e.mats.seedLabel);s.position.y=.1,t.add(i,s)}return t.traverse(i=>{i.userData.sharedAsset=!0}),t}function Fe(n,e=.72,t=0,i){return new He({color:n,roughness:e,metalness:t,...i})}let Ua=null;function jS(){if(Ua)return Ua;const n=BS(1,1);return Ua=new He({map:n.map,bumpMap:n.bumpMap,bumpScale:.015,roughness:.76}),Ua.userData.sharedMat=!0,Ua}const Ei=Fe(14197608,.52),Ft=Fe(12946770,.58),$t=Fe(9329713,.65),id=Fe(6111016,.8),ss=Fe(14332508,.25,.82),Si=new vt({color:16513007,roughness:.18,clearcoat:.55}),nr=new vt({color:15398644,transparent:!0,opacity:.24,roughness:.06,metalness:.05,reflectivity:.9});for(const n of[Ei,Ft,$t,id,ss,Si,nr])n.userData.sharedMat=!0;function Gc(n){const e=new Oe,t=new x(new q(.9,.09,.84),id);t.position.y=.045,t.receiveShadow=!0;const i=new x(new q(.96,.72,.9),jS());i.position.y=.45,i.castShadow=!0,i.receiveShadow=!0;const s=new x(new q(1.02,.075,.98),Ei);s.position.y=.845,s.castShadow=!0,s.receiveShadow=!0;const a=new x(new q(1.03,.032,.04),Ft);if(a.position.set(0,.815,.48),e.add(t,i,s,a),n.frontStyle==="medallion"&&n.medallionKind){const r=new x(new re(.24,.24,.036,24),Ft);r.rotation.x=Math.PI/2,r.position.set(0,.44,.462);const o=new x(new Go(.215,24),new He({map:zS(n.medallionKind),roughness:.56}));o.position.set(0,.44,.482),e.add(r,o)}else if(n.frontStyle==="drawers")for(let r=0;r<3;r++){const o=.22+r*.22,c=new x(new q(.76,.18,.045),Ft);c.position.set(0,o,.455),c.castShadow=!0;const l=new x(new q(.24,.04,.032),$t);l.position.set(0,o+.02,.482),e.add(c,l)}else{const r=new x(new q(.76,.18,.045),Ft);r.position.set(0,.66,.455);const o=new x(new q(.22,.038,.032),$t);o.position.set(0,.67,.482);const c=new x(new q(.78,.42,.04),id);c.position.set(0,.31,.442),e.add(r,o,c);for(let d=0;d<4;d++){const f=new x(new re(.14,.12,.022,16),Si);f.position.set(-.18,.14+d*.028,.44),e.add(f)}const l=new x(new re(.11,.08,.08,14),Si);l.position.set(.19,.16,.44),e.add(l)}return e}function ew(n,e,t,i){const s=new x(new q(.92,.05,.76),Ft);s.position.y=.905,s.castShadow=!0,s.receiveShadow=!0,n.add(s);const a=new x(new q(.92,.08,.045),Ei);a.position.set(0,.955,.358);const r=a.clone();r.position.z=-.358;const o=new x(new q(.045,.095,.76),Ei);o.position.set(-.438,.96,0);const c=o.clone();c.position.x=.438;const l=new x(new q(.052,.028,.18),$t);l.position.set(-.442,.97,0);const d=l.clone();d.position.x=.442,n.add(a,r,o,c,l,d);const f=e.trayInfo??{itemName:"点心",count:8,capacity:12},u=new He({map:Sp(i,f.itemName,f.count,f.capacity),roughness:.48}),h=new x(new q(.64,.2,.036),$t);h.position.set(0,.99,.42),h.rotation.x=-.32;const _=new x(new kt(.6,.18),u);_.position.set(0,.995,.44),_.rotation.x=-.32,n.add(h,_);const y=[];for(let p=0;p<3;p++)for(let v=0;v<4;v++)y.push(new O(-.3+v*.2,.935,-.22+p*.215));const m=new Oe;return n.add(m),{id:e.id,foodKind:t,itemName:f.itemName,icon:i,capacity:f.capacity,slots:y,itemsGroup:m,plaqueMat:u}}function tw(){const n=new Oe,e=.86,t=.64,i=.88,s=new q(.055,i,.055);for(const[h,_]of[[-e/2+.028,-t/2+.028],[e/2-.028,-t/2+.028],[-e/2+.028,t/2-.028],[e/2-.028,t/2-.028]]){const y=new x(s,$t);y.position.set(h,i/2,_),y.castShadow=!0,n.add(y)}const a=new x(new q(e,.055,t),Ft);a.position.y=.028;const r=new x(new q(e+.03,.055,t+.03),Ft);r.position.y=i,r.castShadow=!0,n.add(a,r);const o=new x(new q(e-.08,i-.1,.015),nr);o.position.set(0,i/2,t/2-.018);const c=o.clone();c.position.z=-t/2+.018;const l=new x(new q(.015,i-.1,t-.08),nr);l.position.set(-e/2+.018,i/2,0);const d=l.clone();d.position.x=e/2-.018,n.add(o,c,l,d);const f=[["cupcake","cupcake","cupcake"],["donut","donut","donut"],["cookie","croissant","cookie"]];for(let h=0;h<3;h++){const _=.06+h*.27;if(h>0){const m=new x(new q(e-.08,.028,t-.08),Ei);m.position.y=_,n.add(m)}f[h].forEach((m,p)=>{const v=bn(m);v.scale.setScalar(.88),v.position.set(-.23+p*.23,_+.016,0),n.add(v)})}for(let h=0;h<3;h++){const _=bn("cookie");_.position.set(-.22,i+.028+h*.036,.04),_.scale.setScalar(.95),n.add(_)}const u=bn("donut");return u.position.set(.22,i+.028,-.02),n.add(u),n}function Xr(n=1){const e=new Oe,t=1.52,i=.42,s=2.15,a=new x(new q(t,s,.04),Ft);a.position.set(0,s/2,-i/2+.02),e.add(a);for(const o of[-t/2+.03,t/2-.03]){const c=new x(new q(.06,s,i),$t);c.position.set(o,s/2,0),c.castShadow=!0,e.add(c)}const r=[15231838,15906116,7125158,10190018,8304738,15241384];for(let o=0;o<5;o++){const c=.1+o*.48,l=new x(new q(t-.04,.048,i),Ei);if(l.position.y=c,l.receiveShadow=!0,e.add(l),o<4)for(let d=0;d<6;d++){const f=-.56+d*.22,u=(o*7+d+n)%3;if(u===0){const h=new x(new re(.062,.066,.18,12),new vt({color:r[(d+o+n)%r.length],roughness:.22,clearcoat:.65}));h.position.set(f,c+.115,.02);const _=new x(new re(.056,.056,.036,12),Fe(16511453,.8));_.position.set(f,c+.215,.02),e.add(h,_)}else if(u===1){const h=new x(new q(.16,.14,.16),Fe(r[(d+o*2+n)%r.length],.72));h.position.set(f,c+.095,.02);const _=new x(new q(.166,.024,.04),Fe(16774628,.6));_.position.set(f,c+.1,.02),e.add(h,_)}else{const h=new x(new q(.14,.22,.11),Fe(15720902,.88));h.position.set(f,c+.135,.02);const _=new x(new q(.144,.06,.114),Fe(d%2===0?6269083:13925700,.78));_.position.set(f,c+.15,.02),e.add(h,_)}}}return e}function zf(n){const e=new Oe,t=new x(new q(1.18,.072,.92),Ei);t.position.y=.75,t.castShadow=!0,t.receiveShadow=!0;const i=new x(new q(1,.08,.74),Ft);i.position.y=.69,e.add(t,i);const s=new re(.036,.028,.72,10);for(const[r,o]of[[-.46,-.34],[.46,-.34],[-.46,.34],[.46,.34]]){const c=new x(s,$t);c.position.set(r,.36,o),c.castShadow=!0,e.add(c)}function a(r,o){const c=new Oe,l=new x(new q(.42,.048,.42),Ft);l.position.y=.44,l.castShadow=!0,c.add(l);for(const[f,u]of[[-.16,-.16],[.16,-.16],[-.16,.16],[.16,.16]]){const h=new x(new re(.02,.016,.44,6),$t);h.position.set(f,.22,u),h.castShadow=!0,c.add(h)}for(const f of[-.14,-.05,.05,.14]){const u=new x(new re(.012,.012,.42,6),$t);u.position.set(f,.66,-.17),c.add(u)}const d=new x(new q(.42,.068,.055),Ft);return d.position.set(0,.87,-.17),d.castShadow=!0,c.add(d),c.position.set(r,0,0),c.rotation.y=o,c}if(e.add(a(-.74,-Math.PI/2),a(.74,Math.PI/2)),n==="lamp"){const r=new x(new re(.065,.09,.04,12),ss);r.position.set(-.22,.806,0);const o=new x(new re(.016,.016,.22,8),ss);o.position.set(-.22,.92,0);const c=new x(new re(.08,.145,.16,14),Fe(16773583,.6,0,{emissive:16766340,emissiveIntensity:.72}));c.position.set(-.22,1.07,0);const l=new Zo(16765572,.75,4.2,1.6);l.position.set(-.22,1.02,0);const d=new x(new re(.042,.034,.07,12),Si);d.position.set(.24,.82,.12),e.add(r,o,c,l,d)}else if(n==="flowers"){const r=new x(new re(.055,.082,.18,14),new vt({color:3893870,roughness:.2,clearcoat:.65}));r.position.set(0,.875,0),e.add(r);const o=[9120810,13193800,15906156,5406529];for(let l=0;l<7;l++){const d=l/7*Math.PI*2,f=new x(new be(.052,10,8),Fe(o[l%4],.75));f.position.set(Math.cos(d)*.075,1.01+l%2*.045,Math.sin(d)*.075),e.add(f)}const c=bn("donut");c.scale.setScalar(.85),c.position.set(.28,.785,.14),e.add(c)}else{const r=bn("dirty_plate");r.position.set(.18,.785,.06);const o=new x(new re(.042,.034,.072,12),Si);o.position.set(-.22,.82,-.08),e.add(r,o)}return e}function sd(n,e){const t=new Oe,i=Fe(6269083,.48),s=3,a=Fe(16511972,.8),r=new x(new q(.22,2.58,.36),i);r.position.set(-s/2+.11,1.29,0),r.castShadow=!0;const o=r.clone();o.position.x=s/2-.11;const c=new x(new q(s+.24,.24,.4),i);c.position.set(0,2.6,0),c.castShadow=!0;const l=new x(new q(s+.2,.52,.3),a);l.position.set(0,2.96,0);const d=new x(new q(s,.06,.44),$t);d.position.set(0,.03,0),t.add(r,o,c,l,d);function f(h){const _=new Oe,y=1.26,m=2.46;_.position.set(h*(s/2-.22),.04,0);const p=new Oe,v=new x(new q(y,.92,.075),i);v.position.set(-h*(y/2),.46,0),v.castShadow=!0;const b=new x(new q(y,.18,.075),i);b.position.set(-h*(y/2),m-.09,0);const w=new x(new q(.14,m,.075),i);w.position.set(-h*.07,m/2,0);const P=new x(new q(.14,m,.075),i);P.position.set(-h*(y-.07),m/2,0);const S=new x(new q(y-.26,1.38,.02),nr);S.position.set(-h*(y/2),1.6,0);const g=new x(new q(.045,1.38,.045),i);g.position.set(-h*(y/2),1.6,0);const T=new x(new q(y-.26,.045,.045),i);T.position.set(-h*(y/2),1.35,0);const R=T.clone();R.position.y=1.85;const M=new x(new q(.04,.18,.1),ss);return M.position.set(-h*(y-.12),1.05,.055),p.add(v,b,w,P,S,g,T,R,M),_.add(p),_.rotation.y=h*.58,_}t.add(f(-1),f(1));const u=new x(new q(.68,.24,.04),Ft);return u.position.set(0,2.28,.16),t.add(u),t.position.set(n,0,e),t}function Vc(n,e,t,i,s,a){const r=new Oe,o=new x(new q(t,.96,.3),i);o.position.set(0,.48,0),o.castShadow=!0,o.receiveShadow=!0;const c=new x(new q(t,.62,.3),i);c.position.set(0,2.91,0),c.castShadow=!0;const l=.62;for(const b of[-t/2+l/2,t/2-l/2]){const w=new x(new q(l,1.66,.3),i);w.position.set(b,1.79,0),w.castShadow=!0,r.add(w)}const d=new x(new q(t-.8,.085,.42),Ei);d.position.set(0,.98,a*.04),d.castShadow=!0;const f=new x(new q(t-.88,.075,.34),Ft);f.position.set(0,2.58,0);const u=new x(new q(.065,1.62,.12),Ft);u.position.set(0,1.78,0),u.castShadow=!0;const h=new x(new q(t-1.2,.055,.1),Ft);h.position.set(0,1.84,0),h.castShadow=!0;const _=new x(new q(t-1.24,1.56,.015),nr);_.position.set(0,1.78,0),r.add(o,c,d,f,u,h,_);const y=a*.24,m=new x(new re(.025,.025,t-.35,8),$t);m.rotation.z=Math.PI/2,m.position.set(0,2.68,y);for(const b of[-(t-.32)/2,(t-.32)/2]){const w=new x(new be(.048,10,8),$t);w.position.set(b,2.68,y),r.add(w)}r.add(m);const p=new He({map:s,roughness:.94,side:Xt});function v(b){const w=new kt(.88,1.78,22,6),P=w.attributes.position;for(let g=0;g<P.count;g++){const T=P.getX(g),M=(P.getY(g)+.89)/1.78,k=Math.sin((T+.44)*Math.PI*7)*.048,L=(1-M)*.06*(T>0?1:-1);P.setX(g,T+L*.4),P.setZ(g,k+(1-M)*.025)}w.computeVertexNormals();const S=new x(w,p);return S.position.set(b*(t/2-1.04),1.8,y),S.castShadow=!0,S}return r.add(v(-1),v(1)),r.position.set(n,0,e),r}function Hf(){const n=new Oe,e=new x(new q(.95,.045,.24),Ei);e.castShadow=!0,n.add(e);for(const a of[-.32,.32]){const r=new x(new q(.04,.16,.18),$t);r.position.set(a,-.1,-.02),r.rotation.x=.28,n.add(r)}const t=new x(new re(.068,.054,.12,12),Si);t.position.set(.28,.082,0),n.add(t);for(let a=0;a<4;a++){const r=new x(new Vn(.024,.24,5),Fe(a%2===0?5407300:7250004,.65));r.position.set(.28+(a-1.5)*.025,.22,a%2*.02-.01),r.rotation.z=(a-1.5)*.14,n.add(r)}const i=[13197900,6269083,14988636];for(let a=0;a<3;a++){const r=new x(new q(.045,.2+a*.02,.15),Fe(i[a],.8));r.position.set(-.34+a*.052,.12+a*.01,0),n.add(r)}const s=new x(new re(.042,.038,.088,12),Si);return s.position.set(.02,.068,.02),n.add(s),n}function qr(n,e=.56,t=.68){const i=new Oe,s=new x(new q(e+.06,t+.06,.045),Ft);s.castShadow=!0;const a=new x(new kt(e,t),new He({map:WS(n),roughness:.78}));return a.position.z=.025,i.add(s,a),i}function nw(){const n=new Oe,e=new x(new re(.32,.32,.055,28),Ft);e.rotation.x=Math.PI/2;const t=new x(new Go(.285,28),new He({map:ZS(),roughness:.55}));return t.position.z=.03,n.add(e,t),n}function Gf(n){const e=new Oe,t=new x(new q(2.15,1.42,.08),Ft);t.castShadow=!0;const i=new x(new kt(1.96,1.24),new He({map:GS(n),roughness:.9}));i.position.z=.045;const s=new x(new q(1.8,.045,.09),$t);s.position.set(0,-.68,.06);const a=new x(new re(.012,.012,.1,6),Fe(16775920,.9));return a.rotation.z=Math.PI/2,a.position.set(.3,-.645,.075),e.add(t,i,s,a),e}function iw(n,e){const t=new Oe;if(n==="prep"){if(e==="board"){const i=new x(new q(.64,.052,.48),Fe(14990468,.62));i.position.y=.91;const s=bn("tomato");s.position.set(-.15,.935,.04);const a=new x(new q(.18,.22,.16),$t);a.position.set(.24,.99,-.18);const r=new x(new q(.28,.012,.068),Fe(14476006,.18,.85));r.position.set(.1,.945,.08),r.rotation.y=.45;const o=new x(new q(.1,.022,.032),$t);o.position.set(.26,.95,.01),o.rotation.y=.45,t.add(i,s,a,r,o)}else if(e==="mill"){const i=new x(new re(.32,.34,.08,18),Ft);i.position.y=.92;const s=new x(new re(.26,.28,.16,18),Fe(10265254,.88));s.position.y=1.03;const a=new x(new re(.22,.22,.14,18),Fe(12172994,.82));a.position.y=1.18;const r=new x(new re(.024,.024,.18,8),$t);r.position.set(.14,1.32,0),t.add(i,s,a,r)}else if(e==="jar")for(const[i,s,a,r]of[[-.18,0,1,13193792],[.2,.08,.78,6269083]]){const o=new x(new re(.16*a,.2*a,.38*a,18),new vt({color:10641212,roughness:.36,clearcoat:.35}));o.position.set(i,.88+.19*a,s);const c=new x(new re(.17*a,.18*a,.07*a,18),Fe(r,.9));c.position.set(i,.88+.37*a,s);const l=new x(new _n(.165*a,.012,6,16),Fe(15254664,.8));l.rotation.x=Math.PI/2,l.position.set(i,.88+.345*a,s),t.add(o,c,l)}else if(e==="slicer"){const i=new x(new q(.42,.06,.34),Ft);i.position.set(-.14,.91,0);const s=new x(new q(.28,.14,.24),Fe(15067370,.28,.65));s.position.set(-.16,1,-.02);const a=new x(new re(.14,.14,.02,20),Fe(13950434,.18,.88));a.rotation.x=Math.PI/2,a.position.set(-.16,1.05,.11);const r=new x(new q(.22,.03,.22),Si);r.position.set(.02,.955,.12);const o=new x(new re(.1,.12,.24,14),$t);o.position.set(.25,1,-.04);const c=new x(new re(.105,.105,.03,14),Ei);c.position.set(.25,1.13,-.04);const l=new x(new re(.014,.014,.18,8),$t);l.position.set(.25,1.21,-.04),t.add(i,s,a,r,o,c,l)}else{const i=new x(new re(.24,.2,.17,18),Fe(13204290,.26,.72));i.position.set(-.08,.96,0);const s=new x(new re(.21,.21,.02,16),new vt({color:14237478,roughness:.12,clearcoat:.8}));s.position.set(-.08,1.04,0);const a=new x(new re(.09,.06,.07,12),Si);a.position.set(.26,.92,.12),t.add(i,s,a)}return t}if(n==="sink"){const i=new x(new q(.72,.1,.56),Si);i.position.y=.88;const s=new x(new q(.6,.02,.44),new vt({color:8377068,roughness:.1,transparent:!0,opacity:.82}));s.position.y=.925;const a=new x(new re(.024,.024,.28,10),ss);a.position.set(0,1.05,-.22);const r=new x(new _n(.08,.02,8,12,Math.PI),ss);r.position.set(0,1.18,-.14),r.rotation.y=Math.PI/2;const o=new x(new re(.036,.038,.12,10),Fe(6269083,.3));return o.position.set(.28,.95,-.16),t.add(i,s,a,r,o),t}if(e==="copperpot"){const i=new x(new re(.32,.34,.08,18),Fe(3815478,.6));i.position.y=.91;const s=new x(new re(.3,.25,.24,22),Fe(14456644,.22,.78));s.position.y=1.05;const a=new x(new re(.27,.27,.03,20),new vt({color:14237220,roughness:.14,clearcoat:.75}));a.position.y=1.16;const r=new x(new re(.075,.11,.38,16),Fe(15050068,.2,.8));r.position.y=1.28;const o=new x(new _n(.055,.015,6,12),ss);o.position.set(-.31,1.07,0);const c=o.clone();c.position.x=.31,t.add(i,s,a,r,o,c)}else if(e==="claypot"){const i=new x(new re(.26,.28,.05,16),Fe(3814706,.75));i.position.y=.9;const s=new x(new re(.24,.21,.22,18),new vt({color:9327410,roughness:.42,clearcoat:.25}));s.position.y=1.02;const a=new x(new be(.23,16,10,0,Math.PI*2,0,Math.PI*.5),new vt({color:12678213,roughness:.36,clearcoat:.3}));a.position.y=1.1;const r=new x(new be(.045,10,8),Fe(5386267,.6));r.position.y=1.32,t.add(i,s,a,r)}else if(e==="oven"){const i=new x(new q(.86,.34,.78),Fe(12545360,.8));i.position.y=1.04;const s=new x(new be(.42,18,12,0,Math.PI*2,0,Math.PI*.55),Fe(13204316,.76));s.position.y=1.2;const a=new x(new re(.18,.18,.22,14),Fe(2824979,.92));a.rotation.x=Math.PI/2,a.position.set(0,1.12,.34);const r=new x(new q(.28,.12,.04),Fe(16751678,.3,0,{emissive:16740384,emissiveIntensity:1.35}));r.position.set(0,1.06,.42);const o=new x(new re(.08,.09,.52,12),Fe(7227192,.82));o.position.set(-.22,1.68,-.14),t.add(i,s,a,r,o)}else if(e==="fryer"){const i=new x(new q(.68,.24,.62),Fe(12371660,.24,.78));i.position.y=.98;const s=new x(new q(.56,.03,.5),new vt({color:15774256,roughness:.14,clearcoat:.8}));s.position.y=1.095;const a=new x(new q(.055,.045,.28),Fe(3813934,.6));a.position.set(0,1.135,.34),a.rotation.x=-.32,t.add(i,s,a)}else if(e==="grill"){const i=new x(new q(.8,.22,.6),Fe(4868686,.6,.45));i.position.y=.98;const s=new x(new q(.68,.04,.46),Fe(16739118,.4,0,{emissive:16734746,emissiveIntensity:1.05}));s.position.y=1.09,t.add(i,s);for(let a=0;a<4;a++){const r=new x(new re(.012,.012,.58,6),ss);r.rotation.x=Math.PI/2,r.position.set(-.22+a*.145,1.145,0),t.add(r)}}else{const i=e==="noodle"?13620956:3093048,s=new x(new q(.72,.06,.68),Fe(4210756,.65,.4));s.position.y=.9;const a=new x(new re(.32,.22,.19,20),Fe(i,.3,.72));a.position.y=1;const r=new x(new re(.28,.28,.02,18),new vt({color:e==="noodle"?16313536:8145451,roughness:.18,clearcoat:.6}));r.position.y=1.08;const o=new x(new re(.024,.028,.28,8),$t);o.rotation.z=Math.PI*.36,o.position.set(.36,1.1,0),t.add(s,a,r,o)}return t}function sw(){const n=new Oe,e=[{x:6,w:6.2,h:4.8,wall:16444370,awning:13196876},{x:13.5,w:6.8,h:5.2,wall:15134694,awning:6269083},{x:21,w:6.5,h:4.6,wall:16244432,awning:14458956}];for(const r of e){const o=new x(new q(r.w,r.h,2.2),Fe(r.wall,.85));o.position.set(r.x,r.h/2,-2.6);const c=new x(new q(r.w+.4,.42,2.6),Fe(11035722,.8));c.position.set(r.x,r.h+.2,-2.5);const l=new x(new q(r.w-.8,.14,1.2),Fe(r.awning,.82));l.position.set(r.x,2.45,-1.05),l.rotation.x=.28,n.add(o,c,l);for(const d of[-r.w*.26,r.w*.26]){const f=new x(new q(1.1,1.2,.08),Fe(10471640,.25));f.position.set(r.x+d,3.6,-1.48);const u=new x(new q(1.24,1.34,.05),Fe(16512228,.8));u.position.set(r.x+d,3.6,-1.5),n.add(u,f)}}for(const r of[9.5,20.5]){const o=new x(new re(.06,.09,3.2,8),Fe(3818048,.55,.6));o.position.set(r,1.6,3);const c=new x(new be(.18,12,10),Fe(16774356,.2,0,{emissive:16766340,emissiveIntensity:.7}));c.position.set(r,3.25,3),n.add(o,c)}const t=new Oe,i=new x(new q(.62,.88,.05),Ft);i.rotation.x=-.18,i.position.set(0,.44,.08);const s=new x(new q(.62,.88,.05),Ft);s.rotation.x=.18,s.position.set(0,.44,-.08);const a=new x(new kt(.5,.66),Fe(2634798,.92));return a.position.set(0,.48,.115),a.rotation.x=-.18,t.add(i,s,a),t.position.set(16.7,.01,4.9),t.rotation.y=-.35,n.add(t),n}function aw(){const n=new Oe,e=Fe(9343380,.9);for(let o=0;o<8;o++){const c=o/8*Math.PI*2,l=new x(new Wo(.11,0),e);l.scale.set(1.2,.72,1),l.position.set(Math.cos(c)*.36,.06,Math.sin(c)*.36),l.castShadow=!0,l.receiveShadow=!0,n.add(l)}const t=new x(new re(.24,.28,.05,12),Fe(16740902,.55,0,{emissive:16738336,emissiveIntensity:1.15}));t.position.y=.03,n.add(t);const i=Fe(7030571,.9);for(let o=0;o<3;o++){const c=o/3*Math.PI*2+.3,l=new x(new re(.024,.03,1.12,7),i);l.position.set(Math.cos(c)*.22,.5,Math.sin(c)*.22),l.rotation.z=-Math.cos(c)*.36,l.rotation.x=Math.sin(c)*.36,l.castShadow=!0,n.add(l)}const s=new x(new re(.24,.19,.22,18),Fe(3093304,.42,.7));s.position.y=.44,s.castShadow=!0;const a=new x(new re(.2,.2,.025,16),new vt({color:14641973,roughness:.18,clearcoat:.65}));a.position.y=.54;const r=new x(new re(.012,.012,.4,6),Fe(3817026,.4,.8));return r.position.y=.72,n.add(s,a,r),n}function ir(n){n.traverse(e=>{if(!e.userData?.sharedAsset&&(e instanceof x||e instanceof Dh)){e instanceof x&&e.geometry?.dispose();const t=Array.isArray(e.material)?e.material:[e.material];for(const i of t)!i||i.userData?.sharedMat||("map"in i&&i.map&&i.map instanceof cn&&i.map.dispose(),i.dispose())}})}function wp(n,e=14676472){const t=new fa(n),i=new lr;i.background=new et(e);const s=new x(new kt(24,24),new qt({color:16775920,side:Xt}));s.position.set(0,9,0),s.rotation.x=Math.PI/2;const a=new x(new be(3.2,12,10),new qt({color:16773056}));a.position.set(-6,7,8);const r=new x(new kt(24,24),new qt({color:10074750,side:Xt}));r.position.set(0,-6,0),r.rotation.x=Math.PI/2,i.add(s,a,r);const o=t.fromScene(i,.04);return ir(i),t.dispose(),o.texture}function zd(n,e=5024153){const t=new Oe,i=new He({color:9068347,roughness:.78}),s=new He({color:e,roughness:.56}),a=new x(new re(.065,.08,1.95,10),i);a.position.set(-.62,.975,0),a.castShadow=!0;const r=a.clone();r.position.x=.62;const o=new x(new q(1.52,.14,.16),s);o.position.set(0,1.95,0),o.castShadow=!0;const c=document.createElement("canvas");c.width=512,c.height=128;const l=c.getContext("2d");l.fillStyle="#fdf4e1",l.fillRect(0,0,512,128),l.strokeStyle="#6d4c31",l.lineWidth=10,l.strokeRect(8,8,496,112),l.fillStyle="#2d4739",l.font='bold 46px system-ui, "PingFang SC", "Noto Sans CJK SC", sans-serif',l.textAlign="center",l.textBaseline="middle",l.fillText(n.slice(0,10),256,66);const d=new Sa(c);d.colorSpace=on;const f=new x(new q(1.18,.34,.07),new He({map:d,roughness:.62}));f.position.set(0,1.62,0),f.castShadow=!0;const u=new x(new be(.11,12,10),new He({color:16773830,emissive:16765562,emissiveIntensity:.95,roughness:.3}));return u.position.set(.62,1.66,.12),t.add(a,r,o,f,u),t}function ga(n,e="rgba(255, 250, 238, 0.92)",t="#2d241c"){const i=document.createElement("canvas");i.width=256,i.height=64;const s=i.getContext("2d");s.clearRect(0,0,256,64);const a=24;s.fillStyle=e,s.beginPath(),s.moveTo(a+12,10),s.lineTo(244-a,10),s.quadraticCurveTo(244,10,244,10+a),s.lineTo(244,54-a),s.quadraticCurveTo(244,54,244-a,54),s.lineTo(a+12,54),s.quadraticCurveTo(12,54,12,54-a),s.lineTo(12,10+a),s.quadraticCurveTo(12,10,a+12,10),s.closePath(),s.fill(),s.strokeStyle="rgba(95, 68, 42, 0.28)",s.lineWidth=3,s.stroke(),s.fillStyle=t,s.font='bold 28px system-ui, "PingFang SC", "Noto Sans CJK SC", sans-serif',s.textAlign="center",s.textBaseline="middle",s.fillText(n.slice(0,12),128,33);const r=new Sa(i);r.colorSpace=on;const o=new kh({map:r,transparent:!0,depthTest:!1}),c=new Dh(o);return c.scale.set(1.42,.355,1),c.renderOrder=20,c}function Hd(n){return n==="dish"||n==="drink"?"dish":n==="dirty_plate"?"dirty_plate":n==="seed"||n==="tool_farm"?"seed":"croissant"}function Ht(n,e=.72,t=0,i){return new He({color:n,roughness:e,metalness:t,...i})}function rw(n){const e=new fa(n),t=new lr;t.background=new et(16182232);const i=new x(new kt(20,20),new qt({color:16775398,side:Xt}));i.position.set(0,8,0),i.rotation.x=Math.PI/2;const s=new x(new be(2.8,12,10),new qt({color:16773056}));s.position.set(-4,5,9);const a=new x(new kt(20,20),new qt({color:14263922,side:Xt}));a.position.set(0,-6,0),a.rotation.x=Math.PI/2,t.add(i,s,a);const r=e.fromScene(t,.04);return ir(t),e.dispose(),r.texture}function ow(n,e){const t=new lr;t.background=new et(14609909),t.fog=new cr(15919320,24,54),t.environment=rw(e),"environmentIntensity"in t&&(t.environmentIntensity=.42);const i=new Cd(16775920,14201480,1.32);t.add(i);const s=new Id(16773067,2.8);s.position.set(10,14,21),s.target.position.set(15,0,9),s.castShadow=!0,s.shadow.mapSize.set(2048,2048),s.shadow.camera.near=2,s.shadow.camera.far=48,s.shadow.camera.left=-16,s.shadow.camera.right=16,s.shadow.camera.top=14,s.shadow.camera.bottom=-14,s.shadow.bias=-45e-5,t.add(s,s.target);const a=[];for(const N of n.lamps){const $=new Zo(16766608,.95,8.5,1.6);$.position.set(N.x,2.95,N.y),t.add($),a.push($)}const r=new Oe,o=new Oe;t.add(r,o);const c=OS(6,3.4),l=FS(2,1),d=VS(),f=HS(),u=xp(14,2),h=Bd(14,10),_=new x(new kt(44,34),new He({map:h,roughness:.92}));_.rotation.x=-Math.PI/2,_.position.set(15.5,-.02,11),_.receiveShadow=!0,t.add(_);const y=new x(new kt(34,3.2),new He({map:u,roughness:.86}));y.rotation.x=-Math.PI/2,y.position.set(15.5,.005,4.2),y.receiveShadow=!0,t.add(y);const m=new x(new q(34,.24,2.4),Ht(12944748,.82));m.position.set(15.5,.1,1.6),m.receiveShadow=!0,t.add(m);const p=new x(new q(34,.02,.16),Ht(16238932,.65));p.position.set(15.5,.22,.55),t.add(p);for(const N of[-.15,.25]){const $=new x(new q(34,.06,.08),Ht(8160394,.45,.45));$.position.set(15.5,.03,N),t.add($)}t.add(sw());const v=new x(new q(15.2,.06,8),new He({map:c.map,bumpMap:c.bumpMap,bumpScale:.02,roughness:.56}));v.position.set(15,.01,9.5),v.receiveShadow=!0,t.add(v);const b=new x(new kt(4.4,2.6),new He({map:d.map,bumpMap:d.bumpMap,bumpScale:.015,roughness:.92}));b.rotation.x=-Math.PI/2,b.position.set(10.6,.046,11.2),b.receiveShadow=!0,t.add(b);const w=new vt({color:7259101,roughness:.12,clearcoat:.7,transparent:!0,opacity:.9}),P=new x(new q(5,.05,3),w);P.position.set(20,.01,17),t.add(P);const S=new x(new q(2.2,.05,16),w);S.position.set(28.5,.01,13.5),t.add(S);const g=new x(new q(3.6,.14,2.2),Ht(12684892,.72));g.position.set(28.5,.08,17.5),g.castShadow=!0,g.receiveShadow=!0,t.add(g);const T=new He({map:l.map,bumpMap:l.bumpMap,bumpScale:.016,roughness:.76}),R=Ht(14000744,.6);function M(N,$,C,z,K=3.2,ae=t){const oe=new x(new q(C,K,z),T);oe.position.set(N,K/2,$),oe.castShadow=!0,oe.receiveShadow=!0,ae.add(oe)}t.add(Vc(10.5,5.85,5,T,f,1)),M(7.78,5.85,.56,.3,3.2),M(13.25,5.85,.56,.3,3.2),t.add(sd(15,5.85)),M(19.45,5.85,5.9,.3,3.2),r.add(Vc(10.5,13.15,6,T,f,-1)),r.add(sd(15,13.15)),r.add(Vc(19.5,13.15,6,T,f,-1));const k=new x(new q(15.2,.12,.32),R);k.position.set(15,.08,13.15),k.receiveShadow=!0,t.add(k),M(7.55,9.5,.3,7.6),M(22.45,9.5,.3,7.6);const L=Ht(12946770,.65),D=new x(new q(5.9,.14,.06),L);D.position.set(10.5,.1,6.02);const G=D.clone();G.position.set(19.45,.1,6.02),t.add(D,G);const U=Gf("bakery");U.position.set(17.95,2.02,6.05);const V=Gf("kitchen");V.position.set(20.32,2.02,6.05);const H=nw();H.position.set(15,2.94,6.03),H.scale.setScalar(.86);const J=qr(0,.44,.56);J.position.set(13.2,1.98,6.02);const Y=qr(1,.58,.68);Y.rotation.y=Math.PI/2,Y.position.set(7.73,2.15,9.45);const ee=qr(2,.44,.52);ee.rotation.y=Math.PI/2,ee.position.set(7.73,1.72,10.18);const de=qr(3,.48,.56);de.rotation.y=Math.PI/2,de.position.set(7.73,2.28,8.75);const Ee=Hf();Ee.rotation.y=Math.PI/2,Ee.position.set(7.82,1.38,9.45);const je=Hf();je.position.set(19.1,1.16,6.14),je.scale.setScalar(1.08),t.add(U,V,H,J,Y,ee,de,Ee,je);const j=new x(new kt(15.2,7.6),Ht(16512230,.9));j.rotation.x=Math.PI/2,j.position.set(15,3.24,9.5),j.castShadow=!1,o.add(j);for(const N of[9.6,12.6,15.6,18.6,21]){const $=new x(new q(.18,.16,7.6),R);$.position.set(N,3.16,9.5),$.castShadow=!1,o.add($)}for(const N of n.lamps){const $=new x(new re(.28,.3,.06,20),R);$.position.set(N.x,3.2,N.y);const C=new x(new be(.23,18,12,0,Math.PI*2,0,Math.PI*.55),Ht(16774876,.35,0,{emissive:16766340,emissiveIntensity:.92}));C.rotation.x=Math.PI,C.position.set(N.x,3.18,N.y),o.add($,C)}const ge=document.createElement("canvas");ge.width=128,ge.height=256;const Se=ge.getContext("2d"),Le=Se.createLinearGradient(0,0,128,0);Le.addColorStop(0,"rgba(255,238,184,0)"),Le.addColorStop(.28,"rgba(255,238,184,0.85)"),Le.addColorStop(.5,"rgba(255,238,184,1)"),Le.addColorStop(.72,"rgba(255,238,184,0.85)"),Le.addColorStop(1,"rgba(255,238,184,0)"),Se.fillStyle=Le,Se.fillRect(0,0,128,256),Se.globalCompositeOperation="destination-in";const he=Se.createLinearGradient(0,0,0,256);he.addColorStop(0,"rgba(255,255,255,0)"),he.addColorStop(.22,"rgba(255,255,255,0.9)"),he.addColorStop(.78,"rgba(255,255,255,0.55)"),he.addColorStop(1,"rgba(255,255,255,0)"),Se.fillStyle=he,Se.fillRect(0,0,128,256);const We=new Sa(ge),Nt=new qt({map:We,transparent:!0,opacity:.14,depthWrite:!1,blending:qc,side:Xt}),De=[];for(const N of[10.4,15,19.3]){const $=new x(new kt(2.6,4.6),Nt);$.position.set(N,1.55,11.1),$.rotation.set(-.55,.35,.25),t.add($),De.push($)}const ht=Xr(1);ht.rotation.y=Math.PI/2,ht.position.set(7.92,.04,7.6);const wt=Xr(2);wt.rotation.y=Math.PI/2,wt.position.set(7.92,.04,11.35);const it=Xr(3);it.rotation.y=-Math.PI/2,it.position.set(22.08,.04,8.6);const Zt=Xr(4);Zt.rotation.y=-Math.PI/2,Zt.position.set(22.08,.04,11.65),t.add(ht,wt,it,Zt);function Et(N,$,C=1){const z=new Oe,K=new x(new re(.24,.17,.38,16),Ht(16249318,.58));K.position.y=.19,K.castShadow=!0;const ae=new x(new re(.22,.22,.03,14),Ht(5387810,.95));ae.position.y=.37;const oe=new x(new re(.03,.042,1.15,8),Ht(8148020,.85));oe.position.y=.82,z.add(K,ae,oe);const fe=Ht(5209660,.52);for(let Ce=0;Ce<9;Ce++){const se=Ce/9*Math.PI*2,Ke=.72+Ce%3*.26,Ae=new x(new be(.22,12,8),fe);Ae.scale.set(1.25,.24,.82),Ae.position.set(Math.cos(se)*.24,Ke,Math.sin(se)*.24),Ae.rotation.set(.2,-se,Math.cos(se)*.35),Ae.castShadow=!0,z.add(Ae)}z.scale.setScalar(C),z.position.set(N,.04,$),t.add(z)}Et(8.42,9.75,.86),Et(21.45,6.55,.96),Et(16.75,6.45,.82),Et(8.55,12.55,.92);for(const N of n.trees){const $=new x(new re(.18,.24,1.6,8),Ht(9068347,.85));$.position.set(N.x,.8,N.y),$.castShadow=!0;const C=new x(new be(1.18,16,12),Ht(7186003,.82));C.position.set(N.x,2.25,N.y),C.castShadow=!0,t.add($,C)}const dn=Gc({frontStyle:"cubby"});dn.position.set(12,.04,9);const Tt=tw();Tt.position.set(0,.88,0),dn.add(Tt),t.add(dn);const sn=new Oe,Bt=new x(new re(.42,.4,.045,20),R);Bt.position.y=.36,Bt.receiveShadow=!0,Bt.castShadow=!0,sn.add(Bt);const yn=new re(.032,.024,.34,10),Cn=Ht(11895373,.68);for(const[N,$]of[[-.24,-.24],[.24,-.24],[-.24,.24],[.24,.24]]){const C=new x(yn,Cn);C.position.set(N,.17,$),C.castShadow=!0,sn.add(C)}const an=new x(new q(.58,.028,.44),R);an.position.y=.395,an.rotation.y=.22,an.receiveShadow=!0,an.castShadow=!0,sn.add(an);for(const[N,$,C]of[["donut",-.14,-.08],["cookie",.14,-.05],["cupcake",.01,.1]]){const z=bn(N);z.scale.setScalar(.88),z.position.set($,.41,C),sn.add(z)}sn.position.set(11.85,.04,11.95),t.add(sn);const B=new Map,un=new Map,Mt=[];function At(N,$){N.itemsGroup.clear();const C=Math.max(0,Math.min(N.capacity,$));for(let K=0;K<C;K++){const ae=N.slots[K];if(!ae)continue;const oe=bn(N.foodKind);oe.position.copy(ae),oe.rotation.y=(K*37%10-5)*.04,N.itemsGroup.add(oe)}const z=N.plaqueMat.map;N.plaqueMat.map=Sp(N.icon,N.itemName,C,N.capacity),N.plaqueMat.needsUpdate=!0,z?.dispose()}for(const N of n.props)if(!(N.kind==="water"||N.kind==="bridge")){if(N.kind==="plot"){const $=n.crops.find(z=>`plot_${z.x}_${z.y}`===N.id),C=new x(new q(.92,.12,.92),Ht($?.watered?7029542:10185539,.9));if(C.position.set(N.x,.04,N.y),C.receiveShadow=!0,$&&$.stage>=1){const z=$.stage===2?$.crop==="potato"?(()=>{const K=new Oe;for(const[ae,oe,fe]of[[-.14,-.06,.11],[.12,.08,.12],[.02,-.14,.09]]){const Ce=new x(new be(fe,10,8),Ht(13212766,.8));Ce.scale.set(1.2,.8,.95),Ce.position.set(ae,.06,oe),K.add(Ce)}return K})():bn("tomato"):new x(new be(.14,10,8),Ht(6925392,.72));z.position.set(0,.1,0),C.add(z)}t.add(C),B.set(N.id,C);continue}if(N.kind==="tray"){const $=N.id.includes("cupcake")?"cupcake":N.id.includes("waffle")?"waffle":N.id.includes("tomato")?"tomato":"croissant",C=$==="cupcake"?"🧁":$==="waffle"?"🧇":$==="tomato"?"🍅":"🥐",z=Gc({frontStyle:"medallion",medallionKind:$==="cupcake"?"cupcake":$==="waffle"?"waffle":$==="tomato"?"tomato":"croissant"});z.position.set(N.x,.04,N.y);const K=ew(z,N,$,C);At(K,N.trayInfo?.count??8),un.set(N.id,K),t.add(z),B.set(N.id,z);continue}if(N.kind==="stove"&&N.stationId==="campfire"){const $=aw();$.position.set(N.x,.02,N.y),t.add($);const C=new x(new be(.1,8,8),new qt({color:16775920,transparent:!0,opacity:.34}));C.position.set(N.x,.95,N.y),t.add(C),Mt.push({mesh:C,baseX:N.x,baseZ:N.y,phase:N.x*1.1+N.y}),B.set(N.id,$);continue}if(N.kind==="prep"||N.kind==="stove"||N.kind==="sink"){const $=Gc({frontStyle:N.kind==="prep"||N.x%2===0?"drawers":"cubby"});if($.position.set(N.x,.04,N.y),$.add(iw(N.kind,N.stationId)),N.kind==="stove"){const C=new x(new be(.11,8,8),new qt({color:16775920,transparent:!0,opacity:.36}));C.position.set(N.x,1.38,N.y),t.add(C),Mt.push({mesh:C,baseX:N.x,baseZ:N.y,phase:N.x*1.3+N.y})}t.add($),B.set(N.id,$);continue}if(N.kind==="table_order"||N.kind==="table_dirty"||N.kind==="table_empty"){const $=zf(N.kind==="table_dirty"?"dirty":"lamp");$.position.set(N.x,.04,N.y),t.add($),B.set(N.id,$);continue}if(N.kind==="sign"||N.kind==="board"){const $=new Oe,C=new x(new q(.12,1.35,.12),Ht(9330747,.76));C.position.y=.675;const z=new x(new q(.92,.62,.08),Ht(N.kind==="sign"?16182228:13013596,.7));z.position.y=1.25,z.castShadow=!0,$.add(C,z),$.position.set(N.x,.02,N.y),t.add($),B.set(N.id,$);continue}if(N.kind==="portal"){const $=zd(N.label,6269083);$.position.set(N.x,.02,N.y),N.id==="bridge_east"&&($.rotation.y=-Math.PI/2),t.add($),B.set(N.id,$)}}const pe=new qt({color:3794783,transparent:!0,opacity:.48,depthWrite:!1}),xt=new Oe;xt.visible=!1,t.add(xt);function Ge(N){xt.clear();const $=bn(N);$.traverse(C=>{C instanceof x&&(C.material=pe,C.castShadow=!1)}),$.scale.setScalar(1.22),xt.add($)}let $e=null;const I=new x(new wa(.46,.57,32),new qt({color:3794783,transparent:!0,opacity:.78,side:Xt}));I.rotation.x=-Math.PI/2,I.position.y=.065,I.visible=!1,t.add(I);const E=[];function W(N,$,C,z){const K=bn(C);K.position.copy(N),t.add(K);const ae=new O($.x,$.kind==="tray"?1.04:1.08,$.y);E.push({mesh:K,start:N.clone(),end:ae,t:0,duration:.28,onDone:z})}function ce(N){const $=un.get(N.id);!$||!N.trayInfo||At($,N.trayInfo.count)}function ie(N,$){const C=n.crops.find(K=>K.x===N&&K.y===$),z=B.get(`plot_${N}_${$}`);if(!(!C||!(z instanceof x))){z.material instanceof He&&z.material.color.setHex(C.watered?7029542:10185539);for(const K of[...z.children])z.remove(K),ir(K);if(C.stage>=1){const K=C.stage===2?C.crop==="potato"?(()=>{const ae=new Oe;for(const[oe,fe,Ce]of[[-.14,-.06,.11],[.12,.08,.12],[.02,-.14,.09]]){const se=new x(new be(Ce,10,8),Ht(13212766,.8));se.scale.set(1.2,.8,.95),se.position.set(oe,.06,fe),ae.add(se)}return ae})():bn("tomato"):new x(new be(.14,10,8),Ht(6925392,.72));K.position.set(0,.1,0),z.add(K)}}}function ue(N){const $=n.props.find(K=>K.id===N);if(!$)return;const C=B.get(N);C&&(t.remove(C),ir(C));const z=zf($.kind==="table_dirty"?"dirty":"lamp");z.position.set($.x,.04,$.y),t.add(z),B.set(N,z)}function me(N,$,C,z,K){if(!N){xt.visible=!1,I.visible=!1;return}if(I.visible=z==="3p",I.visible){I.position.set(N.x,.065,N.y);const oe=1+Math.sin(K*5)*.06;I.scale.set(oe,oe,1)}if(N.kind==="tray"||N.kind==="prep"||N.kind==="stove"||N.kind==="table_order"||N.kind==="sink"){const oe=un.get(N.id),fe=oe?oe.foodKind:C??Hd($);$e!==fe&&(Ge(fe),$e=fe),xt.visible=!0;let Ce=N.x,se=N.kind==="table_order"?.85:N.stationId==="campfire"?.65:1.04,Ke=N.y;if(oe&&N.trayInfo){const Ae=Math.min(oe.capacity-1,Math.max(0,N.trayInfo.count)),_e=oe.slots[Ae];_e&&(Ce=N.x+_e.x,se=.04+_e.y+.025,Ke=N.y+_e.z)}xt.position.set(Ce,se+Math.sin(K*4)*.032,Ke),xt.rotation.y=K*1.1}else xt.visible=!1}function te(N,$,C){C==="day"?(s.color.setHex(16773067),s.intensity=2.85,i.intensity=1.32,t.background.setHex(14609909),a.forEach(z=>z.intensity=.92),De.forEach(z=>z.material.opacity=.14)):C==="dusk"?(s.color.setHex(16760706),s.intensity=2.15,i.intensity=.98,t.background.setHex(16043944),a.forEach(z=>z.intensity=1.8),De.forEach(z=>z.material.opacity=.09)):(s.color.setHex(10467552),s.intensity=.85,i.intensity=.58,t.background.setHex(2766157),a.forEach(z=>z.intensity=3),De.forEach(z=>z.material.opacity=0));for(const z of Mt){const K=(($*.7+z.phase)%1+1)%1,ae=z.baseZ>=14?.62:1.22;z.mesh.position.set(z.baseX+Math.sin($*2+z.phase)*.07,ae+K*.72,z.baseZ+Math.cos($*1.7+z.phase)*.06);const oe=.65+K*.95;z.mesh.scale.setScalar(oe),z.mesh.material.opacity=(1-K)*.34}for(let z=E.length-1;z>=0;z--){const K=E[z];K.t+=N;const ae=Math.min(1,K.t/K.duration);K.mesh.position.lerpVectors(K.start,K.end,ae),K.mesh.position.y+=Math.sin(ae*Math.PI)*.55,K.mesh.rotation.y+=N*7,ae>=1&&(t.remove(K.mesh),K.onDone?.(),E.splice(z,1))}}function ne(N,$){r.visible=!N,o.visible=!$,De.forEach(C=>C.visible=!$)}return{zoneId:"bakery_main",map:n,scene:t,entityMeshes:B,ghostGroup:xt,groundRing:I,setCutaway:ne,updateTrayVisual:ce,updateCropVisual:ie,updateTableVisual:ue,spawnFlyToTarget:W,setHighlight:me,updateEffects:te}}function bt(n,e=.78,t=0,i){return new He({color:n,roughness:e,metalness:t,...i})}function cw(){const n=new Oe,e=new x(new re(.16,.24,1.5,8),bt(8147763,.88));e.position.y=.75,e.castShadow=!0,n.add(e);for(let t=0;t<3;t++){const i=new x(new Vn(1.18-t*.24,1.45-t*.16,9),bt(4619340+t*725512,.82));i.position.y=1.65+t*.82,i.castShadow=!0,n.add(i)}return n}function lw(n=11103301){const e=new Oe,t=new x(new re(.16,.18,.92,10),bt(8082485,.92));t.rotation.z=Math.PI/2,t.position.y=.14,t.castShadow=!0;const i=new x(new be(.22,10,8),bt(6921036,.88));i.scale.set(1.6,.45,.9),i.position.set(.08,.22,.02),e.add(t,i);for(const[s,a,r]of[[-.22,.08,1],[.08,.12,1.25],[.28,-.05,.82]]){const o=new x(new re(.05*r,.065*r,.24*r,8),bt(16116437,.72));o.position.set(s,.26+.08*r,a);const c=new x(new be(.14*r,12,8,0,Math.PI*2,0,Math.PI*.62),bt(n,.56));c.position.set(s,.36+.1*r,a),c.castShadow=!0,e.add(o,c)}return e}function dw(){const n=new Oe,e=new x(new re(.18,.25,1.6,8),bt(8542006,.86));e.position.y=.8,e.castShadow=!0;const t=new x(new be(1.18,14,12),bt(6069065,.82));t.position.y=2.18,t.castShadow=!0,n.add(e,t);const i=bt(14436920,.38);for(const[r,o,c]of[[-.65,2,.76],[.45,2.35,.85],[.12,1.75,.92],[-.3,2.55,.72],[.75,2.05,.45]]){const l=new x(new be(.11,10,8),i);l.position.set(r,o,c),n.add(l)}const s=new x(new re(.32,.24,.32,12),bt(12947538,.8));s.position.set(.45,.16,.65),s.castShadow=!0;const a=new x(new be(.11,10,8),i);return a.position.set(.45,.34,.65),n.add(s,a),n}function uw(){const n=new Oe,e=bt(15787214,.74),t=new x(new re(1.22,1.38,.28,18),e);t.position.y=.14,t.receiveShadow=!0,t.castShadow=!0;const i=new x(new re(.66,.78,.56,16),e);i.position.y=.54,i.castShadow=!0;const s=new x(new re(.56,.38,.42,14),bt(13144143,.82));s.position.y=1.02,s.castShadow=!0;const a=new x(new be(.24,12,10),bt(15042354,.52));a.scale.set(1.15,.85,1.15),a.position.set(-.18,1.28,.04);const r=new x(new be(.14,10,8),bt(14176060,.4));r.position.set(.2,1.26,.14);const o=new x(new Vn(.16,.46,8),bt(15254616,.78));o.position.set(.12,1.36,-.16),o.rotation.z=-.25,n.add(t,i,s,a,r,o),[8571264,15906155,14184012,9226728].forEach((u,h)=>{const _=h/4*Math.PI*2+Math.PI/4,y=new x(new re(.12,.15,1.1,8),e);y.position.set(Math.cos(_)*1.12,.58,Math.sin(_)*1.12),y.castShadow=!0;const m=new x(new Ad(.14,0),bt(u,.25,.15,{emissive:u,emissiveIntensity:.7}));m.position.set(Math.cos(_)*1.12,1.3,Math.sin(_)*1.12),n.add(y,m)});const l=new qt({color:16771222,transparent:!0,opacity:.85}),d=[];for(let u=0;u<6;u++){const h=new x(new be(.055,8,8),l);n.add(h),d.push(h)}const f=ga("四季丰收花篮祭坛","rgba(255, 248, 224, 0.94)","#4c381f");return f.position.set(0,2.25,0),n.add(f),{group:n,motes:d}}function fw(){const n=new Oe,e=new x(new be(.1,10,8,0,Math.PI*2,0,Math.PI/2),bt(14436920,.35)),t=new x(new be(.1,10,8,0,Math.PI*2,Math.PI/2,Math.PI/2),bt(16775920,.35)),i=new x(new re(.015,.015,.24,6),bt(15913307,.4));i.position.y=.16;const s=new x(new wa(.18,.25,20),new qt({color:16777215,transparent:!0,opacity:.55,side:Xt}));return s.rotation.x=-Math.PI/2,s.position.y=.02,n.add(e,t,i,s),n}function hw(n,e){const t=new lr;t.background=new et(14479350),t.fog=new cr(15853780,24,56),t.environment=wp(e,14479350),"environmentIntensity"in t&&(t.environmentIntensity=.45);const i=new Cd(16775398,9349485,1.32),s=new Id(16773064,2.7);s.position.set(-12,22,16),s.castShadow=!0,s.shadow.mapSize.set(2048,2048),s.shadow.camera.left=-22,s.shadow.camera.right=22,s.shadow.camera.top=20,s.shadow.camera.bottom=-20,s.shadow.camera.near=2,s.shadow.camera.far=65,s.shadow.bias=-5e-4,s.shadow.normalBias=.025,s.target.position.set(17,0,12),t.add(i,s,s.target);const a=new x(new kt(54,48),new He({map:Bd(8,7),roughness:.94}));a.rotation.x=-Math.PI/2,a.position.set(12,-.02,12),a.receiveShadow=!0,t.add(a);const r=new x(new q(3.8,.14,24),bt(15917764,.9));r.position.set(24.1,-.04,12.2),r.receiveShadow=!0,t.add(r);const o=new vt({color:5220546,roughness:.1,clearcoat:.9,transparent:!0,opacity:.85}),c=new vt({color:2981534,roughness:.12,clearcoat:.85,transparent:!0,opacity:.9}),l=new x(new kt(5.2,34),o);l.rotation.x=-Math.PI/2,l.position.set(28.2,-.01,12.5);const d=new x(new kt(16,36),c);d.rotation.x=-Math.PI/2,d.position.set(38.8,-.02,12.5),t.add(l,d);const f=new x(new kt(15.2,5.2),o);f.rotation.x=-Math.PI/2,f.position.set(14,.01,4.2),t.add(f);const u=bt(9340540,.88);for(const[U,V,H,J,Y,ee]of[[10.2,1.5,1.4,2.2,1.9,1.5],[14,2.2,.8,3,2.7,1.8],[17.8,1.6,1.4,2.4,2,1.6],[7.4,.9,2.8,1.5,1.1,1.2],[20.8,.85,3,1.4,1,1.3]]){const de=new x(new Wo(1.1,1),u);de.scale.set(J,Y,ee),de.position.set(U,V,H),de.castShadow=!0,de.receiveShadow=!0,t.add(de)}const h=new x(new kt(2.8,4.4),new qt({color:15137023,transparent:!0,opacity:.72,side:Xt}));h.position.set(14,2.2,2.35),h.rotation.x=-.18,t.add(h);const _=[];for(let U=0;U<6;U++){const V=new x(new be(.42,10,8),new qt({color:15793151,transparent:!0,opacity:.36}));t.add(V),_.push({mesh:V,phase:U/6})}const y=new Oe,m=new x(new q(5.2,.16,3),bt(12946770,.72));m.position.set(2.2,.08,12),m.receiveShadow=!0,y.add(m);for(const U of[10.6,13.4]){const V=new x(new q(5.2,.12,.12),bt(9068347,.78));V.position.set(2.2,.75,U),y.add(V)}t.add(y);const p=new x(new q(7.2,.18,2.4),bt(12157516,.74));p.position.set(27.2,.14,13.5),p.receiveShadow=!0,p.castShadow=!0,t.add(p);const v=bt(7228208,.88);for(const U of[24.2,26.2,28.2,30.2])for(const V of[12.45,14.55]){const H=new x(new re(.11,.12,1.35,8),v);H.position.set(U,-.1,V),H.castShadow=!0,t.add(H)}const b=ks({hair:3880242,top:5075850,apron:14467995,bottom:4145994,accent:14912069});b.root.position.set(28.5,.23,12.75),b.root.rotation.y=Math.PI*.72;const w=ga("阿浪 · 老渔夫","rgba(232, 248, 255, 0.94)","#1d465c");w.position.set(28.5,2.15,12.75),t.add(b.root,w);const P=[];for(const U of n.lamps){const V=new x(new re(.05,.06,1.85,8),v);V.position.set(U.x,.925,U.y);const H=new x(new be(.14,10,8),bt(16773572,.28,0,{emissive:16764526,emissiveIntensity:1}));H.position.set(U.x,1.92,U.y);const J=new Zo(16765578,.55,7,1.8);J.position.set(U.x,1.9,U.y),t.add(V,H,J),P.push(J)}const S=new Oe,g=new x(new kt(1.8,2.8),new qt({color:13349618,transparent:!0,opacity:.48,side:Xt}));g.position.set(4.2,1.5,1.5);const T=ga("食野雾缝（敬请期待）","rgba(244, 236, 255, 0.88)","#4e3375");T.position.set(4.2,3.05,1.5),S.add(g,T),t.add(S),n.trees.forEach((U,V)=>{const H=V%2===0?cw():(()=>{const J=new Oe,Y=new x(new re(.18,.24,1.6,8),bt(8542006,.86));Y.position.y=.8,Y.castShadow=!0;const ee=new x(new be(1.22,14,12),bt(7186003,.82));return ee.position.y=2.25,ee.castShadow=!0,J.add(Y,ee),J})();H.position.set(U.x,0,U.y),t.add(H)});const R=new Map,M=[];let k=[];for(const U of n.props){if(U.kind==="portal"){const V=zd(U.label,6269083);V.position.set(U.x,.02,U.y),V.rotation.y=Math.PI/2,t.add(V),R.set(U.id,V);continue}if(U.kind==="water"){const V=fw(),H=U.id==="fish_stream"?14:31.3,J=U.id==="fish_stream"?5.6:13.5;V.position.set(H,.04,J),t.add(V),M.push({group:V,baseY:.04,phase:H}),R.set(U.id,V);continue}if(U.kind==="forage"){const V=U.id==="forage_apple"?dw():lw(U.id==="forage_mushroom_1"?10839357:14470326);V.position.set(U.x,.02,U.y),t.add(V),R.set(U.id,V);continue}if(U.kind==="altar"){const V=uw();V.group.position.set(U.x,.02,U.y),t.add(V.group),k=V.motes,R.set(U.id,V.group)}}const L=new x(new wa(.46,.58,32),new qt({color:3794783,transparent:!0,opacity:.8,side:Xt}));L.rotation.x=-Math.PI/2,L.position.y=.08,L.visible=!1,t.add(L);function D(U,V,H,J,Y){if(L.visible=!!(U&&J==="3p"),L.visible&&U){L.position.set(U.x,U.id==="fish_pier"?.24:.08,U.y);const ee=1+Math.sin(Y*5)*.06;L.scale.set(ee,ee,1)}}function G(U,V,H){H==="day"?(s.color.setHex(16773064),s.intensity=2.7,i.intensity=1.32,t.background.setHex(14479350),t.fog.color.setHex(15853780),P.forEach(J=>J.intensity=.35)):H==="dusk"?(s.color.setHex(16759936),s.intensity=2,i.intensity=.96,t.background.setHex(15779742),t.fog.color.setHex(15253400),P.forEach(J=>J.intensity=1.55)):(s.color.setHex(10467552),s.intensity=.82,i.intensity=.56,t.background.setHex(2109511),t.fog.color.setHex(2240581),P.forEach(J=>J.intensity=2.6));for(const J of _){const Y=((V*.5+J.phase)%1+1)%1;J.mesh.position.set(14+Math.sin(V*1.4+J.phase*12)*1.2,.3+Y*1.35,2.75+Y*1.15);const ee=.7+Y*1.3;J.mesh.scale.setScalar(ee),J.mesh.material.opacity=(1-Y)*.36}h.material.opacity=.62+Math.sin(V*8)*.1;for(const J of M)J.group.position.y=J.baseY+Math.sin(V*3.1+J.phase)*.055;k.forEach((J,Y)=>{const ee=V*.85+Y/Math.max(1,k.length)*Math.PI*2;J.position.set(Math.cos(ee)*.72,1.42+Math.sin(V*2.2+Y)*.18,Math.sin(ee)*.72)}),g.material.opacity=.38+Math.sin(V*2.1)*.14}return{zoneId:"forest_stream",map:n,scene:t,entityMeshes:R,setCutaway:()=>{},setHighlight:D,updateEffects:G}}const Vf=[{hair:2892320,top:16048086,apron:8104082,bottom:5199458,accent:15906155,beret:15785426},{hair:4994342,top:15134454,apron:14256735,bottom:4541785,accent:16765286,beret:14411504},{hair:3811876,top:15723003,apron:9142200,bottom:4999255,accent:16105594,beret:14998517},{hair:6045226,top:16511966,apron:13204331,bottom:5917763,accent:8307355,beret:16049348},{hair:2369067,top:15070188,apron:5214115,bottom:4016212,accent:16033900,beret:14018783},{hair:4534569,top:16378348,apron:7119734,bottom:5393480,accent:15912806,beret:15915486}];function pw(n,e){let t=(e-n+Math.PI)%(Math.PI*2);return t<0&&(t+=Math.PI*2),t-Math.PI}class mw{group=new Oe;actors=new Map;syncSnapshot(e,t){const i=new Set;for(const s of e)t&&s.id===t||(i.add(s.id),this.upsertPeer(s,t));for(const s of Array.from(this.actors.keys()))i.has(s)||this.removePeer(s)}upsertPeer(e,t){if(t&&e.id===t)return;const i=this.actors.get(e.id);if(i){i.state={...e};return}const s=Vf[Math.abs(e.paletteSeed)%Vf.length],a=ks(s);a.root.position.set(e.x,.04,e.y),a.root.rotation.y=-(e.yaw??0);const r=ga(e.nickname,"rgba(255, 248, 236, 0.94)","#2f473c");r.position.set(0,1.88,0),a.root.add(r),this.group.add(a.root),this.actors.set(e.id,{state:{...e},model:a,nametag:r,walkAcc:0})}removePeer(e){const t=this.actors.get(e);t&&(this.group.remove(t.model.root),ir(t.model.root),this.actors.delete(e))}getPeers(){return Array.from(this.actors.values()).map(e=>({...e.state}))}clear(){for(const e of Array.from(this.actors.keys()))this.removePeer(e)}update(e){const t=Math.min(1,e*10);for(const i of this.actors.values()){const s=i.model.root,a=i.state.x-s.position.x,r=i.state.y-s.position.z,o=Math.hypot(a,r)>.02||i.state.anim==="walk";s.position.x+=a*t,s.position.z+=r*t;const c=-(i.state.yaw??0);s.rotation.y+=pw(s.rotation.y,c)*t,o&&(i.walkAcc+=e*9);const l=o?Math.sin(i.walkAcc)*.42:0;i.model.leftLeg.rotation.x=l,i.model.rightLeg.rotation.x=-l,i.model.leftArm.rotation.x=-l*.65,i.model.rightArm.rotation.x=l*.65}}}function Ze(n,e=.74,t=0,i){return new He({color:n,roughness:e,metalness:t,...i})}function Xa(n,e,t,i=16775403){const s=new Oe,a=6,r=n/a;for(let c=0;c<a;c++){const l=new x(new q(r+.01,.09,e),Ze(c%2===0?t:i,.76));l.position.set(-n/2+r*(c+.5),0,0),l.castShadow=!0,l.receiveShadow=!0,s.add(l)}const o=new x(new q(n,.2,.06),Ze(t,.76));return o.position.set(0,-.1,e/2-.03),s.add(o),s.rotation.x=.24,s}function gw(n){const e=new Oe,t=Ze(12946770,.66),i=Ze(8148020,.78),s=new x(new q(2.3,.88,1.05),t);s.position.y=.44,s.castShadow=!0,s.receiveShadow=!0;const a=new x(new q(2.46,.09,1.2),Ze(14658930,.54));a.position.y=.9,a.castShadow=!0,a.receiveShadow=!0,e.add(s,a);for(const o of[-1.06,1.06]){const c=new x(new re(.055,.065,2.25,8),i);c.position.set(o,1.125,-.38),c.castShadow=!0,e.add(c);const l=new x(new re(.045,.055,1.92,8),i);l.position.set(o,.96,.44),l.castShadow=!0,e.add(l)}const r=Xa(2.68,1.48,n.awningHex);if(r.position.set(0,2.15,.08),e.add(r),n.kind==="chunshen"){for(const[c,l]of[[-.65,14177599],[0,7580242],[.65,15249483]]){const d=new x(new q(.56,.24,.44),i);d.position.set(c,1.06,.1),d.castShadow=!0;const f=new x(new be(.2,12,8),Ze(l,.55));f.scale.set(1.25,.55,.9),f.position.set(c,1.2,.1),e.add(d,f)}const o=new x(new si(.18,.28,6,10),Ze(14467734,.88));o.position.set(-1.38,.3,.25),o.castShadow=!0,e.add(o)}else if(n.kind==="lu"){for(let c=0;c<3;c++){const l=new x(new q(1.15,.08,.28),Ze(14461296-c*722692,.72));l.position.set(-.2,.99+c*.085,.04),l.rotation.y=(c-1)*.08,l.castShadow=!0,e.add(l)}const o=new x(new re(.06,.06,.28,8),i);o.rotation.z=Math.PI/2,o.position.set(.68,1.01,.16),e.add(o)}else{const o=new x(new q(.95,.75,.65),Ze(7236198,.85));o.position.set(-.62,1.32,-.1),o.castShadow=!0;const c=new x(new q(.54,.24,.28),Ze(16739115,.4,0,{emissive:16734751,emissiveIntensity:1.4}));c.position.set(-.62,1.18,.16);const l=new x(new q(.55,.34,.26),Ze(4145994,.38,.78));l.position.set(.58,1.11,.08),l.castShadow=!0,e.add(o,c,l)}return e}function _w(){const n=new Oe,e=new x(new q(1.45,.08,.44),Ze(12946770,.64));e.position.y=.44,e.castShadow=!0;const t=new x(new q(1.45,.42,.07),Ze(12157513,.66));t.position.set(0,.72,-.2),t.rotation.x=-.12,t.castShadow=!0;const i=Ze(4608601,.45,.65);for(const s of[-.58,.58]){const a=new x(new q(.08,.44,.38),i);a.position.set(s,.22,0),a.castShadow=!0,n.add(a)}return n.add(e,t),n}function vw(){const n=new Oe,e=Ze(5003350,.42,.68),t=new x(new re(.05,.085,2.85,10),e);t.position.y=1.425,t.castShadow=!0;const i=new x(new q(.45,.06,.06),e);i.position.set(.18,2.82,0);const s=Ze(16774351,.25,0,{emissive:16765048,emissiveIntensity:.7}),a=new x(new be(.16,12,10),s);a.position.set(.36,2.66,0);const r=new x(new Vn(.22,.16,12),e);r.position.set(.36,2.84,0);const o=new Zo(16766354,.45,8,1.8);return o.position.set(.36,2.6,0),n.add(t,i,a,r,o),{group:n,light:o,globeMat:s}}function yw(){const n=new Oe,e=Ze(14048844,.48,.08),t=Ze(16511452,.54),i=Ze(14332508,.25,.85),s=Ze(3883078,.45,.7),a=new vt({color:14479862,roughness:.08,clearcoat:.85}),r=new x(new q(4.4,.36,1.56),s);r.position.set(-1.6,.46,0),r.castShadow=!0,n.add(r);for(const b of[-3.1,-2,-.7,.2])for(const w of[-.72,.72]){const P=new x(new re(.29,.29,.12,14),s);P.rotation.x=Math.PI/2,P.position.set(b,.32,w),n.add(P)}const o=new x(new re(.58,.58,2.6,18),e);o.rotation.z=Math.PI/2,o.position.set(-2.25,1.18,0),o.castShadow=!0,n.add(o);for(const b of[-3.1,-2.25,-1.35]){const w=new x(new _n(.59,.035,8,20),i);w.rotation.y=Math.PI/2,w.position.set(b,1.18,0),n.add(w)}const c=new x(new q(1.45,1.55,1.56),t);c.position.set(-.22,1.4,0),c.castShadow=!0;const l=new x(new q(1.75,.14,1.82),e);l.position.set(-.22,2.22,0),l.castShadow=!0;const d=new x(new q(.86,.56,1.6),a);d.position.set(-.22,1.65,0),n.add(c,l,d);const f=new x(new re(.16,.12,.72,12),i);f.position.set(-3.12,1.98,0),f.castShadow=!0;const u=new x(new be(.14,12,10),Ze(16774603,.2,0,{emissive:16766320,emissiveIntensity:1.4}));u.position.set(-3.6,1.24,0);const h=new x(new Vn(.62,.65,4),s);h.rotation.set(0,Math.PI/4,Math.PI/2),h.position.set(-3.98,.56,0),n.add(f,u,h);const _=new x(new q(4.8,.34,1.54),s);_.position.set(3.4,.45,0);const y=new x(new q(4.65,1.38,1.52),t);y.position.set(3.4,1.3,0),y.castShadow=!0;const m=new x(new q(4.7,.28,1.56),e);m.position.set(3.4,.9,0);const p=new x(new q(4.95,.18,1.72),e);p.position.set(3.4,2.06,0),p.castShadow=!0,n.add(_,y,m,p);for(let b=0;b<4;b++){const w=new x(new q(.76,.52,1.56),a);w.position.set(1.85+b*1.04,1.45,0),n.add(w)}for(const b of[1.8,2.8,4,5])for(const w of[-.72,.72]){const P=new x(new re(.27,.27,.12,12),s);P.rotation.x=Math.PI/2,P.position.set(b,.3,w),n.add(P)}const v=new x(new q(.8,.12,.22),s);return v.position.set(.82,.48,0),n.add(v),n.position.set(19,.04,.9),{group:n,chimneyTip:new O(19-3.12,2.42,.9)}}function xw(){const n=new Oe,e=new x(new q(2.1,4.8,1.9),Ze(13208428,.8));e.position.y=2.4,e.castShadow=!0,e.receiveShadow=!0;const t=new x(new q(2.36,.26,2.16),Ze(16116434,.72));t.position.y=4.78;const i=new x(new Vn(1.75,1.95,4),Ze(4946806,.62));i.rotation.y=Math.PI/4,i.position.y=5.85,i.castShadow=!0;const s=new x(new re(.56,.56,.08,20),Ze(16775920,.35));s.rotation.x=Math.PI/2,s.position.set(0,3.65,.97);const a=new x(new _n(.58,.055,8,20),Ze(14332508,.25,.82));a.position.set(0,3.65,1);const r=new x(new q(.05,.36,.03),Ze(3811871,.5));r.position.set(0,3.78,1.03);const o=new x(new q(.28,.045,.03),Ze(3811871,.5));return o.position.set(.11,3.65,1.03),n.add(e,t,i,s,a,r,o),n.position.set(6.2,0,2.4),n}function Sw(){const n=new Oe,e=Ze(15919319,.72),t=new x(new re(1.85,1.98,.62,24),e);t.position.y=.31,t.castShadow=!0,t.receiveShadow=!0;const i=new vt({color:6537675,roughness:.08,metalness:.05,clearcoat:.9,transparent:!0,opacity:.82}),s=new x(new re(1.64,1.64,.08,24),i);s.position.y=.58;const a=new x(new re(.24,.36,1.25,16),e);a.position.y=.98,a.castShadow=!0;const r=new x(new re(.68,.28,.24,18),e);r.position.y=1.56;const o=new x(new re(.58,.58,.06,18),i);o.position.y=1.68;const c=new x(new re(.08,.12,.38,10),Ze(14332508,.26,.82));c.position.y=1.88,n.add(t,s,a,r,o,c);const l=new qt({color:15268863,transparent:!0,opacity:.82}),d=[];for(let f=0;f<12;f++){const u=new x(new be(.06,8,8),l);n.add(u),d.push(u)}return n.position.set(18,0,9),{group:n,drops:d}}function ww(n){const e=new Oe,t=Ze(13145436,.68),i=new x(new q(1.75,.82,.68),t);i.position.y=.41,i.castShadow=!0;const s=Xa(1.92,.85,n);s.position.set(0,1.55,0);for(const a of[-.78,.78]){const r=new x(new re(.04,.045,1.55,8),Ze(9068347,.76));r.position.set(a,.775,-.24),e.add(r)}for(const[a,r]of[[-.5,"croissant"],[0,"cupcake"],[.5,"waffle"]]){const o=bn(r);o.scale.setScalar(1.05),o.position.set(a,.88,.04),e.add(o)}return e.add(i,s),e}function Mw(n,e){const t=new lr;t.background=new et(14676216),t.fog=new cr(16050904,28,62),t.environment=wp(e,14676216),"environmentIntensity"in t&&(t.environmentIntensity=.45);const i=new Cd(16775658,13149308,1.35),s=new Id(16773067,2.75);s.position.set(-14,24,16),s.castShadow=!0,s.shadow.mapSize.set(2048,2048),s.shadow.camera.left=-22,s.shadow.camera.right=22,s.shadow.camera.top=20,s.shadow.camera.bottom=-20,s.shadow.camera.near=2,s.shadow.camera.far=65,s.shadow.bias=-5e-4,s.shadow.normalBias=.025,s.target.position.set(18,0,10),t.add(i,s,s.target);const a=new x(new kt(80,64),new He({map:Bd(10,8),roughness:.92}));a.rotation.x=-Math.PI/2,a.position.set(n.w/2,-.02,n.h/2),a.receiveShadow=!0,t.add(a);const r=new x(new kt(n.w,13.4),new He({map:xp(12,5),roughness:.86}));r.rotation.x=-Math.PI/2,r.position.set(n.w/2-.5,.02,10.2),r.receiveShadow=!0,t.add(r);const o=new x(new q(n.w,.24,2.2),Ze(13868157,.82));o.position.set(n.w/2-.5,.04,2.55),o.receiveShadow=!0,t.add(o);const c=new x(new q(n.w+8,.1,2.1),Ze(9339768,.95));c.position.set(n.w/2-.5,.01,.9),t.add(c);for(let R=-2;R<n.w+3;R+=1.1){const M=new x(new q(.24,.08,1.55),Ze(7228981,.9));M.position.set(R,.08,.9),t.add(M)}const l=Ze(7370621,.35,.8);for(const R of[.32,1.48]){const M=new x(new q(n.w+10,.07,.09),l);M.position.set(n.w/2-.5,.15,R),t.add(M)}const d=yw();t.add(d.group);const f=[];for(let R=0;R<6;R++){const M=new x(new be(.22,10,8),new qt({color:16775922,transparent:!0,opacity:.42}));t.add(M),f.push({mesh:M,phase:R/6})}t.add(xw());const u=Sw();t.add(u.group);const h=new Oe,_=new x(new q(9.2,4.4,4.6),Ze(16511712,.78));_.position.set(18,2.2,19.6),_.castShadow=!0,_.receiveShadow=!0;const y=new x(new q(9.8,.46,5.2),Ze(13994085,.72));y.position.set(18,4.55,19.5),y.castShadow=!0;const m=Xa(4.2,1.25,6269083);m.position.set(18,2.55,16.95);const p=sd(18,17.28);h.add(_,y,m,p);for(const[R,M,k]of[[9.4,16179156,14187364],[26.6,14938088,14394707]]){const L=new x(new q(7.2,3.85,4.2),Ze(M,.8));L.position.set(R,1.925,19.6),L.castShadow=!0,L.receiveShadow=!0;const D=new x(new q(7.7,.4,4.7),Ze(9333588,.76));D.position.set(R,4,19.55);const G=Xa(4.6,1,k);G.position.set(R,2.35,17.2),h.add(L,D,G)}t.add(h);for(const R of[13.5,22.5]){const M=_w();M.position.set(R,.02,9),M.rotation.y=Math.PI/2*(R<18?1:-1),t.add(M)}const v=Ze(9068347,.8);for(let R=3;R<=16;R++){const M=new x(new q(.18,.95,.18),v);if(M.position.set(.3,.475,R),t.add(M),R<=8||R>=12){const k=M.clone();k.position.set(n.w-.5,.475,R),t.add(k)}}for(const R of n.trees){const M=new x(new re(.18,.24,1.65,8),Ze(9068347,.85));M.position.set(R.x,.825,R.y),M.castShadow=!0;const k=new x(new be(1.22,16,12),Ze(7186003,.82));k.position.set(R.x,2.3,R.y),k.castShadow=!0,t.add(M,k)}const b=[],w=[];for(const R of n.lamps){const M=vw();M.group.position.set(R.x,.02,R.y),t.add(M.group),b.push(M.light),w.push(M.globeMat)}const P=new Map;for(const R of n.props){if(R.kind==="shop_stall"){const M=R.id==="stall_chunshen"?"chunshen":R.id==="stall_lu"?"lu":"tieshan",L=gw({awningHex:M==="chunshen"?7119734:M==="lu"?14261059:14051925,kind:M});L.position.set(R.x,.02,R.y);const D=ks(M==="chunshen"?{hair:3877408,top:10183791,apron:16049351,bottom:6048580,accent:14241334}:M==="lu"?{hair:4863269,top:7176031,apron:13083767,bottom:5128246,accent:16765286}:{hair:2827554,top:5064260,apron:9197111,bottom:3420464,accent:15108166});D.root.position.set(0,.02,-.78),D.root.rotation.y=Math.PI;const U=ga(M==="chunshen"?"春婶 · 种子杂货":M==="lu"?"老鲁 · 木匠工坊":"铁山 · 铁匠炉铺");U.position.set(0,2.75,.15),L.add(D.root,U),t.add(L),P.set(R.id,L);continue}if(R.kind==="gourmet_cart"){const M=new Oe,k=new x(new q(2.1,.96,1.15),Ze(6269083,.56));k.position.y=.72,k.castShadow=!0;const L=new x(new q(2.26,.09,1.28),Ze(15520939,.5));L.position.y=1.22;const D=Xa(2.38,1.38,14255176);D.position.set(0,2.25,0);const G=new x(new re(.24,.2,.26,14),Ze(13206602,.26,.8));G.position.set(-.45,1.38,0);for(const H of[-.72,.72]){const J=new x(new re(.32,.32,.1,14),Ze(7228981,.78));J.rotation.x=Math.PI/2,J.position.set(H,.34,.62),M.add(J)}const U=ks({hair:2892832,top:16380902,apron:3886426,bottom:4540754,accent:14332508});U.root.position.set(.1,.02,-.82),U.root.rotation.y=Math.PI;const V=ga("陆子昂 · 食神餐车","rgba(255, 240, 212, 0.94)","#5c3416");V.position.set(0,2.8,0),M.add(k,L,D,G,U.root,V),M.position.set(R.x,.02,R.y),t.add(M),P.set(R.id,M);continue}if(R.kind==="flea_stall"){const M=ww(R.id==="flea_west"?14187364:14394707);M.position.set(R.x,.02,R.y),M.rotation.y=Math.PI,t.add(M),P.set(R.id,M);continue}if(R.kind==="board"){const M=new Oe,k=new x(new q(.14,1.4,.14),Ze(9330747,.76));k.position.y=.7;const L=new x(new q(1,.68,.09),Ze(13013596,.7));L.position.y=1.3,L.castShadow=!0,M.add(k,L),M.position.set(R.x,.02,R.y),t.add(M),P.set(R.id,M);continue}if(R.kind==="portal"){const M=zd(R.label,R.id==="portal_to_bakery"?6269083:7580242);M.position.set(R.x,.02,R.y),R.id==="portal_street_forest"&&(M.rotation.y=-Math.PI/2),t.add(M),P.set(R.id,M)}}const S=new x(new wa(.46,.58,32),new qt({color:3794783,transparent:!0,opacity:.8,side:Xt}));S.rotation.x=-Math.PI/2,S.position.y=.065,S.visible=!1,t.add(S);function g(R,M,k,L,D){if(S.visible=!!(R&&L==="3p"),S.visible&&R){S.position.set(R.x,.065,R.y);const G=1+Math.sin(D*5)*.06;S.scale.set(G,G,1)}}function T(R,M,k){k==="day"?(s.color.setHex(16773067),s.intensity=2.75,i.intensity=1.35,t.background.setHex(14676216),t.fog.color.setHex(16050904),b.forEach(L=>L.intensity=.35),w.forEach(L=>L.emissiveIntensity=.5)):k==="dusk"?(s.color.setHex(16760706),s.intensity=2.05,i.intensity=1,t.background.setHex(15977121),t.fog.color.setHex(15385503),b.forEach(L=>L.intensity=1.45),w.forEach(L=>L.emissiveIntensity=1.25)):(s.color.setHex(10467552),s.intensity=.8,i.intensity=.55,t.background.setHex(2371656),t.fog.color.setHex(2502982),b.forEach(L=>L.intensity=2.6),w.forEach(L=>L.emissiveIntensity=1.65));for(const L of f){const D=((M*.55+L.phase)%1+1)%1;L.mesh.position.set(d.chimneyTip.x+D*1.45+Math.sin(M*2+L.phase*6)*.12,d.chimneyTip.y+D*1.65,d.chimneyTip.z+Math.cos(M*1.6+L.phase*4)*.1);const G=.65+D*1.8;L.mesh.scale.setScalar(G),L.mesh.material.opacity=(1-D)*.42}u.drops.forEach((L,D)=>{const G=D/u.drops.length*Math.PI*2+M*.6,U=((M*1.45+D%4*.25)%1+1)%1,V=U*.56;L.position.set(Math.cos(G)*V,2.02+Math.sin(U*Math.PI)*.52-U*.42,Math.sin(G)*V)})}return{zoneId:"qixia_street",map:n,scene:t,entityMeshes:P,setCutaway:()=>{},setHighlight:g,updateEffects:T}}const za=[{id:"none",kind:"none",icon:"✋",name:"空手"},{id:"croissant",kind:"ingredient",visual:"croissant",icon:"🥐",name:"可颂"},{id:"cupcake",kind:"ingredient",visual:"cupcake",icon:"🧁",name:"奶油杯"},{id:"waffle",kind:"ingredient",visual:"waffle",icon:"🧇",name:"华夫饼"},{id:"dish",kind:"dish",visual:"dish",icon:"🍲",name:"成品菜"},{id:"dirty_plate",kind:"dirty_plate",visual:"dirty_plate",icon:"🍽",name:"脏盘子"},{id:"seed",kind:"seed",visual:"seed",icon:"🌱",name:"种子"}],Mp={sunny:"☀️",rain:"🌧",storm:"⛈",snow:"❄️",blizzard:"🌨",sakura:"🌸",meteor:"🌠",maple:"🍁",aurora:"✨"},sr=qo();bS();const bp=new US,Un=document.getElementById("gameCanvas"),qn=new by({canvas:Un,antialias:!0,powerPreference:"high-performance"});qn.setPixelRatio(Math.min(sr.isTouch?1.75:2,window.devicePixelRatio||1));qn.outputColorSpace=on;qn.toneMapping=md;qn.toneMappingExposure=1.04;qn.shadowMap.enabled=!0;qn.shadowMap.type=Va;const qi={bakery_main:Fc("bakery_main"),qixia_street:Fc("qixia_street"),forest_stream:Fc("forest_stream")};let kn="bakery_main",Ln=qi.bakery_main;const Qe=new kS(qi.bakery_main),Wt=ow(qi.bakery_main,qn),Wf=new Map([["bakery_main",Wt]]);let gn=Wt;function bw(n){const e=Wf.get(n);if(e)return e;const t=n==="qixia_street"?Mw(qi.qixia_street,qn):n==="forest_stream"?hw(qi.forest_stream,qn):Wt;return Wf.set(n,t),t}const ze=new uS(window.innerWidth/Math.max(1,window.innerHeight));gn.scene.add(ze.camera);ze.setMode("1p");ze.yaw=.08;ze.pitch=-.15;const zn=ks({hair:3877925,top:16512232,apron:6269083,bottom:5594987,accent:15906155,beret:16050904});gn.scene.add(zn.root);const ci=new mw;gn.scene.add(ci.group);const Ko=new Oe,Jo=new x(new re(.32,.3,.08,18),new He({color:14198383,roughness:.54}));Jo.position.y=.46;Jo.castShadow=!0;Jo.receiveShadow=!0;Ko.add(Jo);const Ew=new re(.036,.03,.46,8);for(const[n,e]of[[-.17,-.15],[.17,-.15],[-.17,.15],[.17,.15]]){const t=new x(Ew,new He({color:11895373,roughness:.68}));t.position.set(n,.23,e),t.castShadow=!0,Ko.add(t)}Ko.position.set(17,.04,8.95);Wt.scene.add(Ko);const ns=XS();ns.root.position.set(17,.54,8.95);Wt.scene.add(ns.root);const ta=qS();ta.root.position.set(17.15,.04,8.1);Wt.scene.add(ta.root);const Ep=[{id:"npc_lu",x:11.4,z:4.3,model:ks({hair:4863269,top:7176031,apron:13083767,bottom:5128246,accent:16765286})},{id:"npc_chunshen",x:18.8,z:4.4,model:ks({hair:3877408,top:10183791,apron:16049351,bottom:6048580,accent:14241334})}];for(const n of Ep)n.model.root.position.set(n.x,.04,n.z),n.model.root.rotation.y=Math.PI,Wt.scene.add(n.model.root);const ar=new Oe;ar.position.set(.32,.88,-.34);zn.root.add(ar);const Zf=document.getElementById("reticle"),Wc=document.getElementById("targetPill"),$f=document.getElementById("heldStrip"),Tw=document.getElementById("seasonText"),Aw=document.getElementById("timeText"),Zc=document.getElementById("eventToast"),Tp=document.getElementById("zoneMapBtn"),ad=document.getElementById("onlineBtn"),Xf=document.getElementById("zoneTransition"),Rw=document.getElementById("zoneTransitionTitle"),rr=document.getElementById("shopToggleBtn"),rd=document.getElementById("viewToggleBtn"),Pw=document.getElementById("journalBtn"),od=document.getElementById("buildBtn"),Ap=document.getElementById("afkBtn"),Cw=document.getElementById("platformBtn"),Iw=document.getElementById("mobileOrientationOverlay"),kw=document.getElementById("enterAfkFromPromptBtn"),Lw=document.getElementById("afkOverlay"),Gd=document.getElementById("afkCard"),or=document.getElementById("afkWakeBtn"),Dw=document.getElementById("afkClockText"),Nw=document.getElementById("afkStatsText"),Uw=document.getElementById("afkVitalsText"),ao=document.getElementById("afkShopToggleBtn"),$c=document.getElementById("afkStovesList"),cd=document.getElementById("afkClaimReadyBtn"),Ow=document.getElementById("afkTablesCropsText"),Fw=document.getElementById("afkPureScenicBtn"),Bw=document.getElementById("afkExitBtn"),Vd=document.getElementById("bagBtn"),ld=document.getElementById("actionBtn"),qf=document.getElementById("actionIcon"),Yf=document.getElementById("actionLabel"),Kf=document.getElementById("altDots"),No=document.getElementById("toast"),Pn=document.getElementById("modalOverlay"),zw=document.getElementById("modalTitle"),Hw=document.getElementById("modalBody"),Gw=document.getElementById("modalClose"),dd=document.getElementById("joystickZone"),ro=document.getElementById("joystickBase"),Rp=document.getElementById("joystickKnob"),Vw=document.getElementById("hungerBar"),Ww=document.getElementById("thirstBar"),Jf=document.getElementById("bagBadge"),Zw={campfire:"营火铁锅",claypot:"砂锅汤煲",copperpot:"铜火锅",wok:"大铁炒锅",noodle:"煮面大釜",grill:"果木炭烤架",fryer:"滚油炸锅",oven:"砖石烘焙窑"};let as=!1,$n=!1,_a=!1,Hn="desktop-free",oo=0,ud=0,rs="cupcake",Xn="ingredient",ws="cupcake",Ss=null,Ti=null,Ai=null,vi=[],xs=0,co=null;const Qf=new Map;let Yr=0,jf="",fd=null;const Pe={x:14.35,y:11.35,dir:"up",walkAcc:0,moving:!1},Mn={x:18.2,y:8.65,homeX:17.5,homeY:8.15,yielding:!1},na={x:17,y:8.95},Uo=Date.now()-560*(60*6e4/1440),Oo=60,Fo=7;function Pp(){return Mo(Date.now(),Uo,Oo,Fo).season}function lo(n,e){return n<0||e<0||n>=Ln.w||e>=Ln.h?!0:Ln.solidTiles.has(`${n},${e}`)}function Ve(n){No.textContent=n,No.classList.remove("hidden"),xs=3}function Cp(){if(co){const n=co;co=null,n()}}function Ta(){return document.pointerLockElement===Un}function Qo(){if(Ta()&&typeof document.exitPointerLock=="function")try{document.exitPointerLock()}catch{}}function uo(n,e){Qo(),Cp(),zw.textContent=n,Hw.innerHTML=e,Pn.classList.remove("hidden")}function Us(){Cp(),Pn.classList.add("hidden")}Gw.addEventListener("click",Us);Pn.addEventListener("click",n=>{n.target===Pn&&Us()});function fo(){const n=Vt.isConnected(),e=Vt.getOnlineCount();ad.textContent=n?`🟢 在线 ${e}`:"⚪ 单机",ad.classList.toggle("online",n)}function eh(n){for(const e of qi.bakery_main.props)e.kind==="tray"&&e.trayInfo&&n[e.id]&&(e.trayInfo.count=Math.max(0,Math.min(e.trayInfo.capacity,n[e.id].count)),Wt.updateTrayVisual(e))}let qa=0;function Wd(n,e,t=!0,i){const s=qa;kn=n,Ln=qi[n],gn=bw(n),gn.scene.add(ze.camera),gn.scene.add(zn.root),gn.scene.add(ci.group);const a=e??aa[n].defaultSpawn;if(Pe.x=a.x,Pe.y=a.y,ze.yaw=a.yaw,vi=[],Ti=null,Ai=null,Tp.textContent=`🗺 ${aa[n].name}`,n==="bakery_main"&&gn.setCutaway(ze.camera.position.z>12.1&&ze.getBlend()>.15,ze.getBlend()>.3),t&&Vt.isConnected()){ci.clear();const r={zoneId:n};i&&(r.fromZone=i.fromZone,r.portalId=i.portalId),Vt.request("zone.enter",r).then(()=>{if(s!==qa||kn!==n)return;const o=aa[n].defaultSpawn;!i&&Math.hypot(a.x-o.x,a.y-o.y)>.2&&Vt.sendMove(a.x,a.y,Pe.dir,a.yaw,ze.mode,"idle",!0)})}}function Ip(n,e,t){const i=++qa,s=aa[n];Rw.textContent=`前往 · ${s.name}`,Xf.classList.add("active"),window.setTimeout(()=>{if(i===qa)try{Wd(n,e,!0,t),Ve(`已抵达「${s.name}」`)}catch(a){console.error("Zone switch failed:",a),Ve("切换场景失败，请重试")}finally{window.setTimeout(()=>{i===qa&&Xf.classList.remove("active")},180)}},180)}const Vt=new DS({onStatusChange:n=>{fo(),n?Qe.enterOnlineMode():(Qe.exitOnlineMode(),kp(),ci.clear())},onSnap:n=>{n.zoneId!==kn?Wd(n.zoneId,{x:n.x,y:n.y,yaw:n.yaw},!1):(Pe.x=n.x,Pe.y=n.y),n.trays&&Object.keys(n.trays).length>0&&eh(n.trays),ci.syncSnapshot(n.peers,Vt.getPlayerId()),fo()},onZoneDiff:n=>{const e=n.event;if(e==="player.join"||e==="player.move"){const t=n.peer;t&&t.zoneId===kn&&ci.upsertPeer(t,Vt.getPlayerId())}else if(e==="player.leave"){const t=String(n.id??"");t&&ci.removePeer(t)}else if(e==="tray.sync"){const t=n.tray;t&&eh({[t.id]:t})}fo()},onInv:n=>{Qe.save.coins=n.coins,Qe.save.rep=n.rep,Qe.save.inventory=n.inventory,Qe.save.stoves=n.stoves},onSnapBack:(n,e)=>{Pe.x=n,Pe.y=e,vi=[]}});function jo(){if(ze.heldAnchor.clear(),ar.clear(),Xn!=="none"){const n=ws??Hd(Xn),e=bn(n);e.scale.setScalar(.68),e.traverse(i=>{i instanceof x&&(i.castShadow=!1)}),ze.heldAnchor.add(e);const t=bn(n);t.scale.setScalar(.95),ar.add(t)}}function Ha(n,e,t){Xn=n,Ss=n==="dish"?t??null:null,n==="none"?rs="none":n==="dish"?(rs="dish",ws="dish"):n==="dirty_plate"?(rs="dirty_plate",ws="dirty_plate"):(rs="croissant",ws="croissant"),ec(),jo()}function kp(){Wt.updateTableVisual("table_1"),Wt.updateTableVisual("table_2");for(const n of qi.bakery_main.props)n.kind==="tray"&&Wt.updateTrayVisual(n);for(const n of qi.bakery_main.crops)Wt.updateCropVisual(n.x,n.y)}const It={store:Qe,getSeason:Pp,openModal:uo,closeModal:Us,showToast:Ve,setHeldItem:Ha,getHeldDishKey:()=>Ss,onWorldSync:kp,currentZone:()=>kn,enterZone:Ip,mp:Vt,getRemotePeers:()=>ci.getPeers(),getMpPrefill:()=>fd,clearMpPrefill:()=>{fd=null},onModalCloseCleanup:n=>{co=n}};function Lp(n){rs=n.id,Xn=n.kind,ws=n.visual??Hd(n.kind),n.kind!=="dish"&&(Ss=null),Ti=null,Ai=null,ec(),jo(),Ve(`已切换手持：${n.name}（同步更新 1P 3D 手持物与过滤规则）`)}function th(n){const e=za.findIndex(s=>s.id===rs),i=((e>=0?e:0)+n+za.length)%za.length;Lp(za[i])}function ec(){$f.innerHTML="";for(const n of za){const e=document.createElement("button");e.type="button",e.className=`held-chip ${rs===n.id?"active":""}`,e.textContent=`${n.icon} ${n.name}`,e.addEventListener("click",()=>{Lp(n)}),$f.appendChild(e)}}function Zd(n){rd.innerHTML=n==="1p"?"🎥 第一人称 <kbd>V</kbd>":"🎥 第三人称 <kbd>V</kbd>",rd.classList.toggle("is-3p",n==="3p")}function Dp(){const n=Qe.save.shopOpen;rr.textContent=n?"营业中":"打烊中",rr.classList.toggle("closed",!n)}function $d(){const n=ze.toggleMode();Zd(n),Ve(n==="1p"?"已切回第一人称：视线准星精准吸附托盘与厨具":"已切到第三人称：可拖动转动视角或点地面寻路")}function Np(){const n=document,e=document.documentElement,t=!!(document.fullscreenElement||n.webkitFullscreenElement);try{if(t){const i=document.exitFullscreen?.bind(document)??n.webkitExitFullscreen?.bind(n);if(!i){Ve("当前环境不支持网页全屏切换");return}Promise.resolve(i()).catch(()=>{Ve("退出全屏失败，请按 Esc 或使用系统手势")})}else{const i=e.requestFullscreen?.bind(e)??e.webkitRequestFullscreen?.bind(e);if(!i){Ve("当前浏览器不支持网页全屏，可通过「添加到主屏幕」获得全屏体验");return}Promise.resolve(i()).catch(()=>{Ve("无法进入全屏，请重试或添加到主屏幕游玩")})}}catch{Ve("当前环境暂不支持切换全屏")}}function Up(){const n=Ta();Un.classList.toggle("is-pointer-locked",n);const e=document.getElementById("platPointerLockBtn");e&&(e.textContent=n?"🔓 退出鼠标锁定 (Esc)":"🖱 第一人称鼠标锁定 (L)")}function Op(){if(sr.isMobileOS){Ve("触屏设备请直接右滑转动视角");return}if(Ta()){Qo();return}if(Pn.classList.contains("hidden")||Us(),typeof Un.requestPointerLock!="function"){Ve("当前环境不支持鼠标锁定，可按住右键/左键拖拽转动视角");return}try{const n=Un.requestPointerLock();n&&typeof n.catch=="function"&&n.catch(()=>{Ve("未能锁定鼠标，可点击画布后按 L 重试或拖拽转视角")})}catch{Ve("未能锁定鼠标，可按住鼠标拖拽转视角")}}document.addEventListener("pointerlockchange",Up);document.addEventListener("pointerlockerror",()=>{Up(),Ve("鼠标锁定被浏览器拒绝，可拖拽转视角继续游玩")});const Fp={platform:sr,toggleFullscreen:Np,togglePointerLock:Op,isPointerLocked:Ta,canInstallPwa:wS,installPwa:MS};ec();jo();Zd(ze.mode);Dp();fo();rd.addEventListener("click",$d);Tp.addEventListener("click",()=>ur(It));ad.addEventListener("click",()=>Yo(It));rr.addEventListener("click",()=>{Qe.save.shopOpen=!Qe.save.shopOpen,Qe.save.shopOpen&&(Qe.save.journal.openedShop=!0),Qe.markDirty(!0),Dp(),Ve(Qe.save.shopOpen?"门口翻牌营业，街坊和游客要进店了":"已打烊，安心种菜摆盘改装修")});od.addEventListener("click",()=>{as=!as,od.classList.toggle("active",as),Ti=null,Ve(as?"已进入装修模式：做菜与对话已上锁防误拆":"已退出装修模式")});Pw.addEventListener("click",()=>{Ud(It)});Ap.addEventListener("click",()=>{va(!$n)});Cw.addEventListener("click",()=>{Fd(It,Fp)});function hr(n=Date.now()){const e=Mo(n,Uo,Oo,Fo);Dw.textContent=`${Mp[e.weather]??"☀️"} ${e.seasonZh} · 第 ${e.dayOfSeason} 天 · ${rp(e)}`,Nw.textContent=`🪙 ${Qe.save.coins} · ★ 口碑 ${Qe.save.rep}`,Uw.textContent=`🍙 饱腹 ${Math.round(Qe.save.vitals.hunger)}% · 💧 口渴 ${Math.round(Qe.save.vitals.thirst)}%`;const t=Qe.save.shopOpen;ao.textContent=t?"营业中":"打烊中",ao.classList.toggle("open",t),ao.classList.toggle("closed",!t);const s=Object.entries(Qe.save.stoves).filter(([,h])=>h&&h.status!=="idle");let a=0;if($c.replaceChildren(),s.length===0){const h=document.createElement("div");h.className="afk-detail-text",h.textContent="目前没有在煮的锅灶，回横屏下锅后就能在这里竖屏盯盘",$c.appendChild(h)}else for(const[h,_]of s){if(!_)continue;const y=document.createElement("div");y.className=_.status==="ready"?"afk-stove-row ready":"afk-stove-row";const m=document.createElement("span"),p=_.result?.name??"料理";m.textContent=`${Zw[h]??h} · ${p}`;const v=document.createElement("span");if(_.status==="ready")a+=1,v.textContent="已保温可盛";else{const b=Math.max(1,Math.ceil(((_.finishAtMs??n)-n)/1e3));v.textContent=`剩余 ${b}s`}y.append(m,v),$c.appendChild(y)}cd.classList.toggle("hidden",a===0),a>0&&(cd.textContent=`✨ 一键盛出已熟料理（${a} 锅）`);const r=Object.values(Qe.tables),o=r.filter(h=>h.state==="order").length,c=r.filter(h=>h.state==="dirty").length,l=Ln.crops,d=l.filter(h=>h.stage===2).length,f=l.filter(h=>h.stage===1&&h.watered).length,u=l.filter(h=>h.crop!==null&&h.stage<2&&!h.watered).length;Ow.textContent=`前厅：等菜 ${o} 桌 · 待收脏盘 ${c} 桌｜后院菜地：成熟可收 ${d} · 生长中 ${f} · 待浇水 ${u}`}function hd(){Hn=ES({isMobileOS:sr.isMobileOS,coarsePointer:sr.isTouch,width:window.innerWidth,height:window.innerHeight,afkMode:$n});const n=Hn==="mobile-portrait-prompt"||Hn==="afk-view";document.body.classList.toggle("is-hud-suspended",n),Iw.classList.toggle("hidden",Hn!=="mobile-portrait-prompt"),Lw.classList.toggle("hidden",Hn!=="afk-view"),Hn==="afk-view"&&(Gd.classList.toggle("hidden",_a),or.classList.toggle("hidden",!_a),hr()),n&&(qd(),Qo()),Ap.classList.toggle("active",$n)}function va(n){if($n===n){hd();return}$n=n,_a=!1,oo=0,ud=0,$n&&!Pn.classList.contains("hidden")&&Us(),TS($n),hd(),Ve($n?"已进入 24fps 省电挂机看店模式（支持竖屏单手盯锅）":Hn==="mobile-portrait-prompt"?"已退出挂机，请横握手机继续 3D 走位与烹饪":"已回到横屏 3D 操控视野")}kw.addEventListener("click",()=>va(!0));Bw.addEventListener("click",()=>va(!1));Fw.addEventListener("click",()=>{_a=!0,Gd.classList.add("hidden"),or.classList.remove("hidden")});or.addEventListener("click",()=>{_a=!1,Gd.classList.remove("hidden"),or.classList.add("hidden"),hr()});ao.addEventListener("click",()=>{rr.click(),hr()});cd.addEventListener("click",()=>{const n=Object.keys(Qe.save.stoves);let e=0;const t=[];for(const i of n){if(Qe.save.stoves[i]?.status!=="ready")continue;const a=Qe.claimStove(i);a.ok&&a.dish&&(e+=1,t.push(a.dish.name??a.dish.itemId))}e>0?Ve(`✨ 已盛出 ${e} 锅：${t.join("、")}`):Ve("暂无已熟可盛的锅灶"),hr()});Vd.addEventListener("click",()=>{Do(It)});const ni=new Set;window.addEventListener("keydown",n=>{if(n.key==="Escape"){if($n&&Pn.classList.contains("hidden")){_a?or.click():va(!1);return}Us();return}const e=n.target?.tagName;if(e==="INPUT"||e==="TEXTAREA"||e==="SELECT")return;const t=n.key.toLowerCase(),i=!Pn.classList.contains("hidden");if(t==="z"&&!i){n.preventDefault(),va(!$n);return}if(n.key===" "||t==="e"){if(n.preventDefault(),i){const s=document.getElementById("fishPullBtn");s&&!s.disabled&&s.click();return}if($n||Hn==="mobile-portrait-prompt")return;Ls();return}if(t==="f"){n.preventDefault(),Np();return}i||$n||Hn==="mobile-portrait-prompt"||(["w","a","s","d","arrowup","arrowdown","arrowleft","arrowright"].includes(t)?(ni.add(t),Ti=null,Ai=null,vi=[]):t==="v"?$d():t==="l"?Op():t==="g"?ur(It):t==="m"?od.click():t==="b"?Vd.click():(t==="tab"||t==="q")&&(n.preventDefault(),Jd()))});window.addEventListener("keyup",n=>ni.delete(n.key.toLowerCase()));const nh=new T0,Tn=new Map;let Ms=null,En=null,oa=null;function Bp(){if(Tn.size<2)return null;const n=Tn.values(),e=n.next().value,t=n.next().value;return Math.hypot(e.x-t.x,e.y-t.y)}function Xd(n){if(Tn.delete(n),Tn.size<2&&(oa=null),Ms===n&&(Ms=null,En=null,Tn.size===1)){const e=Tn.entries().next().value;Ms=e[0],En={startX:e[1].x,startY:e[1].y,lastX:e[1].x,lastY:e[1].y,moved:99,button:0}}}function zp(){Bi=null,Bo={x:0,y:0},ro.classList.add("hidden"),Rp.style.transform="translate(-50%, -50%)"}function qd(){ni.clear(),Tn.clear(),Ms=null,En=null,oa=null,zp(),Qd(),bp.reset()}window.addEventListener("blur",qd);document.addEventListener("visibilitychange",()=>{document.hidden&&(qd(),Qo())});Un.addEventListener("contextmenu",n=>{n.preventDefault()});document.addEventListener("mousemove",n=>{!Ta()||!Pn.classList.contains("hidden")||ze.rotate(-n.movementX*.0032,-n.movementY*.0028)});Un.addEventListener("pointerdown",n=>{if(!Pn.classList.contains("hidden"))return;if(Ta()){n.button===0?Ls():n.button===2&&Jd();return}if(!(!(n.button===0||n.button===2)&&n.pointerType!=="touch")){Tn.set(n.pointerId,{x:n.clientX,y:n.clientY});try{Un.setPointerCapture(n.pointerId)}catch{}Tn.size===1?(Ms=n.pointerId,En={startX:n.clientX,startY:n.clientY,lastX:n.clientX,lastY:n.clientY,moved:0,button:n.button}):Tn.size>=2&&(oa=Bp(),En&&(En.moved=99))}});Un.addEventListener("pointermove",n=>{if(!Tn.has(n.pointerId))return;if(Tn.set(n.pointerId,{x:n.clientX,y:n.clientY}),Tn.size>=2){const i=Bp();ze.mode==="3p"&&i!==null&&oa!==null&&ze.zoom((oa-i)*.015),oa=i;return}if(Ms!==n.pointerId||!En)return;const e=n.clientX-En.lastX,t=n.clientY-En.lastY;En.lastX=n.clientX,En.lastY=n.clientY,En.moved+=Math.hypot(e,t),ze.rotate(-e*.0045,-t*.0038)});Un.addEventListener("pointerup",n=>{if(!Tn.has(n.pointerId))return;const e=Ms===n.pointerId&&En!==null&&En.moved<8&&En.button===0&&Tn.size===1;if(Xd(n.pointerId),!e||ze.mode!=="3p"||!Pn.classList.contains("hidden"))return;const t=Un.getBoundingClientRect(),i=new Te((n.clientX-t.left)/t.width*2-1,-((n.clientY-t.top)/t.height)*2+1);nh.setFromCamera(i,ze.camera);const s=new Di(new O(0,1,0),-.04),a=new O;if(!nh.ray.intersectPlane(s,a))return;const r=a.x,o=a.z,c=Math.round(r),l=Math.round(o),d=Hp().find(f=>Math.hypot(f.x-r,f.y-o)<=.85);d?(Ti=d.id,Ai=null,Ve(`已锁定「${d.label}」，自动寻路过去`)):(Ti=null,Ai=null),vi=fS(Ln.w,Ln.h,(f,u)=>!lo(f,u),{x:Math.round(Pe.x),y:Math.round(Pe.y)},{x:c,y:l}),vi.length===0&&d&&Math.hypot(d.x-Pe.x,d.y-Pe.y)<=1.85&&(gi=Kd(),Ls())});Un.addEventListener("pointercancel",n=>{Xd(n.pointerId)});Un.addEventListener("lostpointercapture",n=>{Xd(n.pointerId)});Un.addEventListener("wheel",n=>{ze.mode==="3p"&&(n.preventDefault(),ze.zoom(n.deltaY>0?.35:-.35))},{passive:!1});let Bo={x:0,y:0},Bi=null;dd.addEventListener("pointerdown",n=>{if(!(!Pn.classList.contains("hidden")||Bi!==null)){Bi={id:n.pointerId,x:n.clientX,y:n.clientY};try{dd.setPointerCapture(n.pointerId)}catch{}ro.style.left=`${n.clientX}px`,ro.style.top=`${n.clientY-86}px`,ro.classList.remove("hidden"),Ti=null,Ai=null,vi=[]}});window.addEventListener("pointermove",n=>{if(!Bi||n.pointerId!==Bi.id)return;const e=n.clientX-Bi.x,t=n.clientY-Bi.y,i=Math.hypot(e,t),s=38,a=i>s?s/i:1;Bo={x:e*a/s,y:t*a/s},Rp.style.transform=`translate(calc(-50% + ${e*a}px), calc(-50% + ${t*a}px))`});const Yd=n=>{Bi&&n.pointerId===Bi.id&&zp()};dd.addEventListener("lostpointercapture",Yd);window.addEventListener("pointerup",Yd);window.addEventListener("pointercancel",Yd);function Hp(){return kn!=="bakery_main"?[...Ln.props]:[...Ln.props,{id:"dog_1",kind:"pet_dog",x:Mn.x,y:Mn.y,label:"小狗",zoneTag:"kitchen"},{id:"cat_pangju",kind:"ai_cat",x:na.x,y:na.y,label:"胖橘掌柜",zoneTag:"dining"},...Ep.map(n=>({id:n.id,kind:"npc",x:n.x,y:n.z,label:n.id==="npc_lu"?"老鲁":"春婶",zoneTag:"town"}))]}function Kd(){const n=kn==="bakery_main"&&Pe.x>=8&&Pe.x<=22&&Pe.y>=6&&Pe.y<=13,e=Yy({x:Pe.x,y:Pe.y,dir:Pe.dir,heldKind:Xn,inKitchenOrDining:n,buildMode:as,viewMode:ze.mode,yaw:ze.yaw},Hp(),Ti,ze.mode==="1p"?2.7:2.45);if(Ai){const t=[e.primary,...e.alternatives].find(i=>i?.id===Ai);if(t)return{...e,primary:t,alternatives:[e.primary,...e.alternatives].filter(i=>!!(i&&i.id!==t.id))}}return e}let gi=Kd();function Jd(){const n=gi.alternatives[0];n&&(Ai=n.id,Ve(`已切换到邻格：「${n.label}」`))}function Xc(n){switch(n.kind){case"tray":return n.id.includes("cupcake")?"🧁":n.id.includes("waffle")?"🧇":n.id.includes("tomato")?"🍅":"🥐";case"stove":switch(n.stationId){case"claypot":return"🍲";case"copperpot":return"🫕";case"noodle":return"🍜";case"grill":return"🍢";case"fryer":return"🍤";case"oven":return"🍕";case"campfire":return"🔥";default:return"🍳"}case"prep":switch(n.stationId){case"mill":return"⚙️";case"jar":return"🏺";case"oilpot":return"🌶";case"slicer":return"🥩";default:return"🔪"}case"plot":return"🌱";case"sink":return"🫧";case"table_order":return"🍽";case"table_dirty":return"🧹";case"water":return"🎣";case"sign":return"🪵";case"board":return"📌";case"bridge":case"portal":return"🚪";case"shop_stall":return"🛒";case"forage":return n.id.includes("apple")?"🍎":"🍄";case"altar":return"🧺";case"flea_stall":return"🛍";case"gourmet_cart":return"🚚";case"pet_dog":return"🐶";case"ai_cat":return"🐱";case"npc":return"💬";default:return"✨"}}function $w(){const n=new O;return ze.mode==="1p"&&ze.heldAnchor.visible?(ze.heldAnchor.getWorldPosition(n),n):(ar.getWorldPosition(n),n)}function Ls(){const n=gi.primary;if(!n){Ve(as?"装修模式已开启（做菜对话上锁）":"附近没有匹配手持物的目标");return}if(n.kind==="tray"&&n.trayInfo){const e=n.id.includes("cupcake")?"cupcake":n.id.includes("waffle")?"waffle":n.id.includes("tomato")?"tomato":"croissant",t=Xn==="none"?"take":"put",i=(a,r)=>{if(n.trayInfo)if(t==="take")n.trayInfo.count=a??Math.max(0,n.trayInfo.count-1),Vt.isConnected()||(Yr+=1),Wt.updateTrayVisual(n),Qe.markDirty(!0),rs=e==="tomato"?"croissant":e,Xn="ingredient",ws=e,ec(),jo(),Ve(`从「${n.label}」取出 1 个${n.trayInfo.itemName}（${n.trayInfo.count}/${n.trayInfo.capacity}）`);else{const o=a??Math.min(n.trayInfo.capacity,n.trayInfo.count+1),c=$w();n.trayInfo.count=o,!Vt.isConnected()&&r!==!0&&Yr<=0&&(Qe.save.coins+=5),Qe.markDirty(!0),Wt.spawnFlyToTarget(c,n,e,()=>{Wt.updateTrayVisual(n)}),Ve(Vt.isConnected()?r?`已摆回「${n.label}」（${o}/${n.trayInfo.capacity}）`:`成品已摆进「${n.label}」（${o}/${n.trayInfo.capacity}），赏金 +5`:r?`已摆回「${n.label}」（${o}/${n.trayInfo.capacity}）`:`摆进「${n.label}」（${o}/${n.trayInfo.capacity}），整理赏金 +5`)}};if(Vt.isConnected()){const a={trayId:n.id,mode:t};t==="put"&&(Xn==="dish"&&Ss?(a.putKind="dish",a.dishStackKey=Ss):a.putKind="sort"),Vt.request("tray.interact",a).then(r=>{if(!r.ok){Ve(String(r.d.error??"托盘操作失败"));return}t==="put"&&a.putKind==="dish"&&Ha("none");const o=r.d.tray;i(o?.count,!!r.d.sorted)});return}if(t==="take"&&n.trayInfo.count<=0){Ve(`「${n.label}」已经空啦`);return}if(t==="put"&&n.trayInfo.count>=n.trayInfo.capacity){Ve(`「${n.label}」已摆满（${n.trayInfo.count}/${n.trayInfo.capacity}）`);return}const s=t==="put"&&Yr>0;s&&(Yr-=1),i(void 0,s);return}if(n.kind==="portal"){const e=Px(kn,n.id);e?Ip(e.toZone,{x:e.spawnX,y:e.spawnY,yaw:e.spawnYaw},{fromZone:kn,portalId:n.id}):ur(It)}else if(n.kind==="water")Od(It,n.id,n.label);else if(n.kind==="forage"){if(Vt.isConnected()){Vt.request("forage.pick",{propId:n.id}).then(a=>{if(a.ok&&a.d.item){const r=a.d.item;Ve(`采到了 ${r.name??"野货"} ×${r.count??1}`)}else Ve(String(a.d.error??"暂时采不了"))});return}const e=Mx[n.id],t=Date.now(),i=Qf.get(n.id)??0;if(!e){Ve("这处暂时没有可采的野货");return}if(t<i){Ve("这丛野货刚采过，过会儿再来");return}Qf.set(n.id,t+15e3);const s=di.get(e.itemId)?.name??e.itemId;Qe.save.inventory=Ea(Qe.save.inventory,{itemId:e.itemId,name:s,stars:e.stars,count:e.count,kind:"ingredient"}),Qe.markDirty(!0),Ve(`采到了 ${"★".repeat(e.stars)} ${s} ×${e.count}`)}else if(n.kind==="shop_stall")CS(It,n.id);else if(n.kind==="flea_stall")td(It,n.id);else if(n.kind==="gourmet_cart")nd(It);else if(n.kind==="altar")IS(It);else if(n.kind==="prep"){const e=n.stationId??"board";vp(It,e)}else if(n.kind==="stove"){const e=n.stationId??"wok";yp(It,e,Date.now())}else if(n.kind==="plot"){const e=Qe.interactPlot(n.id);n.label=e.newLabel;const t=Ln.crops.find(i=>`plot_${i.x}_${i.y}`===n.id);t&&Wt.updateCropVisual(t.x,t.y),Ve(e.msg)}else if(n.kind==="table_order"){if(Xn==="dish"&&Ss){const e=Qe.serveDish(n.id,Ss,Pp());if(e.ok){Ha("none"),Wt.updateTableVisual(n.id),Ve(`上菜成功！${e.note}，金币 +${e.earnedCoins}，口碑 +${e.repGain}`);return}}PS(It,n.id)}else if(n.kind==="table_dirty")Qe.clearDirtyTable(n.id)&&(Ha("dirty_plate"),Wt.updateTableVisual(n.id),Ve("已收起脏盘子，端去右侧水槽按 E 洗碗吧"));else if(n.kind==="sink")if(Xn==="dirty_plate"){const e=Qe.washDishes();Ha("none"),Ve(`盘子洗得锃亮！清洁赏金 +${e}`)}else Ve("水槽空着，手里端着脏盘子时按 E 洗碗");else if(n.kind==="ai_cat")uo("🐱 胖橘掌柜（AI 毒舌老饕）",`<div class="portrait-row">
         <div class="portrait-box">🐱</div>
         <div>
           <p><strong>胖橘掌柜</strong> · 驻店猫</p>
           <p style="margin-top:4px;">「喵，新刷的奶白墙和蜂蜜橡木地板还算配得上本掌柜。先把食材切配腌制再下锅，配点底油和高汤轻松出高星，别糊弄客人。」</p>
         </div>
       </div>`);else if(n.kind==="npc"){const e=Bl.find(t=>t.id===n.id)??Bl[0];uo(`${e.name} · ${e.role}`,`<div class="portrait-row">
         <div class="portrait-box">${e.id==="npc_lu"?"🪚":"🌻"}</div>
         <div>
           <p><strong>生日：</strong>${e.birthday}（当天送礼 4 倍好感）</p>
           <p><strong>作息：</strong>${e.schedule}</p>
           <p><strong>最爱：</strong>${e.loves.join("、")}</p>
           <p><strong>好感回礼：</strong>${e.reward}</p>
         </div>
       </div>`)}else n.kind==="board"?uo("📌 栖霞镇社区告示板",`<p><strong>今日小委托：</strong></p>
       <ul style="margin:6px 0 0 18px;">
         <li>老鲁：想喝 1 碗「浓香热豆浆」（奖励 80 金币 + 好感）</li>
         <li>小满：明日 <strong>春·第 8 日</strong> 将有周末旅游专列大集进镇</li>
       </ul>`):n.kind==="sign"?rr.click():Ve(`已执行：${n.label}`)}let ho=null,zo=null;function Qd(){ho!==null&&(window.clearInterval(ho),ho=null),zo=null}ld.addEventListener("pointerdown",n=>{Pn.classList.contains("hidden")&&(Ls(),Qd(),zo=n.pointerId,ho=window.setInterval(()=>{if(!Pn.classList.contains("hidden"))return;const e=gi.primary?.kind;(e==="tray"||e==="plot")&&Ls()},280))});const Gp=n=>{zo!==null&&n.pointerId===zo&&Qd()};window.addEventListener("pointerup",Gp);window.addEventListener("pointercancel",Gp);function jd(){const n=window.innerWidth,e=Math.max(1,window.innerHeight);qn.setSize(n,e,!1),ze.resize(n/e),hd()}window.addEventListener("resize",jd);window.addEventListener("orientationchange",()=>{window.setTimeout(jd,60)});jd();let Kr=performance.now(),Bn=0;function po(n){if(Hn==="mobile-portrait-prompt"||Hn==="afk-view"){if(oo>0&&n-oo<40){requestAnimationFrame(po);return}oo=n;const m=Math.max(0,Math.min(.25,(n-Kr)/1e3));Kr=n,Bn+=m;const p=Date.now(),v=Qe.tick(m,p);if(v.newlyReady.length>0){const w=v.newlyReady[0];Ve(`🍲「${w.result?.name??"料理"}」出锅并自动保温啦，随时来盛`)}else v.stage1RewardMsg?Ve(v.stage1RewardMsg):v.newOrderTable&&(Wt.updateTableVisual("table_1"),Wt.updateTableVisual("table_2"),Ve(v.newOrderTable));zn.root.position.set(Pe.x,.04,Pe.y),zn.root.rotation.y=-ze.yaw,zn.root.visible=!0,ze.heldAnchor.visible=!1,kn==="bakery_main"?(ze.camera.position.set(15+Math.sin(Bn*.18)*.45,5.2,16.4),ze.camera.lookAt(15,1.05,9.6),gn.setCutaway(!0,!0)):(ze.camera.position.set(Pe.x+Math.sin(Bn*.18)*.6,5.6,Pe.y+6.8),ze.camera.lookAt(Pe.x,.95,Pe.y-.6),gn.setCutaway(!1,!1)),kn==="bakery_main"&&(ns.root.rotation.y=Math.atan2(Pe.x-na.x,Pe.y-na.y),ns.head.rotation.x=-.18+Math.sin(Bn*2.1)*.06,ns.tail.rotation.z=-.6+Math.sin(Bn*3.5)*.22,ta.root.position.set(Mn.x,.04,Mn.y),ta.tail.rotation.x=Math.sin(Bn*7)*.25),ci.update(m);const b=Mo(p,Uo,Oo,Fo);gn.updateEffects(m,Bn,b.phase),Hn==="afk-view"&&n-ud>=1e3&&(ud=n,hr(p)),xs>0&&(xs-=m,xs<=0&&No.classList.add("hidden")),qn.render(gn.scene,ze.camera),requestAnimationFrame(po);return}const t=Math.max(0,Math.min(.05,(n-Kr)/1e3));Kr=n,Bn+=t;const i=document.hidden?null:bp.poll(),s=!Pn.classList.contains("hidden");if(i?.connected)if(s){if(i.back)Us();else if(i.interact){const m=document.getElementById("fishPullBtn");m&&!m.disabled&&m.click()}}else(i.lookX!==0||i.lookY!==0)&&ze.rotate(-i.lookX*2.2*t,-i.lookY*1.7*t),i.interact&&Ls(),i.cycleAlt&&Jd(),i.bag&&Vd.click(),i.prevHeld&&th(-1),i.nextHeld&&th(1),i.map&&ur(It),i.journal&&Ud(It),i.toggleView&&$d();let a=Bo.x+(!s&&i?.connected?i.moveX:0),r=-Bo.y+(!s&&i?.connected?-i.moveY:0);if((ni.has("w")||ni.has("arrowup"))&&(r+=1),(ni.has("s")||ni.has("arrowdown"))&&(r-=1),(ni.has("a")||ni.has("arrowleft"))&&(a-=1),(ni.has("d")||ni.has("arrowright"))&&(a+=1),Pe.moving=!1,Math.hypot(a,r)>.1){const m=Math.hypot(a,r),p=r/m,v=a/m,{fx:b,fz:w}=ze.getForwardXZ(),P=-w,S=b,g=b*p+P*v,T=w*p+S*v,R=4.4*Wl(Qe.save.vitals),M=Math.max(.5,Math.min(Ln.w-1.5,Pe.x+g*R*t)),k=Math.max(.5,Math.min(Ln.h-1.5,Pe.y+T*R*t));lo(Math.floor(M+.5),Math.floor(Pe.y+.5))||(Pe.x=M),lo(Math.floor(Pe.x+.5),Math.floor(k+.5))||(Pe.y=k),Math.abs(g)>Math.abs(T)?Pe.dir=g>0?"right":"left":Pe.dir=T>0?"down":"up",Pe.moving=!0,Pe.walkAcc+=t*9}else if(vi.length>0){const m=vi[0],p=m.x-Pe.x,v=m.y-Pe.y,b=Math.hypot(p,v);if(b<.08)Pe.x=m.x,Pe.y=m.y,vi.shift(),vi.length===0&&Ti&&(Ls(),Ti=null);else{const w=Math.min(b,4.6*Wl(Qe.save.vitals)*t);Pe.x=Math.max(.5,Math.min(Ln.w-1.5,Pe.x+p/b*w)),Pe.y=Math.max(.5,Math.min(Ln.h-1.5,Pe.y+v/b*w)),Math.abs(p)>Math.abs(v)?Pe.dir=p>0?"right":"left":Pe.dir=v>0?"down":"up",Pe.moving=!0,Pe.walkAcc+=t*9}}const o=Date.now(),c=Qe.tick(t,o);if(c.newlyReady.length>0){const m=c.newlyReady[0];Ve(`🍲「${m.result?.name??"料理"}」出锅并自动保温啦，随时来端`)}else c.stage1RewardMsg?Ve(c.stage1RewardMsg):c.newOrderTable&&(Wt.updateTableVisual("table_1"),Wt.updateTableVisual("table_2"),Ve(c.newOrderTable));zn.root.position.set(Pe.x,.04,Pe.y),zn.root.rotation.y=-ze.yaw;const l=Pe.moving?Math.sin(Pe.walkAcc)*.42:0;if(zn.leftLeg.rotation.x=l,zn.rightLeg.rotation.x=-l,zn.leftArm.rotation.x=-l*.65,zn.rightArm.rotation.x=Xn!=="none"?.55:l*.65,ze.update(t,Pe.x,Pe.y,lo,zn.root,kn==="bakery_main"),gn.setCutaway(ze.camera.position.z>12.1&&ze.getBlend()>.15,ze.getBlend()>.3),gi=Kd(),kn==="bakery_main"){const m=Math.atan2(Pe.x-na.x,Pe.y-na.y);ns.root.rotation.y=m,ns.head.rotation.x=-.18+Math.sin(Bn*2.1)*.06,ns.tail.rotation.z=-.6+Math.sin(Bn*3.5)*.22,Mn.yielding=gi.yieldPetIds.includes("dog_1");const p=Mn.yielding?Mn.homeX:18.2,v=Mn.yielding?Mn.homeY:8.65;Mn.x+=(p-Mn.x)*Math.min(1,t*6),Mn.y+=(v-Mn.y)*Math.min(1,t*6),ta.root.position.set(Mn.x,.04,Mn.y),ta.tail.rotation.x=Math.sin(Bn*7)*.25}ci.update(t),Vt.isConnected()&&Vt.sendMove(Pe.x,Pe.y,Pe.dir,ze.yaw,ze.mode,Pe.moving?"walk":"idle");const d=Mo(o,Uo,Oo,Fo);gn.setHighlight(gi.primary,Xn,ws,ze.mode,Bn),gn.updateEffects(t,Bn,d.phase),Tw.textContent=`${Mp[d.weather]??"☀️"} ${d.seasonZh} · 第 ${d.dayOfSeason} 天 · ${d.weatherZh}`,Aw.textContent=rp(d),d.townEvent?(Zc.textContent=d.townEvent,Zc.classList.remove("hidden")):Zc.classList.add("hidden"),document.getElementById("coinText").textContent=`🪙 ${Qe.save.coins}`,document.getElementById("repText").textContent=`★ 口碑 ${Qe.save.rep}`,Vw.style.width=`${Math.round(Qe.save.vitals.hunger)}%`,Ww.style.width=`${Math.round(Qe.save.vitals.thirst)}%`;const f=Qe.getDishes().reduce((m,p)=>m+p.item.count,0);Jf.textContent=String(f),Jf.classList.toggle("hidden",f<=0);const u=gi.primary,h=ze.mode==="1p";if(Zf.classList.toggle("hidden",!h),Zf.classList.toggle("locked",!!u),h&&u){const m=u.trayInfo?` · ${u.trayInfo.count}/${u.trayInfo.capacity}`:u.kind==="stove"&&u.stationId?Qe.getStoveLabelSuffix(u.stationId,o):"";Wc.textContent=`${Xc(u)} ${u.label}${m} · E`,Wc.classList.remove("hidden")}else Wc.classList.add("hidden");u?(ld.classList.remove("dim"),qf.textContent=Xc(u),Yf.textContent=u.trayInfo?`${u.trayInfo.count}/${u.trayInfo.capacity}`:u.kind==="stove"&&u.stationId?`${u.label}${Qe.getStoveLabelSuffix(u.stationId,o)}`:u.label):(ld.classList.add("dim"),qf.textContent=as?"🛠":"·",Yf.textContent=as?"装修锁定":"靠近试试");const _=gi.alternatives.slice(0,2),y=_.map(m=>m.id).join(",");y!==jf&&(jf=y,Kf.innerHTML="",_.forEach((m,p)=>{const v=document.createElement("button");v.type="button",v.className="alt-dot",v.dataset.idx=String(p),v.title=`切换到：${m.label}`,v.textContent=Xc(m),v.addEventListener("pointerdown",b=>{b.stopPropagation(),Ai=m.id,Ve(`已切换到邻格：「${m.label}」`)}),Kf.appendChild(v)})),xs>0&&(xs-=t,xs<=0&&No.classList.add("hidden")),qn.render(gn.scene,ze.camera),requestAnimationFrame(po)}const Ga=new URLSearchParams(window.location.search),ih=Ga.get("ws");if(ih){const n=Wi(ih);n?(fd={url:n,invite:(Ga.get("invite")??"").trim().slice(0,64),nickname:(Ga.get("nick")??"").trim().slice(0,16)||"店长"},window.setTimeout(()=>{Yo(It),Ve("已从链接预填联机地址，请确认来源可信后手动点击连接")},0)):Ve("链接中的联机地址无效或不受支持，已安全忽略");const e=new URL(window.location.href);e.searchParams.delete("invite"),e.searchParams.delete("ws"),e.searchParams.delete("nick"),window.history.replaceState(null,"",e.toString())}else if(Ga.has("invite")||Ga.has("nick")){const n=new URL(window.location.href);n.searchParams.delete("invite"),n.searchParams.delete("nick"),window.history.replaceState(null,"",n.toString())}window.__nongfuDebug={getMode:()=>ze.mode,getBlend:()=>ze.getBlend(),getPrimary:()=>gi.primary?.id??null,getZone:()=>kn,enterZone:(n,e)=>Wd(n,e,!0),connect:(n,e,t)=>Vt.connect({url:n,invite:e,nickname:t}),openStove:n=>yp(It,n,Date.now()),openPrep:n=>vp(It,n),openJournal:()=>Ud(It,Date.now()),openBag:()=>Do(It),openZoneMap:()=>ur(It),openOnline:()=>Yo(It),openPlatform:()=>Fd(It,Fp),setAfkMode:n=>va(!!n),getOrientationState:()=>Hn,openFishing:(n="fish_stream")=>Od(It,n,n==="fish_pier"?"东海深水栈桥钓点":"森林瀑布溪流钓点"),getOnlineInfo:()=>({connected:Vt.isConnected(),onlineCount:Vt.getOnlineCount(),peerCount:ci.getPeers().length}),setPose:(n,e,t,i,s)=>{Pe.x=n,Pe.y=e,ze.yaw=t,ze.pitch=i,s&&(ze.setMode(s),Zd(s)),Vt.isConnected()&&Vt.sendMove(n,e,Pe.dir,t,ze.mode,"idle",!0)}};requestAnimationFrame(po);
