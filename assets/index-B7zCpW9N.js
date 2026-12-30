(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const a of s)if(a.type==="childList")for(const r of a.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&i(r)}).observe(document,{childList:!0,subtree:!0});function t(s){const a={};return s.integrity&&(a.integrity=s.integrity),s.referrerPolicy&&(a.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?a.credentials="include":s.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function i(s){if(s.ep)return;s.ep=!0;const a=t(s);fetch(s.href,a)}})();/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Id="188",Hm=0,Iu=1,Gm=2,cr=1,Vm=2,ir=3,Hs=0,Bn=1,Kt=2,wa=0,dr=1,fc=2,ku=3,Lu=4,Wm=5,_a=100,$m=101,Zm=102,Xm=103,qm=104,Ym=200,Km=201,Jm=202,jm=203,Nh=204,Dh=205,Qm=206,e0=207,t0=208,n0=209,i0=210,s0=211,a0=212,r0=213,o0=214,hc=0,pc=1,mc=2,_r=3,gc=4,_c=5,vc=6,yc=7,Uh=0,l0=1,c0=2,Yi=0,Oh=1,Fh=2,Bh=3,kd=4,zh=5,Hh=6,Gh=7,Vh=300,bs=301,Gs=302,wo=303,So=304,vr=1e3,$i=1001,xc=1002,Zt=1003,Sl=1004,Nu=1005,On=1006,d0=1007,Aa=1008,qn=1009,Wh=1010,$h=1011,yr=1012,Ld=1013,Ai=1014,ui=1015,Ri=1016,Nd=1017,Dd=1018,Ra=1020,Zh=35902,Xh=35899,qh=1021,Yh=1022,Si=1023,ts=1026,Gi=1027,Kh=1028,Ud=1029,Vs=1030,Od=1031,Fd=1033,bo=33776,Mo=33777,Eo=33778,To=33779,wc=35840,Sc=35841,bc=35842,Mc=35843,Ec=36196,Tc=37492,Ac=37496,Rc=37488,Cc=37489,Oo=37490,Pc=37491,Ic=37808,kc=37809,Lc=37810,Nc=37811,Dc=37812,Uc=37813,Oc=37814,Fc=37815,Bc=37816,zc=37817,Hc=37818,Gc=37819,Vc=37820,Wc=37821,$c=36492,Zc=36494,Xc=36495,qc=36283,Yc=36284,Fo=36285,Kc=36286,u0=3200,Jc=0,f0=1,ps="",sn="srgb",Bo="srgb-linear",zo="linear",Tt="srgb",bl=7680,h0=519,p0=512,m0=513,g0=514,Jh=515,_0=516,v0=517,jh=518,Qh=519,ep=35044,Du="300 es",hi=2e3,xr=2001;function y0(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Ho(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function x0(){const n=Ho("canvas");return n.style.display="block",n}const Uu={};function Go(...n){const e="THREE."+n.shift();console.log(e,...n)}function tp(n){const e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function et(...n){n=tp(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function yt(...n){n=tp(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function pi(...n){const e=n.join(" ");e in Uu||(Uu[e]=!0,et(...n))}function w0(n,e,t){return new Promise(function(i,s){function a(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:i()}}setTimeout(a,t)})}const S0={[hc]:hc,[mc]:vc,[gc]:gc,[_r]:_c,[pc]:pc,[vc]:mc,[yc]:yc,[_c]:_r};class Js{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const s=i[e];if(s!==void 0){const a=s.indexOf(t);a!==-1&&s.splice(a,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const s=i.slice(0);for(let a=0,r=s.length;a<r;a++)s[a].call(this,e);e.target=null}}}const yn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ml=Math.PI/180,jc=180/Math.PI;function js(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(yn[n&255]+yn[n>>8&255]+yn[n>>16&255]+yn[n>>24&255]+"-"+yn[e&255]+yn[e>>8&255]+"-"+yn[e>>16&15|64]+yn[e>>24&255]+"-"+yn[t&63|128]+yn[t>>8&255]+"-"+yn[t>>16&255]+yn[t>>24&255]+yn[i&255]+yn[i>>8&255]+yn[i>>16&255]+yn[i>>24&255]).toLowerCase()}function ct(n,e,t){return Math.max(e,Math.min(t,n))}function b0(n,e){return(n%e+e)%e}function El(n,e,t){return(1-t)*n+t*e}function Qc(n){return Math.pow(2,Math.floor(Math.log2(n)))}function rl(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function np(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;const t=rl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function ip(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;const t=rl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}class Re{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ct(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(ct(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),s=Math.sin(t),a=this.x-e.x,r=this.y-e.y;return this.x=a*i-r*s+e.x,this.y=a*s+r*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ba{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,a,r,o){let l=i[s+0],c=i[s+1],d=i[s+2],f=i[s+3],u=a[r+0],h=a[r+1],g=a[r+2],v=a[r+3];if(f!==v||l!==u||c!==h||d!==g){let m=l*u+c*h+d*g+f*v;m<0&&(u=-u,h=-h,g=-g,v=-v,m=-m);let p=1-o;if(m<.9995){const y=Math.acos(m),x=Math.sin(y);p=Math.sin(p*y)/x,o=Math.sin(o*y)/x,l=l*p+u*o,c=c*p+h*o,d=d*p+g*o,f=f*p+v*o}else{l=l*p+u*o,c=c*p+h*o,d=d*p+g*o,f=f*p+v*o;const y=1/Math.sqrt(l*l+c*c+d*d+f*f);l*=y,c*=y,d*=y,f*=y}}e[t]=l,e[t+1]=c,e[t+2]=d,e[t+3]=f}static multiplyQuaternionsFlat(e,t,i,s,a,r){const o=i[s],l=i[s+1],c=i[s+2],d=i[s+3],f=a[r],u=a[r+1],h=a[r+2],g=a[r+3];return e[t]=o*g+d*f+l*h-c*u,e[t+1]=l*g+d*u+c*f-o*h,e[t+2]=c*g+d*h+o*u-l*f,e[t+3]=d*g-o*f-l*u-c*h,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,s=e._y,a=e._z,r=e._order,o=Math.cos,l=Math.sin,c=o(i/2),d=o(s/2),f=o(a/2),u=l(i/2),h=l(s/2),g=l(a/2);switch(r){case"XYZ":this._x=u*d*f+c*h*g,this._y=c*h*f-u*d*g,this._z=c*d*g+u*h*f,this._w=c*d*f-u*h*g;break;case"YXZ":this._x=u*d*f+c*h*g,this._y=c*h*f-u*d*g,this._z=c*d*g-u*h*f,this._w=c*d*f+u*h*g;break;case"ZXY":this._x=u*d*f-c*h*g,this._y=c*h*f+u*d*g,this._z=c*d*g+u*h*f,this._w=c*d*f-u*h*g;break;case"ZYX":this._x=u*d*f-c*h*g,this._y=c*h*f+u*d*g,this._z=c*d*g-u*h*f,this._w=c*d*f+u*h*g;break;case"YZX":this._x=u*d*f+c*h*g,this._y=c*h*f+u*d*g,this._z=c*d*g-u*h*f,this._w=c*d*f-u*h*g;break;case"XZY":this._x=u*d*f-c*h*g,this._y=c*h*f-u*d*g,this._z=c*d*g+u*h*f,this._w=c*d*f+u*h*g;break;default:et("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],s=t[4],a=t[8],r=t[1],o=t[5],l=t[9],c=t[2],d=t[6],f=t[10],u=i+o+f;if(u>0){const h=.5/Math.sqrt(u+1);this._w=.25/h,this._x=(d-l)*h,this._y=(a-c)*h,this._z=(r-s)*h}else if(i>o&&i>f){const h=2*Math.sqrt(1+i-o-f);this._w=(d-l)/h,this._x=.25*h,this._y=(s+r)/h,this._z=(a+c)/h}else if(o>f){const h=2*Math.sqrt(1+o-i-f);this._w=(a-c)/h,this._x=(s+r)/h,this._y=.25*h,this._z=(l+d)/h}else{const h=2*Math.sqrt(1+f-i-o);this._w=(r-s)/h,this._x=(a+c)/h,this._y=(l+d)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ct(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,s=e._y,a=e._z,r=e._w,o=t._x,l=t._y,c=t._z,d=t._w;return this._x=i*d+r*o+s*c-a*l,this._y=s*d+r*l+a*o-i*c,this._z=a*d+r*c+i*l-s*o,this._w=r*d-i*o-s*l-a*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,a=e._z,r=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,a=-a,r=-r,o=-o);let l=1-t;if(o<.9995){const c=Math.acos(o),d=Math.sin(c);l=Math.sin(l*c)/d,t=Math.sin(t*c)/d,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+a*t,this._w=this._w*l+r*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+a*t,this._w=this._w*l+r*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class F{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ou.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ou.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,s=this.z,a=e.elements;return this.x=a[0]*t+a[3]*i+a[6]*s,this.y=a[1]*t+a[4]*i+a[7]*s,this.z=a[2]*t+a[5]*i+a[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,a=e.elements,r=1/(a[3]*t+a[7]*i+a[11]*s+a[15]);return this.x=(a[0]*t+a[4]*i+a[8]*s+a[12])*r,this.y=(a[1]*t+a[5]*i+a[9]*s+a[13])*r,this.z=(a[2]*t+a[6]*i+a[10]*s+a[14])*r,this}applyQuaternion(e){const t=this.x,i=this.y,s=this.z,a=e.x,r=e.y,o=e.z,l=e.w,c=2*(r*s-o*i),d=2*(o*t-a*s),f=2*(a*i-r*t);return this.x=t+l*c+r*f-o*d,this.y=i+l*d+o*c-a*f,this.z=s+l*f+a*d-r*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,s=this.z,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s,this.y=a[1]*t+a[5]*i+a[9]*s,this.z=a[2]*t+a[6]*i+a[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this.z=ct(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this.z=ct(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ct(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,s=e.y,a=e.z,r=t.x,o=t.y,l=t.z;return this.x=s*l-a*o,this.y=a*r-i*l,this.z=i*o-s*r,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Tl.copy(this).projectOnVector(e),this.sub(Tl)}reflect(e){return this.sub(Tl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(ct(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Tl=new F,Ou=new Ba;class it{static{this.prototype.isMatrix3=!0}constructor(e,t,i,s,a,r,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,a,r,o,l,c)}set(e,t,i,s,a,r,o,l,c){const d=this.elements;return d[0]=e,d[1]=s,d[2]=o,d[3]=t,d[4]=a,d[5]=l,d[6]=i,d[7]=r,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,a=this.elements,r=i[0],o=i[3],l=i[6],c=i[1],d=i[4],f=i[7],u=i[2],h=i[5],g=i[8],v=s[0],m=s[3],p=s[6],y=s[1],x=s[4],w=s[7],A=s[2],b=s[5],_=s[8];return a[0]=r*v+o*y+l*A,a[3]=r*m+o*x+l*b,a[6]=r*p+o*w+l*_,a[1]=c*v+d*y+f*A,a[4]=c*m+d*x+f*b,a[7]=c*p+d*w+f*_,a[2]=u*v+h*y+g*A,a[5]=u*m+h*x+g*b,a[8]=u*p+h*w+g*_,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],s=e[2],a=e[3],r=e[4],o=e[5],l=e[6],c=e[7],d=e[8];return t*r*d-t*o*c-i*a*d+i*o*l+s*a*c-s*r*l}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],a=e[3],r=e[4],o=e[5],l=e[6],c=e[7],d=e[8],f=d*r-o*c,u=o*l-d*a,h=c*a-r*l,g=t*f+i*u+s*h;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return e[0]=f*v,e[1]=(s*c-d*i)*v,e[2]=(o*i-s*r)*v,e[3]=u*v,e[4]=(d*t-s*l)*v,e[5]=(s*a-o*t)*v,e[6]=h*v,e[7]=(i*l-c*t)*v,e[8]=(r*t-i*a)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,a,r,o){const l=Math.cos(a),c=Math.sin(a);return this.set(i*l,i*c,-i*(l*r+c*o)+r+e,-s*c,s*l,-s*(-c*r+l*o)+o+t,0,0,1),this}scale(e,t){return pi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Al.makeScale(e,t)),this}rotate(e){return pi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Al.makeRotation(-e)),this}translate(e,t){return pi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Al.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Al=new it,Fu=new it().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Bu=new it().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function M0(){const n={enabled:!0,workingColorSpace:Bo,spaces:{},convert:function(s,a,r){return this.enabled===!1||a===r||!a||!r||(this.spaces[a].transfer===Tt&&(s.r=Ki(s.r),s.g=Ki(s.g),s.b=Ki(s.b)),this.spaces[a].primaries!==this.spaces[r].primaries&&(s.applyMatrix3(this.spaces[a].toXYZ),s.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===Tt&&(s.r=Sa(s.r),s.g=Sa(s.g),s.b=Sa(s.b))),s},workingToColorSpace:function(s,a){return this.convert(s,this.workingColorSpace,a)},colorSpaceToWorking:function(s,a){return this.convert(s,a,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ps?zo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,a=this.workingColorSpace){return s.fromArray(this.spaces[a].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,a,r){return s.copy(this.spaces[r].fromXYZ).multiply(this.spaces[a].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Bo]:{primaries:e,whitePoint:i,transfer:zo,toXYZ:Fu,fromXYZ:Bu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:sn},outputColorSpaceConfig:{drawingBufferColorSpace:sn}},[sn]:{primaries:e,whitePoint:i,transfer:Tt,toXYZ:Fu,fromXYZ:Bu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:sn}}}),n}const gt=M0();function Ki(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Sa(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let ea;class E0{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{ea===void 0&&(ea=Ho("canvas")),ea.width=e.width,ea.height=e.height;const s=ea.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=ea}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Ho("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const s=i.getImageData(0,0,e.width,e.height),a=s.data;for(let r=0;r<a.length;r++)a[r]=Ki(a[r]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Ki(t[i]/255)*255):t[i]=Ki(t[i]);return{data:t,width:e.width,height:e.height}}else return et("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let T0=0;class Bd{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:T0++}),this.uuid=js(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let a;if(Array.isArray(s)){a=[];for(let r=0,o=s.length;r<o;r++)s[r].isDataTexture?a.push(Rl(s[r].image)):a.push(Rl(s[r]))}else a=Rl(s);i.url=a}return t||(e.images[this.uuid]=i),i}}function Rl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?E0.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(et("Texture: Unable to serialize Texture."),{})}let A0=0;const Cl=new F;class fn extends Js{constructor(e=fn.DEFAULT_IMAGE,t=fn.DEFAULT_MAPPING,i=$i,s=$i,a=On,r=Aa,o=Si,l=qn,c=fn.DEFAULT_ANISOTROPY,d=ps){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:A0++}),this.uuid=js(),this.name="",this.source=new Bd(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=a,this.minFilter=r,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Re(0,0),this.repeat=new Re(1,1),this.center=new Re(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new it,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Cl).x}get height(){return this.source.getSize(Cl).y}get depth(){return this.source.getSize(Cl).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){et(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){et(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Vh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case vr:e.x=e.x-Math.floor(e.x);break;case $i:e.x=e.x<0?0:1;break;case xc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case vr:e.y=e.y-Math.floor(e.y);break;case $i:e.y=e.y<0?0:1;break;case xc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}fn.DEFAULT_IMAGE=null;fn.DEFAULT_MAPPING=Vh;fn.DEFAULT_ANISOTROPY=1;class zt{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,a=this.w,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s+r[12]*a,this.y=r[1]*t+r[5]*i+r[9]*s+r[13]*a,this.z=r[2]*t+r[6]*i+r[10]*s+r[14]*a,this.w=r[3]*t+r[7]*i+r[11]*s+r[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){const t=ct(e.w,-1,1);this.w=2*Math.acos(t);const i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,s,a;const l=e.elements,c=l[0],d=l[4],f=l[8],u=l[1],h=l[5],g=l[9],v=l[2],m=l[6],p=l[10];if(Math.abs(d-u)<.01&&Math.abs(f-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(d+u)<.1&&Math.abs(f+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+h+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const x=(c+1)/2,w=(h+1)/2,A=(p+1)/2,b=(d+u)/4,_=(f+v)/4,M=(g+m)/4;return x>w&&x>A?x<.01?(i=0,s=.707106781,a=.707106781):(i=Math.sqrt(x),s=b/i,a=_/i):w>A?w<.01?(i=.707106781,s=0,a=.707106781):(s=Math.sqrt(w),i=b/s,a=M/s):A<.01?(i=.707106781,s=.707106781,a=0):(a=Math.sqrt(A),i=_/a,s=M/a),this.set(i,s,a,t),this}let y=Math.sqrt((m-g)*(m-g)+(f-v)*(f-v)+(u-d)*(u-d));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(f-v)/y,this.z=(u-d)/y,this.w=Math.acos((c+h+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this.z=ct(this.z,e.z,t.z),this.w=ct(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this.z=ct(this.z,e,t),this.w=ct(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ct(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class R0 extends Js{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:On,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new zt(0,0,e,t),this.scissorTest=!1,this.viewport=new zt(0,0,e,t),this.textures=[];const s=i.count;for(let a=0;a<s;a++)this.textures[a]=new fn({width:e,height:t,depth:i.depth}),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:On,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let a=0,r=this.textures.length;a<r;a++){const o=this.textures[a],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}const s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new Bd(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Mi extends R0{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class sp extends fn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Zt,this.minFilter=Zt,this.wrapR=$i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class C0 extends fn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Zt,this.minFilter=Zt,this.wrapR=$i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}class Ut{static{this.prototype.isMatrix4=!0}constructor(e,t,i,s,a,r,o,l,c,d,f,u,h,g,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,a,r,o,l,c,d,f,u,h,g,v,m)}set(e,t,i,s,a,r,o,l,c,d,f,u,h,g,v,m){const p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=a,p[5]=r,p[9]=o,p[13]=l,p[2]=c,p[6]=d,p[10]=f,p[14]=u,p[3]=h,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ut().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,i=e.elements,s=1/ta.setFromMatrixColumn(e,0).length(),a=1/ta.setFromMatrixColumn(e,1).length(),r=1/ta.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*a,t[5]=i[5]*a,t[6]=i[6]*a,t[7]=0,t[8]=i[8]*r,t[9]=i[9]*r,t[10]=i[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,s=e.y,a=e.z,r=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),d=Math.cos(a),f=Math.sin(a);if(e.order==="XYZ"){const u=r*d,h=r*f,g=o*d,v=o*f;t[0]=l*d,t[4]=-l*f,t[8]=c,t[1]=h+g*c,t[5]=u-v*c,t[9]=-o*l,t[2]=v-u*c,t[6]=g+h*c,t[10]=r*l}else if(e.order==="YXZ"){const u=l*d,h=l*f,g=c*d,v=c*f;t[0]=u+v*o,t[4]=g*o-h,t[8]=r*c,t[1]=r*f,t[5]=r*d,t[9]=-o,t[2]=h*o-g,t[6]=v+u*o,t[10]=r*l}else if(e.order==="ZXY"){const u=l*d,h=l*f,g=c*d,v=c*f;t[0]=u-v*o,t[4]=-r*f,t[8]=g+h*o,t[1]=h+g*o,t[5]=r*d,t[9]=v-u*o,t[2]=-r*c,t[6]=o,t[10]=r*l}else if(e.order==="ZYX"){const u=r*d,h=r*f,g=o*d,v=o*f;t[0]=l*d,t[4]=g*c-h,t[8]=u*c+v,t[1]=l*f,t[5]=v*c+u,t[9]=h*c-g,t[2]=-c,t[6]=o*l,t[10]=r*l}else if(e.order==="YZX"){const u=r*l,h=r*c,g=o*l,v=o*c;t[0]=l*d,t[4]=v-u*f,t[8]=g*f+h,t[1]=f,t[5]=r*d,t[9]=-o*d,t[2]=-c*d,t[6]=h*f+g,t[10]=u-v*f}else if(e.order==="XZY"){const u=r*l,h=r*c,g=o*l,v=o*c;t[0]=l*d,t[4]=-f,t[8]=c*d,t[1]=u*f+v,t[5]=r*d,t[9]=h*f-g,t[2]=g*f-h,t[6]=o*d,t[10]=v*f+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(P0,e,I0)}lookAt(e,t,i){const s=this.elements;return Vn.subVectors(e,t),Vn.lengthSq()===0&&(Vn.z=1),Vn.normalize(),os.crossVectors(i,Vn),os.lengthSq()===0&&(Math.abs(i.z)===1?Vn.x+=1e-4:Vn.z+=1e-4,Vn.normalize(),os.crossVectors(i,Vn)),os.normalize(),Br.crossVectors(Vn,os),s[0]=os.x,s[4]=Br.x,s[8]=Vn.x,s[1]=os.y,s[5]=Br.y,s[9]=Vn.y,s[2]=os.z,s[6]=Br.z,s[10]=Vn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,a=this.elements,r=i[0],o=i[4],l=i[8],c=i[12],d=i[1],f=i[5],u=i[9],h=i[13],g=i[2],v=i[6],m=i[10],p=i[14],y=i[3],x=i[7],w=i[11],A=i[15],b=s[0],_=s[4],M=s[8],C=s[12],R=s[1],L=s[5],U=s[9],P=s[13],N=s[2],V=s[6],G=s[10],D=s[14],X=s[3],W=s[7],j=s[11],le=s[15];return a[0]=r*b+o*R+l*N+c*X,a[4]=r*_+o*L+l*V+c*W,a[8]=r*M+o*U+l*G+c*j,a[12]=r*C+o*P+l*D+c*le,a[1]=d*b+f*R+u*N+h*X,a[5]=d*_+f*L+u*V+h*W,a[9]=d*M+f*U+u*G+h*j,a[13]=d*C+f*P+u*D+h*le,a[2]=g*b+v*R+m*N+p*X,a[6]=g*_+v*L+m*V+p*W,a[10]=g*M+v*U+m*G+p*j,a[14]=g*C+v*P+m*D+p*le,a[3]=y*b+x*R+w*N+A*X,a[7]=y*_+x*L+w*V+A*W,a[11]=y*M+x*U+w*G+A*j,a[15]=y*C+x*P+w*D+A*le,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],s=e[8],a=e[12],r=e[1],o=e[5],l=e[9],c=e[13],d=e[2],f=e[6],u=e[10],h=e[14],g=e[3],v=e[7],m=e[11],p=e[15],y=l*h-c*u,x=o*h-c*f,w=o*u-l*f,A=r*h-c*d,b=r*u-l*d,_=r*f-o*d;return t*(v*y-m*x+p*w)-i*(g*y-m*A+p*b)+s*(g*x-v*A+p*_)-a*(g*w-v*b+m*_)}determinantAffine(){const e=this.elements,t=e[0],i=e[4],s=e[8],a=e[1],r=e[5],o=e[9],l=e[2],c=e[6],d=e[10];return t*(r*d-o*c)-i*(a*d-o*l)+s*(a*c-r*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],a=e[3],r=e[4],o=e[5],l=e[6],c=e[7],d=e[8],f=e[9],u=e[10],h=e[11],g=e[12],v=e[13],m=e[14],p=e[15],y=t*o-i*r,x=t*l-s*r,w=t*c-a*r,A=i*l-s*o,b=i*c-a*o,_=s*c-a*l,M=d*v-f*g,C=d*m-u*g,R=d*p-h*g,L=f*m-u*v,U=f*p-h*v,P=u*p-h*m,N=y*P-x*U+w*L+A*R-b*C+_*M;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const V=1/N;return e[0]=(o*P-l*U+c*L)*V,e[1]=(s*U-i*P-a*L)*V,e[2]=(v*_-m*b+p*A)*V,e[3]=(u*b-f*_-h*A)*V,e[4]=(l*R-r*P-c*C)*V,e[5]=(t*P-s*R+a*C)*V,e[6]=(m*w-g*_-p*x)*V,e[7]=(d*_-u*w+h*x)*V,e[8]=(r*U-o*R+c*M)*V,e[9]=(i*R-t*U-a*M)*V,e[10]=(g*b-v*w+p*y)*V,e[11]=(f*w-d*b-h*y)*V,e[12]=(o*C-r*L-l*M)*V,e[13]=(t*L-i*C+s*M)*V,e[14]=(v*x-g*A-m*y)*V,e[15]=(d*A-f*x+u*y)*V,this}scale(e){const t=this.elements,i=e.x,s=e.y,a=e.z;return t[0]*=i,t[4]*=s,t[8]*=a,t[1]*=i,t[5]*=s,t[9]*=a,t[2]*=i,t[6]*=s,t[10]*=a,t[3]*=i,t[7]*=s,t[11]*=a,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),s=Math.sin(t),a=1-i,r=e.x,o=e.y,l=e.z,c=a*r,d=a*o;return this.set(c*r+i,c*o-s*l,c*l+s*o,0,c*o+s*l,d*o+i,d*l-s*r,0,c*l-s*o,d*l+s*r,a*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,a,r){return this.set(1,i,a,0,e,1,r,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){const s=this.elements,a=t._x,r=t._y,o=t._z,l=t._w,c=a+a,d=r+r,f=o+o,u=a*c,h=a*d,g=a*f,v=r*d,m=r*f,p=o*f,y=l*c,x=l*d,w=l*f,A=i.x,b=i.y,_=i.z;return s[0]=(1-(v+p))*A,s[1]=(h+w)*A,s[2]=(g-x)*A,s[3]=0,s[4]=(h-w)*b,s[5]=(1-(u+p))*b,s[6]=(m+y)*b,s[7]=0,s[8]=(g+x)*_,s[9]=(m-y)*_,s[10]=(1-(u+v))*_,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){const s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];const a=this.determinantAffine();if(a===0)return i.set(1,1,1),t.identity(),this;let r=ta.set(s[0],s[1],s[2]).length();const o=ta.set(s[4],s[5],s[6]).length(),l=ta.set(s[8],s[9],s[10]).length();a<0&&(r=-r),ri.copy(this);const c=1/r,d=1/o,f=1/l;return ri.elements[0]*=c,ri.elements[1]*=c,ri.elements[2]*=c,ri.elements[4]*=d,ri.elements[5]*=d,ri.elements[6]*=d,ri.elements[8]*=f,ri.elements[9]*=f,ri.elements[10]*=f,t.setFromRotationMatrix(ri),i.x=r,i.y=o,i.z=l,this}makePerspective(e,t,i,s,a,r,o=hi,l=!1){const c=this.elements,d=2*a/(t-e),f=2*a/(i-s),u=(t+e)/(t-e),h=(i+s)/(i-s);let g,v;if(l)g=a/(r-a),v=r*a/(r-a);else if(o===hi)g=-(r+a)/(r-a),v=-2*r*a/(r-a);else if(o===xr)g=-r/(r-a),v=-r*a/(r-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=d,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=h,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,a,r,o=hi,l=!1){const c=this.elements,d=2/(t-e),f=2/(i-s),u=-(t+e)/(t-e),h=-(i+s)/(i-s);let g,v;if(l)g=1/(r-a),v=r/(r-a);else if(o===hi)g=-2/(r-a),v=-(r+a)/(r-a);else if(o===xr)g=-1/(r-a),v=-a/(r-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=d,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=h,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const ta=new F,ri=new Ut,P0=new F(0,0,0),I0=new F(1,1,1),os=new F,Br=new F,Vn=new F,zu=new Ut,Hu=new Ba;class Ms{constructor(e=0,t=0,i=0,s=Ms.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const s=e.elements,a=s[0],r=s[4],o=s[8],l=s[1],c=s[5],d=s[9],f=s[2],u=s[6],h=s[10];switch(t){case"XYZ":this._y=Math.asin(ct(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,h),this._z=Math.atan2(-r,a)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ct(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,h),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,a),this._z=0);break;case"ZXY":this._x=Math.asin(ct(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,h),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-ct(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,h),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(ct(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-f,a)):(this._x=0,this._y=Math.atan2(o,h));break;case"XZY":this._z=Math.asin(-ct(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-d,h),this._y=0);break;default:et("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return zu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(zu,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Hu.setFromEuler(this),this.setFromQuaternion(Hu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ms.DEFAULT_ORDER="XYZ";class zd{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let k0=0;const Gu=new F,na=new Ba,Di=new Ut,zr=new F,qa=new F,L0=new F,N0=new Ba,Vu=new F(1,0,0),Wu=new F(0,1,0),$u=new F(0,0,1),Zu={type:"added"},D0={type:"removed"},ia={type:"childadded",child:null},Pl={type:"childremoved",child:null};let Il=!0,kl=!0;class Hn extends Js{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:k0++}),this.uuid=js(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Hn.DEFAULT_UP.clone();const e=new F,t=new Ms,i=new Ba,s=new F(1,1,1);function a(){i.setFromEuler(t,!1)}function r(){t.setFromQuaternion(i,void 0,!1)}t._onChange(a),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ut},normalMatrix:{value:new it}}),this.matrix=new Ut,this.matrixWorld=new Ut,this.matrixAutoUpdate=Il,this.matrixWorldAutoUpdate=kl,this.matrixWorldNeedsUpdate=!1,this.layers=new zd,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return na.setFromAxisAngle(e,t),this.quaternion.multiply(na),this}rotateOnWorldAxis(e,t){return na.setFromAxisAngle(e,t),this.quaternion.premultiply(na),this}rotateX(e){return this.rotateOnAxis(Vu,e)}rotateY(e){return this.rotateOnAxis(Wu,e)}rotateZ(e){return this.rotateOnAxis($u,e)}translateOnAxis(e,t){return Gu.copy(e).applyQuaternion(this.quaternion),this.position.add(Gu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Vu,e)}translateY(e){return this.translateOnAxis(Wu,e)}translateZ(e){return this.translateOnAxis($u,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Di.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?zr.copy(e):zr.set(e,t,i);const s=this.parent;this.updateWorldMatrix(!0,!1),qa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Di.lookAt(qa,zr,this.up):Di.lookAt(zr,qa,this.up),this.quaternion.setFromRotationMatrix(Di),s&&(Di.extractRotation(s.matrixWorld),na.setFromRotationMatrix(Di),this.quaternion.premultiply(na.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(yt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Zu),ia.child=e,this.dispatchEvent(ia),ia.child=null):yt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(D0),Pl.child=e,this.dispatchEvent(Pl),Pl.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Di.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Di.multiply(e.parent.matrixWorld)),e.applyMatrix4(Di),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Zu),ia.child=e,this.dispatchEvent(ia),ia.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){const r=this.children[i].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const s=this.children;for(let a=0,r=s.length;a<r;a++)s[a].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qa,e,L0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qa,N0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,i=e.y,s=e.z,a=this.matrix.elements;a[12]+=t-a[0]*t-a[4]*i-a[8]*s,a[13]+=i-a[1]*t-a[5]*i-a[9]*s,a[14]+=s-a[2]*t-a[6]*i-a[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){const a=this.children;for(let r=0,o=a.length;r<o;r++)a[r].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=a(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,d=l.length;c<d;c++){const f=l[c];a(e.shapes,f)}else a(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(a(e.materials,this.material[l]));s.material=o}else s.material=a(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(a(e.animations,l))}}if(t){const o=r(e.geometries),l=r(e.materials),c=r(e.textures),d=r(e.images),f=r(e.shapes),u=r(e.skeletons),h=r(e.animations),g=r(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),d.length>0&&(i.images=d),f.length>0&&(i.shapes=f),u.length>0&&(i.skeletons=u),h.length>0&&(i.animations=h),g.length>0&&(i.nodes=g)}return i.object=s,i;function r(o){const l=[];for(const c in o){const d=o[c];delete d.metadata,l.push(d)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return pi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Il}static set DEFAULT_MATRIX_AUTO_UPDATE(e){pi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Il=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return pi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),kl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){pi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),kl=e}}Hn.DEFAULT_UP=new F(0,1,0);class De extends Hn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const U0={type:"move"};class Ll{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new De,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new De,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new De,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,a=null,r=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){r=!0;for(const v of e.hand.values()){const m=t.getJointPose(v,i),p=this._getHandJoint(c,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const d=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=d.position.distanceTo(f.position),h=.02,g=.005;c.inputState.pinching&&u>h+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=h-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,i),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&a!==null&&(s=a),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(U0)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=a!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new De;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const ap={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},oi={h:0,s:0,l:0},ks={h:0,s:0,l:0};function Nl(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class nt{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=sn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,gt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=gt.workingColorSpace){return this.r=e,this.g=t,this.b=i,gt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=gt.workingColorSpace){if(e=b0(e,1),t=ct(t,0,1),i=ct(i,0,1),t===0)this.r=this.g=this.b=i;else{const a=i<=.5?i*(1+t):i+t-i*t,r=2*i-a;this.r=Nl(r,a,e+1/3),this.g=Nl(r,a,e),this.b=Nl(r,a,e-1/3)}return gt.colorSpaceToWorking(this,s),this}setStyle(e,t=sn){function i(a){a!==void 0&&parseFloat(a)<1&&et("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let a;const r=s[1],o=s[2];switch(r){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(100,parseFloat(a[1]))/100,Math.min(100,parseFloat(a[2]))/100,Math.min(100,parseFloat(a[3]))/100,t);break;case"hsl":case"hsla":if(a=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:et("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const a=s[1],r=a.length;if(r===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(r===6)return this.setHex(parseInt(a,16),t);et("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=sn){const i=ap[e.toLowerCase()];return i!==void 0?this.setHex(i,t):et("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ki(e.r),this.g=Ki(e.g),this.b=Ki(e.b),this}copyLinearToSRGB(e){return this.r=Sa(e.r),this.g=Sa(e.g),this.b=Sa(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=sn){return gt.workingToColorSpace(xn.copy(this),e),Math.round(ct(xn.r*255,0,255))*65536+Math.round(ct(xn.g*255,0,255))*256+Math.round(ct(xn.b*255,0,255))}getHexString(e=sn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=gt.workingColorSpace){gt.workingToColorSpace(xn.copy(this),t);const i=xn.r,s=xn.g,a=xn.b,r=Math.max(i,s,a),o=Math.min(i,s,a);let l,c;const d=(o+r)/2;if(o===r)l=0,c=0;else{const f=r-o;switch(c=d<=.5?f/(r+o):f/(2-r-o),r){case i:l=(s-a)/f+(s<a?6:0);break;case s:l=(a-i)/f+2;break;case a:l=(i-s)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=d,e}getRGB(e,t=gt.workingColorSpace){return gt.workingToColorSpace(xn.copy(this),t),e.r=xn.r,e.g=xn.g,e.b=xn.b,e}getStyle(e=sn){gt.workingToColorSpace(xn.copy(this),e);const t=xn.r,i=xn.g,s=xn.b;return e!==sn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(oi),this.setHSL(oi.h+e,oi.s+t,oi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(oi),e.getHSL(ks),oi.s===0&&(oi.h=ks.h),ks.s===0&&(ks.h=oi.h);const i=El(oi.h,ks.h,t),s=El(oi.s,ks.s,t),a=El(oi.l,ks.l,t);return this.setHSL(i,s,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,s=this.b,a=e.elements;return this.r=a[0]*t+a[3]*i+a[6]*s,this.g=a[1]*t+a[4]*i+a[7]*s,this.b=a[2]*t+a[5]*i+a[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const xn=new nt;nt.NAMES=ap;class Ir{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new nt(e),this.near=t,this.far=i}clone(){return new Ir(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class kr extends Hn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ms,this.environmentIntensity=1,this.environmentRotation=new Ms,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const li=new F,Ui=new F,Dl=new F,Oi=new F,sa=new F,aa=new F,Xu=new F,Ul=new F,Ol=new F,Fl=new F,Bl=new zt,zl=new zt,Hl=new zt;class Vi{constructor(e=new F,t=new F,i=new F){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),li.subVectors(e,t),s.cross(li);const a=s.lengthSq();return a>0?s.multiplyScalar(1/Math.sqrt(a)):s.set(0,0,0)}static getBarycoord(e,t,i,s,a){li.subVectors(s,t),Ui.subVectors(i,t),Dl.subVectors(e,t);const r=li.dot(li),o=li.dot(Ui),l=li.dot(Dl),c=Ui.dot(Ui),d=Ui.dot(Dl),f=r*c-o*o;if(f===0)return a.set(0,0,0),null;const u=1/f,h=(c*l-o*d)*u,g=(r*d-o*l)*u;return a.set(1-h-g,g,h)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Oi)===null?!1:Oi.x>=0&&Oi.y>=0&&Oi.x+Oi.y<=1}static getInterpolation(e,t,i,s,a,r,o,l){return this.getBarycoord(e,t,i,s,Oi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,Oi.x),l.addScaledVector(r,Oi.y),l.addScaledVector(o,Oi.z),l)}static getInterpolatedAttribute(e,t,i,s,a,r){return Bl.setScalar(0),zl.setScalar(0),Hl.setScalar(0),Bl.fromBufferAttribute(e,t),zl.fromBufferAttribute(e,i),Hl.fromBufferAttribute(e,s),r.setScalar(0),r.addScaledVector(Bl,a.x),r.addScaledVector(zl,a.y),r.addScaledVector(Hl,a.z),r}static isFrontFacing(e,t,i,s){return li.subVectors(i,t),Ui.subVectors(e,t),li.cross(Ui).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return li.subVectors(this.c,this.b),Ui.subVectors(this.a,this.b),li.cross(Ui).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Vi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Vi.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,a){return Vi.getInterpolation(e,this.a,this.b,this.c,t,i,s,a)}containsPoint(e){return Vi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Vi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,s=this.b,a=this.c;let r,o;sa.subVectors(s,i),aa.subVectors(a,i),Ul.subVectors(e,i);const l=sa.dot(Ul),c=aa.dot(Ul);if(l<=0&&c<=0)return t.copy(i);Ol.subVectors(e,s);const d=sa.dot(Ol),f=aa.dot(Ol);if(d>=0&&f<=d)return t.copy(s);const u=l*f-d*c;if(u<=0&&l>=0&&d<=0&&l-d>0)return r=l/(l-d),t.copy(i).addScaledVector(sa,r);Fl.subVectors(e,a);const h=sa.dot(Fl),g=aa.dot(Fl);if(g>=0&&h<=g)return t.copy(a);const v=h*c-l*g;if(v<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(i).addScaledVector(aa,o);const m=d*g-h*f;if(m<=0&&f-d>=0&&h-g>=0)return Xu.subVectors(a,s),o=(f-d)/(f-d+(h-g)),t.copy(s).addScaledVector(Xu,o);const p=1/(m+v+u);return r=v*p,o=u*p,t.copy(i).addScaledVector(sa,r).addScaledVector(aa,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Lr{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(ci.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(ci.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=ci.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const a=i.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let r=0,o=a.count;r<o;r++)e.isMesh===!0?e.getVertexPosition(r,ci):ci.fromBufferAttribute(a,r),ci.applyMatrix4(e.matrixWorld),this.expandByPoint(ci);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Hr.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Hr.copy(i.boundingBox)),Hr.applyMatrix4(e.matrixWorld),this.union(Hr)}const s=e.children;for(let a=0,r=s.length;a<r;a++)this.expandByObject(s[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,ci),ci.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Ya),Gr.subVectors(this.max,Ya),ra.subVectors(e.a,Ya),oa.subVectors(e.b,Ya),la.subVectors(e.c,Ya),!Gl(O0,ra,oa,la,Gr)))return!1;ls.subVectors(oa,ra),cs.subVectors(la,oa),Ls.subVectors(ra,la);let t=[0,-ls.z,ls.y,0,-cs.z,cs.y,0,-Ls.z,Ls.y,ls.z,0,-ls.x,cs.z,0,-cs.x,Ls.z,0,-Ls.x,-ls.y,ls.x,0,-cs.y,cs.x,0,-Ls.y,Ls.x,0];return Gl(t,ra,oa,la,Gr)?(Vr.crossVectors(ls,cs),t=[Vr.x,Vr.y,Vr.z],Gl(t,ra,oa,la,Gr)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ci).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ci).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Fi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Fi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Fi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Fi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Fi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Fi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Fi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Fi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Fi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Fi=[new F,new F,new F,new F,new F,new F,new F,new F],ci=new F,Hr=new Lr,ra=new F,oa=new F,la=new F,ls=new F,cs=new F,Ls=new F,Ya=new F,Gr=new F,Vr=new F,Ns=new F,O0=[1,0,0,0,1,0,0,0,1];function Gl(n,e,t,i,s){for(let a=0,r=n.length-3;a<=r;a+=3){Ns.fromArray(n,a);const o=s.x*Math.abs(Ns.x)+s.y*Math.abs(Ns.y)+s.z*Math.abs(Ns.z),l=e.dot(Ns),c=t.dot(Ns),d=i.dot(Ns);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>o)return!1}return!0}const jt=new F,Wr=new Re;let F0=0;class xs extends Js{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:F0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=ep,this.updateRanges=[],this.gpuType=ui,this.version=0,this._normalizationScale=e!==void 0?rl(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,a=this.itemSize;s<a;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Wr.fromBufferAttribute(this,t),Wr.applyMatrix3(e),this.setXY(t,Wr.x,Wr.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)jt.fromBufferAttribute(this,t),jt.applyMatrix3(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)jt.fromBufferAttribute(this,t),jt.applyMatrix4(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)jt.fromBufferAttribute(this,t),jt.applyNormalMatrix(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)jt.fromBufferAttribute(this,t),jt.transformDirection(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,a){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),a=this._normalize(a)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):np(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):ip(e,this.array)}}class rp extends xs{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class op extends xs{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class bt extends xs{constructor(e,t,i){super(new Float32Array(e),t,i)}}const B0=new Lr,Ka=new F,Vl=new F;class Hd{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):B0.setFromPoints(e).getCenter(i);let s=0;for(let a=0,r=e.length;a<r;a++)s=Math.max(s,i.distanceToSquared(e[a]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ka.subVectors(e,this.center);const t=Ka.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Ka,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Vl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ka.copy(e.center).add(Vl)),this.expandByPoint(Ka.copy(e.center).sub(Vl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let z0=0;const Jn=new Ut,Wl=new Hn,ca=new F,Wn=new Lr,Ja=new Lr,_i=new F,$r=new F,Zr=new F;class bn extends Js{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:z0++}),this.uuid=js(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(y0(e)?op:rp)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const a=new it().getNormalMatrix(e);i.applyNormalMatrix(a),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Jn.makeRotationFromQuaternion(e),this.applyMatrix4(Jn),this}rotateX(e){return Jn.makeRotationX(e),this.applyMatrix4(Jn),this}rotateY(e){return Jn.makeRotationY(e),this.applyMatrix4(Jn),this}rotateZ(e){return Jn.makeRotationZ(e),this.applyMatrix4(Jn),this}translate(e,t,i){return Jn.makeTranslation(e,t,i),this.applyMatrix4(Jn),this}scale(e,t,i){return Jn.makeScale(e,t,i),this.applyMatrix4(Jn),this}lookAt(e){return Wl.lookAt(e),Wl.updateMatrix(),this.applyMatrix4(Wl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ca).negate(),this.translate(ca.x,ca.y,ca.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let s=0,a=e.length;s<a;s++){const r=e[s];i.push(r.x,r.y,r.z||0)}this.setAttribute("position",new bt(i,3))}else{const i=Math.min(e.length,t.count);for(let s=0;s<i;s++){const a=e[s];t.setXYZ(s,a.x,a.y,a.z||0)}e.length>t.count&&et("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Lr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){yt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){const a=t[i];Wn.setFromBufferAttribute(a),this.morphTargetsRelative?($r.addVectors(this.boundingBox.min,Wn.min),Zr.addVectors(this.boundingBox.max,Wn.max),this.boundingBox.expandByPoint($r),this.boundingBox.expandByPoint(Zr)):(this.boundingBox.expandByPoint(Wn.min),this.boundingBox.expandByPoint(Wn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&yt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Hd);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){yt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){const i=this.boundingSphere.center;if(Wn.setFromBufferAttribute(e),t)for(let a=0,r=t.length;a<r;a++){const o=t[a];Ja.setFromBufferAttribute(o),this.morphTargetsRelative?($r.addVectors(Wn.min,Ja.min),Zr.addVectors(Wn.max,Ja.max),Wn.expandByPoint($r),Wn.expandByPoint(Zr)):(Wn.expandByPoint(Ja.min),Wn.expandByPoint(Ja.max))}Wn.getCenter(i);let s=0;for(let a=0,r=e.count;a<r;a++)_i.fromBufferAttribute(e,a),s=Math.max(s,i.distanceToSquared(_i));if(t)for(let a=0,r=t.length;a<r;a++){const o=t[a],l=this.morphTargetsRelative;for(let c=0,d=o.count;c<d;c++)_i.fromBufferAttribute(o,c),l&&(ca.fromBufferAttribute(e,c),_i.add(ca)),s=Math.max(s,i.distanceToSquared(_i))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&yt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){yt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,s=t.normal,a=t.uv;let r=this.getAttribute("tangent");(r===void 0||r.count!==i.count)&&(r=new xs(new Float32Array(4*i.count),4),this.setAttribute("tangent",r));const o=[],l=[],c=new Uint8Array(i.count);for(let C=0;C<i.count;C++)o[C]=new F,l[C]=new F;const d=new F,f=new F,u=new F,h=new Re,g=new Re,v=new Re,m=new F,p=new F;function y(C,R,L){c[C]=c[R]=c[L]=1,d.fromBufferAttribute(i,C),f.fromBufferAttribute(i,R),u.fromBufferAttribute(i,L),h.fromBufferAttribute(a,C),g.fromBufferAttribute(a,R),v.fromBufferAttribute(a,L),f.sub(d),u.sub(d),g.sub(h),v.sub(h);const U=1/(g.x*v.y-v.x*g.y);isFinite(U)&&(m.copy(f).multiplyScalar(v.y).addScaledVector(u,-g.y).multiplyScalar(U),p.copy(u).multiplyScalar(g.x).addScaledVector(f,-v.x).multiplyScalar(U),o[C].add(m),o[R].add(m),o[L].add(m),l[C].add(p),l[R].add(p),l[L].add(p))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let C=0,R=x.length;C<R;++C){const L=x[C],U=L.start,P=L.count;for(let N=U,V=Math.min(e.count,U+P);N<V;N+=3)y(e.getX(N+0),e.getX(N+1),e.getX(N+2))}const w=new F,A=new F,b=new F,_=new F;function M(C){b.fromBufferAttribute(s,C),_.copy(b);const R=o[C];w.copy(R),w.sub(b.multiplyScalar(b.dot(R))).normalize(),w.lengthSq()===0&&(Math.abs(_.x)<.9?w.set(1,0,0):w.set(0,1,0),w.crossVectors(_,w).normalize()),A.crossVectors(_,R);const U=A.dot(l[C])<0?-1:1;r.setXYZW(C,w.x,w.y,w.z,U)}for(let C=0,R=i.count;C<R;++C)c[C]&&M(C);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new xs(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let u=0,h=i.count;u<h;u++)i.setXYZ(u,0,0,0);const s=new F,a=new F,r=new F,o=new F,l=new F,c=new F,d=new F,f=new F;if(e)for(let u=0,h=e.count;u<h;u+=3){const g=e.getX(u+0),v=e.getX(u+1),m=e.getX(u+2);s.fromBufferAttribute(t,g),a.fromBufferAttribute(t,v),r.fromBufferAttribute(t,m),d.subVectors(r,a),f.subVectors(s,a),d.cross(f),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,m),o.add(d),l.add(d),c.add(d),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,h=t.count;u<h;u+=3)s.fromBufferAttribute(t,u+0),a.fromBufferAttribute(t,u+1),r.fromBufferAttribute(t,u+2),d.subVectors(r,a),f.subVectors(s,a),d.cross(f),i.setXYZ(u+0,d.x,d.y,d.z),i.setXYZ(u+1,d.x,d.y,d.z),i.setXYZ(u+2,d.x,d.y,d.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)_i.fromBufferAttribute(e,t),_i.normalize(),e.setXYZ(t,_i.x,_i.y,_i.z)}toNonIndexed(){function e(o,l){const c=o.array,d=o.itemSize,f=o.normalized,u=new c.constructor(l.length*d);let h=0,g=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?h=l[v]*o.data.stride+o.offset:h=l[v]*d;for(let p=0;p<d;p++)u[g++]=c[h++]}return new xs(u,d,f)}if(this.index===null)return et("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new bn,i=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=e(l,i);t.setAttribute(o,c)}const a=this.morphAttributes;for(const o in a){const l=[],c=a[o];for(let d=0,f=c.length;d<f;d++){const u=c[d],h=e(u,i);l.push(h)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let o=0,l=r.length;o<l;o++){const c=r[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let a=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],d=[];for(let f=0,u=c.length;f<u;f++){const h=c[f];d.push(h.toJSON(e.data))}d.length>0&&(s[l]=d,a=!0)}a&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const s=e.attributes;for(const c in s){const d=s[c];this.setAttribute(c,d.clone(t))}const a=e.morphAttributes;for(const c in a){const d=[],f=a[c];for(let u=0,h=f.length;u<h;u++)d.push(f[u].clone(t));this.morphAttributes[c]=d}this.morphTargetsRelative=e.morphTargetsRelative;const r=e.groups;for(let c=0,d=r.length;c<d;c++){const f=r[c];this.addGroup(f.start,f.count,f.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class H0{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=ep,this.updateRanges=[],this.version=0,this.uuid=js()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,a=this.stride;s<a;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=qu(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);const i=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=qu(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}}function qu(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=js()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}const Tn=new F;class Vo{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s,this._normalizationScale=e!==void 0?rl(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Tn.fromBufferAttribute(this,t),Tn.applyMatrix4(e),this.setXYZ(t,Tn.x,Tn.y,Tn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Tn.fromBufferAttribute(this,t),Tn.applyNormalMatrix(e),this.setXYZ(t,Tn.x,Tn.y,Tn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Tn.fromBufferAttribute(this,t),Tn.transformDirection(e),this.setXYZ(t,Tn.x,Tn.y,Tn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,a){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),a=this._normalize(a)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=a,this}clone(e){if(e===void 0){Go("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[s+a])}return new xs(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Vo(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Go("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[s+a])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):np(e,this.data.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):ip(e,this.data.array)}}const $l=new F,G0=new F,V0=new it;class Hi{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const s=$l.subVectors(i,t).cross(G0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){const s=e.delta($l),a=this.normal.dot(s);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/a;return i===!0&&(r<0||r>1)?null:t.copy(e.start).addScaledVector(s,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||V0.getNormalMatrix(e),s=this.coplanarPoint($l).applyMatrix4(e),a=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let W0=0;class za extends Js{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:W0++}),this.uuid=js(),this.name="",this.type="Material",this.blending=dr,this.side=Hs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Nh,this.blendDst=Dh,this.blendEquation=_a,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new nt(0,0,0),this.blendAlpha=0,this.depthFunc=_r,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=h0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=bl,this.stencilZFail=bl,this.stencilZPass=bl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){et(`Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){et(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(a){const r=[];for(const o in a){const l=a[o];delete l.metadata,r.push(l)}return r}if(t){const a=s(e.textures),r=s(e.images);a.length>0&&(i.textures=a),r.length>0&&(i.images=r)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new nt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Hi().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Re().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Re().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const s=t.length;i=new Array(s);for(let a=0;a!==s;++a)i[a]=t[a].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class lp extends za{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new nt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let da;const ja=new F,ua=new F,fa=new F,ha=new Re,Qa=new Re,cp=new Ut,Xr=new F,er=new F,qr=new F,Yu=new Re,Zl=new Re,Ku=new Re;class dp extends Hn{constructor(e=new lp){if(super(),this.isSprite=!0,this.type="Sprite",da===void 0){da=new bn;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new H0(t,5);da.setIndex([0,1,2,0,2,3]),da.setAttribute("position",new Vo(i,3,0,!1)),da.setAttribute("uv",new Vo(i,2,3,!1))}this.geometry=da,this.material=e,this.center=new Re(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&yt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ua.setFromMatrixScale(this.matrixWorld),cp.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),fa.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ua.multiplyScalar(-fa.z);const i=this.material.rotation;let s,a;i!==0&&(a=Math.cos(i),s=Math.sin(i));const r=this.center;Yr(Xr.set(-.5,-.5,0),fa,r,ua,s,a),Yr(er.set(.5,-.5,0),fa,r,ua,s,a),Yr(qr.set(.5,.5,0),fa,r,ua,s,a),Yu.set(0,0),Zl.set(1,0),Ku.set(1,1);let o=e.ray.intersectTriangle(Xr,er,qr,!1,ja);if(o===null&&(Yr(er.set(-.5,.5,0),fa,r,ua,s,a),Zl.set(0,1),o=e.ray.intersectTriangle(Xr,qr,er,!1,ja),o===null))return;const l=e.ray.origin.distanceTo(ja);l<e.near||l>e.far||t.push({distance:l,point:ja.clone(),uv:Vi.getInterpolation(ja,Xr,er,qr,Yu,Zl,Ku,new Re),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){const t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}}function Yr(n,e,t,i,s,a){ha.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(Qa.x=a*ha.x-s*ha.y,Qa.y=s*ha.x+a*ha.y):Qa.copy(ha),n.copy(e),n.x+=Qa.x,n.y+=Qa.y,n.applyMatrix4(cp)}const Bi=new F,Xl=new F,Kr=new F,Jr=new F;class up{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Bi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Bi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Bi.copy(this.origin).addScaledVector(this.direction,t),Bi.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Xl.copy(e).add(t).multiplyScalar(.5),Kr.copy(t).sub(e).normalize(),Jr.copy(this.origin).sub(Xl);const a=e.distanceTo(t)*.5,r=-this.direction.dot(Kr),o=Jr.dot(this.direction),l=-Jr.dot(Kr),c=Jr.lengthSq(),d=Math.abs(1-r*r);let f,u,h,g;if(d>0)if(f=r*l-o,u=r*o-l,g=a*d,f>=0)if(u>=-g)if(u<=g){const v=1/d;f*=v,u*=v,h=f*(f+r*u+2*o)+u*(r*f+u+2*l)+c}else u=a,f=Math.max(0,-(r*u+o)),h=-f*f+u*(u+2*l)+c;else u=-a,f=Math.max(0,-(r*u+o)),h=-f*f+u*(u+2*l)+c;else u<=-g?(f=Math.max(0,-(-r*a+o)),u=f>0?-a:Math.min(Math.max(-a,-l),a),h=-f*f+u*(u+2*l)+c):u<=g?(f=0,u=Math.min(Math.max(-a,-l),a),h=u*(u+2*l)+c):(f=Math.max(0,-(r*a+o)),u=f>0?a:Math.min(Math.max(-a,-l),a),h=-f*f+u*(u+2*l)+c);else u=r>0?-a:a,f=Math.max(0,-(r*u+o)),h=-f*f+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Xl).addScaledVector(Kr,u),h}intersectSphere(e,t){if(e.radius<0)return null;Bi.subVectors(e.center,this.origin);const i=Bi.dot(this.direction),s=Bi.dot(Bi)-i*i,a=e.radius*e.radius;if(s>a)return null;const r=Math.sqrt(a-s),o=i-r,l=i+r;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,a,r,o,l;const c=1/this.direction.x,d=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(i=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(i=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),d>=0?(a=(e.min.y-u.y)*d,r=(e.max.y-u.y)*d):(a=(e.max.y-u.y)*d,r=(e.min.y-u.y)*d),i>r||a>s||((a>i||isNaN(i))&&(i=a),(r<s||isNaN(s))&&(s=r),f>=0?(o=(e.min.z-u.z)*f,l=(e.max.z-u.z)*f):(o=(e.max.z-u.z)*f,l=(e.min.z-u.z)*f),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Bi)!==null}intersectTriangle(e,t,i,s,a){const r=this.origin,o=this.direction,l=o.x,c=o.y,d=o.z,f=e.x-r.x,u=e.y-r.y,h=e.z-r.z,g=t.x-r.x,v=t.y-r.y,m=t.z-r.z,p=i.x-r.x,y=i.y-r.y,x=i.z-r.z,w=Math.abs(l),A=Math.abs(c),b=Math.abs(d);let _,M,C,R,L,U,P,N,V,G,D,X;if(w>=A&&w>=b?(C=l,U=f,V=g,X=p,l>=0?(_=c,M=d,R=u,L=h,P=v,N=m,G=y,D=x):(_=d,M=c,R=h,L=u,P=m,N=v,G=x,D=y)):A>=b?(C=c,U=u,V=v,X=y,c>=0?(_=d,M=l,R=h,L=f,P=m,N=g,G=x,D=p):(_=l,M=d,R=f,L=h,P=g,N=m,G=p,D=x)):(C=d,U=h,V=m,X=x,d>=0?(_=l,M=c,R=f,L=u,P=g,N=v,G=p,D=y):(_=c,M=l,R=u,L=f,P=v,N=g,G=y,D=p)),C===0)return null;const W=_/C,j=M/C,le=1/C,ve=R-W*U,tt=L-j*U,ee=P-W*V,_e=N-j*V,Me=G-W*X,Oe=D-j*X,pe=Me*_e-Oe*ee,qe=ve*Oe-tt*Me,Bt=ee*tt-_e*ve;if(s){if(pe<0||qe<0||Bt<0)return null}else if((pe<0||qe<0||Bt<0)&&(pe>0||qe>0||Bt>0))return null;const Fe=pe+qe+Bt;if(Fe===0)return null;const _t=le*(pe*U+qe*V+Bt*X);return(Fe>0?_t<0:_t>0)?null:this.at(_t/Fe,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ht extends za{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new nt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ms,this.combine=Uh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Ju=new Ut,Ds=new up,jr=new Hd,ju=new F,Qr=new F,eo=new F,to=new F,Qu=new F,ef=new F,tf=new F,no=new Re,io=new Re,so=new Re,ql=new zt,ao=new zt,nf=new F,ro=new F;class S extends Hn{constructor(e=new bn,t=new Ht){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){const o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){const s=this.geometry,a=s.attributes[e],r=s.morphAttributes[e],o=s.morphTargetsRelative;i.fromBufferAttribute(a,t);const l=this.morphTargetInfluences;if(r&&l){ao.setScalar(0);for(let c=0,d=r.length;c<d;c++){const f=l[c];f!==0&&(ql.fromBufferAttribute(r[c],t),o?ao.addScaledVector(ql,f):ao.addScaledVector(ql.sub(i),f))}i.add(ao)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,s=this.material,a=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),jr.copy(i.boundingSphere),jr.applyMatrix4(a),Ds.copy(e.ray).recast(e.near),!(jr.containsPoint(Ds.origin)===!1&&(Ds.intersectSphere(jr,ju)===null||Ds.origin.distanceToSquared(ju)>(e.far-e.near)**2))&&(Ju.copy(a).invert(),Ds.copy(e.ray).applyMatrix4(Ju),!(i.boundingBox!==null&&Ds.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Ds)))}_computeIntersections(e,t,i){let s;const a=this.geometry,r=this.material,o=a.index,l=a.attributes.position,c=a.attributes.uv,d=a.attributes.uv1,f=a.attributes.normal,u=a.groups,h=a.drawRange;if(o!==null)if(Array.isArray(r))for(let g=0,v=u.length;g<v;g++){const m=u[g],p=r[m.materialIndex],y=Math.max(m.start,h.start),x=Math.min(o.count,Math.min(m.start+m.count,h.start+h.count));for(let w=y,A=x;w<A;w+=3){const b=o.getX(w),_=o.getX(w+1),M=o.getX(w+2);s=oo(this,p,e,i,c,d,f,b,_,M),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const g=Math.max(0,h.start),v=Math.min(o.count,h.start+h.count);for(let m=g,p=v;m<p;m+=3){const y=o.getX(m),x=o.getX(m+1),w=o.getX(m+2);s=oo(this,r,e,i,c,d,f,y,x,w),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(r))for(let g=0,v=u.length;g<v;g++){const m=u[g],p=r[m.materialIndex],y=Math.max(m.start,h.start),x=Math.min(l.count,Math.min(m.start+m.count,h.start+h.count));for(let w=y,A=x;w<A;w+=3){const b=w,_=w+1,M=w+2;s=oo(this,p,e,i,c,d,f,b,_,M),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const g=Math.max(0,h.start),v=Math.min(l.count,h.start+h.count);for(let m=g,p=v;m<p;m+=3){const y=m,x=m+1,w=m+2;s=oo(this,r,e,i,c,d,f,y,x,w),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}}function $0(n,e,t,i,s,a,r,o){let l;if(e.side===Bn?l=i.intersectTriangle(r,a,s,!0,o):l=i.intersectTriangle(s,a,r,e.side===Hs,o),l===null)return null;ro.copy(o),ro.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(ro);return c<t.near||c>t.far?null:{distance:c,point:ro.clone(),object:n}}function oo(n,e,t,i,s,a,r,o,l,c){n.getVertexAttribute("position",o,Qr),n.getVertexAttribute("position",l,eo),n.getVertexAttribute("position",c,to);const d=$0(n,e,t,i,Qr,eo,to,nf);if(d){const f=new F;Vi.getBarycoord(nf,Qr,eo,to,f),s&&(n.getVertexAttribute("uv",o,no),n.getVertexAttribute("uv",l,io),n.getVertexAttribute("uv",c,so),d.uv=new Re().addScaledVector(no,f.x).addScaledVector(io,f.y).addScaledVector(so,f.z)),a&&(n.getVertexAttribute("uv1",o,no),n.getVertexAttribute("uv1",l,io),n.getVertexAttribute("uv1",c,so),d.uv1=new Re().addScaledVector(no,f.x).addScaledVector(io,f.y).addScaledVector(so,f.z)),r&&(n.getVertexAttribute("normal",o,Qu),n.getVertexAttribute("normal",l,ef),n.getVertexAttribute("normal",c,tf),d.normal=new F().addScaledVector(Qu,f.x).addScaledVector(ef,f.y).addScaledVector(tf,f.z),d.normal.dot(i.direction)>0&&d.normal.multiplyScalar(-1));const u={a:o,b:l,c,normal:new F,materialIndex:0};Vi.getNormal(Qr,eo,to,u.normal),d.face=u,d.barycoord=f}return d}class Z0 extends fn{constructor(e=null,t=1,i=1,s,a,r,o,l,c=Zt,d=Zt,f,u){super(null,r,o,l,c,d,s,a,f,u),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Us=new Hd,X0=new Re(.5,.5),lo=new F;class wr{constructor(e=new Hi,t=new Hi,i=new Hi,s=new Hi,a=new Hi,r=new Hi){this.planes=[e,t,i,s,a,r]}set(e,t,i,s,a,r){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(a),o[5].copy(r),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=hi,i=!1){const s=this.planes,a=e.elements,r=a[0],o=a[1],l=a[2],c=a[3],d=a[4],f=a[5],u=a[6],h=a[7],g=a[8],v=a[9],m=a[10],p=a[11],y=a[12],x=a[13],w=a[14],A=a[15];if(s[0].setComponents(c-r,h-d,p-g,A-y).normalize(),s[1].setComponents(c+r,h+d,p+g,A+y).normalize(),s[2].setComponents(c+o,h+f,p+v,A+x).normalize(),s[3].setComponents(c-o,h-f,p-v,A-x).normalize(),i)s[4].setComponents(l,u,m,w).normalize(),s[5].setComponents(c-l,h-u,p-m,A-w).normalize();else if(s[4].setComponents(c-l,h-u,p-m,A-w).normalize(),t===hi)s[5].setComponents(c+l,h+u,p+m,A+w).normalize();else if(t===xr)s[5].setComponents(l,u,m,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Us.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Us.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Us)}intersectsSprite(e){Us.center.set(0,0,0);const t=X0.distanceTo(e.center);return Us.radius=.7071067811865476+t,Us.applyMatrix4(e.matrixWorld),this.intersectsSphere(Us)}intersectsSphere(e){const t=this.planes,i=e.center,s=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const s=t[i];if(lo.x=s.normal.x>0?e.max.x:e.min.x,lo.y=s.normal.y>0?e.max.y:e.min.y,lo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(lo)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const sf=new Ut;class Gd{constructor(){this.coordinateSystem=hi,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){const a=t[s];sf.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),i[s]===void 0&&(i[s]=new wr),i[s].setFromProjectionMatrix(sf,a.coordinateSystem,a.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new wr),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new Gd().copy(this)}}class fp extends fn{constructor(e=[],t=bs,i,s,a,r,o,l,c,d){super(e,t,i,s,a,r,o,l,c,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Qs extends fn{constructor(e,t,i,s,a,r,o,l,c){super(e,t,i,s,a,r,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ca extends fn{constructor(e,t,i=Ai,s,a,r,o=Zt,l=Zt,c,d=ts,f=1){if(d!==ts&&d!==Gi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:e,height:t,depth:f};super(u,s,a,r,o,l,d,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Bd(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class hp extends Ca{constructor(e,t=Ai,i=bs,s,a,r=Zt,o=Zt,l,c=ts){const d={width:e,height:e,depth:1},f=[d,d,d,d,d,d];super(e,e,t,i,s,a,r,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class pp extends fn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class $ extends bn{constructor(e=1,t=1,i=1,s=1,a=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:a,depthSegments:r};const o=this;s=Math.floor(s),a=Math.floor(a),r=Math.floor(r);const l=[],c=[],d=[],f=[];let u=0,h=0;g("z","y","x",-1,-1,i,t,e,r,a,0),g("z","y","x",1,-1,i,t,-e,r,a,1),g("x","z","y",1,1,e,i,t,s,r,2),g("x","z","y",1,-1,e,i,-t,s,r,3),g("x","y","z",1,-1,e,t,i,s,a,4),g("x","y","z",-1,-1,e,t,-i,s,a,5),this.setIndex(l),this.setAttribute("position",new bt(c,3)),this.setAttribute("normal",new bt(d,3)),this.setAttribute("uv",new bt(f,2));function g(v,m,p,y,x,w,A,b,_,M,C){const R=w/_,L=A/M,U=w/2,P=A/2,N=b/2,V=_+1,G=M+1;let D=0,X=0;const W=new F;for(let j=0;j<G;j++){const le=j*L-P;for(let ve=0;ve<V;ve++){const tt=ve*R-U;W[v]=tt*y,W[m]=le*x,W[p]=N,c.push(W.x,W.y,W.z),W[v]=0,W[m]=0,W[p]=b>0?1:-1,d.push(W.x,W.y,W.z),f.push(ve/_),f.push(1-j/M),D+=1}}for(let j=0;j<M;j++)for(let le=0;le<_;le++){const ve=u+le+V*j,tt=u+le+V*(j+1),ee=u+(le+1)+V*(j+1),_e=u+(le+1)+V*j;l.push(ve,tt,_e),l.push(tt,ee,_e),X+=6}o.addGroup(h,X,C),h+=X,u+=D}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new $(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class fi extends bn{constructor(e=1,t=1,i=4,s=8,a=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:s,heightSegments:a},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),a=Math.max(1,Math.floor(a));const r=[],o=[],l=[],c=[],d=t/2,f=Math.PI/2*e,u=t,h=2*f+u,g=i*2+a,v=s+1,m=new F,p=new F;for(let y=0;y<=g;y++){let x=0,w=0,A=0,b=0;if(y<=i){const C=y/i,R=C*Math.PI/2;w=-d-e*Math.cos(R),A=e*Math.sin(R),b=-e*Math.cos(R),x=C*f}else if(y<=i+a){const C=(y-i)/a;w=-d+C*t,A=e,b=0,x=f+C*u}else{const C=(y-i-a)/i,R=C*Math.PI/2;w=d+e*Math.sin(R),A=e*Math.cos(R),b=e*Math.sin(R),x=f+u+C*f}const _=Math.max(0,Math.min(1,x/h));let M=0;y===0?M=-.5/s:y===g&&(M=.5/s);for(let C=0;C<=s;C++){const R=C/s,L=R*Math.PI*2,U=Math.sin(L),P=Math.cos(L);p.x=-A*P,p.y=w,p.z=A*U,o.push(p.x,p.y,p.z),m.set(-A*P,b,A*U),m.normalize(),l.push(m.x,m.y,m.z),c.push(R+M,_)}if(y>0){const C=(y-1)*v;for(let R=0;R<s;R++){const L=C+R,U=C+R+1,P=y*v+R,N=y*v+R+1;r.push(L,U,P),r.push(U,N,P)}}}this.setIndex(r),this.setAttribute("position",new bt(o,3)),this.setAttribute("normal",new bt(l,3)),this.setAttribute("uv",new bt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new fi(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class Ha extends bn{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);const a=[],r=[],o=[],l=[],c=new F,d=new Re;r.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let f=0,u=3;f<=t;f++,u+=3){const h=i+f/t*s;c.x=e*Math.cos(h),c.y=e*Math.sin(h),r.push(c.x,c.y,c.z),o.push(0,0,1),d.x=(r[u]/e+1)/2,d.y=(r[u+1]/e+1)/2,l.push(d.x,d.y)}for(let f=1;f<=t;f++)a.push(f,f+1,0);this.setIndex(a),this.setAttribute("position",new bt(r,3)),this.setAttribute("normal",new bt(o,3)),this.setAttribute("uv",new bt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ha(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class ae extends bn{constructor(e=1,t=1,i=1,s=32,a=1,r=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:a,openEnded:r,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),a=Math.floor(a);const d=[],f=[],u=[],h=[];let g=0;const v=[],m=i/2;let p=0;y(),r===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(d),this.setAttribute("position",new bt(f,3)),this.setAttribute("normal",new bt(u,3)),this.setAttribute("uv",new bt(h,2));function y(){const w=new F,A=new F;let b=0;const _=(t-e)/i;for(let M=0;M<=a;M++){const C=[],R=M/a,L=R*(t-e)+e;for(let U=0;U<=s;U++){const P=U/s,N=P*l+o,V=Math.sin(N),G=Math.cos(N);A.x=L*V,A.y=-R*i+m,A.z=L*G,f.push(A.x,A.y,A.z),w.set(V,_,G).normalize(),u.push(w.x,w.y,w.z),h.push(P,1-R),C.push(g++)}v.push(C)}for(let M=0;M<s;M++)for(let C=0;C<a;C++){const R=v[C][M],L=v[C+1][M],U=v[C+1][M+1],P=v[C][M+1];(e>0||C!==0)&&(d.push(R,L,P),b+=3),(t>0||C!==a-1)&&(d.push(L,U,P),b+=3)}c.addGroup(p,b,0),p+=b}function x(w){const A=g,b=new Re,_=new F;let M=0;const C=w===!0?e:t,R=w===!0?1:-1;for(let U=1;U<=s;U++)f.push(0,m*R,0),u.push(0,R,0),h.push(.5,.5),g++;const L=g;for(let U=0;U<=s;U++){const N=U/s*l+o,V=Math.cos(N),G=Math.sin(N);_.x=C*G,_.y=m*R,_.z=C*V,f.push(_.x,_.y,_.z),u.push(0,R,0),b.x=V*.5+.5,b.y=G*.5*R+.5,h.push(b.x,b.y),g++}for(let U=0;U<s;U++){const P=A+U,N=L+U;w===!0?d.push(N,N+1,P):d.push(N+1,N,P),M+=3}c.addGroup(p,M,w===!0?1:2),p+=M}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ae(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Ln extends ae{constructor(e=1,t=1,i=32,s=1,a=!1,r=0,o=Math.PI*2){super(0,e,t,i,s,a,r,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:a,thetaStart:r,thetaLength:o}}static fromJSON(e){return new Ln(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class ol extends bn{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};const a=[],r=[];o(s),c(i),d(),this.setAttribute("position",new bt(a,3)),this.setAttribute("normal",new bt(a.slice(),3)),this.setAttribute("uv",new bt(r,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(y){const x=new F,w=new F,A=new F;for(let b=0;b<t.length;b+=3)h(t[b+0],x),h(t[b+1],w),h(t[b+2],A),l(x,w,A,y)}function l(y,x,w,A){const b=A+1,_=[];for(let M=0;M<=b;M++){_[M]=[];const C=y.clone().lerp(w,M/b),R=x.clone().lerp(w,M/b),L=b-M;for(let U=0;U<=L;U++)U===0&&M===b?_[M][U]=C:_[M][U]=C.clone().lerp(R,U/L)}for(let M=0;M<b;M++)for(let C=0;C<2*(b-M)-1;C++){const R=Math.floor(C/2);C%2===0?(u(_[M][R+1]),u(_[M+1][R]),u(_[M][R])):(u(_[M][R+1]),u(_[M+1][R+1]),u(_[M+1][R]))}}function c(y){const x=new F;for(let w=0;w<a.length;w+=3)x.x=a[w+0],x.y=a[w+1],x.z=a[w+2],x.normalize().multiplyScalar(y),a[w+0]=x.x,a[w+1]=x.y,a[w+2]=x.z}function d(){const y=new F;for(let x=0;x<a.length;x+=3){y.x=a[x+0],y.y=a[x+1],y.z=a[x+2];const w=m(y)/2/Math.PI+.5,A=p(y)/Math.PI+.5;r.push(w,1-A)}g(),f()}function f(){for(let y=0;y<r.length;y+=6){const x=r[y+0],w=r[y+2],A=r[y+4],b=Math.max(x,w,A),_=Math.min(x,w,A);b>.9&&_<.1&&(x<.2&&(r[y+0]+=1),w<.2&&(r[y+2]+=1),A<.2&&(r[y+4]+=1))}}function u(y){a.push(y.x,y.y,y.z)}function h(y,x){const w=y*3;x.x=e[w+0],x.y=e[w+1],x.z=e[w+2]}function g(){const y=new F,x=new F,w=new F,A=new F,b=new Re,_=new Re,M=new Re;for(let C=0,R=0;C<a.length;C+=9,R+=6){y.set(a[C+0],a[C+1],a[C+2]),x.set(a[C+3],a[C+4],a[C+5]),w.set(a[C+6],a[C+7],a[C+8]),b.set(r[R+0],r[R+1]),_.set(r[R+2],r[R+3]),M.set(r[R+4],r[R+5]),A.copy(y).add(x).add(w).divideScalar(3);const L=m(A);v(b,R+0,y,L),v(_,R+2,x,L),v(M,R+4,w,L)}}function v(y,x,w,A){A<0&&y.x===1&&(r[x]=y.x-1),w.x===0&&w.z===0&&(r[x]=A/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ol(e.vertices,e.indices,e.radius,e.detail)}}class Ga extends ol{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,s=1/i,a=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],r=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(a,r,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Ga(e.radius,e.detail)}}class as{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){et("Curve: .getPoint() not implemented.")}getPointAt(e,t){const i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let i,s=this.getPoint(0),a=0;t.push(0);for(let r=1;r<=e;r++)i=this.getPoint(r/e),a+=i.distanceTo(s),t.push(a),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const i=this.getLengths();let s=0;const a=i.length;let r;t?r=t:r=e*i[a-1];let o=0,l=a-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-r,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===r)return s/(a-1);const d=i[s],u=i[s+1]-d,h=(r-d)/u;return(s+h)/(a-1)}getTangent(e,t){let s=e-1e-4,a=e+1e-4;s<0&&(s=0),a>1&&(a=1);const r=this.getPoint(s),o=this.getPoint(a),l=t||(r.isVector2?new Re:new F);return l.copy(o).sub(r).normalize(),l}getTangentAt(e,t){const i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){const i=new F,s=[],a=[],r=[],o=new F,l=new Ut;for(let h=0;h<=e;h++){const g=h/e;s[h]=this.getTangentAt(g,new F)}a[0]=new F,r[0]=new F;let c=Number.MAX_VALUE;const d=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);d<=c&&(c=d,i.set(1,0,0)),f<=c&&(c=f,i.set(0,1,0)),u<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),a[0].crossVectors(s[0],o),r[0].crossVectors(s[0],a[0]);for(let h=1;h<=e;h++){if(a[h]=a[h-1].clone(),r[h]=r[h-1].clone(),o.crossVectors(s[h-1],s[h]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(ct(s[h-1].dot(s[h]),-1,1));a[h].applyMatrix4(l.makeRotationAxis(o,g))}r[h].crossVectors(s[h],a[h])}if(t===!0){let h=Math.acos(ct(a[0].dot(a[e]),-1,1));h/=e,s[0].dot(o.crossVectors(a[0],a[e]))>0&&(h=-h);for(let g=1;g<=e;g++)a[g].applyMatrix4(l.makeRotationAxis(s[g],h*g)),r[g].crossVectors(s[g],a[g])}return{tangents:s,normals:a,binormals:r}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class mp extends as{constructor(e=0,t=0,i=1,s=1,a=0,r=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=a,this.aEndAngle=r,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new Re){const i=t,s=Math.PI*2;let a=this.aEndAngle-this.aStartAngle;const r=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=s;for(;a>s;)a-=s;a<Number.EPSILON&&(r?a=0:a=s),this.aClockwise===!0&&!r&&(a===s?a=-s:a=a-s);const o=this.aStartAngle+e*a;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const d=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,h=c-this.aY;l=u*d-h*f+this.aX,c=u*f+h*d+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class q0 extends mp{constructor(e,t,i,s,a,r){super(e,t,i,i,s,a,r),this.isArcCurve=!0,this.type="ArcCurve"}}function Vd(){let n=0,e=0,t=0,i=0;function s(a,r,o,l){n=a,e=o,t=-3*a+3*r-2*o-l,i=2*a-2*r+o+l}return{initCatmullRom:function(a,r,o,l,c){s(r,o,c*(o-a),c*(l-r))},initNonuniformCatmullRom:function(a,r,o,l,c,d,f){let u=(r-a)/c-(o-a)/(c+d)+(o-r)/d,h=(o-r)/d-(l-r)/(d+f)+(l-o)/f;u*=d,h*=d,s(r,o,u,h)},calc:function(a){const r=a*a,o=r*a;return n+e*a+t*r+i*o}}}const af=new F,rf=new F,Yl=new Vd,Kl=new Vd,Jl=new Vd;class gp extends as{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new F){const i=t,s=this.points,a=s.length,r=(a-(this.closed?0:1))*e;let o=Math.floor(r),l=r-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/a)+1)*a:l===0&&o===a-1&&(o=a-2,l=1);let c,d;this.closed||o>0?c=s[(o-1)%a]:(rf.subVectors(s[0],s[1]).add(s[0]),c=rf);const f=s[o%a],u=s[(o+1)%a];if(this.closed||o+2<a?d=s[(o+2)%a]:(af.subVectors(s[a-1],s[a-2]).add(s[a-1]),d=af),this.curveType==="centripetal"||this.curveType==="chordal"){const h=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(f),h),v=Math.pow(f.distanceToSquared(u),h),m=Math.pow(u.distanceToSquared(d),h);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),Yl.initNonuniformCatmullRom(c.x,f.x,u.x,d.x,g,v,m),Kl.initNonuniformCatmullRom(c.y,f.y,u.y,d.y,g,v,m),Jl.initNonuniformCatmullRom(c.z,f.z,u.z,d.z,g,v,m)}else this.curveType==="catmullrom"&&(Yl.initCatmullRom(c.x,f.x,u.x,d.x,this.tension),Kl.initCatmullRom(c.y,f.y,u.y,d.y,this.tension),Jl.initCatmullRom(c.z,f.z,u.z,d.z,this.tension));return i.set(Yl.calc(l),Kl.calc(l),Jl.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(new F().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function of(n,e,t,i,s){const a=(i-e)*.5,r=(s-t)*.5,o=n*n,l=n*o;return(2*t-2*i+a+r)*l+(-3*t+3*i-2*a-r)*o+a*n+t}function Y0(n,e){const t=1-n;return t*t*e}function K0(n,e){return 2*(1-n)*n*e}function J0(n,e){return n*n*e}function ur(n,e,t,i){return Y0(n,e)+K0(n,t)+J0(n,i)}function j0(n,e){const t=1-n;return t*t*t*e}function Q0(n,e){const t=1-n;return 3*t*t*n*e}function eg(n,e){return 3*(1-n)*n*n*e}function tg(n,e){return n*n*n*e}function fr(n,e,t,i,s){return j0(n,e)+Q0(n,t)+eg(n,i)+tg(n,s)}class ng extends as{constructor(e=new Re,t=new Re,i=new Re,s=new Re){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new Re){const i=t,s=this.v0,a=this.v1,r=this.v2,o=this.v3;return i.set(fr(e,s.x,a.x,r.x,o.x),fr(e,s.y,a.y,r.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class ig extends as{constructor(e=new F,t=new F,i=new F,s=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new F){const i=t,s=this.v0,a=this.v1,r=this.v2,o=this.v3;return i.set(fr(e,s.x,a.x,r.x,o.x),fr(e,s.y,a.y,r.y,o.y),fr(e,s.z,a.z,r.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class sg extends as{constructor(e=new Re,t=new Re){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Re){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Re){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class ag extends as{constructor(e=new F,t=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new F){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new F){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class rg extends as{constructor(e=new Re,t=new Re,i=new Re){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new Re){const i=t,s=this.v0,a=this.v1,r=this.v2;return i.set(ur(e,s.x,a.x,r.x),ur(e,s.y,a.y,r.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class _p extends as{constructor(e=new F,t=new F,i=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new F){const i=t,s=this.v0,a=this.v1,r=this.v2;return i.set(ur(e,s.x,a.x,r.x),ur(e,s.y,a.y,r.y),ur(e,s.z,a.z,r.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class og extends as{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Re){const i=t,s=this.points,a=(s.length-1)*e,r=Math.floor(a),o=a-r,l=s[r===0?r:r-1],c=s[r],d=s[r>s.length-2?s.length-1:r+1],f=s[r>s.length-3?s.length-1:r+2];return i.set(of(o,l.x,c.x,d.x,f.x),of(o,l.y,c.y,d.y,f.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(new Re().fromArray(s))}return this}}var lg=Object.freeze({__proto__:null,ArcCurve:q0,CatmullRomCurve3:gp,CubicBezierCurve:ng,CubicBezierCurve3:ig,EllipseCurve:mp,LineCurve:sg,LineCurve3:ag,QuadraticBezierCurve:rg,QuadraticBezierCurve3:_p,SplineCurve:og});class ll extends ol{constructor(e=1,t=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new ll(e.radius,e.detail)}}class Ft extends bn{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};const a=e/2,r=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,d=l+1,f=e/o,u=t/l,h=[],g=[],v=[],m=[];for(let p=0;p<d;p++){const y=p*u-r;for(let x=0;x<c;x++){const w=x*f-a;g.push(w,-y,0),v.push(0,0,1),m.push(x/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let y=0;y<o;y++){const x=y+c*p,w=y+c*(p+1),A=y+1+c*(p+1),b=y+1+c*p;h.push(x,w,b),h.push(w,A,b)}this.setIndex(h),this.setAttribute("position",new bt(g,3)),this.setAttribute("normal",new bt(v,3)),this.setAttribute("uv",new bt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ft(e.width,e.height,e.widthSegments,e.heightSegments)}}class Va extends bn{constructor(e=.5,t=1,i=32,s=1,a=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:a,thetaLength:r},i=Math.max(3,i),s=Math.max(1,s);const o=[],l=[],c=[],d=[];let f=e;const u=(t-e)/s,h=new F,g=new Re;for(let v=0;v<=s;v++){for(let m=0;m<=i;m++){const p=a+m/i*r;h.x=f*Math.cos(p),h.y=f*Math.sin(p),l.push(h.x,h.y,h.z),c.push(0,0,1),g.x=(h.x/t+1)/2,g.y=(h.y/t+1)/2,d.push(g.x,g.y)}f+=u}for(let v=0;v<s;v++){const m=v*(i+1);for(let p=0;p<i;p++){const y=p+m,x=y,w=y+i+1,A=y+i+2,b=y+1;o.push(x,w,b),o.push(w,A,b)}}this.setIndex(o),this.setAttribute("position",new bt(l,3)),this.setAttribute("normal",new bt(c,3)),this.setAttribute("uv",new bt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Va(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class be extends bn{constructor(e=1,t=32,i=16,s=0,a=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:a,thetaStart:r,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(r+o,Math.PI);let c=0;const d=[],f=new F,u=new F,h=[],g=[],v=[],m=[];for(let p=0;p<=i;p++){const y=[],x=p/i,w=r+x*o,A=e*Math.cos(w),b=Math.sqrt(e*e-A*A);let _=0;p===0&&r===0?_=.5/t:p===i&&l===Math.PI&&(_=-.5/t);for(let M=0;M<=t;M++){const C=M/t,R=s+C*a;f.x=-b*Math.cos(R),f.y=A,f.z=b*Math.sin(R),g.push(f.x,f.y,f.z),u.copy(f).normalize(),v.push(u.x,u.y,u.z),m.push(C+_,1-x),y.push(c++)}d.push(y)}for(let p=0;p<i;p++)for(let y=0;y<t;y++){const x=d[p][y+1],w=d[p][y],A=d[p+1][y],b=d[p+1][y+1];(p!==0||r>0)&&h.push(x,w,b),(p!==i-1||l<Math.PI)&&h.push(w,A,b)}this.setIndex(h),this.setAttribute("position",new bt(g,3)),this.setAttribute("normal",new bt(v,3)),this.setAttribute("uv",new bt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new be(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class un extends bn{constructor(e=1,t=.4,i=12,s=48,a=Math.PI*2,r=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:a,thetaStart:r,thetaLength:o},i=Math.floor(i),s=Math.floor(s);const l=[],c=[],d=[],f=[],u=new F,h=new F,g=new F;for(let v=0;v<=i;v++){const m=r+v/i*o;for(let p=0;p<=s;p++){const y=p/s*a;h.x=(e+t*Math.cos(m))*Math.cos(y),h.y=(e+t*Math.cos(m))*Math.sin(y),h.z=t*Math.sin(m),c.push(h.x,h.y,h.z),u.x=e*Math.cos(y),u.y=e*Math.sin(y),g.subVectors(h,u).normalize(),d.push(g.x,g.y,g.z),f.push(p/s),f.push(v/i)}}for(let v=1;v<=i;v++)for(let m=1;m<=s;m++){const p=(s+1)*v+m-1,y=(s+1)*(v-1)+m-1,x=(s+1)*(v-1)+m,w=(s+1)*v+m;l.push(p,y,w),l.push(y,x,w)}this.setIndex(l),this.setAttribute("position",new bt(c,3)),this.setAttribute("normal",new bt(d,3)),this.setAttribute("uv",new bt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new un(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}class Wd extends bn{constructor(e=new _p(new F(-1,-1,0),new F(-1,1,0),new F(1,1,0)),t=64,i=1,s=8,a=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:a};const r=e.computeFrenetFrames(t,a);this.tangents=r.tangents,this.normals=r.normals,this.binormals=r.binormals;const o=new F,l=new F,c=new Re;let d=new F;const f=[],u=[],h=[],g=[];v(),this.setIndex(g),this.setAttribute("position",new bt(f,3)),this.setAttribute("normal",new bt(u,3)),this.setAttribute("uv",new bt(h,2));function v(){for(let x=0;x<t;x++)m(x);m(a===!1?t:0),y(),p()}function m(x){d=e.getPointAt(x/t,d);const w=r.normals[x],A=r.binormals[x];for(let b=0;b<=s;b++){const _=b/s*Math.PI*2,M=Math.sin(_),C=-Math.cos(_);l.x=C*w.x+M*A.x,l.y=C*w.y+M*A.y,l.z=C*w.z+M*A.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=d.x+i*l.x,o.y=d.y+i*l.y,o.z=d.z+i*l.z,f.push(o.x,o.y,o.z)}}function p(){for(let x=1;x<=t;x++)for(let w=1;w<=s;w++){const A=(s+1)*(x-1)+(w-1),b=(s+1)*x+(w-1),_=(s+1)*x+w,M=(s+1)*(x-1)+w;g.push(A,b,M),g.push(b,_,M)}}function y(){for(let x=0;x<=t;x++)for(let w=0;w<=s;w++)c.x=x/t,c.y=w/s,h.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new Wd(new lg[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}function Pa(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const s=n[t][i];if(lf(s))s.isRenderTargetTexture?(et("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(lf(s[0])){const a=[];for(let r=0,o=s.length;r<o;r++)a[r]=s[r].clone();e[t][i]=a}else e[t][i]=s.slice();else e[t][i]=s}}return e}function Rn(n){const e={};for(let t=0;t<n.length;t++){const i=Pa(n[t]);for(const s in i)e[s]=i[s]}return e}function lf(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function cg(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function vp(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:gt.workingColorSpace}const dg={clone:Pa,merge:Rn};var ug=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,fg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ws extends za{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ug,this.fragmentShader=fg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Pa(e.uniforms),this.uniformsGroups=cg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const r=this.uniforms[s].value;r&&r.isTexture?t.uniforms[s]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[s]={type:"m4",value:r.toArray()}:t.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const i in e.uniforms){const s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new nt().setHex(s.value);break;case"v2":this.uniforms[i].value=new Re().fromArray(s.value);break;case"v3":this.uniforms[i].value=new F().fromArray(s.value);break;case"v4":this.uniforms[i].value=new zt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new it().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Ut().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class hg extends Ws{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Ze extends za{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new nt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new nt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Jc,this.normalScale=new Re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ms,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class wt extends Ze{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Re(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new nt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new nt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new nt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return ct(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return pi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){pi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class pg extends za{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=u0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class mg extends za{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class $d extends Hn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new nt(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class Zd extends $d{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Hn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new nt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const jl=new Ut,cf=new F,df=new F;class yp{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Re(512,512),this.mapType=qn,this.map=null,this.mapPass=null,this.matrix=new Ut,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new wr,this._frameExtents=new Re(1,1),this._viewportCount=1,this._viewports=[new zt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;cf.setFromMatrixPosition(e.matrixWorld),t.position.copy(cf),df.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(df),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){jl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(jl,e.coordinateSystem,e.reversedDepth);const a=this._frameExtents,r=s?s.z/a.x:1,o=s?s.w/a.y:1,l=s?s.x/a.x:0,c=s?s.y/a.y:0;e.coordinateSystem===xr||e.reversedDepth?t.set(.5*r,0,0,.5*r+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*r,0,0,.5*r+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(jl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const co=new F,uo=new Ba,vi=new F;class xp extends Hn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ut,this.projectionMatrix=new Ut,this.projectionMatrixInverse=new Ut,this.coordinateSystem=hi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(co,uo,vi),vi.x===1&&vi.y===1&&vi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(co,uo,vi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){const s=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(co,uo,vi),vi.x===1&&vi.y===1&&vi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(co,uo,vi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}}const ds=new F,uf=new Re,ff=new Re;class jn extends xp{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=jc*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Ml*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return jc*2*Math.atan(Math.tan(Ml*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){ds.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ds.x,ds.y).multiplyScalar(-e/ds.z),ds.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ds.x,ds.y).multiplyScalar(-e/ds.z)}getViewSize(e,t){return this.getViewBounds(e,uf,ff),t.subVectors(ff,uf)}setViewOffset(e,t,i,s,a,r){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Ml*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,a=-.5*s;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,c=r.fullHeight;a+=r.offsetX*s/l,t-=r.offsetY*i/c,s*=r.width/l,i*=r.height/c}const o=this.filmOffset;o!==0&&(a+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class gg extends yp{constructor(){super(new jn(90,1,.5,500)),this.isPointLightShadow=!0}}class Nr extends $d{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new gg}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class wp extends xp{constructor(e=-1,t=1,i=1,s=-1,a=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=a,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,a,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let a=i-e,r=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,r=a+c*this.view.width,o-=d*this.view.offsetY,l=o-d*this.view.height}this.projectionMatrix.makeOrthographic(a,r,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class _g extends yp{constructor(){super(new wp(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Xd extends $d{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Hn.DEFAULT_UP),this.updateMatrix(),this.target=new Hn,this.shadow=new _g}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}const pa=-90,ma=1;class qd extends Hn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new jn(pa,ma,e,t);s.layers=this.layers,this.add(s);const a=new jn(pa,ma,e,t);a.layers=this.layers,this.add(a);const r=new jn(pa,ma,e,t);r.layers=this.layers,this.add(r);const o=new jn(pa,ma,e,t);o.layers=this.layers,this.add(o);const l=new jn(pa,ma,e,t);l.layers=this.layers,this.add(l);const c=new jn(pa,ma,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,s,a,r,o,l]=t;for(const c of t)this.remove(c);if(e===hi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===xr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[a,r,o,l,c,d]=this.children,f=e.getRenderTarget(),u=e.getActiveCubeFace(),h=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const v=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=v,e.setRenderTarget(i,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,d),e.setRenderTarget(f,u,h),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class vg extends jn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}const hf=new Ut;class yg{constructor(e,t,i=0,s=1/0){this.ray=new up(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new zd,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):yt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return hf.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(hf),this}intersectObject(e,t=!0,i=[]){return ed(e,this,i,t),i.sort(pf),i}intersectObjects(e,t=!0,i=[]){for(let s=0,a=e.length;s<a;s++)ed(e[s],this,i,t);return i.sort(pf),i}}function pf(n,e){return n.distance-e.distance}function ed(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){const a=n.children;for(let r=0,o=a.length;r<o;r++)ed(a[r],e,t,!0)}}function mf(n,e,t,i){const s=xg(i);switch(t){case qh:return n*e;case Kh:return n*e/s.components*s.byteLength;case Ud:return n*e/s.components*s.byteLength;case Vs:return n*e*2/s.components*s.byteLength;case Od:return n*e*2/s.components*s.byteLength;case Yh:return n*e*3/s.components*s.byteLength;case Si:return n*e*4/s.components*s.byteLength;case Fd:return n*e*4/s.components*s.byteLength;case bo:case Mo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Eo:case To:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Sc:case Mc:return Math.max(n,16)*Math.max(e,8)/4;case wc:case bc:return Math.max(n,8)*Math.max(e,8)/2;case Ec:case Tc:case Rc:case Cc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ac:case Oo:case Pc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ic:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case kc:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Lc:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Nc:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Dc:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Uc:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Oc:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Fc:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Bc:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case zc:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Hc:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Gc:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Vc:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Wc:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case $c:case Zc:case Xc:return Math.ceil(n/4)*Math.ceil(e/4)*16;case qc:case Yc:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Fo:case Kc:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function xg(n){switch(n){case qn:case Wh:return{byteLength:1,components:1};case yr:case $h:case Ri:return{byteLength:2,components:1};case Nd:case Dd:return{byteLength:2,components:4};case Ai:case Ld:case ui:return{byteLength:4,components:1};case Zh:case Xh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Id}}));typeof window<"u"&&(window.__THREE__?et("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Id);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Sp(){let n=null,e=!1,t=null,i=null;function s(a,r){i=n.requestAnimationFrame(s),t(a,r)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){n=a}}}function wg(n){const e=new WeakMap;function t(l,c){const d=l.array,f=l.usage,u=d.byteLength,h=n.createBuffer();n.bindBuffer(c,h),n.bufferData(c,d,f),l.onUploadCallback();let g;if(d instanceof Float32Array)g=n.FLOAT;else if(typeof Float16Array<"u"&&d instanceof Float16Array)g=n.HALF_FLOAT;else if(d instanceof Uint16Array)g=n.UNSIGNED_SHORT;else if(d instanceof Int16Array)g=n.SHORT;else if(d instanceof Uint32Array)g=n.UNSIGNED_INT;else if(d instanceof Int32Array)g=n.INT;else if(d instanceof Int8Array)g=n.BYTE;else if(d instanceof Uint8Array)g=n.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)g=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:h,type:g,bytesPerElement:d.BYTES_PER_ELEMENT,version:l.version,size:u}}function i(l,c,d){const f=c.array,u=c.updateRanges;if(n.bindBuffer(d,l),u.length===0)n.bufferSubData(d,0,f);else{u.sort(s);let h=0;for(let g=1;g<u.length;g++){const v=u[h],m=u[g];m.start<=v.start+v.count+1?v.count=Math.max(v.count,m.start+m.count-v.start):(++h,u[h]=m)}u.length=h+1;for(let g=0,v=u.length;g<v;g++){const m=u[g];n.bufferSubData(d,m.start*f.BYTES_PER_ELEMENT,f,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function a(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function r(l){l.isInterleavedBufferAttribute&&(l=l.data);const c=e.get(l);c&&(n.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){const f=e.get(l);(!f||f.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}const d=e.get(l);if(d===void 0)e.set(l,t(l,c));else if(d.version<l.version){if(d.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(d.buffer,l,c),d.version=l.version}}return{get:a,remove:r,update:o}}var Sg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,bg=`#ifdef USE_ALPHAHASH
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
#endif`,Mg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Eg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Tg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ag=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Rg=`#ifdef USE_AOMAP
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
#endif`,Cg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Pg=`#ifdef USE_BATCHING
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
#endif`,Ig=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,kg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Lg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ng=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Dg=`#ifdef USE_IRIDESCENCE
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
#endif`,Ug=`#ifdef USE_BUMPMAP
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
#endif`,Og=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Fg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Bg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,zg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Hg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Gg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Vg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Wg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,$g=`#define PI 3.141592653589793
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
} // validated`,Zg=`vec3 transformedNormal = objectNormal;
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
#endif`,Xg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,qg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Yg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Kg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Jg="gl_FragColor = linearToOutputTexel( gl_FragColor );",jg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Qg=`#ifdef USE_ENVMAP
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
#endif`,e_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,t_=`#ifdef USE_ENVMAP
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
#endif`,n_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,i_=`#ifdef USE_ENVMAP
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
#endif`,s_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,a_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,r_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,o_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,l_=`#ifdef USE_GRADIENTMAP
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
}`,c_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,d_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,u_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,f_=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,h_=`#ifdef USE_ANISOTROPY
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
#endif`,p_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,m_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,g_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,__=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,v_=`PhysicalMaterial material;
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
#endif`,y_=`uniform sampler2D dfgLUT;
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
}`,x_=`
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
#endif`,w_=`#if defined( RE_IndirectDiffuse )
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
#endif`,S_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,b_=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,M_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,E_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,T_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,A_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,R_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,C_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,P_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,I_=`#if defined( USE_POINTS_UV )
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
#endif`,k_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,L_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,N_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,D_=`#if defined( USE_MORPHCOLORS )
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
#endif`,U_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,O_=`#ifdef USE_MORPHTARGETS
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
#endif`,F_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,B_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,z_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,H_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,G_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,V_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,W_=`#ifdef USE_NORMALMAP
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
#endif`,$_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Z_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,X_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,q_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Y_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,K_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,J_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,j_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Q_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ev=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,tv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,nv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,iv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,sv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,av=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,rv=`float getShadowMask() {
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
}`,ov=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,lv=`#ifdef USE_SKINNING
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
#endif`,cv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,dv=`#ifdef USE_SKINNING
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
#endif`,uv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,fv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,hv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,pv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,mv=`#ifdef USE_TRANSMISSION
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
#endif`,gv=`#ifdef USE_TRANSMISSION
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
#endif`,_v=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const wv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Sv=`uniform sampler2D t2D;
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
}`,bv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Mv=`uniform float backgroundBlurriness;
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
}`,Ev=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Tv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Av=`#include <common>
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
}`,Rv=`#if DEPTH_PACKING == 3200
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
}`,Cv=`#define DISTANCE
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
}`,Pv=`#define DISTANCE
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
}`,Iv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,kv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Lv=`uniform float scale;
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
}`,Nv=`uniform vec3 diffuse;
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
}`,Dv=`#include <common>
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
}`,Uv=`uniform vec3 diffuse;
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
}`,Ov=`#define LAMBERT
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
}`,Fv=`#define LAMBERT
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
}`,Bv=`#define MATCAP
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
}`,zv=`#define MATCAP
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
}`,Hv=`#define NORMAL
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
}`,Gv=`#define NORMAL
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
}`,Vv=`#define PHONG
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
}`,Wv=`#define PHONG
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
}`,$v=`#define STANDARD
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
}`,Zv=`#define STANDARD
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
}`,Xv=`#define TOON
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
}`,qv=`#define TOON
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
}`,Yv=`uniform float size;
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
}`,Kv=`uniform vec3 diffuse;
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
}`,Jv=`#include <common>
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
}`,jv=`uniform vec3 color;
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
}`,Qv=`uniform float rotation;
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
}`,ey=`uniform vec3 diffuse;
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
}`,ot={alphahash_fragment:Sg,alphahash_pars_fragment:bg,alphamap_fragment:Mg,alphamap_pars_fragment:Eg,alphatest_fragment:Tg,alphatest_pars_fragment:Ag,aomap_fragment:Rg,aomap_pars_fragment:Cg,batching_pars_vertex:Pg,batching_vertex:Ig,begin_vertex:kg,beginnormal_vertex:Lg,bsdfs:Ng,iridescence_fragment:Dg,bumpmap_pars_fragment:Ug,clipping_planes_fragment:Og,clipping_planes_pars_fragment:Fg,clipping_planes_pars_vertex:Bg,clipping_planes_vertex:zg,color_fragment:Hg,color_pars_fragment:Gg,color_pars_vertex:Vg,color_vertex:Wg,common:$g,defaultnormal_vertex:Zg,displacementmap_pars_vertex:Xg,displacementmap_vertex:qg,emissivemap_fragment:Yg,emissivemap_pars_fragment:Kg,colorspace_fragment:Jg,colorspace_pars_fragment:jg,envmap_fragment:Qg,envmap_common_pars_fragment:e_,envmap_pars_fragment:t_,envmap_pars_vertex:n_,envmap_physical_pars_fragment:h_,envmap_vertex:i_,fog_vertex:s_,fog_pars_vertex:a_,fog_fragment:r_,fog_pars_fragment:o_,gradientmap_pars_fragment:l_,lightmap_pars_fragment:c_,lights_lambert_fragment:d_,lights_lambert_pars_fragment:u_,lights_pars_begin:f_,lights_toon_fragment:p_,lights_toon_pars_fragment:m_,lights_phong_fragment:g_,lights_phong_pars_fragment:__,lights_physical_fragment:v_,lights_physical_pars_fragment:y_,lights_fragment_begin:x_,lights_fragment_maps:w_,lights_fragment_end:S_,lightprobes_pars_fragment:b_,logdepthbuf_fragment:M_,logdepthbuf_pars_fragment:E_,logdepthbuf_pars_vertex:T_,logdepthbuf_vertex:A_,map_fragment:R_,map_pars_fragment:C_,map_particle_fragment:P_,map_particle_pars_fragment:I_,metalnessmap_fragment:k_,metalnessmap_pars_fragment:L_,morphinstance_vertex:N_,morphcolor_vertex:D_,morphnormal_vertex:U_,morphtarget_pars_vertex:O_,morphtarget_vertex:F_,normal_fragment_begin:B_,normal_fragment_maps:z_,normal_pars_fragment:H_,normal_pars_vertex:G_,normal_vertex:V_,normalmap_pars_fragment:W_,clearcoat_normal_fragment_begin:$_,clearcoat_normal_fragment_maps:Z_,clearcoat_pars_fragment:X_,iridescence_pars_fragment:q_,opaque_fragment:Y_,packing:K_,premultiplied_alpha_fragment:J_,project_vertex:j_,dithering_fragment:Q_,dithering_pars_fragment:ev,roughnessmap_fragment:tv,roughnessmap_pars_fragment:nv,shadowmap_pars_fragment:iv,shadowmap_pars_vertex:sv,shadowmap_vertex:av,shadowmask_pars_fragment:rv,skinbase_vertex:ov,skinning_pars_vertex:lv,skinning_vertex:cv,skinnormal_vertex:dv,specularmap_fragment:uv,specularmap_pars_fragment:fv,tonemapping_fragment:hv,tonemapping_pars_fragment:pv,transmission_fragment:mv,transmission_pars_fragment:gv,uv_pars_fragment:_v,uv_pars_vertex:vv,uv_vertex:yv,worldpos_vertex:xv,background_vert:wv,background_frag:Sv,backgroundCube_vert:bv,backgroundCube_frag:Mv,cube_vert:Ev,cube_frag:Tv,depth_vert:Av,depth_frag:Rv,distance_vert:Cv,distance_frag:Pv,equirect_vert:Iv,equirect_frag:kv,linedashed_vert:Lv,linedashed_frag:Nv,meshbasic_vert:Dv,meshbasic_frag:Uv,meshlambert_vert:Ov,meshlambert_frag:Fv,meshmatcap_vert:Bv,meshmatcap_frag:zv,meshnormal_vert:Hv,meshnormal_frag:Gv,meshphong_vert:Vv,meshphong_frag:Wv,meshphysical_vert:$v,meshphysical_frag:Zv,meshtoon_vert:Xv,meshtoon_frag:qv,points_vert:Yv,points_frag:Kv,shadow_vert:Jv,shadow_frag:jv,sprite_vert:Qv,sprite_frag:ey};class Yd extends Mi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new fp(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new $(5,5,5),a=new Ws({name:"CubemapFromEquirect",uniforms:Pa(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Bn,blending:wa});a.uniforms.tEquirect.value=t;const r=new S(s,a),o=t.minFilter;return t.minFilter===Aa&&(t.minFilter=On),new qd(1,10,this).update(e,r),t.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){const a=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,i,s);e.setRenderTarget(a)}}class bp{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new qd(1,10,null),this._boxMesh=new S(new $(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===bs||e.mapping===Gs?(this._cubemapMaterial===null&&(this._cubemapMaterial=_f(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=gf(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){const s=this._boxMesh,a=this._cubeCamera;s.material=i,a.renderTarget=e,a.activeMipmapLevel=t;const r=e.width>>t;e.viewport.set(0,0,r,r),a.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=_f(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=gf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function Wo(n,e,t){return new Yd(n,{minFilter:Aa,generateMipmaps:e,type:Ri,colorSpace:Bo,depthBuffer:t})}function Wa(n,e,t){return new Ws({name:n,uniforms:e,vertexShader:ot.cube_vert,fragmentShader:t,side:Bn,blending:wa,depthTest:!1,depthWrite:!1})}function gf(n){return Wa(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function _f(n){return Wa(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}const ty=256,vf=256,ny=512;class iy{constructor(e){this._cubeMapGenerator=new bp(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){const s=t*9-1,a=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,r=Math.min(Math.max(Qc(6/a),16),ty),o=Math.min(2*r,vf),l=2/o,c=2/r,d=Math.max(Math.sqrt(Math.max(a*a-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==r&&(i.dispose(),i=null),i===null&&(i=Wo(r,!1,!1),i.texture.minFilter=On);const f=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=sy());const u=this._blurMaterial.uniforms;return u.envMap.value=f.texture,u.falloff.value=-.5/(d*d),u.level.value=Math.log2(f.width/o),u.sourceSize.value=o,u.radius.value=r>16?Math.ceil(4*d/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){const t=e.image,s=e.mapping===bs||e.mapping===Gs?t[0].width||t[0].image.width:t.width/8,a=Math.min(Math.max(Qc(s),vf),ny);return this._sourceTarget!==null&&this._sourceTarget.width!==a&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Wo(a,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}}function sy(){return Wa("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}const Se={common:{diffuse:{value:new nt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new it},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new it}},envmap:{envMap:{value:null},envMapRotation:{value:new it},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new it}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new it}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new it},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new it},normalScale:{value:new Re(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new it},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new it}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new it}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new it}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new nt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new nt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0},uvTransform:{value:new it}},sprite:{diffuse:{value:new nt(16777215)},opacity:{value:1},center:{value:new Re(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new it},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0}}},xi={basic:{uniforms:Rn([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.fog]),vertexShader:ot.meshbasic_vert,fragmentShader:ot.meshbasic_frag},lambert:{uniforms:Rn([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new nt(0)},envMapIntensity:{value:1}}]),vertexShader:ot.meshlambert_vert,fragmentShader:ot.meshlambert_frag},phong:{uniforms:Rn([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new nt(0)},specular:{value:new nt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ot.meshphong_vert,fragmentShader:ot.meshphong_frag},standard:{uniforms:Rn([Se.common,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.roughnessmap,Se.metalnessmap,Se.fog,Se.lights,{emissive:{value:new nt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag},toon:{uniforms:Rn([Se.common,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.gradientmap,Se.fog,Se.lights,{emissive:{value:new nt(0)}}]),vertexShader:ot.meshtoon_vert,fragmentShader:ot.meshtoon_frag},matcap:{uniforms:Rn([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,{matcap:{value:null}}]),vertexShader:ot.meshmatcap_vert,fragmentShader:ot.meshmatcap_frag},points:{uniforms:Rn([Se.points,Se.fog]),vertexShader:ot.points_vert,fragmentShader:ot.points_frag},dashed:{uniforms:Rn([Se.common,Se.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ot.linedashed_vert,fragmentShader:ot.linedashed_frag},depth:{uniforms:Rn([Se.common,Se.displacementmap]),vertexShader:ot.depth_vert,fragmentShader:ot.depth_frag},normal:{uniforms:Rn([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,{opacity:{value:1}}]),vertexShader:ot.meshnormal_vert,fragmentShader:ot.meshnormal_frag},sprite:{uniforms:Rn([Se.sprite,Se.fog]),vertexShader:ot.sprite_vert,fragmentShader:ot.sprite_frag},background:{uniforms:{uvTransform:{value:new it},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ot.background_vert,fragmentShader:ot.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new it}},vertexShader:ot.backgroundCube_vert,fragmentShader:ot.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ot.cube_vert,fragmentShader:ot.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ot.equirect_vert,fragmentShader:ot.equirect_frag},distance:{uniforms:Rn([Se.common,Se.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ot.distance_vert,fragmentShader:ot.distance_frag},shadow:{uniforms:Rn([Se.lights,Se.fog,{color:{value:new nt(0)},opacity:{value:1}}]),vertexShader:ot.shadow_vert,fragmentShader:ot.shadow_frag}};xi.physical={uniforms:Rn([xi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new it},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new it},clearcoatNormalScale:{value:new Re(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new it},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new it},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new it},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new it},sheen:{value:0},sheenColor:{value:new nt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new it},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new it},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new it},transmissionSamplerSize:{value:new Re},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new it},attenuationDistance:{value:0},attenuationColor:{value:new nt(0)},specularColor:{value:new nt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new it},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new it},anisotropyVector:{value:new Re},anisotropyMap:{value:null},anisotropyMapTransform:{value:new it}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag};const fo={r:0,b:0,g:0},ay=new Ut,Mp=new it;Mp.set(-1,0,0,0,1,0,0,0,1);function ry(n,e,t,i,s,a){const r=new nt(0);let o=s===!0?0:1,l,c,d=null,f=0,u=null,h=new WeakMap,g=null;function v(A){let b=A.isScene===!0?A.background:null;if(b&&b.isTexture){const _=b.mapping;(_===bs||_===Gs||_===wo||_===So)&&A.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=m(A):b=e.get(b)}return b}function m(A){const b=A.background;let _=h.get(A);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},h.set(A,_));const M=A.backgroundBlurriness;if(_.texture!==b||_.version!==b.pmremVersion||_.blurriness!==M){const C=b.image;if(!(C&&(b.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;g===null&&(g=new iy(n)),_.renderTarget=g.fromTexture(b,M,_.renderTarget),_.texture!==b&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),b.addEventListener("dispose",_.onTextureDispose),_.texture=b),_.version=b.pmremVersion,_.blurriness=M}return _.renderTarget.texture}function p(A){let b=!1;const _=v(A);_===null?x(r,o):_&&_.isColor&&(x(_,1),b=!0);const M=n.xr.getEnvironmentBlendMode();M==="additive"?t.buffers.color.setClear(0,0,0,1,a):M==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,a),(n.autoClear||b)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function y(A,b){const _=v(b);_&&_.isCubeTexture?(c===void 0&&(c=new S(new $(1,1,1),new Ws({name:"BackgroundCubeMaterial",uniforms:Pa(xi.backgroundCube.uniforms),vertexShader:xi.backgroundCube.vertexShader,fragmentShader:xi.backgroundCube.fragmentShader,side:Bn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,C,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(ay.makeRotationFromEuler(b.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Mp),c.material.toneMapped=gt.getTransfer(_.colorSpace)!==Tt,(d!==_||f!==_.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,d=_,f=_.version,u=n.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new S(new Ft(2,2),new Ws({name:"BackgroundMaterial",uniforms:Pa(xi.background.uniforms),vertexShader:xi.background.vertexShader,fragmentShader:xi.background.fragmentShader,side:Hs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=gt.getTransfer(_.colorSpace)!==Tt,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(d!==_||f!==_.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,d=_,f=_.version,u=n.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function x(A,b){A.getRGB(fo,vp(n)),t.buffers.color.setClear(fo.r,fo.g,fo.b,b,a)}function w(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),h=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return r},setClearColor:function(A,b=1){r.set(A),o=b,x(r,o)},getClearAlpha:function(){return o},setClearAlpha:function(A){o=A,x(r,o)},render:p,addToRenderList:y,dispose:w}}function oy(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null);let a=s,r=!1;function o(L,U,P,N,V){let G=!1;const D=f(L,N,P,U);a!==D&&(a=D,c(a.object)),G=h(L,N,P,V),G&&g(L,N,P,V),V!==null&&e.update(V,n.ELEMENT_ARRAY_BUFFER),(G||r)&&(r=!1,w(L,U,P,N),V!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function l(){return n.createVertexArray()}function c(L){return n.bindVertexArray(L)}function d(L){return n.deleteVertexArray(L)}function f(L,U,P,N){const V=N.wireframe===!0;let G=i[U.id];G===void 0&&(G={},i[U.id]=G);const D=L.isInstancedMesh===!0?L.id:0;let X=G[D];X===void 0&&(X={},G[D]=X);let W=X[P.id];W===void 0&&(W={},X[P.id]=W);let j=W[V];return j===void 0&&(j=u(l()),W[V]=j),j}function u(L){const U=[],P=[],N=[];for(let V=0;V<t;V++)U[V]=0,P[V]=0,N[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:P,attributeDivisors:N,object:L,attributes:{},index:null}}function h(L,U,P,N){const V=a.attributes,G=U.attributes;let D=0;const X=P.getAttributes();for(const W in X)if(X[W].location>=0){const le=V[W];let ve=G[W];if(ve===void 0&&(W==="instanceMatrix"&&L.instanceMatrix&&(ve=L.instanceMatrix),W==="instanceColor"&&L.instanceColor&&(ve=L.instanceColor)),le===void 0||le.attribute!==ve||ve&&le.data!==ve.data)return!0;D++}return a.attributesNum!==D||a.index!==N}function g(L,U,P,N){const V={},G=U.attributes;let D=0;const X=P.getAttributes();for(const W in X)if(X[W].location>=0){let le=G[W];le===void 0&&(W==="instanceMatrix"&&L.instanceMatrix&&(le=L.instanceMatrix),W==="instanceColor"&&L.instanceColor&&(le=L.instanceColor));const ve={};ve.attribute=le,le&&le.data&&(ve.data=le.data),V[W]=ve,D++}a.attributes=V,a.attributesNum=D,a.index=N}function v(){const L=a.newAttributes;for(let U=0,P=L.length;U<P;U++)L[U]=0}function m(L){p(L,0)}function p(L,U){const P=a.newAttributes,N=a.enabledAttributes,V=a.attributeDivisors;P[L]=1,N[L]===0&&(n.enableVertexAttribArray(L),N[L]=1),V[L]!==U&&(n.vertexAttribDivisor(L,U),V[L]=U)}function y(){const L=a.newAttributes,U=a.enabledAttributes;for(let P=0,N=U.length;P<N;P++)U[P]!==L[P]&&(n.disableVertexAttribArray(P),U[P]=0)}function x(L,U,P,N,V,G,D){D===!0?n.vertexAttribIPointer(L,U,P,V,G):n.vertexAttribPointer(L,U,P,N,V,G)}function w(L,U,P,N){v();const V=N.attributes,G=P.getAttributes(),D=U.defaultAttributeValues;for(const X in G){const W=G[X];if(W.location>=0){let j=V[X];if(j===void 0&&(X==="instanceMatrix"&&L.instanceMatrix&&(j=L.instanceMatrix),X==="instanceColor"&&L.instanceColor&&(j=L.instanceColor)),j!==void 0){const le=j.normalized,ve=j.itemSize,tt=e.get(j);if(tt===void 0)continue;const ee=tt.buffer,_e=tt.type,Me=tt.bytesPerElement,Oe=_e===n.INT||_e===n.UNSIGNED_INT||j.gpuType===Ld;if(j.isInterleavedBufferAttribute){const pe=j.data,qe=pe.isInterleavedBuffer===!0?pe.stride:pe.itemSize,Bt=j.offset;if(pe.isInstancedInterleavedBuffer||pe.isInstancedBufferAttribute){for(let Fe=0;Fe<W.locationSize;Fe++)p(W.location+Fe,pe.meshPerAttribute);L.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=pe.meshPerAttribute*pe.count)}else for(let Fe=0;Fe<W.locationSize;Fe++)m(W.location+Fe);n.bindBuffer(n.ARRAY_BUFFER,ee);for(let Fe=0;Fe<W.locationSize;Fe++)x(W.location+Fe,ve/W.locationSize,_e,le,qe*Me,(Bt+ve/W.locationSize*Fe)*Me,Oe)}else{if(j.isInstancedBufferAttribute){for(let pe=0;pe<W.locationSize;pe++)p(W.location+pe,j.meshPerAttribute);L.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let pe=0;pe<W.locationSize;pe++)m(W.location+pe);n.bindBuffer(n.ARRAY_BUFFER,ee);for(let pe=0;pe<W.locationSize;pe++)x(W.location+pe,ve/W.locationSize,_e,le,ve*Me,ve/W.locationSize*pe*Me,Oe)}}else if(D!==void 0){const le=D[X];if(le!==void 0)switch(le.length){case 2:n.vertexAttrib2fv(W.location,le);break;case 3:n.vertexAttrib3fv(W.location,le);break;case 4:n.vertexAttrib4fv(W.location,le);break;default:n.vertexAttrib1fv(W.location,le)}}}}y()}function A(){C();for(const L in i){const U=i[L];for(const P in U){const N=U[P];for(const V in N){const G=N[V];for(const D in G)d(G[D].object),delete G[D];delete N[V]}}delete i[L]}}function b(L){if(i[L.id]===void 0)return;const U=i[L.id];for(const P in U){const N=U[P];for(const V in N){const G=N[V];for(const D in G)d(G[D].object),delete G[D];delete N[V]}}delete i[L.id]}function _(L){for(const U in i){const P=i[U];for(const N in P){const V=P[N];if(V[L.id]===void 0)continue;const G=V[L.id];for(const D in G)d(G[D].object),delete G[D];delete V[L.id]}}}function M(L){for(const U in i){const P=i[U],N=L.isInstancedMesh===!0?L.id:0,V=P[N];if(V!==void 0){for(const G in V){const D=V[G];for(const X in D)d(D[X].object),delete D[X];delete V[G]}delete P[N],Object.keys(P).length===0&&delete i[U]}}}function C(){R(),r=!0,a!==s&&(a=s,c(a.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:C,resetDefaultState:R,dispose:A,releaseStatesOfGeometry:b,releaseStatesOfObject:M,releaseStatesOfProgram:_,initAttributes:v,enableAttribute:m,disableUnusedAttributes:y}}function ly(n,e,t){let i;function s(l){i=l}function a(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function r(l,c,d){d!==0&&(n.drawArraysInstanced(i,l,c,d),t.update(c,i,d))}function o(l,c,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,d);let u=0;for(let h=0;h<d;h++)u+=c[h];t.update(u,i,1)}this.setMode=s,this.render=a,this.renderInstances=r,this.renderMultiDraw=o}function cy(n,e,t,i){let s;function a(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const _=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(_){return!(_!==Si&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){const M=_===Ri&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==qn&&_!==ui&&!M&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const d=l(c);d!==c&&(et("WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);const f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&et("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&et("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const h=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),x=n.getParameter(n.MAX_VARYING_VECTORS),w=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),A=n.getParameter(n.MAX_SAMPLES),b=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:h,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:y,maxVaryings:x,maxFragmentUniforms:w,maxSamples:A,samples:b}}function dy(n){const e=this;let t=null,i=0,s=!1,a=!1;const r=new Hi,o=new it,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){const h=f.length!==0||u||i!==0||s;return s=u,i=f.length,h},this.beginShadows=function(){a=!0,d(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(f,u){t=d(f,u,0)},this.setState=function(f,u,h){const g=f.clippingPlanes,v=f.clipIntersection,m=f.clipShadows,p=n.get(f);if(!s||g===null||g.length===0||a&&!m)a?d(null):c();else{const y=a?0:i,x=y*4;let w=p.clippingState||null;l.value=w,w=d(g,u,x,h);for(let A=0;A!==x;++A)w[A]=t[A];p.clippingState=w,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function d(f,u,h,g){const v=f!==null?f.length:0;let m=null;if(v!==0){if(m=l.value,g!==!0||m===null){const p=h+v*4,y=u.matrixWorldInverse;o.getNormalMatrix(y),(m===null||m.length<p)&&(m=new Float32Array(p));for(let x=0,w=h;x!==v;++x,w+=4)r.copy(f[x]).applyMatrix4(y,o),r.normal.toArray(m,w),m[w+3]=r.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}const yf=256,uy=3,fy=20,Ep=256,Tp=16,hy=3,py=new F,my=new nt;class Ia{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new bp(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,a={}){const{size:r=256,position:o=py}=a,l=this._renderer;this._setSize(r);const c=this._allocateTarget(),d=this._getSourceTarget(!0);t>0&&(d.texture.mipmapsAutoUpdate=!1);const f=l.autoClear,u=l.autoClearColor,h=l.autoClearDepth,g=l.autoClearStencil,v=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(e.background=l.getClearColor(my));const m=new qd(i,s,d);return m.position.copy(o),m.update(l,e),l.autoClear=f,l.autoClearColor=u,l.autoClearDepth=h,l.autoClearStencil=g,e.background=v,t>0&&(d.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(yf,Qc(e))}_fromTexture(e,t){e.mapping===bs||e.mapping===Gs?this._setSize(e.image.length===0?yf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,t=Wo(e,!1,!1),i=Math.log2(e)-uy;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Wo(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=gy(),this._integrationMaterial=_y());const t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(t/Tp);for(let r=0;r<=i;r++){const o=Ia.lodToRoughness(r,i);if(r>i-hy)a.roughness.value=o,this._cubeMapGenerator.render(e,r,this._integrationMaterial);else{const l=o>0?Math.log2(t)+.5*Math.log2(6/(Ep*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,r,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=vy());const i=this._blurMaterial,s=i.uniforms,a=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=a.texture,this._cubeMapGenerator.render(e,0,i),s.envMap.value=e.texture,this._cubeMapGenerator.render(a,0,i)}}function gy(){return Wa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ep}u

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
	`)}function _y(){return Wa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Tp}},`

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
	`)}function vy(){return Wa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${fy}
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
	`)}function yy(n){let e=new WeakMap,t=new WeakMap,i=null;function s(u,h=!1){return u==null?null:h?r(u):a(u)}function a(u){if(u&&u.isTexture){const h=u.mapping;if(h===wo||h===So)if(e.has(u)){const g=e.get(u).texture;return o(g,u.mapping)}else{const g=u.image;if(g&&g.height>0){const v=new Yd(g.height);return v.fromEquirectangularTexture(n,u),e.set(u,v),u.addEventListener("dispose",c),o(v.texture,u.mapping)}else return null}}return u}function r(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){const h=u.mapping,g=h===wo||h===So,v=h===bs||h===Gs;if(g||v){let m=t.get(u);const p=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==p)return i===null&&(i=new Ia(n)),m=g?i.fromEquirectangular(u,m):i.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),m.texture;if(m!==void 0)return m.texture;{const y=u.image;return g&&y&&y.height>0||v&&y&&l(y)?(i===null&&(i=new Ia(n)),m=g?i.fromEquirectangular(u):i.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),u.addEventListener("dispose",d),m.texture):null}}}return u}function o(u,h){return h===wo?u.mapping=bs:h===So&&(u.mapping=Gs),u}function l(u){let h=0;const g=6;for(let v=0;v<g;v++)u[v]!==void 0&&h++;return h===g}function c(u){const h=u.target;h.removeEventListener("dispose",c);const g=e.get(h);g!==void 0&&(e.delete(h),g.dispose())}function d(u){const h=u.target;h.removeEventListener("dispose",d);const g=t.get(h);g!==void 0&&(t.delete(h),g.dispose())}function f(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:f}}function xy(n){const e={};function t(i){if(e[i]!==void 0)return e[i];const s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const s=t(i);return s===null&&pi("WebGLRenderer: "+i+" extension not supported."),s}}}function wy(n,e,t,i){const s={},a=new WeakMap,r=new FinalizationRegistry(g=>delete s[g]);function o(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(const m in g.attributes)e.remove(g.attributes[m]);g.removeEventListener("dispose",o),delete s[g.id],r.unregister(g);const v=a.get(g);v&&(e.remove(v),a.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,v){return s[v.id]!==void 0||(v.addEventListener("dispose",o),s[v.id]=new WeakRef(v),r.register(v,v.id,v),t.memory.geometries++),v}function d(g){const v=g.attributes;for(const m in v)e.update(v[m],n.ARRAY_BUFFER)}function f(g){const v=g.index,m=g.attributes.position;let p=0;if(m===void 0)return;const y=v!==null?v.count:m.count-1,x=m.count>=65535?op:rp,w=new x(Math.ceil(y/3)*6,1),A=w.array;if(v!==null){const _=v.array;p=v.version;for(let M=0,C=0;M<y;M+=3){const R=_[M+0],L=_[M+1],U=_[M+2];A[C++]=R,A[C++]=L,A[C++]=L,A[C++]=U,A[C++]=U,A[C++]=R}}else{p=m.version;for(let _=0,M=0;_<y;_+=3){const C=_+0,R=_+1,L=_+2;A[M++]=C,A[M++]=R,A[M++]=R,A[M++]=L,A[M++]=L,A[M++]=C}}w.version=p;const b=a.get(g);b&&e.remove(b),a.set(g,w)}function u(g){const v=a.get(g);if(v){const m=g.index;m!==null&&v.version<m.version&&f(g)}else f(g);return a.get(g)}function h(){for(const g in s){const v=s[g].deref();v!==void 0&&l(v)}}return{get:c,update:d,getWireframeAttribute:u,dispose:h}}function Sy(n,e,t){let i;function s(f){i=f}let a,r;function o(f){a=f.type,r=f.bytesPerElement}function l(f,u){n.drawElements(i,u,a,f*r),t.update(u,i,1)}function c(f,u,h){h!==0&&(n.drawElementsInstanced(i,u,a,f*r,h),t.update(u,i,h))}function d(f,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,a,f,0,h);let v=0;for(let m=0;m<h;m++)v+=u[m];t.update(v,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=d}function by(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(a,r,o){switch(t.calls++,r){case n.TRIANGLES:t.triangles+=o*(a/3);break;case n.LINES:t.lines+=o*(a/2);break;case n.LINE_STRIP:t.lines+=o*(a-1);break;case n.LINE_LOOP:t.lines+=o*a;break;case n.POINTS:t.points+=o*a;break;default:yt("WebGLInfo: Unknown draw mode:",r);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function My(n,e,t){const i=new WeakMap,s=new zt;function a(r,o,l){const c=r.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=d!==void 0?d.length:0;let u=i.get(o);if(u===void 0||u.count!==f){let R=function(){M.dispose(),i.delete(o),o.removeEventListener("dispose",R)};var h=R;u!==void 0&&u.texture.dispose();const g=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],y=o.morphAttributes.normal||[],x=o.morphAttributes.color||[];let w=0;g===!0&&(w=1),v===!0&&(w=2),m===!0&&(w=3);let A=o.attributes.position.count*w,b=1;A>e.maxTextureSize&&(b=Math.ceil(A/e.maxTextureSize),A=e.maxTextureSize);const _=new Float32Array(A*b*4*f),M=new sp(_,A,b,f);M.type=ui,M.needsUpdate=!0;const C=w*4;for(let L=0;L<f;L++){const U=p[L],P=y[L],N=x[L],V=A*b*4*L;for(let G=0;G<U.count;G++){const D=G*C;g===!0&&(s.fromBufferAttribute(U,G),_[V+D+0]=s.x,_[V+D+1]=s.y,_[V+D+2]=s.z,_[V+D+3]=0),v===!0&&(s.fromBufferAttribute(P,G),_[V+D+4]=s.x,_[V+D+5]=s.y,_[V+D+6]=s.z,_[V+D+7]=0),m===!0&&(s.fromBufferAttribute(N,G),_[V+D+8]=s.x,_[V+D+9]=s.y,_[V+D+10]=s.z,_[V+D+11]=N.itemSize===4?s.w:1)}}u={count:f,texture:M,size:new Re(A,b)},i.set(o,u),o.addEventListener("dispose",R)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",r.morphTexture,t);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const v=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(n,"morphTargetBaseInfluence",v),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:a}}function Ey(n,e,t,i,s){let a=new WeakMap;function r(c){const d=s.render.frame,f=c.geometry,u=e.get(c,f);if(a.get(u)!==d&&(e.update(u),a.set(u,d)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),a.get(c)!==d&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),a.set(c,d))),c.isSkinnedMesh){const h=c.skeleton;a.get(h)!==d&&(h.update(),a.set(h,d))}return u}function o(){a=new WeakMap}function l(c){const d=c.target;d.removeEventListener("dispose",l),i.releaseStatesOfObject(d),t.remove(d.instanceMatrix),d.instanceColor!==null&&t.remove(d.instanceColor)}return{update:r,dispose:o}}const Ty={[Oh]:"LINEAR_TONE_MAPPING",[Fh]:"REINHARD_TONE_MAPPING",[Bh]:"CINEON_TONE_MAPPING",[kd]:"ACES_FILMIC_TONE_MAPPING",[Hh]:"AGX_TONE_MAPPING",[Gh]:"NEUTRAL_TONE_MAPPING",[zh]:"CUSTOM_TONE_MAPPING"};function Ay(n,e,t,i,s,a){const r=new Mi(e,t,{type:n,depthBuffer:s,stencilBuffer:a,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,c=null;const d=new bn;d.setAttribute("position",new bt([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute("uv",new bt([0,2,0,0,2,0],2));const f=new hg({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new S(d,f),h=new wp(-1,1,1,-1,0,1);let g=null,v=null,m=!1,p,y=null,x=[],w=!1,A=performance.now();this.setSize=function(b,_){r.setSize(b,_),o!==null&&o.setSize(b,_),l!==null&&l.setSize(b,_);for(let M=0;M<x.length;M++){const C=x[M];C.setSize&&C.setSize(b,_)}},this.setEffects=function(b){x=b,w=x.length>0&&x[0].isRenderPass===!0;const _=r.width,M=r.height;x.length>0&&o===null&&(o=new Mi(_,M,{type:Ri,depthBuffer:!1,stencilBuffer:!1}),l=new Mi(_,M,{type:Ri,depthBuffer:!1,stencilBuffer:!1}));const C=s===!0&&x.some(R=>R.needsDepthTexture===!0);C!==(r.depthTexture!==null)&&(C===!0&&c===null&&(c=new Ca(_,M),a===!0&&(c.format=Gi,c.type=Ra)),r.dispose(),r.depthTexture=C?c:null,r.resolveDepthBuffer=C,r.storeMultisampledDepthBuffer=C);for(let R=0;R<x.length;R++){const L=x[R];L.setSize&&L.setSize(_,M),C&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(c)}},this.begin=function(b,_){if(m||b.toneMapping===Yi&&x.length===0)return!1;if(y=_,_!==null){const M=_.width,C=_.height;(r.width!==M||r.height!==C)&&this.setSize(M,C)}return w===!1&&b.setRenderTarget(r),p=b.toneMapping,b.toneMapping=Yi,!0},this.hasRenderPass=function(){return w},this.end=function(b){b.toneMapping=p,m=!0;const _=performance.now(),M=(_-A)/1e3;A=_;let C=r,R=o;for(let L=0;L<x.length;L++){const U=x[L];U.enabled!==!1&&(U.render(b,R,C,M),U.needsSwap!==!1&&(C=R,R=R===o?l:o))}if(g!==b.outputColorSpace||v!==b.toneMapping){g=b.outputColorSpace,v=b.toneMapping,f.defines={},gt.getTransfer(g)===Tt&&(f.defines.SRGB_TRANSFER="");const L=Ty[v];L&&(f.defines[L]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=C.texture,b.setRenderTarget(y),b.render(u,h),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){r.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),d.dispose(),f.dispose()}}const Ap=new fn,Rp=new Ca(1,1),Cp=new hp(1),Pp=new sp,Ip=new C0,kp=new fp,xf=[],wf=[],Sf=new Float32Array(16),bf=new Float32Array(9),Mf=new Float32Array(4);function $a(n,e,t){const i=n[0];if(i<=0||i>0)return n;const s=e*t;let a=xf[s];if(a===void 0&&(a=new Float32Array(s),xf[s]=a),e!==0){i.toArray(a,0);for(let r=1,o=0;r!==e;++r)o+=t,n[r].toArray(a,o)}return a}function an(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function rn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function cl(n,e){let t=wf[e];t===void 0&&(t=new Int32Array(e),wf[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Ry(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Cy(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(an(t,e))return;n.uniform2fv(this.addr,e),rn(t,e)}}function Py(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(an(t,e))return;n.uniform3fv(this.addr,e),rn(t,e)}}function Iy(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(an(t,e))return;n.uniform4fv(this.addr,e),rn(t,e)}}function ky(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(an(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),rn(t,e)}else{if(an(t,i))return;Mf.set(i),n.uniformMatrix2fv(this.addr,!1,Mf),rn(t,i)}}function Ly(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(an(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),rn(t,e)}else{if(an(t,i))return;bf.set(i),n.uniformMatrix3fv(this.addr,!1,bf),rn(t,i)}}function Ny(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(an(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),rn(t,e)}else{if(an(t,i))return;Sf.set(i),n.uniformMatrix4fv(this.addr,!1,Sf),rn(t,i)}}function Dy(n,e){const t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Uy(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(an(t,e))return;n.uniform2iv(this.addr,e),rn(t,e)}}function Oy(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(an(t,e))return;n.uniform3iv(this.addr,e),rn(t,e)}}function Fy(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(an(t,e))return;n.uniform4iv(this.addr,e),rn(t,e)}}function By(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function zy(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(an(t,e))return;n.uniform2uiv(this.addr,e),rn(t,e)}}function Hy(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(an(t,e))return;n.uniform3uiv(this.addr,e),rn(t,e)}}function Gy(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(an(t,e))return;n.uniform4uiv(this.addr,e),rn(t,e)}}function dl(n){return n.version===0&&(n.compareFunction=Qh,n.needsUpdate=!0),n}function Vy(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let a;this.type===n.SAMPLER_2D_SHADOW?a=dl(Rp):a=Ap,t.setTexture2D(e||a,s)}function Wy(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Ip,s)}function $y(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let a;this.type===n.SAMPLER_CUBE_SHADOW?a=dl(Cp):a=kp,t.setTextureCube(e||a,s)}function Zy(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Pp,s)}function Xy(n){switch(n){case 5126:return Ry;case 35664:return Cy;case 35665:return Py;case 35666:return Iy;case 35674:return ky;case 35675:return Ly;case 35676:return Ny;case 5124:case 35670:return Dy;case 35667:case 35671:return Uy;case 35668:case 35672:return Oy;case 35669:case 35673:return Fy;case 5125:return By;case 36294:return zy;case 36295:return Hy;case 36296:return Gy;case 35678:case 36198:case 36298:case 36306:case 35682:return Vy;case 35679:case 36299:case 36307:return Wy;case 35680:case 36300:case 36308:case 36293:return $y;case 36289:case 36303:case 36311:case 36292:return Zy}}function qy(n,e){n.uniform1fv(this.addr,e)}function Yy(n,e){const t=$a(e,this.size,2);n.uniform2fv(this.addr,t)}function Ky(n,e){const t=$a(e,this.size,3);n.uniform3fv(this.addr,t)}function Jy(n,e){const t=$a(e,this.size,4);n.uniform4fv(this.addr,t)}function jy(n,e){const t=$a(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Qy(n,e){const t=$a(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function e1(n,e){const t=$a(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function t1(n,e){n.uniform1iv(this.addr,e)}function n1(n,e){n.uniform2iv(this.addr,e)}function i1(n,e){n.uniform3iv(this.addr,e)}function s1(n,e){n.uniform4iv(this.addr,e)}function a1(n,e){n.uniform1uiv(this.addr,e)}function r1(n,e){n.uniform2uiv(this.addr,e)}function o1(n,e){n.uniform3uiv(this.addr,e)}function l1(n,e){n.uniform4uiv(this.addr,e)}function c1(n,e,t){const i=this.cache,s=e.length,a=cl(t,s);an(i,a)||(n.uniform1iv(this.addr,a),rn(i,a));let r;this.type===n.SAMPLER_2D_SHADOW?r=dl(Rp):r=Ap;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||r,a[o])}function d1(n,e,t){const i=this.cache,s=e.length,a=cl(t,s);an(i,a)||(n.uniform1iv(this.addr,a),rn(i,a));for(let r=0;r!==s;++r)t.setTexture3D(e[r]||Ip,a[r])}function u1(n,e,t){const i=this.cache,s=e.length,a=cl(t,s);an(i,a)||(n.uniform1iv(this.addr,a),rn(i,a));let r;this.type===n.SAMPLER_CUBE_SHADOW?r=dl(Cp):r=kp;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||r,a[o])}function f1(n,e,t){const i=this.cache,s=e.length,a=cl(t,s);an(i,a)||(n.uniform1iv(this.addr,a),rn(i,a));for(let r=0;r!==s;++r)t.setTexture2DArray(e[r]||Pp,a[r])}function h1(n){switch(n){case 5126:return qy;case 35664:return Yy;case 35665:return Ky;case 35666:return Jy;case 35674:return jy;case 35675:return Qy;case 35676:return e1;case 5124:case 35670:return t1;case 35667:case 35671:return n1;case 35668:case 35672:return i1;case 35669:case 35673:return s1;case 5125:return a1;case 36294:return r1;case 36295:return o1;case 36296:return l1;case 35678:case 36198:case 36298:case 36306:case 35682:return c1;case 35679:case 36299:case 36307:return d1;case 35680:case 36300:case 36308:case 36293:return u1;case 36289:case 36303:case 36311:case 36292:return f1}}class p1{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Xy(t.type)}}class m1{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=h1(t.type)}}class g1{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const s=this.seq;for(let a=0,r=s.length;a!==r;++a){const o=s[a];o.setValue(e,t[o.id],i)}}}const Ql=/(\w+)(\])?(\[|\.)?/g;function Ef(n,e){n.seq.push(e),n.map[e.id]=e}function _1(n,e,t){const i=n.name,s=i.length;for(Ql.lastIndex=0;;){const a=Ql.exec(i),r=Ql.lastIndex;let o=a[1];const l=a[2]==="]",c=a[3];if(l&&(o=o|0),c===void 0||c==="["&&r+2===s){Ef(t,c===void 0?new p1(o,n,e):new m1(o,n,e));break}else{let f=t.map[o];f===void 0&&(f=new g1(o),Ef(t,f)),t=f}}}class Ao{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const o=e.getActiveUniform(t,r),l=e.getUniformLocation(t,o.name);_1(o,l,this)}const s=[],a=[];for(const r of this.seq)r.type===e.SAMPLER_2D_SHADOW||r.type===e.SAMPLER_CUBE_SHADOW||r.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(r):a.push(r);s.length>0&&(this.seq=s.concat(a))}setValue(e,t,i,s){const a=this.map[t];a!==void 0&&a.setValue(e,i,s)}setOptional(e,t,i){const s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let a=0,r=t.length;a!==r;++a){const o=t[a],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){const i=[];for(let s=0,a=e.length;s!==a;++s){const r=e[s];r.id in t&&i.push(r)}return i}}function Tf(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const v1=37297;let y1=0;function x1(n,e){const t=n.split(`
`),i=[],s=Math.max(e-6,0),a=Math.min(e+6,t.length);for(let r=s;r<a;r++){const o=r+1;i.push(`${o===e?">":" "} ${o}: ${t[r]}`)}return i.join(`
`)}const Af=new it;function w1(n){gt._getMatrix(Af,gt.workingColorSpace,n);const e=`mat3( ${Af.elements.map(t=>t.toFixed(4))} )`;switch(gt.getTransfer(n)){case zo:return[e,"LinearTransferOETF"];case Tt:return[e,"sRGBTransferOETF"];default:return et("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Rf(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),a=(n.getShaderInfoLog(e)||"").trim();if(i&&a==="")return"";const r=/ERROR: 0:(\d+)/.exec(a);if(r){const o=parseInt(r[1]);return t.toUpperCase()+`

`+a+`

`+x1(n.getShaderSource(e),o)}else return a}function S1(n,e){const t=w1(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const b1={[Oh]:"Linear",[Fh]:"Reinhard",[Bh]:"Cineon",[kd]:"ACESFilmic",[Hh]:"AgX",[Gh]:"Neutral",[zh]:"Custom"};function M1(n,e){const t=b1[e];return t===void 0?(et("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const ho=new F;function E1(){gt.getLuminanceCoefficients(ho);const n=ho.x.toFixed(4),e=ho.y.toFixed(4),t=ho.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function T1(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(sr).join(`
`)}function A1(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function R1(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const a=n.getActiveAttrib(e,s),r=a.name;let o=1;a.type===n.FLOAT_MAT2&&(o=2),a.type===n.FLOAT_MAT3&&(o=3),a.type===n.FLOAT_MAT4&&(o=4),t[r]={type:a.type,location:n.getAttribLocation(e,r),locationSize:o}}return t}function sr(n){return n!==""}function Cf(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Pf(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const C1=/^[ \t]*#include +<([\w\d./]+)>/gm;function td(n){return n.replace(C1,P1)}function P1(n,e){const t=ot[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return td(t)}const I1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function If(n){return n.replace(I1,k1)}function k1(n,e,t,i){let s="";for(let a=parseInt(e);a<parseInt(t);a++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return s}function kf(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}const L1={[cr]:"SHADOWMAP_TYPE_PCF",[ir]:"SHADOWMAP_TYPE_VSM"};function N1(n){return L1[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const D1={[Gs]:"ENVMAP_MODE_REFRACTION"};function U1(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":D1[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const O1={[Uh]:"ENVMAP_BLENDING_MULTIPLY",[l0]:"ENVMAP_BLENDING_MIX",[c0]:"ENVMAP_BLENDING_ADD"};function F1(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":O1[n.combine]||"ENVMAP_BLENDING_NONE"}function B1(n,e,t,i){const s=n.getContext(),a=t.defines;let r=t.vertexShader,o=t.fragmentShader;const l=N1(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",d=U1(t),f=F1(t),u=T1(t),h=A1(a),g=s.createProgram();let v,m,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h].filter(sr).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h].filter(sr).join(`
`),m.length>0&&(m+=`
`)):(v=[kf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(sr).join(`
`),m=[kf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+d:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Yi?"#define TONE_MAPPING":"",t.toneMapping!==Yi?ot.tonemapping_pars_fragment:"",t.toneMapping!==Yi?M1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ot.colorspace_pars_fragment,S1("linearToOutputTexel",t.outputColorSpace),E1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(sr).join(`
`)),r=td(r),r=Cf(r,t),r=Pf(r,t),o=td(o),o=Cf(o,t),o=Pf(o,t),r=If(r),o=If(o),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,v=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",t.glslVersion===Du?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Du?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const y=p+v+r,x=p+m+o,w=Tf(s,s.VERTEX_SHADER,y),A=Tf(s,s.FRAGMENT_SHADER,x);s.attachShader(g,w),s.attachShader(g,A),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function b(R){if(n.debug.checkShaderErrors){const L=s.getProgramInfoLog(g)||"",U=s.getShaderInfoLog(w)||"",P=s.getShaderInfoLog(A)||"",N=L.trim(),V=U.trim(),G=P.trim();let D=!0,X=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(D=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,w,A);else{const W=Rf(s,w,"vertex"),j=Rf(s,A,"fragment");yt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+N+`
`+W+`
`+j)}else N!==""?et("WebGLProgram: Program Info Log:",N):(V===""||G==="")&&(X=!1);X&&(R.diagnostics={runnable:D,programLog:N,vertexShader:{log:V,prefix:v},fragmentShader:{log:G,prefix:m}})}s.deleteShader(w),s.deleteShader(A),_=new Ao(s,g),M=R1(s,g)}let _;this.getUniforms=function(){return _===void 0&&b(this),_};let M;this.getAttributes=function(){return M===void 0&&b(this),M};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(g,v1)),C},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=y1++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=w,this.fragmentShader=A,this}let z1=0;class H1{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){const s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new G1(e),t.set(e,i)),i}}class G1{constructor(e){this.id=z1++,this.code=e,this.usedTimes=0}}function V1(n){return n===Vs||n===Oo||n===Fo}function W1(n,e,t,i,s,a){const r=new zd,o=new H1,l=new Set,c=[],d=new Map,f=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function h(_){return l.add(_),_===0?"uv":`uv${_}`}function g(_,M,C,R,L,U){const P=R.fog,N=L.geometry,V=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?R.environment:null,G=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,D=e.get(_.envMap||V,G),X=u[_.type];let W=i.precision;_.precision!==null&&(W=i.getMaxPrecision(_.precision),W!==_.precision&&et("WebGLProgram.getParameters:",_.precision,"not supported, using",W,"instead."));const j=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,le=j!==void 0?j.length:0;let ve=0;N.morphAttributes.position!==void 0&&(ve=1),N.morphAttributes.normal!==void 0&&(ve=2),N.morphAttributes.color!==void 0&&(ve=3);let tt,ee,_e,Me;if(X){const ye=xi[X];tt=ye.vertexShader,ee=ye.fragmentShader}else{tt=_.vertexShader,ee=_.fragmentShader;const ye=o.getVertexShaderStage(_),rt=o.getFragmentShaderStage(_);o.update(_,ye,rt),_e=ye.id,Me=rt.id}const Oe=n.getRenderTarget(),pe=n.state.buffers.depth.getReversed(),qe=L.isInstancedMesh===!0,Bt=L.isBatchedMesh===!0,Fe=!!_.map,_t=!!_.matcap,Rt=!!D,at=Rt&&D.isPMREMTexture===!0,qt=!!_.aoMap,Pt=!!_.lightMap,mn=!!_.bumpMap&&_.wireframe===!1,It=!!_.normalMap,on=!!_.displacementMap,Vt=!!_.emissiveMap,Mn=!!_.metalnessMap,Un=!!_.roughnessMap,ln=_.anisotropy>0,z=_.clearcoat>0,gn=_.diffuseRoughness>0,Ct=_.dispersion>0,kt=_.retroreflectivity>0,me=_.iridescence>0,Et=_.sheen>0,Xe=_.transmission>0,Ye=ln&&!!_.anisotropyMap,k=z&&!!_.clearcoatMap,E=z&&!!_.clearcoatNormalMap,Z=z&&!!_.clearcoatRoughnessMap,ce=gn&&!!_.diffuseRoughnessMap,ie=me&&!!_.iridescenceMap,fe=me&&!!_.iridescenceThicknessMap,ge=Et&&!!_.sheenColorMap,te=Et&&!!_.sheenRoughnessMap,ne=!!_.specularMap,O=!!_.specularColorMap,Y=!!_.specularIntensityMap,I=Xe&&!!_.transmissionMap,H=Xe&&!!_.thicknessMap,J=!!_.gradientMap,re=!!_.alphaMap,oe=_.alphaTest>0,he=!!_.alphaHash,ke=!!_.extensions;let se=Yi;_.toneMapped&&(Oe===null||Oe.isXRRenderTarget===!0)&&(se=n.toneMapping);const Qe=at?D.isCompressedCubeTexture?D.image[0].mipmaps:D.mipmaps:null,Ce={shaderID:X,shaderType:_.type,shaderName:_.name,vertexShader:tt,fragmentShader:ee,defines:_.defines,customVertexShaderID:_e,customFragmentShaderID:Me,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:W,batching:Bt,batchingColor:Bt&&L._colorsTexture!==null,instancing:qe,instancingColor:qe&&L.instanceColor!==null,instancingMorph:qe&&L.morphTexture!==null,outputColorSpace:Oe===null?n.outputColorSpace:Oe.isXRRenderTarget===!0?Oe.texture.colorSpace:gt.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Fe,matcap:_t,envMap:Rt,envMapMode:Rt&&D.mapping,envMapPMREM:at,envMapMaxLod:at?Qe.length-1:null,envMapSize:at?Qe[0].width:null,aoMap:qt,lightMap:Pt,bumpMap:mn,normalMap:It,displacementMap:on,emissiveMap:Vt,normalMapObjectSpace:It&&_.normalMapType===f0,normalMapTangentSpace:It&&_.normalMapType===Jc,packedNormalMap:It&&_.normalMapType===Jc&&V1(_.normalMap.format),metalnessMap:Mn,roughnessMap:Un,anisotropy:ln,anisotropyMap:Ye,clearcoat:z,clearcoatMap:k,clearcoatNormalMap:E,clearcoatRoughnessMap:Z,diffuseRoughness:gn,diffuseRoughnessMap:ce,dispersion:Ct,retroreflection:kt,iridescence:me,iridescenceMap:ie,iridescenceThicknessMap:fe,sheen:Et,sheenColorMap:ge,sheenRoughnessMap:te,specularMap:ne,specularColorMap:O,specularIntensityMap:Y,transmission:Xe,transmissionMap:I,thicknessMap:H,gradientMap:J,opaque:_.transparent===!1&&_.blending===dr&&_.alphaToCoverage===!1,alphaMap:re,alphaTest:oe,alphaHash:he,combine:_.combine,mapUv:Fe&&h(_.map.channel),aoMapUv:qt&&h(_.aoMap.channel),lightMapUv:Pt&&h(_.lightMap.channel),bumpMapUv:mn&&h(_.bumpMap.channel),normalMapUv:It&&h(_.normalMap.channel),displacementMapUv:on&&h(_.displacementMap.channel),emissiveMapUv:Vt&&h(_.emissiveMap.channel),metalnessMapUv:Mn&&h(_.metalnessMap.channel),roughnessMapUv:Un&&h(_.roughnessMap.channel),anisotropyMapUv:Ye&&h(_.anisotropyMap.channel),clearcoatMapUv:k&&h(_.clearcoatMap.channel),clearcoatNormalMapUv:E&&h(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Z&&h(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ce&&h(_.diffuseRoughnessMap.channel),iridescenceMapUv:ie&&h(_.iridescenceMap.channel),iridescenceThicknessMapUv:fe&&h(_.iridescenceThicknessMap.channel),sheenColorMapUv:ge&&h(_.sheenColorMap.channel),sheenRoughnessMapUv:te&&h(_.sheenRoughnessMap.channel),specularMapUv:ne&&h(_.specularMap.channel),specularColorMapUv:O&&h(_.specularColorMap.channel),specularIntensityMapUv:Y&&h(_.specularIntensityMap.channel),transmissionMapUv:I&&h(_.transmissionMap.channel),thicknessMapUv:H&&h(_.thicknessMap.channel),alphaMapUv:re&&h(_.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(It||ln),vertexNormals:!!N.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!N.attributes.uv&&(Fe||re),fog:!!P,useFog:_.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||N.attributes.normal===void 0&&It===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:pe,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:le,morphTextureStride:ve,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:U.filter(ye=>ye.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&C.length>0,shadowMapType:n.shadowMap.type,toneMapping:se,decodeVideoTexture:Fe&&_.map.isVideoTexture===!0&&gt.getTransfer(_.map.colorSpace)===Tt,decodeVideoTextureEmissive:Vt&&_.emissiveMap.isVideoTexture===!0&&gt.getTransfer(_.emissiveMap.colorSpace)===Tt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Kt,flipSided:_.side===Bn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:ke&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ke&&_.extensions.multiDraw===!0||Bt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Ce.vertexUv1s=l.has(1),Ce.vertexUv2s=l.has(2),Ce.vertexUv3s=l.has(3),l.clear(),Ce}function v(_){const M=[];if(_.shaderID?M.push(_.shaderID):(M.push(_.customVertexShaderID),M.push(_.customFragmentShaderID)),_.defines!==void 0)for(const C in _.defines)M.push(C),M.push(_.defines[C]);return _.isRawShaderMaterial===!1&&(m(M,_),p(M,_)),M.push(_.customProgramCacheKey),M.join()}function m(_,M){_.push(M.precision),_.push(M.outputColorSpace),_.push(M.envMapMode),_.push(M.envMapPMREM),_.push(M.envMapMaxLod),_.push(M.envMapSize),_.push(M.mapUv),_.push(M.alphaMapUv),_.push(M.lightMapUv),_.push(M.aoMapUv),_.push(M.bumpMapUv),_.push(M.normalMapUv),_.push(M.displacementMapUv),_.push(M.emissiveMapUv),_.push(M.metalnessMapUv),_.push(M.roughnessMapUv),_.push(M.anisotropyMapUv),_.push(M.clearcoatMapUv),_.push(M.clearcoatNormalMapUv),_.push(M.clearcoatRoughnessMapUv),_.push(M.diffuseRoughnessMapUv),_.push(M.iridescenceMapUv),_.push(M.iridescenceThicknessMapUv),_.push(M.sheenColorMapUv),_.push(M.sheenRoughnessMapUv),_.push(M.specularMapUv),_.push(M.specularColorMapUv),_.push(M.specularIntensityMapUv),_.push(M.transmissionMapUv),_.push(M.thicknessMapUv),_.push(M.combine),_.push(M.fogExp2),_.push(M.sizeAttenuation),_.push(M.morphTargetsCount),_.push(M.numSunLights),_.push(M.numDirLights),_.push(M.numPointLights),_.push(M.numSpotLights),_.push(M.numSpotLightMaps),_.push(M.numHemiLights),_.push(M.numRectAreaLights),_.push(M.numSunLightShadows),_.push(M.numDirLightShadows),_.push(M.numPointLightShadows),_.push(M.numSpotLightShadows),_.push(M.numSpotLightShadowsWithMaps),_.push(M.numLightProbeGrids),_.push(M.shadowMapType),_.push(M.toneMapping),_.push(M.numClippingPlanes),_.push(M.numClipIntersection),_.push(M.depthPacking)}function p(_,M){r.disableAll(),M.instancing&&r.enable(0),M.instancingColor&&r.enable(1),M.instancingMorph&&r.enable(2),M.matcap&&r.enable(3),M.envMap&&r.enable(4),M.normalMapObjectSpace&&r.enable(5),M.normalMapTangentSpace&&r.enable(6),M.clearcoat&&r.enable(7),M.iridescence&&r.enable(8),M.alphaTest&&r.enable(9),M.vertexColors&&r.enable(10),M.vertexAlphas&&r.enable(11),M.vertexUv1s&&r.enable(12),M.vertexUv2s&&r.enable(13),M.vertexUv3s&&r.enable(14),M.vertexTangents&&r.enable(15),M.anisotropy&&r.enable(16),M.alphaHash&&r.enable(17),M.batching&&r.enable(18),M.dispersion&&r.enable(19),M.retroreflection&&r.enable(24),M.diffuseRoughness&&r.enable(25),M.batchingColor&&r.enable(20),M.gradientMap&&r.enable(21),M.packedNormalMap&&r.enable(22),M.vertexNormals&&r.enable(23),_.push(r.mask),r.disableAll(),M.fog&&r.enable(0),M.useFog&&r.enable(1),M.flatShading&&r.enable(2),M.logarithmicDepthBuffer&&r.enable(3),M.reversedDepthBuffer&&r.enable(4),M.skinning&&r.enable(5),M.morphTargets&&r.enable(6),M.morphNormals&&r.enable(7),M.morphColors&&r.enable(8),M.premultipliedAlpha&&r.enable(9),M.shadowMapEnabled&&r.enable(10),M.doubleSided&&r.enable(11),M.flipSided&&r.enable(12),M.useDepthPacking&&r.enable(13),M.dithering&&r.enable(14),M.transmission&&r.enable(15),M.sheen&&r.enable(16),M.opaque&&r.enable(17),M.pointsUvs&&r.enable(18),M.decodeVideoTexture&&r.enable(19),M.decodeVideoTextureEmissive&&r.enable(20),M.alphaToCoverage&&r.enable(21),M.numLightProbeGrids>0&&r.enable(22),M.hasPositionAttribute&&r.enable(23),_.push(r.mask)}function y(_){const M=u[_.type];let C;if(M){const R=xi[M];C=dg.clone(R.uniforms)}else C=_.uniforms;return C}function x(_,M){let C=d.get(M);return C!==void 0?++C.usedTimes:(C=new B1(n,M,_,s),c.push(C),d.set(M,C)),C}function w(_){if(--_.usedTimes===0){const M=c.indexOf(_);c[M]=c[c.length-1],c.pop(),d.delete(_.cacheKey),_.destroy()}}function A(_){o.remove(_)}function b(){o.dispose()}return{getParameters:g,getProgramCacheKey:v,getUniforms:y,acquireProgram:x,releaseProgram:w,releaseShaderCache:A,programs:c,dispose:b}}function $1(){let n=new WeakMap;function e(r){return n.has(r)}function t(r){let o=n.get(r);return o===void 0&&(o={},n.set(r,o)),o}function i(r){n.delete(r)}function s(r,o,l){n.get(r)[o]=l}function a(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:a}}function Z1(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Lf(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Nf(){const n=[];let e=0;const t=[],i=[],s=[];function a(){e=0,t.length=0,i.length=0,s.length=0}function r(u){let h=0;return u.isInstancedMesh&&(h+=2),u.isSkinnedMesh&&(h+=1),h}function o(u,h,g,v,m,p){let y=n[e];return y===void 0?(y={id:u.id,object:u,geometry:h,material:g,materialVariant:r(u),groupOrder:v,renderOrder:u.renderOrder,z:m,group:p},n[e]=y):(y.id=u.id,y.object=u,y.geometry=h,y.material=g,y.materialVariant=r(u),y.groupOrder=v,y.renderOrder=u.renderOrder,y.z=m,y.group=p),e++,y}function l(u,h,g,v,m,p,y){y.reversedDepth===!0&&(m=-m);const x=o(u,h,g,v,m,p);g.transmission>0?i.push(x):g.transparent===!0?s.push(x):t.push(x)}function c(u,h,g,v,m,p){const y=o(u,h,g,v,m,p);g.transmission>0?i.unshift(y):g.transparent===!0?s.unshift(y):t.unshift(y)}function d(u,h){t.length>1&&t.sort(u||Z1),i.length>1&&i.sort(h||Lf),s.length>1&&s.sort(h||Lf)}function f(){for(let u=e,h=n.length;u<h;u++){const g=n[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:i,transparent:s,init:a,push:l,unshift:c,finish:f,sort:d}}function X1(){let n=new WeakMap;function e(i,s){const a=n.get(i);let r;return a===void 0?(r=new Nf,n.set(i,[r])):s>=a.length?(r=new Nf,a.push(r)):r=a[s],r}function t(){n=new WeakMap}return{get:e,dispose:t}}function q1(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new F,color:new nt};break;case"SpotLight":t={position:new F,direction:new F,color:new nt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new nt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new nt,groundColor:new nt};break;case"RectAreaLight":t={color:new nt,position:new F,halfWidth:new F,halfHeight:new F};break}return n[e.id]=t,t}}}function Y1(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let K1=0;function J1(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function j1(n){const e=new q1,t=Y1(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new F,a=new Ut,r=new Ut;function o(c){let d=0,f=0,u=0,h=0,g=0,v=0,m=0,p=0,y=0,x=0,w=0,A=0,b=0,_=0,M=0,C=0;c.sort(J1);for(let L=0,U=c.length;L<U;L++){const P=c[L],N=P.color,V=P.intensity,G=P.distance;let D=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===Vs?D=P.shadow.map.texture:D=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)d+=N.r*V,f+=N.g*V,u+=N.b*V;else if(P.isSunLight){const X=e.get(P);if(X.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const W=P.shadow,j=t.get(P);j.shadowIntensity=W.intensity,j.shadowBias=W.bias,j.shadowNormalBias=W.normalBias,j.shadowRadius=W.radius,j.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),i.sunShadow[g]=j,i.sunShadowMap[g]=D;const le=W.getViewportCount();for(let ve=0;ve<le;ve++)i.sunShadowMatrix[v+ve]=W.getMatrix(ve),i.sunShadowCascade[v+ve]=W._cascadeData[ve];v+=le,g++}i.sun[h]=X,h++}else if(P.isDirectionalLight){const X=e.get(P);if(X.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const W=P.shadow,j=t.get(P);j.shadowIntensity=W.intensity,j.shadowBias=W.bias,j.shadowNormalBias=W.normalBias,j.shadowRadius=W.radius,j.shadowMapSize=W.mapSize,i.directionalShadow[m]=j,i.directionalShadowMap[m]=D,i.directionalShadowMatrix[m]=P.shadow.matrix,A++}i.directional[m]=X,m++}else if(P.isSpotLight){const X=e.get(P);X.position.setFromMatrixPosition(P.matrixWorld),X.color.copy(N).multiplyScalar(V),X.distance=G,X.coneCos=Math.cos(P.angle),X.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),X.decay=P.decay,i.spot[y]=X;const W=P.shadow;if(P.map&&(i.spotLightMap[M]=P.map,M++,W.updateMatrices(P),P.castShadow&&C++),i.spotLightMatrix[y]=W.matrix,P.castShadow){const j=t.get(P);j.shadowIntensity=W.intensity,j.shadowBias=W.bias,j.shadowNormalBias=W.normalBias,j.shadowRadius=W.radius,j.shadowMapSize=W.mapSize,i.spotShadow[y]=j,i.spotShadowMap[y]=D,_++}y++}else if(P.isRectAreaLight){const X=e.get(P);X.color.copy(N).multiplyScalar(V),X.halfWidth.set(P.width*.5,0,0),X.halfHeight.set(0,P.height*.5,0),i.rectArea[x]=X,x++}else if(P.isPointLight){const X=e.get(P);if(X.color.copy(P.color).multiplyScalar(P.intensity),X.distance=P.distance,X.decay=P.decay,P.castShadow){const W=P.shadow,j=t.get(P);j.shadowIntensity=W.intensity,j.shadowBias=W.bias,j.shadowNormalBias=W.normalBias,j.shadowRadius=W.radius,j.shadowMapSize=W.mapSize,j.shadowCameraNear=W.camera.near,j.shadowCameraFar=W.camera.far,i.pointShadow[p]=j,i.pointShadowMap[p]=D,i.pointShadowMatrix[p]=P.shadow.matrix,b++}i.point[p]=X,p++}else if(P.isHemisphereLight){const X=e.get(P);X.skyColor.copy(P.color).multiplyScalar(V),X.groundColor.copy(P.groundColor).multiplyScalar(V),i.hemi[w]=X,w++}}x>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Se.LTC_FLOAT_1,i.rectAreaLTC2=Se.LTC_FLOAT_2):(i.rectAreaLTC1=Se.LTC_HALF_1,i.rectAreaLTC2=Se.LTC_HALF_2)),i.ambient[0]=d,i.ambient[1]=f,i.ambient[2]=u;const R=i.hash;(R.sunLength!==h||R.directionalLength!==m||R.pointLength!==p||R.spotLength!==y||R.rectAreaLength!==x||R.hemiLength!==w||R.numSunShadows!==g||R.numDirectionalShadows!==A||R.numPointShadows!==b||R.numSpotShadows!==_||R.numSpotMaps!==M)&&(i.sun.length=h,i.directional.length=m,i.spot.length=y,i.rectArea.length=x,i.point.length=p,i.hemi.length=w,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=v,i.sunShadowCascade.length=v,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.directionalShadowMatrix.length=A,i.pointShadow.length=b,i.pointShadowMap.length=b,i.pointShadowMatrix.length=b,i.spotShadow.length=_,i.spotShadowMap.length=_,i.spotLightMatrix.length=_+M-C,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=C,R.sunLength=h,R.directionalLength=m,R.pointLength=p,R.spotLength=y,R.rectAreaLength=x,R.hemiLength=w,R.numSunShadows=g,R.numDirectionalShadows=A,R.numPointShadows=b,R.numSpotShadows=_,R.numSpotMaps=M,i.version=K1++)}function l(c,d){let f=0,u=0,h=0,g=0,v=0,m=0;const p=d.matrixWorldInverse;for(let y=0,x=c.length;y<x;y++){const w=c[y];if(w.isSunLight){const A=i.sun[f];A.direction.setFromMatrixPosition(w.matrixWorld),A.direction.transformDirection(p),f++}else if(w.isDirectionalLight){const A=i.directional[u];A.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(p),u++}else if(w.isSpotLight){const A=i.spot[g];A.position.setFromMatrixPosition(w.matrixWorld),A.position.applyMatrix4(p),A.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(p),g++}else if(w.isRectAreaLight){const A=i.rectArea[v];A.position.setFromMatrixPosition(w.matrixWorld),A.position.applyMatrix4(p),r.identity(),a.copy(w.matrixWorld),a.premultiply(p),r.extractRotation(a),A.halfWidth.set(w.width*.5,0,0),A.halfHeight.set(0,w.height*.5,0),A.halfWidth.applyMatrix4(r),A.halfHeight.applyMatrix4(r),v++}else if(w.isPointLight){const A=i.point[h];A.position.setFromMatrixPosition(w.matrixWorld),A.position.applyMatrix4(p),h++}else if(w.isHemisphereLight){const A=i.hemi[m];A.direction.setFromMatrixPosition(w.matrixWorld),A.direction.transformDirection(p),m++}}}return{setup:o,setupView:l,state:i}}function Df(n){const e=new j1(n),t=[],i=[],s=[];function a(f){d.camera=f,t.length=0,i.length=0,s.length=0}function r(f){f.isLightProbeGrid?s.push(f):t.push(f)}function o(f){i.push(f)}function l(){e.setup(t),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){e.setupView(t,f)}const d={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:d,setupLights:l,setupLightsView:c,pushLight:r,pushShadow:o}}function Q1(n){let e=new WeakMap;function t(s,a=0){const r=e.get(s);let o;return r===void 0?(o=new Df(n),e.set(s,[o])):a>=r.length?(o=new Df(n),r.push(o)):o=r[a],o}function i(){e=new WeakMap}return{get:t,dispose:i}}const ex=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,tx=`uniform sampler2D shadow_pass;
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
}`,nx=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],ix=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],Uf=new Ut,tr=new F,ec=new F;function sx(n,e,t){let i=new wr;const s=new Re,a=new Re,r=new zt,o=new pg,l=new mg,c={},d=t.maxTextureSize,f={[Hs]:Bn,[Bn]:Hs,[Kt]:Kt},u=new Ws({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Re},radius:{value:4}},vertexShader:ex,fragmentShader:tx}),h=u.clone();h.defines.HORIZONTAL_PASS=1;const g=new bn;g.setAttribute("position",new xs(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new S(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=cr;let p=this.type;this.render=function(b,_,M){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;this.type===Vm&&(et("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=cr);const C=n.getRenderTarget(),R=n.getActiveCubeFace(),L=n.getActiveMipmapLevel(),U=n.state;U.setBlending(wa),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);const P=p!==this.type;P&&_.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(V=>V.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,V=b.length;N<V;N++){const G=b[N],D=G.shadow;if(D===void 0){et("WebGLShadowMap:",G,"has no shadow.");continue}if(D.autoUpdate===!1&&D.needsUpdate===!1)continue;s.copy(D.mapSize);const X=D.getFrameExtents();s.multiply(X),a.copy(D.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(a.x=Math.floor(d/X.x),s.x=a.x*X.x,D.mapSize.x=a.x),s.y>d&&(a.y=Math.floor(d/X.y),s.y=a.y*X.y,D.mapSize.y=a.y));const W=n.state.buffers.depth.getReversed();if(D.camera._reversedDepth=W,D.map===null||P===!0){if(D.map!==null&&(D.map.depthTexture!==null&&(D.map.depthTexture.dispose(),D.map.depthTexture=null),D.map.dispose()),this.type===ir){if(G.isPointLight){et("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}D.map=new Mi(s.x,s.y,{format:Vs,type:Ri,minFilter:On,magFilter:On,generateMipmaps:!1}),D.map.texture.name=G.name+".shadowMap",D.map.depthTexture=new Ca(s.x,s.y,ui),D.map.depthTexture.name=G.name+".shadowMapDepth",D.map.depthTexture.format=ts,D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=Zt,D.map.depthTexture.magFilter=Zt}else G.isPointLight?(D.map=new Yd(s.x),D.map.depthTexture=new hp(s.x,Ai)):(D.map=new Mi(s.x,s.y),D.map.depthTexture=new Ca(s.x,s.y,Ai)),D.map.depthTexture.name=G.name+".shadowMap",D.map.depthTexture.format=ts,this.type===cr?(D.map.depthTexture.compareFunction=W?jh:Jh,D.map.depthTexture.minFilter=On,D.map.depthTexture.magFilter=On):(D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=Zt,D.map.depthTexture.magFilter=Zt);D.camera.updateProjectionMatrix()}D.map.isWebGLCubeRenderTarget!==!0&&(D.map.width!==s.x||D.map.height!==s.y)&&D.map.setSize(s.x,s.y);const j=D.map.isWebGLCubeRenderTarget?6:D.getViewportCount();G.isPointLight!==!0&&D.updateMatrices(G,M);const le=(D.camera.layers.mask&4294967294)!==0?D.camera.layers:M.layers;for(let ve=0;ve<j;ve++){const tt=D.getCamera(ve);if(G.isPointLight){const ee=D.camera,_e=D.matrix,Me=G.distance||ee.far;Me!==ee.far&&(ee.far=Me,ee.updateProjectionMatrix()),tr.setFromMatrixPosition(G.matrixWorld),ee.position.copy(tr),ec.copy(ee.position),ec.add(nx[ve]),ee.up.copy(ix[ve]),ee.lookAt(ec),ee.updateMatrixWorld(),_e.makeTranslation(-tr.x,-tr.y,-tr.z),Uf.multiplyMatrices(ee.projectionMatrix,ee.matrixWorldInverse),D._frustum.setFromProjectionMatrix(Uf,ee.coordinateSystem,ee.reversedDepth)}if(D.map.isWebGLCubeRenderTarget)n.setRenderTarget(D.map,ve),n.clear();else{ve===0&&(n.setRenderTarget(D.map),n.clear());const ee=D.getViewport(ve);r.set(a.x*ee.x,a.y*ee.y,a.x*ee.z,a.y*ee.w),U.viewport(r)}i=D.getFrustum(ve),w(_,M,tt,G,le,this.type)}D.isPointLightShadow!==!0&&this.type===ir&&y(D,M),D.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(C,R,L)};function y(b,_){const M=e.update(v);u.defines.VSM_SAMPLES!==b.blurSamples&&(u.defines.VSM_SAMPLES=b.blurSamples,h.defines.VSM_SAMPLES=b.blurSamples,u.needsUpdate=!0,h.needsUpdate=!0),b.mapPass===null?b.mapPass=new Mi(s.x,s.y,{format:Vs,type:Ri}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),u.uniforms.shadow_pass.value=b.map.depthTexture,u.uniforms.resolution.value.set(b.map.width,b.map.height),u.uniforms.radius.value=b.radius,n.setRenderTarget(b.mapPass),n.clear(),n.renderBufferDirect(_,null,M,u,v,null),h.uniforms.shadow_pass.value=b.mapPass.texture,h.uniforms.resolution.value.set(b.map.width,b.map.height),h.uniforms.radius.value=b.radius,n.setRenderTarget(b.map),n.clear(),n.renderBufferDirect(_,null,M,h,v,null)}function x(b,_,M,C){let R=null;const L=M.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(L!==void 0)R=L;else if(R=M.isPointLight===!0?l:o,n.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){const U=R.uuid,P=_.uuid;let N=c[U];N===void 0&&(N={},c[U]=N);let V=N[P];V===void 0&&(V=R.clone(),N[P]=V,_.addEventListener("dispose",A)),R=V}if(R.visible=_.visible,R.wireframe=_.wireframe,C===ir?R.side=_.shadowSide!==null?_.shadowSide:_.side:R.side=_.shadowSide!==null?_.shadowSide:f[_.side],R.alphaMap=_.alphaMap,R.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,R.map=_.map,R.clipShadows=_.clipShadows,R.clippingPlanes=_.clippingPlanes,R.clipIntersection=_.clipIntersection,R.displacementMap=_.displacementMap,R.displacementScale=_.displacementScale,R.displacementBias=_.displacementBias,R.wireframeLinewidth=_.wireframeLinewidth,R.linewidth=_.linewidth,M.isPointLight===!0&&R.isMeshDistanceMaterial===!0){const U=n.properties.get(R);U.light=M}return R}function w(b,_,M,C,R,L){if(b.visible===!1)return;if(b.layers.test(R)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&L===ir)&&(!b.frustumCulled||b.intersectsFrustum(i))){b.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,b.matrixWorld);const N=e.update(b),V=b.material;if(Array.isArray(V)){const G=N.groups;for(let D=0,X=G.length;D<X;D++){const W=G[D],j=V[W.materialIndex];if(j&&j.visible){const le=x(b,j,C,L);b.onBeforeShadow(n,b,_,M,N,le,W),n.renderBufferDirect(M,null,N,le,b,W),b.onAfterShadow(n,b,_,M,N,le,W)}}}else if(V.visible){const G=x(b,V,C,L);b.onBeforeShadow(n,b,_,M,N,G,null),n.renderBufferDirect(M,null,N,G,b,null),b.onAfterShadow(n,b,_,M,N,G,null)}}const P=b.children;for(let N=0,V=P.length;N<V;N++)w(P[N],_,M,C,R,L)}function A(b){b.target.removeEventListener("dispose",A);for(const M in c){const C=c[M],R=b.target.uuid;R in C&&(C[R].dispose(),delete C[R])}}}function ax(n,e){function t(){let I=!1;const H=new zt;let J=null;const re=new zt(0,0,0,0);return{setMask:function(oe){J!==oe&&!I&&(n.colorMask(oe,oe,oe,oe),J=oe)},setLocked:function(oe){I=oe},setClear:function(oe,he,ke,se,Qe){Qe===!0&&(oe*=se,he*=se,ke*=se),H.set(oe,he,ke,se),re.equals(H)===!1&&(n.clearColor(oe,he,ke,se),re.copy(H))},reset:function(){I=!1,J=null,re.set(-1,0,0,0)}}}function i(){let I=!1,H=!1,J=null,re=null,oe=null;return{setReversed:function(he){if(H!==he){const ke=e.get("EXT_clip_control");he?ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.ZERO_TO_ONE_EXT):ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.NEGATIVE_ONE_TO_ONE_EXT),H=he;const se=oe;oe=null,this.setClear(se)}},getReversed:function(){return H},setTest:function(he){he?pe(n.DEPTH_TEST):qe(n.DEPTH_TEST)},setMask:function(he){J!==he&&!I&&(n.depthMask(he),J=he)},setFunc:function(he){if(H&&(he=S0[he]),re!==he){switch(he){case hc:n.depthFunc(n.NEVER);break;case pc:n.depthFunc(n.ALWAYS);break;case mc:n.depthFunc(n.LESS);break;case _r:n.depthFunc(n.LEQUAL);break;case gc:n.depthFunc(n.EQUAL);break;case _c:n.depthFunc(n.GEQUAL);break;case vc:n.depthFunc(n.GREATER);break;case yc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}re=he}},setLocked:function(he){I=he},setClear:function(he){oe!==he&&(oe=he,H&&(he=1-he),n.clearDepth(he))},reset:function(){I=!1,J=null,re=null,oe=null,H=!1}}}function s(){let I=!1,H=null,J=null,re=null,oe=null,he=null,ke=null,se=null,Qe=null;return{setTest:function(Ce){I||(Ce?pe(n.STENCIL_TEST):qe(n.STENCIL_TEST))},setMask:function(Ce){H!==Ce&&!I&&(n.stencilMask(Ce),H=Ce)},setFunc:function(Ce,ye,rt){(J!==Ce||re!==ye||oe!==rt)&&(n.stencilFunc(Ce,ye,rt),J=Ce,re=ye,oe=rt)},setOp:function(Ce,ye,rt){(he!==Ce||ke!==ye||se!==rt)&&(n.stencilOp(Ce,ye,rt),he=Ce,ke=ye,se=rt)},setLocked:function(Ce){I=Ce},setClear:function(Ce){Qe!==Ce&&(n.clearStencil(Ce),Qe=Ce)},reset:function(){I=!1,H=null,J=null,re=null,oe=null,he=null,ke=null,se=null,Qe=null}}}const a=new t,r=new i,o=new s;let l={};const c=new WeakMap;let d={},f={},u={},h=new WeakMap,g=[],v=null,m=!1,p=null,y=null,x=null,w=null,A=null,b=null,_=null,M=new nt(0,0,0),C=0,R=!1,L=null,U=null,P=null,N=null,V=null;const G=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let D=!1,X=0;const W=n.getParameter(n.VERSION);W.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(W)[1]),D=X>=1):W.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),D=X>=2);let j=null,le={};const ve=n.getParameter(n.SCISSOR_BOX),tt=n.getParameter(n.VIEWPORT),ee=new zt().fromArray(ve),_e=new zt().fromArray(tt);function Me(I,H,J,re){const oe=new Uint8Array(4),he=n.createTexture();n.bindTexture(I,he),n.texParameteri(I,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(I,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ke=0;ke<J;ke++)I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY?n.texImage3D(H,0,n.RGBA,1,1,re,0,n.RGBA,n.UNSIGNED_BYTE,oe):n.texImage2D(H+ke,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,oe);return he}const Oe={};Oe[n.TEXTURE_2D]=Me(n.TEXTURE_2D,n.TEXTURE_2D,1),Oe[n.TEXTURE_CUBE_MAP]=Me(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Oe[n.TEXTURE_2D_ARRAY]=Me(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Oe[n.TEXTURE_3D]=Me(n.TEXTURE_3D,n.TEXTURE_3D,1,1),a.setClear(0,0,0,1),r.setClear(1),o.setClear(0),pe(n.DEPTH_TEST),r.setFunc(_r),It(!1),on(Iu),pe(n.CULL_FACE),Pt(wa);function pe(I){d[I]!==!0&&(n.enable(I),d[I]=!0)}function qe(I){d[I]!==!1&&(n.disable(I),d[I]=!1)}function Bt(I,H){return I===n.FRAMEBUFFER?u[n.DRAW_FRAMEBUFFER]===H&&u[n.READ_FRAMEBUFFER]===H?!1:(n.bindFramebuffer(n.FRAMEBUFFER,H),u[n.DRAW_FRAMEBUFFER]=H,u[n.READ_FRAMEBUFFER]=H,!0):u[I]===H?!1:(n.bindFramebuffer(I,H),u[I]=H,!0)}function Fe(I){return I===n.FRAMEBUFFER&&(I=n.DRAW_FRAMEBUFFER),u[I]||null}function _t(I,H){let J=g,re=!1;if(I){J=h.get(H),J===void 0&&(J=[],h.set(H,J));const oe=I.textures;if(J.length!==oe.length||J[0]!==n.COLOR_ATTACHMENT0){for(let he=0,ke=oe.length;he<ke;he++)J[he]=n.COLOR_ATTACHMENT0+he;J.length=oe.length,re=!0}}else J[0]!==n.BACK&&(J[0]=n.BACK,re=!0);re&&n.drawBuffers(J)}function Rt(I){return v!==I?(n.useProgram(I),v=I,!0):!1}const at={[_a]:n.FUNC_ADD,[$m]:n.FUNC_SUBTRACT,[Zm]:n.FUNC_REVERSE_SUBTRACT};at[Xm]=n.MIN,at[qm]=n.MAX;const qt={[Ym]:n.ZERO,[Km]:n.ONE,[Jm]:n.SRC_COLOR,[Nh]:n.SRC_ALPHA,[i0]:n.SRC_ALPHA_SATURATE,[t0]:n.DST_COLOR,[Qm]:n.DST_ALPHA,[jm]:n.ONE_MINUS_SRC_COLOR,[Dh]:n.ONE_MINUS_SRC_ALPHA,[n0]:n.ONE_MINUS_DST_COLOR,[e0]:n.ONE_MINUS_DST_ALPHA,[s0]:n.CONSTANT_COLOR,[a0]:n.ONE_MINUS_CONSTANT_COLOR,[r0]:n.CONSTANT_ALPHA,[o0]:n.ONE_MINUS_CONSTANT_ALPHA};function Pt(I,H,J,re,oe,he,ke,se,Qe,Ce){if(I===wa){m===!0&&(qe(n.BLEND),m=!1);return}if(m===!1&&(pe(n.BLEND),m=!0),I!==Wm){if(I!==p||Ce!==R){if((y!==_a||A!==_a)&&(n.blendEquation(n.FUNC_ADD),y=_a,A=_a),Ce)switch(I){case dr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case fc:n.blendFunc(n.ONE,n.ONE);break;case ku:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Lu:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:yt("WebGLState: Invalid blending: ",I);break}else switch(I){case dr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case fc:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case ku:yt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Lu:yt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:yt("WebGLState: Invalid blending: ",I);break}x=null,w=null,b=null,_=null,M.set(0,0,0),C=0,p=I,R=Ce}return}oe=oe||H,he=he||J,ke=ke||re,(H!==y||oe!==A)&&(n.blendEquationSeparate(at[H],at[oe]),y=H,A=oe),(J!==x||re!==w||he!==b||ke!==_)&&(n.blendFuncSeparate(qt[J],qt[re],qt[he],qt[ke]),x=J,w=re,b=he,_=ke),(se.equals(M)===!1||Qe!==C)&&(n.blendColor(se.r,se.g,se.b,Qe),M.copy(se),C=Qe),p=I,R=!1}function mn(I,H){I.side===Kt?qe(n.CULL_FACE):pe(n.CULL_FACE);let J=I.side===Bn;H&&(J=!J),It(J),I.blending===dr&&I.transparent===!1?Pt(wa):Pt(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),r.setFunc(I.depthFunc),r.setTest(I.depthTest),r.setMask(I.depthWrite),a.setMask(I.colorWrite);const re=I.stencilWrite;o.setTest(re),re&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),Mn(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?pe(n.SAMPLE_ALPHA_TO_COVERAGE):qe(n.SAMPLE_ALPHA_TO_COVERAGE)}function It(I){L!==I&&(I?n.frontFace(n.CW):n.frontFace(n.CCW),L=I)}function on(I){I!==Hm?(pe(n.CULL_FACE),I!==U&&(I===Iu?n.cullFace(n.BACK):I===Gm?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):qe(n.CULL_FACE),U=I}function Vt(I){I!==P&&(D&&n.lineWidth(I),P=I)}function Mn(I,H,J){I?(pe(n.POLYGON_OFFSET_FILL),(N!==H||V!==J)&&(N=H,V=J,r.getReversed()&&(H=-H,J=-J),n.polygonOffset(H,J))):qe(n.POLYGON_OFFSET_FILL)}function Un(I){I?pe(n.SCISSOR_TEST):qe(n.SCISSOR_TEST)}function ln(I){I===void 0&&(I=n.TEXTURE0+G-1),j!==I&&(n.activeTexture(I),j=I)}function z(I,H,J){J===void 0&&(j===null?J=n.TEXTURE0+G-1:J=j);let re=le[J];re===void 0&&(re={type:void 0,texture:void 0},le[J]=re),(re.type!==I||re.texture!==H)&&(j!==J&&(n.activeTexture(J),j=J),n.bindTexture(I,H||Oe[I]),re.type=I,re.texture=H)}function gn(){const I=le[j];I!==void 0&&I.type!==void 0&&(n.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function Ct(){try{n.compressedTexImage2D(...arguments)}catch(I){yt("WebGLState:",I)}}function kt(){try{n.compressedTexImage3D(...arguments)}catch(I){yt("WebGLState:",I)}}function me(){try{n.texSubImage2D(...arguments)}catch(I){yt("WebGLState:",I)}}function Et(){try{n.texSubImage3D(...arguments)}catch(I){yt("WebGLState:",I)}}function Xe(){try{n.compressedTexSubImage2D(...arguments)}catch(I){yt("WebGLState:",I)}}function Ye(){try{n.compressedTexSubImage3D(...arguments)}catch(I){yt("WebGLState:",I)}}function k(){try{n.texStorage2D(...arguments)}catch(I){yt("WebGLState:",I)}}function E(){try{n.texStorage3D(...arguments)}catch(I){yt("WebGLState:",I)}}function Z(){try{n.texImage2D(...arguments)}catch(I){yt("WebGLState:",I)}}function ce(){try{n.texImage3D(...arguments)}catch(I){yt("WebGLState:",I)}}function ie(I){return f[I]!==void 0?f[I]:n.getParameter(I)}function fe(I,H){f[I]!==H&&(n.pixelStorei(I,H),f[I]=H)}function ge(I){ee.equals(I)===!1&&(n.scissor(I.x,I.y,I.z,I.w),ee.copy(I))}function te(I){_e.equals(I)===!1&&(n.viewport(I.x,I.y,I.z,I.w),_e.copy(I))}function ne(I,H){let J=c.get(H);J===void 0&&(J=new WeakMap,c.set(H,J));let re=J.get(I);re===void 0&&(re=n.getUniformBlockIndex(H,I.name),n.uniformBlockBinding(H,re,re),J.set(I,re))}function O(I,H,J){const oe=c.get(H).get(I);l[oe]!==J&&(n.bindBufferBase(n.UNIFORM_BUFFER,oe,J),l[oe]=J)}function Y(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),r.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),d={},f={},j=null,le={},u={},l={},h=new WeakMap,g=[],v=null,m=!1,p=null,y=null,x=null,w=null,A=null,b=null,_=null,M=new nt(0,0,0),C=0,R=!1,L=null,U=null,P=null,N=null,V=null,ee.set(0,0,n.canvas.width,n.canvas.height),_e.set(0,0,n.canvas.width,n.canvas.height),a.reset(),r.reset(),o.reset()}return{buffers:{color:a,depth:r,stencil:o},enable:pe,disable:qe,bindFramebuffer:Bt,getBoundFramebuffer:Fe,drawBuffers:_t,useProgram:Rt,setBlending:Pt,setMaterial:mn,setFlipSided:It,setCullFace:on,setLineWidth:Vt,setPolygonOffset:Mn,setScissorTest:Un,activeTexture:ln,bindTexture:z,unbindTexture:gn,compressedTexImage2D:Ct,compressedTexImage3D:kt,texImage2D:Z,texImage3D:ce,pixelStorei:fe,getParameter:ie,updateUBOMapping:ne,uniformBlockBinding:O,texStorage2D:k,texStorage3D:E,texSubImage2D:me,texSubImage3D:Et,compressedTexSubImage2D:Xe,compressedTexSubImage3D:Ye,scissor:ge,viewport:te,reset:Y}}function rx(n,e,t,i,s,a,r){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Re,d=new WeakMap,f=new Set;let u;const h=new WeakMap,g=new Set,v=new FinalizationRegistry(k=>g.delete(k));let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(k,E){return m?new OffscreenCanvas(k,E):Ho("canvas")}function y(k,E,Z){let ce=1;const ie=Ye(k);if((ie.width>Z||ie.height>Z)&&(ce=Z/Math.max(ie.width,ie.height)),ce<1)if(typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&k instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&k instanceof ImageBitmap||typeof VideoFrame<"u"&&k instanceof VideoFrame){const fe=Math.floor(ce*ie.width),ge=Math.floor(ce*ie.height);u===void 0&&(u=p(fe,ge));const te=E?p(fe,ge):u;return te.width=fe,te.height=ge,te.getContext("2d").drawImage(k,0,0,fe,ge),et("WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+fe+"x"+ge+")."),te}else return"data"in k&&et("WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+")."),k;return k}function x(k){return k.type===ui&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:k.generateMipmaps}function w(k){n.generateMipmap(k)}function A(k){return k.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:k.isWebGL3DRenderTarget?n.TEXTURE_3D:k.isWebGLArrayRenderTarget||k.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function b(k,E,Z,ce,ie,fe=!1){if(k!==null){if(n[k]!==void 0)return n[k];et("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+k+"'")}let ge;ce&&(ge=e.get("EXT_texture_norm16"),ge||et("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let te=E;if(E===n.RED&&(Z===n.FLOAT&&(te=n.R32F),Z===n.HALF_FLOAT&&(te=n.R16F),Z===n.UNSIGNED_BYTE&&(te=n.R8),Z===n.UNSIGNED_SHORT&&ge&&(te=ge.R16_EXT),Z===n.SHORT&&ge&&(te=ge.R16_SNORM_EXT)),E===n.RED_INTEGER&&(Z===n.UNSIGNED_BYTE&&(te=n.R8UI),Z===n.UNSIGNED_SHORT&&(te=n.R16UI),Z===n.UNSIGNED_INT&&(te=n.R32UI),Z===n.BYTE&&(te=n.R8I),Z===n.SHORT&&(te=n.R16I),Z===n.INT&&(te=n.R32I)),E===n.RG&&(Z===n.FLOAT&&(te=n.RG32F),Z===n.HALF_FLOAT&&(te=n.RG16F),Z===n.UNSIGNED_BYTE&&(te=n.RG8),Z===n.UNSIGNED_SHORT&&ge&&(te=ge.RG16_EXT),Z===n.SHORT&&ge&&(te=ge.RG16_SNORM_EXT)),E===n.RG_INTEGER&&(Z===n.UNSIGNED_BYTE&&(te=n.RG8UI),Z===n.UNSIGNED_SHORT&&(te=n.RG16UI),Z===n.UNSIGNED_INT&&(te=n.RG32UI),Z===n.BYTE&&(te=n.RG8I),Z===n.SHORT&&(te=n.RG16I),Z===n.INT&&(te=n.RG32I)),E===n.RGB_INTEGER&&(Z===n.UNSIGNED_BYTE&&(te=n.RGB8UI),Z===n.UNSIGNED_SHORT&&(te=n.RGB16UI),Z===n.UNSIGNED_INT&&(te=n.RGB32UI),Z===n.BYTE&&(te=n.RGB8I),Z===n.SHORT&&(te=n.RGB16I),Z===n.INT&&(te=n.RGB32I)),E===n.RGBA_INTEGER&&(Z===n.UNSIGNED_BYTE&&(te=n.RGBA8UI),Z===n.UNSIGNED_SHORT&&(te=n.RGBA16UI),Z===n.UNSIGNED_INT&&(te=n.RGBA32UI),Z===n.BYTE&&(te=n.RGBA8I),Z===n.SHORT&&(te=n.RGBA16I),Z===n.INT&&(te=n.RGBA32I)),E===n.RGB&&(Z===n.UNSIGNED_SHORT&&ge&&(te=ge.RGB16_EXT),Z===n.SHORT&&ge&&(te=ge.RGB16_SNORM_EXT),Z===n.UNSIGNED_INT_5_9_9_9_REV&&(te=n.RGB9_E5),Z===n.UNSIGNED_INT_10F_11F_11F_REV&&(te=n.R11F_G11F_B10F)),E===n.RGBA){const ne=fe?zo:gt.getTransfer(ie);Z===n.FLOAT&&(te=n.RGBA32F),Z===n.HALF_FLOAT&&(te=n.RGBA16F),Z===n.UNSIGNED_BYTE&&(te=ne===Tt?n.SRGB8_ALPHA8:n.RGBA8),Z===n.UNSIGNED_SHORT&&ge&&(te=ge.RGBA16_EXT),Z===n.SHORT&&ge&&(te=ge.RGBA16_SNORM_EXT),Z===n.UNSIGNED_SHORT_4_4_4_4&&(te=n.RGBA4),Z===n.UNSIGNED_SHORT_5_5_5_1&&(te=n.RGB5_A1)}return(te===n.R16F||te===n.R32F||te===n.RG16F||te===n.RG32F||te===n.RGBA16F||te===n.RGBA32F)&&e.get("EXT_color_buffer_float"),te}function _(k,E){let Z;return k?E===null||E===Ai||E===Ra?Z=n.DEPTH24_STENCIL8:E===ui?Z=n.DEPTH32F_STENCIL8:E===yr&&(Z=n.DEPTH24_STENCIL8,et("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Ai||E===Ra?Z=n.DEPTH_COMPONENT24:E===ui?Z=n.DEPTH_COMPONENT32F:E===yr&&(Z=n.DEPTH_COMPONENT16),Z}function M(k,E){return x(k)===!0||k.isFramebufferTexture&&k.minFilter!==Zt&&k.minFilter!==On?Math.log2(Math.max(E.width,E.height))+1:k.mipmaps.length>0?k.mipmaps.length:k.isCompressedTexture&&Array.isArray(k.image)?E.mipmaps.length:1}function C(k){const E=new WeakRef(k);i.get(k).__ref=E,g.add(E),v.register(k,E,E)}function R(k){const E=i.get(k).__ref;E!==void 0&&(g.delete(E),v.unregister(E))}function L(k){P(k.target)}function U(k){N(k.target)}function P(k){k.removeEventListener("dispose",L),R(k),G(k),k.isVideoTexture&&d.delete(k),k.isHTMLTexture&&f.delete(k)}function N(k){k.removeEventListener("dispose",U),R(k),X(k)}function V(){for(const k of g){const E=k.deref();E!==void 0&&(E.isRenderTarget===!0?N(E):P(E))}g.clear(),f.clear()}function G(k){const E=i.get(k);if(E.__webglInit===void 0)return;const Z=k.source,ce=h.get(Z);if(ce){const ie=ce[E.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&D(k),Object.keys(ce).length===0&&h.delete(Z)}i.remove(k)}function D(k){const E=i.get(k);n.deleteTexture(E.__webglTexture);const Z=k.source,ce=h.get(Z);delete ce[E.__cacheKey],r.memory.textures--}function X(k){const E=i.get(k);E.__depthDisposeCallback&&E.__depthDisposeCallback();const Z=k.depthTexture;if(Z&&Z.renderTarget===k&&P(Z),k.isWebGLCubeRenderTarget)for(let ie=0;ie<6;ie++){if(Array.isArray(E.__webglFramebuffer[ie]))for(let fe=0;fe<E.__webglFramebuffer[ie].length;fe++)n.deleteFramebuffer(E.__webglFramebuffer[ie][fe]);else n.deleteFramebuffer(E.__webglFramebuffer[ie]);E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer[ie])}else{if(Array.isArray(E.__webglFramebuffer))for(let ie=0;ie<E.__webglFramebuffer.length;ie++)n.deleteFramebuffer(E.__webglFramebuffer[ie]);else n.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&n.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let ie=0;ie<E.__webglColorRenderbuffer.length;ie++)E.__webglColorRenderbuffer[ie]&&n.deleteRenderbuffer(E.__webglColorRenderbuffer[ie]);E.__webglDepthRenderbuffer&&n.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const ce=k.textures;for(let ie=0,fe=ce.length;ie<fe;ie++){const ge=i.get(ce[ie]);ge.__webglTexture&&(n.deleteTexture(ge.__webglTexture),r.memory.textures--),i.remove(ce[ie])}i.remove(k)}let W=0;function j(){W=0}function le(){return W}function ve(k){W=k}function tt(){const k=W;return k>=s.maxTextures&&et("WebGLTextures: Trying to use "+(k+1)+" texture units while this GPU supports only "+s.maxTextures),W+=1,k}function ee(k){const E=[];return E.push(k.wrapS),E.push(k.wrapT),E.push(k.wrapR||0),E.push(k.magFilter),E.push(k.minFilter),E.push(k.anisotropy),E.push(k.internalFormat),E.push(k.format),E.push(k.type),E.push(k.generateMipmaps),E.push(k.mipmapsAutoUpdate),E.push(k.premultiplyAlpha),E.push(k.flipY),E.push(k.unpackAlignment),E.push(k.colorSpace),E.join()}function _e(k,E){const Z=i.get(k);if(k.isVideoTexture&&Et(k),k.isRenderTargetTexture===!1&&k.isExternalTexture!==!0&&k.version>0&&Z.__version!==k.version){const ce=k.image;if(ce===null)et("WebGLRenderer: Texture marked for update but no image data found.");else if(ce.complete===!1)et("WebGLRenderer: Texture marked for update but image is incomplete");else{Pt(Z,k,E);return}}else k.isExternalTexture&&(Z.__webglTexture=k.sourceTexture?k.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,Z.__webglTexture,n.TEXTURE0+E)}function Me(k,E){const Z=i.get(k);if(k.isRenderTargetTexture===!1&&k.version>0&&Z.__version!==k.version){Pt(Z,k,E);return}else k.isExternalTexture&&(Z.__webglTexture=k.sourceTexture?k.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,Z.__webglTexture,n.TEXTURE0+E)}function Oe(k,E){const Z=i.get(k);if(k.isRenderTargetTexture===!1&&k.version>0&&Z.__version!==k.version){Pt(Z,k,E);return}t.bindTexture(n.TEXTURE_3D,Z.__webglTexture,n.TEXTURE0+E)}function pe(k,E){const Z=i.get(k);if(k.version>0&&Z.__version!==k.version){mn(Z,k,E);return}t.bindTexture(n.TEXTURE_CUBE_MAP,Z.__webglTexture,n.TEXTURE0+E)}const qe={[vr]:n.REPEAT,[$i]:n.CLAMP_TO_EDGE,[xc]:n.MIRRORED_REPEAT},Bt={[Zt]:n.NEAREST,[Sl]:n.NEAREST_MIPMAP_NEAREST,[Nu]:n.NEAREST_MIPMAP_LINEAR,[On]:n.LINEAR,[d0]:n.LINEAR_MIPMAP_NEAREST,[Aa]:n.LINEAR_MIPMAP_LINEAR},Fe={[p0]:n.NEVER,[Qh]:n.ALWAYS,[m0]:n.LESS,[Jh]:n.LEQUAL,[g0]:n.EQUAL,[jh]:n.GEQUAL,[_0]:n.GREATER,[v0]:n.NOTEQUAL};function _t(k,E){let Z=E.magFilter,ce=E.minFilter;if(E.type===ui&&E.format!==ts&&E.format!==Gi&&e.has("OES_texture_float_linear")===!1&&((Z!==Zt||ce!==Zt&&ce!==Sl)&&pi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),Z=Zt,ce=ce!==Zt&&ce!==On&&E.mipmaps.length>0?Sl:Zt),n.texParameteri(k,n.TEXTURE_WRAP_S,qe[E.wrapS]),n.texParameteri(k,n.TEXTURE_WRAP_T,qe[E.wrapT]),(k===n.TEXTURE_3D||k===n.TEXTURE_2D_ARRAY)&&n.texParameteri(k,n.TEXTURE_WRAP_R,qe[E.wrapR]),n.texParameteri(k,n.TEXTURE_MAG_FILTER,Bt[Z]),n.texParameteri(k,n.TEXTURE_MIN_FILTER,Bt[ce]),E.compareFunction&&(n.texParameteri(k,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(k,n.TEXTURE_COMPARE_FUNC,Fe[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Zt||E.minFilter!==Nu&&E.minFilter!==Aa||E.type===ui&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){const ie=e.get("EXT_texture_filter_anisotropic");n.texParameterf(k,ie.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function Rt(k,E){let Z=!1;k.__webglInit===void 0&&(k.__webglInit=!0,E.addEventListener("dispose",L),C(E));const ce=E.source;let ie=h.get(ce);ie===void 0&&(ie={},h.set(ce,ie));const fe=ee(E);if(fe!==k.__cacheKey){ie[fe]===void 0&&(ie[fe]={texture:n.createTexture(),usedTimes:0},r.memory.textures++,Z=!0),ie[fe].usedTimes++;const ge=ie[k.__cacheKey];ge!==void 0&&(ie[k.__cacheKey].usedTimes--,ge.usedTimes===0&&D(E)),k.__cacheKey=fe,k.__webglTexture=ie[fe].texture}return Z}function at(k,E,Z){return Math.floor(Math.floor(k/Z)/E)}function qt(k,E,Z,ce){const fe=k.updateRanges;if(fe.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,E.width,E.height,Z,ce,E.data);else{fe.sort((Y,I)=>Y.start-I.start);let ge=0;for(let Y=1;Y<fe.length;Y++){const I=fe[ge],H=fe[Y],J=I.start+I.count,re=at(H.start,E.width,4),oe=at(I.start,E.width,4);H.start<=J+1&&re===oe&&at(H.start+H.count-1,E.width,4)===re?I.count=Math.max(I.count,H.start+H.count-I.start):(++ge,fe[ge]=H)}fe.length=ge+1;const te=t.getParameter(n.UNPACK_ROW_LENGTH),ne=t.getParameter(n.UNPACK_SKIP_PIXELS),O=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,E.width);for(let Y=0,I=fe.length;Y<I;Y++){const H=fe[Y],J=Math.floor(H.start/4),re=Math.ceil(H.count/4),oe=J%E.width,he=Math.floor(J/E.width),ke=re,se=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,oe),t.pixelStorei(n.UNPACK_SKIP_ROWS,he),t.texSubImage2D(n.TEXTURE_2D,0,oe,he,ke,se,Z,ce,E.data)}k.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,te),t.pixelStorei(n.UNPACK_SKIP_PIXELS,ne),t.pixelStorei(n.UNPACK_SKIP_ROWS,O)}}function Pt(k,E,Z){let ce=n.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(ce=n.TEXTURE_2D_ARRAY),E.isData3DTexture&&(ce=n.TEXTURE_3D);const ie=Rt(k,E),fe=E.source;t.bindTexture(ce,k.__webglTexture,n.TEXTURE0+Z);const ge=i.get(fe);if(fe.version!==ge.__version||ie===!0){if(t.activeTexture(n.TEXTURE0+Z),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){const se=gt.getPrimaries(gt.workingColorSpace),Qe=E.colorSpace===ps?null:gt.getPrimaries(E.colorSpace),Ce=E.colorSpace===ps||se===Qe?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ce)}t.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment);let ne=y(E.image,!1,s.maxTextureSize);ne=Xe(E,ne);const O=a.convert(E.format,E.colorSpace),Y=a.convert(E.type);let I=b(E.internalFormat,O,Y,E.normalized,E.colorSpace,E.isVideoTexture);_t(ce,E);let H;const J=E.mipmaps,re=E.isVideoTexture!==!0,oe=ge.__version===void 0||ie===!0,he=fe.dataReady,ke=M(E,ne);if(E.isDepthTexture)I=_(E.format===Gi,E.type),oe&&(re?t.texStorage2D(n.TEXTURE_2D,1,I,ne.width,ne.height):t.texImage2D(n.TEXTURE_2D,0,I,ne.width,ne.height,0,O,Y,null));else if(E.isDataTexture)if(J.length>0){re&&oe&&t.texStorage2D(n.TEXTURE_2D,ke,I,J[0].width,J[0].height);for(let se=0,Qe=J.length;se<Qe;se++)H=J[se],re?he&&t.texSubImage2D(n.TEXTURE_2D,se,0,0,H.width,H.height,O,Y,H.data):t.texImage2D(n.TEXTURE_2D,se,I,H.width,H.height,0,O,Y,H.data);E.generateMipmaps=!1}else re?(oe&&t.texStorage2D(n.TEXTURE_2D,ke,I,ne.width,ne.height),he&&qt(E,ne,O,Y)):t.texImage2D(n.TEXTURE_2D,0,I,ne.width,ne.height,0,O,Y,ne.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){re&&oe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ke,I,J[0].width,J[0].height,ne.depth);for(let se=0,Qe=J.length;se<Qe;se++)if(H=J[se],E.format!==Si)if(O!==null)if(re){if(he)if(E.layerUpdates.size>0){const Ce=mf(H.width,H.height,E.format,E.type);for(const ye of E.layerUpdates){const rt=H.data.subarray(ye*Ce/H.data.BYTES_PER_ELEMENT,(ye+1)*Ce/H.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,se,0,0,ye,H.width,H.height,1,O,rt)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,se,0,0,0,H.width,H.height,ne.depth,O,H.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,se,I,H.width,H.height,ne.depth,0,H.data,0,0);else et("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else re?he&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,se,0,0,0,H.width,H.height,ne.depth,O,Y,H.data):t.texImage3D(n.TEXTURE_2D_ARRAY,se,I,H.width,H.height,ne.depth,0,O,Y,H.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{re&&oe&&t.texStorage2D(n.TEXTURE_2D,ke,I,J[0].width,J[0].height);for(let se=0,Qe=J.length;se<Qe;se++)H=J[se],E.format!==Si?O!==null?re?he&&t.compressedTexSubImage2D(n.TEXTURE_2D,se,0,0,H.width,H.height,O,H.data):t.compressedTexImage2D(n.TEXTURE_2D,se,I,H.width,H.height,0,H.data):et("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):re?he&&t.texSubImage2D(n.TEXTURE_2D,se,0,0,H.width,H.height,O,Y,H.data):t.texImage2D(n.TEXTURE_2D,se,I,H.width,H.height,0,O,Y,H.data)}else if(E.isDataArrayTexture)if(re){if(oe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ke,I,ne.width,ne.height,ne.depth),he)if(E.layerUpdates.size>0){const se=mf(ne.width,ne.height,E.format,E.type);for(const Qe of E.layerUpdates){const Ce=ne.data.subarray(Qe*se/ne.data.BYTES_PER_ELEMENT,(Qe+1)*se/ne.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Qe,ne.width,ne.height,1,O,Y,Ce)}E.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ne.width,ne.height,ne.depth,O,Y,ne.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,I,ne.width,ne.height,ne.depth,0,O,Y,ne.data);else if(E.isData3DTexture)re?(oe&&t.texStorage3D(n.TEXTURE_3D,ke,I,ne.width,ne.height,ne.depth),he&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ne.width,ne.height,ne.depth,O,Y,ne.data)):t.texImage3D(n.TEXTURE_3D,0,I,ne.width,ne.height,ne.depth,0,O,Y,ne.data);else if(E.isFramebufferTexture){if(oe)if(re)t.texStorage2D(n.TEXTURE_2D,ke,I,ne.width,ne.height);else{let se=ne.width,Qe=ne.height;for(let Ce=0;Ce<ke;Ce++)t.texImage2D(n.TEXTURE_2D,Ce,I,se,Qe,0,O,Y,null),se>>=1,Qe>>=1}}else if(E.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){const se=n.canvas;if(se.getAttribute("content")!=="drawable"&&se.setAttribute("content","drawable"),ne.hasAttribute("drawable")||ne.setAttribute("drawable",""),ne.parentNode!==se){se.appendChild(ne),f.add(E),se.onpaint=rt=>{const Jt=rt.changedElements;for(const si of f)Jt.includes(si.image)&&(si.needsUpdate=!0)},se.requestPaint();return}let Qe;try{Qe=se.getElementImageDefaultSize(ne)}catch(rt){if(rt.name!=="InvalidStateError")throw rt;se.requestPaint();return}const Ce=Math.ceil(Qe.width),ye=Math.ceil(Qe.height);if(Ce===0||ye===0)return;(oe||k.__width!==Ce||k.__height!==ye)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Ce,ye,0,n.RGBA,n.UNSIGNED_BYTE,null),k.__width=Ce,k.__height=ye),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,ne,{width:Ce,height:ye}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(J.length>0){if(re&&oe){const se=Ye(J[0]);t.texStorage2D(n.TEXTURE_2D,ke,I,se.width,se.height)}for(let se=0,Qe=J.length;se<Qe;se++)H=J[se],re?he&&t.texSubImage2D(n.TEXTURE_2D,se,0,0,O,Y,H):t.texImage2D(n.TEXTURE_2D,se,I,O,Y,H);E.generateMipmaps=!1}else if(re){if(oe){const se=Ye(ne);t.texStorage2D(n.TEXTURE_2D,ke,I,se.width,se.height)}he&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,O,Y,ne)}else t.texImage2D(n.TEXTURE_2D,0,I,O,Y,ne);x(E)&&E.mipmapsAutoUpdate===!0&&w(ce),ge.__version=fe.version,E.onUpdate&&E.onUpdate(E)}k.__version=E.version}function mn(k,E,Z){if(E.image.length!==6)return;const ce=Rt(k,E),ie=E.source;t.bindTexture(n.TEXTURE_CUBE_MAP,k.__webglTexture,n.TEXTURE0+Z);const fe=i.get(ie);if(ie.version!==fe.__version||ce===!0){t.activeTexture(n.TEXTURE0+Z);const ge=gt.getPrimaries(gt.workingColorSpace),te=E.colorSpace===ps?null:gt.getPrimaries(E.colorSpace),ne=E.colorSpace===ps||ge===te?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ne);const O=E.isCompressedTexture||E.image[0].isCompressedTexture,Y=E.image[0]&&E.image[0].isDataTexture,I=[];for(let ye=0;ye<6;ye++)!O&&!Y?I[ye]=y(E.image[ye],!0,s.maxCubemapSize):I[ye]=Y?E.image[ye].image:E.image[ye],I[ye]=Xe(E,I[ye]);const H=I[0],J=a.convert(E.format,E.colorSpace),re=a.convert(E.type);let oe=b(E.internalFormat,J,re,E.normalized,E.colorSpace);const he=E.isVideoTexture!==!0,ke=fe.__version===void 0||ce===!0,se=ie.dataReady;let Qe=M(E,H);_t(n.TEXTURE_CUBE_MAP,E);let Ce;if(E.isDepthTexture){if(oe=_(E.format===Gi,E.type),ke)if(he)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,oe,H.width,H.height);else for(let ye=0;ye<6;ye++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,oe,H.width,H.height,0,J,re,null)}else if(O){he&&ke&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Qe,oe,H.width,H.height);for(let ye=0;ye<6;ye++){Ce=I[ye].mipmaps;for(let rt=0;rt<Ce.length;rt++){const Jt=Ce[rt];E.format!==Si?J!==null?he?se&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,rt,0,0,Jt.width,Jt.height,J,Jt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,rt,oe,Jt.width,Jt.height,0,Jt.data):et("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):he?se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,rt,0,0,Jt.width,Jt.height,J,re,Jt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,rt,oe,Jt.width,Jt.height,0,J,re,Jt.data)}}}else{if(Ce=E.mipmaps,he&&ke){Ce.length>0&&Qe++;const ye=Ye(I[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Qe,oe,ye.width,ye.height)}for(let ye=0;ye<6;ye++)if(Y){he?se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,I[ye].width,I[ye].height,J,re,I[ye].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,oe,I[ye].width,I[ye].height,0,J,re,I[ye].data);for(let rt=0;rt<Ce.length;rt++){const si=Ce[rt].image[ye].image;he?se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,rt+1,0,0,si.width,si.height,J,re,si.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,rt+1,oe,si.width,si.height,0,J,re,si.data)}}else{he?se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,J,re,I[ye]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,oe,J,re,I[ye]);for(let rt=0;rt<Ce.length;rt++){const Jt=Ce[rt];he?se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,rt+1,0,0,J,re,Jt.image[ye]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,rt+1,oe,J,re,Jt.image[ye])}}}x(E)&&E.mipmapsAutoUpdate===!0&&w(n.TEXTURE_CUBE_MAP),fe.__version=ie.version,E.onUpdate&&E.onUpdate(E)}k.__version=E.version}function It(k,E,Z,ce,ie,fe){const ge=a.convert(Z.format,Z.colorSpace),te=a.convert(Z.type),ne=b(Z.internalFormat,ge,te,Z.normalized,Z.colorSpace),O=i.get(E),Y=i.get(Z);if(Y.__renderTarget=E,!O.__hasExternalTextures){const I=Math.max(1,E.width>>fe),H=Math.max(1,E.height>>fe);ie===n.TEXTURE_3D||ie===n.TEXTURE_2D_ARRAY?t.texImage3D(ie,fe,ne,I,H,E.depth,0,ge,te,null):t.texImage2D(ie,fe,ne,I,H,0,ge,te,null)}t.bindFramebuffer(n.FRAMEBUFFER,k),me(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ce,ie,Y.__webglTexture,0,kt(E)):(ie===n.TEXTURE_2D||ie>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ce,ie,Y.__webglTexture,fe),t.bindFramebuffer(n.FRAMEBUFFER,null)}function on(k,E,Z){if(n.bindRenderbuffer(n.RENDERBUFFER,k),E.depthBuffer){const ce=E.depthTexture,ie=ce&&ce.isDepthTexture?ce.type:null,fe=_(E.stencilBuffer,ie),ge=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;me(E)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,kt(E),fe,E.width,E.height):Z?n.renderbufferStorageMultisample(n.RENDERBUFFER,kt(E),fe,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,fe,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ge,n.RENDERBUFFER,k)}else{const ce=E.textures;for(let ie=0;ie<ce.length;ie++){const fe=ce[ie],ge=a.convert(fe.format,fe.colorSpace),te=a.convert(fe.type),ne=b(fe.internalFormat,ge,te,fe.normalized,fe.colorSpace);me(E)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,kt(E),ne,E.width,E.height):Z?n.renderbufferStorageMultisample(n.RENDERBUFFER,kt(E),ne,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,ne,E.width,E.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Vt(k,E,Z){const ce=E.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,k),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const ie=i.get(E.depthTexture);ie.__renderTarget=E;const fe=ce?E.depthTexture.image[0]:E.depthTexture.image;(!ie.__webglTexture||fe.width!==E.width||fe.height!==E.height)&&(fe.width=E.width,fe.height=E.height,E.depthTexture.needsUpdate=!0),ce?pe(E.depthTexture,0):_e(E.depthTexture,0);const ge=ie.__webglTexture,te=kt(E),ne=ce?n.TEXTURE_CUBE_MAP_POSITIVE_X+Z:n.TEXTURE_2D,O=E.depthTexture.format===Gi?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(E.depthTexture.format===ts)me(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,O,ne,ge,0,te):n.framebufferTexture2D(n.FRAMEBUFFER,O,ne,ge,0);else if(E.depthTexture.format===Gi)me(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,O,ne,ge,0,te):n.framebufferTexture2D(n.FRAMEBUFFER,O,ne,ge,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Mn(k){const E=i.get(k),Z=k.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==k.depthTexture){const ce=k.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),ce){const ie=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,ce.removeEventListener("dispose",ie)};ce.addEventListener("dispose",ie),E.__depthDisposeCallback=ie}E.__boundDepthTexture=ce}if(k.depthTexture&&!E.__autoAllocateDepthBuffer)if(Z)for(let ce=0;ce<6;ce++)Vt(E.__webglFramebuffer[ce],k,ce);else k.texture.mipmaps.length>0?Vt(E.__webglFramebuffer[0],k,0):Vt(E.__webglFramebuffer,k,0);else if(Z){E.__webglDepthbuffer=[];for(let ce=0;ce<6;ce++)if(t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[ce]),E.__webglDepthbuffer[ce]===void 0)E.__webglDepthbuffer[ce]=n.createRenderbuffer(),on(E.__webglDepthbuffer[ce],k,!1);else{const ie=k.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,fe=E.__webglDepthbuffer[ce];n.bindRenderbuffer(n.RENDERBUFFER,fe),n.framebufferRenderbuffer(n.FRAMEBUFFER,ie,n.RENDERBUFFER,fe)}}else if(k.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=n.createRenderbuffer(),on(E.__webglDepthbuffer,k,!1);else{const ie=k.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,fe=E.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,fe),n.framebufferRenderbuffer(n.FRAMEBUFFER,ie,n.RENDERBUFFER,fe)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Un(k,E,Z){const ce=i.get(k);E!==void 0&&It(ce.__webglFramebuffer,k,k.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Z!==void 0&&Mn(k)}function ln(k){const E=k.texture,Z=i.get(k),ce=i.get(E);k.addEventListener("dispose",U),C(k);const ie=k.textures,fe=k.isWebGLCubeRenderTarget===!0,ge=ie.length>1;if(ge||(ce.__webglTexture===void 0&&(ce.__webglTexture=n.createTexture()),ce.__version=E.version,r.memory.textures++),fe){Z.__webglFramebuffer=[];for(let te=0;te<6;te++)if(E.mipmaps.length>0){Z.__webglFramebuffer[te]=[];for(let ne=0;ne<E.mipmaps.length;ne++)Z.__webglFramebuffer[te][ne]=n.createFramebuffer()}else Z.__webglFramebuffer[te]=n.createFramebuffer()}else{if(E.mipmaps.length>0){Z.__webglFramebuffer=[];for(let te=0;te<E.mipmaps.length;te++)Z.__webglFramebuffer[te]=n.createFramebuffer()}else Z.__webglFramebuffer=n.createFramebuffer();if(ge)for(let te=0,ne=ie.length;te<ne;te++){const O=i.get(ie[te]);O.__webglTexture===void 0&&(O.__webglTexture=n.createTexture(),r.memory.textures++)}if(k.samples>0&&me(k)===!1){Z.__webglMultisampledFramebuffer=n.createFramebuffer(),Z.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let te=0;te<ie.length;te++){const ne=ie[te];Z.__webglColorRenderbuffer[te]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Z.__webglColorRenderbuffer[te]);const O=a.convert(ne.format,ne.colorSpace),Y=a.convert(ne.type),I=b(ne.internalFormat,O,Y,ne.normalized,ne.colorSpace,k.isXRRenderTarget===!0),H=kt(k);n.renderbufferStorageMultisample(n.RENDERBUFFER,H,I,k.width,k.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+te,n.RENDERBUFFER,Z.__webglColorRenderbuffer[te])}n.bindRenderbuffer(n.RENDERBUFFER,null),k.depthBuffer&&(Z.__webglDepthRenderbuffer=n.createRenderbuffer(),on(Z.__webglDepthRenderbuffer,k,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(fe){t.bindTexture(n.TEXTURE_CUBE_MAP,ce.__webglTexture),_t(n.TEXTURE_CUBE_MAP,E);for(let te=0;te<6;te++)if(E.mipmaps.length>0)for(let ne=0;ne<E.mipmaps.length;ne++)It(Z.__webglFramebuffer[te][ne],k,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+te,ne);else It(Z.__webglFramebuffer[te],k,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+te,0);x(E)?w(n.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}else if(ge){for(let te=0,ne=ie.length;te<ne;te++){const O=ie[te],Y=i.get(O);let I=n.TEXTURE_2D;(k.isWebGL3DRenderTarget||k.isWebGLArrayRenderTarget)&&(I=k.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(I,Y.__webglTexture),_t(I,O),It(Z.__webglFramebuffer,k,O,n.COLOR_ATTACHMENT0+te,I,0),x(O)&&w(I)}t.unbindTexture()}else{let te=n.TEXTURE_2D;if((k.isWebGL3DRenderTarget||k.isWebGLArrayRenderTarget)&&(te=k.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(te,ce.__webglTexture),_t(te,E),E.mipmaps.length>0)for(let ne=0;ne<E.mipmaps.length;ne++)It(Z.__webglFramebuffer[ne],k,E,n.COLOR_ATTACHMENT0,te,ne);else It(Z.__webglFramebuffer,k,E,n.COLOR_ATTACHMENT0,te,0);x(E)?w(te):E.mipmaps.length>0&&n.texParameteri(te,n.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}k.depthBuffer&&Mn(k)}function z(k){const E=k.textures;for(let Z=0,ce=E.length;Z<ce;Z++){const ie=E[Z];if(x(ie)&&ie.mipmapsAutoUpdate===!0){const fe=A(k),ge=i.get(ie).__webglTexture;t.bindTexture(fe,ge),w(fe),t.unbindTexture()}}}const gn=[];function Ct(k){if(k.samples>0){if(me(k)===!1){const E=k.textures,Z=k.width,ce=k.height;let ie=n.COLOR_BUFFER_BIT;const fe=k.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ge=i.get(k),te=E.length>1;if(te)for(let O=0;O<E.length;O++)t.bindFramebuffer(n.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+O,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,ge.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+O,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,ge.__webglMultisampledFramebuffer),k.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ge.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ge.__webglFramebuffer);for(let O=0;O<E.length;O++){if(k.resolveDepthBuffer&&(k.depthBuffer&&(ie|=n.DEPTH_BUFFER_BIT),k.stencilBuffer&&k.resolveStencilBuffer&&(ie|=n.STENCIL_BUFFER_BIT)),te){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ge.__webglColorRenderbuffer[O]);const Y=i.get(E[O]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Y,0)}n.blitFramebuffer(0,0,Z,ce,0,0,Z,ce,ie,n.NEAREST),l===!0&&(gn.length=0,gn.push(n.COLOR_ATTACHMENT0+O),k.depthBuffer&&k.storeMultisampledDepthBuffer===!1&&gn.push(fe),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,gn))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),te)for(let O=0;O<E.length;O++){t.bindFramebuffer(n.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+O,n.RENDERBUFFER,ge.__webglColorRenderbuffer[O]);const Y=i.get(E[O]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,ge.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+O,n.TEXTURE_2D,Y,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ge.__webglMultisampledFramebuffer)}else if(k.depthBuffer&&k.storeMultisampledDepthBuffer===!1&&l){const E=k.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[E])}}}function kt(k){return Math.min(s.maxSamples,k.samples)}function me(k){const E=i.get(k);return k.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Et(k){const E=r.render.frame;d.get(k)!==E&&(d.set(k,E),k.update())}function Xe(k,E){const Z=k.colorSpace,ce=k.format,ie=k.type;return k.isCompressedTexture===!0||k.isVideoTexture===!0||Z!==Bo&&Z!==ps&&(gt.getTransfer(Z)===Tt?(ce!==Si||ie!==qn)&&et("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):yt("WebGLTextures: Unsupported texture color space:",Z)),E}function Ye(k){return typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement?(c.width=k.naturalWidth||k.width,c.height=k.naturalHeight||k.height):typeof VideoFrame<"u"&&k instanceof VideoFrame?(c.width=k.displayWidth,c.height=k.displayHeight):(c.width=k.width,c.height=k.height),c}this.allocateTextureUnit=tt,this.resetTextureUnits=j,this.getTextureUnits=le,this.setTextureUnits=ve,this.setTexture2D=_e,this.setTexture2DArray=Me,this.setTexture3D=Oe,this.setTextureCube=pe,this.rebindTextures=Un,this.setupRenderTarget=ln,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=Ct,this.setupDepthRenderbuffer=Mn,this.setupFrameBufferTexture=It,this.useMultisampledRTT=me,this.dispose=V}function ox(n,e){function t(i,s=ps){let a;const r=gt.getTransfer(s);if(i===qn)return n.UNSIGNED_BYTE;if(i===Nd)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Dd)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Zh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Xh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Wh)return n.BYTE;if(i===$h)return n.SHORT;if(i===yr)return n.UNSIGNED_SHORT;if(i===Ld)return n.INT;if(i===Ai)return n.UNSIGNED_INT;if(i===ui)return n.FLOAT;if(i===Ri)return n.HALF_FLOAT;if(i===qh)return n.ALPHA;if(i===Yh)return n.RGB;if(i===Si)return n.RGBA;if(i===ts)return n.DEPTH_COMPONENT;if(i===Gi)return n.DEPTH_STENCIL;if(i===Kh)return n.RED;if(i===Ud)return n.RED_INTEGER;if(i===Vs)return n.RG;if(i===Od)return n.RG_INTEGER;if(i===Fd)return n.RGBA_INTEGER;if(i===bo||i===Mo||i===Eo||i===To)if(r===Tt)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(i===bo)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Mo)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Eo)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===To)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(i===bo)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Mo)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Eo)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===To)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===wc||i===Sc||i===bc||i===Mc)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(i===wc)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Sc)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===bc)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Mc)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ec||i===Tc||i===Ac||i===Rc||i===Cc||i===Oo||i===Pc)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(i===Ec||i===Tc)return r===Tt?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===Ac)return r===Tt?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(i===Rc)return a.COMPRESSED_R11_EAC;if(i===Cc)return a.COMPRESSED_SIGNED_R11_EAC;if(i===Oo)return a.COMPRESSED_RG11_EAC;if(i===Pc)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Ic||i===kc||i===Lc||i===Nc||i===Dc||i===Uc||i===Oc||i===Fc||i===Bc||i===zc||i===Hc||i===Gc||i===Vc||i===Wc)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(i===Ic)return r===Tt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===kc)return r===Tt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Lc)return r===Tt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Nc)return r===Tt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Dc)return r===Tt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Uc)return r===Tt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Oc)return r===Tt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Fc)return r===Tt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Bc)return r===Tt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===zc)return r===Tt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Hc)return r===Tt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Gc)return r===Tt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Vc)return r===Tt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Wc)return r===Tt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===$c||i===Zc||i===Xc)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(i===$c)return r===Tt?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Zc)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Xc)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===qc||i===Yc||i===Fo||i===Kc)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(i===qc)return a.COMPRESSED_RED_RGTC1_EXT;if(i===Yc)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Fo)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Kc)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ra?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const lx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,cx=`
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

}`;class dx{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new pp(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new Ws({vertexShader:lx,fragmentShader:cx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new S(new Ft(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class ux extends Js{constructor(e,t){super();const i=this;let s=null,a=1,r=null,o="local-floor",l=1,c=null,d=null,f=null,u=null,h=null,g=null;const v=typeof XRWebGLBinding<"u",m=new dx,p={},y=t.getContextAttributes();let x=null,w=null;const A=[],b=[],_=new Re;let M=null,C=null;const R=new jn;R.viewport=new zt;const L=new jn;L.viewport=new zt;const U=[R,L],P=new vg;let N=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ee){let _e=A[ee];return _e===void 0&&(_e=new Ll,A[ee]=_e),_e.getTargetRaySpace()},this.getControllerGrip=function(ee){let _e=A[ee];return _e===void 0&&(_e=new Ll,A[ee]=_e),_e.getGripSpace()},this.getHand=function(ee){let _e=A[ee];return _e===void 0&&(_e=new Ll,A[ee]=_e),_e.getHandSpace()};function G(ee){const _e=b.indexOf(ee.inputSource);if(_e===-1)return;const Me=A[_e];Me!==void 0&&(Me.update(ee.inputSource,ee.frame,c||r),Me.dispatchEvent({type:ee.type,data:ee.inputSource}))}function D(){s.removeEventListener("select",G),s.removeEventListener("selectstart",G),s.removeEventListener("selectend",G),s.removeEventListener("squeeze",G),s.removeEventListener("squeezestart",G),s.removeEventListener("squeezeend",G),s.removeEventListener("end",D),s.removeEventListener("inputsourceschange",X);for(let ee=0;ee<A.length;ee++){const _e=b[ee];_e!==null&&(b[ee]=null,A[ee].disconnect(_e))}N=null,V=null,m.reset();for(const ee in p)delete p[ee];if(e.setRenderTarget(x),h=null,u=null,f=null,s=null,w=null,tt.stop(),i.isPresenting=!1,e.setPixelRatio(M),e.setSize(_.width,_.height,!1),C!==null){const ee=C.camera;ee.fov=C.fov,ee.zoom=C.zoom,ee.updateProjectionMatrix(),C=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ee){a=ee,i.isPresenting===!0&&et("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ee){o=ee,i.isPresenting===!0&&et("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(ee){c=ee},this.getBaseLayer=function(){return u!==null?u:h},this.getBinding=function(){return f===null&&v&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(ee){if(s=ee,s!==null){if(x=e.getRenderTarget(),s.addEventListener("select",G),s.addEventListener("selectstart",G),s.addEventListener("selectend",G),s.addEventListener("squeeze",G),s.addEventListener("squeezestart",G),s.addEventListener("squeezeend",G),s.addEventListener("end",D),s.addEventListener("inputsourceschange",X),y.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(_),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Me=null,Oe=null,pe=null;y.depth&&(pe=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Me=y.stencil?Gi:ts,Oe=y.stencil?Ra:Ai);const qe={colorFormat:t.RGBA8,depthFormat:pe,scaleFactor:a};f=this.getBinding(),u=f.createProjectionLayer(qe),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),w=new Mi(u.textureWidth,u.textureHeight,{format:Si,type:qn,depthTexture:new Ca(u.textureWidth,u.textureHeight,Oe,void 0,void 0,void 0,void 0,void 0,void 0,Me),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{const Me={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:a};h=new XRWebGLLayer(s,t,Me),s.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),w=new Mi(h.framebufferWidth,h.framebufferHeight,{format:Si,type:qn,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await s.requestReferenceSpace(o),tt.setContext(s),tt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function X(ee){for(let _e=0;_e<ee.removed.length;_e++){const Me=ee.removed[_e],Oe=b.indexOf(Me);Oe>=0&&(b[Oe]=null,A[Oe].disconnect(Me))}for(let _e=0;_e<ee.added.length;_e++){const Me=ee.added[_e];let Oe=b.indexOf(Me);if(Oe===-1){for(let qe=0;qe<A.length;qe++)if(qe>=b.length){b.push(Me),Oe=qe;break}else if(b[qe]===null){b[qe]=Me,Oe=qe;break}if(Oe===-1)break}const pe=A[Oe];pe&&pe.connect(Me)}}function W(ee,_e){_e===null?ee.matrixWorld.copy(ee.matrix):ee.matrixWorld.multiplyMatrices(_e.matrixWorld,ee.matrix),ee.matrixWorldInverse.copy(ee.matrixWorld).invert()}this.updateCamera=function(ee){if(s===null)return;let _e=ee.near,Me=ee.far;m.texture!==null&&(m.depthNear>0&&(_e=m.depthNear),m.depthFar>0&&(Me=m.depthFar)),P.near=L.near=R.near=_e,P.far=L.far=R.far=Me,(N!==P.near||V!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),N=P.near,V=P.far),P.layers.mask=ee.layers.mask|6,R.layers.mask=P.layers.mask&-5,L.layers.mask=P.layers.mask&-3;const Oe=ee.parent,pe=P.cameras;W(P,Oe);for(let qe=0;qe<pe.length;qe++)W(pe[qe],Oe);P.projectionMatrix.copy(R.projectionMatrix),P.projectionMatrixInverse.copy(R.projectionMatrixInverse),C===null&&ee.isPerspectiveCamera&&(C={camera:ee,fov:ee.fov,zoom:ee.zoom}),j(ee,P,Oe)};function j(ee,_e,Me){Me===null?ee.matrix.copy(_e.matrixWorld):(ee.matrix.copy(Me.matrixWorld),ee.matrix.invert(),ee.matrix.multiply(_e.matrixWorld)),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.updateMatrixWorld(!0),ee.projectionMatrix.copy(_e.projectionMatrix),ee.projectionMatrixInverse.copy(_e.projectionMatrixInverse),ee.isPerspectiveCamera&&(ee.fov=jc*2*Math.atan(1/ee.projectionMatrix.elements[5]),ee.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(u===null&&h===null))return l},this.setFoveation=function(ee){l=ee,u!==null&&(u.fixedFoveation=ee),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=ee)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(P)},this.getCameraTexture=function(ee){return p[ee]};let le=null;function ve(ee,_e){if(d=_e.getViewerPose(c||r),g=_e,d!==null){const Me=d.views;h!==null&&(e.setRenderTargetFramebuffer(w,h.framebuffer),e.setRenderTarget(w));let Oe=!1;Me.length!==P.cameras.length&&(P.cameras.length=0,Oe=!0);for(let Fe=0;Fe<Me.length;Fe++){const _t=Me[Fe];let Rt=null;if(h!==null)Rt=h.getViewport(_t);else{const qt=f.getViewSubImage(u,_t);Rt=qt.viewport,Fe===0&&(e.setRenderTargetTextures(w,qt.colorTexture,qt.depthStencilTexture),e.setRenderTarget(w))}let at=U[Fe];at===void 0&&(at=new jn,at.layers.enable(Fe),at.viewport=new zt,U[Fe]=at),at.matrix.fromArray(_t.transform.matrix),at.matrix.decompose(at.position,at.quaternion,at.scale),at.projectionMatrix.fromArray(_t.projectionMatrix),at.projectionMatrixInverse.copy(at.projectionMatrix).invert(),at.viewport.set(Rt.x,Rt.y,Rt.width,Rt.height),Fe===0&&(P.matrix.copy(at.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),Oe===!0&&P.cameras.push(at)}const pe=s.enabledFeatures;if(pe&&pe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){f=i.getBinding();const Fe=f.getDepthInformation(Me[0]);Fe&&Fe.isValid&&Fe.texture&&m.init(Fe,s.renderState)}if(pe&&pe.includes("camera-access")&&v){e.state.unbindTexture(),f=i.getBinding();for(let Fe=0;Fe<Me.length;Fe++){const _t=Me[Fe].camera;if(_t){let Rt=p[_t];Rt||(Rt=new pp,p[_t]=Rt);const at=f.getCameraImage(_t);Rt.sourceTexture=at}}}}for(let Me=0;Me<A.length;Me++){const Oe=b[Me],pe=A[Me];Oe!==null&&pe!==void 0&&pe.update(Oe,_e,c||r)}le&&le(ee,_e),_e.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:_e}),g=null}const tt=new Sp;tt.setAnimationLoop(ve),this.setAnimationLoop=function(ee){le=ee},this.dispose=function(){}}}const fx=new Ut,Lp=new it;Lp.set(-1,0,0,0,1,0,0,0,1);function hx(n,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,vp(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,y,x,w){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?a(m,p):p.isMeshLambertMaterial?(a(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(a(m,p),f(m,p)):p.isMeshPhongMaterial?(a(m,p),d(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(a(m,p),u(m,p),p.isMeshPhysicalMaterial&&h(m,p,w)):p.isMeshMatcapMaterial?(a(m,p),g(m,p)):p.isMeshDepthMaterial?a(m,p):p.isMeshDistanceMaterial?(a(m,p),v(m,p)):p.isMeshNormalMaterial?a(m,p):p.isLineBasicMaterial?(r(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,y,x):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function a(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Bn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Bn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const y=e.get(p),x=y.envMap,w=y.envMapRotation;x&&(m.envMap.value=x,m.envMapRotation.value.setFromMatrix4(fx.makeRotationFromEuler(w)).transpose(),x.isCubeTexture&&x.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Lp),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function r(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,y,x){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*y,m.scale.value=x*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function d(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function f(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function h(m,p,y){m.ior.value=p.ior,p.diffuseRoughness>0&&(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Bn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){const y=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function px(n,e,t,i){let s={},a={};function r(y,x){const w=x.program;i.uniformBlockBinding(y,w,s[y.id])}function o(y,x){let w=s[y.id];w===void 0&&(g(y),w=l(y),s[y.id]=w,y.addEventListener("dispose",m));const A=x.program;i.updateUBOMapping(y,A);const b=e.render.frame;a[y.id]!==b&&(c(y),a[y.id]=b)}function l(y){const x=n.createBuffer(),w=y.__size,A=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,x),n.bufferData(n.UNIFORM_BUFFER,w,A),n.bindBuffer(n.UNIFORM_BUFFER,null),x}function c(y){const x=s[y.id],w=y.uniforms,A=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,x);for(let b=0,_=w.length;b<_;b++){const M=w[b];if(Array.isArray(M))for(let C=0,R=M.length;C<R;C++)d(M[C],b,C,A);else d(M,b,0,A)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(y,x,w,A){if(u(y,x,w,A)===!0){const b=y.__offset,_=y.value;if(Array.isArray(_)){let M=0;for(let C=0;C<_.length;C++){const R=_[C],L=v(R,!0);f(R,y.__data,M),M+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else f(_,y.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,b,y.__data)}}function f(y,x,w){typeof y=="number"||typeof y=="boolean"?x[w]=y:y.isMatrix3?(x[w]=y.elements[0],x[w+1]=y.elements[1],x[w+2]=y.elements[2],x[w+3]=0,x[w+4]=y.elements[3],x[w+5]=y.elements[4],x[w+6]=y.elements[5],x[w+7]=0,x[w+8]=y.elements[6],x[w+9]=y.elements[7],x[w+10]=y.elements[8],x[w+11]=0):ArrayBuffer.isView(y)?x.set(y.subarray(0,x.length-w),w):y.toArray(x,w)}function u(y,x,w,A){const b=y.value,_=x+"_"+w;if(Array.isArray(b)){A[_]===void 0&&(A[_]=[]);const M=A[_];let C=!1;for(let R=0;R<b.length;R++)h(b[R],M,R)===!0&&(C=!0);return C}return h(b,A,_)}function h(y,x,w){if(x[w]===void 0)return typeof y=="number"||typeof y=="boolean"?x[w]=y:ArrayBuffer.isView(y)?x[w]=y.slice():x[w]=y.clone(),!0;{const A=x[w];if(typeof y=="number"||typeof y=="boolean"){if(A!==y)return x[w]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(A.equals(y)===!1)return A.copy(y),!0}}return!1}function g(y){const x=y.uniforms;let w=0;const A=16;for(let _=0,M=x.length;_<M;_++){const C=Array.isArray(x[_])?x[_]:[x[_]];for(let R=0,L=C.length;R<L;R++){const U=C[R],P=Array.isArray(U.value)?U.value:[U.value],N=Array.isArray(x[_])||Array.isArray(U.value);let V=w;for(let D=0,X=P.length;D<X;D++){const W=P[D],j=v(W,N),le=w%A,ve=le%j.boundary,tt=le+ve;w+=ve,tt!==0&&A-tt<j.storage&&(w+=A-tt),D===0&&(V=w),w+=j.storage}const G=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new G((w-V)/Float32Array.BYTES_PER_ELEMENT),U.__offset=V}}const b=w%A;return b>0&&(w+=A-b),y.__size=w,y.__cache={},this}function v(y,x){const w={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(w.boundary=4,w.storage=4):y.isVector2?(w.boundary=8,w.storage=8):y.isVector3||y.isColor?(w.boundary=16,w.storage=12):y.isVector4?(w.boundary=16,w.storage=16):y.isMatrix3?(w.boundary=16,w.storage=48):y.isMatrix4?(w.boundary=16,w.storage=64):y.isTexture?et("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(w.boundary=16,w.storage=y.byteLength):et("WebGLRenderer: Unsupported uniform value type.",y),x===!0&&(w.boundary=16,w.storage=Math.ceil(w.storage/16)*16),w}function m(y){const x=y.target;x.removeEventListener("dispose",m),n.deleteBuffer(s[x.id]),delete s[x.id],delete a[x.id]}function p(){for(const y in s)n.deleteBuffer(s[y]);s={},a={}}return{bind:r,update:o,dispose:p}}const mx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let yi=null;function gx(){return yi===null&&(yi=new Z0(mx,16,16,Vs,Ri),yi.name="DFG_LUT",yi.minFilter=On,yi.magFilter=On,yi.wrapS=$i,yi.wrapT=$i,yi.generateMipmaps=!1,yi.needsUpdate=!0),yi}class _x{constructor(e={}){const{canvas:t=x0(),context:i=null,depth:s=!0,stencil:a=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:h=qn}=e;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=r;const v=h,m=new Set([Fd,Od,Ud]),p=new Set([qn,Ai,yr,Ra,Nd,Dd]),y=new Uint32Array(4),x=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[],intensity:[]};let A=null,b=null;const _=[],M=[];let C=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Yi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const R=this;let L=!1,U=null,P=null,N=null,V=null;this._outputColorSpace=sn;let G=0,D=0,X=null,W=-1,j=null;const le=new zt,ve=new zt;let tt=null;const ee=new nt(0);let _e=0,Me=t.width,Oe=t.height,pe=1,qe=null,Bt=null;const Fe=new zt(0,0,Me,Oe),_t=new zt(0,0,Me,Oe);let Rt=!1;const at=new wr,qt=new Gd;let Pt=!1,mn=!1;const It=new Ut,on=new F,Vt=new zt,Mn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Un=!1;function ln(){return X===null?pe:1}let z=i;function gn(T,B){return t.getContext(T,B)}let Ct,kt,me,Et,Xe,Ye,k,E,Z,ce,ie,fe,ge,te,ne,O,Y,I,H,J,re,oe,he;try{const T={alpha:!0,depth:s,stencil:a,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Id}`),t.addEventListener("webglcontextlost",Qe,!1),t.addEventListener("webglcontextrestored",Ce,!1),t.addEventListener("webglcontextcreationerror",ye,!1),z===null){const B="webgl2";if(z=gn(B,T),z===null)throw gn(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ke()}catch(T){throw t.removeEventListener("webglcontextlost",Qe,!1),t.removeEventListener("webglcontextrestored",Ce,!1),t.removeEventListener("webglcontextcreationerror",ye,!1),yt("WebGLRenderer: "+T.message),T}function ke(){Ct=new xy(z),Ct.init(),re=new ox(z,Ct),kt=new cy(z,Ct,e,re),me=new ax(z,Ct),kt.reversedDepthBuffer&&u&&me.buffers.depth.setReversed(!0),P=z.createFramebuffer(),N=z.createFramebuffer(),V=z.createFramebuffer(),Et=new by(z),Xe=new $1,Ye=new rx(z,Ct,me,Xe,kt,re,Et),k=new yy(R),E=new wg(z),oe=new oy(z,E),Z=new wy(z,E,Et,oe),ce=new Ey(z,Z,E,oe,Et),I=new My(z,kt,Ye),ne=new dy(Xe),ie=new W1(R,k,Ct,kt,oe,ne),fe=new hx(R,Xe),ge=new X1,te=new Q1(Ct),Y=new ry(R,k,me,ce,g,l),O=new sx(R,ce,kt),he=new px(z,Et,kt,me),H=new ly(z,Ct,Et),J=new Sy(z,Ct,Et),Et.programs=ie.programs,R.capabilities=kt,R.extensions=Ct,R.properties=Xe,R.renderLists=ge,R.shadowMap=O,R.state=me,R.info=Et}v!==qn&&(C=new Ay(v,t.width,t.height,o,s,a));const se=new ux(R,z);this.xr=se,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){const T=Ct.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=Ct.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return pe},this.setPixelRatio=function(T){T===void 0||T===pe||(pe=T,this.setSize(Me,Oe,!1))},this.getSize=function(T){return T.set(Me,Oe)},this.setSize=function(T,B,Q=!0){if(se.isPresenting){et("WebGLRenderer: Can't change size while VR device is presenting.");return}Me=T,Oe=B,t.width=Math.floor(T*pe),t.height=Math.floor(B*pe),Q===!0&&(t.style.width=T+"px",t.style.height=B+"px"),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,T,B)},this.getDrawingBufferSize=function(T){return T.set(Me*pe,Oe*pe).floor()},this.setDrawingBufferSize=function(T,B,Q){Me=T,Oe=B,pe=Q,t.width=Math.floor(T*Q),t.height=Math.floor(B*Q),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,T,B)},this.setEffects=function(T){if(v===qn){yt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let B=0;B<T.length;B++)if(T[B].isOutputPass===!0){et("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(le)},this.getViewport=function(T){return T.copy(Fe)},this.setViewport=function(T,B,Q,q){T.isVector4?Fe.set(T.x,T.y,T.z,T.w):Fe.set(T,B,Q,q),me.viewport(le.copy(Fe).multiplyScalar(ln()).round())},this.getScissor=function(T){return T.copy(_t)},this.setScissor=function(T,B,Q,q){T.isVector4?_t.set(T.x,T.y,T.z,T.w):_t.set(T,B,Q,q),me.scissor(ve.copy(_t).multiplyScalar(ln()).round())},this.getScissorTest=function(){return Rt},this.setScissorTest=function(T){me.setScissorTest(Rt=T)},this.setOpaqueSort=function(T){qe=T},this.setTransparentSort=function(T){Bt=T},this.getClearColor=function(T){return T.copy(Y.getClearColor())},this.setClearColor=function(){Y.setClearColor(...arguments)},this.getClearAlpha=function(){return Y.getClearAlpha()},this.setClearAlpha=function(){Y.setClearAlpha(...arguments)},this.clear=function(T=!0,B=!0,Q=!0){let q=0;if(T){let K=!1;if(X!==null){const xe=X.texture.format;K=m.has(xe)}if(K){const xe=X.texture.type,Le=p.has(xe),we=Y.getClearColor(),Ee=Y.getClearAlpha(),Ve=we.r,Ke=we.g,ft=we.b;Le?(y[0]=Ve,y[1]=Ke,y[2]=ft,y[3]=Ee,z.clearBufferuiv(z.COLOR,0,y)):(x[0]=Ve,x[1]=Ke,x[2]=ft,x[3]=Ee,z.clearBufferiv(z.COLOR,0,x))}else q|=z.COLOR_BUFFER_BIT}B&&(q|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Q&&(q|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q!==0&&z.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),U=T},this.dispose=function(){t.removeEventListener("webglcontextlost",Qe,!1),t.removeEventListener("webglcontextrestored",Ce,!1),t.removeEventListener("webglcontextcreationerror",ye,!1),C!==null&&C.dispose(),Y.dispose(),ge.dispose(),te.dispose(),Ye.dispose(),Xe.dispose(),k.dispose(),ce.dispose(),Z.dispose(),oe.dispose(),he.dispose(),ie.dispose(),se.dispose(),se.removeEventListener("sessionstart",wu),se.removeEventListener("sessionend",Su),Cs.stop()};function Qe(T){T.preventDefault(),Go("WebGLRenderer: Context Lost."),L=!0}function Ce(){Go("WebGLRenderer: Context Restored."),L=!1;const T=Et.autoReset,B=O.enabled,Q=O.autoUpdate,q=O.needsUpdate,K=O.type;ke(),Et.autoReset=T,O.enabled=B,O.autoUpdate=Q,O.needsUpdate=q,O.type=K}function ye(T){yt("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function rt(T){const B=T.target;B.removeEventListener("dispose",rt),Jt(B)}function Jt(T){si(T),Xe.remove(T)}function si(T){const B=Xe.get(T).programs;B!==void 0&&(B.forEach(function(Q){ie.releaseProgram(Q)}),(T.isShaderMaterial||T.isNodeMaterial)&&ie.releaseShaderCache(T))}this.renderBufferDirect=function(T,B,Q,q,K,xe){B===null&&(B=Mn);const Le=K.isMesh&&K.matrixWorld.determinantAffine()<0,we=Fm(T,B,Q,q,K);me.setMaterial(q,Le);let Ee=Q.index,Ve=1;if(q.wireframe===!0){if(Ee=Z.getWireframeAttribute(Q),Ee===void 0)return;Ve=2}const Ke=Q.drawRange,ft=Q.attributes.position;let Be=Ke.start*Ve,ut=(Ke.start+Ke.count)*Ve;xe!==null&&(Be=Math.max(Be,xe.start*Ve),ut=Math.min(ut,(xe.start+xe.count)*Ve)),Ee!==null?(Be=Math.max(Be,0),ut=Math.min(ut,Ee.count)):ft!=null&&(Be=Math.max(Be,0),ut=Math.min(ut,ft.count));const Wt=ut-Be;if(Wt<0||Wt===1/0)return;oe.setup(K,q,we,Q,Ee);let Dt,Lt=H;if(Ee!==null&&(Dt=E.get(Ee),Lt=J,Lt.setIndex(Dt)),K.isMesh)q.wireframe===!0?(me.setLineWidth(q.wireframeLinewidth*ln()),Lt.setMode(z.LINES)):Lt.setMode(z.TRIANGLES);else if(K.isLine){let _n=q.linewidth;_n===void 0&&(_n=1),me.setLineWidth(_n*ln()),K.isLineSegments?Lt.setMode(z.LINES):K.isLineLoop?Lt.setMode(z.LINE_LOOP):Lt.setMode(z.LINE_STRIP)}else K.isPoints?Lt.setMode(z.POINTS):K.isSprite&&Lt.setMode(z.TRIANGLES);if(K.isBatchedMesh)if(Ct.get("WEBGL_multi_draw"))Lt.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{const _n=K._multiDrawStarts,Ne=K._multiDrawCounts,En=K._multiDrawCount,Mt=Ee?E.get(Ee).bytesPerElement:1,Ps=Xe.get(q).currentProgram.getUniforms();for(let vn=0;vn<En;vn++)Ps.setValue(z,"_gl_DrawID",vn),Lt.render(_n[vn]/Mt,Ne[vn])}else if(K.isInstancedMesh)Lt.renderInstances(Be,Wt,K.count);else if(Q.isInstancedBufferGeometry){const _n=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,Ne=Math.min(Q.instanceCount,_n);Lt.renderInstances(Be,Wt,Ne)}else Lt.render(Be,Wt)};function xu(T,B,Q,q){U!==null&&T.isNodeMaterial&&U.setObject(q,T),Pt===!0&&ne.setState(T,Q,!1),T.transparent===!0&&T.side===Kt&&T.forceSinglePass===!1?(T.side=Bn,T.needsUpdate=!0,Xa(T,B,q),T.side=Hs,T.needsUpdate=!0,Xa(T,B,q),T.side=Kt):Xa(T,B,q)}this.compile=function(T,B,Q=null){Q===null&&(Q=T),U!==null&&U.renderStart(T,B,Q),b=te.get(Q),b.init(B),M.push(b),Q.traverseVisible(function(K){K.isLight&&K.layers.test(B.layers)&&(b.pushLight(K),K.castShadow&&b.pushShadow(K))}),T!==Q&&T.traverseVisible(function(K){K.isLight&&K.layers.test(B.layers)&&(b.pushLight(K),K.castShadow&&b.pushShadow(K))}),b.setupLights(),U!==null&&U.updateLights(b.state.lightsArray),mn=this.localClippingEnabled,Pt=ne.init(this.clippingPlanes,mn),Pt===!0&&ne.setGlobalState(this.clippingPlanes,B),U!==null&&O.render(b.state.shadowsArray,Q,B);const q=new Set;return T.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;const xe=K.material;if(xe)if(Array.isArray(xe))for(let Le=0;Le<xe.length;Le++){const we=xe[Le];xu(we,Q,B,K),q.add(we)}else xu(xe,Q,B,K),q.add(xe)}),b=M.pop(),U!==null&&U.renderEnd(),q},this.compileAsync=function(T,B,Q=null){const q=this.compile(T,B,Q);return new Promise(K=>{function xe(){if(q.forEach(function(Le){const Ee=Xe.get(Le).currentProgram;(Ee===void 0||Ee.isReady())&&q.delete(Le)}),q.size===0){K(T);return}setTimeout(xe,10)}Ct.get("KHR_parallel_shader_compile")!==null?xe():setTimeout(xe,10)})};let xl=null;function Um(T){xl&&xl(T)}function wu(){Cs.stop()}function Su(){Cs.start()}const Cs=new Sp;Cs.setAnimationLoop(Um),typeof self<"u"&&Cs.setContext(self),this.setAnimationLoop=function(T){xl=T,se.setAnimationLoop(T),T===null?Cs.stop():Cs.start()},se.addEventListener("sessionstart",wu),se.addEventListener("sessionend",Su),this.render=function(T,B){if(B!==void 0&&B.isCamera!==!0){yt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;U!==null&&U.renderStart(T,B);const Q=se.enabled===!0&&se.isPresenting===!0,q=C!==null&&(X===null||Q)&&C.begin(R,X);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),se.enabled===!0&&se.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(se.cameraAutoUpdate===!0&&se.updateCamera(B),B=se.getCamera()),T.isScene===!0&&T.onBeforeRender(R,T,B,X),b=te.get(T,M.length),b.init(B),b.state.textureUnits=Ye.getTextureUnits(),M.push(b),It.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera?qt.setFromArrayCamera(B):at.setFromProjectionMatrix(It,hi,B.reversedDepth),mn=this.localClippingEnabled,Pt=ne.init(this.clippingPlanes,mn),A=ge.get(T,_.length),A.init(),_.push(A),this.info.render.frame++,se.enabled===!0&&se.isPresenting===!0){const Le=R.xr.getDepthSensingMesh();Le!==null&&wl(Le,B,-1/0,R.sortObjects)}wl(T,B,0,R.sortObjects),A.finish(),U!==null&&U.updateLights(b.state.lightsArray),R.sortObjects===!0&&A.sort(qe,Bt),Un=se.enabled===!1||se.isPresenting===!1||se.hasDepthSensing()===!1,Un&&Y.addToRenderList(A,T),this.info.autoReset===!0&&this.info.reset(),Pt===!0&&ne.beginShadows();const K=b.state.shadowsArray;if(O.render(K,T,B),Pt===!0&&ne.endShadows(),(q&&C.hasRenderPass())===!1){const Le=A.opaque,we=A.transmissive;if(b.setupLights(),B.isArrayCamera){const Ee=B.cameras;if(we.length>0)for(let Ve=0,Ke=Ee.length;Ve<Ke;Ve++){const ft=Ee[Ve];Mu(Le,we,T,ft)}Un&&Y.render(T);for(let Ve=0,Ke=Ee.length;Ve<Ke;Ve++){const ft=Ee[Ve];bu(A,T,ft,ft.viewport)}}else we.length>0&&Mu(Le,we,T,B),Un&&Y.render(T),bu(A,T,B)}X!==null&&D===0&&(Ye.updateMultisampleRenderTarget(X),Ye.updateRenderTargetMipmap(X)),q&&C.end(R),T.isScene===!0&&T.onAfterRender(R,T,B),oe.resetDefaultState(),W=-1,j=null,M.pop(),M.length>0?(b=M[M.length-1],Ye.setTextureUnits(b.state.textureUnits),Pt===!0&&ne.setGlobalState(R.clippingPlanes,b.state.camera)):b=null,_.pop(),_.length>0?A=_[_.length-1]:A=null,U!==null&&U.renderEnd()};function wl(T,B,Q,q){if(T.visible===!1)return;if(T.layers.test(B.layers)){if(T.isGroup)Q=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(B);else if(T.isLight)b.pushLight(T),T.castShadow&&b.pushShadow(T);else if(T.isSprite){const Le=B.isArrayCamera?qt:at;if(!T.frustumCulled||T.intersectsFrustum(Le)){q&&Vt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(It);const we=ce.update(T),Ee=T.material;Ee.visible&&A.push(T,we,Ee,Q,Vt.z,null,B)}}else if(T.isMesh||T.isLine||T.isPoints){const Le=B.isArrayCamera?qt:at;if(!T.frustumCulled||T.intersectsFrustum(Le)){const we=ce.update(T),Ee=T.material;if(q&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Vt.copy(T.boundingSphere.center)):(we.boundingSphere===null&&we.computeBoundingSphere(),Vt.copy(we.boundingSphere.center)),Vt.applyMatrix4(T.matrixWorld).applyMatrix4(It)),Array.isArray(Ee)){const Ve=we.groups;for(let Ke=0,ft=Ve.length;Ke<ft;Ke++){const Be=Ve[Ke],ut=Ee[Be.materialIndex];ut&&ut.visible&&A.push(T,we,ut,Q,Vt.z,Be,B)}}else Ee.visible&&A.push(T,we,Ee,Q,Vt.z,null,B)}}}const xe=T.children;for(let Le=0,we=xe.length;Le<we;Le++)wl(xe[Le],B,Q,q)}function bu(T,B,Q,q){const{opaque:K,transmissive:xe,transparent:Le}=T;b.setupLightsView(Q),Pt===!0&&ne.setGlobalState(R.clippingPlanes,Q),q&&me.viewport(le.copy(q)),K.length>0&&Or(K,B,Q),xe.length>0&&Or(xe,B,Q),Le.length>0&&Or(Le,B,Q),me.buffers.depth.setTest(!0),me.buffers.depth.setMask(!0),me.buffers.color.setMask(!0),me.setPolygonOffset(!1)}function Mu(T,B,Q,q){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[q.id]===void 0){const Be=Ct.has("EXT_color_buffer_half_float")||Ct.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[q.id]=new Mi(1,1,{generateMipmaps:!0,type:Be?Ri:qn,minFilter:Aa,samples:Math.max(4,kt.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:gt.workingColorSpace})}const xe=b.state.transmissionRenderTarget[q.id],Le=q.viewport||le;xe.setSize(Le.z*R.transmissionResolutionScale,Le.w*R.transmissionResolutionScale);const we=R.getRenderTarget(),Ee=R.getActiveCubeFace(),Ve=R.getActiveMipmapLevel();R.setRenderTarget(xe),R.getClearColor(ee),_e=R.getClearAlpha(),_e<1&&R.setClearColor(16777215,.5),R.clear(),Un&&Y.render(Q);const Ke=R.toneMapping;R.toneMapping=Yi;const ft=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),b.setupLightsView(q),Pt===!0&&ne.setGlobalState(R.clippingPlanes,q),Or(T,Q,q),Ye.updateMultisampleRenderTarget(xe),Ye.updateRenderTargetMipmap(xe),Ct.has("WEBGL_multisampled_render_to_texture")===!1){let Be=!1;for(let ut=0,Wt=B.length;ut<Wt;ut++){const Dt=B[ut],{object:Lt,geometry:_n,material:Ne,group:En}=Dt;if(Ne.side===Kt&&Lt.layers.test(q.layers)){const Mt=Ne.side;Ne.side=Bn,Ne.needsUpdate=!0,Eu(Lt,Q,q,_n,Ne,En),Ne.side=Mt,Ne.needsUpdate=!0,Be=!0}}Be===!0&&(Ye.updateMultisampleRenderTarget(xe),Ye.updateRenderTargetMipmap(xe))}R.setRenderTarget(we,Ee,Ve),R.setClearColor(ee,_e),ft!==void 0&&(q.viewport=ft),R.toneMapping=Ke}function Or(T,B,Q){const q=B.isScene===!0?B.overrideMaterial:null;for(let K=0,xe=T.length;K<xe;K++){const Le=T[K],{object:we,geometry:Ee,group:Ve}=Le;let Ke=Le.material;Ke.allowOverride===!0&&q!==null&&(Ke=q),we.layers.test(Q.layers)&&Eu(we,B,Q,Ee,Ke,Ve)}}function Eu(T,B,Q,q,K,xe){U!==null&&K.isNodeMaterial&&U.setObject(T,K),T.onBeforeRender(R,B,Q,q,K,xe),T.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),K.onBeforeRender(R,B,Q,q,T,xe),K.transparent===!0&&K.side===Kt&&K.forceSinglePass===!1?(K.side=Bn,K.needsUpdate=!0,R.renderBufferDirect(Q,B,q,K,T,xe),K.side=Hs,K.needsUpdate=!0,R.renderBufferDirect(Q,B,q,K,T,xe),K.side=Kt):R.renderBufferDirect(Q,B,q,K,T,xe),T.onAfterRender(R,B,Q,q,K,xe)}function Tu(T){let B=0;for(const Q of T)Q.texture!==null&&B++;return B}function Xa(T,B,Q){B.isScene!==!0&&(B=Mn);const q=Xe.get(T),K=b.state.lights,xe=b.state.shadowsArray,Le=K.state.version,we=ie.getParameters(T,K.state,xe,B,Q,b.state.lightProbeGridArray),Ee=ie.getProgramCacheKey(we);let Ve=q.programs;q.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?B.environment:null,q.fog=B.fog;const Ke=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;q.envMap=k.get(T.envMap||q.environment,Ke),q.envMapRotation=q.environment!==null&&T.envMap===null?B.environmentRotation:T.envMapRotation,Ve===void 0&&(T.addEventListener("dispose",rt),Ve=new Map,q.programs=Ve,q.programVariants=new Map);let ft=Ve.get(Ee);if(ft!==void 0){if(q.currentProgram===ft&&q.lightsStateVersion===Le)return Ru(T,we),ft}else we.uniforms=ie.getUniforms(T),U!==null&&T.isNodeMaterial&&U.build(T,Q,we),T.onBeforeCompile(we,R),ft=ie.acquireProgram(we,Ee),Ve.set(Ee,ft),q.uniforms=we.uniforms;const Be=q.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Be.clippingPlanes=ne.uniform),Ru(T,we),q.needsLights=zm(T),q.lightsStateVersion=Le,q.needsLights&&(Be.ambientLightColor.value=K.state.ambient,Be.sunLights.value=K.state.sun,Be.sunLightShadows.value=K.state.sunShadow,Be.directionalLights.value=K.state.directional,Be.directionalLightShadows.value=K.state.directionalShadow,Be.spotLights.value=K.state.spot,Be.spotLightShadows.value=K.state.spotShadow,Be.rectAreaLights.value=K.state.rectArea,Be.ltc_1.value=K.state.rectAreaLTC1,Be.ltc_2.value=K.state.rectAreaLTC2,Be.pointLights.value=K.state.point,Be.pointLightShadows.value=K.state.pointShadow,Be.hemisphereLights.value=K.state.hemi,Be.sunShadowMatrix.value=K.state.sunShadowMatrix,Be.sunShadowCascade.value=K.state.sunShadowCascade,Be.directionalShadowMatrix.value=K.state.directionalShadowMatrix,Be.spotLightMatrix.value=K.state.spotLightMatrix,Be.spotLightMap.value=K.state.spotLightMap,Be.pointShadowMatrix.value=K.state.pointShadowMatrix),q.numLightProbeGrids=Tu(b.state.lightProbeGridArray),q.currentProgram=ft,q.uniformsList=null,ft}function Om(T,B,Q,q,K){const xe=Xe.get(T),Le=xe.currentProgram.id+","+q+","+K;let we=xe.programVariants.get(Le);return we===void 0?(we=Xa(T,B,Q),xe.programVariants.set(Le,we)):(xe.currentProgram=we,xe.uniformsList=null,xe.outputColorSpace=q,xe.toneMapping=K),we}function Au(T){if(T.uniformsList===null){const B=T.currentProgram.getUniforms();T.uniformsList=Ao.seqWithValue(B.seq,T.uniforms)}return T.uniformsList}function Ru(T,B){const Q=Xe.get(T);Q.outputColorSpace=B.outputColorSpace,Q.batching=B.batching,Q.batchingColor=B.batchingColor,Q.instancing=B.instancing,Q.instancingColor=B.instancingColor,Q.instancingMorph=B.instancingMorph,Q.skinning=B.skinning,Q.morphTargets=B.morphTargets,Q.morphNormals=B.morphNormals,Q.morphColors=B.morphColors,Q.morphTargetsCount=B.morphTargetsCount,Q.numClippingPlanes=B.numClippingPlanes,Q.numIntersection=B.numClipIntersection,Q.vertexAlphas=B.vertexAlphas,Q.vertexTangents=B.vertexTangents,Q.toneMapping=B.toneMapping}function Fm(T,B,Q,q,K){B.isScene!==!0&&(B=Mn),Ye.resetTextureUnits();const xe=B.fog,Le=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?B.environment:null,we=X===null?R.outputColorSpace:X.isXRRenderTarget===!0?X.texture.colorSpace:gt.workingColorSpace,Ee=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,Ve=k.get(q.envMap||Le,Ee),Ke=q.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,ft=!!Q.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Be=!!Q.morphAttributes.position,ut=!!Q.morphAttributes.normal,Wt=!!Q.morphAttributes.color;let Dt=Yi;q.toneMapped&&(X===null||X.isXRRenderTarget===!0)&&(Dt=R.toneMapping);const Lt=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,_n=Lt!==void 0?Lt.length:0,Ne=Xe.get(q),En=b.state.lights;if(Pt===!0&&(mn===!0||T!==j)){const Ot=T===j&&q.id===W;ne.setState(q,T,Ot)}let Mt=!1,Ps=!1;q.version===Ne.__version?Ne.needsLights&&Ne.lightsStateVersion!==En.state.version||K.isBatchedMesh&&Ne.batching===!1||!K.isBatchedMesh&&Ne.batching===!0||K.isBatchedMesh&&Ne.batchingColor===!0&&K._colorsTexture===null||K.isBatchedMesh&&Ne.batchingColor===!1&&K._colorsTexture!==null||K.isInstancedMesh&&Ne.instancing===!1||!K.isInstancedMesh&&Ne.instancing===!0||K.isSkinnedMesh&&Ne.skinning===!1||!K.isSkinnedMesh&&Ne.skinning===!0||K.isInstancedMesh&&Ne.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&Ne.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&Ne.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&Ne.instancingMorph===!1&&K.morphTexture!==null||Ne.envMap!==Ve||q.fog===!0&&Ne.fog!==xe||Ne.numClippingPlanes!==void 0&&(Ne.numClippingPlanes!==ne.numPlanes||Ne.numIntersection!==ne.numIntersection)||Ne.vertexAlphas!==Ke||Ne.vertexTangents!==ft||Ne.morphTargets!==Be||Ne.morphNormals!==ut||Ne.morphColors!==Wt||Ne.morphTargetsCount!==_n||Ne.numLightProbeGrids!==Tu(b.state.lightProbeGridArray)?Mt=!0:(Ne.outputColorSpace!==we||Ne.toneMapping!==Dt)&&(Ps=!0):(Mt=!0,Ne.__version=q.version);let vn=Ne.currentProgram;(Mt===!0||Ps===!0)&&(vn=Ps===!0?Om(q,B,K,we,Dt):Xa(q,B,K),U&&q.isNodeMaterial&&U.onUpdateProgram(q,vn,Ne));let Fr=!1,rs=!1,Is=!1;const vt=vn.getUniforms(),cn=Ne.uniforms;if(me.useProgram(vn.program)&&(Fr=!0,rs=!0,Is=!0),q.id!==W&&(W=q.id,rs=!0),Fr||j!==T){me.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),vt.setValue(z,"projectionMatrix",T.projectionMatrix),vt.setValue(z,"viewMatrix",T.matrixWorldInverse);const nn=vt.map.cameraPosition;nn!==void 0&&nn.setValue(z,on.setFromMatrixPosition(T.matrixWorld)),kt.logarithmicDepthBuffer&&vt.setValue(z,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&vt.setValue(z,"isOrthographic",T.isOrthographicCamera===!0),j!==T&&(j=T,rs=!0,Is=!0)}if(Ne.needsLights&&(En.state.sunShadowMap.length>0&&vt.setValue(z,"sunShadowMap",En.state.sunShadowMap,Ye),En.state.directionalShadowMap.length>0&&vt.setValue(z,"directionalShadowMap",En.state.directionalShadowMap,Ye),En.state.spotShadowMap.length>0&&vt.setValue(z,"spotShadowMap",En.state.spotShadowMap,Ye),En.state.pointShadowMap.length>0&&vt.setValue(z,"pointShadowMap",En.state.pointShadowMap,Ye)),K.isSkinnedMesh){vt.setOptional(z,K,"bindMatrix"),vt.setOptional(z,K,"bindMatrixInverse");const Ot=K.skeleton;Ot&&(Ot.boneTexture===null&&Ot.computeBoneTexture(),vt.setValue(z,"boneTexture",Ot.boneTexture,Ye))}K.isBatchedMesh&&(vt.setOptional(z,K,"batchingTexture"),vt.setValue(z,"batchingTexture",K._matricesTexture,Ye),vt.setOptional(z,K,"batchingIdTexture"),vt.setValue(z,"batchingIdTexture",K._indirectTexture,Ye),vt.setOptional(z,K,"batchingColorTexture"),K._colorsTexture!==null&&vt.setValue(z,"batchingColorTexture",K._colorsTexture,Ye));const ai=Q.morphAttributes;if((ai.position!==void 0||ai.normal!==void 0||ai.color!==void 0)&&I.update(K,Q,vn),(rs||Ne.receiveShadow!==K.receiveShadow)&&(Ne.receiveShadow=K.receiveShadow,vt.setValue(z,"receiveShadow",K.receiveShadow)),(q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial)&&q.envMap===null&&B.environment!==null&&(cn.envMapIntensity.value=B.environmentIntensity),cn.dfgLUT!==void 0&&(cn.dfgLUT.value=gx()),rs){if(vt.setValue(z,"toneMappingExposure",R.toneMappingExposure),Ne.needsLights&&Bm(cn,Is),xe&&q.fog===!0&&fe.refreshFogUniforms(cn,xe),fe.refreshMaterialUniforms(cn,q,pe,Oe,b.state.transmissionRenderTarget[T.id]),Ne.needsLights&&Ne.numLightProbeGrids>0){const Ot=w;let nn=0;for(const gi of b.state.lightProbeGridArray)gi.texture!==null&&(Ot.textures[nn]=gi.texture,Ot.min[nn]=gi.boundingBox.min,Ot.max[nn]=gi.boundingBox.max,Ot.resolution[nn]=gi.resolution,Ot.intensity[nn]=gi.intensity,nn++);for(const gi in Ot)Ot[gi].length=nn;cn.probesSH.value=Ot.textures,cn.probesMin.value=Ot.min,cn.probesMax.value=Ot.max,cn.probesResolution.value=Ot.resolution,cn.probesIntensity.value=Ot.intensity}Ao.upload(z,Au(Ne),cn,Ye)}if(q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(Ao.upload(z,Au(Ne),cn,Ye),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&vt.setValue(z,"center",K.center),vt.setValue(z,"modelViewMatrix",K.modelViewMatrix),vt.setValue(z,"normalMatrix",K.normalMatrix),vt.setValue(z,"modelMatrix",K.matrixWorld),q.uniformsGroups!==void 0){const Ot=q.uniformsGroups;for(let nn=0,gi=Ot.length;nn<gi;nn++){const Pu=Ot[nn];he.update(Pu,vn),he.bind(Pu,vn)}}return vn}function Bm(T,B){T.ambientLightColor.needsUpdate=B,T.sunLights.needsUpdate=B,T.sunLightShadows.needsUpdate=B,T.directionalLights.needsUpdate=B,T.directionalLightShadows.needsUpdate=B,T.pointLights.needsUpdate=B,T.pointLightShadows.needsUpdate=B,T.spotLights.needsUpdate=B,T.spotLightShadows.needsUpdate=B,T.rectAreaLights.needsUpdate=B,T.hemisphereLights.needsUpdate=B}function zm(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return G},this.getActiveMipmapLevel=function(){return D},this.getRenderTarget=function(){return X},this.setRenderTargetTextures=function(T,B,Q){const q=Xe.get(T);q.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),Xe.get(T.texture).__webglTexture=B,Xe.get(T.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:Q,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,B){const Q=Xe.get(T);Q.__webglFramebuffer=B,Q.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(T,B=0,Q=0){X=T,G=B,D=Q;let q=null,K=!1,xe=!1;if(T){const we=Xe.get(T);if(we.__useDefaultFramebuffer!==void 0){me.bindFramebuffer(z.FRAMEBUFFER,we.__webglFramebuffer),le.copy(T.viewport),ve.copy(T.scissor),tt=T.scissorTest,me.viewport(le),me.scissor(ve),me.setScissorTest(tt),W=-1;return}else if(we.__webglFramebuffer===void 0)Ye.setupRenderTarget(T);else if(we.__hasExternalTextures)Ye.rebindTextures(T,Xe.get(T.texture).__webglTexture,Xe.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const Ke=T.depthTexture;if(we.__boundDepthTexture!==Ke){if(Ke!==null&&Xe.has(Ke)&&(T.width!==Ke.image.width||T.height!==Ke.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ye.setupDepthRenderbuffer(T)}}const Ee=T.texture;(Ee.isData3DTexture||Ee.isDataArrayTexture||Ee.isCompressedArrayTexture)&&(xe=!0);const Ve=Xe.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Ve[B])?q=Ve[B][Q]:q=Ve[B],K=!0):T.samples>0&&Ye.useMultisampledRTT(T)===!1?q=Xe.get(T).__webglMultisampledFramebuffer:Array.isArray(Ve)?q=Ve[Q]:q=Ve,le.copy(T.viewport),ve.copy(T.scissor),tt=T.scissorTest}else le.copy(Fe).multiplyScalar(pe).round(),ve.copy(_t).multiplyScalar(pe).round(),tt=Rt;if(Q!==0&&(q=P),me.bindFramebuffer(z.FRAMEBUFFER,q)&&me.drawBuffers(T,q),me.viewport(le),me.scissor(ve),me.setScissorTest(tt),K){const we=Xe.get(T.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+B,we.__webglTexture,Q)}else if(xe){const we=B;for(let Ee=0;Ee<T.textures.length;Ee++){const Ve=Xe.get(T.textures[Ee]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+Ee,Ve.__webglTexture,Q,we)}}else if(T!==null&&Q!==0){const we=Xe.get(T.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,we.__webglTexture,Q)}W=-1};function Cu(T){const B=Xe.get(T);return(B.__readFormat!==T.format||B.__readType!==T.type)&&(B.__readFormat=T.format,B.__readType=T.type,B.__formatReadable=kt.textureFormatReadable(T.format),B.__typeReadable=kt.textureTypeReadable(T.type)),B}this.readRenderTargetPixels=function(T,B,Q,q,K,xe,Le,we=0){if(!(T&&T.isWebGLRenderTarget)){yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ee=Xe.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Le!==void 0&&(Ee=Ee[Le]),Array.isArray(Ee)&&(Ee=Ee[0]),Ee){const Ve=me.getBoundFramebuffer(z.READ_FRAMEBUFFER);me.bindFramebuffer(z.READ_FRAMEBUFFER,Ee);try{const Ke=T.textures[we],ft=Ke.format,Be=Ke.type;T.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+we);const ut=Cu(Ke);if(ut.__formatReadable===!1){yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ut.__typeReadable===!1){yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=T.width-q&&Q>=0&&Q<=T.height-K&&z.readPixels(B,Q,q,K,re.convert(ft),re.convert(Be),xe)}finally{me.bindFramebuffer(z.READ_FRAMEBUFFER,Ve)}}},this.readRenderTargetPixelsAsync=async function(T,B,Q,q,K,xe,Le,we=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ee=Xe.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Le!==void 0&&(Ee=Ee[Le]),Array.isArray(Ee)&&(Ee=Ee[0]),Ee)if(B>=0&&B<=T.width-q&&Q>=0&&Q<=T.height-K){const Ve=me.getBoundFramebuffer(z.READ_FRAMEBUFFER);me.bindFramebuffer(z.READ_FRAMEBUFFER,Ee);const Ke=T.textures[we],ft=Ke.format,Be=Ke.type;T.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+we);const ut=Cu(Ke);if(ut.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ut.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Wt=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,Wt),z.bufferData(z.PIXEL_PACK_BUFFER,xe.byteLength,z.STREAM_READ),z.readPixels(B,Q,q,K,re.convert(ft),re.convert(Be),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),me.bindFramebuffer(z.READ_FRAMEBUFFER,Ve);const Dt=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await w0(z,Dt,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,Wt),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,xe),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(Wt),z.deleteSync(Dt),xe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,B=null,Q=0){const q=Math.pow(2,-Q),K=Math.floor(T.image.width*q),xe=Math.floor(T.image.height*q),Le=B!==null?B.x:0,we=B!==null?B.y:0;Ye.setTexture2D(T,0),me.activeTexture(z.TEXTURE0),z.copyTexSubImage2D(z.TEXTURE_2D,Q,0,0,Le,we,K,xe),me.unbindTexture()},this.copyTextureToTexture=function(T,B,Q=null,q=null,K=0,xe=0){let Le,we,Ee,Ve,Ke,ft,Be,ut,Wt;const Dt=T.isCompressedTexture?T.mipmaps[xe]:T.image;if(Q!==null)Le=Q.max.x-Q.min.x,we=Q.max.y-Q.min.y,Ee=Q.isBox3?Q.max.z-Q.min.z:1,Ve=Q.min.x,Ke=Q.min.y,ft=Q.isBox3?Q.min.z:0;else{const vt=Math.pow(2,-K);Le=Math.floor(T.width*vt),we=Math.floor(T.height*vt),T.isDataArrayTexture?Ee=Dt.depth:T.isData3DTexture?Ee=Math.floor(Dt.depth*vt):Ee=1,Ve=0,Ke=0,ft=0}q!==null?(Be=q.x,ut=q.y,Wt=q.z):(Be=0,ut=0,Wt=0);const Lt=re.convert(B.format),_n=re.convert(B.type);let Ne;B.isData3DTexture?(Ye.setTexture3D(B,0),Ne=z.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(Ye.setTexture2DArray(B,0),Ne=z.TEXTURE_2D_ARRAY):(Ye.setTexture2D(B,0),Ne=z.TEXTURE_2D),me.activeTexture(z.TEXTURE0),me.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,B.flipY),me.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),me.pixelStorei(z.UNPACK_ALIGNMENT,B.unpackAlignment);const En=me.getParameter(z.UNPACK_ROW_LENGTH),Mt=me.getParameter(z.UNPACK_IMAGE_HEIGHT),Ps=me.getParameter(z.UNPACK_SKIP_PIXELS),vn=me.getParameter(z.UNPACK_SKIP_ROWS),Fr=me.getParameter(z.UNPACK_SKIP_IMAGES);me.pixelStorei(z.UNPACK_ROW_LENGTH,Dt.width),me.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Dt.height),me.pixelStorei(z.UNPACK_SKIP_PIXELS,Ve),me.pixelStorei(z.UNPACK_SKIP_ROWS,Ke),me.pixelStorei(z.UNPACK_SKIP_IMAGES,ft);const rs=T.isDataArrayTexture||T.isData3DTexture,Is=B.isDataArrayTexture||B.isData3DTexture;if(T.isDepthTexture){const vt=Xe.get(T),cn=Xe.get(B),ai=Xe.get(vt.__renderTarget),Ot=Xe.get(cn.__renderTarget);me.bindFramebuffer(z.READ_FRAMEBUFFER,ai.__webglFramebuffer),me.bindFramebuffer(z.DRAW_FRAMEBUFFER,Ot.__webglFramebuffer);for(let nn=0;nn<Ee;nn++)rs&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Xe.get(T).__webglTexture,K,ft+nn),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Xe.get(B).__webglTexture,xe,Wt+nn)),z.blitFramebuffer(Ve,Ke,Ve+Le,Ke+we,Be,ut,Be+Le,ut+we,z.DEPTH_BUFFER_BIT,z.NEAREST);me.bindFramebuffer(z.READ_FRAMEBUFFER,null),me.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(K!==0||T.isRenderTargetTexture||Xe.has(T)){const vt=Xe.get(T),cn=Xe.get(B);me.bindFramebuffer(z.READ_FRAMEBUFFER,N),me.bindFramebuffer(z.DRAW_FRAMEBUFFER,V);for(let ai=0;ai<Ee;ai++)rs?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,vt.__webglTexture,K,ft+ai):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,vt.__webglTexture,K),Is?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,cn.__webglTexture,xe,Wt+ai):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,cn.__webglTexture,xe),K!==0?z.blitFramebuffer(Ve,Ke,Ve+Le,Ke+we,Be,ut,Be+Le,ut+we,z.COLOR_BUFFER_BIT,z.NEAREST):Is?z.copyTexSubImage3D(Ne,xe,Be,ut,Wt+ai,Ve,Ke,Le,we):z.copyTexSubImage2D(Ne,xe,Be,ut,Ve,Ke,Le,we);me.bindFramebuffer(z.READ_FRAMEBUFFER,null),me.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else Is?T.isDataTexture||T.isData3DTexture?z.texSubImage3D(Ne,xe,Be,ut,Wt,Le,we,Ee,Lt,_n,Dt.data):B.isCompressedArrayTexture?z.compressedTexSubImage3D(Ne,xe,Be,ut,Wt,Dt.width,Dt.height,Ee,Lt,Dt.data):z.texSubImage3D(Ne,xe,Be,ut,Wt,Le,we,Ee,Lt,_n,Dt):T.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,xe,Be,ut,Le,we,Lt,_n,Dt.data):T.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,xe,Be,ut,Dt.width,Dt.height,Lt,Dt.data):z.texSubImage2D(z.TEXTURE_2D,xe,Be,ut,Le,we,Lt,_n,Dt);me.pixelStorei(z.UNPACK_ROW_LENGTH,En),me.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Mt),me.pixelStorei(z.UNPACK_SKIP_PIXELS,Ps),me.pixelStorei(z.UNPACK_SKIP_ROWS,vn),me.pixelStorei(z.UNPACK_SKIP_IMAGES,Fr),xe===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0&&z.generateMipmap(Ne),me.unbindTexture()},this.initRenderTarget=function(T){Xe.get(T).__webglFramebuffer===void 0&&Ye.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Ye.setTextureCube(T,0):T.isData3DTexture?Ye.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Ye.setTexture2DArray(T,0):Ye.setTexture2D(T,0),me.unbindTexture()},this.resetState=function(){G=0,D=0,X=null,me.reset(),oe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return hi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=gt._getDrawingBufferColorSpace(e),t.unpackColorSpace=gt._getUnpackColorSpace()}}const vx=JSON.parse('[{"id":"veg_01","name":"土豆","category":"veg","categoryZh":"后院果蔬","seasons":"春秋","flavor":{"xian":1,"xiang":1},"basePrice":3,"unlockStage":1,"source":"种地","prank":false},{"id":"veg_02","name":"西红柿","category":"veg","categoryZh":"后院果蔬","seasons":"夏","flavor":{"xian":2,"tian":1,"suan":1},"basePrice":3,"unlockStage":1,"source":"种地","prank":false},{"id":"veg_03","name":"红辣椒","category":"veg","categoryZh":"后院果蔬","seasons":"夏秋","flavor":{"la":3},"basePrice":4,"unlockStage":2,"source":"种地","prank":false},{"id":"veg_04","name":"黄瓜","category":"veg","categoryZh":"后院果蔬","seasons":"夏","flavor":{"cui":2},"basePrice":3,"unlockStage":2,"source":"种地","prank":false},{"id":"veg_05","name":"豌豆","category":"veg","categoryZh":"后院果蔬","seasons":"春","flavor":{"tian":1,"xian":1},"basePrice":3,"unlockStage":2,"source":"种地","prank":false},{"id":"veg_06","name":"白萝卜","category":"veg","categoryZh":"后院果蔬","seasons":"冬","flavor":{"cui":1,"tian":1},"basePrice":3,"unlockStage":2,"source":"种地","prank":false},{"id":"veg_07","name":"胡萝卜","category":"veg","categoryZh":"后院果蔬","seasons":"秋冬","flavor":{"tian":2,"cui":1},"basePrice":3,"unlockStage":1,"source":"种地","prank":false},{"id":"veg_08","name":"甜玉米","category":"veg","categoryZh":"后院果蔬","seasons":"秋","flavor":{"tian":3},"basePrice":4,"unlockStage":2,"source":"种地","prank":false},{"id":"veg_09","name":"紫薯","category":"veg","categoryZh":"后院果蔬","seasons":"秋","flavor":{"tian":2},"basePrice":4,"unlockStage":3,"source":"种地","prank":false},{"id":"veg_10","name":"冬瓜","category":"veg","categoryZh":"后院果蔬","seasons":"夏","flavor":{"xian":1},"basePrice":3,"unlockStage":3,"source":"种地","prank":false},{"id":"veg_11","name":"脆藕","category":"veg","categoryZh":"后院果蔬","seasons":"冬","flavor":{"cui":3},"basePrice":5,"unlockStage":3,"source":"种地","prank":false},{"id":"veg_12","name":"娃娃菜","category":"veg","categoryZh":"后院果蔬","seasons":"冬","flavor":{"xian":1,"cui":1},"basePrice":3,"unlockStage":2,"source":"种地","prank":false},{"id":"veg_13","name":"大白菜","category":"veg","categoryZh":"后院果蔬","seasons":"冬","flavor":{"xian":1},"basePrice":2,"unlockStage":1,"source":"种地","prank":false},{"id":"veg_14","name":"生菜","category":"veg","categoryZh":"后院果蔬","seasons":"春","flavor":{"cui":2},"basePrice":2,"unlockStage":1,"source":"种地","prank":false},{"id":"veg_15","name":"油麦菜","category":"veg","categoryZh":"后院果蔬","seasons":"春","flavor":{"cui":1},"basePrice":2,"unlockStage":2,"source":"种地","prank":false},{"id":"veg_16","name":"花菜","category":"veg","categoryZh":"后院果蔬","seasons":"秋冬","flavor":{"xian":1,"cui":1},"basePrice":3,"unlockStage":2,"source":"种地","prank":false},{"id":"veg_17","name":"西兰花","category":"veg","categoryZh":"后院果蔬","seasons":"春冬","flavor":{"xian":1,"cui":1},"basePrice":4,"unlockStage":2,"source":"种地","prank":false},{"id":"veg_18","name":"小葱","category":"veg","categoryZh":"后院果蔬","seasons":"四季","flavor":{"xiang":1},"basePrice":1,"unlockStage":1,"source":"种地","prank":false},{"id":"veg_19","name":"香菜","category":"veg","categoryZh":"后院果蔬","seasons":"四季","flavor":{"xiang":1},"basePrice":1,"unlockStage":1,"source":"种地","prank":false},{"id":"veg_20","name":"洋葱","category":"veg","categoryZh":"后院果蔬","seasons":"春","flavor":{"tian":1,"xiang":1},"basePrice":2,"unlockStage":2,"source":"种地","prank":false},{"id":"veg_21","name":"生姜","category":"veg","categoryZh":"后院果蔬","seasons":"秋","flavor":{"la":1,"xiang":1},"basePrice":2,"unlockStage":2,"source":"种地","prank":false},{"id":"veg_22","name":"草莓","category":"veg","categoryZh":"后院果蔬","seasons":"春","flavor":{"tian":3,"suan":1},"basePrice":6,"unlockStage":1,"source":"种地","prank":false},{"id":"veg_23","name":"西瓜","category":"veg","categoryZh":"后院果蔬","seasons":"夏","flavor":{"tian":3},"basePrice":8,"unlockStage":2,"source":"种地","prank":false},{"id":"veg_24","name":"哈密瓜","category":"veg","categoryZh":"后院果蔬","seasons":"夏","flavor":{"tian":3},"basePrice":8,"unlockStage":3,"source":"种地","prank":false},{"id":"grain_01","name":"小麦","category":"grain","categoryZh":"粮油豆制","seasons":"秋","flavor":{"tian":1},"basePrice":2,"unlockStage":1,"source":"种地","prank":false},{"id":"grain_02","name":"水稻","category":"grain","categoryZh":"粮油豆制","seasons":"秋","flavor":{"tian":1},"basePrice":2,"unlockStage":1,"source":"种地","prank":false},{"id":"grain_03","name":"糯米","category":"grain","categoryZh":"粮油豆制","seasons":"秋","flavor":{"tian":2},"basePrice":3,"unlockStage":3,"source":"种地","prank":false},{"id":"grain_04","name":"黄豆","category":"grain","categoryZh":"粮油豆制","seasons":"夏","flavor":{"xian":1,"xiang":1},"basePrice":2,"unlockStage":2,"source":"种地","prank":false},{"id":"grain_05","name":"红豆","category":"grain","categoryZh":"粮油豆制","seasons":"夏","flavor":{"tian":2},"basePrice":3,"unlockStage":2,"source":"种地","prank":false},{"id":"grain_06","name":"绿豆","category":"grain","categoryZh":"粮油豆制","seasons":"夏","flavor":{"tian":1},"basePrice":3,"unlockStage":2,"source":"种地","prank":false},{"id":"grain_07","name":"燕麦","category":"grain","categoryZh":"粮油豆制","seasons":"春","flavor":{"tian":1,"xiang":1},"basePrice":3,"unlockStage":3,"source":"种地","prank":false},{"id":"grain_08","name":"面粉","category":"grain","categoryZh":"粮油豆制","seasons":"-","flavor":{"tian":1},"basePrice":3,"unlockStage":1,"source":"石磨:小麦","prank":false},{"id":"grain_09","name":"手擀面","category":"grain","categoryZh":"粮油豆制","seasons":"-","flavor":{"xiang":1},"basePrice":4,"unlockStage":2,"source":"案板:面粉","prank":false},{"id":"grain_10","name":"米线","category":"grain","categoryZh":"粮油豆制","seasons":"-","flavor":{"xian":1},"basePrice":4,"unlockStage":3,"source":"石磨:水稻","prank":false},{"id":"grain_11","name":"红薯粉丝","category":"grain","categoryZh":"粮油豆制","seasons":"-","flavor":{"xian":1},"basePrice":4,"unlockStage":2,"source":"石磨:紫薯","prank":false},{"id":"grain_12","name":"年糕","category":"grain","categoryZh":"粮油豆制","seasons":"-","flavor":{"tian":1},"basePrice":5,"unlockStage":3,"source":"石磨:糯米","prank":false},{"id":"grain_13","name":"水豆腐","category":"grain","categoryZh":"粮油豆制","seasons":"-","flavor":{"xian":1},"basePrice":3,"unlockStage":2,"source":"石磨:黄豆","prank":false},{"id":"grain_14","name":"豆皮","category":"grain","categoryZh":"粮油豆制","seasons":"-","flavor":{"xian":1,"cui":1},"basePrice":4,"unlockStage":2,"source":"石磨:黄豆","prank":false},{"id":"grain_15","name":"腐竹","category":"grain","categoryZh":"粮油豆制","seasons":"-","flavor":{"xian":1,"xiang":1},"basePrice":4,"unlockStage":3,"source":"石磨:黄豆","prank":false},{"id":"grain_16","name":"炸响铃卷","category":"grain","categoryZh":"粮油豆制","seasons":"-","flavor":{"cui":3},"basePrice":6,"unlockStage":3,"source":"油锅:豆皮","prank":false},{"id":"grain_17","name":"魔芋结","category":"grain","categoryZh":"粮油豆制","seasons":"-","flavor":{"cui":2},"basePrice":4,"unlockStage":3,"source":"集市","prank":false},{"id":"meat_01","name":"五花肉","category":"meat","categoryZh":"畜牧肉蛋","seasons":"四季","flavor":{"xiang":3,"xian":1},"basePrice":8,"unlockStage":2,"source":"肉铺","prank":false},{"id":"meat_02","name":"排骨","category":"meat","categoryZh":"畜牧肉蛋","seasons":"四季","flavor":{"xian":2,"xiang":2},"basePrice":10,"unlockStage":2,"source":"肉铺","prank":false},{"id":"meat_03","name":"猪脚","category":"meat","categoryZh":"畜牧肉蛋","seasons":"四季","flavor":{"xiang":3},"basePrice":9,"unlockStage":3,"source":"肉铺","prank":false},{"id":"meat_04","name":"牛腩","category":"meat","categoryZh":"畜牧肉蛋","seasons":"四季","flavor":{"xian":3,"xiang":2},"basePrice":12,"unlockStage":2,"source":"肉铺","prank":false},{"id":"meat_05","name":"肥牛卷","category":"meat","categoryZh":"畜牧肉蛋","seasons":"四季","flavor":{"xiang":3,"xian":2},"basePrice":12,"unlockStage":3,"source":"切肉机:牛腩","prank":false},{"id":"meat_06","name":"羊肉卷","category":"meat","categoryZh":"畜牧肉蛋","seasons":"四季","flavor":{"xiang":3,"xian":1},"basePrice":12,"unlockStage":3,"source":"切肉机","prank":false},{"id":"meat_07","name":"鸡腿肉","category":"meat","categoryZh":"畜牧肉蛋","seasons":"四季","flavor":{"xian":3,"xiang":1},"basePrice":7,"unlockStage":2,"source":"养殖:鸡","prank":false},{"id":"meat_08","name":"鸭肉","category":"meat","categoryZh":"畜牧肉蛋","seasons":"四季","flavor":{"xian":2,"xiang":2},"basePrice":8,"unlockStage":3,"source":"养殖:鸭","prank":false},{"id":"meat_09","name":"鸡爪","category":"meat","categoryZh":"畜牧肉蛋","seasons":"四季","flavor":{"xiang":2},"basePrice":5,"unlockStage":2,"source":"养殖:鸡","prank":false},{"id":"meat_10","name":"鸭翅","category":"meat","categoryZh":"畜牧肉蛋","seasons":"四季","flavor":{"xiang":2},"basePrice":6,"unlockStage":3,"source":"养殖:鸭","prank":false},{"id":"meat_11","name":"鸭掌","category":"meat","categoryZh":"畜牧肉蛋","seasons":"四季","flavor":{"cui":2},"basePrice":6,"unlockStage":3,"source":"养殖:鸭","prank":false},{"id":"meat_12","name":"毛肚","category":"meat","categoryZh":"畜牧肉蛋","seasons":"四季","flavor":{"cui":3},"basePrice":10,"unlockStage":3,"source":"肉铺","prank":false},{"id":"meat_13","name":"黄喉","category":"meat","categoryZh":"畜牧肉蛋","seasons":"四季","flavor":{"cui":3},"basePrice":10,"unlockStage":4,"source":"肉铺","prank":false},{"id":"meat_14","name":"鸭血","category":"meat","categoryZh":"畜牧肉蛋","seasons":"四季","flavor":{"xian":2},"basePrice":5,"unlockStage":3,"source":"肉铺","prank":false},{"id":"meat_15","name":"猪大肠","category":"meat","categoryZh":"畜牧肉蛋","seasons":"四季","flavor":{"xiang":3},"basePrice":8,"unlockStage":4,"source":"肉铺","prank":false},{"id":"meat_16","name":"鸡胗","category":"meat","categoryZh":"畜牧肉蛋","seasons":"四季","flavor":{"cui":2,"xian":1},"basePrice":6,"unlockStage":3,"source":"养殖:鸡","prank":false},{"id":"meat_17","name":"手打牛肉丸","category":"meat","categoryZh":"畜牧肉蛋","seasons":"-","flavor":{"xian":2,"cui":1},"basePrice":9,"unlockStage":3,"source":"案板:牛腩","prank":false},{"id":"meat_18","name":"小酥肉","category":"meat","categoryZh":"畜牧肉蛋","seasons":"-","flavor":{"xiang":2,"cui":2},"basePrice":8,"unlockStage":2,"source":"油锅:五花肉","prank":false},{"id":"meat_19","name":"午餐肉","category":"meat","categoryZh":"畜牧肉蛋","seasons":"-","flavor":{"xiang":2},"basePrice":6,"unlockStage":3,"source":"集市","prank":false},{"id":"meat_20","name":"鸡蛋","category":"meat","categoryZh":"畜牧肉蛋","seasons":"四季","flavor":{"xian":2},"basePrice":2,"unlockStage":1,"source":"养殖:鸡","prank":false},{"id":"meat_21","name":"鹌鹑蛋","category":"meat","categoryZh":"畜牧肉蛋","seasons":"四季","flavor":{"xian":1},"basePrice":3,"unlockStage":3,"source":"养殖:鹌鹑","prank":false},{"id":"meat_22","name":"鹅蛋","category":"meat","categoryZh":"畜牧肉蛋","seasons":"四季","flavor":{"xian":2},"basePrice":5,"unlockStage":4,"source":"养殖:鹅","prank":false},{"id":"meat_23","name":"鲜牛奶","category":"meat","categoryZh":"畜牧肉蛋","seasons":"四季","flavor":{"tian":2,"xiang":1},"basePrice":4,"unlockStage":2,"source":"养殖:牛","prank":false},{"id":"meat_24","name":"黄油","category":"meat","categoryZh":"畜牧肉蛋","seasons":"-","flavor":{"xiang":3},"basePrice":6,"unlockStage":3,"source":"搅拌桶:鲜牛奶","prank":false},{"id":"meat_25","name":"发酵芝士","category":"meat","categoryZh":"畜牧肉蛋","seasons":"-","flavor":{"xiang":3,"suan":1},"basePrice":8,"unlockStage":3,"source":"发酵桶:鲜牛奶","prank":false},{"id":"sea_01","name":"三文鱼","category":"sea","categoryZh":"鱼塘海鲜","seasons":"秋冬","flavor":{"xian":3,"xiang":2},"basePrice":18,"unlockStage":3,"source":"远海栈桥","prank":false},{"id":"sea_02","name":"银鳕鱼","category":"sea","categoryZh":"鱼塘海鲜","seasons":"冬","flavor":{"xian":3},"basePrice":18,"unlockStage":4,"source":"远海栈桥","prank":false},{"id":"sea_03","name":"海鲈鱼","category":"sea","categoryZh":"鱼塘海鲜","seasons":"四季","flavor":{"xian":3},"basePrice":12,"unlockStage":3,"source":"东海浅滩","prank":false},{"id":"sea_04","name":"带鱼","category":"sea","categoryZh":"鱼塘海鲜","seasons":"秋冬","flavor":{"xian":2,"xiang":1},"basePrice":10,"unlockStage":3,"source":"东海浅滩","prank":false},{"id":"sea_05","name":"金枪鱼","category":"sea","categoryZh":"鱼塘海鲜","seasons":"夏","flavor":{"xian":3,"xiang":1},"basePrice":22,"unlockStage":4,"source":"远海栈桥","prank":false},{"id":"sea_06","name":"鱼籽","category":"sea","categoryZh":"鱼塘海鲜","seasons":"-","flavor":{"xian":2,"cui":1},"basePrice":8,"unlockStage":3,"source":"处理鱼获","prank":false},{"id":"sea_07","name":"手打鱼丸","category":"sea","categoryZh":"鱼塘海鲜","seasons":"-","flavor":{"xian":2,"cui":1},"basePrice":8,"unlockStage":3,"source":"案板:海鲈鱼","prank":false},{"id":"sea_08","name":"大明虾","category":"sea","categoryZh":"鱼塘海鲜","seasons":"夏","flavor":{"xian":3,"tian":1},"basePrice":12,"unlockStage":3,"source":"东海浅滩","prank":false},{"id":"sea_09","name":"小龙虾","category":"sea","categoryZh":"鱼塘海鲜","seasons":"夏秋","flavor":{"xian":2},"basePrice":8,"unlockStage":2,"source":"后院鱼塘","prank":false},{"id":"sea_10","name":"梭子蟹","category":"sea","categoryZh":"鱼塘海鲜","seasons":"秋","flavor":{"xian":3,"tian":1},"basePrice":16,"unlockStage":3,"source":"东海浅滩","prank":false},{"id":"sea_11","name":"蟹黄膏","category":"sea","categoryZh":"鱼塘海鲜","seasons":"-","flavor":{"xian":3,"xiang":2},"basePrice":20,"unlockStage":4,"source":"处理:梭子蟹","prank":false},{"id":"sea_12","name":"手打虾滑","category":"sea","categoryZh":"鱼塘海鲜","seasons":"-","flavor":{"xian":2,"cui":1},"basePrice":10,"unlockStage":3,"source":"案板:大明虾","prank":false},{"id":"sea_13","name":"蟹柳","category":"sea","categoryZh":"鱼塘海鲜","seasons":"-","flavor":{"xian":1,"tian":1},"basePrice":5,"unlockStage":3,"source":"集市","prank":false},{"id":"sea_14","name":"扇贝","category":"sea","categoryZh":"鱼塘海鲜","seasons":"四季","flavor":{"xian":3},"basePrice":10,"unlockStage":3,"source":"赶海","prank":false},{"id":"sea_15","name":"花甲","category":"sea","categoryZh":"鱼塘海鲜","seasons":"四季","flavor":{"xian":2},"basePrice":6,"unlockStage":3,"source":"赶海","prank":false},{"id":"sea_16","name":"田螺","category":"sea","categoryZh":"鱼塘海鲜","seasons":"四季","flavor":{"xian":2},"basePrice":4,"unlockStage":1,"source":"后院鱼塘","prank":false},{"id":"sea_17","name":"生蚝","category":"sea","categoryZh":"鱼塘海鲜","seasons":"秋冬","flavor":{"xian":3},"basePrice":12,"unlockStage":4,"source":"赶海","prank":false},{"id":"sea_18","name":"鱿鱼须","category":"sea","categoryZh":"鱼塘海鲜","seasons":"夏","flavor":{"xian":2,"cui":2},"basePrice":9,"unlockStage":3,"source":"东海浅滩","prank":false},{"id":"sea_19","name":"海带","category":"sea","categoryZh":"鱼塘海鲜","seasons":"四季","flavor":{"xian":1},"basePrice":3,"unlockStage":3,"source":"赶海","prank":false},{"id":"wild_01","name":"香菇","category":"wild","categoryZh":"山野果林","seasons":"四季","flavor":{"xian":3},"basePrice":4,"unlockStage":1,"source":"森林","prank":false},{"id":"wild_02","name":"金针菇","category":"wild","categoryZh":"山野果林","seasons":"四季","flavor":{"xian":1,"cui":2},"basePrice":3,"unlockStage":2,"source":"森林","prank":false},{"id":"wild_03","name":"黑木耳","category":"wild","categoryZh":"山野果林","seasons":"四季","flavor":{"cui":2},"basePrice":3,"unlockStage":2,"source":"森林","prank":false},{"id":"wild_04","name":"口蘑","category":"wild","categoryZh":"山野果林","seasons":"春秋","flavor":{"xian":2},"basePrice":4,"unlockStage":3,"source":"森林","prank":false},{"id":"wild_05","name":"杏鲍菇","category":"wild","categoryZh":"山野果林","seasons":"秋","flavor":{"xian":2,"cui":1},"basePrice":4,"unlockStage":3,"source":"森林","prank":false},{"id":"wild_06","name":"松茸","category":"wild","categoryZh":"山野果林","seasons":"秋","flavor":{"xian":4},"basePrice":30,"unlockStage":4,"source":"森林深处","prank":false},{"id":"wild_07","name":"黑松露","category":"wild","categoryZh":"山野果林","seasons":"秋冬","flavor":{"xian":3,"xiang":3},"basePrice":40,"unlockStage":5,"source":"小狗寻宝","prank":false},{"id":"wild_08","name":"春笋","category":"wild","categoryZh":"山野果林","seasons":"春","flavor":{"cui":3,"xian":1},"basePrice":6,"unlockStage":3,"source":"森林","prank":false},{"id":"wild_09","name":"苹果","category":"wild","categoryZh":"山野果林","seasons":"秋","flavor":{"tian":2,"suan":1},"basePrice":4,"unlockStage":2,"source":"果树","prank":false},{"id":"wild_10","name":"蜜橘","category":"wild","categoryZh":"山野果林","seasons":"冬","flavor":{"tian":2,"suan":1},"basePrice":4,"unlockStage":2,"source":"果树","prank":false},{"id":"wild_11","name":"西柚","category":"wild","categoryZh":"山野果林","seasons":"冬","flavor":{"suan":2,"tian":1},"basePrice":5,"unlockStage":3,"source":"果树","prank":false},{"id":"wild_12","name":"猕猴桃","category":"wild","categoryZh":"山野果林","seasons":"秋","flavor":{"suan":2,"tian":2},"basePrice":5,"unlockStage":3,"source":"果树","prank":false},{"id":"wild_13","name":"大芒果","category":"wild","categoryZh":"山野果林","seasons":"夏","flavor":{"tian":3},"basePrice":7,"unlockStage":3,"source":"果树","prank":false},{"id":"wild_14","name":"水蜜桃","category":"wild","categoryZh":"山野果林","seasons":"夏","flavor":{"tian":3},"basePrice":6,"unlockStage":3,"source":"果树","prank":false},{"id":"wild_15","name":"樱桃","category":"wild","categoryZh":"山野果林","seasons":"春","flavor":{"tian":2,"suan":1},"basePrice":8,"unlockStage":3,"source":"果树","prank":false},{"id":"wild_16","name":"金枕榴莲","category":"wild","categoryZh":"山野果林","seasons":"夏","flavor":{"tian":3,"xiang":2},"basePrice":25,"unlockStage":4,"source":"南方商人","prank":false},{"id":"wild_17","name":"椰子","category":"wild","categoryZh":"山野果林","seasons":"夏","flavor":{"tian":2},"basePrice":6,"unlockStage":3,"source":"海滩","prank":false},{"id":"wild_18","name":"柠檬","category":"wild","categoryZh":"山野果林","seasons":"四季","flavor":{"suan":3},"basePrice":3,"unlockStage":2,"source":"果树","prank":false},{"id":"wild_19","name":"蓝莓","category":"wild","categoryZh":"山野果林","seasons":"夏","flavor":{"tian":2,"suan":1},"basePrice":6,"unlockStage":3,"source":"森林","prank":false},{"id":"wild_20","name":"山楂","category":"wild","categoryZh":"山野果林","seasons":"秋","flavor":{"suan":3},"basePrice":3,"unlockStage":3,"source":"森林","prank":false},{"id":"wild_21","name":"野蜂蜜","category":"wild","categoryZh":"山野果林","seasons":"春夏","flavor":{"tian":4},"basePrice":8,"unlockStage":3,"source":"蜂箱","prank":false},{"id":"wild_22","name":"咖啡豆","category":"wild","categoryZh":"山野果林","seasons":"四季","flavor":{"xiang":3},"basePrice":6,"unlockStage":3,"source":"温室","prank":false},{"id":"wild_23","name":"鲜茶叶","category":"wild","categoryZh":"山野果林","seasons":"春","flavor":{"xiang":2},"basePrice":4,"unlockStage":2,"source":"茶树","prank":false},{"id":"seasoning_01","name":"海盐","category":"seasoning","categoryZh":"底料调味","seasons":"-","flavor":{"xian":1},"basePrice":1,"unlockStage":1,"source":"杂货铺","prank":false},{"id":"seasoning_02","name":"蔗糖","category":"seasoning","categoryZh":"底料调味","seasons":"-","flavor":{"tian":2},"basePrice":1,"unlockStage":1,"source":"杂货铺","prank":false},{"id":"seasoning_03","name":"酱油","category":"seasoning","categoryZh":"底料调味","seasons":"-","flavor":{"xian":2},"basePrice":2,"unlockStage":1,"source":"发酵桶:黄豆","prank":false},{"id":"seasoning_04","name":"香醋","category":"seasoning","categoryZh":"底料调味","seasons":"-","flavor":{"suan":3},"basePrice":2,"unlockStage":2,"source":"发酵桶:糯米","prank":false},{"id":"seasoning_05","name":"猪油","category":"seasoning","categoryZh":"底料调味","seasons":"-","flavor":{"xiang":3},"basePrice":2,"unlockStage":1,"source":"熬油:五花肉","prank":false},{"id":"seasoning_06","name":"红油辣子","category":"seasoning","categoryZh":"底料调味","seasons":"-","flavor":{"la":3,"xiang":2},"basePrice":3,"unlockStage":2,"source":"炒锅:红辣椒","prank":false},{"id":"seasoning_07","name":"花椒香料","category":"seasoning","categoryZh":"底料调味","seasons":"-","flavor":{"la":2,"xiang":2},"basePrice":3,"unlockStage":2,"source":"杂货铺","prank":false},{"id":"seasoning_08","name":"韩式春酱","category":"seasoning","categoryZh":"底料调味","seasons":"-","flavor":{"xian":2,"tian":1},"basePrice":4,"unlockStage":3,"source":"杂货铺","prank":false},{"id":"seasoning_09","name":"咖喱块","category":"seasoning","categoryZh":"底料调味","seasons":"-","flavor":{"la":1,"xiang":3},"basePrice":4,"unlockStage":3,"source":"杂货铺","prank":false},{"id":"seasoning_10","name":"酸笋","category":"seasoning","categoryZh":"底料调味","seasons":"-","flavor":{"suan":3},"basePrice":3,"unlockStage":4,"source":"发酵桶:春笋","prank":false},{"id":"seasoning_11","name":"牛油麻辣锅底","category":"seasoning","categoryZh":"底料调味","seasons":"-","flavor":{"la":4,"xiang":3},"basePrice":10,"unlockStage":3,"source":"炒锅:红辣椒+黄油","prank":false},{"id":"seasoning_12","name":"浓白骨汤底","category":"seasoning","categoryZh":"底料调味","seasons":"-","flavor":{"xian":4},"basePrice":8,"unlockStage":3,"source":"大铜锅:排骨","prank":false},{"id":"seasoning_13","name":"糟粕醋酸辣底","category":"seasoning","categoryZh":"底料调味","seasons":"-","flavor":{"suan":3,"la":2},"basePrice":8,"unlockStage":4,"source":"发酵桶:糯米","prank":false},{"id":"seasoning_14","name":"菌菇高汤底","category":"seasoning","categoryZh":"底料调味","seasons":"-","flavor":{"xian":4},"basePrice":8,"unlockStage":3,"source":"大铜锅:香菇+口蘑","prank":false},{"id":"rare_01","name":"发光浆果","category":"rare","categoryZh":"奇幻稀有","seasons":"-","flavor":{"tian":3},"basePrice":30,"unlockStage":4,"source":"深矿洞","prank":false},{"id":"rare_02","name":"岩浆火椒","category":"rare","categoryZh":"奇幻稀有","seasons":"-","flavor":{"la":5},"basePrice":35,"unlockStage":5,"source":"深矿洞岩浆层","prank":false},{"id":"rare_03","name":"冰晶薄荷","category":"rare","categoryZh":"奇幻稀有","seasons":"-","flavor":{"tian":1,"suan":1},"basePrice":30,"unlockStage":5,"source":"雪山冰窟","prank":false},{"id":"rare_04","name":"月光蘑菇","category":"rare","categoryZh":"奇幻稀有","seasons":"-","flavor":{"xian":4},"basePrice":30,"unlockStage":4,"source":"深夜森林","prank":false},{"id":"rare_05","name":"黄金胡萝卜","category":"rare","categoryZh":"奇幻稀有","seasons":"-","flavor":{"tian":4},"basePrice":50,"unlockStage":5,"source":"丰收祭坛","prank":false},{"id":"rare_06","name":"蜜汁琥珀","category":"rare","categoryZh":"奇幻稀有","seasons":"-","flavor":{"tian":5},"basePrice":40,"unlockStage":5,"source":"深夜精怪","prank":false},{"id":"rare_07","name":"迷雾茶芽","category":"rare","categoryZh":"奇幻稀有","seasons":"-","flavor":{"xiang":3},"basePrice":35,"unlockStage":5,"source":"迷雾森林","prank":false},{"id":"rare_08","name":"深海珍珠贝","category":"rare","categoryZh":"奇幻稀有","seasons":"-","flavor":{"xian":5},"basePrice":45,"unlockStage":5,"source":"矿洞暗河","prank":false},{"id":"rare_09","name":"星露花蜜","category":"rare","categoryZh":"奇幻稀有","seasons":"-","flavor":{"tian":5},"basePrice":45,"unlockStage":5,"source":"流星夜","prank":false},{"id":"rare_10","name":"幻彩跳跳糖","category":"rare","categoryZh":"奇幻稀有","seasons":"-","flavor":{"tian":3,"cui":3},"basePrice":30,"unlockStage":4,"source":"行脚商人","prank":false},{"id":"prank_01","name":"野生青椒","category":"prank","categoryZh":"整蛊黑暗","seasons":"-","flavor":{"la":1},"basePrice":0,"unlockStage":1,"source":"荒草丛","prank":true},{"id":"prank_02","name":"癞皮苦瓜","category":"prank","categoryZh":"整蛊黑暗","seasons":"-","flavor":{"suan":1},"basePrice":0,"unlockStage":2,"source":"荒草丛","prank":true},{"id":"prank_03","name":"折耳根","category":"prank","categoryZh":"整蛊黑暗","seasons":"-","flavor":{"suan":1},"basePrice":0,"unlockStage":2,"source":"荒草丛","prank":true},{"id":"prank_04","name":"野香椿","category":"prank","categoryZh":"整蛊黑暗","seasons":"-","flavor":{"xiang":1},"basePrice":0,"unlockStage":3,"source":"荒草丛","prank":true},{"id":"prank_05","name":"毒土豆","category":"prank","categoryZh":"整蛊黑暗","seasons":"-","flavor":{"xian":1},"basePrice":0,"unlockStage":2,"source":"荒草丛","prank":true},{"id":"prank_06","name":"怪味臭蘑菇","category":"prank","categoryZh":"整蛊黑暗","seasons":"-","flavor":{"xian":1},"basePrice":0,"unlockStage":3,"source":"荒草丛","prank":true}]'),yx=[{id:"board",name:"木砧板 · 刀工台",unlockStage:1,ops:"切厚块 / 切薄片 / 切细丝 / 手工剁馅摔打",desc:"厚块耐炖吸汤，薄片快炒爽脆，细丝适合拌面凉拌，牛腩/海鲈鱼/大明虾剁打成手打丸子或虾滑"},{id:"mill",name:"石磨与擀面台",unlockStage:2,ops:"磨粉 / 擀面 / 压豆制",desc:"小麦→面粉→手擀面，水稻→米线，糯米→年糕，紫薯→红薯粉丝，黄豆→浓豆浆/卤水豆腐/豆皮/腐竹"},{id:"jar",name:"腌制陶瓮与拌料盆",unlockStage:2,ops:"码味腌制 / 醒面",desc:"肉禽下锅或上烤架前用酱油、生姜、花椒或野蜂蜜腌制，赋予「入味」工序标记"},{id:"slicer",name:"切肉刨片机与搅打桶",unlockStage:3,ops:"薄切刨卷 / 搅打乳脂",desc:"牛腩→肥牛卷、羊肉卷；鲜牛奶搅打→黄油"},{id:"oilpot",name:"熬油与底料小锅",unlockStage:2,ops:"熬油 / 泼辣子 / 吊高汤",desc:"五花肉熬猪油（附赠猪油渣），红辣椒泼红油辣子，黄油炒辣料熬牛油麻辣锅底，吊浓白骨汤底与菌菇高汤底"}],xx=JSON.parse('[{"id":"campfire_01","name":"番茄炒蛋","station":"campfire","stationZh":"营火铁锅","need":["veg_02","meat_20"],"needZh":"西红柿 鸡蛋","unlockStage":1,"basePrice":22,"buff":null,"feast":false},{"id":"campfire_02","name":"番茄土豆汤","station":"campfire","stationZh":"营火铁锅","need":["veg_02","veg_01"],"needZh":"西红柿 土豆","unlockStage":1,"basePrice":18,"buff":null,"feast":false},{"id":"campfire_03","name":"白菜蛋花汤","station":"campfire","stationZh":"营火铁锅","need":["veg_13","meat_20"],"needZh":"大白菜 鸡蛋","unlockStage":1,"basePrice":16,"buff":null,"feast":false},{"id":"campfire_04","name":"胡萝卜土豆炖菜","station":"campfire","stationZh":"营火铁锅","need":["veg_07","veg_01","wild_01"],"needZh":"胡萝卜 土豆 香菇","unlockStage":1,"basePrice":20,"buff":null,"feast":false},{"id":"claypot_01","name":"土豆排骨炖粉条","station":"claypot","stationZh":"砂锅汤煲","need":["meat_02","veg_01","grain_11"],"needZh":"排骨 土豆 红薯粉丝","unlockStage":2,"basePrice":48,"buff":"暖胃驱寒","feast":false},{"id":"claypot_02","name":"秘制无青椒黄焖鸡","station":"claypot","stationZh":"砂锅汤煲","need":["meat_07","veg_01","wild_01","seasoning_03"],"needZh":"鸡腿肉 土豆 香菇 酱油","unlockStage":2,"basePrice":46,"buff":"暖胃驱寒","feast":false},{"id":"claypot_03","name":"浓汤番茄炖牛腩","station":"claypot","stationZh":"砂锅汤煲","need":["meat_04","veg_02","veg_01"],"needZh":"牛腩 西红柿 土豆","unlockStage":2,"basePrice":52,"buff":"大力牛腩","feast":false},{"id":"claypot_04","name":"酸汤肥牛金针菇","station":"claypot","stationZh":"砂锅汤煲","need":["meat_05","wild_02","seasoning_10"],"needZh":"肥牛卷 金针菇 酸笋","unlockStage":4,"basePrice":56,"buff":"喷火火箭","feast":false},{"id":"claypot_05","name":"菌菇老鸭煲","station":"claypot","stationZh":"砂锅汤煲","need":["meat_08","seasoning_14","wild_04"],"needZh":"鸭肉 菌菇高汤底 口蘑","unlockStage":3,"basePrice":62,"buff":"暖胃驱寒","feast":false},{"id":"claypot_06","name":"蒜蓉粉丝扇贝煲","station":"claypot","stationZh":"砂锅汤煲","need":["sea_14","grain_11","veg_18"],"needZh":"扇贝 红薯粉丝 小葱","unlockStage":3,"basePrice":64,"buff":"海神眷顾","feast":false},{"id":"claypot_07","name":"奶油海鲜浓汤","station":"claypot","stationZh":"砂锅汤煲","need":["meat_23","meat_24","sea_08","sea_14"],"needZh":"鲜牛奶 黄油 大明虾 扇贝","unlockStage":4,"basePrice":66,"buff":"海神眷顾","feast":false},{"id":"copperpot_01","name":"牛油满贯火锅","station":"copperpot","stationZh":"铜火锅与大蒸笼","need":["seasoning_11","grain_14","veg_01","meat_05"],"needZh":"牛油麻辣锅底 豆皮 土豆 肥牛卷","unlockStage":3,"basePrice":88,"buff":"喷火火箭","feast":true},{"id":"copperpot_02","name":"浓香骨汤火锅","station":"copperpot","stationZh":"铜火锅与大蒸笼","need":["seasoning_12","veg_12","meat_06","grain_14"],"needZh":"浓白骨汤底 娃娃菜 羊肉卷 豆皮","unlockStage":3,"basePrice":76,"buff":"暖胃驱寒","feast":true},{"id":"copperpot_03","name":"暖胃猪肚鸡锅","station":"copperpot","stationZh":"铜火锅与大蒸笼","need":["seasoning_12","meat_07","veg_21","wild_01"],"needZh":"浓白骨汤底 鸡腿肉 生姜 香菇","unlockStage":3,"basePrice":70,"buff":"暖胃驱寒","feast":true},{"id":"copperpot_04","name":"糟粕醋海鲜锅","station":"copperpot","stationZh":"铜火锅与大蒸笼","need":["seasoning_13","sea_15","sea_08","sea_18"],"needZh":"糟粕醋酸辣底 花甲 大明虾 鱿鱼须","unlockStage":4,"basePrice":92,"buff":"海神眷顾","feast":true},{"id":"copperpot_05","name":"韩式年糕部队锅","station":"copperpot","stationZh":"铜火锅与大蒸笼","need":["seasoning_08","grain_12","meat_19","meat_25"],"needZh":"韩式春酱 年糕 午餐肉 发酵芝士","unlockStage":4,"basePrice":68,"buff":null,"feast":true},{"id":"copperpot_06","name":"寿喜烧肥牛锅","station":"copperpot","stationZh":"铜火锅与大蒸笼","need":["seasoning_03","seasoning_02","meat_05","meat_20"],"needZh":"酱油 蔗糖 肥牛卷 鸡蛋","unlockStage":4,"basePrice":72,"buff":null,"feast":true},{"id":"copperpot_07","name":"毛血旺大盆","station":"copperpot","stationZh":"铜火锅与大蒸笼","need":["meat_14","meat_12","meat_13","seasoning_06"],"needZh":"鸭血 毛肚 黄喉 红油辣子","unlockStage":4,"basePrice":80,"buff":"喷火火箭","feast":true},{"id":"copperpot_08","name":"麻辣小龙虾盆","station":"copperpot","stationZh":"铜火锅与大蒸笼","need":["sea_09","seasoning_06","seasoning_07"],"needZh":"小龙虾 红油辣子 花椒香料","unlockStage":2,"basePrice":70,"buff":"喷火火箭","feast":false},{"id":"copperpot_09","name":"迷之乱炖锅","station":"copperpot","stationZh":"铜火锅与大蒸笼","need":[],"needZh":"任意 + 任一整蛊食材","unlockStage":1,"basePrice":1,"buff":"试毒翻车","feast":false},{"id":"wok_01","name":"招牌土豆牛腩饭","station":"wok","stationZh":"大铁炒锅","need":["meat_04","veg_01","grain_02"],"needZh":"牛腩 土豆 水稻","unlockStage":2,"basePrice":42,"buff":"大力牛腩","feast":false},{"id":"wok_02","name":"金尊蟹黄拌饭","station":"wok","stationZh":"大铁炒锅","need":["sea_11","grain_02","veg_18"],"needZh":"蟹黄膏 水稻 小葱","unlockStage":4,"basePrice":58,"buff":"海神眷顾","feast":false},{"id":"wok_03","name":"黄焖鸡米饭","station":"wok","stationZh":"大铁炒锅","need":["meat_07","veg_01","wild_01","grain_02"],"needZh":"鸡腿肉 土豆 香菇 水稻","unlockStage":2,"basePrice":40,"buff":"暖胃驱寒","feast":false},{"id":"wok_04","name":"台式慢炖卤肉饭","station":"wok","stationZh":"大铁炒锅","need":["meat_01","seasoning_03","seasoning_02","grain_02"],"needZh":"五花肉 酱油 蔗糖 水稻","unlockStage":2,"basePrice":36,"buff":null,"feast":false},{"id":"wok_05","name":"照烧蜜汁鸡腿饭","station":"wok","stationZh":"大铁炒锅","need":["meat_07","wild_21","seasoning_03","grain_02"],"needZh":"鸡腿肉 野蜂蜜 酱油 水稻","unlockStage":3,"basePrice":40,"buff":null,"feast":false},{"id":"wok_06","name":"滑蛋虾仁盖饭","station":"wok","stationZh":"大铁炒锅","need":["meat_20","sea_08","grain_02"],"needZh":"鸡蛋 大明虾 水稻","unlockStage":3,"basePrice":38,"buff":null,"feast":false},{"id":"wok_07","name":"日式肥牛丼","station":"wok","stationZh":"大铁炒锅","need":["meat_05","veg_20","seasoning_03","grain_02"],"needZh":"肥牛卷 洋葱 酱油 水稻","unlockStage":3,"basePrice":38,"buff":null,"feast":false},{"id":"wok_08","name":"麻婆豆腐饭","station":"wok","stationZh":"大铁炒锅","need":["grain_13","seasoning_07","seasoning_06","grain_02"],"needZh":"水豆腐 花椒香料 红油辣子 水稻","unlockStage":2,"basePrice":30,"buff":"喷火火箭","feast":false},{"id":"wok_09","name":"鱼香肉丝饭","station":"wok","stationZh":"大铁炒锅","need":["meat_01","wild_03","veg_07","grain_02"],"needZh":"五花肉 黑木耳 胡萝卜 水稻","unlockStage":2,"basePrice":32,"buff":null,"feast":false},{"id":"wok_10","name":"猪油渣酱油拌饭","station":"wok","stationZh":"大铁炒锅","need":["seasoning_05","seasoning_03","grain_02"],"needZh":"猪油 酱油 水稻","unlockStage":1,"basePrice":18,"buff":null,"feast":false},{"id":"wok_11","name":"扬州什锦炒饭","station":"wok","stationZh":"大铁炒锅","need":["meat_20","veg_05","veg_07","grain_02"],"needZh":"鸡蛋 豌豆 胡萝卜 水稻","unlockStage":2,"basePrice":24,"buff":null,"feast":false},{"id":"wok_12","name":"拉丝芝士海鲜焗饭","station":"wok","stationZh":"大铁炒锅","need":["meat_25","sea_08","sea_18","grain_02"],"needZh":"发酵芝士 大明虾 鱿鱼须 水稻","unlockStage":4,"basePrice":56,"buff":null,"feast":false},{"id":"wok_13","name":"西班牙海鲜铁盘饭","station":"wok","stationZh":"大铁炒锅","need":["sea_15","sea_08","veg_02","grain_02"],"needZh":"花甲 大明虾 西红柿 水稻","unlockStage":4,"basePrice":62,"buff":"海神眷顾","feast":false},{"id":"wok_14","name":"鲜竹筒糯米饭","station":"wok","stationZh":"大铁炒锅","need":["grain_03","wild_08","meat_01"],"needZh":"糯米 春笋 五花肉","unlockStage":3,"basePrice":44,"buff":null,"feast":false},{"id":"wok_15","name":"黑松露牛排烩饭","station":"wok","stationZh":"大铁炒锅","need":["wild_07","meat_04","meat_24","grain_02"],"needZh":"黑松露 牛腩 黄油 水稻","unlockStage":5,"basePrice":98,"buff":"大力牛腩","feast":false},{"id":"noodle_01","name":"浓香蟹黄拌面","station":"noodle","stationZh":"煮面大釜","need":["sea_11","grain_09","veg_18"],"needZh":"蟹黄膏 手擀面 小葱","unlockStage":4,"basePrice":56,"buff":"海神眷顾","feast":false},{"id":"noodle_02","name":"韩式黑酱炸酱面","station":"noodle","stationZh":"煮面大釜","need":["seasoning_08","grain_09","meat_01","veg_04"],"needZh":"韩式春酱 手擀面 五花肉 黄瓜","unlockStage":3,"basePrice":34,"buff":null,"feast":false},{"id":"noodle_03","name":"老北京炸酱面","station":"noodle","stationZh":"煮面大釜","need":["seasoning_03","grain_09","meat_01","veg_04"],"needZh":"酱油 手擀面 五花肉 黄瓜","unlockStage":3,"basePrice":32,"buff":null,"feast":false},{"id":"noodle_04","name":"麻酱鸡丝凉面","station":"noodle","stationZh":"煮面大釜","need":["meat_07","veg_04","grain_09","grain_04"],"needZh":"鸡腿肉 黄瓜 手擀面 黄豆","unlockStage":3,"basePrice":30,"buff":null,"feast":false},{"id":"noodle_05","name":"芝麻热干面","station":"noodle","stationZh":"煮面大釜","need":["grain_09","grain_04","veg_18"],"needZh":"手擀面 黄豆 小葱","unlockStage":2,"basePrice":22,"buff":null,"feast":false},{"id":"noodle_06","name":"开洋葱油拌面","station":"noodle","stationZh":"煮面大釜","need":["grain_09","veg_18","seasoning_05","seasoning_03"],"needZh":"手擀面 小葱 猪油 酱油","unlockStage":2,"basePrice":22,"buff":null,"feast":false},{"id":"noodle_07","name":"骨汤麻辣烫","station":"noodle","stationZh":"煮面大釜","need":["seasoning_12","grain_14","veg_01","meat_17","grain_11"],"needZh":"浓白骨汤底 豆皮 土豆 手打牛肉丸 红薯粉丝","unlockStage":3,"basePrice":46,"buff":"暖胃驱寒","feast":false},{"id":"noodle_08","name":"柳州酸笋螺蛳粉","station":"noodle","stationZh":"煮面大釜","need":["grain_10","seasoning_10","sea_16","grain_15"],"needZh":"米线 酸笋 田螺 腐竹","unlockStage":4,"basePrice":42,"buff":"喷火火箭","feast":false},{"id":"noodle_09","name":"牛肉板面","station":"noodle","stationZh":"煮面大釜","need":["grain_09","meat_04","seasoning_06"],"needZh":"手擀面 牛腩 红油辣子","unlockStage":3,"basePrice":36,"buff":null,"feast":false},{"id":"noodle_10","name":"重庆麻辣小面","station":"noodle","stationZh":"煮面大釜","need":["grain_09","seasoning_06","seasoning_07","veg_15"],"needZh":"手擀面 红油辣子 花椒香料 油麦菜","unlockStage":2,"basePrice":24,"buff":"喷火火箭","feast":false},{"id":"noodle_11","name":"番茄鸡蛋手擀面","station":"noodle","stationZh":"煮面大釜","need":["grain_09","veg_02","meat_20"],"needZh":"手擀面 西红柿 鸡蛋","unlockStage":2,"basePrice":24,"buff":null,"feast":false},{"id":"noodle_12","name":"豚骨叉烧拉面","station":"noodle","stationZh":"煮面大釜","need":["seasoning_12","meat_01","meat_20","grain_09"],"needZh":"浓白骨汤底 五花肉 鸡蛋 手擀面","unlockStage":4,"basePrice":48,"buff":null,"feast":false},{"id":"noodle_13","name":"鲜虾云吞面","station":"noodle","stationZh":"煮面大釜","need":["grain_08","sea_08","grain_09","veg_18"],"needZh":"面粉 大明虾 手擀面 小葱","unlockStage":4,"basePrice":40,"buff":null,"feast":false},{"id":"noodle_14","name":"鲜汤过桥米线","station":"noodle","stationZh":"煮面大釜","need":["grain_10","seasoning_14","meat_21","meat_07"],"needZh":"米线 菌菇高汤底 鹌鹑蛋 鸡腿肉","unlockStage":3,"basePrice":42,"buff":null,"feast":false},{"id":"noodle_15","name":"奶油培根意面","station":"noodle","stationZh":"煮面大釜","need":["grain_09","meat_23","meat_24","meat_01"],"needZh":"手擀面 鲜牛奶 黄油 五花肉","unlockStage":4,"basePrice":44,"buff":null,"feast":false},{"id":"grill_01","name":"炭烤滋油五花肉","station":"grill","stationZh":"果木炭烤架","need":["meat_01","veg_14"],"needZh":"五花肉 生菜","unlockStage":2,"basePrice":30,"buff":null,"feast":false},{"id":"grill_02","name":"铁板烤鱿鱼须","station":"grill","stationZh":"果木炭烤架","need":["sea_18","seasoning_06"],"needZh":"鱿鱼须 红油辣子","unlockStage":3,"basePrice":28,"buff":null,"feast":false},{"id":"grill_03","name":"蒜蓉烤花甲","station":"grill","stationZh":"果木炭烤架","need":["sea_15","veg_18"],"needZh":"花甲 小葱","unlockStage":3,"basePrice":26,"buff":"海神眷顾","feast":false},{"id":"grill_04","name":"炭烤生蚝","station":"grill","stationZh":"果木炭烤架","need":["sea_17","veg_18"],"needZh":"生蚝 小葱","unlockStage":4,"basePrice":34,"buff":"海神眷顾","feast":false},{"id":"grill_05","name":"秘制辣烤鸡爪","station":"grill","stationZh":"果木炭烤架","need":["meat_09","seasoning_06"],"needZh":"鸡爪 红油辣子","unlockStage":2,"basePrice":22,"buff":"喷火火箭","feast":false},{"id":"grill_06","name":"蜜汁烤鸭翅","station":"grill","stationZh":"果木炭烤架","need":["meat_10","wild_21"],"needZh":"鸭翅 野蜂蜜","unlockStage":3,"basePrice":26,"buff":null,"feast":false},{"id":"grill_07","name":"孜然羊肉串","station":"grill","stationZh":"果木炭烤架","need":["meat_06","seasoning_07"],"needZh":"羊肉卷 花椒香料","unlockStage":3,"basePrice":28,"buff":"喷火火箭","feast":false},{"id":"grill_08","name":"黑椒厚切牛排","station":"grill","stationZh":"果木炭烤架","need":["meat_04","meat_24","seasoning_01"],"needZh":"牛腩 黄油 海盐","unlockStage":3,"basePrice":58,"buff":"大力牛腩","feast":false},{"id":"grill_09","name":"香煎三文鱼排","station":"grill","stationZh":"果木炭烤架","need":["sea_01","wild_18","seasoning_01"],"needZh":"三文鱼 柠檬 海盐","unlockStage":4,"basePrice":56,"buff":"海神眷顾","feast":false},{"id":"grill_10","name":"黄油烤甜玉米","station":"grill","stationZh":"果木炭烤架","need":["veg_08","meat_24"],"needZh":"甜玉米 黄油","unlockStage":2,"basePrice":16,"buff":null,"feast":false},{"id":"grill_11","name":"烤豆皮金针菇卷","station":"grill","stationZh":"果木炭烤架","need":["grain_14","wild_02"],"needZh":"豆皮 金针菇","unlockStage":2,"basePrice":18,"buff":null,"feast":false},{"id":"grill_12","name":"芝士烤榴莲碗","station":"grill","stationZh":"果木炭烤架","need":["wild_16","meat_25"],"needZh":"金枕榴莲 发酵芝士","unlockStage":4,"basePrice":52,"buff":"花香亲和","feast":false},{"id":"fryer_01","name":"椒盐小酥肉","station":"fryer","stationZh":"滚油炸锅","need":["meat_18","seasoning_07"],"needZh":"小酥肉 花椒香料","unlockStage":2,"basePrice":24,"buff":null,"feast":false},{"id":"fryer_02","name":"爆浆芝士虾球","station":"fryer","stationZh":"滚油炸锅","need":["sea_08","meat_25","grain_08"],"needZh":"大明虾 发酵芝士 面粉","unlockStage":4,"basePrice":38,"buff":null,"feast":false},{"id":"fryer_03","name":"脆炸土豆片薯条","station":"fryer","stationZh":"滚油炸锅","need":["veg_01","seasoning_05","seasoning_01"],"needZh":"土豆 猪油 海盐","unlockStage":1,"basePrice":14,"buff":null,"feast":false},{"id":"fryer_04","name":"黄金炸鸡块","station":"fryer","stationZh":"滚油炸锅","need":["meat_07","grain_08","seasoning_05"],"needZh":"鸡腿肉 面粉 猪油","unlockStage":2,"basePrice":26,"buff":null,"feast":false},{"id":"oven_01","name":"金枕榴莲芝士披萨","station":"oven","stationZh":"砖石烘焙窑","need":["wild_16","meat_25","grain_08"],"needZh":"金枕榴莲 发酵芝士 面粉","unlockStage":4,"basePrice":68,"buff":"花香亲和","feast":false},{"id":"oven_02","name":"培根口蘑披萨","station":"oven","stationZh":"砖石烘焙窑","need":["meat_01","wild_04","meat_25","grain_08"],"needZh":"五花肉 口蘑 发酵芝士 面粉","unlockStage":3,"basePrice":52,"buff":null,"feast":false},{"id":"oven_03","name":"蜜汁烤全鸡","station":"oven","stationZh":"砖石烘焙窑","need":["meat_07","wild_21","veg_21"],"needZh":"鸡腿肉 野蜂蜜 生姜","unlockStage":4,"basePrice":96,"buff":"招财金光","feast":true},{"id":"oven_04","name":"脆皮烤鸭","station":"oven","stationZh":"砖石烘焙窑","need":["meat_08","wild_21","seasoning_02"],"needZh":"鸭肉 野蜂蜜 蔗糖","unlockStage":4,"basePrice":86,"buff":null,"feast":true},{"id":"oven_05","name":"草莓奶油舒芙蕾","station":"oven","stationZh":"砖石烘焙窑","need":["veg_22","meat_20","meat_23"],"needZh":"草莓 鸡蛋 鲜牛奶","unlockStage":2,"basePrice":36,"buff":"花香亲和","feast":false},{"id":"oven_06","name":"水蜜桃水果塔","station":"oven","stationZh":"砖石烘焙窑","need":["wild_14","grain_08","meat_24"],"needZh":"水蜜桃 面粉 黄油","unlockStage":3,"basePrice":34,"buff":"花香亲和","feast":false},{"id":"oven_07","name":"焦糖鸡蛋布丁","station":"oven","stationZh":"砖石烘焙窑","need":["meat_20","meat_23","seasoning_02"],"needZh":"鸡蛋 鲜牛奶 蔗糖","unlockStage":2,"basePrice":22,"buff":null,"feast":false},{"id":"oven_08","name":"芒果千层蛋糕","station":"oven","stationZh":"砖石烘焙窑","need":["wild_13","grain_08","meat_23","meat_20"],"needZh":"大芒果 面粉 鲜牛奶 鸡蛋","unlockStage":3,"basePrice":40,"buff":null,"feast":false},{"id":"oven_09","name":"黄油可颂","station":"oven","stationZh":"砖石烘焙窑","need":["grain_08","meat_24"],"needZh":"面粉 黄油","unlockStage":3,"basePrice":18,"buff":null,"feast":false},{"id":"oven_10","name":"爆浆咖啡巧克力蛋糕","station":"oven","stationZh":"砖石烘焙窑","need":["wild_22","grain_08","meat_20","seasoning_02"],"needZh":"咖啡豆 面粉 鸡蛋 蔗糖","unlockStage":3,"basePrice":38,"buff":null,"feast":false},{"id":"oven_11","name":"野蜂蜜松饼","station":"oven","stationZh":"砖石烘焙窑","need":["grain_08","meat_20","wild_21"],"needZh":"面粉 鸡蛋 野蜂蜜","unlockStage":3,"basePrice":24,"buff":"花香亲和","feast":false},{"id":"oven_12","name":"红豆双皮奶","station":"oven","stationZh":"砖石烘焙窑","need":["meat_23","grain_05","seasoning_02"],"needZh":"鲜牛奶 红豆 蔗糖","unlockStage":2,"basePrice":22,"buff":null,"feast":false},{"id":"oven_13","name":"桂花烤年糕串","station":"oven","stationZh":"砖石烘焙窑","need":["grain_12","seasoning_02","wild_21"],"needZh":"年糕 蔗糖 野蜂蜜","unlockStage":3,"basePrice":20,"buff":null,"feast":false},{"id":"oven_14","name":"星露发光果派","station":"oven","stationZh":"砖石烘焙窑","need":["rare_01","grain_08","meat_24","rare_09"],"needZh":"发光浆果 面粉 黄油 星露花蜜","unlockStage":5,"basePrice":88,"buff":"暗夜猫眼","feast":false}]'),wx=JSON.parse('[{"id":"teabar_01","name":"椰奶清补凉","station":"teabar","stationZh":"冰爽果茶铺","need":["wild_17","grain_05","grain_06","veg_23"],"needZh":"椰子 红豆 绿豆 西瓜","unlockStage":3,"basePrice":22,"buff":"踏浪疾行","cold":true,"aging":false},{"id":"teabar_02","name":"手打暴柠茶","station":"teabar","stationZh":"冰爽果茶铺","need":["wild_18","wild_23","seasoning_02"],"needZh":"柠檬 鲜茶叶 蔗糖","unlockStage":2,"basePrice":16,"buff":"消食开胃","cold":true,"aging":false},{"id":"teabar_03","name":"芝士草莓果茶","station":"teabar","stationZh":"冰爽果茶铺","need":["veg_22","meat_25","wild_23"],"needZh":"草莓 发酵芝士 鲜茶叶","unlockStage":3,"basePrice":20,"buff":null,"cold":true,"aging":false},{"id":"teabar_04","name":"满杯多肉水蜜桃","station":"teabar","stationZh":"冰爽果茶铺","need":["wild_14","wild_23"],"needZh":"水蜜桃 鲜茶叶","unlockStage":3,"basePrice":20,"buff":null,"cold":true,"aging":false},{"id":"teabar_05","name":"杨枝甘露芒果饮","station":"teabar","stationZh":"冰爽果茶铺","need":["wild_13","wild_11","meat_23"],"needZh":"大芒果 西柚 鲜牛奶","unlockStage":3,"basePrice":22,"buff":null,"cold":true,"aging":false},{"id":"teabar_06","name":"鲜榨冰西瓜汁","station":"teabar","stationZh":"冰爽果茶铺","need":["veg_23"],"needZh":"西瓜","unlockStage":2,"basePrice":12,"buff":null,"cold":true,"aging":false},{"id":"teabar_07","name":"蜂蜜西柚冰饮","station":"teabar","stationZh":"冰爽果茶铺","need":["wild_11","wild_21"],"needZh":"西柚 野蜂蜜","unlockStage":3,"basePrice":16,"buff":null,"cold":true,"aging":false},{"id":"teabar_08","name":"冰糖苹果水","station":"teabar","stationZh":"冰爽果茶铺","need":["wild_09","seasoning_02"],"needZh":"苹果 蔗糖","unlockStage":2,"basePrice":12,"buff":null,"cold":true,"aging":false},{"id":"teabar_09","name":"满杯樱桃冰茶","station":"teabar","stationZh":"冰爽果茶铺","need":["wild_15","wild_23"],"needZh":"樱桃 鲜茶叶","unlockStage":3,"basePrice":18,"buff":null,"cold":true,"aging":false},{"id":"teabar_10","name":"猕猴桃翡翠冰沙","station":"teabar","stationZh":"冰爽果茶铺","need":["wild_12","seasoning_02"],"needZh":"猕猴桃 蔗糖","unlockStage":3,"basePrice":16,"buff":null,"cold":true,"aging":false},{"id":"teabar_11","name":"哈密瓜椰椰冰","station":"teabar","stationZh":"冰爽果茶铺","need":["veg_24","wild_17"],"needZh":"哈密瓜 椰子","unlockStage":3,"basePrice":20,"buff":null,"cold":true,"aging":false},{"id":"teabar_12","name":"薄荷冰晶气泡水","station":"teabar","stationZh":"冰爽果茶铺","need":["rare_03","wild_18"],"needZh":"冰晶薄荷 柠檬","unlockStage":5,"basePrice":28,"buff":"踏浪疾行","cold":true,"aging":false},{"id":"coffee_01","name":"冰镇小黄油拿铁","station":"coffee","stationZh":"咖啡鲜奶吧","need":["wild_22","meat_23","meat_24"],"needZh":"咖啡豆 鲜牛奶 黄油","unlockStage":3,"basePrice":20,"buff":"丝滑醒脑","cold":true,"aging":false},{"id":"coffee_02","name":"生椰冰拿铁","station":"coffee","stationZh":"咖啡鲜奶吧","need":["wild_22","wild_17"],"needZh":"咖啡豆 椰子","unlockStage":3,"basePrice":20,"buff":"丝滑醒脑","cold":true,"aging":false},{"id":"coffee_03","name":"海盐焦糖玛奇朵","station":"coffee","stationZh":"咖啡鲜奶吧","need":["wild_22","meat_23","seasoning_01","seasoning_02"],"needZh":"咖啡豆 鲜牛奶 海盐 蔗糖","unlockStage":3,"basePrice":22,"buff":"丝滑醒脑","cold":true,"aging":false},{"id":"coffee_04","name":"冰镇美式","station":"coffee","stationZh":"咖啡鲜奶吧","need":["wild_22"],"needZh":"咖啡豆","unlockStage":3,"basePrice":14,"buff":"丝滑醒脑","cold":true,"aging":false},{"id":"coffee_05","name":"热可可鲜奶","station":"coffee","stationZh":"咖啡鲜奶吧","need":["meat_23","seasoning_02","wild_22"],"needZh":"鲜牛奶 蔗糖 咖啡豆","unlockStage":3,"basePrice":16,"buff":"暖胃驱寒","cold":false,"aging":false},{"id":"coffee_06","name":"草莓厚牛乳","station":"coffee","stationZh":"咖啡鲜奶吧","need":["veg_22","meat_23"],"needZh":"草莓 鲜牛奶","unlockStage":2,"basePrice":16,"buff":null,"cold":true,"aging":false},{"id":"coffee_07","name":"黑糖珍珠鲜奶茶","station":"coffee","stationZh":"咖啡鲜奶吧","need":["wild_23","meat_23","seasoning_02","grain_03"],"needZh":"鲜茶叶 鲜牛奶 蔗糖 糯米","unlockStage":3,"basePrice":18,"buff":null,"cold":true,"aging":false},{"id":"coffee_08","name":"抹茶奶盖冰","station":"coffee","stationZh":"咖啡鲜奶吧","need":["wild_23","meat_23","meat_25"],"needZh":"鲜茶叶 鲜牛奶 发酵芝士","unlockStage":3,"basePrice":20,"buff":null,"cold":true,"aging":false},{"id":"teapot_01","name":"桂花乌龙热茶","station":"teapot","stationZh":"暖炉煮茶壶","need":["wild_23"],"needZh":"鲜茶叶","unlockStage":2,"basePrice":10,"buff":null,"cold":false,"aging":false},{"id":"teapot_02","name":"红枣生姜驱寒茶","station":"teapot","stationZh":"暖炉煮茶壶","need":["veg_21","seasoning_02"],"needZh":"生姜 蔗糖","unlockStage":2,"basePrice":12,"buff":"暖胃驱寒","cold":false,"aging":false},{"id":"teapot_03","name":"蜂蜜蜜橘热饮","station":"teapot","stationZh":"暖炉煮茶壶","need":["wild_10","wild_21"],"needZh":"蜜橘 野蜂蜜","unlockStage":2,"basePrice":14,"buff":"暖胃驱寒","cold":false,"aging":false},{"id":"teapot_04","name":"陈皮山楂消食茶","station":"teapot","stationZh":"暖炉煮茶壶","need":["wild_20","wild_10"],"needZh":"山楂 蜜橘","unlockStage":3,"basePrice":12,"buff":"消食开胃","cold":false,"aging":false},{"id":"teapot_05","name":"茉莉绿茶","station":"teapot","stationZh":"暖炉煮茶壶","need":["wild_23","seasoning_02"],"needZh":"鲜茶叶 蔗糖","unlockStage":2,"basePrice":10,"buff":null,"cold":false,"aging":false},{"id":"teapot_06","name":"浓香热豆浆","station":"teapot","stationZh":"暖炉煮茶壶","need":["grain_04"],"needZh":"黄豆","unlockStage":2,"basePrice":8,"buff":null,"cold":false,"aging":false},{"id":"teapot_07","name":"甜酒酿小圆子","station":"teapot","stationZh":"暖炉煮茶壶","need":["grain_03","seasoning_02"],"needZh":"糯米 蔗糖","unlockStage":3,"basePrice":14,"buff":"微醺脸红","cold":false,"aging":false},{"id":"teapot_08","name":"迷雾灵茶","station":"teapot","stationZh":"暖炉煮茶壶","need":["rare_07"],"needZh":"迷雾茶芽","unlockStage":5,"basePrice":30,"buff":"迷雾灵视","cold":false,"aging":false},{"id":"cellar_01","name":"水蜜桃微醺甜酒","station":"cellar","stationZh":"地窖发酵桶（越陈越好）","need":["wild_14","seasoning_02"],"needZh":"水蜜桃 蔗糖","unlockStage":4,"basePrice":30,"buff":"微醺脸红","cold":false,"aging":true},{"id":"cellar_02","name":"山楂果酒","station":"cellar","stationZh":"地窖发酵桶（越陈越好）","need":["wild_20","seasoning_02"],"needZh":"山楂 蔗糖","unlockStage":4,"basePrice":26,"buff":"微醺脸红","cold":false,"aging":true},{"id":"cellar_03","name":"樱桃红酒","station":"cellar","stationZh":"地窖发酵桶（越陈越好）","need":["wild_15","seasoning_02"],"needZh":"樱桃 蔗糖","unlockStage":4,"basePrice":34,"buff":"微醺脸红","cold":false,"aging":true},{"id":"cellar_04","name":"冰镇小麦精酿","station":"cellar","stationZh":"地窖发酵桶（越陈越好）","need":["grain_01"],"needZh":"小麦","unlockStage":4,"basePrice":22,"buff":"微醺脸红","cold":true,"aging":true},{"id":"cellar_05","name":"野蜂蜜麦芽酒","station":"cellar","stationZh":"地窖发酵桶（越陈越好）","need":["grain_01","wild_21"],"needZh":"小麦 野蜂蜜","unlockStage":4,"basePrice":28,"buff":"微醺脸红","cold":false,"aging":true},{"id":"cellar_06","name":"草莓果酿","station":"cellar","stationZh":"地窖发酵桶（越陈越好）","need":["veg_22","seasoning_02"],"needZh":"草莓 蔗糖","unlockStage":4,"basePrice":26,"buff":"微醺脸红","cold":false,"aging":true},{"id":"cellar_07","name":"苹果起泡酒","station":"cellar","stationZh":"地窖发酵桶（越陈越好）","need":["wild_09","seasoning_02"],"needZh":"苹果 蔗糖","unlockStage":4,"basePrice":26,"buff":"微醺脸红","cold":true,"aging":true},{"id":"cellar_08","name":"星露月光仙酿","station":"cellar","stationZh":"地窖发酵桶（越陈越好）","need":["rare_09","rare_01"],"needZh":"星露花蜜 发光浆果","unlockStage":5,"basePrice":120,"buff":"微醺脸红","cold":false,"aging":true}]'),Sx=[{id:"chill_combo",name:"冰火爽透",slot:"combo",duration:180,desc:"辣菜后喝冰饮触发：切菜/收割/挥工具速度 +35%",params:{workSpeed:1.35}},{id:"silky",name:"丝滑醒脑",slot:"drink",duration:240,desc:"移速 +20%，钓鱼判定窗口 +40%",params:{moveSpeed:1.2,fishWindow:1.4}},{id:"beef_power",name:"大力牛腩",slot:"food",duration:300,desc:"挖矿砍树伤害 ×2",params:{toolPower:2}},{id:"sea_blessing",name:"海神眷顾",slot:"food",duration:300,desc:"稀有鱼咬钩率 ×2，赶海点高亮",params:{rareFish:2}},{id:"warm",name:"暖胃驱寒",slot:"food",duration:300,desc:"雨雪天不减速，体力缓慢回复",params:{weatherSlowImmune:!0}},{id:"night_eye",name:"暗夜猫眼",slot:"food",duration:300,desc:"夜间与矿洞自带光圈",params:{lightRadius:4}},{id:"wave_run",name:"踏浪疾行",slot:"drink",duration:240,desc:"沙地浅水移速等同平地，耐力消耗减半",params:{sandSpeed:1}},{id:"fortune",name:"招财金光",slot:"food",duration:600,desc:"当天客人小费随机翻倍",params:{tipMul:2}},{id:"floral",name:"花香亲和",slot:"food",duration:300,desc:"小动物不躲人并主动送野果种子",params:{animalGift:!0}},{id:"digest",name:"消食开胃",slot:"drink",duration:0,desc:"立即清空食物位 Buff 和饱腹上限占用",params:{clearFood:!0}},{id:"feast_bond",name:"同心盛宴",slot:"social",duration:600,desc:"同桌分食盛宴：同图队友共享移速 +15% 与采集双倍",params:{moveSpeed:1.15,gatherMul:2}},{id:"tipsy",name:"微醺脸红",slot:"drink",duration:180,desc:"走路发飘，商人处买东西八折，挨近队友会傻笑",params:{shopDiscount:.8}},{id:"rocket",name:"喷火火箭",slot:"food",duration:120,desc:"移速 +45%，口渴消耗 ×2.2",params:{moveSpeed:1.45,thirstDrain:2.2}},{id:"frog",name:"试毒翻车",slot:"food",duration:10,desc:"变成小青蛙原地蹦（纯整活，无负面数值）",params:{frog:!0}},{id:"duo",name:"双厨默契",slot:"social",duration:120,desc:"和队友 3 格内一起做饭：出锅额外 +1 星概率 50%",params:{bonusStarChance:.5}},{id:"mist_sight",name:"迷雾灵视",slot:"drink",duration:300,desc:"显示附近隐藏采集点与精怪足迹",params:{revealHidden:!0}}],bx=[{id:"npc_lu",name:"老鲁",role:"木匠铺师父",birthday:"春 8",schedule:"白天木匠铺刨木头，傍晚河边看桥",persona:"耿直话少",loves:["土豆排骨炖粉条","浓香热豆浆"],hates:["野生青椒"],reward:"扩建折扣、传家木工家具图纸、连灶木架蓝图",ai:!1},{id:"npc_tieshan",name:"铁山",role:"铁匠大叔",birthday:"夏 14",schedule:"白天打铁，16:00 收锤来街上找饭吃",persona:"嗓门大爱吃肉喝酒",loves:["台式慢炖卤肉饭","黑椒厚切牛排","野蜂蜜麦芽酒"],hates:["草莓奶油舒芙蕾"],reward:"农具蓄力升级折扣、厚壁猛火铁锅改装法",ai:!1},{id:"npc_chunshen",name:"春婶",role:"种子杂货铺老板娘",birthday:"春 21",schedule:"全天守铺，午休逛商业街听八卦",persona:"热心爱唠嗑，熟知游客风向",loves:["菌菇老鸭煲","桂花乌龙热茶"],hates:["癞皮苦瓜"],reward:"换季前提前寄下季种子包、家传腌菜陶瓮方子",ai:!1},{id:"npc_alang",name:"阿浪",role:"东海老渔夫",birthday:"秋 6",schedule:"常年蹲浅滩和栈桥看潮水，雨夜回镇喝酒",persona:"寡言老练",loves:["糟粕醋海鲜锅","蒜蓉烤花甲","冰镇小麦精酿"],hates:["折耳根"],reward:"独门海钓拟饵、雷暴夜鱼王钓点暗号、海鲜糟粕醋老方子",ai:!1},{id:"npc_suzhen",name:"苏针",role:"裁缝铺姑娘",birthday:"冬 12",schedule:"白天裁衣，午后来店里点甜品下午茶",persona:"外冷内热审美挑剔",loves:["草莓奶油舒芙蕾","芝士草莓果茶","冰镇小黄油拿铁"],hates:["猪油渣酱油拌饭"],reward:"稀有服装版型、刺绣徽章边框、48 色隐藏布料色盘",ai:!1},{id:"npc_bai",name:"白爷爷",role:"农渔展览馆馆长",birthday:"秋 19",schedule:"守展览馆，爱在广场看巨型瓜果与奇鱼",persona:"博学健忘",loves:["金尊蟹黄拌饭","鲜汤过桥米线"],hates:["怪味臭蘑菇"],reward:"玻璃温室核心图纸、古早食谱残页",ai:!1},{id:"npc_xiaoman",name:"小满",role:"小火车站邮差兼旅游引导员",birthday:"夏 3",schedule:"早晚吹哨接游客进镇，其余时间派信贴告示",persona:"元气话痨",loves:["黄金炸鸡块","椰奶清补凉","手打暴柠茶"],hates:["毒土豆"],reward:"提前一天预告特色游客团、移动餐车涂装图纸",ai:!1},{id:"npc_laochen",name:"老陈头",role:"牧场与肉铺行家",birthday:"冬 25",schedule:"清早赶牛羊放牧，白天守肉铺切肉",persona:"实在护短，懂牲畜脾气",loves:["招牌土豆牛腩饭","牛油满贯火锅"],hates:["野香椿"],reward:"高产奶牛饲养诀窍、秘制卤料与切肉刨片改装图",ai:!1},{id:"npc_ali",name:"阿狸",role:"后山温泉旅馆少东家",birthday:"秋 28",schedule:"夜猫子，下午才起、半夜在街口溜达",persona:"散漫敏锐，认识山里小狐狸和精怪",loves:["水蜜桃微醺甜酒","炭烤滋油五花肉","芝士烤榴莲碗"],hates:["野生青椒"],reward:"深夜奇幻食客引路灯笼、后山温泉采摘近道",ai:!1},{id:"npc_pangju",name:"胖橘掌柜",role:"驻店毒舌老饕猫（AI NPC）",birthday:"冬 1",schedule:"阶段 2 起蹲驻玩家店吧台晒太阳",persona:"嘴毒心软，最懂风味门道",loves:["香煎三文鱼排","浓香蟹黄拌面"],hates:["癞皮苦瓜"],reward:"风味推理点拨、离线看店手记、阶段 5 压箱底秘境古图",ai:!0}],Mx=[{id:"shiye_01",name:"奔跑萝卜",category:"shiye",categoryZh:"食野秘境",stage:1,area:"雾缝小径",captureLevel:1,captureMethod:"追",flavor:{tian:2,cui:2},basePrice:12,desc:"听到脚步声就拔腿跑，冲刺扑上去",optional:!0},{id:"shiye_02",name:"躲猫猫蘑菇",category:"shiye",categoryZh:"食野秘境",stage:1,area:"雾缝小径",captureLevel:1,captureMethod:"找",flavor:{xian:3},basePrice:12,desc:"会钻进落叶堆，靠近时听它憋笑的声音",optional:!0},{id:"shiye_03",name:"缩地土豆精",category:"shiye",categoryZh:"食野秘境",stage:2,area:"雾边小林",captureLevel:2,captureMethod:"卡时机",flavor:{xian:2,xiang:1},basePrice:14,desc:"探头晒太阳的 2 秒内按，晚了就缩回地里",optional:!0},{id:"shiye_04",name:"泡泡虾",category:"shiye",categoryZh:"食野秘境",stage:2,area:"雾边小林",captureLevel:2,captureMethod:"哄",flavor:{xian:3,tian:1},basePrice:16,desc:"往水边放一碗甜口料理，等它吐着泡泡游过来",optional:!0},{id:"shiye_05",name:"云朵棉花羊毛糖",category:"shiye",categoryZh:"食野秘境",stage:2,area:"雾边小林",captureLevel:2,captureMethod:"哄",flavor:{tian:4},basePrice:16,desc:"喂云朵羊吃草莓，它开心了让你剪一撮甜毛",optional:!0},{id:"shiye_06",name:"龟背田园菜",category:"shiye",categoryZh:"食野秘境",stage:3,area:"巨菜谷",captureLevel:3,captureMethod:"卡时机",flavor:{xian:2,cui:2},basePrice:22,desc:"背着菜园的大乌龟打哈欠那几秒去摘",optional:!0},{id:"shiye_07",name:"行走苹果树果",category:"shiye",categoryZh:"食野秘境",stage:3,area:"巨菜谷",captureLevel:3,captureMethod:"追",flavor:{tian:3,suan:1},basePrice:22,desc:"会走路的苹果树，追上去摇一下掉果子",optional:!0},{id:"shiye_08",name:"蜜河鱼",category:"shiye",categoryZh:"食野秘境",stage:3,area:"巨菜谷",captureLevel:3,captureMethod:"钓",flavor:{tian:3,xian:2},basePrice:26,desc:"河里流的是蜂蜜，用面包屑当饵",optional:!0},{id:"shiye_09",name:"雷鸣竹笋",category:"shiye",categoryZh:"食野秘境",stage:4,area:"月夜蜜河",captureLevel:3,captureMethod:"天气",flavor:{cui:4,xian:1},basePrice:24,desc:"只在雷雨夜破土，打雷那一下才看得见",optional:!0},{id:"shiye_10",name:"火山辣鸟蛋",category:"shiye",categoryZh:"食野秘境",stage:4,area:"月夜蜜河",captureLevel:3,captureMethod:"哄",flavor:{la:3,xian:2},basePrice:26,desc:"在窝边放一盘辣菜，辣鸟吃美了留个蛋",optional:!0},{id:"shiye_11",name:"冰晶河豚",category:"shiye",categoryZh:"食野秘境",stage:4,area:"月夜蜜河",captureLevel:4,captureMethod:"特殊处理",flavor:{xian:5},basePrice:40,desc:"钓上来先放冰里静置一天，再从尾巴下刀，不然出锅必是迷之炖菜",optional:!0},{id:"shiye_12",name:"月下桃",category:"shiye",categoryZh:"食野秘境",stage:4,area:"月夜蜜河",captureLevel:4,captureMethod:"天气",flavor:{tian:5},basePrice:40,desc:"满月夜月亮升起那一刻摘，早一秒是青的晚一秒就落了",optional:!0},{id:"shiye_13",name:"千层雪花牛肉",category:"shiye",categoryZh:"食野秘境",stage:5,area:"雪月高地 / 万味林",captureLevel:4,captureMethod:"哄",flavor:{xiang:4,xian:3},basePrice:45,desc:"雪山上的长毛牛，喂三天热豆浆它才肯跟你回牧场",optional:!0},{id:"shiye_14",name:"回音松露",category:"shiye",categoryZh:"食野秘境",stage:5,area:"雪月高地 / 万味林",captureLevel:4,captureMethod:"找",flavor:{xian:4,xiang:3},basePrice:45,desc:"冲林子喊一声，回音不对劲的地方往下挖",optional:!0},{id:"shiye_15",name:"彩虹鲜贝",category:"shiye",categoryZh:"食野秘境",stage:5,area:"雪月高地 / 万味林",captureLevel:4,captureMethod:"卡时机",flavor:{xian:4,tian:2},basePrice:42,desc:"壳打开时会闪七种颜色，闪到金色那下撬",optional:!0},{id:"shiye_16",name:"万味果",category:"shiye",categoryZh:"食野秘境",stage:5,area:"雪月高地 / 万味林",captureLevel:5,captureMethod:"全服事件",flavor:{xian:5,tian:5,xiang:5},basePrice:0,desc:"一个游戏年熟一次，只在秘境最深处出现几个小时",optional:!0}],Ex=[{id:"shiye_r01",name:"奔跑萝卜炖菜",need:["shiye_01","veg_01","veg_07"],needZh:"奔跑萝卜 土豆 胡萝卜",stage:1,basePrice:40,buff:null,optional:!0},{id:"shiye_r02",name:"躲猫猫蘑菇蛋花汤",need:["shiye_02","meat_20","veg_18"],needZh:"躲猫猫蘑菇 鸡蛋 小葱",stage:1,basePrice:36,buff:"暖胃驱寒",optional:!0},{id:"shiye_r03",name:"棉花云朵舒芙蕾",need:["shiye_05","meat_20","meat_23"],needZh:"云朵棉花羊毛糖 鸡蛋 鲜牛奶",stage:2,basePrice:66,buff:"花香亲和",optional:!0},{id:"shiye_r04",name:"泡泡虾滑锅",need:["shiye_04","seasoning_12","grain_14"],needZh:"泡泡虾 浓白骨汤底 豆皮",stage:2,basePrice:72,buff:"海神眷顾",optional:!0},{id:"shiye_r05",name:"土豆精薯条塔",need:["shiye_03","seasoning_05","seasoning_01"],needZh:"缩地土豆精 猪油 海盐",stage:2,basePrice:48,buff:null,optional:!0},{id:"shiye_r06",name:"龟背田园沙拉",need:["shiye_06","wild_18","veg_04"],needZh:"龟背田园菜 柠檬 黄瓜",stage:3,basePrice:70,buff:"踏浪疾行",optional:!0},{id:"shiye_r07",name:"奔跑萝卜炖牛腩",need:["shiye_01","meat_04","veg_01"],needZh:"奔跑萝卜 牛腩 土豆",stage:3,basePrice:68,buff:"大力牛腩",optional:!0},{id:"shiye_r08",name:"蜜河鱼照烧",need:["shiye_08","seasoning_03","grain_02"],needZh:"蜜河鱼 酱油 水稻",stage:3,basePrice:82,buff:"海神眷顾",optional:!0},{id:"shiye_r09",name:"雷鸣笋片小炒肉",need:["shiye_09","meat_01","veg_03"],needZh:"雷鸣竹笋 五花肉 红辣椒",stage:4,basePrice:78,buff:"喷火火箭",optional:!0},{id:"shiye_r10",name:"火山辣鸟蛋羹",need:["shiye_10","veg_18","seasoning_03"],needZh:"火山辣鸟蛋 小葱 酱油",stage:4,basePrice:76,buff:"喷火火箭",optional:!0},{id:"shiye_r11",name:"冰晶河豚刺身",need:["shiye_11","wild_18","seasoning_01"],needZh:"冰晶河豚 柠檬 海盐",stage:4,basePrice:160,buff:"丝滑醒脑",optional:!0},{id:"shiye_r12",name:"月下桃冰沙",need:["shiye_12","rare_03"],needZh:"月下桃 冰晶薄荷",stage:4,basePrice:120,buff:"踏浪疾行",optional:!0},{id:"shiye_r13",name:"雪花牛寿喜烧",need:["shiye_13","seasoning_03","seasoning_02","meat_20"],needZh:"千层雪花牛肉 酱油 蔗糖 鸡蛋",stage:5,basePrice:180,buff:"同心盛宴",optional:!0},{id:"shiye_r14",name:"回音松露烩饭",need:["shiye_14","meat_24","grain_02"],needZh:"回音松露 黄油 水稻",stage:5,basePrice:150,buff:"大力牛腩",optional:!0},{id:"shiye_r15",name:"彩虹鲜贝刺身船",need:["shiye_15","wild_18","sea_19"],needZh:"彩虹鲜贝 柠檬 海带",stage:5,basePrice:140,buff:"海神眷顾",optional:!0},{id:"shiye_r16",name:"万味果一生之宴",need:["shiye_16"],needZh:"万味果",stage:5,basePrice:0,buff:"同心盛宴",optional:!0}],Tx={ingredients:Mx,recipes:Ex},Ax=JSON.parse('[{"id":"npc_lu","name":"老鲁","role":"木匠铺师父","avatarEmoji":"🪵","modelKind":"human","birthday":{"season":"spring","day":8},"palette":{"hair":4863269,"top":7176031,"apron":13083767,"bottom":5128246,"accent":15119957},"schedules":{"day":{"zoneId":"qixia_street","x":12.3,"y":6.4,"activity":"木匠档刨木头"},"dusk":{"zoneId":"bakery_main","x":10.8,"y":4.4,"activity":"晚风下看铺子木梁"},"night":{"zoneId":"qixia_street","x":12.2,"y":12.2,"activity":"喷泉边歇脚"},"festival":{"zoneId":"qixia_street","x":19.04,"y":12.86,"activity":"帮风物节搭木棚"}},"dialogues":{"daily":["木料得顺着纹路刨，做菜也一样，急不得。","这批橡木板烘干得刚好，回头给你家搁板补个角。","镇上游客多起来了，店里桌椅有松动的喊我一声。","天凉了，炖一锅土豆排骨粉条比啥都顶事。"],"festival":"今天广场这排彩灯架是我钉的，结实着呢，放心逛。","birthday":"呦，还记得我生日？我这人嘴笨，这杯算我敬你。","giftLove":"好家伙，这口真地道！我干一天木工就惦记这一口。","giftNeutral":"谢啦，放在工具箱旁边，歇息时尝尝。","giftHate":"呃……这玩意儿我真嚼不动，还是留给你自己吧。"},"theaters":[{"hearts":2,"title":"刨花里的老规矩","lines":["你站那儿别动，鞋底沾木屑了。","干木匠讲究榫卯严丝合缝，你们开饭馆也是，火候和人心都得对上。"],"rewardCoins":60,"rewardRep":6,"rewardItem":{"itemId":"grain_11","stars":2,"count":2},"perkLabel":"木料边角礼"},{"hearts":4,"title":"午后的热豆浆","lines":["小时候我师父总在锯完大梁后泡一碗豆浆。","如今我自己当师父了，反倒怀念有人顺手递热食的感觉。"],"rewardCoins":90,"rewardRep":8,"rewardItem":{"itemId":"meat_02","stars":3,"count":1},"perkLabel":"扩建工钱减免券"},{"hearts":6,"title":"旧桥的刻痕","lines":["东边那座木桥的扶手我修了三回，每一次都刻个小太阳。","多亏你家烘焙馆亮着灯，晚上过桥的人心里踏实。"],"rewardCoins":140,"rewardRep":12,"rewardItem":{"itemId":"veg_01","stars":3,"count":3},"perkLabel":"传家木工矮凳图纸"},{"hearts":8,"title":"留一把好椅子","lines":["我给你门廊量了尺寸，打算打一张晒太阳用的摇椅。","别急着付钱，真过意不去就多盛两块土豆给我。"],"rewardCoins":200,"rewardRep":18,"rewardItem":{"itemId":"seasoning_12","stars":3,"count":2},"perkLabel":"连灶木架蓝图"},{"hearts":10,"title":"栖霞镇的一家人","lines":["干了半辈子活，以前只觉得小镇冷冷清清。","现在天天闻着你家锅香起床，这日子真有盼头。"],"rewardCoins":320,"rewardRep":26,"rewardItem":{"itemId":"meat_02","stars":4,"count":2},"perkLabel":"木匠师父满心回礼"}]},{"id":"npc_tieshan","name":"铁山","role":"铁匠大叔","avatarEmoji":"⚒️","modelKind":"human","birthday":{"season":"summer","day":14},"palette":{"hair":2827296,"top":5916738,"apron":4076850,"bottom":3682862,"accent":15167313},"schedules":{"day":{"zoneId":"qixia_street","x":21.3,"y":6.4,"activity":"铁匠铺看炉火"},"dusk":{"zoneId":"qixia_street","x":24.5,"y":11.2,"activity":"收锤出来透气"},"night":{"zoneId":"qixia_street","x":22.5,"y":13,"activity":"街灯下吹风唠嗑"},"festival":{"zoneId":"qixia_street","x":16.31,"y":12.63,"activity":"凑热闹品尝大锅菜"}},"dialogues":{"daily":["打铁得趁热，炒菜得旺火，一个理儿！","嗓门大怎么了？站在炉子边上不喊两声听不见。","锅铲钝了拿过来，我免费给你开开刃。","下午收锤我就惦记你那锅卤肉饭，香得三条街都馋。"],"festival":"哈哈哈！过节就得大口吃肉大碗喝麦芽酒，痛快！","birthday":"哎呦喂！今年竟然还有人记着我生日，爽快！","giftLove":"太绝了！这股肉香顶得上我抡十斤大锤一整天！","giftNeutral":"谢了哈，你这份心意我铁山记下啦。","giftHate":"甜腻腻的玩意儿放我面前，我这双糙手都不知道咋拿。"},"theaters":[{"hearts":2,"title":"第一口铁锅的声音","lines":["你听，敲锅底声音清脆，说明生铁打均匀了。","以后厨房要用厚壁猛火锅，只管开口。"],"rewardCoins":65,"rewardRep":6,"rewardItem":{"itemId":"seasoning_05","stars":2,"count":2},"perkLabel":"磨刀开刃服务"},{"hearts":4,"title":"炉边汗珠与麦芽香","lines":["以前收工只能啃冷馒头。","现在闻见主街飘出来的卤汁味，腿自个儿就往你那儿拐。"],"rewardCoins":95,"rewardRep":8,"rewardItem":{"itemId":"meat_01","stars":3,"count":1},"perkLabel":"农具升级折扣"},{"hearts":6,"title":"祖传锻铁槌","lines":["这把小锤是我爹传下来的，轻巧但吃劲。","改天帮你把灶台边上的铁挂钩也打一套铜色的。"],"rewardCoins":145,"rewardRep":12,"rewardItem":{"itemId":"meat_04","stars":3,"count":2},"perkLabel":"厚壁铁锅改装诀窍"},{"hearts":8,"title":"暴雨夜的护棚","lines":["昨儿半夜风大，我顺道帮你把炉炭盖严实了。","街坊邻里互相搭把手，本就应该嘛！"],"rewardCoins":210,"rewardRep":18,"rewardItem":{"itemId":"seasoning_06","stars":3,"count":2},"perkLabel":"铸铁煎盘定制权"},{"hearts":10,"title":"全镇最硬的后盾","lines":["甭管往后来多少食神评委，只要你守着灶台，我就替你守着炉火。","干杯！为咱栖霞镇越来越红火！"],"rewardCoins":340,"rewardRep":26,"rewardItem":{"itemId":"meat_04","stars":4,"count":2},"perkLabel":"铁匠大叔满心回礼"}]},{"id":"npc_chunshen","name":"春婶","role":"种子杂货铺老板娘","avatarEmoji":"🧺","modelKind":"human","birthday":{"season":"spring","day":21},"palette":{"hair":6177585,"top":13135185,"apron":16115662,"bottom":7033923,"accent":16032353,"beret":14254683},"schedules":{"day":{"zoneId":"qixia_street","x":7.3,"y":6.4,"activity":"种子杂货档招呼客人"},"dusk":{"zoneId":"bakery_main","x":19.2,"y":4.4,"activity":"串门听游客风向"},"night":{"zoneId":"qixia_street","x":8,"y":12.2,"activity":"广场边唠嗑乘凉"},"festival":{"zoneId":"qixia_street","x":21.28,"y":11.29,"activity":"招呼街坊尝新茶"}},"dialogues":{"daily":["换季前三天记得多囤点下季苗子，旧菜可别慌，不枯的。","早上小火车刚下来一拨城里娃，直奔你家门口拍照呢。","土豆西红柿挑沉甸甸的，我这档口从来不缺斤少两。","熬汤的时候丢两朵香菇，整条街都能闻到鲜味儿。"],"festival":"今天这风物节可热闹了，我特意多备了小葱香菜，谁缺谁拿！","birthday":"哎呀，你这孩子真有心，婶子心里暖烘烘的。","giftLove":"天哪，这香气太正宗了！婶子得赶紧拍给邻居炫耀一下。","giftNeutral":"谢谢啦，自家种点菜干点活，有这份情谊最珍贵。","giftHate":"哎哟，苦瓜这东西婶子年轻时吃怕啦，你拿回去吧。"},"theaters":[{"hearts":2,"title":"档口早市的八卦","lines":["我这小铺子别看地方不大，谁家今天喜事我全知道。","回头哪个客人团要来，我提前给你透个口风。"],"rewardCoins":60,"rewardRep":6,"rewardItem":{"itemId":"veg_01","stars":3,"count":3},"perkLabel":"春婶常客试吃包"},{"hearts":4,"title":"压箱底的腌菜方","lines":["我妈当年教我腌酸菜，关键是陶瓮不能沾油。","给你带几把好葱，配热汤面最提鲜。"],"rewardCoins":90,"rewardRep":8,"rewardItem":{"itemId":"veg_18","stars":3,"count":4},"perkLabel":"腌菜陶瓮小窍门"},{"hearts":6,"title":"提前留好的新季种","lines":["每逢 28 号清仓集市，我都把最饱满的新季原料藏在柜底。","只要你来，永远给你留头一份。"],"rewardCoins":140,"rewardRep":12,"rewardItem":{"itemId":"wild_01","stars":3,"count":3},"perkLabel":"换季种子预留权"},{"hearts":8,"title":"雨天送来的一把伞","lines":["下雨天游客少，正好歇口气给自己炖点热乎的。","别太拼了，照顾好肚子比啥都强。"],"rewardCoins":200,"rewardRep":18,"rewardItem":{"itemId":"wild_23","stars":3,"count":3},"perkLabel":"杂货档熟客折扣"},{"hearts":10,"title":"栖霞镇的热闹回归","lines":["我还怕这站台再也没人上下车了呢。","看到你家灯天天亮着，婶子觉得下半辈子有盼头啦。"],"rewardCoins":320,"rewardRep":26,"rewardItem":{"itemId":"wild_04","stars":4,"count":2},"perkLabel":"春婶满心回礼"}]},{"id":"npc_alang","name":"阿浪","role":"东海老渔夫","avatarEmoji":"🎣","modelKind":"human","birthday":{"season":"autumn","day":6},"palette":{"hair":2503224,"top":4020864,"apron":10011097,"bottom":2699841,"accent":15625293},"schedules":{"day":{"zoneId":"forest_stream","x":27.8,"y":13.5,"activity":"栈桥边看潮水"},"dusk":{"zoneId":"forest_stream","x":25.4,"y":15.8,"activity":"沙滩收渔具"},"night":{"zoneId":"qixia_street","x":21.2,"y":13.2,"activity":"夜里回镇小酌"},"festival":{"zoneId":"qixia_street","x":20.83,"y":6.17,"activity":"带海货来过风物节"}},"dialogues":{"daily":["潮退得快时，去东海浅滩摸扇贝花甲准没错。","雷暴夜深水栈桥底下有大家伙，稳住手别慌。","钓来的鱼新鲜度第一，下锅前切斜刀入味。","别看我话少，海风吹久了嗓子就这样。"],"festival":"今天风平浪静，我顺道带了点海风味来凑凑热闹。","birthday":"谢了，海上漂这么久，头一回在陆地上收生日礼。","giftLove":"好手艺！这鲜味儿跟刚从海里提上来的一样。","giftNeutral":"收下了，谢。","giftHate":"这草腥味儿太冲，比晕船还难受。"},"theaters":[{"hearts":2,"title":"潮汐时刻表","lines":["海不等人，什么时候该出竿得听浪声。","给你一把好海带，炖骨头汤提鲜得很。"],"rewardCoins":70,"rewardRep":6,"rewardItem":{"itemId":"sea_19","stars":2,"count":2},"perkLabel":"赶海退潮提示"},{"hearts":4,"title":"老渔夫的拟饵","lines":["我这盒木头拟饵磨了五年，水里反光像小鱼。","收竿的时候别急，等圈缩到正好再抬手。"],"rewardCoins":100,"rewardRep":8,"rewardItem":{"itemId":"sea_14","stars":3,"count":2},"perkLabel":"独门海钓拟饵"},{"hearts":6,"title":"瀑布下的传说","lines":["森林溪流上游下雨时，偶尔能看见一闪一闪的青光。","老一辈管它叫翡翠灵鱼，讲究个缘分。"],"rewardCoins":150,"rewardRep":12,"rewardItem":{"itemId":"sea_03","stars":3,"count":2},"perkLabel":"瀑布灵鱼钓点暗号"},{"hearts":8,"title":"糟粕醋的老方子","lines":["海边湿气重，煮一锅酸辣的糟粕醋最发汗。","配上刚捞的花甲和大明虾，整个人都透亮。"],"rewardCoins":220,"rewardRep":18,"rewardItem":{"itemId":"sea_08","stars":3,"count":2},"perkLabel":"海鲜糟粕醋老方"},{"hearts":10,"title":"风浪后的归港","lines":["以前总觉得船停在岸边没人等。","现在晚上远远看见你家厨房的光，就觉得真好。"],"rewardCoins":340,"rewardRep":26,"rewardItem":{"itemId":"sea_01","stars":4,"count":2},"perkLabel":"东海老渔夫满心回礼"}]},{"id":"npc_suzhen","name":"苏针","role":"裁缝铺姑娘","avatarEmoji":"🧵","modelKind":"human","birthday":{"season":"winter","day":12},"palette":{"hair":3877408,"top":10183791,"apron":16049351,"bottom":6048580,"accent":15046811,"beret":8014678},"schedules":{"day":{"zoneId":"qixia_street","x":6.2,"y":13.2,"activity":"街角铺里量布裁衣"},"dusk":{"zoneId":"bakery_main","x":11.8,"y":12,"activity":"来前厅歇脚点甜品"},"night":{"zoneId":"qixia_street","x":8.2,"y":14.5,"activity":"散步看灯笼配色"},"festival":{"zoneId":"qixia_street","x":15.71,"y":5.72,"activity":"欣赏街坊节日新衫"}},"dialogues":{"daily":["围裙配色干净一点，客人才愿意坐下来喝下午茶。","这批亚麻布透气，最适合你在灶台边穿。","别看我嘴挑，好吃的甜点我可一口就能尝出来。","草莓和奶油放在一起，颜色看着就让人开心。"],"festival":"今天街上的彩旗是我重新染的，奶油杏配薄荷绿，好看吧？","birthday":"没想到你连我生日都记着……谢谢，我很喜欢。","giftLove":"哇，这个卖相和味道都太合我心意了！满分！","giftNeutral":"谢啦，配色挺顺眼的，我收下了。","giftHate":"油腻腻的拌饭……唔，我的袖口都仿佛沾到味道了。"},"theaters":[{"hearts":2,"title":"干净的线头","lines":["做衣服最忌讳毛边，摆盘也是。","给你一块新剪的抹布，擦托盘最亮堂。"],"rewardCoins":65,"rewardRep":6,"rewardItem":{"itemId":"veg_22","stars":2,"count":2},"perkLabel":"细麻布艺礼"},{"hearts":4,"title":"午后的小蓝莓","lines":["以前总一个人对着缝纫机坐一整天。","来你家店里吃块甜点，觉得空气都软绵绵的。"],"rewardCoins":95,"rewardRep":8,"rewardItem":{"itemId":"meat_20","stars":3,"count":3},"perkLabel":"刺绣徽章边框"},{"hearts":6,"title":"草莓色的缎带","lines":["我给你绣了条带小太阳图案的腰带。","不许说太花哨，戴上去可精神了。"],"rewardCoins":145,"rewardRep":12,"rewardItem":{"itemId":"grain_08","stars":3,"count":3},"perkLabel":"稀有服装版型"},{"hearts":8,"title":"隐藏的 48 色布样","lines":["这是我从外地寄回来的布样册，平时谁也不给看。","往后你店里的窗帘桌布，我包了。"],"rewardCoins":210,"rewardRep":18,"rewardItem":{"itemId":"meat_23","stars":3,"count":2},"perkLabel":"48色布料色盘"},{"hearts":10,"title":"专属主厨礼服","lines":["外头都说我冷脸不好接近，其实我只是不会表达。","谢谢你一直这么耐心请我吃甜点。"],"rewardCoins":330,"rewardRep":26,"rewardItem":{"itemId":"veg_22","stars":4,"count":3},"perkLabel":"苏针满心回礼"}]},{"id":"npc_bai","name":"白爷爷","role":"农渔展览馆馆长","avatarEmoji":"🏛️","modelKind":"human","birthday":{"season":"autumn","day":19},"palette":{"hair":14210252,"top":6187891,"apron":15394003,"bottom":4410450,"accent":13214247},"schedules":{"day":{"zoneId":"qixia_street","x":30,"y":7.3,"activity":"展览馆门口整理名录"},"dusk":{"zoneId":"qixia_street","x":21.5,"y":9.2,"activity":"喷泉旁散步记笔记"},"night":{"zoneId":"qixia_street","x":29.5,"y":8.2,"activity":"馆前收灯看星星"},"festival":{"zoneId":"qixia_street","x":14.37,"y":10.69,"activity":"风物节讲解镇史"}},"dialogues":{"daily":["哎呀，老夫刚才把老花镜放哪儿了？噢，架在头上呢。","栖霞镇的奇鱼珍果，捐进展览馆能让所有游客一起欣赏。","每件展品背后都有四季的脚印，可马虎不得。","你家那口砂锅真不错，让老夫想起年轻时游学吃过的老店。"],"festival":"四季风物节乃是栖霞镇百年的传统，年轻人可要多尝多记啊！","birthday":"呵呵，老头子这把年纪还能过这么热热闹闹的生日，值了！","giftLove":"妙哉！如此火候与鲜香，老夫定要写进今日手记！","giftNeutral":"多谢多谢，老夫这就好生收起来。","giftHate":"嘶……这味道冲得老夫老花镜都歪了。"},"theaters":[{"hearts":2,"title":"发黄的馆藏目录","lines":["这本册子记着三十年前镇上的丰收记录。","现在能添上你的名字，老夫开心得很。"],"rewardCoins":65,"rewardRep":8,"rewardItem":{"itemId":"veg_07","stars":3,"count":2},"perkLabel":"展览馆荣誉访客章"},{"hearts":4,"title":"遗失的古早食谱残页","lines":["我在储藏室角落翻出一张泛黄的拌面方子。","虽然字迹模糊，但讲究的是顺时而食。"],"rewardCoins":100,"rewardRep":10,"rewardItem":{"itemId":"grain_02","stars":3,"count":3},"perkLabel":"古早食谱残页"},{"hearts":6,"title":"喷泉边的天文课","lines":["流星夜和极光夜难得一遇，记得抬头看。","自然和农耕一样，都是慢慢等来的礼物。"],"rewardCoins":150,"rewardRep":14,"rewardItem":{"itemId":"wild_09","stars":3,"count":2},"perkLabel":"星象农时札记"},{"hearts":8,"title":"玻璃温室的草图","lines":["我年轻时画过一座玻璃暖房，能让冬日也长出嫩瓜。","如今交到你手里，才算不负当年心愿。"],"rewardCoins":220,"rewardRep":20,"rewardItem":{"itemId":"sea_10","stars":3,"count":2},"perkLabel":"玻璃温室核心图纸"},{"hearts":10,"title":"栖霞风物守护人","lines":["老夫怕忘性大，就把最珍贵的回忆都托付给你了。","展览馆的灯，永远为你留一盏。"],"rewardCoins":340,"rewardRep":30,"rewardItem":{"itemId":"wild_04","stars":4,"count":2},"perkLabel":"白爷爷满心回礼"}]},{"id":"npc_xiaoman","name":"小满","role":"小火车站邮差兼旅游引导员","avatarEmoji":"📮","modelKind":"human","birthday":{"season":"summer","day":3},"palette":{"hair":5125673,"top":4886692,"apron":16246992,"bottom":3821404,"accent":16369487,"beret":3107710},"schedules":{"day":{"zoneId":"qixia_street","x":16.2,"y":4.2,"activity":"站台吹哨迎小火车"},"dusk":{"zoneId":"bakery_main","x":17.2,"y":4.2,"activity":"来门口贴游客快讯"},"night":{"zoneId":"qixia_street","x":19.8,"y":4.6,"activity":"整理明日邮包"},"festival":{"zoneId":"qixia_street","x":14.14,"y":7.96,"activity":"摇铃引导节日游客"}},"dialogues":{"daily":["嘀嘀——早班小火车 8 点到，午班游船 13 点靠岸！","社区告示板今天刚更新三条委托，快去看看有没有顺手的！","听说城里的探店博主都要来咱栖霞镇打卡了！","走路带风才够元气，喝口冰柠茶整个人都满血复活！"],"festival":"哇哦！今天站台挤满了人，都是冲着你家的香味来的！","birthday":"耶！！被记住生日也太幸福了吧，快击个掌！","giftLove":"天哪太赞了！！这简直是全天下最顶级的能量补给！","giftNeutral":"收到！谢谢你这么照顾我这个大忙人！","giftHate":"呜哇，这土豆脸色看起来就不太对劲呀！"},"theaters":[{"hearts":2,"title":"早班哨子的秘密","lines":["我每天提前五分钟到站台练吹哨，生怕漏掉一班车。","游客一下车就闻到你家面包香，省了我一半讲解词！"],"rewardCoins":60,"rewardRep":6,"rewardItem":{"itemId":"veg_02","stars":3,"count":2},"perkLabel":"站台邮戳纪念卡"},{"hearts":4,"title":"明信片上的小店","lines":["好几个游客寄明信片时，专门画了你家的薄荷绿大门。","你现在可是栖霞镇的名片啦！"],"rewardCoins":90,"rewardRep":8,"rewardItem":{"itemId":"wild_18","stars":3,"count":2},"perkLabel":"游客团提前预告"},{"hearts":6,"title":"暴雨里的急件","lines":["雷雨天路滑，还是你递的一碗热汤救了我的小腿。","以后有啥新委托，我第一时间往你门口送！"],"rewardCoins":140,"rewardRep":12,"rewardItem":{"itemId":"meat_07","stars":3,"count":2},"perkLabel":"委托报酬情报加成"},{"hearts":8,"title":"移动餐车的涂装","lines":["我偷偷给未来的餐车画了草图，薄荷绿配奶油黄！","等热度上去了，咱们开到海边卖下午茶！"],"rewardCoins":200,"rewardRep":18,"rewardItem":{"itemId":"veg_23","stars":3,"count":2},"perkLabel":"移动餐车涂装图纸"},{"hearts":10,"title":"永不晚点的列车","lines":["以前总担心总有一天会没人坐车来栖霞镇。","现在嘛，每天我都满心期待下一个早班！"],"rewardCoins":320,"rewardRep":26,"rewardItem":{"itemId":"wild_13","stars":4,"count":2},"perkLabel":"小满满心回礼"}]},{"id":"npc_laochen","name":"老陈头","role":"牧场与肉铺行家","avatarEmoji":"🥩","modelKind":"human","birthday":{"season":"winter","day":25},"palette":{"hair":7037530,"top":8344889,"apron":15589588,"bottom":4865845,"accent":12339017},"schedules":{"day":{"zoneId":"qixia_street","x":26.5,"y":9.8,"activity":"主街东侧理货看肉案"},"dusk":{"zoneId":"qixia_street","x":26.5,"y":13.2,"activity":"遛弯回味晚餐肉香"},"night":{"zoneId":"qixia_street","x":24.2,"y":14.2,"activity":"街边乘凉看热闹"},"festival":{"zoneId":"qixia_street","x":18.35,"y":5.02,"activity":"端着大碗凑热闹"}},"dialogues":{"daily":["牛腩得挑带筋带花的，炖出来才软烂不柴。","俺干了一辈子牧场和肉铺，骗谁也不能骗自家锅。","冷天涮铜锅，切薄卷肥牛最香。","牲口和人一样，你对它实在，它就给你好肉好奶。"],"festival":"过节嘛，锅里多下点肉卷豆皮，大伙儿吃饱才叫过节！","birthday":"哎哟，俺老陈头这辈子没几回正经吹蜡烛，谢了！","giftLove":"地道！这肉炖得透透的，闻着就舒坦！","giftNeutral":"实在东西，俺收下了，谢谢啊。","giftHate":"这臭味儿……拿走拿走，俺闻着直打喷嚏。"},"theaters":[{"hearts":2,"title":"挑肉的老眼力","lines":["切肉顺丝还是横丝，出锅口感差一大截。","下回备菜先过一遍刨片机，香得很。"],"rewardCoins":65,"rewardRep":6,"rewardItem":{"itemId":"meat_01","stars":2,"count":2},"perkLabel":"切肉选材窍门"},{"hearts":4,"title":"早晨的牧场雾","lines":["天蒙蒙亮去放牛，露水打湿裤脚也畅快。","回来要是能闻见你家汤锅香，更是美事。"],"rewardCoins":95,"rewardRep":8,"rewardItem":{"itemId":"meat_23","stars":3,"count":2},"perkLabel":"高产奶牛饲养经"},{"hearts":6,"title":"一锅老卤汤","lines":["俺这罐老卤香料传了两代人，关键是火稳心不急。","哪天你店里办大宴，俺给你挑最好那块排骨。"],"rewardCoins":145,"rewardRep":12,"rewardItem":{"itemId":"seasoning_07","stars":3,"count":3},"perkLabel":"秘制卤料配方"},{"hearts":8,"title":"刨片机的保养油","lines":["刀片每天擦干净抹点薄油，切出来的肉卷才齐整。","这本小册子记着俺一辈子心得，送你了。"],"rewardCoins":210,"rewardRep":18,"rewardItem":{"itemId":"meat_05","stars":3,"count":2},"perkLabel":"切肉刨片改装图"},{"hearts":10,"title":"最实在的街坊情","lines":["外头花花绿绿的东西多，俺只认一个实诚。","你这孩子靠谱，往后栖霞镇少不了你一份光彩。"],"rewardCoins":330,"rewardRep":26,"rewardItem":{"itemId":"meat_04","stars":4,"count":2},"perkLabel":"老陈头满心回礼"}]},{"id":"npc_ali","name":"阿狸","role":"后山温泉旅馆少东家","avatarEmoji":"🦊","modelKind":"human","birthday":{"season":"autumn","day":28},"palette":{"hair":5909031,"top":9197670,"apron":15982529,"bottom":4009522,"accent":15900236},"schedules":{"day":{"zoneId":"forest_stream","x":12,"y":9.2,"activity":"林边晒太阳打盹"},"dusk":{"zoneId":"forest_stream","x":11.2,"y":12.2,"activity":"溪边溜达找野果"},"night":{"zoneId":"qixia_street","x":14,"y":12.8,"activity":"夜猫子逛主街找吃的"},"festival":{"zoneId":"qixia_street","x":21.98,"y":8.65,"activity":"倚着石栏看风物节灯火"}},"dialogues":{"daily":["哈欠……太阳这么晒，还是傍晚起风后最舒服。","后山林子里偶尔会飘出股怪香，爱去不去随你，不去也不耽误开店。","夜里来小店歇脚的客人，胃口往往最刁钻。","温泉水暖烘烘的，泡完再喝一口冰甜酒，神仙日子。"],"festival":"平时冷冷清清的广场一挂灯笼，倒挺像梦里的集市。","birthday":"哟，还挺有心的嘛，我平时睡过头都没人提生日。","giftLove":"唔——太懂我了！这味道我能美滋滋回味一整晚。","giftNeutral":"谢啦，刚好饿着呢，真及时。","giftHate":"青椒？离远点离远点，看见它我睡意都吓醒了。"},"theaters":[{"hearts":2,"title":"山脚的野果近道","lines":["林子里哪棵树果子甜，我闭着眼都能找到。","顺手摘几颗给你，别嫌卖相野。"],"rewardCoins":65,"rewardRep":6,"rewardItem":{"itemId":"wild_09","stars":3,"count":2},"perkLabel":"温泉采摘近道"},{"hearts":4,"title":"夜里的萤火灯","lines":["晚风凉的时候，山道上会起薄雾。","给你留盏暖灯笼，晚上收工路过不发怵。"],"rewardCoins":95,"rewardRep":8,"rewardItem":{"itemId":"wild_21","stars":3,"count":2},"perkLabel":"深夜引路灯笼"},{"hearts":6,"title":"香雾缝隙的闲话","lines":["北崖边上有道奇怪的香雾缝，传说里头住着会跑的萝卜。","不过别听人瞎吹，咱主线小镇照样能把店做到顶。"],"rewardCoins":145,"rewardRep":12,"rewardItem":{"itemId":"wild_14","stars":3,"count":2},"perkLabel":"山野奇闻手记"},{"hearts":8,"title":"温泉旅馆的秘密","lines":["我其实挺怕喧闹的，但你家的锅气听着很安心。","以后累了随时来后山泡脚，免费！"],"rewardCoins":215,"rewardRep":18,"rewardItem":{"itemId":"wild_16","stars":3,"count":1},"perkLabel":"温泉旅馆 VIP 汤券"},{"hearts":10,"title":"午夜的第一盏灯","lines":["谢谢你没有嫌弃我这个爱睡懒觉的怪家伙。","不管夜多深，只要抬头看到你家暖黄的窗，我就踏实了。"],"rewardCoins":330,"rewardRep":26,"rewardItem":{"itemId":"wild_16","stars":4,"count":1},"perkLabel":"阿狸满心回礼"}]},{"id":"npc_pangju","name":"胖橘掌柜","role":"驻店毒舌老饕猫（AI NPC）","avatarEmoji":"🐱","modelKind":"cat","birthday":{"season":"winter","day":1},"palette":{"hair":15108670,"top":15108670,"apron":16112048,"bottom":13923372,"accent":6044193},"schedules":{"day":{"zoneId":"bakery_main","x":17,"y":8.95,"activity":"吧台矮凳晒太阳"},"dusk":{"zoneId":"bakery_main","x":17,"y":8.95,"activity":"盯着出锅盘子舔爪子"},"night":{"zoneId":"bakery_main","x":17,"y":8.95,"activity":"守店盘成一团打呼噜"},"festival":{"zoneId":"bakery_main","x":17,"y":8.95,"activity":"替你守吧台等节后加餐"}},"dialogues":{"daily":["喵。土豆切块再进砂锅，这点基本功还用本掌柜提醒？","别光顾着发呆，托盘上的可颂看着都快凉了。","本掌柜虽然嘴毒，但你这锅汤确实香得像模像样。","看在你每天乖乖擦吧台的份上，允许你摸一下耳朵。"],"festival":"外头吵吵闹闹的，本掌柜留下来替你看家，记得带条鱼回来。","birthday":"喵……才、才不是专门等你来送小鱼干呢。哼，算你懂事。","giftLove":"喵呜——！太香了！本掌柜勉强给这道菜打一百分！","giftNeutral":"还凑合吧，看在你诚心的份上收下了。喵。","giftHate":"呸呸呸！苦得猫胡子都打卷了，快拿走！"},"theaters":[{"hearts":2,"title":"吧台角的猫爪印","lines":["喵。刚才这桌客人走的时候夸你摆盘好看。","本掌柜觉得还差一点点——差一只帅气的橘猫坐镇。"],"rewardCoins":65,"rewardRep":8,"rewardItem":{"itemId":"sea_03","stars":2,"count":2},"perkLabel":"风味推理点拨"},{"hearts":4,"title":"离线看店手记","lines":["你出门钓鱼的时候，可都是本掌柜瞪着大眼帮你盯托盘。","别忘了收竿带点海味回来当工资。"],"rewardCoins":100,"rewardRep":10,"rewardItem":{"itemId":"sea_01","stars":3,"count":1},"perkLabel":"离线看店手记"},{"hearts":6,"title":"嘴硬的护短猫","lines":["昨天有个挑刺游客嫌辣，本掌柜直接甩了他一个冷眼。","自家厨子做的菜，轮得到外人乱挑？喵。"],"rewardCoins":150,"rewardRep":14,"rewardItem":{"itemId":"sea_10","stars":3,"count":2},"perkLabel":"老饕点评光环"},{"hearts":8,"title":"午后的一缕暖光","lines":["其实晒太阳的时候，本掌柜一直在偷听你和街坊聊天。","这间小小的烘焙馆，比流浪时暖和一万倍。"],"rewardCoins":220,"rewardRep":20,"rewardItem":{"itemId":"sea_01","stars":3,"count":2},"perkLabel":"胖橘秘藏调味签"},{"hearts":10,"title":"压箱底的老饕徽章","lines":["行了行了，别揉脸了，毛都乱了。","往后不管四季怎么转，吧台矮凳永远是本掌柜的——也是陪着你的。"],"rewardCoins":360,"rewardRep":30,"rewardItem":{"itemId":"sea_01","stars":4,"count":2},"perkLabel":"胖橘掌柜满心回礼"}]}]'),Rx=[{fishId:"fish_01",spotId:"pond_edge",spotName:"后院小鱼塘",name:"河虾",seasons:"四季",time:"全天",weather:"任意",rarity:"常见",minCm:4,maxCm:9,ingredientId:null},{fishId:"fish_02",spotId:"pond_edge",spotName:"后院小鱼塘",name:"田螺",seasons:"四季",time:"全天",weather:"任意",rarity:"常见",minCm:2,maxCm:5,ingredientId:"sea_16"},{fishId:"fish_03",spotId:"pond_edge",spotName:"后院小鱼塘",name:"小龙虾",seasons:"夏秋",time:"傍晚-深夜",weather:"任意",rarity:"常见",minCm:8,maxCm:15,ingredientId:"sea_09"},{fishId:"fish_04",spotId:"pond_edge",spotName:"后院小鱼塘",name:"锦鲤",seasons:"四季",time:"白天",weather:"晴",rarity:"少见",minCm:20,maxCm:45,ingredientId:null},{fishId:"fish_05",spotId:"pond_edge",spotName:"后院小鱼塘",name:"黄金锦鲤",seasons:"四季",time:"全天",weather:"雨",rarity:"稀有",minCm:40,maxCm:72,ingredientId:null},{fishId:"fish_06",spotId:"pond_edge",spotName:"后院小鱼塘",name:"小狗藏的破拖鞋",seasons:"四季",time:"全天",weather:"任意",rarity:"垃圾",minCm:24,maxCm:24,ingredientId:null},{fishId:"fish_07",spotId:"fish_stream",spotName:"森林溪流瀑布",name:"小溪鱼",seasons:"四季",time:"全天",weather:"任意",rarity:"常见",minCm:8,maxCm:16,ingredientId:null},{fishId:"fish_08",spotId:"fish_stream",spotName:"森林溪流瀑布",name:"虹鳟",seasons:"春秋",time:"清晨",weather:"任意",rarity:"少见",minCm:25,maxCm:50,ingredientId:null},{fishId:"fish_09",spotId:"fish_stream",spotName:"森林溪流瀑布",name:"溪蟹",seasons:"夏",time:"夜晚",weather:"任意",rarity:"常见",minCm:4,maxCm:8,ingredientId:null},{fishId:"fish_10",spotId:"fish_stream",spotName:"森林溪流瀑布",name:"野生鳜鱼",seasons:"秋",time:"白天",weather:"任意",rarity:"少见",minCm:28,maxCm:48,ingredientId:null},{fishId:"fish_11",spotId:"fish_stream",spotName:"森林溪流瀑布",name:"樱花鳟",seasons:"春",time:"全天",weather:"樱花雨",rarity:"稀有",minCm:30,maxCm:55,ingredientId:null},{fishId:"fish_12",spotId:"fish_stream",spotName:"森林溪流瀑布",name:"翡翠灵鱼",seasons:"四季",time:"全天",weather:"雨（瀑布下）",rarity:"传说",minCm:40,maxCm:80,ingredientId:null},{fishId:"fish_13",spotId:"fish_shoal",spotName:"东海浅滩礁石",name:"海鲈鱼",seasons:"四季",time:"全天",weather:"任意",rarity:"常见",minCm:30,maxCm:60,ingredientId:"sea_03"},{fishId:"fish_14",spotId:"fish_shoal",spotName:"东海浅滩礁石",name:"带鱼",seasons:"秋冬",time:"夜晚",weather:"任意",rarity:"常见",minCm:60,maxCm:120,ingredientId:"sea_04"},{fishId:"fish_15",spotId:"fish_shoal",spotName:"东海浅滩礁石",name:"鱿鱼",seasons:"夏",time:"夜晚",weather:"晴",rarity:"少见",minCm:20,maxCm:40,ingredientId:"sea_18"},{fishId:"fish_16",spotId:"fish_shoal",spotName:"东海浅滩礁石",name:"大明虾",seasons:"夏",time:"全天",weather:"任意",rarity:"常见",minCm:12,maxCm:22,ingredientId:"sea_08"},{fishId:"fish_17",spotId:"fish_shoal",spotName:"东海浅滩礁石",name:"梭子蟹",seasons:"秋",time:"全天",weather:"任意",rarity:"少见",minCm:12,maxCm:24,ingredientId:"sea_10"},{fishId:"fish_18",spotId:"fish_shoal",spotName:"东海浅滩礁石",name:"赶海：扇贝/花甲/生蚝/海带",seasons:"四季",time:"退潮",weather:"任意",rarity:"采集",minCm:null,maxCm:null,ingredientId:"sea_14",foragePoolIds:["sea_14","sea_15","sea_17","sea_19"]},{fishId:"fish_19",spotId:"fish_pier",spotName:"远海深水栈桥",name:"三文鱼",seasons:"秋冬",time:"全天",weather:"任意",rarity:"少见",minCm:50,maxCm:90,ingredientId:"sea_01"},{fishId:"fish_20",spotId:"fish_pier",spotName:"远海深水栈桥",name:"银鳕鱼",seasons:"冬",time:"全天",weather:"任意",rarity:"少见",minCm:40,maxCm:80,ingredientId:"sea_02"},{fishId:"fish_21",spotId:"fish_pier",spotName:"远海深水栈桥",name:"金枪鱼",seasons:"夏",time:"白天",weather:"晴",rarity:"稀有",minCm:80,maxCm:160,ingredientId:"sea_05"},{fishId:"fish_22",spotId:"fish_pier",spotName:"远海深水栈桥",name:"漂流瓶（图纸/种子）",seasons:"四季",time:"全天",weather:"任意",rarity:"少见",minCm:null,maxCm:null,ingredientId:null,special:"drift_bottle"},{fishId:"fish_23",spotId:"fish_pier",spotName:"远海深水栈桥",name:"深海巨型鱼王",seasons:"四季",time:"深夜",weather:"雷暴",rarity:"传说",minCm:180,maxCm:320,ingredientId:null},{fishId:"fish_24",spotId:"fish_cave",spotName:"矿洞暗河 & 雪山冰窟",name:"月光盲鱼",seasons:"四季",time:"全天",weather:"暗河",rarity:"少见",minCm:15,maxCm:30,ingredientId:null},{fishId:"fish_25",spotId:"fish_cave",spotName:"矿洞暗河 & 雪山冰窟",name:"深海珍珠贝",seasons:"四季",time:"全天",weather:"暗河",rarity:"稀有",minCm:null,maxCm:null,ingredientId:"rare_08"},{fishId:"fish_26",spotId:"fish_cave",spotName:"矿洞暗河 & 雪山冰窟",name:"冰湖白鱼",seasons:"冬",time:"全天",weather:"冰窟",rarity:"常见",minCm:20,maxCm:40,ingredientId:null},{fishId:"fish_27",spotId:"fish_cave",spotName:"矿洞暗河 & 雪山冰窟",name:"冰晶鳕鱼",seasons:"冬",time:"全天",weather:"冰窟",rarity:"稀有",minCm:50,maxCm:90,ingredientId:"sea_02"},{fishId:"fish_28",spotId:"fish_cave",spotName:"矿洞暗河 & 雪山冰窟",name:"冰龙鱼",seasons:"冬",time:"深夜",weather:"暴风雪",rarity:"传说",minCm:200,maxCm:400,ingredientId:null}],Cx=[{count:2,rewardCoins:100,rewardRep:10,rewardHeat:4,label:"馆藏萌芽（2 件）"},{count:5,rewardCoins:220,rewardRep:20,rewardHeat:8,label:"乡土小展（5 件）"},{count:9,rewardCoins:380,rewardRep:35,rewardHeat:12,label:"栖霞陈列室（9 件）"},{count:14,rewardCoins:600,rewardRep:55,rewardHeat:18,label:"风物大馆（14 件）"},{count:20,rewardCoins:1e3,rewardRep:85,rewardHeat:26,label:"传世农渔殿堂（20 件）"}],Px={spring:{title:"春茶花朝花篮",desc:"献上 1 件 2★ 及以上的春日农产或山货，祈愿新芽丰沛",acceptedItemIds:["veg_01","veg_05","veg_22","wild_08"],minStars:2,rewardCoins:120,rewardRep:15,rewardHeat:8},summer:{title:"夏夜海风花篮",desc:"献上 1 件 2★ 及以上的夏日瓜果或鲜虾，祈愿潮涌丰收",acceptedItemIds:["veg_02","veg_04","veg_23","sea_08"],minStars:2,rewardCoins:120,rewardRep:15,rewardHeat:8},autumn:{title:"秋收金穗花篮",desc:"献上 1 件 2★ 及以上的秋日作物或蟹鲜，祈愿五谷满仓",acceptedItemIds:["veg_08","veg_07","wild_09","sea_10"],minStars:2,rewardCoins:120,rewardRep:15,rewardHeat:8},winter:{title:"冬至暖锅花篮",desc:"献上 1 件 2★ 及以上的冬日脆蔬或蜜橘，祈愿炉火常明",acceptedItemIds:["veg_06","veg_11","veg_13","wild_10"],minStars:2,rewardCoins:120,rewardRep:15,rewardHeat:8}},Ix={npcDetails:Ax,fishCatalog:Rx,museumMilestones:Cx,altarSeasons:Px},ka=vx,nd=yx,Ci=xx,Np=wx,kx=Sx,Lx=bx,Dp=Tx,Up=Dp.ingredients,hn=Ix,ws=hn.fishCatalog,Yn=new Map(ka.map(n=>[n.id,n]));new Map(ka.map(n=>[n.name,n]));const Kd=new Map(Up.map(n=>[n.id,n])),Bs=new Map(Ci.map(n=>[n.id,n])),Nx=new Map(Np.map(n=>[n.id,n])),Jd=new Map(Lx.map(n=>[n.id,n])),Pi=new Map(hn.npcDetails.map(n=>[n.id,n]));new Map(kx.map(n=>[n.name,n]));new Map(nd.map(n=>[n.id,n]));const ul=new Map(ws.map(n=>[n.fishId,n]));function ti(n){return Yn.get(n)??Kd.get(n)}const La=new Map;for(const n of ka)La.set(n.name,n.id);for(const n of Up)La.set(n.name,n.id);for(const n of Ci)La.set(n.name,n.id);for(const n of Np)La.set(n.name,n.id);for(const n of ws)La.has(n.name)||La.set(n.name,n.fishId);const Sr=30,Op=4,Dx=Sr*Op,ns=7,Fp=60,Ux=["spring","summer","autumn","winter"],Ox=["春","夏","秋","冬"],Fx={spring:"春茶花朝会",summer:"夏夜海滩烧烤节",autumn:"秋收蟹肥品鉴会",winter:"冬至千人铜锅宴"},Bx={sunny:"晴",rain:"雨",storm:"雷暴",snow:"雪",blizzard:"暴风雪",sakura:"樱花雨",meteor:"流星萤火",maple:"红叶风",aurora:"极光"};function zx(n){let e=(n^1831565813)>>>0;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Hx(n,e,t=ns){const i=zx(t+e*9973);switch(n){case"spring":return i<.55?"sunny":i<.9?"rain":"sakura";case"summer":return i<.5?"sunny":i<.75?"rain":i<.85?"storm":"meteor";case"autumn":return i<.6?"sunny":i<.9?"rain":"maple";case"winter":return i<.4?"sunny":i<.7?"snow":i<.85?"blizzard":"aurora"}}function Bp(n,e){return e===15?Fx[n]:e===8||e===22?"周末旅游专列大集 · 食神悬赏车":e>=28?"换季清仓集市":null}function zp(n,e=ns){const t=Math.max(0,Math.floor(Number.isFinite(n)?n:0)),i=Math.floor(t/1440),s=t%1440,a=Math.floor(s/60),r=s%60,o=Math.floor(i/Dx)+1,l=Math.floor(i/Sr)%Op,c=Ux[l]??"spring",d=Ox[l]??"春",f=i%Sr+1,u=a>=6&&a<18?"day":a>=18&&a<20?"dusk":"night",h=Hx(c,i,e);return{totalMinutes:t,gameDay:i,year:o,seasonIndex:l,season:c,seasonZh:d,dayOfSeason:f,hour:a,minute:r,phase:u,isTransitionDay:f>=28,townEvent:Bp(c,f),weather:h,weatherZh:Bx[h]}}function Gx(n,e,t=Fp,i=ns){const s=Math.max(0,n-e),a=t*6e4/1440,r=Math.floor(s/a);return zp(r,i)}function Hp(n){return`${String(n.hour).padStart(2,"0")}:${String(n.minute).padStart(2,"0")}`}const Gp=["veg_01","veg_02","veg_07","grain_01","grain_02","grain_08","veg_18","veg_19","seasoning_03","seasoning_05","seasoning_12","seasoning_11"],jd=new Set(Gp),Vx=["veg_01","veg_02","meat_20","meat_04","meat_02","meat_07","wild_01","grain_02","grain_11","grain_14","meat_05","seasoning_03","seasoning_05","seasoning_12","seasoning_11","veg_18","veg_19"],Wx=new Set(Vx);function id(n){if(!n)return"";const e=[];return n.cut&&e.push(`c:${n.cut}`),n.marinated&&e.push("m:1"),n.milled&&e.push("l:1"),n.oilBase&&e.push("o:1"),n.brothBase&&e.push("b:1"),e.join("|")}function sd(n){if(!n)return"";const e=[];return n.cut==="chunk"&&e.push("厚块"),n.cut==="slice"&&e.push("薄片"),n.cut==="shred"&&e.push("细丝"),n.cut==="mince"&&e.push("剁馅"),n.marinated&&e.push("腌制"),n.milled&&e.push("石磨"),n.oilBase&&e.push("底油"),n.brothBase&&e.push("高汤"),e.join("·")}function Xt(n){return`${n.kind}:${n.itemId}:${n.stars}:${id(n.prep)}:${n.kind==="dish"?n.name??"":""}`}function As(n,e){if(e.count<=0)return[...n];const t=Xt(e),i=n.map(a=>({...a,prep:a.prep?{...a.prep}:void 0})),s=i.find(a=>Xt(a)===t);return s?(s.count+=e.count,i):(i.push({...e,prep:e.prep?{...e.prep}:void 0}),i)}function Kn(n,e,t=1){if(t<=0)return{ok:!0,items:[...n]};const i=n.findIndex(o=>Xt(o)===e);if(i<0||n[i].count<t)return{ok:!1,items:[...n]};const s=n[i],a={...s,count:t,prep:s.prep?{...s.prep}:void 0},r=n.map(o=>({...o,prep:o.prep?{...o.prep}:void 0}));return r[i].count===t?r.splice(i,1):r[i].count-=t,{ok:!0,items:r,consumed:a}}function tc(n,e,t,i){const s=id(t),a=n.findIndex(o=>o.kind==="ingredient"&&o.itemId===e&&o.count>0&&id(o.prep)===s&&!0),r=a>=0?a:n.findIndex(o=>o.kind==="ingredient"&&o.itemId===e&&o.count>0);return r<0?{ok:!1,items:[...n]}:Kn(n,Xt(n[r]),1)}function $x(){const n=(e,t,i=2,s)=>({itemId:e,name:Yn.get(e)?.name??e,stars:i,count:t,kind:"ingredient",prep:s});return[n("veg_01",6,3),n("veg_02",6,3),n("meat_20",4,2),n("meat_04",3,3),n("meat_02",3,3),n("meat_07",3,3),n("wild_01",3,2),n("grain_02",4,2),n("grain_11",3,2),n("grain_14",4,2),n("meat_05",3,3),n("seasoning_03",4,2),n("seasoning_05",4,2),n("seasoning_12",3,2),n("seasoning_11",2,3),n("veg_18",5,2),n("veg_19",4,2)]}const Zx=new Set(["spring","summer","autumn","winter"]),Xx={spring:"春",summer:"夏",autumn:"秋",winter:"冬"};function wn(n){return Number.isFinite(n)?Math.max(0,Math.min(1e3,Math.floor(n))):0}function ga(n){let e=(n^2654435769)>>>0;return e=Math.imul(e^e>>>16,2246822507),e=Math.imul(e^e>>>13,3266489909),((e^e>>>16)>>>0)/4294967296}function Vp(n,e){const t=Array.from(new Set(n.filter(a=>typeof a=="string"&&a.includes(":"))));if(t.length===0)return[];let i=e??-1;for(const a of t){const r=Number(a.split(":")[0]);Number.isFinite(r)&&r>i&&(i=r)}if(i<0)return t.slice(-30);const s=Math.max(0,i-4);return t.filter(a=>{const r=Number(a.split(":")[0]);return Number.isFinite(r)&&r>=s})}function Wp(){return{elapsedGameMinutes:560,lastWeatherWateredDay:-1,npcAffinity:{},talkedDayByNpc:{},giftedDayByNpc:{},claimedTheaters:[],completedQuests:[],totalBoardCompleted:0,donatedItems:[],claimedMuseumMilestones:[],offeredAltars:[],fishRecords:{},discoveredShiye:[]}}function $p(n){const e=Wp();if(!n||typeof n!="object")return e;const t=n,i={};if(t.npcAffinity&&typeof t.npcAffinity=="object")for(const[o,l]of Object.entries(t.npcAffinity))Pi.has(o)&&typeof l=="number"&&Number.isFinite(l)&&(i[o]=wn(l));const s=o=>{const l={};if(o&&typeof o=="object")for(const[c,d]of Object.entries(o))Pi.has(c)&&typeof d=="number"&&Number.isFinite(d)&&(l[c]=Math.floor(d));return l},a={};if(t.fishRecords&&typeof t.fishRecords=="object")for(const[o,l]of Object.entries(t.fishRecords))typeof l=="number"&&Number.isFinite(l)&&l>=0&&(a[o]=Math.floor(l));const r=Array.isArray(t.offeredAltars)?Array.from(new Set(t.offeredAltars.filter(o=>Zx.has(o)))):[];return{elapsedGameMinutes:typeof t.elapsedGameMinutes=="number"&&Number.isFinite(t.elapsedGameMinutes)?Math.max(0,Math.floor(t.elapsedGameMinutes)):e.elapsedGameMinutes,lastWeatherWateredDay:typeof t.lastWeatherWateredDay=="number"&&Number.isFinite(t.lastWeatherWateredDay)?Math.floor(t.lastWeatherWateredDay):e.lastWeatherWateredDay,npcAffinity:i,talkedDayByNpc:s(t.talkedDayByNpc),giftedDayByNpc:s(t.giftedDayByNpc),claimedTheaters:Array.isArray(t.claimedTheaters)?Array.from(new Set(t.claimedTheaters.filter(o=>typeof o=="string"&&o.length>0))):[],completedQuests:Array.isArray(t.completedQuests)?Vp(t.completedQuests):[],totalBoardCompleted:typeof t.totalBoardCompleted=="number"&&Number.isFinite(t.totalBoardCompleted)?Math.max(0,Math.floor(t.totalBoardCompleted)):0,donatedItems:Array.isArray(t.donatedItems)?Array.from(new Set(t.donatedItems.filter(o=>typeof o=="string"&&o.length>0))):[],claimedMuseumMilestones:Array.isArray(t.claimedMuseumMilestones)?Array.from(new Set(t.claimedMuseumMilestones.filter(o=>typeof o=="number"&&Number.isFinite(o)))):[],offeredAltars:r,fishRecords:a,discoveredShiye:Array.isArray(t.discoveredShiye)?Array.from(new Set(t.discoveredShiye.filter(o=>typeof o=="string"&&o.length>0))):[]}}function hr(n,e){return Math.floor(wn(n.npcAffinity[e]??0)/100)}function ya(n,e){const t=Pi.get(e);if(!t)return[];const i=wn(n.npcAffinity[e]??0);return t.theaters.filter(s=>i>=s.hearts*100&&!n.claimedTheaters.includes(`${e}:${s.hearts}`))}function Zi(n,e){const t=Pi.get(n);return t?t.birthday.season===e.season&&t.birthday.day===e.dayOfSeason:!1}function fl(n,e){const t=Pi.get(n);return t?e.dayOfSeason===15?t.schedules.festival:t.schedules[e.phase]:null}function qx(n,e){const t=[];for(const i of hn.npcDetails){const s=fl(i.id,e);!s||s.zoneId!==n||t.push({id:i.id,kind:i.id==="npc_pangju"?"ai_cat":"npc",x:s.x,y:s.y,label:`${i.name}（${s.activity}）`,zoneTag:n==="bakery_main"?"dining":n==="forest_stream"?"farm":"town"})}return t}function Yx(n,e,t){const i=Pi.get(e);if(!i)return{ok:!1,error:"小镇里没有这位居民",m4:n,delta:0,affinity:0,hearts:0,line:"",isBirthday:!1,isFestival:!1,alreadyTalked:!1,unlockableTheaters:[]};const s=Zi(e,t),a=t.dayOfSeason===15,r=n.talkedDayByNpc[e]===t.gameDay,o=r?0:s||a?40:20,l=wn(n.npcAffinity[e]??0),c=wn(l+o),d={...n,npcAffinity:{...n.npcAffinity,[e]:c},talkedDayByNpc:r?n.talkedDayByNpc:{...n.talkedDayByNpc,[e]:t.gameDay}};let f;if(s)f=i.dialogues.birthday;else if(a)f=i.dialogues.festival;else{const u=Math.abs(t.gameDay+e.charCodeAt(e.length-1))%i.dialogues.daily.length;f=i.dialogues.daily[u]}return{ok:!0,m4:d,delta:o,affinity:c,hearts:Math.floor(c/100),line:f,isBirthday:s,isFestival:a,alreadyTalked:r,unlockableTheaters:ya(d,e)}}function Kx(n){if(n.name)return n.name;const e=ti(n.itemId);if(e)return e.name;const t=n.itemId.startsWith("shiye_var:")?n.itemId.slice(10):n.itemId,i=Bs.get(t);if(i)return i.name;const s=Nx.get(n.itemId);if(s)return s.name;const a=ul.get(n.itemId);return a?a.name:n.itemId}const Of=new Set(["dish","ingredient","drink","fish"]);function Jx(n,e,t,i,s){const a=Pi.get(t),r=Jd.get(t);if(!a||!r)return{ok:!1,error:"小镇里没有这位居民",m4:n,items:[...e],relation:"neutral",delta:0,affinity:0,hearts:0,line:"",isBirthday:!1,unlockableTheaters:[]};if(n.giftedDayByNpc[t]===s.gameDay)return{ok:!1,error:`${a.name}今天已经收过礼物啦，明天再来吧`,m4:n,items:[...e],relation:"neutral",delta:0,affinity:wn(n.npcAffinity[t]??0),hearts:hr(n,t),line:"",isBirthday:Zi(t,s),unlockableTheaters:ya(n,t)};let o=e.findIndex(b=>Xt(b)===i&&Of.has(b.kind)&&b.count>0);if(o<0&&(o=e.findIndex(b=>b.itemId===i&&Of.has(b.kind)&&b.count>0)),o<0)return{ok:!1,error:"背包里没有这件可赠送的物品",m4:n,items:[...e],relation:"neutral",delta:0,affinity:wn(n.npcAffinity[t]??0),hearts:hr(n,t),line:"",isBirthday:Zi(t,s),unlockableTheaters:ya(n,t)};const l=e[o],c=Kn(e,Xt(l),1);if(!c.ok||!c.consumed)return{ok:!1,error:"赠送物品数量不足",m4:n,items:[...e],relation:"neutral",delta:0,affinity:wn(n.npcAffinity[t]??0),hearts:hr(n,t),line:"",isBirthday:Zi(t,s),unlockableTheaters:ya(n,t)};const d=Kx(c.consumed),f=c.consumed.variantOf?Bs.get(c.consumed.variantOf)?.name:c.consumed.itemId.startsWith("shiye_var:")?Bs.get(c.consumed.itemId.slice(10))?.name:void 0,u=c.consumed.itemId==="copperpot_09"||Yn.get(c.consumed.itemId)?.prank===!0,h=!u&&(r.loves.includes(d)||(f?r.loves.includes(f):!1)),g=u||r.hates.includes(d)||(f?r.hates.includes(f):!1),v=Zi(t,s);let m,p,y;g?(m="hate",p=-30,y=a.dialogues.giftHate):h?(m="love",p=v?240:110,y=v?`${a.dialogues.birthday} ${a.dialogues.giftLove}`:a.dialogues.giftLove):(m="neutral",p=50,y=v?`${a.dialogues.birthday} ${a.dialogues.giftNeutral}`:a.dialogues.giftNeutral);const x=wn(n.npcAffinity[t]??0),w=wn(x+p),A={...n,npcAffinity:{...n.npcAffinity,[t]:w},giftedDayByNpc:{...n.giftedDayByNpc,[t]:s.gameDay}};return{ok:!0,m4:A,items:c.items,consumed:c.consumed,relation:m,delta:p,affinity:w,hearts:Math.floor(w/100),line:y,isBirthday:v,unlockableTheaters:ya(A,t)}}function jx(n,e,t,i,s,a){const r=Pi.get(s);if(!r)return{ok:!1,error:"没有这位居民",m4:n,items:[...e],coins:t,rep:i};const o=r.theaters.find(f=>f.hearts===a);if(!o)return{ok:!1,error:"无效的小剧场档位",m4:n,items:[...e],coins:t,rep:i};if(wn(n.npcAffinity[s]??0)<o.hearts*100)return{ok:!1,error:`需要达到 ${o.hearts} 心好感`,m4:n,items:[...e],coins:t,rep:i};const c=`${s}:${o.hearts}`;if(n.claimedTheaters.includes(c))return{ok:!1,error:"这段小剧场回礼已领取过",m4:n,items:[...e],coins:t,rep:i};let d=[...e];if(o.rewardItem){const f=ti(o.rewardItem.itemId);d=As(d,{itemId:o.rewardItem.itemId,name:f?.name??o.rewardItem.itemId,stars:o.rewardItem.stars,count:o.rewardItem.count,kind:"ingredient"})}return{ok:!0,m4:{...n,claimedTheaters:[...n.claimedTheaters,c]},items:d,coins:t+o.rewardCoins,rep:i+o.rewardRep,theater:o}}function Qx(n,e,t,i){if(e.guestRole!=="local_npc"||!e.npcId)return{m4:n,affinityDelta:0};const s=Jd.get(e.npcId);if(!s||!Pi.has(e.npcId))return{m4:n,affinityDelta:0};const a=t.name??Bs.get(t.itemId)?.name,r=t.variantOf?Bs.get(t.variantOf)?.name:t.itemId.startsWith("shiye_var:")?Bs.get(t.itemId.slice(10))?.name:Bs.get(t.itemId)?.name;if(!((a?s.loves.includes(a):!1)||(r?s.loves.includes(r):!1)))return{m4:n,affinityDelta:0};const l=Zi(e.npcId,i)?120:60,c=wn(n.npcAffinity[e.npcId]??0),d=wn(c+l);return{m4:{...n,npcAffinity:{...n.npcAffinity,[e.npcId]:d}},affinityDelta:d-c}}function Ff(n,e){return n==="四季"||n==="-"?!0:n.includes(Xx[e])}function Qd(n,e,t=ns){const i=hn.npcDetails.filter(x=>x.id!=="npc_pangju"),s=x=>i[Math.floor(ga(t+n*131+x*97)*i.length)],a=Ci.filter(x=>x.id!=="copperpot_09"&&x.unlockStage<=2),r=ka.filter(x=>!x.prank&&(x.category==="veg"||x.category==="grain"||x.category==="wild")&&x.unlockStage<=2&&Ff(x.seasons,e)),o=ga(t+n*41+11),l=s(1);let c;if(o<.5&&r.length>0){const x=r[Math.floor(ga(t+n*53+17)*r.length)];c={id:`q_${n}_1`,slot:1,title:`新鲜 ${x.name}`,requesterNpcId:l.id,requesterName:l.name,targetItemId:x.id,targetName:x.name,targetKind:"ingredient",minStars:3,count:1,rewardCoins:Math.max(42,x.basePrice*10+18),rewardRep:5,rewardAffinity:35,desc:`${l.name}想要 1 份 3★ 及以上的「${x.name}」`}}else{const x=a[Math.floor(ga(t+n*59+19)*a.length)];c={id:`q_${n}_1`,slot:1,title:`一份家常${x.name}`,requesterNpcId:l.id,requesterName:l.name,targetItemId:x.id,targetName:x.name,targetKind:"dish",minStars:1,count:1,rewardCoins:Math.round(x.basePrice*1.9)+20,rewardRep:6,rewardAffinity:40,desc:`${l.name}馋「${x.name}」了，送去一份吧`}}const d=ka.filter(x=>!x.prank&&x.unlockStage<=3&&x.category!=="seasoning"&&x.category!=="rare"&&Ff(x.seasons,e)&&(x.category==="veg"||x.category==="sea"||x.category==="wild")),f=s(2),u=d[Math.floor(ga(t+n*67+23)*d.length)],h=jd.has(u.id)?3:2,g={id:`q_${n}_2`,slot:2,title:`当季鲜货·${u.name}`,requesterNpcId:f.id,requesterName:f.name,targetItemId:u.id,targetName:u.name,targetKind:"ingredient",minStars:h,count:1,rewardCoins:Math.max(58,u.basePrice*8+28),rewardRep:8,rewardAffinity:45,desc:`${f.name}想收 1 份 ${h}★+ 当季「${u.name}」`},v=Ci.filter(x=>x.id!=="copperpot_09"&&x.unlockStage>=2&&x.unlockStage<=3),m=s(3),p=v[Math.floor(ga(t+n*79+29)*v.length)],y={id:`q_${n}_3`,slot:3,title:`招牌急单·${p.name}`,requesterNpcId:m.id,requesterName:m.name,targetItemId:p.id,targetName:p.name,targetKind:"dish",minStars:3,count:1,rewardCoins:Math.round(p.basePrice*2.5)+35,rewardRep:12,rewardAffinity:60,desc:`${m.name}急需 1 份 3★+ 招牌「${p.name}」（好感 +60）`};return[c,g,y]}function e2(n,e,t,i,s,a,r,o=ns){const c=Qd(r.gameDay,r.season,o).find(y=>y.id===s);if(!c)return{ok:!1,error:"该委托已过期或不存在",m4:n,items:[...e],coins:t,rep:i};const d=`${r.gameDay}:${s}`;if(n.completedQuests.includes(d))return{ok:!1,error:"这条委托今天已经交付过啦",m4:n,items:[...e],coins:t,rep:i};const f=e.find(y=>Xt(y)===a);if(!f||f.count<c.count)return{ok:!1,error:"背包里的交付物品数量不足",m4:n,items:[...e],coins:t,rep:i};const u=c.targetKind==="dish"?f.kind==="dish":f.kind==="ingredient"||f.kind==="fish",h=f.itemId===c.targetItemId||f.variantOf===c.targetItemId;if(!u||!h)return{ok:!1,error:`这条委托需要「${c.targetName}」`,m4:n,items:[...e],coins:t,rep:i};if(f.stars<c.minStars)return{ok:!1,error:`品质不够，至少需要 ${c.minStars}★`,m4:n,items:[...e],coins:t,rep:i};const g=Kn(e,a,c.count);if(!g.ok)return{ok:!1,error:"扣除交付物品失败",m4:n,items:[...e],coins:t,rep:i};const v=wn(n.npcAffinity[c.requesterNpcId]??0),m=wn(v+c.rewardAffinity),p=Vp([...n.completedQuests,d],r.gameDay);return{ok:!0,m4:{...n,completedQuests:p,totalBoardCompleted:n.totalBoardCompleted+1,npcAffinity:{...n.npcAffinity,[c.requesterNpcId]:m}},items:g.items,coins:t+c.rewardCoins,rep:i+c.rewardRep,quest:c,affinityDelta:m-v}}const t2=new Set(["少见","稀有","传说"]);function Zp(n,e){if(e.includes(n.itemId))return{ok:!1,reason:"展览馆里已经有这件藏品啦"};if(n.kind==="fish"){const t=ul.get(n.itemId)??ws.find(i=>i.ingredientId===n.itemId||i.name===n.name);return t?t2.has(t.rarity)?{ok:!0}:{ok:!1,reason:"展览馆仅收「少见 / 稀有 / 传说」鱼获，拒收常见与垃圾"}:{ok:!1,reason:"未识别的鱼获条目"}}if(n.kind==="ingredient"){const t=n.itemId.startsWith("shiye_")&&Kd.has(n.itemId),i=Yn.get(n.itemId);return!t&&!i?{ok:!1,reason:"展览馆暂不接收该物品"}:i?.prank?{ok:!1,reason:"白爷爷拒收整蛊黑暗食材"}:n.stars===4?{ok:!0}:n.stars>=3&&!jd.has(n.itemId)&&!Wx.has(n.itemId)?{ok:!0}:{ok:!1,reason:"食材需达到 4★，或为非商店/非开局赠送的 3★+ 特产"}}return{ok:!1,reason:"展览馆只收珍稀鱼获或高品质农山特产"}}function n2(n,e,t,i,s){const a=e.find(h=>Xt(h)===s);if(!a||a.count<=0)return{ok:!1,error:"背包里没有这件展品",m4:n,items:[...e],coins:t,rep:i,triggeredMilestones:[]};const r=Zp(a,n.donatedItems);if(!r.ok)return{ok:!1,error:r.reason,m4:n,items:[...e],coins:t,rep:i,triggeredMilestones:[]};const o=Kn(e,s,1);if(!o.ok||!o.consumed)return{ok:!1,error:"扣除展品失败",m4:n,items:[...e],coins:t,rep:i,triggeredMilestones:[]};const l=[...n.donatedItems,o.consumed.itemId],c=[...n.claimedMuseumMilestones],d=[];let f=0,u=0;for(const h of hn.museumMilestones)l.length>=h.count&&!c.includes(h.count)&&(c.push(h.count),d.push(h),f+=h.rewardCoins,u+=h.rewardRep);return{ok:!0,m4:{...n,donatedItems:l,claimedMuseumMilestones:c},items:o.items,coins:t+25+f,rep:i+8+u,donatedItem:o.consumed,triggeredMilestones:d}}function i2(n,e,t,i,s,a){if(n.offeredAltars.includes(s))return{ok:!1,error:"本季丰收花篮已供奉完成",m4:n,items:[...e],coins:t,rep:i};const r=hn.altarSeasons[s],o=e.find(c=>Xt(c)===a);if(!o||o.count<=0)return{ok:!1,error:"背包里没有这件供品",m4:n,items:[...e],coins:t,rep:i};if(o.kind!=="ingredient"&&o.kind!=="fish")return{ok:!1,error:"丰收花篮需供奉当季食材或海产",m4:n,items:[...e],coins:t,rep:i};if(!r.acceptedItemIds.includes(o.itemId))return{ok:!1,error:"这件物品不在本季花篮接受清单中",m4:n,items:[...e],coins:t,rep:i};if(o.stars<r.minStars)return{ok:!1,error:`本季花篮至少需要 ${r.minStars}★`,m4:n,items:[...e],coins:t,rep:i};const l=Kn(e,a,1);return!l.ok||!l.consumed?{ok:!1,error:"扣除供品失败",m4:n,items:[...e],coins:t,rep:i}:{ok:!0,m4:{...n,offeredAltars:[...n.offeredAltars,s]},items:l.items,coins:t+r.rewardCoins,rep:i+r.rewardRep,rewardHeat:r.rewardHeat,offered:l.consumed}}const s2={1:"冷清小铺",2:"初有口碑",3:"街坊热门",4:"网红名店",5:"栖霞金字招牌"};function Ji(n,e,t){const i=Math.min(80,Math.floor(Math.max(0,e)/12)),s=n.claimedMuseumMilestones.reduce((m,p)=>{const y=hn.museumMilestones.find(x=>x.count===p);return m+(y?.rewardHeat??0)},0),a=n.donatedItems.length*2+s,r=n.offeredAltars.length*8,o=Math.min(40,Math.floor(n.totalBoardCompleted*.8)),l=Object.values(n.npcAffinity).reduce((m,p)=>m+Math.floor(wn(p)/100),0),c=Math.min(35,Math.floor(l*.6)),d=t.dayOfSeason===15?18:t.dayOfSeason===8||t.dayOfSeason===22?12:t.isTransitionDay?6:0,f=i+a+r+o+c+d,u=f>=160?5:f>=110?4:f>=60?3:f>=25?2:1;let h=null;t.dayOfSeason===15?h="四季风物节游客潮":t.dayOfSeason===8||t.dayOfSeason===22?h="专列大集游客潮":t.dayOfSeason>=28?h="换季清仓淘货潮":t.hour>=8&&t.hour<=10?h="早班小火车游客潮":t.hour>=13&&t.hour<=15?h="午班游船游客潮":t.hour>=18&&t.hour<=20&&(h="晚班专列食客潮");const g=h!==null,v=g?Math.max(3.5,Math.min(6,Number((6.2-u*.5).toFixed(2)))):Number(Math.max(7,13-u*1.1).toFixed(2));return{score:f,tier:u,tierName:s2[u],wave:h,isWaveActive:g,spawnCooldownSec:v}}const ba=[{id:"shiye_01",name:"奔跑萝卜",stage:1,minRep:0,difficulty:1,area:"雾缝小径",captureMethod:"追"},{id:"shiye_02",name:"躲猫猫蘑菇",stage:1,minRep:0,difficulty:1,area:"雾缝小径",captureMethod:"找"},{id:"shiye_03",name:"缩地土豆精",stage:2,minRep:30,difficulty:2,area:"雾边小林",captureMethod:"卡时机"},{id:"shiye_04",name:"泡泡虾",stage:2,minRep:30,difficulty:2,area:"雾边小林",captureMethod:"哄"},{id:"shiye_05",name:"云朵棉花羊毛糖",stage:2,minRep:30,difficulty:2,area:"雾边小林",captureMethod:"哄"},{id:"shiye_06",name:"龟背田园菜",stage:3,minRep:100,difficulty:3,area:"巨菜谷",captureMethod:"卡时机"},{id:"shiye_07",name:"行走苹果树果",stage:3,minRep:100,difficulty:3,area:"巨菜谷",captureMethod:"追"},{id:"shiye_08",name:"蜜河鱼",stage:3,minRep:100,difficulty:3,area:"巨菜谷",captureMethod:"钓"}],Bf=46,zf=18,ad=96;function a2(n,e){const i=56+Math.max(1,Math.min(5,e))*14,s=ad-zf,a=s*2,o=Math.max(0,n/1e3)*i%a;return o<=s?ad-o:zf+(o-s)}function r2(n,e,t,i=0){const s=ba.find(l=>l.id===n);if(!s)return{ok:!1,grade:"locked",note:"未开放的秘境食材目标"};if(t<s.minRep)return{ok:!1,grade:"locked",note:`需要口碑达到 ${s.minRep} 才能进入${s.area}`};const a=Number.isFinite(e)?Math.abs(e):99;if(a>=18)return{ok:!1,grade:"miss",note:`${s.name}一溜烟钻回香雾里了`};const r=Kd.get(s.id),o=a<9?4:3;return{ok:!0,grade:a<9?"perfect":"good",item:{itemId:s.id,name:r?.name??s.name,stars:o,count:1,kind:"ingredient",basePrice:r?.basePrice},note:a<9?`完美抓获！得到 ${"★".repeat(o)} ${s.name}`:`漂亮！得到 ${"★".repeat(o)} ${s.name}`}}const o2=1.65,l2=2.45,c2=12,d2={down:{dx:0,dy:1},up:{dx:0,dy:-1},left:{dx:-1,dy:0},right:{dx:1,dy:0}},Xp=new Set(["prep","tray","stove","table_order","table_dirty","sink","barrel"]),u2=new Set(["pet_dog","ai_cat","npc","teammate"]);function f2(n){if(typeof n.yaw=="number")return{fx:Math.sin(n.yaw),fy:-Math.cos(n.yaw)};const e=d2[n.dir];return{fx:e.dx,fy:e.dy}}function Hf(n,e){if(e.enabled===!1)return!1;if(n.buildMode)return e.kind==="decor"||e.kind==="stove"||e.kind==="prep"||e.kind==="tray";switch(n.heldKind){case"dish":case"drink":return e.kind==="table_order"||e.kind==="tray"||e.kind==="teammate"||e.kind==="npc"||e.kind==="ai_cat"||e.kind==="portal"||e.kind==="flea_stall"||e.kind==="gourmet_cart"||e.kind==="board"||e.kind==="altar"||e.kind==="museum";case"gift":return e.kind==="npc"||e.kind==="ai_cat"||e.kind==="board"||e.kind==="altar"||e.kind==="museum"||e.kind==="portal"||e.kind==="teammate";case"dirty_plate":return e.kind==="sink";case"seed":case"tool_farm":return n.inKitchenOrDining?!0:e.kind==="plot"||e.kind==="water"||e.kind==="sign"||e.kind==="bridge"||e.kind==="portal"||e.kind==="forage"||e.kind==="altar"||e.kind==="npc"||e.kind==="board"||e.kind==="shop_stall"||e.kind==="museum"||e.kind==="shiye_rift";default:return!0}}function h2(n,e){const t=e.x-n.x,i=e.y-n.y,s=Math.hypot(t,i),a=n.viewMode==="1p"&&typeof n.yaw=="number",{fx:r,fy:o}=f2(n);if(a){if(s<.001)return null;const c=(t*r+i*o)/s;return c<.15?null:c>=.95?2.5:c>=.78?1.15:.5}if(s<.45)return 1.3;const l=(t*r+i*o)/s;return l>=.6?1.8:l>=-.15?1:.55}function p2(n,e){const t=n.heldKind==="ingredient"||n.heldKind==="dish"||n.heldKind==="drink"||n.heldKind==="dirty_plate";return n.inKitchenOrDining||t?Xp.has(e.kind)?1.25:u2.has(e.kind)?(n.heldKind==="dish"||n.heldKind==="drink"||n.heldKind==="gift")&&(e.kind==="teammate"||e.kind==="npc"||e.kind==="ai_cat")?1:.35:1:1}function m2(n,e,t=null,i){if(n.buildMode)return{primary:null,alternatives:[],yieldPetIds:[],reason:"build_mode"};const s=i??(n.viewMode==="1p"&&typeof n.yaw=="number"?l2:o2),a=[],r=e.filter(l=>Xp.has(l.kind));for(const l of e){if(l.kind!=="pet_dog"&&l.kind!=="ai_cat"||Math.hypot(l.x-n.x,l.y-n.y)>2.2)continue;r.some(f=>Math.hypot(f.x-l.x,f.y-l.y)<=1.25)&&a.push(l.id)}if(t){const l=e.find(c=>c.id===t&&c.enabled!==!1);if(l&&Math.hypot(l.x-n.x,l.y-n.y)<=c2){const c=e.filter(d=>d.id!==l.id&&Hf(n,d)&&Math.hypot(d.x-n.x,d.y-n.y)<=s).slice(0,2);return{primary:l,alternatives:c,yieldPetIds:a,reason:"manual_lock"}}}const o=[];for(const l of e){if(!Hf(n,l))continue;const c=Math.hypot(l.x-n.x,l.y-n.y);if(c>s)continue;const d=h2(n,l);if(d===null)continue;const u=1/(.35+c)*d*p2(n,l);o.push({entity:l,score:u})}return o.length===0?{primary:null,alternatives:[],yieldPetIds:a,reason:"empty"}:(o.sort((l,c)=>c.score-l.score),{primary:o[0].entity,alternatives:o.slice(1,3).map(l=>l.entity),yieldPetIds:a,reason:"auto"})}const g2={xian:"鲜",la:"辣",tian:"甜",xiang:"香",cui:"脆",suan:"酸"},Gf=new Set(["seasoning_05","seasoning_06","seasoning_11","meat_24"]),Vf=new Set(["seasoning_12","seasoning_13","seasoning_14"]),_2=new Set(["veg_18","veg_19","seasoning_07","veg_21","wild_18"]),v2=new Set(["grain_01","grain_02","grain_08","grain_09","grain_10"]);function Wf(n){if(!n)return null;let e=null,t=0;for(const[i,s]of Object.entries(n))typeof s=="number"&&s>t&&(e=i,t=s);return e?{key:e,val:t}:null}const y2={campfire:4,wok:3,claypot:10,copperpot:12,noodle:5,grill:6,fryer:4,oven:9};function x2(n,e){const t={...n};switch(e){case"cut_chunk":t.cut="chunk";break;case"cut_slice":t.cut="slice";break;case"cut_shred":t.cut="shred";break;case"cut_mince":t.cut="mince";break;case"mill":t.milled=!0;break;case"marinate":t.marinated=!0;break;case"slice_roll":t.cut="slice";break;case"render_oil":t.oilBase=!0;break;case"simmer_broth":t.brothBase=!0;break}return t}function w2(n,e){if(e.length===0)return!1;switch(n){case"claypot":case"copperpot":return e.some(t=>t.prep?.cut==="chunk"||t.prep?.cut==="mince"||t.prep?.cut==="slice");case"wok":case"fryer":return e.some(t=>t.prep?.cut==="slice"||t.prep?.marinated);case"noodle":return e.some(t=>t.prep?.cut==="shred"||t.prep?.milled);case"grill":case"oven":return e.some(t=>t.prep?.marinated||t.prep?.milled);case"campfire":return e.some(t=>!!t.prep?.cut)}}function S2(n,e,t){const i=t?[...e,t]:[...e];switch(n){case"wok":return i.some(s=>Gf.has(s));case"claypot":case"copperpot":return i.some(s=>Vf.has(s)||Gf.has(s));case"grill":case"oven":return!!t||i.includes("meat_24")||i.includes("wild_21");case"noodle":return i.some(s=>Vf.has(s)||s==="seasoning_03"||s==="seasoning_08");case"fryer":return i.includes("seasoning_05")||i.includes("grain_08");case"campfire":return i.length>=2}}function qp(n){const{station:e,items:t,baseId:i,garnishId:s,duoBonus:a=!1}=n,r=t.map(L=>L.id),o=[...r,...i?[i]:[],...s?[s]:[]],l=new Set(o);if(o.some(L=>{const U=ti(L);return U&&"prank"in U&&U.prank}))return{recipeId:"copperpot_09",name:"迷之乱炖锅",station:e,isPrank:!0,isCustom:!1,stars:1,breakdown:{ingredientScore:0,prepScore:0,stationAndBaseScore:0,garnishOrDuoScore:0,totalStars:1,notes:["误放了整蛊黑暗食材，炖成迷之乱炖锅（可拿去喂队友试毒）"]},basePrice:1,buff:"试毒翻车",feast:!1};const d=o.filter(L=>L.startsWith("shiye_")),f=d.length>0,u=Ci.filter(L=>L.id!=="copperpot_09"&&L.need.length>0&&L.need.every(U=>l.has(U))),h=u.filter(L=>L.station===e).sort((L,U)=>U.need.length-L.need.length)[0],g=h??u.sort((L,U)=>U.need.length-L.need.length)[0],v=t.length>0?t.reduce((L,U)=>L+U.stars,0)/t.length:1,m=v>=3.5?1:v>=2.5?.5:0,p=w2(e,t)?1:0,y=h||S2(e,r,i)?1:0,w=!!(s&&_2.has(s))||a?1:0,A=Math.min(4,Math.max(1,Math.round(1+m+p+y+w))),b=[];b.push(m>=1?"食材底子极鲜 (+1)":m>=.5?"食材底子不错 (+0.5)":"食材星级普通，换银/金星食材还能升档"),b.push(p>0?"刀工 / 腌制备菜对路 (+1)":"下锅前先用砧板切配或陶瓮腌制还能再 +1 星"),b.push(y>0?"厨具与底油/汤底/果木契合 (+1)":"搭配对应锅底、底油或果木炭可触发额外加成"),b.push(w>0?a?"双厨默契加成 (+1)":"出锅点睛小料提香 (+1)":"出锅撒小葱/香菜/花椒，或拉队友 3 格内同做可再 +1 星");const _={ingredientScore:m,prepScore:p,stationAndBaseScore:y,garnishOrDuoScore:w,totalStars:A,notes:b};if(f){const L=Dp.recipes.filter(N=>N.stage<=3&&N.need.every(V=>l.has(V))).sort((N,V)=>V.need.length-N.need.length)[0];if(L){const N=t.filter(V=>!L.need.includes(V.id)).length;return{recipeId:L.id,name:L.name,station:e,isPrank:!1,isCustom:!1,stars:A,breakdown:_,basePrice:L.basePrice+N*3,buff:L.buff,feast:!1}}const U=d.map(N=>({sid:N,top:Wf(ti(N)?.flavor)})).filter(N=>N.top!==null),P=Ci.filter(N=>N.id!=="copperpot_09"&&N.need.length>=2).map(N=>{const V=N.need.filter(j=>!l.has(j));if(V.length!==1)return null;const G=V[0];if(v2.has(G))return null;const D=Yn.get(G);if(!D||D.category==="seasoning")return null;const X=Wf(D.flavor);return!X||X.val<2||!U.find(j=>j.top.key===X.key)?null:{recipe:N,sameStation:N.station===e}}).filter(N=>N!==null).sort((N,V)=>N.sameStation!==V.sameStation?N.sameStation?-1:1:V.recipe.need.length-N.recipe.need.length);if(P.length>0){const N=P[0].recipe,V=Math.max(0,t.length-N.need.length);return{recipeId:`shiye_var:${N.id}`,name:`秘境·${N.name}`,station:e,isPrank:!1,isCustom:!1,stars:A,breakdown:_,basePrice:Math.round(N.basePrice*1.6)+V*3,buff:N.buff,feast:N.feast,variantOf:N.id}}}if(g){const L=t.filter(U=>!g.need.includes(U.id)).length;return{recipeId:g.id,name:g.name,station:e,isPrank:!1,isCustom:!1,stars:A,breakdown:_,basePrice:g.basePrice+L*3,buff:g.buff,feast:g.feast}}const M={};let C=0;for(const L of t){const U=ti(L.id);if(U){C+=U.basePrice;for(const[P,N]of Object.entries(U.flavor))M[P]=(M[P]??0)+N}}return{recipeId:null,name:`${Object.entries(M).sort((L,U)=>U[1]-L[1]).slice(0,2).map(([L])=>g2[L]).join("")||"家常"}小院自创菜`,station:e,isPrank:!1,isCustom:!0,stars:A,breakdown:_,basePrice:Math.max(10,Math.round(C*1.4)),buff:null,feast:!1}}const b2={1:1,2:1.3,3:1.7,4:2.5};function M2(n,e,t){let i=n*b2[e];return t?.inSeason&&(i*=1.2),t?.orderMatch&&(i*=1.5),t?.tipMultiplier&&(i*=t.tipMultiplier),Math.round(i)}const rd={board:[{op:"cut_chunk",label:"切厚块",hint:"炖煮/火锅吸汤 +1 星"},{op:"cut_slice",label:"切薄片",hint:"爆炒/炸锅/火锅脆爽 +1 星"},{op:"cut_shred",label:"切细丝",hint:"汤粉拌面入味 +1 星"},{op:"cut_mince",label:"剁馅摔打",hint:"火锅丸滑弹牙 +1 星"}],mill:[{op:"mill",label:"石磨擀压",hint:"粉面/烘焙/豆腐面点 +1 星"}],jar:[{op:"marinate",label:"陶瓮腌制",hint:"快炒/炭烤/烘焙入味 +1 星"}],slicer:[{op:"slice_roll",label:"刨片成卷",hint:"肉卷薄片快炒/涮锅 +1 星"}],oilpot:[{op:"render_oil",label:"熬炼底油",hint:"赋予油底标记"},{op:"simmer_broth",label:"吊煮高汤",hint:"赋予汤底标记"}]};function E2(n,e,t,i){if(!rd[e]?.some(c=>c.op===t))return{ok:!1,error:"当前备菜台不支持这个工序",items:[...n]};const a=Kn(n,i,1);if(!a.ok||!a.consumed)return{ok:!1,error:"原料数量不足",items:[...n]};if(a.consumed.kind!=="ingredient")return{ok:!1,error:"只有食材可以进行备菜预处理",items:[...n]};const r=x2(a.consumed.prep,t),o=ti(a.consumed.itemId),l={itemId:a.consumed.itemId,name:o?.name??a.consumed.name??a.consumed.itemId,stars:a.consumed.stars,count:1,kind:"ingredient",prep:r,basePrice:a.consumed.basePrice};return{ok:!0,items:As(a.items,l),output:l}}function T2(n,e,t,i){const s=n[t.stationId];if(s&&s.status!=="idle")return{ok:!1,error:"这口锅正在忙，先取菜或等它保温出锅",stoves:n,items:[...e]};if(t.ingredientKeys.length===0)return{ok:!1,error:"至少放 1 样食材才能开做",stoves:n,items:[...e]};if(t.ingredientKeys.length>5)return{ok:!1,error:"单锅最多放 5 样食材",stoves:n,items:[...e]};let a=[...e];const r=[];for(const u of t.ingredientKeys){const h=Kn(a,u,1);if(!h.ok||!h.consumed||h.consumed.kind!=="ingredient")return{ok:!1,error:"所选食材数量不够",stoves:n,items:[...e]};a=h.items,r.push({id:h.consumed.itemId,stars:h.consumed.stars,prep:h.consumed.prep})}let o;if(t.baseKey){const u=Kn(a,t.baseKey,1);if(!u.ok||!u.consumed)return{ok:!1,error:"底料数量不够",stoves:n,items:[...e]};a=u.items,o=u.consumed.itemId}let l;if(t.garnishKey){const u=Kn(a,t.garnishKey,1);if(!u.ok||!u.consumed)return{ok:!1,error:"点睛小料数量不够",stoves:n,items:[...e]};a=u.items,l=u.consumed.itemId}const c=qp({station:t.stationId,items:r,baseId:o,garnishId:l,duoBonus:t.duoBonus}),d=y2[t.stationId];return{ok:!0,stoves:{...n,[t.stationId]:{stationId:t.stationId,status:"cooking",startedAtMs:i,finishAtMs:i+d*1e3,durationSec:d,result:c}},items:a,result:c,memoryCandidate:{stationId:t.stationId,name:c.name,stars:c.stars,itemIds:r.map(u=>u.id),itemPreps:r.map(u=>u.prep),baseId:o,garnishId:l}}}function A2(n,e){const t=[];let i=!1;const s={...n};for(const a of Object.keys(n)){const r=n[a];if(r.status==="cooking"&&r.finishAtMs!==void 0&&e>=r.finishAtMs){const o={...r,status:"ready"};s[a]=o,t.push(o),i=!0}}return{stoves:i?s:n,newlyReady:t}}function R2(n,e,t){const i=n[t];if(!i||i.status!=="ready"||!i.result)return{ok:!1,stoves:n,items:[...e]};const s={itemId:i.result.recipeId??`custom_${i.result.name}`,name:i.result.name,stars:i.result.stars,count:1,kind:"dish",basePrice:i.result.basePrice,variantOf:i.result.variantOf};return{ok:!0,stoves:{...n,[t]:{stationId:t,status:"idle"}},items:As(e,s),dish:s}}function C2(n,e){const t=n.findIndex(o=>o.stationId===e.stationId&&o.name===e.name),i={...e,id:t>=0?n[t].id:`mem_${e.stationId}_${Date.now()}_${n.length}`},s=n.filter((o,l)=>l!==t),a=s.filter(o=>o.stationId===e.stationId);return[...s.filter(o=>o.stationId!==e.stationId),i,...a.slice(0,5)]}function P2(n,e){let t=[...n];const i=[],s=[];for(let o=0;o<e.itemIds.length;o++){const l=e.itemIds[o],c=e.itemPreps[o],d=tc(t,l,c);!d.ok||!d.consumed?s.push(ti(l)?.name??l):(t=d.items,i.push(Xt(d.consumed)))}let a;if(e.baseId){const o=tc(t,e.baseId);o.ok&&o.consumed&&(t=o.items,a=Xt(o.consumed))}let r;if(e.garnishId){const o=tc(t,e.garnishId);o.ok&&o.consumed&&(t=o.items,r=Xt(o.consumed))}return s.length>0?{ok:!1,missing:s}:{ok:!0,missing:[],req:{stationId:e.stationId,ingredientKeys:i,baseKey:a,garnishKey:r}}}function I2(n,e,t){return e<=0?n:{hunger:Math.max(0,n.hunger-100/1200*e),thirst:Math.max(0,n.thirst-100/900*e)}}function od(n){const e=Math.min(n.hunger,n.thirst);return e<5?.7:e<20?.85:1}function Yp(n,e){return e.kind==="dish"?{hunger:Math.min(100,n.hunger+30+e.stars*8),thirst:n.thirst}:e.kind==="drink"?{hunger:n.hunger,thirst:Math.min(100,n.thirst+40)}:e.kind==="ingredient"?{hunger:Math.min(100,n.hunger+8),thirst:Math.min(100,n.thirst+8)}:n}const $f=[{name:"老鲁（木匠）",type:"local",npcId:"npc_lu"},{name:"春婶（杂货）",type:"local",npcId:"npc_chunshen"},{name:"小满（站务）",type:"local",npcId:"npc_xiaoman"},{name:"阿浪（渔夫）",type:"local",npcId:"npc_alang"},{name:"海钓游客",type:"tourist"},{name:"背包驴友",type:"tourist"}];function Zf(n,e,t=2,i){const s=Ci.filter(f=>f.id!=="copperpot_09"&&f.unlockStage<=t);let a=s[Math.abs(e)%s.length]??Ci[0];const r=$f[Math.abs(e*3+1)%$f.length];let o=r.type==="local"?"local_npc":"tourist",l=r.name,c=r.type,d=r.npcId;if(i?.clock?.dayOfSeason===15&&Math.abs(e)%3===0)o="festival_group",c="tourist",l="风物节观光团",d=void 0;else if((i?.heatTier??1)>=3&&Math.abs(e)%5===0)o="food_blogger",c="tourist",l="探店美食博主",d=void 0;else if(o==="local_npc"&&!d){const f=hn.npcDetails[Math.abs(e)%hn.npcDetails.length];f&&(d=f.id)}if(o==="local_npc"&&d){const f=Jd.get(d)?.loves??[],u=s.filter(h=>f.includes(h.name));u.length>0&&Math.abs(e)%4!==0&&(a=u[Math.abs(e)%u.length])}return{tableId:n,guestName:l,guestType:c,guestRole:o,npcId:d,recipeId:a.id,recipeName:a.name,basePrice:a.basePrice,patienceSec:35,maxPatienceSec:35}}function k2(n,e){const t=Yn.get(n);if(!t)return!1;const i=t.seasons;if(i==="四季"||i==="-")return!0;const s=e==="spring"?"春":e==="summer"?"夏":e==="autumn"?"秋":"冬";return i.includes(s)}function L2(n,e,t,i){const s=e.itemId.startsWith("shiye_var:")||!!e.variantOf,a=e.itemId.startsWith("shiye_var:")?e.itemId.slice(10):e.variantOf??e.itemId,r=a===n.recipeId||e.itemId===n.recipeId||e.name===n.recipeName,o=Ci.find(y=>y.id===a),l=typeof e.basePrice=="number"&&e.basePrice>0?e.basePrice:o?s?Math.round(o.basePrice*1.6):o.basePrice:n.basePrice,c=o?o.need.some(y=>k2(y,t)):!1;let d=0;const f=[];(n.guestType==="tourist"||n.guestRole==="tourist")&&(d+=.15,f.push("游客 +0.15")),n.guestRole==="food_blogger"&&e.stars>=3&&(d+=.85,f.push("博主盛赞 +0.85")),(i?.clock?.dayOfSeason===15||n.guestRole==="festival_group")&&(d+=.35,f.push("风物节 +0.35")),i?.clock?.isTransitionDay&&c&&(d+=.25,f.push("换季清仓 +0.25"));const u=i?.weather??i?.clock?.weather;(u==="snow"||u==="blizzard")&&(o?.station==="copperpot"||o?.station==="claypot")&&(d+=.5,f.push("雪天热锅 +0.50"));const h=Math.min(2.6,Number((1+d).toFixed(4))),g=M2(l,e.stars,{inSeason:c,orderMatch:r,tipMultiplier:h}),v=r?2+e.stars:1+Math.floor(e.stars/2),m=f.length>0?` [${f.join("、")}]`:"",p=r?`正中「${n.recipeName}」点单（×1.5）${m}`:`客人改尝了「${e.name??e.itemId}」，也吃得很开心${m}`;return{earnedCoins:g,repGain:v,matched:r,tipMultiplier:h,note:p}}function Kp(n){return n.harvestedCount>=2&&n.cookedCount>=1&&n.openedShop&&n.servedCount>=1}function Jp(){return{campfire:{stationId:"campfire",status:"idle"},claypot:{stationId:"claypot",status:"idle"},copperpot:{stationId:"copperpot",status:"idle"},wok:{stationId:"wok",status:"idle"},noodle:{stationId:"noodle",status:"idle"},grill:{stationId:"grill",status:"idle"},fryer:{stationId:"fryer",status:"idle"},oven:{stationId:"oven",status:"idle"}}}function Xf(n,e=Date.now()){return{schemaVersion:2,savedAtMs:e,coins:120,rep:12,shopOpen:!0,vitals:{hunger:82,thirst:74},inventory:$x(),stoves:Jp(),memories:[],discoveredRecipes:[],journal:{harvestedCount:0,preppedCount:0,cookedCount:0,openedShop:!0,servedCount:0,rewardClaimed:!1},crops:n.map(t=>({...t})),trays:{tray_croissant:9,tray_cupcake:8,tray_waffle:10,tray_tomato:9},m4:Wp()}}function N2(n){return JSON.stringify({...n,savedAtMs:Date.now()})}function D2(n,e){if(!n)return e;try{const t=JSON.parse(n);return t.schemaVersion!==2||!Array.isArray(t.inventory)||!t.vitals||!t.journal?e:{schemaVersion:2,savedAtMs:typeof t.savedAtMs=="number"?t.savedAtMs:e.savedAtMs,coins:typeof t.coins=="number"&&Number.isFinite(t.coins)?Math.max(0,Math.floor(t.coins)):e.coins,rep:typeof t.rep=="number"&&Number.isFinite(t.rep)?Math.max(0,Math.floor(t.rep)):e.rep,shopOpen:typeof t.shopOpen=="boolean"?t.shopOpen:e.shopOpen,vitals:{hunger:typeof t.vitals.hunger=="number"?Math.max(0,Math.min(100,t.vitals.hunger)):e.vitals.hunger,thirst:typeof t.vitals.thirst=="number"?Math.max(0,Math.min(100,t.vitals.thirst)):e.vitals.thirst},inventory:t.inventory,stoves:{...Jp(),...t.stoves??{}},memories:Array.isArray(t.memories)?t.memories:[],discoveredRecipes:Array.isArray(t.discoveredRecipes)?t.discoveredRecipes:[],journal:{harvestedCount:Number(t.journal.harvestedCount)||0,preppedCount:Number(t.journal.preppedCount)||0,cookedCount:Number(t.journal.cookedCount)||0,openedShop:!!t.journal.openedShop,servedCount:Number(t.journal.servedCount)||0,rewardClaimed:!!t.journal.rewardClaimed},crops:Array.isArray(t.crops)&&t.crops.length>0?t.crops:e.crops,trays:t.trays&&typeof t.trays=="object"?{...e.trays,...t.trays}:e.trays,m4:$p(t.m4)}}catch{return e}}const qf=44,Yf=18,Kf=92,U2=62;function O2(n){const e=Kf-Yf,t=e*2,s=Math.max(0,n/1e3)*U2%t;return s<=e?Kf-s:Yf+(s-e)}const jp={spring:"春",summer:"夏",autumn:"秋",winter:"冬"};function F2(n,e){return!e||n.seasons==="四季"?!0:n.seasons.includes(jp[e])}function B2(n,e){if(e===void 0||n.time==="全天"||n.time==="退潮")return!0;const t=(Math.floor(e)%24+24)%24;switch(n.time){case"白天":return t>=6&&t<18;case"清晨":return t>=5&&t<9;case"傍晚-深夜":return t>=17||t<4;case"夜晚":return t>=19||t<6;case"深夜":return t>=22||t<4;default:return!0}}function z2(n,e,t){const i=n.weather;return i==="任意"?!0:i==="暗河"?e!=="winter":i==="冰窟"?e==="winter":t?i==="晴"?t==="sunny"||t==="sakura"||t==="maple"||t==="meteor"||t==="aurora":i==="雨"||i==="雨（瀑布下）"?t==="rain"||t==="storm":i==="雷暴"?t==="storm":i==="樱花雨"?t==="sakura":i==="暴风雪"?e==="winter"&&t==="blizzard":!0:!0}function H2(n,e,t,i){const s=Number.isFinite(e)?Math.abs(e):99;if(s>=17)return{ok:!1,grade:"miss",note:"收竿偏了，鱼儿摆尾溜走了"};const a=ws.some(p=>p.spotId===n)?n:"pond_edge",r=ws.filter(p=>p.spotId===a),o=r.filter(p=>F2(p,i?.season)),l=o.filter(p=>B2(p,i?.hour)),c=l.filter(p=>z2(p,i?.season,i?.weather)),d=c.length>0?c:l.length>0?l:o.length>0?o:r,f=Math.abs(Math.floor(Number.isFinite(t)?t:0)),u=d[f%d.length],h=s<7,g=h?f%2===0?4:3:f%2===0?3:2,v=u.minCm!==null&&u.maxCm!==null?u.minCm===u.maxCm?u.minCm:u.minCm+Math.abs(Math.floor(f*13))%(u.maxCm-u.minCm+1):void 0,m=v!==void 0?`（${v} cm）`:"";if(u.foragePoolIds&&u.foragePoolIds.length>0){const p=u.foragePoolIds[f%u.foragePoolIds.length],x=Yn.get(p)?.name??p;return{ok:!0,grade:h?"perfect":"good",fishId:u.fishId,fishName:u.name,rarity:u.rarity,lengthCm:v,item:{itemId:p,name:x,stars:g,count:1,kind:"ingredient"},note:h?`退潮满载！赶海拾得 ${"★".repeat(g)} ${x}`:`赶海收获 ${"★".repeat(g)} ${x}`}}if(u.special==="drift_bottle"){const p=i?.season?jp[i.season]:"春",y=ka.filter(w=>!w.prank&&w.unlockStage<=2&&w.category!=="seasoning"&&(w.seasons==="四季"||w.seasons.includes(p))),x=y[f%Math.max(1,y.length)]??Yn.get("veg_01");return{ok:!0,grade:h?"perfect":"good",fishId:u.fishId,fishName:u.name,rarity:u.rarity,lengthCm:void 0,item:{itemId:x.id,name:x.name,stars:g,count:1,kind:"ingredient"},note:`捞到漂流瓶！内附「${"★".repeat(g)} ${x.name}」与一份小镇种子札记`}}if(u.ingredientId){const y=Yn.get(u.ingredientId)?.name??u.name;return{ok:!0,grade:h?"perfect":"good",fishId:u.fishId,fishName:u.name,rarity:u.rarity,lengthCm:v,item:{itemId:u.ingredientId,name:y,stars:g,count:1,kind:"ingredient"},note:h?`完美收竿！钓到 ${"★".repeat(g)} ${y}${m}`:`不错！钓到 ${"★".repeat(g)} ${y}${m}`}}return{ok:!0,grade:h?"perfect":"good",fishId:u.fishId,fishName:u.name,rarity:u.rarity,lengthCm:v,item:{itemId:u.fishId,name:u.name,stars:u.rarity==="垃圾"?1:g,count:1,kind:"fish"},note:h?`完美收竿！钓到 ${"★".repeat(u.rarity==="垃圾"?1:g)} ${u.name}${m}`:`不错！钓到 ${u.name}${m}`}}const G2={forage_mushroom_1:{itemId:"wild_01",count:2,stars:3},forage_mushroom_2:{itemId:"wild_04",count:2,stars:3},forage_apple:{itemId:"wild_09",count:2,stars:3}},Qp=Gp.map(n=>{const e=Yn.get(n);return{itemId:n,name:e?.name??n,unitPrice:Math.max(2,(e?.basePrice??4)*2)}});new Map(Qp.map(n=>[n.itemId,n]));const V2={spring:"summer",summer:"autumn",autumn:"winter",winter:"spring"},W2={spring:["veg_05","veg_22","veg_14","veg_17"],summer:["veg_04","veg_23","grain_04","veg_03"],autumn:["veg_08","veg_09","veg_21","wild_09"],winter:["veg_06","veg_12","veg_13","wild_10"]};function $2(n){const e=Qp.map(s=>({...s}));if(!n?.isTransitionDay)return e;const t=V2[n.season],i=W2[t]??[];for(const s of i){if(jd.has(s))continue;const a=Yn.get(s);!a||a.prank||e.push({itemId:s,name:a.name,unitPrice:Math.max(4,a.basePrice*2),isClearance:!0})}return e}function Z2(n,e){return(n.weather==="rain"||n.weather==="storm")&&n.gameDay!==e}function Jf(n){const e=18*n.stars;return n.itemId.startsWith("custom_")?Math.min(e,Math.round((n.basePrice??14)*1.3)):n.itemId.startsWith("shiye_var:")?Math.round(e*1.35):e}function jf(n){const e=35*n.stars;return n.itemId.startsWith("custom_")?Math.min(e,Math.round((n.basePrice??14)*1.3)):n.itemId.startsWith("shiye_var:")?Math.round(e*1.35):e}const X2=["bakery_main","qixia_street","forest_stream"],ji={bakery_main:{id:"bakery_main",name:"暖阳烘焙馆",subtitle:"前厅陈列 · 开放厨房 · 后院菜地",indoor:!0,defaultSpawn:{x:14.35,y:11.35,yaw:.08},portals:[{propId:"portal_to_street",toZone:"qixia_street",spawnX:18,spawnY:14,spawnYaw:0},{propId:"bridge_east",toZone:"forest_stream",spawnX:4,spawnY:12,spawnYaw:Math.PI/2}]},qixia_street:{id:"qixia_street",name:"栖霞镇主街广场",subtitle:"小火车站台 · 喷泉市集 · 邻居店铺",indoor:!1,defaultSpawn:{x:18,y:14,yaw:0},portals:[{propId:"portal_to_bakery",toZone:"bakery_main",spawnX:15,spawnY:7,spawnYaw:Math.PI},{propId:"portal_street_forest",toZone:"forest_stream",spawnX:4,spawnY:12,spawnYaw:Math.PI/2}]},forest_stream:{id:"forest_stream",name:"森林溪流与东海栈桥",subtitle:"瀑布垂钓 · 采菇拾果 · 丰收花篮祭坛",indoor:!1,defaultSpawn:{x:4,y:12,yaw:Math.PI/2},portals:[{propId:"portal_forest_bakery",toZone:"bakery_main",spawnX:24,spawnY:18,spawnYaw:-Math.PI/2}]}};function q2(){const t=Array.from({length:22},(d,f)=>Array.from({length:32},(u,h)=>(h*7+f*13)%11===0?"grass_flower":"grass")),i=new Set,s=(d,f,u,h=!1)=>{f<0||f>=22||d<0||d>=32||(t[f][d]=u,h?i.add(`${d},${f}`):i.delete(`${d},${f}`))},a=(d,f,u,h,g,v=!1)=>{for(let m=f;m<=h;m++)for(let p=d;p<=u;p++)s(p,m,g,v)};a(0,0,31,0,"rail",!0),a(0,1,31,2,"platform"),a(0,3,31,5,"cobble"),a(8,6,22,13,"wood"),a(8,6,13,6,"wall",!0),a(17,6,22,6,"wall",!0),a(8,13,13,13,"wall",!0),a(17,13,22,13,"wall",!0),a(8,6,8,13,"wall",!0),a(22,6,22,13,"wall",!0),a(5,14,5,20,"fence",!0),a(25,14,25,17,"fence",!0),a(5,20,25,20,"fence",!0);const r=[];for(let d=15;d<=16;d++)for(let f=9;f<=12;f++)s(f,d,f<=10?"soil_wet":"soil_dry"),r.push({x:f,y:d,crop:f%2===0?"tomato":"potato",stage:d===15?2:1,watered:f<=10});a(18,16,22,18,"water",!0),a(28,6,29,21,"water",!0),a(27,17,30,18,"bridge",!1),i.add("12,9");const o=[{id:"prep_slicer",kind:"prep",stationId:"slicer",x:9,y:7,label:"切肉刨片机",zoneTag:"kitchen"},{id:"prep_board",kind:"prep",stationId:"board",x:10,y:7,label:"木砧板",zoneTag:"kitchen"},{id:"prep_mill",kind:"prep",stationId:"mill",x:11,y:7,label:"石磨台",zoneTag:"kitchen"},{id:"prep_jar",kind:"prep",stationId:"jar",x:12,y:7,label:"腌制陶瓮",zoneTag:"kitchen"},{id:"prep_oilpot",kind:"prep",stationId:"oilpot",x:13,y:7,label:"熬油小锅",zoneTag:"kitchen"},{id:"tray_croissant",kind:"tray",x:13,y:9,label:"可颂托盘",zoneTag:"kitchen",trayInfo:{itemName:"黄油可颂",count:9,capacity:12}},{id:"tray_cupcake",kind:"tray",x:14,y:9,label:"奶油杯盘",zoneTag:"kitchen",trayInfo:{itemName:"薄荷奶油杯",count:8,capacity:12}},{id:"tray_waffle",kind:"tray",x:15,y:9,label:"华夫饼盘",zoneTag:"kitchen",trayInfo:{itemName:"金黄华夫饼",count:10,capacity:12}},{id:"tray_tomato",kind:"tray",x:16,y:9,label:"鲜蔬托盘",zoneTag:"kitchen",trayInfo:{itemName:"水润番茄",count:9,capacity:12}},{id:"stove_wok",kind:"stove",stationId:"wok",x:18,y:7,label:"大铁炒锅",zoneTag:"kitchen"},{id:"stove_claypot",kind:"stove",stationId:"claypot",x:19,y:7,label:"砂锅汤煲",zoneTag:"kitchen"},{id:"stove_copperpot",kind:"stove",stationId:"copperpot",x:20,y:7,label:"铜火锅",zoneTag:"kitchen"},{id:"stove_noodle",kind:"stove",stationId:"noodle",x:21,y:7,label:"煮面大釜",zoneTag:"kitchen"},{id:"stove_grill",kind:"stove",stationId:"grill",x:18,y:10,label:"果木炭烤架",zoneTag:"kitchen"},{id:"stove_fryer",kind:"stove",stationId:"fryer",x:19,y:10,label:"滚油炸锅",zoneTag:"kitchen"},{id:"stove_oven",kind:"stove",stationId:"oven",x:20,y:10,label:"砖石烘焙窑",zoneTag:"kitchen"},{id:"sink_1",kind:"sink",x:21,y:10,label:"水槽洗碗",zoneTag:"kitchen"},{id:"stove_campfire",kind:"stove",stationId:"campfire",x:16,y:15,label:"营火铁锅",zoneTag:"farm"},{id:"table_1",kind:"table_order",x:10,y:11,label:"1号桌（等菜）",zoneTag:"dining"},{id:"table_2",kind:"table_dirty",x:18,y:12,label:"2号桌（待收）",zoneTag:"dining"},{id:"shop_sign",kind:"sign",x:13,y:5,label:"营业木牌",zoneTag:"town"},{id:"town_board",kind:"board",x:7,y:4,label:"社区告示板",zoneTag:"town"},{id:"portal_to_street",kind:"portal",x:15,y:4,label:"去栖霞镇主街",zoneTag:"town"},{id:"bridge_east",kind:"portal",x:27,y:18,label:"过桥去森林溪流",zoneTag:"town"},{id:"pond_edge",kind:"water",x:18,y:16,label:"后院鱼塘",zoneTag:"farm"}];for(const d of o)d.kind!=="water"&&d.kind!=="bridge"&&d.kind!=="sign"&&d.kind!=="portal"&&i.add(`${d.x},${d.y}`);for(const d of r)o.push({id:`plot_${d.x}_${d.y}`,kind:"plot",x:d.x,y:d.y,label:d.stage===2?`收${d.crop==="tomato"?"番茄":"土豆"}`:d.watered?"生长中":"浇水",zoneTag:"farm"});const l=[{x:2,y:7},{x:4,y:10},{x:24,y:8},{x:26,y:12},{x:3,y:17}];for(const d of l)i.add(`${d.x},${d.y}`);return{zoneId:"bakery_main",w:32,h:22,tiles:t,solidTiles:i,props:o,crops:r,trees:l,lamps:[{x:11.5,y:8.5},{x:18.5,y:8.5},{x:11.5,y:11.2},{x:18.5,y:11.2}]}}function Y2(){const t=Array.from({length:24},(c,d)=>Array.from({length:36},(f,u)=>(u*5+d*11)%9===0?"grass_flower":"grass")),i=new Set,s=(c,d,f,u=!1)=>{d<0||d>=24||c<0||c>=36||(t[d][c]=f,u?i.add(`${c},${d}`):i.delete(`${c},${d}`))},a=(c,d,f,u,h,g=!1)=>{for(let v=d;v<=u;v++)for(let m=c;m<=f;m++)s(m,v,h,g)};a(0,0,35,1,"rail",!0),a(0,2,35,3,"platform",!1),a(0,4,35,15,"cobble",!1),a(17,8,19,10,"water",!0),a(0,17,35,23,"wall",!0),a(17,17,19,17,"wood",!1),a(0,16,35,16,"cobble",!1),a(0,2,0,16,"fence",!0),a(35,2,35,16,"fence",!0);const r=[{id:"portal_to_bakery",kind:"portal",x:18,y:16,label:"回自家暖阳烘焙馆",zoneTag:"town"},{id:"stall_chunshen",kind:"shop_stall",x:9,y:6,label:"春婶种子杂货档",zoneTag:"town"},{id:"stall_lu",kind:"shop_stall",x:14,y:6,label:"老鲁木匠工坊档",zoneTag:"town"},{id:"stall_tieshan",kind:"shop_stall",x:23,y:6,label:"铁山铁匠炉铺",zoneTag:"town"},{id:"museum_hall",kind:"museum",x:32,y:6,label:"白爷爷农渔展览馆",zoneTag:"town"},{id:"gourmet_cart",kind:"gourmet_cart",x:28,y:5,label:"食神悬赏餐车",zoneTag:"town"},{id:"street_board",kind:"board",x:16,y:11,label:"广场社区告示板",zoneTag:"town"},{id:"flea_west",kind:"flea_stall",x:11,y:15,label:"左邻跳蚤货架",zoneTag:"town"},{id:"flea_east",kind:"flea_stall",x:25,y:15,label:"右邻跳蚤货架",zoneTag:"town"},{id:"portal_street_forest",kind:"portal",x:33,y:10,label:"东出小镇去森林溪流",zoneTag:"town"}];for(const c of r)c.kind!=="portal"&&i.add(`${c.x},${c.y}`);for(let c=31;c<=33;c++)for(let d=5;d<=6;d++)i.add(`${c},${d}`);const o=[{x:2,y:7},{x:2,y:13},{x:34,y:4},{x:33,y:14}];for(const c of o)i.add(`${c.x},${c.y}`);return{zoneId:"qixia_street",w:36,h:24,tiles:t,solidTiles:i,props:r,crops:[],trees:o,lamps:[{x:7,y:11},{x:13,y:11},{x:23,y:11},{x:29,y:11}]}}function K2(){const t=Array.from({length:24},(c,d)=>Array.from({length:34},(f,u)=>(u*7+d*17)%10===0?"grass_flower":"grass")),i=new Set,s=(c,d,f,u=!1)=>{d<0||d>=24||c<0||c>=34||(t[d][c]=f,u?i.add(`${c},${d}`):i.delete(`${c},${d}`))},a=(c,d,f,u,h,g=!1)=>{for(let v=d;v<=u;v++)for(let m=c;m<=f;m++)s(m,v,h,g)};a(0,0,33,0,"fence",!0),a(0,23,33,23,"fence",!0),a(0,0,0,23,"fence",!0),a(0,11,0,13,"bridge",!1),a(7,2,21,6,"water",!0),a(23,3,25,22,"sand",!1),a(26,4,33,22,"water",!0),a(24,13,30,14,"bridge",!1),a(1,11,4,13,"bridge",!1);const r=[{id:"portal_forest_bakery",kind:"portal",x:2,y:12,label:"过木桥回自家后院",zoneTag:"town"},{id:"fish_stream",kind:"water",x:14,y:7,label:"森林瀑布溪流钓点",zoneTag:"farm"},{id:"fish_pier",kind:"water",x:30,y:13,label:"东海深水栈桥钓点",zoneTag:"farm"},{id:"fish_shoal",kind:"water",x:25,y:19,label:"东海浅滩礁石钓点",zoneTag:"farm"},{id:"fish_cave",kind:"water",x:8,y:7,label:"北崖暗河冰窟钓点",zoneTag:"farm"},{id:"shiye_rift",kind:"shiye_rift",x:4,y:7,label:"食野香雾缝隙（可选）",zoneTag:"farm"},{id:"forage_mushroom_1",kind:"forage",x:9,y:10,label:"采林间香菇",zoneTag:"farm"},{id:"forage_mushroom_2",kind:"forage",x:18,y:16,label:"采松树口蘑",zoneTag:"farm"},{id:"forage_apple",kind:"forage",x:13,y:15,label:"摘山野甜果",zoneTag:"farm"},{id:"harvest_altar",kind:"altar",x:17,y:11,label:"四季丰收花篮祭坛",zoneTag:"farm"}];i.add("17,11");const o=[{x:5,y:5},{x:6,y:16},{x:11,y:19},{x:16,y:20},{x:21,y:18},{x:22,y:8}];for(const c of o)i.add(`${c.x},${c.y}`);return{zoneId:"forest_stream",w:34,h:24,tiles:t,solidTiles:i,props:r,crops:[],trees:o,lamps:[{x:25,y:12.5},{x:29,y:12.5},{x:16,y:10.5}]}}function nc(n){switch(n){case"qixia_street":return Y2();case"forest_stream":return K2();case"bakery_main":default:return q2()}}function J2(n,e){return ji[n].portals.find(t=>t.propId===e)}var St;(function(n){n.assertEqual=s=>{};function e(s){}n.assertIs=e;function t(s){throw new Error}n.assertNever=t,n.arrayToEnum=s=>{const a={};for(const r of s)a[r]=r;return a},n.getValidEnumValues=s=>{const a=n.objectKeys(s).filter(o=>typeof s[s[o]]!="number"),r={};for(const o of a)r[o]=s[o];return n.objectValues(r)},n.objectValues=s=>n.objectKeys(s).map(function(a){return s[a]}),n.objectKeys=typeof Object.keys=="function"?s=>Object.keys(s):s=>{const a=[];for(const r in s)Object.prototype.hasOwnProperty.call(s,r)&&a.push(r);return a},n.find=(s,a)=>{for(const r of s)if(a(r))return r},n.isInteger=typeof Number.isInteger=="function"?s=>Number.isInteger(s):s=>typeof s=="number"&&Number.isFinite(s)&&Math.floor(s)===s;function i(s,a=" | "){return s.map(r=>typeof r=="string"?`'${r}'`:r).join(a)}n.joinValues=i,n.jsonStringifyReplacer=(s,a)=>typeof a=="bigint"?a.toString():a})(St||(St={}));var Qf;(function(n){n.mergeShapes=(e,t)=>({...e,...t})})(Qf||(Qf={}));const Ie=St.arrayToEnum(["string","nan","number","integer","float","boolean","date","bigint","symbol","function","undefined","null","array","object","unknown","promise","void","never","map","set"]),fs=n=>{switch(typeof n){case"undefined":return Ie.undefined;case"string":return Ie.string;case"number":return Number.isNaN(n)?Ie.nan:Ie.number;case"boolean":return Ie.boolean;case"function":return Ie.function;case"bigint":return Ie.bigint;case"symbol":return Ie.symbol;case"object":return Array.isArray(n)?Ie.array:n===null?Ie.null:n.then&&typeof n.then=="function"&&n.catch&&typeof n.catch=="function"?Ie.promise:typeof Map<"u"&&n instanceof Map?Ie.map:typeof Set<"u"&&n instanceof Set?Ie.set:typeof Date<"u"&&n instanceof Date?Ie.date:Ie.object;default:return Ie.unknown}},ue=St.arrayToEnum(["invalid_type","invalid_literal","custom","invalid_union","invalid_union_discriminator","invalid_enum_value","unrecognized_keys","invalid_arguments","invalid_return_type","invalid_date","invalid_string","too_small","too_big","invalid_intersection_types","not_multiple_of","not_finite"]);class is extends Error{get errors(){return this.issues}constructor(e){super(),this.issues=[],this.addIssue=i=>{this.issues=[...this.issues,i]},this.addIssues=(i=[])=>{this.issues=[...this.issues,...i]};const t=new.target.prototype;Object.setPrototypeOf?Object.setPrototypeOf(this,t):this.__proto__=t,this.name="ZodError",this.issues=e}format(e){const t=e||function(a){return a.message},i={_errors:[]},s=a=>{for(const r of a.issues)if(r.code==="invalid_union")r.unionErrors.map(s);else if(r.code==="invalid_return_type")s(r.returnTypeError);else if(r.code==="invalid_arguments")s(r.argumentsError);else if(r.path.length===0)i._errors.push(t(r));else{let o=i,l=0;for(;l<r.path.length;){const c=r.path[l];l===r.path.length-1?(o[c]=o[c]||{_errors:[]},o[c]._errors.push(t(r))):o[c]=o[c]||{_errors:[]},o=o[c],l++}}};return s(this),i}static assert(e){if(!(e instanceof is))throw new Error(`Not a ZodError: ${e}`)}toString(){return this.message}get message(){return JSON.stringify(this.issues,St.jsonStringifyReplacer,2)}get isEmpty(){return this.issues.length===0}flatten(e=t=>t.message){const t={},i=[];for(const s of this.issues)if(s.path.length>0){const a=s.path[0];t[a]=t[a]||[],t[a].push(e(s))}else i.push(e(s));return{formErrors:i,fieldErrors:t}}get formErrors(){return this.flatten()}}is.create=n=>new is(n);const ld=(n,e)=>{let t;switch(n.code){case ue.invalid_type:n.received===Ie.undefined?t="Required":t=`Expected ${n.expected}, received ${n.received}`;break;case ue.invalid_literal:t=`Invalid literal value, expected ${JSON.stringify(n.expected,St.jsonStringifyReplacer)}`;break;case ue.unrecognized_keys:t=`Unrecognized key(s) in object: ${St.joinValues(n.keys,", ")}`;break;case ue.invalid_union:t="Invalid input";break;case ue.invalid_union_discriminator:t=`Invalid discriminator value. Expected ${St.joinValues(n.options)}`;break;case ue.invalid_enum_value:t=`Invalid enum value. Expected ${St.joinValues(n.options)}, received '${n.received}'`;break;case ue.invalid_arguments:t="Invalid function arguments";break;case ue.invalid_return_type:t="Invalid function return type";break;case ue.invalid_date:t="Invalid date";break;case ue.invalid_string:typeof n.validation=="object"?"includes"in n.validation?(t=`Invalid input: must include "${n.validation.includes}"`,typeof n.validation.position=="number"&&(t=`${t} at one or more positions greater than or equal to ${n.validation.position}`)):"startsWith"in n.validation?t=`Invalid input: must start with "${n.validation.startsWith}"`:"endsWith"in n.validation?t=`Invalid input: must end with "${n.validation.endsWith}"`:St.assertNever(n.validation):n.validation!=="regex"?t=`Invalid ${n.validation}`:t="Invalid";break;case ue.too_small:n.type==="array"?t=`Array must contain ${n.exact?"exactly":n.inclusive?"at least":"more than"} ${n.minimum} element(s)`:n.type==="string"?t=`String must contain ${n.exact?"exactly":n.inclusive?"at least":"over"} ${n.minimum} character(s)`:n.type==="number"?t=`Number must be ${n.exact?"exactly equal to ":n.inclusive?"greater than or equal to ":"greater than "}${n.minimum}`:n.type==="bigint"?t=`Number must be ${n.exact?"exactly equal to ":n.inclusive?"greater than or equal to ":"greater than "}${n.minimum}`:n.type==="date"?t=`Date must be ${n.exact?"exactly equal to ":n.inclusive?"greater than or equal to ":"greater than "}${new Date(Number(n.minimum))}`:t="Invalid input";break;case ue.too_big:n.type==="array"?t=`Array must contain ${n.exact?"exactly":n.inclusive?"at most":"less than"} ${n.maximum} element(s)`:n.type==="string"?t=`String must contain ${n.exact?"exactly":n.inclusive?"at most":"under"} ${n.maximum} character(s)`:n.type==="number"?t=`Number must be ${n.exact?"exactly":n.inclusive?"less than or equal to":"less than"} ${n.maximum}`:n.type==="bigint"?t=`BigInt must be ${n.exact?"exactly":n.inclusive?"less than or equal to":"less than"} ${n.maximum}`:n.type==="date"?t=`Date must be ${n.exact?"exactly":n.inclusive?"smaller than or equal to":"smaller than"} ${new Date(Number(n.maximum))}`:t="Invalid input";break;case ue.custom:t="Invalid input";break;case ue.invalid_intersection_types:t="Intersection results could not be merged";break;case ue.not_multiple_of:t=`Number must be a multiple of ${n.multipleOf}`;break;case ue.not_finite:t="Number must be finite";break;default:t=e.defaultError,St.assertNever(n)}return{message:t}};let j2=ld;function Q2(){return j2}const ew=n=>{const{data:e,path:t,errorMaps:i,issueData:s}=n,a=[...t,...s.path||[]],r={...s,path:a};if(s.message!==void 0)return{...s,path:a,message:s.message};let o="";const l=i.filter(c=>!!c).slice().reverse();for(const c of l)o=c(r,{data:e,defaultError:o}).message;return{...s,path:a,message:o}};function Te(n,e){const t=Q2(),i=ew({issueData:e,data:n.data,path:n.path,errorMaps:[n.common.contextualErrorMap,n.schemaErrorMap,t,t===ld?void 0:ld].filter(s=>!!s)});n.common.issues.push(i)}class Nn{constructor(){this.value="valid"}dirty(){this.value==="valid"&&(this.value="dirty")}abort(){this.value!=="aborted"&&(this.value="aborted")}static mergeArray(e,t){const i=[];for(const s of t){if(s.status==="aborted")return Je;s.status==="dirty"&&e.dirty(),i.push(s.value)}return{status:e.value,value:i}}static async mergeObjectAsync(e,t){const i=[];for(const s of t){const a=await s.key,r=await s.value;i.push({key:a,value:r})}return Nn.mergeObjectSync(e,i)}static mergeObjectSync(e,t){const i={};for(const s of t){const{key:a,value:r}=s;if(a.status==="aborted"||r.status==="aborted")return Je;a.status==="dirty"&&e.dirty(),r.status==="dirty"&&e.dirty(),a.value!=="__proto__"&&(typeof r.value<"u"||s.alwaysSet)&&(i[a.value]=r.value)}return{status:e.value,value:i}}}const Je=Object.freeze({status:"aborted"}),ar=n=>({status:"dirty",value:n}),ii=n=>({status:"valid",value:n}),eh=n=>n.status==="aborted",th=n=>n.status==="dirty",Na=n=>n.status==="valid",$o=n=>typeof Promise<"u"&&n instanceof Promise;var ze;(function(n){n.errToObj=e=>typeof e=="string"?{message:e}:e||{},n.toString=e=>typeof e=="string"?e:e?.message})(ze||(ze={}));class Ii{constructor(e,t,i,s){this._cachedPath=[],this.parent=e,this.data=t,this._path=i,this._key=s}get path(){return this._cachedPath.length||(Array.isArray(this._key)?this._cachedPath.push(...this._path,...this._key):this._cachedPath.push(...this._path,this._key)),this._cachedPath}}const nh=(n,e)=>{if(Na(e))return{success:!0,data:e.value};if(!n.common.issues.length)throw new Error("Validation failed but no issues detected.");return{success:!1,get error(){if(this._error)return this._error;const t=new is(n.common.issues);return this._error=t,this._error}}};function st(n){if(!n)return{};const{errorMap:e,invalid_type_error:t,required_error:i,description:s}=n;if(e&&(t||i))throw new Error(`Can't use "invalid_type_error" or "required_error" in conjunction with custom error map.`);return e?{errorMap:e,description:s}:{errorMap:(r,o)=>{const{message:l}=n;return r.code==="invalid_enum_value"?{message:l??o.defaultError}:typeof o.data>"u"?{message:l??i??o.defaultError}:r.code!=="invalid_type"?{message:o.defaultError}:{message:l??t??o.defaultError}},description:s}}class mt{get description(){return this._def.description}_getType(e){return fs(e.data)}_getOrReturnCtx(e,t){return t||{common:e.parent.common,data:e.data,parsedType:fs(e.data),schemaErrorMap:this._def.errorMap,path:e.path,parent:e.parent}}_processInputParams(e){return{status:new Nn,ctx:{common:e.parent.common,data:e.data,parsedType:fs(e.data),schemaErrorMap:this._def.errorMap,path:e.path,parent:e.parent}}}_parseSync(e){const t=this._parse(e);if($o(t))throw new Error("Synchronous parse encountered promise.");return t}_parseAsync(e){const t=this._parse(e);return Promise.resolve(t)}parse(e,t){const i=this.safeParse(e,t);if(i.success)return i.data;throw i.error}safeParse(e,t){const i={common:{issues:[],async:t?.async??!1,contextualErrorMap:t?.errorMap},path:t?.path||[],schemaErrorMap:this._def.errorMap,parent:null,data:e,parsedType:fs(e)},s=this._parseSync({data:e,path:i.path,parent:i});return nh(i,s)}"~validate"(e){const t={common:{issues:[],async:!!this["~standard"].async},path:[],schemaErrorMap:this._def.errorMap,parent:null,data:e,parsedType:fs(e)};if(!this["~standard"].async)try{const i=this._parseSync({data:e,path:[],parent:t});return Na(i)?{value:i.value}:{issues:t.common.issues}}catch(i){i?.message?.toLowerCase()?.includes("encountered")&&(this["~standard"].async=!0),t.common={issues:[],async:!0}}return this._parseAsync({data:e,path:[],parent:t}).then(i=>Na(i)?{value:i.value}:{issues:t.common.issues})}async parseAsync(e,t){const i=await this.safeParseAsync(e,t);if(i.success)return i.data;throw i.error}async safeParseAsync(e,t){const i={common:{issues:[],contextualErrorMap:t?.errorMap,async:!0},path:t?.path||[],schemaErrorMap:this._def.errorMap,parent:null,data:e,parsedType:fs(e)},s=this._parse({data:e,path:i.path,parent:i}),a=await($o(s)?s:Promise.resolve(s));return nh(i,a)}refine(e,t){const i=s=>typeof t=="string"||typeof t>"u"?{message:t}:typeof t=="function"?t(s):t;return this._refinement((s,a)=>{const r=e(s),o=()=>a.addIssue({code:ue.custom,...i(s)});return typeof Promise<"u"&&r instanceof Promise?r.then(l=>l?!0:(o(),!1)):r?!0:(o(),!1)})}refinement(e,t){return this._refinement((i,s)=>e(i)?!0:(s.addIssue(typeof t=="function"?t(i,s):t),!1))}_refinement(e){return new Xs({schema:this,typeName:je.ZodEffects,effect:{type:"refinement",refinement:e}})}superRefine(e){return this._refinement(e)}constructor(e){this.spa=this.safeParseAsync,this._def=e,this.parse=this.parse.bind(this),this.safeParse=this.safeParse.bind(this),this.parseAsync=this.parseAsync.bind(this),this.safeParseAsync=this.safeParseAsync.bind(this),this.spa=this.spa.bind(this),this.refine=this.refine.bind(this),this.refinement=this.refinement.bind(this),this.superRefine=this.superRefine.bind(this),this.optional=this.optional.bind(this),this.nullable=this.nullable.bind(this),this.nullish=this.nullish.bind(this),this.array=this.array.bind(this),this.promise=this.promise.bind(this),this.or=this.or.bind(this),this.and=this.and.bind(this),this.transform=this.transform.bind(this),this.brand=this.brand.bind(this),this.default=this.default.bind(this),this.catch=this.catch.bind(this),this.describe=this.describe.bind(this),this.pipe=this.pipe.bind(this),this.readonly=this.readonly.bind(this),this.isNullable=this.isNullable.bind(this),this.isOptional=this.isOptional.bind(this),this["~standard"]={version:1,vendor:"zod",validate:t=>this["~validate"](t)}}optional(){return Qi.create(this,this._def)}nullable(){return qs.create(this,this._def)}nullish(){return this.nullable().optional()}array(){return Ei.create(this)}promise(){return Jo.create(this,this._def)}or(e){return Xo.create([this,e],this._def)}and(e){return qo.create(this,e,this._def)}transform(e){return new Xs({...st(this._def),schema:this,typeName:je.ZodEffects,effect:{type:"transform",transform:e}})}default(e){const t=typeof e=="function"?e:()=>e;return new jo({...st(this._def),innerType:this,defaultValue:t,typeName:je.ZodDefault})}brand(){return new im({typeName:je.ZodBranded,type:this,...st(this._def)})}catch(e){const t=typeof e=="function"?e:()=>e;return new Qo({...st(this._def),innerType:this,catchValue:t,typeName:je.ZodCatch})}describe(e){const t=this.constructor;return new t({...this._def,description:e})}pipe(e){return tu.create(this,e)}readonly(){return el.create(this)}isOptional(){return this.safeParse(void 0).success}isNullable(){return this.safeParse(null).success}}const tw=/^c[^\s-]{8,}$/i,nw=/^[0-9a-z]+$/,iw=/^[0-9A-HJKMNP-TV-Z]{26}$/i,sw=/^[0-9a-fA-F]{8}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{12}$/i,aw=/^[a-z0-9_-]{21}$/i,rw=/^[A-Za-z0-9-_]+\.[A-Za-z0-9-_]+\.[A-Za-z0-9-_]*$/,ow=/^[-+]?P(?!$)(?:(?:[-+]?\d+Y)|(?:[-+]?\d+[.,]\d+Y$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:(?:[-+]?\d+W)|(?:[-+]?\d+[.,]\d+W$))?(?:(?:[-+]?\d+D)|(?:[-+]?\d+[.,]\d+D$))?(?:T(?=[\d+-])(?:(?:[-+]?\d+H)|(?:[-+]?\d+[.,]\d+H$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:[-+]?\d+(?:[.,]\d+)?S)?)??$/,lw=/^(?!\.)(?!.*\.\.)([A-Z0-9_'+\-\.]*)[A-Z0-9_+-]@([A-Z0-9][A-Z0-9\-]*\.)+[A-Z]{2,}$/i,cw="^(\\p{Extended_Pictographic}|\\p{Emoji_Component})+$";let ic;const dw=/^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,uw=/^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/(3[0-2]|[12]?[0-9])$/,fw=/^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))$/,hw=/^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/,pw=/^([0-9a-zA-Z+/]{4})*(([0-9a-zA-Z+/]{2}==)|([0-9a-zA-Z+/]{3}=))?$/,mw=/^([0-9a-zA-Z-_]{4})*(([0-9a-zA-Z-_]{2}(==)?)|([0-9a-zA-Z-_]{3}(=)?))?$/,em="((\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-((0[13578]|1[02])-(0[1-9]|[12]\\d|3[01])|(0[469]|11)-(0[1-9]|[12]\\d|30)|(02)-(0[1-9]|1\\d|2[0-8])))",gw=new RegExp(`^${em}$`);function tm(n){let e="[0-5]\\d";n.precision?e=`${e}\\.\\d{${n.precision}}`:n.precision==null&&(e=`${e}(\\.\\d+)?`);const t=n.precision?"+":"?";return`([01]\\d|2[0-3]):[0-5]\\d(:${e})${t}`}function _w(n){return new RegExp(`^${tm(n)}$`)}function vw(n){let e=`${em}T${tm(n)}`;const t=[];return t.push(n.local?"Z?":"Z"),n.offset&&t.push("([+-]\\d{2}:?\\d{2})"),e=`${e}(${t.join("|")})`,new RegExp(`^${e}$`)}function yw(n,e){return!!((e==="v4"||!e)&&dw.test(n)||(e==="v6"||!e)&&fw.test(n))}function xw(n,e){if(!rw.test(n))return!1;try{const[t]=n.split(".");if(!t)return!1;const i=t.replace(/-/g,"+").replace(/_/g,"/").padEnd(t.length+(4-t.length%4)%4,"="),s=JSON.parse(atob(i));return!(typeof s!="object"||s===null||"typ"in s&&s?.typ!=="JWT"||!s.alg||e&&s.alg!==e)}catch{return!1}}function ww(n,e){return!!((e==="v4"||!e)&&uw.test(n)||(e==="v6"||!e)&&hw.test(n))}class Xi extends mt{_parse(e){if(this._def.coerce&&(e.data=String(e.data)),this._getType(e)!==Ie.string){const a=this._getOrReturnCtx(e);return Te(a,{code:ue.invalid_type,expected:Ie.string,received:a.parsedType}),Je}const i=new Nn;let s;for(const a of this._def.checks)if(a.kind==="min")e.data.length<a.value&&(s=this._getOrReturnCtx(e,s),Te(s,{code:ue.too_small,minimum:a.value,type:"string",inclusive:!0,exact:!1,message:a.message}),i.dirty());else if(a.kind==="max")e.data.length>a.value&&(s=this._getOrReturnCtx(e,s),Te(s,{code:ue.too_big,maximum:a.value,type:"string",inclusive:!0,exact:!1,message:a.message}),i.dirty());else if(a.kind==="length"){const r=e.data.length>a.value,o=e.data.length<a.value;(r||o)&&(s=this._getOrReturnCtx(e,s),r?Te(s,{code:ue.too_big,maximum:a.value,type:"string",inclusive:!0,exact:!0,message:a.message}):o&&Te(s,{code:ue.too_small,minimum:a.value,type:"string",inclusive:!0,exact:!0,message:a.message}),i.dirty())}else if(a.kind==="email")lw.test(e.data)||(s=this._getOrReturnCtx(e,s),Te(s,{validation:"email",code:ue.invalid_string,message:a.message}),i.dirty());else if(a.kind==="emoji")ic||(ic=new RegExp(cw,"u")),ic.test(e.data)||(s=this._getOrReturnCtx(e,s),Te(s,{validation:"emoji",code:ue.invalid_string,message:a.message}),i.dirty());else if(a.kind==="uuid")sw.test(e.data)||(s=this._getOrReturnCtx(e,s),Te(s,{validation:"uuid",code:ue.invalid_string,message:a.message}),i.dirty());else if(a.kind==="nanoid")aw.test(e.data)||(s=this._getOrReturnCtx(e,s),Te(s,{validation:"nanoid",code:ue.invalid_string,message:a.message}),i.dirty());else if(a.kind==="cuid")tw.test(e.data)||(s=this._getOrReturnCtx(e,s),Te(s,{validation:"cuid",code:ue.invalid_string,message:a.message}),i.dirty());else if(a.kind==="cuid2")nw.test(e.data)||(s=this._getOrReturnCtx(e,s),Te(s,{validation:"cuid2",code:ue.invalid_string,message:a.message}),i.dirty());else if(a.kind==="ulid")iw.test(e.data)||(s=this._getOrReturnCtx(e,s),Te(s,{validation:"ulid",code:ue.invalid_string,message:a.message}),i.dirty());else if(a.kind==="url")try{new URL(e.data)}catch{s=this._getOrReturnCtx(e,s),Te(s,{validation:"url",code:ue.invalid_string,message:a.message}),i.dirty()}else a.kind==="regex"?(a.regex.lastIndex=0,a.regex.test(e.data)||(s=this._getOrReturnCtx(e,s),Te(s,{validation:"regex",code:ue.invalid_string,message:a.message}),i.dirty())):a.kind==="trim"?e.data=e.data.trim():a.kind==="includes"?e.data.includes(a.value,a.position)||(s=this._getOrReturnCtx(e,s),Te(s,{code:ue.invalid_string,validation:{includes:a.value,position:a.position},message:a.message}),i.dirty()):a.kind==="toLowerCase"?e.data=e.data.toLowerCase():a.kind==="toUpperCase"?e.data=e.data.toUpperCase():a.kind==="startsWith"?e.data.startsWith(a.value)||(s=this._getOrReturnCtx(e,s),Te(s,{code:ue.invalid_string,validation:{startsWith:a.value},message:a.message}),i.dirty()):a.kind==="endsWith"?e.data.endsWith(a.value)||(s=this._getOrReturnCtx(e,s),Te(s,{code:ue.invalid_string,validation:{endsWith:a.value},message:a.message}),i.dirty()):a.kind==="datetime"?vw(a).test(e.data)||(s=this._getOrReturnCtx(e,s),Te(s,{code:ue.invalid_string,validation:"datetime",message:a.message}),i.dirty()):a.kind==="date"?gw.test(e.data)||(s=this._getOrReturnCtx(e,s),Te(s,{code:ue.invalid_string,validation:"date",message:a.message}),i.dirty()):a.kind==="time"?_w(a).test(e.data)||(s=this._getOrReturnCtx(e,s),Te(s,{code:ue.invalid_string,validation:"time",message:a.message}),i.dirty()):a.kind==="duration"?ow.test(e.data)||(s=this._getOrReturnCtx(e,s),Te(s,{validation:"duration",code:ue.invalid_string,message:a.message}),i.dirty()):a.kind==="ip"?yw(e.data,a.version)||(s=this._getOrReturnCtx(e,s),Te(s,{validation:"ip",code:ue.invalid_string,message:a.message}),i.dirty()):a.kind==="jwt"?xw(e.data,a.alg)||(s=this._getOrReturnCtx(e,s),Te(s,{validation:"jwt",code:ue.invalid_string,message:a.message}),i.dirty()):a.kind==="cidr"?ww(e.data,a.version)||(s=this._getOrReturnCtx(e,s),Te(s,{validation:"cidr",code:ue.invalid_string,message:a.message}),i.dirty()):a.kind==="base64"?pw.test(e.data)||(s=this._getOrReturnCtx(e,s),Te(s,{validation:"base64",code:ue.invalid_string,message:a.message}),i.dirty()):a.kind==="base64url"?mw.test(e.data)||(s=this._getOrReturnCtx(e,s),Te(s,{validation:"base64url",code:ue.invalid_string,message:a.message}),i.dirty()):St.assertNever(a);return{status:i.value,value:e.data}}_regex(e,t,i){return this.refinement(s=>e.test(s),{validation:t,code:ue.invalid_string,...ze.errToObj(i)})}_addCheck(e){return new Xi({...this._def,checks:[...this._def.checks,e]})}email(e){return this._addCheck({kind:"email",...ze.errToObj(e)})}url(e){return this._addCheck({kind:"url",...ze.errToObj(e)})}emoji(e){return this._addCheck({kind:"emoji",...ze.errToObj(e)})}uuid(e){return this._addCheck({kind:"uuid",...ze.errToObj(e)})}nanoid(e){return this._addCheck({kind:"nanoid",...ze.errToObj(e)})}cuid(e){return this._addCheck({kind:"cuid",...ze.errToObj(e)})}cuid2(e){return this._addCheck({kind:"cuid2",...ze.errToObj(e)})}ulid(e){return this._addCheck({kind:"ulid",...ze.errToObj(e)})}base64(e){return this._addCheck({kind:"base64",...ze.errToObj(e)})}base64url(e){return this._addCheck({kind:"base64url",...ze.errToObj(e)})}jwt(e){return this._addCheck({kind:"jwt",...ze.errToObj(e)})}ip(e){return this._addCheck({kind:"ip",...ze.errToObj(e)})}cidr(e){return this._addCheck({kind:"cidr",...ze.errToObj(e)})}datetime(e){return typeof e=="string"?this._addCheck({kind:"datetime",precision:null,offset:!1,local:!1,message:e}):this._addCheck({kind:"datetime",precision:typeof e?.precision>"u"?null:e?.precision,offset:e?.offset??!1,local:e?.local??!1,...ze.errToObj(e?.message)})}date(e){return this._addCheck({kind:"date",message:e})}time(e){return typeof e=="string"?this._addCheck({kind:"time",precision:null,message:e}):this._addCheck({kind:"time",precision:typeof e?.precision>"u"?null:e?.precision,...ze.errToObj(e?.message)})}duration(e){return this._addCheck({kind:"duration",...ze.errToObj(e)})}regex(e,t){return this._addCheck({kind:"regex",regex:e,...ze.errToObj(t)})}includes(e,t){return this._addCheck({kind:"includes",value:e,position:t?.position,...ze.errToObj(t?.message)})}startsWith(e,t){return this._addCheck({kind:"startsWith",value:e,...ze.errToObj(t)})}endsWith(e,t){return this._addCheck({kind:"endsWith",value:e,...ze.errToObj(t)})}min(e,t){return this._addCheck({kind:"min",value:e,...ze.errToObj(t)})}max(e,t){return this._addCheck({kind:"max",value:e,...ze.errToObj(t)})}length(e,t){return this._addCheck({kind:"length",value:e,...ze.errToObj(t)})}nonempty(e){return this.min(1,ze.errToObj(e))}trim(){return new Xi({...this._def,checks:[...this._def.checks,{kind:"trim"}]})}toLowerCase(){return new Xi({...this._def,checks:[...this._def.checks,{kind:"toLowerCase"}]})}toUpperCase(){return new Xi({...this._def,checks:[...this._def.checks,{kind:"toUpperCase"}]})}get isDatetime(){return!!this._def.checks.find(e=>e.kind==="datetime")}get isDate(){return!!this._def.checks.find(e=>e.kind==="date")}get isTime(){return!!this._def.checks.find(e=>e.kind==="time")}get isDuration(){return!!this._def.checks.find(e=>e.kind==="duration")}get isEmail(){return!!this._def.checks.find(e=>e.kind==="email")}get isURL(){return!!this._def.checks.find(e=>e.kind==="url")}get isEmoji(){return!!this._def.checks.find(e=>e.kind==="emoji")}get isUUID(){return!!this._def.checks.find(e=>e.kind==="uuid")}get isNANOID(){return!!this._def.checks.find(e=>e.kind==="nanoid")}get isCUID(){return!!this._def.checks.find(e=>e.kind==="cuid")}get isCUID2(){return!!this._def.checks.find(e=>e.kind==="cuid2")}get isULID(){return!!this._def.checks.find(e=>e.kind==="ulid")}get isIP(){return!!this._def.checks.find(e=>e.kind==="ip")}get isCIDR(){return!!this._def.checks.find(e=>e.kind==="cidr")}get isBase64(){return!!this._def.checks.find(e=>e.kind==="base64")}get isBase64url(){return!!this._def.checks.find(e=>e.kind==="base64url")}get minLength(){let e=null;for(const t of this._def.checks)t.kind==="min"&&(e===null||t.value>e)&&(e=t.value);return e}get maxLength(){let e=null;for(const t of this._def.checks)t.kind==="max"&&(e===null||t.value<e)&&(e=t.value);return e}}Xi.create=n=>new Xi({checks:[],typeName:je.ZodString,coerce:n?.coerce??!1,...st(n)});function Sw(n,e){const t=(n.toString().split(".")[1]||"").length,i=(e.toString().split(".")[1]||"").length,s=t>i?t:i,a=Number.parseInt(n.toFixed(s).replace(".","")),r=Number.parseInt(e.toFixed(s).replace(".",""));return a%r/10**s}class Da extends mt{constructor(){super(...arguments),this.min=this.gte,this.max=this.lte,this.step=this.multipleOf}_parse(e){if(this._def.coerce&&(e.data=Number(e.data)),this._getType(e)!==Ie.number){const a=this._getOrReturnCtx(e);return Te(a,{code:ue.invalid_type,expected:Ie.number,received:a.parsedType}),Je}let i;const s=new Nn;for(const a of this._def.checks)a.kind==="int"?St.isInteger(e.data)||(i=this._getOrReturnCtx(e,i),Te(i,{code:ue.invalid_type,expected:"integer",received:"float",message:a.message}),s.dirty()):a.kind==="min"?(a.inclusive?e.data<a.value:e.data<=a.value)&&(i=this._getOrReturnCtx(e,i),Te(i,{code:ue.too_small,minimum:a.value,type:"number",inclusive:a.inclusive,exact:!1,message:a.message}),s.dirty()):a.kind==="max"?(a.inclusive?e.data>a.value:e.data>=a.value)&&(i=this._getOrReturnCtx(e,i),Te(i,{code:ue.too_big,maximum:a.value,type:"number",inclusive:a.inclusive,exact:!1,message:a.message}),s.dirty()):a.kind==="multipleOf"?Sw(e.data,a.value)!==0&&(i=this._getOrReturnCtx(e,i),Te(i,{code:ue.not_multiple_of,multipleOf:a.value,message:a.message}),s.dirty()):a.kind==="finite"?Number.isFinite(e.data)||(i=this._getOrReturnCtx(e,i),Te(i,{code:ue.not_finite,message:a.message}),s.dirty()):St.assertNever(a);return{status:s.value,value:e.data}}gte(e,t){return this.setLimit("min",e,!0,ze.toString(t))}gt(e,t){return this.setLimit("min",e,!1,ze.toString(t))}lte(e,t){return this.setLimit("max",e,!0,ze.toString(t))}lt(e,t){return this.setLimit("max",e,!1,ze.toString(t))}setLimit(e,t,i,s){return new Da({...this._def,checks:[...this._def.checks,{kind:e,value:t,inclusive:i,message:ze.toString(s)}]})}_addCheck(e){return new Da({...this._def,checks:[...this._def.checks,e]})}int(e){return this._addCheck({kind:"int",message:ze.toString(e)})}positive(e){return this._addCheck({kind:"min",value:0,inclusive:!1,message:ze.toString(e)})}negative(e){return this._addCheck({kind:"max",value:0,inclusive:!1,message:ze.toString(e)})}nonpositive(e){return this._addCheck({kind:"max",value:0,inclusive:!0,message:ze.toString(e)})}nonnegative(e){return this._addCheck({kind:"min",value:0,inclusive:!0,message:ze.toString(e)})}multipleOf(e,t){return this._addCheck({kind:"multipleOf",value:e,message:ze.toString(t)})}finite(e){return this._addCheck({kind:"finite",message:ze.toString(e)})}safe(e){return this._addCheck({kind:"min",inclusive:!0,value:Number.MIN_SAFE_INTEGER,message:ze.toString(e)})._addCheck({kind:"max",inclusive:!0,value:Number.MAX_SAFE_INTEGER,message:ze.toString(e)})}get minValue(){let e=null;for(const t of this._def.checks)t.kind==="min"&&(e===null||t.value>e)&&(e=t.value);return e}get maxValue(){let e=null;for(const t of this._def.checks)t.kind==="max"&&(e===null||t.value<e)&&(e=t.value);return e}get isInt(){return!!this._def.checks.find(e=>e.kind==="int"||e.kind==="multipleOf"&&St.isInteger(e.value))}get isFinite(){let e=null,t=null;for(const i of this._def.checks){if(i.kind==="finite"||i.kind==="int"||i.kind==="multipleOf")return!0;i.kind==="min"?(t===null||i.value>t)&&(t=i.value):i.kind==="max"&&(e===null||i.value<e)&&(e=i.value)}return Number.isFinite(t)&&Number.isFinite(e)}}Da.create=n=>new Da({checks:[],typeName:je.ZodNumber,coerce:n?.coerce||!1,...st(n)});class br extends mt{constructor(){super(...arguments),this.min=this.gte,this.max=this.lte}_parse(e){if(this._def.coerce)try{e.data=BigInt(e.data)}catch{return this._getInvalidInput(e)}if(this._getType(e)!==Ie.bigint)return this._getInvalidInput(e);let i;const s=new Nn;for(const a of this._def.checks)a.kind==="min"?(a.inclusive?e.data<a.value:e.data<=a.value)&&(i=this._getOrReturnCtx(e,i),Te(i,{code:ue.too_small,type:"bigint",minimum:a.value,inclusive:a.inclusive,message:a.message}),s.dirty()):a.kind==="max"?(a.inclusive?e.data>a.value:e.data>=a.value)&&(i=this._getOrReturnCtx(e,i),Te(i,{code:ue.too_big,type:"bigint",maximum:a.value,inclusive:a.inclusive,message:a.message}),s.dirty()):a.kind==="multipleOf"?e.data%a.value!==BigInt(0)&&(i=this._getOrReturnCtx(e,i),Te(i,{code:ue.not_multiple_of,multipleOf:a.value,message:a.message}),s.dirty()):St.assertNever(a);return{status:s.value,value:e.data}}_getInvalidInput(e){const t=this._getOrReturnCtx(e);return Te(t,{code:ue.invalid_type,expected:Ie.bigint,received:t.parsedType}),Je}gte(e,t){return this.setLimit("min",e,!0,ze.toString(t))}gt(e,t){return this.setLimit("min",e,!1,ze.toString(t))}lte(e,t){return this.setLimit("max",e,!0,ze.toString(t))}lt(e,t){return this.setLimit("max",e,!1,ze.toString(t))}setLimit(e,t,i,s){return new br({...this._def,checks:[...this._def.checks,{kind:e,value:t,inclusive:i,message:ze.toString(s)}]})}_addCheck(e){return new br({...this._def,checks:[...this._def.checks,e]})}positive(e){return this._addCheck({kind:"min",value:BigInt(0),inclusive:!1,message:ze.toString(e)})}negative(e){return this._addCheck({kind:"max",value:BigInt(0),inclusive:!1,message:ze.toString(e)})}nonpositive(e){return this._addCheck({kind:"max",value:BigInt(0),inclusive:!0,message:ze.toString(e)})}nonnegative(e){return this._addCheck({kind:"min",value:BigInt(0),inclusive:!0,message:ze.toString(e)})}multipleOf(e,t){return this._addCheck({kind:"multipleOf",value:e,message:ze.toString(t)})}get minValue(){let e=null;for(const t of this._def.checks)t.kind==="min"&&(e===null||t.value>e)&&(e=t.value);return e}get maxValue(){let e=null;for(const t of this._def.checks)t.kind==="max"&&(e===null||t.value<e)&&(e=t.value);return e}}br.create=n=>new br({checks:[],typeName:je.ZodBigInt,coerce:n?.coerce??!1,...st(n)});class cd extends mt{_parse(e){if(this._def.coerce&&(e.data=!!e.data),this._getType(e)!==Ie.boolean){const i=this._getOrReturnCtx(e);return Te(i,{code:ue.invalid_type,expected:Ie.boolean,received:i.parsedType}),Je}return ii(e.data)}}cd.create=n=>new cd({typeName:je.ZodBoolean,coerce:n?.coerce||!1,...st(n)});class Zo extends mt{_parse(e){if(this._def.coerce&&(e.data=new Date(e.data)),this._getType(e)!==Ie.date){const a=this._getOrReturnCtx(e);return Te(a,{code:ue.invalid_type,expected:Ie.date,received:a.parsedType}),Je}if(Number.isNaN(e.data.getTime())){const a=this._getOrReturnCtx(e);return Te(a,{code:ue.invalid_date}),Je}const i=new Nn;let s;for(const a of this._def.checks)a.kind==="min"?e.data.getTime()<a.value&&(s=this._getOrReturnCtx(e,s),Te(s,{code:ue.too_small,message:a.message,inclusive:!0,exact:!1,minimum:a.value,type:"date"}),i.dirty()):a.kind==="max"?e.data.getTime()>a.value&&(s=this._getOrReturnCtx(e,s),Te(s,{code:ue.too_big,message:a.message,inclusive:!0,exact:!1,maximum:a.value,type:"date"}),i.dirty()):St.assertNever(a);return{status:i.value,value:new Date(e.data.getTime())}}_addCheck(e){return new Zo({...this._def,checks:[...this._def.checks,e]})}min(e,t){return this._addCheck({kind:"min",value:e.getTime(),message:ze.toString(t)})}max(e,t){return this._addCheck({kind:"max",value:e.getTime(),message:ze.toString(t)})}get minDate(){let e=null;for(const t of this._def.checks)t.kind==="min"&&(e===null||t.value>e)&&(e=t.value);return e!=null?new Date(e):null}get maxDate(){let e=null;for(const t of this._def.checks)t.kind==="max"&&(e===null||t.value<e)&&(e=t.value);return e!=null?new Date(e):null}}Zo.create=n=>new Zo({checks:[],coerce:n?.coerce||!1,typeName:je.ZodDate,...st(n)});class ih extends mt{_parse(e){if(this._getType(e)!==Ie.symbol){const i=this._getOrReturnCtx(e);return Te(i,{code:ue.invalid_type,expected:Ie.symbol,received:i.parsedType}),Je}return ii(e.data)}}ih.create=n=>new ih({typeName:je.ZodSymbol,...st(n)});class dd extends mt{_parse(e){if(this._getType(e)!==Ie.undefined){const i=this._getOrReturnCtx(e);return Te(i,{code:ue.invalid_type,expected:Ie.undefined,received:i.parsedType}),Je}return ii(e.data)}}dd.create=n=>new dd({typeName:je.ZodUndefined,...st(n)});class ud extends mt{_parse(e){if(this._getType(e)!==Ie.null){const i=this._getOrReturnCtx(e);return Te(i,{code:ue.invalid_type,expected:Ie.null,received:i.parsedType}),Je}return ii(e.data)}}ud.create=n=>new ud({typeName:je.ZodNull,...st(n)});class sh extends mt{constructor(){super(...arguments),this._any=!0}_parse(e){return ii(e.data)}}sh.create=n=>new sh({typeName:je.ZodAny,...st(n)});class fd extends mt{constructor(){super(...arguments),this._unknown=!0}_parse(e){return ii(e.data)}}fd.create=n=>new fd({typeName:je.ZodUnknown,...st(n)});class Es extends mt{_parse(e){const t=this._getOrReturnCtx(e);return Te(t,{code:ue.invalid_type,expected:Ie.never,received:t.parsedType}),Je}}Es.create=n=>new Es({typeName:je.ZodNever,...st(n)});class ah extends mt{_parse(e){if(this._getType(e)!==Ie.undefined){const i=this._getOrReturnCtx(e);return Te(i,{code:ue.invalid_type,expected:Ie.void,received:i.parsedType}),Je}return ii(e.data)}}ah.create=n=>new ah({typeName:je.ZodVoid,...st(n)});class Ei extends mt{_parse(e){const{ctx:t,status:i}=this._processInputParams(e),s=this._def;if(t.parsedType!==Ie.array)return Te(t,{code:ue.invalid_type,expected:Ie.array,received:t.parsedType}),Je;if(s.exactLength!==null){const r=t.data.length>s.exactLength.value,o=t.data.length<s.exactLength.value;(r||o)&&(Te(t,{code:r?ue.too_big:ue.too_small,minimum:o?s.exactLength.value:void 0,maximum:r?s.exactLength.value:void 0,type:"array",inclusive:!0,exact:!0,message:s.exactLength.message}),i.dirty())}if(s.minLength!==null&&t.data.length<s.minLength.value&&(Te(t,{code:ue.too_small,minimum:s.minLength.value,type:"array",inclusive:!0,exact:!1,message:s.minLength.message}),i.dirty()),s.maxLength!==null&&t.data.length>s.maxLength.value&&(Te(t,{code:ue.too_big,maximum:s.maxLength.value,type:"array",inclusive:!0,exact:!1,message:s.maxLength.message}),i.dirty()),t.common.async)return Promise.all([...t.data].map((r,o)=>s.type._parseAsync(new Ii(t,r,t.path,o)))).then(r=>Nn.mergeArray(i,r));const a=[...t.data].map((r,o)=>s.type._parseSync(new Ii(t,r,t.path,o)));return Nn.mergeArray(i,a)}get element(){return this._def.type}min(e,t){return new Ei({...this._def,minLength:{value:e,message:ze.toString(t)}})}max(e,t){return new Ei({...this._def,maxLength:{value:e,message:ze.toString(t)}})}length(e,t){return new Ei({...this._def,exactLength:{value:e,message:ze.toString(t)}})}nonempty(e){return this.min(1,e)}}Ei.create=(n,e)=>new Ei({type:n,minLength:null,maxLength:null,exactLength:null,typeName:je.ZodArray,...st(e)});function va(n){if(n instanceof en){const e={};for(const t in n.shape){const i=n.shape[t];e[t]=Qi.create(va(i))}return new en({...n._def,shape:()=>e})}else return n instanceof Ei?new Ei({...n._def,type:va(n.element)}):n instanceof Qi?Qi.create(va(n.unwrap())):n instanceof qs?qs.create(va(n.unwrap())):n instanceof $s?$s.create(n.items.map(e=>va(e))):n}class en extends mt{constructor(){super(...arguments),this._cached=null,this.nonstrict=this.passthrough,this.augment=this.extend}_getCached(){if(this._cached!==null)return this._cached;const e=this._def.shape(),t=St.objectKeys(e);return this._cached={shape:e,keys:t},this._cached}_parse(e){if(this._getType(e)!==Ie.object){const c=this._getOrReturnCtx(e);return Te(c,{code:ue.invalid_type,expected:Ie.object,received:c.parsedType}),Je}const{status:i,ctx:s}=this._processInputParams(e),{shape:a,keys:r}=this._getCached(),o=[];if(!(this._def.catchall instanceof Es&&this._def.unknownKeys==="strip"))for(const c in s.data)r.includes(c)||o.push(c);const l=[];for(const c of r){const d=a[c],f=s.data[c];l.push({key:{status:"valid",value:c},value:d._parse(new Ii(s,f,s.path,c)),alwaysSet:c in s.data})}if(this._def.catchall instanceof Es){const c=this._def.unknownKeys;if(c==="passthrough")for(const d of o)l.push({key:{status:"valid",value:d},value:{status:"valid",value:s.data[d]}});else if(c==="strict")o.length>0&&(Te(s,{code:ue.unrecognized_keys,keys:o}),i.dirty());else if(c!=="strip")throw new Error("Internal ZodObject error: invalid unknownKeys value.")}else{const c=this._def.catchall;for(const d of o){const f=s.data[d];l.push({key:{status:"valid",value:d},value:c._parse(new Ii(s,f,s.path,d)),alwaysSet:d in s.data})}}return s.common.async?Promise.resolve().then(async()=>{const c=[];for(const d of l){const f=await d.key,u=await d.value;c.push({key:f,value:u,alwaysSet:d.alwaysSet})}return c}).then(c=>Nn.mergeObjectSync(i,c)):Nn.mergeObjectSync(i,l)}get shape(){return this._def.shape()}strict(e){return ze.errToObj,new en({...this._def,unknownKeys:"strict",...e!==void 0?{errorMap:(t,i)=>{const s=this._def.errorMap?.(t,i).message??i.defaultError;return t.code==="unrecognized_keys"?{message:ze.errToObj(e).message??s}:{message:s}}}:{}})}strip(){return new en({...this._def,unknownKeys:"strip"})}passthrough(){return new en({...this._def,unknownKeys:"passthrough"})}extend(e){return new en({...this._def,shape:()=>({...this._def.shape(),...e})})}merge(e){return new en({unknownKeys:e._def.unknownKeys,catchall:e._def.catchall,shape:()=>({...this._def.shape(),...e._def.shape()}),typeName:je.ZodObject})}setKey(e,t){return this.augment({[e]:t})}catchall(e){return new en({...this._def,catchall:e})}pick(e){const t={};for(const i of St.objectKeys(e))e[i]&&this.shape[i]&&(t[i]=this.shape[i]);return new en({...this._def,shape:()=>t})}omit(e){const t={};for(const i of St.objectKeys(this.shape))e[i]||(t[i]=this.shape[i]);return new en({...this._def,shape:()=>t})}deepPartial(){return va(this)}partial(e){const t={};for(const i of St.objectKeys(this.shape)){const s=this.shape[i];e&&!e[i]?t[i]=s:t[i]=s.optional()}return new en({...this._def,shape:()=>t})}required(e){const t={};for(const i of St.objectKeys(this.shape))if(e&&!e[i])t[i]=this.shape[i];else{let a=this.shape[i];for(;a instanceof Qi;)a=a._def.innerType;t[i]=a}return new en({...this._def,shape:()=>t})}keyof(){return nm(St.objectKeys(this.shape))}}en.create=(n,e)=>new en({shape:()=>n,unknownKeys:"strip",catchall:Es.create(),typeName:je.ZodObject,...st(e)});en.strictCreate=(n,e)=>new en({shape:()=>n,unknownKeys:"strict",catchall:Es.create(),typeName:je.ZodObject,...st(e)});en.lazycreate=(n,e)=>new en({shape:n,unknownKeys:"strip",catchall:Es.create(),typeName:je.ZodObject,...st(e)});class Xo extends mt{_parse(e){const{ctx:t}=this._processInputParams(e),i=this._def.options;function s(a){for(const o of a)if(o.result.status==="valid")return o.result;for(const o of a)if(o.result.status==="dirty")return t.common.issues.push(...o.ctx.common.issues),o.result;const r=a.map(o=>new is(o.ctx.common.issues));return Te(t,{code:ue.invalid_union,unionErrors:r}),Je}if(t.common.async)return Promise.all(i.map(async a=>{const r={...t,common:{...t.common,issues:[]},parent:null};return{result:await a._parseAsync({data:t.data,path:t.path,parent:r}),ctx:r}})).then(s);{let a;const r=[];for(const l of i){const c={...t,common:{...t.common,issues:[]},parent:null},d=l._parseSync({data:t.data,path:t.path,parent:c});if(d.status==="valid")return d;d.status==="dirty"&&!a&&(a={result:d,ctx:c}),c.common.issues.length&&r.push(c.common.issues)}if(a)return t.common.issues.push(...a.ctx.common.issues),a.result;const o=r.map(l=>new is(l));return Te(t,{code:ue.invalid_union,unionErrors:o}),Je}}get options(){return this._def.options}}Xo.create=(n,e)=>new Xo({options:n,typeName:je.ZodUnion,...st(e)});const zi=n=>n instanceof pd?zi(n.schema):n instanceof Xs?zi(n.innerType()):n instanceof Ko?[n.value]:n instanceof Zs?n.options:n instanceof md?St.objectValues(n.enum):n instanceof jo?zi(n._def.innerType):n instanceof dd?[void 0]:n instanceof ud?[null]:n instanceof Qi?[void 0,...zi(n.unwrap())]:n instanceof qs?[null,...zi(n.unwrap())]:n instanceof im||n instanceof el?zi(n.unwrap()):n instanceof Qo?zi(n._def.innerType):[];class eu extends mt{_parse(e){const{ctx:t}=this._processInputParams(e);if(t.parsedType!==Ie.object)return Te(t,{code:ue.invalid_type,expected:Ie.object,received:t.parsedType}),Je;const i=this.discriminator,s=t.data[i],a=this.optionsMap.get(s);return a?t.common.async?a._parseAsync({data:t.data,path:t.path,parent:t}):a._parseSync({data:t.data,path:t.path,parent:t}):(Te(t,{code:ue.invalid_union_discriminator,options:Array.from(this.optionsMap.keys()),path:[i]}),Je)}get discriminator(){return this._def.discriminator}get options(){return this._def.options}get optionsMap(){return this._def.optionsMap}static create(e,t,i){const s=new Map;for(const a of t){const r=zi(a.shape[e]);if(!r.length)throw new Error(`A discriminator value for key \`${e}\` could not be extracted from all schema options`);for(const o of r){if(s.has(o))throw new Error(`Discriminator property ${String(e)} has duplicate value ${String(o)}`);s.set(o,a)}}return new eu({typeName:je.ZodDiscriminatedUnion,discriminator:e,options:t,optionsMap:s,...st(i)})}}function hd(n,e){const t=fs(n),i=fs(e);if(n===e)return{valid:!0,data:n};if(t===Ie.object&&i===Ie.object){const s=St.objectKeys(e),a=St.objectKeys(n).filter(o=>s.indexOf(o)!==-1),r={...n,...e};for(const o of a){const l=hd(n[o],e[o]);if(!l.valid)return{valid:!1};r[o]=l.data}return{valid:!0,data:r}}else if(t===Ie.array&&i===Ie.array){if(n.length!==e.length)return{valid:!1};const s=[];for(let a=0;a<n.length;a++){const r=n[a],o=e[a],l=hd(r,o);if(!l.valid)return{valid:!1};s.push(l.data)}return{valid:!0,data:s}}else return t===Ie.date&&i===Ie.date&&+n==+e?{valid:!0,data:n}:{valid:!1}}class qo extends mt{_parse(e){const{status:t,ctx:i}=this._processInputParams(e),s=(a,r)=>{if(eh(a)||eh(r))return Je;const o=hd(a.value,r.value);return o.valid?((th(a)||th(r))&&t.dirty(),{status:t.value,value:o.data}):(Te(i,{code:ue.invalid_intersection_types}),Je)};return i.common.async?Promise.all([this._def.left._parseAsync({data:i.data,path:i.path,parent:i}),this._def.right._parseAsync({data:i.data,path:i.path,parent:i})]).then(([a,r])=>s(a,r)):s(this._def.left._parseSync({data:i.data,path:i.path,parent:i}),this._def.right._parseSync({data:i.data,path:i.path,parent:i}))}}qo.create=(n,e,t)=>new qo({left:n,right:e,typeName:je.ZodIntersection,...st(t)});class $s extends mt{_parse(e){const{status:t,ctx:i}=this._processInputParams(e);if(i.parsedType!==Ie.array)return Te(i,{code:ue.invalid_type,expected:Ie.array,received:i.parsedType}),Je;if(i.data.length<this._def.items.length)return Te(i,{code:ue.too_small,minimum:this._def.items.length,inclusive:!0,exact:!1,type:"array"}),Je;!this._def.rest&&i.data.length>this._def.items.length&&(Te(i,{code:ue.too_big,maximum:this._def.items.length,inclusive:!0,exact:!1,type:"array"}),t.dirty());const a=[...i.data].map((r,o)=>{const l=this._def.items[o]||this._def.rest;return l?l._parse(new Ii(i,r,i.path,o)):null}).filter(r=>!!r);return i.common.async?Promise.all(a).then(r=>Nn.mergeArray(t,r)):Nn.mergeArray(t,a)}get items(){return this._def.items}rest(e){return new $s({...this._def,rest:e})}}$s.create=(n,e)=>{if(!Array.isArray(n))throw new Error("You must pass an array of schemas to z.tuple([ ... ])");return new $s({items:n,typeName:je.ZodTuple,rest:null,...st(e)})};class Yo extends mt{get keySchema(){return this._def.keyType}get valueSchema(){return this._def.valueType}_parse(e){const{status:t,ctx:i}=this._processInputParams(e);if(i.parsedType!==Ie.object)return Te(i,{code:ue.invalid_type,expected:Ie.object,received:i.parsedType}),Je;const s=[],a=this._def.keyType,r=this._def.valueType;for(const o in i.data)s.push({key:a._parse(new Ii(i,o,i.path,o)),value:r._parse(new Ii(i,i.data[o],i.path,o)),alwaysSet:o in i.data});return i.common.async?Nn.mergeObjectAsync(t,s):Nn.mergeObjectSync(t,s)}get element(){return this._def.valueType}static create(e,t,i){return t instanceof mt?new Yo({keyType:e,valueType:t,typeName:je.ZodRecord,...st(i)}):new Yo({keyType:Xi.create(),valueType:e,typeName:je.ZodRecord,...st(t)})}}class rh extends mt{get keySchema(){return this._def.keyType}get valueSchema(){return this._def.valueType}_parse(e){const{status:t,ctx:i}=this._processInputParams(e);if(i.parsedType!==Ie.map)return Te(i,{code:ue.invalid_type,expected:Ie.map,received:i.parsedType}),Je;const s=this._def.keyType,a=this._def.valueType,r=[...i.data.entries()].map(([o,l],c)=>({key:s._parse(new Ii(i,o,i.path,[c,"key"])),value:a._parse(new Ii(i,l,i.path,[c,"value"]))}));if(i.common.async){const o=new Map;return Promise.resolve().then(async()=>{for(const l of r){const c=await l.key,d=await l.value;if(c.status==="aborted"||d.status==="aborted")return Je;(c.status==="dirty"||d.status==="dirty")&&t.dirty(),o.set(c.value,d.value)}return{status:t.value,value:o}})}else{const o=new Map;for(const l of r){const c=l.key,d=l.value;if(c.status==="aborted"||d.status==="aborted")return Je;(c.status==="dirty"||d.status==="dirty")&&t.dirty(),o.set(c.value,d.value)}return{status:t.value,value:o}}}}rh.create=(n,e,t)=>new rh({valueType:e,keyType:n,typeName:je.ZodMap,...st(t)});class Mr extends mt{_parse(e){const{status:t,ctx:i}=this._processInputParams(e);if(i.parsedType!==Ie.set)return Te(i,{code:ue.invalid_type,expected:Ie.set,received:i.parsedType}),Je;const s=this._def;s.minSize!==null&&i.data.size<s.minSize.value&&(Te(i,{code:ue.too_small,minimum:s.minSize.value,type:"set",inclusive:!0,exact:!1,message:s.minSize.message}),t.dirty()),s.maxSize!==null&&i.data.size>s.maxSize.value&&(Te(i,{code:ue.too_big,maximum:s.maxSize.value,type:"set",inclusive:!0,exact:!1,message:s.maxSize.message}),t.dirty());const a=this._def.valueType;function r(l){const c=new Set;for(const d of l){if(d.status==="aborted")return Je;d.status==="dirty"&&t.dirty(),c.add(d.value)}return{status:t.value,value:c}}const o=[...i.data.values()].map((l,c)=>a._parse(new Ii(i,l,i.path,c)));return i.common.async?Promise.all(o).then(l=>r(l)):r(o)}min(e,t){return new Mr({...this._def,minSize:{value:e,message:ze.toString(t)}})}max(e,t){return new Mr({...this._def,maxSize:{value:e,message:ze.toString(t)}})}size(e,t){return this.min(e,t).max(e,t)}nonempty(e){return this.min(1,e)}}Mr.create=(n,e)=>new Mr({valueType:n,minSize:null,maxSize:null,typeName:je.ZodSet,...st(e)});class pd extends mt{get schema(){return this._def.getter()}_parse(e){const{ctx:t}=this._processInputParams(e);return this._def.getter()._parse({data:t.data,path:t.path,parent:t})}}pd.create=(n,e)=>new pd({getter:n,typeName:je.ZodLazy,...st(e)});class Ko extends mt{_parse(e){if(e.data!==this._def.value){const t=this._getOrReturnCtx(e);return Te(t,{received:t.data,code:ue.invalid_literal,expected:this._def.value}),Je}return{status:"valid",value:e.data}}get value(){return this._def.value}}Ko.create=(n,e)=>new Ko({value:n,typeName:je.ZodLiteral,...st(e)});function nm(n,e){return new Zs({values:n,typeName:je.ZodEnum,...st(e)})}class Zs extends mt{_parse(e){if(typeof e.data!="string"){const t=this._getOrReturnCtx(e),i=this._def.values;return Te(t,{expected:St.joinValues(i),received:t.parsedType,code:ue.invalid_type}),Je}if(this._cache||(this._cache=new Set(this._def.values)),!this._cache.has(e.data)){const t=this._getOrReturnCtx(e),i=this._def.values;return Te(t,{received:t.data,code:ue.invalid_enum_value,options:i}),Je}return ii(e.data)}get options(){return this._def.values}get enum(){const e={};for(const t of this._def.values)e[t]=t;return e}get Values(){const e={};for(const t of this._def.values)e[t]=t;return e}get Enum(){const e={};for(const t of this._def.values)e[t]=t;return e}extract(e,t=this._def){return Zs.create(e,{...this._def,...t})}exclude(e,t=this._def){return Zs.create(this.options.filter(i=>!e.includes(i)),{...this._def,...t})}}Zs.create=nm;class md extends mt{_parse(e){const t=St.getValidEnumValues(this._def.values),i=this._getOrReturnCtx(e);if(i.parsedType!==Ie.string&&i.parsedType!==Ie.number){const s=St.objectValues(t);return Te(i,{expected:St.joinValues(s),received:i.parsedType,code:ue.invalid_type}),Je}if(this._cache||(this._cache=new Set(St.getValidEnumValues(this._def.values))),!this._cache.has(e.data)){const s=St.objectValues(t);return Te(i,{received:i.data,code:ue.invalid_enum_value,options:s}),Je}return ii(e.data)}get enum(){return this._def.values}}md.create=(n,e)=>new md({values:n,typeName:je.ZodNativeEnum,...st(e)});class Jo extends mt{unwrap(){return this._def.type}_parse(e){const{ctx:t}=this._processInputParams(e);if(t.parsedType!==Ie.promise&&t.common.async===!1)return Te(t,{code:ue.invalid_type,expected:Ie.promise,received:t.parsedType}),Je;const i=t.parsedType===Ie.promise?t.data:Promise.resolve(t.data);return ii(i.then(s=>this._def.type.parseAsync(s,{path:t.path,errorMap:t.common.contextualErrorMap})))}}Jo.create=(n,e)=>new Jo({type:n,typeName:je.ZodPromise,...st(e)});class Xs extends mt{innerType(){return this._def.schema}sourceType(){return this._def.schema._def.typeName===je.ZodEffects?this._def.schema.sourceType():this._def.schema}_parse(e){const{status:t,ctx:i}=this._processInputParams(e),s=this._def.effect||null,a={addIssue:r=>{Te(i,r),r.fatal?t.abort():t.dirty()},get path(){return i.path}};if(a.addIssue=a.addIssue.bind(a),s.type==="preprocess"){const r=s.transform(i.data,a);if(i.common.async)return Promise.resolve(r).then(async o=>{if(t.value==="aborted")return Je;const l=await this._def.schema._parseAsync({data:o,path:i.path,parent:i});return l.status==="aborted"?Je:l.status==="dirty"||t.value==="dirty"?ar(l.value):l});{if(t.value==="aborted")return Je;const o=this._def.schema._parseSync({data:r,path:i.path,parent:i});return o.status==="aborted"?Je:o.status==="dirty"||t.value==="dirty"?ar(o.value):o}}if(s.type==="refinement"){const r=o=>{const l=s.refinement(o,a);if(i.common.async)return Promise.resolve(l);if(l instanceof Promise)throw new Error("Async refinement encountered during synchronous parse operation. Use .parseAsync instead.");return o};if(i.common.async===!1){const o=this._def.schema._parseSync({data:i.data,path:i.path,parent:i});return o.status==="aborted"?Je:(o.status==="dirty"&&t.dirty(),r(o.value),{status:t.value,value:o.value})}else return this._def.schema._parseAsync({data:i.data,path:i.path,parent:i}).then(o=>o.status==="aborted"?Je:(o.status==="dirty"&&t.dirty(),r(o.value).then(()=>({status:t.value,value:o.value}))))}if(s.type==="transform")if(i.common.async===!1){const r=this._def.schema._parseSync({data:i.data,path:i.path,parent:i});if(!Na(r))return Je;const o=s.transform(r.value,a);if(o instanceof Promise)throw new Error("Asynchronous transform encountered during synchronous parse operation. Use .parseAsync instead.");return{status:t.value,value:o}}else return this._def.schema._parseAsync({data:i.data,path:i.path,parent:i}).then(r=>Na(r)?Promise.resolve(s.transform(r.value,a)).then(o=>({status:t.value,value:o})):Je);St.assertNever(s)}}Xs.create=(n,e,t)=>new Xs({schema:n,typeName:je.ZodEffects,effect:e,...st(t)});Xs.createWithPreprocess=(n,e,t)=>new Xs({schema:e,effect:{type:"preprocess",transform:n},typeName:je.ZodEffects,...st(t)});class Qi extends mt{_parse(e){return this._getType(e)===Ie.undefined?ii(void 0):this._def.innerType._parse(e)}unwrap(){return this._def.innerType}}Qi.create=(n,e)=>new Qi({innerType:n,typeName:je.ZodOptional,...st(e)});class qs extends mt{_parse(e){return this._getType(e)===Ie.null?ii(null):this._def.innerType._parse(e)}unwrap(){return this._def.innerType}}qs.create=(n,e)=>new qs({innerType:n,typeName:je.ZodNullable,...st(e)});class jo extends mt{_parse(e){const{ctx:t}=this._processInputParams(e);let i=t.data;return t.parsedType===Ie.undefined&&(i=this._def.defaultValue()),this._def.innerType._parse({data:i,path:t.path,parent:t})}removeDefault(){return this._def.innerType}}jo.create=(n,e)=>new jo({innerType:n,typeName:je.ZodDefault,defaultValue:typeof e.default=="function"?e.default:()=>e.default,...st(e)});class Qo extends mt{_parse(e){const{ctx:t}=this._processInputParams(e),i={...t,common:{...t.common,issues:[]}},s=this._def.innerType._parse({data:i.data,path:i.path,parent:{...i}});return $o(s)?s.then(a=>({status:"valid",value:a.status==="valid"?a.value:this._def.catchValue({get error(){return new is(i.common.issues)},input:i.data})})):{status:"valid",value:s.status==="valid"?s.value:this._def.catchValue({get error(){return new is(i.common.issues)},input:i.data})}}removeCatch(){return this._def.innerType}}Qo.create=(n,e)=>new Qo({innerType:n,typeName:je.ZodCatch,catchValue:typeof e.catch=="function"?e.catch:()=>e.catch,...st(e)});class oh extends mt{_parse(e){if(this._getType(e)!==Ie.nan){const i=this._getOrReturnCtx(e);return Te(i,{code:ue.invalid_type,expected:Ie.nan,received:i.parsedType}),Je}return{status:"valid",value:e.data}}}oh.create=n=>new oh({typeName:je.ZodNaN,...st(n)});class im extends mt{_parse(e){const{ctx:t}=this._processInputParams(e),i=t.data;return this._def.type._parse({data:i,path:t.path,parent:t})}unwrap(){return this._def.type}}class tu extends mt{_parse(e){const{status:t,ctx:i}=this._processInputParams(e);if(i.common.async)return(async()=>{const a=await this._def.in._parseAsync({data:i.data,path:i.path,parent:i});return a.status==="aborted"?Je:a.status==="dirty"?(t.dirty(),ar(a.value)):this._def.out._parseAsync({data:a.value,path:i.path,parent:i})})();{const s=this._def.in._parseSync({data:i.data,path:i.path,parent:i});return s.status==="aborted"?Je:s.status==="dirty"?(t.dirty(),{status:"dirty",value:s.value}):this._def.out._parseSync({data:s.value,path:i.path,parent:i})}}static create(e,t){return new tu({in:e,out:t,typeName:je.ZodPipeline})}}class el extends mt{_parse(e){const t=this._def.innerType._parse(e),i=s=>(Na(s)&&(s.value=Object.freeze(s.value)),s);return $o(t)?t.then(s=>i(s)):i(t)}unwrap(){return this._def.innerType}}el.create=(n,e)=>new el({innerType:n,typeName:je.ZodReadonly,...st(e)});var je;(function(n){n.ZodString="ZodString",n.ZodNumber="ZodNumber",n.ZodNaN="ZodNaN",n.ZodBigInt="ZodBigInt",n.ZodBoolean="ZodBoolean",n.ZodDate="ZodDate",n.ZodSymbol="ZodSymbol",n.ZodUndefined="ZodUndefined",n.ZodNull="ZodNull",n.ZodAny="ZodAny",n.ZodUnknown="ZodUnknown",n.ZodNever="ZodNever",n.ZodVoid="ZodVoid",n.ZodArray="ZodArray",n.ZodObject="ZodObject",n.ZodUnion="ZodUnion",n.ZodDiscriminatedUnion="ZodDiscriminatedUnion",n.ZodIntersection="ZodIntersection",n.ZodTuple="ZodTuple",n.ZodRecord="ZodRecord",n.ZodMap="ZodMap",n.ZodSet="ZodSet",n.ZodFunction="ZodFunction",n.ZodLazy="ZodLazy",n.ZodLiteral="ZodLiteral",n.ZodEnum="ZodEnum",n.ZodEffects="ZodEffects",n.ZodNativeEnum="ZodNativeEnum",n.ZodOptional="ZodOptional",n.ZodNullable="ZodNullable",n.ZodDefault="ZodDefault",n.ZodCatch="ZodCatch",n.ZodPromise="ZodPromise",n.ZodBranded="ZodBranded",n.ZodPipeline="ZodPipeline",n.ZodReadonly="ZodReadonly"})(je||(je={}));const lt=Xi.create,us=Da.create,po=cd.create,bw=fd.create;Es.create;const Mw=Ei.create,He=en.create,lh=Xo.create,Ew=eu.create;qo.create;$s.create;const Tw=Yo.create,ht=Ko.create,Zn=Zs.create;Jo.create;Qi.create;qs.create;const ch=Zn(["bakery_main","qixia_street","forest_stream"]),Aw=Zn(["down","up","left","right"]),dh=Zn(["campfire","claypot","copperpot","wok","noodle","grill","fryer","oven"]),Rw=Zn(["board","mill","jar","slicer","oilpot"]),Cw=Zn(["cut_chunk","cut_slice","cut_shred","cut_mince","mill","marinate","slice_roll","render_oil","simmer_broth"]),Pw=He({cut:Zn(["chunk","slice","shred","mince"]).optional(),marinated:po().optional(),milled:po().optional(),oilBase:po().optional(),brothBase:po().optional()}).optional(),Nt=us().int().safe().nonnegative().max(1e9);Ew("t",[He({t:ht("hello"),seq:Nt,d:He({token:lt().max(128).optional(),invite:lt().max(64).optional(),nickname:lt().min(1).max(16).optional(),clientVersion:lt().max(24).default("0.1.0")})}),He({t:ht("move"),seq:Nt,d:He({x:us().finite(),y:us().finite(),dir:Aw,yaw:us().finite().optional(),viewMode:Zn(["1p","3p"]).optional(),anim:Zn(["idle","walk","work"]).default("idle")})}),He({t:ht("zone.enter"),seq:Nt,d:He({zoneId:ch,fromZone:ch.optional(),portalId:lt().min(1).max(64).optional()})}),He({t:ht("tray.interact"),seq:Nt,d:He({trayId:lt().min(1).max(64),mode:Zn(["put","take"]),putKind:Zn(["sort","dish"]).optional(),dishStackKey:lt().min(1).max(160).optional()})}),He({t:ht("act"),seq:Nt,d:He({target:lt().min(1).max(64),action:lt().min(1).max(40),extra:Tw(bw()).optional()})}),He({t:ht("prep.submit"),seq:Nt,d:He({stationId:Rw,op:Cw,itemId:lt().min(1).max(64),stackKey:lt().min(1).max(160).optional()})}),He({t:ht("cook.submit"),seq:Nt,d:He({stationId:dh,items:Mw(He({id:lt().min(1).max(64),stars:lh([ht(1),ht(2),ht(3),ht(4)]),prep:Pw})).min(1).max(5),baseId:lt().min(1).max(64).optional(),garnishId:lt().min(1).max(64).optional()})}),He({t:ht("cook.claim"),seq:Nt,d:He({stationId:dh})}),He({t:ht("fish.cast"),seq:Nt,d:He({spotId:lt().min(1).max(64)})}),He({t:ht("fish.catch"),seq:Nt,d:He({spotId:lt().min(1).max(64),castId:lt().min(1).max(40).optional(),ringDelta:us().finite().min(0).max(100)})}),He({t:ht("forage.pick"),seq:Nt,d:He({propId:lt().min(1).max(64)})}),He({t:ht("shop.buy"),seq:Nt,d:He({itemId:lt().min(1).max(64),count:us().int().min(1).max(20).default(1)})}),He({t:ht("item.eat"),seq:Nt,d:He({stackKey:lt().min(1).max(160)})}),He({t:ht("flea.sell"),seq:Nt,d:He({stallId:lt().min(1).max(64),stackKey:lt().min(1).max(160)})}),He({t:ht("gourmet.deliver"),seq:Nt,d:He({stackKey:lt().min(1).max(160)})}),He({t:ht("npc.talk"),seq:Nt,d:He({npcId:lt().min(1).max(64)})}),He({t:ht("npc.gift"),seq:Nt,d:He({npcId:lt().min(1).max(64),itemId:lt().min(1).max(64).optional(),stackKey:lt().min(1).max(160).optional()}).refine(n=>!!(n.stackKey||n.itemId),{message:"npc.gift requires stackKey or itemId"})}),He({t:ht("npc.theater"),seq:Nt,d:He({npcId:lt().min(1).max(64),heartsTier:lh([ht(2),ht(4),ht(6),ht(8),ht(10)])})}),He({t:ht("board.deliver"),seq:Nt,d:He({questId:lt().min(1).max(64),stackKey:lt().min(1).max(160)})}),He({t:ht("museum.donate"),seq:Nt,d:He({stackKey:lt().min(1).max(160)})}),He({t:ht("altar.offer"),seq:Nt,d:He({season:Zn(["spring","summer","autumn","winter"]),stackKey:lt().min(1).max(160)})}),He({t:ht("shiye.start"),seq:Nt,d:He({targetId:lt().min(1).max(64)})}),He({t:ht("shiye.capture"),seq:Nt,d:He({targetId:lt().min(1).max(64),captureId:lt().min(1).max(40).optional(),ringDelta:us().finite().min(0).max(100)})}),He({t:ht("plot.interact"),seq:Nt,d:He({plotId:lt().min(1).max(64),action:Zn(["plant","water","harvest"]).optional(),cropId:lt().min(1).max(64).optional()})}),He({t:ht("table.serve"),seq:Nt,d:He({tableId:lt().min(1).max(64),stackKey:lt().min(1).max(160)})}),He({t:ht("shop.toggle"),seq:Nt,d:He({mode:Zn(["closed","open","managed"])})}),He({t:ht("ping"),seq:Nt,d:He({ts:us().finite()})})]);function Iw(n){const e=Math.max(0,Math.min(1,n));return e*e*(3-2*e)}class kw{camera;heldAnchor;mode="1p";yaw=-Math.PI*.18;pitch=-.22;thirdPersonDist=3.55;blend=0;transitionFrom=0;transitionProgress=1;transitionDuration=.35;bobTime=0;constructor(e){this.camera=new jn(70,e,.1,120),this.heldAnchor=new De,this.heldAnchor.position.set(.38,-.25,-.68),this.heldAnchor.rotation.set(.24,-.45,.08),this.camera.add(this.heldAnchor)}getBlend(){return this.blend}toggleMode(){return this.setMode(this.mode==="1p"?"3p":"1p"),this.mode}setMode(e){this.mode!==e&&(this.mode=e,this.transitionFrom=this.blend,this.transitionProgress=0,e==="1p"&&(this.pitch=Math.max(-.55,Math.min(.45,this.pitch))))}rotate(e,t){this.yaw+=e;const i=this.mode==="1p"?-.95:-.82,s=this.mode==="1p"?.65:-.18;this.pitch=Math.max(i,Math.min(s,this.pitch+t))}zoom(e){this.thirdPersonDist=Math.max(3,Math.min(7.2,this.thirdPersonDist+e))}getForwardXZ(){return{fx:Math.sin(this.yaw),fz:-Math.cos(this.yaw)}}update(e,t,i,s,a,r=!0){const o=this.mode==="1p"?0:1;if(this.transitionProgress<1){this.transitionProgress=Math.min(1,this.transitionProgress+e/this.transitionDuration);const y=Iw(this.transitionProgress);this.blend=this.transitionFrom+(o-this.transitionFrom)*y}else this.blend=o;const{fx:l,fz:c}=this.getForwardXZ(),d=new F(t,1.52,i),f=new F(t+l*Math.cos(this.pitch)*4,1.52+Math.sin(this.pitch)*4,i+c*Math.cos(this.pitch)*4),u=Math.max(.32,Math.min(.72,-this.pitch+.18)),h=this.thirdPersonDist;let g=h;for(let y=.8;y<=h;y+=.25){const x=t-l*y*Math.cos(u),w=i-c*y*Math.cos(u);if(!(r&&Math.abs(w-13.15)<.7&&x>=8&&x<=22)&&s(Math.floor(x+.5),Math.floor(w+.5))){g=Math.max(1.6,y-.35);break}}const v=new F(t-l*g*Math.cos(u),1.05+g*Math.sin(u),i-c*g*Math.cos(u)),m=new F(t+l*1.15,.96,i+c*1.15);this.camera.position.lerpVectors(d,v,this.blend);const p=new F().lerpVectors(f,m,this.blend);this.camera.lookAt(p),a.visible=this.blend>.14,this.heldAnchor.visible=this.blend<.35,this.bobTime+=e,this.heldAnchor.position.y=-.25+Math.sin(this.bobTime*2.2)*.008,this.heldAnchor.rotation.z=.08+Math.sin(this.bobTime*1.4)*.02}resize(e){this.camera.aspect=e,this.camera.updateProjectionMatrix()}}const uh=[{dx:0,dy:1,dir:"down"},{dx:0,dy:-1,dir:"up"},{dx:-1,dy:0,dir:"left"},{dx:1,dy:0,dir:"right"}];function Lw(n,e,t,i,s,a=400){const r=Math.max(0,Math.min(n-1,Math.round(i.x))),o=Math.max(0,Math.min(e-1,Math.round(i.y))),l=Math.max(0,Math.min(n-1,Math.round(s.x))),c=Math.max(0,Math.min(e-1,Math.round(s.y)));let d=[];if(t(l,c))d=[{x:l,y:c}];else{for(const p of uh){const y=l+p.dx,x=c+p.dy;y>=0&&x>=0&&y<n&&x<e&&t(y,x)&&d.push({x:y,y:x})}d.sort((p,y)=>Math.hypot(p.x-r,p.y-o)-Math.hypot(y.x-r,y.y-o))}if(d.length===0)return[];const f=new Set(d.map(p=>`${p.x},${p.y}`)),u=`${r},${o}`;if(f.has(u))return[];const h=[{x:r,y:o}],g=new Set([u]),v=new Map;let m=0;for(;h.length>0&&m<a;){m+=1;const p=h.shift(),y=`${p.x},${p.y}`;if(f.has(y)){const x=[];let w=y;for(;w&&w!==u;){const[A,b]=w.split(",").map(Number);x.push({x:A??0,y:b??0}),w=v.get(w)}return x.reverse(),x}for(const x of uh){const w=p.x+x.dx,A=p.y+x.dy;if(w<0||A<0||w>=n||A>=e||!t(w,A))continue;const b=`${w},${A}`;g.has(b)||(g.add(b),v.set(b,y),h.push({x:w,y:A}))}}return[]}const sm="nongfu_mp_last_url",am="nongfu_mp_last_nick",fh="ws://127.0.0.1:8080/ws",Nw={tauri:"桌面客户端 (Tauri)","capacitor-android":"安卓客户端 (Capacitor)","capacitor-ios":"iOS 客户端 (Capacitor)","pwa-standalone":"全屏桌面应用 (PWA)",browser:"浏览器网页版"},Dw={windows:"Windows",android:"Android",ios:"iPhone / iPadOS",macos:"macOS",linux:"Linux"};let Ma=null,hh=!1;function Uw(){if(typeof window>"u")return{userAgent:"",platform:"",maxTouchPoints:0,isTauri:!1,capacitorPlatform:null,displayModeStandalone:!1,navigatorStandalone:!1,coarsePointer:!1};const n=window,e=typeof navigator<"u"?navigator:void 0,t=window.location?.hostname??"",i=window.location?.protocol??"",s=!!(n.__TAURI_INTERNALS__||n.__TAURI__||t==="tauri.localhost");let a=null;const r=n.Capacitor;if(r&&typeof r.getPlatform=="function"){const d=r.getPlatform();(typeof r.isNativePlatform=="function"?r.isNativePlatform():d==="android"||d==="ios")&&(d==="android"||d==="ios")&&(a=d)}else i==="capacitor:"&&(a="ios");const o=typeof window.matchMedia=="function"?window.matchMedia("(display-mode: standalone)").matches:!1,l=!!e?.standalone,c=typeof window.matchMedia=="function"?window.matchMedia("(pointer: coarse)").matches:!1;return{userAgent:e?.userAgent??"",platform:e?.platform??"",maxTouchPoints:e?.maxTouchPoints??0,isTauri:s,capacitorPlatform:a,displayModeStandalone:o,navigatorStandalone:l,coarsePointer:c}}function hl(n){const e=Uw(),t=e.userAgent,i=e.platform,s=e.capacitorPlatform?e.capacitorPlatform.toLowerCase():null;let a="linux";s==="android"||/android/i.test(t)?a="android":s==="ios"||/iphone|ipad|ipod/i.test(t)||i==="MacIntel"&&e.maxTouchPoints>1?a="ios":/win/i.test(i)||/windows/i.test(t)?a="windows":(/mac/i.test(i)||/macintosh|mac os x/i.test(t))&&(a="macos");let r="browser";e.isTauri?r="tauri":s==="android"?r="capacitor-android":s==="ios"?r="capacitor-ios":(e.displayModeStandalone||e.navigatorStandalone)&&(r="pwa-standalone");const o=r==="tauri"||r==="capacitor-android"||r==="capacitor-ios",l=o||r==="pwa-standalone",c=a==="android"||a==="ios",d=e.coarsePointer||e.maxTouchPoints>0||c;return{shell:r,os:a,isTouch:d,isNativeShell:o,isStandalone:l,isMobileOS:c,shellLabel:Nw[r],osLabel:Dw[a]}}function es(n){if(!n)return null;const e=n.trim();if(!e||/^wss?:\/\/(?:[/?#]|$)/i.test(e))return null;try{const t=new URL(e);return t.protocol!=="ws:"&&t.protocol!=="wss:"||!t.hostname||t.username||t.password?null:t.toString()}catch{return null}}function Ow(n){const e=es(n.currentUrl);if(e)return e;const t=es(n.savedUrl);if(t)return t;const i=es(n.presetUrl);if(i)return i;const s=n.shell??"browser",a=s==="tauri"||s==="capacitor-android"||s==="capacitor-ios",r=(n.locationProtocol??"").trim().toLowerCase(),o=(n.locationHostname??"").trim().toLowerCase(),l=(n.locationHost??o).trim(),c=(n.locationPort??"").trim();return!a&&o.length>0&&o!=="localhost"&&o!=="127.0.0.1"&&o!=="tauri.localhost"&&!o.endsWith(".github.io")&&(r==="http:"||r==="https:")?c==="5173"||c==="4173"?r==="http:"?`ws://${o.includes(":")&&!o.startsWith("[")?`[${o}]`:o}:8080/ws`:fh:`${r==="https:"?"wss":"ws"}://${l||o}/ws`:fh}function rm(n,e){return(e==="browser"||e==="pwa-standalone")&&n.toLowerCase()==="https:"}function Ro(n,e,t){if(!rm(e,t))return!1;const i=es(n);return!!(i&&i.startsWith("ws://"))}function Fw(n,e,t){if(t==="tauri"||t==="capacitor-android"||t==="capacitor-ios")return!1;const i=n.trim().toLowerCase(),s=e.trim().toLowerCase();return i==="https:"||s==="localhost"||s==="127.0.0.1"}function Bw(){if(typeof window>"u")return null;try{return es(window.localStorage.getItem(sm))}catch{return null}}function zw(n){if(typeof window>"u")return;const e=es(n);if(e)try{window.localStorage.setItem(sm,e)}catch{}}function Hw(){if(typeof window>"u")return null;try{const n=window.localStorage.getItem(am)?.trim();return n?n.slice(0,16):null}catch{return null}}function Gw(n){if(typeof window>"u")return;const e=n.trim().slice(0,16);if(e)try{window.localStorage.setItem(am,e)}catch{}}function Vw(){return Ma!==null}async function Ww(){if(!Ma)return"unavailable";const n=Ma;Ma=null;try{return await n.prompt(),(await n.userChoice).outcome==="accepted"?"accepted":"dismissed"}catch{return"unavailable"}}function $w(){if(hh||typeof window>"u")return;hh=!0;const n=hl();if(n.isNativeShell)return;window.addEventListener("beforeinstallprompt",s=>{s.preventDefault(),Ma=s}),window.addEventListener("appinstalled",()=>{Ma=null});const e=window.location?.protocol??"",t=window.location?.hostname??"";if(Fw(e,t,n.shell)&&typeof navigator<"u"&&"serviceWorker"in navigator){const s=()=>{navigator.serviceWorker.register("./sw.js",{scope:"./"}).catch(()=>{})};document.readyState==="complete"?s():window.addEventListener("load",s,{once:!0})}}function Zw(n){if(n.afkMode)return"afk-view";const e=Math.min(Math.max(0,n.width),Math.max(0,n.height));return n.isMobileOS||n.coarsePointer&&e<=600?n.height>n.width?"mobile-portrait-prompt":"mobile-landscape-play":"desktop-free"}function Xw(n){if(!(typeof window>"u")){try{window.NongfuNativeOrientation?.setAfkPortraitAllowed?.(n)}catch{}try{const e=window.screen?.orientation;if(!e)return;n?e.unlock?.():typeof e.lock=="function"&&e.lock("landscape").catch(()=>{})}catch{}}}const gd={campfire:"营火铁锅",claypot:"砂锅汤煲",copperpot:"铜火锅",wok:"大铁炒锅",noodle:"煮面大釜",grill:"果木炭烤架",fryer:"滚油炸锅",oven:"砖石烘焙窑"},nu={spring:"春",summer:"夏",autumn:"秋",winter:"冬"},qw=new Set(["seasoning_05","seasoning_06","seasoning_11","seasoning_12","seasoning_13","seasoning_14","seasoning_03","seasoning_08","meat_24","grain_08"]),Yw=new Set(["seasoning_03","seasoning_05","seasoning_06","seasoning_08","seasoning_11","seasoning_12","seasoning_13","seasoning_14"]),ph=new Set(["veg_18","veg_19","seasoning_07","veg_21","wild_18"]);function de(n){return n.replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e])}function zn(n){const e=sd(n.prep),t=n.name??ti(n.itemId)?.name??n.itemId;return`${"★".repeat(n.stars)} ${de(t)}${e?`<span class="m2-badge prep">${de(e)}</span>`:""}`}function tl(n){const{store:e}=n,t=e.getDishes(),i=e.getIngredients(),s=e.getCollectibles(),a=Math.round(od(e.save.vitals)*100),r=t.length===0?'<p style="color:#755843;font-size:12px;">还没有成品菜，去厨房备菜下锅做一道吧</p>':t.map(({key:c,item:d})=>`
            <div class="m2-row">
              <div><strong>${zn(d)}</strong> <span class="m2-badge">×${d.count}</span></div>
              <div style="display:flex;gap:6px;">
                <button class="paper-btn secondary" data-bag-hold="${de(c)}" data-bag-name="${de(d.name??"")}">端手上</button>
                <button class="paper-btn" data-bag-eat="${de(c)}">吃掉</button>
              </div>
            </div>`).join(""),o=i.map(({key:c,item:d})=>`
      <div class="m2-cell">
        <span class="m2-cell-name">${zn(d)} <span class="m2-badge">×${d.count}</span></span>
        <button class="paper-btn secondary" data-bag-eat="${de(c)}" style="padding:3px 8px;font-size:11px;flex-shrink:0;">尝一口</button>
      </div>`).join(""),l=s.length===0?'<p style="color:#755843;font-size:12px;">鱼篓还空着，去森林溪流、浅滩礁石或东海栈桥甩一竿吧</p>':`<div class="m2-grid-2">${s.map(({key:c,item:d})=>`
            <div class="m2-cell">
              <span class="m2-cell-name">${zn(d)} <span class="m2-badge">×${d.count}</span></span>
              <button class="paper-btn secondary" data-bag-hold-gift="${de(c)}" data-bag-name="${de(d.name??d.itemId)}" style="padding:3px 8px;font-size:11px;flex-shrink:0;">拿在手上</button>
            </div>`).join("")}</div>`;n.openModal("🎒 随身背包",`<div class="m2-kpi-strip">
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
         <span class="m2-kpi-val">${a}%</span>
       </div>
     </div>
     <div class="m2-section">
       <div class="m2-section-title">🍲 成品料理（${t.reduce((c,d)=>c+d.item.count,0)}）</div>
       <div class="m2-card">${r}</div>
     </div>
     <div class="m2-section">
       <div class="m2-section-title">🥬 食材与半成品（共 ${i.reduce((c,d)=>c+d.item.count,0)} 份）</div>
       <div class="m2-card">${o?`<div class="m2-grid-2">${o}</div>`:'<p style="color:#755843;">背包空空如也，去后院收点菜</p>'}</div>
     </div>
     <div class="m2-section">
       <div class="m2-section-title">🐟 鱼篓珍藏与信物（可送礼或捐展览馆）</div>
       <div class="m2-card">${l}</div>
     </div>`),document.querySelectorAll("[data-bag-hold]").forEach(c=>{c.addEventListener("click",()=>{const d=c.dataset.bagHold,f=c.dataset.bagName||"成品菜";n.setHeldItem("dish",f,d),n.closeModal(),n.showToast(`已端起「${f}」，走到等菜餐桌按 E 即可上菜`)})}),document.querySelectorAll("[data-bag-hold-gift]").forEach(c=>{c.addEventListener("click",()=>{const d=c.dataset.bagHoldGift,f=c.dataset.bagName||"珍藏信物";n.setHeldItem("gift",f,d),n.closeModal(),n.showToast(`已将「${f}」拿在手上，去找镇民送礼或去展览馆捐赠吧`)})}),document.querySelectorAll("[data-bag-eat]").forEach(c=>{c.addEventListener("click",()=>{const d=c.dataset.bagEat;if(n.mp?.isConnected()){const u=e.save.inventory.find(h=>Xt(h)===d);n.mp.request("item.eat",{stackKey:d}).then(h=>{if(h.ok){const g=h.d.kind,v=h.d.stars,m=g==="dish"||g==="drink"||g==="ingredient"?g:u?.kind??"ingredient",p=v===1||v===2||v===3||v===4?v:u?.stars??1;n.store.save.vitals=Yp(n.store.save.vitals,{kind:m,stars:p}),n.showToast(`吃掉了「${String(h.d.name??"食物")}」，饱腹/口渴已回复`),tl(n)}else n.showToast(String(h.d.error??"进食失败"))});return}const f=e.eatItemByKey(d);f.ok&&(n.showToast(`吃掉了「${f.name}」，饱腹/口渴已回复`),tl(n))})})}function om(n,e){const t=nd.find(l=>l.id===e)??nd[0],i=rd[e]??rd.board,s=n.store.getIngredients();let a=s[0]?.key??"",r=i[0].op;const o=()=>{const l=s.map(({key:f,item:u})=>`<button class="paper-btn secondary ${a===f?"active":""}" data-prep-item="${de(f)}">${zn(u)} ×${u.count}</button>`).join(""),c=i.map(f=>`<button class="paper-btn secondary ${r===f.op?"active":""}" data-prep-op="${f.op}">${de(f.label)}</button>`).join(""),d=i.find(f=>f.op===r)??i[0];n.openModal(`🔪 ${t.name}`,`<p style="color:#755843;font-size:12px;">${de(t.desc)}（每次消耗 1 份原料，产出带工序标记的半成品）</p>
       <div class="m2-section">
         <div class="m2-section-title">① 选食材</div>
         <div class="chip-grid">${l||'<span style="color:#755843;">没有食材了</span>'}</div>
       </div>
       <div class="m2-section">
         <div class="m2-section-title">② 选工序</div>
         <div class="chip-grid">${c}</div>
         <p style="margin-top:6px;font-size:12px;color:#2f695e;">${de(d.hint)}</p>
       </div>
       <div style="margin-top:12px;display:flex;justify-content:flex-end;">
         <button class="paper-btn mint" id="confirmPrepBtn" ${a?"":"disabled"}>开始备菜</button>
       </div>`),document.querySelectorAll("[data-prep-item]").forEach(f=>{f.addEventListener("click",()=>{a=f.dataset.prepItem,o()})}),document.querySelectorAll("[data-prep-op]").forEach(f=>{f.addEventListener("click",()=>{r=f.dataset.prepOp,o()})}),document.getElementById("confirmPrepBtn")?.addEventListener("click",()=>{if(n.mp?.isConnected()){const h=s.find(g=>g.key===a);if(!h)return;n.mp.request("prep.submit",{stationId:e,op:r,itemId:h.item.itemId,stackKey:a}).then(g=>{if(!g.ok){n.showToast(String(g.d.error??"备菜失败"));return}const v=g.d.output;n.showToast(`备菜完成：「${v?.name??h.item.name??"食材"}」已标记为【${sd(v?.prep)}】`),n.closeModal()});return}const f=n.store.runPrep(e,r,a);if(!f.ok){n.showToast(f.error??"备菜失败");return}const u=sd(f.output?.prep);n.showToast(`备菜完成：「${f.output?.name}」已标记为【${u}】`),n.closeModal()})};o()}function lm(n,e,t=Date.now()){const{store:i}=n,s=i.save.stoves[e],a=gd[e]??e;if(s.status==="cooking"&&s.result){const v=Math.max(1e3,(s.durationSec??4)*1e3),m=Math.max(1,Math.ceil(((s.finishAtMs??t)-t)/1e3)),p=Math.min(100,Math.max(4,Math.round((t-(s.startedAtMs??t))/v*100)));n.openModal(`🍲 ${a} · 烹调中`,`<div class="m2-card">
         <strong>${de(s.result.name)}</strong>
         <span class="m2-badge cooking">剩余约 ${m} 秒</span>
         <div class="m2-progress"><i style="width:${p}%"></i></div>
         <p style="margin-top:8px;font-size:12px;color:#755843;">无需盯火候条，你可以直接关弹窗去种菜或整理托盘，熟了会自动保温冒热气，永不糊锅。</p>
       </div>`);return}if(s.status==="ready"&&s.result){const v=s.result;n.openModal(`✨ ${a} · 已保温出锅`,`<div class="m2-card">
         <div style="font-size:15px;font-weight:800;">${de(v.name)} <span class="m2-badge ready">${"★".repeat(v.stars)}</span></div>
         <p style="margin-top:4px;font-size:12px;color:#755843;">基础价 ${v.basePrice} 金币 · 已自动保温</p>
         <ul style="margin:6px 0 0 18px;font-size:12px;">
           ${v.breakdown.notes.map(p=>`<li>${de(p)}</li>`).join("")}
         </ul>
         <div style="margin-top:12px;display:flex;gap:8px;flex-wrap:wrap;">
           <button class="paper-btn mint" id="claimDishBtn">取出并端在手上</button>
           <button class="paper-btn secondary" id="claimDishToBagBtn">收入背包</button>
         </div>
       </div>`);const m=p=>{n.mp.request("cook.claim",{stationId:e}).then(y=>{if(!y.ok){n.showToast(String(y.d.error??"取菜失败"));return}const x=y.d.dish;x&&(p?(n.setHeldItem("dish",x.name,Xt(x)),n.showToast(`端起了「${"★".repeat(x.stars)} ${x.name}」，去餐桌或跳蚤货架用吧`)):n.showToast(`已将「${x.name}」收入背包`)),n.closeModal()})};document.getElementById("claimDishBtn")?.addEventListener("click",()=>{if(n.mp?.isConnected()){m(!0);return}const p=i.claimStove(e);p.ok&&p.dish&&(n.setHeldItem("dish",p.dish.name,Xt(p.dish)),n.showToast(`端起了「${"★".repeat(p.dish.stars)} ${p.dish.name}」，去餐桌按 E 上菜`)),n.closeModal()}),document.getElementById("claimDishToBagBtn")?.addEventListener("click",()=>{if(n.mp?.isConnected()){m(!1);return}const p=i.claimStove(e);p.ok&&p.dish&&n.showToast(`已将「${p.dish.name}」收入背包`),n.closeModal()});return}const r=i.getIngredients(),o=r.filter(({item:v})=>qw.has(v.itemId)),l=r.filter(({item:v})=>ph.has(v.itemId)),c=Ci.filter(v=>v.station===e).slice(0,4),d=i.save.memories.filter(v=>v.stationId===e),f=new Set;let u="",h="";const g=()=>{const v=r.filter(({key:b})=>f.has(b)).map(({item:b})=>({id:b.itemId,stars:b.stars,prep:b.prep})),m=o.find(b=>b.key===u)?.item,p=l.find(b=>b.key===h)?.item,y=v.length>0?qp({station:e,items:v,baseId:m?.itemId,garnishId:p?.itemId}):null,x=d.length===0?"":`<div class="m2-section">
             <div class="m2-section-title">📒 本锅记忆谱（一键按原工序复刻）</div>
             <div class="chip-grid">
               ${d.map(b=>`<button class="paper-btn secondary" data-mem-id="${de(b.id)}">${de(b.name)} ${"★".repeat(b.stars)}</button>`).join("")}
             </div>
           </div>`,w=c.map(b=>`<span class="m2-badge" style="margin-left:0;">${de(b.name)}：${de(b.needZh)}</span>`).join(""),A=y?[y.breakdown.ingredientScore>0,y.breakdown.prepScore>0,y.breakdown.stationAndBaseScore>0,y.breakdown.garnishOrDuoScore>0]:[];n.openModal(`🍳 ${a}（无火候条 · 永不糊锅）`,`${x}
       <div class="m2-section" style="margin-top:${d.length?"10px":"0"};">
         <div class="m2-section-title">✨ 推荐菜谱速查</div>
         <div class="m2-recipe-hints">${w}</div>
       </div>
       <div class="m2-section">
         <div class="m2-section-title">① 主辅料（点选 1–5 样）</div>
         <div class="chip-grid">
           ${r.filter(({item:b})=>!ph.has(b.itemId)&&!Yw.has(b.itemId)).map(({key:b,item:_})=>`<button class="paper-btn secondary ${f.has(b)?"active":""}" data-cook-ing="${de(b)}">${zn(_)} ×${_.count}</button>`).join("")}
         </div>
       </div>
       <div class="m2-section">
         <div class="m2-section-title">② 底油 / 高汤 / 酱底（可选，契合厨具 +1 星）</div>
         <div class="chip-grid">
           <button class="paper-btn secondary ${u===""?"active":""}" data-cook-base="">不放</button>
           ${o.map(({key:b,item:_})=>`<button class="paper-btn secondary ${u===b?"active":""}" data-cook-base="${de(b)}">${zn(_)} ×${_.count}</button>`).join("")}
         </div>
       </div>
       <div class="m2-section">
         <div class="m2-section-title">③ 点睛小料（可选，提香 +1 星）</div>
         <div class="chip-grid">
           <button class="paper-btn secondary ${h===""?"active":""}" data-cook-garnish="">不撒</button>
           ${l.map(({key:b,item:_})=>`<button class="paper-btn secondary ${h===b?"active":""}" data-cook-garnish="${de(b)}">${zn(_)} ×${_.count}</button>`).join("")}
         </div>
       </div>
       <div class="m2-card">
         ${y?`<strong>预期出锅：${de(y.name)} <span class="m2-badge ready">${"★".repeat(y.stars)}</span></strong>
                <div class="m2-star-grid">
                  ${y.breakdown.notes.map((b,_)=>`<div class="m2-star-cell ${A[_]?"hit":""}">${A[_]?"✓ ":"· "}${de(b)}</div>`).join("")}
                </div>`:'<span style="font-size:12px;color:#755843;">先选 1–5 样主辅料，这里会实时亮出四维厨艺得分卡片</span>'}
       </div>
       <div class="m2-footer-bar">
         <label style="font-size:12px;color:#755843;">
           <input type="checkbox" id="saveMemoryChk" checked /> 存入本锅记忆谱
         </label>
         <button class="paper-btn mint" id="startCookBtn" ${f.size===0?"disabled":""}>开做（自动保温）</button>
       </div>`),document.querySelectorAll("[data-cook-ing]").forEach(b=>{b.addEventListener("click",()=>{const _=b.dataset.cookIng;f.has(_)?f.delete(_):f.size<5?f.add(_):n.showToast("单锅最多放 5 样食材"),g()})}),document.querySelectorAll("[data-cook-base]").forEach(b=>{b.addEventListener("click",()=>{u=b.dataset.cookBase,g()})}),document.querySelectorAll("[data-cook-garnish]").forEach(b=>{b.addEventListener("click",()=>{h=b.dataset.cookGarnish,g()})}),document.querySelectorAll("[data-mem-id]").forEach(b=>{b.addEventListener("click",()=>{if(n.mp?.isConnected()){n.showToast("联机模式下请手动选料提交服务端校验");return}const _=d.find(C=>C.id===b.dataset.memId);if(!_)return;const M=i.cookFromMemory(_,Date.now());if(!M.ok){n.showToast(M.error??"复刻失败");return}n.showToast(`按记忆谱开做「${_.name}」，熟了自动保温`),n.closeModal()})}),document.getElementById("startCookBtn")?.addEventListener("click",()=>{if(n.mp?.isConnected()){const M=Array.from(f).map(L=>r.find(U=>U.key===L)?.item).filter(L=>!!L).map(L=>({id:L.itemId,stars:L.stars,prep:L.prep})),C=u?r.find(L=>L.key===u)?.item:void 0,R=h?r.find(L=>L.key===h)?.item:void 0;if(M.length===0){n.showToast("至少选 1 样食材再下锅");return}n.mp.request("cook.submit",{stationId:e,items:M,baseId:C?.itemId,garnishId:R?.itemId}).then(L=>{if(!L.ok){n.showToast(String(L.d.error??"开做失败"));return}const U=L.d.result;n.showToast(`「${U?.name??"料理"}」下锅啦！服务端已锁定火候，熟了自动保温`),n.closeModal()});return}const b=document.getElementById("saveMemoryChk")?.checked,_=i.startCook(e,Array.from(f),u||void 0,h||void 0,Date.now());if(!_.ok){n.showToast(_.error??"开做失败");return}b&&_.memoryCandidate&&i.saveMemory(_.memoryCandidate),n.showToast(`「${_.result?.name}」下锅啦！无需盯火候，熟了自动提醒保温`),n.closeModal()})};g()}function Kw(n,e){const t=n.store.tables[e];if(!t||!t.order)return;const i=n.store.getDishes(),s=n.getHeldDishKey(),a=t.order;n.openModal(`🍽 ${e==="table_1"?"1":"2"}号桌 · ${de(a.guestName)}`,`<div class="m2-card">
       <p>客人想吃：<strong>${de(a.recipeName)}</strong>（正中点单结算 <strong>×1.5</strong>）</p>
       <p style="margin-top:4px;font-size:12px;color:#755843;">${a.guestType==="tourist"?"外地游客 · 小费加成":"栖霞镇街坊熟客"}</p>
     </div>
     <div class="m2-section">
       <div class="m2-section-title">选择要端上的成品菜</div>
       <div class="m2-card">
         ${i.length===0?'<p style="font-size:12px;color:#755843;">背包里还没有成品菜，先去厨房做一锅吧</p>':i.map(({key:r,item:o})=>`
                   <div class="m2-row">
                     <div>${zn(o)} <span class="m2-badge">×${o.count}</span>${o.itemId===a.recipeId||o.variantOf===a.recipeId?'<span class="m2-badge ready">正中点单</span>':""}</div>
                     <button class="paper-btn mint" data-serve-key="${de(r)}">${s===r?"端上这盘":"上菜"}</button>
                   </div>`).join("")}
       </div>
     </div>`),document.querySelectorAll("[data-serve-key]").forEach(r=>{r.addEventListener("click",()=>{const o=r.dataset.serveKey;if(n.mp?.isConnected()){n.mp.request("table.serve",{tableId:e,stackKey:o}).then(u=>{if(!u.ok){n.showToast(String(u.d.error??"上菜失败"));return}u.d.nextOrder&&typeof u.d.nextOrder=="object"&&(n.store.tables[e]={tableId:e,state:"order",order:u.d.nextOrder,spawnCooldownSec:0},n.store.syncTableProps()),n.setHeldItem("none"),n.onWorldSync?.();const h=String(u.d.note??"客人吃得很开心"),g=Number(u.d.earnedCoins??0),v=Number(u.d.repGain??0),m=Number(u.d.affinityDelta??0),p=m>0?`，熟客好感 +${m}`:"";n.showToast(`上菜成功！${h}，金币 +${g}，口碑 +${v}${p}`),n.closeModal()});return}const l=n.getClock(),c=Ji(n.store.save.m4,n.store.save.rep,l),d=n.store.serveDish(e,o,n.getSeason(),{clock:l,heatTier:c.tier});if(!d.ok){n.showToast(d.error??"上菜失败");return}n.setHeldItem("none"),n.onWorldSync?.();const f=d.affinityDelta>0?`，熟客好感 +${d.affinityDelta}`:"";n.showToast(`上菜成功！${d.note}，金币 +${d.earnedCoins}，口碑 +${d.repGain}${f}`),n.closeModal()})})}function nl(n,e=Date.now(),t="goals"){const{store:i}=n;let s=t;const a=()=>{const r=n.getClock(),o=i.save.m4,l=i.save.journal,c=Kp(l),d=`
      <div class="journal-tabs">
        <button class="paper-btn secondary ${s==="goals"?"active":""}" data-jtab="goals" type="button">🎯 阶段目标</button>
        <button class="paper-btn secondary ${s==="calendar"?"active":""}" data-jtab="calendar" type="button">📅 四季月历</button>
        <button class="paper-btn secondary ${s==="npcs"?"active":""}" data-jtab="npcs" type="button">💛 镇民交情</button>
        <button class="paper-btn secondary ${s==="fish"?"active":""}" data-jtab="fish" type="button">🐟 鱼类寻味</button>
      </div>`;let f="";if(s==="goals"){const u=Object.keys(gd).map(h=>{const g=i.save.stoves[h],v=g.status==="ready"?'<span class="m2-badge ready">已保温</span>':g.status==="cooking"?`<span class="m2-badge cooking">${Math.max(1,Math.ceil(((g.finishAtMs??e)-e)/1e3))}s</span>`:'<span class="m2-badge">空闲</span>';return`<div class="m2-cell"><span class="m2-cell-name">${gd[h]}</span>${v}</div>`}).join("");f=`
        <div class="m2-kpi-strip">
          <div class="m2-kpi">
            <span class="m2-kpi-label">当前阶段</span>
            <span class="m2-kpi-val">1 荒铺一口锅</span>
          </div>
          <div class="m2-kpi">
            <span class="m2-kpi-label">图鉴点亮</span>
            <span class="m2-kpi-val">${i.save.discoveredRecipes.length} 道</span>
          </div>
          <div class="m2-kpi">
            <span class="m2-kpi-label">厨锅记忆谱</span>
            <span class="m2-kpi-val">${i.save.memories.length} 条</span>
          </div>
        </div>
        <div class="m2-section">
          <div class="m2-section-title">目标清单 ${c?'<span class="m2-badge ready">已达成</span>':'<span class="m2-badge">进行中</span>'}</div>
          <div class="m2-card">
            <div class="m2-grid-2">
              <div class="m2-check ${l.harvestedCount>=2?"done":""}">${l.harvestedCount>=2?"✅":"⬜"} 后院收菜（${Math.min(2,l.harvestedCount)}/2）</div>
              <div class="m2-check ${l.cookedCount>=1?"done":""}">${l.cookedCount>=1?"✅":"⬜"} 出锅 1 菜（${Math.min(1,l.cookedCount)}/1，备菜 ${l.preppedCount}）</div>
              <div class="m2-check ${l.openedShop?"done":""}">${l.openedShop?"✅":"⬜"} 门口翻牌营业</div>
              <div class="m2-check ${l.servedCount>=1?"done":""}">${l.servedCount>=1?"✅":"⬜"} 招待首位客人（${Math.min(1,l.servedCount)}/1）</div>
            </div>
          </div>
        </div>
        <div class="m2-section">
          <div class="m2-section-title">🍳 8 口厨具实时状态（熟了自动保温不糊锅）</div>
          <div class="m2-card">
            <div class="m2-grid-2">${u}</div>
          </div>
        </div>
        <div class="m2-footer-bar" style="font-size:11.5px;color:#755843;">
          <span><code>WASD</code> 移动 · <code>V</code> 1P/3P · <code>E</code> 交互 · <code>B</code> 背包 · <code>M</code> 装修 · 自动存本地</span>
          <button class="paper-btn danger" id="resetSaveBtn">重置本地档</button>
        </div>`}else if(s==="calendar"){const u=[],h=["一","二","三","四","五","六","日"].map(v=>`<div class="cal-head">${v}</div>`).join("");for(let v=1;v<=Sr;v++){const m=v===r.dayOfSeason,p=Bp(r.season,v),y=hn.npcDetails.filter(w=>w.birthday.season===r.season&&w.birthday.day===v),x=[];v===8||v===22?x.push('<span class="cal-tag train">专列</span>'):v===15?x.push('<span class="cal-tag fest">风物节</span>'):v>=28&&x.push('<span class="cal-tag clear">清仓</span>');for(const w of y)x.push(`<span class="cal-tag bday">🎂${de(w.name)}</span>`);u.push(`<div class="cal-cell ${m?"today":""} ${v===15?"festival":""} ${v>=28?"transition":""}" title="${de(p??"")}">
             <span class="cal-day">${v}</span>
             <div class="cal-tags">${x.join("")}</div>
           </div>`)}for(let v=Sr+1;v<=35;v++)u.push('<div class="cal-cell empty"></div>');const g=hn.npcDetails.map(v=>`<span class="m2-badge">${nu[v.birthday.season]}${v.birthday.day}日 · 🎂${de(v.name)}</span>`).join("");f=`
        <div class="m2-kpi-strip" style="margin-bottom:8px;">
          <div class="m2-kpi">
            <span class="m2-kpi-label">当前日期</span>
            <span class="m2-kpi-val">第 ${r.year} 年 ${r.seasonZh} · 第 ${r.dayOfSeason} 日</span>
          </div>
          <div class="m2-kpi">
            <span class="m2-kpi-label">天气与时段</span>
            <span class="m2-kpi-val">${de(r.weatherZh)} · ${r.phase==="day"?"白昼":r.phase==="dusk"?"黄昏":"夜晚"}</span>
          </div>
          <div class="m2-kpi">
            <span class="m2-kpi-label">今日节庆</span>
            <span class="m2-kpi-val">${de(r.townEvent??"寻常暖阳")}</span>
          </div>
        </div>
        <div class="cal-grid">${h}${u.join("")}</div>
        <div class="m2-section">
          <div class="m2-section-title">🎂 全部 10 位镇民生日速查（当天送礼享高倍好感）</div>
          <div class="chip-grid">${g}</div>
        </div>`}else if(s==="npcs"){const u=n.currentZone?.()??"bakery_main",h=n.getPlayerPos?.();f=`
        <div class="m2-card">${hn.npcDetails.map(v=>{const m=hr(o,v.id),p=Math.floor(o.npcAffinity[v.id]??0),y=fl(v.id,r),x=y?ji[y.zoneId].name:"镇中歇息",w=ya(o,v.id),A=Zi(v.id,r),b=!!(y&&y.zoneId===u&&h&&Math.hypot(y.x-h.x,y.y-h.y)<=3.5);return`
            <div class="m2-row npc-list-row">
              <div style="min-width:0;">
                <div>
                  <strong>${de(v.avatarEmoji)} ${de(v.name)}</strong>
                  <span class="m2-badge">${m}/10 ❤️ (${p})</span>
                  ${A?'<span class="m2-badge bday">🎂 今日生日</span>':""}
                  ${w.length>0?`<span class="m2-badge ready">🎬 可领剧场 ${w.length}</span>`:""}
                </div>
                <div style="font-size:11.5px;color:#755843;">${de(x)} · ${de(y?.activity??"悠闲")}</div>
              </div>
              <button class="paper-btn secondary" data-open-npc="${de(v.id)}" data-npc-nearby="${b?"1":"0"}" style="flex-shrink:0;">${b?"去聊聊":"查看位置"}</button>
            </div>`}).join("")}</div>`}else{const u=Array.from(new Set(ws.map(m=>m.spotId))),h=Object.keys(o.fishRecords).length,g=u.map(m=>{const p=ws.filter(w=>w.spotId===m),y=p[0]?.spotName??m,x=p.map(w=>{const A=o.fishRecords[w.fishId],b=A!==void 0;return`
                <div class="m2-cell ${b?"fish-caught":"fish-locked"}">
                  <span class="m2-cell-name">${b?"🐟":"❔"} ${de(b?w.name:`${w.rarity}神秘鱼`)}</span>
                  <span class="m2-badge ${b?"ready":""}">${b?A>0?`${A}cm`:"已获":de(w.seasons)}</span>
                </div>`}).join("");return`<div class="m2-section">
            <div class="m2-section-title">🎣 ${de(y)}（${p.filter(w=>o.fishRecords[w.fishId]!==void 0).length}/${p.length}）</div>
            <div class="m2-grid-2">${x}</div>
          </div>`}).join(""),v=ba.map(m=>{const p=o.discoveredShiye.includes(m.id);return`
          <div class="m2-cell">
            <span class="m2-cell-name">${p?"🌿":"🔒"} ${de(m.name)}</span>
            <span class="m2-badge ${p?"ready":""}">${p?"已收录":de(m.area)}</span>
          </div>`}).join("");f=`
        <div class="m2-kpi-strip" style="margin-bottom:6px;">
          <div class="m2-kpi">
            <span class="m2-kpi-label">鱼类图鉴</span>
            <span class="m2-kpi-val">${h} / ${ws.length}</span>
          </div>
          <div class="m2-kpi">
            <span class="m2-kpi-label">展览馆馆藏</span>
            <span class="m2-kpi-val">${o.donatedItems.length} 件</span>
          </div>
          <div class="m2-kpi">
            <span class="m2-kpi-label">食野手记（可选）</span>
            <span class="m2-kpi-val">${o.discoveredShiye.length} / ${ba.length}</span>
          </div>
        </div>
        ${g}
        <div class="m2-section">
          <div class="m2-section-title">🌌 食野香雾秘境手记（100% 可选支线）</div>
          <div class="m2-card"><div class="m2-grid-2">${v}</div></div>
        </div>`}n.openModal("📖 《农夫乐事》手账",`${d}${f}`),document.querySelectorAll("[data-jtab]").forEach(u=>{u.addEventListener("click",()=>{s=u.dataset.jtab,a()})}),document.querySelectorAll("[data-open-npc]").forEach(u=>{u.addEventListener("click",()=>{const h=u.dataset.npcNearby==="1";Er(n,u.dataset.openNpc,{canInteract:h})})}),document.getElementById("resetSaveBtn")?.addEventListener("click",()=>{if(n.mp?.isConnected()){n.showToast("请先断开联机再重置本地单机存档");return}i.resetSave(),n.setHeldItem("none"),n.onWorldSync?.(),n.showToast("已重置本地存档到开店初期状态"),n.closeModal()})};a()}function Dr(n){const e=n.currentZone?.()??"bakery_main",t=X2.map(i=>{const s=ji[i],a=i===e;return`
      <div class="m3-zone-card ${a?"current":""}">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
          <strong>${de(s.name)}</strong>
          <span class="m2-badge ${a?"ready":""}">${a?"当前所在":s.indoor?"室内+院子":"户外箱庭"}</span>
        </div>
        <div style="font-size:12px;color:#755843;">${de(s.subtitle)}</div>
        <div style="display:flex;justify-content:flex-end;">
          <button class="paper-btn ${a?"secondary":""}" data-travel-zone="${i}" ${a?"disabled":""}>
            ${a?"就在这里":"立即前往"}
          </button>
        </div>
      </div>`}).join("");n.openModal("🗺 栖霞镇箱庭地图",`<p style="font-size:12px;color:#755843;margin-bottom:10px;">
       按 <code>G</code> 随时打开地图切换三个独立暖阳箱庭场景，也可以直接走到门口/木桥传送牌按 <code>E</code> 过去
     </p>
     <div style="display:grid;gap:8px;">${t}</div>`),document.querySelectorAll("[data-travel-zone]").forEach(i=>{i.addEventListener("click",()=>{const s=i.dataset.travelZone;n.closeModal(),n.enterZone?.(s)})})}function pl(n){const e=n.mp,t=!!e?.isConnected(),i=n.getRemotePeers?.()??[],s=hl(),a=t?null:n.getMpPrefill?.()??null,r=a?.url||Ow({currentUrl:e?.getUrl(),savedUrl:Bw(),presetUrl:"wss://34-80-70-191.sslip.io/ws",locationProtocol:window.location.protocol,locationHostname:window.location.hostname,locationHost:window.location.host,locationPort:window.location.port,shell:s.shell}),o=a?.invite??(e?.getInvite()||""),l=e?.getNickname(),c=a?.nickname||(t||e?.getUrl()?l:Hw()||l)||"阿熙",d=rm(window.location.protocol,s.shell),f=Ro(r,window.location.protocol,s.shell),u=a?`<div class="m3-hint-banner">
         已从链接预填联机地址，为防误连陌生服务器，请确认来源可信后再点击「连接小镇服务器」。
       </div>`:"",h=(x,w)=>{x.classList.toggle("danger",w),x.replaceChildren();const A=b=>{const _=document.createElement("code");_.textContent=b,x.appendChild(_)};w?(x.append(document.createTextNode("⚠️ 当前是 HTTPS 网页且目标为明文 ")),A("ws://"),x.append(document.createTextNode("，浏览器会拦截此连接。请改填 ")),A("wss://"),x.append(document.createTextNode(" 服务器地址，或使用本地 HTTP / Windows ")),A(".exe"),x.append(document.createTextNode(" 游玩（正式版安卓 ")),A(".apk"),x.append(document.createTextNode(" 默认同样禁止明文流量，建议优先使用 ")),A("wss://"),x.append(document.createTextNode("）。"))):(x.append(document.createTextNode("HTTPS 网页端与正式版安卓 ")),A(".apk"),x.append(document.createTextNode(" 联机请填 ")),A("wss://"),x.append(document.createTextNode(" 加密地址（单机模式已完整内置无需联网；Windows 桌面版 ")),A(".exe"),x.append(document.createTextNode(" 可同时直连 ")),A("wss://"),x.append(document.createTextNode(" 公网服与 ")),A("ws://"),x.append(document.createTextNode(" 局域网服）。")))},g=d?`<div id="mpMixedBanner" class="m3-hint-banner${f?" danger":""}"></div>`:"",v=t?i.length>0?i.map(x=>`<div class="m2-cell"><span class="m2-cell-name">🧑‍🍳 ${de(x.nickname)}</span><span class="m2-badge ready">同场景</span></div>`).join(""):'<p style="font-size:12px;color:#755843;">当前场景暂时只有你一人，快叫朋友过来逛主街吧</p>':'<p style="font-size:12px;color:#755843;">连接后可在 3 个场景实时看到好友 3D 形象、头顶昵称与共享原木托盘</p>';n.openModal("🌐 栖霞镇好友联机",`${u}${g}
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
         <input id="mpUrlInput" class="m3-input" type="text" value="${de(r)}" placeholder="wss://play.example.com/ws" />
       </label>
       <div class="m2-grid-2">
         <label class="m3-field">
           <span>进服邀请码（可选）</span>
           <input id="mpInviteInput" class="m3-input" type="text" value="${de(o)}" placeholder="留空表示无口令" />
         </label>
         <label class="m3-field">
           <span>你的昵称</span>
           <input id="mpNickInput" class="m3-input" type="text" maxlength="16" value="${de(c)}" placeholder="阿熙 / 花卷" />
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
     </div>`);const m=document.getElementById("mpUrlInput"),p=document.getElementById("mpMixedBanner"),y=()=>{if(!d||!p||!m)return;const x=Ro(m.value,window.location.protocol,s.shell);h(p,x)};d&&p&&h(p,f),m?.addEventListener("input",y),document.getElementById("mpDisconnectBtn")?.addEventListener("click",()=>{e?.disconnect(),n.showToast("已切回单机模式"),pl(n)}),document.getElementById("mpConnectBtn")?.addEventListener("click",async()=>{if(!e)return;const x=document.getElementById("mpUrlInput").value,w=es(x);if(!w){n.showToast("地址无效：请输入合法的 ws:// 或 wss:// 地址（不能空主机或包含账号密码）");return}if(Ro(w,window.location.protocol,s.shell)){y(),n.showToast("HTTPS 网页端已拦截明文 ws:// 连接，请改填 wss:// 服务器地址或使用本地 HTTP / 桌面版游玩");return}const A=document.getElementById("mpInviteInput").value,b=document.getElementById("mpNickInput").value,_=document.getElementById("mpConnectBtn");_.disabled=!0,_.textContent="连接中...";const M=await e.connect({url:w,invite:A,nickname:b});M.ok?(zw(w),Gw(e.getNickname()),n.clearMpPrefill?.(),n.showToast(`已连上栖霞镇联机服，欢迎「${e.getNickname()}」`),document.getElementById("mpConnectBtn")===_&&n.closeModal()):(n.showToast(`联机失败：${M.error??"请检查地址或邀请码"}`),_.disabled=!1,_.textContent="连接小镇服务器")})}function iu(n,e,t){let i=92,s=!0,a=0,r=performance.now(),o;n.openModal(`🎣 ${t}`,`<p style="font-size:12px;color:#755843;text-align:center;">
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
     </div>`);const l=document.getElementById("fishShrinkRing"),c=document.getElementById("fishGrade"),d=document.getElementById("fishPullBtn"),f=document.getElementById("fishRetryBtn"),u=()=>{s=!1,a&&cancelAnimationFrame(a),a=0};n.onModalCloseCleanup?.(u),n.mp?.isConnected()&&n.mp.request("fish.cast",{spotId:e}).then(v=>{s&&(v.ok?(o=String(v.d.castId??""),r=performance.now()):c&&(c.textContent=String(v.d.error??"暂时无法抛竿")))});const h=v=>{if(s){if(i=O2(Math.max(0,v-r)),l){const m=i*2;l.style.width=`${m}px`,l.style.height=`${m}px`;const p=Math.abs(i-qf);l.style.borderColor=p<7?"#52f078":p<17?"#ffe066":"#ff9f70"}a=requestAnimationFrame(h)}};a=requestAnimationFrame(h);const g=async()=>{if(!s)return;u(),d&&(d.disabled=!0);const v=Math.round(Math.abs(i-qf)*10)/10;let m="";if(n.mp?.isConnected()){const p=await n.mp.request("fish.catch",{spotId:e,castId:o,ringDelta:v});if(p.ok&&p.d.outcome&&typeof p.d.outcome=="object"){const y=p.d.outcome;m=String(y.note??"收竿完成"),n.onM4Refresh?.()}else m=String(p.d.error??"收竿失败，稍后再试")}else{const p=n.getClock(),y=H2(e,v,Date.now(),{season:p.season,hour:p.hour,weather:p.weather});m=y.note,y.ok&&(y.item&&(n.store.save.inventory=As(n.store.save.inventory,y.item)),n.store.recordFishCatch(y.fishId,y.lengthCm),n.store.markDirty(!0))}c&&(c.textContent=m),n.showToast(m),f&&(f.style.display="inline-flex")};d?.addEventListener("click",()=>{g()}),f?.addEventListener("click",()=>{iu(n,e,t)})}function Jw(n,e){if(e==="stall_lu"){Er(n,"npc_lu");return}if(e==="stall_tieshan"){Er(n,"npc_tieshan");return}const t=n.getClock(),i=$2(t),s=i.map(a=>`
      <div class="m2-cell" style="flex-wrap:wrap;gap:6px;">
        <span class="m2-cell-name">
          <strong>${de(a.name)}</strong>
          ${a.isClearance?'<span class="m2-badge clearance">清仓预售</span>':""}
          <span class="m2-badge">${a.unitPrice} 金/份</span>
        </span>
        <div style="display:flex;gap:4px;">
          <button class="paper-btn secondary" data-buy-id="${de(a.itemId)}" data-buy-count="1" style="padding:3px 8px;font-size:11px;">买1</button>
          <button class="paper-btn" data-buy-id="${de(a.itemId)}" data-buy-count="5" style="padding:3px 8px;font-size:11px;">买5</button>
        </div>
      </div>`).join("");n.openModal(t.isTransitionDay?"🌻 春婶杂货档 · 换季清仓预售":"🌻 春婶种子杂货档",`${t.isTransitionDay?`<div class="m3-hint-banner">🍂 今日为换季过渡期（第 ${t.dayOfSeason} 日），已额外上架下季特色作物原料</div>`:""}
     <div class="m2-kpi-strip">
       <div class="m2-kpi">
         <span class="m2-kpi-label">当前金币</span>
         <span class="m2-kpi-val" id="shopCoinVal">🪙 ${n.store.save.coins}</span>
       </div>
       <div class="m2-kpi">
         <span class="m2-kpi-label">今日货架</span>
         <span class="m2-kpi-val">${i.length} 项</span>
       </div>
       <div class="m2-kpi">
         <span class="m2-kpi-label">联机权威校验</span>
         <span class="m2-kpi-val">${n.mp?.isConnected()?"🟢 服务端扣款":"⚪ 本地记账"}</span>
       </div>
     </div>
     <div class="m2-card"><div class="m2-grid-2">${s}</div></div>`),document.querySelectorAll("[data-buy-id]").forEach(a=>{a.addEventListener("click",async()=>{const r=a.dataset.buyId,o=Number(a.dataset.buyCount??1),l=i.find(d=>d.itemId===r);if(!l)return;if(n.mp?.isConnected()){const d=await n.mp.request("shop.buy",{itemId:r,count:o});d.ok?n.showToast(`买到 ${l.name} ×${o}，花费 ${l.unitPrice*o} 金币`):n.showToast(String(d.d.error??"购买失败"))}else{const d=l.unitPrice*o;if(n.store.save.coins<d){n.showToast("金币不够啦，先回去做菜招待客人吧");return}n.store.save.coins-=d,n.store.save.inventory=As(n.store.save.inventory,{itemId:l.itemId,name:l.name,stars:2,count:o,kind:"ingredient"}),n.store.markDirty(!0),n.showToast(`买到 ${l.name} ×${o}，花费 ${d} 金币`)}const c=document.getElementById("shopCoinVal");c&&(c.textContent=`🪙 ${n.store.save.coins}`)})})}function _d(n,e){const t=n.store.getDishes(),i=t.length===0?'<p style="font-size:12px;color:#755843;">背包里暂时没有可寄售的成品菜，先回烘焙馆做一道吧</p>':t.map(({key:s,item:a})=>{const r=Jf(a);return`
            <div class="m2-row">
              <div><strong>${zn(a)}</strong> <span class="m2-badge">×${a.count}</span></div>
              <button class="paper-btn" data-consign-key="${de(s)}">寄售 +${r} 金</button>
            </div>`}).join("");n.openModal(e==="flea_west"?"🛍 左邻跳蚤货架":"🛍 右邻跳蚤货架",`<p style="font-size:12px;color:#755843;margin-bottom:10px;">
       把多余的成品料理摆上邻居货架，过路游客很快就会买走
     </p>
     <div class="m2-card">${i}</div>`),document.querySelectorAll("[data-consign-key]").forEach(s=>{s.addEventListener("click",()=>{const a=s.dataset.consignKey;if(n.mp?.isConnected()){n.mp.request("flea.sell",{stallId:e,stackKey:a}).then(l=>{l.ok?(n.showToast(`寄售「${String(l.d.name??"料理")}」成功，+${l.d.gain} 金币 / +1 口碑`),_d(n,e)):n.showToast(String(l.d.error??"寄售失败"))});return}const r=Kn(n.store.save.inventory,a,1);if(!r.ok||!r.consumed)return;const o=Jf(r.consumed);n.store.save.inventory=r.items,n.store.save.coins+=o,n.store.save.rep+=1,n.store.markDirty(!0),n.showToast(`寄售「${r.consumed.name??"料理"}」成功，+${o} 金币 / +1 口碑`),_d(n,e)})})}function vd(n){const e=n.store.getDishes().filter(i=>i.item.stars>=3),t=e.length===0?'<p style="font-size:12px;color:#755843;">陆子昂只收 3★ 及以上的精致料理，回去备好菜再试试</p>':e.map(({key:i,item:s})=>{const a=jf(s);return`
            <div class="m2-row">
              <div><strong>${zn(s)}</strong> <span class="m2-badge">×${s.count}</span></div>
              <button class="paper-btn" data-bounty-key="${de(i)}">交悬赏 +${a} 金</button>
            </div>`}).join("");n.openModal("🚚 陆子昂 · 食神悬赏餐车",`<div class="portrait-row" style="margin-bottom:10px;">
       <div class="portrait-box">🧑‍🍳</div>
       <div>
         <p><strong>今日悬赏：</strong>任意 3★ 或 4★ 成品热菜</p>
         <p style="font-size:12px;color:#755843;">悬赏赏金丰厚，还能快速提升小镇口碑</p>
       </div>
     </div>
     <div class="m2-card">${t}</div>`),document.querySelectorAll("[data-bounty-key]").forEach(i=>{i.addEventListener("click",()=>{const s=i.dataset.bountyKey;if(n.mp?.isConnected()){n.mp.request("gourmet.deliver",{stackKey:s}).then(o=>{o.ok?(n.showToast(`食神陆子昂赞不绝口！+${o.d.gain} 金币 / +3 口碑`),vd(n)):n.showToast(String(o.d.error??"交付悬赏失败"))});return}const a=Kn(n.store.save.inventory,s,1);if(!a.ok||!a.consumed)return;const r=jf(a.consumed);n.store.save.inventory=a.items,n.store.save.coins+=r,n.store.save.rep+=3,n.store.markDirty(!0),n.showToast(`食神陆子昂赞不绝口！+${r} 金币 / +3 口碑`),vd(n)})})}function cm(n){const e=()=>{const t=n.getClock(),i=n.store.save.m4,a=["spring","summer","autumn","winter"].map(r=>{const o=hn.altarSeasons[r],l=i.offeredAltars.includes(r),c=r===t.season,d=o.acceptedItemIds.map(h=>ti(h)?.name??h).join(" / "),f=n.store.save.inventory.filter(h=>(h.kind==="ingredient"||h.kind==="fish")&&h.count>0&&o.acceptedItemIds.includes(h.itemId)&&h.stars>=o.minStars),u=!l&&c&&f.length>0?`<div class="chip-grid" style="margin-top:6px;">
                 ${f.map(h=>`<button class="paper-btn mint" data-altar-season="${r}" data-altar-key="${de(Xt(h))}" type="button">供奉 ${zn(h)}</button>`).join("")}
               </div>`:!l&&c?`<div style="font-size:11px;color:#8b6c4e;margin-top:4px;">背包里暂无 ${o.minStars}★+ 可供奉的当季物产</div>`:"";return`
          <div class="altar-card ${l?"done":""} ${c?"current":""}">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;">
              <strong>${nu[r]} · ${de(o.title)}</strong>
              <span class="m2-badge ${l?"ready":c?"cooking":""}">${l?"✅ 已供奉":c?"当季":"未到季"}</span>
            </div>
            <div style="font-size:11.5px;color:#755843;margin-top:2px;">收 ${o.minStars}★+：${de(d)}</div>
            <div style="font-size:11px;color:#2f695e;margin-top:2px;">回礼：金币 +${o.rewardCoins} · 口碑 +${o.rewardRep} · 热度 +${o.rewardHeat}</div>
            ${u}
          </div>`}).join("");n.openModal("🧺 四季丰收花篮祭坛",`<p style="font-size:12.5px;line-height:1.5;margin-bottom:8px;">
         林间石台供奉着四季花篮，献上当季好物可永久抬升小镇旅游热度并获得丰厚回礼（已供奉 ${i.offeredAltars.length}/4 季）
       </p>
       <div class="altar-grid">${a}</div>
       <div style="display:flex;justify-content:flex-end;margin-top:10px;">
         <button id="altarBlessBtn" class="paper-btn" type="button">祈愿丰收祝福（补满饱腹口渴）</button>
       </div>`),document.querySelectorAll("[data-altar-key]").forEach(r=>{r.addEventListener("click",()=>{const o=r.dataset.altarSeason,l=r.dataset.altarKey;if(n.mp?.isConnected()){n.mp.request("altar.offer",{season:o,stackKey:l}).then(d=>{d.ok?(n.showToast(String(d.d.note??"供奉成功！小镇热度永久上升")),n.onM4Refresh?.(),e()):n.showToast(String(d.d.error??"供奉失败"))});return}const c=n.store.offerAltar(o,l);if(c.ok){const d=hn.altarSeasons[o];n.showToast(`供奉「${c.offered?.name??"物产"}」成功！金币 +${d.rewardCoins}，口碑 +${d.rewardRep}，热度 +${c.rewardHeat??0}`),n.onM4Refresh?.(),e()}else n.showToast(c.error??"供奉失败")})}),document.getElementById("altarBlessBtn")?.addEventListener("click",()=>{n.store.save.vitals.hunger=100,n.store.save.vitals.thirst=100,n.store.markDirty(!0),n.showToast("暖风拂过丰收花篮，饱腹与口渴都回满啦"),n.closeModal()})};e()}function Er(n,e,t){const i=Pi.get(e);if(!i){n.showToast("找不到这位镇民");return}let s=t?.lastLine??"",a=t?.activeTheater??null;const r=t?.canInteract!==!1,o=()=>{const l=n.getClock(),c=n.store.save.m4,d=Math.floor(c.npcAffinity[e]??0),f=hr(c,e),u=Math.min(100,Math.round(d/1e3*100)),h=Zi(e,l),g=fl(e,l),v=c.talkedDayByNpc[e]===l.gameDay,m=c.giftedDayByNpc[e]===l.gameDay,p="❤️".repeat(f)+"🤍".repeat(Math.max(0,10-f)),y=n.store.save.inventory.filter(C=>(C.kind==="dish"||C.kind==="ingredient"||C.kind==="drink"||C.kind==="fish")&&C.count>0),x=g?ji[g.zoneId].name:"镇中",w=r?"":`<div class="m3-hint-banner" style="margin-top:8px;">📍 请先前往「${de(x)}」找到${de(i.name)}再唠家常或送礼（已解锁的好感小剧场仍可随时回顾领奖）</div>`,A=r?m?`<p style="font-size:12px;color:#755843;">今天已经送过礼物啦，明天再来找${de(i.name)}吧</p>`:y.length===0?'<p style="font-size:12px;color:#755843;">背包里暂无可赠送的料理、食材或鱼获</p>':`<div class="chip-grid">${y.slice(0,18).map(C=>{const R=Xt(C);return`<button class="paper-btn secondary" data-npc-gift="${de(R)}" type="button">🎁 ${zn(C)}</button>`}).join("")}</div>`:`<p style="font-size:12px;color:#755843;">不在${de(i.name)}身边，走近后再送礼物吧</p>`,b=i.theaters.map(C=>{const R=`${e}:${C.hearts}`,L=c.claimedTheaters.includes(R),U=d>=C.hearts*100,P=C.rewardItem?` + ${ti(C.rewardItem.itemId)?.name??C.rewardItem.itemId} ×${C.rewardItem.count}`:"";return`
          <div class="m2-cell npc-theater-card ${L?"claimed":U?"unlocked":""}">
            <div style="min-width:0;">
              <div><strong>${C.hearts}心 · ${de(C.title)}</strong></div>
              <div style="font-size:11px;color:#755843;">回礼：${C.rewardCoins}金 / ${C.rewardRep}口碑${de(P)}</div>
            </div>
            ${L?'<span class="m2-badge ready">已领</span>':U?`<button class="paper-btn mint" data-npc-theater="${C.hearts}" type="button" style="flex-shrink:0;">🎬 看剧场并领回礼</button>`:`<span class="m2-badge">🔒 ${C.hearts}心解锁</span>`}
          </div>`}).join(""),_=a?`<div class="npc-bubble theater">
           <div style="font-weight:800;margin-bottom:4px;">🎬 ${de(a.title)}</div>
           ${a.lines.map(C=>`<p style="margin-top:3px;">${de(C)}</p>`).join("")}
           <div style="margin-top:6px;font-size:11.5px;color:#2f695e;">✨ 羁绊效果：${de(a.perkLabel)}</div>
         </div>`:"",M=s?`<div class="npc-bubble">${de(s)}</div>`:"";n.openModal(`${de(i.avatarEmoji)} ${de(i.name)} · ${de(i.role)}`,`<div class="npc-header-card ${h?"is-birthday":""}">
         <div class="portrait-box">${de(i.avatarEmoji)}</div>
         <div style="min-width:0;flex:1;">
           <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
             <strong>${de(i.name)}</strong>
             <span class="m2-badge">${de(i.role)}</span>
             ${h?'<span class="m2-badge bday">🎂 今日生日 · 好感加成</span>':`<span class="m2-badge">生日：${nu[i.birthday.season]} ${i.birthday.day} 日</span>`}
           </div>
           <div style="font-size:12px;color:#755843;margin-top:3px;">当前行程：${de(g?`${ji[g.zoneId].name} · ${g.activity}`:"小镇歇息中")}</div>
           <div class="npc-hearts" title="好感 ${d} / 1000">${p} <span>${f}/10 (${d})</span></div>
           <div class="m2-progress"><i style="width:${u}%"></i></div>
         </div>
       </div>
       ${w}
       ${M}
       ${_}
       <div style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap;align-items:center;">
         <button id="npcTalkBtn" class="paper-btn mint" type="button" ${r?"":"disabled"}>💬 ${v?"再聊两句":"唠家常（每日涨好感）"}</button>
         <span style="font-size:11.5px;color:#755843;">${r?v?"今日唠家常好感已领":"每日首次聊天涨好感":`请前往「${de(x)}」`}</span>
       </div>
       <div class="m2-section">
         <div class="m2-section-title">🎁 送礼物（精确消耗所选物品 1 份）</div>
         <div class="m2-card">${A}</div>
       </div>
       <div class="m2-section">
         <div class="m2-section-title">🎬 好感小剧场（2 / 4 / 6 / 8 / 10 心）</div>
         <div class="npc-theater-list">${b}</div>
       </div>`),document.getElementById("npcTalkBtn")?.addEventListener("click",()=>{if(!r)return;if(n.mp?.isConnected()){n.mp.request("npc.talk",{npcId:e}).then(R=>{if(!R.ok){n.showToast(String(R.d.error??"对话失败"));return}s=String(R.d.line??R.d.text??`${i.name}朝你笑了笑`);const L=Number(R.d.delta??0);n.showToast(L>0?`和${i.name}聊得很开心，好感 +${L}`:`和${i.name}又唠了两句`),n.onM4Refresh?.(),o()});return}const C=n.store.talkNpc(e,l);C.ok?(s=C.line,n.showToast(C.delta>0?`和${i.name}聊得很开心，好感 +${C.delta}`:`和${i.name}又唠了两句`),n.onM4Refresh?.(),o()):n.showToast(C.error??"对话失败")}),document.querySelectorAll("[data-npc-gift]").forEach(C=>{C.addEventListener("click",()=>{if(!r)return;const R=C.dataset.npcGift;if(n.mp?.isConnected()){n.mp.request("npc.gift",{npcId:e,stackKey:R}).then(U=>{if(!U.ok){n.showToast(String(U.d.error??"送礼失败"));return}s=String(U.d.line??U.d.text??"谢谢你的心意");const P=Number(U.d.delta??0);n.showToast(`送礼完成！好感 ${P>=0?`+${P}`:P}`),n.onM4Refresh?.(),o()});return}const L=n.store.giftNpc(e,R,l);L.ok?(s=L.line,n.showToast(`送礼完成！好感 ${L.delta>=0?`+${L.delta}`:L.delta}`),n.onM4Refresh?.(),o()):n.showToast(L.error??"送礼失败")})}),document.querySelectorAll("[data-npc-theater]").forEach(C=>{C.addEventListener("click",()=>{const R=Number(C.dataset.npcTheater);if(n.mp?.isConnected()){n.mp.request("npc.theater",{npcId:e,heartsTier:R}).then(U=>{if(!U.ok){n.showToast(String(U.d.error??"领取剧场失败"));return}const P=i.theaters.find(N=>N.hearts===R)??null;a=U.d.theater??P,n.showToast(`已观看「${a?.title??"好感小剧场"}」并领走回礼！`),n.onM4Refresh?.(),o()});return}const L=n.store.claimTheater(e,R);L.ok&&L.theater?(a=L.theater,n.showToast(`已观看「${L.theater.title}」并领走回礼！`),n.onM4Refresh?.(),o()):n.showToast(L.error??"领取剧场失败")})})};o()}function dm(n){const e=()=>{const t=n.getClock(),i=n.getWorldSeed?.()??ns,s=n.store.save.m4,a=Qd(t.gameDay,t.season,i),r=a.map(o=>{const l=`${t.gameDay}:${o.id}`,c=s.completedQuests.includes(l),d=n.store.save.inventory.find(u=>{if(u.count<o.count||u.stars<o.minStars)return!1;const h=o.targetKind==="dish"?u.kind==="dish":u.kind==="ingredient"||u.kind==="fish",g=u.itemId===o.targetItemId||u.variantOf===o.targetItemId;return h&&g}),f=c?'<span class="m2-badge ready">已盖章完成</span>':d?`<button class="paper-btn mint" data-board-quest="${de(o.id)}" data-board-key="${de(Xt(d))}" type="button">交付 ${zn(d)}</button>`:`<button class="paper-btn secondary" disabled type="button">背包尚缺 ${o.minStars}★+ ${de(o.targetName)}</button>`;return`
          <div class="board-note ${c?"done":""}">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
              <strong>📌 ${de(o.title)}</strong>
              <span class="m2-badge">委托人：${de(o.requesterName)}</span>
            </div>
            <div style="font-size:12px;color:#755843;margin-top:4px;">${de(o.desc)}</div>
            <div style="font-size:11.5px;color:#2f695e;margin-top:4px;">奖励：🪙 ${o.rewardCoins} · ★ 口碑 +${o.rewardRep} · ❤️ 好感 +${o.rewardAffinity}</div>
            <div style="margin-top:6px;display:flex;justify-content:flex-end;">${f}</div>
          </div>`}).join("");n.openModal(`📌 栖霞镇社区告示板（${t.seasonZh}·第 ${t.dayOfSeason} 日）`,`<div class="m2-kpi-strip" style="margin-bottom:8px;">
         <div class="m2-kpi">
           <span class="m2-kpi-label">今日完成</span>
           <span class="m2-kpi-val">${a.filter(o=>s.completedQuests.includes(`${t.gameDay}:${o.id}`)).length} / 3</span>
         </div>
         <div class="m2-kpi">
           <span class="m2-kpi-label">累计委托</span>
           <span class="m2-kpi-val">${s.totalBoardCompleted} 单</span>
         </div>
         <div class="m2-kpi">
           <span class="m2-kpi-label">镇上动向</span>
           <span class="m2-kpi-val">${de(t.townEvent??"日常委托")}</span>
         </div>
       </div>
       <div style="display:grid;gap:8px;">${r}</div>`),document.querySelectorAll("[data-board-quest]").forEach(o=>{o.addEventListener("click",()=>{const l=o.dataset.boardQuest,c=o.dataset.boardKey;if(n.mp?.isConnected()){n.mp.request("board.deliver",{questId:l,stackKey:c}).then(f=>{f.ok?(n.showToast(String(f.d.note??"委托交付成功！奖励已到账")),n.onM4Refresh?.(),e()):n.showToast(String(f.d.error??"交付委托失败"))});return}const d=n.store.deliverQuest(l,c,t,i);d.ok&&d.quest?(n.showToast(`交付「${d.quest.title}」成功！金币 +${d.quest.rewardCoins}，口碑 +${d.quest.rewardRep}，好感 +${d.affinityDelta??0}`),n.onM4Refresh?.(),e()):n.showToast(d.error??"交付委托失败")})})};e()}function um(n){const e=()=>{const t=n.store.save.m4,i=n.getTownShowcase(),s=t.donatedItems.length,a=hn.museumMilestones.find(u=>s<u.count),r=a?Math.min(100,Math.round(s/a.count*100)):100,o=n.store.save.inventory.filter(u=>u.count>0&&Zp(u,t.donatedItems).ok),l=o.length===0?'<p style="font-size:12px;color:#755843;">背包里暂无符合馆藏标准的新品（需：少见/稀有/传说鱼获，或 4★ 食材，或非商店/非开局赠送的 3★+ 特产）</p>':`<div class="chip-grid">${o.map(u=>`<button class="paper-btn mint" data-museum-donate="${de(Xt(u))}" type="button">捐赠 ${zn(u)}</button>`).join("")}</div>`,c=Object.values(i),d=c.length===0?'<p style="font-size:12px;color:#755843;">展台还没有挂牌藏品，快捐出第一件珍品吧</p>':`<div class="m2-grid-2">${c.map(u=>{const h=u.itemName??u.name??ti(u.itemId)?.name??ul.get(u.itemId)?.name??u.itemId,g=u.donorName??u.donor??u.nickname??"热心镇民";return`
                <div class="m2-cell">
                  <span class="m2-cell-name">${typeof u.stars=="number"&&u.stars>0?"★".repeat(Math.min(4,u.stars))+" ":""}${de(h)}</span>
                  <span class="m2-badge ready">捐：${de(g)}</span>
                </div>`}).join("")}</div>`,f=hn.museumMilestones.map(u=>{const h=t.claimedMuseumMilestones.includes(u.count);return`<span class="m2-badge ${h?"ready":""}">${h?"✅":"⬜"} ${de(u.label)} (+${u.rewardHeat}热度)</span>`}).join("");n.openModal("🏛 白爷爷 · 栖霞农渔展览馆",`<div class="m2-kpi-strip">
         <div class="m2-kpi">
           <span class="m2-kpi-label">我的馆藏</span>
           <span class="m2-kpi-val">${s} 件</span>
         </div>
         <div class="m2-kpi">
           <span class="m2-kpi-label">下一里程碑</span>
           <span class="m2-kpi-val">${a?`${s} / ${a.count}`:"全达成"}</span>
         </div>
         <div class="m2-kpi">
           <span class="m2-kpi-label">展台荣誉</span>
           <span class="m2-kpi-val">${c.length} 件挂牌</span>
         </div>
       </div>
       <div class="m2-progress" style="margin:8px 0;"><i style="width:${r}%"></i></div>
       <div class="chip-grid" style="margin-bottom:8px;">${f}</div>
       <div class="m2-section">
         <div class="m2-section-title">📦 可捐赠珍品（每件首捐 +25 金 / +8 口碑）</div>
         <div class="m2-card">${l}</div>
       </div>
       <div class="m2-section">
         <div class="m2-section-title">🏆 展览馆展台荣誉榜</div>
         <div class="m2-card">${d}</div>
       </div>`),document.querySelectorAll("[data-museum-donate]").forEach(u=>{u.addEventListener("click",()=>{const h=u.dataset.museumDonate;if(n.mp?.isConnected()){n.mp.request("museum.donate",{stackKey:h}).then(v=>{v.ok?(n.showToast(String(v.d.note??"捐赠成功！已刻名挂上展览馆展台")),n.onM4Refresh?.(),e()):n.showToast(String(v.d.error??"捐赠失败"))});return}const g=n.store.donateMuseum(h);if(g.ok){const v=g.triggeredMilestones.length>0?`，触发里程碑「${g.triggeredMilestones.map(m=>m.label).join("、")}」！`:"";n.showToast(`成功捐赠「${g.donatedItem?.name??"珍品"}」${v}`),n.onM4Refresh?.(),e()}else n.showToast(g.error??"捐赠失败")})})};e()}function fm(n){let e=null;const t=()=>{e&&(e(),e=null)};n.onModalCloseCleanup?.(t);const i=a=>{const r=ba.find(y=>y.id===a);if(!r)return;let o=ad,l=!0,c=0,d=performance.now(),f;n.openModal(`🌌 寻味 · ${r.name}`,`<p style="font-size:12px;color:#5c4575;text-align:center;">
         🌿 ${de(r.area)} · 手法：<strong>${de(r.captureMethod)}</strong>（差值 &lt;9 完美 4★，&lt;18 成功 3★）
       </p>
       <div class="fish-arena shiye-arena">
         <div class="fish-target-ring"></div>
         <div id="shiyeShrinkRing" class="fish-shrink-ring"></div>
         <div class="fish-bobber">✨</div>
       </div>
       <div id="shiyeGrade" class="fish-grade">香雾轻轻涌动，卡准光圈按一下...</div>
       <div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap;">
         <button id="shiyeGrabBtn" class="paper-btn mint" type="button">✨ 捕获时机 (Space)</button>
         <button id="shiyeBackBtn" class="paper-btn secondary" type="button">返回列表</button>
       </div>`);const u=document.getElementById("shiyeShrinkRing"),h=document.getElementById("shiyeGrade"),g=document.getElementById("shiyeGrabBtn"),v=document.getElementById("shiyeBackBtn"),m=()=>{l=!1,c&&cancelAnimationFrame(c),c=0};e=m,n.onModalCloseCleanup?.(m),n.mp?.isConnected()&&n.mp.request("shiye.start",{targetId:a}).then(y=>{l&&(y.ok?(f=typeof y.d.captureId=="string"?y.d.captureId:void 0,d=performance.now()):h&&(h.textContent=String(y.d.error??"暂时无法进入秘境")))});const p=y=>{if(l){if(o=a2(Math.max(0,y-d),r.difficulty),u){const x=o*2;u.style.width=`${x}px`,u.style.height=`${x}px`;const w=Math.abs(o-Bf);u.style.borderColor=w<9?"#82f5b0":w<18?"#ffe28a":"#d6a4ff"}c=requestAnimationFrame(p)}};c=requestAnimationFrame(p),g?.addEventListener("click",()=>{if(!l)return;m(),g.disabled=!0;const y=Math.round(Math.abs(o-Bf)*10)/10;if(n.mp?.isConnected()){n.mp.request("shiye.capture",{targetId:a,captureId:f,ringDelta:y}).then(w=>{const A=w.d.outcome,b=String(A?.note??w.d.error??"寻味结束");h&&(h.textContent=b),n.showToast(b),n.onM4Refresh?.()});return}const x=r2(a,y,n.store.save.rep,Date.now());x.ok&&x.item&&(n.store.save.inventory=As(n.store.save.inventory,x.item),n.store.recordShiyeCapture(a),n.store.markDirty(!0)),h&&(h.textContent=x.note),n.showToast(x.note),n.onM4Refresh?.()}),v?.addEventListener("click",()=>{m(),s()})},s=()=>{const a=n.store.save.rep,r=n.store.save.m4.discoveredShiye,o=ba.map(l=>{const c=a>=l.minRep,d=r.includes(l.id);return`
        <div class="m2-cell shiye-target-cell ${c?"":"locked"}">
          <div style="min-width:0;">
            <div><strong>${c?d?"🌿":"✨":"🔒"} ${de(l.name)}</strong></div>
            <div style="font-size:11px;color:#755843;">${l.stage}区 · ${de(l.area)} · ${de(l.captureMethod)}</div>
          </div>
          ${c?`<button class="paper-btn mint" data-shiye-id="${de(l.id)}" type="button" style="flex-shrink:0;">去寻味</button>`:`<span class="m2-badge">需口碑 ${l.minRep}</span>`}
        </div>`}).join("");n.openModal("🌌 食野香雾秘境（1–3 区）",`<div class="m3-hint-banner" style="background:#f3ecff;border-color:#b89ce6;color:#4a2f72;">
         🌿 100% 可选寻味支线：不进秘境也能满级！已收录 ${r.length} / ${ba.length} 种奇趣食材（当前口碑 ${a}）
       </div>
       <div class="m2-grid-2">${o}</div>`),document.querySelectorAll("[data-shiye-id]").forEach(l=>{l.addEventListener("click",()=>{i(l.dataset.shiyeId)})})};s()}function su(n,e){const{platform:t}=e,i=e.canInstallPwa(),s=!t.isMobileOS,a=e.isPointerLocked();n.openModal("📱 三端畅玩与全屏设置",`<div class="m2-kpi-strip">
       <div class="m2-kpi">
         <span class="m2-kpi-label">当前运行端</span>
         <span class="m2-kpi-val">${de(t.shellLabel)}</span>
       </div>
       <div class="m2-kpi">
         <span class="m2-kpi-label">操作系统</span>
         <span class="m2-kpi-val">${de(t.osLabel)}</span>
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
     </div>`),document.getElementById("platFullscreenBtn")?.addEventListener("click",()=>{e.toggleFullscreen()}),document.getElementById("platPointerLockBtn")?.addEventListener("click",()=>{e.togglePointerLock()}),document.getElementById("platInstallBtn")?.addEventListener("click",async()=>{const r=await e.installPwa();r==="accepted"?n.showToast("已开始安装「农夫乐事」到主屏幕/桌面"):r==="dismissed"?n.showToast("已取消安装，随时可以在这里再点"):n.showToast("当前环境暂不可触发自动安装，请使用浏览器菜单添加到主屏幕"),su(n,e)})}const sc="nongfu_leshi_save_v2",jw=1440/(Fp*60);class Qw{constructor(e){this.map=e;const t=Xf(e.crops);let i=null;try{i=window.localStorage.getItem(sc)}catch{i=null}this.save=D2(i,t),this.applySaveToMap(),this.tables=this.createDefaultTables(),this.syncTableProps()}save;tables;townShowcase={};orderSeq=0;saveTimer=0;dirty=!1;onlineMode=!1;offlineBackup=null;offlineTablesBackup=null;elapsedMinAcc=0;plotGrowReadyAt=new Map;createDefaultTables(){const e=this.getClock(),t=Ji(this.save.m4,this.save.rep,e);return{table_1:{tableId:"table_1",state:"order",order:Zf("table_1",0,1,{clock:e,heatTier:t.tier}),spawnCooldownSec:0},table_2:{tableId:"table_2",state:"dirty",order:null,spawnCooldownSec:0}}}getClock(){return zp(this.save.m4.elapsedGameMinutes,ns)}isOnlineMode(){return this.onlineMode}enterOnlineMode(){this.onlineMode||(this.flushSave(),this.offlineBackup=JSON.parse(JSON.stringify(this.save)),this.offlineTablesBackup=JSON.parse(JSON.stringify(this.tables)),this.townShowcase={},this.onlineMode=!0,this.dirty=!1)}exitOnlineMode(){this.onlineMode&&(this.onlineMode=!1,this.townShowcase={},this.offlineBackup&&(this.save=this.offlineBackup,this.offlineBackup=null,this.applySaveToMap()),this.offlineTablesBackup?(this.tables=this.offlineTablesBackup,this.offlineTablesBackup=null):this.tables=this.createDefaultTables(),this.syncTableProps(),this.dirty=!1)}applySaveToMap(){for(const e of this.save.crops){const t=this.map.crops.find(s=>s.x===e.x&&s.y===e.y);t&&(t.crop=e.crop,t.stage=e.stage,t.watered=e.watered);const i=this.map.props.find(s=>s.id===`plot_${e.x}_${e.y}`);i&&(i.label=e.stage===2?`收${e.crop==="tomato"?"番茄":"土豆"}`:e.watered?"生长中":e.crop?"浇水":"待播种")}for(const e of this.map.props)e.kind==="tray"&&e.trayInfo&&typeof this.save.trays[e.id]=="number"&&(e.trayInfo.count=Math.max(0,Math.min(e.trayInfo.capacity,this.save.trays[e.id])))}syncTableProps(){for(const e of["table_1","table_2"]){const t=this.map.props.find(s=>s.id===e),i=this.tables[e];!t||!i||(i.state==="order"&&i.order?(t.kind="table_order",t.label=`${e==="table_1"?"1":"2"}号桌 · 等${i.order.recipeName}`):i.state==="dirty"?(t.kind="table_dirty",t.label=`${e==="table_1"?"1":"2"}号桌（待收脏盘）`):(t.kind="table_empty",t.label=`${e==="table_1"?"1":"2"}号桌（空座）`))}}markDirty(e=!1){this.onlineMode||(this.dirty=!0,e&&this.flushSave())}flushSave(){if(!(this.onlineMode||!this.dirty)){this.save.crops=this.map.crops.map(e=>({...e}));for(const e of this.map.props)e.kind==="tray"&&e.trayInfo&&(this.save.trays[e.id]=e.trayInfo.count);try{window.localStorage.setItem(sc,N2(this.save))}catch{}this.dirty=!1,this.saveTimer=0}}resetSave(){try{window.localStorage.removeItem(sc)}catch{}const e=this.map.crops.map((t,i)=>({x:t.x,y:t.y,crop:i%2===0?"tomato":"potato",stage:t.y===15?2:1,watered:t.x<=10}));this.save=Xf(e),this.townShowcase={},this.elapsedMinAcc=0,this.plotGrowReadyAt.clear(),this.applySaveToMap(),this.tables=this.createDefaultTables(),this.syncTableProps(),this.markDirty(!0)}tick(e,t){if(!this.onlineMode&&e>0&&(this.elapsedMinAcc+=e*jw,this.elapsedMinAcc>=1)){const c=Math.floor(this.elapsedMinAcc);this.elapsedMinAcc-=c,this.save.m4.elapsedGameMinutes+=c,this.dirty=!0}const i=this.getClock(),s=[],a=[];if(!this.onlineMode&&Z2(i,this.save.m4.lastWeatherWateredDay)){this.save.m4.lastWeatherWateredDay=i.gameDay;for(const c of this.map.crops)if(c.crop&&c.stage<2&&!c.watered){c.watered=!0,this.plotGrowReadyAt.set(`plot_${c.x}_${c.y}`,t+8e3);const d=this.map.props.find(f=>f.id===`plot_${c.x}_${c.y}`);d&&(d.label="生长中"),s.push({x:c.x,y:c.y})}this.markDirty(!0)}if(!this.onlineMode&&this.plotGrowReadyAt.size>0)for(const[c,d]of Array.from(this.plotGrowReadyAt.entries())){if(t<d)continue;this.plotGrowReadyAt.delete(c);const f=this.map.crops.find(u=>`plot_${u.x}_${u.y}`===c);if(f&&f.crop&&f.stage<2&&f.watered){f.stage=2;const u=this.map.props.find(h=>h.id===c);u&&(u.label=`收${f.crop==="tomato"?"番茄":"土豆"}`),a.push({x:f.x,y:f.y}),this.markDirty(!0)}}const r=A2(this.save.stoves,t);r.newlyReady.length>0&&(this.save.stoves=r.stoves,this.markDirty(!0)),this.save.vitals=I2(this.save.vitals,e);let o;if(this.save.shopOpen){const c=Ji(this.save.m4,this.save.rep,i);for(const d of["table_1","table_2"]){const f=this.tables[d];f.state==="empty"&&(f.spawnCooldownSec-=e,f.spawnCooldownSec<=0&&(this.orderSeq+=1,f.state="order",f.order=Zf(d,this.orderSeq,this.save.rep>=30?2:1,{clock:i,heatTier:c.tier}),o=`${d==="table_1"?"1":"2"}号桌来了新客人「${f.order.guestName}」，点单「${f.order.recipeName}」`,this.syncTableProps()))}}this.saveTimer+=e,this.saveTimer>=3&&this.flushSave();let l;return!this.save.journal.rewardClaimed&&Kp(this.save.journal)&&(this.save.journal.rewardClaimed=!0,this.save.coins+=50,this.save.rep+=8,l="🎉 阶段 1 手账「荒铺一口锅」完成！奖励金币 +50、口碑 +8",this.markDirty(!0)),{newlyReady:r.newlyReady,newOrderTable:o,stage1RewardMsg:l,autoWateredPlots:s.length>0?s:void 0,maturedPlots:a.length>0?a:void 0}}getStoveLabelSuffix(e,t){const i=this.save.stoves[e];return!i||i.status==="idle"?"":i.status==="ready"?" · 已保温可取":` · ${Math.max(1,Math.ceil(((i.finishAtMs??t)-t)/1e3))}s`}runPrep(e,t,i){const s=E2(this.save.inventory,e,t,i);return s.ok&&(this.save.inventory=s.items,this.save.journal.preppedCount+=1,this.markDirty(!0)),s}startCook(e,t,i,s,a){const r=T2(this.save.stoves,this.save.inventory,{stationId:e,ingredientKeys:t,baseKey:i,garnishKey:s},a);return r.ok&&(this.save.stoves=r.stoves,this.save.inventory=r.items,r.result?.recipeId&&!this.save.discoveredRecipes.includes(r.result.recipeId)&&this.save.discoveredRecipes.push(r.result.recipeId),this.markDirty(!0)),r}claimStove(e){const t=this.save.stoves[e],i=R2(this.save.stoves,this.save.inventory,e);return i.ok&&i.dish&&(this.save.stoves=i.stoves,this.save.inventory=i.items,this.save.journal.cookedCount+=1,this.markDirty(!0)),{...i,resultMeta:t?.result}}saveMemory(e){return this.save.memories=C2(this.save.memories,e),this.markDirty(!0),this.save.memories}cookFromMemory(e,t){const i=P2(this.save.inventory,e);return!i.ok||!i.req?{ok:!1,error:`背包缺少：${i.missing.join("、")}`}:this.startCook(i.req.stationId,i.req.ingredientKeys,i.req.baseKey,i.req.garnishKey,t)}eatItemByKey(e){const t=Kn(this.save.inventory,e,1);return!t.ok||!t.consumed?{ok:!1}:(this.save.inventory=t.items,this.save.vitals=Yp(this.save.vitals,t.consumed),this.markDirty(!0),{ok:!0,name:t.consumed.name??t.consumed.itemId})}serveDish(e,t,i,s){const a=this.tables[e];if(!a||a.state!=="order"||!a.order)return{ok:!1,error:"这张桌目前没有等菜的客人"};const r=Kn(this.save.inventory,t,1);if(!r.ok||!r.consumed||r.consumed.kind!=="dish")return{ok:!1,error:"手里/背包里没有可上的成品菜"};const o=s?.clock??this.getClock();s?.heatTier??Ji(this.save.m4,this.save.rep,o).tier;const l=L2(a.order,r.consumed,i,{clock:o}),c=Qx(this.save.m4,a.order,r.consumed,o);return this.save.m4=c.m4,this.save.inventory=r.items,this.save.coins+=l.earnedCoins,this.save.rep+=l.repGain,this.save.journal.servedCount+=1,a.state="dirty",a.order=null,this.syncTableProps(),this.markDirty(!0),{ok:!0,...l,dishName:r.consumed.name??r.consumed.itemId,affinityDelta:c.affinityDelta}}clearDirtyTable(e){const t=this.tables[e];return!t||t.state!=="dirty"?!1:(t.state="empty",t.order=null,t.spawnCooldownSec=8,this.syncTableProps(),this.markDirty(!0),!0)}washDishes(){return this.save.coins+=6,this.markDirty(!0),6}interactPlot(e,t=Date.now()){const i=this.map.crops.find(a=>`plot_${a.x}_${a.y}`===e);if(!i)return{ok:!1,msg:"找不到这块地",newLabel:"菜地"};if(i.stage===2){const a=i.crop==="potato"?"veg_01":"veg_02",r=Yn.get(a),o=i.watered?3:2;return this.save.inventory=As(this.save.inventory,{itemId:a,name:r?.name??a,stars:o,count:2,kind:"ingredient"}),this.save.journal.harvestedCount+=2,this.plotGrowReadyAt.delete(e),i.stage=0,i.crop=null,i.watered=!1,this.markDirty(!0),{ok:!0,msg:`收到了 2 颗 ${"★".repeat(o)} ${r?.name??a}，已放进随身背包`,newLabel:"待播种"}}if(!i.crop)return i.crop=i.x%2===0?"tomato":"potato",i.stage=1,i.watered=!1,this.plotGrowReadyAt.delete(e),this.markDirty(!0),{ok:!0,msg:`种下了${i.crop==="tomato"?"西红柿":"土豆"}，记得浇水`,newLabel:"浇水"};if(!i.watered){const a=this.getClock();return i.watered=!0,a.weather==="rain"||a.weather==="storm"?(this.plotGrowReadyAt.set(e,t+8e3),this.markDirty(!0),{ok:!0,msg:`雨天润土啦！${i.crop==="tomato"?"西红柿":"土豆"}预计 8 秒后成熟`,newLabel:"生长中"}):(i.stage=2,this.plotGrowReadyAt.delete(e),this.markDirty(!0),{ok:!0,msg:`已浇水！${i.crop==="tomato"?"西红柿":"土豆"}饱满成熟了`,newLabel:`收${i.crop==="tomato"?"番茄":"土豆"}`})}const s=this.plotGrowReadyAt.get(e);return s&&t<s?{ok:!0,msg:`作物正在舒展生长，大约还要 ${Math.max(1,Math.ceil((s-t)/1e3))} 秒`,newLabel:"生长中"}:(i.stage=2,this.plotGrowReadyAt.delete(e),this.markDirty(!0),{ok:!0,msg:"作物已经熟透等收啦",newLabel:`收${i.crop==="tomato"?"番茄":"土豆"}`})}getDishes(){return this.save.inventory.filter(e=>e.kind==="dish").map(e=>({key:Xt(e),item:e}))}getIngredients(){return this.save.inventory.filter(e=>e.kind==="ingredient").map(e=>({key:Xt(e),item:e}))}getCollectibles(){return this.save.inventory.filter(e=>e.kind==="fish"||e.kind==="gift").map(e=>({key:Xt(e),item:e}))}talkNpc(e,t=this.getClock()){const i=Yx(this.save.m4,e,t);return i.ok&&(this.save.m4=i.m4,this.markDirty(!0)),i}giftNpc(e,t,i=this.getClock()){const s=Jx(this.save.m4,this.save.inventory,e,t,i);return s.ok&&(this.save.m4=s.m4,this.save.inventory=s.items,this.markDirty(!0)),s}claimTheater(e,t){const i=jx(this.save.m4,this.save.inventory,this.save.coins,this.save.rep,e,t);return i.ok&&(this.save.m4=i.m4,this.save.inventory=i.items,this.save.coins=i.coins,this.save.rep=i.rep,this.markDirty(!0)),i}deliverQuest(e,t,i=this.getClock(),s=ns){const a=e2(this.save.m4,this.save.inventory,this.save.coins,this.save.rep,e,t,i,s);return a.ok&&(this.save.m4=a.m4,this.save.inventory=a.items,this.save.coins=a.coins,this.save.rep=a.rep,this.markDirty(!0)),a}donateMuseum(e){const t=n2(this.save.m4,this.save.inventory,this.save.coins,this.save.rep,e);if(t.ok&&t.donatedItem){this.save.m4=t.m4,this.save.inventory=t.items,this.save.coins=t.coins,this.save.rep=t.rep;const i=t.donatedItem.name??ti(t.donatedItem.itemId)?.name??ul.get(t.donatedItem.itemId)?.name??t.donatedItem.itemId,s=Date.now();this.townShowcase[t.donatedItem.itemId]={itemId:t.donatedItem.itemId,itemName:i,name:i,stars:t.donatedItem.stars,kind:t.donatedItem.kind,donorName:"店长（本地）",donatedAt:s,donatedAtMs:s},this.markDirty(!0)}return t}offerAltar(e,t){const i=i2(this.save.m4,this.save.inventory,this.save.coins,this.save.rep,e,t);return i.ok&&(this.save.m4=i.m4,this.save.inventory=i.items,this.save.coins=i.coins,this.save.rep=i.rep,this.markDirty(!0)),i}recordFishCatch(e,t){if(!e)return;const i=this.save.m4.fishRecords[e],s=typeof t=="number"&&Number.isFinite(t)?Math.floor(t):0;(i===void 0||s>i)&&(this.save.m4.fishRecords={...this.save.m4.fishRecords,[e]:s},this.markDirty(!0))}recordShiyeCapture(e){e&&(this.save.m4.discoveredShiye.includes(e)||(this.save.m4.discoveredShiye=[...this.save.m4.discoveredShiye,e],this.markDirty(!0)))}}function eS(n,e){return`nongfu_mp_token:${n}:${e}`}class tS{constructor(e={}){this.callbacks=e}ws=null;seq=0;connected=!1;url="";invite="";nickname="店长";playerId=null;onlineCount=0;pending=new Map;lastMoveSentAt=0;lastAnim="idle";isConnected(){return this.connected&&this.ws?.readyState===WebSocket.OPEN}getUrl(){return this.url}getInvite(){return this.invite}getPlayerId(){return this.playerId}getNickname(){return this.nickname}getOnlineCount(){return this.onlineCount}nextSeq(){return this.seq+=1,this.seq}emitStatus(){this.callbacks.onStatusChange?.(this.isConnected(),this.onlineCount)}sendRaw(e,t,i=this.nextSeq()){return this.ws?.readyState===WebSocket.OPEN&&this.ws.send(JSON.stringify({t:e,seq:i,d:t})),i}disconnect(){for(const e of this.pending.values())window.clearTimeout(e.timer),e.resolve({ok:!1,d:{error:"连接已断开"}});if(this.pending.clear(),this.ws){const e=this.ws;this.ws=null,e.close()}this.connected=!1,this.playerId=null,this.onlineCount=0,this.emitStatus()}async connect(e){const t=es(e.url),i=(e.nickname.trim()||"店长").slice(0,16),s=(e.invite??"").trim();return t?typeof window<"u"&&Ro(t,window.location?.protocol??"",hl().shell)?{ok:!1,error:"HTTPS 网页端无法直连明文 ws://，请改填 wss:// 服务器地址或使用本地/桌面版/APK"}:(this.disconnect(),this.url=t,this.invite=s,this.nickname=i,this.seq=0,new Promise(a=>{let r=!1,o=!1;const l=eS(t,i);let c=null;try{c=window.localStorage.getItem(l)}catch{c=null}const d=(g,v)=>{r||(r=!0,a({ok:g,error:v}))};let f;try{f=new WebSocket(t)}catch(g){d(!1,g instanceof Error?g.message:"无法建立 WebSocket 连接");return}this.ws=f;const u=window.setTimeout(()=>{r||(this.disconnect(),d(!1,"连接服务器超时"))},15e3),h=g=>{const v={nickname:i,clientVersion:"0.2.0"};g?v.token=g:s&&(v.invite=s),this.sendRaw("hello",v)};f.addEventListener("open",()=>{h(c)}),f.addEventListener("message",g=>{let v;try{v=JSON.parse(String(g.data))}catch{return}if(v.t==="welcome"){if(window.clearTimeout(u),this.connected=!0,this.playerId=String(v.d.playerId),this.nickname=String(v.d.nickname??i),this.onlineCount=Number(v.d.onlineCount??1),typeof v.d.token=="string"&&v.d.token.length>0)try{window.localStorage.setItem(l,v.d.token)}catch{}this.callbacks.onWelcome?.({worldClock:v.d.worldClock,serverNowMs:typeof v.d.serverNowMs=="number"?v.d.serverNowMs:void 0}),this.emitStatus(),d(!0);return}if(v.t==="ack"){const m=typeof v.seq=="number"?v.seq:-1;if(!r&&!o&&v.d.code==="INVALID_TOKEN"&&v.d.ok===!1){o=!0;try{window.localStorage.removeItem(l)}catch{}h(null);return}if(!r&&v.d.ok===!1){window.clearTimeout(u);const y=String(v.d.error??"登录失败");this.disconnect(),d(!1,y);return}v.d.code==="INVALID_MOVE"&&typeof v.d.snapX=="number"&&typeof v.d.snapY=="number"&&this.callbacks.onSnapBack?.(v.d.snapX,v.d.snapY);const p=this.pending.get(m);p&&(this.pending.delete(m),window.clearTimeout(p.timer),p.resolve({ok:!!v.d.ok,d:v.d}));return}if(v.t==="snap"){this.onlineCount=Number(v.d.onlineCount??this.onlineCount),this.emitStatus(),this.callbacks.onSnap?.(v.d);return}if(v.t==="zone.diff"){typeof v.d.onlineCount=="number"&&(this.onlineCount=v.d.onlineCount,this.emitStatus()),v.d.event==="museum.sync"&&typeof v.d.itemId=="string"&&v.d.entry&&typeof v.d.entry=="object"&&this.callbacks.onMuseumSync?.(v.d.itemId,v.d.entry),this.callbacks.onZoneDiff?.(v.d);return}v.t==="inv"&&this.callbacks.onInv?.(v.d)}),f.addEventListener("close",()=>{if(window.clearTimeout(u),this.ws===f){for(const g of this.pending.values())window.clearTimeout(g.timer),g.resolve({ok:!1,d:{error:"连接已断开"}});this.pending.clear(),this.ws=null,this.connected=!1,this.playerId=null,this.onlineCount=0,this.emitStatus()}d(!1,"服务器连接已关闭")}),f.addEventListener("error",()=>{window.clearTimeout(u),d(!1,"无法连接到联机服务器")})})):{ok:!1,error:"请输入有效的 ws:// 或 wss:// 地址（不能空主机或包含账号密码）"}}sendMove(e,t,i,s,a,r,o=!1){if(!this.isConnected())return;const l=performance.now(),c=this.lastAnim==="walk"&&r!=="walk";!o&&!c&&l-this.lastMoveSentAt<66||(this.lastMoveSentAt=l,this.lastAnim=r,this.sendRaw("move",{x:e,y:t,dir:i,yaw:s,viewMode:a,anim:r}))}request(e,t,i=3500){if(!this.isConnected())return Promise.resolve({ok:!1,d:{error:"当前处于单机模式"}});const s=this.nextSeq();return new Promise(a=>{const r=window.setTimeout(()=>{this.pending.delete(s),a({ok:!1,d:{error:"服务端响应超时"}})},i);this.pending.set(s,{resolve:a,timer:r}),this.sendRaw(e,t,s)})}}const nS=.16;function mo(n,e=nS){if(!Number.isFinite(n))return 0;const t=Math.abs(n);if(t<=e)return 0;const i=(t-e)/(1-e);return Math.sign(n)*Math.min(1,i)}function ac(){return{connected:!1,id:null,moveX:0,moveY:0,lookX:0,lookY:0,interact:!1,back:!1,cycleAlt:!1,bag:!1,prevHeld:!1,nextHeld:!1,map:!1,journal:!1,toggleView:!1}}class iS{prevButtons=[];activePadId=null;reset(){this.prevButtons=[],this.activePadId=null}poll(){if(typeof navigator>"u"||typeof navigator.getGamepads!="function")return this.reset(),ac();let e;try{e=navigator.getGamepads()}catch{return this.reset(),ac()}let t=null;for(let o=0;o<e.length;o+=1){const l=e[o];if(l&&l.connected){t=l;break}}if(!t)return this.reset(),ac();this.activePadId!==t.id&&(this.activePadId=t.id,this.prevButtons=[]);const i=o=>!!t.buttons[o]?.pressed,s=o=>i(o)&&!this.prevButtons[o],a={connected:!0,id:t.id,moveX:mo(t.axes[0]??0),moveY:mo(t.axes[1]??0),lookX:mo(t.axes[2]??0),lookY:mo(t.axes[3]??0),interact:s(0),back:s(1),cycleAlt:s(2),bag:s(3),prevHeld:s(4),nextHeld:s(5),map:s(8),journal:s(9),toggleView:s(11)},r=[];for(let o=0;o<t.buttons.length;o+=1)r[o]=!!t.buttons[o]?.pressed;return this.prevButtons=r,a}}function pn(n,e){const t=document.createElement("canvas");t.width=n,t.height=e;const i=t.getContext("2d");return[t,i]}function Dn(n,e=1,t=1,i=!0){const s=new Qs(n);return s.wrapS=vr,s.wrapT=vr,s.repeat.set(e,t),i&&(s.colorSpace=sn),s.anisotropy=4,s}function Ur(n){let e=n>>>0;return()=>(e=e*1664525+1013904223>>>0,e/4294967296)}function sS(n=6,e=3.5){const[t,i]=pn(1024,1024),[s,a]=pn(1024,1024),r=Ur(1024),o=128,l=512,c=["#dca96f","#d39c62","#e2b27b","#cc9357","#d8a268","#e5ba85","#cf985c"];a.fillStyle="#c8c8c8",a.fillRect(0,0,1024,1024);for(let d=0;d<8;d++){const f=d%2===0?0:256;for(let u=-1;u<=2;u++){const h=u*l+f,g=d*o,v=c[Math.floor(r()*c.length)];i.fillStyle=v,i.fillRect(h,g,l,o);const m=i.createLinearGradient(h,g,h,g+o);m.addColorStop(0,"rgba(255,244,224,0.12)"),m.addColorStop(.5,"rgba(255,244,224,0)"),m.addColorStop(1,"rgba(92,52,20,0.10)"),i.fillStyle=m,i.fillRect(h,g,l,o);for(let p=0;p<28;p++){const y=g+4+r()*(o-8),x=.04+r()*.08;i.strokeStyle=r()>.4?`rgba(128,78,34,${x})`:`rgba(255,232,196,${x*.9})`,i.lineWidth=1+r()*1.8,i.beginPath(),i.moveTo(h,y),i.bezierCurveTo(h+l*.33,y+(r()-.5)*9,h+l*.66,y+(r()-.5)*9,h+l,y+(r()-.5)*4),i.stroke(),a.strokeStyle=r()>.5?"#d8d8d8":"#b2b2b2",a.lineWidth=1,a.beginPath(),a.moveTo(h,y),a.lineTo(h+l,y),a.stroke()}if(r()<.35){const p=h+60+r()*(l-120),y=g+24+r()*(o-48),x=8+r()*8;i.fillStyle="rgba(120,70,30,0.22)",i.beginPath(),i.ellipse(p,y,x*1.6,x*.65,0,0,Math.PI*2),i.fill(),i.strokeStyle="rgba(98,54,22,0.26)",i.lineWidth=1.4,i.stroke()}i.strokeStyle="rgba(95,56,24,0.48)",i.lineWidth=3,i.strokeRect(h+1.5,g+1.5,l-3,o-3),a.strokeStyle="#3c3c3c",a.lineWidth=4,a.strokeRect(h+1,g+1,l-2,o-2)}}return{map:Dn(t,n,e,!0),bumpMap:Dn(s,n,e,!1)}}function aS(n=2,e=1){const[t,i]=pn(512,512),[s,a]=pn(512,512);i.fillStyle="#fbf3e4",i.fillRect(0,0,512,286),a.fillStyle="#c8c8c8",a.fillRect(0,0,512,286),i.strokeStyle="rgba(196,174,142,0.42)",i.lineWidth=1.5,a.strokeStyle="#a0a0a0",a.lineWidth=1.5;for(let c=0;c<=512;c+=24)i.beginPath(),i.moveTo(c,0),i.lineTo(c,286),i.stroke(),a.beginPath(),a.moveTo(c,0),a.lineTo(c,286),a.stroke();for(let c=0;c<=286;c+=24)i.beginPath(),i.moveTo(0,c),i.lineTo(512,c),i.stroke();const r=i.createLinearGradient(0,282,0,308);r.addColorStop(0,"#eac18d"),r.addColorStop(.5,"#d39e62"),r.addColorStop(1,"#aa7640"),i.fillStyle=r,i.fillRect(0,282,512,26),a.fillStyle="#ffffff",a.fillRect(0,282,512,26),i.fillStyle="#ece3d5",i.fillRect(0,308,512,204),a.fillStyle="#525252",a.fillRect(0,308,512,204);const o=34,l=64;for(let c=0;c<6;c++){const d=308+c*o,f=c%2===0?0:32;for(let u=-32;u<544;u+=l)i.fillStyle=c%2===0?"#fdf9f2":"#f9f3e9",i.fillRect(u+2+f,d+2,l-4,o-4),i.fillStyle="rgba(255,255,255,0.65)",i.fillRect(u+3+f,d+3,l-6,4),a.fillStyle="#e6e6e6",a.fillRect(u+3+f,d+3,l-6,o-6)}return{map:Dn(t,n,e,!0),bumpMap:Dn(s,n,e,!1)}}function rS(n=1,e=1){const[t,i]=pn(256,256),[s,a]=pn(256,256);i.fillStyle="#f8f1e4",i.fillRect(0,0,256,256),a.fillStyle="#dcdcdc",a.fillRect(0,0,256,256);for(let r=0;r<256;r+=28)i.fillStyle="rgba(182,158,128,0.34)",i.fillRect(r,0,3,256),i.fillStyle="rgba(255,255,255,0.7)",i.fillRect(r+3,0,2,256),a.fillStyle="#4f4f4f",a.fillRect(r,0,4,256);return{map:Dn(t,n,e,!0),bumpMap:Dn(s,n,e,!1)}}function oS(n){const[e,t]=pn(256,256);t.fillStyle="#f8eedc",t.beginPath(),t.arc(128,128,120,0,Math.PI*2),t.fill();const i=t.createRadialGradient(128,110,20,128,128,118);if(i.addColorStop(0,"#fff9ee"),i.addColorStop(1,"#e8d0ab"),t.fillStyle=i,t.beginPath(),t.arc(128,128,114,0,Math.PI*2),t.fill(),t.strokeStyle="#c18a52",t.lineWidth=18,t.beginPath(),t.arc(128,128,114,0,Math.PI*2),t.stroke(),t.strokeStyle="#8b592c",t.lineWidth=4,t.beginPath(),t.arc(128,128,105,0,Math.PI*2),t.stroke(),t.textAlign="center",t.textBaseline="middle",n==="croissant"){t.fillStyle="#d98a36",t.beginPath(),t.ellipse(128,134,62,34,-.1,Math.PI,Math.PI*2),t.quadraticCurveTo(154,150,128,136),t.quadraticCurveTo(102,150,66,134),t.fill(),t.strokeStyle="#9a541a",t.lineWidth=5,t.stroke();for(const s of[-24,0,24])t.beginPath(),t.moveTo(128+s,102),t.quadraticCurveTo(128+s*1.1,126,128+s*.7,146),t.stroke()}else if(n==="cupcake")t.fillStyle="#e5bd8c",t.beginPath(),t.moveTo(86,132),t.lineTo(170,132),t.lineTo(158,196),t.lineTo(98,196),t.closePath(),t.fill(),t.strokeStyle="#9e703f",t.lineWidth=4,t.stroke(),t.fillStyle="#8dd9c4",t.beginPath(),t.ellipse(128,124,48,22,0,0,Math.PI*2),t.fill(),t.beginPath(),t.ellipse(128,98,34,18,0,0,Math.PI*2),t.fill(),t.beginPath(),t.ellipse(128,76,18,14,0,0,Math.PI*2),t.fill(),t.fillStyle="#e25846",t.beginPath(),t.arc(134,58,12,0,Math.PI*2),t.fill();else if(n==="waffle"){t.save(),t.translate(128,130),t.rotate(-.12),t.fillStyle="#df9a3c",t.beginPath(),t.roundRect(-54,-46,108,92,16),t.fill(),t.strokeStyle="#9f601d",t.lineWidth=5,t.stroke(),t.fillStyle="#b96f21";for(let s=0;s<3;s++)for(let a=0;a<3;a++)t.fillRect(-38+a*28,-32+s*24,20,16);t.fillStyle="#fff0a8",t.fillRect(-16,-12,32,24),t.restore()}else{t.fillStyle="#df4836",t.beginPath(),t.ellipse(128,138,56,48,0,0,Math.PI*2),t.fill(),t.fillStyle="rgba(255,235,220,0.45)",t.beginPath(),t.ellipse(104,118,16,10,-.5,0,Math.PI*2),t.fill(),t.fillStyle="#4c8e3c";for(let s=0;s<5;s++){const a=s/5*Math.PI*2-Math.PI/2;t.beginPath(),t.ellipse(128+Math.cos(a)*18,92+Math.sin(a)*8,14,6,a,0,Math.PI*2),t.fill()}}return Dn(e,1,1,!0)}function lS(){const[n,e]=pn(256,256);e.fillStyle="#fbf0dc",e.fillRect(0,0,256,256),e.fillStyle="rgba(188,68,52,0.52)";for(let t=0;t<256;t+=32)e.fillRect(t,0,14,256),e.fillRect(0,t,256,14);e.fillStyle="rgba(142,38,28,0.42)";for(let t=8;t<256;t+=32)e.fillRect(t,0,4,256),e.fillRect(0,t,256,4);e.fillStyle="rgba(220,168,112,0.22)";for(let t=18;t<256;t+=32)e.fillRect(t,0,3,256),e.fillRect(0,t,256,3);return Dn(n,2,3,!0)}function hm(n=12,e=2){const[t,i]=pn(256,256),s=Ur(404);i.fillStyle="#979184",i.fillRect(0,0,256,256);const a=["#c7c1b3","#bdb6a7","#d2cbbe","#b3aca0"];for(let r=0;r<8;r++){const o=r%2===0?0:16;for(let l=-1;l<9;l++)i.fillStyle=a[Math.floor(s()*a.length)],i.beginPath(),i.roundRect(l*32+o+2,r*32+2,28,28,5),i.fill()}return Dn(t,n,e,!0)}function au(n=14,e=10){const[t,i]=pn(256,256),s=Ur(777);i.fillStyle="#8ec269",i.fillRect(0,0,256,256);for(let a=0;a<420;a++)i.fillStyle=s()>.5?"#80b65c":"#9ed077",i.fillRect(s()*256,s()*256,3+s()*4,3+s()*5);for(let a=0;a<16;a++)i.fillStyle=a%2===0?"#fff6d6":"#f7b2aa",i.beginPath(),i.arc(s()*256,s()*256,2.5,0,Math.PI*2),i.fill();return Dn(t,n,e,!0)}function cS(n="kitchen"){const[e,t]=pn(512,340);t.fillStyle="#25312c",t.fillRect(0,0,512,340);const i=Ur(n==="bakery"?11:22);for(let r=0;r<80;r++)t.fillStyle="rgba(255,252,240,0.03)",t.beginPath(),t.arc(i()*512,i()*340,12+i()*32,0,Math.PI*2),t.fill();t.strokeStyle="rgba(255,244,218,0.62)",t.lineWidth=4,t.strokeRect(18,18,476,304),t.strokeStyle="rgba(255,244,218,0.28)",t.lineWidth=2,t.strokeRect(26,26,460,288),t.fillStyle="#ffe59c",t.font='bold 34px "PingFang SC", sans-serif',t.textAlign="center",t.fillText(n==="bakery"?"今日现烤 · BAKERY":"农夫乐事 · 今日热菜",256,74),t.strokeStyle="rgba(255,229,156,0.55)",t.beginPath(),t.moveTo(82,92),t.lineTo(430,92),t.stroke();const s=n==="bakery"?["🥐  黄油可颂 .......... 18","🧁  薄荷奶油杯 ........ 22","🧇  金黄华夫饼 ........ 24","🍩  莓果糖霜圈 ........ 16"]:["🍅  番茄牛腩煲 ........ 48","🥘  土豆排骨砂锅 ...... 52","🫕  牛油满贯铜锅 ...... 88","🍜  手擀阳春面 ........ 20"];t.fillStyle="#fff9eb",t.font='bold 26px "PingFang SC", sans-serif',t.textAlign="left",s.forEach((r,o)=>{t.fillText(r,56,146+o*44)});const a=new Qs(e);return a.colorSpace=sn,a}function dS(){const[n,e]=pn(1024,512),[t,i]=pn(1024,512);e.fillStyle="#8b3727",e.fillRect(0,0,1024,512),e.strokeStyle="#3b1e16",e.lineWidth=22,e.strokeRect(20,20,984,472),e.strokeStyle="#dfae64",e.lineWidth=26,e.strokeRect(52,52,920,408),e.strokeStyle="#5a2319",e.lineWidth=10,e.strokeRect(72,72,880,368),e.strokeStyle="#f2dfc0",e.lineWidth=6,e.strokeRect(86,86,852,340);for(let s=84;s<=940;s+=48)for(const a of[52,460])e.fillStyle=s%96===0?"#7c2b1e":"#325a52",e.beginPath(),e.moveTo(s,a-10),e.lineTo(s+11,a),e.lineTo(s,a+10),e.lineTo(s-11,a),e.closePath(),e.fill();for(let s=104;s<=408;s+=48)for(const a of[52,972])e.fillStyle="#7c2b1e",e.beginPath(),e.moveTo(a,s-10),e.lineTo(a+10,s),e.lineTo(a,s+10),e.lineTo(a-10,s),e.closePath(),e.fill();for(const[s,a]of[[136,134],[888,134],[136,378],[888,378]])e.fillStyle="#d79b4e",e.beginPath(),e.arc(s,a,34,0,Math.PI*2),e.fill(),e.fillStyle="#385f57",e.beginPath(),e.arc(s,a,18,0,Math.PI*2),e.fill();e.fillStyle="#e0aa5d",e.beginPath(),e.moveTo(512,108),e.lineTo(748,256),e.lineTo(512,404),e.lineTo(276,256),e.closePath(),e.fill(),e.strokeStyle="#3b1e16",e.lineWidth=6,e.stroke(),e.fillStyle="#2f5750",e.beginPath(),e.moveTo(512,148),e.lineTo(676,256),e.lineTo(512,364),e.lineTo(348,256),e.closePath(),e.fill(),e.fillStyle="#f5e4c4",e.beginPath(),e.arc(512,256,56,0,Math.PI*2),e.fill(),e.fillStyle="#a44630";for(let s=0;s<8;s++){const a=s/8*Math.PI*2;e.beginPath(),e.ellipse(512+Math.cos(a)*28,256+Math.sin(a)*28,18,9,a,0,Math.PI*2),e.fill()}e.fillStyle="#e3b25a",e.beginPath(),e.arc(512,256,15,0,Math.PI*2),e.fill(),i.fillStyle="#909090",i.fillRect(0,0,1024,512),i.fillStyle="#b8b8b8";for(let s=0;s<512;s+=6)i.fillRect(0,s,1024,2);for(let s=0;s<1024;s+=6)i.fillRect(s,0,2,512);return{map:Dn(n,1,1,!0),bumpMap:Dn(t,1,1,!1)}}function uS(n){const[e,t]=pn(256,256);t.fillStyle="#fbf4e6",t.fillRect(0,0,256,256);const i=n%4;if(i===0)t.fillStyle="#9ad0e5",t.fillRect(28,28,200,118),t.fillStyle="#fff5cf",t.beginPath(),t.arc(178,72,26,0,Math.PI*2),t.fill(),t.fillStyle="#79a864",t.beginPath(),t.moveTo(28,158),t.quadraticCurveTo(118,108,228,154),t.lineTo(228,228),t.lineTo(28,228),t.fill(),t.fillStyle="#e8c48d",t.fillRect(28,174,200,54);else if(i===1){t.fillStyle="#f6e7cb",t.fillRect(28,28,200,200),t.strokeStyle="#7e9958",t.lineWidth=6;for(const s of[-32,0,32]){t.beginPath(),t.moveTo(128+s*.3,210),t.quadraticCurveTo(128+s,140,128+s*1.4,72),t.stroke(),t.fillStyle="#dfa03b";for(let a=0;a<5;a++)t.beginPath(),t.ellipse(128+s*.9+(a%2===0?-8:8),86+a*14,10,5,a%2===0?-.6:.6,0,Math.PI*2),t.fill()}}else i===2?(t.fillStyle="#eff5f1",t.fillRect(28,28,200,200),t.fillStyle="#6db3a6",t.beginPath(),t.roundRect(76,122,104,74,[8,8,36,36]),t.fill(),t.strokeStyle="#4a857a",t.lineWidth=8,t.beginPath(),t.arc(182,152,20,-Math.PI/2,Math.PI/2),t.stroke(),t.fillStyle="#d98842",t.beginPath(),t.ellipse(128,124,48,12,0,0,Math.PI*2),t.fill()):(t.fillStyle="#faebd4",t.fillRect(28,28,200,200),t.fillStyle="#e59244",t.beginPath(),t.arc(128,148,52,0,Math.PI*2),t.fill(),t.beginPath(),t.arc(128,96,34,0,Math.PI*2),t.fill(),t.fillStyle="#60a69a",t.fillRect(102,120,52,10));return Dn(e,1,1,!0)}function fS(){const[n,e]=pn(256,256);e.fillStyle="#f8eed6",e.beginPath(),e.arc(128,128,120,0,Math.PI*2),e.fill(),e.strokeStyle="#3d2a1b",e.lineWidth=4;for(let t=0;t<12;t++){const i=t/12*Math.PI*2,s=t%3===0?84:96;e.beginPath(),e.moveTo(128+Math.cos(i)*s,128+Math.sin(i)*s),e.lineTo(128+Math.cos(i)*108,128+Math.sin(i)*108),e.stroke()}return e.lineCap="round",e.strokeStyle="#2d1e14",e.lineWidth=9,e.beginPath(),e.moveTo(128,128),e.lineTo(80,120),e.stroke(),e.lineWidth=6,e.beginPath(),e.moveTo(128,128),e.lineTo(192,168),e.stroke(),e.fillStyle="#c18a52",e.beginPath(),e.arc(128,128,10,0,Math.PI*2),e.fill(),Dn(n,1,1,!0)}function hS(){const[n,e]=pn(256,256),t=Ur(333);e.fillStyle="#e79846",e.fillRect(0,0,256,256);for(let i=12;i<256;i+=30)e.strokeStyle="rgba(170,84,22,0.52)",e.lineWidth=10,e.beginPath(),e.moveTo(0,i),e.bezierCurveTo(85,i+12,170,i-10,256,i+4),e.stroke();for(let i=0;i<600;i++)e.fillStyle=t()>.5?"rgba(255,228,184,0.22)":"rgba(148,74,18,0.16)",e.fillRect(t()*256,t()*256,2,7+t()*5);return Dn(n,1,1,!0)}function pm(n,e,t,i){const[s,a]=pn(320,96),r=a.createLinearGradient(0,0,0,96);r.addColorStop(0,"#edd0a4"),r.addColorStop(1,"#cf995c"),a.fillStyle=r,a.fillRect(0,0,320,96),a.strokeStyle="rgba(128,78,34,0.14)",a.lineWidth=2;for(let f=10;f<96;f+=14)a.beginPath(),a.moveTo(0,f),a.lineTo(320,f+2),a.stroke();a.strokeStyle="#8b5729",a.lineWidth=6,a.strokeRect(3,3,314,90),a.strokeStyle="rgba(255,244,220,0.45)",a.lineWidth=2,a.strokeRect(8,8,304,80),a.fillStyle="#3d2616",a.font='bold 28px "PingFang SC", sans-serif',a.textAlign="left",a.textBaseline="middle",a.fillText(`${n} ${e}`,16,49,178);const o=t>=i,l=o?"#4f9c64":"#fff8ec",c=o?"#fffdf8":"#3d2616";a.fillStyle=l,a.beginPath(),a.roundRect(204,18,98,60,14),a.fill(),a.strokeStyle=o?"#2e6a40":"#7d4d25",a.lineWidth=3.5,a.stroke(),a.fillStyle=c,a.font="bold 27px system-ui, sans-serif",a.textAlign="center",a.fillText(`${t}/${i}`,253,49);const d=new Qs(s);return d.colorSpace=sn,d.anisotropy=4,d}function tn(n,e=.72,t=0){return new Ze({color:n,roughness:e,metalness:t})}function Ea(n){const e=new De,t=tn(n.skin??16176048,.62),i=tn(n.hair,.72),s=tn(n.top,.8),a=tn(n.apron,.82),r=tn(n.bottom,.8),o=tn(6505519,.56),l=new wt({color:2760472,roughness:.16,clearcoat:.6}),c=tn(n.accent??15906155,.7),d=new fi(.082,.28,6,12),f=new S(d,r);f.position.set(-.115,.28,0),f.castShadow=!0;const u=new S(d,r);u.position.set(.115,.28,0),u.castShadow=!0;const h=new be(.095,12,10);for(const Bt of[f,u]){const Fe=new S(h,o);Fe.scale.set(.92,.62,1.35),Fe.position.set(0,-.22,-.045),Fe.castShadow=!0,Bt.add(Fe)}const g=new S(new fi(.225,.34,8,16),s);g.position.set(0,.76,0),g.scale.set(1.06,1,.76),g.castShadow=!0;const v=new S(new un(.135,.032,8,16),tn(16775922,.78));v.rotation.x=Math.PI/2,v.position.set(0,1.03,0);const m=new S(new ae(.21,.24,.44,16,1,!1,Math.PI*.55,Math.PI*.9),a);m.position.set(0,.65,0),m.castShadow=!0;const p=new S(new un(.205,.028,8,18),a);p.rotation.x=Math.PI/2,p.scale.set(1.08,.85,1),p.position.set(0,.72,0);const y=new S(new be(.062,10,8),a);y.scale.set(1.3,.72,.55),y.position.set(-.072,.72,.19),y.rotation.z=.28;const x=y.clone();x.position.x=.072,x.rotation.z=-.28;const w=new S(new fi(.02,.14,4,6),a);w.position.set(-.04,.62,.2),w.rotation.z=.22;const A=w.clone();A.position.x=.04,A.rotation.z=-.22;const b=new S(new $(.16,.11,.03),c);b.position.set(0,.62,-.22);const _=new fi(.072,.26,6,12),M=new be(.068,10,10),C=new S(_,s);C.position.set(-.295,.8,0),C.rotation.z=.18,C.castShadow=!0;const R=new S(M,t);R.position.set(0,-.18,0),C.add(R);const L=new S(_,s);L.position.set(.295,.8,0),L.rotation.z=-.18,L.castShadow=!0;const U=new S(M,t);U.position.set(0,-.18,0),L.add(U);const P=new S(new be(.26,22,18),t);P.position.set(0,1.32,0),P.castShadow=!0;const N=new S(new be(.285,22,18),i);N.position.set(0,1.345,.035),N.scale.set(1.03,.98,1.02),N.castShadow=!0;const V=new S(new be(.22,18,14),i);V.position.set(0,1.15,.14),V.scale.set(1.16,.86,.72),V.castShadow=!0;const G=new S(new be(.18,16,12),i);G.position.set(0,1.46,-.17),G.scale.set(1.25,.56,.65);const D=new fi(.055,.18,6,8),X=new S(D,i);X.position.set(-.225,1.24,-.07);const W=X.clone();W.position.x=.225;const j=tn(n.beret??16050904,.86),le=new S(new be(.295,20,14),j);le.scale.set(1.14,.36,1.1),le.position.set(.02,1.56,.02),le.rotation.set(.12,0,-.14),le.castShadow=!0;const ve=new S(new ae(.022,.016,.06,6),j);ve.position.set(.03,1.66,.04);const tt=new be(.028,10,10),ee=new S(tt,l);ee.position.set(-.09,1.32,-.242);const _e=new S(tt,l);_e.position.set(.09,1.32,-.242);const Me=tn(15506580,.82),Oe=new be(.034,8,8),pe=new S(Oe,Me);pe.scale.set(1.2,.56,.32),pe.position.set(-.14,1.255,-.225);const qe=new S(Oe,Me);return qe.scale.set(1.2,.56,.32),qe.position.set(.14,1.255,-.225),e.add(f,u,g,v,m,p,y,x,w,A,b,C,L,P,N,V,G,X,W,le,ve,ee,_e,pe,qe),{root:e,leftLeg:f,rightLeg:u,leftArm:C,rightArm:L}}function pS(){const n=new De,e=hS(),t=new Ze({map:e,roughness:.88}),i=tn(12610852,.9),s=tn(16774110,.9),a=tn(15771302,.72),r=tn(6269083,.55),o=new Ze({color:16042333,roughness:.28,metalness:.72}),l=new wt({color:16775920,roughness:.14,clearcoat:.8}),c=tn(10860876,.22),d=new wt({color:1906192,roughness:.08,clearcoat:.9}),f=tn(16774628,.7),u=new S(new be(.215,22,18),t);u.scale.set(1,1.12,.94),u.position.set(0,.22,0),u.castShadow=!0;const h=new S(new be(.145,16,14),s);h.position.set(0,.22,.125),h.scale.set(.95,1.05,.7);const g=new be(.056,10,10);for(const C of[-.085,.085]){const R=new S(new fi(.044,.12,6,10),t);R.position.set(C,.1,.14),R.castShadow=!0;const L=new S(g,s);L.scale.set(1.05,.62,1.25),L.position.set(C,.035,.16),n.add(R,L)}const v=new S(new un(.125,.028,10,20),r);v.rotation.x=Math.PI/2,v.position.set(0,.39,.02);const m=new S(new be(.032,10,10),o);m.position.set(0,.365,.145);const p=new De;p.position.set(0,.5,.04);const y=new S(new be(.168,22,18),t);y.scale.set(1.12,.96,1),y.castShadow=!0,p.add(y);const x=new Ln(.064,.13,8),w=new Ln(.038,.086,6);for(const C of[-1,1]){const R=new S(x,i);R.position.set(C*.115,.145,0),R.rotation.z=-C*.24;const L=new S(w,a);L.position.set(C*.114,.138,.026),L.rotation.z=-C*.24,p.add(R,L)}const A=new be(.056,12,10);for(const C of[-.042,.042]){const R=new S(A,s);R.position.set(C,-.045,.138),R.scale.set(1.05,.85,.72),p.add(R)}const b=new S(new be(.02,8,8),a);b.position.set(0,-.022,.178),p.add(b);const _=new ae(.0025,.0025,.14,4);for(const C of[-1,1])for(const[R,L]of[[-.03,1.38],[-.048,1.56],[-.066,1.72]]){const U=new S(_,f);U.position.set(C*.12,R,.145),U.rotation.z=C*L,p.add(U)}for(const C of[-.068,.068]){const R=new S(new be(.046,14,12),l);R.position.set(C,.022,.136);const L=new S(new be(.035,12,10),c);L.position.set(C,.024,.156);const U=new S(new be(.022,10,10),d);U.position.set(C,.026,.174);const P=new S(new be(.009,6,6),l);P.position.set(C+.011,.04,.188),p.add(R,L,U,P)}const M=new S(new fi(.036,.28,6,10),i);return M.position.set(.18,.23,-.14),M.rotation.z=-.6,M.castShadow=!0,n.add(u,h,v,m,p,M),{root:n,head:p,tail:M}}function mS(){const n=new De,e=tn(14654544,.85),t=tn(16773590,.88),i=tn(14244418,.65),s=new Ze({color:16042333,roughness:.28,metalness:.72}),a=tn(3811870,.28),r=new S(new fi(.16,.3,8,14),e);r.rotation.x=Math.PI/2,r.position.set(0,.24,0),r.castShadow=!0;const o=new S(new un(.12,.024,8,16),i);o.rotation.x=Math.PI*.42,o.position.set(0,.3,-.14);const l=new S(new be(.026,8,8),s);l.position.set(0,.24,-.24);const c=new S(new be(.16,16,14),e);c.position.set(0,.38,-.2),c.castShadow=!0;const d=new S(new be(.078,12,10),t);d.scale.set(1.05,.82,1.12),d.position.set(0,.34,-.34);const f=new S(new be(.022,8,8),a);f.position.set(0,.36,-.42);for(const p of[-.06,.06]){const y=new S(new be(.022,8,8),a);y.position.set(p,.42,-.33),n.add(y)}const u=new Ln(.055,.1,6),h=new S(u,e);h.position.set(-.09,.52,-.18),h.rotation.z=.25;const g=new S(u,e);g.position.set(.09,.52,-.18),g.rotation.z=-.25;const v=new ae(.042,.036,.18,8);for(const[p,y]of[[-.1,-.14],[.1,-.14],[-.1,.14],[.1,.14]]){const x=new S(v,t);x.position.set(p,.09,y),x.castShadow=!0,n.add(x)}const m=new S(new un(.07,.032,8,12,Math.PI*1.4),e);return m.position.set(0,.35,.24),m.rotation.y=Math.PI/2,n.add(r,o,l,c,d,f,h,g,m),{root:n,tail:m}}let go=null;function gS(){const n=new ae(.082,.062,.095,28,2,!1),e=n.attributes.position;for(let t=0;t<e.count;t++){const i=e.getX(t),s=e.getZ(t);if(Math.hypot(i,s)>.01){const r=Math.atan2(s,i),o=1+Math.sin(r*14)*.055;e.setX(t,i*o),e.setZ(t,s*o)}}return n.computeVertexNormals(),n}function _S(){const n=[];for(let s=0;s<=28;s++){const a=s/28,r=a*2.5*Math.PI*2,o=(1-a*.92)*.056,l=.008+a*.115;n.push(new F(Math.cos(r)*o,l,Math.sin(r)*o))}const i=new gp(n);return new Wd(i,26,.025,7,!1)}function vS(){const n=new be(.082,20,14),e=n.attributes.position;for(let t=0;t<e.count;t++){const i=e.getX(t),s=e.getY(t),a=e.getZ(t),r=Math.atan2(a,i),o=1+Math.cos(r*6)*.048*(1-Math.abs(s/.082));e.setX(t,i*1.06*o),e.setY(t,s*.82),e.setZ(t,a*1.06*o)}return n.computeVertexNormals(),n}function yS(){return go||(go={mats:{croissantTop:new wt({color:14255917,roughness:.34,clearcoat:.32,clearcoatRoughness:.25}),croissantEdge:new Ze({color:12150813,roughness:.56}),paperCup:new Ze({color:15851202,roughness:.88}),muffin:new Ze({color:13924402,roughness:.72}),mintCream:new wt({color:9953232,roughness:.32,clearcoat:.22}),heartTopper:new wt({color:15227468,roughness:.2,clearcoat:.55}),waffleBase:new Ze({color:14455600,roughness:.62}),waffleRib:new Ze({color:15707718,roughness:.5}),butter:new wt({color:16773280,roughness:.24,clearcoat:.45}),dough:new Ze({color:14063184,roughness:.66}),glazePink:new wt({color:15495059,roughness:.16,clearcoat:.65}),glazeChoc:new wt({color:6043169,roughness:.22,clearcoat:.48}),cookie:new Ze({color:14458956,roughness:.72}),chocChip:new Ze({color:4531734,roughness:.45}),tomato:new wt({color:14236973,roughness:.18,clearcoat:.7,clearcoatRoughness:.14}),leaf:new Ze({color:5082681,roughness:.6}),bowl:new wt({color:16578282,roughness:.22,clearcoat:.5}),bowlRim:new Ze({color:12742212,roughness:.45}),broth:new wt({color:13915690,roughness:.16,clearcoat:.65}),beef:new Ze({color:8142626,roughness:.42}),tofu:new Ze({color:15780222,roughness:.52}),eggWhite:new Ze({color:16776437,roughness:.32}),eggYolk:new wt({color:16093731,roughness:.2,clearcoat:.45}),scallion:new Ze({color:5218116,roughness:.48}),plate:new wt({color:15920352,roughness:.28,clearcoat:.4}),stain:new Ze({color:10908738,roughness:.7}),silver:new Ze({color:13620956,roughness:.22,metalness:.85}),seedBag:new Ze({color:15126436,roughness:.86}),seedLabel:new Ze({color:6070098,roughness:.7}),sprinkleA:new Ze({color:16774338,roughness:.35}),sprinkleB:new Ze({color:7591102,roughness:.35}),sprinkleC:new Ze({color:16363870,roughness:.35})},geos:{segSphere:new be(.056,12,10),flutedCup:gS(),muffinDome:new be(.08,14,10,0,Math.PI*2,0,Math.PI*.58),creamSwirl:_S(),topper:new be(.024,10,8),waffleBody:new $(.16,.036,.16),waffleRibH:new $(.162,.015,.018),waffleRibV:new $(.018,.015,.162),butterPat:new $(.044,.02,.044),donutRing:new un(.068,.032,10,20),donutGlaze:new un(.068,.029,10,20,Math.PI*2),sprinkle:new ae(.005,.005,.024,5),cookieBase:new ae(.082,.088,.024,16),cookieTop:new be(.082,14,8,0,Math.PI*2,0,Math.PI*.42),chip:new Ln(.014,.016,6),tomato:vS(),stem:new ae(.008,.013,.042,6),calyx:new Ln(.038,.014,4),bowl:new ae(.15,.095,.092,20),bowlRim:new un(.148,.011,8,20),broth:new ae(.132,.132,.024,18),cube:new $(.042,.028,.038),eggHalf:new be(.032,10,8),eggYolk:new be(.018,8,6),scallion:new un(.011,.004,5,8),plate:new ae(.145,.115,.026,20),plateStain:new ae(.075,.075,.006,12),fork:new $(.014,.008,.2),seedBag:new $(.135,.185,.042),seedLabel:new $(.098,.092,.046)}},go)}function Pn(n){const e=yS(),t=new De;if(n==="croissant")for(let i=0;i<7;i++){const s=(i-3)/3,a=1-Math.abs(s)*.48,r=new S(e.geos.segSphere,i%2===0?e.mats.croissantTop:e.mats.croissantEdge);r.position.set(s*.092,.036+(1-Math.abs(s))*.014,s*s*.038),r.scale.set(.76*a,.72*a,.92*a),r.rotation.y=-s*.45,r.castShadow=!0,t.add(r)}else if(n==="cupcake"){const i=new S(e.geos.flutedCup,e.mats.paperCup);i.position.y=.0475,i.castShadow=!0;const s=new S(e.geos.muffinDome,e.mats.muffin);s.position.y=.088,s.scale.y=.56;const a=new S(e.geos.creamSwirl,e.mats.mintCream);a.position.y=.098,a.castShadow=!0;const r=new S(e.geos.topper,e.mats.heartTopper);r.position.set(.016,.23,0),r.scale.set(1.05,1.15,.7),r.rotation.z=-.25,t.add(i,s,a,r)}else if(n==="waffle"){const i=new S(e.geos.waffleBody,e.mats.waffleBase);i.position.y=.018,i.castShadow=!0,t.add(i);for(const a of[-.068,-.022,.022,.068]){const r=new S(e.geos.waffleRibH,e.mats.waffleRib);r.position.set(0,.038,a);const o=new S(e.geos.waffleRibV,e.mats.waffleRib);o.position.set(a,.038,0),t.add(r,o)}const s=new S(e.geos.butterPat,e.mats.butter);s.position.set(0,.052,0),s.rotation.y=.4,t.add(s)}else if(n==="donut"){const i=new S(e.geos.donutRing,e.mats.dough);i.rotation.x=Math.PI/2,i.position.y=.032,i.castShadow=!0;const s=new S(e.geos.donutGlaze,e.mats.glazePink);s.rotation.x=Math.PI/2,s.position.y=.044,s.scale.z=.72,t.add(i,s);const a=[e.mats.sprinkleA,e.mats.sprinkleB,e.mats.sprinkleC];for(let r=0;r<12;r++){const o=r/12*Math.PI*2,l=r%2===0?.064:.072,c=new S(e.geos.sprinkle,a[r%3]);c.position.set(Math.cos(o)*l,.067,Math.sin(o)*l),c.rotation.set(Math.PI/2,o*1.7,r*.5),t.add(c)}}else if(n==="cookie"){const i=new S(e.geos.cookieBase,e.mats.cookie);i.position.y=.012,i.castShadow=!0;const s=new S(e.geos.cookieTop,e.mats.cookie);s.position.y=.012,s.scale.y=.42,t.add(i,s);const a=[[0,.01],[.04,.02],[-.042,.015],[.02,-.042],[-.024,-.036],[.046,-.024],[-.01,.048],[-.052,-.015]];for(const[r,o]of a){const l=new S(e.geos.chip,e.mats.chocChip);l.position.set(r,.044,o),l.rotation.z=r*2.2,t.add(l)}}else if(n==="tomato"){const i=new S(e.geos.tomato,e.mats.tomato);i.position.y=.068,i.castShadow=!0;const s=new S(e.geos.stem,e.mats.leaf);s.position.y=.145,t.add(i,s);for(let a=0;a<5;a++){const r=a/5*Math.PI*2,o=new S(e.geos.calyx,e.mats.leaf);o.position.set(Math.cos(r)*.024,.132,Math.sin(r)*.024),o.rotation.set(.35,-r,.25),t.add(o)}}else if(n==="dish"){const i=new S(e.geos.bowl,e.mats.bowl);i.position.y=.046,i.castShadow=!0;const s=new S(e.geos.bowlRim,e.mats.bowlRim);s.rotation.x=Math.PI/2,s.position.y=.092;const a=new S(e.geos.broth,e.mats.broth);a.position.y=.078;const r=new S(e.geos.cube,e.mats.beef);r.position.set(-.048,.096,.015),r.rotation.y=.5;const o=new S(e.geos.cube,e.mats.beef);o.position.set(-.01,.096,-.052),o.rotation.y=-.35;const l=new S(e.geos.cube,e.mats.tofu);l.position.set(.055,.096,.032);const c=new S(e.geos.eggHalf,e.mats.eggWhite);c.scale.set(1.15,.48,.9),c.position.set(.045,.096,-.038);const d=new S(e.geos.eggYolk,e.mats.eggYolk);d.scale.set(1,.52,1),d.position.set(.045,.106,-.038),t.add(i,s,a,r,o,l,c,d);for(const[f,u]of[[.01,.055],[-.02,.012],[.018,-.01]]){const h=new S(e.geos.scallion,e.mats.scallion);h.rotation.x=Math.PI/2,h.position.set(f,.094,u),t.add(h)}}else if(n==="dirty_plate"){const i=new S(e.geos.plate,e.mats.plate);i.position.y=.013;const s=new S(e.geos.plateStain,e.mats.stain);s.position.set(.02,.028,.01);const a=new S(e.geos.fork,e.mats.silver);a.position.set(-.04,.032,.01),a.rotation.y=.52,t.add(i,s,a)}else{const i=new S(e.geos.seedBag,e.mats.seedBag);i.position.y=.092;const s=new S(e.geos.seedLabel,e.mats.seedLabel);s.position.y=.1,t.add(i,s)}return t.traverse(i=>{i.userData.sharedAsset=!0}),t}function Ge(n,e=.72,t=0,i){return new Ze({color:n,roughness:e,metalness:t,...i})}let nr=null;function xS(){if(nr)return nr;const n=rS(1,1);return nr=new Ze({map:n.map,bumpMap:n.bumpMap,bumpScale:.015,roughness:.76}),nr.userData.sharedMat=!0,nr}const ki=Ge(14197608,.52),Gt=Ge(12946770,.58),Yt=Ge(9329713,.65),yd=Ge(6111016,.8),gs=Ge(14332508,.25,.82),Ti=new wt({color:16513007,roughness:.18,clearcoat:.55}),Tr=new wt({color:15398644,transparent:!0,opacity:.24,roughness:.06,metalness:.05,reflectivity:.9});for(const n of[ki,Gt,Yt,yd,gs,Ti,Tr])n.userData.sharedMat=!0;function rc(n){const e=new De,t=new S(new $(.9,.09,.84),yd);t.position.y=.045,t.receiveShadow=!0;const i=new S(new $(.96,.72,.9),xS());i.position.y=.45,i.castShadow=!0,i.receiveShadow=!0;const s=new S(new $(1.02,.075,.98),ki);s.position.y=.845,s.castShadow=!0,s.receiveShadow=!0;const a=new S(new $(1.03,.032,.04),Gt);if(a.position.set(0,.815,.48),e.add(t,i,s,a),n.frontStyle==="medallion"&&n.medallionKind){const r=new S(new ae(.24,.24,.036,24),Gt);r.rotation.x=Math.PI/2,r.position.set(0,.44,.462);const o=new S(new Ha(.215,24),new Ze({map:oS(n.medallionKind),roughness:.56}));o.position.set(0,.44,.482),e.add(r,o)}else if(n.frontStyle==="drawers")for(let r=0;r<3;r++){const o=.22+r*.22,l=new S(new $(.76,.18,.045),Gt);l.position.set(0,o,.455),l.castShadow=!0;const c=new S(new $(.24,.04,.032),Yt);c.position.set(0,o+.02,.482),e.add(l,c)}else{const r=new S(new $(.76,.18,.045),Gt);r.position.set(0,.66,.455);const o=new S(new $(.22,.038,.032),Yt);o.position.set(0,.67,.482);const l=new S(new $(.78,.42,.04),yd);l.position.set(0,.31,.442),e.add(r,o,l);for(let d=0;d<4;d++){const f=new S(new ae(.14,.12,.022,16),Ti);f.position.set(-.18,.14+d*.028,.44),e.add(f)}const c=new S(new ae(.11,.08,.08,14),Ti);c.position.set(.19,.16,.44),e.add(c)}return e}function wS(n,e,t,i){const s=new S(new $(.92,.05,.76),Gt);s.position.y=.905,s.castShadow=!0,s.receiveShadow=!0,n.add(s);const a=new S(new $(.92,.08,.045),ki);a.position.set(0,.955,.358);const r=a.clone();r.position.z=-.358;const o=new S(new $(.045,.095,.76),ki);o.position.set(-.438,.96,0);const l=o.clone();l.position.x=.438;const c=new S(new $(.052,.028,.18),Yt);c.position.set(-.442,.97,0);const d=c.clone();d.position.x=.442,n.add(a,r,o,l,c,d);const f=e.trayInfo??{itemName:"点心",count:8,capacity:12},u=new Ze({map:pm(i,f.itemName,f.count,f.capacity),roughness:.48}),h=new S(new $(.64,.2,.036),Yt);h.position.set(0,.99,.42),h.rotation.x=-.32;const g=new S(new Ft(.6,.18),u);g.position.set(0,.995,.44),g.rotation.x=-.32,n.add(h,g);const v=[];for(let p=0;p<3;p++)for(let y=0;y<4;y++)v.push(new F(-.3+y*.2,.935,-.22+p*.215));const m=new De;return n.add(m),{id:e.id,foodKind:t,itemName:f.itemName,icon:i,capacity:f.capacity,slots:v,itemsGroup:m,plaqueMat:u}}function SS(){const n=new De,e=.86,t=.64,i=.88,s=new $(.055,i,.055);for(const[h,g]of[[-e/2+.028,-t/2+.028],[e/2-.028,-t/2+.028],[-e/2+.028,t/2-.028],[e/2-.028,t/2-.028]]){const v=new S(s,Yt);v.position.set(h,i/2,g),v.castShadow=!0,n.add(v)}const a=new S(new $(e,.055,t),Gt);a.position.y=.028;const r=new S(new $(e+.03,.055,t+.03),Gt);r.position.y=i,r.castShadow=!0,n.add(a,r);const o=new S(new $(e-.08,i-.1,.015),Tr);o.position.set(0,i/2,t/2-.018);const l=o.clone();l.position.z=-t/2+.018;const c=new S(new $(.015,i-.1,t-.08),Tr);c.position.set(-e/2+.018,i/2,0);const d=c.clone();d.position.x=e/2-.018,n.add(o,l,c,d);const f=[["cupcake","cupcake","cupcake"],["donut","donut","donut"],["cookie","croissant","cookie"]];for(let h=0;h<3;h++){const g=.06+h*.27;if(h>0){const m=new S(new $(e-.08,.028,t-.08),ki);m.position.y=g,n.add(m)}f[h].forEach((m,p)=>{const y=Pn(m);y.scale.setScalar(.88),y.position.set(-.23+p*.23,g+.016,0),n.add(y)})}for(let h=0;h<3;h++){const g=Pn("cookie");g.position.set(-.22,i+.028+h*.036,.04),g.scale.setScalar(.95),n.add(g)}const u=Pn("donut");return u.position.set(.22,i+.028,-.02),n.add(u),n}function _o(n=1){const e=new De,t=1.52,i=.42,s=2.15,a=new S(new $(t,s,.04),Gt);a.position.set(0,s/2,-i/2+.02),e.add(a);for(const o of[-t/2+.03,t/2-.03]){const l=new S(new $(.06,s,i),Yt);l.position.set(o,s/2,0),l.castShadow=!0,e.add(l)}const r=[15231838,15906116,7125158,10190018,8304738,15241384];for(let o=0;o<5;o++){const l=.1+o*.48,c=new S(new $(t-.04,.048,i),ki);if(c.position.y=l,c.receiveShadow=!0,e.add(c),o<4)for(let d=0;d<6;d++){const f=-.56+d*.22,u=(o*7+d+n)%3;if(u===0){const h=new S(new ae(.062,.066,.18,12),new wt({color:r[(d+o+n)%r.length],roughness:.22,clearcoat:.65}));h.position.set(f,l+.115,.02);const g=new S(new ae(.056,.056,.036,12),Ge(16511453,.8));g.position.set(f,l+.215,.02),e.add(h,g)}else if(u===1){const h=new S(new $(.16,.14,.16),Ge(r[(d+o*2+n)%r.length],.72));h.position.set(f,l+.095,.02);const g=new S(new $(.166,.024,.04),Ge(16774628,.6));g.position.set(f,l+.1,.02),e.add(h,g)}else{const h=new S(new $(.14,.22,.11),Ge(15720902,.88));h.position.set(f,l+.135,.02);const g=new S(new $(.144,.06,.114),Ge(d%2===0?6269083:13925700,.78));g.position.set(f,l+.15,.02),e.add(h,g)}}}return e}function mh(n){const e=new De,t=new S(new $(1.18,.072,.92),ki);t.position.y=.75,t.castShadow=!0,t.receiveShadow=!0;const i=new S(new $(1,.08,.74),Gt);i.position.y=.69,e.add(t,i);const s=new ae(.036,.028,.72,10);for(const[r,o]of[[-.46,-.34],[.46,-.34],[-.46,.34],[.46,.34]]){const l=new S(s,Yt);l.position.set(r,.36,o),l.castShadow=!0,e.add(l)}function a(r,o){const l=new De,c=new S(new $(.42,.048,.42),Gt);c.position.y=.44,c.castShadow=!0,l.add(c);for(const[f,u]of[[-.16,-.16],[.16,-.16],[-.16,.16],[.16,.16]]){const h=new S(new ae(.02,.016,.44,6),Yt);h.position.set(f,.22,u),h.castShadow=!0,l.add(h)}for(const f of[-.14,-.05,.05,.14]){const u=new S(new ae(.012,.012,.42,6),Yt);u.position.set(f,.66,-.17),l.add(u)}const d=new S(new $(.42,.068,.055),Gt);return d.position.set(0,.87,-.17),d.castShadow=!0,l.add(d),l.position.set(r,0,0),l.rotation.y=o,l}if(e.add(a(-.74,-Math.PI/2),a(.74,Math.PI/2)),n==="lamp"){const r=new S(new ae(.065,.09,.04,12),gs);r.position.set(-.22,.806,0);const o=new S(new ae(.016,.016,.22,8),gs);o.position.set(-.22,.92,0);const l=new S(new ae(.08,.145,.16,14),Ge(16773583,.6,0,{emissive:16766340,emissiveIntensity:.72}));l.position.set(-.22,1.07,0);const c=new Nr(16765572,.75,4.2,1.6);c.position.set(-.22,1.02,0);const d=new S(new ae(.042,.034,.07,12),Ti);d.position.set(.24,.82,.12),e.add(r,o,l,c,d)}else if(n==="flowers"){const r=new S(new ae(.055,.082,.18,14),new wt({color:3893870,roughness:.2,clearcoat:.65}));r.position.set(0,.875,0),e.add(r);const o=[9120810,13193800,15906156,5406529];for(let c=0;c<7;c++){const d=c/7*Math.PI*2,f=new S(new be(.052,10,8),Ge(o[c%4],.75));f.position.set(Math.cos(d)*.075,1.01+c%2*.045,Math.sin(d)*.075),e.add(f)}const l=Pn("donut");l.scale.setScalar(.85),l.position.set(.28,.785,.14),e.add(l)}else{const r=Pn("dirty_plate");r.position.set(.18,.785,.06);const o=new S(new ae(.042,.034,.072,12),Ti);o.position.set(-.22,.82,-.08),e.add(r,o)}return e}function xd(n,e){const t=new De,i=Ge(6269083,.48),s=3,a=Ge(16511972,.8),r=new S(new $(.22,2.58,.36),i);r.position.set(-s/2+.11,1.29,0),r.castShadow=!0;const o=r.clone();o.position.x=s/2-.11;const l=new S(new $(s+.24,.24,.4),i);l.position.set(0,2.6,0),l.castShadow=!0;const c=new S(new $(s+.2,.52,.3),a);c.position.set(0,2.96,0);const d=new S(new $(s,.06,.44),Yt);d.position.set(0,.03,0),t.add(r,o,l,c,d);function f(h){const g=new De,v=1.26,m=2.46;g.position.set(h*(s/2-.22),.04,0);const p=new De,y=new S(new $(v,.92,.075),i);y.position.set(-h*(v/2),.46,0),y.castShadow=!0;const x=new S(new $(v,.18,.075),i);x.position.set(-h*(v/2),m-.09,0);const w=new S(new $(.14,m,.075),i);w.position.set(-h*.07,m/2,0);const A=new S(new $(.14,m,.075),i);A.position.set(-h*(v-.07),m/2,0);const b=new S(new $(v-.26,1.38,.02),Tr);b.position.set(-h*(v/2),1.6,0);const _=new S(new $(.045,1.38,.045),i);_.position.set(-h*(v/2),1.6,0);const M=new S(new $(v-.26,.045,.045),i);M.position.set(-h*(v/2),1.35,0);const C=M.clone();C.position.y=1.85;const R=new S(new $(.04,.18,.1),gs);return R.position.set(-h*(v-.12),1.05,.055),p.add(y,x,w,A,b,_,M,C,R),g.add(p),g.rotation.y=h*.58,g}t.add(f(-1),f(1));const u=new S(new $(.68,.24,.04),Gt);return u.position.set(0,2.28,.16),t.add(u),t.position.set(n,0,e),t}function oc(n,e,t,i,s,a){const r=new De,o=new S(new $(t,.96,.3),i);o.position.set(0,.48,0),o.castShadow=!0,o.receiveShadow=!0;const l=new S(new $(t,.62,.3),i);l.position.set(0,2.91,0),l.castShadow=!0;const c=.62;for(const x of[-t/2+c/2,t/2-c/2]){const w=new S(new $(c,1.66,.3),i);w.position.set(x,1.79,0),w.castShadow=!0,r.add(w)}const d=new S(new $(t-.8,.085,.42),ki);d.position.set(0,.98,a*.04),d.castShadow=!0;const f=new S(new $(t-.88,.075,.34),Gt);f.position.set(0,2.58,0);const u=new S(new $(.065,1.62,.12),Gt);u.position.set(0,1.78,0),u.castShadow=!0;const h=new S(new $(t-1.2,.055,.1),Gt);h.position.set(0,1.84,0),h.castShadow=!0;const g=new S(new $(t-1.24,1.56,.015),Tr);g.position.set(0,1.78,0),r.add(o,l,d,f,u,h,g);const v=a*.24,m=new S(new ae(.025,.025,t-.35,8),Yt);m.rotation.z=Math.PI/2,m.position.set(0,2.68,v);for(const x of[-(t-.32)/2,(t-.32)/2]){const w=new S(new be(.048,10,8),Yt);w.position.set(x,2.68,v),r.add(w)}r.add(m);const p=new Ze({map:s,roughness:.94,side:Kt});function y(x){const w=new Ft(.88,1.78,22,6),A=w.attributes.position;for(let _=0;_<A.count;_++){const M=A.getX(_),R=(A.getY(_)+.89)/1.78,L=Math.sin((M+.44)*Math.PI*7)*.048,U=(1-R)*.06*(M>0?1:-1);A.setX(_,M+U*.4),A.setZ(_,L+(1-R)*.025)}w.computeVertexNormals();const b=new S(w,p);return b.position.set(x*(t/2-1.04),1.8,v),b.castShadow=!0,b}return r.add(y(-1),y(1)),r.position.set(n,0,e),r}function gh(){const n=new De,e=new S(new $(.95,.045,.24),ki);e.castShadow=!0,n.add(e);for(const a of[-.32,.32]){const r=new S(new $(.04,.16,.18),Yt);r.position.set(a,-.1,-.02),r.rotation.x=.28,n.add(r)}const t=new S(new ae(.068,.054,.12,12),Ti);t.position.set(.28,.082,0),n.add(t);for(let a=0;a<4;a++){const r=new S(new Ln(.024,.24,5),Ge(a%2===0?5407300:7250004,.65));r.position.set(.28+(a-1.5)*.025,.22,a%2*.02-.01),r.rotation.z=(a-1.5)*.14,n.add(r)}const i=[13197900,6269083,14988636];for(let a=0;a<3;a++){const r=new S(new $(.045,.2+a*.02,.15),Ge(i[a],.8));r.position.set(-.34+a*.052,.12+a*.01,0),n.add(r)}const s=new S(new ae(.042,.038,.088,12),Ti);return s.position.set(.02,.068,.02),n.add(s),n}function vo(n,e=.56,t=.68){const i=new De,s=new S(new $(e+.06,t+.06,.045),Gt);s.castShadow=!0;const a=new S(new Ft(e,t),new Ze({map:uS(n),roughness:.78}));return a.position.z=.025,i.add(s,a),i}function bS(){const n=new De,e=new S(new ae(.32,.32,.055,28),Gt);e.rotation.x=Math.PI/2;const t=new S(new Ha(.285,28),new Ze({map:fS(),roughness:.55}));return t.position.z=.03,n.add(e,t),n}function _h(n){const e=new De,t=new S(new $(2.15,1.42,.08),Gt);t.castShadow=!0;const i=new S(new Ft(1.96,1.24),new Ze({map:cS(n),roughness:.9}));i.position.z=.045;const s=new S(new $(1.8,.045,.09),Yt);s.position.set(0,-.68,.06);const a=new S(new ae(.012,.012,.1,6),Ge(16775920,.9));return a.rotation.z=Math.PI/2,a.position.set(.3,-.645,.075),e.add(t,i,s,a),e}function MS(n,e){const t=new De;if(n==="prep"){if(e==="board"){const i=new S(new $(.64,.052,.48),Ge(14990468,.62));i.position.y=.91;const s=Pn("tomato");s.position.set(-.15,.935,.04);const a=new S(new $(.18,.22,.16),Yt);a.position.set(.24,.99,-.18);const r=new S(new $(.28,.012,.068),Ge(14476006,.18,.85));r.position.set(.1,.945,.08),r.rotation.y=.45;const o=new S(new $(.1,.022,.032),Yt);o.position.set(.26,.95,.01),o.rotation.y=.45,t.add(i,s,a,r,o)}else if(e==="mill"){const i=new S(new ae(.32,.34,.08,18),Gt);i.position.y=.92;const s=new S(new ae(.26,.28,.16,18),Ge(10265254,.88));s.position.y=1.03;const a=new S(new ae(.22,.22,.14,18),Ge(12172994,.82));a.position.y=1.18;const r=new S(new ae(.024,.024,.18,8),Yt);r.position.set(.14,1.32,0),t.add(i,s,a,r)}else if(e==="jar")for(const[i,s,a,r]of[[-.18,0,1,13193792],[.2,.08,.78,6269083]]){const o=new S(new ae(.16*a,.2*a,.38*a,18),new wt({color:10641212,roughness:.36,clearcoat:.35}));o.position.set(i,.88+.19*a,s);const l=new S(new ae(.17*a,.18*a,.07*a,18),Ge(r,.9));l.position.set(i,.88+.37*a,s);const c=new S(new un(.165*a,.012,6,16),Ge(15254664,.8));c.rotation.x=Math.PI/2,c.position.set(i,.88+.345*a,s),t.add(o,l,c)}else if(e==="slicer"){const i=new S(new $(.42,.06,.34),Gt);i.position.set(-.14,.91,0);const s=new S(new $(.28,.14,.24),Ge(15067370,.28,.65));s.position.set(-.16,1,-.02);const a=new S(new ae(.14,.14,.02,20),Ge(13950434,.18,.88));a.rotation.x=Math.PI/2,a.position.set(-.16,1.05,.11);const r=new S(new $(.22,.03,.22),Ti);r.position.set(.02,.955,.12);const o=new S(new ae(.1,.12,.24,14),Yt);o.position.set(.25,1,-.04);const l=new S(new ae(.105,.105,.03,14),ki);l.position.set(.25,1.13,-.04);const c=new S(new ae(.014,.014,.18,8),Yt);c.position.set(.25,1.21,-.04),t.add(i,s,a,r,o,l,c)}else{const i=new S(new ae(.24,.2,.17,18),Ge(13204290,.26,.72));i.position.set(-.08,.96,0);const s=new S(new ae(.21,.21,.02,16),new wt({color:14237478,roughness:.12,clearcoat:.8}));s.position.set(-.08,1.04,0);const a=new S(new ae(.09,.06,.07,12),Ti);a.position.set(.26,.92,.12),t.add(i,s,a)}return t}if(n==="sink"){const i=new S(new $(.72,.1,.56),Ti);i.position.y=.88;const s=new S(new $(.6,.02,.44),new wt({color:8377068,roughness:.1,transparent:!0,opacity:.82}));s.position.y=.925;const a=new S(new ae(.024,.024,.28,10),gs);a.position.set(0,1.05,-.22);const r=new S(new un(.08,.02,8,12,Math.PI),gs);r.position.set(0,1.18,-.14),r.rotation.y=Math.PI/2;const o=new S(new ae(.036,.038,.12,10),Ge(6269083,.3));return o.position.set(.28,.95,-.16),t.add(i,s,a,r,o),t}if(e==="copperpot"){const i=new S(new ae(.32,.34,.08,18),Ge(3815478,.6));i.position.y=.91;const s=new S(new ae(.3,.25,.24,22),Ge(14456644,.22,.78));s.position.y=1.05;const a=new S(new ae(.27,.27,.03,20),new wt({color:14237220,roughness:.14,clearcoat:.75}));a.position.y=1.16;const r=new S(new ae(.075,.11,.38,16),Ge(15050068,.2,.8));r.position.y=1.28;const o=new S(new un(.055,.015,6,12),gs);o.position.set(-.31,1.07,0);const l=o.clone();l.position.x=.31,t.add(i,s,a,r,o,l)}else if(e==="claypot"){const i=new S(new ae(.26,.28,.05,16),Ge(3814706,.75));i.position.y=.9;const s=new S(new ae(.24,.21,.22,18),new wt({color:9327410,roughness:.42,clearcoat:.25}));s.position.y=1.02;const a=new S(new be(.23,16,10,0,Math.PI*2,0,Math.PI*.5),new wt({color:12678213,roughness:.36,clearcoat:.3}));a.position.y=1.1;const r=new S(new be(.045,10,8),Ge(5386267,.6));r.position.y=1.32,t.add(i,s,a,r)}else if(e==="oven"){const i=new S(new $(.86,.34,.78),Ge(12545360,.8));i.position.y=1.04;const s=new S(new be(.42,18,12,0,Math.PI*2,0,Math.PI*.55),Ge(13204316,.76));s.position.y=1.2;const a=new S(new ae(.18,.18,.22,14),Ge(2824979,.92));a.rotation.x=Math.PI/2,a.position.set(0,1.12,.34);const r=new S(new $(.28,.12,.04),Ge(16751678,.3,0,{emissive:16740384,emissiveIntensity:1.35}));r.position.set(0,1.06,.42);const o=new S(new ae(.08,.09,.52,12),Ge(7227192,.82));o.position.set(-.22,1.68,-.14),t.add(i,s,a,r,o)}else if(e==="fryer"){const i=new S(new $(.68,.24,.62),Ge(12371660,.24,.78));i.position.y=.98;const s=new S(new $(.56,.03,.5),new wt({color:15774256,roughness:.14,clearcoat:.8}));s.position.y=1.095;const a=new S(new $(.055,.045,.28),Ge(3813934,.6));a.position.set(0,1.135,.34),a.rotation.x=-.32,t.add(i,s,a)}else if(e==="grill"){const i=new S(new $(.8,.22,.6),Ge(4868686,.6,.45));i.position.y=.98;const s=new S(new $(.68,.04,.46),Ge(16739118,.4,0,{emissive:16734746,emissiveIntensity:1.05}));s.position.y=1.09,t.add(i,s);for(let a=0;a<4;a++){const r=new S(new ae(.012,.012,.58,6),gs);r.rotation.x=Math.PI/2,r.position.set(-.22+a*.145,1.145,0),t.add(r)}}else{const i=e==="noodle"?13620956:3093048,s=new S(new $(.72,.06,.68),Ge(4210756,.65,.4));s.position.y=.9;const a=new S(new ae(.32,.22,.19,20),Ge(i,.3,.72));a.position.y=1;const r=new S(new ae(.28,.28,.02,18),new wt({color:e==="noodle"?16313536:8145451,roughness:.18,clearcoat:.6}));r.position.y=1.08;const o=new S(new ae(.024,.028,.28,8),Yt);o.rotation.z=Math.PI*.36,o.position.set(.36,1.1,0),t.add(s,a,r,o)}return t}function ES(){const n=new De,e=[{x:6,w:6.2,h:4.8,wall:16444370,awning:13196876},{x:13.5,w:6.8,h:5.2,wall:15134694,awning:6269083},{x:21,w:6.5,h:4.6,wall:16244432,awning:14458956}];for(const r of e){const o=new S(new $(r.w,r.h,2.2),Ge(r.wall,.85));o.position.set(r.x,r.h/2,-2.6);const l=new S(new $(r.w+.4,.42,2.6),Ge(11035722,.8));l.position.set(r.x,r.h+.2,-2.5);const c=new S(new $(r.w-.8,.14,1.2),Ge(r.awning,.82));c.position.set(r.x,2.45,-1.05),c.rotation.x=.28,n.add(o,l,c);for(const d of[-r.w*.26,r.w*.26]){const f=new S(new $(1.1,1.2,.08),Ge(10471640,.25));f.position.set(r.x+d,3.6,-1.48);const u=new S(new $(1.24,1.34,.05),Ge(16512228,.8));u.position.set(r.x+d,3.6,-1.5),n.add(u,f)}}for(const r of[9.5,20.5]){const o=new S(new ae(.06,.09,3.2,8),Ge(3818048,.55,.6));o.position.set(r,1.6,3);const l=new S(new be(.18,12,10),Ge(16774356,.2,0,{emissive:16766340,emissiveIntensity:.7}));l.position.set(r,3.25,3),n.add(o,l)}const t=new De,i=new S(new $(.62,.88,.05),Gt);i.rotation.x=-.18,i.position.set(0,.44,.08);const s=new S(new $(.62,.88,.05),Gt);s.rotation.x=.18,s.position.set(0,.44,-.08);const a=new S(new Ft(.5,.66),Ge(2634798,.92));return a.position.set(0,.48,.115),a.rotation.x=-.18,t.add(i,s,a),t.position.set(16.7,.01,4.9),t.rotation.y=-.35,n.add(t),n}function TS(){const n=new De,e=Ge(9343380,.9);for(let o=0;o<8;o++){const l=o/8*Math.PI*2,c=new S(new Ga(.11,0),e);c.scale.set(1.2,.72,1),c.position.set(Math.cos(l)*.36,.06,Math.sin(l)*.36),c.castShadow=!0,c.receiveShadow=!0,n.add(c)}const t=new S(new ae(.24,.28,.05,12),Ge(16740902,.55,0,{emissive:16738336,emissiveIntensity:1.15}));t.position.y=.03,n.add(t);const i=Ge(7030571,.9);for(let o=0;o<3;o++){const l=o/3*Math.PI*2+.3,c=new S(new ae(.024,.03,1.12,7),i);c.position.set(Math.cos(l)*.22,.5,Math.sin(l)*.22),c.rotation.z=-Math.cos(l)*.36,c.rotation.x=Math.sin(l)*.36,c.castShadow=!0,n.add(c)}const s=new S(new ae(.24,.19,.22,18),Ge(3093304,.42,.7));s.position.y=.44,s.castShadow=!0;const a=new S(new ae(.2,.2,.025,16),new wt({color:14641973,roughness:.18,clearcoat:.65}));a.position.y=.54;const r=new S(new ae(.012,.012,.4,6),Ge(3817026,.4,.8));return r.position.y=.72,n.add(s,a,r),n}function Ys(n){n.traverse(e=>{if(!e.userData?.sharedAsset&&(e instanceof S||e instanceof dp)){e instanceof S&&e.geometry?.dispose();const t=Array.isArray(e.material)?e.material:[e.material];for(const i of t)!i||i.userData?.sharedMat||("map"in i&&i.map&&i.map instanceof fn&&i.map.dispose(),i.dispose())}})}function mm(n,e=14676472){const t=new Ia(n),i=new kr;i.background=new nt(e);const s=new S(new Ft(24,24),new Ht({color:16775920,side:Kt}));s.position.set(0,9,0),s.rotation.x=Math.PI/2;const a=new S(new be(3.2,12,10),new Ht({color:16773056}));a.position.set(-6,7,8);const r=new S(new Ft(24,24),new Ht({color:10074750,side:Kt}));r.position.set(0,-6,0),r.rotation.x=Math.PI/2,i.add(s,a,r);const o=t.fromScene(i,.04);return Ys(i),t.dispose(),o.texture}function ru(n,e=5024153){const t=new De,i=new Ze({color:9068347,roughness:.78}),s=new Ze({color:e,roughness:.56}),a=new S(new ae(.065,.08,1.95,10),i);a.position.set(-.62,.975,0),a.castShadow=!0;const r=a.clone();r.position.x=.62;const o=new S(new $(1.52,.14,.16),s);o.position.set(0,1.95,0),o.castShadow=!0;const l=document.createElement("canvas");l.width=512,l.height=128;const c=l.getContext("2d");c.fillStyle="#fdf4e1",c.fillRect(0,0,512,128),c.strokeStyle="#6d4c31",c.lineWidth=10,c.strokeRect(8,8,496,112),c.fillStyle="#2d4739",c.font='bold 46px system-ui, "PingFang SC", "Noto Sans CJK SC", sans-serif',c.textAlign="center",c.textBaseline="middle",c.fillText(n.slice(0,10),256,66);const d=new Qs(l);d.colorSpace=sn;const f=new S(new $(1.18,.34,.07),new Ze({map:d,roughness:.62}));f.position.set(0,1.62,0),f.castShadow=!0;const u=new S(new be(.11,12,10),new Ze({color:16773830,emissive:16765562,emissiveIntensity:.95,roughness:.3}));return u.position.set(.62,1.66,.12),t.add(a,r,o,f,u),t}function Ua(n,e="rgba(255, 250, 238, 0.92)",t="#2d241c"){const i=n.slice(0,18),s='bold 26px system-ui, "PingFang SC", "Noto Sans CJK SC", sans-serif',a=document.createElement("canvas");a.width=256,a.height=64;const r=a.getContext("2d");r.font=s;const o=r.measureText(i).width,l=Math.max(256,Math.min(540,Math.ceil(o+64))),c=64;a.width=l,a.height=c,r.clearRect(0,0,l,c);const d=24;r.fillStyle=e,r.beginPath(),r.moveTo(d+12,10),r.lineTo(l-12-d,10),r.quadraticCurveTo(l-12,10,l-12,10+d),r.lineTo(l-12,54-d),r.quadraticCurveTo(l-12,54,l-12-d,54),r.lineTo(d+12,54),r.quadraticCurveTo(12,54,12,54-d),r.lineTo(12,10+d),r.quadraticCurveTo(12,10,d+12,10),r.closePath(),r.fill(),r.strokeStyle="rgba(95, 68, 42, 0.28)",r.lineWidth=3,r.stroke(),r.fillStyle=t,r.font=s,r.textAlign="center",r.textBaseline="middle",r.fillText(i,l/2,33);const f=new Qs(a);f.colorSpace=sn;const u=new lp({map:f,transparent:!0,depthTest:!1}),h=new dp(u);return h.scale.set(l/256*1.4,.355,1),h.renderOrder=20,h}function ou(n){return n==="dish"||n==="drink"?"dish":n==="dirty_plate"?"dirty_plate":n==="seed"||n==="tool_farm"?"seed":"croissant"}function $t(n,e=.72,t=0,i){return new Ze({color:n,roughness:e,metalness:t,...i})}function AS(n){const e=new Ia(n),t=new kr;t.background=new nt(16182232);const i=new S(new Ft(20,20),new Ht({color:16775398,side:Kt}));i.position.set(0,8,0),i.rotation.x=Math.PI/2;const s=new S(new be(2.8,12,10),new Ht({color:16773056}));s.position.set(-4,5,9);const a=new S(new Ft(20,20),new Ht({color:14263922,side:Kt}));a.position.set(0,-6,0),a.rotation.x=Math.PI/2,t.add(i,s,a);const r=e.fromScene(t,.04);return Ys(t),e.dispose(),r.texture}function RS(n,e){const t=new kr;t.background=new nt(14609909),t.fog=new Ir(15919320,24,54),t.environment=AS(e),"environmentIntensity"in t&&(t.environmentIntensity=.42);const i=new Zd(16775920,14201480,1.32);t.add(i);const s=new Xd(16773067,2.8);s.position.set(10,14,21),s.target.position.set(15,0,9),s.castShadow=!0,s.shadow.mapSize.set(2048,2048),s.shadow.camera.near=2,s.shadow.camera.far=48,s.shadow.camera.left=-16,s.shadow.camera.right=16,s.shadow.camera.top=14,s.shadow.camera.bottom=-14,s.shadow.bias=-45e-5,t.add(s,s.target);const a=[];for(const O of n.lamps){const Y=new Nr(16766608,.95,8.5,1.6);Y.position.set(O.x,2.95,O.y),t.add(Y),a.push(Y)}const r=new De,o=new De;t.add(r,o);const l=sS(6,3.4),c=aS(2,1),d=dS(),f=lS(),u=hm(14,2),h=au(14,10),g=new S(new Ft(44,34),new Ze({map:h,roughness:.92}));g.rotation.x=-Math.PI/2,g.position.set(15.5,-.02,11),g.receiveShadow=!0,t.add(g);const v=new S(new Ft(34,3.2),new Ze({map:u,roughness:.86}));v.rotation.x=-Math.PI/2,v.position.set(15.5,.005,4.2),v.receiveShadow=!0,t.add(v);const m=new S(new $(34,.24,2.4),$t(12944748,.82));m.position.set(15.5,.1,1.6),m.receiveShadow=!0,t.add(m);const p=new S(new $(34,.02,.16),$t(16238932,.65));p.position.set(15.5,.22,.55),t.add(p);for(const O of[-.15,.25]){const Y=new S(new $(34,.06,.08),$t(8160394,.45,.45));Y.position.set(15.5,.03,O),t.add(Y)}t.add(ES());const y=new S(new $(15.2,.06,8),new Ze({map:l.map,bumpMap:l.bumpMap,bumpScale:.02,roughness:.56}));y.position.set(15,.01,9.5),y.receiveShadow=!0,t.add(y);const x=new S(new Ft(4.4,2.6),new Ze({map:d.map,bumpMap:d.bumpMap,bumpScale:.015,roughness:.92}));x.rotation.x=-Math.PI/2,x.position.set(10.6,.046,11.2),x.receiveShadow=!0,t.add(x);const w=new wt({color:7259101,roughness:.12,clearcoat:.7,transparent:!0,opacity:.9}),A=new S(new $(5,.05,3),w);A.position.set(20,.01,17),t.add(A);const b=new S(new $(2.2,.05,16),w);b.position.set(28.5,.01,13.5),t.add(b);const _=new S(new $(3.6,.14,2.2),$t(12684892,.72));_.position.set(28.5,.08,17.5),_.castShadow=!0,_.receiveShadow=!0,t.add(_);const M=new Ze({map:c.map,bumpMap:c.bumpMap,bumpScale:.016,roughness:.76}),C=$t(14000744,.6);function R(O,Y,I,H,J=3.2,re=t){const oe=new S(new $(I,J,H),M);oe.position.set(O,J/2,Y),oe.castShadow=!0,oe.receiveShadow=!0,re.add(oe)}t.add(oc(10.5,5.85,5,M,f,1)),R(7.78,5.85,.56,.3,3.2),R(13.25,5.85,.56,.3,3.2),t.add(xd(15,5.85)),R(19.45,5.85,5.9,.3,3.2),r.add(oc(10.5,13.15,6,M,f,-1)),r.add(xd(15,13.15)),r.add(oc(19.5,13.15,6,M,f,-1));const L=new S(new $(15.2,.12,.32),C);L.position.set(15,.08,13.15),L.receiveShadow=!0,t.add(L),R(7.55,9.5,.3,7.6),R(22.45,9.5,.3,7.6);const U=$t(12946770,.65),P=new S(new $(5.9,.14,.06),U);P.position.set(10.5,.1,6.02);const N=P.clone();N.position.set(19.45,.1,6.02),t.add(P,N);const V=_h("bakery");V.position.set(17.95,2.02,6.05);const G=_h("kitchen");G.position.set(20.32,2.02,6.05);const D=bS();D.position.set(15,2.94,6.03),D.scale.setScalar(.86);const X=vo(0,.44,.56);X.position.set(13.2,1.98,6.02);const W=vo(1,.58,.68);W.rotation.y=Math.PI/2,W.position.set(7.73,2.15,9.45);const j=vo(2,.44,.52);j.rotation.y=Math.PI/2,j.position.set(7.73,1.72,10.18);const le=vo(3,.48,.56);le.rotation.y=Math.PI/2,le.position.set(7.73,2.28,8.75);const ve=gh();ve.rotation.y=Math.PI/2,ve.position.set(7.82,1.38,9.45);const tt=gh();tt.position.set(19.1,1.16,6.14),tt.scale.setScalar(1.08),t.add(V,G,D,X,W,j,le,ve,tt);const ee=new S(new Ft(15.2,7.6),$t(16512230,.9));ee.rotation.x=Math.PI/2,ee.position.set(15,3.24,9.5),ee.castShadow=!1,o.add(ee);for(const O of[9.6,12.6,15.6,18.6,21]){const Y=new S(new $(.18,.16,7.6),C);Y.position.set(O,3.16,9.5),Y.castShadow=!1,o.add(Y)}for(const O of n.lamps){const Y=new S(new ae(.28,.3,.06,20),C);Y.position.set(O.x,3.2,O.y);const I=new S(new be(.23,18,12,0,Math.PI*2,0,Math.PI*.55),$t(16774876,.35,0,{emissive:16766340,emissiveIntensity:.92}));I.rotation.x=Math.PI,I.position.set(O.x,3.18,O.y),o.add(Y,I)}const _e=document.createElement("canvas");_e.width=128,_e.height=256;const Me=_e.getContext("2d"),Oe=Me.createLinearGradient(0,0,128,0);Oe.addColorStop(0,"rgba(255,238,184,0)"),Oe.addColorStop(.28,"rgba(255,238,184,0.85)"),Oe.addColorStop(.5,"rgba(255,238,184,1)"),Oe.addColorStop(.72,"rgba(255,238,184,0.85)"),Oe.addColorStop(1,"rgba(255,238,184,0)"),Me.fillStyle=Oe,Me.fillRect(0,0,128,256),Me.globalCompositeOperation="destination-in";const pe=Me.createLinearGradient(0,0,0,256);pe.addColorStop(0,"rgba(255,255,255,0)"),pe.addColorStop(.22,"rgba(255,255,255,0.9)"),pe.addColorStop(.78,"rgba(255,255,255,0.55)"),pe.addColorStop(1,"rgba(255,255,255,0)"),Me.fillStyle=pe,Me.fillRect(0,0,128,256);const qe=new Qs(_e),Bt=new Ht({map:qe,transparent:!0,opacity:.14,depthWrite:!1,blending:fc,side:Kt}),Fe=[];for(const O of[10.4,15,19.3]){const Y=new S(new Ft(2.6,4.6),Bt);Y.position.set(O,1.55,11.1),Y.rotation.set(-.55,.35,.25),t.add(Y),Fe.push(Y)}const _t=_o(1);_t.rotation.y=Math.PI/2,_t.position.set(7.92,.04,7.6);const Rt=_o(2);Rt.rotation.y=Math.PI/2,Rt.position.set(7.92,.04,11.35);const at=_o(3);at.rotation.y=-Math.PI/2,at.position.set(22.08,.04,8.6);const qt=_o(4);qt.rotation.y=-Math.PI/2,qt.position.set(22.08,.04,11.65),t.add(_t,Rt,at,qt);function Pt(O,Y,I=1){const H=new De,J=new S(new ae(.24,.17,.38,16),$t(16249318,.58));J.position.y=.19,J.castShadow=!0;const re=new S(new ae(.22,.22,.03,14),$t(5387810,.95));re.position.y=.37;const oe=new S(new ae(.03,.042,1.15,8),$t(8148020,.85));oe.position.y=.82,H.add(J,re,oe);const he=$t(5209660,.52);for(let ke=0;ke<9;ke++){const se=ke/9*Math.PI*2,Qe=.72+ke%3*.26,Ce=new S(new be(.22,12,8),he);Ce.scale.set(1.25,.24,.82),Ce.position.set(Math.cos(se)*.24,Qe,Math.sin(se)*.24),Ce.rotation.set(.2,-se,Math.cos(se)*.35),Ce.castShadow=!0,H.add(Ce)}H.scale.setScalar(I),H.position.set(O,.04,Y),t.add(H)}Pt(8.42,9.75,.86),Pt(21.45,6.55,.96),Pt(16.75,6.45,.82),Pt(8.55,12.55,.92);for(const O of n.trees){const Y=new S(new ae(.18,.24,1.6,8),$t(9068347,.85));Y.position.set(O.x,.8,O.y),Y.castShadow=!0;const I=new S(new be(1.18,16,12),$t(7186003,.82));I.position.set(O.x,2.25,O.y),I.castShadow=!0,t.add(Y,I)}const mn=rc({frontStyle:"cubby"});mn.position.set(12,.04,9);const It=SS();It.position.set(0,.88,0),mn.add(It),t.add(mn);const on=new De,Vt=new S(new ae(.42,.4,.045,20),C);Vt.position.y=.36,Vt.receiveShadow=!0,Vt.castShadow=!0,on.add(Vt);const Mn=new ae(.032,.024,.34,10),Un=$t(11895373,.68);for(const[O,Y]of[[-.24,-.24],[.24,-.24],[-.24,.24],[.24,.24]]){const I=new S(Mn,Un);I.position.set(O,.17,Y),I.castShadow=!0,on.add(I)}const ln=new S(new $(.58,.028,.44),C);ln.position.y=.395,ln.rotation.y=.22,ln.receiveShadow=!0,ln.castShadow=!0,on.add(ln);for(const[O,Y,I]of[["donut",-.14,-.08],["cookie",.14,-.05],["cupcake",.01,.1]]){const H=Pn(O);H.scale.setScalar(.88),H.position.set(Y,.41,I),on.add(H)}on.position.set(11.85,.04,11.95),t.add(on);const z=new Map,gn=new Map,Ct=[];function kt(O,Y){O.itemsGroup.clear();const I=Math.max(0,Math.min(O.capacity,Y));for(let J=0;J<I;J++){const re=O.slots[J];if(!re)continue;const oe=Pn(O.foodKind);oe.position.copy(re),oe.rotation.y=(J*37%10-5)*.04,O.itemsGroup.add(oe)}const H=O.plaqueMat.map;O.plaqueMat.map=pm(O.icon,O.itemName,I,O.capacity),O.plaqueMat.needsUpdate=!0,H?.dispose()}for(const O of n.props)if(!(O.kind==="water"||O.kind==="bridge")){if(O.kind==="plot"){const Y=n.crops.find(H=>`plot_${H.x}_${H.y}`===O.id),I=new S(new $(.92,.12,.92),$t(Y?.watered?7029542:10185539,.9));if(I.position.set(O.x,.04,O.y),I.receiveShadow=!0,Y&&Y.stage>=1){const H=Y.stage===2?Y.crop==="potato"?(()=>{const J=new De;for(const[re,oe,he]of[[-.14,-.06,.11],[.12,.08,.12],[.02,-.14,.09]]){const ke=new S(new be(he,10,8),$t(13212766,.8));ke.scale.set(1.2,.8,.95),ke.position.set(re,.06,oe),J.add(ke)}return J})():Pn("tomato"):new S(new be(.14,10,8),$t(6925392,.72));H.position.set(0,.1,0),I.add(H)}t.add(I),z.set(O.id,I);continue}if(O.kind==="tray"){const Y=O.id.includes("cupcake")?"cupcake":O.id.includes("waffle")?"waffle":O.id.includes("tomato")?"tomato":"croissant",I=Y==="cupcake"?"🧁":Y==="waffle"?"🧇":Y==="tomato"?"🍅":"🥐",H=rc({frontStyle:"medallion",medallionKind:Y==="cupcake"?"cupcake":Y==="waffle"?"waffle":Y==="tomato"?"tomato":"croissant"});H.position.set(O.x,.04,O.y);const J=wS(H,O,Y,I);kt(J,O.trayInfo?.count??8),gn.set(O.id,J),t.add(H),z.set(O.id,H);continue}if(O.kind==="stove"&&O.stationId==="campfire"){const Y=TS();Y.position.set(O.x,.02,O.y),t.add(Y);const I=new S(new be(.1,8,8),new Ht({color:16775920,transparent:!0,opacity:.34}));I.position.set(O.x,.95,O.y),t.add(I),Ct.push({mesh:I,baseX:O.x,baseZ:O.y,phase:O.x*1.1+O.y}),z.set(O.id,Y);continue}if(O.kind==="prep"||O.kind==="stove"||O.kind==="sink"){const Y=rc({frontStyle:O.kind==="prep"||O.x%2===0?"drawers":"cubby"});if(Y.position.set(O.x,.04,O.y),Y.add(MS(O.kind,O.stationId)),O.kind==="stove"){const I=new S(new be(.11,8,8),new Ht({color:16775920,transparent:!0,opacity:.36}));I.position.set(O.x,1.38,O.y),t.add(I),Ct.push({mesh:I,baseX:O.x,baseZ:O.y,phase:O.x*1.3+O.y})}t.add(Y),z.set(O.id,Y);continue}if(O.kind==="table_order"||O.kind==="table_dirty"||O.kind==="table_empty"){const Y=mh(O.kind==="table_dirty"?"dirty":"lamp");Y.position.set(O.x,.04,O.y),t.add(Y),z.set(O.id,Y);continue}if(O.kind==="sign"||O.kind==="board"){const Y=new De,I=new S(new $(.12,1.35,.12),$t(9330747,.76));I.position.y=.675;const H=new S(new $(.92,.62,.08),$t(O.kind==="sign"?16182228:13013596,.7));H.position.y=1.25,H.castShadow=!0,Y.add(I,H),Y.position.set(O.x,.02,O.y),t.add(Y),z.set(O.id,Y);continue}if(O.kind==="portal"){const Y=ru(O.label,6269083);Y.position.set(O.x,.02,O.y),O.id==="bridge_east"&&(Y.rotation.y=-Math.PI/2),t.add(Y),z.set(O.id,Y)}}const me=new Ht({color:3794783,transparent:!0,opacity:.48,depthWrite:!1}),Et=new De;Et.visible=!1,t.add(Et);function Xe(O){Et.clear();const Y=Pn(O);Y.traverse(I=>{I instanceof S&&(I.material=me,I.castShadow=!1)}),Y.scale.setScalar(1.22),Et.add(Y)}let Ye=null;const k=new S(new Va(.46,.57,32),new Ht({color:3794783,transparent:!0,opacity:.78,side:Kt}));k.rotation.x=-Math.PI/2,k.position.y=.065,k.visible=!1,t.add(k);const E=[];function Z(O,Y,I,H){const J=Pn(I);J.position.copy(O),t.add(J);const re=new F(Y.x,Y.kind==="tray"?1.04:1.08,Y.y);E.push({mesh:J,start:O.clone(),end:re,t:0,duration:.28,onDone:H})}function ce(O){const Y=gn.get(O.id);!Y||!O.trayInfo||kt(Y,O.trayInfo.count)}function ie(O,Y){const I=n.crops.find(J=>J.x===O&&J.y===Y),H=z.get(`plot_${O}_${Y}`);if(!(!I||!(H instanceof S))){H.material instanceof Ze&&H.material.color.setHex(I.watered?7029542:10185539);for(const J of[...H.children])H.remove(J),Ys(J);if(I.stage>=1){const J=I.stage===2?I.crop==="potato"?(()=>{const re=new De;for(const[oe,he,ke]of[[-.14,-.06,.11],[.12,.08,.12],[.02,-.14,.09]]){const se=new S(new be(ke,10,8),$t(13212766,.8));se.scale.set(1.2,.8,.95),se.position.set(oe,.06,he),re.add(se)}return re})():Pn("tomato"):new S(new be(.14,10,8),$t(6925392,.72));J.position.set(0,.1,0),H.add(J)}}}function fe(O){const Y=n.props.find(J=>J.id===O);if(!Y)return;const I=z.get(O);I&&(t.remove(I),Ys(I));const H=mh(Y.kind==="table_dirty"?"dirty":"lamp");H.position.set(Y.x,.04,Y.y),t.add(H),z.set(O,H)}function ge(O,Y,I,H,J){if(!O){Et.visible=!1,k.visible=!1;return}if(k.visible=H==="3p",k.visible){k.position.set(O.x,.065,O.y);const oe=1+Math.sin(J*5)*.06;k.scale.set(oe,oe,1)}if(O.kind==="tray"||O.kind==="prep"||O.kind==="stove"||O.kind==="table_order"||O.kind==="sink"){const oe=gn.get(O.id),he=oe?oe.foodKind:I??ou(Y);Ye!==he&&(Xe(he),Ye=he),Et.visible=!0;let ke=O.x,se=O.kind==="table_order"?.85:O.stationId==="campfire"?.65:1.04,Qe=O.y;if(oe&&O.trayInfo){const Ce=Math.min(oe.capacity-1,Math.max(0,O.trayInfo.count)),ye=oe.slots[Ce];ye&&(ke=O.x+ye.x,se=.04+ye.y+.025,Qe=O.y+ye.z)}Et.position.set(ke,se+Math.sin(J*4)*.032,Qe),Et.rotation.y=J*1.1}else Et.visible=!1}function te(O,Y,I){I==="day"?(s.color.setHex(16773067),s.intensity=2.85,i.intensity=1.32,t.background.setHex(14609909),a.forEach(H=>H.intensity=.92),Fe.forEach(H=>H.material.opacity=.14)):I==="dusk"?(s.color.setHex(16760706),s.intensity=2.15,i.intensity=.98,t.background.setHex(16043944),a.forEach(H=>H.intensity=1.8),Fe.forEach(H=>H.material.opacity=.09)):(s.color.setHex(10467552),s.intensity=.85,i.intensity=.58,t.background.setHex(2766157),a.forEach(H=>H.intensity=3),Fe.forEach(H=>H.material.opacity=0));for(const H of Ct){const J=((Y*.7+H.phase)%1+1)%1,re=H.baseZ>=14?.62:1.22;H.mesh.position.set(H.baseX+Math.sin(Y*2+H.phase)*.07,re+J*.72,H.baseZ+Math.cos(Y*1.7+H.phase)*.06);const oe=.65+J*.95;H.mesh.scale.setScalar(oe),H.mesh.material.opacity=(1-J)*.34}for(let H=E.length-1;H>=0;H--){const J=E[H];J.t+=O;const re=Math.min(1,J.t/J.duration);J.mesh.position.lerpVectors(J.start,J.end,re),J.mesh.position.y+=Math.sin(re*Math.PI)*.55,J.mesh.rotation.y+=O*7,re>=1&&(t.remove(J.mesh),J.onDone?.(),E.splice(H,1))}}function ne(O,Y){r.visible=!O,o.visible=!Y,Fe.forEach(I=>I.visible=!Y)}return{zoneId:"bakery_main",map:n,scene:t,entityMeshes:z,ghostGroup:Et,groundRing:k,setCutaway:ne,updateTrayVisual:ce,updateCropVisual:ie,updateTableVisual:fe,spawnFlyToTarget:Z,setHighlight:ge,updateEffects:te}}function dt(n,e=.78,t=0,i){return new Ze({color:n,roughness:e,metalness:t,...i})}function CS(){const n=new De,e=new S(new ae(.16,.24,1.5,8),dt(8147763,.88));e.position.y=.75,e.castShadow=!0,n.add(e);for(let t=0;t<3;t++){const i=new S(new Ln(1.18-t*.24,1.45-t*.16,9),dt(4619340+t*725512,.82));i.position.y=1.65+t*.82,i.castShadow=!0,n.add(i)}return n}function PS(n=11103301){const e=new De,t=new S(new ae(.16,.18,.92,10),dt(8082485,.92));t.rotation.z=Math.PI/2,t.position.y=.14,t.castShadow=!0;const i=new S(new be(.22,10,8),dt(6921036,.88));i.scale.set(1.6,.45,.9),i.position.set(.08,.22,.02),e.add(t,i);for(const[s,a,r]of[[-.22,.08,1],[.08,.12,1.25],[.28,-.05,.82]]){const o=new S(new ae(.05*r,.065*r,.24*r,8),dt(16116437,.72));o.position.set(s,.26+.08*r,a);const l=new S(new be(.14*r,12,8,0,Math.PI*2,0,Math.PI*.62),dt(n,.56));l.position.set(s,.36+.1*r,a),l.castShadow=!0,e.add(o,l)}return e}function IS(){const n=new De,e=new S(new ae(.18,.25,1.6,8),dt(8542006,.86));e.position.y=.8,e.castShadow=!0;const t=new S(new be(1.18,14,12),dt(6069065,.82));t.position.y=2.18,t.castShadow=!0,n.add(e,t);const i=dt(14436920,.38);for(const[r,o,l]of[[-.65,2,.76],[.45,2.35,.85],[.12,1.75,.92],[-.3,2.55,.72],[.75,2.05,.45]]){const c=new S(new be(.11,10,8),i);c.position.set(r,o,l),n.add(c)}const s=new S(new ae(.32,.24,.32,12),dt(12947538,.8));s.position.set(.45,.16,.65),s.castShadow=!0;const a=new S(new be(.11,10,8),i);return a.position.set(.45,.34,.65),n.add(s,a),n}function kS(){const n=new De,e=dt(15787214,.74),t=new S(new ae(1.22,1.38,.28,18),e);t.position.y=.14,t.receiveShadow=!0,t.castShadow=!0;const i=new S(new ae(.66,.78,.56,16),e);i.position.y=.54,i.castShadow=!0;const s=new S(new ae(.56,.38,.42,14),dt(13144143,.82));s.position.y=1.02,s.castShadow=!0;const a=new S(new be(.24,12,10),dt(15042354,.52));a.scale.set(1.15,.85,1.15),a.position.set(-.18,1.28,.04);const r=new S(new be(.14,10,8),dt(14176060,.4));r.position.set(.2,1.26,.14);const o=new S(new Ln(.16,.46,8),dt(15254616,.78));o.position.set(.12,1.36,-.16),o.rotation.z=-.25,n.add(t,i,s,a,r,o),[8571264,15906155,14184012,9226728].forEach((u,h)=>{const g=h/4*Math.PI*2+Math.PI/4,v=new S(new ae(.12,.15,1.1,8),e);v.position.set(Math.cos(g)*1.12,.58,Math.sin(g)*1.12),v.castShadow=!0;const m=new S(new ll(.14,0),dt(u,.25,.15,{emissive:u,emissiveIntensity:.7}));m.position.set(Math.cos(g)*1.12,1.3,Math.sin(g)*1.12),n.add(v,m)});const c=new Ht({color:16771222,transparent:!0,opacity:.85}),d=[];for(let u=0;u<6;u++){const h=new S(new be(.055,8,8),c);n.add(h),d.push(h)}const f=Ua("四季丰收花篮祭坛","rgba(255, 248, 224, 0.94)","#4c381f");return f.position.set(0,2.25,0),n.add(f),{group:n,motes:d}}function LS(){const n=new De,e=new S(new be(.1,10,8,0,Math.PI*2,0,Math.PI/2),dt(14436920,.35)),t=new S(new be(.1,10,8,0,Math.PI*2,Math.PI/2,Math.PI/2),dt(16775920,.35)),i=new S(new ae(.015,.015,.24,6),dt(15913307,.4));i.position.y=.16;const s=new S(new Va(.18,.25,20),new Ht({color:16777215,transparent:!0,opacity:.55,side:Kt}));return s.rotation.x=-Math.PI/2,s.position.y=.02,n.add(e,t,i,s),n}function NS(){const n=new De,e=dt(8949654,.86);for(const[i,s,a,r,o,l]of[[0,.16,0,.62,.38,.52],[.52,.12,-.35,.42,.28,.38],[-.44,.1,.28,.36,.22,.34]]){const c=new S(new Ga(.55,0),e);c.scale.set(r,o,l),c.position.set(i,s,a),c.castShadow=!0,c.receiveShadow=!0,n.add(c)}const t=new S(new ll(.08,0),dt(15235924,.6));return t.scale.set(1.2,.4,1.2),t.position.set(-.28,.18,.18),n.add(t),n}function DS(){const n=new De,e=dt(6055536,.9);for(const[s,a,r,o,l,c]of[[-.95,.72,-.1,.85,1.25,.85],[.95,.72,-.1,.85,1.25,.85],[0,1.48,-.12,1.55,.68,.92]]){const d=new S(new Ga(.9,1),e);d.scale.set(o,l,c),d.position.set(s,a,r),d.castShadow=!0,n.add(d)}const t=new S(new Ha(1.15,20),new Ht({color:6479103,transparent:!0,opacity:.72}));t.rotation.x=-Math.PI/2,t.position.set(0,.035,.65);const i=new Nr(7068927,.65,5.5,1.8);return i.position.set(0,.85,.5),n.add(t,i),n}function US(){const n=new De,e=new S(new $(2.85,.42,1.28),dt(11038526,.72));e.position.y=.2,e.castShadow=!0;const t=new S(new Ln(.66,.9,4),dt(11038526,.72));t.rotation.set(0,Math.PI/4,-Math.PI/2),t.scale.set(.46,1,1.35),t.position.set(1.82,.22,0);const i=new S(new $(2.45,.08,1.08),dt(14198382,.62));i.position.y=.42;const s=new S(new $(1.85,.1,1.26),dt(16511711,.72));s.position.set(-.1,1.28,0),s.castShadow=!0;for(const[r,o]of[[-.92,-.54],[.72,-.54],[-.92,.54],[.72,.54]]){const l=new S(new ae(.035,.04,.86,6),dt(8147763,.8));l.position.set(r,.84,o),n.add(l)}const a=new S(new be(.11,10,8),dt(16773316,.25,0,{emissive:16764008,emissiveIntensity:1.1}));return a.position.set(1.22,.95,0),n.add(e,t,i,s,a),n}function OS(){const n=new De,e=dt(7164018,.8),t=dt(7186034,.76),i=new S(new ae(.11,.14,2.25,8),e);i.position.set(-.82,1.12,0),i.rotation.z=-.06;const s=new S(new ae(.11,.14,2.25,8),e);s.position.set(.82,1.12,0),s.rotation.z=.06;const a=new S(new un(.84,.11,8,18,Math.PI),e);a.position.set(0,1.98,0);const r=new S(new un(.88,.06,6,16,Math.PI*.95),t);r.position.set(0,2.04,.08);const o=new S(new Ha(.84,20),new Ht({color:13283573,transparent:!0,opacity:.48,side:Kt}));o.position.set(0,1.24,0);const l=new Ht({color:15127807,transparent:!0,opacity:.85}),c=[];for(let f=0;f<6;f++){const u=new S(new be(.06,8,8),l);n.add(u),c.push(u)}const d=Ua("食野香雾（可选支线）","rgba(244, 236, 255, 0.92)","#4e3375");return d.position.set(0,3.05,0),n.add(i,s,a,r,o,d),{group:n,glow:o,motes:c}}function FS(n,e){const t=new kr;t.background=new nt(14479350),t.fog=new Ir(15853780,24,56),t.environment=mm(e,14479350),"environmentIntensity"in t&&(t.environmentIntensity=.45);const i=new Zd(16775398,9349485,1.32),s=new Xd(16773064,2.7);s.position.set(-12,22,16),s.castShadow=!0,s.shadow.mapSize.set(2048,2048),s.shadow.camera.left=-22,s.shadow.camera.right=22,s.shadow.camera.top=20,s.shadow.camera.bottom=-20,s.shadow.camera.near=2,s.shadow.camera.far=65,s.shadow.bias=-5e-4,s.shadow.normalBias=.025,s.target.position.set(17,0,12),t.add(i,s,s.target);const a=new S(new Ft(54,48),new Ze({map:au(8,7),roughness:.94}));a.rotation.x=-Math.PI/2,a.position.set(12,-.02,12),a.receiveShadow=!0,t.add(a);const r=new S(new $(3.8,.14,24),dt(15917764,.9));r.position.set(24.1,-.04,12.2),r.receiveShadow=!0,t.add(r);const o=new wt({color:5220546,roughness:.1,clearcoat:.9,transparent:!0,opacity:.85}),l=new wt({color:2981534,roughness:.12,clearcoat:.85,transparent:!0,opacity:.9}),c=new S(new Ft(5.2,34),o);c.rotation.x=-Math.PI/2,c.position.set(28.2,-.01,12.5);const d=new S(new Ft(16,36),l);d.rotation.x=-Math.PI/2,d.position.set(38.8,-.02,12.5),t.add(c,d);const f=new S(new Ft(15.2,5.2),o);f.rotation.x=-Math.PI/2,f.position.set(14,.01,4.2),t.add(f);const u=dt(9340540,.88);for(const[G,D,X,W,j,le]of[[10.2,1.5,1.4,2.2,1.9,1.5],[14,2.2,.8,3,2.7,1.8],[17.8,1.6,1.4,2.4,2,1.6],[7.4,.9,2.8,1.5,1.1,1.2],[20.8,.85,3,1.4,1,1.3]]){const ve=new S(new Ga(1.1,1),u);ve.scale.set(W,j,le),ve.position.set(G,D,X),ve.castShadow=!0,ve.receiveShadow=!0,t.add(ve)}const h=new S(new Ft(2.8,4.4),new Ht({color:15137023,transparent:!0,opacity:.72,side:Kt}));h.position.set(14,2.2,2.35),h.rotation.x=-.18,t.add(h);const g=[];for(let G=0;G<6;G++){const D=new S(new be(.42,10,8),new Ht({color:15793151,transparent:!0,opacity:.36}));t.add(D),g.push({mesh:D,phase:G/6})}const v=new De,m=new S(new $(5.2,.16,3),dt(12946770,.72));m.position.set(2.2,.08,12),m.receiveShadow=!0,v.add(m);for(const G of[10.6,13.4]){const D=new S(new $(5.2,.12,.12),dt(9068347,.78));D.position.set(2.2,.75,G),v.add(D)}t.add(v);const p=new S(new $(7.2,.18,2.4),dt(12157516,.74));p.position.set(27.2,.14,13.5),p.receiveShadow=!0,p.castShadow=!0,t.add(p);const y=dt(7228208,.88);for(const G of[24.2,26.2,28.2,30.2])for(const D of[12.45,14.55]){const X=new S(new ae(.11,.12,1.35,8),y);X.position.set(G,-.1,D),X.castShadow=!0,t.add(X)}const x=US();x.position.set(29.5,-.02,16.4),x.rotation.y=-.12,t.add(x);const w=NS();w.position.set(25.6,0,19.3),t.add(w);const A=DS();A.position.set(8,.02,5.3),t.add(A);const b=[];for(const G of n.lamps){const D=new S(new ae(.05,.06,1.85,8),y);D.position.set(G.x,.925,G.y);const X=new S(new be(.14,10,8),dt(16773572,.28,0,{emissive:16764526,emissiveIntensity:1}));X.position.set(G.x,1.92,G.y);const W=new Nr(16765578,.55,7,1.8);W.position.set(G.x,1.9,G.y),t.add(D,X,W),b.push(W)}n.trees.forEach((G,D)=>{const X=D%2===0?CS():(()=>{const W=new De,j=new S(new ae(.18,.24,1.6,8),dt(8542006,.86));j.position.y=.8,j.castShadow=!0;const le=new S(new be(1.22,14,12),dt(7186003,.82));return le.position.y=2.25,le.castShadow=!0,W.add(j,le),W})();X.position.set(G.x,0,G.y),t.add(X)});const _={fish_stream:{x:14,z:5.6},fish_shoal:{x:26.2,z:19},fish_pier:{x:31.3,z:13.5},fish_cave:{x:8,z:6.2}},M=new Map,C=[];let R=[],L=null,U=[];for(const G of n.props){if(G.kind==="portal"){const D=ru(G.label,6269083);D.position.set(G.x,.02,G.y),D.rotation.y=Math.PI/2,t.add(D),M.set(G.id,D);continue}if(G.kind==="water"){const D=LS(),X=_[G.id]??{x:G.x,z:G.y};D.position.set(X.x,.04,X.z),t.add(D),C.push({group:D,baseY:.04,phase:X.x*.7+X.z*.3}),M.set(G.id,D);continue}if(G.kind==="shiye_rift"){const D=OS();D.group.position.set(G.x,.02,G.y),D.group.rotation.y=.28,t.add(D.group),L=D.glow,U=D.motes,M.set(G.id,D.group);continue}if(G.kind==="forage"){const D=G.id==="forage_apple"?IS():PS(G.id==="forage_mushroom_1"?10839357:14470326);D.position.set(G.x,.02,G.y),t.add(D),M.set(G.id,D);continue}if(G.kind==="altar"){const D=kS();D.group.position.set(G.x,.02,G.y),t.add(D.group),R=D.motes,M.set(G.id,D.group)}}const P=new S(new Va(.46,.58,32),new Ht({color:3794783,transparent:!0,opacity:.8,side:Kt}));P.rotation.x=-Math.PI/2,P.position.y=.08,P.visible=!1,t.add(P);function N(G,D,X,W,j){if(P.visible=!!(G&&W==="3p"),P.visible&&G){P.position.set(G.x,G.id==="fish_pier"?.24:.08,G.y);const le=1+Math.sin(j*5)*.06;P.scale.set(le,le,1)}}function V(G,D,X){X==="day"?(s.color.setHex(16773064),s.intensity=2.7,i.intensity=1.32,t.background.setHex(14479350),t.fog.color.setHex(15853780),b.forEach(W=>W.intensity=.35)):X==="dusk"?(s.color.setHex(16759936),s.intensity=2,i.intensity=.96,t.background.setHex(15779742),t.fog.color.setHex(15253400),b.forEach(W=>W.intensity=1.55)):(s.color.setHex(10467552),s.intensity=.82,i.intensity=.56,t.background.setHex(2109511),t.fog.color.setHex(2240581),b.forEach(W=>W.intensity=2.6));for(const W of g){const j=((D*.5+W.phase)%1+1)%1;W.mesh.position.set(14+Math.sin(D*1.4+W.phase*12)*1.2,.3+j*1.35,2.75+j*1.15);const le=.7+j*1.3;W.mesh.scale.setScalar(le),W.mesh.material.opacity=(1-j)*.36}h.material.opacity=.62+Math.sin(D*8)*.1;for(const W of C)W.group.position.y=W.baseY+Math.sin(D*3.1+W.phase)*.055;x.position.y=-.02+Math.sin(D*1.4)*.06,x.rotation.z=Math.sin(D*1.1)*.045,x.rotation.x=Math.cos(D*.9)*.025,R.forEach((W,j)=>{const le=D*.85+j/Math.max(1,R.length)*Math.PI*2;W.position.set(Math.cos(le)*.72,1.42+Math.sin(D*2.2+j)*.18,Math.sin(le)*.72)}),L&&(L.material.opacity=.4+Math.sin(D*2.1)*.14),U.forEach((W,j)=>{const le=D*.75+j/Math.max(1,U.length)*Math.PI*2;W.position.set(Math.cos(le)*.68,1.35+Math.sin(D*2.4+j)*.5,Math.sin(le)*.36)})}return{zoneId:"forest_stream",map:n,scene:t,entityMeshes:M,setCutaway:()=>{},setHighlight:N,updateEffects:V}}function BS(n,e){let t=(e-n+Math.PI)%(Math.PI*2);return t<0&&(t+=Math.PI*2),t-Math.PI}function vh(n,e){const t=n.role.split(/[兼（(]/)[0]?.slice(0,5)??"",i=e?`🎂 ${n.name} · ${t}`:`${n.name} · ${t}`,r=Ua(i,e?"rgba(255, 232, 168, 0.96)":"rgba(255, 250, 238, 0.92)",e?"#6a3c0c":"#2d241c");return r.position.set(0,1.92,0),r}class zS{entries=new Map;constructor(){for(const e of hn.npcDetails){if(e.modelKind!=="human")continue;const t=Ea({hair:e.palette.hair,top:e.palette.top,apron:e.palette.apron,bottom:e.palette.bottom,accent:e.palette.accent,beret:e.palette.beret}),i=vh(e,!1);t.root.add(i),t.root.userData.npcId=e.id,this.entries.set(e.id,{detail:e,model:t,nametag:i,birthdayMode:!1,curX:e.schedules.day.x,curZ:e.schedules.day.y,initialized:!1,mountedZone:null})}}sync(e,t,i,s,a,r){for(const o of this.entries.values()){const l=fl(o.detail.id,i);if(!!!(l&&l.zoneId===e)||!l){o.model.root.parent&&o.model.root.parent.remove(o.model.root),o.mountedZone=null;continue}o.model.root.parent!==t&&(o.model.root.parent&&o.model.root.parent.remove(o.model.root),t.add(o.model.root),o.initialized=!1,o.mountedZone=e);const d=Zi(o.detail.id,i);d!==o.birthdayMode&&(o.birthdayMode=d,o.model.root.remove(o.nametag),Ys(o.nametag),o.nametag=vh(o.detail,d),o.model.root.add(o.nametag)),o.initialized?(o.curX+=(l.x-o.curX)*.14,o.curZ+=(l.y-o.curZ)*.14):(o.curX=l.x,o.curZ=l.y,o.initialized=!0);const f=o.detail.id.charCodeAt(o.detail.id.length-1)%7*.9,u=e==="forest_stream"&&o.curX>=24&&o.curZ>=12.2&&o.curZ<=14.8?.23:.04,h=Math.sin(r*2.4+f)*.018;o.model.root.position.set(o.curX,u+h,o.curZ);const v=Math.hypot(s-o.curX,a-o.curZ)<4.5?Math.atan2(o.curX-s,o.curZ-a):Math.PI+Math.sin(r*.55+f)*.14;o.model.root.rotation.y+=BS(o.model.root.rotation.y,v)*.12;const m=Math.sin(r*1.9+f)*.06;o.model.leftArm.rotation.x=m,o.model.rightArm.rotation.x=-m,o.model.leftLeg.rotation.x=0,o.model.rightLeg.rotation.x=0}}getMountedIds(){return Array.from(this.entries.values()).filter(e=>e.mountedZone!==null).map(e=>e.detail.id)}dispose(){for(const e of this.entries.values())e.model.root.parent&&e.model.root.parent.remove(e.model.root),Ys(e.model.root);this.entries.clear()}}const yh=[{hair:2892320,top:16048086,apron:8104082,bottom:5199458,accent:15906155,beret:15785426},{hair:4994342,top:15134454,apron:14256735,bottom:4541785,accent:16765286,beret:14411504},{hair:3811876,top:15723003,apron:9142200,bottom:4999255,accent:16105594,beret:14998517},{hair:6045226,top:16511966,apron:13204331,bottom:5917763,accent:8307355,beret:16049348},{hair:2369067,top:15070188,apron:5214115,bottom:4016212,accent:16033900,beret:14018783},{hair:4534569,top:16378348,apron:7119734,bottom:5393480,accent:15912806,beret:15915486}];function HS(n,e){let t=(e-n+Math.PI)%(Math.PI*2);return t<0&&(t+=Math.PI*2),t-Math.PI}class GS{group=new De;actors=new Map;syncSnapshot(e,t){const i=new Set;for(const s of e)t&&s.id===t||(i.add(s.id),this.upsertPeer(s,t));for(const s of Array.from(this.actors.keys()))i.has(s)||this.removePeer(s)}upsertPeer(e,t){if(t&&e.id===t)return;const i=this.actors.get(e.id);if(i){i.state={...e};return}const s=yh[Math.abs(e.paletteSeed)%yh.length],a=Ea(s);a.root.position.set(e.x,.04,e.y),a.root.rotation.y=-(e.yaw??0);const r=Ua(e.nickname,"rgba(255, 248, 236, 0.94)","#2f473c");r.position.set(0,1.88,0),a.root.add(r),this.group.add(a.root),this.actors.set(e.id,{state:{...e},model:a,nametag:r,walkAcc:0})}removePeer(e){const t=this.actors.get(e);t&&(this.group.remove(t.model.root),Ys(t.model.root),this.actors.delete(e))}getPeers(){return Array.from(this.actors.values()).map(e=>({...e.state}))}clear(){for(const e of Array.from(this.actors.keys()))this.removePeer(e)}update(e){const t=Math.min(1,e*10);for(const i of this.actors.values()){const s=i.model.root,a=i.state.x-s.position.x,r=i.state.y-s.position.z,o=Math.hypot(a,r)>.02||i.state.anim==="walk";s.position.x+=a*t,s.position.z+=r*t;const l=-(i.state.yaw??0);s.rotation.y+=HS(s.rotation.y,l)*t,o&&(i.walkAcc+=e*9);const c=o?Math.sin(i.walkAcc)*.42:0;i.model.leftLeg.rotation.x=c,i.model.rightLeg.rotation.x=-c,i.model.leftArm.rotation.x=-c*.65,i.model.rightArm.rotation.x=c*.65}}}function $e(n,e=.74,t=0,i){return new Ze({color:n,roughness:e,metalness:t,...i})}function pr(n,e,t,i=16775403){const s=new De,a=6,r=n/a;for(let l=0;l<a;l++){const c=new S(new $(r+.01,.09,e),$e(l%2===0?t:i,.76));c.position.set(-n/2+r*(l+.5),0,0),c.castShadow=!0,c.receiveShadow=!0,s.add(c)}const o=new S(new $(n,.2,.06),$e(t,.76));return o.position.set(0,-.1,e/2-.03),s.add(o),s.rotation.x=.24,s}function VS(n){const e=new De,t=$e(12946770,.66),i=$e(8148020,.78),s=new S(new $(2.3,.88,1.05),t);s.position.y=.44,s.castShadow=!0,s.receiveShadow=!0;const a=new S(new $(2.46,.09,1.2),$e(14658930,.54));a.position.y=.9,a.castShadow=!0,a.receiveShadow=!0,e.add(s,a);for(const o of[-1.06,1.06]){const l=new S(new ae(.055,.065,2.25,8),i);l.position.set(o,1.125,-.38),l.castShadow=!0,e.add(l);const c=new S(new ae(.045,.055,1.92,8),i);c.position.set(o,.96,.44),c.castShadow=!0,e.add(c)}const r=pr(2.68,1.48,n.awningHex);if(r.position.set(0,2.15,.08),e.add(r),n.kind==="chunshen"){for(const[l,c]of[[-.65,14177599],[0,7580242],[.65,15249483]]){const d=new S(new $(.56,.24,.44),i);d.position.set(l,1.06,.1),d.castShadow=!0;const f=new S(new be(.2,12,8),$e(c,.55));f.scale.set(1.25,.55,.9),f.position.set(l,1.2,.1),e.add(d,f)}const o=new S(new fi(.18,.28,6,10),$e(14467734,.88));o.position.set(-1.38,.3,.25),o.castShadow=!0,e.add(o)}else if(n.kind==="lu"){for(let l=0;l<3;l++){const c=new S(new $(1.15,.08,.28),$e(14461296-l*722692,.72));c.position.set(-.2,.99+l*.085,.04),c.rotation.y=(l-1)*.08,c.castShadow=!0,e.add(c)}const o=new S(new ae(.06,.06,.28,8),i);o.rotation.z=Math.PI/2,o.position.set(.68,1.01,.16),e.add(o)}else{const o=new S(new $(.95,.75,.65),$e(7236198,.85));o.position.set(-.62,1.32,-.1),o.castShadow=!0;const l=new S(new $(.54,.24,.28),$e(16739115,.4,0,{emissive:16734751,emissiveIntensity:1.4}));l.position.set(-.62,1.18,.16);const c=new S(new $(.55,.34,.26),$e(4145994,.38,.78));c.position.set(.58,1.11,.08),c.castShadow=!0,e.add(o,l,c)}return e}function WS(){const n=new De,e=new S(new $(1.45,.08,.44),$e(12946770,.64));e.position.y=.44,e.castShadow=!0;const t=new S(new $(1.45,.42,.07),$e(12157513,.66));t.position.set(0,.72,-.2),t.rotation.x=-.12,t.castShadow=!0;const i=$e(4608601,.45,.65);for(const s of[-.58,.58]){const a=new S(new $(.08,.44,.38),i);a.position.set(s,.22,0),a.castShadow=!0,n.add(a)}return n.add(e,t),n}function $S(){const n=new De,e=$e(5003350,.42,.68),t=new S(new ae(.05,.085,2.85,10),e);t.position.y=1.425,t.castShadow=!0;const i=new S(new $(.45,.06,.06),e);i.position.set(.18,2.82,0);const s=$e(16774351,.25,0,{emissive:16765048,emissiveIntensity:.7}),a=new S(new be(.16,12,10),s);a.position.set(.36,2.66,0);const r=new S(new Ln(.22,.16,12),e);r.position.set(.36,2.84,0);const o=new Nr(16766354,.45,8,1.8);return o.position.set(.36,2.6,0),n.add(t,i,a,r,o),{group:n,light:o,globeMat:s}}function ZS(){const n=new De,e=$e(14048844,.48,.08),t=$e(16511452,.54),i=$e(14332508,.25,.85),s=$e(3883078,.45,.7),a=new wt({color:14479862,roughness:.08,clearcoat:.85}),r=new S(new $(4.4,.36,1.56),s);r.position.set(-1.6,.46,0),r.castShadow=!0,n.add(r);for(const x of[-3.1,-2,-.7,.2])for(const w of[-.72,.72]){const A=new S(new ae(.29,.29,.12,14),s);A.rotation.x=Math.PI/2,A.position.set(x,.32,w),n.add(A)}const o=new S(new ae(.58,.58,2.6,18),e);o.rotation.z=Math.PI/2,o.position.set(-2.25,1.18,0),o.castShadow=!0,n.add(o);for(const x of[-3.1,-2.25,-1.35]){const w=new S(new un(.59,.035,8,20),i);w.rotation.y=Math.PI/2,w.position.set(x,1.18,0),n.add(w)}const l=new S(new $(1.45,1.55,1.56),t);l.position.set(-.22,1.4,0),l.castShadow=!0;const c=new S(new $(1.75,.14,1.82),e);c.position.set(-.22,2.22,0),c.castShadow=!0;const d=new S(new $(.86,.56,1.6),a);d.position.set(-.22,1.65,0),n.add(l,c,d);const f=new S(new ae(.16,.12,.72,12),i);f.position.set(-3.12,1.98,0),f.castShadow=!0;const u=new S(new be(.14,12,10),$e(16774603,.2,0,{emissive:16766320,emissiveIntensity:1.4}));u.position.set(-3.6,1.24,0);const h=new S(new Ln(.62,.65,4),s);h.rotation.set(0,Math.PI/4,Math.PI/2),h.position.set(-3.98,.56,0),n.add(f,u,h);const g=new S(new $(4.8,.34,1.54),s);g.position.set(3.4,.45,0);const v=new S(new $(4.65,1.38,1.52),t);v.position.set(3.4,1.3,0),v.castShadow=!0;const m=new S(new $(4.7,.28,1.56),e);m.position.set(3.4,.9,0);const p=new S(new $(4.95,.18,1.72),e);p.position.set(3.4,2.06,0),p.castShadow=!0,n.add(g,v,m,p);for(let x=0;x<4;x++){const w=new S(new $(.76,.52,1.56),a);w.position.set(1.85+x*1.04,1.45,0),n.add(w)}for(const x of[1.8,2.8,4,5])for(const w of[-.72,.72]){const A=new S(new ae(.27,.27,.12,12),s);A.rotation.x=Math.PI/2,A.position.set(x,.3,w),n.add(A)}const y=new S(new $(.8,.12,.22),s);return y.position.set(.82,.48,0),n.add(y),n.position.set(19,.04,.9),{group:n,chimneyTip:new F(19-3.12,2.42,.9)}}function XS(){const n=new De,e=new S(new $(2.1,4.8,1.9),$e(13208428,.8));e.position.y=2.4,e.castShadow=!0,e.receiveShadow=!0;const t=new S(new $(2.36,.26,2.16),$e(16116434,.72));t.position.y=4.78;const i=new S(new Ln(1.75,1.95,4),$e(4946806,.62));i.rotation.y=Math.PI/4,i.position.y=5.85,i.castShadow=!0;const s=new S(new ae(.56,.56,.08,20),$e(16775920,.35));s.rotation.x=Math.PI/2,s.position.set(0,3.65,.97);const a=new S(new un(.58,.055,8,20),$e(14332508,.25,.82));a.position.set(0,3.65,1);const r=new S(new $(.05,.36,.03),$e(3811871,.5));r.position.set(0,3.78,1.03);const o=new S(new $(.28,.045,.03),$e(3811871,.5));return o.position.set(.11,3.65,1.03),n.add(e,t,i,s,a,r,o),n.position.set(6.2,0,2.4),n}function qS(){const n=new De,e=$e(15919319,.72),t=new S(new ae(1.85,1.98,.62,24),e);t.position.y=.31,t.castShadow=!0,t.receiveShadow=!0;const i=new wt({color:6537675,roughness:.08,metalness:.05,clearcoat:.9,transparent:!0,opacity:.82}),s=new S(new ae(1.64,1.64,.08,24),i);s.position.y=.58;const a=new S(new ae(.24,.36,1.25,16),e);a.position.y=.98,a.castShadow=!0;const r=new S(new ae(.68,.28,.24,18),e);r.position.y=1.56;const o=new S(new ae(.58,.58,.06,18),i);o.position.y=1.68;const l=new S(new ae(.08,.12,.38,10),$e(14332508,.26,.82));l.position.y=1.88,n.add(t,s,a,r,o,l);const c=new Ht({color:15268863,transparent:!0,opacity:.82}),d=[];for(let f=0;f<12;f++){const u=new S(new be(.06,8,8),c);n.add(u),d.push(u)}return n.position.set(18,0,9),{group:n,drops:d}}function YS(n){const e=new De,t=$e(13145436,.68),i=new S(new $(1.75,.82,.68),t);i.position.y=.41,i.castShadow=!0;const s=pr(1.92,.85,n);s.position.set(0,1.55,0);for(const a of[-.78,.78]){const r=new S(new ae(.04,.045,1.55,8),$e(9068347,.76));r.position.set(a,.775,-.24),e.add(r)}for(const[a,r]of[[-.5,"croissant"],[0,"cupcake"],[.5,"waffle"]]){const o=Pn(r);o.scale.setScalar(1.05),o.position.set(a,.88,.04),e.add(o)}return e.add(i,s),e}function KS(){const n=new De,e=$e(16247506,.78),t=$e(12157513,.68),i=new wt({color:12445934,roughness:.08,metalness:.05,clearcoat:.9,transparent:!0,opacity:.74}),s=$e(5218226,.42,.15),a=new S(new $(3.4,2.75,2.55),e);a.position.set(0,1.375,-.45),a.castShadow=!0,a.receiveShadow=!0,n.add(a);for(const y of[-1.62,0,1.62]){const x=new S(new $(.18,2.86,.18),t);x.position.set(y,1.43,.84),x.castShadow=!0,n.add(x)}const r=new S(new $(3.66,.22,2.86),t);r.position.set(0,2.8,-.4),r.castShadow=!0,n.add(r);const o=new S(new ae(1.18,1.18,3.05,16,1,!1,0,Math.PI),i);o.rotation.z=Math.PI/2,o.position.set(0,2.88,-.45),n.add(o);const l=new S(new $(1.16,1.78,.12),s);l.position.set(0,.9,.84);const c=new S(new $(.86,1.5,.14),i);c.position.set(0,.92,.85),n.add(l,c);const d=document.createElement("canvas");d.width=512,d.height=128;const f=d.getContext("2d");f.fillStyle="#fff5e0",f.fillRect(0,0,512,128),f.strokeStyle="#4f9fb2",f.lineWidth=10,f.strokeRect(8,8,496,112),f.fillStyle="#2d4739",f.font='bold 52px system-ui, "PingFang SC", "Noto Sans CJK SC", sans-serif',f.textAlign="center",f.textBaseline="middle",f.fillText("农渔展览馆",256,66);const u=new Qs(d);u.colorSpace=sn;const h=new S(new $(1.88,.44,.1),new Ze({map:u,roughness:.56}));h.position.set(0,2.34,.9),h.castShadow=!0,n.add(h);const g=new S(new $(.72,.62,.62),t);g.position.set(-1.18,.31,1.05),g.castShadow=!0;const v=new S(new $(.66,.58,.56),i);v.position.set(-1.18,.91,1.05);const m=new S(new be(.14,12,10),$e(15902547,.32,.18));m.scale.set(1.55,.78,.55),m.position.set(-1.18,.92,1.05);const p=new S(new Ln(.1,.18,6),$e(6269083,.35));return p.rotation.z=Math.PI/2,p.position.set(-.96,.92,1.05),n.add(g,v,m,p),n}function JS(n,e){const t=new kr;t.background=new nt(14676216),t.fog=new Ir(16050904,28,62),t.environment=mm(e,14676216),"environmentIntensity"in t&&(t.environmentIntensity=.45);const i=new Zd(16775658,13149308,1.35),s=new Xd(16773067,2.75);s.position.set(-14,24,16),s.castShadow=!0,s.shadow.mapSize.set(2048,2048),s.shadow.camera.left=-22,s.shadow.camera.right=22,s.shadow.camera.top=20,s.shadow.camera.bottom=-20,s.shadow.camera.near=2,s.shadow.camera.far=65,s.shadow.bias=-5e-4,s.shadow.normalBias=.025,s.target.position.set(18,0,10),t.add(i,s,s.target);const a=new S(new Ft(80,64),new Ze({map:au(10,8),roughness:.92}));a.rotation.x=-Math.PI/2,a.position.set(n.w/2,-.02,n.h/2),a.receiveShadow=!0,t.add(a);const r=new S(new Ft(n.w,13.4),new Ze({map:hm(12,5),roughness:.86}));r.rotation.x=-Math.PI/2,r.position.set(n.w/2-.5,.02,10.2),r.receiveShadow=!0,t.add(r);const o=new S(new $(n.w,.24,2.2),$e(13868157,.82));o.position.set(n.w/2-.5,.04,2.55),o.receiveShadow=!0,t.add(o);const l=new S(new $(n.w+8,.1,2.1),$e(9339768,.95));l.position.set(n.w/2-.5,.01,.9),t.add(l);for(let P=-2;P<n.w+3;P+=1.1){const N=new S(new $(.24,.08,1.55),$e(7228981,.9));N.position.set(P,.08,.9),t.add(N)}const c=$e(7370621,.35,.8);for(const P of[.32,1.48]){const N=new S(new $(n.w+10,.07,.09),c);N.position.set(n.w/2-.5,.15,P),t.add(N)}const d=ZS();t.add(d.group);const f=[];for(let P=0;P<6;P++){const N=new S(new be(.22,10,8),new Ht({color:16775922,transparent:!0,opacity:.42}));t.add(N),f.push({mesh:N,phase:P/6})}t.add(XS());const u=qS();t.add(u.group);const h=new De,g=new S(new $(9.2,4.4,4.6),$e(16511712,.78));g.position.set(18,2.2,19.6),g.castShadow=!0,g.receiveShadow=!0;const v=new S(new $(9.8,.46,5.2),$e(13994085,.72));v.position.set(18,4.55,19.5),v.castShadow=!0;const m=pr(4.2,1.25,6269083);m.position.set(18,2.55,16.95);const p=xd(18,17.28);h.add(g,v,m,p);for(const[P,N,V]of[[9.4,16179156,14187364],[26.6,14938088,14394707]]){const G=new S(new $(7.2,3.85,4.2),$e(N,.8));G.position.set(P,1.925,19.6),G.castShadow=!0,G.receiveShadow=!0;const D=new S(new $(7.7,.4,4.7),$e(9333588,.76));D.position.set(P,4,19.55);const X=pr(4.6,1,V);X.position.set(P,2.35,17.2),h.add(G,D,X)}t.add(h);for(const P of[13.5,22.5]){const N=WS();N.position.set(P,.02,9),N.rotation.y=Math.PI/2*(P<18?1:-1),t.add(N)}const y=$e(9068347,.8);for(let P=3;P<=16;P++){const N=new S(new $(.18,.95,.18),y);if(N.position.set(.3,.475,P),t.add(N),P<=8||P>=12){const V=N.clone();V.position.set(n.w-.5,.475,P),t.add(V)}}for(const P of n.trees){const N=new S(new ae(.18,.24,1.65,8),$e(9068347,.85));N.position.set(P.x,.825,P.y),N.castShadow=!0;const V=new S(new be(1.22,16,12),$e(7186003,.82));V.position.set(P.x,2.3,P.y),V.castShadow=!0,t.add(N,V)}const x=[],w=[];for(const P of n.lamps){const N=$S();N.group.position.set(P.x,.02,P.y),t.add(N.group),x.push(N.light),w.push(N.globeMat)}const A=new Map;for(const P of n.props){if(P.kind==="shop_stall"){const N=P.id==="stall_chunshen"?"chunshen":P.id==="stall_lu"?"lu":"tieshan",G=VS({awningHex:N==="chunshen"?7119734:N==="lu"?14261059:14051925,kind:N});G.position.set(P.x,.02,P.y);const X=Ua(N==="chunshen"?"种子杂货档":N==="lu"?"木匠工坊":"铁匠炉铺");X.position.set(0,2.75,.15),G.add(X),t.add(G),A.set(P.id,G);continue}if(P.kind==="museum"){const N=KS();N.position.set(P.x,.02,P.y),t.add(N),A.set(P.id,N);continue}if(P.kind==="gourmet_cart"){const N=new De,V=new S(new $(2.1,.96,1.15),$e(6269083,.56));V.position.y=.72,V.castShadow=!0;const G=new S(new $(2.26,.09,1.28),$e(15520939,.5));G.position.y=1.22;const D=pr(2.38,1.38,14255176);D.position.set(0,2.25,0);const X=new S(new ae(.24,.2,.26,14),$e(13206602,.26,.8));X.position.set(-.45,1.38,0);for(const le of[-.72,.72]){const ve=new S(new ae(.32,.32,.1,14),$e(7228981,.78));ve.rotation.x=Math.PI/2,ve.position.set(le,.34,.62),N.add(ve)}const W=Ea({hair:2892832,top:16380902,apron:3886426,bottom:4540754,accent:14332508});W.root.position.set(.1,.02,-.82),W.root.rotation.y=Math.PI;const j=Ua("陆子昂 · 食神餐车","rgba(255, 240, 212, 0.94)","#5c3416");j.position.set(0,2.8,0),N.add(V,G,D,X,W.root,j),N.position.set(P.x,.02,P.y),t.add(N),A.set(P.id,N);continue}if(P.kind==="flea_stall"){const N=YS(P.id==="flea_west"?14187364:14394707);N.position.set(P.x,.02,P.y),N.rotation.y=Math.PI,t.add(N),A.set(P.id,N);continue}if(P.kind==="board"){const N=new De,V=new S(new $(.14,1.4,.14),$e(9330747,.76));V.position.y=.7;const G=new S(new $(1,.68,.09),$e(13013596,.7));G.position.y=1.3,G.castShadow=!0,N.add(V,G),N.position.set(P.x,.02,P.y),t.add(N),A.set(P.id,N);continue}if(P.kind==="portal"){const N=ru(P.label,P.id==="portal_to_bakery"?6269083:7580242);N.position.set(P.x,.02,P.y),P.id==="portal_street_forest"&&(N.rotation.y=-Math.PI/2),t.add(N),A.set(P.id,N)}}const b=[{model:Ea({hair:5519400,top:15135478,apron:16042104,bottom:4937830,accent:14711644}),baseX:16.2,baseZ:3.15,spanX:1.6,phase:0},{model:Ea({hair:3090470,top:16377311,apron:9222312,bottom:5393480,accent:15906155}),baseX:21.4,baseZ:10.6,spanX:1.2,phase:2.1}];for(const P of b)P.model.root.position.set(P.baseX,.04,P.baseZ),P.model.root.visible=!1,t.add(P.model.root);let _=!1,M=!1;const C=new S(new Va(.46,.58,32),new Ht({color:3794783,transparent:!0,opacity:.8,side:Kt}));C.rotation.x=-Math.PI/2,C.position.y=.065,C.visible=!1,t.add(C);function R(P,N,V,G,D){if(C.visible=!!(P&&G==="3p"),C.visible&&P){C.position.set(P.x,.065,P.y);const X=1+Math.sin(D*5)*.06;C.scale.set(X,X,1)}}function L(P){_=P.waveActive,M=P.isFestival}function U(P,N,V){V==="day"?(s.color.setHex(M?16770227:16773067),s.intensity=M?2.9:2.75,i.intensity=1.35,t.background.setHex(14676216),t.fog.color.setHex(16050904),x.forEach(D=>D.intensity=M?.9:.35),w.forEach(D=>D.emissiveIntensity=M?.95:.5)):V==="dusk"?(s.color.setHex(16760706),s.intensity=2.05,i.intensity=1,t.background.setHex(15977121),t.fog.color.setHex(15385503),x.forEach(D=>D.intensity=1.45),w.forEach(D=>D.emissiveIntensity=1.25)):(s.color.setHex(10467552),s.intensity=.8,i.intensity=.55,t.background.setHex(2371656),t.fog.color.setHex(2502982),x.forEach(D=>D.intensity=2.6),w.forEach(D=>D.emissiveIntensity=1.65));const G=_||M;for(const D of b){if(D.model.root.visible=G,!G)continue;const X=Math.sin(N*.55+D.phase),W=Math.cos(N*.55+D.phase);D.model.root.position.set(D.baseX+X*D.spanX,.04,D.baseZ+Math.cos(N*.4+D.phase)*.25),D.model.root.rotation.y=W>=0?-Math.PI/2:Math.PI/2;const j=Math.sin(N*5.2+D.phase)*.28;D.model.leftLeg.rotation.x=j,D.model.rightLeg.rotation.x=-j}for(const D of f){const X=((N*.55+D.phase)%1+1)%1;D.mesh.position.set(d.chimneyTip.x+X*1.45+Math.sin(N*2+D.phase*6)*.12,d.chimneyTip.y+X*1.65,d.chimneyTip.z+Math.cos(N*1.6+D.phase*4)*.1);const W=.65+X*1.8;D.mesh.scale.setScalar(W),D.mesh.material.opacity=(1-X)*.42}u.drops.forEach((D,X)=>{const W=X/u.drops.length*Math.PI*2+N*.6,j=((N*1.45+X%4*.25)%1+1)%1,le=j*.56;D.position.set(Math.cos(W)*le,2.02+Math.sin(j*Math.PI)*.52-j*.42,Math.sin(W)*le)})}return{zoneId:"qixia_street",map:n,scene:t,entityMeshes:A,setCutaway:()=>{},setHighlight:R,updateEffects:U,setTownMood:L}}const rr=[{id:"none",kind:"none",icon:"✋",name:"空手"},{id:"croissant",kind:"ingredient",visual:"croissant",icon:"🥐",name:"可颂"},{id:"cupcake",kind:"ingredient",visual:"cupcake",icon:"🧁",name:"奶油杯"},{id:"waffle",kind:"ingredient",visual:"waffle",icon:"🧇",name:"华夫饼"},{id:"dish",kind:"dish",visual:"dish",icon:"🍲",name:"成品菜"},{id:"dirty_plate",kind:"dirty_plate",visual:"dirty_plate",icon:"🍽",name:"脏盘子"},{id:"seed",kind:"seed",visual:"seed",icon:"🌱",name:"种子"}],gm={sunny:"☀️",rain:"🌧",storm:"⛈",snow:"❄️",blizzard:"🌨",sakura:"🌸",meteor:"🌠",maple:"🍁",aurora:"✨"},Ar=hl();$w();const _m=new iS,Gn=document.getElementById("gameCanvas"),ni=new _x({canvas:Gn,antialias:!0,powerPreference:"high-performance"});ni.setPixelRatio(Math.min(Ar.isTouch?1.75:2,window.devicePixelRatio||1));ni.outputColorSpace=sn;ni.toneMapping=kd;ni.toneMappingExposure=1.04;ni.shadowMap.enabled=!0;ni.shadowMap.type=cr;const ss={bakery_main:nc("bakery_main"),qixia_street:nc("qixia_street"),forest_stream:nc("forest_stream")};let dn="bakery_main",Fn=ss.bakery_main;const Pe=new Qw(ss.bakery_main),At=RS(ss.bakery_main,ni),xh=new Map([["bakery_main",At]]);let Qt=At;function jS(n){const e=xh.get(n);if(e)return e;const t=n==="qixia_street"?JS(ss.qixia_street,ni):n==="forest_stream"?FS(ss.forest_stream,ni):At;return xh.set(n,t),t}const We=new kw(window.innerWidth/Math.max(1,window.innerHeight));Qt.scene.add(We.camera);We.setMode("1p");We.yaw=.08;We.pitch=-.15;const $n=Ea({hair:3877925,top:16512232,apron:6269083,bottom:5594987,accent:15906155,beret:16050904});Qt.scene.add($n.root);const mi=new GS;Qt.scene.add(mi.group);const ml=new De,gl=new S(new ae(.32,.3,.08,18),new Ze({color:14198383,roughness:.54}));gl.position.y=.46;gl.castShadow=!0;gl.receiveShadow=!0;ml.add(gl);const QS=new ae(.036,.03,.46,8);for(const[n,e]of[[-.17,-.15],[.17,-.15],[-.17,.15],[.17,.15]]){const t=new S(QS,new Ze({color:11895373,roughness:.68}));t.position.set(n,.23,e),t.castShadow=!0,ml.add(t)}ml.position.set(17,.04,8.95);At.scene.add(ml);const hs=pS();hs.root.position.set(17,.54,8.95);At.scene.add(hs.root);const xa=mS();xa.root.position.set(17.15,.04,8.1);At.scene.add(xa.root);const wd=new zS,Rr=new De;Rr.position.set(.32,.88,-.34);$n.root.add(Rr);const wh=document.getElementById("reticle"),lc=document.getElementById("targetPill"),Sh=document.getElementById("heldStrip"),eb=document.getElementById("heatText"),tb=document.getElementById("seasonText"),nb=document.getElementById("timeText"),cc=document.getElementById("eventToast"),vm=document.getElementById("zoneMapBtn"),Sd=document.getElementById("onlineBtn"),bh=document.getElementById("zoneTransition"),ib=document.getElementById("zoneTransitionTitle"),Cr=document.getElementById("shopToggleBtn"),bd=document.getElementById("viewToggleBtn"),sb=document.getElementById("journalBtn"),Md=document.getElementById("buildBtn"),ym=document.getElementById("afkBtn"),ab=document.getElementById("platformBtn"),rb=document.getElementById("mobileOrientationOverlay"),ob=document.getElementById("enterAfkFromPromptBtn"),lb=document.getElementById("afkOverlay"),lu=document.getElementById("afkCard"),Pr=document.getElementById("afkWakeBtn"),cb=document.getElementById("afkClockText"),db=document.getElementById("afkStatsText"),ub=document.getElementById("afkVitalsText"),Co=document.getElementById("afkShopToggleBtn"),dc=document.getElementById("afkStovesList"),mr=document.getElementById("afkClaimReadyBtn"),fb=document.getElementById("afkTablesCropsText"),hb=document.getElementById("afkTownM4Text"),pb=document.getElementById("afkPureScenicBtn"),mb=document.getElementById("afkExitBtn"),cu=document.getElementById("bagBtn"),Ed=document.getElementById("actionBtn"),Mh=document.getElementById("actionIcon"),Eh=document.getElementById("actionLabel"),Th=document.getElementById("altDots"),il=document.getElementById("toast"),Sn=document.getElementById("modalOverlay"),gb=document.getElementById("modalTitle"),_b=document.getElementById("modalBody"),vb=document.getElementById("modalClose"),Td=document.getElementById("joystickZone"),Po=document.getElementById("joystickBase"),xm=document.getElementById("joystickKnob"),yb=document.getElementById("hungerBar"),xb=document.getElementById("thirstBar"),Ah=document.getElementById("bagBadge"),wm={campfire:"营火铁锅",claypot:"砂锅汤煲",copperpot:"铜火锅",wok:"大铁炒锅",noodle:"煮面大釜",grill:"果木炭烤架",fryer:"滚油炸锅",oven:"砖石烘焙窑"};let _s=!1,Qn=!1,Oa=!1,Xn="desktop-free",Io=0,Ad=0,Wi="cupcake",ei="ingredient",vs="cupcake",ms=null,Li=null,Ni=null,bi=[],Os=0,ko=null;const Rh=new Map;let or=0,Ch="",Rd=null;const Ae={x:14.35,y:11.35,dir:"up",walkAcc:0,moving:!1},Cn={x:18.2,y:8.65,homeX:17.5,homeY:8.15,yielding:!1},yo={x:17,y:8.95};let ys=null,Cd=0;function Sm(){return xt.isConnected()&&ys?ys.worldSeed:ns}function Ts(n=Date.now()){return xt.isConnected()&&ys?Gx(n+Cd,ys.epochMs,ys.dayRealMinutes,ys.worldSeed):Pe.getClock()}function wb(){return Ts().season}function Lo(n,e){return n<0||e<0||n>=Fn.w||e>=Fn.h?!0:Fn.solidTiles.has(`${n},${e}`)}function Ue(n){il.textContent=n,il.classList.remove("hidden"),Os=3}function bm(){if(ko){const n=ko;ko=null,n()}}function Za(){return document.pointerLockElement===Gn}function _l(){if(Za()&&typeof document.exitPointerLock=="function")try{document.exitPointerLock()}catch{}}function Sb(n,e){_l(),bm(),gb.textContent=n,_b.innerHTML=e,Sn.classList.remove("hidden")}function Rs(){bm(),Sn.classList.add("hidden")}vb.addEventListener("click",Rs);Sn.addEventListener("click",n=>{n.target===Sn&&Rs()});function No(){const n=xt.isConnected(),e=xt.getOnlineCount();Sd.textContent=n?`🟢 在线 ${e}`:"⚪ 单机",Sd.classList.toggle("online",n)}function Ph(n){for(const e of ss.bakery_main.props)e.kind==="tray"&&e.trayInfo&&n[e.id]&&(e.trayInfo.count=Math.max(0,Math.min(e.trayInfo.capacity,n[e.id].count)),At.updateTrayVisual(e))}let gr=0;function du(n,e,t=!0,i){const s=gr;dn=n,Fn=ss[n],Qt=jS(n),Qt.scene.add(We.camera),Qt.scene.add($n.root),Qt.scene.add(mi.group);const a=e??ji[n].defaultSpawn;if(Ae.x=a.x,Ae.y=a.y,We.yaw=a.yaw,bi=[],Li=null,Ni=null,vm.textContent=`🗺 ${ji[n].name}`,n==="bakery_main"&&Qt.setCutaway(We.camera.position.z>12.1&&We.getBlend()>.15,We.getBlend()>.3),t&&xt.isConnected()){mi.clear();const r={zoneId:n};i&&(r.fromZone=i.fromZone,r.portalId=i.portalId),xt.request("zone.enter",r).then(()=>{if(s!==gr||dn!==n)return;const o=ji[n].defaultSpawn;!i&&Math.hypot(a.x-o.x,a.y-o.y)>.2&&xt.sendMove(a.x,a.y,Ae.dir,a.yaw,We.mode,"idle",!0)})}}function Mm(n,e,t){const i=++gr,s=ji[n];ib.textContent=`前往 · ${s.name}`,bh.classList.add("active"),window.setTimeout(()=>{if(i===gr)try{du(n,e,!0,t),Ue(`已抵达「${s.name}」`)}catch(a){console.error("Zone switch failed:",a),Ue("切换场景失败，请重试")}finally{window.setTimeout(()=>{i===gr&&bh.classList.remove("active")},180)}},180)}const xt=new tS({onStatusChange:n=>{No(),n?Pe.enterOnlineMode():(ys=null,Cd=0,or=0,Fs("none"),Sn.classList.contains("hidden")||Rs(),Pe.exitOnlineMode(),Em(),mi.clear())},onWelcome:n=>{n.worldClock&&(ys=n.worldClock),typeof n.serverNowMs=="number"&&Number.isFinite(n.serverNowMs)&&(Cd=n.serverNowMs-Date.now())},onSnap:n=>{n.zoneId!==dn?du(n.zoneId,{x:n.x,y:n.y,yaw:n.yaw},!1):(Ae.x=n.x,Ae.y=n.y),n.trays&&Object.keys(n.trays).length>0&&Ph(n.trays),mi.syncSnapshot(n.peers,xt.getPlayerId()),No()},onZoneDiff:n=>{const e=n.event;if(e==="player.join"||e==="player.move"){const t=n.peer;t&&t.zoneId===dn&&mi.upsertPeer(t,xt.getPlayerId())}else if(e==="player.leave"){const t=String(n.id??"");t&&mi.removePeer(t)}else if(e==="tray.sync"){const t=n.tray;t&&Ph({[t.id]:t})}No()},onMuseumSync:(n,e)=>{Pe.townShowcase[n]=e},onInv:n=>{if(Pe.save.coins=n.coins,Pe.save.rep=n.rep,Pe.save.inventory=n.inventory,Pe.save.stoves=n.stoves,n.m4&&(Pe.save.m4=$p(n.m4)),n.townShowcase&&(Pe.townShowcase=n.townShowcase),n.tableOrders){let e=!1;for(const[t,i]of Object.entries(n.tableOrders))i&&typeof i=="object"&&(Pe.tables[t]={tableId:t,state:"order",order:i,spawnCooldownSec:0},e=!0);e&&(Pe.syncTableProps(),At.updateTableVisual("table_1"),At.updateTableVisual("table_2"))}},onSnapBack:(n,e)=>{Ae.x=n,Ae.y=e,bi=[]}});function vl(){if(We.heldAnchor.clear(),Rr.clear(),ei!=="none"){const n=vs??ou(ei),e=Pn(n);e.scale.setScalar(.68),e.traverse(i=>{i instanceof S&&(i.castShadow=!1)}),We.heldAnchor.add(e);const t=Pn(n);t.scale.setScalar(.95),Rr.add(t)}}function Fs(n,e,t){ei=n,ms=n==="dish"||n==="gift"?t??null:null,n==="none"?Wi="none":n==="dish"?(Wi="dish",vs="dish"):n==="dirty_plate"?(Wi="dirty_plate",vs="dirty_plate"):n==="gift"?(Wi="croissant",vs="dish"):(Wi="croissant",vs="croissant"),yl(),vl()}function Em(){At.updateTableVisual("table_1"),At.updateTableVisual("table_2");for(const n of ss.bakery_main.props)n.kind==="tray"&&At.updateTrayVisual(n);for(const n of ss.bakery_main.crops)At.updateCropVisual(n.x,n.y)}const pt={store:Pe,getSeason:wb,getClock:()=>Ts(),getWorldSeed:Sm,getPlayerPos:()=>({x:Ae.x,y:Ae.y}),getTownShowcase:()=>Pe.townShowcase,onM4Refresh:()=>{Ss()},openModal:Sb,closeModal:Rs,showToast:Ue,setHeldItem:Fs,getHeldDishKey:()=>ms,onWorldSync:Em,currentZone:()=>dn,enterZone:Mm,mp:xt,getRemotePeers:()=>mi.getPeers(),getMpPrefill:()=>Rd,clearMpPrefill:()=>{Rd=null},onModalCloseCleanup:n=>{ko=n}};function Tm(n){Wi=n.id,ei=n.kind,vs=n.visual??ou(n.kind),n.kind!=="dish"&&(ms=null),Li=null,Ni=null,yl(),vl(),Ue(`已切换手持：${n.name}（同步更新 1P 3D 手持物与过滤规则）`)}function Ih(n){const e=rr.findIndex(s=>s.id===Wi),i=((e>=0?e:0)+n+rr.length)%rr.length;Tm(rr[i])}function yl(){Sh.innerHTML="";for(const n of rr){const e=document.createElement("button");e.type="button",e.className=`held-chip ${Wi===n.id?"active":""}`,e.textContent=`${n.icon} ${n.name}`,e.addEventListener("click",()=>{Tm(n)}),Sh.appendChild(e)}}function uu(n){bd.innerHTML=n==="1p"?"🎥 第一人称 <kbd>V</kbd>":"🎥 第三人称 <kbd>V</kbd>",bd.classList.toggle("is-3p",n==="3p")}function Am(){const n=Pe.save.shopOpen;Cr.textContent=n?"营业中":"打烊中",Cr.classList.toggle("closed",!n)}function fu(){const n=We.toggleMode();uu(n),Ue(n==="1p"?"已切回第一人称：视线准星精准吸附托盘与厨具":"已切到第三人称：可拖动转动视角或点地面寻路")}function Rm(){const n=document,e=document.documentElement,t=!!(document.fullscreenElement||n.webkitFullscreenElement);try{if(t){const i=document.exitFullscreen?.bind(document)??n.webkitExitFullscreen?.bind(n);if(!i){Ue("当前环境不支持网页全屏切换");return}Promise.resolve(i()).catch(()=>{Ue("退出全屏失败，请按 Esc 或使用系统手势")})}else{const i=e.requestFullscreen?.bind(e)??e.webkitRequestFullscreen?.bind(e);if(!i){Ue("当前浏览器不支持网页全屏，可通过「添加到主屏幕」获得全屏体验");return}Promise.resolve(i()).catch(()=>{Ue("无法进入全屏，请重试或添加到主屏幕游玩")})}}catch{Ue("当前环境暂不支持切换全屏")}}function Cm(){const n=Za();Gn.classList.toggle("is-pointer-locked",n);const e=document.getElementById("platPointerLockBtn");e&&(e.textContent=n?"🔓 退出鼠标锁定 (Esc)":"🖱 第一人称鼠标锁定 (L)")}function Pm(){if(Ar.isMobileOS){Ue("触屏设备请直接右滑转动视角");return}if(Za()){_l();return}if(Sn.classList.contains("hidden")||Rs(),typeof Gn.requestPointerLock!="function"){Ue("当前环境不支持鼠标锁定，可按住右键/左键拖拽转动视角");return}try{const n=Gn.requestPointerLock();n&&typeof n.catch=="function"&&n.catch(()=>{Ue("未能锁定鼠标，可点击画布后按 L 重试或拖拽转视角")})}catch{Ue("未能锁定鼠标，可按住鼠标拖拽转视角")}}document.addEventListener("pointerlockchange",Cm);document.addEventListener("pointerlockerror",()=>{Cm(),Ue("鼠标锁定被浏览器拒绝，可拖拽转视角继续游玩")});const Im={platform:Ar,toggleFullscreen:Rm,togglePointerLock:Pm,isPointerLocked:Za,canInstallPwa:Vw,installPwa:Ww};yl();vl();uu(We.mode);Am();No();bd.addEventListener("click",fu);vm.addEventListener("click",()=>Dr(pt));Sd.addEventListener("click",()=>pl(pt));Cr.addEventListener("click",()=>{Pe.save.shopOpen=!Pe.save.shopOpen,Pe.save.shopOpen&&(Pe.save.journal.openedShop=!0),Pe.markDirty(!0),Am(),Ue(Pe.save.shopOpen?"门口翻牌营业，街坊和游客要进店了":"已打烊，安心种菜摆盘改装修")});Md.addEventListener("click",()=>{_s=!_s,Md.classList.toggle("active",_s),Li=null,Ue(_s?"已进入装修模式：做菜与对话已上锁防误拆":"已退出装修模式")});sb.addEventListener("click",()=>{nl(pt)});ym.addEventListener("click",()=>{Fa(!Qn)});ab.addEventListener("click",()=>{su(pt,Im)});function Ss(n=Date.now()){const e=Ts(n),t=Ji(Pe.save.m4,Pe.save.rep,e);cb.textContent=`${gm[e.weather]??"☀️"} ${e.seasonZh} · 第 ${e.dayOfSeason} 天 · ${Hp(e)}`,db.textContent=`🪙 ${Pe.save.coins} · ★ 口碑 ${Pe.save.rep} · 🔥 Lv.${t.tier}`,ub.textContent=`🍙 饱腹 ${Math.round(Pe.save.vitals.hunger)}% · 💧 口渴 ${Math.round(Pe.save.vitals.thirst)}%`;const s=Qd(e.gameDay,e.season,Sm()).filter(p=>Pe.save.m4.completedQuests.includes(`${e.gameDay}:${p.id}`)).length,a=e.townEvent??t.wave??"寻常暖阳";hb.textContent=`🔥 ${t.tierName} Lv.${t.tier} · 🚢 ${a} · 📌 委托 ${s}/3`;const r=Pe.save.shopOpen;Co.textContent=r?"营业中":"打烊中",Co.classList.toggle("open",r),Co.classList.toggle("closed",!r);const l=Object.entries(Pe.save.stoves).filter(([,p])=>p&&p.status!=="idle");let c=0;if(dc.replaceChildren(),l.length===0){const p=document.createElement("div");p.className="afk-detail-text",p.textContent="目前没有在煮的锅灶，回横屏下锅后就能在这里竖屏盯盘",dc.appendChild(p)}else for(const[p,y]of l){if(!y)continue;const x=document.createElement("div");x.className=y.status==="ready"?"afk-stove-row ready":"afk-stove-row";const w=document.createElement("span"),A=y.result?.name??"料理";w.textContent=`${wm[p]??p} · ${A}`;const b=document.createElement("span");if(y.status==="ready")c+=1,b.textContent="已保温可盛";else{const _=Math.max(1,Math.ceil(((y.finishAtMs??n)-n)/1e3));b.textContent=`剩余 ${_}s`}x.append(w,b),dc.appendChild(x)}mr.classList.toggle("hidden",c===0),c>0&&(mr.textContent=`✨ 一键盛出已熟料理（${c} 锅）`);const d=Object.values(Pe.tables),f=d.filter(p=>p.state==="order").length,u=d.filter(p=>p.state==="dirty").length,h=Fn.crops,g=h.filter(p=>p.stage===2).length,v=h.filter(p=>p.stage===1&&p.watered).length,m=h.filter(p=>p.crop!==null&&p.stage<2&&!p.watered).length;fb.textContent=`前厅：等菜 ${f} 桌 · 待收脏盘 ${u} 桌｜后院菜地：成熟可收 ${g} · 生长中 ${v} · 待浇水 ${m}`}function Pd(){Xn=Zw({isMobileOS:Ar.isMobileOS,coarsePointer:Ar.isTouch,width:window.innerWidth,height:window.innerHeight,afkMode:Qn});const n=Xn==="mobile-portrait-prompt"||Xn==="afk-view";document.body.classList.toggle("is-hud-suspended",n),rb.classList.toggle("hidden",Xn!=="mobile-portrait-prompt"),lb.classList.toggle("hidden",Xn!=="afk-view"),Xn==="afk-view"&&(lu.classList.toggle("hidden",Oa),Pr.classList.toggle("hidden",!Oa),Ss()),n&&(pu(),_l()),ym.classList.toggle("active",Qn)}function Fa(n){if(Qn===n){Pd();return}Qn=n,Oa=!1,Io=0,Ad=0,Qn&&!Sn.classList.contains("hidden")&&Rs(),Xw(Qn),Pd(),Ue(Qn?"已进入 24fps 省电挂机看店模式（支持竖屏单手盯锅）":Xn==="mobile-portrait-prompt"?"已退出挂机，请横握手机继续 3D 走位与烹饪":"已回到横屏 3D 操控视野")}ob.addEventListener("click",()=>Fa(!0));mb.addEventListener("click",()=>Fa(!1));pb.addEventListener("click",()=>{Oa=!0,lu.classList.add("hidden"),Pr.classList.remove("hidden")});Pr.addEventListener("click",()=>{Oa=!1,lu.classList.remove("hidden"),Pr.classList.add("hidden"),Ss()});Co.addEventListener("click",()=>{Cr.click(),Ss()});mr.addEventListener("click",async()=>{const n=Object.keys(Pe.save.stoves).filter(i=>Pe.save.stoves[i]?.status==="ready");if(n.length===0){Ue("暂无已熟可盛的锅灶"),Ss();return}if(xt.isConnected()){if(dn!=="bakery_main"){Ue("联机模式下请回暖阳烘焙馆再一键盛菜");return}mr.disabled=!0;const i=[],s=[];for(const a of n){const r=await xt.request("cook.claim",{stationId:a});if(r.ok){const o=r.d.dish;i.push(o?.name??o?.itemId??a)}else s.push(`${wm[a]??a}：${String(r.d.error??"盛出失败")}`)}mr.disabled=!1,i.length>0&&s.length===0?Ue(`✨ 已从服务端盛出 ${i.length} 锅：${i.join("、")}`):i.length>0?Ue(`✨ 已盛出 ${i.length} 锅（${i.join("、")}）；失败：${s.join("；")}`):Ue(`盛出失败：${s.join("；")||"请稍后重试"}`),Ss();return}let e=0;const t=[];for(const i of n){const s=Pe.claimStove(i);s.ok&&s.dish&&(e+=1,t.push(s.dish.name??s.dish.itemId))}e>0?Ue(`✨ 已盛出 ${e} 锅：${t.join("、")}`):Ue("暂无已熟可盛的锅灶"),Ss()});cu.addEventListener("click",()=>{tl(pt)});const di=new Set;window.addEventListener("keydown",n=>{if(n.key==="Escape"){if(Qn&&Sn.classList.contains("hidden")){Oa?Pr.click():Fa(!1);return}Rs();return}const e=n.target?.tagName;if(e==="INPUT"||e==="TEXTAREA"||e==="SELECT")return;const t=n.key.toLowerCase(),i=!Sn.classList.contains("hidden");if(t==="z"&&!i){n.preventDefault(),Fa(!Qn);return}if(n.key===" "||t==="e"){if(n.preventDefault(),i){const s=document.getElementById("fishPullBtn")??document.getElementById("shiyeGrabBtn");s&&!s.disabled&&s.click();return}if(Qn||Xn==="mobile-portrait-prompt")return;Ks();return}if(t==="f"){n.preventDefault(),Rm();return}i||Qn||Xn==="mobile-portrait-prompt"||(["w","a","s","d","arrowup","arrowdown","arrowleft","arrowright"].includes(t)?(di.add(t),Li=null,Ni=null,bi=[]):t==="v"?fu():t==="l"?Pm():t==="g"?Dr(pt):t==="m"?Md.click():t==="b"?cu.click():(t==="tab"||t==="q")&&(n.preventDefault(),_u()))});window.addEventListener("keyup",n=>di.delete(n.key.toLowerCase()));const kh=new yg,kn=new Map;let zs=null,In=null,Ta=null;function km(){if(kn.size<2)return null;const n=kn.values(),e=n.next().value,t=n.next().value;return Math.hypot(e.x-t.x,e.y-t.y)}function hu(n){if(kn.delete(n),kn.size<2&&(Ta=null),zs===n&&(zs=null,In=null,kn.size===1)){const e=kn.entries().next().value;zs=e[0],In={startX:e[1].x,startY:e[1].y,lastX:e[1].x,lastY:e[1].y,moved:99,button:0}}}function Lm(){qi=null,sl={x:0,y:0},Po.classList.add("hidden"),xm.style.transform="translate(-50%, -50%)"}function pu(){di.clear(),kn.clear(),zs=null,In=null,Ta=null,Lm(),vu(),_m.reset()}window.addEventListener("blur",pu);document.addEventListener("visibilitychange",()=>{document.hidden&&(pu(),_l())});Gn.addEventListener("contextmenu",n=>{n.preventDefault()});document.addEventListener("mousemove",n=>{!Za()||!Sn.classList.contains("hidden")||We.rotate(-n.movementX*.0032,-n.movementY*.0028)});Gn.addEventListener("pointerdown",n=>{if(!Sn.classList.contains("hidden"))return;if(Za()){n.button===0?Ks():n.button===2&&_u();return}if(!(!(n.button===0||n.button===2)&&n.pointerType!=="touch")){kn.set(n.pointerId,{x:n.clientX,y:n.clientY});try{Gn.setPointerCapture(n.pointerId)}catch{}kn.size===1?(zs=n.pointerId,In={startX:n.clientX,startY:n.clientY,lastX:n.clientX,lastY:n.clientY,moved:0,button:n.button}):kn.size>=2&&(Ta=km(),In&&(In.moved=99))}});Gn.addEventListener("pointermove",n=>{if(!kn.has(n.pointerId))return;if(kn.set(n.pointerId,{x:n.clientX,y:n.clientY}),kn.size>=2){const i=km();We.mode==="3p"&&i!==null&&Ta!==null&&We.zoom((Ta-i)*.015),Ta=i;return}if(zs!==n.pointerId||!In)return;const e=n.clientX-In.lastX,t=n.clientY-In.lastY;In.lastX=n.clientX,In.lastY=n.clientY,In.moved+=Math.hypot(e,t),We.rotate(-e*.0045,-t*.0038)});Gn.addEventListener("pointerup",n=>{if(!kn.has(n.pointerId))return;const e=zs===n.pointerId&&In!==null&&In.moved<8&&In.button===0&&kn.size===1;if(hu(n.pointerId),!e||We.mode!=="3p"||!Sn.classList.contains("hidden"))return;const t=Gn.getBoundingClientRect(),i=new Re((n.clientX-t.left)/t.width*2-1,-((n.clientY-t.top)/t.height)*2+1);kh.setFromCamera(i,We.camera);const s=new Hi(new F(0,1,0),-.04),a=new F;if(!kh.ray.intersectPlane(s,a))return;const r=a.x,o=a.z,l=Math.round(r),c=Math.round(o),d=Nm().find(f=>Math.hypot(f.x-r,f.y-o)<=.85);d?(Li=d.id,Ni=null,Ue(`已锁定「${d.label}」，自动寻路过去`)):(Li=null,Ni=null),bi=Lw(Fn.w,Fn.h,(f,u)=>!Lo(f,u),{x:Math.round(Ae.x),y:Math.round(Ae.y)},{x:l,y:c}),bi.length===0&&d&&Math.hypot(d.x-Ae.x,d.y-Ae.y)<=1.85&&(wi=gu(),Ks())});Gn.addEventListener("pointercancel",n=>{hu(n.pointerId)});Gn.addEventListener("lostpointercapture",n=>{hu(n.pointerId)});Gn.addEventListener("wheel",n=>{We.mode==="3p"&&(n.preventDefault(),We.zoom(n.deltaY>0?.35:-.35))},{passive:!1});let sl={x:0,y:0},qi=null;Td.addEventListener("pointerdown",n=>{if(!(!Sn.classList.contains("hidden")||qi!==null)){qi={id:n.pointerId,x:n.clientX,y:n.clientY};try{Td.setPointerCapture(n.pointerId)}catch{}Po.style.left=`${n.clientX}px`,Po.style.top=`${n.clientY-86}px`,Po.classList.remove("hidden"),Li=null,Ni=null,bi=[]}});window.addEventListener("pointermove",n=>{if(!qi||n.pointerId!==qi.id)return;const e=n.clientX-qi.x,t=n.clientY-qi.y,i=Math.hypot(e,t),s=38,a=i>s?s/i:1;sl={x:e*a/s,y:t*a/s},xm.style.transform=`translate(calc(-50% + ${e*a}px), calc(-50% + ${t*a}px))`});const mu=n=>{qi&&n.pointerId===qi.id&&Lm()};Td.addEventListener("lostpointercapture",mu);window.addEventListener("pointerup",mu);window.addEventListener("pointercancel",mu);function Nm(){const n=Ts(),e=[...Fn.props];return dn==="bakery_main"&&e.push({id:"dog_1",kind:"pet_dog",x:Cn.x,y:Cn.y,label:"小狗",zoneTag:"kitchen"}),e.push(...qx(dn,n)),e}function gu(){const n=dn==="bakery_main"&&Ae.x>=8&&Ae.x<=22&&Ae.y>=6&&Ae.y<=13,e=m2({x:Ae.x,y:Ae.y,dir:Ae.dir,heldKind:ei,inKitchenOrDining:n,buildMode:_s,viewMode:We.mode,yaw:We.yaw},Nm(),Li,We.mode==="1p"?2.7:2.45);if(Ni){const t=[e.primary,...e.alternatives].find(i=>i?.id===Ni);if(t)return{...e,primary:t,alternatives:[e.primary,...e.alternatives].filter(i=>!!(i&&i.id!==t.id))}}return e}let wi=gu();function _u(){const n=wi.alternatives[0];n&&(Ni=n.id,Ue(`已切换到邻格：「${n.label}」`))}function uc(n){switch(n.kind){case"tray":return n.id.includes("cupcake")?"🧁":n.id.includes("waffle")?"🧇":n.id.includes("tomato")?"🍅":"🥐";case"stove":switch(n.stationId){case"claypot":return"🍲";case"copperpot":return"🫕";case"noodle":return"🍜";case"grill":return"🍢";case"fryer":return"🍤";case"oven":return"🍕";case"campfire":return"🔥";default:return"🍳"}case"prep":switch(n.stationId){case"mill":return"⚙️";case"jar":return"🏺";case"oilpot":return"🌶";case"slicer":return"🥩";default:return"🔪"}case"plot":return"🌱";case"sink":return"🫧";case"table_order":return"🍽";case"table_dirty":return"🧹";case"water":return"🎣";case"sign":return"🪵";case"board":return"📌";case"museum":return"🏛";case"shiye_rift":return"🌌";case"bridge":case"portal":return"🚪";case"shop_stall":return"🛒";case"forage":return n.id.includes("apple")?"🍎":"🍄";case"altar":return"🧺";case"flea_stall":return"🛍";case"gourmet_cart":return"🚚";case"pet_dog":return"🐶";case"ai_cat":return"🐱";case"npc":return"💬";default:return"✨"}}function bb(){const n=new F;return We.mode==="1p"&&We.heldAnchor.visible?(We.heldAnchor.getWorldPosition(n),n):(Rr.getWorldPosition(n),n)}function Ks(){const n=wi.primary;if(!n){Ue(_s?"装修模式已开启（做菜对话上锁）":"附近没有匹配手持物的目标");return}if(n.kind==="tray"&&n.trayInfo){const e=n.id.includes("cupcake")?"cupcake":n.id.includes("waffle")?"waffle":n.id.includes("tomato")?"tomato":"croissant",t=ei==="none"?"take":"put",i=(a,r)=>{if(n.trayInfo)if(t==="take")n.trayInfo.count=a??Math.max(0,n.trayInfo.count-1),xt.isConnected()||(or+=1),At.updateTrayVisual(n),Pe.markDirty(!0),Wi=e==="tomato"?"croissant":e,ei="ingredient",vs=e,yl(),vl(),Ue(`从「${n.label}」取出 1 个${n.trayInfo.itemName}（${n.trayInfo.count}/${n.trayInfo.capacity}）`);else{const o=a??Math.min(n.trayInfo.capacity,n.trayInfo.count+1),l=bb();n.trayInfo.count=o,!xt.isConnected()&&r!==!0&&or<=0&&(Pe.save.coins+=5),Pe.markDirty(!0),At.spawnFlyToTarget(l,n,e,()=>{At.updateTrayVisual(n)}),Ue(xt.isConnected()?r?`已摆回「${n.label}」（${o}/${n.trayInfo.capacity}）`:`成品已摆进「${n.label}」（${o}/${n.trayInfo.capacity}），赏金 +5`:r?`已摆回「${n.label}」（${o}/${n.trayInfo.capacity}）`:`摆进「${n.label}」（${o}/${n.trayInfo.capacity}），整理赏金 +5`)}};if(xt.isConnected()){const a={trayId:n.id,mode:t};t==="put"&&(ei==="dish"&&ms?(a.putKind="dish",a.dishStackKey=ms):a.putKind="sort"),xt.request("tray.interact",a).then(r=>{if(!r.ok){Ue(String(r.d.error??"托盘操作失败"));return}t==="put"&&a.putKind==="dish"&&Fs("none");const o=r.d.tray;i(o?.count,!!r.d.sorted)});return}if(t==="take"&&n.trayInfo.count<=0){Ue(`「${n.label}」已经空啦`);return}if(t==="put"&&n.trayInfo.count>=n.trayInfo.capacity){Ue(`「${n.label}」已摆满（${n.trayInfo.count}/${n.trayInfo.capacity}）`);return}const s=t==="put"&&or>0;s&&(or-=1),i(void 0,s);return}if(n.kind==="portal"){const e=J2(dn,n.id);e?Mm(e.toZone,{x:e.spawnX,y:e.spawnY,yaw:e.spawnYaw},{fromZone:dn,portalId:n.id}):Dr(pt)}else if(n.kind==="water")iu(pt,n.id,n.label);else if(n.kind==="forage"){if(xt.isConnected()){xt.request("forage.pick",{propId:n.id}).then(a=>{if(a.ok&&a.d.item){const r=a.d.item;Ue(`采到了 ${r.name??"野货"} ×${r.count??1}`)}else Ue(String(a.d.error??"暂时采不了"))});return}const e=G2[n.id],t=Date.now(),i=Rh.get(n.id)??0;if(!e){Ue("这处暂时没有可采的野货");return}if(t<i){Ue("这丛野货刚采过，过会儿再来");return}Rh.set(n.id,t+15e3);const s=Yn.get(e.itemId)?.name??e.itemId;Pe.save.inventory=As(Pe.save.inventory,{itemId:e.itemId,name:s,stars:e.stars,count:e.count,kind:"ingredient"}),Pe.markDirty(!0),Ue(`采到了 ${"★".repeat(e.stars)} ${s} ×${e.count}`)}else if(n.kind==="shop_stall")Jw(pt,n.id);else if(n.kind==="flea_stall")_d(pt,n.id);else if(n.kind==="gourmet_cart")vd(pt);else if(n.kind==="museum")um(pt);else if(n.kind==="shiye_rift")fm(pt);else if(n.kind==="altar")cm(pt);else if(n.kind==="prep"){const e=n.stationId??"board";om(pt,e)}else if(n.kind==="stove"){const e=n.stationId??"wok";lm(pt,e,Date.now())}else if(n.kind==="plot"){if(xt.isConnected()){xt.request("plot.interact",{plotId:n.id}).then(i=>{if(i.ok){const s=String(i.d.msg??i.d.note??"已打理这块菜地");typeof i.d.newLabel=="string"&&(n.label=i.d.newLabel);const a=i.d.plot,r=Fn.crops.find(o=>`plot_${o.x}_${o.y}`===n.id);r&&a&&(a.crop!==void 0&&(r.crop=a.crop),a.stage!==void 0&&(r.stage=a.stage),a.watered!==void 0&&(r.watered=a.watered),At.updateCropVisual(r.x,r.y)),Ue(s)}else Ue(String(i.d.error??"暂时无法操作这块菜地"))});return}const e=Pe.interactPlot(n.id,Date.now());n.label=e.newLabel;const t=Fn.crops.find(i=>`plot_${i.x}_${i.y}`===n.id);t&&At.updateCropVisual(t.x,t.y),Ue(e.msg)}else if(n.kind==="table_order"){if(ei==="dish"&&ms){if(xt.isConnected()){xt.request("table.serve",{tableId:n.id,stackKey:ms}).then(s=>{if(s.ok){s.d.nextOrder&&typeof s.d.nextOrder=="object"&&(Pe.tables[n.id]={tableId:n.id,state:"order",order:s.d.nextOrder,spawnCooldownSec:0},Pe.syncTableProps()),Fs("none"),At.updateTableVisual(n.id);const a=String(s.d.note??"客人吃得很开心"),r=Number(s.d.earnedCoins??0),o=Number(s.d.repGain??0),l=Number(s.d.affinityDelta??0),c=l>0?`，熟客好感 +${l}`:"";Ue(`上菜成功！${a}，金币 +${r}，口碑 +${o}${c}`)}else Ue(String(s.d.error??"上菜失败"))});return}const e=Ts(),t=Ji(Pe.save.m4,Pe.save.rep,e),i=Pe.serveDish(n.id,ms,e.season,{clock:e,heatTier:t.tier});if(i.ok){Fs("none"),At.updateTableVisual(n.id);const s=i.affinityDelta>0?`，熟客好感 +${i.affinityDelta}`:"";Ue(`上菜成功！${i.note}，金币 +${i.earnedCoins}，口碑 +${i.repGain}${s}`);return}}Kw(pt,n.id)}else if(n.kind==="table_dirty"){if(xt.isConnected()){Ue("联机模式下餐桌自动翻台迎客，无需手洗脏盘");return}Pe.clearDirtyTable(n.id)&&(Fs("dirty_plate"),At.updateTableVisual(n.id),Ue("已收起脏盘子，端去右侧水槽按 E 洗碗吧"))}else if(n.kind==="sink"){if(xt.isConnected()){Ue("联机模式下餐桌自动翻台，无需洗碗");return}if(ei==="dirty_plate"){const e=Pe.washDishes();Fs("none"),Ue(`盘子洗得锃亮！清洁赏金 +${e}`)}else Ue("水槽空着，手里端着脏盘子时按 E 洗碗")}else n.kind==="ai_cat"||n.kind==="npc"?Er(pt,n.id):n.kind==="board"?dm(pt):n.kind==="sign"?Cr.click():Ue(`已执行：${n.label}`)}let Do=null,al=null;function vu(){Do!==null&&(window.clearInterval(Do),Do=null),al=null}Ed.addEventListener("pointerdown",n=>{Sn.classList.contains("hidden")&&(Ks(),vu(),al=n.pointerId,Do=window.setInterval(()=>{if(!Sn.classList.contains("hidden"))return;const e=wi.primary?.kind;(e==="tray"||e==="plot")&&Ks()},280))});const Dm=n=>{al!==null&&n.pointerId===al&&vu()};window.addEventListener("pointerup",Dm);window.addEventListener("pointercancel",Dm);function yu(){const n=window.innerWidth,e=Math.max(1,window.innerHeight);ni.setSize(n,e,!1),We.resize(n/e),Pd()}window.addEventListener("resize",yu);window.addEventListener("orientationchange",()=>{window.setTimeout(yu,60)});yu();let xo=performance.now(),An=0;function Uo(n){if(Xn==="mobile-portrait-prompt"||Xn==="afk-view"){if(Io>0&&n-Io<40){requestAnimationFrame(Uo);return}Io=n;const y=Math.max(0,Math.min(.25,(n-xo)/1e3));xo=n,An+=y;const x=Date.now(),w=Pe.tick(y,x);if(w.newlyReady.length>0){const _=w.newlyReady[0];Ue(`🍲「${_.result?.name??"料理"}」出锅并自动保温啦，随时来盛`)}else w.stage1RewardMsg?Ue(w.stage1RewardMsg):w.newOrderTable&&(At.updateTableVisual("table_1"),At.updateTableVisual("table_2"),Ue(w.newOrderTable));if($n.root.position.set(Ae.x,.04,Ae.y),$n.root.rotation.y=-We.yaw,$n.root.visible=!0,We.heldAnchor.visible=!1,dn==="bakery_main"?(We.camera.position.set(15+Math.sin(An*.18)*.45,5.2,16.4),We.camera.lookAt(15,1.05,9.6),Qt.setCutaway(!0,!0)):(We.camera.position.set(Ae.x+Math.sin(An*.18)*.6,5.6,Ae.y+6.8),We.camera.lookAt(Ae.x,.95,Ae.y-.6),Qt.setCutaway(!1,!1)),dn==="bakery_main"&&(hs.root.rotation.y=Math.atan2(Ae.x-yo.x,Ae.y-yo.y),hs.head.rotation.x=-.18+Math.sin(An*2.1)*.06,hs.tail.rotation.z=-.6+Math.sin(An*3.5)*.22,xa.root.position.set(Cn.x,.04,Cn.y),xa.tail.rotation.x=Math.sin(An*7)*.25),w.autoWateredPlots)for(const _ of w.autoWateredPlots)At.updateCropVisual(_.x,_.y);if(w.maturedPlots)for(const _ of w.maturedPlots)At.updateCropVisual(_.x,_.y);mi.update(y);const A=Ts(x),b=Ji(Pe.save.m4,Pe.save.rep,A);wd.sync(dn,Qt.scene,A,Ae.x,Ae.y,An),Qt.setTownMood?.({waveActive:b.isWaveActive,isFestival:A.dayOfSeason===15,phase:A.phase}),Qt.updateEffects(y,An,A.phase),Xn==="afk-view"&&n-Ad>=1e3&&(Ad=n,Ss(x)),Os>0&&(Os-=y,Os<=0&&il.classList.add("hidden")),ni.render(Qt.scene,We.camera),requestAnimationFrame(Uo);return}const t=Math.max(0,Math.min(.05,(n-xo)/1e3));xo=n,An+=t;const i=document.hidden?null:_m.poll(),s=!Sn.classList.contains("hidden");if(i?.connected)if(s){if(i.back)Rs();else if(i.interact){const y=document.getElementById("fishPullBtn")??document.getElementById("shiyeGrabBtn");y&&!y.disabled&&y.click()}}else(i.lookX!==0||i.lookY!==0)&&We.rotate(-i.lookX*2.2*t,-i.lookY*1.7*t),i.interact&&Ks(),i.cycleAlt&&_u(),i.bag&&cu.click(),i.prevHeld&&Ih(-1),i.nextHeld&&Ih(1),i.map&&Dr(pt),i.journal&&nl(pt),i.toggleView&&fu();let a=sl.x+(!s&&i?.connected?i.moveX:0),r=-sl.y+(!s&&i?.connected?-i.moveY:0);if((di.has("w")||di.has("arrowup"))&&(r+=1),(di.has("s")||di.has("arrowdown"))&&(r-=1),(di.has("a")||di.has("arrowleft"))&&(a-=1),(di.has("d")||di.has("arrowright"))&&(a+=1),Ae.moving=!1,Math.hypot(a,r)>.1){const y=Math.hypot(a,r),x=r/y,w=a/y,{fx:A,fz:b}=We.getForwardXZ(),_=-b,M=A,C=A*x+_*w,R=b*x+M*w,L=4.4*od(Pe.save.vitals),U=Math.max(.5,Math.min(Fn.w-1.5,Ae.x+C*L*t)),P=Math.max(.5,Math.min(Fn.h-1.5,Ae.y+R*L*t));Lo(Math.floor(U+.5),Math.floor(Ae.y+.5))||(Ae.x=U),Lo(Math.floor(Ae.x+.5),Math.floor(P+.5))||(Ae.y=P),Math.abs(C)>Math.abs(R)?Ae.dir=C>0?"right":"left":Ae.dir=R>0?"down":"up",Ae.moving=!0,Ae.walkAcc+=t*9}else if(bi.length>0){const y=bi[0],x=y.x-Ae.x,w=y.y-Ae.y,A=Math.hypot(x,w);if(A<.08)Ae.x=y.x,Ae.y=y.y,bi.shift(),bi.length===0&&Li&&(Ks(),Li=null);else{const b=Math.min(A,4.6*od(Pe.save.vitals)*t);Ae.x=Math.max(.5,Math.min(Fn.w-1.5,Ae.x+x/A*b)),Ae.y=Math.max(.5,Math.min(Fn.h-1.5,Ae.y+w/A*b)),Math.abs(x)>Math.abs(w)?Ae.dir=x>0?"right":"left":Ae.dir=w>0?"down":"up",Ae.moving=!0,Ae.walkAcc+=t*9}}const o=Date.now(),l=Pe.tick(t,o);if(l.newlyReady.length>0){const y=l.newlyReady[0];Ue(`🍲「${y.result?.name??"料理"}」出锅并自动保温啦，随时来端`)}else l.stage1RewardMsg?Ue(l.stage1RewardMsg):l.newOrderTable&&(At.updateTableVisual("table_1"),At.updateTableVisual("table_2"),Ue(l.newOrderTable));$n.root.position.set(Ae.x,.04,Ae.y),$n.root.rotation.y=-We.yaw;const c=Ae.moving?Math.sin(Ae.walkAcc)*.42:0;if($n.leftLeg.rotation.x=c,$n.rightLeg.rotation.x=-c,$n.leftArm.rotation.x=-c*.65,$n.rightArm.rotation.x=ei!=="none"?.55:c*.65,We.update(t,Ae.x,Ae.y,Lo,$n.root,dn==="bakery_main"),Qt.setCutaway(We.camera.position.z>12.1&&We.getBlend()>.15,We.getBlend()>.3),wi=gu(),dn==="bakery_main"){const y=Math.atan2(Ae.x-yo.x,Ae.y-yo.y);hs.root.rotation.y=y,hs.head.rotation.x=-.18+Math.sin(An*2.1)*.06,hs.tail.rotation.z=-.6+Math.sin(An*3.5)*.22,Cn.yielding=wi.yieldPetIds.includes("dog_1");const x=Cn.yielding?Cn.homeX:18.2,w=Cn.yielding?Cn.homeY:8.65;Cn.x+=(x-Cn.x)*Math.min(1,t*6),Cn.y+=(w-Cn.y)*Math.min(1,t*6),xa.root.position.set(Cn.x,.04,Cn.y),xa.tail.rotation.x=Math.sin(An*7)*.25}if(mi.update(t),xt.isConnected()&&xt.sendMove(Ae.x,Ae.y,Ae.dir,We.yaw,We.mode,Ae.moving?"walk":"idle"),l.autoWateredPlots){for(const y of l.autoWateredPlots)At.updateCropVisual(y.x,y.y);Ue(`🌧 下雨啦！后院 ${l.autoWateredPlots.length} 块未熟菜地已自动润土`)}if(l.maturedPlots)for(const y of l.maturedPlots)At.updateCropVisual(y.x,y.y);const d=Ts(o),f=Ji(Pe.save.m4,Pe.save.rep,d);wd.sync(dn,Qt.scene,d,Ae.x,Ae.y,An),Qt.setTownMood?.({waveActive:f.isWaveActive,isFestival:d.dayOfSeason===15,phase:d.phase}),Qt.setHighlight(wi.primary,ei,vs,We.mode,An),Qt.updateEffects(t,An,d.phase),tb.textContent=`${gm[d.weather]??"☀️"} ${d.seasonZh} · 第 ${d.dayOfSeason} 天 · ${d.weatherZh}`,nb.textContent=Hp(d),eb.textContent=`🔥 Lv.${f.tier}`;const u=d.townEvent??f.wave;u?(cc.textContent=u,cc.classList.remove("hidden")):cc.classList.add("hidden"),document.getElementById("coinText").textContent=`🪙 ${Pe.save.coins}`,document.getElementById("repText").textContent=`★ 口碑 ${Pe.save.rep}`,yb.style.width=`${Math.round(Pe.save.vitals.hunger)}%`,xb.style.width=`${Math.round(Pe.save.vitals.thirst)}%`;const h=Pe.getDishes().reduce((y,x)=>y+x.item.count,0);Ah.textContent=String(h),Ah.classList.toggle("hidden",h<=0);const g=wi.primary,v=We.mode==="1p";if(wh.classList.toggle("hidden",!v),wh.classList.toggle("locked",!!g),v&&g){const y=g.trayInfo?` · ${g.trayInfo.count}/${g.trayInfo.capacity}`:g.kind==="stove"&&g.stationId?Pe.getStoveLabelSuffix(g.stationId,o):"";lc.textContent=`${uc(g)} ${g.label}${y} · E`,lc.classList.remove("hidden")}else lc.classList.add("hidden");g?(Ed.classList.remove("dim"),Mh.textContent=uc(g),Eh.textContent=g.trayInfo?`${g.trayInfo.count}/${g.trayInfo.capacity}`:g.kind==="stove"&&g.stationId?`${g.label}${Pe.getStoveLabelSuffix(g.stationId,o)}`:g.label):(Ed.classList.add("dim"),Mh.textContent=_s?"🛠":"·",Eh.textContent=_s?"装修锁定":"靠近试试");const m=wi.alternatives.slice(0,2),p=m.map(y=>y.id).join(",");p!==Ch&&(Ch=p,Th.innerHTML="",m.forEach((y,x)=>{const w=document.createElement("button");w.type="button",w.className="alt-dot",w.dataset.idx=String(x),w.title=`切换到：${y.label}`,w.textContent=uc(y),w.addEventListener("pointerdown",A=>{A.stopPropagation(),Ni=y.id,Ue(`已切换到邻格：「${y.label}」`)}),Th.appendChild(w)})),Os>0&&(Os-=t,Os<=0&&il.classList.add("hidden")),ni.render(Qt.scene,We.camera),requestAnimationFrame(Uo)}const lr=new URLSearchParams(window.location.search),Lh=lr.get("ws");if(Lh){const n=es(Lh);n?(Rd={url:n,invite:(lr.get("invite")??"").trim().slice(0,64),nickname:(lr.get("nick")??"").trim().slice(0,16)||"店长"},window.setTimeout(()=>{pl(pt),Ue("已从链接预填联机地址，请确认来源可信后手动点击连接")},0)):Ue("链接中的联机地址无效或不受支持，已安全忽略");const e=new URL(window.location.href);e.searchParams.delete("invite"),e.searchParams.delete("ws"),e.searchParams.delete("nick"),window.history.replaceState(null,"",e.toString())}else if(lr.has("invite")||lr.has("nick")){const n=new URL(window.location.href);n.searchParams.delete("invite"),n.searchParams.delete("nick"),window.history.replaceState(null,"",n.toString())}window.__nongfuDebug={getMode:()=>We.mode,getBlend:()=>We.getBlend(),getPrimary:()=>wi.primary?.id??null,getZone:()=>dn,enterZone:(n,e)=>du(n,e,!0),connect:(n,e,t)=>xt.connect({url:n,invite:e,nickname:t}),openStove:n=>lm(pt,n,Date.now()),openPrep:n=>om(pt,n),openJournal:()=>nl(pt,Date.now()),openJournalTab:n=>nl(pt,Date.now(),n),openNpc:n=>Er(pt,n),openBoard:()=>dm(pt),openMuseum:()=>um(pt),openAltar:()=>cm(pt),openShiye:()=>fm(pt),getM4Summary:()=>{const n=Ts(),e=Ji(Pe.save.m4,Pe.save.rep,n);return{clock:n,heat:e,mountedNpcIds:wd.getMountedIds(),m4:Pe.save.m4,townShowcaseCount:Object.keys(Pe.townShowcase).length,online:xt.isConnected()}},openBag:()=>tl(pt),openZoneMap:()=>Dr(pt),openOnline:()=>pl(pt),openPlatform:()=>su(pt,Im),setAfkMode:n=>Fa(!!n),getOrientationState:()=>Xn,openFishing:(n="fish_stream")=>iu(pt,n,n==="fish_pier"?"东海深水栈桥钓点":"森林瀑布溪流钓点"),getOnlineInfo:()=>({connected:xt.isConnected(),onlineCount:xt.getOnlineCount(),peerCount:mi.getPeers().length}),setPose:(n,e,t,i,s)=>{Ae.x=n,Ae.y=e,We.yaw=t,We.pitch=i,s&&(We.setMode(s),uu(s)),xt.isConnected()&&xt.sendMove(n,e,Ae.dir,t,We.mode,"idle",!0)}};requestAnimationFrame(Uo);
