/*!
House Control for Home Assistant · https://github.com/waychane/ha-house-control

Based on House Control · https://github.com/0xProbabillity/house-control

MIT License

Copyright (c) 2026 0xProbability
Copyright (c) 2026 waychane (Home Assistant adaptation)

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

Three.js · https://threejs.org/

The MIT License

Copyright © 2010-2026 three.js authors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.
*/
var Cf=0,mu=1,If=2;var Hs=1,ql=2,Hr=3,xi=0,Tn=1,xn=2,Yn=0,kr=1,zn=2,gu=3,xu=4,Pf=5;var ks=100,Lf=101,Df=102,Nf=103,Uf=104,Ff=200,Of=201,Bf=202,zf=203,_u=204,vu=205,Hf=206,kf=207,Gf=208,Vf=209,Wf=210,Xf=211,qf=212,$f=213,Yf=214,ul=0,dl=1,fl=2,Tr=3,pl=4,ml=5,gl=6,xl=7,yu=0,Zf=1,Jf=2,ri=0,Ko=1,jo=2,Qo=3,Fi=4,ta=5,ea=6,na=7;var bu=300,cs=301,Gs=302,$l=303,Yl=304,ia=306,Ki=1e3,hi=1001,_l=1002,ln=1003,Kf=1004;var sa=1005;var cn=1006,Zl=1007;var hs=1008;var Cn=1009,Mu=1010,Su=1011,Gr=1012,Jl=1013,oi=1014,Zn=1015,Qe=1016,Kl=1017,jl=1018,Vr=1020,wu=35902,Eu=35899,Tu=1021,Au=1022,Jn=1023,fi=1026,us=1027,Ql=1028,tc=1029,ds=1030,ec=1031;var nc=1033,ra=33776,oa=33777,aa=33778,la=33779,ic=35840,sc=35841,rc=35842,oc=35843,ac=36196,lc=37492,cc=37496,hc=37488,uc=37489,ca=37490,dc=37491,fc=37808,pc=37809,mc=37810,gc=37811,xc=37812,_c=37813,vc=37814,yc=37815,bc=37816,Mc=37817,Sc=37818,wc=37819,Ec=37820,Tc=37821,Ac=36492,Rc=36494,Cc=36495,Ic=36283,Pc=36284,ha=36285,Lc=36286;var yo=2300,vl=2301,cl=2302,eu=2303,nu=2400,iu=2401,su=2402;var jf=3200;var Dc=0,Qf=1,Oi="",qe="srgb",bo="srgb-linear",Mo="linear",Re="srgb";var hl=7680;var tp=519,ep=512,np=513,ip=514,Nc=515,sp=516,rp=517,Uc=518,op=519,Ru=35044,Fc=35048;var Cu="300 es",ii=2e3,Ar=2001;function pm(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function mm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function So(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ap(){let i=So("canvas");return i.style.display="block",i}var Gd={},Rr=null;function wo(...i){let t="THREE."+i.shift();Rr?Rr("log",t,...i):console.log(t,...i)}function lp(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ne(...i){i=lp(i);let t="THREE."+i.shift();if(Rr)Rr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function ae(...i){i=lp(i);let t="THREE."+i.shift();if(Rr)Rr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Rs(...i){let t=i.join(" ");t in Gd||(Gd[t]=!0,ne(...i))}function cp(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var hp={[ul]:dl,[fl]:gl,[pl]:xl,[Tr]:ml,[dl]:ul,[gl]:fl,[xl]:pl,[ml]:Tr},pi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Vd=1234567,wr=Math.PI/180,Cs=180/Math.PI;function di(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(mn[i&255]+mn[i>>8&255]+mn[i>>16&255]+mn[i>>24&255]+"-"+mn[t&255]+mn[t>>8&255]+"-"+mn[t>>16&15|64]+mn[t>>24&255]+"-"+mn[e&63|128]+mn[e>>8&255]+"-"+mn[e>>16&255]+mn[e>>24&255]+mn[n&255]+mn[n>>8&255]+mn[n>>16&255]+mn[n>>24&255]).toLowerCase()}function fe(i,t,e){return Math.max(t,Math.min(e,i))}function Iu(i,t){return(i%t+t)%t}function gm(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function xm(i,t,e){return i!==t?(e-i)/(t-i):0}function xo(i,t,e){return(1-e)*i+e*t}function _m(i,t,e,n){return xo(i,t,1-Math.exp(-e*n))}function vm(i,t=1){return t-Math.abs(Iu(i,t*2)-t)}function ym(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function bm(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Mm(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Sm(i,t){return i+Math.random()*(t-i)}function wm(i){return i*(.5-Math.random())}function Em(i){i!==void 0&&(Vd=i);let t=Vd+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Tm(i){return i*wr}function Am(i){return i*Cs}function Rm(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Cm(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Im(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Pm(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),f=r((t-n)/2),u=o((t-n)/2),d=r((n-t)/2),g=o((n-t)/2);switch(s){case"XYX":i.set(a*h,l*f,l*u,a*c);break;case"YZY":i.set(l*u,a*h,l*f,a*c);break;case"ZXZ":i.set(l*f,l*u,a*h,a*c);break;case"XZX":i.set(a*h,l*g,l*d,a*c);break;case"YXY":i.set(l*d,a*h,l*g,a*c);break;case"ZYZ":i.set(l*g,l*d,a*h,a*c);break;default:ne("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ni(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:case Uint8ClampedArray:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function Le(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}var be={DEG2RAD:wr,RAD2DEG:Cs,generateUUID:di,clamp:fe,euclideanModulo:Iu,mapLinear:gm,inverseLerp:xm,lerp:xo,damp:_m,pingpong:vm,smoothstep:ym,smootherstep:bm,randInt:Mm,randFloat:Sm,randFloatSpread:wm,seededRandom:Em,degToRad:Tm,radToDeg:Am,isPowerOfTwo:Rm,ceilPowerOfTwo:Cm,floorPowerOfTwo:Im,setQuaternionFromProperEuler:Pm,normalize:Le,denormalize:ni},yt=class i{static{i.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=fe(this.x,t.x,e.x),this.y=fe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=fe(this.x,t,e),this.y=fe(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(fe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(fe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},mi=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],u=r[o+0],d=r[o+1],g=r[o+2],b=r[o+3];if(f!==b||l!==u||c!==d||h!==g){let p=l*u+c*d+h*g+f*b;p<0&&(u=-u,d=-d,g=-g,b=-b,p=-p);let m=1-a;if(p<.9995){let M=Math.acos(p),y=Math.sin(M);m=Math.sin(m*M)/y,a=Math.sin(a*M)/y,l=l*m+u*a,c=c*m+d*a,h=h*m+g*a,f=f*m+b*a}else{l=l*m+u*a,c=c*m+d*a,h=h*m+g*a,f=f*m+b*a;let M=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=M,c*=M,h*=M,f*=M}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[o],u=r[o+1],d=r[o+2],g=r[o+3];return t[e]=a*g+h*f+l*d-c*u,t[e+1]=l*g+h*u+c*f-a*d,t[e+2]=c*g+h*d+a*u-l*f,t[e+3]=h*g-a*f-l*u-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),f=a(r/2),u=l(n/2),d=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=u*h*f+c*d*g,this._y=c*d*f-u*h*g,this._z=c*h*g+u*d*f,this._w=c*h*f-u*d*g;break;case"YXZ":this._x=u*h*f+c*d*g,this._y=c*d*f-u*h*g,this._z=c*h*g-u*d*f,this._w=c*h*f+u*d*g;break;case"ZXY":this._x=u*h*f-c*d*g,this._y=c*d*f+u*h*g,this._z=c*h*g+u*d*f,this._w=c*h*f-u*d*g;break;case"ZYX":this._x=u*h*f-c*d*g,this._y=c*d*f+u*h*g,this._z=c*h*g-u*d*f,this._w=c*h*f+u*d*g;break;case"YZX":this._x=u*h*f+c*d*g,this._y=c*d*f+u*h*g,this._z=c*h*g-u*d*f,this._w=c*h*f-u*d*g;break;case"XZY":this._x=u*h*f-c*d*g,this._y=c*d*f-u*h*g,this._z=c*h*g+u*d*f,this._w=c*h*f+u*d*g;break;default:ne("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],f=e[10],u=n+a+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>f){let d=2*Math.sqrt(1+n-a-f);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>f){let d=2*Math.sqrt(1+a-n-f);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+f-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(fe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class i{static{i.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Wd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Wd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),f=2*(r*n-o*e);return this.x=e+l*c+o*f-a*h,this.y=n+l*h+a*c-r*f,this.z=s+l*f+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=fe(this.x,t.x,e.x),this.y=fe(this.y,t.y,e.y),this.z=fe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=fe(this.x,t,e),this.y=fe(this.y,t,e),this.z=fe(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(fe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Rh.copy(this).projectOnVector(t),this.sub(Rh)}reflect(t){return this.sub(Rh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(fe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Rh=new I,Wd=new mi,ue=class i{static{i.prototype.isMatrix3=!0}constructor(t,e,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],f=n[7],u=n[2],d=n[5],g=n[8],b=s[0],p=s[3],m=s[6],M=s[1],y=s[4],v=s[7],w=s[2],E=s[5],x=s[8];return r[0]=o*b+a*M+l*w,r[3]=o*p+a*y+l*E,r[6]=o*m+a*v+l*x,r[1]=c*b+h*M+f*w,r[4]=c*p+h*y+f*E,r[7]=c*m+h*v+f*x,r[2]=u*b+d*M+g*w,r[5]=u*p+d*y+g*E,r[8]=u*m+d*v+g*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=h*o-a*c,u=a*l-h*r,d=c*r-o*l,g=e*f+n*u+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/g;return t[0]=f*b,t[1]=(s*c-h*n)*b,t[2]=(a*n-s*o)*b,t[3]=u*b,t[4]=(h*e-s*l)*b,t[5]=(s*r-a*e)*b,t[6]=d*b,t[7]=(n*l-c*e)*b,t[8]=(o*e-n*r)*b,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return Rs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ch.makeScale(t,e)),this}rotate(t){return Rs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ch.makeRotation(-t)),this}translate(t,e){return Rs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ch.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Ch=new ue,Xd=new ue().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),qd=new ue().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Lm(){let i={enabled:!0,workingColorSpace:bo,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Re&&(s.r=Di(s.r),s.g=Di(s.g),s.b=Di(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Re&&(s.r=Er(s.r),s.g=Er(s.g),s.b=Er(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Oi?Mo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Rs("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Rs("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[bo]:{primaries:t,whitePoint:n,transfer:Mo,toXYZ:Xd,fromXYZ:qd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:qe},outputColorSpaceConfig:{drawingBufferColorSpace:qe}},[qe]:{primaries:t,whitePoint:n,transfer:Re,toXYZ:Xd,fromXYZ:qd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:qe}}}),i}var ye=Lm();function Di(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Er(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var lr,yl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{lr===void 0&&(lr=So("canvas")),lr.width=t.width,lr.height=t.height;let s=lr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=lr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=So("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Di(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Di(e[n]/255)*255):e[n]=Di(e[n]);return{data:e,width:t.width,height:t.height}}else return ne("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Dm=0,Cr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Dm++}),this.uuid=di(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Ih(s[o].image)):r.push(Ih(s[o]))}else r=Ih(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Ih(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?yl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ne("Texture: Unable to serialize Texture."),{})}var Nm=0,Ph=new I,wn=class i extends pi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=hi,s=hi,r=cn,o=hs,a=Jn,l=Cn,c=i.DEFAULT_ANISOTROPY,h=Oi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Nm++}),this.uuid=di(),this.name="",this.source=new Cr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new yt(0,0),this.repeat=new yt(1,1),this.center=new yt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ue,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(Ph).x}get height(){return this.source.getSize(Ph).y}get depth(){return this.source.getSize(Ph).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){ne(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ne(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==bu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ki:t.x=t.x-Math.floor(t.x);break;case hi:t.x=t.x<0?0:1;break;case _l:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ki:t.y=t.y-Math.floor(t.y);break;case hi:t.y=t.y<0?0:1;break;case _l:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};wn.DEFAULT_IMAGE=null;wn.DEFAULT_MAPPING=bu;wn.DEFAULT_ANISOTROPY=1;var Te=class i{static{i.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],u=l[1],d=l[5],g=l[9],b=l[2],p=l[6],m=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-b)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+b)<.1&&Math.abs(g+p)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(c+1)/2,v=(d+1)/2,w=(m+1)/2,E=(h+u)/4,x=(f+b)/4,_=(g+p)/4;return y>v&&y>w?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=E/n,r=x/n):v>w?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=E/s,r=_/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=x/r,s=_/r),this.set(n,s,r,e),this}let M=Math.sqrt((p-g)*(p-g)+(f-b)*(f-b)+(u-h)*(u-h));return Math.abs(M)<.001&&(M=1),this.x=(p-g)/M,this.y=(f-b)/M,this.z=(u-h)/M,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=fe(this.x,t.x,e.x),this.y=fe(this.y,t.y,e.y),this.z=fe(this.z,t.z,e.z),this.w=fe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=fe(this.x,t,e),this.y=fe(this.y,t,e),this.z=fe(this.z,t,e),this.w=fe(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(fe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},bl=class extends pi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:cn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Te(0,0,t,e),this.scissorTest=!1,this.viewport=new Te(0,0,t,e),this.textures=[];let s={width:t,height:e,depth:n.depth},r=new wn(s),o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:cn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Cr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ve=class extends bl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Eo=class extends wn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ln,this.minFilter=ln,this.wrapR=hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ml=class extends wn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ln,this.minFilter=ln,this.wrapR=hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var ve=class i{static{i.prototype.isMatrix4=!0}constructor(t,e,n,s,r,o,a,l,c,h,f,u,d,g,b,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,f,u,d,g,b,p)}set(t,e,n,s,r,o,a,l,c,h,f,u,d,g,b,p){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=f,m[14]=u,m[3]=d,m[7]=g,m[11]=b,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/cr.setFromMatrixColumn(t,0).length(),r=1/cr.setFromMatrixColumn(t,1).length(),o=1/cr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=o*h,d=o*f,g=a*h,b=a*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=d+g*c,e[5]=u-b*c,e[9]=-a*l,e[2]=b-u*c,e[6]=g+d*c,e[10]=o*l}else if(t.order==="YXZ"){let u=l*h,d=l*f,g=c*h,b=c*f;e[0]=u+b*a,e[4]=g*a-d,e[8]=o*c,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=d*a-g,e[6]=b+u*a,e[10]=o*l}else if(t.order==="ZXY"){let u=l*h,d=l*f,g=c*h,b=c*f;e[0]=u-b*a,e[4]=-o*f,e[8]=g+d*a,e[1]=d+g*a,e[5]=o*h,e[9]=b-u*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let u=o*h,d=o*f,g=a*h,b=a*f;e[0]=l*h,e[4]=g*c-d,e[8]=u*c+b,e[1]=l*f,e[5]=b*c+u,e[9]=d*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let u=o*l,d=o*c,g=a*l,b=a*c;e[0]=l*h,e[4]=b-u*f,e[8]=g*f+d,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*f+g,e[10]=u-b*f}else if(t.order==="XZY"){let u=o*l,d=o*c,g=a*l,b=a*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=u*f+b,e[5]=o*h,e[9]=d*f-g,e[2]=g*f-d,e[6]=a*h,e[10]=b*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Um,t,Fm)}lookAt(t,e,n){let s=this.elements;return Ln.subVectors(t,e),Ln.lengthSq()===0&&(Ln.z=1),Ln.normalize(),qi.crossVectors(n,Ln),qi.lengthSq()===0&&(Math.abs(n.z)===1?Ln.x+=1e-4:Ln.z+=1e-4,Ln.normalize(),qi.crossVectors(n,Ln)),qi.normalize(),Da.crossVectors(Ln,qi),s[0]=qi.x,s[4]=Da.x,s[8]=Ln.x,s[1]=qi.y,s[5]=Da.y,s[9]=Ln.y,s[2]=qi.z,s[6]=Da.z,s[10]=Ln.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],f=n[5],u=n[9],d=n[13],g=n[2],b=n[6],p=n[10],m=n[14],M=n[3],y=n[7],v=n[11],w=n[15],E=s[0],x=s[4],_=s[8],A=s[12],R=s[1],D=s[5],N=s[9],B=s[13],P=s[2],G=s[6],X=s[10],z=s[14],at=s[3],q=s[7],ct=s[11],ht=s[15];return r[0]=o*E+a*R+l*P+c*at,r[4]=o*x+a*D+l*G+c*q,r[8]=o*_+a*N+l*X+c*ct,r[12]=o*A+a*B+l*z+c*ht,r[1]=h*E+f*R+u*P+d*at,r[5]=h*x+f*D+u*G+d*q,r[9]=h*_+f*N+u*X+d*ct,r[13]=h*A+f*B+u*z+d*ht,r[2]=g*E+b*R+p*P+m*at,r[6]=g*x+b*D+p*G+m*q,r[10]=g*_+b*N+p*X+m*ct,r[14]=g*A+b*B+p*z+m*ht,r[3]=M*E+y*R+v*P+w*at,r[7]=M*x+y*D+v*G+w*q,r[11]=M*_+y*N+v*X+w*ct,r[15]=M*A+y*B+v*z+w*ht,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],f=t[6],u=t[10],d=t[14],g=t[3],b=t[7],p=t[11],m=t[15],M=l*d-c*u,y=a*d-c*f,v=a*u-l*f,w=o*d-c*h,E=o*u-l*h,x=o*f-a*h;return e*(b*M-p*y+m*v)-n*(g*M-p*w+m*E)+s*(g*y-b*w+m*x)-r*(g*v-b*E+p*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=t[9],u=t[10],d=t[11],g=t[12],b=t[13],p=t[14],m=t[15],M=e*a-n*o,y=e*l-s*o,v=e*c-r*o,w=n*l-s*a,E=n*c-r*a,x=s*c-r*l,_=h*b-f*g,A=h*p-u*g,R=h*m-d*g,D=f*p-u*b,N=f*m-d*b,B=u*m-d*p,P=M*B-y*N+v*D+w*R-E*A+x*_;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let G=1/P;return t[0]=(a*B-l*N+c*D)*G,t[1]=(s*N-n*B-r*D)*G,t[2]=(b*x-p*E+m*w)*G,t[3]=(u*E-f*x-d*w)*G,t[4]=(l*R-o*B-c*A)*G,t[5]=(e*B-s*R+r*A)*G,t[6]=(p*v-g*x-m*y)*G,t[7]=(h*x-u*v+d*y)*G,t[8]=(o*N-a*R+c*_)*G,t[9]=(n*R-e*N-r*_)*G,t[10]=(g*E-b*v+m*M)*G,t[11]=(f*v-h*E-d*M)*G,t[12]=(a*A-o*D-l*_)*G,t[13]=(e*D-n*A+s*_)*G,t[14]=(b*y-g*w-p*M)*G,t[15]=(h*w-f*y+u*M)*G,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,f=a+a,u=r*c,d=r*h,g=r*f,b=o*h,p=o*f,m=a*f,M=l*c,y=l*h,v=l*f,w=n.x,E=n.y,x=n.z;return s[0]=(1-(b+m))*w,s[1]=(d+v)*w,s[2]=(g-y)*w,s[3]=0,s[4]=(d-v)*E,s[5]=(1-(u+m))*E,s[6]=(p+M)*E,s[7]=0,s[8]=(g+y)*x,s[9]=(p-M)*x,s[10]=(1-(u+b))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=cr.set(s[0],s[1],s[2]).length(),a=cr.set(s[4],s[5],s[6]).length(),l=cr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Qn.copy(this);let c=1/o,h=1/a,f=1/l;return Qn.elements[0]*=c,Qn.elements[1]*=c,Qn.elements[2]*=c,Qn.elements[4]*=h,Qn.elements[5]*=h,Qn.elements[6]*=h,Qn.elements[8]*=f,Qn.elements[9]*=f,Qn.elements[10]*=f,e.setFromRotationMatrix(Qn),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=ii,l=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s),g,b;if(l)g=r/(o-r),b=o*r/(o-r);else if(a===ii)g=-(o+r)/(o-r),b=-2*o*r/(o-r);else if(a===Ar)g=-o/(o-r),b=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=b,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=ii,l=!1){let c=this.elements,h=2/(e-t),f=2/(n-s),u=-(e+t)/(e-t),d=-(n+s)/(n-s),g,b;if(l)g=1/(o-r),b=o/(o-r);else if(a===ii)g=-2/(o-r),b=-(o+r)/(o-r);else if(a===Ar)g=-1/(o-r),b=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=b,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},cr=new I,Qn=new ve,Um=new I(0,0,0),Fm=new I(1,1,1),qi=new I,Da=new I,Ln=new I,$d=new ve,Yd=new mi,Ni=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(fe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-fe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(fe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-fe(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(fe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-fe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:ne("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return $d.makeRotationFromQuaternion(t),this.setFromRotationMatrix($d,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Yd.setFromEuler(this),this.setFromQuaternion(Yd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ni.DEFAULT_ORDER="XYZ";var Ir=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Om=0,Zd=new I,hr=new mi,Ai=new ve,Na=new I,lo=new I,Bm=new I,zm=new mi,Jd=new I(1,0,0),Kd=new I(0,1,0),jd=new I(0,0,1),Qd={type:"added"},Hm={type:"removed"},ur={type:"childadded",child:null},Lh={type:"childremoved",child:null},je=class i extends pi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Om++}),this.uuid=di(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new I,e=new Ni,n=new mi,s=new I(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ve},normalMatrix:{value:new ue}}),this.matrix=new ve,this.matrixWorld=new ve,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ir,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return hr.setFromAxisAngle(t,e),this.quaternion.multiply(hr),this}rotateOnWorldAxis(t,e){return hr.setFromAxisAngle(t,e),this.quaternion.premultiply(hr),this}rotateX(t){return this.rotateOnAxis(Jd,t)}rotateY(t){return this.rotateOnAxis(Kd,t)}rotateZ(t){return this.rotateOnAxis(jd,t)}translateOnAxis(t,e){return Zd.copy(t).applyQuaternion(this.quaternion),this.position.add(Zd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Jd,t)}translateY(t){return this.translateOnAxis(Kd,t)}translateZ(t){return this.translateOnAxis(jd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ai.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Na.copy(t):Na.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),lo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ai.lookAt(lo,Na,this.up):Ai.lookAt(Na,lo,this.up),this.quaternion.setFromRotationMatrix(Ai),s&&(Ai.extractRotation(s.matrixWorld),hr.setFromRotationMatrix(Ai),this.quaternion.premultiply(hr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ae("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Qd),ur.child=t,this.dispatchEvent(ur),ur.child=null):ae("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Hm),Lh.child=t,this.dispatchEvent(Lh),Lh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ai.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ai.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ai),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Qd),ur.child=t,this.dispatchEvent(ur),ur.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(lo,t,Bm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(lo,zm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),f=o(t.shapes),u=o(t.skeletons),d=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};je.DEFAULT_UP=new I(0,1,0);je.DEFAULT_MATRIX_AUTO_UPDATE=!0;je.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var kt=class extends je{constructor(){super(),this.isGroup=!0,this.type="Group"}},km={type:"move"},Pr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new kt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new kt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new kt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let b of t.hand.values()){let p=e.getJointPose(b,n),m=this._getHandJoint(c,b);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,g=.005;c.inputState.pinching&&u>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(km)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new kt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},up={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},$i={h:0,s:0,l:0},Ua={h:0,s:0,l:0};function Dh(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var It=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=qe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ye.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ye.workingColorSpace){return this.r=t,this.g=e,this.b=n,ye.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ye.workingColorSpace){if(t=Iu(t,1),e=fe(e,0,1),n=fe(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Dh(o,r,t+1/3),this.g=Dh(o,r,t),this.b=Dh(o,r,t-1/3)}return ye.colorSpaceToWorking(this,s),this}setStyle(t,e=qe){function n(r){r!==void 0&&parseFloat(r)<1&&ne("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:ne("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);ne("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=qe){let n=up[t.toLowerCase()];return n!==void 0?this.setHex(n,e):ne("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Di(t.r),this.g=Di(t.g),this.b=Di(t.b),this}copyLinearToSRGB(t){return this.r=Er(t.r),this.g=Er(t.g),this.b=Er(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=qe){return ye.workingToColorSpace(gn.copy(this),t),Math.round(fe(gn.r*255,0,255))*65536+Math.round(fe(gn.g*255,0,255))*256+Math.round(fe(gn.b*255,0,255))}getHexString(t=qe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ye.workingColorSpace){ye.workingToColorSpace(gn.copy(this),e);let n=gn.r,s=gn.g,r=gn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ye.workingColorSpace){return ye.workingToColorSpace(gn.copy(this),e),t.r=gn.r,t.g=gn.g,t.b=gn.b,t}getStyle(t=qe){ye.workingToColorSpace(gn.copy(this),t);let e=gn.r,n=gn.g,s=gn.b;return t!==qe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL($i),this.setHSL($i.h+t,$i.s+e,$i.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL($i),t.getHSL(Ua);let n=xo($i.h,Ua.h,e),s=xo($i.s,Ua.s,e),r=xo($i.l,Ua.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},gn=new It;It.NAMES=up;var Is=class extends je{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ni,this.environmentIntensity=1,this.environmentRotation=new Ni,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},ti=new I,Ri=new I,Nh=new I,Ci=new I,dr=new I,fr=new I,tf=new I,Uh=new I,Fh=new I,Oh=new I,Bh=new Te,zh=new Te,Hh=new Te,Li=class i{constructor(t=new I,e=new I,n=new I){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ti.subVectors(t,e),s.cross(ti);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){ti.subVectors(s,e),Ri.subVectors(n,e),Nh.subVectors(t,e);let o=ti.dot(ti),a=ti.dot(Ri),l=ti.dot(Nh),c=Ri.dot(Ri),h=Ri.dot(Nh),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(c*l-a*h)*u,g=(o*h-a*l)*u;return r.set(1-d-g,g,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ci)===null?!1:Ci.x>=0&&Ci.y>=0&&Ci.x+Ci.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,Ci)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ci.x),l.addScaledVector(o,Ci.y),l.addScaledVector(a,Ci.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return Bh.setScalar(0),zh.setScalar(0),Hh.setScalar(0),Bh.fromBufferAttribute(t,e),zh.fromBufferAttribute(t,n),Hh.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Bh,r.x),o.addScaledVector(zh,r.y),o.addScaledVector(Hh,r.z),o}static isFrontFacing(t,e,n,s){return ti.subVectors(n,e),Ri.subVectors(t,e),ti.cross(Ri).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ti.subVectors(this.c,this.b),Ri.subVectors(this.a,this.b),ti.cross(Ri).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;dr.subVectors(s,n),fr.subVectors(r,n),Uh.subVectors(t,n);let l=dr.dot(Uh),c=fr.dot(Uh);if(l<=0&&c<=0)return e.copy(n);Fh.subVectors(t,s);let h=dr.dot(Fh),f=fr.dot(Fh);if(h>=0&&f<=h)return e.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(dr,o);Oh.subVectors(t,r);let d=dr.dot(Oh),g=fr.dot(Oh);if(g>=0&&d<=g)return e.copy(r);let b=d*c-l*g;if(b<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(fr,a);let p=h*g-d*f;if(p<=0&&f-h>=0&&d-g>=0)return tf.subVectors(r,s),a=(f-h)/(f-h+(d-g)),e.copy(s).addScaledVector(tf,a);let m=1/(p+b+u);return o=b*m,a=u*m,e.copy(n).addScaledVector(dr,o).addScaledVector(fr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ke=class{constructor(t=new I(1/0,1/0,1/0),e=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ei.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ei.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ei.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,ei):ei.fromBufferAttribute(r,o),ei.applyMatrix4(t.matrixWorld),this.expandByPoint(ei);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Fa.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Fa.copy(n.boundingBox)),Fa.applyMatrix4(t.matrixWorld),this.union(Fa)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ei),ei.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(co),Oa.subVectors(this.max,co),pr.subVectors(t.a,co),mr.subVectors(t.b,co),gr.subVectors(t.c,co),Yi.subVectors(mr,pr),Zi.subVectors(gr,mr),ws.subVectors(pr,gr);let e=[0,-Yi.z,Yi.y,0,-Zi.z,Zi.y,0,-ws.z,ws.y,Yi.z,0,-Yi.x,Zi.z,0,-Zi.x,ws.z,0,-ws.x,-Yi.y,Yi.x,0,-Zi.y,Zi.x,0,-ws.y,ws.x,0];return!kh(e,pr,mr,gr,Oa)||(e=[1,0,0,0,1,0,0,0,1],!kh(e,pr,mr,gr,Oa))?!1:(Ba.crossVectors(Yi,Zi),e=[Ba.x,Ba.y,Ba.z],kh(e,pr,mr,gr,Oa))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ei).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ei).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ii[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ii[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ii[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ii[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ii[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ii[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ii[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ii[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ii),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ii=[new I,new I,new I,new I,new I,new I,new I,new I],ei=new I,Fa=new ke,pr=new I,mr=new I,gr=new I,Yi=new I,Zi=new I,ws=new I,co=new I,Oa=new I,Ba=new I,Es=new I;function kh(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Es.fromArray(i,r);let a=s.x*Math.abs(Es.x)+s.y*Math.abs(Es.y)+s.z*Math.abs(Es.z),l=t.dot(Es),c=e.dot(Es),h=n.dot(Es);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Ke=new I,za=new yt,Gm=0,Ie=class extends pi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Gm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Ru,this.updateRanges=[],this.gpuType=Zn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)za.fromBufferAttribute(this,e),za.applyMatrix3(t),this.setXY(e,za.x,za.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ke.fromBufferAttribute(this,e),Ke.applyMatrix3(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ke.fromBufferAttribute(this,e),Ke.applyMatrix4(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ke.fromBufferAttribute(this,e),Ke.applyNormalMatrix(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ke.fromBufferAttribute(this,e),Ke.transformDirection(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=ni(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Le(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ni(e,this.array)),e}setX(t,e){return this.normalized&&(e=Le(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ni(e,this.array)),e}setY(t,e){return this.normalized&&(e=Le(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ni(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Le(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ni(e,this.array)),e}setW(t,e){return this.normalized&&(e=Le(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Le(e,this.array),n=Le(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Le(e,this.array),n=Le(n,this.array),s=Le(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Le(e,this.array),n=Le(n,this.array),s=Le(s,this.array),r=Le(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}};var To=class extends Ie{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Ao=class extends Ie{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Jt=class extends Ie{constructor(t,e,n){super(new Float32Array(t),e,n)}},Vm=new ke,ho=new I,Gh=new I,Rn=class{constructor(t=new I,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Vm.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ho.subVectors(t,this.center);let e=ho.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ho,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Gh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ho.copy(t.center).add(Gh)),this.expandByPoint(ho.copy(t.center).sub(Gh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Wm=0,Wn=new ve,Vh=new je,xr=new I,Dn=new ke,uo=new ke,an=new I,pe=class i extends pi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Wm++}),this.uuid=di(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(pm(t)?Ao:To)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ue().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Wn.makeRotationFromQuaternion(t),this.applyMatrix4(Wn),this}rotateX(t){return Wn.makeRotationX(t),this.applyMatrix4(Wn),this}rotateY(t){return Wn.makeRotationY(t),this.applyMatrix4(Wn),this}rotateZ(t){return Wn.makeRotationZ(t),this.applyMatrix4(Wn),this}translate(t,e,n){return Wn.makeTranslation(t,e,n),this.applyMatrix4(Wn),this}scale(t,e,n){return Wn.makeScale(t,e,n),this.applyMatrix4(Wn),this}lookAt(t){return Vh.lookAt(t),Vh.updateMatrix(),this.applyMatrix4(Vh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(xr).negate(),this.translate(xr.x,xr.y,xr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Jt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&ne("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ke);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ae("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Dn.setFromBufferAttribute(r),this.morphTargetsRelative?(an.addVectors(this.boundingBox.min,Dn.min),this.boundingBox.expandByPoint(an),an.addVectors(this.boundingBox.max,Dn.max),this.boundingBox.expandByPoint(an)):(this.boundingBox.expandByPoint(Dn.min),this.boundingBox.expandByPoint(Dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ae('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Rn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ae("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(t){let n=this.boundingSphere.center;if(Dn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];uo.setFromBufferAttribute(a),this.morphTargetsRelative?(an.addVectors(Dn.min,uo.min),Dn.expandByPoint(an),an.addVectors(Dn.max,uo.max),Dn.expandByPoint(an)):(Dn.expandByPoint(uo.min),Dn.expandByPoint(uo.max))}Dn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)an.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(an));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)an.fromBufferAttribute(a,c),l&&(xr.fromBufferAttribute(t,c),an.add(xr)),s=Math.max(s,n.distanceToSquared(an))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ae('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ae("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Ie(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[];for(let _=0;_<n.count;_++)a[_]=new I,l[_]=new I;let c=new I,h=new I,f=new I,u=new yt,d=new yt,g=new yt,b=new I,p=new I;function m(_,A,R){c.fromBufferAttribute(n,_),h.fromBufferAttribute(n,A),f.fromBufferAttribute(n,R),u.fromBufferAttribute(r,_),d.fromBufferAttribute(r,A),g.fromBufferAttribute(r,R),h.sub(c),f.sub(c),d.sub(u),g.sub(u);let D=1/(d.x*g.y-g.x*d.y);isFinite(D)&&(b.copy(h).multiplyScalar(g.y).addScaledVector(f,-d.y).multiplyScalar(D),p.copy(f).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(D),a[_].add(b),a[A].add(b),a[R].add(b),l[_].add(p),l[A].add(p),l[R].add(p))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let _=0,A=M.length;_<A;++_){let R=M[_],D=R.start,N=R.count;for(let B=D,P=D+N;B<P;B+=3)m(t.getX(B+0),t.getX(B+1),t.getX(B+2))}let y=new I,v=new I,w=new I,E=new I;function x(_){w.fromBufferAttribute(s,_),E.copy(w);let A=a[_];y.copy(A),y.sub(w.multiplyScalar(w.dot(A))).normalize(),v.crossVectors(E,A);let D=v.dot(l[_])<0?-1:1;o.setXYZW(_,y.x,y.y,y.z,D)}for(let _=0,A=M.length;_<A;++_){let R=M[_],D=R.start,N=R.count;for(let B=D,P=D+N;B<P;B+=3)x(t.getX(B+0)),x(t.getX(B+1)),x(t.getX(B+2))}this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Ie(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let s=new I,r=new I,o=new I,a=new I,l=new I,c=new I,h=new I,f=new I;if(t)for(let u=0,d=t.count;u<d;u+=3){let g=t.getX(u+0),b=t.getX(u+1),p=t.getX(u+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,b),o.fromBufferAttribute(e,p),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,b),c.fromBufferAttribute(n,p),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(b,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let u=0,d=e.count;u<d;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)an.fromBufferAttribute(t,e),an.normalize(),t.setXYZ(e,an.x,an.y,an.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,f=a.normalized,u=new c.constructor(l.length*h),d=0,g=0;for(let b=0,p=l.length;b<p;b++){a.isInterleavedBufferAttribute?d=l[b]*a.data.stride+a.offset:d=l[b]*h;for(let m=0;m<h;m++)u[g++]=c[d++]}return new Ie(u,h,f)}if(this.index===null)return ne("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,f=c.length;h<f;h++){let u=c[h],d=t(u,n);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let d=c[f];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ro=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Ru,this.updateRanges=[],this.version=0,this.uuid=di()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=di()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=di()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer)));let e={uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride};return e.usage=this.usage,e}},Sn=new I,Xn=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Sn.fromBufferAttribute(this,e),Sn.applyMatrix4(t),this.setXYZ(e,Sn.x,Sn.y,Sn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Sn.fromBufferAttribute(this,e),Sn.applyNormalMatrix(t),this.setXYZ(e,Sn.x,Sn.y,Sn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Sn.fromBufferAttribute(this,e),Sn.transformDirection(t),this.setXYZ(e,Sn.x,Sn.y,Sn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=ni(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Le(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=Le(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Le(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Le(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Le(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=ni(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=ni(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=ni(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=ni(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Le(e,this.array),n=Le(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Le(e,this.array),n=Le(n,this.array),s=Le(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Le(e,this.array),n=Le(n,this.array),s=Le(s,this.array),r=Le(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){wo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Ie(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){wo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Wh=new I,Xm=new I,qm=new ue,Nn=class{constructor(t=new I(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Wh.subVectors(n,e).cross(Xm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Wh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||qm.getNormalMatrix(t),s=this.coplanarPoint(Wh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},$m=0,gi=class extends pi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:$m++}),this.uuid=di(),this.name="",this.type="Material",this.blending=kr,this.side=xi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=_u,this.blendDst=vu,this.blendEquation=ks,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new It(0,0,0),this.blendAlpha=0,this.depthFunc=Tr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=tp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=hl,this.stencilZFail=hl,this.stencilZPass=hl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){ne(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ne(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new It().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=t.iridescenceThicknessRange),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Nn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new yt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new yt().fromArray(t.clearcoatNormalScale)),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Pi=new I,Xh=new I,Ha=new I,ka=new I,Ps=class{constructor(t=new I,e=new I(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Pi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Pi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Pi.copy(this.origin).addScaledVector(this.direction,e),Pi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Xh.copy(t).add(e).multiplyScalar(.5),Ha.copy(e).sub(t).normalize(),ka.copy(this.origin).sub(Xh);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Ha),a=ka.dot(this.direction),l=-ka.dot(Ha),c=ka.lengthSq(),h=Math.abs(1-o*o),f,u,d,g;if(h>0)if(f=o*l-a,u=o*a-l,g=r*h,f>=0)if(u>=-g)if(u<=g){let b=1/h;f*=b,u*=b,d=f*(f+o*u+2*a)+u*(o*f+u+2*l)+c}else u=r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;else u<=-g?(f=Math.max(0,-(-o*r+a)),u=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c):u<=g?(f=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(f=Math.max(0,-(o*r+a)),u=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c);else u=o>0?-r:r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Xh).addScaledVector(Ha,u),d}intersectSphere(t,e){if(t.radius<0)return null;Pi.subVectors(t.center,this.origin);let n=Pi.dot(this.direction),s=Pi.dot(Pi)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(a=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Pi)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,f=t.x-o.x,u=t.y-o.y,d=t.z-o.z,g=e.x-o.x,b=e.y-o.y,p=e.z-o.z,m=n.x-o.x,M=n.y-o.y,y=n.z-o.z,v=Math.abs(l),w=Math.abs(c),E=Math.abs(h),x,_,A,R,D,N,B,P,G,X,z,at;if(v>=w&&v>=E?(A=l,N=f,G=g,at=m,l>=0?(x=c,_=h,R=u,D=d,B=b,P=p,X=M,z=y):(x=h,_=c,R=d,D=u,B=p,P=b,X=y,z=M)):w>=E?(A=c,N=u,G=b,at=M,c>=0?(x=h,_=l,R=d,D=f,B=p,P=g,X=y,z=m):(x=l,_=h,R=f,D=d,B=g,P=p,X=m,z=y)):(A=h,N=d,G=p,at=y,h>=0?(x=l,_=c,R=f,D=u,B=g,P=b,X=m,z=M):(x=c,_=l,R=u,D=f,B=b,P=g,X=M,z=m)),A===0)return null;let q=x/A,ct=_/A,ht=1/A,Dt=R-q*N,zt=D-ct*N,se=B-q*G,ce=P-ct*G,le=X-q*at,nt=z-ct*at,dt=le*ce-nt*se,Nt=Dt*nt-zt*le,Vt=se*zt-ce*Dt;if(s){if(dt<0||Nt<0||Vt<0)return null}else if((dt<0||Nt<0||Vt<0)&&(dt>0||Nt>0||Vt>0))return null;let Ot=dt+Nt+Vt;if(Ot===0)return null;let j=ht*(dt*N+Nt*G+Vt*at);return(Ot>0?j<0:j>0)?null:this.at(j/Ot,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ce=class extends gi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new It(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ni,this.combine=yu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},ef=new ve,Ts=new Ps,Ga=new Rn,nf=new I,Va=new I,Wa=new I,Xa=new I,qh=new I,qa=new I,sf=new I,$a=new I,mt=class extends je{constructor(t=new pe,e=new Ce){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){qa.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],f=r[l];h!==0&&(qh.fromBufferAttribute(f,t),o?qa.addScaledVector(qh,h):qa.addScaledVector(qh.sub(e),h))}e.add(qa)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ga.copy(n.boundingSphere),Ga.applyMatrix4(r),Ts.copy(t.ray).recast(t.near),!(Ga.containsPoint(Ts.origin)===!1&&(Ts.intersectSphere(Ga,nf)===null||Ts.origin.distanceToSquared(nf)>(t.far-t.near)**2))&&(ef.copy(r).invert(),Ts.copy(t.ray).applyMatrix4(ef),!(n.boundingBox!==null&&Ts.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ts)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,b=u.length;g<b;g++){let p=u[g],m=o[p.materialIndex],M=Math.max(p.start,d.start),y=Math.min(a.count,Math.min(p.start+p.count,d.start+d.count));for(let v=M,w=y;v<w;v+=3){let E=a.getX(v),x=a.getX(v+1),_=a.getX(v+2);s=Ya(this,m,t,n,c,h,f,E,x,_),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),b=Math.min(a.count,d.start+d.count);for(let p=g,m=b;p<m;p+=3){let M=a.getX(p),y=a.getX(p+1),v=a.getX(p+2);s=Ya(this,o,t,n,c,h,f,M,y,v),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,b=u.length;g<b;g++){let p=u[g],m=o[p.materialIndex],M=Math.max(p.start,d.start),y=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let v=M,w=y;v<w;v+=3){let E=v,x=v+1,_=v+2;s=Ya(this,m,t,n,c,h,f,E,x,_),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),b=Math.min(l.count,d.start+d.count);for(let p=g,m=b;p<m;p+=3){let M=p,y=p+1,v=p+2;s=Ya(this,o,t,n,c,h,f,M,y,v),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function Ym(i,t,e,n,s,r,o,a){let l;if(t.side===Tn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===xi,a),l===null)return null;$a.copy(a),$a.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo($a);return c<e.near||c>e.far?null:{distance:c,point:$a.clone(),object:i}}function Ya(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,Va),i.getVertexPosition(l,Wa),i.getVertexPosition(c,Xa);let h=Ym(i,t,e,n,Va,Wa,Xa,sf);if(h){let f=new I;Li.getBarycoord(sf,Va,Wa,Xa,f),s&&(h.uv=Li.getInterpolatedAttribute(s,a,l,c,f,new yt)),r&&(h.uv1=Li.getInterpolatedAttribute(r,a,l,c,f,new yt)),o&&(h.normal=Li.getInterpolatedAttribute(o,a,l,c,f,new I),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new I,materialIndex:0};Li.getNormal(Va,Wa,Xa,u.normal),h.face=u,h.barycoord=f}return h}var Co=class extends wn{constructor(t=null,e=1,n=1,s,r,o,a,l,c=ln,h=ln,f,u){super(null,o,a,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Lr=class extends Ie{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},_r=new ve,rf=new ve,Za=[],of=new ke,Zm=new ve,fo=new mt,po=new Rn,ji=class extends mt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Lr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Zm)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ke),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,_r),of.copy(t.boundingBox).applyMatrix4(_r),this.boundingBox.union(of)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Rn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,_r),po.copy(t.boundingSphere).applyMatrix4(_r),this.boundingSphere.union(po)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(fo.geometry=this.geometry,fo.material=this.material,fo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),po.copy(this.boundingSphere),po.applyMatrix4(n),t.ray.intersectsSphere(po)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,_r),rf.multiplyMatrices(n,_r),fo.matrixWorld=rf,fo.raycast(t,Za);for(let o=0,a=Za.length;o<a;o++){let l=Za[o];l.instanceId=r,l.object=this,e.push(l)}Za.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Lr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Co(new Float32Array(s*this.count),s,this.count,Ql,Zn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},As=new Rn,Jm=new yt(.5,.5),Ja=new I,Dr=class{constructor(t=new Nn,e=new Nn,n=new Nn,s=new Nn,r=new Nn,o=new Nn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ii,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],d=r[7],g=r[8],b=r[9],p=r[10],m=r[11],M=r[12],y=r[13],v=r[14],w=r[15];if(s[0].setComponents(c-o,d-h,m-g,w-M).normalize(),s[1].setComponents(c+o,d+h,m+g,w+M).normalize(),s[2].setComponents(c+a,d+f,m+b,w+y).normalize(),s[3].setComponents(c-a,d-f,m-b,w-y).normalize(),n)s[4].setComponents(l,u,p,v).normalize(),s[5].setComponents(c-l,d-u,m-p,w-v).normalize();else if(s[4].setComponents(c-l,d-u,m-p,w-v).normalize(),e===ii)s[5].setComponents(c+l,d+u,m+p,w+v).normalize();else if(e===Ar)s[5].setComponents(l,u,p,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),As.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),As.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(As)}intersectsSprite(t){As.center.set(0,0,0);let e=Jm.distanceTo(t.center);return As.radius=.7071067811865476+e,As.applyMatrix4(t.matrixWorld),this.intersectsSphere(As)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Ja.x=s.normal.x>0?t.max.x:t.min.x,Ja.y=s.normal.y>0?t.max.y:t.min.y,Ja.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ja)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var qn=class extends gi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new It(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Sl=new I,wl=new I,af=new ve,mo=new Ps,Ka=new Rn,$h=new I,lf=new I,Nr=class extends je{constructor(t=new pe,e=new qn){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Sl.fromBufferAttribute(e,s-1),wl.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Sl.distanceTo(wl);t.setAttribute("lineDistance",new Jt(n,1))}else ne("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ka.copy(n.boundingSphere),Ka.applyMatrix4(s),Ka.radius+=r,t.ray.intersectsSphere(Ka)===!1)return;af.copy(s).invert(),mo.copy(t.ray).applyMatrix4(af);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let d=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let b=d,p=g-1;b<p;b+=c){let m=h.getX(b),M=h.getX(b+1),y=ja(this,t,mo,l,m,M,b);y&&e.push(y)}if(this.isLineLoop){let b=h.getX(g-1),p=h.getX(d),m=ja(this,t,mo,l,b,p,g-1);m&&e.push(m)}}else{let d=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let b=d,p=g-1;b<p;b+=c){let m=ja(this,t,mo,l,b,b+1,b);m&&e.push(m)}if(this.isLineLoop){let b=ja(this,t,mo,l,g-1,d,g-1);b&&e.push(b)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function ja(i,t,e,n,s,r,o){let a=i.geometry.attributes.position;if(Sl.fromBufferAttribute(a,s),wl.fromBufferAttribute(a,r),e.distanceSqToSegment(Sl,wl,$h,lf)>n)return;$h.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo($h);if(!(c<t.near||c>t.far))return{distance:c,point:lf.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var cf=new I,hf=new I,si=class extends Nr{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)cf.fromBufferAttribute(e,s),hf.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+cf.distanceTo(hf);t.setAttribute("lineDistance",new Jt(n,1))}else ne("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Ur=class extends gi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new It(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},uf=new ve,ru=new Ps,Qa=new Rn,tl=new I,Qi=class extends je{constructor(t=new pe,e=new Ur){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Qa.copy(n.boundingSphere),Qa.applyMatrix4(s),Qa.radius+=r,t.ray.intersectsSphere(Qa)===!1)return;uf.copy(s).invert(),ru.copy(t.ray).applyMatrix4(uf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,f=n.attributes.position;if(c!==null){let u=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let g=u,b=d;g<b;g++){let p=c.getX(g);tl.fromBufferAttribute(f,p),df(tl,p,l,s,t,e,this)}}else{let u=Math.max(0,o.start),d=Math.min(f.count,o.start+o.count);for(let g=u,b=d;g<b;g++)tl.fromBufferAttribute(f,g),df(tl,g,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function df(i,t,e,n,s,r,o){let a=ru.distanceSqToPoint(i);if(a<e){let l=new I;ru.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Io=class extends wn{constructor(t=[],e=cs,n,s,r,o,a,l,c,h){super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},hn=class extends wn{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ts=class extends wn{constructor(t,e,n=oi,s,r,o,a=ln,l=ln,c,h=fi,f=1){if(h!==fi&&h!==us)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:f};super(u,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Cr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},El=class extends ts{constructor(t,e=oi,n=cs,s,r,o=ln,a=ln,l,c=fi){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,a,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Po=class extends wn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},me=class i extends pe{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],f=[],u=0,d=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Jt(c,3)),this.setAttribute("normal",new Jt(h,3)),this.setAttribute("uv",new Jt(f,2));function g(b,p,m,M,y,v,w,E,x,_,A){let R=v/x,D=w/_,N=v/2,B=w/2,P=E/2,G=x+1,X=_+1,z=0,at=0,q=new I;for(let ct=0;ct<X;ct++){let ht=ct*D-B;for(let Dt=0;Dt<G;Dt++){let zt=Dt*R-N;q[b]=zt*M,q[p]=ht*y,q[m]=P,c.push(q.x,q.y,q.z),q[b]=0,q[p]=0,q[m]=E>0?1:-1,h.push(q.x,q.y,q.z),f.push(Dt/x),f.push(1-ct/_),z+=1}}for(let ct=0;ct<_;ct++)for(let ht=0;ht<x;ht++){let Dt=u+ht+G*ct,zt=u+ht+G*(ct+1),se=u+(ht+1)+G*(ct+1),ce=u+(ht+1)+G*ct;l.push(Dt,zt,ce),l.push(zt,se,ce),at+=6}a.addGroup(d,at,A),d+=at,u+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Ls=class i extends pe{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],h=e/2,f=Math.PI/2*t,u=e,d=2*f+u,g=n*2+r,b=s+1,p=new I,m=new I;for(let M=0;M<=g;M++){let y=0,v=0,w=0,E=0;if(M<=n){let A=M/n,R=A*Math.PI/2;v=-h-t*Math.cos(R),w=t*Math.sin(R),E=-t*Math.cos(R),y=A*f}else if(M<=n+r){let A=(M-n)/r;v=-h+A*e,w=t,E=0,y=f+A*u}else{let A=(M-n-r)/n,R=A*Math.PI/2;v=h+t*Math.sin(R),w=t*Math.cos(R),E=t*Math.sin(R),y=f+u+A*f}let x=Math.max(0,Math.min(1,y/d)),_=0;M===0?_=.5/s:M===g&&(_=-.5/s);for(let A=0;A<=s;A++){let R=A/s,D=R*Math.PI*2,N=Math.sin(D),B=Math.cos(D);m.x=-w*B,m.y=v,m.z=w*N,a.push(m.x,m.y,m.z),p.set(-w*B,E,w*N),p.normalize(),l.push(p.x,p.y,p.z),c.push(R+_,x)}if(M>0){let A=(M-1)*b;for(let R=0;R<s;R++){let D=A+R,N=A+R+1,B=M*b+R,P=M*b+R+1;o.push(D,N,B),o.push(N,P,B)}}}this.setIndex(o),this.setAttribute("position",new Jt(a,3)),this.setAttribute("normal",new Jt(l,3)),this.setAttribute("uv",new Jt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Ds=class i extends pe{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new I,h=new yt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,u=3;f<=e;f++,u+=3){let d=n+f/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[u]/t+1)/2,h.y=(o[u+1]/t+1)/2,l.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new Jt(o,3)),this.setAttribute("normal",new Jt(a,3)),this.setAttribute("uv",new Jt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ze=class i extends pe{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],d=[],g=0,b=[],p=n/2,m=0;M(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new Jt(f,3)),this.setAttribute("normal",new Jt(u,3)),this.setAttribute("uv",new Jt(d,2));function M(){let v=new I,w=new I,E=0,x=(e-t)/n;for(let _=0;_<=r;_++){let A=[],R=_/r,D=R*(e-t)+t;for(let N=0;N<=s;N++){let B=N/s,P=B*l+a,G=Math.sin(P),X=Math.cos(P);w.x=D*G,w.y=-R*n+p,w.z=D*X,f.push(w.x,w.y,w.z),v.set(G,x,X).normalize(),u.push(v.x,v.y,v.z),d.push(B,1-R),A.push(g++)}b.push(A)}for(let _=0;_<s;_++)for(let A=0;A<r;A++){let R=b[A][_],D=b[A+1][_],N=b[A+1][_+1],B=b[A][_+1];(t>0||A!==0)&&(h.push(R,D,B),E+=3),(e>0||A!==r-1)&&(h.push(D,N,B),E+=3)}c.addGroup(m,E,0),m+=E}function y(v){let w=g,E=new yt,x=new I,_=0,A=v===!0?t:e,R=v===!0?1:-1;for(let N=1;N<=s;N++)f.push(0,p*R,0),u.push(0,R,0),d.push(.5,.5),g++;let D=g;for(let N=0;N<=s;N++){let P=N/s*l+a,G=Math.cos(P),X=Math.sin(P);x.x=A*X,x.y=p*R,x.z=A*G,f.push(x.x,x.y,x.z),u.push(0,R,0),E.x=G*.5+.5,E.y=X*.5*R+.5,d.push(E.x,E.y),g++}for(let N=0;N<s;N++){let B=w+N,P=D+N;v===!0?h.push(P,P+1,B):h.push(P+1,P,B),_+=3}c.addGroup(m,_,v===!0?1:2),m+=_}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},es=class i extends ze{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Tl=class i extends pe{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new Jt(r,3)),this.setAttribute("normal",new Jt(r.slice(),3)),this.setAttribute("uv",new Jt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(M){let y=new I,v=new I,w=new I;for(let E=0;E<e.length;E+=3)d(e[E+0],y),d(e[E+1],v),d(e[E+2],w),l(y,v,w,M)}function l(M,y,v,w){let E=w+1,x=[];for(let _=0;_<=E;_++){x[_]=[];let A=M.clone().lerp(v,_/E),R=y.clone().lerp(v,_/E),D=E-_;for(let N=0;N<=D;N++)N===0&&_===E?x[_][N]=A:x[_][N]=A.clone().lerp(R,N/D)}for(let _=0;_<E;_++)for(let A=0;A<2*(E-_)-1;A++){let R=Math.floor(A/2);A%2===0?(u(x[_][R+1]),u(x[_+1][R]),u(x[_][R])):(u(x[_][R+1]),u(x[_+1][R+1]),u(x[_+1][R]))}}function c(M){let y=new I;for(let v=0;v<r.length;v+=3)y.x=r[v+0],y.y=r[v+1],y.z=r[v+2],y.normalize().multiplyScalar(M),r[v+0]=y.x,r[v+1]=y.y,r[v+2]=y.z}function h(){let M=new I;for(let y=0;y<r.length;y+=3){M.x=r[y+0],M.y=r[y+1],M.z=r[y+2];let v=p(M)/2/Math.PI+.5,w=m(M)/Math.PI+.5;o.push(v,1-w)}g(),f()}function f(){for(let M=0;M<o.length;M+=6){let y=o[M+0],v=o[M+2],w=o[M+4],E=Math.max(y,v,w),x=Math.min(y,v,w);E>.9&&x<.1&&(y<.2&&(o[M+0]+=1),v<.2&&(o[M+2]+=1),w<.2&&(o[M+4]+=1))}}function u(M){r.push(M.x,M.y,M.z)}function d(M,y){let v=M*3;y.x=t[v+0],y.y=t[v+1],y.z=t[v+2]}function g(){let M=new I,y=new I,v=new I,w=new I,E=new yt,x=new yt,_=new yt;for(let A=0,R=0;A<r.length;A+=9,R+=6){M.set(r[A+0],r[A+1],r[A+2]),y.set(r[A+3],r[A+4],r[A+5]),v.set(r[A+6],r[A+7],r[A+8]),E.set(o[R+0],o[R+1]),x.set(o[R+2],o[R+3]),_.set(o[R+4],o[R+5]),w.copy(M).add(y).add(v).divideScalar(3);let D=p(w);b(E,R+0,M,D),b(x,R+2,y,D),b(_,R+4,v,D)}}function b(M,y,v,w){w<0&&M.x===1&&(o[y]=M.x-1),v.x===0&&v.z===0&&(o[y]=w/2/Math.PI+.5)}function p(M){return Math.atan2(M.z,-M.x)}function m(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var el=new I,nl=new I,Yh=new I,il=new Li,Lo=class extends pe{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let s=Math.pow(10,4),r=Math.cos(wr*e),o=t.getIndex(),a=t.getAttribute("position"),l=o?o.count:a.count,c=[0,0,0],h=["a","b","c"],f=new Array(3),u={},d=[];for(let g=0;g<l;g+=3){o?(c[0]=o.getX(g),c[1]=o.getX(g+1),c[2]=o.getX(g+2)):(c[0]=g,c[1]=g+1,c[2]=g+2);let{a:b,b:p,c:m}=il;if(b.fromBufferAttribute(a,c[0]),p.fromBufferAttribute(a,c[1]),m.fromBufferAttribute(a,c[2]),il.getNormal(Yh),f[0]=`${Math.round(b.x*s)},${Math.round(b.y*s)},${Math.round(b.z*s)}`,f[1]=`${Math.round(p.x*s)},${Math.round(p.y*s)},${Math.round(p.z*s)}`,f[2]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,!(f[0]===f[1]||f[1]===f[2]||f[2]===f[0]))for(let M=0;M<3;M++){let y=(M+1)%3,v=f[M],w=f[y],E=il[h[M]],x=il[h[y]],_=`${v}_${w}`,A=`${w}_${v}`;A in u&&u[A]?(Yh.dot(u[A].normal)<=r&&(d.push(E.x,E.y,E.z),d.push(x.x,x.y,x.z)),u[A]=null):_ in u||(u[_]={index0:c[M],index1:c[y],normal:Yh.clone()})}}for(let g in u)if(u[g]){let{index0:b,index1:p}=u[g];el.fromBufferAttribute(a,b),nl.fromBufferAttribute(a,p),d.push(el.x,el.y,el.z),d.push(nl.x,nl.y,nl.z)}this.setAttribute("position",new Jt(d,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}},Un=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ne("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],u=n[s+1]-h,d=(o-h)/u;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new yt:new I);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new I,s=[],r=[],o=[],a=new I,l=new ve;for(let d=0;d<=t;d++){let g=d/t;s[d]=this.getTangentAt(g,new I)}r[0]=new I,o[0]=new I;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),u<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(fe(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(fe(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Fr=class extends Un{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new yt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,d=c-this.aY;l=u*h-d*f+this.aX,c=u*f+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Al=class extends Fr{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Pu(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,f){let u=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+f)+(l-a)/f;u*=h,d*=h,s(o,a,u,d)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var ff=new I,pf=new I,Zh=new Pu,Jh=new Pu,Kh=new Pu,ns=class extends Un{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new I){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(pf.subVectors(s[0],s[1]).add(s[0]),c=pf);let f=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(ff.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=ff),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(f),d),b=Math.pow(f.distanceToSquared(u),d),p=Math.pow(u.distanceToSquared(h),d);b<1e-4&&(b=1),g<1e-4&&(g=b),p<1e-4&&(p=b),Zh.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,g,b,p),Jh.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,g,b,p),Kh.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,g,b,p)}else this.curveType==="catmullrom"&&(Zh.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),Jh.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),Kh.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return n.set(Zh.calc(l),Jh.calc(l),Kh.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new I().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function mf(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function Km(i,t){let e=1-i;return e*e*t}function jm(i,t){return 2*(1-i)*i*t}function Qm(i,t){return i*i*t}function _o(i,t,e,n){return Km(i,t)+jm(i,e)+Qm(i,n)}function tg(i,t){let e=1-i;return e*e*e*t}function eg(i,t){let e=1-i;return 3*e*e*i*t}function ng(i,t){return 3*(1-i)*i*i*t}function ig(i,t){return i*i*i*t}function vo(i,t,e,n,s){return tg(i,t)+eg(i,e)+ng(i,n)+ig(i,s)}var Do=class extends Un{constructor(t=new yt,e=new yt,n=new yt,s=new yt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new yt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(vo(t,s.x,r.x,o.x,a.x),vo(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Rl=class extends Un{constructor(t=new I,e=new I,n=new I,s=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new I){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(vo(t,s.x,r.x,o.x,a.x),vo(t,s.y,r.y,o.y,a.y),vo(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},No=class extends Un{constructor(t=new yt,e=new yt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new yt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new yt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Cl=class extends Un{constructor(t=new I,e=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new I){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new I){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Uo=class extends Un{constructor(t=new yt,e=new yt,n=new yt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new yt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(_o(t,s.x,r.x,o.x),_o(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Fo=class extends Un{constructor(t=new I,e=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new I){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(_o(t,s.x,r.x,o.x),_o(t,s.y,r.y,o.y),_o(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Oo=class extends Un{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new yt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set(mf(a,l.x,c.x,h.x,f.x),mf(a,l.y,c.y,h.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new yt().fromArray(s))}return this}},Il=Object.freeze({__proto__:null,ArcCurve:Al,CatmullRomCurve3:ns,CubicBezierCurve:Do,CubicBezierCurve3:Rl,EllipseCurve:Fr,LineCurve:No,LineCurve3:Cl,QuadraticBezierCurve:Uo,QuadraticBezierCurve3:Fo,SplineCurve:Oo}),Pl=class extends Un{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Il[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Il[s.type]().fromJSON(s))}return this}},Bo=class extends Pl{constructor(t){super(),this.type="Path",this.currentPoint=new yt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new No(this.currentPoint.clone(),new yt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Uo(this.currentPoint.clone(),new yt(t,e),new yt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new Do(this.currentPoint.clone(),new yt(t,e),new yt(n,s),new yt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Oo(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new Fr(t,e,n,s,r,o,a,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},$n=class extends Bo{constructor(t){super(t),this.uuid=di(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Bo().fromJSON(s))}return this}};function sg(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=dp(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=cg(i,t,r,e)),i.length>80*e){a=i[0],l=i[1];let h=a,f=l;for(let u=e;u<s;u+=e){let d=i[u],g=i[u+1];d<a&&(a=d),g<l&&(l=g),d>h&&(h=d),g>f&&(f=g)}c=Math.max(h-a,f-l),c=c!==0?32767/c:0}return zo(r,o,e,a,l,c,0),o}function dp(i,t,e,n,s){let r;if(s===yg(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=gf(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=gf(o/n|0,i[o],i[o+1],r);return r&&Or(r,r.next)&&(ko(r),r=r.next),r}function Ns(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Or(e,e.next)||Xe(e.prev,e,e.next)===0)){if(ko(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function zo(i,t,e,n,s,r,o){if(!i)return;!o&&r&&pg(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?og(i,n,s,r):rg(i)){t.push(l.i,i.i,c.i),ko(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=ag(Ns(i),t),zo(i,t,e,n,s,r,2)):o===2&&lg(i,t,e,n,s,r):zo(Ns(i),t,e,n,s,r,1);break}}}function rg(i){let t=i.prev,e=i,n=i.next;if(Xe(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(s,r,o),f=Math.min(a,l,c),u=Math.max(s,r,o),d=Math.max(a,l,c),g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=u&&g.y>=f&&g.y<=d&&go(s,a,r,l,o,c,g.x,g.y)&&Xe(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function og(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Xe(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,f=r.y,u=o.y,d=Math.min(a,l,c),g=Math.min(h,f,u),b=Math.max(a,l,c),p=Math.max(h,f,u),m=ou(d,g,t,e,n),M=ou(b,p,t,e,n),y=i.prevZ,v=i.nextZ;for(;y&&y.z>=m&&v&&v.z<=M;){if(y.x>=d&&y.x<=b&&y.y>=g&&y.y<=p&&y!==s&&y!==o&&go(a,h,l,f,c,u,y.x,y.y)&&Xe(y.prev,y,y.next)>=0||(y=y.prevZ,v.x>=d&&v.x<=b&&v.y>=g&&v.y<=p&&v!==s&&v!==o&&go(a,h,l,f,c,u,v.x,v.y)&&Xe(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;y&&y.z>=m;){if(y.x>=d&&y.x<=b&&y.y>=g&&y.y<=p&&y!==s&&y!==o&&go(a,h,l,f,c,u,y.x,y.y)&&Xe(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;v&&v.z<=M;){if(v.x>=d&&v.x<=b&&v.y>=g&&v.y<=p&&v!==s&&v!==o&&go(a,h,l,f,c,u,v.x,v.y)&&Xe(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function ag(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Or(n,s)&&pp(n,e,e.next,s)&&Ho(n,s)&&Ho(s,n)&&(t.push(n.i,e.i,s.i),ko(e),ko(e.next),e=i=s),e=e.next}while(e!==i);return Ns(e)}function lg(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&xg(o,a)){let l=mp(o,a);o=Ns(o,o.next),l=Ns(l,l.next),zo(o,t,e,n,s,r,0),zo(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function cg(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=dp(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(gg(c))}s.sort(hg);for(let r=0;r<s.length;r++)e=ug(s[r],e);return e}function hg(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function ug(i,t){let e=dg(i,t);if(!e)return t;let n=mp(e,i);return Ns(n,n.next),Ns(e,e.next)}function dg(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(Or(i,e))return e;do{if(Or(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=n&&f>r&&(r=f,o=e.x<e.next.x?e:e.next,f===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&fp(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let f=Math.abs(s-e.y)/(n-e.x);Ho(e,i)&&(f<h||f===h&&(e.x>o.x||e.x===o.x&&fg(o,e)))&&(o=e,h=f)}e=e.next}while(e!==a);return o}function fg(i,t){return Xe(i.prev,i,t.prev)<0&&Xe(t.next,i,i.next)<0}function pg(i,t,e,n){let s=i;do s.z===0&&(s.z=ou(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,mg(s)}function mg(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function ou(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function gg(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function fp(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function go(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&fp(i,t,e,n,s,r,o,a)}function xg(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!_g(i,t)&&(Ho(i,t)&&Ho(t,i)&&vg(i,t)&&(Xe(i.prev,i,t.prev)||Xe(i,t.prev,t))||Or(i,t)&&Xe(i.prev,i,i.next)>0&&Xe(t.prev,t,t.next)>0)}function Xe(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Or(i,t){return i.x===t.x&&i.y===t.y}function pp(i,t,e,n){let s=rl(Xe(i,t,e)),r=rl(Xe(i,t,n)),o=rl(Xe(e,n,i)),a=rl(Xe(e,n,t));return!!(s!==r&&o!==a||s===0&&sl(i,e,t)||r===0&&sl(i,n,t)||o===0&&sl(e,i,n)||a===0&&sl(e,t,n))}function sl(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function rl(i){return i>0?1:i<0?-1:0}function _g(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&pp(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Ho(i,t){return Xe(i.prev,i,i.next)<0?Xe(i,t,i.next)>=0&&Xe(i,i.prev,t)>=0:Xe(i,t,i.prev)<0||Xe(i,i.next,t)<0}function vg(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function mp(i,t){let e=au(i.i,i.x,i.y),n=au(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function gf(i,t,e,n){let s=au(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ko(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function au(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function yg(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var lu=class{static triangulate(t,e,n=2){return sg(t,e,n)}},ui=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];xf(t),_f(n,t);let o=t.length;e.forEach(xf);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,_f(n,e[l]);let a=lu.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function xf(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function _f(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Ui=class i extends pe{constructor(t=new $n([new yt(.5,.5),new yt(-.5,.5),new yt(-.5,-.5),new yt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new Jt(s,3)),this.setAttribute("uv",new Jt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:d-.1,b=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,M=e.UVGenerator!==void 0?e.UVGenerator:bg,y,v=!1,w,E,x,_;if(m){y=m.getSpacedPoints(h),v=!0,u=!1;let lt=m.isCatmullRomCurve3?m.closed:!1;w=m.computeFrenetFrames(h,lt),E=new I,x=new I,_=new I}u||(p=0,d=0,g=0,b=0);let A=a.extractPoints(c),R=A.shape,D=A.holes;if(!ui.isClockWise(R)){R=R.reverse();for(let lt=0,gt=D.length;lt<gt;lt++){let vt=D[lt];ui.isClockWise(vt)&&(D[lt]=vt.reverse())}}function B(lt){let vt=10000000000000001e-36,Mt=lt[0];for(let Pt=1;Pt<=lt.length;Pt++){let Xt=Pt%lt.length,Ut=lt[Xt],$t=Ut.x-Mt.x,Gt=Ut.y-Mt.y,U=$t*$t+Gt*Gt,he=Math.max(Math.abs(Ut.x),Math.abs(Ut.y),Math.abs(Mt.x),Math.abs(Mt.y)),Qt=vt*he*he;if(U<=Qt){lt.splice(Xt,1),Pt--;continue}Mt=Ut}}B(R),D.forEach(B);let P=D.length,G=R;for(let lt=0;lt<P;lt++){let gt=D[lt];R=R.concat(gt)}function X(lt,gt,vt){return gt||ae("ExtrudeGeometry: vec does not exist"),lt.clone().addScaledVector(gt,vt)}let z=R.length;function at(lt,gt,vt){let Mt,Pt,Xt,Ut=lt.x-gt.x,$t=lt.y-gt.y,Gt=vt.x-lt.x,U=vt.y-lt.y,he=Ut*Ut+$t*$t,Qt=Ut*U-$t*Gt;if(Math.abs(Qt)>Number.EPSILON){let L=Math.sqrt(he),T=Math.sqrt(Gt*Gt+U*U),V=gt.x-$t/L,Y=gt.y+Ut/L,it=vt.x-U/T,Et=vt.y+Gt/T,At=((it-V)*U-(Et-Y)*Gt)/(Ut*U-$t*Gt);Mt=V+Ut*At-lt.x,Pt=Y+$t*At-lt.y;let ut=Mt*Mt+Pt*Pt;if(ut<=2)return new yt(Mt,Pt);Xt=Math.sqrt(ut/2)}else{let L=!1;Ut>Number.EPSILON?Gt>Number.EPSILON&&(L=!0):Ut<-Number.EPSILON?Gt<-Number.EPSILON&&(L=!0):Math.sign($t)===Math.sign(U)&&(L=!0),L?(Mt=-$t,Pt=Ut,Xt=Math.sqrt(he)):(Mt=Ut,Pt=$t,Xt=Math.sqrt(he/2))}return new yt(Mt/Xt,Pt/Xt)}let q=[];for(let lt=0,gt=G.length,vt=gt-1,Mt=lt+1;lt<gt;lt++,vt++,Mt++)vt===gt&&(vt=0),Mt===gt&&(Mt=0),q[lt]=at(G[lt],G[vt],G[Mt]);let ct=[],ht,Dt=q.concat();for(let lt=0,gt=P;lt<gt;lt++){let vt=D[lt];ht=[];for(let Mt=0,Pt=vt.length,Xt=Pt-1,Ut=Mt+1;Mt<Pt;Mt++,Xt++,Ut++)Xt===Pt&&(Xt=0),Ut===Pt&&(Ut=0),ht[Mt]=at(vt[Mt],vt[Xt],vt[Ut]);ct.push(ht),Dt=Dt.concat(ht)}let zt;if(p===0)zt=ui.triangulateShape(G,D);else{let lt=[],gt=[];for(let vt=0;vt<p;vt++){let Mt=vt/p,Pt=d*Math.cos(Mt*Math.PI/2),Xt=g*Math.sin(Mt*Math.PI/2)+b;for(let Ut=0,$t=G.length;Ut<$t;Ut++){let Gt=X(G[Ut],q[Ut],Xt);Nt(Gt.x,Gt.y,-Pt),Mt===0&&lt.push(Gt)}for(let Ut=0,$t=P;Ut<$t;Ut++){let Gt=D[Ut];ht=ct[Ut];let U=[];for(let he=0,Qt=Gt.length;he<Qt;he++){let L=X(Gt[he],ht[he],Xt);Nt(L.x,L.y,-Pt),Mt===0&&U.push(L)}Mt===0&&gt.push(U)}}zt=ui.triangulateShape(lt,gt)}let se=zt.length,ce=g+b;for(let lt=0;lt<z;lt++){let gt=u?X(R[lt],Dt[lt],ce):R[lt];v?(x.copy(w.normals[0]).multiplyScalar(gt.x),E.copy(w.binormals[0]).multiplyScalar(gt.y),_.copy(y[0]).add(x).add(E),Nt(_.x,_.y,_.z)):Nt(gt.x,gt.y,0)}for(let lt=1;lt<=h;lt++)for(let gt=0;gt<z;gt++){let vt=u?X(R[gt],Dt[gt],ce):R[gt];v?(x.copy(w.normals[lt]).multiplyScalar(vt.x),E.copy(w.binormals[lt]).multiplyScalar(vt.y),_.copy(y[lt]).add(x).add(E),Nt(_.x,_.y,_.z)):Nt(vt.x,vt.y,f/h*lt)}for(let lt=p-1;lt>=0;lt--){let gt=lt/p,vt=d*Math.cos(gt*Math.PI/2),Mt=g*Math.sin(gt*Math.PI/2)+b;for(let Pt=0,Xt=G.length;Pt<Xt;Pt++){let Ut=X(G[Pt],q[Pt],Mt);Nt(Ut.x,Ut.y,f+vt)}for(let Pt=0,Xt=D.length;Pt<Xt;Pt++){let Ut=D[Pt];ht=ct[Pt];for(let $t=0,Gt=Ut.length;$t<Gt;$t++){let U=X(Ut[$t],ht[$t],Mt);v?Nt(U.x,U.y+y[h-1].y,y[h-1].x+vt):Nt(U.x,U.y,f+vt)}}}le(),nt();function le(){let lt=s.length/3;if(u){let gt=0,vt=z*gt;for(let Mt=0;Mt<se;Mt++){let Pt=zt[Mt];Vt(Pt[2]+vt,Pt[1]+vt,Pt[0]+vt)}gt=h+p*2,vt=z*gt;for(let Mt=0;Mt<se;Mt++){let Pt=zt[Mt];Vt(Pt[0]+vt,Pt[1]+vt,Pt[2]+vt)}}else{for(let gt=0;gt<se;gt++){let vt=zt[gt];Vt(vt[2],vt[1],vt[0])}for(let gt=0;gt<se;gt++){let vt=zt[gt];Vt(vt[0]+z*h,vt[1]+z*h,vt[2]+z*h)}}n.addGroup(lt,s.length/3-lt,0)}function nt(){let lt=s.length/3,gt=0;dt(G,gt),gt+=G.length;for(let vt=0,Mt=D.length;vt<Mt;vt++){let Pt=D[vt];dt(Pt,gt),gt+=Pt.length}n.addGroup(lt,s.length/3-lt,1)}function dt(lt,gt){let vt=lt.length;for(;--vt>=0;){let Mt=vt,Pt=vt-1;Pt<0&&(Pt=lt.length-1);for(let Xt=0,Ut=h+p*2;Xt<Ut;Xt++){let $t=z*Xt,Gt=z*(Xt+1),U=gt+Mt+$t,he=gt+Pt+$t,Qt=gt+Pt+Gt,L=gt+Mt+Gt;Ot(U,he,Qt,L)}}}function Nt(lt,gt,vt){l.push(lt),l.push(gt),l.push(vt)}function Vt(lt,gt,vt){j(lt),j(gt),j(vt);let Mt=s.length/3,Pt=M.generateTopUV(n,s,Mt-3,Mt-2,Mt-1);te(Pt[0]),te(Pt[1]),te(Pt[2])}function Ot(lt,gt,vt,Mt){j(lt),j(gt),j(Mt),j(gt),j(vt),j(Mt);let Pt=s.length/3,Xt=M.generateSideWallUV(n,s,Pt-6,Pt-3,Pt-2,Pt-1);te(Xt[0]),te(Xt[1]),te(Xt[3]),te(Xt[1]),te(Xt[2]),te(Xt[3])}function j(lt){s.push(l[lt*3+0]),s.push(l[lt*3+1]),s.push(l[lt*3+2])}function te(lt){r.push(lt.x),r.push(lt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Mg(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Il[s.type]().fromJSON(s)),new i(n,t.options)}},bg={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new yt(r,o),new yt(a,l),new yt(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],f=t[n*3+2],u=t[s*3],d=t[s*3+1],g=t[s*3+2],b=t[r*3],p=t[r*3+1],m=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new yt(o,1-l),new yt(c,1-f),new yt(u,1-g),new yt(b,1-m)]:[new yt(a,1-l),new yt(h,1-f),new yt(d,1-g),new yt(p,1-m)]}};function Mg(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Go=class i extends Tl{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var En=class i extends pe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,f=t/a,u=e/l,d=[],g=[],b=[],p=[];for(let m=0;m<h;m++){let M=m*u-o;for(let y=0;y<c;y++){let v=y*f-r;g.push(v,-M,0),b.push(0,0,1),p.push(y/a),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let M=0;M<a;M++){let y=M+c*m,v=M+c*(m+1),w=M+1+c*(m+1),E=M+1+c*m;d.push(y,v,E),d.push(v,w,E)}this.setIndex(d),this.setAttribute("position",new Jt(g,3)),this.setAttribute("normal",new Jt(b,3)),this.setAttribute("uv",new Jt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Us=class i extends pe{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],h=[],f=t,u=(e-t)/s,d=new I,g=new yt;for(let b=0;b<=s;b++){for(let p=0;p<=n;p++){let m=r+p/n*o;d.x=f*Math.cos(m),d.y=f*Math.sin(m),l.push(d.x,d.y,d.z),c.push(0,0,1),g.x=(d.x/e+1)/2,g.y=(d.y/e+1)/2,h.push(g.x,g.y)}f+=u}for(let b=0;b<s;b++){let p=b*(n+1);for(let m=0;m<n;m++){let M=m+p,y=M,v=M+n+1,w=M+n+2,E=M+1;a.push(y,v,E),a.push(v,w,E)}}this.setIndex(a),this.setAttribute("position",new Jt(l,3)),this.setAttribute("normal",new Jt(c,3)),this.setAttribute("uv",new Jt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Vo=class i extends pe{constructor(t=new $n([new yt(0,.5),new yt(-.5,-.5),new yt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new Jt(s,3)),this.setAttribute("normal",new Jt(r,3)),this.setAttribute("uv",new Jt(o,2));function c(h){let f=s.length/3,u=h.extractPoints(e),d=u.shape,g=u.holes;ui.isClockWise(d)===!1&&(d=d.reverse());for(let p=0,m=g.length;p<m;p++){let M=g[p];ui.isClockWise(M)===!0&&(g[p]=M.reverse())}let b=ui.triangulateShape(d,g);for(let p=0,m=g.length;p<m;p++){let M=g[p];d=d.concat(M)}for(let p=0,m=d.length;p<m;p++){let M=d[p];s.push(M.x,M.y,0),r.push(0,0,1),o.push(M.x,M.y)}for(let p=0,m=b.length;p<m;p++){let M=b[p],y=M[0]+f,v=M[1]+f,w=M[2]+f;n.push(y,v,w),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Sg(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};function Sg(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var De=class i extends pe{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],f=new I,u=new I,d=[],g=[],b=[],p=[];for(let m=0;m<=n;m++){let M=[],y=m/n,v=o+y*a,w=t*Math.cos(v),E=Math.sqrt(t*t-w*w),x=0;m===0&&o===0?x=.5/e:m===n&&l===Math.PI&&(x=-.5/e);for(let _=0;_<=e;_++){let A=_/e,R=s+A*r;f.x=-E*Math.cos(R),f.y=w,f.z=E*Math.sin(R),g.push(f.x,f.y,f.z),u.copy(f).normalize(),b.push(u.x,u.y,u.z),p.push(A+x,1-y),M.push(c++)}h.push(M)}for(let m=0;m<n;m++)for(let M=0;M<e;M++){let y=h[m][M+1],v=h[m][M],w=h[m+1][M],E=h[m+1][M+1];(m!==0||o>0)&&d.push(y,v,E),(m!==n-1||l<Math.PI)&&d.push(v,w,E)}this.setIndex(d),this.setAttribute("position",new Jt(g,3)),this.setAttribute("normal",new Jt(b,3)),this.setAttribute("uv",new Jt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Fn=class i extends pe{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],f=[],u=new I,d=new I,g=new I;for(let b=0;b<=n;b++){let p=o+b/n*a;for(let m=0;m<=s;m++){let M=m/s*r;d.x=(t+e*Math.cos(p))*Math.cos(M),d.y=(t+e*Math.cos(p))*Math.sin(M),d.z=e*Math.sin(p),c.push(d.x,d.y,d.z),u.x=t*Math.cos(M),u.y=t*Math.sin(M),g.subVectors(d,u).normalize(),h.push(g.x,g.y,g.z),f.push(m/s),f.push(b/n)}}for(let b=1;b<=n;b++)for(let p=1;p<=s;p++){let m=(s+1)*b+p-1,M=(s+1)*(b-1)+p-1,y=(s+1)*(b-1)+p,v=(s+1)*b+p;l.push(m,M,v),l.push(M,y,v)}this.setIndex(l),this.setAttribute("position",new Jt(c,3)),this.setAttribute("normal",new Jt(h,3)),this.setAttribute("uv",new Jt(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var Fs=class i extends pe{constructor(t=new Fo(new I(-1,-1,0),new I(-1,1,0),new I(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new I,l=new I,c=new yt,h=new I,f=[],u=[],d=[],g=[];b(),this.setIndex(g),this.setAttribute("position",new Jt(f,3)),this.setAttribute("normal",new Jt(u,3)),this.setAttribute("uv",new Jt(d,2));function b(){for(let y=0;y<e;y++)p(y);p(r===!1?e:0),M(),m()}function p(y){h=t.getPointAt(y/e,h);let v=o.normals[y],w=o.binormals[y];for(let E=0;E<=s;E++){let x=E/s*Math.PI*2,_=Math.sin(x),A=-Math.cos(x);l.x=A*v.x+_*w.x,l.y=A*v.y+_*w.y,l.z=A*v.z+_*w.z,l.normalize(),u.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,f.push(a.x,a.y,a.z)}}function m(){for(let y=1;y<=e;y++)for(let v=1;v<=s;v++){let w=(s+1)*(y-1)+(v-1),E=(s+1)*y+(v-1),x=(s+1)*y+v,_=(s+1)*(y-1)+v;g.push(w,E,_),g.push(E,x,_)}}function M(){for(let y=0;y<=e;y++)for(let v=0;v<=s;v++)c.x=y/e,c.y=v/s,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Il[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}},Wo=class extends pe{constructor(t=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:t},t!==null){let e=[],n=new Set,s=new I,r=new I;if(t.index!==null){let o=t.attributes.position,a=t.index,l=t.groups;l.length===0&&(l=[{start:0,count:a.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let f=l[c],u=f.start,d=f.count;for(let g=u,b=u+d;g<b;g+=3)for(let p=0;p<3;p++){let m=a.getX(g+p),M=a.getX(g+(p+1)%3);s.fromBufferAttribute(o,m),r.fromBufferAttribute(o,M),vf(s,r,n)===!0&&(e.push(s.x,s.y,s.z),e.push(r.x,r.y,r.z))}}}else{let o=t.attributes.position;for(let a=0,l=o.count/3;a<l;a++)for(let c=0;c<3;c++){let h=3*a+c,f=3*a+(c+1)%3;s.fromBufferAttribute(o,h),r.fromBufferAttribute(o,f),vf(s,r,n)===!0&&(e.push(s.x,s.y,s.z),e.push(r.x,r.y,r.z))}}this.setAttribute("position",new Jt(e,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}};function vf(i,t,e){let n=`${i.x},${i.y},${i.z}-${t.x},${t.y},${t.z}`,s=`${t.x},${t.y},${t.z}-${i.x},${i.y},${i.z}`;return e.has(n)===!0||e.has(s)===!0?!1:(e.add(n),e.add(s),!0)}function Vs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(yf(s))s.isRenderTargetTexture?(ne("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(yf(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function _n(i){let t={};for(let e=0;e<i.length;e++){let n=Vs(i[e]);for(let s in n)t[s]=n[s]}return t}function yf(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function wg(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Lu(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ye.workingColorSpace}var Kn={clone:Vs,merge:_n},Eg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Tg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ne=class extends gi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Eg,this.fragmentShader=Tg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Vs(t.uniforms),this.uniformsGroups=wg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new It().setHex(s.value);break;case"v2":this.uniforms[n].value=new yt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new I().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Te().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ue().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ve().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Br=class extends Ne{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},de=class extends gi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new It(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new It(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Dc,this.normalScale=new yt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ni,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Ll=class extends gi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=jf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Dl=class extends gi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function vr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function jh(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var is=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Nl=class extends is{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:nu,endingEnd:nu}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case iu:r=t,a=2*e-n;break;case su:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case iu:o=t,l=2*n-e;break;case su:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,g=(n-e)/(s-e),b=g*g,p=b*g,m=-u*p+2*u*b-u*g,M=(1+u)*p+(-1.5-2*u)*b+(-.5+u)*g+1,y=(-1-d)*p+(1.5+d)*b+.5*g,v=d*p-d*b;for(let w=0;w!==a;++w)r[w]=m*o[h+w]+M*o[c+w]+y*o[l+w]+v*o[f+w];return r}},Ul=class extends is{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),f=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*f+o[l+u]*h;return r}},Fl=class extends is{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Ol=class extends is{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,f=this.outTangents;if(!h||!f){let g=(n-e)/(s-e),b=1-g;for(let p=0;p!==a;++p)r[p]=o[c+p]*b+o[l+p]*g;return r}let u=a*2,d=t-1;for(let g=0;g!==a;++g){let b=o[c+g],p=o[l+g],m=d*u+g*2,M=f[m],y=f[m+1],v=t*u+g*2,w=h[v],E=h[v+1],x=Rg(n,e,M,w,s);r[g]=gp(x,b,y,E,p)}return r}};function gp(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Ag(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Rg(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=gp(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let l=Ag(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var On=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=vr(e,this.TimeBufferType),this.values=vr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:vr(t.times,Array),values:vr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),jh(t.settings)&&(n.settings={inTangents:vr(t.settings.inTangents,Array),outTangents:vr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Fl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ul(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Nl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Ol(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case yo:e=this.InterpolantFactoryMethodDiscrete;break;case vl:e=this.InterpolantFactoryMethodLinear;break;case cl:e=this.InterpolantFactoryMethodSmooth;break;case eu:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ne("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return yo;case this.InterpolantFactoryMethodLinear:return vl;case this.InterpolantFactoryMethodSmooth:return cl;case this.InterpolantFactoryMethodBezier:return eu}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;jh(this.settings)&&(bf(this.settings.inTangents,t),bf(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ae("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ae("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){ae("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){ae("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&mm(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){ae("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===cl,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let f=a*n,u=f-n,d=f+n;for(let g=0;g!==n;++g){let b=e[f+g];if(b!==e[u+g]||b!==e[d+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let f=a*n,u=o*n;for(let d=0;d!==n;++d)e[u+d]=e[f+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,jh(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function bf(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}On.prototype.ValueTypeName="";On.prototype.TimeBufferType=Float32Array;On.prototype.ValueBufferType=Float32Array;On.prototype.DefaultInterpolation=vl;var ss=class extends On{constructor(t,e,n){super(t,e,n)}};ss.prototype.ValueTypeName="bool";ss.prototype.ValueBufferType=Array;ss.prototype.DefaultInterpolation=yo;ss.prototype.InterpolantFactoryMethodLinear=void 0;ss.prototype.InterpolantFactoryMethodSmooth=void 0;var Bl=class extends On{constructor(t,e,n,s){super(t,e,n,s)}};Bl.prototype.ValueTypeName="color";var zl=class extends On{constructor(t,e,n,s){super(t,e,n,s)}};zl.prototype.ValueTypeName="number";var Hl=class extends is{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)mi.slerpFlat(r,0,o,c-a,o,c,l);return r}},Xo=class extends On{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Hl(this.times,this.values,this.getValueSize(),t)}};Xo.prototype.ValueTypeName="quaternion";Xo.prototype.InterpolantFactoryMethodSmooth=void 0;var rs=class extends On{constructor(t,e,n){super(t,e,n)}};rs.prototype.ValueTypeName="string";rs.prototype.ValueBufferType=Array;rs.prototype.DefaultInterpolation=yo;rs.prototype.InterpolantFactoryMethodLinear=void 0;rs.prototype.InterpolantFactoryMethodSmooth=void 0;var kl=class extends On{constructor(t,e,n,s){super(t,e,n,s)}};kl.prototype.ValueTypeName="vector";var Gl=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let d=c[f],g=c[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},xp=new Gl,Vl=class{constructor(t){this.manager=t!==void 0?t:xp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Vl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Os=class extends je{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new It(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Bs=class extends Os{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(je.DEFAULT_UP),this.updateMatrix(),this.groundColor=new It(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Qh=new ve,Mf=new I,Sf=new I,zr=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new yt(512,512),this.mapType=Cn,this.map=null,this.mapPass=null,this.matrix=new ve,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Dr,this._frameExtents=new yt(1,1),this._viewportCount=1,this._viewports=[new Te(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Mf.setFromMatrixPosition(t.matrixWorld),e.position.copy(Mf),Sf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Sf),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Qh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Qh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Ar||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(Qh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},ol=new I,al=new mi,ci=new I,qo=class extends je{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ve,this.projectionMatrix=new ve,this.projectionMatrixInverse=new ve,this.coordinateSystem=ii,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ol,al,ci),ci.x===1&&ci.y===1&&ci.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ol,al,ci.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(ol,al,ci),ci.x===1&&ci.y===1&&ci.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ol,al,ci.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ji=new I,wf=new yt,Ef=new yt,Ze=class extends qo{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Cs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(wr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Cs*2*Math.atan(Math.tan(wr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ji.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ji.x,Ji.y).multiplyScalar(-t/Ji.z),Ji.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ji.x,Ji.y).multiplyScalar(-t/Ji.z)}getViewSize(t,e){return this.getViewBounds(t,wf,Ef),e.subVectors(Ef,wf)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(wr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},cu=class extends zr{constructor(){super(new Ze(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,n=Cs*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},$o=class extends Os{constructor(t,e,n=0,s=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(je.DEFAULT_UP),this.updateMatrix(),this.target=new je,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new cu}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}},hu=class extends zr{constructor(){super(new Ze(90,1,.5,500)),this.isPointLightShadow=!0}},Bn=class extends Os{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new hu}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},os=class extends qo{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},uu=class extends zr{constructor(){super(new os(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},as=class extends Os{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(je.DEFAULT_UP),this.updateMatrix(),this.target=new je,this.shadow=new uu}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Yo=class extends pe{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var yr=-90,br=1,Wl=class extends je{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ze(yr,br,t,e);s.layers=this.layers,this.add(s);let r=new Ze(yr,br,t,e);r.layers=this.layers,this.add(r);let o=new Ze(yr,br,t,e);o.layers=this.layers,this.add(o);let a=new Ze(yr,br,t,e);a.layers=this.layers,this.add(a);let l=new Ze(yr,br,t,e);l.layers=this.layers,this.add(l);let c=new Ze(yr,br,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===ii)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ar)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let b=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.generateMipmaps=b,t.setRenderTarget(n,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,u,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Xl=class extends Ze{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}},Zo=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=Cg.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function Cg(){this._document.hidden===!1&&this.reset()}var Du="\\[\\]\\.:\\/",Ig=new RegExp("["+Du+"]","g"),Nu="[^"+Du+"]",Pg="[^"+Du.replace("\\.","")+"]",Lg=/((?:WC+[\/:])*)/.source.replace("WC",Nu),Dg=/(WCOD+)?/.source.replace("WCOD",Pg),Ng=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Nu),Ug=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Nu),Fg=new RegExp("^"+Lg+Dg+Ng+Ug+"$"),Og=["material","materials","bones","map"],du=class{constructor(t,e,n){let s=n||He.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},He=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Ig,"")}static parseTrackName(t){let e=Fg.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Og.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ne("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){ae("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ae("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ae("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ae("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ae("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){ae("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){ae("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;ae("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){ae("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ae("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};He.Composite=du;He.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};He.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};He.prototype.GetterByBindingType=[He.prototype._getValue_direct,He.prototype._getValue_array,He.prototype._getValue_arrayElement,He.prototype._getValue_toArray];He.prototype.SetterByBindingTypeAndVersioning=[[He.prototype._setValue_direct,He.prototype._setValue_direct_setNeedsUpdate,He.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[He.prototype._setValue_array,He.prototype._setValue_array_setNeedsUpdate,He.prototype._setValue_array_setMatrixWorldNeedsUpdate],[He.prototype._setValue_arrayElement,He.prototype._setValue_arrayElement_setNeedsUpdate,He.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[He.prototype._setValue_fromArray,He.prototype._setValue_fromArray_setNeedsUpdate,He.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var L1=new Float32Array(1);var ls=class extends Ro{constructor(t,e,n=1){super(t,e),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){let e=super.clone(t);return e.meshPerAttribute=this.meshPerAttribute,e}toJSON(t){let e=super.toJSON(t);return e.isInstancedInterleavedBuffer=!0,e.meshPerAttribute=this.meshPerAttribute,e}};var Tf=new ve,zs=class{constructor(t,e,n=0,s=1/0){this.ray=new Ps(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Ir,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):ae("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Tf.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Tf),this}intersectObject(t,e=!0,n=[]){return fu(t,this,n,e),n.sort(Af),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)fu(t[s],this,n,e);return n.sort(Af),n}};function Af(i,t){return i.distance-t.distance}function fu(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)fu(r[o],t,e,!0)}}var pu=class i{static{i.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};var Rf=new I,ll=new I,Mr=new I,Sr=new I,tu=new I,Bg=new I,zg=new I,Jo=class{constructor(t=new I,e=new I){this.start=t,this.end=e}set(t,e){return this.start.copy(t),this.end.copy(e),this}copy(t){return this.start.copy(t.start),this.end.copy(t.end),this}getCenter(t){return t.addVectors(this.start,this.end).multiplyScalar(.5)}delta(t){return t.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(t,e){return this.delta(e).multiplyScalar(t).add(this.start)}closestPointToPointParameter(t,e){Rf.subVectors(t,this.start),ll.subVectors(this.end,this.start);let n=ll.dot(ll);if(n===0)return 0;let r=ll.dot(Rf)/n;return e&&(r=fe(r,0,1)),r}closestPointToPoint(t,e,n){let s=this.closestPointToPointParameter(t,e);return this.delta(n).multiplyScalar(s).add(this.start)}distanceSqToLine3(t,e=Bg,n=zg){let s=10000000000000001e-32,r,o,a=this.start,l=t.start,c=this.end,h=t.end;Mr.subVectors(c,a),Sr.subVectors(h,l),tu.subVectors(a,l);let f=Mr.dot(Mr),u=Sr.dot(Sr),d=Sr.dot(tu);if(f<=s&&u<=s)return e.copy(a),n.copy(l),e.sub(n),e.dot(e);if(f<=s)r=0,o=d/u,o=fe(o,0,1);else{let g=Mr.dot(tu);if(u<=s)o=0,r=fe(-g/f,0,1);else{let b=Mr.dot(Sr),p=f*u-b*b;p!==0?r=fe((b*d-g*u)/p,0,1):r=0,o=(b*r+d)/u,o<0?(o=0,r=fe(-g/f,0,1)):o>1&&(o=1,r=fe((b-g)/f,0,1))}}return e.copy(a).addScaledVector(Mr,r),n.copy(l).addScaledVector(Sr,o),e.distanceToSquared(n)}applyMatrix4(t){return this.start.applyMatrix4(t),this.end.applyMatrix4(t),this}equals(t){return t.start.equals(this.start)&&t.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};function Uu(i,t,e,n){let s=Hg(n);switch(e){case Tu:return i*t;case Ql:return i*t/s.components*s.byteLength;case tc:return i*t/s.components*s.byteLength;case ds:return i*t*2/s.components*s.byteLength;case ec:return i*t*2/s.components*s.byteLength;case Au:return i*t*3/s.components*s.byteLength;case Jn:return i*t*4/s.components*s.byteLength;case nc:return i*t*4/s.components*s.byteLength;case ra:case oa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case aa:case la:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case sc:case oc:return Math.max(i,16)*Math.max(t,8)/4;case ic:case rc:return Math.max(i,8)*Math.max(t,8)/2;case ac:case lc:case hc:case uc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case cc:case ca:case dc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case fc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case pc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case mc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case gc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case xc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case _c:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case vc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case yc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case bc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Mc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Sc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case wc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Ec:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Tc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Ac:case Rc:case Cc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Ic:case Pc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ha:case Lc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Hg(i){switch(i){case Cn:case Mu:return{byteLength:1,components:1};case Gr:case Su:case Qe:return{byteLength:2,components:1};case Kl:case jl:return{byteLength:2,components:4};case oi:case Jl:case Zn:return{byteLength:4,components:1};case wu:case Eu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"186"}}));typeof window<"u"&&(window.__THREE__?ne("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="186");function zp(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Xg(i){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,f=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,l,c){let h=l.array,f=l.updateRanges;if(i.bindBuffer(c,a),f.length===0)i.bufferSubData(c,0,h);else{f.sort((d,g)=>d.start-g.start);let u=0;for(let d=1;d<f.length;d++){let g=f[u],b=f[d];b.start<=g.start+g.count+1?g.count=Math.max(g.count,b.start+b.count-g.start):(++u,f[u]=b)}f.length=u+1;for(let d=0,g=f.length;d<g;d++){let b=f[d];i.bufferSubData(c,b.start*h.BYTES_PER_ELEMENT,h,b.start,b.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var qg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,$g=`#ifdef USE_ALPHAHASH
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
#endif`,Yg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Zg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Jg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Kg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,jg=`#ifdef USE_AOMAP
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
#endif`,Qg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,tx=`#ifdef USE_BATCHING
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
#endif`,ex=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,nx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ix=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,sx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,rx=`#ifdef USE_IRIDESCENCE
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
#endif`,ox=`#ifdef USE_BUMPMAP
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
#endif`,ax=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,lx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,cx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,hx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ux=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,dx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,fx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,px=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,mx=`#define PI 3.141592653589793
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
} // validated`,gx=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,xx=`vec3 transformedNormal = objectNormal;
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
#endif`,_x=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,vx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,yx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,bx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Mx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Sx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,wx=`#ifdef USE_ENVMAP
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
#endif`,Ex=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,Tx=`#ifdef USE_ENVMAP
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
#endif`,Ax=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Rx=`#ifdef USE_ENVMAP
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
#endif`,Cx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ix=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Px=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Lx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Dx=`#ifdef USE_GRADIENTMAP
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
}`,Nx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ux=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Fx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ox=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Bx=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureCubeUV( envMap, envMapRotation * retroVec, roughness );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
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
				#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,zx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Hx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,kx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Gx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Vx=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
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
#endif`,Wx=`uniform sampler2D dfgLUT;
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
		float roughness = material.clearcoatRoughness;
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
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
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
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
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
}`,Xx=`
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
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,qx=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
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
#endif`,$x=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Yx=`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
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
#endif`,Zx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Jx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Kx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Qx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,t_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,e_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,n_=`#if defined( USE_POINTS_UV )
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
#endif`,i_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,s_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,r_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,o_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,a_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,l_=`#ifdef USE_MORPHTARGETS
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
#endif`,c_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,h_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,u_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,d_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,f_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,p_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,m_=`#ifdef USE_NORMALMAP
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
#endif`,g_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,x_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,__=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,v_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,y_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,b_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,M_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,S_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,w_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,E_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,T_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,A_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,R_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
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
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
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
#endif`,C_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,I_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,P_=`float getShadowMask() {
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
}`,L_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,D_=`#ifdef USE_SKINNING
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
#endif`,N_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,U_=`#ifdef USE_SKINNING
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
#endif`,F_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,O_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,B_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,z_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,H_=`#ifdef USE_TRANSMISSION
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
#endif`,k_=`#ifdef USE_TRANSMISSION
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
#endif`,G_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,V_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,W_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,X_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,q_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,$_=`uniform sampler2D t2D;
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
}`,Y_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Z_=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,J_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,K_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,j_=`#include <common>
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
}`,Q_=`#if DEPTH_PACKING == 3200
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
}`,tv=`#define DISTANCE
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
}`,ev=`#define DISTANCE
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
}`,nv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,iv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sv=`uniform float scale;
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
}`,rv=`uniform vec3 diffuse;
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
}`,ov=`#include <common>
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
}`,av=`uniform vec3 diffuse;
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
}`,lv=`#define LAMBERT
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
}`,cv=`#define LAMBERT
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
#include <cube_uv_reflection_fragment>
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
}`,hv=`#define MATCAP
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
}`,uv=`#define MATCAP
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
}`,dv=`#define NORMAL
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
}`,fv=`#define NORMAL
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
}`,pv=`#define PHONG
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
}`,mv=`#define PHONG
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
#include <cube_uv_reflection_fragment>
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
}`,gv=`#define STANDARD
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
}`,xv=`#define STANDARD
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
#include <cube_uv_reflection_fragment>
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
}`,_v=`#define TOON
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
}`,vv=`#define TOON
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
}`,yv=`uniform float size;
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
}`,bv=`uniform vec3 diffuse;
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
}`,Mv=`#include <common>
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
}`,Sv=`uniform vec3 color;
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
}`,wv=`uniform float rotation;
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
}`,Ev=`uniform vec3 diffuse;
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
}`,_e={alphahash_fragment:qg,alphahash_pars_fragment:$g,alphamap_fragment:Yg,alphamap_pars_fragment:Zg,alphatest_fragment:Jg,alphatest_pars_fragment:Kg,aomap_fragment:jg,aomap_pars_fragment:Qg,batching_pars_vertex:tx,batching_vertex:ex,begin_vertex:nx,beginnormal_vertex:ix,bsdfs:sx,iridescence_fragment:rx,bumpmap_pars_fragment:ox,clipping_planes_fragment:ax,clipping_planes_pars_fragment:lx,clipping_planes_pars_vertex:cx,clipping_planes_vertex:hx,color_fragment:ux,color_pars_fragment:dx,color_pars_vertex:fx,color_vertex:px,common:mx,cube_uv_reflection_fragment:gx,defaultnormal_vertex:xx,displacementmap_pars_vertex:_x,displacementmap_vertex:vx,emissivemap_fragment:yx,emissivemap_pars_fragment:bx,colorspace_fragment:Mx,colorspace_pars_fragment:Sx,envmap_fragment:wx,envmap_common_pars_fragment:Ex,envmap_pars_fragment:Tx,envmap_pars_vertex:Ax,envmap_physical_pars_fragment:Bx,envmap_vertex:Rx,fog_vertex:Cx,fog_pars_vertex:Ix,fog_fragment:Px,fog_pars_fragment:Lx,gradientmap_pars_fragment:Dx,lightmap_pars_fragment:Nx,lights_lambert_fragment:Ux,lights_lambert_pars_fragment:Fx,lights_pars_begin:Ox,lights_toon_fragment:zx,lights_toon_pars_fragment:Hx,lights_phong_fragment:kx,lights_phong_pars_fragment:Gx,lights_physical_fragment:Vx,lights_physical_pars_fragment:Wx,lights_fragment_begin:Xx,lights_fragment_maps:qx,lights_fragment_end:$x,lightprobes_pars_fragment:Yx,logdepthbuf_fragment:Zx,logdepthbuf_pars_fragment:Jx,logdepthbuf_pars_vertex:Kx,logdepthbuf_vertex:jx,map_fragment:Qx,map_pars_fragment:t_,map_particle_fragment:e_,map_particle_pars_fragment:n_,metalnessmap_fragment:i_,metalnessmap_pars_fragment:s_,morphinstance_vertex:r_,morphcolor_vertex:o_,morphnormal_vertex:a_,morphtarget_pars_vertex:l_,morphtarget_vertex:c_,normal_fragment_begin:h_,normal_fragment_maps:u_,normal_pars_fragment:d_,normal_pars_vertex:f_,normal_vertex:p_,normalmap_pars_fragment:m_,clearcoat_normal_fragment_begin:g_,clearcoat_normal_fragment_maps:x_,clearcoat_pars_fragment:__,iridescence_pars_fragment:v_,opaque_fragment:y_,packing:b_,premultiplied_alpha_fragment:M_,project_vertex:S_,dithering_fragment:w_,dithering_pars_fragment:E_,roughnessmap_fragment:T_,roughnessmap_pars_fragment:A_,shadowmap_pars_fragment:R_,shadowmap_pars_vertex:C_,shadowmap_vertex:I_,shadowmask_pars_fragment:P_,skinbase_vertex:L_,skinning_pars_vertex:D_,skinning_vertex:N_,skinnormal_vertex:U_,specularmap_fragment:F_,specularmap_pars_fragment:O_,tonemapping_fragment:B_,tonemapping_pars_fragment:z_,transmission_fragment:H_,transmission_pars_fragment:k_,uv_pars_fragment:G_,uv_pars_vertex:V_,uv_vertex:W_,worldpos_vertex:X_,background_vert:q_,background_frag:$_,backgroundCube_vert:Y_,backgroundCube_frag:Z_,cube_vert:J_,cube_frag:K_,depth_vert:j_,depth_frag:Q_,distance_vert:tv,distance_frag:ev,equirect_vert:nv,equirect_frag:iv,linedashed_vert:sv,linedashed_frag:rv,meshbasic_vert:ov,meshbasic_frag:av,meshlambert_vert:lv,meshlambert_frag:cv,meshmatcap_vert:hv,meshmatcap_frag:uv,meshnormal_vert:dv,meshnormal_frag:fv,meshphong_vert:pv,meshphong_frag:mv,meshphysical_vert:gv,meshphysical_frag:xv,meshtoon_vert:_v,meshtoon_frag:vv,points_vert:yv,points_frag:bv,shadow_vert:Mv,shadow_frag:Sv,sprite_vert:wv,sprite_frag:Ev},Bt={common:{diffuse:{value:new It(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ue},alphaMap:{value:null},alphaMapTransform:{value:new ue},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ue}},envmap:{envMap:{value:null},envMapRotation:{value:new ue},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ue}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ue}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ue},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ue},normalScale:{value:new yt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ue},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ue}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ue}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ue}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new It(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new I},probesMax:{value:new I},probesResolution:{value:new I}},points:{diffuse:{value:new It(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ue},alphaTest:{value:0},uvTransform:{value:new ue}},sprite:{diffuse:{value:new It(16777215)},opacity:{value:1},center:{value:new yt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ue},alphaMap:{value:null},alphaMapTransform:{value:new ue},alphaTest:{value:0}}},An={basic:{uniforms:_n([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.fog]),vertexShader:_e.meshbasic_vert,fragmentShader:_e.meshbasic_frag},lambert:{uniforms:_n([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,Bt.lights,{emissive:{value:new It(0)},envMapIntensity:{value:1}}]),vertexShader:_e.meshlambert_vert,fragmentShader:_e.meshlambert_frag},phong:{uniforms:_n([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,Bt.lights,{emissive:{value:new It(0)},specular:{value:new It(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:_e.meshphong_vert,fragmentShader:_e.meshphong_frag},standard:{uniforms:_n([Bt.common,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.roughnessmap,Bt.metalnessmap,Bt.fog,Bt.lights,{emissive:{value:new It(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:_e.meshphysical_vert,fragmentShader:_e.meshphysical_frag},toon:{uniforms:_n([Bt.common,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.gradientmap,Bt.fog,Bt.lights,{emissive:{value:new It(0)}}]),vertexShader:_e.meshtoon_vert,fragmentShader:_e.meshtoon_frag},matcap:{uniforms:_n([Bt.common,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,{matcap:{value:null}}]),vertexShader:_e.meshmatcap_vert,fragmentShader:_e.meshmatcap_frag},points:{uniforms:_n([Bt.points,Bt.fog]),vertexShader:_e.points_vert,fragmentShader:_e.points_frag},dashed:{uniforms:_n([Bt.common,Bt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:_e.linedashed_vert,fragmentShader:_e.linedashed_frag},depth:{uniforms:_n([Bt.common,Bt.displacementmap]),vertexShader:_e.depth_vert,fragmentShader:_e.depth_frag},normal:{uniforms:_n([Bt.common,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,{opacity:{value:1}}]),vertexShader:_e.meshnormal_vert,fragmentShader:_e.meshnormal_frag},sprite:{uniforms:_n([Bt.sprite,Bt.fog]),vertexShader:_e.sprite_vert,fragmentShader:_e.sprite_frag},background:{uniforms:{uvTransform:{value:new ue},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:_e.background_vert,fragmentShader:_e.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ue}},vertexShader:_e.backgroundCube_vert,fragmentShader:_e.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:_e.cube_vert,fragmentShader:_e.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:_e.equirect_vert,fragmentShader:_e.equirect_frag},distance:{uniforms:_n([Bt.common,Bt.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:_e.distance_vert,fragmentShader:_e.distance_frag},shadow:{uniforms:_n([Bt.lights,Bt.fog,{color:{value:new It(0)},opacity:{value:1}}]),vertexShader:_e.shadow_vert,fragmentShader:_e.shadow_frag}};An.physical={uniforms:_n([An.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ue},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ue},clearcoatNormalScale:{value:new yt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ue},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ue},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ue},sheen:{value:0},sheenColor:{value:new It(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ue},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ue},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ue},transmissionSamplerSize:{value:new yt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ue},attenuationDistance:{value:0},attenuationColor:{value:new It(0)},specularColor:{value:new It(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ue},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ue},anisotropyVector:{value:new yt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ue}}]),vertexShader:_e.meshphysical_vert,fragmentShader:_e.meshphysical_frag};var Oc={r:0,b:0,g:0},Tv=new ve,Hp=new ue;Hp.set(-1,0,0,0,1,0,0,0,1);function Av(i,t,e,n,s,r){let o=new It(0),a=s===!0?0:1,l,c,h=null,f=0,u=null;function d(M){let y=M.isScene===!0?M.background:null;if(y&&y.isTexture){let v=M.backgroundBlurriness>0;y=t.get(y,v)}return y}function g(M){let y=!1,v=d(M);v===null?p(o,a):v&&v.isColor&&(p(v,1),y=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?e.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||y)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function b(M,y){let v=d(y);v&&(v.isCubeTexture||v.mapping===ia)?(c===void 0&&(c=new mt(new me(1,1,1),new Ne({name:"BackgroundCubeMaterial",uniforms:Vs(An.backgroundCube.uniforms),vertexShader:An.backgroundCube.vertexShader,fragmentShader:An.backgroundCube.fragmentShader,side:Tn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,E,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Tv.makeRotationFromEuler(y.backgroundRotation)).transpose(),v.isCubeTexture&&v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Hp),c.material.toneMapped=ye.getTransfer(v.colorSpace)!==Re,(h!==v||f!==v.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=v,f=v.version,u=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new mt(new En(2,2),new Ne({name:"BackgroundMaterial",uniforms:Vs(An.background.uniforms),vertexShader:An.background.vertexShader,fragmentShader:An.background.fragmentShader,side:xi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=ye.getTransfer(v.colorSpace)!==Re,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||f!==v.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=v,f=v.version,u=i.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function p(M,y){M.getRGB(Oc,Lu(i)),e.buffers.color.setClear(Oc.r,Oc.g,Oc.b,y,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(M,y=1){o.set(M),a=y,p(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(M){a=M,p(o,a)},render:g,addToRenderList:b,dispose:m}}function Rv(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(D,N,B,P,G){let X=!1,z=f(D,P,B,N);r!==z&&(r=z,c(r.object)),X=d(D,P,B,G),X&&g(D,P,B,G),G!==null&&t.update(G,i.ELEMENT_ARRAY_BUFFER),(X||o)&&(o=!1,v(D,N,B,P),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(G).buffer))}function l(){return i.createVertexArray()}function c(D){return i.bindVertexArray(D)}function h(D){return i.deleteVertexArray(D)}function f(D,N,B,P){let G=P.wireframe===!0,X=n[N.id];X===void 0&&(X={},n[N.id]=X);let z=D.isInstancedMesh===!0?D.id:0,at=X[z];at===void 0&&(at={},X[z]=at);let q=at[B.id];q===void 0&&(q={},at[B.id]=q);let ct=q[G];return ct===void 0&&(ct=u(l()),q[G]=ct),ct}function u(D){let N=[],B=[],P=[];for(let G=0;G<e;G++)N[G]=0,B[G]=0,P[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:B,attributeDivisors:P,object:D,attributes:{},index:null}}function d(D,N,B,P){let G=r.attributes,X=N.attributes,z=0,at=B.getAttributes();for(let q in at)if(at[q].location>=0){let ht=G[q],Dt=X[q];if(Dt===void 0&&(q==="instanceMatrix"&&D.instanceMatrix&&(Dt=D.instanceMatrix),q==="instanceColor"&&D.instanceColor&&(Dt=D.instanceColor)),ht===void 0||ht.attribute!==Dt||Dt&&ht.data!==Dt.data)return!0;z++}return r.attributesNum!==z||r.index!==P}function g(D,N,B,P){let G={},X=N.attributes,z=0,at=B.getAttributes();for(let q in at)if(at[q].location>=0){let ht=X[q];ht===void 0&&(q==="instanceMatrix"&&D.instanceMatrix&&(ht=D.instanceMatrix),q==="instanceColor"&&D.instanceColor&&(ht=D.instanceColor));let Dt={};Dt.attribute=ht,ht&&ht.data&&(Dt.data=ht.data),G[q]=Dt,z++}r.attributes=G,r.attributesNum=z,r.index=P}function b(){let D=r.newAttributes;for(let N=0,B=D.length;N<B;N++)D[N]=0}function p(D){m(D,0)}function m(D,N){let B=r.newAttributes,P=r.enabledAttributes,G=r.attributeDivisors;B[D]=1,P[D]===0&&(i.enableVertexAttribArray(D),P[D]=1),G[D]!==N&&(i.vertexAttribDivisor(D,N),G[D]=N)}function M(){let D=r.newAttributes,N=r.enabledAttributes;for(let B=0,P=N.length;B<P;B++)N[B]!==D[B]&&(i.disableVertexAttribArray(B),N[B]=0)}function y(D,N,B,P,G,X,z){z===!0?i.vertexAttribIPointer(D,N,B,G,X):i.vertexAttribPointer(D,N,B,P,G,X)}function v(D,N,B,P){b();let G=P.attributes,X=B.getAttributes(),z=N.defaultAttributeValues;for(let at in X){let q=X[at];if(q.location>=0){let ct=G[at];if(ct===void 0&&(at==="instanceMatrix"&&D.instanceMatrix&&(ct=D.instanceMatrix),at==="instanceColor"&&D.instanceColor&&(ct=D.instanceColor)),ct!==void 0){let ht=ct.normalized,Dt=ct.itemSize,zt=t.get(ct);if(zt===void 0)continue;let se=zt.buffer,ce=zt.type,le=zt.bytesPerElement,nt=ce===i.INT||ce===i.UNSIGNED_INT||ct.gpuType===Jl;if(ct.isInterleavedBufferAttribute){let dt=ct.data,Nt=dt.stride,Vt=ct.offset;if(dt.isInstancedInterleavedBuffer){for(let Ot=0;Ot<q.locationSize;Ot++)m(q.location+Ot,dt.meshPerAttribute);D.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=dt.meshPerAttribute*dt.count)}else for(let Ot=0;Ot<q.locationSize;Ot++)p(q.location+Ot);i.bindBuffer(i.ARRAY_BUFFER,se);for(let Ot=0;Ot<q.locationSize;Ot++)y(q.location+Ot,Dt/q.locationSize,ce,ht,Nt*le,(Vt+Dt/q.locationSize*Ot)*le,nt)}else{if(ct.isInstancedBufferAttribute){for(let dt=0;dt<q.locationSize;dt++)m(q.location+dt,ct.meshPerAttribute);D.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let dt=0;dt<q.locationSize;dt++)p(q.location+dt);i.bindBuffer(i.ARRAY_BUFFER,se);for(let dt=0;dt<q.locationSize;dt++)y(q.location+dt,Dt/q.locationSize,ce,ht,Dt*le,Dt/q.locationSize*dt*le,nt)}}else if(z!==void 0){let ht=z[at];if(ht!==void 0)switch(ht.length){case 2:i.vertexAttrib2fv(q.location,ht);break;case 3:i.vertexAttrib3fv(q.location,ht);break;case 4:i.vertexAttrib4fv(q.location,ht);break;default:i.vertexAttrib1fv(q.location,ht)}}}}M()}function w(){A();for(let D in n){let N=n[D];for(let B in N){let P=N[B];for(let G in P){let X=P[G];for(let z in X)h(X[z].object),delete X[z];delete P[G]}}delete n[D]}}function E(D){if(n[D.id]===void 0)return;let N=n[D.id];for(let B in N){let P=N[B];for(let G in P){let X=P[G];for(let z in X)h(X[z].object),delete X[z];delete P[G]}}delete n[D.id]}function x(D){for(let N in n){let B=n[N];for(let P in B){let G=B[P];if(G[D.id]===void 0)continue;let X=G[D.id];for(let z in X)h(X[z].object),delete X[z];delete G[D.id]}}}function _(D){for(let N in n){let B=n[N],P=D.isInstancedMesh===!0?D.id:0,G=B[P];if(G!==void 0){for(let X in G){let z=G[X];for(let at in z)h(z[at].object),delete z[at];delete G[X]}delete B[P],Object.keys(B).length===0&&delete n[N]}}}function A(){R(),o=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:A,resetDefaultState:R,dispose:w,releaseStatesOfGeometry:E,releaseStatesOfObject:_,releaseStatesOfProgram:x,initAttributes:b,enableAttribute:p,disableUnusedAttributes:M}}function Cv(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let d=0;d<h;d++)u+=c[d];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Iv(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(x){return!(x!==Jn&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let _=x===Qe&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==Cn&&x!==Zn&&!_&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(ne("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.logarithmicDepthBuffer===!0,u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control");e.reversedDepthBuffer===!0&&u===!1&&ne("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),E=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:g,maxTextureSize:b,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:M,maxVaryings:y,maxFragmentUniforms:v,maxSamples:w,samples:E}}function Pv(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Nn,a=new ue,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||n!==0||s;return s=u,n=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,d){let g=f.clippingPlanes,b=f.clipIntersection,p=f.clipShadows,m=i.get(f);if(!s||g===null||g.length===0||r&&!p)r?h(null):c();else{let M=r?0:n,y=M*4,v=m.clippingState||null;l.value=v,v=h(g,u,y,d);for(let w=0;w!==y;++w)v[w]=e[w];m.clippingState=v,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,u,d,g){let b=f!==null?f.length:0,p=null;if(b!==0){if(p=l.value,g!==!0||p===null){let m=d+b*4,M=u.matrixWorldInverse;a.getNormalMatrix(M),(p===null||p.length<m)&&(p=new Float32Array(m));for(let y=0,v=d;y!==b;++y,v+=4)o.copy(f[y]).applyMatrix4(M,a),o.normal.toArray(p,v),p[v+3]=o.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=b,t.numIntersection=0,p}}var Xr=4,Lv=6,Dv=20,Nv=256,ua=new os,_p=new It,Fu=null,Ou=0,Bu=0,zu=!1,Uv=new I,Ws=new I,zc=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=Uv}=r;Fu=this._renderer.getRenderTarget(),Ou=this._renderer.getActiveCubeFace(),Bu=this._renderer.getActiveMipmapLevel(),zu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=bp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=yp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(Fu,Ou,Bu),this._renderer.xr.enabled=zu,t.scissorTest=!1,Wr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===cs||t.mapping===Gs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Fu=this._renderer.getRenderTarget(),Ou=this._renderer.getActiveCubeFace(),Bu=this._renderer.getActiveMipmapLevel(),zu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:cn,minFilter:cn,generateMipmaps:!1,type:Qe,format:Jn,colorSpace:bo,depthBuffer:!1},s=vp(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=vp(t,e,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=Fv(r)),this._blurMaterial=Bv(r,t,e),this._ggxMaterial=Ov(r,t,e)}return s}_compileMaterial(t){let e=new mt(new pe,t);this._renderer.compile(e,ua)}_sceneToCubeUV(t,e,n,s,r){let l=new Ze(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,u=f.autoClear,d=f.toneMapping;f.getClearColor(_p),f.toneMapping=ri,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new mt(new me,new Ce({name:"PMREM.Background",side:Tn,depthWrite:!1,depthTest:!1})));let b=this._backgroundBox,p=b.material,m=!1,M=t.background;M?M.isColor&&(p.color.copy(M),t.background=null,m=!0):(p.color.copy(_p),m=!0);for(let y=0;y<6;y++){let v=y%3;v===0?(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[y],r.y,r.z)):v===1?(l.up.set(0,0,c[y]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[y],r.z)):(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[y]));let w=this._cubeSize;Wr(s,v*w,y>2?w:0,w,w),f.setRenderTarget(s),m&&f.render(b,l),f.render(t,l)}f.toneMapping=d,f.autoClear=u,t.background=M}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===cs||t.mapping===Gs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=bp()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=yp());let r=s?this._cubemapMaterial:this._equirectMaterial,o=this._lodMeshes[0];o.material=r;let a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;Wr(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,ua)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(t,r-1,r);e.autoClear=n}_applyGGXFilter(t,e,n){let s=this._renderer,r=this._pingPongRenderTarget,o=this._ggxMaterial,a=this._lodMeshes[n];a.material=o;let l=o.uniforms,c=n/(this._lodMeshes.length-1),h=e/(this._lodMeshes.length-1),f=Math.sqrt(c*c-h*h),u=c*1.25,d=f*u,{_lodMax:g}=this,b=this._sizeLods[n],p=3*b*(n>g-Xr?n-g+Xr:0),m=4*(this._cubeSize-b);l.envMap.value=t.texture,l.roughness.value=d,l.mipInt.value=g-e,Wr(r,p,m,3*b,2*b),s.setRenderTarget(r),s.render(a,ua),l.envMap.value=r.texture,l.roughness.value=0,l.mipInt.value=g-n,Wr(t,p,m,3*b,2*b),s.setRenderTarget(t),s.render(a,ua)}_blur(t,e,n,s){let r=this._pingPongRenderTarget,o=Math.min(s,Math.PI)/Math.SQRT2;this._blurPass(t,r,e,n,o),this._blurPass(r,t,n,n,o)}_blurPass(t,e,n,s,r){let o=this._renderer,a=this._blurMaterial,l=this._lodMeshes[s];l.material=a;let c=a.uniforms;c.envMap.value=t.texture,c.sigma.value=r,c.mipInt.value=this._lodMax-n;let h=this._sizeLods[s],f=3*h*(s>this._lodMax-Xr?s-this._lodMax+Xr:0),u=4*(this._cubeSize-h);Wr(e,f,u,3*h,2*h),o.setRenderTarget(e),o.render(l,ua)}};function Fv(i){let t=[],e=[],n=i,s=i-Xr+1+Lv;for(let r=0;r<s;r++){let o=Math.pow(2,n);t.push(o);let a=1/(o-2),l=-a,c=1+a,h=[l,l,c,l,c,c,l,l,c,c,l,c],f=6,u=6,d=3,g=new Float32Array(d*u*f),b=new Float32Array(d*u*f);for(let m=0;m<f;m++){let M=m%3*2/3-1,y=m>2?0:-1,v=[M,y,0,M+2/3,y,0,M+2/3,y+1,0,M,y,0,M+2/3,y+1,0,M,y+1,0];g.set(v,d*u*m);for(let w=0;w<u;w++){let E=h[w*2]*2-1,x=h[w*2+1]*2-1;m===0?Ws.set(1,x,E):m===1?Ws.set(-E,1,-x):m===2?Ws.set(-E,x,1):m===3?Ws.set(-1,x,-E):m===4?Ws.set(-E,-1,x):Ws.set(E,x,-1),Ws.toArray(b,(m*u+w)*d)}}let p=new pe;p.setAttribute("position",new Ie(g,d)),p.setAttribute("outputDirection",new Ie(b,d)),e.push(new mt(p,null)),n>Xr&&n--}return{lodMeshes:e,sizeLods:t}}function vp(i,t,e){let n=new Ve(i,t,e);return n.texture.mapping=ia,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Wr(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Ov(i,t,e){return new Ne({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:Nv,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:kc(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:Yn,depthTest:!1,depthWrite:!1})}function Bv(i,t,e){return new Ne({name:"SphericalGaussianBlur",defines:{SAMPLES:Dv,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:kc(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float sigma;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359
			#define GOLDEN_ANGLE 2.39996322973

			void main() {

				if ( sigma == 0.0 ) {

					gl_FragColor = vec4( bilinearCubeUV( envMap, vOutputDirection, mipInt ), 1.0 );
					return;

				}

				vec3 outputDirection = normalize( vOutputDirection );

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

					accumColor += weight * bilinearCubeUV( envMap, sampleDirection, mipInt );
					accumWeight += weight;

				}

				gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

			}
		`,blending:Yn,depthTest:!1,depthWrite:!1})}function yp(){return new Ne({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:kc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Yn,depthTest:!1,depthWrite:!1})}function bp(){return new Ne({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:kc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Yn,depthTest:!1,depthWrite:!1})}function kc(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}var Hc=class extends Ve{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Io(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new me(5,5,5),r=new Ne({name:"CubemapFromEquirect",uniforms:Vs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Tn,blending:Yn});r.uniforms.tEquirect.value=e;let o=new mt(s,r),a=e.minFilter;return e.minFilter===hs&&(e.minFilter=cn),new Wl(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}};function zv(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,d=!1){return u==null?null:d?o(u):r(u)}function r(u){if(u&&u.isTexture){let d=u.mapping;if(d===$l||d===Yl)if(t.has(u)){let g=t.get(u).texture;return a(g,u.mapping)}else{let g=u.image;if(g&&g.height>0){let b=new Hc(g.height);return b.fromEquirectangularTexture(i,u),t.set(u,b),u.addEventListener("dispose",c),a(b.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture){let d=u.mapping,g=d===$l||d===Yl,b=d===cs||d===Gs;if(g||b){let p=e.get(u),m=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return n===null&&(n=new zc(i)),p=g?n.fromEquirectangular(u,p):n.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),p.texture;if(p!==void 0)return p.texture;{let M=u.image;return g&&M&&M.height>0||b&&M&&l(M)?(n===null&&(n=new zc(i)),p=g?n.fromEquirectangular(u):n.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),u.addEventListener("dispose",h),p.texture):null}}}return u}function a(u,d){return d===$l?u.mapping=cs:d===Yl&&(u.mapping=Gs),u}function l(u){let d=0,g=6;for(let b=0;b<g;b++)u[b]!==void 0&&d++;return d===g}function c(u){let d=u.target;d.removeEventListener("dispose",c);let g=t.get(d);g!==void 0&&(t.delete(d),g.dispose())}function h(u){let d=u.target;d.removeEventListener("dispose",h);let g=e.get(d);g!==void 0&&(e.delete(d),g.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function Hv(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Rs("WebGLRenderer: "+n+" extension not supported."),s}}}function kv(i,t,e,n){let s={},r=new WeakMap;function o(f){let u=f.target;u.index!==null&&t.remove(u.index);for(let g in u.attributes)t.remove(u.attributes[g]);u.removeEventListener("dispose",o),delete s[u.id];let d=r.get(u);d&&(t.remove(d),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(f,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,e.memory.geometries++),u}function l(f){let u=f.attributes;for(let d in u)t.update(u[d],i.ARRAY_BUFFER)}function c(f){let u=[],d=f.index,g=f.attributes.position,b=0;if(g===void 0)return;if(d!==null){let M=d.array;b=d.version;for(let y=0,v=M.length;y<v;y+=3){let w=M[y+0],E=M[y+1],x=M[y+2];u.push(w,E,E,x,x,w)}}else{let M=g.array;b=g.version;for(let y=0,v=M.length/3-1;y<v;y+=3){let w=y+0,E=y+1,x=y+2;u.push(w,E,E,x,x,w)}}let p=new(g.count>=65535?Ao:To)(u,1);p.version=b;let m=r.get(f);m&&t.remove(m),r.set(f,p)}function h(f){let u=r.get(f);if(u){let d=f.index;d!==null&&u.version<d.version&&c(f)}else c(f);return r.get(f)}return{get:a,update:l,getWireframeAttribute:h}}function Gv(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,u){i.drawElements(n,u,r,f*o),e.update(u,n,1)}function c(f,u,d){d!==0&&(i.drawElementsInstanced(n,u,r,f*o,d),e.update(u,n,d))}function h(f,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,d);let b=0;for(let p=0;p<d;p++)b+=u[p];e.update(b,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Vv(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:ae("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Wv(i,t,e){let n=new WeakMap,s=new Te;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==f){let A=function(){x.dispose(),n.delete(a),a.removeEventListener("dispose",A)};u!==void 0&&u.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,b=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],y=0;d===!0&&(y=1),g===!0&&(y=2),b===!0&&(y=3);let v=a.attributes.position.count*y,w=1;v>t.maxTextureSize&&(w=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let E=new Float32Array(v*w*4*f),x=new Eo(E,v,w,f);x.type=Zn,x.needsUpdate=!0;let _=y*4;for(let R=0;R<f;R++){let D=p[R],N=m[R],B=M[R],P=v*w*4*R;for(let G=0;G<D.count;G++){let X=G*_;d===!0&&(s.fromBufferAttribute(D,G),E[P+X+0]=s.x,E[P+X+1]=s.y,E[P+X+2]=s.z,E[P+X+3]=0),g===!0&&(s.fromBufferAttribute(N,G),E[P+X+4]=s.x,E[P+X+5]=s.y,E[P+X+6]=s.z,E[P+X+7]=0),b===!0&&(s.fromBufferAttribute(B,G),E[P+X+8]=s.x,E[P+X+9]=s.y,E[P+X+10]=s.z,E[P+X+11]=B.itemSize===4?s.w:1)}}u={count:f,texture:x,size:new yt(v,w)},n.set(a,u),a.addEventListener("dispose",A)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let b=0;b<c.length;b++)d+=c[b];let g=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function Xv(i,t,e,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,f=c.geometry,u=t.get(c,f);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return u}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var qv={[Ko]:"LINEAR_TONE_MAPPING",[jo]:"REINHARD_TONE_MAPPING",[Qo]:"CINEON_TONE_MAPPING",[Fi]:"ACES_FILMIC_TONE_MAPPING",[ea]:"AGX_TONE_MAPPING",[na]:"NEUTRAL_TONE_MAPPING",[ta]:"CUSTOM_TONE_MAPPING"};function $v(i,t,e,n,s,r){let o=new Ve(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=new pe;c.setAttribute("position",new Jt([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new Jt([0,2,0,0,2,0],2));let h=new Br({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new mt(c,h),u=new os(-1,1,1,-1,0,1),d=null,g=null,b=!1,p,m=null,M=[],y=!1;this.setSize=function(v,w){o.setSize(v,w),a!==null&&a.setSize(v,w),l!==null&&l.setSize(v,w);for(let E=0;E<M.length;E++){let x=M[E];x.setSize&&x.setSize(v,w)}},this.setEffects=function(v){M=v,y=M.length>0&&M[0].isRenderPass===!0;let w=o.width,E=o.height;M.length>0&&a===null&&(a=new Ve(w,E,{type:Qe,depthBuffer:!1,stencilBuffer:!1}),l=new Ve(w,E,{type:Qe,depthBuffer:!1,stencilBuffer:!1}));for(let x=0;x<M.length;x++){let _=M[x];_.setSize&&_.setSize(w,E)}},this.begin=function(v,w){if(b||v.toneMapping===ri&&M.length===0)return!1;if(m=w,w!==null){let E=w.width,x=w.height;(o.width!==E||o.height!==x)&&this.setSize(E,x)}return y===!1&&v.setRenderTarget(o),p=v.toneMapping,v.toneMapping=ri,!0},this.hasRenderPass=function(){return y},this.end=function(v,w){v.toneMapping=p,b=!0;let E=o,x=a;for(let _=0;_<M.length;_++){let A=M[_];A.enabled!==!1&&(A.render(v,x,E,w),A.needsSwap!==!1&&(E=x,x=x===a?l:a))}if(d!==v.outputColorSpace||g!==v.toneMapping){d=v.outputColorSpace,g=v.toneMapping,h.defines={},ye.getTransfer(d)===Re&&(h.defines.SRGB_TRANSFER="");let _=qv[g];_&&(h.defines[_]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=E.texture,v.setRenderTarget(m),v.render(f,u),m=null,b=!1},this.isCompositing=function(){return b},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c.dispose(),h.dispose()}}var kp=new wn,Gu=new ts(1,1),Gp=new Eo,Vp=new Ml,Wp=new Io,Mp=[],Sp=[],wp=new Float32Array(16),Ep=new Float32Array(9),Tp=new Float32Array(4);function Yr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Mp[s];if(r===void 0&&(r=new Float32Array(s),Mp[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function nn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function sn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Gc(i,t){let e=Sp[t];e===void 0&&(e=new Int32Array(t),Sp[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Yv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Zv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(nn(e,t))return;i.uniform2fv(this.addr,t),sn(e,t)}}function Jv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(nn(e,t))return;i.uniform3fv(this.addr,t),sn(e,t)}}function Kv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(nn(e,t))return;i.uniform4fv(this.addr,t),sn(e,t)}}function jv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(nn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),sn(e,t)}else{if(nn(e,n))return;Tp.set(n),i.uniformMatrix2fv(this.addr,!1,Tp),sn(e,n)}}function Qv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(nn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),sn(e,t)}else{if(nn(e,n))return;Ep.set(n),i.uniformMatrix3fv(this.addr,!1,Ep),sn(e,n)}}function ty(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(nn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),sn(e,t)}else{if(nn(e,n))return;wp.set(n),i.uniformMatrix4fv(this.addr,!1,wp),sn(e,n)}}function ey(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function ny(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(nn(e,t))return;i.uniform2iv(this.addr,t),sn(e,t)}}function iy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(nn(e,t))return;i.uniform3iv(this.addr,t),sn(e,t)}}function sy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(nn(e,t))return;i.uniform4iv(this.addr,t),sn(e,t)}}function ry(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function oy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(nn(e,t))return;i.uniform2uiv(this.addr,t),sn(e,t)}}function ay(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(nn(e,t))return;i.uniform3uiv(this.addr,t),sn(e,t)}}function ly(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(nn(e,t))return;i.uniform4uiv(this.addr,t),sn(e,t)}}function cy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Gu.compareFunction=e.isReversedDepthBuffer()?Uc:Nc,r=Gu):r=kp,e.setTexture2D(t||r,s)}function hy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Vp,s)}function uy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Wp,s)}function dy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Gp,s)}function fy(i){switch(i){case 5126:return Yv;case 35664:return Zv;case 35665:return Jv;case 35666:return Kv;case 35674:return jv;case 35675:return Qv;case 35676:return ty;case 5124:case 35670:return ey;case 35667:case 35671:return ny;case 35668:case 35672:return iy;case 35669:case 35673:return sy;case 5125:return ry;case 36294:return oy;case 36295:return ay;case 36296:return ly;case 35678:case 36198:case 36298:case 36306:case 35682:return cy;case 35679:case 36299:case 36307:return hy;case 35680:case 36300:case 36308:case 36293:return uy;case 36289:case 36303:case 36311:case 36292:return dy}}function py(i,t){i.uniform1fv(this.addr,t)}function my(i,t){let e=Yr(t,this.size,2);i.uniform2fv(this.addr,e)}function gy(i,t){let e=Yr(t,this.size,3);i.uniform3fv(this.addr,e)}function xy(i,t){let e=Yr(t,this.size,4);i.uniform4fv(this.addr,e)}function _y(i,t){let e=Yr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function vy(i,t){let e=Yr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function yy(i,t){let e=Yr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function by(i,t){i.uniform1iv(this.addr,t)}function My(i,t){i.uniform2iv(this.addr,t)}function Sy(i,t){i.uniform3iv(this.addr,t)}function wy(i,t){i.uniform4iv(this.addr,t)}function Ey(i,t){i.uniform1uiv(this.addr,t)}function Ty(i,t){i.uniform2uiv(this.addr,t)}function Ay(i,t){i.uniform3uiv(this.addr,t)}function Ry(i,t){i.uniform4uiv(this.addr,t)}function Cy(i,t,e){let n=this.cache,s=t.length,r=Gc(e,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Gu:o=kp;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function Iy(i,t,e){let n=this.cache,s=t.length,r=Gc(e,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Vp,r[o])}function Py(i,t,e){let n=this.cache,s=t.length,r=Gc(e,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Wp,r[o])}function Ly(i,t,e){let n=this.cache,s=t.length,r=Gc(e,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Gp,r[o])}function Dy(i){switch(i){case 5126:return py;case 35664:return my;case 35665:return gy;case 35666:return xy;case 35674:return _y;case 35675:return vy;case 35676:return yy;case 5124:case 35670:return by;case 35667:case 35671:return My;case 35668:case 35672:return Sy;case 35669:case 35673:return wy;case 5125:return Ey;case 36294:return Ty;case 36295:return Ay;case 36296:return Ry;case 35678:case 36198:case 36298:case 36306:case 35682:return Cy;case 35679:case 36299:case 36307:return Iy;case 35680:case 36300:case 36308:case 36293:return Py;case 36289:case 36303:case 36311:case 36292:return Ly}}var Vu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=fy(e.type)}},Wu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Dy(e.type)}},Xu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Hu=/(\w+)(\])?(\[|\.)?/g;function Ap(i,t){i.seq.push(t),i.map[t.id]=t}function Ny(i,t,e){let n=i.name,s=n.length;for(Hu.lastIndex=0;;){let r=Hu.exec(n),o=Hu.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Ap(e,c===void 0?new Vu(a,i,t):new Wu(a,i,t));break}else{let f=e.map[a];f===void 0&&(f=new Xu(a),Ap(e,f)),e=f}}}var qr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);Ny(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Rp(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Uy=37297,Fy=0;function Oy(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Cp=new ue;function By(i){ye._getMatrix(Cp,ye.workingColorSpace,i);let t=`mat3( ${Cp.elements.map(e=>e.toFixed(4))} )`;switch(ye.getTransfer(i)){case Mo:return[t,"LinearTransferOETF"];case Re:return[t,"sRGBTransferOETF"];default:return ne("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Ip(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Oy(i.getShaderSource(t),a)}else return r}function zy(i,t){let e=By(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}var Hy={[Ko]:"Linear",[jo]:"Reinhard",[Qo]:"Cineon",[Fi]:"ACESFilmic",[ea]:"AgX",[na]:"Neutral",[ta]:"Custom"};function ky(i,t){let e=Hy[t];return e===void 0?(ne("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Bc=new I;function Gy(){ye.getLuminanceCoefficients(Bc);let i=Bc.x.toFixed(4),t=Bc.y.toFixed(4),e=Bc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Vy(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(fa).join(`
`)}function Wy(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Xy(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function fa(i){return i!==""}function Pp(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Lp(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var qy=/^[ \t]*#include +<([\w\d./]+)>/gm;function qu(i){return i.replace(qy,Yy)}var $y=new Map;function Yy(i,t){let e=_e[t];if(e===void 0){let n=$y.get(t);if(n!==void 0)e=_e[n],ne('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">")}return qu(e)}var Zy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Dp(i){return i.replace(Zy,Jy)}function Jy(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Np(i){let t=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var Ky={[Hs]:"SHADOWMAP_TYPE_PCF",[Hr]:"SHADOWMAP_TYPE_VSM"};function jy(i){return Ky[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Qy={[cs]:"ENVMAP_TYPE_CUBE",[Gs]:"ENVMAP_TYPE_CUBE",[ia]:"ENVMAP_TYPE_CUBE_UV"};function tb(i){return i.envMap===!1?"ENVMAP_TYPE_CUBE":Qy[i.envMapMode]||"ENVMAP_TYPE_CUBE"}var eb={[Gs]:"ENVMAP_MODE_REFRACTION"};function nb(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":eb[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var ib={[yu]:"ENVMAP_BLENDING_MULTIPLY",[Zf]:"ENVMAP_BLENDING_MIX",[Jf]:"ENVMAP_BLENDING_ADD"};function sb(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":ib[i.combine]||"ENVMAP_BLENDING_NONE"}function rb(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function ob(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=jy(e),c=tb(e),h=nb(e),f=sb(e),u=rb(e),d=Vy(e),g=Wy(r),b=s.createProgram(),p,m,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(fa).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(fa).join(`
`),m.length>0&&(m+=`
`)):(p=[Np(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(fa).join(`
`),m=[Np(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ri?"#define TONE_MAPPING":"",e.toneMapping!==ri?_e.tonemapping_pars_fragment:"",e.toneMapping!==ri?ky("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",_e.colorspace_pars_fragment,zy("linearToOutputTexel",e.outputColorSpace),Gy(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(fa).join(`
`)),o=qu(o),o=Pp(o,e),o=Lp(o,e),a=qu(a),a=Pp(a,e),a=Lp(a,e),o=Dp(o),a=Dp(a),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,p=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",e.glslVersion===Cu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Cu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=M+p+o,v=M+m+a,w=Rp(s,s.VERTEX_SHADER,y),E=Rp(s,s.FRAGMENT_SHADER,v);s.attachShader(b,w),s.attachShader(b,E),e.index0AttributeName!==void 0?s.bindAttribLocation(b,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(b,0,"position"),s.linkProgram(b);function x(D){if(i.debug.checkShaderErrors){let N=s.getProgramInfoLog(b)||"",B=s.getShaderInfoLog(w)||"",P=s.getShaderInfoLog(E)||"",G=N.trim(),X=B.trim(),z=P.trim(),at=!0,q=!0;if(s.getProgramParameter(b,s.LINK_STATUS)===!1)if(at=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,b,w,E);else{let ct=Ip(s,w,"vertex"),ht=Ip(s,E,"fragment");ae("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(b,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+G+`
`+ct+`
`+ht)}else G!==""?ne("WebGLProgram: Program Info Log:",G):(X===""||z==="")&&(q=!1);q&&(D.diagnostics={runnable:at,programLog:G,vertexShader:{log:X,prefix:p},fragmentShader:{log:z,prefix:m}})}s.deleteShader(w),s.deleteShader(E),_=new qr(s,b),A=Xy(s,b)}let _;this.getUniforms=function(){return _===void 0&&x(this),_};let A;this.getAttributes=function(){return A===void 0&&x(this),A};let R=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(b,Uy)),R},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(b),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Fy++,this.cacheKey=t,this.usedTimes=1,this.program=b,this.vertexShader=w,this.fragmentShader=E,this}var ab=0,$u=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Yu(t),e.set(t,n)),n}},Yu=class{constructor(t){this.id=ab++,this.code=t,this.usedTimes=0}};function lb(i){return i===ds||i===ca||i===ha}function cb(i,t,e,n,s,r){let o=new Ir,a=new $u,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,u=n.precision,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(_){return l.add(_),_===0?"uv":`uv${_}`}function b(_,A,R,D,N,B){let P=D.fog,G=N.geometry,X=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?D.environment:null,z=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,at=t.get(_.envMap||X,z),q=at&&at.mapping===ia?at.image.height:null,ct=d[_.type];_.precision!==null&&(u=n.getMaxPrecision(_.precision),u!==_.precision&&ne("WebGLProgram.getParameters:",_.precision,"not supported, using",u,"instead."));let ht=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,Dt=ht!==void 0?ht.length:0,zt=0;G.morphAttributes.position!==void 0&&(zt=1),G.morphAttributes.normal!==void 0&&(zt=2),G.morphAttributes.color!==void 0&&(zt=3);let se,ce,le,nt;if(ct){let Ae=An[ct];se=Ae.vertexShader,ce=Ae.fragmentShader}else{se=_.vertexShader,ce=_.fragmentShader;let Ae=a.getVertexShaderStage(_),we=a.getFragmentShaderStage(_);a.update(_,Ae,we),le=Ae.id,nt=we.id}let dt=i.getRenderTarget(),Nt=i.state.buffers.depth.getReversed(),Vt=N.isInstancedMesh===!0,Ot=N.isBatchedMesh===!0,j=!!_.map,te=!!_.matcap,lt=!!at,gt=!!_.aoMap,vt=!!_.lightMap,Mt=!!_.bumpMap&&_.wireframe===!1,Pt=!!_.normalMap,Xt=!!_.displacementMap,Ut=!!_.emissiveMap,$t=!!_.metalnessMap,Gt=!!_.roughnessMap,U=_.anisotropy>0,he=_.clearcoat>0,Qt=_.dispersion>0,L=_.retroreflectivity>0,T=_.iridescence>0,V=_.sheen>0,Y=_.transmission>0,it=U&&!!_.anisotropyMap,Et=he&&!!_.clearcoatMap,At=he&&!!_.clearcoatNormalMap,ut=he&&!!_.clearcoatRoughnessMap,ft=T&&!!_.iridescenceMap,tt=T&&!!_.iridescenceThicknessMap,k=V&&!!_.sheenColorMap,Z=V&&!!_.sheenRoughnessMap,W=!!_.specularMap,J=!!_.specularColorMap,xt=!!_.specularIntensityMap,Lt=Y&&!!_.transmissionMap,O=Y&&!!_.thicknessMap,St=!!_.gradientMap,st=!!_.alphaMap,bt=_.alphaTest>0,Ct=!!_.alphaHash,_t=!!_.extensions,Yt=ri;_.toneMapped&&(dt===null||dt.isXRRenderTarget===!0)&&(Yt=i.toneMapping);let qt={shaderID:ct,shaderType:_.type,shaderName:_.name,vertexShader:se,fragmentShader:ce,defines:_.defines,customVertexShaderID:le,customFragmentShaderID:nt,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:u,batching:Ot,batchingColor:Ot&&N._colorsTexture!==null,instancing:Vt,instancingColor:Vt&&N.instanceColor!==null,instancingMorph:Vt&&N.morphTexture!==null,outputColorSpace:dt===null?i.outputColorSpace:dt.isXRRenderTarget===!0?dt.texture.colorSpace:ye.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:j,matcap:te,envMap:lt,envMapMode:lt&&at.mapping,envMapCubeUVHeight:q,aoMap:gt,lightMap:vt,bumpMap:Mt,normalMap:Pt,displacementMap:Xt,emissiveMap:Ut,normalMapObjectSpace:Pt&&_.normalMapType===Qf,normalMapTangentSpace:Pt&&_.normalMapType===Dc,packedNormalMap:Pt&&_.normalMapType===Dc&&lb(_.normalMap.format),metalnessMap:$t,roughnessMap:Gt,anisotropy:U,anisotropyMap:it,clearcoat:he,clearcoatMap:Et,clearcoatNormalMap:At,clearcoatRoughnessMap:ut,dispersion:Qt,retroreflection:L,iridescence:T,iridescenceMap:ft,iridescenceThicknessMap:tt,sheen:V,sheenColorMap:k,sheenRoughnessMap:Z,specularMap:W,specularColorMap:J,specularIntensityMap:xt,transmission:Y,transmissionMap:Lt,thicknessMap:O,gradientMap:St,opaque:_.transparent===!1&&_.blending===kr&&_.alphaToCoverage===!1,alphaMap:st,alphaTest:bt,alphaHash:Ct,combine:_.combine,mapUv:j&&g(_.map.channel),aoMapUv:gt&&g(_.aoMap.channel),lightMapUv:vt&&g(_.lightMap.channel),bumpMapUv:Mt&&g(_.bumpMap.channel),normalMapUv:Pt&&g(_.normalMap.channel),displacementMapUv:Xt&&g(_.displacementMap.channel),emissiveMapUv:Ut&&g(_.emissiveMap.channel),metalnessMapUv:$t&&g(_.metalnessMap.channel),roughnessMapUv:Gt&&g(_.roughnessMap.channel),anisotropyMapUv:it&&g(_.anisotropyMap.channel),clearcoatMapUv:Et&&g(_.clearcoatMap.channel),clearcoatNormalMapUv:At&&g(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ut&&g(_.clearcoatRoughnessMap.channel),iridescenceMapUv:ft&&g(_.iridescenceMap.channel),iridescenceThicknessMapUv:tt&&g(_.iridescenceThicknessMap.channel),sheenColorMapUv:k&&g(_.sheenColorMap.channel),sheenRoughnessMapUv:Z&&g(_.sheenRoughnessMap.channel),specularMapUv:W&&g(_.specularMap.channel),specularColorMapUv:J&&g(_.specularColorMap.channel),specularIntensityMapUv:xt&&g(_.specularIntensityMap.channel),transmissionMapUv:Lt&&g(_.transmissionMap.channel),thicknessMapUv:O&&g(_.thicknessMap.channel),alphaMapUv:st&&g(_.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(Pt||U),vertexNormals:!!G.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!G.attributes.uv&&(j||st),fog:!!P,useFog:_.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||G.attributes.normal===void 0&&Pt===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:Nt,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:G.attributes.position!==void 0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:Dt,morphTextureStride:zt,numSunLights:A.sun.length,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numSunLightShadows:A.sunShadowMap.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numLightProbeGrids:B.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:Yt,decodeVideoTexture:j&&_.map.isVideoTexture===!0&&ye.getTransfer(_.map.colorSpace)===Re,decodeVideoTextureEmissive:Ut&&_.emissiveMap.isVideoTexture===!0&&ye.getTransfer(_.emissiveMap.colorSpace)===Re,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===xn,flipSided:_.side===Tn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:_t&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(_t&&_.extensions.multiDraw===!0||Ot)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return qt.vertexUv1s=l.has(1),qt.vertexUv2s=l.has(2),qt.vertexUv3s=l.has(3),l.clear(),qt}function p(_){let A=[];if(_.shaderID?A.push(_.shaderID):(A.push(_.customVertexShaderID),A.push(_.customFragmentShaderID)),_.defines!==void 0)for(let R in _.defines)A.push(R),A.push(_.defines[R]);return _.isRawShaderMaterial===!1&&(m(A,_),M(A,_),A.push(i.outputColorSpace)),A.push(_.customProgramCacheKey),A.join()}function m(_,A){_.push(A.precision),_.push(A.outputColorSpace),_.push(A.envMapMode),_.push(A.envMapCubeUVHeight),_.push(A.mapUv),_.push(A.alphaMapUv),_.push(A.lightMapUv),_.push(A.aoMapUv),_.push(A.bumpMapUv),_.push(A.normalMapUv),_.push(A.displacementMapUv),_.push(A.emissiveMapUv),_.push(A.metalnessMapUv),_.push(A.roughnessMapUv),_.push(A.anisotropyMapUv),_.push(A.clearcoatMapUv),_.push(A.clearcoatNormalMapUv),_.push(A.clearcoatRoughnessMapUv),_.push(A.iridescenceMapUv),_.push(A.iridescenceThicknessMapUv),_.push(A.sheenColorMapUv),_.push(A.sheenRoughnessMapUv),_.push(A.specularMapUv),_.push(A.specularColorMapUv),_.push(A.specularIntensityMapUv),_.push(A.transmissionMapUv),_.push(A.thicknessMapUv),_.push(A.combine),_.push(A.fogExp2),_.push(A.sizeAttenuation),_.push(A.morphTargetsCount),_.push(A.morphAttributeCount),_.push(A.numSunLights),_.push(A.numDirLights),_.push(A.numPointLights),_.push(A.numSpotLights),_.push(A.numSpotLightMaps),_.push(A.numHemiLights),_.push(A.numRectAreaLights),_.push(A.numSunLightShadows),_.push(A.numDirLightShadows),_.push(A.numPointLightShadows),_.push(A.numSpotLightShadows),_.push(A.numSpotLightShadowsWithMaps),_.push(A.numLightProbes),_.push(A.shadowMapType),_.push(A.toneMapping),_.push(A.numClippingPlanes),_.push(A.numClipIntersection),_.push(A.depthPacking)}function M(_,A){o.disableAll(),A.instancing&&o.enable(0),A.instancingColor&&o.enable(1),A.instancingMorph&&o.enable(2),A.matcap&&o.enable(3),A.envMap&&o.enable(4),A.normalMapObjectSpace&&o.enable(5),A.normalMapTangentSpace&&o.enable(6),A.clearcoat&&o.enable(7),A.iridescence&&o.enable(8),A.alphaTest&&o.enable(9),A.vertexColors&&o.enable(10),A.vertexAlphas&&o.enable(11),A.vertexUv1s&&o.enable(12),A.vertexUv2s&&o.enable(13),A.vertexUv3s&&o.enable(14),A.vertexTangents&&o.enable(15),A.anisotropy&&o.enable(16),A.alphaHash&&o.enable(17),A.batching&&o.enable(18),A.dispersion&&o.enable(19),A.retroreflection&&o.enable(24),A.batchingColor&&o.enable(20),A.gradientMap&&o.enable(21),A.packedNormalMap&&o.enable(22),A.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),A.fog&&o.enable(0),A.useFog&&o.enable(1),A.flatShading&&o.enable(2),A.logarithmicDepthBuffer&&o.enable(3),A.reversedDepthBuffer&&o.enable(4),A.skinning&&o.enable(5),A.morphTargets&&o.enable(6),A.morphNormals&&o.enable(7),A.morphColors&&o.enable(8),A.premultipliedAlpha&&o.enable(9),A.shadowMapEnabled&&o.enable(10),A.doubleSided&&o.enable(11),A.flipSided&&o.enable(12),A.useDepthPacking&&o.enable(13),A.dithering&&o.enable(14),A.transmission&&o.enable(15),A.sheen&&o.enable(16),A.opaque&&o.enable(17),A.pointsUvs&&o.enable(18),A.decodeVideoTexture&&o.enable(19),A.decodeVideoTextureEmissive&&o.enable(20),A.alphaToCoverage&&o.enable(21),A.numLightProbeGrids>0&&o.enable(22),A.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function y(_){let A=d[_.type],R;if(A){let D=An[A];R=Kn.clone(D.uniforms)}else R=_.uniforms;return R}function v(_,A){let R=h.get(A);return R!==void 0?++R.usedTimes:(R=new ob(i,A,_,s),c.push(R),h.set(A,R)),R}function w(_){if(--_.usedTimes===0){let A=c.indexOf(_);c[A]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function E(_){a.remove(_)}function x(){a.dispose()}return{getParameters:b,getProgramCacheKey:p,getUniforms:y,acquireProgram:v,releaseProgram:w,releaseShaderCache:E,programs:c,dispose:x}}function hb(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function ub(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Up(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Fp(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function a(u,d,g,b,p,m){let M=i[t];return M===void 0?(M={id:u.id,object:u,geometry:d,material:g,materialVariant:o(u),groupOrder:b,renderOrder:u.renderOrder,z:p,group:m},i[t]=M):(M.id=u.id,M.object=u,M.geometry=d,M.material=g,M.materialVariant=o(u),M.groupOrder=b,M.renderOrder=u.renderOrder,M.z=p,M.group=m),t++,M}function l(u,d,g,b,p,m,M){M.reversedDepth===!0&&(p=-p);let y=a(u,d,g,b,p,m);g.transmission>0?n.push(y):g.transparent===!0?s.push(y):e.push(y)}function c(u,d,g,b,p,m){let M=a(u,d,g,b,p,m);g.transmission>0?n.unshift(M):g.transparent===!0?s.unshift(M):e.unshift(M)}function h(u,d){e.length>1&&e.sort(u||ub),n.length>1&&n.sort(d||Up),s.length>1&&s.sort(d||Up)}function f(){for(let u=t,d=i.length;u<d;u++){let g=i[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function db(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Fp,i.set(n,[o])):s>=r.length?(o=new Fp,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function fb(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new I,color:new It};break;case"SpotLight":e={position:new I,direction:new I,color:new It,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new I,color:new It,distance:0,decay:0};break;case"HemisphereLight":e={direction:new I,skyColor:new It,groundColor:new It};break;case"RectAreaLight":e={color:new It,position:new I,halfWidth:new I,halfHeight:new I};break}return i[t.id]=e,e}}}function pb(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var mb=0;function gb(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function xb(i){let t=new fb,e=pb(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new I);let s=new I,r=new ve,o=new ve;function a(c){let h=0,f=0,u=0;for(let N=0;N<9;N++)n.probe[N].set(0,0,0);let d=0,g=0,b=0,p=0,m=0,M=0,y=0,v=0,w=0,E=0,x=0,_=0,A=0,R=0;c.sort(gb);for(let N=0,B=c.length;N<B;N++){let P=c[N],G=P.color,X=P.intensity,z=P.distance,at=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===ds?at=P.shadow.map.texture:at=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=G.r*X,f+=G.g*X,u+=G.b*X;else if(P.isLightProbe){for(let q=0;q<9;q++)n.probe[q].addScaledVector(P.sh.coefficients[q],X);R++}else if(P.isSunLight){let q=t.get(P);if(q.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let ct=P.shadow,ht=e.get(P);ht.shadowIntensity=ct.intensity,ht.shadowBias=ct.bias,ht.shadowNormalBias=ct.normalBias,ht.shadowRadius=ct.radius,ht.shadowMapSize.copy(ct.mapSize).multiply(ct.getFrameExtents()),n.sunShadow[g]=ht,n.sunShadowMap[g]=at;let Dt=ct.getViewportCount();for(let zt=0;zt<Dt;zt++)n.sunShadowMatrix[b+zt]=ct.getMatrix(zt),n.sunShadowCascade[b+zt]=ct._cascadeData[zt];b+=Dt,g++}n.sun[d]=q,d++}else if(P.isDirectionalLight){let q=t.get(P);if(q.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let ct=P.shadow,ht=e.get(P);ht.shadowIntensity=ct.intensity,ht.shadowBias=ct.bias,ht.shadowNormalBias=ct.normalBias,ht.shadowRadius=ct.radius,ht.shadowMapSize=ct.mapSize,n.directionalShadow[p]=ht,n.directionalShadowMap[p]=at,n.directionalShadowMatrix[p]=P.shadow.matrix,w++}n.directional[p]=q,p++}else if(P.isSpotLight){let q=t.get(P);q.position.setFromMatrixPosition(P.matrixWorld),q.color.copy(G).multiplyScalar(X),q.distance=z,q.coneCos=Math.cos(P.angle),q.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),q.decay=P.decay,n.spot[M]=q;let ct=P.shadow;if(P.map&&(n.spotLightMap[_]=P.map,_++,ct.updateMatrices(P),P.castShadow&&A++),n.spotLightMatrix[M]=ct.matrix,P.castShadow){let ht=e.get(P);ht.shadowIntensity=ct.intensity,ht.shadowBias=ct.bias,ht.shadowNormalBias=ct.normalBias,ht.shadowRadius=ct.radius,ht.shadowMapSize=ct.mapSize,n.spotShadow[M]=ht,n.spotShadowMap[M]=at,x++}M++}else if(P.isRectAreaLight){let q=t.get(P);q.color.copy(G).multiplyScalar(X),q.halfWidth.set(P.width*.5,0,0),q.halfHeight.set(0,P.height*.5,0),n.rectArea[y]=q,y++}else if(P.isPointLight){let q=t.get(P);if(q.color.copy(P.color).multiplyScalar(P.intensity),q.distance=P.distance,q.decay=P.decay,P.castShadow){let ct=P.shadow,ht=e.get(P);ht.shadowIntensity=ct.intensity,ht.shadowBias=ct.bias,ht.shadowNormalBias=ct.normalBias,ht.shadowRadius=ct.radius,ht.shadowMapSize=ct.mapSize,ht.shadowCameraNear=ct.camera.near,ht.shadowCameraFar=ct.camera.far,n.pointShadow[m]=ht,n.pointShadowMap[m]=at,n.pointShadowMatrix[m]=P.shadow.matrix,E++}n.point[m]=q,m++}else if(P.isHemisphereLight){let q=t.get(P);q.skyColor.copy(P.color).multiplyScalar(X),q.groundColor.copy(P.groundColor).multiplyScalar(X),n.hemi[v]=q,v++}}y>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Bt.LTC_FLOAT_1,n.rectAreaLTC2=Bt.LTC_FLOAT_2):(n.rectAreaLTC1=Bt.LTC_HALF_1,n.rectAreaLTC2=Bt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let D=n.hash;(D.sunLength!==d||D.directionalLength!==p||D.pointLength!==m||D.spotLength!==M||D.rectAreaLength!==y||D.hemiLength!==v||D.numSunShadows!==g||D.numDirectionalShadows!==w||D.numPointShadows!==E||D.numSpotShadows!==x||D.numSpotMaps!==_||D.numLightProbes!==R)&&(n.sun.length=d,n.directional.length=p,n.spot.length=M,n.rectArea.length=y,n.point.length=m,n.hemi.length=v,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=b,n.sunShadowCascade.length=b,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+_-A,n.spotLightMap.length=_,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=R,D.sunLength=d,D.directionalLength=p,D.pointLength=m,D.spotLength=M,D.rectAreaLength=y,D.hemiLength=v,D.numSunShadows=g,D.numDirectionalShadows=w,D.numPointShadows=E,D.numSpotShadows=x,D.numSpotMaps=_,D.numLightProbes=R,n.version=mb++)}function l(c,h){let f=0,u=0,d=0,g=0,b=0,p=0,m=h.matrixWorldInverse;for(let M=0,y=c.length;M<y;M++){let v=c[M];if(v.isSunLight){let w=n.sun[f];w.direction.setFromMatrixPosition(v.matrixWorld),w.direction.transformDirection(m),f++}else if(v.isDirectionalLight){let w=n.directional[u];w.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(m),u++}else if(v.isSpotLight){let w=n.spot[g];w.position.setFromMatrixPosition(v.matrixWorld),w.position.applyMatrix4(m),w.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(m),g++}else if(v.isRectAreaLight){let w=n.rectArea[b];w.position.setFromMatrixPosition(v.matrixWorld),w.position.applyMatrix4(m),o.identity(),r.copy(v.matrixWorld),r.premultiply(m),o.extractRotation(r),w.halfWidth.set(v.width*.5,0,0),w.halfHeight.set(0,v.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),b++}else if(v.isPointLight){let w=n.point[d];w.position.setFromMatrixPosition(v.matrixWorld),w.position.applyMatrix4(m),d++}else if(v.isHemisphereLight){let w=n.hemi[p];w.direction.setFromMatrixPosition(v.matrixWorld),w.direction.transformDirection(m),p++}}}return{setup:a,setupView:l,state:n}}function Op(i){let t=new xb(i),e=[],n=[],s=[];function r(u){f.camera=u,e.length=0,n.length=0,s.length=0}function o(u){e.push(u)}function a(u){n.push(u)}function l(u){s.push(u)}function c(){t.setup(e)}function h(u){t.setupView(e,u)}let f={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:f,setupLights:c,setupLightsView:h,pushLight:o,pushShadow:a,pushLightProbeGrid:l}}function _b(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Op(i),t.set(s,[a])):r>=o.length?(a=new Op(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var vb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,yb=`uniform sampler2D shadow_pass;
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
}`,bb=[new I(1,0,0),new I(-1,0,0),new I(0,1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1)],Mb=[new I(0,-1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1),new I(0,-1,0),new I(0,-1,0)],Bp=new ve,da=new I,ku=new I;function Sb(i,t,e){let n=new Dr,s=new yt,r=new yt,o=new Te,a=new Ll,l=new Dl,c={},h=e.maxTextureSize,f={[xi]:Tn,[Tn]:xi,[xn]:xn},u=new Ne({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new yt},radius:{value:4}},vertexShader:vb,fragmentShader:yb}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let g=new pe;g.setAttribute("position",new Ie(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new mt(g,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Hs;let m=this.type;this.render=function(E,x,_){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||E.length===0)return;this.type===ql&&(ne("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Hs);let A=i.getRenderTarget(),R=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),N=i.state;N.setBlending(Yn),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let B=m!==this.type;B&&x.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(G=>G.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,G=E.length;P<G;P++){let X=E[P],z=X.shadow;if(z===void 0){ne("WebGLShadowMap:",X,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let at=z.getFrameExtents();s.multiply(at),r.copy(z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/at.x),s.x=r.x*at.x,z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/at.y),s.y=r.y*at.y,z.mapSize.y=r.y));let q=i.state.buffers.depth.getReversed();if(z.camera._reversedDepth=q,z.map===null||B===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===Hr){if(X.isPointLight){ne("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new Ve(s.x,s.y,{format:ds,type:Qe,minFilter:cn,magFilter:cn,generateMipmaps:!1}),z.map.texture.name=X.name+".shadowMap",z.map.depthTexture=new ts(s.x,s.y,Zn),z.map.depthTexture.name=X.name+".shadowMapDepth",z.map.depthTexture.format=fi,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=ln,z.map.depthTexture.magFilter=ln}else X.isPointLight?(z.map=new Hc(s.x),z.map.depthTexture=new El(s.x,oi)):(z.map=new Ve(s.x,s.y),z.map.depthTexture=new ts(s.x,s.y,oi)),z.map.depthTexture.name=X.name+".shadowMap",z.map.depthTexture.format=fi,this.type===Hs?(z.map.depthTexture.compareFunction=q?Uc:Nc,z.map.depthTexture.minFilter=cn,z.map.depthTexture.magFilter=cn):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=ln,z.map.depthTexture.magFilter=ln);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==s.x||z.map.height!==s.y)&&z.map.setSize(s.x,s.y);let ct=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();X.isPointLight!==!0&&z.updateMatrices(X,_);for(let ht=0;ht<ct;ht++){let Dt=z.getCamera(ht);if(X.isPointLight){let zt=z.camera,se=z.matrix,ce=X.distance||zt.far;ce!==zt.far&&(zt.far=ce,zt.updateProjectionMatrix()),da.setFromMatrixPosition(X.matrixWorld),zt.position.copy(da),ku.copy(zt.position),ku.add(bb[ht]),zt.up.copy(Mb[ht]),zt.lookAt(ku),zt.updateMatrixWorld(),se.makeTranslation(-da.x,-da.y,-da.z),Bp.multiplyMatrices(zt.projectionMatrix,zt.matrixWorldInverse),z._frustum.setFromProjectionMatrix(Bp,zt.coordinateSystem,zt.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)i.setRenderTarget(z.map,ht),i.clear();else{ht===0&&(i.setRenderTarget(z.map),i.clear());let zt=z.getViewport(ht);o.set(r.x*zt.x,r.y*zt.y,r.x*zt.z,r.y*zt.w),N.viewport(o)}n=z.getFrustum(ht),v(x,_,Dt,X,this.type)}z.isPointLightShadow!==!0&&this.type===Hr&&M(z,_),z.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(A,R,D)};function M(E,x){let _=t.update(b);u.defines.VSM_SAMPLES!==E.blurSamples&&(u.defines.VSM_SAMPLES=E.blurSamples,d.defines.VSM_SAMPLES=E.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),E.mapPass===null?E.mapPass=new Ve(s.x,s.y,{format:ds,type:Qe}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),u.uniforms.shadow_pass.value=E.map.depthTexture,u.uniforms.resolution.value.set(E.map.width,E.map.height),u.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(x,null,_,u,b,null),d.uniforms.shadow_pass.value=E.mapPass.texture,d.uniforms.resolution.value.set(E.map.width,E.map.height),d.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(x,null,_,d,b,null)}function y(E,x,_,A){let R=null,D=_.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(D!==void 0)R=D;else if(R=_.isPointLight===!0?l:a,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let N=R.uuid,B=x.uuid,P=c[N];P===void 0&&(P={},c[N]=P);let G=P[B];G===void 0&&(G=R.clone(),P[B]=G,x.addEventListener("dispose",w)),R=G}if(R.visible=x.visible,R.wireframe=x.wireframe,A===Hr?R.side=x.shadowSide!==null?x.shadowSide:x.side:R.side=x.shadowSide!==null?x.shadowSide:f[x.side],R.alphaMap=x.alphaMap,R.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,R.map=x.map,R.clipShadows=x.clipShadows,R.clippingPlanes=x.clippingPlanes,R.clipIntersection=x.clipIntersection,R.displacementMap=x.displacementMap,R.displacementScale=x.displacementScale,R.displacementBias=x.displacementBias,R.wireframeLinewidth=x.wireframeLinewidth,R.linewidth=x.linewidth,_.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let N=i.properties.get(R);N.light=_}return R}function v(E,x,_,A,R){if(E.visible===!1)return;if(E.layers.test(x.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&R===Hr)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,E.matrixWorld);let B=t.update(E),P=E.material;if(Array.isArray(P)){let G=B.groups;for(let X=0,z=G.length;X<z;X++){let at=G[X],q=P[at.materialIndex];if(q&&q.visible){let ct=y(E,q,A,R);E.onBeforeShadow(i,E,x,_,B,ct,at),i.renderBufferDirect(_,null,B,ct,E,at),E.onAfterShadow(i,E,x,_,B,ct,at)}}}else if(P.visible){let G=y(E,P,A,R);E.onBeforeShadow(i,E,x,_,B,G,null),i.renderBufferDirect(_,null,B,G,E,null),E.onAfterShadow(i,E,x,_,B,G,null)}}let N=E.children;for(let B=0,P=N.length;B<P;B++)v(N[B],x,_,A,R)}function w(E){E.target.removeEventListener("dispose",w);for(let _ in c){let A=c[_],R=E.target.uuid;R in A&&(A[R].dispose(),delete A[R])}}}function wb(i,t){function e(){let O=!1,St=new Te,st=null,bt=new Te(0,0,0,0);return{setMask:function(Ct){st!==Ct&&!O&&(i.colorMask(Ct,Ct,Ct,Ct),st=Ct)},setLocked:function(Ct){O=Ct},setClear:function(Ct,_t,Yt,qt,Ae){Ae===!0&&(Ct*=qt,_t*=qt,Yt*=qt),St.set(Ct,_t,Yt,qt),bt.equals(St)===!1&&(i.clearColor(Ct,_t,Yt,qt),bt.copy(St))},reset:function(){O=!1,st=null,bt.set(-1,0,0,0)}}}function n(){let O=!1,St=!1,st=null,bt=null,Ct=null;return{setReversed:function(_t){if(St!==_t){let Yt=t.get("EXT_clip_control");_t?Yt.clipControlEXT(Yt.LOWER_LEFT_EXT,Yt.ZERO_TO_ONE_EXT):Yt.clipControlEXT(Yt.LOWER_LEFT_EXT,Yt.NEGATIVE_ONE_TO_ONE_EXT),St=_t;let qt=Ct;Ct=null,this.setClear(qt)}},getReversed:function(){return St},setTest:function(_t){_t?dt(i.DEPTH_TEST):Nt(i.DEPTH_TEST)},setMask:function(_t){st!==_t&&!O&&(i.depthMask(_t),st=_t)},setFunc:function(_t){if(St&&(_t=hp[_t]),bt!==_t){switch(_t){case ul:i.depthFunc(i.NEVER);break;case dl:i.depthFunc(i.ALWAYS);break;case fl:i.depthFunc(i.LESS);break;case Tr:i.depthFunc(i.LEQUAL);break;case pl:i.depthFunc(i.EQUAL);break;case ml:i.depthFunc(i.GEQUAL);break;case gl:i.depthFunc(i.GREATER);break;case xl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}bt=_t}},setLocked:function(_t){O=_t},setClear:function(_t){Ct!==_t&&(Ct=_t,St&&(_t=1-_t),i.clearDepth(_t))},reset:function(){O=!1,st=null,bt=null,Ct=null,St=!1}}}function s(){let O=!1,St=null,st=null,bt=null,Ct=null,_t=null,Yt=null,qt=null,Ae=null;return{setTest:function(we){O||(we?dt(i.STENCIL_TEST):Nt(i.STENCIL_TEST))},setMask:function(we){St!==we&&!O&&(i.stencilMask(we),St=we)},setFunc:function(we,yn,Pn){(st!==we||bt!==yn||Ct!==Pn)&&(i.stencilFunc(we,yn,Pn),st=we,bt=yn,Ct=Pn)},setOp:function(we,yn,Pn){(_t!==we||Yt!==yn||qt!==Pn)&&(i.stencilOp(we,yn,Pn),_t=we,Yt=yn,qt=Pn)},setLocked:function(we){O=we},setClear:function(we){Ae!==we&&(i.clearStencil(we),Ae=we)},reset:function(){O=!1,St=null,st=null,bt=null,Ct=null,_t=null,Yt=null,qt=null,Ae=null}}}let r=new e,o=new n,a=new s,l=new WeakMap,c=new WeakMap,h={},f={},u={},d=new WeakMap,g=[],b=null,p=!1,m=null,M=null,y=null,v=null,w=null,E=null,x=null,_=new It(0,0,0),A=0,R=!1,D=null,N=null,B=null,P=null,G=null,X=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,at=0,q=i.getParameter(i.VERSION);q.indexOf("WebGL")!==-1?(at=parseFloat(/^WebGL (\d)/.exec(q)[1]),z=at>=1):q.indexOf("OpenGL ES")!==-1&&(at=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),z=at>=2);let ct=null,ht={},Dt=i.getParameter(i.SCISSOR_BOX),zt=i.getParameter(i.VIEWPORT),se=new Te().fromArray(Dt),ce=new Te().fromArray(zt);function le(O,St,st,bt){let Ct=new Uint8Array(4),_t=i.createTexture();i.bindTexture(O,_t),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Yt=0;Yt<st;Yt++)O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?i.texImage3D(St,0,i.RGBA,1,1,bt,0,i.RGBA,i.UNSIGNED_BYTE,Ct):i.texImage2D(St+Yt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ct);return _t}let nt={};nt[i.TEXTURE_2D]=le(i.TEXTURE_2D,i.TEXTURE_2D,1),nt[i.TEXTURE_CUBE_MAP]=le(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),nt[i.TEXTURE_2D_ARRAY]=le(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),nt[i.TEXTURE_3D]=le(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),dt(i.DEPTH_TEST),o.setFunc(Tr),Mt(!1),Pt(mu),dt(i.CULL_FACE),gt(Yn);function dt(O){h[O]!==!0&&(i.enable(O),h[O]=!0)}function Nt(O){h[O]!==!1&&(i.disable(O),h[O]=!1)}function Vt(O,St){return u[O]!==St?(i.bindFramebuffer(O,St),u[O]=St,O===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=St),O===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=St),!0):!1}function Ot(O,St){let st=g,bt=!1;if(O){st=d.get(St),st===void 0&&(st=[],d.set(St,st));let Ct=O.textures;if(st.length!==Ct.length||st[0]!==i.COLOR_ATTACHMENT0){for(let _t=0,Yt=Ct.length;_t<Yt;_t++)st[_t]=i.COLOR_ATTACHMENT0+_t;st.length=Ct.length,bt=!0}}else st[0]!==i.BACK&&(st[0]=i.BACK,bt=!0);bt&&i.drawBuffers(st)}function j(O){return b!==O?(i.useProgram(O),b=O,!0):!1}let te={[ks]:i.FUNC_ADD,[Lf]:i.FUNC_SUBTRACT,[Df]:i.FUNC_REVERSE_SUBTRACT};te[Nf]=i.MIN,te[Uf]=i.MAX;let lt={[Ff]:i.ZERO,[Of]:i.ONE,[Bf]:i.SRC_COLOR,[_u]:i.SRC_ALPHA,[Wf]:i.SRC_ALPHA_SATURATE,[Gf]:i.DST_COLOR,[Hf]:i.DST_ALPHA,[zf]:i.ONE_MINUS_SRC_COLOR,[vu]:i.ONE_MINUS_SRC_ALPHA,[Vf]:i.ONE_MINUS_DST_COLOR,[kf]:i.ONE_MINUS_DST_ALPHA,[Xf]:i.CONSTANT_COLOR,[qf]:i.ONE_MINUS_CONSTANT_COLOR,[$f]:i.CONSTANT_ALPHA,[Yf]:i.ONE_MINUS_CONSTANT_ALPHA};function gt(O,St,st,bt,Ct,_t,Yt,qt,Ae,we){if(O===Yn){p===!0&&(Nt(i.BLEND),p=!1);return}if(p===!1&&(dt(i.BLEND),p=!0),O!==Pf){if(O!==m||we!==R){if((M!==ks||w!==ks)&&(i.blendEquation(i.FUNC_ADD),M=ks,w=ks),we)switch(O){case kr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case zn:i.blendFunc(i.ONE,i.ONE);break;case gu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case xu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ae("WebGLState: Invalid blending: ",O);break}else switch(O){case kr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case zn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case gu:ae("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case xu:ae("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ae("WebGLState: Invalid blending: ",O);break}y=null,v=null,E=null,x=null,_.set(0,0,0),A=0,m=O,R=we}return}Ct=Ct||St,_t=_t||st,Yt=Yt||bt,(St!==M||Ct!==w)&&(i.blendEquationSeparate(te[St],te[Ct]),M=St,w=Ct),(st!==y||bt!==v||_t!==E||Yt!==x)&&(i.blendFuncSeparate(lt[st],lt[bt],lt[_t],lt[Yt]),y=st,v=bt,E=_t,x=Yt),(qt.equals(_)===!1||Ae!==A)&&(i.blendColor(qt.r,qt.g,qt.b,Ae),_.copy(qt),A=Ae),m=O,R=!1}function vt(O,St){O.side===xn?Nt(i.CULL_FACE):dt(i.CULL_FACE);let st=O.side===Tn;St&&(st=!st),Mt(st),O.blending===kr&&O.transparent===!1?gt(Yn):gt(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),r.setMask(O.colorWrite);let bt=O.stencilWrite;a.setTest(bt),bt&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),Ut(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?dt(i.SAMPLE_ALPHA_TO_COVERAGE):Nt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Mt(O){D!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),D=O)}function Pt(O){O!==Cf?(dt(i.CULL_FACE),O!==N&&(O===mu?i.cullFace(i.BACK):O===If?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Nt(i.CULL_FACE),N=O}function Xt(O){O!==B&&(z&&i.lineWidth(O),B=O)}function Ut(O,St,st){O?(dt(i.POLYGON_OFFSET_FILL),(P!==St||G!==st)&&(P=St,G=st,o.getReversed()&&(St=-St),i.polygonOffset(St,st))):Nt(i.POLYGON_OFFSET_FILL)}function $t(O){O?dt(i.SCISSOR_TEST):Nt(i.SCISSOR_TEST)}function Gt(O){O===void 0&&(O=i.TEXTURE0+X-1),ct!==O&&(i.activeTexture(O),ct=O)}function U(O,St,st){st===void 0&&(ct===null?st=i.TEXTURE0+X-1:st=ct);let bt=ht[st];bt===void 0&&(bt={type:void 0,texture:void 0},ht[st]=bt),(bt.type!==O||bt.texture!==St)&&(ct!==st&&(i.activeTexture(st),ct=st),i.bindTexture(O,St||nt[O]),bt.type=O,bt.texture=St)}function he(){let O=ht[ct];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function Qt(){try{i.compressedTexImage2D(...arguments)}catch(O){ae("WebGLState:",O)}}function L(){try{i.compressedTexImage3D(...arguments)}catch(O){ae("WebGLState:",O)}}function T(){try{i.texSubImage2D(...arguments)}catch(O){ae("WebGLState:",O)}}function V(){try{i.texSubImage3D(...arguments)}catch(O){ae("WebGLState:",O)}}function Y(){try{i.compressedTexSubImage2D(...arguments)}catch(O){ae("WebGLState:",O)}}function it(){try{i.compressedTexSubImage3D(...arguments)}catch(O){ae("WebGLState:",O)}}function Et(){try{i.texStorage2D(...arguments)}catch(O){ae("WebGLState:",O)}}function At(){try{i.texStorage3D(...arguments)}catch(O){ae("WebGLState:",O)}}function ut(){try{i.texImage2D(...arguments)}catch(O){ae("WebGLState:",O)}}function ft(){try{i.texImage3D(...arguments)}catch(O){ae("WebGLState:",O)}}function tt(O){return f[O]!==void 0?f[O]:i.getParameter(O)}function k(O,St){f[O]!==St&&(i.pixelStorei(O,St),f[O]=St)}function Z(O){se.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),se.copy(O))}function W(O){ce.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),ce.copy(O))}function J(O,St){let st=c.get(St);st===void 0&&(st=new WeakMap,c.set(St,st));let bt=st.get(O);bt===void 0&&(bt=i.getUniformBlockIndex(St,O.name),st.set(O,bt))}function xt(O,St){let bt=c.get(St).get(O);l.get(St)!==bt&&(i.uniformBlockBinding(St,bt,O.__bindingPointIndex),l.set(St,bt))}function Lt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},ct=null,ht={},u={},d=new WeakMap,g=[],b=null,p=!1,m=null,M=null,y=null,v=null,w=null,E=null,x=null,_=new It(0,0,0),A=0,R=!1,D=null,N=null,B=null,P=null,G=null,se.set(0,0,i.canvas.width,i.canvas.height),ce.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:dt,disable:Nt,bindFramebuffer:Vt,drawBuffers:Ot,useProgram:j,setBlending:gt,setMaterial:vt,setFlipSided:Mt,setCullFace:Pt,setLineWidth:Xt,setPolygonOffset:Ut,setScissorTest:$t,activeTexture:Gt,bindTexture:U,unbindTexture:he,compressedTexImage2D:Qt,compressedTexImage3D:L,texImage2D:ut,texImage3D:ft,pixelStorei:k,getParameter:tt,updateUBOMapping:J,uniformBlockBinding:xt,texStorage2D:Et,texStorage3D:At,texSubImage2D:T,texSubImage3D:V,compressedTexSubImage2D:Y,compressedTexSubImage3D:it,scissor:Z,viewport:W,reset:Lt}}function Eb(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new yt,h=new WeakMap,f=new Set,u,d=new WeakMap,g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function b(L,T){return g?new OffscreenCanvas(L,T):So("canvas")}function p(L,T,V){let Y=1,it=Qt(L);if((it.width>V||it.height>V)&&(Y=V/Math.max(it.width,it.height)),Y<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let Et=Math.floor(Y*it.width),At=Math.floor(Y*it.height);u===void 0&&(u=b(Et,At));let ut=T?b(Et,At):u;return ut.width=Et,ut.height=At,ut.getContext("2d").drawImage(L,0,0,Et,At),ne("WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+Et+"x"+At+")."),ut}else return"data"in L&&ne("WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+")."),L;return L}function m(L){return L.generateMipmaps}function M(L){i.generateMipmap(L)}function y(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(L,T,V,Y,it,Et=!1){if(L!==null){if(i[L]!==void 0)return i[L];ne("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let At;Y&&(At=t.get("EXT_texture_norm16"),At||ne("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ut=T;if(T===i.RED&&(V===i.FLOAT&&(ut=i.R32F),V===i.HALF_FLOAT&&(ut=i.R16F),V===i.UNSIGNED_BYTE&&(ut=i.R8),V===i.UNSIGNED_SHORT&&At&&(ut=At.R16_EXT),V===i.SHORT&&At&&(ut=At.R16_SNORM_EXT)),T===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(ut=i.R8UI),V===i.UNSIGNED_SHORT&&(ut=i.R16UI),V===i.UNSIGNED_INT&&(ut=i.R32UI),V===i.BYTE&&(ut=i.R8I),V===i.SHORT&&(ut=i.R16I),V===i.INT&&(ut=i.R32I)),T===i.RG&&(V===i.FLOAT&&(ut=i.RG32F),V===i.HALF_FLOAT&&(ut=i.RG16F),V===i.UNSIGNED_BYTE&&(ut=i.RG8),V===i.UNSIGNED_SHORT&&At&&(ut=At.RG16_EXT),V===i.SHORT&&At&&(ut=At.RG16_SNORM_EXT)),T===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(ut=i.RG8UI),V===i.UNSIGNED_SHORT&&(ut=i.RG16UI),V===i.UNSIGNED_INT&&(ut=i.RG32UI),V===i.BYTE&&(ut=i.RG8I),V===i.SHORT&&(ut=i.RG16I),V===i.INT&&(ut=i.RG32I)),T===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(ut=i.RGB8UI),V===i.UNSIGNED_SHORT&&(ut=i.RGB16UI),V===i.UNSIGNED_INT&&(ut=i.RGB32UI),V===i.BYTE&&(ut=i.RGB8I),V===i.SHORT&&(ut=i.RGB16I),V===i.INT&&(ut=i.RGB32I)),T===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(ut=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(ut=i.RGBA16UI),V===i.UNSIGNED_INT&&(ut=i.RGBA32UI),V===i.BYTE&&(ut=i.RGBA8I),V===i.SHORT&&(ut=i.RGBA16I),V===i.INT&&(ut=i.RGBA32I)),T===i.RGB&&(V===i.UNSIGNED_SHORT&&At&&(ut=At.RGB16_EXT),V===i.SHORT&&At&&(ut=At.RGB16_SNORM_EXT),V===i.UNSIGNED_INT_5_9_9_9_REV&&(ut=i.RGB9_E5),V===i.UNSIGNED_INT_10F_11F_11F_REV&&(ut=i.R11F_G11F_B10F)),T===i.RGBA){let ft=Et?Mo:ye.getTransfer(it);V===i.FLOAT&&(ut=i.RGBA32F),V===i.HALF_FLOAT&&(ut=i.RGBA16F),V===i.UNSIGNED_BYTE&&(ut=ft===Re?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT&&At&&(ut=At.RGBA16_EXT),V===i.SHORT&&At&&(ut=At.RGBA16_SNORM_EXT),V===i.UNSIGNED_SHORT_4_4_4_4&&(ut=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(ut=i.RGB5_A1)}return(ut===i.R16F||ut===i.R32F||ut===i.RG16F||ut===i.RG32F||ut===i.RGBA16F||ut===i.RGBA32F)&&t.get("EXT_color_buffer_float"),ut}function w(L,T){let V;return L?T===null||T===oi||T===Vr?V=i.DEPTH24_STENCIL8:T===Zn?V=i.DEPTH32F_STENCIL8:T===Gr&&(V=i.DEPTH24_STENCIL8,ne("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===oi||T===Vr?V=i.DEPTH_COMPONENT24:T===Zn?V=i.DEPTH_COMPONENT32F:T===Gr&&(V=i.DEPTH_COMPONENT16),V}function E(L,T){return m(L)===!0||L.isFramebufferTexture&&L.minFilter!==ln&&L.minFilter!==cn?Math.log2(Math.max(T.width,T.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?T.mipmaps.length:1}function x(L){let T=L.target;T.removeEventListener("dispose",x),A(T),T.isVideoTexture&&h.delete(T),T.isHTMLTexture&&f.delete(T)}function _(L){let T=L.target;T.removeEventListener("dispose",_),D(T)}function A(L){let T=n.get(L);if(T.__webglInit===void 0)return;let V=L.source,Y=d.get(V);if(Y){let it=Y[T.__cacheKey];it.usedTimes--,it.usedTimes===0&&R(L),Object.keys(Y).length===0&&d.delete(V)}n.remove(L)}function R(L){let T=n.get(L);i.deleteTexture(T.__webglTexture);let V=L.source,Y=d.get(V);delete Y[T.__cacheKey],o.memory.textures--}function D(L){let T=n.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),n.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(T.__webglFramebuffer[Y]))for(let it=0;it<T.__webglFramebuffer[Y].length;it++)i.deleteFramebuffer(T.__webglFramebuffer[Y][it]);else i.deleteFramebuffer(T.__webglFramebuffer[Y]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[Y])}else{if(Array.isArray(T.__webglFramebuffer))for(let Y=0;Y<T.__webglFramebuffer.length;Y++)i.deleteFramebuffer(T.__webglFramebuffer[Y]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let Y=0;Y<T.__webglColorRenderbuffer.length;Y++)T.__webglColorRenderbuffer[Y]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[Y]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let V=L.textures;for(let Y=0,it=V.length;Y<it;Y++){let Et=n.get(V[Y]);Et.__webglTexture&&(i.deleteTexture(Et.__webglTexture),o.memory.textures--),n.remove(V[Y])}n.remove(L)}let N=0;function B(){N=0}function P(){return N}function G(L){N=L}function X(){let L=N;return L>=s.maxTextures&&ne("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+s.maxTextures),N+=1,L}function z(L){let T=[];return T.push(L.wrapS),T.push(L.wrapT),T.push(L.wrapR||0),T.push(L.magFilter),T.push(L.minFilter),T.push(L.anisotropy),T.push(L.internalFormat),T.push(L.format),T.push(L.type),T.push(L.generateMipmaps),T.push(L.premultiplyAlpha),T.push(L.flipY),T.push(L.unpackAlignment),T.push(L.colorSpace),T.join()}function at(L,T){let V=n.get(L);if(L.isVideoTexture&&U(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&V.__version!==L.version){let Y=L.image;if(Y===null)ne("WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)ne("WebGLRenderer: Texture marked for update but image is incomplete");else{Nt(V,L,T);return}}else L.isExternalTexture&&(V.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+T)}function q(L,T){let V=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&V.__version!==L.version){Nt(V,L,T);return}else L.isExternalTexture&&(V.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+T)}function ct(L,T){let V=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&V.__version!==L.version){Nt(V,L,T);return}e.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+T)}function ht(L,T){let V=n.get(L);if(L.isCubeDepthTexture!==!0&&L.version>0&&V.__version!==L.version){Vt(V,L,T);return}e.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+T)}let Dt={[Ki]:i.REPEAT,[hi]:i.CLAMP_TO_EDGE,[_l]:i.MIRRORED_REPEAT},zt={[ln]:i.NEAREST,[Kf]:i.NEAREST_MIPMAP_NEAREST,[sa]:i.NEAREST_MIPMAP_LINEAR,[cn]:i.LINEAR,[Zl]:i.LINEAR_MIPMAP_NEAREST,[hs]:i.LINEAR_MIPMAP_LINEAR},se={[ep]:i.NEVER,[op]:i.ALWAYS,[np]:i.LESS,[Nc]:i.LEQUAL,[ip]:i.EQUAL,[Uc]:i.GEQUAL,[sp]:i.GREATER,[rp]:i.NOTEQUAL};function ce(L,T){if(T.type===Zn&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===cn||T.magFilter===Zl||T.magFilter===sa||T.magFilter===hs||T.minFilter===cn||T.minFilter===Zl||T.minFilter===sa||T.minFilter===hs)&&ne("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(L,i.TEXTURE_WRAP_S,Dt[T.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,Dt[T.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,Dt[T.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,zt[T.magFilter]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,zt[T.minFilter]),T.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,se[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===ln||T.minFilter!==sa&&T.minFilter!==hs||T.type===Zn&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let V=t.get("EXT_texture_filter_anisotropic");i.texParameterf(L,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function le(L,T){let V=!1;L.__webglInit===void 0&&(L.__webglInit=!0,T.addEventListener("dispose",x));let Y=T.source,it=d.get(Y);it===void 0&&(it={},d.set(Y,it));let Et=z(T);if(Et!==L.__cacheKey){it[Et]===void 0&&(it[Et]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,V=!0),it[Et].usedTimes++;let At=it[L.__cacheKey];At!==void 0&&(it[L.__cacheKey].usedTimes--,At.usedTimes===0&&R(T)),L.__cacheKey=Et,L.__webglTexture=it[Et].texture}return V}function nt(L,T,V){return Math.floor(Math.floor(L/V)/T)}function dt(L,T,V,Y){let Et=L.updateRanges;if(Et.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,V,Y,T.data);else{Et.sort((k,Z)=>k.start-Z.start);let At=0;for(let k=1;k<Et.length;k++){let Z=Et[At],W=Et[k],J=Z.start+Z.count,xt=nt(W.start,T.width,4),Lt=nt(Z.start,T.width,4);W.start<=J+1&&xt===Lt&&nt(W.start+W.count-1,T.width,4)===xt?Z.count=Math.max(Z.count,W.start+W.count-Z.start):(++At,Et[At]=W)}Et.length=At+1;let ut=e.getParameter(i.UNPACK_ROW_LENGTH),ft=e.getParameter(i.UNPACK_SKIP_PIXELS),tt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let k=0,Z=Et.length;k<Z;k++){let W=Et[k],J=Math.floor(W.start/4),xt=Math.ceil(W.count/4),Lt=J%T.width,O=Math.floor(J/T.width),St=xt,st=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Lt),e.pixelStorei(i.UNPACK_SKIP_ROWS,O),e.texSubImage2D(i.TEXTURE_2D,0,Lt,O,St,st,V,Y,T.data)}L.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,ut),e.pixelStorei(i.UNPACK_SKIP_PIXELS,ft),e.pixelStorei(i.UNPACK_SKIP_ROWS,tt)}}function Nt(L,T,V){let Y=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(Y=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(Y=i.TEXTURE_3D);let it=le(L,T),Et=T.source;e.bindTexture(Y,L.__webglTexture,i.TEXTURE0+V);let At=n.get(Et);if(Et.version!==At.__version||it===!0){if(e.activeTexture(i.TEXTURE0+V),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let st=ye.getPrimaries(ye.workingColorSpace),bt=T.colorSpace===Oi?null:ye.getPrimaries(T.colorSpace),Ct=T.colorSpace===Oi||st===bt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ct)}e.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment);let ft=p(T.image,!1,s.maxTextureSize);ft=he(T,ft);let tt=r.convert(T.format,T.colorSpace),k=r.convert(T.type),Z=v(T.internalFormat,tt,k,T.normalized,T.colorSpace,T.isVideoTexture);ce(Y,T);let W,J=T.mipmaps,xt=T.isVideoTexture!==!0,Lt=At.__version===void 0||it===!0,O=Et.dataReady,St=E(T,ft);if(T.isDepthTexture)Z=w(T.format===us,T.type),Lt&&(xt?e.texStorage2D(i.TEXTURE_2D,1,Z,ft.width,ft.height):e.texImage2D(i.TEXTURE_2D,0,Z,ft.width,ft.height,0,tt,k,null));else if(T.isDataTexture)if(J.length>0){xt&&Lt&&e.texStorage2D(i.TEXTURE_2D,St,Z,J[0].width,J[0].height);for(let st=0,bt=J.length;st<bt;st++)W=J[st],xt?O&&e.texSubImage2D(i.TEXTURE_2D,st,0,0,W.width,W.height,tt,k,W.data):e.texImage2D(i.TEXTURE_2D,st,Z,W.width,W.height,0,tt,k,W.data);T.generateMipmaps=!1}else xt?(Lt&&e.texStorage2D(i.TEXTURE_2D,St,Z,ft.width,ft.height),O&&dt(T,ft,tt,k)):e.texImage2D(i.TEXTURE_2D,0,Z,ft.width,ft.height,0,tt,k,ft.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){xt&&Lt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,St,Z,J[0].width,J[0].height,ft.depth);for(let st=0,bt=J.length;st<bt;st++)if(W=J[st],T.format!==Jn)if(tt!==null)if(xt){if(O)if(T.layerUpdates.size>0){let Ct=Uu(W.width,W.height,T.format,T.type);for(let _t of T.layerUpdates){let Yt=W.data.subarray(_t*Ct/W.data.BYTES_PER_ELEMENT,(_t+1)*Ct/W.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,st,0,0,_t,W.width,W.height,1,tt,Yt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,st,0,0,0,W.width,W.height,ft.depth,tt,W.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,st,Z,W.width,W.height,ft.depth,0,W.data,0,0);else ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else xt?O&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,st,0,0,0,W.width,W.height,ft.depth,tt,k,W.data):e.texImage3D(i.TEXTURE_2D_ARRAY,st,Z,W.width,W.height,ft.depth,0,tt,k,W.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{xt&&Lt&&e.texStorage2D(i.TEXTURE_2D,St,Z,J[0].width,J[0].height);for(let st=0,bt=J.length;st<bt;st++)W=J[st],T.format!==Jn?tt!==null?xt?O&&e.compressedTexSubImage2D(i.TEXTURE_2D,st,0,0,W.width,W.height,tt,W.data):e.compressedTexImage2D(i.TEXTURE_2D,st,Z,W.width,W.height,0,W.data):ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):xt?O&&e.texSubImage2D(i.TEXTURE_2D,st,0,0,W.width,W.height,tt,k,W.data):e.texImage2D(i.TEXTURE_2D,st,Z,W.width,W.height,0,tt,k,W.data)}else if(T.isDataArrayTexture)if(xt){if(Lt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,St,Z,ft.width,ft.height,ft.depth),O)if(T.layerUpdates.size>0){let st=Uu(ft.width,ft.height,T.format,T.type);for(let bt of T.layerUpdates){let Ct=ft.data.subarray(bt*st/ft.data.BYTES_PER_ELEMENT,(bt+1)*st/ft.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,bt,ft.width,ft.height,1,tt,k,Ct)}T.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ft.width,ft.height,ft.depth,tt,k,ft.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Z,ft.width,ft.height,ft.depth,0,tt,k,ft.data);else if(T.isData3DTexture)xt?(Lt&&e.texStorage3D(i.TEXTURE_3D,St,Z,ft.width,ft.height,ft.depth),O&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ft.width,ft.height,ft.depth,tt,k,ft.data)):e.texImage3D(i.TEXTURE_3D,0,Z,ft.width,ft.height,ft.depth,0,tt,k,ft.data);else if(T.isFramebufferTexture){if(Lt)if(xt)e.texStorage2D(i.TEXTURE_2D,St,Z,ft.width,ft.height);else{let st=ft.width,bt=ft.height;for(let Ct=0;Ct<St;Ct++)e.texImage2D(i.TEXTURE_2D,Ct,Z,st,bt,0,tt,k,null),st>>=1,bt>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in i){let st=i.canvas;if(st.hasAttribute("layoutsubtree")||st.setAttribute("layoutsubtree","true"),ft.parentNode!==st){st.appendChild(ft),f.add(T),st.onpaint=bt=>{let Ct=bt.changedElements;for(let _t of f)Ct.includes(_t.image)&&(_t.needsUpdate=!0)},st.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,ft);else{let Ct=i.RGBA,_t=i.RGBA,Yt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Ct,_t,Yt,ft)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(J.length>0){if(xt&&Lt){let st=Qt(J[0]);e.texStorage2D(i.TEXTURE_2D,St,Z,st.width,st.height)}for(let st=0,bt=J.length;st<bt;st++)W=J[st],xt?O&&e.texSubImage2D(i.TEXTURE_2D,st,0,0,tt,k,W):e.texImage2D(i.TEXTURE_2D,st,Z,tt,k,W);T.generateMipmaps=!1}else if(xt){if(Lt){let st=Qt(ft);e.texStorage2D(i.TEXTURE_2D,St,Z,st.width,st.height)}O&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,tt,k,ft)}else e.texImage2D(i.TEXTURE_2D,0,Z,tt,k,ft);m(T)&&M(Y),At.__version=Et.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}function Vt(L,T,V){if(T.image.length!==6)return;let Y=le(L,T),it=T.source;e.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+V);let Et=n.get(it);if(it.version!==Et.__version||Y===!0){e.activeTexture(i.TEXTURE0+V);let At=ye.getPrimaries(ye.workingColorSpace),ut=T.colorSpace===Oi?null:ye.getPrimaries(T.colorSpace),ft=T.colorSpace===Oi||At===ut?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ft);let tt=T.isCompressedTexture||T.image[0].isCompressedTexture,k=T.image[0]&&T.image[0].isDataTexture,Z=[];for(let _t=0;_t<6;_t++)!tt&&!k?Z[_t]=p(T.image[_t],!0,s.maxCubemapSize):Z[_t]=k?T.image[_t].image:T.image[_t],Z[_t]=he(T,Z[_t]);let W=Z[0],J=r.convert(T.format,T.colorSpace),xt=r.convert(T.type),Lt=v(T.internalFormat,J,xt,T.normalized,T.colorSpace),O=T.isVideoTexture!==!0,St=Et.__version===void 0||Y===!0,st=it.dataReady,bt=E(T,W);ce(i.TEXTURE_CUBE_MAP,T);let Ct;if(tt){O&&St&&e.texStorage2D(i.TEXTURE_CUBE_MAP,bt,Lt,W.width,W.height);for(let _t=0;_t<6;_t++){Ct=Z[_t].mipmaps;for(let Yt=0;Yt<Ct.length;Yt++){let qt=Ct[Yt];T.format!==Jn?J!==null?O?st&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Yt,0,0,qt.width,qt.height,J,qt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Yt,Lt,qt.width,qt.height,0,qt.data):ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):O?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Yt,0,0,qt.width,qt.height,J,xt,qt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Yt,Lt,qt.width,qt.height,0,J,xt,qt.data)}}}else{if(Ct=T.mipmaps,O&&St){Ct.length>0&&bt++;let _t=Qt(Z[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,bt,Lt,_t.width,_t.height)}for(let _t=0;_t<6;_t++)if(k){O?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,0,0,Z[_t].width,Z[_t].height,J,xt,Z[_t].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,Lt,Z[_t].width,Z[_t].height,0,J,xt,Z[_t].data);for(let Yt=0;Yt<Ct.length;Yt++){let Ae=Ct[Yt].image[_t].image;O?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Yt+1,0,0,Ae.width,Ae.height,J,xt,Ae.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Yt+1,Lt,Ae.width,Ae.height,0,J,xt,Ae.data)}}else{O?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,0,0,J,xt,Z[_t]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,Lt,J,xt,Z[_t]);for(let Yt=0;Yt<Ct.length;Yt++){let qt=Ct[Yt];O?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Yt+1,0,0,J,xt,qt.image[_t]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Yt+1,Lt,J,xt,qt.image[_t])}}}m(T)&&M(i.TEXTURE_CUBE_MAP),Et.__version=it.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}function Ot(L,T,V,Y,it,Et){let At=r.convert(V.format,V.colorSpace),ut=r.convert(V.type),ft=v(V.internalFormat,At,ut,V.normalized,V.colorSpace),tt=n.get(T),k=n.get(V);if(k.__renderTarget=T,!tt.__hasExternalTextures){let Z=Math.max(1,T.width>>Et),W=Math.max(1,T.height>>Et);it===i.TEXTURE_3D||it===i.TEXTURE_2D_ARRAY?e.texImage3D(it,Et,ft,Z,W,T.depth,0,At,ut,null):e.texImage2D(it,Et,ft,Z,W,0,At,ut,null)}e.bindFramebuffer(i.FRAMEBUFFER,L),Gt(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Y,it,k.__webglTexture,0,$t(T)):(it===i.TEXTURE_2D||it>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Y,it,k.__webglTexture,Et),e.bindFramebuffer(i.FRAMEBUFFER,null)}function j(L,T,V){if(i.bindRenderbuffer(i.RENDERBUFFER,L),T.depthBuffer){let Y=T.depthTexture,it=Y&&Y.isDepthTexture?Y.type:null,Et=w(T.stencilBuffer,it),At=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Gt(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,$t(T),Et,T.width,T.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,$t(T),Et,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,Et,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,At,i.RENDERBUFFER,L)}else{let Y=T.textures;for(let it=0;it<Y.length;it++){let Et=Y[it],At=r.convert(Et.format,Et.colorSpace),ut=r.convert(Et.type),ft=v(Et.internalFormat,At,ut,Et.normalized,Et.colorSpace);Gt(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,$t(T),ft,T.width,T.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,$t(T),ft,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,ft,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function te(L,T,V){let Y=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,L),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let it=n.get(T.depthTexture);if(it.__renderTarget=T,(!it.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),Y){if(it.__webglInit===void 0&&(it.__webglInit=!0,T.depthTexture.addEventListener("dispose",x)),it.__webglTexture===void 0){it.__webglTexture=i.createTexture(),e.bindTexture(i.TEXTURE_CUBE_MAP,it.__webglTexture),ce(i.TEXTURE_CUBE_MAP,T.depthTexture);let tt=r.convert(T.depthTexture.format),k=r.convert(T.depthTexture.type),Z;T.depthTexture.format===fi?Z=i.DEPTH_COMPONENT24:T.depthTexture.format===us&&(Z=i.DEPTH24_STENCIL8);for(let W=0;W<6;W++)i.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+W,0,Z,T.width,T.height,0,tt,k,null)}}else at(T.depthTexture,0);let Et=it.__webglTexture,At=$t(T),ut=Y?i.TEXTURE_CUBE_MAP_POSITIVE_X+V:i.TEXTURE_2D,ft=T.depthTexture.format===us?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(T.depthTexture.format===fi)Gt(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ft,ut,Et,0,At):i.framebufferTexture2D(i.FRAMEBUFFER,ft,ut,Et,0);else if(T.depthTexture.format===us)Gt(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ft,ut,Et,0,At):i.framebufferTexture2D(i.FRAMEBUFFER,ft,ut,Et,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function lt(L){let T=n.get(L),V=L.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==L.depthTexture){let Y=L.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),Y){let it=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,Y.removeEventListener("dispose",it)};Y.addEventListener("dispose",it),T.__depthDisposeCallback=it}T.__boundDepthTexture=Y}if(L.depthTexture&&!T.__autoAllocateDepthBuffer)if(V)for(let Y=0;Y<6;Y++)te(T.__webglFramebuffer[Y],L,Y);else{let Y=L.texture.mipmaps;Y&&Y.length>0?te(T.__webglFramebuffer[0],L,0):te(T.__webglFramebuffer,L,0)}else if(V){T.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[Y]),T.__webglDepthbuffer[Y]===void 0)T.__webglDepthbuffer[Y]=i.createRenderbuffer(),j(T.__webglDepthbuffer[Y],L,!1);else{let it=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Et=T.__webglDepthbuffer[Y];i.bindRenderbuffer(i.RENDERBUFFER,Et),i.framebufferRenderbuffer(i.FRAMEBUFFER,it,i.RENDERBUFFER,Et)}}else{let Y=L.texture.mipmaps;if(Y&&Y.length>0?e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),j(T.__webglDepthbuffer,L,!1);else{let it=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Et=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Et),i.framebufferRenderbuffer(i.FRAMEBUFFER,it,i.RENDERBUFFER,Et)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function gt(L,T,V){let Y=n.get(L);T!==void 0&&Ot(Y.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&lt(L)}function vt(L){let T=L.texture,V=n.get(L),Y=n.get(T);L.addEventListener("dispose",_);let it=L.textures,Et=L.isWebGLCubeRenderTarget===!0,At=it.length>1;if(At||(Y.__webglTexture===void 0&&(Y.__webglTexture=i.createTexture()),Y.__version=T.version,o.memory.textures++),Et){V.__webglFramebuffer=[];for(let ut=0;ut<6;ut++)if(T.mipmaps&&T.mipmaps.length>0){V.__webglFramebuffer[ut]=[];for(let ft=0;ft<T.mipmaps.length;ft++)V.__webglFramebuffer[ut][ft]=i.createFramebuffer()}else V.__webglFramebuffer[ut]=i.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){V.__webglFramebuffer=[];for(let ut=0;ut<T.mipmaps.length;ut++)V.__webglFramebuffer[ut]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(At)for(let ut=0,ft=it.length;ut<ft;ut++){let tt=n.get(it[ut]);tt.__webglTexture===void 0&&(tt.__webglTexture=i.createTexture(),o.memory.textures++)}if(L.samples>0&&Gt(L)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let ut=0;ut<it.length;ut++){let ft=it[ut];V.__webglColorRenderbuffer[ut]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[ut]);let tt=r.convert(ft.format,ft.colorSpace),k=r.convert(ft.type),Z=v(ft.internalFormat,tt,k,ft.normalized,ft.colorSpace,L.isXRRenderTarget===!0),W=$t(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,W,Z,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ut,i.RENDERBUFFER,V.__webglColorRenderbuffer[ut])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),j(V.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Et){e.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture),ce(i.TEXTURE_CUBE_MAP,T);for(let ut=0;ut<6;ut++)if(T.mipmaps&&T.mipmaps.length>0)for(let ft=0;ft<T.mipmaps.length;ft++)Ot(V.__webglFramebuffer[ut][ft],L,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,ft);else Ot(V.__webglFramebuffer[ut],L,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0);m(T)&&M(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(At){for(let ut=0,ft=it.length;ut<ft;ut++){let tt=it[ut],k=n.get(tt),Z=i.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(Z=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Z,k.__webglTexture),ce(Z,tt),Ot(V.__webglFramebuffer,L,tt,i.COLOR_ATTACHMENT0+ut,Z,0),m(tt)&&M(Z)}e.unbindTexture()}else{let ut=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(ut=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ut,Y.__webglTexture),ce(ut,T),T.mipmaps&&T.mipmaps.length>0)for(let ft=0;ft<T.mipmaps.length;ft++)Ot(V.__webglFramebuffer[ft],L,T,i.COLOR_ATTACHMENT0,ut,ft);else Ot(V.__webglFramebuffer,L,T,i.COLOR_ATTACHMENT0,ut,0);m(T)&&M(ut),e.unbindTexture()}L.depthBuffer&&lt(L)}function Mt(L){let T=L.textures;for(let V=0,Y=T.length;V<Y;V++){let it=T[V];if(m(it)){let Et=y(L),At=n.get(it).__webglTexture;e.bindTexture(Et,At),M(Et),e.unbindTexture()}}}let Pt=[],Xt=[];function Ut(L){if(L.samples>0){if(Gt(L)===!1){let T=L.textures,V=L.width,Y=L.height,it=i.COLOR_BUFFER_BIT,Et=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,At=n.get(L),ut=T.length>1;if(ut)for(let tt=0;tt<T.length;tt++)e.bindFramebuffer(i.FRAMEBUFFER,At.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+tt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,At.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+tt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,At.__webglMultisampledFramebuffer);let ft=L.texture.mipmaps;ft&&ft.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,At.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,At.__webglFramebuffer);for(let tt=0;tt<T.length;tt++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(it|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(it|=i.STENCIL_BUFFER_BIT)),ut){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,At.__webglColorRenderbuffer[tt]);let k=n.get(T[tt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,k,0)}i.blitFramebuffer(0,0,V,Y,0,0,V,Y,it,i.NEAREST),l===!0&&(Pt.length=0,Xt.length=0,Pt.push(i.COLOR_ATTACHMENT0+tt),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&(Pt.push(Et),Xt.push(Et),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Xt)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Pt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ut)for(let tt=0;tt<T.length;tt++){e.bindFramebuffer(i.FRAMEBUFFER,At.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+tt,i.RENDERBUFFER,At.__webglColorRenderbuffer[tt]);let k=n.get(T[tt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,At.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+tt,i.TEXTURE_2D,k,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,At.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&l){let T=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function $t(L){return Math.min(s.maxSamples,L.samples)}function Gt(L){let T=n.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function U(L){let T=o.render.frame;h.get(L)!==T&&(h.set(L,T),L.update())}function he(L,T){let V=L.colorSpace,Y=L.format,it=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||V!==bo&&V!==Oi&&(ye.getTransfer(V)===Re?(Y!==Jn||it!==Cn)&&ne("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ae("WebGLTextures: Unsupported texture color space:",V)),T}function Qt(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=X,this.resetTextureUnits=B,this.getTextureUnits=P,this.setTextureUnits=G,this.setTexture2D=at,this.setTexture2DArray=q,this.setTexture3D=ct,this.setTextureCube=ht,this.rebindTextures=gt,this.setupRenderTarget=vt,this.updateRenderTargetMipmap=Mt,this.updateMultisampleRenderTarget=Ut,this.setupDepthRenderbuffer=lt,this.setupFrameBufferTexture=Ot,this.useMultisampledRTT=Gt,this.isReversedDepthBuffer=function(){return e.buffers.depth.getReversed()}}function Tb(i,t){function e(n,s=Oi){let r,o=ye.getTransfer(s);if(n===Cn)return i.UNSIGNED_BYTE;if(n===Kl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===jl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===wu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Eu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Mu)return i.BYTE;if(n===Su)return i.SHORT;if(n===Gr)return i.UNSIGNED_SHORT;if(n===Jl)return i.INT;if(n===oi)return i.UNSIGNED_INT;if(n===Zn)return i.FLOAT;if(n===Qe)return i.HALF_FLOAT;if(n===Tu)return i.ALPHA;if(n===Au)return i.RGB;if(n===Jn)return i.RGBA;if(n===fi)return i.DEPTH_COMPONENT;if(n===us)return i.DEPTH_STENCIL;if(n===Ql)return i.RED;if(n===tc)return i.RED_INTEGER;if(n===ds)return i.RG;if(n===ec)return i.RG_INTEGER;if(n===nc)return i.RGBA_INTEGER;if(n===ra||n===oa||n===aa||n===la)if(o===Re)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ra)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===oa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===aa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===la)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ra)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===oa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===aa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===la)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ic||n===sc||n===rc||n===oc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ic)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===sc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===rc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===oc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ac||n===lc||n===cc||n===hc||n===uc||n===ca||n===dc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ac||n===lc)return o===Re?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===cc)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===hc)return r.COMPRESSED_R11_EAC;if(n===uc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ca)return r.COMPRESSED_RG11_EAC;if(n===dc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===fc||n===pc||n===mc||n===gc||n===xc||n===_c||n===vc||n===yc||n===bc||n===Mc||n===Sc||n===wc||n===Ec||n===Tc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===fc)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===pc)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===mc)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===gc)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===xc)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===_c)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===vc)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===yc)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===bc)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Mc)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Sc)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===wc)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ec)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Tc)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ac||n===Rc||n===Cc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Ac)return o===Re?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Rc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Cc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ic||n===Pc||n===ha||n===Lc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ic)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Pc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ha)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Lc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Vr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Ab=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Rb=`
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

}`,Zu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Po(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ne({vertexShader:Ab,fragmentShader:Rb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new mt(new En(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ju=class extends pi{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,u=null,d=null,g=null,b=typeof XRWebGLBinding<"u",p=new Zu,m={},M=e.getContextAttributes(),y=null,v=null,w=[],E=[],x=new yt,_=null,A=null,R=new Ze;R.viewport=new Te;let D=new Ze;D.viewport=new Te;let N=[R,D],B=new Xl,P=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(nt){let dt=w[nt];return dt===void 0&&(dt=new Pr,w[nt]=dt),dt.getTargetRaySpace()},this.getControllerGrip=function(nt){let dt=w[nt];return dt===void 0&&(dt=new Pr,w[nt]=dt),dt.getGripSpace()},this.getHand=function(nt){let dt=w[nt];return dt===void 0&&(dt=new Pr,w[nt]=dt),dt.getHandSpace()};function X(nt){let dt=E.indexOf(nt.inputSource);if(dt===-1)return;let Nt=w[dt];Nt!==void 0&&(Nt.update(nt.inputSource,nt.frame,c||o),Nt.dispatchEvent({type:nt.type,data:nt.inputSource}))}function z(){s.removeEventListener("select",X),s.removeEventListener("selectstart",X),s.removeEventListener("selectend",X),s.removeEventListener("squeeze",X),s.removeEventListener("squeezestart",X),s.removeEventListener("squeezeend",X),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",at);for(let nt=0;nt<w.length;nt++){let dt=E[nt];dt!==null&&(E[nt]=null,w[nt].disconnect(dt))}P=null,G=null,p.reset();for(let nt in m)delete m[nt];if(t.setRenderTarget(y),d=null,u=null,f=null,s=null,v=null,le.stop(),n.isPresenting=!1,t.setPixelRatio(_),t.setSize(x.width,x.height,!1),A!==null){let nt=A.camera;nt.fov=A.fov,nt.zoom=A.zoom,nt.updateProjectionMatrix(),A=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(nt){r=nt,n.isPresenting===!0&&ne("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(nt){a=nt,n.isPresenting===!0&&ne("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(nt){c=nt},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&b&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(nt){if(s=nt,s!==null){if(y=t.getRenderTarget(),s.addEventListener("select",X),s.addEventListener("selectstart",X),s.addEventListener("selectend",X),s.addEventListener("squeeze",X),s.addEventListener("squeezestart",X),s.addEventListener("squeezeend",X),s.addEventListener("end",z),s.addEventListener("inputsourceschange",at),M.xrCompatible!==!0&&await e.makeXRCompatible(),_=t.getPixelRatio(),t.getSize(x),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let Nt=null,Vt=null,Ot=null;M.depth&&(Ot=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Nt=M.stencil?us:fi,Vt=M.stencil?Vr:oi);let j={colorFormat:e.RGBA8,depthFormat:Ot,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(j),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),v=new Ve(u.textureWidth,u.textureHeight,{format:Jn,type:Cn,depthTexture:new ts(u.textureWidth,u.textureHeight,Vt,void 0,void 0,void 0,void 0,void 0,void 0,Nt),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Nt={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,Nt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new Ve(d.framebufferWidth,d.framebufferHeight,{format:Jn,type:Cn,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),le.setContext(s),le.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function at(nt){for(let dt=0;dt<nt.removed.length;dt++){let Nt=nt.removed[dt],Vt=E.indexOf(Nt);Vt>=0&&(E[Vt]=null,w[Vt].disconnect(Nt))}for(let dt=0;dt<nt.added.length;dt++){let Nt=nt.added[dt],Vt=E.indexOf(Nt);if(Vt===-1){for(let j=0;j<w.length;j++)if(j>=E.length){E.push(Nt),Vt=j;break}else if(E[j]===null){E[j]=Nt,Vt=j;break}if(Vt===-1)break}let Ot=w[Vt];Ot&&Ot.connect(Nt)}}let q=new I,ct=new I;function ht(nt,dt,Nt){q.setFromMatrixPosition(dt.matrixWorld),ct.setFromMatrixPosition(Nt.matrixWorld);let Vt=q.distanceTo(ct),Ot=dt.projectionMatrix.elements,j=Nt.projectionMatrix.elements,te=Ot[14]/(Ot[10]-1),lt=Ot[14]/(Ot[10]+1),gt=(Ot[9]+1)/Ot[5],vt=(Ot[9]-1)/Ot[5],Mt=(Ot[8]-1)/Ot[0],Pt=(j[8]+1)/j[0],Xt=te*Mt,Ut=te*Pt,$t=Vt/(-Mt+Pt),Gt=$t*-Mt;if(dt.matrixWorld.decompose(nt.position,nt.quaternion,nt.scale),nt.translateX(Gt),nt.translateZ($t),nt.matrixWorld.compose(nt.position,nt.quaternion,nt.scale),nt.matrixWorldInverse.copy(nt.matrixWorld).invert(),Ot[10]===-1)nt.projectionMatrix.copy(dt.projectionMatrix),nt.projectionMatrixInverse.copy(dt.projectionMatrixInverse);else{let U=te+$t,he=lt+$t,Qt=Xt-Gt,L=Ut+(Vt-Gt),T=gt*lt/he*U,V=vt*lt/he*U;nt.projectionMatrix.makePerspective(Qt,L,T,V,U,he),nt.projectionMatrixInverse.copy(nt.projectionMatrix).invert()}}function Dt(nt,dt){dt===null?nt.matrixWorld.copy(nt.matrix):nt.matrixWorld.multiplyMatrices(dt.matrixWorld,nt.matrix),nt.matrixWorldInverse.copy(nt.matrixWorld).invert()}this.updateCamera=function(nt){if(s===null)return;let dt=nt.near,Nt=nt.far;p.texture!==null&&(p.depthNear>0&&(dt=p.depthNear),p.depthFar>0&&(Nt=p.depthFar)),B.near=D.near=R.near=dt,B.far=D.far=R.far=Nt,(P!==B.near||G!==B.far)&&(s.updateRenderState({depthNear:B.near,depthFar:B.far}),P=B.near,G=B.far),B.layers.mask=nt.layers.mask|6,R.layers.mask=B.layers.mask&-5,D.layers.mask=B.layers.mask&-3;let Vt=nt.parent,Ot=B.cameras;Dt(B,Vt);for(let j=0;j<Ot.length;j++)Dt(Ot[j],Vt);Ot.length===2?ht(B,R,D):B.projectionMatrix.copy(R.projectionMatrix),A===null&&nt.isPerspectiveCamera&&(A={camera:nt,fov:nt.fov,zoom:nt.zoom}),zt(nt,B,Vt)};function zt(nt,dt,Nt){Nt===null?nt.matrix.copy(dt.matrixWorld):(nt.matrix.copy(Nt.matrixWorld),nt.matrix.invert(),nt.matrix.multiply(dt.matrixWorld)),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.updateMatrixWorld(!0),nt.projectionMatrix.copy(dt.projectionMatrix),nt.projectionMatrixInverse.copy(dt.projectionMatrixInverse),nt.isPerspectiveCamera&&(nt.fov=Cs*2*Math.atan(1/nt.projectionMatrix.elements[5]),nt.zoom=1)}this.getCamera=function(){return B},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(nt){l=nt,u!==null&&(u.fixedFoveation=nt),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=nt)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(B)},this.getCameraTexture=function(nt){return m[nt]};let se=null;function ce(nt,dt){if(h=dt.getViewerPose(c||o),g=dt,h!==null){let Nt=h.views;d!==null&&(t.setRenderTargetFramebuffer(v,d.framebuffer),t.setRenderTarget(v));let Vt=!1;Nt.length!==B.cameras.length&&(B.cameras.length=0,Vt=!0);for(let lt=0;lt<Nt.length;lt++){let gt=Nt[lt],vt=null;if(d!==null)vt=d.getViewport(gt);else{let Pt=f.getViewSubImage(u,gt);vt=Pt.viewport,lt===0&&(t.setRenderTargetTextures(v,Pt.colorTexture,Pt.depthStencilTexture),t.setRenderTarget(v))}let Mt=N[lt];Mt===void 0&&(Mt=new Ze,Mt.layers.enable(lt),Mt.viewport=new Te,N[lt]=Mt),Mt.matrix.fromArray(gt.transform.matrix),Mt.matrix.decompose(Mt.position,Mt.quaternion,Mt.scale),Mt.projectionMatrix.fromArray(gt.projectionMatrix),Mt.projectionMatrixInverse.copy(Mt.projectionMatrix).invert(),Mt.viewport.set(vt.x,vt.y,vt.width,vt.height),lt===0&&(B.matrix.copy(Mt.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),Vt===!0&&B.cameras.push(Mt)}let Ot=s.enabledFeatures;if(Ot&&Ot.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&b){f=n.getBinding();let lt=f.getDepthInformation(Nt[0]);lt&&lt.isValid&&lt.texture&&p.init(lt,s.renderState)}if(Ot&&Ot.includes("camera-access")&&b){t.state.unbindTexture(),f=n.getBinding();for(let lt=0;lt<Nt.length;lt++){let gt=Nt[lt].camera;if(gt){let vt=m[gt];vt||(vt=new Po,m[gt]=vt);let Mt=f.getCameraImage(gt);vt.sourceTexture=Mt}}}}for(let Nt=0;Nt<w.length;Nt++){let Vt=E[Nt],Ot=w[Nt];Vt!==null&&Ot!==void 0&&Ot.update(Vt,dt,c||o)}se&&se(nt,dt),dt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:dt}),g=null}let le=new zp;le.setAnimationLoop(ce),this.setAnimationLoop=function(nt){se=nt},this.dispose=function(){}}},Cb=new ve,Xp=new ue;Xp.set(-1,0,0,0,1,0,0,0,1);function Ib(i,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,Lu(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,M,y,v){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),f(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),u(p,m),m.isMeshPhysicalMaterial&&d(p,m,v)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),b(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?l(p,m,M,y):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===Tn&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===Tn&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let M=t.get(m),y=M.envMap,v=M.envMapRotation;y&&(p.envMap.value=y,p.envMapRotation.value.setFromMatrix4(Cb.makeRotationFromEuler(v)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Xp),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,M,y){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*M,p.scale.value=y*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function f(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function u(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function d(p,m,M){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Tn&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=M.texture,p.transmissionSamplerSize.value.set(M.width,M.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function b(p,m){let M=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(M.matrixWorld),p.nearDistance.value=M.shadow.camera.near,p.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Pb(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,w){let E=w.program;n.uniformBlockBinding(v,E)}function c(v,w){let E=s[v.id];E===void 0&&(p(v),E=h(v),s[v.id]=E,v.addEventListener("dispose",M));let x=w.program;n.updateUBOMapping(v,x);let _=t.render.frame;r[v.id]!==_&&(u(v),r[v.id]=_)}function h(v){let w=f();v.__bindingPointIndex=w;let E=i.createBuffer(),x=v.__size,_=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,x,_),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,w,E),E}function f(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return ae("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(v){let w=s[v.id],E=v.uniforms,x=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let _=0,A=E.length;_<A;_++){let R=E[_];if(Array.isArray(R))for(let D=0,N=R.length;D<N;D++)d(R[D],_,D,x);else d(R,_,0,x)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(v,w,E,x){if(b(v,w,E,x)===!0){let _=v.__offset,A=v.value;if(Array.isArray(A)){let R=0;for(let D=0;D<A.length;D++){let N=A[D],B=m(N);g(N,v.__data,R),typeof N!="number"&&typeof N!="boolean"&&!N.isMatrix3&&!ArrayBuffer.isView(N)&&(R+=B.storage/Float32Array.BYTES_PER_ELEMENT)}}else g(A,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,_,v.__data)}}function g(v,w,E){typeof v=="number"||typeof v=="boolean"?w[0]=v:v.isMatrix3?(w[0]=v.elements[0],w[1]=v.elements[1],w[2]=v.elements[2],w[3]=0,w[4]=v.elements[3],w[5]=v.elements[4],w[6]=v.elements[5],w[7]=0,w[8]=v.elements[6],w[9]=v.elements[7],w[10]=v.elements[8],w[11]=0):ArrayBuffer.isView(v)?w.set(new v.constructor(v.buffer,v.byteOffset,w.length)):v.toArray(w,E)}function b(v,w,E,x){let _=v.value,A=w+"_"+E;if(x[A]===void 0)return typeof _=="number"||typeof _=="boolean"?x[A]=_:ArrayBuffer.isView(_)?x[A]=_.slice():x[A]=_.clone(),!0;{let R=x[A];if(typeof _=="number"||typeof _=="boolean"){if(R!==_)return x[A]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(R.equals(_)===!1)return R.copy(_),!0}}return!1}function p(v){let w=v.uniforms,E=0,x=16;for(let A=0,R=w.length;A<R;A++){let D=Array.isArray(w[A])?w[A]:[w[A]];for(let N=0,B=D.length;N<B;N++){let P=D[N],G=Array.isArray(P.value)?P.value:[P.value];for(let X=0,z=G.length;X<z;X++){let at=G[X],q=m(at),ct=E%x,ht=ct%q.boundary,Dt=ct+ht;E+=ht,Dt!==0&&x-Dt<q.storage&&(E+=x-Dt),P.__data=new Float32Array(q.storage/Float32Array.BYTES_PER_ELEMENT),P.__offset=E,E+=q.storage}}}let _=E%x;return _>0&&(E+=x-_),v.__size=E,v.__cache={},this}function m(v){let w={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(w.boundary=4,w.storage=4):v.isVector2?(w.boundary=8,w.storage=8):v.isVector3||v.isColor?(w.boundary=16,w.storage=12):v.isVector4?(w.boundary=16,w.storage=16):v.isMatrix3?(w.boundary=48,w.storage=48):v.isMatrix4?(w.boundary=64,w.storage=64):v.isTexture?ne("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(w.boundary=16,w.storage=v.byteLength):ne("WebGLRenderer: Unsupported uniform value type.",v),w}function M(v){let w=v.target;w.removeEventListener("dispose",M);let E=o.indexOf(w.__bindingPointIndex);o.splice(E,1),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function y(){for(let v in s)i.deleteBuffer(s[v]);o=[],s={},r={}}return{bind:l,update:c,dispose:y}}var Lb=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),_i=null;function Db(){return _i===null&&(_i=new Co(Lb,16,16,ds,Qe),_i.name="DFG_LUT",_i.minFilter=cn,_i.magFilter=cn,_i.wrapS=hi,_i.wrapT=hi,_i.generateMipmaps=!1,_i.needsUpdate=!0),_i}var $r=class{constructor(t={}){let{canvas:e=ap(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:d=Cn}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=o;let b=d,p=new Set([nc,ec,tc]),m=new Set([Cn,oi,Gr,Vr,Kl,jl]),M=new Uint32Array(4),y=new Int32Array(4),v=new I,w=null,E=null,x=[],_=[],A=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ri,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,D=!1,N=null,B=null,P=null,G=null;this._outputColorSpace=qe;let X=0,z=0,at=null,q=-1,ct=null,ht=new Te,Dt=new Te,zt=null,se=new It(0),ce=0,le=e.width,nt=e.height,dt=1,Nt=null,Vt=null,Ot=new Te(0,0,le,nt),j=new Te(0,0,le,nt),te=!1,lt=new Dr,gt=!1,vt=!1,Mt=new ve,Pt=new I,Xt=new Te,Ut={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},$t=!1;function Gt(){return at===null?dt:1}let U=n;function he(C,H){return e.getContext(C,H)}let Qt,L,T,V,Y,it,Et,At,ut,ft,tt,k,Z,W,J,xt,Lt,O,St,st,bt,Ct,_t;try{let C={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"186"}`),e.addEventListener("webglcontextlost",Ae,!1),e.addEventListener("webglcontextrestored",we,!1),e.addEventListener("webglcontextcreationerror",yn,!1),U===null){let H="webgl2";if(U=he(H,C),U===null)throw he(H)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Yt()}catch(C){throw e.removeEventListener("webglcontextlost",Ae,!1),e.removeEventListener("webglcontextrestored",we,!1),e.removeEventListener("webglcontextcreationerror",yn,!1),ae("WebGLRenderer: "+C.message),C}function Yt(){Qt=new Hv(U),Qt.init(),bt=new Tb(U,Qt),L=new Iv(U,Qt,t,bt),T=new wb(U,Qt),L.reversedDepthBuffer&&u&&T.buffers.depth.setReversed(!0),B=U.createFramebuffer(),P=U.createFramebuffer(),G=U.createFramebuffer(),V=new Vv(U),Y=new hb,it=new Eb(U,Qt,T,Y,L,bt,V),Et=new zv(R),At=new Xg(U),Ct=new Rv(U,At),ut=new kv(U,At,V,Ct),ft=new Xv(U,ut,At,Ct,V),O=new Wv(U,L,it),J=new Pv(Y),tt=new cb(R,Et,Qt,L,Ct,J),k=new Ib(R,Y),Z=new db,W=new _b(Qt),Lt=new Av(R,Et,T,ft,g,l),xt=new Sb(R,ft,L),_t=new Pb(U,V,L,T),St=new Cv(U,Qt,V),st=new Gv(U,Qt,V),V.programs=tt.programs,R.capabilities=L,R.extensions=Qt,R.properties=Y,R.renderLists=Z,R.shadowMap=xt,R.state=T,R.info=V}b!==Cn&&(A=new $v(b,e.width,e.height,a,s,r));let qt=new Ju(R,U);this.xr=qt,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let C=Qt.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=Qt.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return dt},this.setPixelRatio=function(C){C!==void 0&&(dt=C,this.setSize(le,nt,!1))},this.getSize=function(C){return C.set(le,nt)},this.setSize=function(C,H,ot=!0){if(qt.isPresenting){ne("WebGLRenderer: Can't change size while VR device is presenting.");return}le=C,nt=H,e.width=Math.floor(C*dt),e.height=Math.floor(H*dt),ot===!0&&(e.style.width=C+"px",e.style.height=H+"px"),A!==null&&A.setSize(e.width,e.height),this.setViewport(0,0,C,H)},this.getDrawingBufferSize=function(C){return C.set(le*dt,nt*dt).floor()},this.setDrawingBufferSize=function(C,H,ot){le=C,nt=H,dt=ot,e.width=Math.floor(C*ot),e.height=Math.floor(H*ot),this.setViewport(0,0,C,H)},this.setEffects=function(C){if(b===Cn){ae("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let H=0;H<C.length;H++)if(C[H].isOutputPass===!0){ne("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(ht)},this.getViewport=function(C){return C.copy(Ot)},this.setViewport=function(C,H,ot,Q){C.isVector4?Ot.set(C.x,C.y,C.z,C.w):Ot.set(C,H,ot,Q),T.viewport(ht.copy(Ot).multiplyScalar(dt).round())},this.getScissor=function(C){return C.copy(j)},this.setScissor=function(C,H,ot,Q){C.isVector4?j.set(C.x,C.y,C.z,C.w):j.set(C,H,ot,Q),T.scissor(Dt.copy(j).multiplyScalar(dt).round())},this.getScissorTest=function(){return te},this.setScissorTest=function(C){T.setScissorTest(te=C)},this.setOpaqueSort=function(C){Nt=C},this.setTransparentSort=function(C){Vt=C},this.getClearColor=function(C){return C.copy(Lt.getClearColor())},this.setClearColor=function(){Lt.setClearColor(...arguments)},this.getClearAlpha=function(){return Lt.getClearAlpha()},this.setClearAlpha=function(){Lt.setClearAlpha(...arguments)},this.clear=function(C=!0,H=!0,ot=!0){let Q=0;if(C){let S=!1;if(at!==null){let F=at.texture.format;S=p.has(F)}if(S){let F=at.texture.type,$=m.has(F),K=Lt.getClearColor(),pt=Lt.getClearAlpha(),Ft=K.r,ee=K.g,oe=K.b;$?(M[0]=Ft,M[1]=ee,M[2]=oe,M[3]=pt,U.clearBufferuiv(U.COLOR,0,M)):(y[0]=Ft,y[1]=ee,y[2]=oe,y[3]=pt,U.clearBufferiv(U.COLOR,0,y))}else Q|=U.COLOR_BUFFER_BIT}H&&(Q|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ot&&(Q|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Q!==0&&U.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),N=C},this.dispose=function(){e.removeEventListener("webglcontextlost",Ae,!1),e.removeEventListener("webglcontextrestored",we,!1),e.removeEventListener("webglcontextcreationerror",yn,!1),Lt.dispose(),Z.dispose(),W.dispose(),Y.dispose(),Et.dispose(),ft.dispose(),Ct.dispose(),_t.dispose(),tt.dispose(),qt.dispose(),qt.removeEventListener("sessionstart",La),qt.removeEventListener("sessionend",bn),rn.stop()};function Ae(C){C.preventDefault(),wo("WebGLRenderer: Context Lost."),D=!0}function we(){wo("WebGLRenderer: Context Restored."),D=!1;let C=V.autoReset,H=xt.enabled,ot=xt.autoUpdate,Q=xt.needsUpdate,S=xt.type;Yt(),V.autoReset=C,xt.enabled=H,xt.autoUpdate=ot,xt.needsUpdate=Q,xt.type=S}function yn(C){ae("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function Pn(C){let H=C.target;H.removeEventListener("dispose",Pn),ro(H)}function ro(C){wh(C),Y.remove(C)}function wh(C){let H=Y.get(C).programs;H!==void 0&&(H.forEach(function(ot){tt.releaseProgram(ot)}),C.isShaderMaterial&&tt.releaseShaderCache(C))}this.renderBufferDirect=function(C,H,ot,Q,S,F){H===null&&(H=Ut);let $=S.isMesh&&S.matrixWorld.determinantAffine()<0,K=tn(C,H,ot,Q,S);T.setMaterial(Q,$);let pt=ot.index,Ft=1;if(Q.wireframe===!0){if(pt=ut.getWireframeAttribute(ot),pt===void 0)return;Ft=2}let ee=ot.drawRange,oe=ot.attributes.position,Tt=ee.start*Ft,jt=(ee.start+ee.count)*Ft;F!==null&&(Tt=Math.max(Tt,F.start*Ft),jt=Math.min(jt,(F.start+F.count)*Ft)),pt!==null?(Tt=Math.max(Tt,0),jt=Math.min(jt,pt.count)):oe!=null&&(Tt=Math.max(Tt,0),jt=Math.min(jt,oe.count));let Zt=jt-Tt;if(Zt<0||Zt===1/0)return;Ct.setup(S,Q,K,ot,pt);let xe,Pe=St;if(pt!==null&&(xe=At.get(pt),Pe=st,Pe.setIndex(xe)),S.isMesh)Q.wireframe===!0?(T.setLineWidth(Q.wireframeLinewidth*Gt()),Pe.setMode(U.LINES)):Pe.setMode(U.TRIANGLES);else if(S.isLine){let en=Q.linewidth;en===void 0&&(en=1),T.setLineWidth(en*Gt()),S.isLineSegments?Pe.setMode(U.LINES):S.isLineLoop?Pe.setMode(U.LINE_LOOP):Pe.setMode(U.LINE_STRIP)}else S.isPoints?Pe.setMode(U.POINTS):S.isSprite&&Pe.setMode(U.TRIANGLES);if(S.isBatchedMesh)if(Qt.get("WEBGL_multi_draw"))Pe.renderMultiDraw(S._multiDrawStarts,S._multiDrawCounts,S._multiDrawCount);else{let en=S._multiDrawStarts,Wt=S._multiDrawCounts,Mn=S._multiDrawCount,Ee=pt?At.get(pt).bytesPerElement:1,Vn=Y.get(Q).currentProgram.getUniforms();for(let li=0;li<Mn;li++)Vn.setValue(U,"_gl_DrawID",li),Pe.render(en[li]/Ee,Wt[li])}else if(S.isInstancedMesh)Pe.renderInstances(Tt,Zt,S.count);else if(ot.isInstancedBufferGeometry){let en=ot._maxInstanceCount!==void 0?ot._maxInstanceCount:1/0,Wt=Math.min(ot.instanceCount,en);Pe.renderInstances(Tt,Zt,Wt)}else Pe.render(Tt,Zt)};function sr(C,H,ot,Q){N!==null&&C.isNodeMaterial&&N.setObject(Q,C),gt===!0&&J.setState(C,ot,!1),C.transparent===!0&&C.side===xn&&C.forceSinglePass===!1?(C.side=Tn,C.needsUpdate=!0,ki(C,H,Q),C.side=xi,C.needsUpdate=!0,ki(C,H,Q),C.side=xn):ki(C,H,Q)}this.compile=function(C,H,ot=null){ot===null&&(ot=C),N!==null&&N.renderStart(C,H,ot),E=W.get(ot),E.init(H),_.push(E),ot.traverseVisible(function(S){S.isLight&&S.layers.test(H.layers)&&(E.pushLight(S),S.castShadow&&E.pushShadow(S))}),C!==ot&&C.traverseVisible(function(S){S.isLight&&S.layers.test(H.layers)&&(E.pushLight(S),S.castShadow&&E.pushShadow(S))}),E.setupLights(),N!==null&&N.updateLights(E.state.lightsArray),vt=this.localClippingEnabled,gt=J.init(this.clippingPlanes,vt),gt===!0&&J.setGlobalState(this.clippingPlanes,H),N!==null&&xt.render(E.state.shadowsArray,ot,H);let Q=new Set;return C.traverse(function(S){if(!(S.isMesh||S.isPoints||S.isLine||S.isSprite))return;let F=S.material;if(F)if(Array.isArray(F))for(let $=0;$<F.length;$++){let K=F[$];sr(K,ot,H,S),Q.add(K)}else sr(F,ot,H,S),Q.add(F)}),E=_.pop(),N!==null&&N.renderEnd(),Q},this.compileAsync=function(C,H,ot=null){let Q=this.compile(C,H,ot);return new Promise(S=>{function F(){if(Q.forEach(function($){let pt=Y.get($).currentProgram;(pt===void 0||pt.isReady())&&Q.delete($)}),Q.size===0){S(C);return}setTimeout(F,10)}Qt.get("KHR_parallel_shader_compile")!==null?F():setTimeout(F,10)})};let bs=null;function Eh(C){bs&&bs(C)}function La(){rn.stop()}function bn(){rn.start()}let rn=new zp;rn.setAnimationLoop(Eh),typeof self<"u"&&rn.setContext(self),this.setAnimationLoop=function(C){bs=C,qt.setAnimationLoop(C),C===null?rn.stop():rn.start()},qt.addEventListener("sessionstart",La),qt.addEventListener("sessionend",bn),this.render=function(C,H){if(H!==void 0&&H.isCamera!==!0){ae("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;N!==null&&N.renderStart(C,H);let ot=qt.enabled===!0&&qt.isPresenting===!0,Q=A!==null&&(at===null||ot)&&A.begin(R,at);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),qt.enabled===!0&&qt.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(qt.cameraAutoUpdate===!0&&qt.updateCamera(H),H=qt.getCamera()),C.isScene===!0&&C.onBeforeRender(R,C,H,at),E=W.get(C,_.length),E.init(H),E.state.textureUnits=it.getTextureUnits(),_.push(E),Mt.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),lt.setFromProjectionMatrix(Mt,ii,H.reversedDepth),vt=this.localClippingEnabled,gt=J.init(this.clippingPlanes,vt),w=Z.get(C,x.length),w.init(),x.push(w),qt.enabled===!0&&qt.isPresenting===!0){let $=R.xr.getDepthSensingMesh();$!==null&&Ms($,H,-1/0,R.sortObjects)}Ms(C,H,0,R.sortObjects),w.finish(),N!==null&&N.updateLights(E.state.lightsArray),R.sortObjects===!0&&w.sort(Nt,Vt),$t=qt.enabled===!1||qt.isPresenting===!1||qt.hasDepthSensing()===!1,$t&&Lt.addToRenderList(w,C),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),gt===!0&&J.beginShadows();let S=E.state.shadowsArray;if(xt.render(S,C,H),gt===!0&&J.endShadows(),(Q&&A.hasRenderPass())===!1){let $=w.opaque,K=w.transmissive;if(E.setupLights(),H.isArrayCamera){let pt=H.cameras;if(K.length>0)for(let Ft=0,ee=pt.length;Ft<ee;Ft++){let oe=pt[Ft];Ti($,K,C,oe)}$t&&Lt.render(C);for(let Ft=0,ee=pt.length;Ft<ee;Ft++){let oe=pt[Ft];Ei(w,C,oe,oe.viewport)}}else K.length>0&&Ti($,K,C,H),$t&&Lt.render(C),Ei(w,C,H)}at!==null&&z===0&&(it.updateMultisampleRenderTarget(at),it.updateRenderTargetMipmap(at)),Q&&A.end(R),C.isScene===!0&&C.onAfterRender(R,C,H),Ct.resetDefaultState(),q=-1,ct=null,_.pop(),_.length>0?(E=_[_.length-1],it.setTextureUnits(E.state.textureUnits),gt===!0&&J.setGlobalState(R.clippingPlanes,E.state.camera)):E=null,x.pop(),x.length>0?w=x[x.length-1]:w=null,N!==null&&N.renderEnd()};function Ms(C,H,ot,Q){if(C.visible===!1)return;if(C.layers.test(H.layers)){if(C.isGroup)ot=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(H);else if(C.isLightProbeGrid)E.pushLightProbeGrid(C);else if(C.isLight)E.pushLight(C),C.castShadow&&E.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||C.intersectsFrustum(lt)){Q&&Xt.setFromMatrixPosition(C.matrixWorld).applyMatrix4(Mt);let $=ft.update(C),K=C.material;K.visible&&w.push(C,$,K,ot,Xt.z,null,H)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||C.intersectsFrustum(lt))){let $=ft.update(C),K=C.material;if(Q&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Xt.copy(C.boundingSphere.center)):($.boundingSphere===null&&$.computeBoundingSphere(),Xt.copy($.boundingSphere.center)),Xt.applyMatrix4(C.matrixWorld).applyMatrix4(Mt)),Array.isArray(K)){let pt=$.groups;for(let Ft=0,ee=pt.length;Ft<ee;Ft++){let oe=pt[Ft],Tt=K[oe.materialIndex];Tt&&Tt.visible&&w.push(C,$,Tt,ot,Xt.z,oe,H)}}else K.visible&&w.push(C,$,K,ot,Xt.z,null,H)}}let F=C.children;for(let $=0,K=F.length;$<K;$++)Ms(F[$],H,ot,Q)}function Ei(C,H,ot,Q){let{opaque:S,transmissive:F,transparent:$}=C;E.setupLightsView(ot),gt===!0&&J.setGlobalState(R.clippingPlanes,ot),Q&&T.viewport(ht.copy(Q)),S.length>0&&Ss(S,H,ot),F.length>0&&Ss(F,H,ot),$.length>0&&Ss($,H,ot),T.buffers.depth.setTest(!0),T.buffers.depth.setMask(!0),T.buffers.color.setMask(!0),T.setPolygonOffset(!1)}function Ti(C,H,ot,Q){if((ot.isScene===!0?ot.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[Q.id]===void 0){let Tt=Qt.has("EXT_color_buffer_half_float")||Qt.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[Q.id]=new Ve(1,1,{generateMipmaps:!0,type:Tt?Qe:Cn,minFilter:hs,samples:Math.max(4,L.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ye.workingColorSpace})}let F=E.state.transmissionRenderTarget[Q.id],$=Q.viewport||ht;F.setSize($.z*R.transmissionResolutionScale,$.w*R.transmissionResolutionScale);let K=R.getRenderTarget(),pt=R.getActiveCubeFace(),Ft=R.getActiveMipmapLevel();R.setRenderTarget(F),R.getClearColor(se),ce=R.getClearAlpha(),ce<1&&R.setClearColor(16777215,.5),R.clear(),$t&&Lt.render(ot);let ee=R.toneMapping;R.toneMapping=ri;let oe=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),E.setupLightsView(Q),gt===!0&&J.setGlobalState(R.clippingPlanes,Q),Ss(C,ot,Q),it.updateMultisampleRenderTarget(F),it.updateRenderTargetMipmap(F),Qt.has("WEBGL_multisampled_render_to_texture")===!1){let Tt=!1;for(let jt=0,Zt=H.length;jt<Zt;jt++){let xe=H[jt],{object:Pe,geometry:en,material:Wt,group:Mn}=xe;if(Wt.side===xn&&Pe.layers.test(Q.layers)){let Ee=Wt.side;Wt.side=Tn,Wt.needsUpdate=!0,on(Pe,ot,Q,en,Wt,Mn),Wt.side=Ee,Wt.needsUpdate=!0,Tt=!0}}Tt===!0&&(it.updateMultisampleRenderTarget(F),it.updateRenderTargetMipmap(F))}R.setRenderTarget(K,pt,Ft),R.setClearColor(se,ce),oe!==void 0&&(Q.viewport=oe),R.toneMapping=ee}function Ss(C,H,ot){let Q=H.isScene===!0?H.overrideMaterial:null;for(let S=0,F=C.length;S<F;S++){let $=C[S],{object:K,geometry:pt,group:Ft}=$,ee=$.material;ee.allowOverride===!0&&Q!==null&&(ee=Q),K.layers.test(ot.layers)&&on(K,H,ot,pt,ee,Ft)}}function on(C,H,ot,Q,S,F){N!==null&&S.isNodeMaterial&&N.setObject(C,S),C.onBeforeRender(R,H,ot,Q,S,F),C.modelViewMatrix.multiplyMatrices(ot.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),S.onBeforeRender(R,H,ot,Q,C,F),S.transparent===!0&&S.side===xn&&S.forceSinglePass===!1?(S.side=Tn,S.needsUpdate=!0,R.renderBufferDirect(ot,H,Q,S,C,F),S.side=xi,S.needsUpdate=!0,R.renderBufferDirect(ot,H,Q,S,C,F),S.side=xn):R.renderBufferDirect(ot,H,Q,S,C,F),C.onAfterRender(R,H,ot,Q,S,F)}function ki(C,H,ot){H.isScene!==!0&&(H=Ut);let Q=Y.get(C),S=E.state.lights,F=E.state.shadowsArray,$=S.state.version,K=tt.getParameters(C,S.state,F,H,ot,E.state.lightProbeGridArray),pt=tt.getProgramCacheKey(K),Ft=Q.programs;Q.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?H.environment:null,Q.fog=H.fog;let ee=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;Q.envMap=Et.get(C.envMap||Q.environment,ee),Q.envMapRotation=Q.environment!==null&&C.envMap===null?H.environmentRotation:C.envMapRotation,Ft===void 0&&(C.addEventListener("dispose",Pn),Ft=new Map,Q.programs=Ft);let oe=Ft.get(pt);if(oe!==void 0){if(Q.currentProgram===oe&&Q.lightsStateVersion===$)return Gi(C,K),oe}else K.uniforms=tt.getUniforms(C),N!==null&&C.isNodeMaterial&&N.build(C,ot,K),C.onBeforeCompile(K,R),oe=tt.acquireProgram(K,pt),Ft.set(pt,oe),Q.uniforms=K.uniforms;let Tt=Q.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Tt.clippingPlanes=J.uniform),Gi(C,K),Q.needsLights=Ah(C),Q.lightsStateVersion=$,Q.needsLights&&(Tt.ambientLightColor.value=S.state.ambient,Tt.lightProbe.value=S.state.probe,Tt.sunLights.value=S.state.sun,Tt.sunLightShadows.value=S.state.sunShadow,Tt.directionalLights.value=S.state.directional,Tt.directionalLightShadows.value=S.state.directionalShadow,Tt.spotLights.value=S.state.spot,Tt.spotLightShadows.value=S.state.spotShadow,Tt.rectAreaLights.value=S.state.rectArea,Tt.ltc_1.value=S.state.rectAreaLTC1,Tt.ltc_2.value=S.state.rectAreaLTC2,Tt.pointLights.value=S.state.point,Tt.pointLightShadows.value=S.state.pointShadow,Tt.hemisphereLights.value=S.state.hemi,Tt.sunShadowMatrix.value=S.state.sunShadowMatrix,Tt.sunShadowCascade.value=S.state.sunShadowCascade,Tt.directionalShadowMatrix.value=S.state.directionalShadowMatrix,Tt.spotLightMatrix.value=S.state.spotLightMatrix,Tt.spotLightMap.value=S.state.spotLightMap,Tt.pointShadowMatrix.value=S.state.pointShadowMatrix),Q.lightProbeGrid=E.state.lightProbeGridArray.length>0,Q.currentProgram=oe,Q.uniformsList=null,oe}function rr(C){if(C.uniformsList===null){let H=C.currentProgram.getUniforms();C.uniformsList=qr.seqWithValue(H.seq,C.uniforms)}return C.uniformsList}function Gi(C,H){let ot=Y.get(C);ot.outputColorSpace=H.outputColorSpace,ot.batching=H.batching,ot.batchingColor=H.batchingColor,ot.instancing=H.instancing,ot.instancingColor=H.instancingColor,ot.instancingMorph=H.instancingMorph,ot.skinning=H.skinning,ot.morphTargets=H.morphTargets,ot.morphNormals=H.morphNormals,ot.morphColors=H.morphColors,ot.morphTargetsCount=H.morphTargetsCount,ot.numClippingPlanes=H.numClippingPlanes,ot.numIntersection=H.numClipIntersection,ot.vertexAlphas=H.vertexAlphas,ot.vertexTangents=H.vertexTangents,ot.toneMapping=H.toneMapping}function oo(C,H){if(C.length===0)return null;if(C.length===1)return C[0].texture!==null?C[0]:null;v.setFromMatrixPosition(H.matrixWorld);for(let ot=0,Q=C.length;ot<Q;ot++){let S=C[ot];if(S.texture!==null&&S.boundingBox.containsPoint(v))return S}return null}function tn(C,H,ot,Q,S){H.isScene!==!0&&(H=Ut),it.resetTextureUnits();let F=H.fog,$=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial?H.environment:null,K=at===null?R.outputColorSpace:at.isXRRenderTarget===!0?at.texture.colorSpace:ye.workingColorSpace,pt=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial&&!Q.envMap||Q.isMeshPhongMaterial&&!Q.envMap,Ft=Et.get(Q.envMap||$,pt),ee=Q.vertexColors===!0&&!!ot.attributes.color&&ot.attributes.color.itemSize===4,oe=!!ot.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),Tt=!!ot.morphAttributes.position,jt=!!ot.morphAttributes.normal,Zt=!!ot.morphAttributes.color,xe=ri;Q.toneMapped&&(at===null||at.isXRRenderTarget===!0)&&(xe=R.toneMapping);let Pe=ot.morphAttributes.position||ot.morphAttributes.normal||ot.morphAttributes.color,en=Pe!==void 0?Pe.length:0,Wt=Y.get(Q),Mn=E.state.lights;if(gt===!0&&(vt===!0||C!==ct)){let Be=C===ct&&Q.id===q;J.setState(Q,C,Be)}let Ee=!1;Q.version===Wt.__version?(Wt.needsLights&&Wt.lightsStateVersion!==Mn.state.version||Wt.outputColorSpace!==K||S.isBatchedMesh&&Wt.batching===!1||!S.isBatchedMesh&&Wt.batching===!0||S.isBatchedMesh&&Wt.batchingColor===!0&&S._colorsTexture===null||S.isBatchedMesh&&Wt.batchingColor===!1&&S._colorsTexture!==null||S.isInstancedMesh&&Wt.instancing===!1||!S.isInstancedMesh&&Wt.instancing===!0||S.isSkinnedMesh&&Wt.skinning===!1||!S.isSkinnedMesh&&Wt.skinning===!0||S.isInstancedMesh&&Wt.instancingColor===!0&&S.instanceColor===null||S.isInstancedMesh&&Wt.instancingColor===!1&&S.instanceColor!==null||S.isInstancedMesh&&Wt.instancingMorph===!0&&S.morphTexture===null||S.isInstancedMesh&&Wt.instancingMorph===!1&&S.morphTexture!==null||Wt.envMap!==Ft||Q.fog===!0&&Wt.fog!==F||Wt.numClippingPlanes!==void 0&&(Wt.numClippingPlanes!==J.numPlanes||Wt.numIntersection!==J.numIntersection)||Wt.vertexAlphas!==ee||Wt.vertexTangents!==oe||Wt.morphTargets!==Tt||Wt.morphNormals!==jt||Wt.morphColors!==Zt||Wt.toneMapping!==xe||Wt.morphTargetsCount!==en||!!Wt.lightProbeGrid!=E.state.lightProbeGridArray.length>0)&&(Ee=!0):(Ee=!0,Wt.__version=Q.version);let Vn=Wt.currentProgram;Ee===!0&&(Vn=ki(Q,H,S),N&&Q.isNodeMaterial&&N.onUpdateProgram(Q,Vn,Wt));let li=!1,Vi=!1,or=!1,Ue=Vn.getUniforms(),Ye=Wt.uniforms;if(T.useProgram(Vn.program)&&(li=!0,Vi=!0,or=!0),Q.id!==q&&(q=Q.id,Vi=!0),Wt.needsLights){let Be=oo(E.state.lightProbeGridArray,S);Wt.lightProbeGrid!==Be&&(Wt.lightProbeGrid=Be,Vi=!0)}if(li||ct!==C){T.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),Ue.setValue(U,"projectionMatrix",C.projectionMatrix),Ue.setValue(U,"viewMatrix",C.matrixWorldInverse);let Xi=Ue.map.cameraPosition;Xi!==void 0&&Xi.setValue(U,Pt.setFromMatrixPosition(C.matrixWorld)),L.logarithmicDepthBuffer&&Ue.setValue(U,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&Ue.setValue(U,"isOrthographic",C.isOrthographicCamera===!0),ct!==C&&(ct=C,Vi=!0,or=!0)}if(Wt.needsLights&&(Mn.state.sunShadowMap.length>0&&Ue.setValue(U,"sunShadowMap",Mn.state.sunShadowMap,it),Mn.state.directionalShadowMap.length>0&&Ue.setValue(U,"directionalShadowMap",Mn.state.directionalShadowMap,it),Mn.state.spotShadowMap.length>0&&Ue.setValue(U,"spotShadowMap",Mn.state.spotShadowMap,it),Mn.state.pointShadowMap.length>0&&Ue.setValue(U,"pointShadowMap",Mn.state.pointShadowMap,it)),S.isSkinnedMesh){Ue.setOptional(U,S,"bindMatrix"),Ue.setOptional(U,S,"bindMatrixInverse");let Be=S.skeleton;Be&&(Be.boneTexture===null&&Be.computeBoneTexture(),Ue.setValue(U,"boneTexture",Be.boneTexture,it))}S.isBatchedMesh&&(Ue.setOptional(U,S,"batchingTexture"),Ue.setValue(U,"batchingTexture",S._matricesTexture,it),Ue.setOptional(U,S,"batchingIdTexture"),Ue.setValue(U,"batchingIdTexture",S._indirectTexture,it),Ue.setOptional(U,S,"batchingColorTexture"),S._colorsTexture!==null&&Ue.setValue(U,"batchingColorTexture",S._colorsTexture,it));let Wi=ot.morphAttributes;if((Wi.position!==void 0||Wi.normal!==void 0||Wi.color!==void 0)&&O.update(S,ot,Vn),(Vi||Wt.receiveShadow!==S.receiveShadow)&&(Wt.receiveShadow=S.receiveShadow,Ue.setValue(U,"receiveShadow",S.receiveShadow)),(Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial)&&Q.envMap===null&&H.environment!==null&&(Ye.envMapIntensity.value=H.environmentIntensity),Ye.dfgLUT!==void 0&&(Ye.dfgLUT.value=Db()),Vi){if(Ue.setValue(U,"toneMappingExposure",R.toneMappingExposure),Wt.needsLights&&Th(Ye,or),F&&Q.fog===!0&&k.refreshFogUniforms(Ye,F),k.refreshMaterialUniforms(Ye,Q,dt,nt,E.state.transmissionRenderTarget[C.id]),Wt.needsLights&&Wt.lightProbeGrid){let Be=Wt.lightProbeGrid;Ye.probesSH.value=Be.texture,Ye.probesMin.value.copy(Be.boundingBox.min),Ye.probesMax.value.copy(Be.boundingBox.max),Ye.probesResolution.value.copy(Be.resolution)}qr.upload(U,rr(Wt),Ye,it)}if(Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(qr.upload(U,rr(Wt),Ye,it),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&Ue.setValue(U,"center",S.center),Ue.setValue(U,"modelViewMatrix",S.modelViewMatrix),Ue.setValue(U,"normalMatrix",S.normalMatrix),Ue.setValue(U,"modelMatrix",S.matrixWorld),Q.uniformsGroups!==void 0){let Be=Q.uniformsGroups;for(let Xi=0,ar=Be.length;Xi<ar;Xi++){let kd=Be[Xi];_t.update(kd,Vn),_t.bind(kd,Vn)}}return Vn}function Th(C,H){C.ambientLightColor.needsUpdate=H,C.lightProbe.needsUpdate=H,C.sunLights.needsUpdate=H,C.sunLightShadows.needsUpdate=H,C.directionalLights.needsUpdate=H,C.directionalLightShadows.needsUpdate=H,C.pointLights.needsUpdate=H,C.pointLightShadows.needsUpdate=H,C.spotLights.needsUpdate=H,C.spotLightShadows.needsUpdate=H,C.rectAreaLights.needsUpdate=H,C.hemisphereLights.needsUpdate=H}function Ah(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return at},this.setRenderTargetTextures=function(C,H,ot){let Q=Y.get(C);Q.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,Q.__autoAllocateDepthBuffer===!1&&(Q.__useRenderToTexture=!1),Y.get(C.texture).__webglTexture=H,Y.get(C.depthTexture).__webglTexture=Q.__autoAllocateDepthBuffer?void 0:ot,Q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,H){let ot=Y.get(C);ot.__webglFramebuffer=H,ot.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(C,H=0,ot=0){at=C,X=H,z=ot;let Q=null,S=!1,F=!1;if(C){let K=Y.get(C);if(K.__useDefaultFramebuffer!==void 0){T.bindFramebuffer(U.FRAMEBUFFER,K.__webglFramebuffer),ht.copy(C.viewport),Dt.copy(C.scissor),zt=C.scissorTest,T.viewport(ht),T.scissor(Dt),T.setScissorTest(zt),q=-1;return}else if(K.__webglFramebuffer===void 0)it.setupRenderTarget(C);else if(K.__hasExternalTextures)it.rebindTextures(C,Y.get(C.texture).__webglTexture,Y.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let ee=C.depthTexture;if(K.__boundDepthTexture!==ee){if(ee!==null&&Y.has(ee)&&(C.width!==ee.image.width||C.height!==ee.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");it.setupDepthRenderbuffer(C)}}let pt=C.texture;(pt.isData3DTexture||pt.isDataArrayTexture||pt.isCompressedArrayTexture)&&(F=!0);let Ft=Y.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Ft[H])?Q=Ft[H][ot]:Q=Ft[H],S=!0):C.samples>0&&it.useMultisampledRTT(C)===!1?Q=Y.get(C).__webglMultisampledFramebuffer:Array.isArray(Ft)?Q=Ft[ot]:Q=Ft,ht.copy(C.viewport),Dt.copy(C.scissor),zt=C.scissorTest}else ht.copy(Ot).multiplyScalar(dt).floor(),Dt.copy(j).multiplyScalar(dt).floor(),zt=te;if(ot!==0&&(Q=B),T.bindFramebuffer(U.FRAMEBUFFER,Q)&&T.drawBuffers(C,Q),T.viewport(ht),T.scissor(Dt),T.setScissorTest(zt),S){let K=Y.get(C.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+H,K.__webglTexture,ot)}else if(F){let K=H;for(let pt=0;pt<C.textures.length;pt++){let Ft=Y.get(C.textures[pt]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+pt,Ft.__webglTexture,ot,K)}}else if(C!==null&&ot!==0){let K=Y.get(C.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,K.__webglTexture,ot)}q=-1};function ao(C){let H=Y.get(C);return(H.__readFormat!==C.format||H.__readType!==C.type)&&(H.__readFormat=C.format,H.__readType=C.type,H.__formatReadable=L.textureFormatReadable(C.format),H.__typeReadable=L.textureTypeReadable(C.type)),H}this.readRenderTargetPixels=function(C,H,ot,Q,S,F,$,K=0){if(!(C&&C.isWebGLRenderTarget)){ae("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let pt=Y.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&$!==void 0&&(pt=pt[$]),pt){T.bindFramebuffer(U.FRAMEBUFFER,pt);try{let Ft=C.textures[K],ee=Ft.format,oe=Ft.type;C.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+K);let Tt=ao(Ft);if(Tt.__formatReadable===!1){ae("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Tt.__typeReadable===!1){ae("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=C.width-Q&&ot>=0&&ot<=C.height-S&&U.readPixels(H,ot,Q,S,bt.convert(ee),bt.convert(oe),F)}finally{let Ft=at!==null?Y.get(at).__webglFramebuffer:null;T.bindFramebuffer(U.FRAMEBUFFER,Ft)}}},this.readRenderTargetPixelsAsync=async function(C,H,ot,Q,S,F,$,K=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let pt=Y.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&$!==void 0&&(pt=pt[$]),pt)if(H>=0&&H<=C.width-Q&&ot>=0&&ot<=C.height-S){T.bindFramebuffer(U.FRAMEBUFFER,pt);let Ft=C.textures[K],ee=Ft.format,oe=Ft.type;C.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+K);let Tt=ao(Ft);if(Tt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Tt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let jt=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,jt),U.bufferData(U.PIXEL_PACK_BUFFER,F.byteLength,U.STREAM_READ),U.readPixels(H,ot,Q,S,bt.convert(ee),bt.convert(oe),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null);let Zt=at!==null?Y.get(at).__webglFramebuffer:null;T.bindFramebuffer(U.FRAMEBUFFER,Zt);let xe=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await cp(U,xe,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,jt),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,F),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(jt),U.deleteSync(xe),F}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,H=null,ot=0){let Q=Math.pow(2,-ot),S=Math.floor(C.image.width*Q),F=Math.floor(C.image.height*Q),$=H!==null?H.x:0,K=H!==null?H.y:0;it.setTexture2D(C,0),U.copyTexSubImage2D(U.TEXTURE_2D,ot,0,0,$,K,S,F),T.unbindTexture()},this.copyTextureToTexture=function(C,H,ot=null,Q=null,S=0,F=0){let $,K,pt,Ft,ee,oe,Tt,jt,Zt,xe=C.isCompressedTexture?C.mipmaps[F]:C.image;if(ot!==null)$=ot.max.x-ot.min.x,K=ot.max.y-ot.min.y,pt=ot.isBox3?ot.max.z-ot.min.z:1,Ft=ot.min.x,ee=ot.min.y,oe=ot.isBox3?ot.min.z:0;else{let Ye=Math.pow(2,-S);$=Math.floor(xe.width*Ye),K=Math.floor(xe.height*Ye),C.isDataArrayTexture?pt=xe.depth:C.isData3DTexture?pt=Math.floor(xe.depth*Ye):pt=1,Ft=0,ee=0,oe=0}Q!==null?(Tt=Q.x,jt=Q.y,Zt=Q.z):(Tt=0,jt=0,Zt=0);let Pe=bt.convert(H.format),en=bt.convert(H.type),Wt;H.isData3DTexture?(it.setTexture3D(H,0),Wt=U.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(it.setTexture2DArray(H,0),Wt=U.TEXTURE_2D_ARRAY):(it.setTexture2D(H,0),Wt=U.TEXTURE_2D),T.activeTexture(U.TEXTURE0),T.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,H.flipY),T.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),T.pixelStorei(U.UNPACK_ALIGNMENT,H.unpackAlignment);let Mn=T.getParameter(U.UNPACK_ROW_LENGTH),Ee=T.getParameter(U.UNPACK_IMAGE_HEIGHT),Vn=T.getParameter(U.UNPACK_SKIP_PIXELS),li=T.getParameter(U.UNPACK_SKIP_ROWS),Vi=T.getParameter(U.UNPACK_SKIP_IMAGES);T.pixelStorei(U.UNPACK_ROW_LENGTH,xe.width),T.pixelStorei(U.UNPACK_IMAGE_HEIGHT,xe.height),T.pixelStorei(U.UNPACK_SKIP_PIXELS,Ft),T.pixelStorei(U.UNPACK_SKIP_ROWS,ee),T.pixelStorei(U.UNPACK_SKIP_IMAGES,oe);let or=C.isDataArrayTexture||C.isData3DTexture,Ue=H.isDataArrayTexture||H.isData3DTexture;if(C.isDepthTexture){let Ye=Y.get(C),Wi=Y.get(H),Be=Y.get(Ye.__renderTarget),Xi=Y.get(Wi.__renderTarget);T.bindFramebuffer(U.READ_FRAMEBUFFER,Be.__webglFramebuffer),T.bindFramebuffer(U.DRAW_FRAMEBUFFER,Xi.__webglFramebuffer);for(let ar=0;ar<pt;ar++)or&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Y.get(C).__webglTexture,S,oe+ar),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Y.get(H).__webglTexture,F,Zt+ar)),U.blitFramebuffer(Ft,ee,$,K,Tt,jt,$,K,U.DEPTH_BUFFER_BIT,U.NEAREST);T.bindFramebuffer(U.READ_FRAMEBUFFER,null),T.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(S!==0||C.isRenderTargetTexture||Y.has(C)){let Ye=Y.get(C),Wi=Y.get(H);T.bindFramebuffer(U.READ_FRAMEBUFFER,P),T.bindFramebuffer(U.DRAW_FRAMEBUFFER,G);for(let Be=0;Be<pt;Be++)or?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ye.__webglTexture,S,oe+Be):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Ye.__webglTexture,S),Ue?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Wi.__webglTexture,F,Zt+Be):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Wi.__webglTexture,F),S!==0?U.blitFramebuffer(Ft,ee,$,K,Tt,jt,$,K,U.COLOR_BUFFER_BIT,U.NEAREST):Ue?U.copyTexSubImage3D(Wt,F,Tt,jt,Zt+Be,Ft,ee,$,K):U.copyTexSubImage2D(Wt,F,Tt,jt,Ft,ee,$,K);T.bindFramebuffer(U.READ_FRAMEBUFFER,null),T.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Ue?C.isDataTexture||C.isData3DTexture?U.texSubImage3D(Wt,F,Tt,jt,Zt,$,K,pt,Pe,en,xe.data):H.isCompressedArrayTexture?U.compressedTexSubImage3D(Wt,F,Tt,jt,Zt,$,K,pt,Pe,xe.data):U.texSubImage3D(Wt,F,Tt,jt,Zt,$,K,pt,Pe,en,xe):C.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,F,Tt,jt,$,K,Pe,en,xe.data):C.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,F,Tt,jt,xe.width,xe.height,Pe,xe.data):U.texSubImage2D(U.TEXTURE_2D,F,Tt,jt,$,K,Pe,en,xe);T.pixelStorei(U.UNPACK_ROW_LENGTH,Mn),T.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Ee),T.pixelStorei(U.UNPACK_SKIP_PIXELS,Vn),T.pixelStorei(U.UNPACK_SKIP_ROWS,li),T.pixelStorei(U.UNPACK_SKIP_IMAGES,Vi),F===0&&H.generateMipmaps&&U.generateMipmap(Wt),T.unbindTexture()},this.initRenderTarget=function(C){Y.get(C).__webglFramebuffer===void 0&&it.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?it.setTextureCube(C,0):C.isData3DTexture?it.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?it.setTexture2DArray(C,0):it.setTexture2D(C,0),T.unbindTexture()},this.resetState=function(){X=0,z=0,at=null,T.reset(),Ct.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ii}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ye._getDrawingBufferColorSpace(t),e.unpackColorSpace=ye._getUnpackColorSpace()}};var Zr={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var Hn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Nb=new os(-1,1,1,-1,0,1),Ku=class extends pe{constructor(){super(),this.setAttribute("position",new Jt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Jt([0,2,0,0,2,0],2))}},Ub=new Ku,fs=class{constructor(t){this._mesh=new mt(Ub,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,Nb)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var Vc=class extends Hn{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof Ne?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Kn.clone(t.uniforms),this.material=new Ne({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new fs(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var pa=class extends Hn{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Wc=class extends Hn{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var Xc=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new yt);this._width=n.width,this._height=n.height,e=new Ve(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Qe}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Vc(Zr),this.copyPass.material.blending=Yn,this.timer=new Zo}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),o.needsSwap){if(n){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}pa!==void 0&&(o instanceof pa?n=!0:o instanceof Wc&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new yt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var qc=class extends Hn{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new It}render(t,e,n){let s=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=s}};var qp={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new It(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var Jr=class i extends Hn{constructor(t,e=1,n,s){super(),this.strength=e,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new yt(t.x,t.y):new yt(256,256),this.clearColor=new It(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Ve(r,o,{type:Qe,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let f=new Ve(r,o,{type:Qe,depthBuffer:!1});f.texture.name="UnrealBloomPass.h"+h,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);let u=new Ve(r,o,{type:Qe,depthBuffer:!1});u.texture.name="UnrealBloomPass.v"+h,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),r=Math.round(r/2),o=Math.round(o/2)}let a=qp;this.highPassUniforms=Kn.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Ne({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new yt(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Kn.clone(Zr.uniforms),this.blendMaterial=new Ne({uniforms:this.copyUniforms,vertexShader:Zr.vertexShader,fragmentShader:Zr.fragmentShader,premultipliedAlpha:!0,blending:zn,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new It,this._oldClearAlpha=1,this._basic=new Ce,this._fsQuad=new fs(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new yt(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(t){let e=[],n=t/3;for(let o=0;o<t;o++)e.push(.39894*Math.exp(-.5*o*o/(n*n))/n);let s=[],r=[];for(let o=1;o<t;o+=2){let a=e[o],l=o+1<t?e[o+1]:0,c=a+l;s.push((o*a+(o+1)*l)/c),r.push(c)}return new Ne({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new yt(.5,.5)},direction:{value:new yt(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(t){return new Ne({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};Jr.BlurDirectionX=new yt(1,0);Jr.BlurDirectionY=new yt(0,1);var ma={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var ga=class extends Hn{constructor(){super(),this.isOutputPass=!0,this.uniforms=Kn.clone(ma.uniforms),this.material=new Br({name:ma.name,uniforms:this.uniforms,vertexShader:ma.vertexShader,fragmentShader:ma.fragmentShader}),this._fsQuad=new fs(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},ye.getTransfer(this._outputColorSpace)===Re&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Ko?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===jo?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Qo?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Fi?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===ea?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===na?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===ta&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var xa=new I;function jn(i,t,e,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;xa.copy(t),xa[n]=0,xa.normalize();let c=.5*o/(o+a),h=1-xa.angleTo(i)/l;return Math.sign(xa[e])===1?h*c:a/(o+a)+c+c*(1-h)}var ps=class i extends me{constructor(t=1,e=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new I,c=new I,h=new I(t,e,n).divideScalar(2).subScalar(r),f=this.attributes.position.array,u=this.attributes.normal.array,d=this.attributes.uv.array,g=f.length/6,b=new I,p=.5/o;for(let m=0,M=0;m<f.length;m+=3,M+=2)switch(l.fromArray(f,m),c.copy(l),c.x-=Math.sign(c.x)*p,c.y-=Math.sign(c.y)*p,c.z-=Math.sign(c.z)*p,c.normalize(),f[m+0]=h.x*Math.sign(l.x)+c.x*r,f[m+1]=h.y*Math.sign(l.y)+c.y*r,f[m+2]=h.z*Math.sign(l.z)+c.z*r,u[m+0]=c.x,u[m+1]=c.y,u[m+2]=c.z,Math.floor(m/g)){case 0:b.set(1,0,0),d[M+0]=jn(b,c,"z","y",r,n),d[M+1]=1-jn(b,c,"y","z",r,e);break;case 1:b.set(-1,0,0),d[M+0]=1-jn(b,c,"z","y",r,n),d[M+1]=1-jn(b,c,"y","z",r,e);break;case 2:b.set(0,1,0),d[M+0]=1-jn(b,c,"x","z",r,t),d[M+1]=jn(b,c,"z","x",r,n);break;case 3:b.set(0,-1,0),d[M+0]=1-jn(b,c,"x","z",r,t),d[M+1]=1-jn(b,c,"z","x",r,n);break;case 4:b.set(0,0,1),d[M+0]=1-jn(b,c,"x","y",r,t),d[M+1]=1-jn(b,c,"y","x",r,e);break;case 5:b.set(0,0,-1),d[M+0]=jn(b,c,"x","y",r,t),d[M+1]=1-jn(b,c,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};var $p=new Map;function et(i,{rough:t=.85,metal:e=0,emissive:n=null,emissiveIntensity:s=1,opacity:r=1}={}){let o=[i,t,e,n,s,r].join("|"),a=$p.get(o);return a||(a=new de({color:i,roughness:t,metalness:e}),n&&(a.emissive=new It(n),a.emissiveIntensity=s),r<1&&(a.transparent=!0,a.opacity=r),$p.set(o,a)),a}function Rt(i,t,e,n,{r:s=.02}={}){let r=Math.max(0,Math.min(s,Math.min(i,t,e)/2-.001)),o=r>.002?new ps(i,t,e,2,r):new me(i,t,e);return o.translate(0,t/2,0),new mt(o,n)}function re(i,t,e,n,s=28){let r=new ze(i,t,e,s);return r.translate(0,e/2,0),new mt(r,n)}function rt(i,t=0,e=0,n=0){return i.position.set(t,e,n),i}function Bi(i){let t=i>>>0||1;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var Yp=2.4;function jp(i,t){let e=document.createElement("canvas");e.width=e.height=i,t(e.getContext("2d"),i);let n=new hn(e);return n.wrapS=n.wrapT=Ki,n.colorSpace=qe,n.anisotropy=8,n}function Qp(i,t){let e=new It(i),n={};return e.getHSL(n),e.setHSL(n.h,n.s,Math.min(1,Math.max(0,n.l+t))),`#${e.getHexString()}`}function Zp(i){return jp(1024,(t,e)=>{let n=Bi(i.length*97+i.charCodeAt(3)),s=16,r=e/s;for(let o=0;o<s;o++){let a=-n()*e*.5;for(;a<e;){let l=e*(.35+n()*.35);t.fillStyle=Qp(i,(n()-.5)*.09),t.fillRect(a,o*r,l,r),t.fillStyle="rgba(0,0,0,0.28)",t.fillRect(a,o*r,1.5,r),t.strokeStyle="rgba(0,0,0,0.05)";for(let c=0;c<3;c++){let h=o*r+n()*r;t.beginPath(),t.moveTo(a,h),t.lineTo(a+l,h+(n()-.5)*3),t.stroke()}a+=l}t.fillStyle="rgba(0,0,0,0.3)",t.fillRect(0,o*r,e,1.5)}})}function Jp(i,t,e){return jp(512,(n,s)=>{let r=Bi(t*31+i.charCodeAt(2)),o=s/t;n.fillStyle=e,n.fillRect(0,0,s,s);for(let a=0;a<t;a++)for(let l=0;l<t;l++)n.fillStyle=Qp(i,(r()-.5)*.05),n.fillRect(a*o+2,l*o+2,o-4,o-4)})}var Kp={oak:()=>Zp("#c7a47c"),walnut:()=>Zp("#94705a"),tile:()=>Jp("#d5dade",4,"#aab0b8"),stone:()=>Jp("#a2a7ae",3,"#7c828b")},ju=new Map;function Fb(i){let t=Kp[i]?i:"oak";return ju.has(t)||ju.set(t,new de({map:Kp[t](),roughness:t==="tile"||t==="stone"?.55:.75})),ju.get(t)}function t0(i,t){let e=new En(i.w,i.d);e.rotateX(-Math.PI/2),e.translate(i.x+i.w/2,0,i.z+i.d/2);let n=e.attributes.position,s=e.attributes.uv;for(let o=0;o<n.count;o++)s.setXY(o,n.getX(o)/Yp,n.getZ(o)/Yp);let r=new mt(e,Fb(t));return r.receiveShadow=!0,r}function Me(i,t={}){return i.replace(/\{(\w+)\}/g,(e,n)=>t[n]??e)}var e0=["ceiling","pendant","spots","floor","table","strip"],$c=["north","south","east","west"],Qu=class extends Error{};var nT={smartlife:{name:"Smart Life",short:"Smart Life"},homeassistant:{name:"Home Assistant",short:"Home Assistant"},hue:{name:"Philips Hue",short:"Hue"},homebridge:{name:"Homebridge",short:"Homebridge"},homekit:{name:"Apple Home",short:"Apple Home"},roborock:{name:"Roborock",short:"Roborock"},tv:{name:Me("TVs"),short:Me("TV")}};var Ob=["classic","slim","full","spiral"],Bb=["green","blue","frosted","white","silver","gold"],zb=["classic","silver","candy","rainbow","none"],Hb=["star","snowflake","none"],kb=["swag","straight","curtain"],n0=["multi","warm","cool","blue","icy","red","green","purple"],i0=["steady","twinkle","chase","fade"],Gb={classic:.6,slim:.36,full:.78,spiral:.5},zi=(i,t,e)=>t.includes(i)?i:e;function Vb(i=new Date){let t=i.getMonth(),e=i.getDate();return t===10&&e>=15||t===11||t===0&&e<=20}function Wb(i,t){if(i.tree&&typeof i.tree=="object"){let e=i.tree,n=zi(e.style,Ob,"classic"),s=ms(e.height,.4,Math.max(.6,t-.1),Math.min(1.8,t-.3));return{kind:"tree",style:n,height:s,width:ms(e.width,.25,3,Math.round(s*Gb[n]*100)/100),color:zi(e.color,Bb,"green"),ornaments:zi(e.ornaments,zb,n==="spiral"?"none":"classic"),topper:zi(e.topper,Hb,"star"),gifts:e.gifts!==!1,lights:zi(e.lights,n0,"multi"),effect:zi(e.effect,i0,"twinkle")}}if(i.garland&&typeof i.garland=="object"){let e=i.garland;return{kind:"garland",style:zi(e.style,kb,"swag"),length:ms(i.length,.4,20,2.4),drop:ms(e.drop,.2,Math.max(.3,t-.4),Math.min(1.1,t*.45)),lights:zi(e.lights,n0,"warm"),effect:zi(e.effect,i0,"steady")}}return null}function s0(i,t,[e,n]){let r=[{d:n-i.z,pos:[e,i.z],rot:0,n:[0,1]},{d:i.z+i.d-n,pos:[e,i.z+i.d],rot:180,n:[0,-1]},{d:e-i.x,pos:[i.x,n],rot:90,n:[1,0]},{d:i.x+i.w-e,pos:[i.x+i.w,n],rot:-90,n:[-1,0]}].reduce((d,g)=>g.d<d.d?g:d),o=r.n[0]?1:0,a=o?i.z:i.x,l=o?i.z+i.d:i.x+i.w,c=[...r.pos];c[o]=Math.min(l-.15,Math.max(a+.15,c[o]));let h=[c[0]-r.n[0]*.1,c[1]-r.n[1]*.1],f=t.some(d=>d!==i&&d.level===i.level&&h[0]>d.x&&h[0]<d.x+d.w&&h[1]>d.z&&h[1]<d.z+d.d),u=(f?.05:.1)+.002;return{pos:[c[0]+r.n[0]*u,c[1]+r.n[1]*u],rot:r.rot,interior:f,out:[-r.n[0],-r.n[1]]}}var _a=.3;function Xb(i){let t=Array.isArray(i?.levels)?i.levels.filter(e=>e&&typeof e.id=="string"&&e.id):[];return t.length?t:[{id:"main",name:Me("Ground floor")}]}function We(i,t){if(!i)throw new Qu(t)}var ms=(i,t,e,n)=>Number.isFinite(i)?Math.min(e,Math.max(t,i)):n,Xs=i=>Array.isArray(i)&&i.length===2&&i.every(Number.isFinite);function r0(i){We(i&&typeof i=="object",Me("Plan must be a JSON object")),We(Array.isArray(i.rooms)&&i.rooms.length>0,Me('Plan needs at least one room in "rooms"'));let t=new Set,e=(x,_)=>{We(typeof x=="string"&&x,_),We(!t.has(x),Me('Duplicate id "{id}"',{id:x})),t.add(x)},n=i.wallHeight??2.6,s=new Set,r=0,o=Xb(i).map(x=>{We(!s.has(x.id),Me('Duplicate floor id "{id}"',{id:x.id})),s.add(x.id);let _=Number.isFinite(x.wallHeight)&&x.wallHeight>0?x.wallHeight:n,A={id:x.id,name:x.name||x.id,wallHeight:_,elevation:r};return r+=_+_a,A}),a=o[0].id,l=(x,_)=>x.level==null?a:(We(s.has(x.level),_(x.level)),x.level),c=i.rooms.map(x=>{e(x.id,Me('A room is missing an "id"')),We(Array.isArray(x.rect)&&x.rect.length===4&&x.rect.every(Number.isFinite),Me('Room "{id}" needs "rect": [x, z, width, depth]',{id:x.id}));let[_,A,R,D]=x.rect;We(R>0&&D>0,Me('Room "{id}" has an empty rect',{id:x.id}));let N=l(x,B=>Me('Room "{id}" is on unknown floor "{floor}"',{id:x.id,floor:B}));return{id:x.id,name:x.name||x.id,x:_,z:A,w:R,d:D,floor:x.floor||"oak",level:N}}),h=new Set(c.map(x=>x.id)),f=new Map(c.map(x=>[x.id,x.level])),u=(i.openings||[]).map((x,_)=>{We(Xs(x.from)&&Xs(x.to),Me('Opening #{n} needs "from" and "to" points',{n:_+1})),We(x.from[0]===x.to[0]||x.from[1]===x.to[1],Me("Opening #{n} must be axis-aligned",{n:_+1}));let A=l(x,R=>Me('Opening #{n} is on unknown floor "{floor}"',{n:_+1,floor:R}));return{type:x.type||"door",from:x.from,to:x.to,sill:x.sill??.85,head:x.head??2.1,level:A}}),d=(i.lights||[]).filter(x=>x.seasonal!==!0||Vb()).map(x=>{e(x.id,Me('A light is missing an "id"')),We(h.has(x.room),Me('Light "{id}" refers to unknown room "{room}"',{id:x.id,room:x.room})),We(e0.includes(x.type),Me('Light "{id}" has unknown type "{type}" (use {types})',{id:x.id,type:x.type,types:e0.join(", ")})),We(Xs(x.pos),Me('Light "{id}" needs "pos": [x, z]',{id:x.id}));let _=c.find(N=>N.id===x.room),A=Wb(x,o.find(N=>N.id===_.level).wallHeight),R=x.outlet===!0&&!A,D=R||A?.kind==="garland";return{...x,name:x.name||x.id,rot:x.rot||0,outlet:R,festive:A,capabilities:R?[]:x.capabilities||[],level:f.get(x.room),...D?{mount:s0(_,c,x.pos)}:{}}}),g=(i.acs||[]).map(x=>(e(x.id,Me('An AC is missing an "id"')),We(h.has(x.room),Me('AC "{id}" refers to unknown room "{room}"',{id:x.id,room:x.room})),We(Xs(x.pos),Me('AC "{id}" needs "pos": [x, z]',{id:x.id})),We($c.includes(x.wall),Me('AC "{id}" needs "wall": one of {walls}',{id:x.id,walls:$c.join(", ")})),{...x,name:x.name||x.id,y:x.y??2.2,min:x.min??16,max:x.max??30,level:f.get(x.room)})),b=(i.cameras||[]).map(x=>{e(x.id,Me('A camera is missing an "id"')),We(h.has(x.room),Me('Camera "{id}" refers to unknown room "{room}"',{id:x.id,room:x.room})),We(Xs(x.pos),Me('Camera "{id}" needs "pos": [x, z]',{id:x.id})),We($c.includes(x.wall),Me('Camera "{id}" needs "wall": one of {walls}',{id:x.id,walls:$c.join(", ")}));let _=f.get(x.room),A=o.find(R=>R.id===_).wallHeight;return{...x,name:x.name||x.id,y:Math.min(x.y??A-.25,A-.08),aim:ms(x.aim,-80,80,0),tilt:ms(x.tilt,5,75,28),fov:ms(x.fov,40,110,78),level:_}}),p=(i.vacuums||[]).map(x=>{e(x.id,Me('A vacuum is missing an "id"')),We(h.has(x.room),Me('Vacuum "{id}" refers to unknown room "{room}"',{id:x.id,room:x.room})),We(Xs(x.pos),Me('Vacuum "{id}" needs "pos": [x, z]',{id:x.id}));let _=c.find(A=>A.id===x.room);return{...x,name:x.name||x.id,level:_.level,mount:s0(_,c,x.pos)}}),m=(i.tvs||[]).map(x=>(e(x.id,Me('A TV is missing an "id"')),We(h.has(x.room),Me('TV "{id}" refers to unknown room "{room}"',{id:x.id,room:x.room})),We(Xs(x.pos),Me('TV "{id}" needs "pos": [x, z]',{id:x.id})),{...x,name:x.name||x.id,rot:Number(x.rot)||0,width:ms(x.width,.5,3,1.22),wall:x.wall===!0,level:f.get(x.room)})),M=(i.scenes||[]).map(x=>(We(typeof x.id=="string"&&x.id,Me('A scene is missing an "id"')),{id:x.id,name:x.name||x.id,icon:x.icon||"sun",lights:x.lights||{},acs:x.acs||{},tvs:x.tvs||{},toggle:x.toggle===!0})),y=new Set(m.map(x=>x.id)),v=(i.furniture||[]).filter(x=>!(x.type==="tv"&&y.has(x.device))).map((x,_)=>{let A=l(x,D=>Me('Furniture #{n} is on unknown floor "{floor}"',{n:_+1,floor:D})),R=o.find(D=>D.id===A).wallHeight;return x.type==="stairs"&&x.height==null?{...x,level:A,height:R+_a}:{...x,level:A}}),w=x=>({minX:Math.min(...x.map(_=>_.x)),minZ:Math.min(...x.map(_=>_.z)),maxX:Math.max(...x.map(_=>_.x+_.w)),maxZ:Math.max(...x.map(_=>_.z+_.d))}),E=w(c);for(let x of o){let _=c.filter(A=>A.level===x.id);x.bounds=_.length?w(_):E}return{name:i.name||Me("Home"),wallHeight:n,interiorWallHeight:i.interiorWallHeight??1.25,camera:{azimuth:i.camera?.azimuth??34,elevation:i.camera?.elevation??47},outdoorTemp:i.outdoorTemp??27,levels:o,rooms:c,openings:u,furniture:v,lights:d,acs:g,cameras:b,vacuums:p,tvs:m,scenes:M,bounds:E}}var va=.2,qb=.1,o0=.14,td=1e-4,a0=.15,l0=.05,$b=.28,ya=i=>Math.round(i*1e3);function Yb(i){let t=new Map,e=(s,r)=>{let o=`${s}:${ya(r)}`;return t.has(o)||t.set(o,{axis:s,c:r,edges:[],openings:[]}),t.get(o)};for(let s of i.rooms)e("x",s.z).edges.push({a:s.x,b:s.x+s.w,inside:1}),e("x",s.z+s.d).edges.push({a:s.x,b:s.x+s.w,inside:-1}),e("z",s.x).edges.push({a:s.z,b:s.z+s.d,inside:1}),e("z",s.x+s.w).edges.push({a:s.z,b:s.z+s.d,inside:-1});for(let s of i.openings){let r=s.from[1]===s.to[1],o=r?`x:${ya(s.from[1])}`:`z:${ya(s.from[0])}`,a=t.get(o);if(!a)continue;let l=r?[s.from[0],s.to[0]]:[s.from[1],s.to[1]];a.openings.push({...s,a:Math.min(...l),b:Math.max(...l)})}let n=[];for(let s of t.values()){let r=[...new Set([...s.edges,...s.openings].flatMap(a=>[ya(a.a),ya(a.b)]))].sort((a,l)=>a-l).map(a=>a/1e3),o=[];for(let a=0;a<r.length-1;a++){let l=(r[a]+r[a+1])/2,c=s.edges.filter(u=>u.a<l&&l<u.b);if(!c.length)continue;let h={axis:s.axis,c:s.c,a:r[a],b:r[a+1],kind:c.length>1?"interior":"exterior",inside:c[0].inside,opening:s.openings.find(u=>u.a<l&&l<u.b)||null},f=o[o.length-1];f&&Math.abs(f.b-h.a)<td&&f.kind===h.kind&&f.inside===h.inside&&f.opening===h.opening?f.b=h.b:o.push(h)}o.forEach((a,l)=>{a.freeA=!(o[l-1]&&Math.abs(o[l-1].b-a.a)<td),a.freeB=!(o[l+1]&&Math.abs(o[l+1].a-a.b)<td)}),n.push(...o)}return n}function c0(i,t=i.levels[0]){let e=new kt,n=[],s=t.wallHeight,r=Math.min(i.interiorWallHeight,s),o=i.rooms.filter(x=>x.level===t.id),a=i.openings.filter(x=>x.level===t.id),{minX:l,minZ:c,maxX:h,maxZ:f}=t.bounds;if(t.elevation===0){let x=Rt(h-l+.7,.3,f-c+.7,et("#141927",{rough:.9}),{r:.12});rt(x,(l+h)/2,-.305,(c+f)/2),x.receiveShadow=!0,e.add(x)}else{let x=et("#1d2232",{rough:.9});for(let _ of o){let A=Rt(_.w+va,_a-.01,_.d+va,x,{r:0});rt(A,_.x+_.w/2,-_a,_.z+_.d/2),A.receiveShadow=!0,e.add(A)}}for(let x of o){let _=t0(x,x.floor);_.userData={kind:"room",id:x.id},n.push(_),e.add(_)}let u=et("#e7e3db",{rough:.95}),d=et("#262b3a",{rough:.8}),g=[u,u,d,u,u,u],b=new Ce({colorWrite:!1,depthWrite:!1}),p=new de({color:"#9cc0ff",roughness:.08,transparent:!0,opacity:.22,emissive:"#3d5fae",emissiveIntensity:.5}),m=et("#2c3142",{rough:.6}),M=(x,_,A,R,D,N,B=g,P=e)=>{let G=A-_,X=x.axis==="x"?new me(G,D-R,N):new me(N,D-R,G),z=new mt(X,B),at=(_+A)/2;return z.position.set(x.axis==="x"?at:x.c,(R+D)/2,x.axis==="x"?x.c:at),z.castShadow=z.receiveShadow=!0,P.add(z),z},y=new Map,v=(x,_)=>{let A=`${x},${_}`;if(!y.has(A)){let R={nx:x,nz:_,tall:new kt,curb:new kt,near:null,up:1,decor:[],snow:[]};e.add(R.tall,R.curb),y.set(A,R)}return y.get(A)};for(let x of Yb({rooms:o,openings:a})){let _=x.kind==="exterior",A=_?va:qb,R=x.a-(x.freeA?va/2:0),D=x.b+(x.freeB?va/2:0),N=x.opening?.type,B=e,P=null;if(_&&(P=v(x.axis==="z"?-x.inside:0,x.axis==="x"?-x.inside:0),N!=="door"&&M(x,R,D,0,o0,A,g,P.curb),B=P.tall),N==="door"||N==="open")continue;if(P){let X=(z,at,q=0)=>x.axis==="x"?P.decor.push(z,at,x.c+q):P.decor.push(x.c+q,at,z);for(let z=R+.08;z<D-.04;z+=.16)X(z,s+.06);if(P.snow.push({axis:x.axis,c:x.c,a:R,b:D,y:s}),N==="window"){let{sill:z,head:at}=x.opening,q=x.inside*(A/2+.02),ct=Math.min(at,s)-.05;for(let ht=x.a+.06;ht<x.b-.03;ht+=.11)X(ht,ct,q),X(ht,z+.05,q);for(let ht=z+.16;ht<ct-.05;ht+=.11)X(x.a+.06,ht,q),X(x.b-.06,ht,q)}}let G=_?s:r;if(N==="window"&&_){let{sill:X,head:z}=x.opening;M(x,R,D,0,X,A,g,B),M(x,R,D,Math.min(z,s),s,A,g,B);let at=M(x,R,D,X,z,.03,p,B);at.castShadow=!1;let q=.05,ct=[[R,R+q,X,z],[D-q,D,X,z],[R,D,X,X+q],[R,D,z-q,z]];D-R>1.2&&ct.push([(R+D)/2-q/2,(R+D)/2+q/2,X,z]);for(let[ht,Dt,zt,se]of ct)M(x,ht,Dt,zt,se,.07,m,B);continue}N!=="window"&&(M(x,R,D,0,G,A,g,B),!_&&r<s&&(M(x,R,D,r,s,.04,b).receiveShadow=!1))}let w=o0/s,E=x=>{let _=x.up===0;x.curb.visible=_,x.tall.visible=!_,x.tall.scale.y=w+(1-w)*x.up*x.up*(3-2*x.up)};return{group:e,floors:n,decor:[...y.values()].map(x=>({nx:x.nx,nz:x.nz,parent:x.tall,points:x.decor,snow:x.snow})),standing(x,_){let A=y.get(`${x},${_}`);return!A||A.up>.5},view(x,_){for(let A of y.values()){let R=A.nx*x+A.nz*_;A.near===null?(A.near=R>a0,A.up=A.near?0:1,E(A)):A.near=R>a0+(A.near?-l0:l0)}},update(x){let _=!1,A=!1;for(let R of y.values()){let D=R.near?0:1;if(R.up===D)continue;let N=x/$b;R.up=D>R.up?Math.min(D,R.up+N):Math.max(D,R.up-N),E(R),R.up===D?A=!0:_=!0}return _?"moving":A?"stopped":null}}}var qs="#a98459",ba="#5a4334",gs="#eceae5",vn="#1b1c21",Ma="#9a9fa8",Je=(...i)=>{let t=new kt;return t.add(...i.flat().filter(Boolean)),t};function Yc(i,t=.75){return`#${new It(i).multiplyScalar(t).getHexString()}`}function Hi(i,t,e,n,s=.06,r=.022){let o=[];for(let a of[-1,1])for(let l of[-1,1])o.push(rt(re(r,r*.8,e,n,10),a*(i/2-s),0,l*(t/2-s)));return o}function h0(i,t,e,n){let s=et(e,{rough:1}),r=et(Yc(e,.82),{rough:1}),o=.2,a=i-o*2,l=[...Hi(i,t,.1,et(vn,{rough:.5}),.08),rt(Rt(i,.2,t,r,{r:.05}),0,.1,0),rt(Rt(a,.52,.24,r,{r:.09}),0,.3,-t/2+.12)];for(let h of[-1,1])l.push(rt(Rt(o,.36,t,r,{r:.08}),h*(i/2-o/2),.3,0));let c=a/n;for(let h=0;h<n;h++){let f=-a/2+c*(h+.5);l.push(rt(Rt(c-.02,.17,t-.3,s,{r:.06}),f,.3,.1));let u=rt(Rt(c-.04,.36,.16,s,{r:.07}),f,.46,-t/2+.3);u.rotation.x=-.14,l.push(u)}return Je(l)}function u0(i=vn){let t=et(i,{rough:.7}),e=rt(Rt(.42,.4,.04,t,{r:.02}),0,.47,-.2);return e.rotation.x=-.1,Je(...Hi(.42,.42,.44,t,.04,.015),rt(Rt(.44,.05,.44,t,{r:.02}),0,.42,0),e)}function Kr(i,t,e,n,s,r){let o=[];for(let a=1;a<s;a++)o.push(rt(Rt(.008,t,.006,r,{r:0}),-i/2+i/s*a,e,n));return o}var d0={rug({size:i=[2,1.4],color:t="#3b4a66"}){let e=Je(rt(Rt(i[0],.016,i[1],et(t,{rough:1}),{r:.006}),0,0,0),rt(Rt(i[0]-.24,.018,i[1]-.24,et(Yc(t,1.18),{rough:1}),{r:.006}),0,0,0));return e.userData.flat=!0,e},sofa({width:i=2.2,color:t="#8b93a7"}){let e=h0(i,.95,t,i>2?3:2),n=rt(Rt(.36,.36,.12,et("#d9b98a",{rough:1}),{r:.05}),-i/2+.42,.46,-.1);return n.rotation.set(-.25,.3,.1),e.add(n),e},armchair({color:i="#c28a5a"}){return h0(.92,.88,i,1)},coffeeTable({width:i=1.1}){let t=et(qs,{rough:.6});return Je(rt(Rt(i,.04,.58,t,{r:.015}),0,.36,0),rt(Rt(i-.16,.02,.44,et(vn,{rough:.5}),{r:.008}),0,.14,0),...Hi(i,.58,.36,et(vn,{rough:.5}),.07,.015),rt(Rt(.24,.035,.17,et("#c9553f",{rough:.9}),{r:.006}),.22,.4,.05),rt(re(.05,.04,.09,et(gs,{rough:.4})),-.3,.4,-.08))},tv({width:i=1.7}){let t=i*.84,e=t*.5625,n=new de({color:"#05070c",roughness:.25,emissive:"#27407a",emissiveIntensity:.35});return Je(rt(Rt(i,.36,.4,et(ba,{rough:.6}),{r:.015}),0,.1,0),...Hi(i,.4,.1,et(vn),.08,.015),...Kr(i,.3,.13,.2,3,et(vn)),rt(Rt(t+.03,e+.03,.035,et(vn,{rough:.4}),{r:.008}),0,.72,-.15),rt(Rt(t-.02,e-.02,.01,n,{r:0}),0,.745,-.129),rt(Rt(.5,.07,.09,et("#2a2c33",{rough:.7}),{r:.02}),0,.46,.05))},sideboard({width:i=1.6}){return Je(...Hi(i,.42,.16,et(vn),.07,.015),rt(Rt(i,.6,.42,et(qs,{rough:.6}),{r:.015}),0,.16,0),...Kr(i,.54,.19,.21,4,et(ba)),rt(re(.07,.05,.26,et("#3d6b8c",{rough:.35})),-i/2+.3,.76,0),rt(Rt(.3,.05,.2,et("#d8c9a8",{rough:.9}),{r:.006}),i/2-.35,.76,0))},diningSet({width:i=1.8,chairs:t=6}){let n=et("#b48d63",{rough:.55}),s=Je(rt(Rt(i,.05,.95,n,{r:.02}),0,.71,0),...Hi(i,.95,.71,et(vn,{rough:.5}),.1,.028),rt(re(.16,.1,.07,et(gs,{rough:.4})),0,.76,0)),r=Math.ceil(t/2);for(let o=0;o<t;o++){let a=o<r?1:-1,l=o<r?o:o-r,c=o<r?r:t-r,h=u0("#2b2e37");h.position.set(-i/2+i/c*(l+.5),0,a*(.95/2+.12)),h.rotation.y=a>0?Math.PI:0,s.add(h)}return s},island({width:i=2,stools:t=3}){let e=Je(rt(Rt(i-.12,.88,.62,et("#39424f",{rough:.7}),{r:.015}),0,0,-.04),rt(Rt(i,.05,.86,et("#e9e7e2",{rough:.3}),{r:.015}),0,.88,0));for(let n=0;n<t;n++){let s=-i/2+i/t*(n+.5);e.add(Je(rt(re(.16,.16,.012,et(vn,{rough:.4})),s,0,.62),rt(re(.015,.015,.64,et(Ma,{rough:.3,metal:.8}),10),s,0,.62),rt(re(.17,.15,.05,et("#c28a5a",{rough:.9})),s,.64,.62)))}return e},kitchen({width:i=3,upper:t=!0}){let e=et("#e4e1da",{rough:.6}),n=et("#b9b6ae"),s=Math.max(2,Math.round(i/.6)),r=Je(rt(Rt(i,.86,.6,e,{r:.008}),0,0,0),...Kr(i,.78,.06,.3,s,n),rt(Rt(i+.02,.04,.63,et("#33363d",{rough:.35}),{r:.008}),0,.86,.005),rt(Rt(.58,.012,.5,et("#0c0d10",{rough:.15}),{r:0}),-i/4,.9,0),rt(Rt(.5,.012,.38,et(Ma,{rough:.3,metal:.9}),{r:0}),i/4,.9,.02),rt(re(.015,.015,.24,et(Ma,{rough:.25,metal:.9}),10),i/4,.9,-.22));return t&&r.add(rt(Rt(i,.72,.35,e,{r:.008}),0,1.48,-.125),...Kr(i,.66,1.51,.05,s,n),rt(Rt(.7,.1,.42,et("#2f3239",{rough:.4,metal:.4}),{r:.008}),-i/4,1.42,-.09)),r},fridge(){let i=et("#c5c9d0",{rough:.35,metal:.5});return Je(rt(Rt(.7,1.92,.68,i,{r:.025}),0,0,0),rt(Rt(.66,.008,.005,et("#7c8088"),{r:0}),0,1.25,.34),rt(Rt(.02,.5,.03,et("#70747c",{metal:.7,rough:.3}),{r:.008}),-.26,1.34,.35),rt(Rt(.02,.4,.03,et("#70747c",{metal:.7,rough:.3}),{r:.008}),-.26,.76,.35))},bed({width:i=1.6,color:t="#7f8fb5"}){let n=et("#f1efea",{rough:1}),s=Je(rt(Rt(i+.1,.26,2.1+.04,et(ba,{rough:.7}),{r:.03}),0,.04,0),rt(Rt(i+.16,1.02,.1,et(Yc(t,.6),{rough:1}),{r:.04}),0,0,-2.1/2),rt(Rt(i,.2,2.1-.06,n,{r:.07}),0,.28,.02),rt(Rt(i+.05,.13,2.1*.63,et(t,{rough:1}),{r:.06}),0,.4,2.1*.17),rt(Rt(i+.06,.05,.3,et(Yc(t,.8),{rough:1}),{r:.02}),0,.5,2.1*.36));for(let r of[-1,1]){let o=rt(Rt(i/2-.14,.13,.42,n,{r:.06}),r*i/4,.46,-.6900000000000001);o.rotation.x=-.18,s.add(o)}return s},nightstand(){return Je(rt(Rt(.46,.44,.4,et(qs,{rough:.6}),{r:.015}),0,.06,0),...Hi(.46,.4,.06,et(vn),.06,.014),rt(Rt(.4,.006,.005,et(ba),{r:0}),0,.28,.2))},dresser({width:i=1.3}){let t=Je(...Hi(i,.45,.1,et(vn),.06,.015),rt(Rt(i,.74,.45,et(gs,{rough:.6}),{r:.015}),0,.1,0),rt(re(.09,.07,.18,et("#c9a15e",{rough:.4})),i/2-.3,.84,0));for(let e=1;e<3;e++)t.add(rt(Rt(i-.06,.006,.005,et("#b9b6ae"),{r:0}),0,.1+.247*e,.226));return t},plant({height:i=1.2}){let t=Bi(Math.round(i*1e3)),e=[et("#3f7d52",{rough:.9}),et("#4f9462",{rough:.9}),et("#35694a",{rough:.9})],n=Je(rt(re(.17,.12,.3,et("#d7d0c4",{rough:.8})),0,0,0),rt(re(.15,.15,.02,et("#3a2c22",{rough:1})),0,.285,0),rt(re(.015,.02,i*.55,et("#6b4a33",{rough:1}),8),0,.3,0)),s=Math.round(6+i*5);for(let r=0;r<s;r++){let o=r/(s-1),a=.5+o*(i-.62),l=.28*Math.sin(Math.PI*(.25+o*.7)),c=t()*Math.PI*2,h=new mt(new Go(.13+t()*.1,1),e[r%3]);h.position.set(Math.cos(c)*l*t(),a,Math.sin(c)*l*t()),h.scale.y=.75+t()*.3,n.add(h)}return n},vanity({width:i=1}){let t=new de({color:"#b9c7dc",roughness:.12,metalness:.9});return Je(rt(Rt(i,.62,.48,et(qs,{rough:.6}),{r:.012}),0,.2,0),...Kr(i,.56,.23,.24,2,et(ba)),rt(Rt(i+.03,.04,.5,et(gs,{rough:.25}),{r:.012}),0,.82,0),rt(re(.19,.15,.1,et(gs,{rough:.2})),0,.86,.02),rt(re(.012,.012,.2,et(Ma,{rough:.2,metal:.9}),10),0,.86,-.18),rt(Rt(i*.82,.8,.025,t,{r:.01}),0,1.08,-.225))},bathtub(){return Je(rt(Rt(1.7,.56,.78,et(gs,{rough:.25}),{r:.1}),0,0,0),rt(Rt(1.5,.02,.58,et("#9fd3ec",{rough:.1,emissive:"#1d4f6b",emissiveIntensity:.25}),{r:.009}),0,.545,0),rt(re(.014,.014,.2,et(Ma,{rough:.2,metal:.9}),10),-.74,.56,0))},toilet(){let i=et(gs,{rough:.25}),t=rt(re(.19,.13,.4,i),0,0,.1);t.scale.z=1.25;let e=rt(re(.2,.2,.03,i),0,.4,.1);return e.scale.z=1.25,Je(rt(Rt(.38,.78,.17,i,{r:.03}),0,0,-.24),t,e)},desk({width:i=1.4}){let t=u0("#2b2e37");return t.position.z=.5,t.rotation.y=Math.PI,Je(rt(Rt(i,.04,.65,et(qs,{rough:.55}),{r:.012}),0,.72,0),...Hi(i,.65,.72,et(vn),.06,.02),rt(Rt(.56,.34,.025,et(vn,{rough:.3}),{r:.008}),0,.86,-.18),rt(Rt(.2,.1,.12,et(vn),{r:.008}),0,.76,-.18),t)},wardrobe({width:i=1.6,height:t=2.1}){return Je(rt(Rt(i,t,.6,et(gs,{rough:.6}),{r:.015}),0,0,0),...Kr(i,t-.08,.04,.3,Math.max(2,Math.round(i/.55)),et("#b9b6ae")))},bookshelf({width:i=1,height:t=1.8}){let e=Bi(Math.round(i*100+t*7)),n=et(qs,{rough:.6}),s=Je(rt(Rt(i,t,.04,n,{r:0}),0,0,-.14));for(let a of[-1,1])s.add(rt(Rt(.03,t,.32,n,{r:0}),a*(i/2-.015),0,0));let r=Math.round(t/.38),o=["#c9553f","#3d6b8c","#d8c9a8","#4f9462","#8b93a7","#d9b98a"];for(let a=0;a<=r;a++){let l=(t-.03)*(a/r);if(s.add(rt(Rt(i,.03,.32,n,{r:0}),0,l,0)),a===r)break;let c=-i/2+.06;for(;c<i/2-.12;){let h=.03+e()*.04,f=.2+e()*.1;s.add(rt(Rt(h,f,.2,et(o[Math.floor(e()*o.length)],{rough:.9}),{r:0}),c+h/2,l+.03,0)),c+=h+.004,e()<.12&&(c+=.12)}}return s},stairs({width:i=1,depth:t=2.8,height:e=2.9}){let n=Math.max(3,Math.round(e/.18)),s=e/n,r=t/n,o=et("#d9d4cb",{rough:.9}),a=et(qs,{rough:.6}),l=new kt;for(let d=0;d<n;d++){let g=t/2-r*(d+.5);l.add(rt(Rt(i,s*d+s-.03,r,o,{r:0}),0,0,g)),l.add(rt(Rt(i+.02,.03,r+.02,a,{r:.008}),0,s*(d+1)-.03,g))}let c=et(vn,{rough:.5}),h=Math.atan2(e,t),f=Math.hypot(e,t),u=rt(Rt(.04,.04,f,c,{r:.015}),i/2-.03,e/2+.9,0);u.rotation.x=h,l.add(u);for(let d of[.1,.5,.9])l.add(rt(Rt(.025,.9,.025,c,{r:0}),i/2-.03,e*d,t/2-t*d));return l}},lT=Object.keys(d0);function f0(i){let t=i.width;switch(i.type){case"rug":return i.size||[2,1.4];case"sofa":return[t||2.2,.95];case"armchair":return[.92,.88];case"coffeeTable":return[t||1.1,.58];case"tv":return[t||1.7,.4];case"sideboard":return[t||1.6,.42];case"diningSet":return[t||1.8,1.9];case"island":return[t||2,1.1];case"kitchen":return[t||3,.62];case"fridge":return[.7,.68];case"bed":return[(t||1.6)+.1,2.14];case"nightstand":return[.46,.4];case"dresser":return[t||1.3,.45];case"plant":return[.45,.45];case"vanity":return[t||1,.5];case"bathtub":return[1.7,.78];case"toilet":return[.4,.66];case"desk":return[t||1.4,.65];case"wardrobe":return[t||1.6,.6];case"bookshelf":return[t||1,.32];case"stairs":return[t||1,i.depth||2.8];default:return[.6,.6]}}function ed(i){let t=new kt;for(let e of i){let n=d0[e.type];if(!n||!Array.isArray(e.pos)){console.warn(`[plan] skipping furniture of unknown type "${e.type}"`);continue}let s=n(e);s.position.set(e.pos[0],e.y||0,e.pos[1]),s.rotation.y=be.degToRad(e.rot||0);let r=s.userData.flat;s.traverse(o=>{o.isMesh&&(o.castShadow=!r,o.receiveShadow=!0)}),t.add(s)}return t}var Sa=[[2200,new It("#ff9438")],[3e3,new It("#ffbd7a")],[4200,new It("#ffe2c2")],[6500,new It("#dfe9ff")]];function Zb(i,t=new It){let e=Math.min(6500,Math.max(2200,i));for(let n=0;n<Sa.length-1;n++){let[s,r]=Sa[n],[o,a]=Sa[n+1];if(e<=o)return t.copy(r).lerp(a,(e-s)/(o-s))}return t.copy(Sa[Sa.length-1][1])}function Jb(i,t=new It){return i.color?t.set(i.color):Zb(i.temp,t)}var xs="#23262e";function $s(){return new de({color:"#8d8f96",roughness:.6,emissive:"#000000",emissiveIntensity:1})}function nd(i,t){let e=new $o(16777215,0,0,1.2,.75,2);return e.position.set(0,t,0),e.target.position.set(0,t-1,0),e.castShadow=!0,e.shadow.mapSize.set(1024,1024),e.shadow.camera.near=.15,e.shadow.camera.far=9,e.shadow.bias=-6e-4,e.shadow.normalBias=.03,e.shadow.radius=5,e.userData.max=i,e.userData.canShadow=!0,e}function Zc(i,t,{shadow:e=!0,distance:n=0,x:s=0,z:r=0}={}){let o=new Bn(16777215,0,n,2);return o.position.set(s,t,r),e&&(o.castShadow=!0,o.shadow.mapSize.set(512,512),o.shadow.camera.near=.08,o.shadow.camera.far=9,o.shadow.bias=-.003,o.shadow.normalBias=.03,o.shadow.radius=4),o.userData.max=i,o.userData.canShadow=o.castShadow,o}var Kb={ceiling(i,t){let e=i.y??t-.14;return{parts:[rt(re(.012,.012,t-e-.05,et(xs),8),0,e+.05,0)],glow:[rt(re(.27,.27,.055,$s(),40),0,e,0)],lights:[nd(i.intensity??20,e-.02)],hit:[.75,.5,.75,e]}},pendant(i,t){let e=i.y??1.8,n=new mt(new De(.17,32,20),$s());return n.position.set(0,e,0),{parts:[rt(re(.006,.006,t-e-.15,et(xs),6),0,e+.15,0),rt(re(.04,.05,.05,et(xs,{rough:.4,metal:.6}),16),0,e+.14,0)],glow:[n],lights:[nd(i.intensity??9,e-.05)],hit:[.6,.7,.6,e]}},spots(i,t){let e=i.y??t-.16,n=[-.32,0,.32].map(s=>rt(re(.055,.045,.1,$s(),20),s,e-.06,0));return{parts:[rt(Rt(.95,.03,.05,et(xs,{rough:.5}),{r:.01}),0,e+.05,0)],glow:n,lights:[nd(i.intensity??20,e-.08)],hit:[1.1,.45,.5,e]}},floor(i){let t=re(.14,.19,.3,$s(),32);return{parts:[rt(re(.15,.16,.025,et(xs,{rough:.4,metal:.5})),0,0,0),rt(re(.011,.011,1.3,et(xs,{rough:.4,metal:.5}),8),0,.02,0)],glow:[rt(t,0,1.28,0)],lights:[Zc(i.intensity??3.4,1.46)],hit:[.6,1.7,.6,.85]}},table(i){let t=i.y??.5;return{parts:[rt(re(.065,.075,.02,et(xs,{rough:.4,metal:.5})),0,t,0),rt(re(.01,.01,.18,et(xs,{rough:.4,metal:.5}),8),0,t+.02,0)],glow:[rt(re(.085,.125,.17,$s(),28),0,t+.18,0)],lights:[Zc(i.intensity??1.5,t+.3)],hit:[.5,.6,.5,t+.2]}},outlet(i){let t=i.y??.13,e=et("#d8dbe2",{rough:.45}),n=re(.062,.066,.06,et("#eceef2",{rough:.35}),32);n.rotation.x=Math.PI/2;let s=re(.045,.045,.01,$s(),32);return s.rotation.x=Math.PI/2,{parts:[rt(Rt(.16,.16,.016,e,{r:.02}),0,t-.08,.008),rt(n,0,t,.046)],glow:[rt(s,0,t,.078)],lights:[Zc(i.intensity??.08,t,{shadow:!1,distance:.9,z:.16})],hit:[.45,.45,.4,t]}},strip(i){let t=i.y??1,e=i.length??1,n=Math.max(1,Math.round(e/1)),s=[];for(let r=0;r<n;r++){let o=-e/2+e/n*(r+.5);s.push(Zc((i.intensity??1.6)/n,t,{shadow:!1,distance:3.2,x:o,z:.05}))}return{parts:[],glow:[rt(Rt(e,.022,.022,$s(),{r:.008}),0,t-.011,0)],lights:s,hit:[e+.2,.4,.4,t]}}},p0=new It,Jc=class{constructor(t,e){this.cfg=t,this.id=t.id;let n=Kb[t.outlet?"outlet":t.type](t,e),[s,r]=t.mount?.pos??t.pos;this.group=new kt,this.group.position.set(s,0,r),this.group.rotation.y=be.degToRad(t.mount?.rot??t.rot??0),this.model=new kt,this.pivotY=n.hit[3],this.model.position.y=this.pivotY;for(let h of[...n.parts,...n.glow])h.position.y-=this.pivotY,h.castShadow=!1,h.receiveShadow=!1,this.model.add(h);this.group.add(this.model),this.glow=n.glow.map(h=>h.material),this.lights=n.lights;for(let h of this.lights)this.group.add(h),h.target&&this.group.add(h.target);let[o,a,l,c]=n.hit;this.hit=new mt(new me(o,a,l),new Ce),this.hit.position.y=c,this.hit.visible=!1,this.hit.userData={kind:"light",id:t.id},this.group.add(this.hit),this.level=0,this.goal=0,this.color=new It("#ffbd7a"),this.goalColor=this.color.clone(),this.hover=0,this.hoverGoal=0,this.pulse=0,this.delay=0,this.write()}anchor(t){return t.set(0,this.pivotY+.25,0).applyMatrix4(this.group.matrixWorld)}apply(t,{instant:e=!1,delay:n=0}={}){let s=this.cfg.capabilities.includes("brightness");this.goal=t.on?s?t.brightness:1:0,this.cfg.outlet?this.goalColor.set("#62f0a2"):Jb(t,this.goalColor),this.delay=n,e?(this.level=this.goal,this.color.copy(this.goalColor),this.write()):this.level<.01&&this.color.copy(this.goalColor)}bump(){this.pulse=1}update(t){if(this.delay>0)return this.delay-=t,!0;let e=1-Math.exp(-t*(this.goal>this.level?7:5)),n=this.goal-this.level,s=this.hoverGoal-this.hover,r=Math.abs(this.color.r-this.goalColor.r)+Math.abs(this.color.g-this.goalColor.g)+Math.abs(this.color.b-this.goalColor.b);return Math.abs(n)>.002||Math.abs(s)>.004||r>.004||this.pulse>.004?(this.level+=n*e,this.hover+=s*(1-Math.exp(-t*14)),this.pulse*=Math.exp(-t*7),this.color.lerp(this.goalColor,1-Math.exp(-t*6)),this.write(),!0):this.level!==this.goal||this.hover!==this.hoverGoal||this.pulse!==0?(this.level=this.goal,this.hover=this.hoverGoal,this.pulse=0,this.color.copy(this.goalColor),this.write(),!0):!1}write(){let t=Math.pow(this.level,1.5);for(let s of this.lights)s.intensity=s.userData.max*t,s.color.copy(this.color);let e=this.level>.001?.8+1.7*Math.pow(this.level,.7):0;for(let s of this.glow)s.emissive.copy(this.color),s.emissiveIntensity=e+this.hover*.5,this.level<.001&&s.emissive.copy(p0.set("#5b6b93")),s.color.copy(p0.set("#8d8f96")).lerp(this.color,Math.min(1,this.level*2));let n=1+this.hover*.14+Math.sin(this.pulse*Math.PI)*.22;this.model.scale.setScalar(n)}};var m0=new ke,Kc=new I,jr=class extends Yo{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";let t=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],e=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],n=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(n),this.setAttribute("position",new Jt(t,3)),this.setAttribute("uv",new Jt(e,2))}applyMatrix4(t){let e=this.attributes.instanceStart,n=this.attributes.instanceEnd;return e!==void 0&&(e.applyMatrix4(t),n.applyMatrix4(t),e.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(t){let e;t instanceof Float32Array?e=t:Array.isArray(t)&&(e=new Float32Array(t));let n=new ls(e,6,1);return this.setAttribute("instanceStart",new Xn(n,3,0)),this.setAttribute("instanceEnd",new Xn(n,3,3)),this.instanceCount=this.attributes.instanceStart.count,this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(t){let e;t instanceof Float32Array?e=t:Array.isArray(t)&&(e=new Float32Array(t));let n=new ls(e,6,1);return this.setAttribute("instanceColorStart",new Xn(n,3,0)),this.setAttribute("instanceColorEnd",new Xn(n,3,3)),this}fromWireframeGeometry(t){return this.setPositions(t.attributes.position.array),this}fromEdgesGeometry(t){return this.setPositions(t.attributes.position.array),this}fromMesh(t){return this.fromWireframeGeometry(new Wo(t.geometry)),this}fromLineSegments(t){let e=t.geometry;return this.setPositions(e.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ke);let t=this.attributes.instanceStart,e=this.attributes.instanceEnd;t!==void 0&&e!==void 0&&(this.boundingBox.setFromBufferAttribute(t),m0.setFromBufferAttribute(e),this.boundingBox.union(m0))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Rn),this.boundingBox===null&&this.computeBoundingBox();let t=this.attributes.instanceStart,e=this.attributes.instanceEnd;if(t!==void 0&&e!==void 0){let n=this.boundingSphere.center;this.boundingBox.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Kc.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Kc)),Kc.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Kc));this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}};Bt.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new yt},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}};An.line={uniforms:Kn.merge([Bt.common,Bt.fog,Bt.line]),vertexShader:`
		#include <common>
		#include <color_pars_vertex>
		#include <fog_pars_vertex>
		#include <logdepthbuf_pars_vertex>
		#include <clipping_planes_pars_vertex>

		uniform float linewidth;
		uniform vec2 resolution;

		attribute vec3 instanceStart;
		attribute vec3 instanceEnd;

		attribute vec3 instanceColorStart;
		attribute vec3 instanceColorEnd;

		#ifdef WORLD_UNITS

			varying vec4 worldPos;
			varying vec3 worldStart;
			varying vec3 worldEnd;

			#ifdef USE_DASH

				varying vec2 vUv;

			#endif

		#else

			varying vec2 vUv;

		#endif

		#ifdef USE_DASH

			uniform float dashScale;
			attribute float instanceDistanceStart;
			attribute float instanceDistanceEnd;
			varying float vLineDistance;

		#endif

		float trimSegmentAlpha( const in vec4 start, const in vec4 end ) {

			// compute the interpolation factor needed to trim the segment so it terminates
			// between the camera plane and the near plane

			// conservative estimate of the near plane
			float a = projectionMatrix[ 2 ][ 2 ]; // 3nd entry in 3th column
			float b = projectionMatrix[ 3 ][ 2 ]; // 3nd entry in 4th column

			// we need different nearEstimate formula for reversed and default depth buffer
			// a is positive with a reversed depth buffer so it can be used for controlling the code flow
			float nearEstimate = ( a > 0.0 ) ? ( - b / ( a + 1.0 ) ) : ( - 0.5 * b / a );

			return ( nearEstimate - start.z ) / ( end.z - start.z );

		}

		void main() {

			#ifdef USE_COLOR

				vColor.xyz = ( position.y < 0.5 ) ? instanceColorStart : instanceColorEnd;

			#endif

			float aspect = resolution.x / resolution.y;

			// camera space
			vec4 start = modelViewMatrix * vec4( instanceStart, 1.0 );
			vec4 end = modelViewMatrix * vec4( instanceEnd, 1.0 );

			#ifdef USE_DASH

				float lineDistanceStart = dashScale * instanceDistanceStart;
				float lineDistanceEnd = dashScale * instanceDistanceEnd;

			#endif

			#ifdef WORLD_UNITS

				worldStart = start.xyz;
				worldEnd = end.xyz;

			#else

				vUv = uv;

			#endif

			// special case for perspective projection, and segments that terminate either in, or behind, the camera plane
			// clearly the gpu firmware has a way of addressing this issue when projecting into ndc space
			// but we need to perform ndc-space calculations in the shader, so we must address this issue directly
			// perhaps there is a more elegant solution -- WestLangley

			bool perspective = ( projectionMatrix[ 2 ][ 3 ] == - 1.0 ); // 4th entry in the 3rd column

			if ( perspective ) {

				if ( start.z < 0.0 && end.z >= 0.0 ) {

					float alpha = trimSegmentAlpha( start, end );
					end.xyz = mix( start.xyz, end.xyz, alpha );

					#ifdef USE_DASH

						lineDistanceEnd = mix( lineDistanceStart, lineDistanceEnd, alpha );

					#endif

				} else if ( end.z < 0.0 && start.z >= 0.0 ) {

					float alpha = trimSegmentAlpha( end, start );
					start.xyz = mix( end.xyz, start.xyz, alpha );

					#ifdef USE_DASH

						lineDistanceStart = mix( lineDistanceEnd, lineDistanceStart, alpha );

					#endif

				}

			}

			#ifdef USE_DASH

				vLineDistance = ( position.y < 0.5 ) ? lineDistanceStart : lineDistanceEnd;
				vUv = uv;

			#endif

			// clip space
			vec4 clipStart = projectionMatrix * start;
			vec4 clipEnd = projectionMatrix * end;

			// ndc space
			vec3 ndcStart = clipStart.xyz / clipStart.w;
			vec3 ndcEnd = clipEnd.xyz / clipEnd.w;

			// direction
			vec2 dir = ndcEnd.xy - ndcStart.xy;

			// account for clip-space aspect ratio
			dir.x *= aspect;
			dir = normalize( dir );

			#ifdef WORLD_UNITS

				vec3 worldDir = normalize( end.xyz - start.xyz );
				vec3 tmpFwd = normalize( mix( start.xyz, end.xyz, 0.5 ) );
				vec3 worldUp = normalize( cross( worldDir, tmpFwd ) );
				vec3 worldFwd = cross( worldDir, worldUp );
				worldPos = position.y < 0.5 ? start: end;

				// height offset
				float hw = linewidth * 0.5;
				worldPos.xyz += position.x < 0.0 ? hw * worldUp : - hw * worldUp;

				// don't extend the line if we're rendering dashes because we
				// won't be rendering the endcaps
				#ifndef USE_DASH

					// cap extension
					worldPos.xyz += position.y < 0.5 ? - hw * worldDir : hw * worldDir;

					// add width to the box
					worldPos.xyz += worldFwd * hw;

					// endcaps
					if ( position.y > 1.0 || position.y < 0.0 ) {

						worldPos.xyz -= worldFwd * 2.0 * hw;

					}

				#endif

				// project the worldpos
				vec4 clip = projectionMatrix * worldPos;

				// shift the depth of the projected points so the line
				// segments overlap neatly
				vec3 clipPose = ( position.y < 0.5 ) ? ndcStart : ndcEnd;
				clip.z = clipPose.z * clip.w;

			#else

				vec2 offset = vec2( dir.y, - dir.x );
				// undo aspect ratio adjustment
				dir.x /= aspect;
				offset.x /= aspect;

				// sign flip
				if ( position.x < 0.0 ) offset *= - 1.0;

				// endcaps
				if ( position.y < 0.0 ) {

					offset += - dir;

				} else if ( position.y > 1.0 ) {

					offset += dir;

				}

				// adjust for linewidth
				offset *= linewidth;

				// adjust for clip-space to screen-space conversion // maybe resolution should be based on viewport ...
				offset /= resolution.y;

				// select end
				vec4 clip = ( position.y < 0.5 ) ? clipStart : clipEnd;

				// back to clip space
				offset *= clip.w;

				clip.xy += offset;

			#endif

			gl_Position = clip;

			vec4 mvPosition = ( position.y < 0.5 ) ? start : end; // this is an approximation

			#include <logdepthbuf_vertex>
			#include <clipping_planes_vertex>
			#include <fog_vertex>

		}
		`,fragmentShader:`
		uniform vec3 diffuse;
		uniform float opacity;
		uniform float linewidth;

		#ifdef USE_DASH

			uniform float dashOffset;
			uniform float dashSize;
			uniform float gapSize;

		#endif

		varying float vLineDistance;

		#ifdef WORLD_UNITS

			varying vec4 worldPos;
			varying vec3 worldStart;
			varying vec3 worldEnd;

			#ifdef USE_DASH

				varying vec2 vUv;

			#endif

		#else

			varying vec2 vUv;

		#endif

		#include <common>
		#include <color_pars_fragment>
		#include <fog_pars_fragment>
		#include <logdepthbuf_pars_fragment>
		#include <clipping_planes_pars_fragment>

		vec2 closestLineToLine(vec3 p1, vec3 p2, vec3 p3, vec3 p4) {

			float mua;
			float mub;

			vec3 p13 = p1 - p3;
			vec3 p43 = p4 - p3;

			vec3 p21 = p2 - p1;

			float d1343 = dot( p13, p43 );
			float d4321 = dot( p43, p21 );
			float d1321 = dot( p13, p21 );
			float d4343 = dot( p43, p43 );
			float d2121 = dot( p21, p21 );

			float denom = d2121 * d4343 - d4321 * d4321;

			float numer = d1343 * d4321 - d1321 * d4343;

			mua = numer / denom;
			mua = clamp( mua, 0.0, 1.0 );
			mub = ( d1343 + d4321 * ( mua ) ) / d4343;
			mub = clamp( mub, 0.0, 1.0 );

			return vec2( mua, mub );

		}

		void main() {

			float alpha = opacity;
			vec4 diffuseColor = vec4( diffuse, alpha );

			#include <clipping_planes_fragment>

			#ifdef USE_DASH

				if ( vUv.y < - 1.0 || vUv.y > 1.0 ) discard; // discard endcaps

				if ( mod( vLineDistance + dashOffset, dashSize + gapSize ) > dashSize ) discard; // todo - FIX

			#endif

			#ifdef WORLD_UNITS

				// Find the closest points on the view ray and the line segment
				vec3 rayEnd = normalize( worldPos.xyz ) * 1e5;
				vec3 lineDir = worldEnd - worldStart;
				vec2 params = closestLineToLine( worldStart, worldEnd, vec3( 0.0, 0.0, 0.0 ), rayEnd );

				vec3 p1 = worldStart + lineDir * params.x;
				vec3 p2 = rayEnd * params.y;
				vec3 delta = p1 - p2;
				float len = length( delta );
				float norm = len / linewidth;

				#ifndef USE_DASH

					#ifdef USE_ALPHA_TO_COVERAGE

						float dnorm = fwidth( norm );
						alpha = 1.0 - smoothstep( 0.5 - dnorm, 0.5 + dnorm, norm );

					#else

						if ( norm > 0.5 ) {

							discard;

						}

					#endif

				#endif

			#else

				#ifdef USE_ALPHA_TO_COVERAGE

					// artifacts appear on some hardware if a derivative is taken within a conditional
					float a = vUv.x;
					float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
					float len2 = a * a + b * b;
					float dlen = fwidth( len2 );

					if ( abs( vUv.y ) > 1.0 ) {

						alpha = 1.0 - smoothstep( 1.0 - dlen, 1.0 + dlen, len2 );

					}

				#else

					if ( abs( vUv.y ) > 1.0 ) {

						float a = vUv.x;
						float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
						float len2 = a * a + b * b;

						if ( len2 > 1.0 ) discard;

					}

				#endif

			#endif

			#include <logdepthbuf_fragment>
			#include <color_fragment>

			gl_FragColor = vec4( diffuseColor.rgb, alpha );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>
			#include <fog_fragment>
			#include <premultiplied_alpha_fragment>

		}
		`};var Qr=class extends Ne{constructor(t){super({type:"LineMaterial",uniforms:Kn.clone(An.line.uniforms),vertexShader:An.line.vertexShader,fragmentShader:An.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(t)}get color(){return this.uniforms.diffuse.value}set color(t){this.uniforms.diffuse.value=t}get worldUnits(){return"WORLD_UNITS"in this.defines}set worldUnits(t){t===!0!==this.worldUnits&&(this.needsUpdate=!0),t===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(t){this.uniforms.linewidth&&(this.uniforms.linewidth.value=t)}get dashed(){return"USE_DASH"in this.defines}set dashed(t){t===!0!==this.dashed&&(this.needsUpdate=!0),t===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(t){this.uniforms.dashScale.value=t}get dashSize(){return this.uniforms.dashSize.value}set dashSize(t){this.uniforms.dashSize.value=t}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(t){this.uniforms.dashOffset.value=t}get gapSize(){return this.uniforms.gapSize.value}set gapSize(t){this.uniforms.gapSize.value=t}get opacity(){return this.uniforms.opacity.value}set opacity(t){this.uniforms&&(this.uniforms.opacity.value=t)}get resolution(){return this.uniforms.resolution.value}set resolution(t){this.uniforms.resolution.value.copy(t)}get alphaToCoverage(){return"USE_ALPHA_TO_COVERAGE"in this.defines}set alphaToCoverage(t){this.defines&&(t===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),t===!0?this.defines.USE_ALPHA_TO_COVERAGE="":delete this.defines.USE_ALPHA_TO_COVERAGE)}};var id=new Te,g0=new I,x0=new I,dn=new Te,fn=new Te,vi=new Te,sd=new I,rd=new ve,pn=new Jo,_0=new I,jc=new ke,Qc=new Rn,yi=new Te,bi,Ys;function v0(i,t,e){return yi.set(0,0,-t,1).applyMatrix4(i.projectionMatrix),yi.multiplyScalar(1/yi.w),yi.x=Ys/e.width,yi.y=Ys/e.height,yi.applyMatrix4(i.projectionMatrixInverse),yi.multiplyScalar(1/yi.w),Math.abs(Math.max(yi.x,yi.y))}function jb(i,t){let e=i.matrixWorld,n=i.geometry,s=n.attributes.instanceStart,r=n.attributes.instanceEnd,o=Math.min(n.instanceCount,s.count);for(let a=0,l=o;a<l;a++){pn.start.fromBufferAttribute(s,a),pn.end.fromBufferAttribute(r,a),pn.applyMatrix4(e);let c=new I,h=new I;bi.distanceSqToSegment(pn.start,pn.end,h,c),h.distanceTo(c)<Ys*.5&&t.push({point:h,pointOnLine:c,distance:bi.origin.distanceTo(h),object:i,face:null,faceIndex:a,uv:null,uv1:null})}}function Qb(i,t,e){let n=t.projectionMatrix,r=i.material.resolution,o=i.matrixWorld,a=i.geometry,l=a.attributes.instanceStart,c=a.attributes.instanceEnd,h=Math.min(a.instanceCount,l.count),f=-t.near;bi.at(1,vi),vi.w=1,vi.applyMatrix4(t.matrixWorldInverse),vi.applyMatrix4(n),vi.multiplyScalar(1/vi.w),vi.x*=r.x/2,vi.y*=r.y/2,vi.z=0,sd.copy(vi),rd.multiplyMatrices(t.matrixWorldInverse,o);for(let u=0,d=h;u<d;u++){if(dn.fromBufferAttribute(l,u),fn.fromBufferAttribute(c,u),dn.w=1,fn.w=1,dn.applyMatrix4(rd),fn.applyMatrix4(rd),dn.z>f&&fn.z>f)continue;if(dn.z>f){let y=dn.z-fn.z,v=(dn.z-f)/y;dn.lerp(fn,v)}else if(fn.z>f){let y=fn.z-dn.z,v=(fn.z-f)/y;fn.lerp(dn,v)}dn.applyMatrix4(n),fn.applyMatrix4(n),dn.multiplyScalar(1/dn.w),fn.multiplyScalar(1/fn.w),dn.x*=r.x/2,dn.y*=r.y/2,fn.x*=r.x/2,fn.y*=r.y/2,pn.start.copy(dn),pn.start.z=0,pn.end.copy(fn),pn.end.z=0;let b=pn.closestPointToPointParameter(sd,!0);pn.at(b,_0);let p=be.lerp(dn.z,fn.z,b),m=p>=-1&&p<=1,M=sd.distanceTo(_0)<Ys*.5;if(m&&M){pn.start.fromBufferAttribute(l,u),pn.end.fromBufferAttribute(c,u),pn.start.applyMatrix4(o),pn.end.applyMatrix4(o);let y=new I,v=new I;bi.distanceSqToSegment(pn.start,pn.end,v,y),e.push({point:v,pointOnLine:y,distance:bi.origin.distanceTo(v),object:i,face:null,faceIndex:u,uv:null,uv1:null})}}}var th=class extends mt{constructor(t=new jr,e=new Qr({color:Math.random()*16777215})){super(t,e),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){let t=this.geometry,e=t.attributes.instanceStart,n=t.attributes.instanceEnd,s=new Float32Array(2*e.count);for(let o=0,a=0,l=e.count;o<l;o++,a+=2)g0.fromBufferAttribute(e,o),x0.fromBufferAttribute(n,o),s[a]=a===0?0:s[a-1],s[a+1]=s[a]+g0.distanceTo(x0);let r=new ls(s,2,1);return t.setAttribute("instanceDistanceStart",new Xn(r,1,0)),t.setAttribute("instanceDistanceEnd",new Xn(r,1,1)),this}raycast(t,e){let n=this.material.worldUnits,s=t.camera;if(s===null&&!n&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.'),n===!1&&(this.material.resolution.x===0||this.material.resolution.y===0))return;let r=t.params.Line2!==void 0&&t.params.Line2.threshold||0;bi=t.ray;let o=this.matrixWorld,a=this.geometry,l=this.material;Ys=l.linewidth+r,a.boundingSphere===null&&a.computeBoundingSphere(),Qc.copy(a.boundingSphere).applyMatrix4(o);let c;if(n)c=Ys*.5;else{let f=Math.max(s.near,Qc.distanceToPoint(bi.origin));c=v0(s,f,l.resolution)}if(Qc.radius+=c,bi.intersectsSphere(Qc)===!1)return;a.boundingBox===null&&a.computeBoundingBox(),jc.copy(a.boundingBox).applyMatrix4(o);let h;if(n)h=Ys*.5;else{let f=Math.max(s.near,jc.distanceToPoint(bi.origin));h=v0(s,f,l.resolution)}jc.expandByScalar(h),bi.intersectsBox(jc)!==!1&&(n?jb(this,e):Qb(this,s,e))}onBeforeRender(t){let e=this.material.uniforms;e&&e.resolution&&(t.getViewport(id),this.material.uniforms.resolution.value.set(id.z,id.w))}};var od={cool:"#5db2ff",heat:"#ff8c3a",dry:"#62e0cf",fan:"#cfdcff",auto:"#9bd28a"},ad={auto:.42,low:.26,medium:.42,high:.62,turbo:.9},tM={l1:12,l2:24,l3:38,l4:52,l5:66,off:38},eM={north:0,south:Math.PI,west:Math.PI/2,east:-Math.PI/2},eh=72,nM=2.5,iM=.02,nh=class{constructor(t){this.cfg=t,this.id=t.id,this.group=new kt,this.group.position.set(t.pos[0],t.y,t.pos[1]),this.group.rotation.y=eM[t.wall];let e=new kt;e.position.z=.1+.105;let n=et("#f3f4f6",{rough:.35});this.led=new de({color:"#30343c",emissive:"#000000",roughness:.4}),this.flap=Rt(.8,.012,.075,et("#e3e5e9",{rough:.35}),{r:.004}),this.flapPivot=new kt,this.flapPivot.position.set(0,-.145,.03),this.flap.position.set(0,-.006,.0375),this.flapPivot.add(this.flap),e.add(rt(Rt(.94,.29,.21,n,{r:.05}),0,-.145,0),rt(Rt(.82,.03,.09,et("#17191d",{rough:.6}),{r:.006}),0,-.16,.055),rt(Rt(.9,.004,.006,et("#c9ccd2"),{r:0}),0,.02,.105),rt(Rt(.085,.022,.006,this.led,{r:.003}),.34,-.06,.105),this.flapPivot),e.traverse(r=>{r.isMesh&&(r.castShadow=!0,r.receiveShadow=!0)}),this.group.add(e),this.body=e,this.wash=new Bn(16777215,0,3.4,2),this.wash.position.set(0,-.5,.75),this.group.add(this.wash);let s=new jr;s.setPositions(new Float32Array(eh*6)),s.setColors(new Float32Array(eh*6)),this.flowPos=s.attributes.instanceStart.data,this.flowCol=s.attributes.instanceColorStart.data,this.flowPos.setUsage(Fc),this.flowCol.setUsage(Fc),this.flow=new th(s,new Qr({linewidth:2.4,vertexColors:!0,blending:zn,depthWrite:!1,transparent:!0,toneMapped:!1})),this.flow.frustumCulled=!1,this.flow.position.z=.1+.15,this.flow.position.y=-.17,this.floorY=iM-(t.y+this.flow.position.y),this.flow.visible=!1,this.group.add(this.flow),this.seeds=Array.from({length:eh},(r,o)=>({phase:o*.618034%1,u:o*.381966%1*2-1,speed:.8+o*.7548%1*.5,wobble:o*2.399%(Math.PI*2)})),this.hit=new mt(new me(1.2,.6,.6),new Ce),this.hit.position.set(0,-.15,.25),this.hit.visible=!1,this.hit.userData={kind:"ac",id:t.id},this.group.add(this.hit),this.power=0,this.goal=0,this.color=new It(od.cool),this.goalColor=this.color.clone(),this.speed=ad.auto,this.swing="swing",this.angle=38,this.clock=0,this.hover=0,this.hoverGoal=0}anchor(t){return t.set(0,.12,.2).applyMatrix4(this.group.matrixWorld)}apply(t,{instant:e=!1}={}){this.goal=t.on&&!t.idle?1:0,this.goalColor.set(od[t.mode]||od.cool),this.speed=ad[t.fan]??ad.auto,t.sleep&&(this.speed*=.6),this.swing=t.swing,e&&(this.power=this.goal,this.color.copy(this.goalColor))}update(t){this.power+=(this.goal-this.power)*(1-Math.exp(-t*3.5)),Math.abs(this.goal-this.power)<.002&&(this.power=this.goal),this.color.lerp(this.goalColor,1-Math.exp(-t*5)),this.hover+=(this.hoverGoal-this.hover)*(1-Math.exp(-t*14)),this.clock+=t;let e=this.swing==="swing"?38+Math.sin(this.clock*.9)*26:tM[this.swing]??38;this.angle+=(e-this.angle)*(1-Math.exp(-t*4)),this.flapPivot.rotation.x=be.degToRad(this.angle*.9+10)*this.power,this.led.emissive.copy(this.color),this.led.emissiveIntensity=this.power*3,this.wash.color.copy(this.color),this.wash.intensity=this.power*1.4,this.body.scale.setScalar(1+this.hover*.06);let n=this.power>.004;return this.flow.visible=n,n&&this.writeFlow(),n||Math.abs(this.hoverGoal-this.hover)>.004||this.goal!==this.power}writeFlow(){let t=this.flowPos,e=this.flowCol,n=be.degToRad(this.angle),s=Math.sin(n),r=Math.cos(n),{r:o,g:a,b:l}=this.color,c=(h,f,u,d)=>{let g=nM*f,b=.36+.5*f,p=Math.sin(this.clock*1.6+h.wobble+f*5)*.035*f,m=-s*g-.35*f*f,M=Math.max(0,this.floorY-m);u[d]=h.u*(b+M*.5)+p,u[d+1]=m+M,u[d+2]=r*g+M*.6};for(let h=0;h<eh;h++){let f=this.seeds[h],u=(f.phase+this.clock*this.speed*f.speed)%1,d=Math.max(0,u-.085);c(f,u,t.array,h*6),c(f,d,t.array,h*6+3);let g=Math.pow(Math.sin(Math.PI*u),.7)*this.power*1.25;e.array[h*6]=o*g,e.array[h*6+1]=a*g,e.array[h*6+2]=l*g,e.array[h*6+3]=o*g*.1,e.array[h*6+4]=a*g*.1,e.array[h*6+5]=l*g*.1}t.needsUpdate=!0,e.needsUpdate=!0}};var sM={north:0,south:Math.PI,west:Math.PI/2,east:-Math.PI/2},Ea=be.degToRad,wa={rec:new It("#ff4157"),live:new It("#4fa8ff"),off:new It("#000000")},y0=3.2,ih=class{constructor(t){this.cfg=t,this.id=t.id,this.group=new kt,this.group.position.set(t.pos[0],t.y,t.pos[1]),this.group.rotation.y=sM[t.wall];let e=et("#eef0f3",{rough:.32}),n=et("#14161b",{rough:.5}),s=new kt;s.position.z=.1,s.add(rt(Rt(.09,.12,.016,e,{r:.006}),0,-.06,.008),rt(Rt(.03,.03,.1,e,{r:.008}),0,-.015,.06)),this.group.add(s),this.yaw=new kt,this.yaw.position.set(0,0,.1+.11),this.pitch=new kt,this.yaw.add(this.pitch);let r=Rt(.1,.085,.15,e,{r:.03});r.position.set(0,-.0425,0);let o=Rt(.11,.014,.07,e,{r:.006});o.position.set(0,.035,.045);let a=re(.033,.033,.012,n,32);a.rotation.x=Math.PI/2,a.position.set(0,0,.075),this.glass=new de({color:"#0b1020",roughness:.08,metalness:.6,emissive:"#0d2a5c",emissiveIntensity:.4});let l=re(.019,.019,.006,this.glass,28);l.rotation.x=Math.PI/2,l.position.set(0,0,.082),this.led=new de({color:"#202228",emissive:"#000000",roughness:.4});let c=new mt(new De(.006,12,8),this.led);c.position.set(.034,.024,.076),this.pitch.add(r,o,a,l,c),this.yaw.add(rt(Rt(.034,.03,.034,e,{r:.01}),0,.02,-.06)),this.group.add(this.yaw),this.group.traverse(h=>{h.isMesh&&(h.castShadow=!0,h.receiveShadow=!0)}),this.cone=rM(t.fov,16/9),this.cone.visible=!1,this.pitch.add(this.cone),this.hit=new mt(new me(.42,.36,.5),new Ce),this.hit.position.set(0,-.04,.3),this.hit.visible=!1,this.hit.userData={kind:"camera",id:t.id},this.group.add(this.hit),this.aim={yaw:0,pitch:0},this.goal={yaw:0,pitch:0},this.ledColor=wa.off.clone(),this.ledGoal=wa.off.clone(),this.blink=0,this.hover=0,this.hoverGoal=0,this.coneLevel=0,this.coneGoal=0,this.recording=!1}anchor(t){return t.set(0,.08,.25).applyMatrix4(this.group.matrixWorld)}apply(t,{instant:e=!1}={}){let n=this.cfg;this.goal.yaw=t.on?Ea(n.aim+(t.pan||0)):0,this.goal.pitch=t.on?Ea(n.tilt+(t.tiltBy||0)):Ea(82),this.recording=t.on&&t.record,this.ledGoal.copy(!t.on||!t.led||t.online===!1?wa.off:t.record?wa.rec:wa.live),e&&(this.aim.yaw=this.goal.yaw,this.aim.pitch=this.goal.pitch,this.ledColor.copy(this.ledGoal))}showCone(t){this.coneGoal=t?1:0}update(t){let e=1-Math.exp(-t*5);this.aim.yaw+=(this.goal.yaw-this.aim.yaw)*e,this.aim.pitch+=(this.goal.pitch-this.aim.pitch)*e,this.yaw.rotation.y=this.aim.yaw,this.pitch.rotation.x=this.aim.pitch,this.ledColor.lerp(this.ledGoal,1-Math.exp(-t*8)),this.blink+=t;let n=this.recording?.55+.45*Math.sin(this.blink*3.2):1;return this.led.emissive.copy(this.ledColor),this.led.emissiveIntensity=3*n,this.hover+=(this.hoverGoal-this.hover)*(1-Math.exp(-t*14)),this.yaw.scale.setScalar(1+this.hover*.12),this.coneLevel+=(this.coneGoal-this.coneLevel)*(1-Math.exp(-t*6)),this.cone.visible=this.coneLevel>.01,this.cone.visible&&(this.cone.userData.fill.opacity=.09*this.coneLevel,this.cone.userData.edges.opacity=.5*this.coneLevel),Math.abs(this.goal.yaw-this.aim.yaw)+Math.abs(this.goal.pitch-this.aim.pitch)>.001||Math.abs(this.hoverGoal-this.hover)>.004||Math.abs(this.coneGoal-this.coneLevel)>.004||this.recording&&this.coneLevel>.5}lens(t){this.group.updateWorldMatrix(!0,!0),t.position.set(0,0,.09).applyMatrix4(this.pitch.matrixWorld);let e=new I(0,0,1).applyMatrix4(this.pitch.matrixWorld);return t.up.set(0,1,0),t.lookAt(e),t}};function rM(i,t){let e=Math.tan(Ea(i/2))*y0,n=e/t,s=[0,0,.08],r=[[-e,n],[e,n],[e,-n],[-e,-n]].map(([d,g])=>[d,g,y0]),o=[];for(let d=0;d<4;d++)o.push(...s,...r[d],...r[(d+1)%4]);let a=new pe;a.setAttribute("position",new Jt(o,3));let l=new Ce({color:"#7cc4ff",transparent:!0,opacity:0,depthWrite:!1,side:xn,toneMapped:!1}),c=[];for(let d=0;d<4;d++)c.push(...s,...r[d],...r[d],...r[(d+1)%4]);let h=new pe;h.setAttribute("position",new Jt(c,3));let f=new qn({color:"#9fd4ff",transparent:!0,opacity:0,depthWrite:!1,toneMapped:!1}),u=new kt;return u.add(new mt(a,l),new si(h,f)),u.userData={fill:l,edges:f},u.traverse(d=>{d.castShadow=!1,d.receiveShadow=!1,d.raycast=()=>{}}),u}var b0=(i,t)=>be.radToDeg(2*Math.atan(Math.tan(Ea(i/2))/t));var sh={multi:["#ff3045","#ffb21f","#2fd85c","#2f7bff","#ff4fd2"],warm:["#ffb056","#ffc078","#ffa645"],cool:["#eef3ff","#dfe8ff"],blue:["#2f6dff","#4f86ff"],icy:["#eaf4ff","#5aa8ff"],red:["#ff2b3a","#ff4250"],green:["#22df5e","#3ce872"],purple:["#9d4dff","#b56bff"]};function M0(i,t){let e=t.map(n=>i.rooms.find(s=>s.id===n)).filter(Boolean).reduce((n,s)=>n+s.w*s.d,0);return Math.max(20,e*4.2)}var Zs=Math.PI*2,Ta=()=>typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches,oM=i=>[...String(i)].reduce((t,e)=>Math.imul(t^e.charCodeAt(0),16777619),2166136261),aM={green:{base:"#1d5a34",tip:"#2f7f47",rough:.85,metal:0},blue:{base:"#2e5a63",tip:"#6f9ea2",rough:.8,metal:0},frosted:{base:"#25603b",tip:"#eef4f6",rough:.9,metal:0},white:{base:"#c9d3da",tip:"#f4f7fa",rough:.75,metal:0},silver:{base:"#8c97a3",tip:"#d6dde4",rough:.35,metal:.55},gold:{base:"#8a6a2a",tip:"#e0bd62",rough:.35,metal:.55}},lM={classic:["#c8102e","#d9a520","#b0101f"],silver:["#c6ccd4","#3466d6","#eef1f5"],candy:["#e0202f","#f5f5f5"],rainbow:["#e53935","#fdd835","#43a047","#1e88e5","#8e24aa"],none:[]},cM={classic:{tiers:5,flare:1.06,droop:.05},slim:{tiers:7,flare:1.02,droop:.035},full:{tiers:4,flare:1.14,droop:.07}},hM=new De(1,10,8),S0=new It("#3a3f4c"),rh=new It;function uM(i,t,e,n,s,r){switch(i){case"twinkle":{let o=.5+.5*Math.sin(n*(1.3+s*2.2)+s*40);return .28+.72*o*o*o}case"chase":return .18+.82*(.5+.5*Math.cos(Zs*(t/Math.max(1,e)*6-n*.55)))**4;case"fade":return .18+.82*(.5+.5*Math.sin(n*1.25-r*2.1));default:return 1}}var oh=class{constructor(t){this.cfg=t,this.id=t.id,this.rand=Bi(oM(t.id)),this.group=new kt,this.model=new kt,this.group.add(this.model),this.lights=[],this.glows=[],this.level=0,this.goal=0,this.hover=0,this.hoverGoal=0,this.pulse=0,this.delay=0,this.time=this.rand()*100,this.palette=t.festive.lights,this.effect=t.festive.effect,this.brightness=1}bulbs(t,e){let n=t.length/3,s=new ji(hM,new Ce({color:"#ffffff"}),n),r=new ve;for(let o=0;o<n;o++)r.makeScale(e,e,e).setPosition(t[o*3],t[o*3+1],t[o*3+2]),s.setMatrixAt(o,r),s.setColorAt(o,S0);s.frustumCulled=!1,s.castShadow=s.receiveShadow=!1,this.bulbMesh=s,this.phases=Float32Array.from({length:n},()=>this.rand()),this.model.add(s),this.paint()}hitBox(t,e,n,s){this.pivotY=s,this.hit=new mt(new me(t,e,n),new Ce),this.hit.position.y=s,this.hit.visible=!1,this.hit.userData={kind:"light",id:this.cfg.id},this.group.add(this.hit)}room(t,e,n,s,r){let o=new Bn(16777215,0,e,2);o.position.set(n,s,r),o.userData.max=t,o.userData.canShadow=!1,this.lights.push(o),this.group.add(o)}anchor(t){return t.set(0,(this.pivotY??1)+.25,0).applyMatrix4(this.group.matrixWorld)}apply(t,{instant:e=!1,delay:n=0}={}){let s=this.cfg.capabilities.includes("brightness");this.goal=t.on?1:0,this.brightness=s?t.brightness:1;let r=sh[t.palette]?t.palette:this.cfg.festive.lights,o=t.effect||this.cfg.festive.effect,a=r!==this.palette||o!==this.effect;this.palette=r,this.effect=o,this.delay=n,e?(this.level=this.goal,this.write()):a&&this.paint()}bump(){this.pulse=1}get animating(){return this.level>.01&&this.effect!=="steady"&&!Ta()}update(t){if(this.time+=t,this.delay>0)return this.delay-=t,!0;let e=this.goal-this.level,n=this.hoverGoal-this.hover;return Math.abs(e)>.002||Math.abs(n)>.004||this.pulse>.004?(this.level+=e*(1-Math.exp(-t*(this.goal>this.level?6:4.5))),this.hover+=n*(1-Math.exp(-t*14)),this.pulse*=Math.exp(-t*7),this.write(),!0):this.level!==this.goal||this.hover!==this.hoverGoal||this.pulse!==0?(this.level=this.goal,this.hover=this.hoverGoal,this.pulse=0,this.write(),!0):(this.animating&&this.paint(),!1)}write(){this.paint();let t=1+this.hover*.05+Math.sin(this.pulse*Math.PI)*.06;this.model.scale.setScalar(t)}paint(){let t=this.bulbMesh;if(!t)return;let e=sh[this.palette]||sh.warm,n=t.count,s=Math.pow(this.level,1.3)*(.35+.65*this.brightness),r=Ta()?"steady":this.effect,o=0;for(let c=0;c<n;c++){let h=c%e.length;rh.set(e[h]);let f=s>.001?uM(r,c,n,this.time,this.phases[c],h):0;o+=f;let u=s*f*3.2;t.setColorAt(c,rh.multiplyScalar(u+.16).add(S0.clone().multiplyScalar(.55*(1-Math.min(1,u)))))}t.instanceColor.needsUpdate=!0;let a=e.reduce((c,h)=>c.add(rh.set(h)),new It(0,0,0)).multiplyScalar(1/e.length),l=n?.55+.45*(o/n):1;for(let c of this.lights)c.color.copy(a),c.intensity=c.userData.max*s*l;for(let c of this.glows)c.emissiveIntensity=.15+2.4*s}};function hd(i,t,e,n,s,r){let a=new ze(t,i,e,36,2,!0),l=a.attributes.position,c=[],h=new It(s.base),f=new It(s.tip),u=new It;for(let d=0;d<l.count;d++){let g=l.getX(d),b=l.getY(d),p=l.getZ(d),m=Math.atan2(p,g),M=b<-e/2+1e-4,y=Math.abs(b)<1e-4,v=Math.hypot(g,p),w=b;if(M){let x=Math.round((m+Math.PI)/Zs*18*2)%2;v*=x?1+r()*.06:.8,w=b-(x?n*(.7+r()*.6):-n*.4)}else y&&(v*=1.04+r()*.05);l.setXYZ(d,Math.cos(m)*v,w,Math.sin(m)*v);let E=M?1:y?.45:.1;u.copy(h).lerp(f,E*(.75+r()*.25)),c.push(u.r,u.g,u.b)}return a.setAttribute("color",new Jt(c,3)),a.computeVertexNormals(),a}function dM(i){let t=new $n;for(let n=0;n<10;n++){let s=Math.PI/2+n*Math.PI/5,r=n%2?i*.45:i;n?t.lineTo(Math.cos(s)*r,Math.sin(s)*r):t.moveTo(Math.cos(s)*r,Math.sin(s)*r)}let e=new Ui(t,{depth:i*.22,bevelEnabled:!0,bevelSize:i*.06,bevelThickness:i*.06,bevelSegments:1});return e.translate(0,0,-i*.11),e}var ld=class extends oh{constructor(t){super(t);let e=t.festive,n=e.height,s=e.width/2,r=this.rand;this.group.position.set(t.pos[0],0,t.pos[1]),this.group.rotation.y=be.degToRad(t.rot||0);let o=e.style==="spiral"?0:Math.max(.08,n*.1),a=o*.75,l=n*(e.topper==="none"?.99:.93),c=l-a,h=[],f=u=>s*Math.max(0,1-(u-a)/c);if(e.style==="spiral"){let u=et("#1d2a22",{rough:.5,metal:.4});this.model.add(rt(re(.012,.016,l,u,8),0,0,0)),this.model.add(rt(re(s*.35,s*.4,.025,et("#22262e",{rough:.5,metal:.5})),0,0,0));let d=Math.round(n*3.2)+3,g=[];for(let p=0;p<=240;p++){let m=p/240,M=m*d*Zs,y=s*(1-m)+.01;g.push(new I(Math.cos(M)*y,.04+m*(l-.04),Math.sin(M)*y))}this.model.add(new mt(new Fs(new ns(g),360,.006,5),u));let b=Math.round(Math.min(220,Math.max(60,n*95)));for(let p=0;p<b;p++){let m=(p+.5)/b,M=m*d*Zs,y=s*(1-m)+.018;h.push(Math.cos(M)*y,.04+m*(l-.04),Math.sin(M)*y)}f=()=>0}else{let u=cM[e.style],d=aM[e.color],g=new de({vertexColors:!0,flatShading:!0,roughness:d.rough,metalness:d.metal,side:xn});this.model.add(rt(re(.03+s*.05,.04+s*.06,o+.05,et("#5a3a22",{rough:.9}),10),0,0,0));let b=[],p=c/u.tiers*1.7;for(let E=0;E<u.tiers;E++){let x=a+(c-p*.55)*(E/Math.max(1,u.tiers-1))*(E===u.tiers-1?1:.98),_=Math.min(l,x+p),A=f(x)*u.flare,R=Math.max(.012,f(_)*.35);b.push({yb:x,yt:_,rb:A,rt:R});let D=new mt(hd(A,R,_-x,u.droop*n*.35,d,r),g);D.position.y=(x+_)/2,D.rotation.y=r()*Zs,D.castShadow=!0,D.receiveShadow=!0,this.model.add(D)}f=E=>b.reduce((x,_)=>E<_.yb||E>_.yt?x:Math.max(x,_.rb+(_.rt-_.rb)*((E-_.yb)/(_.yt-_.yb))),0);let m=Math.round(n*2.6)+3,M=Math.round(Math.min(200,Math.max(45,n*70)));for(let E=0;E<M;E++){let x=(E+.5)/M,_=a+.03+x*(c*.94),A=x*m*Zs+(r()-.5)*.35,R=f(_)*(.86+r()*.12)+.01;h.push(Math.cos(A)*R,_,Math.sin(A)*R)}let y=lM[e.ornaments];if(y.length){let E=Math.round(Math.min(70,Math.max(10,n*17))),x=new ji(new De(1,14,10),new de({roughness:.22,metalness:.65}),E),_=new ve;for(let A=0;A<E;A++){let R=b[Math.floor(r()*b.length*.999)],D=R.yb+(R.yt-R.yb)*(.04+r()*.32),N=r()*Zs,B=f(D)*.93,P=(.022+r()*.016)*Math.min(1.4,Math.max(.8,n/1.8));_.makeScale(P,P,P).setPosition(Math.cos(N)*B,D-P,Math.sin(N)*B),x.setMatrixAt(A,_),x.setColorAt(A,rh.set(y[A%y.length]))}x.castShadow=!0,this.model.add(x)}let v=new mt(new Ds(s*.62+.1,32),et("#7d1820",{rough:.95}));v.rotation.x=-Math.PI/2,v.position.y=.006;let w=new mt(new Us(s*.62+.08,s*.62+.13,40),et("#eef0f2",{rough:.95}));w.rotation.x=-Math.PI/2,w.position.y=.008,v.receiveShadow=w.receiveShadow=!0,this.model.add(v,w)}if(e.gifts&&this.model.add(fM(s,n,r)),e.topper!=="none"){let u=.06+n*.025,d=e.topper==="star",g=new de({color:d?"#e8b93c":"#e9f3ff",roughness:.3,metalness:d?.6:.2,emissive:d?"#ffb92e":"#9fd0ff",emissiveIntensity:.15});this.glows.push(g);let b=new kt;if(d)b.add(new mt(dM(u),g));else for(let p=0;p<3;p++){let m=new mt(new me(u*2,u*.16,u*.08),g);m.rotation.z=p*Math.PI/3,b.add(m);for(let M of[-1,1])for(let y of[-1,1]){let v=new mt(new me(u*.5,u*.1,u*.06),g),w=p*Math.PI/3,E=M*u*.62;v.position.set(Math.cos(w)*E,Math.sin(w)*E,0),v.rotation.z=w+y*Math.PI/4,b.add(v)}}b.position.y=l+u*.95,this.model.add(b)}this.bulbs(h,e.style==="spiral"?.015:.017+n*.002),this.room(2.6,3.6,0,n*.5,.25+s*.4),this.hitBox(Math.max(.5,e.width),n+.1,Math.max(.5,e.width),n/2)}};function fM(i,t,e){let n=new kt,s=[["#b3202c","#e8c05a"],["#1f6b45","#d32f3a"],["#2e4fa8","#e6e9ee"],["#e8e1d0","#b3202c"],["#6c2a8a","#e8c05a"]],r=3+Math.floor(e()*3);for(let o=0;o<r;o++){let[a,l]=s[(o+Math.floor(e()*5))%s.length],c=.14+e()*.14,h=.1+e()*.12,f=.14+e()*.12,u=new kt,d=et(a,{rough:.6}),g=et(l,{rough:.35,metal:.2});u.add(Rt(c,h,f,d,{r:.008})),u.add(Rt(c+.004,h+.004,.025,g,{r:0}),Rt(.025,h+.004,f+.004,g,{r:0}));let b=new mt(new Fn(.022,.008,6,12),g);b.position.y=h+.01,b.rotation.y=e()*Math.PI,u.add(b);let p=Math.PI/2+(o-(r-1)/2)*.85+(e()-.5)*.3,m=i*.75+.08+e()*.08;u.position.set(Math.cos(p)*m,.008,Math.sin(p)*m),u.rotation.y=e()*Math.PI,u.traverse(M=>{M.isMesh&&(M.castShadow=!0,M.receiveShadow=!0)}),n.add(u)}return t<.9&&n.scale.setScalar(.7),n}var cd=class extends oh{constructor(t,e){super(t);let n=t.festive,s=n.length,[r,o]=t.mount?.pos??t.pos;this.group.position.set(r,0,o),this.group.rotation.y=be.degToRad(t.mount?.rot??t.rot??0);let a=t.y??e-.12,l=.03,c=[],h=[];if(n.style==="curtain"){let g=Math.max(3,Math.round(s/.14));for(let b=0;b<g;b++){let p=-s/2+s*(b+.5)/g,m=n.drop*(.72+.28*(b*7%5)/4);h.push(p,a,l,p,a-m,l);for(let M=a-.06;M>a-m;M-=.1)c.push(p+(this.rand()-.5)*.01,M,l+.005)}h.push(-s/2,a,l,s/2,a,l),this.hitBox(s+.2,n.drop+.15,.3,a-n.drop/2)}else{let g=Math.max(1,Math.round(s/.7)),b=n.style==="swag"?Math.min(.22,s/g*.28):.015,p=y=>{let v=y*g%1;return a-b*4*v*(1-v)},m=n.style==="swag"?.075:.085,M=Math.max(6,Math.round(s*(n.style==="swag"?1.15:1)/m));for(let y=0;y<=80;y++){let v=y/80;h.push(-s/2+s*v,p(v),l),y&&y<80&&h.push(-s/2+s*v,p(v),l)}for(let y=0;y<M;y++){let v=(y+.5)/M;c.push(-s/2+s*v,p(v)-.02,l+.008)}this.hitBox(s+.2,.45,.3,a-.15)}let f=new si(new pe().setAttribute("position",new Jt(h,3)),new qn({color:"#1e3324"}));this.model.add(f),this.bulbs(c,.016);let u=n.style==="curtain"?a-n.drop/2:a-.25,d=Math.max(1,Math.round(s/2.4));for(let g=0;g<d;g++)this.room(1.4/Math.sqrt(d),2.4,-s/2+s*(g+.5)/d,u,.3)}};function w0(i,t){return i.festive.kind==="tree"?new ld(i):new cd(i,t)}function ah(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new pe,c=0;for(let h=0;h<i.length;++h){let f=i[h],u=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in f.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(f.attributes[d]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in f.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(f.morphAttributes[d])}if(t){let d;if(e)d=f.index.count;else if(f.attributes.position!==void 0)d=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(e){let h=0,f=[];for(let u=0;u<i.length;++u){let d=i[u].index;for(let g=0;g<d.count;++g)f.push(d.getX(g)+h);h+=i[u].attributes.position.count}l.setIndex(f)}for(let h in r){let f=E0(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,f)}for(let h in o){let f=o[h][0].length;if(f!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<f;++u){let d=[];for(let b=0;b<o[h].length;++b)d.push(o[h][b][u]);let g=E0(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}}return l}function E0(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new Ie(o,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let f=l/e;for(let u=0,d=h.count;u<d;u++)for(let g=0;g<e;g++){let b=h.getComponent(u,g);a.setComponent(u+f,g,b)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var Js=Math.PI*2,ud=i=>{let t=Math.min(1,Math.max(0,i));return t*t*(3-2*t)},pM=i=>{let t=Math.min(1,Math.max(0,i))-1;return 1+t*t*(2.6*t+1.6)},Aa=null;function ch(){if(Aa)return Aa;let i=document.createElement("canvas");i.width=i.height=64;let t=i.getContext("2d"),e=t.createRadialGradient(32,32,0,32,32,32);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.35,"rgba(255,255,255,0.85)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),Aa=new hn(i),Aa.colorSpace=qe,Aa}var lh=new yt;function I0(i,t){return i.getDrawingBufferSize(lh),lh.y/(2*Math.tan(be.degToRad(t.fov)/2))}var mM=`
  attribute float speed;
  attribute float size;
  attribute float phase;
  uniform float time;
  uniform float scale;
  uniform float wind;
  uniform float sway;
  uniform float roofY;
  uniform float opacity;
  uniform vec4 area;   // x0, z0, width, depth of the box the snow falls through
  uniform vec2 column; // its floor and height
  uniform vec4 roof;   // minX, minZ, maxX, maxZ of the home: snow settles on its walls there
  varying float vAlpha;
  void main() {
    vec3 p = position;
    p.y = column.x + mod(p.y - column.x - time * speed, column.y);
    p.x = area.x + mod(p.x - area.x + time * wind * (0.6 + phase * 0.8), area.z);
    float w = time * (0.45 + phase * 0.9) + phase * 40.0;
    p.x += sin(w) * 0.14 * sway;
    p.z += cos(w * 0.77) * 0.14 * sway;
    // In at the top, out at the bottom and at the ends the wind carries it round from.
    float a = smoothstep(column.x, column.x + 0.3, p.y) * (1.0 - smoothstep(column.x + column.y - 1.0, column.x + column.y, p.y));
    a *= smoothstep(0.0, 1.2, min(p.x - area.x, area.x + area.z - p.x));
    if (p.x > roof.x && p.x < roof.z && p.z > roof.y && p.z < roof.w) a *= smoothstep(roofY, roofY + 0.3, p.y);
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_PointSize = max(1.5, size * scale / -mv.z);
    gl_Position = projectionMatrix * mv;
    vAlpha = a * opacity * (0.5 + 0.5 * phase);
  }
`,gM=`
  uniform sampler2D map;
  varying float vAlpha;
  void main() {
    float a = texture2D(map, gl_PointCoord).a * vAlpha;
    if (a < 0.01) discard;
    gl_FragColor = vec4(0.93, 0.96, 1.0, a);
  }
`;function xM(i,t){let e=i.x1-i.x0,n=i.z1-i.z0,s=i.y1-i.y0,r=Math.round(Math.min(4200,Math.max(1500,e*n*s*1.25))),o=new Float32Array(r*3),a=new Float32Array(r),l=new Float32Array(r),c=new Float32Array(r);for(let d=0;d<r;d++){o[d*3]=i.x0+t()*e,o[d*3+1]=i.y0+t()*s,o[d*3+2]=i.z0+t()*n;let g=t();l[d]=g<.72?.028+t()*.018:g<.95?.05+t()*.02:.08+t()*.04,a[d]=(.35+t()*.35)*(l[d]>.07?.7:1),c[d]=t()}let h=new pe().setAttribute("position",new Ie(o,3)).setAttribute("speed",new Ie(a,1)).setAttribute("size",new Ie(l,1)).setAttribute("phase",new Ie(c,1)),f={map:{value:ch()},time:{value:0},scale:{value:800},opacity:{value:0},wind:{value:.12},sway:{value:1},roofY:{value:3},area:{value:new Te(i.x0,i.z0,e,n)},column:{value:new yt(i.y0,s)},roof:{value:new Te}},u=new Qi(h,new Ne({uniforms:f,vertexShader:mM,fragmentShader:gM,transparent:!0,depthWrite:!1}));return u.frustumCulled=!1,u.onBeforeRender=(d,g,b)=>{f.scale.value=I0(d,b)},{points:u,uniforms:f}}var _M=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,vM=`
  uniform sampler2D map;
  uniform sampler2D alphaMap;
  uniform vec3 light;
  uniform vec3 glow;
  uniform float opacity;
  varying vec2 vUv;
  void main() {
    vec3 c = texture2D(map, vUv).rgb * light + glow;
    gl_FragColor = vec4(c, texture2D(alphaMap, vUv).g * opacity);
  }
`;function yM(i,t,e){let s=document.createElement("canvas");s.width=s.height=512;let r=s.getContext("2d");r.fillStyle="#ffffff",r.fillRect(0,0,512,512);for(let b=0;b<70;b++){let p=e()*512,m=e()*512,M=20+e()*70,y=r.createRadialGradient(p,m,0,p,m,M);y.addColorStop(0,`rgba(170,190,220,${.1+e()*.12})`),y.addColorStop(1,"rgba(170,190,220,0)"),r.fillStyle=y,r.fillRect(p-M,m-M,M*2,M*2)}let o=512/(2*i);for(let[b,p,m]of t){let M=256+b*o,y=512/2+p*o,v=m*o,w=r.createRadialGradient(M,y,0,M,y,v);w.addColorStop(0,"rgba(80,100,140,0.45)"),w.addColorStop(.55,"rgba(90,110,150,0.25)"),w.addColorStop(1,"rgba(90,110,150,0)"),r.fillStyle=w,r.fillRect(M-v,y-v,v*2,v*2)}let a=new hn(s);a.colorSpace=qe;let l=document.createElement("canvas");l.width=l.height=256;let c=l.getContext("2d"),h=c.createRadialGradient(128,128,20,128,128,128);h.addColorStop(0,"#ffffff"),h.addColorStop(.6,"#ffffff"),h.addColorStop(1,"#000000"),c.fillStyle=h,c.fillRect(0,0,256,256);let f=new hn(l),u={map:{value:a},alphaMap:{value:f},opacity:{value:0},light:{value:new I(1,1,1)},glow:{value:bM("#2a3a5c",.9)}},d=new Ne({uniforms:u,vertexShader:_M,fragmentShader:vM,transparent:!0,depthWrite:!1}),g=new mt(new Ds(i,64),d);return g.rotation.x=-Math.PI/2,{mesh:g,uniforms:u,albedo:new It("#e3eaf5")}}function bM(i,t=1){let e=new It(i).multiplyScalar(t);return new I(e.r,e.g,e.b)}var MM=`
  attribute vec3 color;
  attribute vec3 glow;
  attribute vec4 grow; // xyz: the foot it grows from; w: its delay
  uniform float growth;
  uniform float rising;
  uniform float still;
  varying vec3 vColor;
  varying vec3 vGlow;
  varying vec3 vNormal;
  float ease(float x) { float t = clamp(x, 0.0, 1.0); return t * t * (3.0 - 2.0 * t); }
  float backOut(float x) { float t = clamp(x, 0.0, 1.0) - 1.0; return 1.0 + t * t * (2.6 * t + 1.6); }
  void main() {
    float k = (growth * 1.8 - grow.w) / 0.8;
    float e = rising > 0.5 ? (still > 0.5 ? ease(k) : backOut(k)) : ease(growth * 1.8 - grow.w * 0.3);
    vec3 p = grow.xyz + (position - grow.xyz) * max(0.001, e);
    vColor = color;
    vGlow = glow;
    vNormal = normalize(mat3(modelMatrix) * normal);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
  }
`,SM=`
  uniform vec3 moonDir;
  uniform vec3 moonColor;
  uniform vec3 sky;
  uniform vec3 earth;
  varying vec3 vColor;
  varying vec3 vGlow;
  varying vec3 vNormal;
  void main() {
    vec3 n = normalize(vNormal) * (gl_FrontFacing ? 1.0 : -1.0);
    vec3 light = moonColor * max(dot(n, moonDir), 0.0) + mix(earth, sky, 0.5 * n.y + 0.5);
    gl_FragColor = vec4(vColor * light * 0.31830989 + vGlow, 1.0);
  }
`;function T0(i){return new Ne({uniforms:{...i,growth:{value:1},rising:{value:1},still:{value:1}},vertexShader:MM,fragmentShader:SM,side:xn})}function fd(i,{foot:t=i.position,delay:e=0,flat:n=!1,local:s=!1,skip:r=[]}={}){i.updateMatrixWorld(!0);let o=s?i.matrixWorld.clone().invert():i.parent?i.parent.matrixWorld.clone().invert():new ve,a=[t.x,t.y,t.z,e],l=(f,u)=>{let d=new Float32Array(f*u.length);for(let g=0;g<d.length;g++)d[g]=u[g%u.length];return d},c=[],h=f=>{if(!r.includes(f)){if(f.isMesh){let u=f.geometry.index?f.geometry.toNonIndexed():f.geometry.clone();for(let p of Object.keys(u.attributes))["position","normal","color"].includes(p)||u.deleteAttribute(p);u.applyMatrix4(new ve().multiplyMatrices(o,f.matrixWorld)),(n||!u.attributes.normal)&&u.computeVertexNormals();let d=u.attributes.position.count,g=f.material;u.attributes.color||u.setAttribute("color",new Ie(l(d,g.color.clone().multiplyScalar(1-(g.metalness||0)*.55).toArray()),3));let b=g.emissive?g.emissive.clone().multiplyScalar(g.emissiveIntensity??1):new It(0);u.setAttribute("glow",new Ie(l(d,b.toArray()),3)),u.setAttribute("grow",new Ie(l(d,a),4)),c.push(u)}for(let u of f.children)h(u)}};return h(i),c}function dd(i,t,e=[]){let n=fd(i,{local:!0,skip:e}),s=[],r=o=>{if(!e.includes(o)){o.isMesh&&s.push(o);for(let a of o.children)r(a)}};r(i);for(let o of s)o.parent.remove(o);n.length&&i.add(new mt(ah(n),t))}var wM=`
  attribute float phase;
  uniform float time;
  uniform float scale;
  uniform float opacity;
  varying float vAlpha;
  void main() {
    float tw = sin(time * (0.6 + phase * 1.8) + phase * 60.0);
    vAlpha = pow(max(0.0, tw), 14.0) * opacity;
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    gl_PointSize = max(1.0, 0.06 * scale / -mv.z);
    gl_Position = projectionMatrix * mv;
  }
`,EM=`
  uniform sampler2D map;
  varying float vAlpha;
  void main() {
    float a = texture2D(map, gl_PointCoord).a * vAlpha;
    if (a < 0.01) discard;
    gl_FragColor = vec4(vec3(1.7, 1.85, 2.2) * a, 1.0);
  }
`;function TM(i,t){let e=i.length/3,n=new pe().setAttribute("position",new Jt(i,3)).setAttribute("phase",new Ie(Float32Array.from({length:e},()=>t()),1)),s={map:{value:ch()},time:{value:0},scale:{value:800},opacity:{value:0}},r=new Qi(n,new Ne({uniforms:s,vertexShader:wM,fragmentShader:EM,transparent:!0,depthWrite:!1,blending:zn}));return r.frustumCulled=!1,r.onBeforeRender=(o,a,l)=>{s.scale.value=I0(o,l)},{mesh:r,uniforms:s}}var AM={base:"#143524",tip:"#f2f6fb"},RM=new de({roughness:.95});function A0(i,t){let e=new It(t),n=i.attributes.position.count,s=new Float32Array(n*3);for(let r=0;r<n;r++)s[r*3]=e.r,s[r*3+1]=e.g,s[r*3+2]=e.b;return i.setAttribute("color",new Ie(s,3)),i}function CM(i,t,e){let n=i*(.27+e()*.07),s=i*.12,r=s*.8,o=i-r,a=Math.min(5,3+Math.round(i)),l=[A0(re(n*.08,n*.11,s+.05,null,7).geometry,"#3b2a1d")],c=new De(1,12,5,0,Js,0,Math.PI/2);c.scale(n*.95,.09,n*.95),l.push(A0(c,"#eef3fa"));let h=b=>n*Math.max(0,1-(b-r)/o),f=o/a*1.7,u=[];for(let b=0;b<a;b++){let p=r+(o-f*.55)*(b/Math.max(1,a-1)),m=Math.min(i,p+f),M=h(p)*1.1,y=Math.max(.01,h(m)*.3);u.push({yb:p,yt:m,rb:M,rt:y});let v=hd(M,y,m-p,.06*i*.35,AM,e);v.rotateY(e()*Js),v.translate(0,(p+m)/2,0),l.push(v)}return{mesh:new mt(ah(l),t),outer:b=>u.reduce((p,m)=>b<m.yb||b>m.yt?p:Math.max(p,m.rb+(m.rt-m.rb)*((b-m.yb)/(m.yt-m.yb))),0),y0:r,span:o}}function IM(){let i=new kt,t=new de({color:"#f4f7fc",roughness:.9,emissive:"#22304c",emissiveIntensity:.35}),e=et("#15161a",{rough:.6}),n=[[.3,.26],[.22,.68],[.155,.99]];for(let[h,f]of n){let u=new mt(new De(h,20,14),t);u.position.y=f,u.scale.y=.94,i.add(u)}for(let h of[-.05,.05])i.add(rt(new mt(new De(.018,8,6),e),h,1.03,.14));for(let h of[.6,.7,.8])i.add(rt(new mt(new De(.02,8,6),e),0,h,.215-Math.abs(h-.68)*.25));let s=new mt(new es(.025,.14,10),et("#ec7a1c",{rough:.5}));s.rotation.x=Math.PI/2,s.position.set(0,.99,.2),i.add(s);let r=et("#4a3322",{rough:.9});for(let h of[-1,1]){let f=new mt(new ze(.012,.016,.42,6),r);f.position.set(h*.34,.78,0),f.rotation.z=h*-1.05,i.add(f);let u=new mt(new ze(.008,.01,.12,5),r);u.position.set(h*.5,.92,0),u.rotation.z=h*-.3,i.add(u)}let o=et("#1b1d24",{rough:.7});i.add(rt(re(.13,.13,.015,o,20),0,1.11,0)),i.add(rt(re(.085,.09,.16,o,20),0,1.12,0)),i.add(rt(re(.091,.091,.03,et("#b3202c",{rough:.6}),20),0,1.13,0));let a=et("#c8102e",{rough:.95}),l=new mt(new Fn(.15,.035,8,20),a);l.rotation.x=Math.PI/2,l.position.y=.86,i.add(l);let c=new mt(new me(.07,.24,.025),a);return c.position.set(.09,.74,.17),c.rotation.z=.25,i.add(c),i}function PM(i){let t=new kt,e=et("#7a5534",{rough:.9}),n=et("#c9a77d",{rough:.9}),s=et("#2b1d14",{rough:.8}),r=new mt(new Ls(.13,.36,4,10),e);r.rotation.x=Math.PI/2,r.position.y=.5,t.add(r);let o=new mt(new ze(.06,.08,.3,8),e);o.position.set(0,.68,.27),o.rotation.x=.6,t.add(o);let a=new mt(new Ls(.065,.12,4,8),e);a.rotation.x=Math.PI/2-.25,a.position.set(0,.82,.38),t.add(a);let l=new mt(new De(.05,8,6),n);l.position.set(0,.79,.47),t.add(l);let c=i?new de({color:"#ff2a2a",emissive:"#ff1a1a",emissiveIntensity:3.2,roughness:.3}):s;t.add(rt(new mt(new De(i?.034:.022,10,8),c),0,.8,.52));let h=et("#d8c19a",{rough:.7});for(let d of[-1,1]){let g=new mt(new ze(.008,.012,.2,5),h);g.position.set(d*.06,.95,.33),g.rotation.z=d*-.5,g.rotation.x=-.3,t.add(g);let b=new mt(new ze(.006,.009,.09,5),h);b.position.set(d*.1,.99,.37),b.rotation.z=d*.2,b.rotation.x=.5,t.add(b);let p=new mt(new es(.025,.07,6),e);p.position.set(d*.07,.88,.32),p.rotation.z=d*-1.2,t.add(p)}t.add(rt(new mt(new De(.04,8,6),n),0,.55,-.31));let f=new mt(new Fn(.135,.018,6,16),et("#b3202c",{rough:.5}));f.position.set(0,.5,.12),t.add(f),t.add(rt(new mt(new De(.03,8,6),et("#e0b64a",{rough:.3,metal:.8})),0,.36,.14));let u=[];for(let[d,g,b]of[[-.07,.2,1],[.07,.2,1],[-.07,-.2,0],[.07,-.2,0]]){let p=new kt;p.position.set(d,.45,g);let m=new mt(new ze(.022,.018,.36,6),e);m.position.y=-.18;let M=new mt(new ze(.022,.024,.04,6),s);M.position.y=-.37,p.add(m,M),p.userData.front=b,u.push(p),t.add(p)}return t.userData.legs=u,t}function LM(i){let t=new kt,e=new kt;t.add(e);let n=new de({color:"#b5121b",roughness:.4,metalness:.15}),s=new de({color:"#e2b552",roughness:.25,metalness:.85,emissive:"#5a3a00",emissiveIntensity:.4}),r=.62,o=new $n;o.moveTo(-.6,0),o.lineTo(-.62,.6),o.quadraticCurveTo(-.6,.66,-.5,.62),o.lineTo(-.34,.34),o.lineTo(.3,.32),o.quadraticCurveTo(.6,.36,.62,.52),o.quadraticCurveTo(.7,.36,.5,.12),o.quadraticCurveTo(.42,0,.3,0),o.lineTo(-.6,0);let a=new Ui(o,{depth:r,bevelEnabled:!0,bevelSize:.02,bevelThickness:.02,bevelSegments:2,curveSegments:10});a.rotateY(-Math.PI/2),a.translate(r/2,.12,0),e.add(new mt(a,n));for(let y of[-1,1]){let v=new mt(new me(.02,.035,.86),s);v.position.set(y*(r/2+.02),.3,0),e.add(v)}for(let y of[-1,1]){let v=y*(r/2-.04),w=new ns([new I(v,.02,-.72),new I(v,-.04,-.5),new I(v,-.04,.45),new I(v,.02,.72),new I(v,.18,.82),new I(v,.26,.72)]);e.add(new mt(new Fs(w,40,.018,6),s));for(let E of[-.4,.3])e.add(rt(new mt(new ze(.012,.012,.16,6),s),v,.04,E))}let l=new kt;l.position.set(0,.34,-.3);let c=et("#c8141e",{rough:.7}),h=et("#f3f1ec",{rough:.95}),f=et("#f0bfa0",{rough:.8}),u=new mt(new De(.2,16,12),c);u.scale.set(1,1.15,.95),u.position.y=.2,l.add(u),l.add(rt(re(.2,.2,.05,et("#17181c",{rough:.5}),16),0,.14,0)),l.add(rt(new mt(new me(.06,.045,.02),s),0,.165,.2)),l.add(rt(new mt(new De(.1,14,10),f),0,.5,.02));let d=new mt(new es(.1,.2,12),h);d.rotation.x=Math.PI,d.position.set(0,.4,.07),l.add(d),l.add(rt(new mt(new De(.022,8,6),et("#e7928a",{rough:.6})),0,.5,.115));let g=new mt(new Fn(.095,.03,8,18),h);g.rotation.x=Math.PI/2,g.position.y=.58,l.add(g);let b=new mt(new es(.095,.24,14),c);b.position.set(0,.68,-.03),b.rotation.x=-.45,l.add(b),l.add(rt(new mt(new De(.035,10,8),h),0,.76,-.12));for(let y of[-1,1]){let v=new mt(new Ls(.05,.2,4,8),c);v.position.set(y*.17,.26,.12),v.rotation.x=1.1,l.add(v),l.add(rt(new mt(new De(.045,8,6),et("#202227",{rough:.7})),y*.15,.2,.25))}e.add(l);let p=new mt(new De(.22,14,10),et("#7a4f2c",{rough:.95}));p.scale.set(1,1.1,.9),p.position.set(0,.52,-.52),e.add(p);for(let[y,v]of[[-.1,"#2e7d4f"],[.1,"#2e4fa8"]]){let w=new mt(new me(.12,.12,.12),et(v,{rough:.6}));w.position.set(y,.74,-.5),w.rotation.y=y*4,e.add(w)}let m=[];for(let y=0;y<2;y++)for(let v of[-1,1]){let w=PM(y===1&&v===-1);w.position.set(v*.24,-.08,1.35+y*.95),w.userData.phase=y*1.3+(v>0?.5:0),m.push(w),t.add(w)}let M=[];for(let y of[-1,1])M.push(y*.15,.55,-.05,y*.24,.43,1.45),M.push(y*.24,.43,1.45,y*.24,.43,2.4);t.add(new si(new pe().setAttribute("position",new Jt(M,3)),new qn({color:"#d8b04a"}))),dd(e,i);for(let y of m){for(let v of y.userData.legs)dd(v,i);dd(y,i,y.userData.legs)}return{team:t,deer:m}}var R0=["#ff3b3b","#ffb21f","#2fd85c","#3b82ff","#ff4fd2","#fff1c9"],DM=["#ffd47a","#ffe7b3","#ffc35a"],NM=`
  attribute vec3 color;
  attribute float phase;
  uniform float time;
  uniform float level;
  uniform float still;
  uniform float size;
  uniform float scale;
  varying vec3 vColor;
  void main() {
    float tw = still > 0.5 ? 1.0 : 0.55 + 0.45 * sin(time * (0.8 + phase) + phase * 30.0);
    vColor = color * level * tw;
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    gl_PointSize = size * scale / -mv.z;
    gl_Position = projectionMatrix * mv;
  }
`,UM=`
  uniform sampler2D map;
  varying vec3 vColor;
  void main() {
    float a = texture2D(map, gl_PointCoord).a;
    if (a < 0.01) discard;
    gl_FragColor = vec4(vColor, a);
  }
`,FM=()=>({map:{value:ch()},time:{value:0},level:{value:0},still:{value:0},scale:{value:400}});function C0(i,t,e,n,s){let r=i.length/3,o=new Float32Array(r*3),a=new It;for(let h=0;h<r;h++)a.set(t[h%t.length]).toArray(o,h*3);let l=new pe().setAttribute("position",new Jt(i,3)).setAttribute("color",new Ie(o,3)).setAttribute("phase",new Ie(Float32Array.from({length:r},()=>s()),1)),c=new Qi(l,new Ne({uniforms:{...n,size:{value:e}},vertexShader:NM,fragmentShader:UM,transparent:!0,depthWrite:!1,blending:zn}));return c.visible=!1,c.frustumCulled=!1,c.onBeforeRender=h=>{h.getDrawingBufferSize(lh),n.scale.value=lh.y/2},{pts:c}}var OM=new De(1,9,6);function BM(i,t,e){let n=[];for(let o of i)for(let a=o.a+.03;a<o.b-.02;a+=.075){let l=.075+e()*.03,c=.12+e()*.025,h=.028+e()*.022,f=(e()-.5)*.02;n.push(o.axis==="x"?[a,o.c+f,l,h,c,o.y]:[o.c+f,a,c,h,l,o.y])}if(!n.length)return null;let s=new ji(OM,t,n.length),r=new ve;return n.forEach(([o,a,l,c,h],f)=>s.setMatrixAt(f,r.makeScale(l,c,h).setPosition(o,0,a))),s.position.y=n[0][5]+.005,s.castShadow=!1,s.receiveShadow=!0,s.visible=!1,s}function P0(i,t,e,{azimuth:n=()=>t.camera.azimuth}={}){let s=new kt;s.visible=!1,i.add(s);let r=Bi(1225),{minX:o,minZ:a,maxX:l,maxZ:c}=t.bounds,h=(o+l)/2,f=(a+c)/2,u=Math.max(l-o,c-a),d=u*.75+3.5,g=-.3,b=null,p=null;i.traverse(tt=>{tt.isDirectionalLight&&!b&&(b=tt),tt.isHemisphereLight&&!p&&(p=tt)});let m={moonDir:{value:new I(0,1,0)},moonColor:{value:new I},sky:{value:new I},earth:{value:new I}},M=T0(m),y=T0(m),v=(l-o)/2+.35,w=(c-a)/2+.35,E=tt=>Math.min(v/Math.max(.001,Math.abs(Math.cos(tt))),w/Math.max(.001,Math.abs(Math.sin(tt)))),x=be.degToRad(t.camera.azimuth),_=tt=>Math.cos(tt)*Math.sin(x)+Math.sin(tt)*Math.cos(x),A=[],R=[],D=[],N=IM();{let tt=Math.atan2(Math.cos(x),Math.sin(x))+.62,k=E(tt)+.9;N.position.set(h+Math.cos(tt)*k,g,f+Math.sin(tt)*k),N.rotation.y=x-.35,A.push(...fd(N,{delay:.25})),D.push([N.position.x-h,N.position.z-f,.55])}let B=[],P=FM(),G=[],X=Math.round(Math.min(22,Math.max(12,u*1.5)));for(let tt=0;tt<X;tt++){let k=tt/X*Js+(r()-.5)*(Js/X)*.8,Z=_(k),W=1.1+r()*1.3,J=.7+r()*1.9;Z>.55&&(W*=.55,J+=1.2);let xt=E(k)+J+W*.25,Lt=h+Math.cos(k)*xt,O=f+Math.sin(k)*xt;if(xt>d*.86||Math.hypot(Lt-N.position.x,O-N.position.z)<.9||G.some(bt=>Math.hypot(bt.x-Lt,bt.z-O)<.75))continue;let St=CM(W,RM,r),st=.1+r()*.8;St.mesh.position.set(Lt,g,O),A.push(...fd(St.mesh,{delay:st,flat:!0})),D.push([Lt-h,O-f,W*.42]),G.push({x:Lt,z:O,tree:St,h:W,facing:Z,delay:st})}let z=new kt;s.add(z);let at=yM(d,D,r);at.mesh.position.set(h,g,f),z.add(at.mesh),z.add(new mt(ah(A),M));for(let tt of A)tt.dispose();let q=G.filter(tt=>tt.h>1.4&&tt.facing<.3),ct=Math.min(4,q.length);for(let tt=0;tt<ct;tt++){let{x:k,z:Z,tree:W,h:J,delay:xt}=q[Math.floor((tt+.5)*q.length/ct)],Lt=[],O=3+Math.round(J*1.5),St=Math.round(30+J*22);for(let Ct=0;Ct<St;Ct++){let _t=(Ct+.5)/St,Yt=W.y0+.05+_t*W.span*.9,qt=_t*O*Js,Ae=W.outer(Yt)*1.02+.03;Lt.push(Math.cos(qt)*Ae,Yt,Math.sin(qt)*Ae)}let st=C0(Lt,tt%2?R0:DM,.17,P,r),bt=new kt;bt.position.set(k,g,Z),bt.add(st.pts),z.add(bt),R.push({obj:bt,delay:xt}),B.push(st)}let ht=[];for(let tt=0;tt<520;tt++){let k=r()*Js,Z=E(k)+.15+Math.sqrt(r())*(d*.78-E(k));ht.push(h+Math.cos(k)*Z,g+.02,f+Math.sin(k)*Z)}let Dt=TM(ht,r);z.add(Dt.mesh);let zt=3.5,se=xM({x0:o-zt,x1:l+zt,z0:a-zt,z1:c+zt,y0:g,y1:7},r);s.add(se.points);let ce=new de({color:"#f2f6fc",roughness:.92,emissive:"#26344f",emissiveIntensity:.45}),le=[];for(let{house:tt}of e)for(let{parent:k,points:Z,snow:W}of tt.decor||[]){let J=BM(W||[],ce,r);if(J&&(k.add(J),le.push(J)),!Z.length)continue;let xt=C0(Z,R0,.2,P,r);k.add(xt.pts),B.push(xt)}let nt=new kt;s.add(nt);let{team:dt,deer:Nt}=LM(y);dt.visible=!1,dt.scale.setScalar(1.1),nt.add(dt);let Vt=220,Ot=new Float32Array(Vt*3),j=new Float32Array(Vt*3),te=new Float32Array(Vt*3),lt=new Float32Array(Vt),gt=new pe().setAttribute("position",new Ie(Ot,3)).setAttribute("color",new Ie(j,3)),vt=new Qi(gt,new Ur({size:.18,map:ch(),vertexColors:!0,transparent:!0,depthWrite:!1,blending:zn}));vt.frustumCulled=!1,vt.visible=!1,nt.add(vt);let Mt=["#ffd66b","#fff2c4","#ffb84a","#d9ecff"].map(tt=>new It(tt)),Pt=0,Xt=!1,Ut=null,$t=6,Gt=new I,U=new I;function he(){let tt=be.degToRad(n()),k=new I(Math.cos(tt),0,-Math.sin(tt)),Z=new I(-Math.sin(tt),0,-Math.cos(tt)),W=r()<.5?1:-1,J=u*.7+5,xt=new I(h,0,f).addScaledVector(Z,.6+r()*1.2);Ut={from:xt.clone().addScaledVector(k,-J*W),to:xt.clone().addScaledVector(k,J*W),height:Et.wallHeight+1.2+r()*.6,t:0,duration:(Ta()?13:9)+u*.25},dt.visible=!0,vt.visible=!0}function Qt(tt,k){return k.lerpVectors(Ut.from,Ut.to,tt),k.y=Ut.height+1.1*(1-Math.sin(Math.PI*tt))+.12*Math.sin(tt*Js*3),k}function L(tt){if(Ut||(T&&($t-=tt),$t<=0&&T&&he()),Ut){Ut.t+=tt;let Z=Ut.t/Ut.duration;if(Z>=1)Ut=null,dt.visible=!1,$t=50+r()*70;else{Qt(Z,dt.position),Qt(Math.min(1,Z+.01),U),dt.lookAt(U.add(nt.position));for(let W of Nt){let J=Ut.t*9+W.userData.phase;W.position.y=-.08+Math.sin(J)*.04;for(let xt of W.userData.legs)xt.rotation.x=(xt.userData.front?1:-1)*(.25+.55*Math.sin(J))}for(Pt-=tt;Pt<=0;){Pt+=1/45;let W=-1;for(let J=0;J<Vt;J++)if(lt[J]<=0){W=J;break}if(W<0)break;dt.updateMatrix(),Gt.set((r()-.5)*.5,-.02,-.5-r()*.2).applyMatrix4(dt.matrix),Ot[W*3]=Gt.x,Ot[W*3+1]=Gt.y,Ot[W*3+2]=Gt.z,te[W*3]=(r()-.5)*.25,te[W*3+1]=-.15-r()*.25,te[W*3+2]=(r()-.5)*.25,lt[W]=1,Xt=!0}}}if(!Xt)return;let k=!1;for(let Z=0;Z<Vt;Z++){if(lt[Z]<=0){j[Z*3]=j[Z*3+1]=j[Z*3+2]=0;continue}k=!0,lt[Z]-=tt/1.8;for(let xt=0;xt<3;xt++)Ot[Z*3+xt]+=te[Z*3+xt]*tt;let W=Mt[Z%Mt.length],J=Math.max(0,lt[Z])**1.5*(.7+.6*Math.sin(it*20+Z))*1.8;j[Z*3]=W.r*J,j[Z*3+1]=W.g*J,j[Z*3+2]=W.b*J}Xt=k,vt.visible=k||!!Ut,gt.attributes.position.needsUpdate=!0,gt.attributes.color.needsUpdate=!0}let T=!1,V=0,Y=0,it=0,Et=t.levels[0],At=new It;function ut(){b&&(m.moonDir.value.subVectors(b.position,b.target.position).normalize(),At.copy(b.color).multiplyScalar(b.intensity),m.moonColor.value.set(At.r,At.g,At.b)),p&&(At.copy(p.color).multiplyScalar(p.intensity),m.sky.value.set(At.r,At.g,At.b),At.copy(p.groundColor).multiplyScalar(p.intensity),m.earth.value.set(At.r,At.g,At.b));let tt=Math.max(0,m.moonDir.value.y),k=m.moonColor.value,Z=m.sky.value,{r:W,g:J,b:xt}=at.albedo;at.uniforms.light.value.set(W*(k.x*tt+Z.x)/Math.PI,J*(k.y*tt+Z.y)/Math.PI,xt*(k.z*tt+Z.z)/Math.PI)}function ft(){Ut||(nt.position.y=Et.elevation),se.uniforms.column.value.set(g,Et.elevation+7-g);let tt=t.bounds;se.uniforms.roof.value.set(tt.minX-.1,tt.minZ-.1,tt.maxX+.1,tt.maxZ+.1),se.uniforms.roofY.value=Et.elevation+Et.wallHeight}return{get on(){return T},get animating(){return T||V>.001||Y>.001||!!Ut},set(tt){T=!!tt,T&&(s.visible=!0,$t=Math.min($t,6))},setLevel(tt){Et=tt,ft()},santa(){T&&!Ut&&he()},update(tt){let k=T?1:0;if(V===k&&Y===k&&!T&&!Ut)return;V+=(k-V)*(1-Math.exp(-tt*3)),Math.abs(k-V)<.002&&(V=k),Y=T?Math.min(1,Y+tt/2.2):Math.max(0,Y-tt/1.2),it+=tt,s.visible=V>.001||Y>.001;let Z=Ta();ut(),at.uniforms.opacity.value=V,se.uniforms.time.value=it,se.uniforms.opacity.value=.9*V,se.uniforms.wind.value=Z?0:.12,se.uniforms.sway.value=Z?0:1,Z&&(se.uniforms.time.value=it*.6),Dt.uniforms.time.value=Z?it*.3:it,Dt.uniforms.opacity.value=V;let W=M.uniforms;W.growth.value=Y,W.rising.value=T?1:0,W.still.value=Z?1:0;for(let{obj:J,delay:xt}of R){let Lt=(Y*1.8-xt)/.8,O=T?Z?ud(Lt):pM(Lt):ud(Y*1.8-xt*.3);J.visible=O>.001,J.scale.setScalar(Math.max(.001,O))}for(let J of le)J.visible=Y>.001,J.scale.y=Math.max(.001,ud(Y*1.5));P.time.value=it,P.level.value=3*V,P.still.value=Z?1:0;for(let J of B)J.pts.visible=V>.01;nt.position.y+=(Et.elevation-nt.position.y)*(1-Math.exp(-tt*2.5)),L(tt),!T&&V===0&&Ut&&(Ut=null,dt.visible=!1)},dispose(){i.remove(s);for(let tt of B)tt.pts.parent?.remove(tt.pts);for(let tt of le)tt.parent?.remove(tt)}}}var _s=.17,zM=.38,hh=.24,L0=.55,HM=.32,pd={cleaning:"#4fa8ff",returning:"#4fa8ff",paused:"#ffb21f",idle:"#9aa3b5",docked:"#3ce872",charging:"#3ce872",error:"#ff3b4a",offline:"#5b6170"},uh=class{constructor(t){this.points=t.length?t:[[0,0]],this.cum=[0];for(let e=1;e<this.points.length;e++){let[n,s]=this.points[e-1],[r,o]=this.points[e];this.cum.push(this.cum[e-1]+Math.hypot(r-n,o-s))}this.length=this.cum[this.cum.length-1]}along(t){let e=this.points;if(e.length<2)return{x:e[0][0],z:e[0][1],heading:0};let n=Math.min(Math.max(0,t),this.length),s=1;for(;s<e.length-1&&this.cum[s]<n;)s++;let r=this.cum[s]-this.cum[s-1]||1,o=(n-this.cum[s-1])/r,[a,l]=e[s-1],[c,h]=e[s];return{x:a+(c-a)*o,z:l+(h-l)*o,heading:Math.atan2(c-a,h-l)}}},md=(i,[t,e])=>t>i.x-.001&&t<i.x+i.w+.001&&e>i.z-.001&&e<i.z+i.d+.001;function kM(i,t){let e=i.rooms.filter(s=>s.level===t),n=[];for(let s of i.openings){if(s.level!==t||s.type==="window")continue;let r=[(s.from[0]+s.to[0])/2,(s.from[1]+s.to[1])/2],a=s.from[1]===s.to[1]?[0,.32]:[.32,0],l=[r[0]-a[0],r[1]-a[1]],c=[r[0]+a[0],r[1]+a[1]],h=e.find(u=>md(u,l)),f=e.find(u=>md(u,c));h&&f&&h!==f&&n.push({a:h.id,b:f.id,pa:l,pb:c})}return n}function D0(i,t,e){if(t===e)return[];let n=new Map([[t,null]]),s=[t];for(;s.length;){let o=s.shift();if(o===e)break;for(let a of i)for(let[l,c,h,f]of[[a.a,a.b,a.pa,a.pb],[a.b,a.a,a.pb,a.pa]])l===o&&!n.has(c)&&(n.set(c,{room:o,through:[h,f]}),s.push(c))}if(!n.has(e))return[];let r=[];for(let o=e;n.get(o);o=n.get(o).room)r.unshift(...n.get(o).through);return r}function GM(i,t){let e=i.x+hh,n=i.x+i.w-hh,s=i.z+hh,r=i.z+i.d-hh;if(n<=e||r<=s)return[[(i.x+i.x+i.w)/2,(i.z+i.z+i.d)/2]];let o=i.w>=i.d,a=o?[s,r]:[e,n],l=o?[e,n]:[s,r],c=Math.max(1,Math.round((a[1]-a[0])/zM)),h=Math.abs((o?t[1]:t[0])-a[1])<Math.abs((o?t[1]:t[0])-a[0]),f=Math.abs((o?t[0]:t[1])-l[1])<Math.abs((o?t[0]:t[1])-l[0]),u=[];for(let d=0;d<=c;d++){let g=a[0]+(a[1]-a[0])*(h?c-d:d)/c,b=d%2===0!==f,[p,m]=b?[l[0],l[1]]:[l[1],l[0]];o?u.push([p,g],[m,g]):u.push([g,p],[g,m])}return u}var dh=class{constructor(t,e,{onReturnTime:n}={}){this.cfg=t,this.id=t.id,this.config=e,this.onReturnTime=n,this.ways=kM(e,t.level),this.roomOf=M=>e.rooms.find(y=>y.level===t.level&&md(y,M))?.id,this.group=new kt;let[s,r]=t.mount.pos,o=be.degToRad(t.mount.rot),a=[Math.sin(o),Math.cos(o)];this.dockAt=[s+a[0]*.3,r+a[1]*.3],this.dockHeading=o,this.dock=new kt,this.dock.position.set(s,0,r),this.dock.rotation.y=o;let l=et("#eef0f3",{rough:.35}),c=et("#1a1d24",{rough:.5});this.dock.add(rt(Rt(.34,.012,.34,c,{r:.01}),0,0,.17)),this.dock.add(rt(Rt(.32,.3,.13,l,{r:.03}),0,0,.065)),this.dockLed=new de({color:"#202228",emissive:"#000000",roughness:.4}),this.dock.add(rt(new mt(new me(.09,.012,.004),this.dockLed),0,.24,.132)),this.group.add(this.dock),this.robot=new kt;let h=re(_s,_s,.085,et("#f2f3f5",{rough:.3}),40);h.position.y=.012;let f=re(_s*.94,_s*.94,.006,et("#d9dce2",{rough:.25,metal:.1}),40);f.position.y=.097;let u=re(.045,.048,.03,et("#e9ebef",{rough:.3}),24);u.position.set(0,.1,.06);let d=new mt(new ze(_s+.004,_s+.004,.05,32,1,!0,-Math.PI/2.6,Math.PI/1.3),c);d.position.y=.045,this.ledMat=new de({color:"#202228",emissive:"#000000",roughness:.4});let g=new mt(new Fn(.03,.004,6,24),this.ledMat);g.rotation.x=Math.PI/2,g.position.set(0,.104,-.05),this.mop=new mt(new ze(_s*.8,_s*.8,.008,28),et("#5aa8ff",{rough:.9})),this.mop.position.set(0,.006,-.06),this.brush=new kt,this.brush.position.set(.11,.008,.1);for(let M=0;M<3;M++){let y=rt(Rt(.08,.003,.006,c,{r:0}),.04,0,0),v=new kt;v.rotation.y=M*Math.PI*2/3,v.add(y),this.brush.add(v)}this.robot.add(h,f,u,d,g,this.mop,this.brush),this.robot.traverse(M=>{M.isMesh&&(M.castShadow=!0,M.receiveShadow=!0)}),this.ping=new mt(new Us(.2,.23,40),new Ce({color:"#7fc4ff",transparent:!0,opacity:0,depthWrite:!1})),this.ping.rotation.x=-Math.PI/2,this.ping.position.y=.02,this.robot.add(this.ping);let b=document.createElement("canvas");b.width=b.height=64;let p=b.getContext("2d"),m=p.createRadialGradient(32,32,8,32,32,32);m.addColorStop(0,"rgba(255,255,255,0.9)"),m.addColorStop(1,"rgba(255,255,255,0)"),p.fillStyle=m,p.fillRect(0,0,64,64),this.glow=new mt(new En(.75,.75),new Ce({map:new hn(b),color:"#4fa8ff",transparent:!0,opacity:0,depthWrite:!1,blending:zn})),this.glow.rotation.x=-Math.PI/2,this.glow.position.y=.004,this.robot.add(this.glow),this.robot.scale.setScalar(1.35),this.group.add(this.robot),this.hit=new mt(new ze(.32,.32,.3,12),new Ce),this.hit.position.y=.15,this.hit.visible=!1,this.hit.userData={kind:"vacuum",id:t.id},this.robot.add(this.hit),this.state={status:"docked",job:null,mop:"off"},this.pose={x:this.dockAt[0],z:this.dockAt[1],heading:this.dockHeading},this.shown={...this.pose},this.cleanPath=null,this.cleanKey="",this.homePath=null,this.homeKey="",this.pingT=0,this.time=0,this.hoverGoal=0,this.place(!0)}anchor(t){return t.set(0,.35,0).applyMatrix4(this.robot.matrixWorld)}get where(){return[this.shown.x,this.shown.z]}planClean(t){let e=t.join(",");if(this.cleanPath&&this.cleanKey===e)return this.cleanPath;let n=[this.dockAt],s=this.dockAt,r=this.roomOf(s)||this.cfg.room;for(let o of t){let a=this.config.rooms.find(c=>c.id===o);if(!a)continue;n.push(...D0(this.ways,r,o));let l=GM(a,n[n.length-1]);n.push(...l),s=l[l.length-1],r=o}return this.cleanPath=new uh(n),this.cleanKey=e,this.cleanPath}planHome(t){let e=`${t[0].toFixed(2)},${t[1].toFixed(2)}`;if(this.homePath&&this.homeKey===e)return this.homePath;let n=this.roomOf(t)||this.cfg.room,s=this.roomOf(this.dockAt)||this.cfg.room;return this.homePath=new uh([t,...D0(this.ways,n,s),this.dockAt]),this.homeKey=e,this.onReturnTime?.(this.homePath.length/L0),this.homePath}apply(t,{instant:e=!1}={}){this.state=t,this.demo=t.demo,this.mop.visible=t.mop&&t.mop!=="off";let n=t.online===!1?"offline":t.status,s=new It(pd[n]||pd.idle);this.ledMat.emissive.copy(s),this.ledMat.emissiveIntensity=n==="offline"?0:1.6,this.glow.material.color.copy(s),this.glow.material.opacity=n==="offline"?0:["cleaning","returning","error"].includes(n)?.55:.25,this.dockLed.emissive.set(t.status==="charging"?pd.charging:t.status==="docked"?"#3a8f5a":"#000000"),this.dockLed.emissiveIntensity=t.status==="charging"?2:1,this.place(e)}locate(){this.pingT=2.4}target(){let{status:t,job:e}=this.state;if(!e||t==="docked"||t==="charging")return{x:this.dockAt[0],z:this.dockAt[1],heading:this.dockHeading};let n=e.rooms?.length?e.rooms:[this.cfg.room],s=this.planClean(n),r=this.state.real?HM:s.length/M0(this.config,n),o=e.since?(Date.now()-e.since)/1e3:0;if(e.phase==="return"&&t==="returning"){let c=this.state.real?e.from*r%Math.max(1,s.length):e.from*r,h=s.along(c);return this.planHome([h.x,h.z]).along(o*L0)}let l=((e.done||0)+(t==="cleaning"?o:0))*r;return s.along(this.state.real?l%Math.max(1,s.length):l)}place(t){this.pose=this.target(),t&&(this.shown={...this.pose}),this.write()}get moving(){return this.state.status==="cleaning"||this.state.status==="returning"}get animating(){return this.state.status==="charging"||this.pingT>0}update(t){this.time+=t;let e=!1;this.moving&&(this.pose=this.target(),e=!0);let n=this.pose.x-this.shown.x,s=this.pose.z-this.shown.z;if(Math.abs(n)+Math.abs(s)>.001){let o=1-Math.exp(-t*6);this.shown.x+=n*o,this.shown.z+=s*o,e=!0}let r=this.pose.heading-this.shown.heading;return r=Math.atan2(Math.sin(r),Math.cos(r)),Math.abs(r)>.002&&(this.shown.heading+=r*(1-Math.exp(-t*8)),e=!0),this.pingT>0&&(this.pingT=Math.max(0,this.pingT-t),e=!0),this.write(),e}write(){this.robot.position.set(this.shown.x,0,this.shown.z),this.robot.rotation.y=this.shown.heading,this.brush.rotation.y=this.moving?this.time*14:this.brush.rotation.y,this.state.status==="charging"&&(this.dockLed.emissiveIntensity=1+Math.sin(this.time*2.4)*.9);let t=this.pingT>0?this.pingT%.8/.8:0;this.ping.material.opacity=this.pingT>0?(1-(1-t))*.8:0,this.ping.scale.setScalar(1+(1-t)*2.2)}};var fh="#121317",VM="#5a4636",N0={youtube:["#0f0f0f","#ff0033","#ffffff"],netflix:["#000000","#e50914","#b20710"],"prime video":["#0f171e","#00a8e1","#1a98ff"],"disney+":["#040714","#113ccf","#0bc5ea"],"apple tv":["#000000","#f5f5f7","#8a8a8f"],max:["#000824","#002be7","#8f6bff"],spotify:["#121212","#1db954","#1ed760"],"youtube music":["#030303","#ff0000","#ffffff"],twitch:["#0e0e10","#9146ff","#bf94ff"],plex:["#1f2326","#e5a00d","#ebaf00"],kodi:["#0f2537","#17b2e7","#ffffff"],kinopoisk:["#000000","#ff6600","#ffb300"],okko:["#0b0b1c","#5f2eea","#ff2d6f"],"vk video":["#0b0b0b","#0077ff","#ffffff"],"live tv":["#071224","#2f6dff","#ffb21f"]},WM=["#ff0033","#e50914","#00a8e1","#1db954","#113ccf","#ffb21f"];function XM(i){if(!i)return null;let t=i.trim().toLowerCase();if(N0[t])return N0[t];if(/hdmi|antenna|input|tv\b/.test(t))return["#05070c","#3a4c6e","#8aa4d6"];let e=0;for(let s of t)e=e*31+s.charCodeAt(0)>>>0;return["#0c0d12",`#${new It().setHSL(e%360/360,.65,.5).getHexString()}`,"#ffffff"]}var ph=class{constructor(t){this.cfg=t,this.id=t.id;let e=t.width,n=e*.5625;this.group=new kt,this.group.position.set(t.pos[0],0,t.pos[1]),this.group.rotation.y=be.degToRad(t.rot||0);let s=new kt,r;if(t.wall)r=1.25,s.add(rt(Rt(e+.03,n+.03,.04,et(fh,{rough:.4}),{r:.008}),0,r-n/2-.015,-.16));else{let a=e/.84;r=.72+n/2,s.add(rt(Rt(a,.36,.4,et(VM,{rough:.6}),{r:.015}),0,.1,0),rt(Rt(a-.06,.012,.01,et(fh),{r:0}),0,.28,.2),rt(Rt(e+.03,n+.03,.035,et(fh,{rough:.4}),{r:.008}),0,.72-.015,-.15),rt(Rt(.5,.07,.09,et("#2a2c33",{rough:.7}),{r:.02}),0,.46,.05),rt(Rt(.06,.26,.05,et(fh),{r:.01}),0,.46,-.15))}s.traverse(a=>{a.isMesh&&(a.castShadow=!0,a.receiveShadow=!0)}),this.group.add(s),this.canvas=document.createElement("canvas"),this.canvas.width=320,this.canvas.height=180,this.ctx=this.canvas.getContext("2d"),this.texture=new hn(this.canvas),this.texture.colorSpace=qe,this.screen=new de({color:"#05070c",roughness:.18,metalness:.1,emissive:"#ffffff",emissiveMap:this.texture,emissiveIntensity:0});let o=t.wall?-.138:-.13;this.panel=new mt(new En(e-.02,n-.02),this.screen),this.panel.position.set(0,r,o),this.group.add(this.panel),this.glow=new Bn(16777215,0,3.2,2),this.glow.position.set(0,r,o+.55),this.group.add(this.glow),this.hit=new mt(new me(e+.1,n+.1,.4),new Ce),this.hit.position.set(0,r,o+.1),this.hit.visible=!1,this.hit.userData={kind:"tv",id:t.id},this.group.add(this.hit),this.screenY=r,this.screenZ=o,this.power=0,this.goal=0,this.look=null,this.state={},this.clock=0,this.drawn=-1,this.flash=0,this.glowColor=new It("#8aa4d6"),this.hover=0,this.hoverGoal=0}anchor(t){return t.set(0,this.screenY+this.cfg.width*.3,this.screenZ).applyMatrix4(this.group.matrixWorld)}focusPoint(t){return t.set(0,this.screenY,this.screenZ).applyMatrix4(this.group.matrixWorld)}get animating(){return this.goal>0&&this.state.playing==="playing"}apply(t,{instant:e=!1}={}){this.state={...t},this.goal=t.on&&t.online!==!1?1:0,this.look=XM(t.app),this.glowColor.set(this.look?this.look[1]:"#8aa4d6"),this.drawn=-1,e&&(this.power=this.goal)}pulse(){this.goal&&(this.flash=1)}draw(){let{ctx:t,canvas:e}=this,n=e.width,s=e.height,r=this.clock,o=this.look;if(!o){let h=t.createLinearGradient(0,0,n,s);h.addColorStop(0,"#16233f"),h.addColorStop(1,"#0a0f1c"),t.fillStyle=h,t.fillRect(0,0,n,s),t.fillStyle="rgba(255,255,255,0.12)",t.fillRect(20,26,150,34),WM.forEach((f,u)=>{t.fillStyle=f,t.globalAlpha=u===1?1:.85,t.fillRect(20+u*48,92,42,30)}),t.globalAlpha=1,t.strokeStyle="#ffffff",t.lineWidth=2,t.strokeRect(67,91,44,32);return}let[a,l,c]=o;if(t.fillStyle=a,t.fillRect(0,0,n,s),this.state.playing&&this.state.playing!=="idle"){let h=[[l,.31,.7],[c,.53,.5],["#ffffff",.17,.35],[l,.71,.45]];for(let[f,[u,d,g]]of h.entries()){let b=n*(.5+.38*Math.sin(r*d+f*1.9)),p=s*(.5+.32*Math.cos(r*d*1.3+f)),m=s*g,M=t.createRadialGradient(b,p,0,b,p,m);M.addColorStop(0,u),M.addColorStop(1,"rgba(0,0,0,0)"),t.globalAlpha=f===2?.35:.55,t.fillStyle=M,t.fillRect(0,0,n,s)}t.globalAlpha=1,this.state.playing==="paused"&&(t.fillStyle="rgba(0,0,0,0.45)",t.fillRect(0,0,n,s),t.fillStyle="#ffffff",t.fillRect(n/2-14,s/2-18,10,36),t.fillRect(n/2+4,s/2-18,10,36)),t.fillStyle="rgba(255,255,255,0.25)",t.fillRect(16,s-12,n-32,3),t.fillStyle=l,t.fillRect(16,s-12,(n-32)*(r*.01%1),3)}else{t.fillStyle=l,t.font='bold 26px -apple-system, "Segoe UI", Roboto, sans-serif',t.fillText(this.state.app||"",18,42);for(let h=0;h<2;h++)for(let f=0;f<4;f++)t.fillStyle=f===0&&h===0?l:c,t.globalAlpha=f===0&&h===0?.9:.22,t.fillRect(18+f*74,62+h*56,66,44);t.globalAlpha=1}}update(t){this.power+=(this.goal-this.power)*(1-Math.exp(-t*6)),Math.abs(this.goal-this.power)<.003&&(this.power=this.goal),this.flash=Math.max(0,this.flash-t*4),this.hover+=(this.hoverGoal-this.hover)*(1-Math.exp(-t*14));let e=this.power!==this.goal||this.flash>0;if(this.power>.01){this.clock+=t;let s=this.animating?Math.floor(this.clock*10):0;s!==this.drawn&&(this.draw(),this.texture.needsUpdate=!0,this.drawn=s),e=e||this.animating}let n=this.animating?.85+.15*Math.sin(this.clock*2.3)*Math.sin(this.clock*.7):1;return this.screen.emissiveIntensity=this.power*(1.15+this.flash*.6),this.glow.color.copy(this.glowColor),this.glow.intensity=this.power*1.1*n*(this.state.playing==="paused"?.6:1),e}};var qM="#0a0e1a",Mi=be.degToRad,mh=be.clamp,$M=6,YM=89,ZM=.3,JM=1.2,gh=1,KM=.35;function U0(i,t,e,{onHover:n,onPick:s,onLevel:r=()=>{},onView:o=()=>{},level:a,background:l=qM,style:c}){let h=new $r({canvas:i,antialias:!1,alpha:!1,powerPreference:"high-performance"});h.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),h.toneMapping=Fi,h.toneMappingExposure=1.05,h.shadowMap.enabled=!0,h.shadowMap.type=Hs,h.shadowMap.autoUpdate=!1;let f=new Is;f.background=new It(l);let u=new Ze(24,1,.5,120),{minX:d,minZ:g,maxX:b,maxZ:p}=t.bounds,m=new I((d+b)/2,0,(g+p)/2),M=Math.max(b-d,p-g),y=new Map(t.levels.map(S=>[S.id,S])),v=y.get(a)||t.levels[0],w=t.camera.azimuth,E=t.camera.elevation,x=3,_=!1,A=new Map;for(let S of t.levels){let F=new kt;F.position.y=S.elevation;let $=c0(t,S),K=t.furniture.filter(pt=>pt.level===S.id);F.add($.group,c?.furnish?.(K,ed)??ed(K)),c?.finish?.($,t,S),f.add(F),A.set(S.id,{group:F,house:$})}let R=new Map,D=[];for(let S of t.lights){let F=y.get(S.level).wallHeight,$=S.festive?w0(S,F):new Jc(S,F);c?.fixture?.($),R.set(S.id,$),A.get(S.level).group.add($.group);for(let K of $.lights)K.userData.canShadow&&(K.shadow.autoUpdate=!1,D.push(K.shadow))}let N={ceiling:0,pendant:1,floor:2,spots:3,table:4,strip:9},B=S=>S.lights.some(F=>F.userData.canShadow),P=Math.max(1,Math.min(8,h.capabilities.maxTextures-6));function G(){let S=[...R.values()].filter(K=>K.cfg.level===v.id).sort((K,pt)=>(N[K.cfg.type]??9)-(N[pt.cfg.type]??9)),F=[],$=new Set;for(let K of S){if(F.length>=P)break;B(K)&&!$.has(K.cfg.room)&&(F.push(K),$.add(K.cfg.room))}for(let K of S){if(F.length>=P)break;B(K)&&!F.includes(K)&&F.push(K)}for(let K of R.values()){let pt=F.includes(K);for(let Ft of K.lights)Ft.userData.canShadow&&(Ft.castShadow=pt)}}let X=new Map;for(let S of t.acs){let F=new nh(S);X.set(S.id,F),A.get(S.level).group.add(F.group)}let z=new Map;for(let S of t.cameras||[]){let F=new ih(S);z.set(S.id,F),A.get(S.level).group.add(F.group)}let at=new Map;for(let S of t.vacuums||[]){let F=new dh(S,t,{onReturnTime:$=>e.setReturnTime?.(S.id,$)});at.set(S.id,F),A.get(S.level).group.add(F.group)}let q=new Map;for(let S of t.tvs||[]){let F=new ph(S);q.set(S.id,F),A.get(S.level).group.add(F.group)}let ct=S=>({...e.state.vacuums[S],real:!e.isDemoVacuum(S)}),ht=[],Dt=null;function zt(S){S&&!Dt&&(Dt=P0(f,t,[...A.values()],{azimuth:()=>j.az})),Dt&&(Dt.set(S),Dt.setLevel(v),on(4))}function se(){for(let[S,{group:F}]of A)F.visible=y.get(S).elevation<=v.elevation;for(let S of[...R.values(),...X.values(),...z.values(),...at.values(),...q.values()])S.group.visible=S.cfg.level===v.id;ht=[...[...q.values()].filter(S=>S.group.visible).map(S=>S.hit),...[...at.values()].filter(S=>S.group.visible).map(S=>S.hit),...[...R.values()].filter(S=>S.group.visible).map(S=>S.hit),...[...X.values()].filter(S=>S.group.visible).map(S=>S.hit),...[...z.values()].filter(S=>S.group.visible).map(S=>S.hit),...A.get(v.id).house.floors],G(),nt.target.position.set(m.x,v.elevation,m.z),Dt?.setLevel(v),x=3}function ce(S){let F=Mi(w),$=Math.sin(F)*3.2+1.5,K=Math.cos(F)*3.2-1.5,pt=Mi(S-w),Ft=Math.cos(pt),ee=Math.sin(pt);nt.position.set(m.x+$*Ft+K*ee,v.elevation+10,m.z+K*Ft-$*ee)}let le=new Bs(9348863,724503,.42);f.add(le);let nt=new as(11124991,.6);nt.castShadow=!0,nt.shadow.mapSize.set(2048,2048);let dt=nt.shadow.camera;dt.left=dt.bottom=-M*.85,dt.right=dt.top=M*.85,dt.near=1,dt.far=30,se(),nt.shadow.bias=-8e-4,nt.shadow.normalBias=.04,nt.shadow.radius=4,f.add(nt,nt.target);let Nt=new Ve(4,4,{type:Qe,samples:4}),Vt=new Xc(h,Nt);Vt.addPass(new qc(f,u));let Ot=new Jr(new yt(4,4),.34,.5,1);c?.lighting?.({sky:le,moon:nt,bloom:Ot}),Vt.addPass(Ot),Vt.addPass(new ga);let j={az:w,el:E,dist:30,target:m.clone(),goal:{az:w,el:E,dist:30,target:m.clone()},zoom:1,focus:null,pan:new I,framed:m.clone()},te={az:w,el:E,zoom:1,pan:new I},lt=(S,F)=>F+((S-F)%360+540)%360-180,gt=1,vt=1,Mt=0,Pt=0,Xt=new I,Ut=new I,$t=new I,Gt=new I;function U(S,F){let $=Mi(S),K=Mi(F);Gt.set(-Math.sin($)*Math.cos(K),-Math.sin(K),-Math.cos($)*Math.cos(K)),Ut.set(Math.cos($),0,-Math.sin($)),$t.crossVectors(Ut,Gt)}function he(S,F,$,K){U(F,$);let pt=S.getCenter(new I),Ft=Math.max(.3,(vt-Mt-Pt)/vt),ee=Math.tan(Mi(u.fov/2))*K*Ft,oe=Math.tan(Mi(u.fov/2))*u.aspect*K,Tt=0;for(let jt=0;jt<8;jt++){Xt.set(jt&1?S.max.x:S.min.x,jt&2?S.max.y:S.min.y,jt&4?S.max.z:S.min.z).sub(pt);let Zt=Xt.dot(Gt);Tt=Math.max(Tt,Math.abs(Xt.dot(Ut))/oe-Zt,Math.abs(Xt.dot($t))/ee-Zt)}return{dist:Tt,center:pt}}function Qt(){let S=j.focus,F,$=.96,K=v.elevation,pt=v.wallHeight;if(S?.kind==="room"){let Tt=t.rooms.find(jt=>jt.id===S.id);F=new ke(new I(Tt.x,K,Tt.z),new I(Tt.x+Tt.w,K+pt*.75,Tt.z+Tt.d)),$=.84}else if(S?.kind==="camera"){let Tt=z.get(S.id),jt=Tt.group.getWorldPosition(new I),Zt=new I(0,0,1).applyQuaternion(Tt.group.quaternion);F=new ke().setFromCenterAndSize(new I(jt.x+Zt.x*1.5,K+1.1,jt.z+Zt.z*1.5),new I(3.8,2.6,3.8)),$=.9}else if(S?.kind==="tv"){let Tt=q.get(S.id),jt=Tt.focusPoint(new I),Zt=new I(0,0,1).applyQuaternion(Tt.group.quaternion),xe=Tt.cfg.width;F=new ke().setFromCenterAndSize(new I(jt.x+Zt.x*.9,jt.y-.2,jt.z+Zt.z*.9),new I(xe+1.6,xe*.8+.6,xe+1.6)),$=.9}else if(S?.kind==="vacuum"){let Tt=at.get(S.id),jt=Tt.roomOf(Tt.where)||Tt.cfg.room,Zt=t.rooms.find(xe=>xe.id===jt);F=new ke(new I(Zt.x,K,Zt.z),new I(Zt.x+Zt.w,K+pt*.5,Zt.z+Zt.d)),$=.84}else if(S?.kind==="light"){let Tt=R.get(S.id),jt=Tt.group.getWorldPosition(new I),Zt=Tt.cfg.festive?.kind==="tree",xe=Zt?Math.max(1.6,Tt.cfg.festive.width+1):Math.max(2.2,(Tt.cfg.festive?.length??1)+.8),Pe=new I(0,0,1).applyQuaternion(Tt.group.quaternion),en=Zt?jt.clone():jt.clone().addScaledVector(Pe,.9),Wt=Zt?Tt.cfg.festive.height+.2:pt;F=new ke().setFromCenterAndSize(new I(en.x,K+Wt/2,en.z),new I(xe,Wt,xe)),$=.86}else if(S?.kind==="ac"){let Tt=X.get(S.id),jt=Tt.group.getWorldPosition(new I),Zt=new I(0,0,1).applyQuaternion(Tt.group.quaternion);F=new ke().setFromCenterAndSize(new I(jt.x+Zt.x*1.3,K+1.25,jt.z+Zt.z*1.3),new I(3.6,2.6,3.6)),$=.92}else{let Tt=v.bounds;F=new ke(new I(Tt.minX-.26,K-.32,Tt.minZ-.26),new I(Tt.maxX+.26,K+pt*.92,Tt.maxZ+.26))}let{dist:Ft,center:ee}=he(F,j.goal.az,j.goal.el,$);j.goal.dist=Ft*j.zoom,j.framed.copy(ee);let oe=v.bounds;j.goal.target.copy(ee).add(j.pan),j.goal.target.x=mh(j.goal.target.x,oe.minX-gh,oe.maxX+gh),j.goal.target.z=mh(j.goal.target.z,oe.minZ-gh,oe.maxZ+gh),j.pan.subVectors(j.goal.target,ee)}function L(S,F,$){let K=Mi(j.goal.az),pt=2*$*Math.tan(Mi(u.fov/2))/vt,Ft=-F*pt/Math.max(KM,Math.sin(Mi(j.goal.el)));return{x:Math.cos(K)*S*pt-Math.sin(K)*Ft,z:-Math.sin(K)*S*pt-Math.cos(K)*Ft}}let T=!1;function V(){let S=Math.abs(lt(j.goal.az,w)-w)>1||Math.abs(j.goal.el-E)>1||Math.abs(j.zoom-1)>.01||j.pan.lengthSq()>.01;S!==T&&(T=S,o(S))}function Y(){["ac","camera","light","tv"].includes(j.focus?.kind)||(te.az=j.goal.az,te.el=j.goal.el),j.focus||(te.zoom=j.zoom,te.pan.copy(j.pan)),V()}function it(S,F=!1){let $=bt||Ct||performance.now()<qt,K=F?1:1-Math.exp(-S*($?28:5.5)),pt=j.goal,Ft=Math.abs(pt.az-j.az)+Math.abs(pt.el-j.el)+Math.abs(pt.dist-j.dist)*2+j.target.distanceTo(pt.target)*4;j.az+=(pt.az-j.az)*K,j.el+=(pt.el-j.el)*K,j.dist+=(pt.dist-j.dist)*K,j.target.lerp(pt.target,K),U(j.az,j.el),u.position.copy(j.target).addScaledVector(Gt,-j.dist),u.up.set(0,1,0),u.lookAt(j.target);let ee=Mi(j.az);for(let{house:oe}of A.values())oe.view(Math.sin(ee),Math.cos(ee));return F&&ut(),ce(j.az),Ft>.002}function Et(S){let F=!1;for(let{house:$}of A.values()){let K=$.update(S);K&&(F=!0),K==="stopped"&&(_=!0)}return F&&ut(),F}let At=[...R.values()].filter(S=>S.cfg.festive?.kind==="garland"&&S.cfg.mount&&!S.cfg.mount.interior);function ut(){for(let S of At){let[F,$]=S.cfg.mount.out,K=A.get(S.cfg.level).house.standing(F,$);S.model.visible=K;for(let pt of S.lights)pt.visible=K}}function ft(S={}){let F=0;for(let[$,K]of R)K.apply(e.state.lights[$],{...S,delay:S.stagger?.25+F++*.06:0});for(let[$,K]of X)K.apply(e.state.acs[$],S);for(let[$,K]of z)K.apply(e.state.cameras[$],S);for(let[$,K]of at)K.apply(ct($),S);for(let[$,K]of q)K.apply(e.state.tvs[$],S);zt(e.state.festive),on()}let tt=e.on(S=>{if(!(S.type==="tick"||S.type==="event")){if(S.type==="camera")z.get(S.id)?.apply(e.state.cameras[S.id]);else if(S.type==="tv"){let F=q.get(S.id);F?.apply(e.state.tvs[S.id]),S.key&&F?.pulse()}else if(S.type==="vacuum"){let F=at.get(S.id);S.locate?F?.locate():F?.apply(ct(S.id))}else S.type==="light"?R.get(S.id).apply(e.state.lights[S.id]):S.type==="ac"?X.get(S.id).apply(e.state.acs[S.id]):ft();on()}}),k=new zs,Z=new yt,W=null,J=null;function xt(S){let F=i.getBoundingClientRect();Z.set((S.clientX-F.left)/F.width*2-1,-((S.clientY-F.top)/F.height)*2+1),k.setFromCamera(Z,u);let $=k.intersectObjects(ht,!1);return $.length?($.find(pt=>pt.object.userData.kind!=="room")||$[0]).object.userData:null}function Lt(S){return S?.kind==="light"?R.get(S.id):S?.kind==="ac"?X.get(S.id):S?.kind==="camera"?z.get(S.id):S?.kind==="vacuum"?at.get(S.id):S?.kind==="tv"?q.get(S.id):null}function O(S){let F=Lt(S);return F?(F.anchor(Xt).project(u),{x:(Xt.x*.5+.5)*gt,y:(-Xt.y*.5+.5)*vt}):null}function St(S){if(W?.kind===S?.kind&&W?.id===S?.id)return;let $=Lt(W);$&&($.hoverGoal=0),W=S&&S.kind!=="room"?S:null;let K=Lt(W);K&&(K.hoverGoal=1),i.style.cursor=W?"pointer":J?.moved?"grabbing":"grab",n(W?{...W,...O(W)}:null),on()}let st=new Map,bt=null,Ct=null,_t=null,Yt=0,qt=0,Ae=()=>{let[S,F=S]=st.values();return[S,F]},we=()=>{let[S,F]=Ae();return Math.max(1,Math.hypot(S.x-F.x,S.y-F.y))},yn=(S,F)=>{let $=i.getBoundingClientRect();return{x:S-$.left-gt/2,y:F-$.top-vt/2-(Mt-Pt)/2}},Pn=()=>{let[S,F]=Ae();return yn((S.x+F.x)/2,(S.y+F.y)/2)},ro=S=>{let F=L(S.x,S.y,j.goal.dist);return{x:j.goal.target.x+F.x,z:j.goal.target.z+F.z}};function wh(S,F){let $=L(F.x,F.y,j.goal.dist);j.pan.set(S.x-$.x-j.framed.x,0,S.z-$.z-j.framed.z),Qt(),Y(),on()}function sr(S,F,$){j.zoom=mh(S,ZM,JM),Qt(),wh(F,$)}function bs(){bt={fingers:Math.min(2,st.size),spread:we(),zoom:j.zoom,spot:ro(Pn())}}let Eh=()=>sr(bt.zoom*bt.spread/we(),bt.spot,Pn());i.addEventListener("pointerdown",S=>{i.setPointerCapture(S.pointerId),st.set(S.pointerId,{x:S.clientX,y:S.clientY});let F=S.pointerType==="mouse"&&(S.button===1||S.button===2||S.shiftKey);if(st.size===2||F){bs(),J=null,St(null),F&&(i.style.cursor="grabbing");return}st.size>2||(J={x:S.clientX,y:S.clientY,az:j.goal.az,el:j.goal.el,moved:!1})}),i.addEventListener("pointermove",S=>{if(st.has(S.pointerId)&&st.set(S.pointerId,{x:S.clientX,y:S.clientY}),bt){st.size>=bt.fingers&&Eh();return}if(J){let F=S.clientX-J.x,$=S.clientY-J.y;!J.moved&&Math.hypot(F,$)>5&&(J.moved=!0,St(null),i.style.cursor="grabbing"),J.moved&&(j.goal.az=J.az-F*.35,j.goal.el=mh(J.el+$*.3,$M,YM),Qt(),Y(),on());return}St(xt(S))});let La=S=>{if(st.delete(S.pointerId),bt){st.size?st.size>=2&&bs():(bt=null,i.style.cursor="grab");return}if(!J)return;let F=J.moved;if(J=null,i.style.cursor="grab",F)return;let $=xt(S);if(!$){s(null);return}$.kind==="light"&&R.get($.id).bump(),s($),on()};i.addEventListener("pointerup",La),i.addEventListener("pointercancel",S=>{st.delete(S.pointerId),st.size?bt&&st.size>=2&&bs():(bt=null,i.style.cursor="grab"),J=null}),i.addEventListener("contextmenu",S=>S.preventDefault()),i.addEventListener("pointerleave",()=>{J||St(null)}),i.addEventListener("wheel",S=>{S.preventDefault();let F=S.ctrlKey||S.metaKey,$=S.deltaMode===1||S.deltaX===0&&S.wheelDeltaY!==0&&S.wheelDeltaY%120===0;S.timeStamp-Yt>160&&(_t=$?"zoom":"pan"),Yt=S.timeStamp,qt=performance.now()+200;let K=S.deltaMode===1?16:1;if(F||_t==="zoom"){let Ft=yn(S.clientX,S.clientY);sr(j.zoom*Math.exp(S.deltaY*K*(F?.0075:.0015)),ro(Ft),Ft);return}let pt=L(S.deltaX*K,S.deltaY*K,j.goal.dist);j.pan.x+=pt.x,j.pan.z+=pt.z,Qt(),Y(),on()},{passive:!1}),i.addEventListener("gesturestart",S=>{if(st.size)return;S.preventDefault();let F=yn(S.clientX,S.clientY);Ct={zoom:j.zoom,spot:ro(F),m:F}}),i.addEventListener("gesturechange",S=>{Ct&&(S.preventDefault(),sr(Ct.zoom/S.scale,Ct.spot,Ct.m))}),i.addEventListener("gestureend",()=>{Ct=null}),i.style.cursor="grab";let bn=0,rn=0,Ms=0,Ei=0,Ti=!1,Ss=w;function on(S=2){Ei=Math.max(Ei,S),rn&&(clearTimeout(rn),rn=0),Ti&&!bn&&(Ms=performance.now(),bn=requestAnimationFrame(ki))}function ki(S){bn=0;let F=Math.min(.05,(S-Ms)/1e3);Ms=S;let $=it(F);$=Et(F)||$;for(let pt of R.values())$=pt.update(F)||$;for(let pt of X.values())$=pt.update(F)||$;for(let pt of z.values())$=pt.update(F)||$;for(let pt of at.values())pt.group.visible&&($=pt.update(F)||$);for(let pt of q.values())pt.group.visible&&($=pt.update(F)&&!pt.animating||$);let K=!1;for(let pt of R.values())pt.animating&&pt.group.visible&&(K=!0);Dt?.animating&&(Dt.update(F),K=!0);for(let pt of at.values())pt.animating&&pt.group.visible&&(K=!0);for(let pt of q.values())pt.animating&&pt.group.visible&&(K=!0);if(x>0||!$&&(_||Math.abs(j.az-Ss)>1)){if(x>0||_)for(let pt of D)pt.needsUpdate=!0;h.shadowMap.needsUpdate=!0,x=Math.max(0,x-1),_=!1,Ss=j.az,$=!0}($||Ei>0||K)&&(Vt.render(F),Ei=Math.max(0,Ei-1),W&&$&&n({...W,...O(W)})),Ti&&($||Ei>0)?bn=requestAnimationFrame(ki):Ti&&K&&(rn=setTimeout(()=>{rn=0,Ti&&!bn&&(bn=requestAnimationFrame(ki))},1e3/30-16))}function rr(){let S=i.getBoundingClientRect();if(!S.width||!S.height)return;gt=S.width,vt=S.height;let F=Math.min(window.devicePixelRatio||1,2);h.setPixelRatio(F),h.setSize(gt,vt,!1),Vt.setPixelRatio(F),Vt.setSize(gt,vt),u.aspect=gt/vt,u.setViewOffset(gt,vt,0,-(Mt-Pt)/2,gt,vt),u.updateProjectionMatrix(),Qt(),on(3)}let Gi=new Ze(50,16/9,.05,40),oo=new ga,tn={w:0,h:0,hdr:null,ldr:null,pixels:null};function Th(S,F){tn.w===S&&tn.h===F||(tn.hdr?.dispose(),tn.ldr?.dispose(),tn.w=S,tn.h=F,tn.hdr=new Ve(S,F,{type:Qe}),tn.ldr=new Ve(S,F),tn.pixels=new Uint8Array(S*F*4))}function Ah(S,F,$,K){let pt=z.get(S);if(!pt)return!1;Th($,K),pt.lens(Gi),Gi.aspect=$/K,Gi.fov=b0(pt.cfg.fov,$/K),Gi.updateProjectionMatrix();let Ft=y.get(pt.cfg.level),ee=new Map,oe=(Zt,xe)=>{ee.set(Zt,Zt.visible),Zt.visible=xe};if(Ft!==v){for(let[Zt,{group:xe}]of A)oe(xe,y.get(Zt).elevation<=Ft.elevation);for(let Zt of[...R.values(),...X.values(),...z.values(),...at.values(),...q.values()])oe(Zt.group,Zt.cfg.level===Ft.id)}for(let Zt of z.values())oe(Zt.cone,!1);let Tt=h.getRenderTarget();h.setRenderTarget(tn.hdr),h.clear(),h.render(f,Gi),oo.renderToScreen=!1,oo.render(h,tn.ldr,tn.hdr),h.readRenderTargetPixels(tn.ldr,0,0,$,K,tn.pixels),h.setRenderTarget(Tt);for(let[Zt,xe]of ee)Zt.visible=xe;let jt=$*4;for(let Zt=0;Zt<K;Zt++)F.set(tn.pixels.subarray((K-1-Zt)*jt,(K-Zt)*jt),Zt*jt);return!0}let ao={lights:R,acs:X,cameras:z,vacuums:at,tvs:q,renderFeed:Ah,get debug(){return null},setInsets(S,F){Mt=S,Pt=F,rr()},resize:rr,get level(){return v.id},setLevel(S){let F=y.get(S);!F||F===v||(v=F,se(),j.focus&&Q(j.focus)!==v.id&&(j.focus=null),ce(j.az),Qt(),Y(),on(4),r(v.id))},focus(S){let F=S&&Q(S);F&&F!==v.id&&ao.setLevel(F),j.focus=S,j.zoom=S?1:te.zoom,S?j.pan.set(0,0,0):j.pan.copy(te.pan),j.goal.az=lt(S?.kind==="ac"?C(X.get(S.id).cfg):S?.kind==="camera"?C(z.get(S.id).cfg):S?.kind==="light"?H(R.get(S.id)):S?.kind==="tv"?ot(q.get(S.id)):te.az,j.goal.az),j.goal.el=S?.kind==="ac"?30:S?.kind==="camera"?36:S?.kind==="light"?24:S?.kind==="tv"?22:te.el;for(let[$,K]of z)K.showCone(S?.kind==="camera"&&S.id===$);Qt(),V(),on()},resetView(){te.az=w,te.el=E,te.zoom=1,te.pan.set(0,0,0),j.zoom=1,j.pan.set(0,0,0);let S=j.focus?.kind==="ac"?X.get(j.focus.id):j.focus?.kind==="camera"?z.get(j.focus.id):null;j.goal.az=lt(S?C(S.cfg):w,j.goal.az),j.goal.el=j.focus?.kind==="ac"?30:j.focus?.kind==="camera"?36:E,Qt(),V(),on()},intro(){ft({instant:!0});for(let S of R.values())S.level=0,S.write();for(let S of X.values())S.power=0;ft({stagger:!0});for(let[S,F]of z)F.apply(e.state.cameras[S],{instant:!0});Qt(),j.az=j.goal.az-16,j.el=j.goal.el+9,j.dist=j.goal.dist*1.28,j.target.copy(j.goal.target),on(4)},setRunning(S){Ti=S,S?on(4):(bn&&(cancelAnimationFrame(bn),bn=0),rn&&(clearTimeout(rn),rn=0))},dispose(){tt(),Ti=!1,rn&&clearTimeout(rn),Dt?.dispose(),bn&&cancelAnimationFrame(bn),bn=0,Vt.dispose(),Nt.dispose(),tn.hdr?.dispose(),tn.ldr?.dispose(),oo.dispose(),h.dispose(),h.forceContextLoss()},santa(){Dt?.santa(),on()},settle(S=6){for(let F=0;F<S;F+=.05){it(.05),Et(.05);for(let $ of R.values())$.update(.05);for(let $ of X.values())$.update(.05);for(let $ of z.values())$.update(.05);for(let $ of at.values())$.update(.05);for(let $ of q.values())$.update(.05);Dt?.update(.05)}for(let F of D)F.needsUpdate=!0;h.shadowMap.needsUpdate=!0,Vt.render(0)}},C=S=>w+(jM[S.wall]??0),H=S=>S.cfg.festive?.kind!=="garland"?te.az:be.radToDeg(S.group.rotation.y),ot=S=>be.radToDeg(S.group.rotation.y)+18;function Q(S){return S.kind==="room"?t.rooms.find(F=>F.id===S.id)?.level:(S.kind==="ac"?X:S.kind==="camera"?z:S.kind==="vacuum"?at:S.kind==="tv"?q:R).get(S.id)?.cfg.level}return ft({instant:!0}),rr(),it(0,!0),ao}var jM={north:-14,west:14,south:0,east:0};var Oe={maxFileBytes:2097152,maxFloors:10,maxRooms:200,maxWalls:1200,maxOpenings:500,maxFurniture:1e3,maxDeviceAnchors:1e3,maxPolygonVertices:128,maxCoordinateAbs:500,minWallHeight:1.5,maxWallHeight:10,minWallThickness:.04,maxWallThickness:1.2},gd=["natural","architectural","night"],xd=["living_room","dining_room","kitchen","open_kitchen","bedroom","master_bedroom","kids_room","study","bathroom","balcony","hallway","entryway","storage","laundry","utility","cloakroom","other"],_d=["exterior","interior","load_bearing","partition","railing","open"],vd=["door","window","opening"],yd=["single","double","sliding","balcony_sliding","pocket","french"],bd=["standard","floor_to_ceiling","bay","casement","fixed"],Md=["archway","open_passage","pass_through"],Sd={light_oak:{id:"light_oak",name:"Light Oak",zh:"\u6D45\u6A61\u6728",category:"floor",color:"#cfb28e",roughness:.78,pattern:"planks"},oak:{id:"oak",name:"Natural Oak",zh:"\u81EA\u7136\u6A61\u6728",category:"floor",color:"#c49f76",roughness:.76,pattern:"planks"},walnut:{id:"walnut",name:"Walnut",zh:"\u80E1\u6843\u6728",category:"floor",color:"#8f6b53",roughness:.75,pattern:"planks"},pale_ash:{id:"pale_ash",name:"Pale Ash",zh:"\u6D45\u767D\u8721\u6728",category:"floor",color:"#ddd2c1",roughness:.8,pattern:"planks"},tile:{id:"tile",name:"Matte Tile",zh:"\u54D1\u5149\u74F7\u7816",category:"floor",color:"#d8d5ce",roughness:.62,pattern:"tiles"},terrazzo:{id:"terrazzo",name:"Terrazzo",zh:"\u6C34\u78E8\u77F3",category:"floor",color:"#dbd6cd",roughness:.68,pattern:"tiles"},stone:{id:"stone",name:"Warm Stone",zh:"\u6696\u7070\u77F3\u6750",category:"floor",color:"#b5b1a8",roughness:.72,pattern:"tiles"},marble:{id:"marble",name:"Soft Marble",zh:"\u6D45\u8272\u5927\u7406\u77F3",category:"floor",color:"#e9e6e0",roughness:.45,pattern:"tiles"},concrete:{id:"concrete",name:"Microcement",zh:"\u5FAE\u6C34\u6CE5",category:"floor",color:"#c7c3bc",roughness:.85,pattern:"solid"},carpet:{id:"carpet",name:"Warm Wool",zh:"\u6D45\u8272\u5730\u6BEF",category:"floor",color:"#d8d0c4",roughness:.95,pattern:"solid"},decking:{id:"decking",name:"Balcony Wood",zh:"\u9633\u53F0\u9632\u8150\u6728",category:"floor",color:"#b69574",roughness:.82,pattern:"planks"}},O0={warm_white:{id:"warm_white",name:"Warm White",zh:"\u6696\u767D\u5899\u6F06",category:"wall",color:"#f2ede4",roughness:.94},pure_white:{id:"pure_white",name:"Pure White",zh:"\u5EFA\u7B51\u7EAF\u767D",category:"wall",color:"#f6f5f2",roughness:.94},soft_greige:{id:"soft_greige",name:"Soft Greige",zh:"\u6D45\u6696\u7070",category:"wall",color:"#e3ddd3",roughness:.94},warm_plaster:{id:"warm_plaster",name:"Warm Plaster",zh:"\u827A\u672F\u7070\u6CE5",category:"wall",color:"#e8e0d4",roughness:.92},ceramic_tile:{id:"ceramic_tile",name:"Wall Tile",zh:"\u536B\u751F\u95F4\u5899\u7816",category:"wall",color:"#ebe8e2",roughness:.65},oak_slat:{id:"oak_slat",name:"Oak Slat Panel",zh:"\u6A61\u6728\u683C\u6805",category:"wall",color:"#c8ab88",roughness:.78},charcoal:{id:"charcoal",name:"Warm Charcoal",zh:"\u6DF1\u70AD\u7070\u5899",category:"wall",color:"#3b3d42",capColor:"#52555c",roughness:.9},matte_black:{id:"matte_black",name:"Matte Black",zh:"\u54D1\u5149\u9ED1\u5899",category:"wall",color:"#27292e",capColor:"#3d4047",roughness:.88}},B0={sofa:{type:"sofa",category:"living_room",name:"Sofa",zh:"\u6C99\u53D1",dimensions:{width:2.3,depth:.95,height:.82},subtypes:["standard","l_shaped","sectional","loveseat"],defaultColor:"#f0e7d8",mount:"floor"},armchair:{type:"armchair",category:"living_room",name:"Armchair",zh:"\u5355\u4EBA\u6C99\u53D1",dimensions:{width:.92,depth:.88,height:.8},subtypes:["standard","lounge"],defaultColor:"#d8cbb8",mount:"floor"},coffee_table:{type:"coffee_table",category:"living_room",name:"Coffee Table",zh:"\u8336\u51E0",dimensions:{width:1.15,depth:.65,height:.38},subtypes:["rectangular","round","oval"],defaultColor:"#c9a985",mount:"floor"},tv:{type:"tv",category:"living_room",name:"TV",zh:"\u7535\u89C6",dimensions:{width:1.45,depth:.08,height:.84},subtypes:["wall_mounted","stand"],defaultColor:"#2a2c30",mount:"wall_or_surface",defaultElevation:.55},tv_stand:{type:"tv_stand",category:"living_room",name:"TV Stand",zh:"\u7535\u89C6\u67DC",dimensions:{width:2,depth:.44,height:.48},subtypes:["standard","floating"],defaultColor:"#c4a27d",mount:"floor"},sideboard:{type:"sideboard",category:"living_room",name:"Sideboard",zh:"\u8FB9\u67DC",dimensions:{width:1.5,depth:.42,height:.78},subtypes:["standard","console"],defaultColor:"#c4a27d",mount:"floor"},rug:{type:"rug",category:"living_room",name:"Rug",zh:"\u5730\u6BEF",dimensions:{width:2.4,depth:1.7,height:.018},subtypes:["rectangular","round"],defaultColor:"#dfd6c8",mount:"floor",flat:!0},floor_lamp:{type:"floor_lamp",category:"living_room",name:"Floor Lamp",zh:"\u843D\u5730\u706F",dimensions:{width:.38,depth:.38,height:1.62},subtypes:["standard","arc"],defaultColor:"#f5efe4",mount:"floor"},bookshelf:{type:"bookshelf",category:"living_room",name:"Bookshelf",zh:"\u4E66\u67B6",dimensions:{width:1,depth:.34,height:1.9},subtypes:["standard","low"],defaultColor:"#c29f78",mount:"floor"},double_bed:{type:"double_bed",category:"bedroom",name:"Double Bed",zh:"\u53CC\u4EBA\u5E8A",dimensions:{width:1.8,depth:2.12,height:1.02},subtypes:["queen","king","platform"],defaultColor:"#d7cab9",mount:"floor"},single_bed:{type:"single_bed",category:"bedroom",name:"Single Bed",zh:"\u5355\u4EBA\u5E8A",dimensions:{width:1.2,depth:2.05,height:.96},subtypes:["standard","kids"],defaultColor:"#d5cbbd",mount:"floor"},nightstand:{type:"nightstand",category:"bedroom",name:"Nightstand",zh:"\u5E8A\u5934\u67DC",dimensions:{width:.48,depth:.42,height:.5},subtypes:["standard","round"],defaultColor:"#c3a27d",mount:"floor"},wardrobe:{type:"wardrobe",category:"bedroom",name:"Wardrobe",zh:"\u8863\u67DC",dimensions:{width:1.8,depth:.6,height:2.25},subtypes:["hinged","sliding","walk_in"],defaultColor:"#eee9e0",mount:"floor"},desk:{type:"desk",category:"bedroom",name:"Desk",zh:"\u4E66\u684C",dimensions:{width:1.4,depth:.68,height:.75},subtypes:["standard","l_shaped","vanity_desk"],defaultColor:"#c7a682",mount:"floor"},chair:{type:"chair",category:"bedroom",name:"Chair",zh:"\u6905\u5B50",dimensions:{width:.5,depth:.52,height:.84},subtypes:["desk","accent","stool"],defaultColor:"#b79776",mount:"floor"},dresser:{type:"dresser",category:"bedroom",name:"Dresser",zh:"\u6597\u67DC",dimensions:{width:1.2,depth:.46,height:.82},subtypes:["standard"],defaultColor:"#ede8df",mount:"floor"},dining_table:{type:"dining_table",category:"dining_kitchen",name:"Dining Table",zh:"\u9910\u684C",dimensions:{width:1.6,depth:.9,height:.75},subtypes:["rectangular","round"],defaultColor:"#c39f78",mount:"floor"},dining_chair:{type:"dining_chair",category:"dining_kitchen",name:"Dining Chair",zh:"\u9910\u6905",dimensions:{width:.46,depth:.48,height:.82},subtypes:["standard"],defaultColor:"#b59472",mount:"floor"},dining_set:{type:"dining_set",category:"dining_kitchen",name:"Dining Set",zh:"\u9910\u684C\u6905\u7EC4\u5408",dimensions:{width:1.6,depth:1.7,height:.82},subtypes:["4_seat","6_seat","round_4"],defaultColor:"#c39f78",mount:"floor"},kitchen_cabinet:{type:"kitchen_cabinet",category:"dining_kitchen",name:"Kitchen Cabinet",zh:"\u6A71\u67DC",dimensions:{width:2.2,depth:.62,height:.88},subtypes:["base","with_upper","tall","island"],defaultColor:"#eae5dc",mount:"floor"},fridge:{type:"fridge",category:"dining_kitchen",name:"Refrigerator",zh:"\u51B0\u7BB1",dimensions:{width:.72,depth:.7,height:1.92},subtypes:["standard","double_door","built_in"],defaultColor:"#d9d8d4",mount:"floor"},dishwasher:{type:"dishwasher",category:"dining_kitchen",name:"Dishwasher",zh:"\u6D17\u7897\u673A",dimensions:{width:.6,depth:.6,height:.85},subtypes:["built_in","freestanding"],defaultColor:"#dedcd6",mount:"floor"},stove:{type:"stove",category:"dining_kitchen",name:"Stove / Cooktop",zh:"\u7076\u53F0",dimensions:{width:.75,depth:.58,height:.88},subtypes:["cooktop_unit","range","induction"],defaultColor:"#2d2f33",mount:"floor"},sink:{type:"sink",category:"dining_kitchen",name:"Kitchen Sink",zh:"\u6C34\u69FD",dimensions:{width:.8,depth:.6,height:.88},subtypes:["single","double"],defaultColor:"#e6e3dc",mount:"floor"},toilet:{type:"toilet",category:"bathroom",name:"Toilet",zh:"\u9A6C\u6876",dimensions:{width:.4,depth:.66,height:.78},subtypes:["standard","wall_hung","smart"],defaultColor:"#f5f3ef",mount:"floor"},vanity:{type:"vanity",category:"bathroom",name:"Bathroom Vanity",zh:"\u6D17\u624B\u53F0",dimensions:{width:1,depth:.5,height:.85},subtypes:["single","double"],defaultColor:"#c4a27d",mount:"floor"},shower:{type:"shower",category:"bathroom",name:"Shower Enclosure",zh:"\u6DCB\u6D74\u623F",dimensions:{width:.95,depth:.95,height:2.05},subtypes:["corner","walk_in","alcove"],defaultColor:"#d8e3e1",mount:"floor"},bathtub:{type:"bathtub",category:"bathroom",name:"Bathtub",zh:"\u6D74\u7F38",dimensions:{width:1.68,depth:.78,height:.58},subtypes:["freestanding","built_in"],defaultColor:"#f6f4f0",mount:"floor"},washing_machine:{type:"washing_machine",category:"other",name:"Washing Machine",zh:"\u6D17\u8863\u673A",dimensions:{width:.6,depth:.6,height:.85},subtypes:["front_load","stacked"],defaultColor:"#f1efea",mount:"floor"},dryer:{type:"dryer",category:"other",name:"Dryer",zh:"\u70D8\u5E72\u673A",dimensions:{width:.6,depth:.6,height:.85},subtypes:["front_load"],defaultColor:"#eceae4",mount:"floor"},air_conditioner:{type:"air_conditioner",category:"other",name:"Air Conditioner",zh:"\u7A7A\u8C03",dimensions:{width:.92,depth:.24,height:.3},subtypes:["wall_split","floor_standing","ceiling_cassette"],defaultColor:"#f4f2ee",mount:"wall",defaultElevation:2.15},robot_vacuum:{type:"robot_vacuum",category:"other",name:"Robot Vacuum",zh:"\u626B\u5730\u673A\u5668\u4EBA",dimensions:{width:.4,depth:.44,height:.46},subtypes:["dock","compact"],defaultColor:"#eeece7",mount:"floor"},curtain:{type:"curtain",category:"other",name:"Curtain",zh:"\u7A97\u5E18",dimensions:{width:2,depth:.14,height:2.45},subtypes:["drapes","sheer","blinds"],defaultColor:"#ebe3d5",mount:"wall"},storage_cabinet:{type:"storage_cabinet",category:"other",name:"Storage Cabinet",zh:"\u50A8\u7269\u67DC",dimensions:{width:1,depth:.45,height:2.1},subtypes:["tall","shoe_cabinet","utility"],defaultColor:"#ece7de",mount:"floor"},stairs:{type:"stairs",category:"other",name:"Stairs",zh:"\u697C\u68AF",dimensions:{width:1,depth:2.8,height:2.8},subtypes:["straight","l_shaped"],defaultColor:"#d6cfc4",mount:"floor"}},F0={bed:"double_bed",coffeeTable:"coffee_table",diningSet:"dining_set",kitchen:"kitchen_cabinet",island:"kitchen_cabinet",tvStand:"tv_stand",tv_cabinet:"tv_stand",floorLamp:"floor_lamp",diningTable:"dining_table",diningChair:"dining_chair",washingMachine:"washing_machine",airConditioner:"air_conditioner",robotVacuum:"robot_vacuum",storageCabinet:"storage_cabinet",refrigerator:"fridge"};var wd=["light","switch","climate","cover","sensor","binary_sensor","media_player","vacuum","camera","fan"];function vs(i){return!i||typeof i!="string"?null:Object.hasOwn(B0,i)?i:Object.hasOwn(F0,i)?F0[i]:null}function Ks(i){let t=vs(i);return t?B0[t]:null}function Kt(i,t=4){let e=10**t;return Math.round(i*e)/e}function wi(i,t){return Math.hypot(t[0]-i[0],t[1]-i[1])}function Si(i,t,e=1e-4){return Math.abs(i[0]-t[0])<=e&&Math.abs(i[1]-t[1])<=e}function Ed(i){if(!Array.isArray(i)||i.length<3)return 0;let t=0;for(let e=0;e<i.length;e++){let[n,s]=i[e],[r,o]=i[(e+1)%i.length];t+=n*o-r*s}return t/2}function _h(i){return Math.abs(Ed(i))}function z0(i){let t=Td(i);return t.length<3?t:Ed(t)<0?[...t].reverse():t}function Td(i,t=1e-4){if(!Array.isArray(i))return[];let e=[];for(let n of i){if(!Array.isArray(n)||n.length!==2||!Number.isFinite(n[0])||!Number.isFinite(n[1]))continue;let s=e[e.length-1];(!s||!Si(s,n,t))&&e.push([Kt(n[0]),Kt(n[1])])}for(;e.length>1&&Si(e[0],e[e.length-1],t);)e.pop();return e}function js(i){let t=1/0,e=1/0,n=-1/0,s=-1/0;for(let[r,o]of i)r<t&&(t=r),o<e&&(e=o),r>n&&(n=r),o>s&&(s=o);return{minX:t,minZ:e,maxX:n,maxZ:s,width:n-t,depth:s-e}}function xh(i){let t=Ed(i)*2;if(Math.abs(t)<1e-8){let s=js(i);return[(s.minX+s.maxX)/2,(s.minZ+s.maxZ)/2]}let e=0,n=0;for(let s=0;s<i.length;s++){let[r,o]=i[s],[a,l]=i[(s+1)%i.length],c=r*l-a*o;e+=(r+a)*c,n+=(o+l)*c}return[Kt(e/(3*t)),Kt(n/(3*t))]}function QM(i,t,e,n,s=1e-6){let r=(f,u,d)=>(u[0]-f[0])*(d[1]-f[1])-(u[1]-f[1])*(d[0]-f[0]),o=(f,u,d)=>d[0]>=Math.min(f[0],u[0])-s&&d[0]<=Math.max(f[0],u[0])+s&&d[1]>=Math.min(f[1],u[1])-s&&d[1]<=Math.max(f[1],u[1])+s,a=r(e,n,i),l=r(e,n,t),c=r(i,t,e),h=r(i,t,n);if((a>s&&l<-s||a<-s&&l>s)&&(c>s&&h<-s||c<-s&&h>s))return!0;if(Math.abs(a)<=s&&Math.abs(l)<=s&&Math.abs(c)<=s&&Math.abs(h)<=s){let f=t[0]-i[0],u=t[1]-i[1],d=f*f+u*u;if(d<s*s)return!1;let g=((e[0]-i[0])*f+(e[1]-i[1])*u)/d,b=((n[0]-i[0])*f+(n[1]-i[1])*u)/d,p=Math.max(0,Math.min(g,b));return Math.min(1,Math.max(g,b))-p>s}return Math.abs(a)<=s&&o(e,n,i)?!Si(i,e,s)&&!Si(i,n,s):Math.abs(l)<=s&&o(e,n,t)?!Si(t,e,s)&&!Si(t,n,s):Math.abs(c)<=s&&o(i,t,e)?!Si(e,i,s)&&!Si(e,t,s):Math.abs(h)<=s&&o(i,t,n)?!Si(n,i,s)&&!Si(n,t,s):!1}function H0(i){let t=i.length;if(t<4)return!1;for(let e=0;e<t;e++){let n=i[e],s=i[(e+1)%t];for(let r=e+2;r<t;r++){if(e===0&&r===t-1)continue;let o=i[r],a=i[(r+1)%t];if(QM(n,s,o,a))return!0}}return!1}function k0(i,t,e,n=.001){let s=Qs(i,t,e);return s.distance<=n&&s.t>=-1e-4&&s.t<=1+1e-4}function kn(i,t,e=!0,n=.001){if(!Array.isArray(t)||t.length<3)return!1;let[s,r]=i;if(e){for(let a=0;a<t.length;a++)if(k0(i,t[a],t[(a+1)%t.length],n))return!0}let o=!1;for(let a=0,l=t.length-1;a<t.length;l=a++){let[c,h]=t[a],[f,u]=t[l];h>r!=u>r&&s<(f-c)*(r-h)/(u-h+1e-15)+c&&(o=!o)}return o}function G0(i,t,e=.01){let n=js(i),s=js(t);if(n.maxX<=s.minX+e||s.maxX<=n.minX+e||n.maxZ<=s.minZ+e||s.maxZ<=n.minZ+e)return!1;for(let a of i)if(kn(a,t,!1)&&!to(a,t,e))return!0;for(let a of t)if(kn(a,i,!1)&&!to(a,i,e))return!0;for(let a=0;a<i.length;a++){let l=i[a],c=i[(a+1)%i.length],h=[(l[0]+c[0])/2,(l[1]+c[1])/2];if(kn(h,t,!1)&&!to(h,t,e))return!0;for(let f=0;f<t.length;f++){let u=t[f],d=t[(f+1)%t.length];if(t1(l,c,u,d,e))return!0}}for(let a=0;a<t.length;a++){let l=t[a],c=t[(a+1)%t.length],h=[(l[0]+c[0])/2,(l[1]+c[1])/2];if(kn(h,i,!1)&&!to(h,i,e))return!0}let r=xh(i);if(kn(r,t,!1)&&!to(r,t,e))return!0;let o=xh(t);return!!(kn(o,i,!1)&&!to(o,i,e))}function to(i,t,e=.01){for(let n=0;n<t.length;n++)if(k0(i,t[n],t[(n+1)%t.length],e))return!0;return!1}function t1(i,t,e,n,s=1e-4){let r=(h,f,u)=>(f[0]-h[0])*(u[1]-h[1])-(f[1]-h[1])*(u[0]-h[0]),o=r(e,n,i),a=r(e,n,t),l=r(i,t,e),c=r(i,t,n);return(o>s&&a<-s||o<-s&&a>s)&&(l>s&&c<-s||l<-s&&c>s)}function Qs(i,t,e){let n=e[0]-t[0],s=e[1]-t[1],r=n*n+s*s;if(r<1e-12)return{point:[t[0],t[1]],t:0,rawT:0,distance:wi(i,t),along:0,length:0};let o=Math.sqrt(r),a=((i[0]-t[0])*n+(i[1]-t[1])*s)/r,l=Math.max(0,Math.min(1,a)),c=[t[0]+n*l,t[1]+s*l];return{point:c,t:l,rawT:a,distance:wi(i,c),along:l*o,length:o}}function Ad(i,t){let e=t[0]-i[0],n=t[1]-i[1],s=Math.hypot(e,n);if(s<1e-9)return null;let r=e/s,o=n/s;(r<-1e-7||Math.abs(r)<=1e-7&&o<0)&&(r=-r,o=-o);let a=-o,l=r,c=a*i[0]+l*i[1],h=r*i[0]+o*i[1],f=r*t[0]+o*t[1];return{ux:r,uz:o,nx:a,nz:l,d:c,tMin:Math.min(h,f),tMax:Math.max(h,f),angleDeg:Math.round(Math.atan2(o,r)*180/Math.PI*10)/10}}function Rd(i,t){return[Kt(i.nx*i.d+i.ux*t),Kt(i.nz*i.d+i.uz*t)]}function V0(i,t,e,n=0){let s=n*Math.PI/180,r=Math.cos(s),o=Math.sin(s),a=t/2,l=e/2;return[[-a,-l],[a,-l],[a,l],[-a,l]].map(([h,f])=>[Kt(i[0]+h*r+f*o),Kt(i[1]-h*o+f*r)])}function Cd([i,t,e,n]){return[[Kt(i),Kt(t)],[Kt(i+e),Kt(t)],[Kt(i+e),Kt(t+n)],[Kt(i),Kt(t+n)]]}var W0=.2,n1=.12,i1=.1,s1=.28,r1=2.8,X0=.6,o1=.03,a1=.12;function l1(i,t,e){let n=[];function s(a){for(let c of n){let h=Math.abs(c.line.angleDeg-a.angleDeg);if(h>90&&(h=Math.abs(180-h)),h<=X0&&Math.abs(c.line.d-a.d)<=o1)return c}let l={line:a,edges:[]};return n.push(l),l}for(let a of i){let l=a.polygon;if(!Array.isArray(l)||l.length<3)continue;let c=new Set(a.openSides||[]);for(let h=0;h<l.length;h++){let f=l[h],u=l[(h+1)%l.length],d=wi(f,u);if(d<.02)continue;let g=Ad(f,u);if(!g)continue;let b=s(g),p=u[0]-f[0],M=(u[1]-f[1])/d,y=-p/d;b.edges.push({roomId:a.id,roomType:a.type||"other",edgeIndex:h,tMin:g.tMin,tMax:g.tMax,outX:M,outZ:y,open:c.has(h),wallMaterial:a.wallMaterial||"warm_white",ceilingHeight:a.ceilingHeight||t})}}let r=[],o=1;for(let a of n){let l=[];for(let f of a.edges)l.push(f.tMin,f.tMax);l.sort((f,u)=>f-u);let c=[];for(let f of l)(!c.length||f-c[c.length-1]>.015)&&c.push(f);let h=[];for(let f=0;f<c.length-1;f++){let u=c[f],d=c[f+1];if(d-u<.02)continue;let g=(u+d)/2,b=a.edges.filter(x=>x.tMin<=g+1e-4&&x.tMax>=g-1e-4);if(!b.length)continue;let p=[...new Set(b.map(x=>x.roomId))].sort(),m=p.length>1,M=b.every(x=>x.open),y=!m&&b[0].roomType==="balcony",v=m?"interior":"exterior";M?v="open":y&&(v="railing");let w={t0:u,t1:d,rooms:p,kind:v,outwardNormal:m?null:[Kt(b[0].outX,5),Kt(b[0].outZ,5)],thickness:v==="exterior"?W0:v==="railing"?.1:n1,height:v==="railing"?1.05:m?e??t:t,material:b[0].wallMaterial||"warm_white"},E=h[h.length-1];E&&Math.abs(E.t1-w.t0)<.015&&E.kind===w.kind&&E.rooms.join(",")===w.rooms.join(",")&&E.material===w.material?E.t1=w.t1:h.push(w)}for(let f of h){let u=Rd(a.line,f.t0),d=Rd(a.line,f.t1),b=`wall_${f.rooms.join("_")}_${o++}`;r.push({id:b,start:u,end:d,length:Kt(wi(u,d)),thickness:f.thickness,height:f.height,kind:f.kind,material:f.material,rooms:f.rooms,outwardNormal:f.outwardNormal,derived:!0,line:a.line,t0:f.t0,t1:f.t1})}}return r}function c1(i,t,e){let n=i.map(r=>({...r})),s=new Map(n.map(r=>[r.id,r]));for(let r of t||[]){if(!r||!Array.isArray(r.start)||!Array.isArray(r.end))continue;let o=wi(r.start,r.end);if(o<.02)continue;if(r.id&&s.has(r.id)){let c=s.get(r.id);r.thickness!=null&&(c.thickness=r.thickness),r.height!=null&&(c.height=r.height),r.kind!=null&&(c.kind=r.kind),r.material!=null&&(c.material=r.material),r.confidence!=null&&(c.confidence=r.confidence),r.estimated!=null&&(c.estimated=r.estimated),r.uncertain!=null&&(c.uncertain=r.uncertain),r.notes!=null&&(c.notes=r.notes),c.overridden=!0;continue}let a=Ad(r.start,r.end),l=!1;if(a&&r.kind!=="partition")for(let c of n){let h=Math.abs(c.line.angleDeg-a.angleDeg);if(h>90&&(h=Math.abs(180-h)),h>X0||Math.abs(c.line.d-a.d)>.05)continue;let f=Math.max(c.t0,a.tMin),d=Math.min(c.t1,a.tMax)-f;d>.15&&d>=Math.min(c.length,o)*.5&&(r.id&&!s.has(r.id)&&(s.delete(c.id),c.id=r.id,s.set(c.id,c)),r.thickness!=null&&(c.thickness=r.thickness),r.height!=null&&(c.height=r.height),r.kind!=null&&(c.kind=r.kind),r.material!=null&&(c.material=r.material),r.confidence!=null&&(c.confidence=r.confidence),r.estimated!=null&&(c.estimated=r.estimated),r.uncertain!=null&&(c.uncertain=r.uncertain),r.notes!=null&&(c.notes=r.notes),c.overridden=!0,l=!0)}if(!l){let c=r.id||`wall_custom_${n.length+1}`,h=r.kind||"partition",f={id:c,start:[Kt(r.start[0]),Kt(r.start[1])],end:[Kt(r.end[0]),Kt(r.end[1])],length:Kt(o),thickness:r.thickness??(h==="exterior"?W0:h==="load_bearing"?.24:i1),height:r.height??(h==="railing"?1.05:e),kind:h,material:r.material||"warm_white",rooms:Array.isArray(r.rooms)?[...r.rooms]:[],outwardNormal:null,derived:!1,line:a,t0:a?.tMin??0,t1:a?.tMax??o,...r.confidence!=null?{confidence:r.confidence}:{},...r.estimated!=null?{estimated:r.estimated}:{},...r.uncertain!=null?{uncertain:r.uncertain}:{},...r.notes!=null?{notes:r.notes}:{}};n.push(f),s.set(c,f)}}return n}function h1(i,t,e){let n=new Map(t.map(r=>[r.id,r])),s=[];for(let r=0;r<(i||[]).length;r++){let o=i[r];if(!o)continue;let a=o.kind||(o.type==="window"?"window":o.type==="open"?"opening":"door"),l=a==="window"?o.subtype==="floor_to_ceiling"?.1:o.subtype==="bay"?.5:.85:0,c=a==="window"?o.subtype==="floor_to_ceiling"?Math.min(2.45,e-.15):1.45:a==="door"?o.subtype==="balcony_sliding"?Math.min(2.35,e-.15):2.1:Math.min(2.35,e-.1),h=o.sillHeight??o.sill??l,f=o.height??(o.head!=null?Math.max(.3,o.head-h):c),u=o.wallId?n.get(o.wallId):null,d=o.offset,g=o.width,b=o.from,p=o.to;if(Array.isArray(b)&&Array.isArray(p)){let m=wi(b,p),M=[(b[0]+p[0])/2,(b[1]+p[1])/2];if(!u){let y=null,v=1/0;for(let w of t){let E=Qs(b,w.start,w.end),x=Qs(p,w.start,w.end),_=Qs(M,w.start,w.end),A=Math.max(E.distance,x.distance,_.distance),R=Math.abs(x.along-E.along);A<=a1&&R>=m*.5&&A<v&&(v=A,y=w)}u=y}if(u){let y=Qs(b,u.start,u.end),v=Qs(p,u.start,u.end),w=Math.min(y.along,v.along),E=Math.max(y.along,v.along);d=Kt(w),g=Kt(Math.max(.05,E-w)),b=[Kt(u.start[0]+(u.end[0]-u.start[0])/u.length*w),Kt(u.start[1]+(u.end[1]-u.start[1])/u.length*w)],p=[Kt(u.start[0]+(u.end[0]-u.start[0])/u.length*E),Kt(u.start[1]+(u.end[1]-u.start[1])/u.length*E)]}}else if(u&&Number.isFinite(d)&&Number.isFinite(g)&&u.length>1e-4){let m=Math.max(0,Math.min(u.length,d)),M=Math.max(m,Math.min(u.length,d+g)),y=(u.end[0]-u.start[0])/u.length,v=(u.end[1]-u.start[1])/u.length;b=[Kt(u.start[0]+y*m),Kt(u.start[1]+v*m)],p=[Kt(u.start[0]+y*M),Kt(u.start[1]+v*M)]}s.push({...o,id:o.id||`${a}_${r+1}`,kind:a,subtype:o.subtype||(a==="door"?"single":a==="window"?"standard":"open_passage"),wallId:u?u.id:o.wallId||null,offset:Number.isFinite(d)?Kt(d):null,width:Number.isFinite(g)?Kt(g):Array.isArray(b)&&Array.isArray(p)?Kt(wi(b,p)):.9,from:Array.isArray(b)?[Kt(b[0]),Kt(b[1])]:null,to:Array.isArray(p)?[Kt(p[0]),Kt(p[1])]:null,sillHeight:Kt(h),height:Kt(f),hostAttached:!!u})}return s}function er(i){if(!i||typeof i!="object"||Array.isArray(i))throw new Error("Floor plan must be a JSON object");let t=0,e=(i.floors||[]).map((r,o)=>{let a=Number.isFinite(r.height)&&r.height>0?r.height:r1,l=Number.isFinite(r.slabThickness)&&r.slabThickness>0?r.slabThickness:s1,c=Number.isFinite(r.elevation)?r.elevation:t;t=c+a+l;let h=(r.rooms||[]).map(y=>{let v=Array.isArray(y.polygon)?y.polygon:Array.isArray(y.rect)?Cd(y.rect):[],w=z0(v),E=w.length>=3?js(w):{minX:0,minZ:0,maxX:0,maxZ:0,width:0,depth:0},x=Kt(_h(w),2),_=w.length>=3?xh(w):[0,0];return{...y,id:y.id,name:y.name||y.id,type:y.type||"other",polygon:w,floorMaterial:y.floorMaterial||"light_oak",wallMaterial:y.wallMaterial||"warm_white",ceilingHeight:y.ceilingHeight??a,bounds:E,area:x,centroid:_}}),f=l1(h,a,r.interiorWallHeight),u=c1(f,r.walls,a),d=h1(r.openings,u,a),g=(r.furniture||[]).map((y,v)=>{let w=vs(y.type)||y.type,E=Ks(w),x={width:y.dimensions?.width??E?.dimensions.width??.8,depth:y.dimensions?.depth??E?.dimensions.depth??.6,height:y.dimensions?.height??E?.dimensions.height??.75},_=y.roomId||null;if(!_&&Array.isArray(y.position)){let A=h.find(R=>kn(y.position,R.polygon,!0,.02));A&&(_=A.id)}return{...y,id:y.id||`furn_${v+1}`,type:w,subtype:y.subtype||E?.subtypes?.[0]||"standard",name:y.name||E?.name||w,roomId:_,position:Array.isArray(y.position)?[Kt(y.position[0]),Kt(y.position[1])]:[0,0],elevation:y.elevation??E?.defaultElevation??0,rotation:Number.isFinite(y.rotation)?y.rotation:0,dimensions:x,color:y.color||E?.defaultColor||"#d6cab8"}}),b=(r.deviceAnchors||[]).map((y,v)=>({...y,id:y.id||`anchor_${v+1}`,name:y.name||y.id||`Device ${v+1}`,kind:y.kind||"light",subtype:y.subtype||(y.kind==="light"?"ceiling":"standard"),position:Array.isArray(y.position)?[Kt(y.position[0]),Kt(y.position[1])]:[0,0],elevation:y.elevation??(y.kind==="light"?Math.max(1.8,a-.15):1.2),rotation:Number.isFinite(y.rotation)?y.rotation:0,capabilities:Array.isArray(y.capabilities)?[...y.capabilities]:[]})),p=[...h.flatMap(y=>y.polygon),...u.flatMap(y=>[y.start,y.end])],m=p.length?js(p):{minX:0,minZ:0,maxX:6,maxZ:5,width:6,depth:5},M=Kt(h.reduce((y,v)=>y+v.area,0),2);return{...r,id:r.id||`floor_${o+1}`,name:r.name||`Floor ${o+1}`,levelIndex:r.levelIndex??o,elevation:Kt(c),height:Kt(a),interiorWallHeight:r.interiorWallHeight??null,slabThickness:Kt(l),rooms:h,walls:u,openings:d,furniture:g,deviceAnchors:b,bounds:m,totalArea:M}}),n=e.flatMap(r=>[[r.bounds.minX,r.bounds.minZ],[r.bounds.maxX,r.bounds.maxZ]]),s=n.length?js(n):{minX:0,minZ:0,maxX:6,maxZ:5,width:6,depth:5};return{schemaVersion:i.schemaVersion||"1.0",id:i.id||"home",name:i.name||"Home",units:i.units||"m",coordinateSystem:{origin:"north_west",xAxis:"east",zAxis:"south",yAxis:"up",rotationDirection:"ccw_from_south",northAngle:i.coordinateSystem?.northAngle??0,...i.coordinateSystem||{}},theme:i.theme||"natural",camera:{azimuth:i.camera?.azimuth??32,elevation:i.camera?.elevation??48,zoom:i.camera?.zoom??1,mode:i.camera?.mode??"isometric",...i.camera?.target?{target:i.camera.target}:{}},materials:Array.isArray(i.materials)?[...i.materials]:[],floors:e,metadata:{revision:0,scaleCalibrated:!1,estimatedDimensions:!1,uncertainItems:[],assumptions:[],...i.metadata||{}},bounds:s,totalArea:Kt(e.reduce((r,o)=>r+o.totalArea,0),2)}}var ys={natural:{id:"natural",name:"Natural",zh:"\u81EA\u7136\u539F\u6728",background:"#ece7df",cardBackground:"#ece7df",plinthColor:"#c9c0b4",slabColor:"#d7cfc4",wallColor:"#f3eee6",wallCapColor:"#ded7cc",frameColor:"#5c554c",glassColor:"#cde0df",glassOpacity:.34,glassEmissive:"#e6f0ef",glassEmissiveIntensity:.18,doorLeafColor:"#e9e1d4",railingColor:"#6f6960",selectionColor:"#c58b52",skyColor:"#fffbf4",groundColor:"#d8c5b0",skyIntensity:1.05,keyColor:"#fff6e8",keyIntensity:1.15,fillColor:"#dfe9f5",fillIntensity:.32,exposure:1.02,bloomStrength:.08,monochromeFurniture:!1},architectural:{id:"architectural",name:"Architectural",zh:"\u7EAF\u767D\u5EFA\u7B51\u6A21\u578B",background:"#e9e8e5",cardBackground:"#e9e8e5",plinthColor:"#d6d4cf",slabColor:"#dfddd8",wallColor:"#f7f6f3",wallCapColor:"#d9d7d1",frameColor:"#9c9a94",glassColor:"#dce3e6",glassOpacity:.28,glassEmissive:"#eef2f4",glassEmissiveIntensity:.12,doorLeafColor:"#f0eee9",railingColor:"#a6a49e",selectionColor:"#4f6d8a",skyColor:"#ffffff",groundColor:"#dcdad5",skyIntensity:1.12,keyColor:"#fffdf9",keyIntensity:1.12,fillColor:"#e6ecf2",fillIntensity:.35,exposure:1,bloomStrength:.04,monochromeFurniture:!0},night:{id:"night",name:"Night",zh:"\u7B80\u7EA6\u591C\u95F4",background:"#191a1e",cardBackground:"#191a1e",plinthColor:"#2e2b29",slabColor:"#262830",wallColor:"#ded8ce",wallCapColor:"#56524d",frameColor:"#3a3d46",glassColor:"#9ec4d0",glassOpacity:.42,glassEmissive:"#6e8ea4",glassEmissiveIntensity:.38,doorLeafColor:"#cfc6b8",railingColor:"#5b5e66",selectionColor:"#e8b778",skyColor:"#cad9f5",groundColor:"#3d332c",skyIntensity:.65,keyColor:"#dbe6ff",keyIntensity:.92,fillColor:"#8ea4c9",fillIntensity:.2,exposure:1.04,bloomStrength:.18,monochromeFurniture:!1}};function q0(i){let t=i>>>0||1;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function Id(i,t){let e=new It(i),n={};return e.getHSL(n),e.setHSL(n.h,n.s,Math.min(1,Math.max(0,n.l+t))),`#${e.getHexString()}`}function Pd(i,t){if(typeof document>"u")return null;let e=document.createElement("canvas");e.width=e.height=i;let n=e.getContext("2d");if(!n)return null;t(n,i);let s=new hn(e);return s.wrapS=s.wrapT=Ki,s.colorSpace=qe,s.anisotropy=4,s}function u1(i){return Pd(512,(t,e)=>{let n=q0(i.charCodeAt(1)*131+i.charCodeAt(3)*17),s=14,r=e/s;t.fillStyle=i,t.fillRect(0,0,e,e);for(let o=0;o<s;o++){let a=-n()*e*.45;for(;a<e;){let l=e*(.34+n()*.38);t.fillStyle=Id(i,(n()-.5)*.06),t.fillRect(a,o*r,l,r),t.fillStyle="rgba(70,52,36,0.14)",t.fillRect(a,o*r,1.2,r),t.strokeStyle="rgba(80,60,40,0.04)";for(let c=0;c<2;c++){let h=o*r+n()*r;t.beginPath(),t.moveTo(a,h),t.lineTo(a+l,h+(n()-.5)*2),t.stroke()}a+=l}t.fillStyle="rgba(70,52,36,0.16)",t.fillRect(0,o*r,e,1.2)}})}function d1(i,t=4){return Pd(512,(e,n)=>{let s=q0(i.charCodeAt(2)*97+t*31),r=Id(i,-.09),o=n/t;e.fillStyle=r,e.fillRect(0,0,n,n);for(let a=0;a<t;a++)for(let l=0;l<t;l++)e.fillStyle=Id(i,(s()-.5)*.035),e.fillRect(a*o+2,l*o+2,o-4,o-4)})}var vh=class{constructor(t="natural",e=[]){this.theme=ys[t]||ys.natural,this.customMap=new Map((e||[]).map(n=>[n.id,n])),this.cache=new Map,this.textures=[],this.shadowTex=null}standard(t,{roughness:e=.85,metalness:n=0,emissive:s=null,emissiveIntensity:r=1,opacity:o=1,side:a=xi}={}){let l=t;if(this.theme.monochromeFurniture&&o>=.99&&!s){let f=new It(t),u={};f.getHSL(u);let d=.82+(u.l-.5)*.16;l=`#${new It().setHSL(.1,.04,Math.min(.95,Math.max(.72,d))).getHexString()}`}let c=`std|${l}|${e}|${n}|${s}|${r}|${o}|${a}`,h=this.cache.get(c);return h||(h=new de({color:l,roughness:e,metalness:n,side:a}),s&&(h.emissive=new It(s),h.emissiveIntensity=r),o<1&&(h.transparent=!0,h.opacity=o),this.cache.set(c,h)),h}floor(t="light_oak"){let e=`floor|${this.theme.id}|${t}`;if(this.cache.has(e))return this.cache.get(e);if(this.theme.id==="architectural"){let a=new de({color:"#efede8",roughness:.88,metalness:0});return this.cache.set(e,a),a}let s=this.customMap.get(t)||Sd[t]||Sd.light_oak,r=null;s.pattern==="planks"?r=u1(s.color):s.pattern==="tiles"&&(r=d1(s.color,t==="stone"?3:4)),r&&this.textures.push(r);let o=new de({color:r?"#ffffff":s.color,map:r,roughness:s.roughness??.78,metalness:s.metalness??0});return this.cache.set(e,o),o}wall(t="warm_white"){let e=`wall|${this.theme.id}|${t}`;if(this.cache.has(e))return this.cache.get(e);let n=this.customMap.get(t),s=n||O0[t]||null,r=!!n||["matte_black","charcoal","oak_slat"].includes(t);if(this.theme.id==="architectural"&&!r){let f=new de({color:this.theme.wallColor,roughness:.94}),u=new de({color:this.theme.wallCapColor,roughness:.88}),d=[f,f,u,f,f,f];return this.cache.set(e,d),d}let o=s&&t!=="warm_white"?s.color:this.theme.wallColor,a=s?.capColor||this.theme.wallCapColor,l=new de({color:o,roughness:s?.roughness??.94}),c=new de({color:a,roughness:.86}),h=[l,l,c,l,l,l];return this.cache.set(e,h),h}glass(){return this.standard(this.theme.glassColor,{roughness:.12,metalness:.05,opacity:this.theme.glassOpacity,emissive:this.theme.glassEmissive,emissiveIntensity:this.theme.glassEmissiveIntensity})}frame(){return this.standard(this.theme.frameColor,{roughness:.62,metalness:.15})}doorLeaf(){return this.standard(this.theme.doorLeafColor,{roughness:.82})}contactShadowTexture(){return this.shadowTex?this.shadowTex:(this.shadowTex=Pd(128,(t,e)=>{let n=t.createRadialGradient(e/2,e/2,e*.12,e/2,e/2,e*.48);n.addColorStop(0,"rgba(28,20,14,0.34)"),n.addColorStop(.65,"rgba(28,20,14,0.12)"),n.addColorStop(1,"rgba(28,20,14,0)"),t.fillStyle=n,t.fillRect(0,0,e,e)}),this.shadowTex&&this.textures.push(this.shadowTex),this.shadowTex)}dispose(){let t=new Set;for(let e of this.cache.values()){let n=Array.isArray(e)?e:[e];for(let s of n)s&&!t.has(s)&&(t.add(s),s.dispose?.())}for(let e of this.textures)e?.dispose?.();this.cache.clear(),this.textures.length=0,this.shadowTex=null}};var Ra=.14,$0=2.4,Y0=.18,Z0=.06,f1=.26;function p1(i,t){let e=i.polygon;if(!Array.isArray(e)||e.length<3)return null;let n=new $n;n.moveTo(e[0][0],-e[0][1]);for(let l=1;l<e.length;l++)n.lineTo(e[l][0],-e[l][1]);n.closePath();let s=new Vo(n);s.rotateX(-Math.PI/2);let r=s.attributes.position,o=s.attributes.uv;for(let l=0;l<r.count;l++)o.setXY(l,r.getX(l)/$0,r.getZ(l)/$0);let a=new mt(s,t);return a.receiveShadow=!0,a.userData={kind:"room",id:i.id,roomId:i.id,name:i.name},a}function m1(i,t,e){let n=i.polygon;if(!Array.isArray(n)||n.length<3)return null;let s=new $n;s.moveTo(n[0][0],-n[0][1]);for(let a=1;a<n.length;a++)s.lineTo(n[a][0],-n[a][1]);s.closePath();let r=new Ui(s,{depth:t-.008,bevelEnabled:!1});r.rotateX(Math.PI/2);let o=new mt(r,e);return o.position.y=-.004,o.receiveShadow=!0,o}function Fe(i,t,e,n,s,r,o=0,a=!0){let l=t-i,c=n-e;if(l<=.004||c<=.004||s<=.002)return null;let h=new me(l,c,s),f=new mt(h,r);return f.position.set((i+t)/2,(e+n)/2,o),f.castShadow=a,f.receiveShadow=!0,f}function g1(i,t,e,n,s,r,o,a=1){let l=e-t,c=i.sillHeight??0,h=Math.min(n,c+(i.height??2.1)),f=r.frame(),u=r.glass(),d=r.doorLeaf(),g=.045,b=Math.min(s+.02,.16);if(i.kind==="opening"){let p=Fe(t,t+.03,c,h,s+.01,f,0,!0),m=Fe(e-.03,e,c,h,s+.01,f,0,!0);p&&o.add(p),m&&o.add(m);return}if(i.kind==="door"){let p=Fe(t,t+g,c,h,b,f),m=Fe(e-g,e,c,h,b,f),M=Fe(t,e,h-g,h,b,f);p&&o.add(p),m&&o.add(m),M&&o.add(M);let y=Math.max(.2,l-g*2),v=Math.max(.5,h-c-g);if(i.subtype==="balcony_sliding"||i.subtype==="sliding"){let R=l>=2.6?3:2,D=y/R;for(let N=0;N<R;N++){let B=t+g+N*D,P=B+D,G=N%2===0?-.022:.022,X=.036;for(let at of[Fe(B,B+X,c,c+v,.04,f,G),Fe(P-X,P,c,c+v,.04,f,G),Fe(B,P,c,c+X,.04,f,G),Fe(B,P,c+v-X,c+v,.04,f,G)])at&&o.add(at);let z=Fe(B+X,P-X,c+X,c+v-X,.016,u,G,!1);z&&o.add(z)}return}if(i.subtype==="double"||i.subtype==="french"){let R=y/2-.01;for(let D of[-1,1]){let N=new kt;N.position.set(D<0?t+g:e-g,c,0),N.rotation.y=D<0?-.35:.35;let B=new mt(new me(R,v-.01,.04),d);B.position.set(D<0?R/2:-R/2,v/2,0),B.castShadow=B.receiveShadow=!0,N.add(B),o.add(N)}return}let w=i.swing==="inward_left"||i.swing==="outward_left",E=i.swing==="outward_left"||i.swing==="outward_right",x=new kt;x.position.set(w?t+g:e-g,c,0);let _=(w?-1:1)*(E?-.38:.38);x.rotation.y=_;let A=new mt(new me(y-.01,v-.01,.042),d);A.position.set(w?y/2:-y/2,v/2,0),A.castShadow=A.receiveShadow=!0,x.add(A),o.add(x);return}if(i.kind==="window"){if(i.subtype==="bay"){let y=i.bayDepth??.55,v=a,w=v*(s/2+y/2),E=Fe(t-.02,e+.02,0,Math.max(.42,c),y+s,r.wall("warm_white"),v*(y/2));E&&o.add(E);let x=Fe(t-.02,e+.02,h,Math.min(n,h+.18),y+s,r.wall("warm_white"),v*(y/2));x&&o.add(x);let _=Fe(t+g,e-g,Math.max(.42,c),h,.022,u,v*(s/2+y-.03),!1);_&&o.add(_);for(let A of[t+.02,e-.02]){let R=Fe(A-.012,A+.012,Math.max(.42,c),h,y-.04,u,w,!1);R&&o.add(R)}for(let A of[t+.025,e-.025]){let R=Fe(A-.025,A+.025,Math.max(.42,c),h,.05,f,v*(s/2+y-.03));R&&o.add(R)}return}let m=Fe(t+g,e-g,c+g,h-g,.022,u,0,!1);m&&o.add(m);let M=[[t,t+g,c,h],[e-g,e,c,h],[t,e,c,c+g],[t,e,h-g,h]];if(l>=1.2){let y=l>=2.5?3:2;for(let v=1;v<y;v++){let w=t+l/y*v;M.push([w-g/2,w+g/2,c,h])}}for(let[y,v,w,E]of M){let x=Fe(y,v,w,E,.065,f);x&&o.add(x)}}}function J0(i,t,{isGroundFloor:e=!0,interiorCutHeight:n=null}={}){let s=new kt,r=[],o=[],{minX:a,minZ:l,maxX:c,maxZ:h}=i.bounds;if(e){let d=Math.max(1,c-a)+.72,g=Math.max(1,h-l)+.72,b=new ps(d,.28,g,2,.08),p=new mt(b,t.standard(t.theme.plinthColor,{roughness:.92}));p.position.set((a+c)/2,-.145,(l+h)/2),p.receiveShadow=!0,s.add(p)}else{let d=t.standard(t.theme.slabColor,{roughness:.92});for(let g of i.rooms){let b=m1(g,i.slabThickness||.28,d);b&&s.add(b)}}for(let d of i.rooms){let g=p1(d,t.floor(d.floorMaterial));g&&(r.push(g),s.add(g))}let f=new Map;for(let d of i.openings||[])!d.wallId||!d.hostAttached||(f.has(d.wallId)||f.set(d.wallId,[]),f.get(d.wallId).push(d));for(let d of f.values())d.sort((g,b)=>(g.offset??0)-(b.offset??0));for(let d of i.walls||[]){if(d.kind==="open"||d.length<.02)continue;let g=d.end[0]-d.start[0],b=d.end[1]-d.start[1],p=d.length,m=Math.atan2(-b,g),M=t.wall(d.material),y=d.thickness||(d.kind==="exterior"?.2:.12),v=d.kind==="exterior"||d.kind==="railing",w=d.kind==="railing"?Math.min(d.height??1.05,1.2):!v&&n!=null?Math.min(d.height??i.height,n):d.height??i.height,E=new kt;E.position.set(d.start[0],0,d.start[1]),E.rotation.y=m,s.add(E);let x=new kt,_=new kt;E.add(x,_);let A=1;if(d.outwardNormal){let R=-b/p,D=g/p;A=R*d.outwardNormal[0]+D*d.outwardNormal[1]>=0?1:-1}if(d.kind==="railing"){let R=Fe(-y/2,p+y/2,0,.16,y,M),D=Fe(0,p,.16,w-.05,.02,t.glass(),0,!1),N=Fe(-y/2,p+y/2,w-.05,w,.06,t.standard(t.theme.railingColor,{roughness:.55,metalness:.25}));R&&x.add(R),D&&x.add(D),N&&x.add(N);let B=Fe(-y/2,p+y/2,0,Ra,y,M);B&&_.add(B)}else{let R=f.get(d.id)||[],D=-y/2,N=p+y/2,B=D;for(let P of R){let G=Math.max(B,Math.max(0,P.offset??0)),X=Math.min(p,G+(P.width??.9));if(X<=G+.02)continue;if(G>B+.004){let q=Fe(B,G,0,w,y,M);if(q&&x.add(q),v){let ct=Fe(B,G,0,Ra,y,M);ct&&_.add(ct)}}let z=P.sillHeight??0,at=Math.min(w,z+(P.height??2.1));if(z>.02){let q=Fe(G,X,0,Math.min(z,w),y,M);if(q&&x.add(q),v){let ct=Fe(G,X,0,Math.min(Ra,z),y,M);ct&&_.add(ct)}}if(at<w-.02){let q=Fe(G,X,at,w,y,M);q&&x.add(q)}g1(P,G,X,w,y,t,x,A),B=X}if(N>B+.004){let P=Fe(B,N,0,w,y,M);if(P&&x.add(P),v){let G=Fe(B,N,0,Ra,y,M);G&&_.add(G)}}}_.visible=!1,v&&d.outwardNormal&&o.push({nx:d.outwardNormal[0],nz:d.outwardNormal[1],H:w,tall:x,curb:_,near:null,up:1})}function u(d){let g=d.up<=.001;d.curb.visible=g,d.tall.visible=!g;let b=Math.min(1,Ra/Math.max(.2,d.H)),p=d.up*d.up*(3-2*d.up);d.tall.scale.y=b+(1-b)*p}return{group:s,roomMeshes:r,setViewDirection(d,g,b=!1){for(let p of o){let m=p.nx*d+p.nz*g;p.near===null||b?(p.near=m>Y0,p.up=p.near?0:1,u(p)):p.near=m>Y0+(p.near?-Z0:Z0)}},setCutawayEnabled(d){for(let g of o)d||(g.near=!1,g.up=1,u(g))},update(d){let g=!1,b=!1;for(let p of o){let m=p.near?0:1;if(p.up===m)continue;let M=d/f1;p.up=m>p.up?Math.min(m,p.up+M):Math.max(m,p.up-M),u(p),p.up===m?b=!0:g=!0}return g?"moving":b?"stopped":null}}}var ge={ivory:"#f4ede0",linen:"#efe7d8",oat:"#d6c3aa",oak:"#c4a27d",walnut:"#7f5d47",cocoa:"#5e4434",ink:"#313337",steel:"#b7bcc2",ceramic:"#f7f5f1",brass:"#c59e62"};function Ht(i,t,e,n,s=.015){let r=Math.max(.008,i),o=Math.max(.008,t),a=Math.max(.008,e),l=Math.max(0,Math.min(s,Math.min(r,o,a)/2-.001)),c=l>.003?new ps(r,o,a,2,l):new me(r,o,a);return c.translate(0,o/2,0),new mt(c,n)}function Ge(i,t,e,n,s=24){let r=new ze(Math.max(.005,i),Math.max(.005,t),Math.max(.008,e),s);return r.translate(0,Math.max(.008,e)/2,0),new mt(r,n)}function wt(i,t=0,e=0,n=0){return i.position.set(t,e,n),i}function Se(...i){let t=new kt;for(let e of i.flat())e&&t.add(e);return t}function nr(i,t,e,n,s=.06,r=.018){let o=[];for(let a of[-1,1])for(let l of[-1,1])o.push(wt(Ge(r,r*.85,e,n,10),a*(i/2-s),0,l*(t/2-s)));return o}function eo(i,t,e,n,s,r){let o=[];for(let a=1;a<s;a++)o.push(wt(Ht(.007,t,.008,r,0),-i/2+i/s*a,e,n));return o}function x1(i,t,e){let n=e.contactShadowTexture();if(!n)return null;let s=new En(i*1.28,t*1.28),r=new Ce({map:n,transparent:!0,opacity:e.theme.id==="night"?.52:.34,depthWrite:!1}),o=new mt(s,r);return o.rotation.x=-Math.PI/2,o.position.y=.006,o.userData.isContactShadow=!0,o}function K0({width:i,depth:t,height:e},n,s){let r=s.standard(n.color||ge.linen,{roughness:.96}),o=s.standard(ge.cocoa,{roughness:.8}),a=Math.min(.22,i*.14),l=Math.min(.26,t*.3),c=Math.min(.42,e*.52),h=Se(wt(Ht(i-.16,.09,t-.16,o,.03),0,0,0),wt(Ht(i,c-.12,t,r,.08),0,.08,0),wt(Ht(i,e-.16,l,r,.09),0,.16,-t/2+l/2),wt(Ht(a,e*.68,t,r,.08),-i/2+a/2,.14,0),wt(Ht(a,e*.68,t,r,.08),i/2-a/2,.14,0)),f=Math.max(.4,i-a*2),u=i>2.2?3:i>1.35?2:1,d=f/u;for(let g=0;g<u;g++){let b=-f/2+d*(g+.5);h.add(wt(Ht(d-.015,.16,t-l-.04,r,.07),b,c-.14,l/2));let p=wt(Ht(d-.02,e-c+.04,.18,r,.075),b,c-.02,-t/2+l+.05);p.rotation.x=-.16,h.add(p)}if(n.subtype==="l_shaped"||n.subtype==="sectional"){let g=Math.min(.95,i*.36),b=Math.min(.85,t*.85);h.add(wt(Ht(g,.09,b,o,.03),i/2-g/2,0,t/2+b/2-.08),wt(Ht(g,c-.06,b,r,.08),i/2-g/2,.08,t/2+b/2-.08))}return h}function j0({width:i,depth:t,height:e},n,s,r=!1){let o=s.standard(ge.oak,{roughness:.78}),a=s.standard(ge.cocoa,{roughness:.82}),l=s.standard(ge.oat,{roughness:.92}),c=s.standard(ge.ivory,{roughness:.95}),h=s.standard(n.color||ge.oat,{roughness:.95}),f=s.standard("#fbf7f0",{roughness:.95}),u=Se(wt(Ht(i-.08,.12,t-.14,a,.02),0,0,0),wt(Ht(i+.08,.18,t+.04,o,.04),0,.1,0),wt(Ht(i+.1,e,.12,l,.05),0,0,-t/2+.04),wt(Ht(i,.22,t-.1,c,.08),0,.24,.04),wt(Ht(i+.04,.18,t*.64,h,.09),0,.34,t*.16)),d=r||i<1.35?1:2,g=d===1?Math.min(.62,i*.65):i*.42;for(let b=0;b<d;b++){let p=d===1?0:b===0?-i*.23:i*.23,m=wt(Ht(g,.16,.4,f,.07),p,.44,-t/2+.34);m.rotation.x=.16,u.add(m)}return u}function Ld({width:i,depth:t,height:e},n,s){let r=s.standard(n.color||ge.oak,{roughness:.78}),o=e*.53,a=wt(Ht(i*.92,e-o,.045,r,.02),0,o,-t/2+.04);return a.rotation.x=-.1,Se(...nr(i*.9,t*.9,o,r,.04,.015),wt(Ht(i*.95,.045,t*.92,r,.02),0,o-.02,0),a)}var Dd={sofa:(i,t,e)=>K0(i,t,e),armchair:(i,t,e)=>K0(i,t,e),coffee_table:({width:i,depth:t,height:e},n,s)=>{let r=s.standard(n.color||ge.oak,{roughness:.72}),o=s.standard(ge.walnut,{roughness:.76});if(n.subtype==="round"||Math.abs(i-t)<.12){let a=Math.min(i,t)/2;return Se(wt(Ge(a*.34,a*.42,e-.05,o,28),0,0,0),wt(Ge(a,a,.05,r,32),0,e-.05,0))}return Se(...nr(i,t,e-.045,o,.07,.018),wt(Ht(i,.045,t,r,.018),0,e-.045,0),wt(Ht(i-.14,.02,t-.14,o,.008),0,e*.35,0))},tv:({width:i,depth:t,height:e},n,s)=>{let r=s.standard(ge.ink,{roughness:.45}),o=s.standard("#1a1d24",{roughness:.22,emissive:s.theme.id==="night"?"#2c4166":null,emissiveIntensity:.25}),a=Se(wt(Ht(i,e,Math.max(.035,t),r,.01),0,.04,0),wt(Ht(i-.04,e-.04,.01,o,0),0,.06,Math.max(.035,t)/2+.002));return n.subtype!=="wall_mounted"&&a.add(wt(Ht(i*.36,.02,.22,r,.008),0,0,0),wt(Ht(.06,.06,.04,r,.008),0,.01,-.02)),a},tv_stand:({width:i,depth:t,height:e},n,s)=>{let r=s.standard(n.color||ge.oak,{roughness:.76}),o=s.standard(ge.ivory,{roughness:.72}),a=s.standard(ge.cocoa,{roughness:.78}),l=n.subtype==="floating"?.12:.1,c=Math.max(2,Math.round(i/.55));return Se(...n.subtype==="floating"?[]:nr(i,t,l,a,.08,.016),wt(Ht(i,e-l-.03,t,r,.015),0,l,0),wt(Ht(i+.02,.03,t+.02,o,.01),0,e-.03,0),...eo(i,e-l-.08,l+.02,t/2+.002,c,a))},sideboard:({width:i,depth:t,height:e},n,s)=>{let r=s.standard(n.color||ge.oak,{roughness:.76}),o=s.standard(ge.ivory,{roughness:.7}),a=s.standard(ge.cocoa,{roughness:.8}),l=Math.max(2,Math.round(i/.45));return Se(...nr(i,t,.14,a,.07,.016),wt(Ht(i,e-.18,t,r,.015),0,.14,0),wt(Ht(i+.02,.04,t+.02,o,.01),0,e-.04,0),...eo(i,e-.24,.17,t/2+.002,l,a))},rug:({width:i,depth:t,height:e},n,s)=>{let r=s.standard(n.color||"#dfd6c8",{roughness:.98});return n.subtype==="round"?Se(wt(Ge(Math.min(i,t)/2,Math.min(i,t)/2,Math.max(.012,e),r,36),0,0,0)):Se(wt(Ht(i,Math.max(.012,e),t,r,.006),0,0,0))},floor_lamp:({width:i,height:t},e,n)=>{let s=n.standard(ge.brass,{roughness:.45,metalness:.4}),r=n.standard(e.color||ge.ivory,{roughness:.88,emissive:n.theme.id==="night"?"#ffe0b3":null,emissiveIntensity:.35}),o=Math.min(.24,i/2);return Se(wt(Ge(o*.75,o*.85,.025,s,24),0,0,0),wt(Ge(.014,.016,t-.34,s,12),0,.02,0),wt(Ge(o*.72,o,.34,r,24),0,t-.34,0))},bookshelf:({width:i,depth:t,height:e},n,s)=>{let r=s.standard(n.color||ge.oak,{roughness:.78}),o=Se(wt(Ht(i,e,.025,r,.004),0,0,-t/2+.015),wt(Ht(.032,e,t,r,.006),-i/2+.016,0,0),wt(Ht(.032,e,t,r,.006),i/2-.016,0,0)),a=Math.max(3,Math.round(e/.38));for(let l=0;l<=a;l++)o.add(wt(Ht(i,.03,t,r,.005),0,(e-.03)*(l/a),0));return o},double_bed:(i,t,e)=>j0(i,t,e,!1),single_bed:(i,t,e)=>j0(i,t,e,!0),nightstand:({width:i,depth:t,height:e},n,s)=>{let r=s.standard(n.color||ge.oak,{roughness:.78}),o=s.standard(ge.cocoa,{roughness:.8});if(n.subtype==="round"){let a=Math.min(i,t)/2;return Se(wt(Ge(a*.78,a*.78,e-.04,o,24),0,0,0),wt(Ge(a,a,.04,r,24),0,e-.04,0))}return Se(...nr(i,t,.08,o,.05,.014),wt(Ht(i,e-.08,t,r,.015),0,.08,0),wt(Ht(i-.04,.007,.008,o,0),0,e*.55,t/2+.002))},wardrobe:({width:i,depth:t,height:e},n,s)=>{let r=s.standard(n.color||"#eee9e0",{roughness:.84}),o=s.standard("#c9c2b6",{roughness:.85}),a=Math.max(2,Math.round(i/.55));return Se(wt(Ht(i,e,t,r,.015),0,0,0),...eo(i,e-.06,.03,t/2+.002,a,o))},desk:({width:i,depth:t,height:e},n,s)=>{let r=s.standard(n.color||ge.oak,{roughness:.75}),o=s.standard(ge.ink,{roughness:.65});return Se(wt(Ht(i,.045,t,r,.014),0,e-.045,0),wt(Ht(.36,e-.045,t-.08,r,.012),-i/2+.22,0,0),wt(Ht(.04,e-.045,t-.1,o,.008),i/2-.08,0,0))},chair:(i,t,e)=>Ld(i,t,e),dining_chair:(i,t,e)=>Ld(i,t,e),dresser:({width:i,depth:t,height:e},n,s)=>{let r=s.standard(n.color||"#ede8df",{roughness:.82}),o=s.standard("#c6bfb3",{roughness:.85}),a=Se(...nr(i,t,.09,s.standard(ge.oak,{roughness:.78}),.06,.016),wt(Ht(i,e-.09,t,r,.015),0,.09,0));for(let l=1;l<3;l++)a.add(wt(Ht(i-.06,.008,.008,o,0),0,.09+(e-.09)/3*l,t/2+.002));return a},dining_table:({width:i,depth:t,height:e},n,s)=>{let r=s.standard(n.color||ge.oak,{roughness:.72}),o=s.standard(ge.walnut,{roughness:.76});if(n.subtype==="round"){let a=Math.min(i,t)/2;return Se(wt(Ge(a*.2,a*.32,e-.045,o,24),0,0,0),wt(Ge(a,a,.045,r,32),0,e-.045,0))}return Se(wt(Ht(i,.045,t,r,.018),0,e-.045,0),...nr(i,t,e-.045,o,.09,.024))},dining_set:({width:i,depth:t,height:e},n,s)=>{let r=Math.min(1,t*.56),o=Dd.dining_table({width:i,depth:r,height:Math.min(.76,e)},n,s),a=Se(o),l=n.subtype==="6_seat"||i>=1.75?6:4,c=Math.ceil(l/2);for(let h=0;h<l;h++){let f=h<c?1:-1,u=h<c?h:h-c,d=h<c?c:l-c,g=Ld({width:.44,depth:.44,height:.8},{color:ge.oak},s);g.position.set(-i/2+i/d*(u+.5),0,f*(r/2+.16)),g.rotation.y=f>0?Math.PI:0,a.add(g)}return a},kitchen_cabinet:({width:i,depth:t,height:e},n,s)=>{let r=s.standard(n.color||"#eae5dc",{roughness:.78}),o=s.standard("#f4f0e8",{roughness:.48}),a=s.standard(ge.cocoa,{roughness:.85}),l=s.standard("#c8c1b6",{roughness:.85}),c=Math.max(2,Math.round(i/.6)),h=Se(wt(Ht(i-.06,.1,t-.08,a,.005),0,0,-.02),wt(Ht(i,e-.14,t,r,.01),0,.1,0),wt(Ht(i+.02,.04,t+.03,o,.008),0,e-.04,.005),...eo(i,e-.18,.12,t/2+.002,c,l));return n.subtype==="with_upper"&&h.add(wt(Ht(i,.72,.34,r,.01),0,1.48,-t/2+.17),...eo(i,.68,1.5,-t/2+.342,c,l)),h},fridge:({width:i,depth:t,height:e},n,s)=>{let r=s.standard(n.color||"#dcdbd7",{roughness:.42,metalness:.25}),o=s.standard("#9a9ca0",{roughness:.5}),a=Se(wt(Ht(i,e,t,r,.024),0,0,0));return n.subtype==="double_door"||i>=.82?a.add(wt(Ht(.008,e-.06,.008,o,0),0,.03,t/2+.002)):a.add(wt(Ht(i-.04,.008,.008,o,0),0,e*.62,t/2+.002)),a},dishwasher:({width:i,depth:t,height:e},n,s)=>{let r=s.standard(n.color||"#e3e0da",{roughness:.48,metalness:.15}),o=s.standard("#a8a6a0",{roughness:.5});return Se(wt(Ht(i,e,t,r,.012),0,0,0),wt(Ht(i-.06,.08,.012,o,.004),0,e-.12,t/2+.002))},stove:({width:i,depth:t,height:e},n,s)=>{let r=s.standard("#eae5dc",{roughness:.78}),o=s.standard(ge.ink,{roughness:.3}),a=s.standard("#5e6168",{roughness:.4});return Se(wt(Ht(i,e-.03,t,r,.01),0,0,0),wt(Ht(i-.04,.028,t-.06,o,.006),0,e-.028,0),wt(Ge(.11,.11,.008,a,20),-i*.22,e,-.05),wt(Ge(.11,.11,.008,a,20),i*.22,e,.05))},sink:({width:i,depth:t,height:e},n,s)=>{let r=s.standard("#eae5dc",{roughness:.78}),o=s.standard(ge.steel,{roughness:.35,metalness:.45}),a=s.standard("#8b8e94",{roughness:.3,metalness:.6});return Se(wt(Ht(i,e-.03,t,r,.01),0,0,0),wt(Ht(i+.02,.03,t+.02,s.standard("#f4f0e8",{roughness:.5}),.006),0,e-.03,0),wt(Ht(i*.72,.02,t*.62,o,.006),0,e-.01,.03),wt(Ge(.015,.018,.24,a,12),0,e,-t*.32),wt(Ht(.028,.028,.16,a,.008),0,e+.22,-t*.24))},toilet:({width:i,depth:t,height:e},n,s)=>{let r=s.standard(n.color||ge.ceramic,{roughness:.35}),o=wt(Ge(i*.46,i*.34,e*.52,r,24),0,0,t*.14);o.scale.z=1.2;let a=wt(Ge(i*.48,i*.48,.03,r,24),0,e*.52,t*.14);return a.scale.z=1.2,Se(wt(Ht(i*.94,e,t*.28,r,.03),0,0,-t*.34),o,a)},vanity:({width:i,depth:t,height:e},n,s)=>{let r=s.standard(n.color||ge.oak,{roughness:.76}),o=s.standard(ge.ceramic,{roughness:.38}),a=s.standard(ge.brass,{roughness:.35,metalness:.5}),l=wt(Ge(Math.min(.38,i*.36),Math.min(.38,i*.36),.02,s.standard("#c6d5d6",{roughness:.15,metalness:.5}),28),0,e+.65,-t/2+.02);return l.rotation.x=Math.PI/2,Se(wt(Ht(i,e*.55,t,r,.014),0,e*.4,0),wt(Ht(i+.03,.04,t+.03,o,.01),0,e-.04,0),wt(Ge(.18,.14,.08,o,24),0,e,.02),wt(Ge(.014,.014,.2,a,12),0,e,-t*.32),l)},shower:({width:i,depth:t,height:e},n,s)=>{let r=s.standard("#e5e1d8",{roughness:.65}),o=s.glass(),a=s.frame(),l=s.standard(ge.brass,{roughness:.35,metalness:.55});return Se(wt(Ht(i,.055,t,r,.012),0,0,0),wt(Ht(.016,e-.06,t,o,0),-i/2+.01,.055,0),wt(Ht(i,e-.06,.016,o,0),0,.055,t/2-.01),wt(Ht(.024,.024,t,a,0),-i/2+.01,e-.01,0),wt(Ht(i,.024,.024,a,0),0,e-.01,t/2-.01),wt(Ge(.014,.014,e*.62,l,12),0,e*.35,-t/2+.08),wt(Ge(.12,.12,.025,l,20),0,e*.96,-t/2+.28))},bathtub:({width:i,depth:t,height:e},n,s)=>{let r=s.standard(n.color||ge.ceramic,{roughness:.32}),o=s.standard("#dce8ea",{roughness:.18});return Se(wt(Ht(i,e,t,r,.1),0,0,0),wt(Ht(i-.18,.02,t-.18,o,.04),0,e-.015,0))},washing_machine:({width:i,depth:t,height:e},n,s)=>{let r=s.standard(n.color||"#f1efea",{roughness:.55}),o=s.standard("#4a4e56",{roughness:.3,metalness:.25}),a=wt(Ge(Math.min(i,e)*.28,Math.min(i,e)*.28,.04,o,24),0,e*.48,t/2+.005);return a.rotation.x=Math.PI/2,Se(wt(Ht(i,e,t,r,.02),0,0,0),a)},dryer:(i,t,e)=>Dd.washing_machine(i,{...t,color:t.color||"#eae7e0"},e),air_conditioner:({width:i,depth:t,height:e},n,s)=>{let r=s.standard(n.color||"#f5f3ef",{roughness:.55}),o=s.standard("#62656c",{roughness:.6});return n.subtype==="floor_standing"?Se(wt(Ht(Math.min(.45,i),Math.max(1.65,e),Math.min(.42,t),r,.06),0,0,0),wt(Ht(Math.min(.32,i*.7),.36,.015,o,.01),0,1.15,Math.min(.42,t)/2+.003)):Se(wt(Ht(i,e,t,r,.04),0,0,0),wt(Ht(i-.1,.03,.012,o,.004),0,.05,t/2+.002))},robot_vacuum:({width:i,depth:t,height:e},n,s)=>{let r=s.standard(n.color||"#f0eee9",{roughness:.5}),o=s.standard(ge.ink,{roughness:.4});return Se(wt(Ht(i*.9,e,t*.42,r,.03),0,0,-t*.26),wt(Ge(i*.42,i*.42,.09,r,24),0,0,t*.14),wt(Ge(.05,.05,.02,o,16),0,.09,t*.14))},curtain:({width:i,depth:t,height:e},n,s)=>{let r=s.standard(ge.walnut,{roughness:.6}),o=s.standard(n.color||"#ebe3d5",{roughness:.95}),a=s.standard("#ddd3c2",{roughness:.95}),l=Se(wt(Ht(i+.24,.03,.035,r,.008),0,e-.03,0)),c=5;for(let h of[-1,1])for(let f=0;f<c;f++){let u=h*(i/2-f*.055);l.add(wt(Ge(.038,.046,e-.08,f%2?o:a,14),u,.04,f%2*.022))}return l},storage_cabinet:({width:i,depth:t,height:e},n,s)=>{let r=s.standard(n.color||"#ede8df",{roughness:.82}),o=s.standard("#c6bfb3",{roughness:.85}),a=Math.max(2,Math.round(i/.48));return Se(wt(Ht(i,e,t,r,.015),0,0,0),...eo(i,e-.08,.04,t/2+.002,a,o))},stairs:({width:i,depth:t,height:e},n,s)=>{let r=Math.max(4,Math.round(e/.18)),o=e/r,a=t/r,l=s.standard("#ded8ce",{roughness:.9}),c=s.standard(ge.oak,{roughness:.74}),h=new kt;for(let f=0;f<r;f++){let u=t/2-a*(f+.5);h.add(wt(Ht(i,o*(f+1)-.025,a,l,.002),0,0,u),wt(Ht(i+.02,.028,a+.02,c,.006),0,o*(f+1)-.028,u))}return h}};function _1(i,t){let e=vs(i.type)||i.type,n=Ks(e),s={width:i.dimensions?.width??n?.dimensions.width??.8,depth:i.dimensions?.depth??n?.dimensions.depth??.6,height:i.dimensions?.height??n?.dimensions.height??.75},r=Dd[e],o=r?r(s,i,t):Se(wt(Ht(s.width,s.height,s.depth,t.standard(i.color||ge.oat,{roughness:.88}),.02),0,0,0)),a=!!n?.flat;o.traverse(c=>{c.isMesh&&(c.castShadow=!a&&!c.material.transparent,c.receiveShadow=!0,c.userData={kind:"furniture",id:i.id,furnitureId:i.id,roomId:i.roomId,type:e})});let l=new kt;if(l.add(o),!a&&(i.elevation??0)<.08){let c=x1(s.width,s.depth,t);c&&l.add(c)}return l.position.set(i.position[0],i.elevation??0,i.position[1]),l.rotation.y=be.degToRad(i.rotation??0),l.userData={kind:"furniture",id:i.id,furnitureId:i.id,roomId:i.roomId,type:e,dimensions:s},l}function Q0(i,t){let e=new kt,n=new Map;for(let s of i||[]){if(!Array.isArray(s.position))continue;let r=_1(s,t);e.add(r),n.set(s.id,r)}return{group:e,byId:n}}function v1(i=3e3){let t=Math.max(2e3,Math.min(6500,i));return t<=2700?"#ffc984":t<=3500?"#ffdfad":t<=4500?"#fff1d9":"#e6f0ff"}function tm(i,t,e,{lowQuality:n=!1}={}){let s=(e.minX+e.maxX)/2,r=(e.minZ+e.maxZ)/2,o=Math.max(6,e.maxX-e.minX,e.maxZ-e.minZ),a=new Bs(t.skyColor,t.groundColor,t.skyIntensity);i.add(a);let l=new as(t.keyColor,t.keyIntensity);l.position.set(s+o*.65,o*1.15,r+o*.55),l.target.position.set(s,0,r),l.castShadow=!0;let c=n?1024:2048;l.shadow.mapSize.set(c,c),l.shadow.camera.left=-o*.85,l.shadow.camera.right=o*.85,l.shadow.camera.top=o*.85,l.shadow.camera.bottom=-o*.85,l.shadow.camera.near=.5,l.shadow.camera.far=o*4,l.shadow.bias=-6e-4,l.shadow.normalBias=.035,l.shadow.radius=n?2:4,i.add(l,l.target);let h=new as(t.fillColor,t.fillIntensity);return h.position.set(s-o*.7,o*.75,r-o*.5),i.add(h),{sky:a,key:l,fill:h,applyTheme(f){a.color.set(f.skyColor),a.groundColor.set(f.groundColor),a.intensity=f.skyIntensity,l.color.set(f.keyColor),l.intensity=f.keyIntensity,h.color.set(f.fillColor),h.intensity=f.fillIntensity},followAzimuth(f,u=0){let d=o*.85;l.position.set(s+Math.sin(f+.55)*d,u+Math.max(9,o*1.05),r+Math.cos(f+.55)*d),l.target.position.set(s,u,r),l.target.updateMatrixWorld()}}}var yh=class{constructor(t,e){this.anchor=t,this.group=new kt;let n=t.elevation??Math.max(1.85,e-.12);this.group.position.set(t.position[0],n,t.position[1]),this.group.rotation.y=be.degToRad(t.rotation??0),this.bulbMat=new de({color:"#f5efe2",emissive:"#ffe0a6",emissiveIntensity:0,roughness:.4});let s=t.subtype||"ceiling";if(s==="pendant"){let r=Math.max(.15,e-n),o=new mt(new ze(.008,.008,r,8),new de({color:"#6b655d",roughness:.7}));o.position.y=r/2;let a=new mt(new De(.18,20,14),this.bulbMat);a.scale.set(1.15,.78,1.15),this.group.add(o,a)}else if(s==="strip"){let r=t.length??1.2,o=new mt(new me(r,.025,.03),this.bulbMat);this.group.add(o)}else{let r=new mt(new ze(.17,.17,.035,24),this.bulbMat);this.group.add(r)}this.hit=new mt(new De(.32,10,8),new Ce({visible:!1})),this.hit.userData={kind:"light",id:t.id,roomId:t.roomId,name:t.name},this.group.add(this.hit),this.pointLight=new Bn("#ffe2b0",0,5.5,1.6),this.pointLight.position.y=-.15,this.group.add(this.pointLight)}applyState(t={}){let e=!!t.on,n=Number.isFinite(t.brightness)?t.brightness:.8,s=t.color||v1(t.temp||3e3);this.bulbMat.emissive.set(s),this.bulbMat.emissiveIntensity=e?.55+n*1.15:0,this.pointLight.color.set(s),this.pointLight.intensity=e?.4+n*2.1:0}};var no=be.degToRad,Ca=be.clamp;function Nd(i){let t=new Set,e=new Set;i.traverse(n=>{if(n.geometry&&t.add(n.geometry),n.material){let s=Array.isArray(n.material)?n.material:[n.material];for(let r of s)e.add(r)}});for(let n of t)n.dispose?.();for(let n of e)n.dispose?.()}function em(i,t,e={}){let{theme:n,lowQuality:s=!1,viewMode:r="isometric",preserveDrawingBuffer:o=!1,editable:a=!1,onPick:l=()=>{},onMoveFurniture:c=()=>{},onLightToggle:h=()=>{},onFloorChange:f=()=>{}}=e,u=new $r({canvas:i,antialias:!s,alpha:!1,powerPreference:s?"low-power":"high-performance",preserveDrawingBuffer:o}),d=s,g=!!a;u.setPixelRatio(d?1:Math.min(window.devicePixelRatio||1,2)),u.toneMapping=Fi,u.shadowMap.enabled=!0,u.shadowMap.type=ql,u.shadowMap.autoUpdate=!1;let b=new Is,p=new Ze(26,1,.2,200),m=er(t),M=n||m.theme||"natural",y=r||m.camera?.mode||"isometric",v=m.floors[0]?.id,w=null,E=null,x=null,_=null,A=new kt;b.add(A);let R=new Map,D=new Map,N=new Map,B=null,P={az:m.camera?.azimuth??32,el:y==="top"?88.5:m.camera?.elevation??48,dist:24,zoom:m.camera?.zoom??1,target:new I,pan:new I,goal:{az:32,el:48,dist:24,target:new I}},G=Math.max(1,i.clientWidth||800),X=Math.max(1,i.clientHeight||500),z=!0,at=0,q=0,ct=3,ht=!0,Dt=!1;function zt(){return m.floors.find(k=>k.id===v)||m.floors[0]}function se({keepCamera:k=!1}={}){Nd(A),A.clear(),x?.dispose(),_&&(b.remove(_.sky,_.key,_.key.target,_.fill),_=null);let Z=ys[M]||ys.natural;b.background=new It(Z.background),u.toneMappingExposure=Z.exposure,x=new vh(M,m.materials),_=tm(b,Z,m.bounds,{lowQuality:d}),R=new Map,D=new Map;for(let W=0;W<m.floors.length;W++){let J=m.floors[W],xt=new kt;xt.position.y=J.elevation;let Lt=J0(J,x,{isGroundFloor:W===0,interiorCutHeight:J.interiorWallHeight??null}),O=Q0(J.furniture,x);xt.add(Lt.group,O.group);let St=[];for(let st of J.deviceAnchors||[]){if(st.kind!=="light")continue;let bt=new yh(st,J.height),Ct=N.get(st.id);Ct&&bt.applyState(Ct),xt.add(bt.group),D.set(st.id,bt),St.push(bt)}A.add(xt),R.set(J.id,{floor:J,group:xt,arch:Lt,furn:O,floorLights:St})}R.has(v)||(v=m.floors[0]?.id),B=new kt,B.visible=!1,A.add(B),le(),ce(),k||(P.az=m.camera?.azimuth??32,P.el=y==="top"?88.5:m.camera?.elevation??48,P.zoom=m.camera?.zoom??1,P.pan.set(0,0,0),P.goal.az=P.az,P.goal.el=P.el),j(),te(1,!0),ht=!0,lt(3)}function ce(){let k=zt();if(k){for(let[Z,W]of R){W.group.visible=W.floor.elevation<=k.elevation+.001;for(let J of W.floorLights)J.group.visible=Z===k.id;W.arch.setCutawayEnabled(y!=="top")}ht=!0}}function le(){if(!B||(Nd(B),B.clear(),B.visible=!1,!E))return;let k=R.get(v);if(!k)return;let Z=ys[M]||ys.natural,W=new qn({color:Z.selectionColor});if(E.kind==="furniture"){let J=k.furn.byId.get(E.id);if(!J)return;let xt=J.userData.dimensions||{width:.8,depth:.8,height:.7},Lt=.08,O=new Lo(new me(xt.width+Lt,.04,xt.depth+Lt)),St=new si(O,W);St.position.set(J.position.x,k.floor.elevation+.03,J.position.z),St.rotation.y=J.rotation.y,B.add(St),B.visible=!0}else if(E.kind==="room"){let J=k.floor.rooms.find(O=>O.id===E.id);if(!J||J.polygon.length<3)return;let xt=J.polygon.map(([O,St])=>new I(O,k.floor.elevation+.03,St));xt.push(xt[0].clone());let Lt=new pe().setFromPoints(xt);B.add(new Nr(Lt,W)),B.visible=!0}}let nt=new I,dt=new I,Nt=new I,Vt=new I;function Ot(k,Z){let W=no(k),J=no(Z);nt.set(-Math.sin(W)*Math.cos(J),-Math.sin(J),-Math.cos(W)*Math.cos(J)),dt.set(Math.cos(W),0,-Math.sin(W)),Nt.crossVectors(dt,nt)}function j(){let k=zt();if(!k)return;let Z=k.elevation,W=k.height,J=k.bounds,xt=.76;if(w){let Ct=k.rooms.find(_t=>_t.id===w);Ct&&(J=Ct.bounds,xt=.78)}let Lt=new ke(new I(J.minX-.35,Z-.15,J.minZ-.35),new I(J.maxX+.35,Z+W*.9,J.maxZ+.35)),O=Lt.getCenter(new I);Ot(P.goal.az,P.goal.el);let St=Math.tan(no(p.fov/2))*xt,st=St*Math.max(.4,p.aspect),bt=2;for(let Ct=0;Ct<8;Ct++){Vt.set(Ct&1?Lt.max.x:Lt.min.x,Ct&2?Lt.max.y:Lt.min.y,Ct&4?Lt.max.z:Lt.min.z).sub(O);let _t=Vt.dot(nt);bt=Math.max(bt,Math.abs(Vt.dot(dt))/st-_t,Math.abs(Vt.dot(Nt))/St-_t)}P.goal.dist=bt*P.zoom,P.goal.target.copy(O).add(P.pan)}function te(k,Z=!1){let W=Z?1:1-Math.exp(-k*8),J=P.goal,xt=Math.abs(J.az-P.az)+Math.abs(J.el-P.el)+Math.abs(J.dist-P.dist)*2+P.target.distanceTo(J.target)*4;P.az+=(J.az-P.az)*W,P.el+=(J.el-P.el)*W,P.dist+=(J.dist-P.dist)*W,P.target.lerp(J.target,W),Ot(P.az,P.el),p.position.copy(P.target).addScaledVector(nt,-P.dist),p.up.set(0,1,0),p.lookAt(P.target);let Lt=no(P.az);if(y!=="top")for(let{arch:St}of R.values())St.setViewDirection(Math.sin(Lt),Math.cos(Lt),Z);let O=zt();return _?.followAzimuth(Lt,O?.elevation||0),xt>.002}function lt(k=2){Dt||(ct=Math.max(ct,k),z&&!at&&(q=performance.now(),at=requestAnimationFrame(vt)))}function gt(){Dt||(ht&&(u.shadowMap.needsUpdate=!0,ht=!1),u.render(b,p))}function vt(k){if(at=0,Dt||!z)return;let Z=Math.min(.05,Math.max(.001,(k-q)/1e3));q=k;let W=te(Z,!1);for(let{arch:J}of R.values()){let xt=J.update(Z);xt&&(W=!0),xt==="stopped"&&(ht=!0)}(W||ct>0||ht)&&(gt(),ct=Math.max(0,ct-1)),z&&(W||ct>0)&&(at=requestAnimationFrame(vt))}function Mt(){if(Dt)return;let k=i.getBoundingClientRect(),Z=Math.max(1,Math.round(k.width||i.width||800)),W=Math.max(1,Math.round(k.height||i.height||500));G=Z,X=W,u.setPixelRatio(d?1:Math.min(window.devicePixelRatio||1,2)),u.setSize(Z,W,!1),p.aspect=Z/W,p.updateProjectionMatrix(),j(),te(1,!0),gt()}let Pt=new zs,Xt=new yt,Ut=new Nn(new I(0,1,0),0),$t=new I,Gt=null,U=null,he=new Map,Qt=null;function L(k){let Z=i.getBoundingClientRect();Xt.set((k.clientX-Z.left)/Z.width*2-1,-((k.clientY-Z.top)/Z.height)*2+1),Pt.setFromCamera(Xt,p)}function T(k){L(k);let Z=R.get(v);if(!Z)return null;let W=[...Z.floorLights.map(xt=>xt.hit),...Z.furn.group.children,...Z.arch.roomMeshes],J=Pt.intersectObjects(W,!0);for(let xt of J)if(!xt.object.userData?.isContactShadow&&xt.object.userData?.kind)return xt.object.userData;return null}let V=k=>{if(i.setPointerCapture?.(k.pointerId),he.set(k.pointerId,{x:k.clientX,y:k.clientY}),he.size===2){let[W,J]=[...he.values()];Qt={dist:Math.hypot(J.x-W.x,J.y-W.y)||1,zoom:P.zoom},Gt=null,U=null;return}if(g&&E?.kind==="furniture"&&k.button===0&&!k.shiftKey){let W=T(k);if(W?.kind==="furniture"&&W.id===E.id){let J=zt();if(Ut.constant=-(J?.elevation||0),L(k),Pt.ray.intersectPlane(Ut,$t)){let Lt=R.get(v)?.furn.byId.get(E.id);if(Lt){U={id:E.id,node:Lt,offsetX:Lt.position.x-$t.x,offsetZ:Lt.position.z-$t.z,moved:!1},i.style.cursor="move";return}}}}let Z=k.button===1||k.button===2||k.shiftKey;Gt={x:k.clientX,y:k.clientY,az:P.goal.az,el:P.goal.el,panX:P.pan.x,panZ:P.pan.z,isPan:Z,moved:!1}},Y=k=>{if(he.has(k.pointerId)&&he.set(k.pointerId,{x:k.clientX,y:k.clientY}),Qt&&he.size>=2){let[J,xt]=[...he.values()],Lt=Math.hypot(xt.x-J.x,xt.y-J.y)||1;P.zoom=Ca(Qt.zoom*(Qt.dist/Lt),.35,2.2),j(),lt();return}if(U){if(L(k),Pt.ray.intersectPlane(Ut,$t)){let J=Math.round(($t.x+U.offsetX)*20)/20,xt=Math.round(($t.z+U.offsetZ)*20)/20;U.node.position.x=J,U.node.position.z=xt,U.moved=!0,le(),ht=!0,lt()}return}if(!Gt)return;let Z=k.clientX-Gt.x,W=k.clientY-Gt.y;if(!Gt.moved&&Math.hypot(Z,W)>4&&(Gt.moved=!0,i.style.cursor="grabbing"),!!Gt.moved){if(Gt.isPan||y==="top"){let J=P.dist*Math.tan(no(p.fov/2))*2/Math.max(1,X),xt=no(P.az);P.pan.x=Gt.panX-(Math.cos(xt)*Z+Math.sin(xt)*W)*J,P.pan.z=Gt.panZ-(-Math.sin(xt)*Z+Math.cos(xt)*W)*J}else P.goal.az=Gt.az-Z*.38,P.goal.el=Ca(Gt.el+W*.3,10,88.5);j(),lt()}},it=k=>{if(he.delete(k.pointerId),he.size<2&&(Qt=null),U){let J=U;U=null,i.style.cursor="grab",J.moved&&c({id:J.id,position:[Math.round(J.node.position.x*100)/100,Math.round(J.node.position.z*100)/100]});return}if(!Gt)return;let Z=Gt.moved;if(Gt=null,i.style.cursor="grab",Z)return;let W=T(k);if(W?.kind==="light"){h(W.id);return}W?.kind==="furniture"||W?.kind==="room"?E={kind:W.kind,id:W.id}:E=null,le(),l(W),lt()},Et=k=>{k.preventDefault(),P.zoom=Ca(P.zoom*Math.exp(k.deltaY*.0012),.35,2.2),j(),lt()},At=k=>k.preventDefault(),ut=()=>{z=!document.hidden,z&&lt(2)};i.style.cursor="grab",i.addEventListener("pointerdown",V),i.addEventListener("pointermove",Y),i.addEventListener("pointerup",it),i.addEventListener("pointercancel",it),i.addEventListener("wheel",Et,{passive:!1}),i.addEventListener("contextmenu",At),typeof document<"u"&&document.addEventListener("visibilitychange",ut);let ft=null,tt=null;return typeof ResizeObserver<"u"&&(ft=new ResizeObserver(()=>Mt()),ft.observe(i)),typeof IntersectionObserver<"u"&&(tt=new IntersectionObserver(([k])=>{z=k.isIntersecting&&!document.hidden,z&&lt(2)}),tt.observe(i)),se({keepCamera:!1}),Mt(),{get plan(){return m},get theme(){return M},get viewMode(){return y},get floorId(){return v},get selected(){return E},setPlan(k,{keepCamera:Z=!0}={}){m=er(k),se({keepCamera:Z}),Mt()},setTheme(k){!ys[k]||k===M||(M=k,se({keepCamera:!0}))},setLowQuality(k){d=!!k,u.setPixelRatio(d?1:Math.min(window.devicePixelRatio||1,2)),se({keepCamera:!0})},setViewMode(k,{instant:Z=!1}={}){y=k==="top"?"top":"isometric",P.pan.set(0,0,0),y==="top"?(P.goal.az=0,P.goal.el=89,P.zoom=1.08):(P.goal.az=m.camera?.azimuth??32,P.goal.el=m.camera?.elevation??48,P.zoom=m.camera?.zoom??1),ce(),Mt(),Z?(te(1,!0),gt()):lt(4)},setFloor(k){!R.has(k)||k===v||(v=k,w=null,E=null,ce(),le(),j(),f(k),lt(4))},focusRoom(k){w=k||null,P.pan.set(0,0,0),j(),lt(4)},setSelected(k){E=k,le(),lt(2)},setEditable(k){g=!!k,!g&&E?.kind==="furniture"&&(E=null,le(),lt(2))},setLightState(k,Z){N.set(k,Z);let W=D.get(k);W&&(W.applyState(Z),lt(2))},resetView(){w=null,P.pan.set(0,0,0),P.zoom=m.camera?.zoom??1,P.goal.az=y==="top"?0:m.camera?.azimuth??32,P.goal.el=y==="top"?89:m.camera?.elevation??48,j(),lt(4)},setCamera({azimuth:k,elevation:Z,zoom:W}={},J=!0){Number.isFinite(k)&&(P.goal.az=k),Number.isFinite(Z)&&(P.goal.el=Ca(Z,8,89.2)),Number.isFinite(W)&&(P.zoom=Ca(W,.35,2.2)),j(),J?(te(1,!0),gt()):lt(4)},renderSnapshot(k="image/png"){return te(1,!0),ht=!0,gt(),i.toDataURL(k)},resize:Mt,dispose(){Dt||(Dt=!0,z=!1,at&&cancelAnimationFrame(at),ft?.disconnect(),tt?.disconnect(),i.removeEventListener("pointerdown",V),i.removeEventListener("pointermove",Y),i.removeEventListener("pointerup",it),i.removeEventListener("pointercancel",it),i.removeEventListener("wheel",Et),i.removeEventListener("contextmenu",At),typeof document<"u"&&document.removeEventListener("visibilitychange",ut),Nd(A),x?.dispose(),u.dispose())}}}var Ia={version:1,name:"Studio",wallHeight:2.7,interiorWallHeight:1.25,camera:{azimuth:30,elevation:50},outdoorTemp:31,rooms:[{id:"main",name:"Studio",rect:[0,0,6.2,4.8],floor:"walnut"},{id:"bath",name:"Bathroom",rect:[6.2,0,2.2,2.6],floor:"tile"},{id:"hall",name:"Hall",rect:[6.2,2.6,2.2,2.2],floor:"stone"}],openings:[{type:"door",from:[6.2,3.2],to:[6.2,4.1]},{type:"door",from:[6.9,2.6],to:[7.7,2.6]},{type:"window",from:[0,1.2],to:[0,3.6]},{type:"window",from:[2.6,0],to:[4.2,0]}],furniture:[{type:"rug",pos:[2.2,3.2],size:[2.6,1.9],color:"#5b4a6e"},{type:"bed",pos:[1.2,1.25],width:1.6,color:"#b98a7a"},{type:"nightstand",pos:[2.45,.4]},{type:"sofa",pos:[2.2,4.25],rot:180,width:2.1,color:"#6f8f86"},{type:"coffeeTable",pos:[2.2,3.1]},{type:"desk",pos:[4.9,.5],width:1.4},{type:"bookshelf",pos:[.28,4.2],rot:90,width:.9,height:1.9},{type:"kitchen",pos:[4.6,4.38],rot:180,width:2.4,upper:!1},{type:"plant",pos:[5.75,2.4],height:1.3},{type:"vanity",pos:[7.3,.38],width:.9},{type:"toilet",pos:[6.6,1.7],rot:90},{type:"sideboard",pos:[8.1,3.7],rot:-90,width:1.1}],lights:[{id:"main.ceiling",name:"Ceiling",room:"main",type:"pendant",pos:[3.1,2.6],y:2,capabilities:["brightness","temp"]},{id:"main.bed",name:"Bedside",room:"main",type:"table",pos:[2.45,.4],y:.5},{id:"main.desk",name:"Desk lamp",room:"main",type:"table",pos:[5.4,.35],y:.76},{id:"main.shelf",name:"Shelf glow",room:"main",type:"strip",pos:[.14,4.2],y:1.95,rot:90,length:.9,capabilities:["brightness","color"],color:"#ff5fc4"},{id:"bath.ceiling",name:"Ceiling",room:"bath",type:"ceiling",pos:[7.3,1.4],capabilities:["brightness"]},{id:"hall.ceiling",name:"Ceiling",room:"hall",type:"spots",pos:[7.3,3.7],rot:90},{id:"main.tree",name:"Christmas tree",room:"main",type:"floor",pos:[5.75,1.6],seasonal:!0,tree:{style:"slim",height:1.6,color:"frosted",ornaments:"silver",topper:"snowflake",lights:"icy",effect:"twinkle"}}],acs:[{id:"main.ac",name:"Studio AC",room:"main",wall:"north",pos:[1.2,0],y:2.3}],cameras:[{id:"main.camera",name:"Studio camera",room:"main",wall:"north",pos:[5.85,0],aim:-38,tilt:30}],tvs:[{id:"main.screen",name:"TV",room:"main",pos:[6.1,3.1],rot:-90,width:1.1,wall:!0}],vacuums:[{id:"hall.vacuum",name:"Robot vacuum",room:"hall",pos:[7.9,4.7]}],scenes:[{id:"bright",name:"Bright",icon:"sun",lights:{"*":{on:!0,brightness:1,temp:4200}}},{id:"work",name:"Work",icon:"table",lights:{"*":{on:!1},"main.desk":{on:!0},"main.ceiling":{on:!0,brightness:.6,temp:4500}}},{id:"chill",name:"Chill",icon:"sofa",lights:{"*":{on:!1},"main.shelf":{on:!0,brightness:.8,color:"#ff5fc4"},"main.bed":{on:!0}}},{id:"off",name:"All off",icon:"moon",lights:{"*":{on:!1}},acs:{"*":{on:!1}},tvs:{"*":{on:!1}}}]};function nm(i){return!!(i&&typeof i=="object"&&i.schemaVersion==="1.0"&&Array.isArray(i.floors))}var im=/^[a-zA-Z0-9][a-zA-Z0-9_.-]{0,63}$/,b1=/^#[0-9a-fA-F]{6}$/;function sm(i,t,e,n,s,r=null){return{severity:i,code:t,path:e,...r?{objectId:r}:{},message:n,suggestion:s}}function ir(i){return Array.isArray(i)&&i.length===2&&Number.isFinite(i[0])&&Number.isFinite(i[1])&&Math.abs(i[0])<=Oe.maxCoordinateAbs&&Math.abs(i[1])<=Oe.maxCoordinateAbs}function rm(i){let t=[],e=(u,d,g,b,p)=>t.push(sm("error",u,d,g,b,p)),n=(u,d,g,b,p)=>t.push(sm("warning",u,d,g,b,p));if(!i||typeof i!="object"||Array.isArray(i))return e("INVALID_ROOT","$","Floor plan must be a JSON object.",'Provide a valid JSON object matching schemaVersion "1.0".'),bh(t,null);if(i.schemaVersion!=="1.0"&&e("INVALID_SCHEMA_VERSION","$.schemaVersion",`Expected schemaVersion "${"1.0"}", got ${JSON.stringify(i.schemaVersion)}.`,`Set "schemaVersion": "${"1.0"}".`),(typeof i.id!="string"||!im.test(i.id))&&e("INVALID_ID","$.id",`Invalid home id "${i.id}".`,"Use 1\u201364 alphanumeric, underscore, dot, or hyphen characters starting with a letter or digit."),i.units!=="m"&&e("INVALID_UNITS","$.units",`Units must be "m" (meters), got ${JSON.stringify(i.units)}.`,'Convert all dimensions and coordinates to meters and set "units": "m".'),i.theme!=null&&!gd.includes(i.theme)&&e("INVALID_THEME","$.theme",`Unknown theme "${i.theme}".`,`Use one of: ${gd.join(", ")}.`),!Array.isArray(i.floors)||i.floors.length===0)return e("MISSING_FLOORS","$.floors",'Plan must include at least one floor in "floors".',"Add at least one floor with id, name, height, and rooms."),bh(t,null);i.floors.length>Oe.maxFloors&&e("LIMIT_EXCEEDED","$.floors",`Too many floors (${i.floors.length} > ${Oe.maxFloors}).`,`Keep floor count <= ${Oe.maxFloors}.`);let s=new Map,r=(u,d,g)=>typeof u!="string"||!im.test(u)?(e("INVALID_ID",d,`${g} has invalid id ${JSON.stringify(u)}.`,"Provide a valid unique ID matching ^[a-zA-Z0-9][a-zA-Z0-9_.-]{0,63}$."),!1):s.has(u)?(e("DUPLICATE_ID",d,`Duplicate id "${u}" (already used at ${s.get(u)}).`,"Rename one of the objects so every ID is unique across the plan.",u),!1):(s.set(u,d),!0),o=0,a=0,l=0,c=0,h=0;for(let u=0;u<i.floors.length;u++){let d=i.floors[u],g=`$.floors[${u}]`;if(!d||typeof d!="object"){e("INVALID_FLOOR",g,"Floor entry must be an object.","Provide an object with id, name, height, and rooms.");continue}r(d.id,`${g}.id`,"Floor"),(typeof d.name!="string"||!d.name.trim())&&e("MISSING_NAME",`${g}.name`,`Floor "${d.id}" is missing a name.`,'Set a human-readable floor name (e.g. "\u4E00\u5C42" or "Ground Floor").',d.id),(!Number.isFinite(d.height)||d.height<Oe.minWallHeight||d.height>Oe.maxWallHeight)&&e("INVALID_FLOOR_HEIGHT",`${g}.height`,`Floor "${d.id}" height (${d.height}m) is outside valid range [${Oe.minWallHeight}, ${Oe.maxWallHeight}]m.`,"Set a realistic ceiling height in meters (typically 2.6\u20133.2m).",d.id);let b=Array.isArray(d.rooms)?d.rooms:[],p=Array.isArray(d.walls)?d.walls:[],m=Array.isArray(d.openings)?d.openings:[],M=Array.isArray(d.furniture)?d.furniture:[],y=Array.isArray(d.deviceAnchors)?d.deviceAnchors:[];o+=b.length,a+=p.length,l+=m.length,c+=M.length,h+=y.length,b.length===0&&n("EMPTY_FLOOR",`${g}.rooms`,`Floor "${d.id}" has no rooms yet.`,"Add at least one room polygon to this floor.",d.id);let v=new Set,w=[];for(let E=0;E<b.length;E++){let x=b[E],_=`${g}.rooms[${E}]`;if(!x||typeof x!="object"){e("INVALID_ROOM",_,"Room entry must be an object.","Provide a room with id, name, and polygon.");continue}if(r(x.id,`${_}.id`,"Room")&&v.add(x.id),(typeof x.name!="string"||!x.name.trim())&&e("MISSING_NAME",`${_}.name`,`Room "${x.id}" is missing a name.`,'Set a room name (e.g. "\u5BA2\u5385" or "Living Room").',x.id),x.type!=null&&!xd.includes(x.type)&&n("UNKNOWN_ROOM_TYPE",`${_}.type`,`Room "${x.id}" has unrecognized type "${x.type}".`,`Use one of: ${xd.join(", ")}.`,x.id),!Array.isArray(x.polygon)||x.polygon.length<3){e("INVALID_POLYGON",`${_}.polygon`,`Room "${x.id}" must have a polygon with at least 3 [x, z] points.`,"Provide polygon: [[x1,z1],[x2,z2],[x3,z3],...].",x.id);continue}if(x.polygon.length>Oe.maxPolygonVertices){e("LIMIT_EXCEEDED",`${_}.polygon`,`Room "${x.id}" polygon has ${x.polygon.length} vertices (max ${Oe.maxPolygonVertices}).`,"Simplify the room polygon.",x.id);continue}let A=x.polygon.findIndex(N=>!ir(N));if(A!==-1){e("INVALID_COORDINATE",`${_}.polygon[${A}]`,`Room "${x.id}" has invalid or out-of-range coordinate at vertex ${A}.`,`Use finite [x, z] meters within \xB1${Oe.maxCoordinateAbs}m.`,x.id);continue}let R=Td(x.polygon);if(R.length<3){e("DEGENERATE_POLYGON",`${_}.polygon`,`Room "${x.id}" has fewer than 3 distinct vertices.`,"Remove duplicate points and specify a valid closed polygon.",x.id);continue}if(R.length<x.polygon.length&&n("DUPLICATE_VERTICES",`${_}.polygon`,`Room "${x.id}" contains consecutive duplicate vertices.`,"Run repair_plan or remove repeated vertices.",x.id),H0(R)){e("SELF_INTERSECTING_POLYGON",`${_}.polygon`,`Room "${x.id}" polygon is self-intersecting.`,"Order vertices cleanly around the room perimeter without crossing edges.",x.id);continue}let D=_h(R);if(D<.25){e("DEGENERATE_AREA",`${_}.polygon`,`Room "${x.id}" area is too small (${Kt(D,3)} m\xB2).`,"Verify coordinates are in meters (not millimeters or centimeters) and check polygon vertices.",x.id);continue}D>400&&n("UNUSUAL_ROOM_SIZE",`${_}.polygon`,`Room "${x.id}" area is unusually large (${Kt(D,1)} m\xB2).`,"Double-check units are in meters rather than millimeters or centimeters.",x.id),w.push({room:x,poly:R,path:_})}for(let E=0;E<w.length;E++)for(let x=E+1;x<w.length;x++)G0(w[E].poly,w[x].poly,.02)&&e("OVERLAPPING_ROOMS",w[x].path,`Rooms "${w[E].room.id}" and "${w[x].room.id}" overlap in floor area.`,"Adjust room polygons so adjacent rooms share boundary edges without overlapping interiors.",w[x].room.id);for(let E=0;E<p.length;E++){let x=p[E],_=`${g}.walls[${E}]`;if(!x||typeof x!="object"){e("INVALID_WALL",_,"Wall entry must be an object.","Provide id, start, and end.");continue}if(r(x.id,`${_}.id`,"Wall"),!ir(x.start)||!ir(x.end)){e("INVALID_COORDINATE",_,`Wall "${x.id}" requires valid [x, z] start and end points.`,"Provide numeric [x, z] coordinates in meters.",x.id);continue}let A=wi(x.start,x.end);A<.05&&e("DEGENERATE_WALL",_,`Wall "${x.id}" is too short (${Kt(A,3)}m).`,"Remove zero-length wall or verify start/end coordinates.",x.id),x.thickness!=null&&(!Number.isFinite(x.thickness)||x.thickness<Oe.minWallThickness||x.thickness>Oe.maxWallThickness)&&e("INVALID_WALL_THICKNESS",`${_}.thickness`,`Wall "${x.id}" thickness ${x.thickness}m is outside [${Oe.minWallThickness}, ${Oe.maxWallThickness}]m.`,"Use typical thickness 0.10\u20130.24m.",x.id),x.kind!=null&&!_d.includes(x.kind)&&e("INVALID_WALL_KIND",`${_}.kind`,`Wall "${x.id}" has unknown kind "${x.kind}".`,`Use one of: ${_d.join(", ")}.`,x.id)}for(let E=0;E<m.length;E++){let x=m[E],_=`${g}.openings[${E}]`;if(!x||typeof x!="object"){e("INVALID_OPENING",_,"Opening entry must be an object.","Provide id, kind, and either (wallId, offset, width) or (from, to).");continue}r(x.id,`${_}.id`,"Opening"),vd.includes(x.kind)||e("INVALID_OPENING_KIND",`${_}.kind`,`Opening "${x.id}" has invalid kind "${x.kind}".`,`Use one of: ${vd.join(", ")}.`,x.id),x.kind==="door"&&x.subtype&&!yd.includes(x.subtype)&&n("UNKNOWN_SUBTYPE",`${_}.subtype`,`Door "${x.id}" has unknown subtype "${x.subtype}".`,`Use one of: ${yd.join(", ")}.`,x.id),x.kind==="window"&&x.subtype&&!bd.includes(x.subtype)&&n("UNKNOWN_SUBTYPE",`${_}.subtype`,`Window "${x.id}" has unknown subtype "${x.subtype}".`,`Use one of: ${bd.join(", ")}.`,x.id),x.kind==="opening"&&x.subtype&&!Md.includes(x.subtype)&&n("UNKNOWN_SUBTYPE",`${_}.subtype`,`Opening "${x.id}" has unknown subtype "${x.subtype}".`,`Use one of: ${Md.join(", ")}.`,x.id);let A=typeof x.wallId=="string"&&Number.isFinite(x.offset)&&Number.isFinite(x.width),R=ir(x.from)&&ir(x.to);!A&&!R&&e("OPENING_LOCATION_MISSING",_,`Opening "${x.id}" must specify either (wallId, offset, width) or (from, to).`,'Provide "from": [x1,z1] and "to": [x2,z2] along a wall, or wallId + offset + width.',x.id)}for(let E=0;E<M.length;E++){let x=M[E],_=`${g}.furniture[${E}]`;if(!x||typeof x!="object"){e("INVALID_FURNITURE",_,"Furniture entry must be an object.","Provide id, type, and position.");continue}if(r(x.id,`${_}.id`,"Furniture"),vs(x.type)||n("UNKNOWN_FURNITURE_TYPE",`${_}.type`,`Furniture "${x.id}" uses non-catalog type "${x.type}".`,"Call get_furniture_catalog to see supported parametric furniture types.",x.id),ir(x.position)||e("INVALID_COORDINATE",`${_}.position`,`Furniture "${x.id}" needs valid [x, z] position.`,"Provide [x, z] coordinates in meters inside its room.",x.id),x.roomId&&!v.has(x.roomId)&&e("UNKNOWN_ROOM_REF",`${_}.roomId`,`Furniture "${x.id}" references unknown room "${x.roomId}" on floor "${d.id}".`,`Use an existing room ID on floor "${d.id}" or omit roomId for automatic detection.`,x.id),x.color&&!b1.test(x.color)&&e("INVALID_COLOR",`${_}.color`,`Furniture "${x.id}" color "${x.color}" must be a 6-digit hex color.`,'Use "#rrggbb" format (e.g. "#efe6d5").',x.id),x.dimensions)for(let A of["width","depth","height"]){let R=x.dimensions[A];R!=null&&(!Number.isFinite(R)||R<=0||R>20)&&e("INVALID_DIMENSIONS",`${_}.dimensions.${A}`,`Furniture "${x.id}" ${A} (${R}m) is invalid.`,"Specify positive dimensions in meters.",x.id)}}for(let E=0;E<y.length;E++){let x=y[E],_=`${g}.deviceAnchors[${E}]`;if(!x||typeof x!="object"){e("INVALID_ANCHOR",_,"Device anchor must be an object.","Provide id, name, kind, roomId, position.");continue}r(x.id,`${_}.id`,"DeviceAnchor"),wd.includes(x.kind)||e("INVALID_ANCHOR_KIND",`${_}.kind`,`DeviceAnchor "${x.id}" has invalid kind "${x.kind}".`,`Use one of: ${wd.join(", ")}.`,x.id),v.has(x.roomId)||e("UNKNOWN_ROOM_REF",`${_}.roomId`,`DeviceAnchor "${x.id}" references unknown room "${x.roomId}".`,"Set roomId to a valid room on this floor.",x.id),ir(x.position)||e("INVALID_COORDINATE",`${_}.position`,`DeviceAnchor "${x.id}" needs valid [x, z] position.`,"Provide [x, z] meters.",x.id)}}o>Oe.maxRooms&&e("LIMIT_EXCEEDED","$.floors",`Total rooms (${o}) exceeds limit ${Oe.maxRooms}.`,"Reduce room count."),a>Oe.maxWalls&&e("LIMIT_EXCEEDED","$.floors",`Total explicit walls (${a}) exceeds limit ${Oe.maxWalls}.`,"Reduce explicit wall count."),l>Oe.maxOpenings&&e("LIMIT_EXCEEDED","$.floors",`Total openings (${l}) exceeds limit ${Oe.maxOpenings}.`,"Reduce opening count."),c>Oe.maxFurniture&&e("LIMIT_EXCEEDED","$.floors",`Total furniture (${c}) exceeds limit ${Oe.maxFurniture}.`,"Reduce furniture count."),h>Oe.maxDeviceAnchors&&e("LIMIT_EXCEEDED","$.floors",`Total device anchors (${h}) exceeds limit ${Oe.maxDeviceAnchors}.`,"Reduce anchor count.");let f=null;try{f=er(i)}catch(u){return e("NORMALIZATION_FAILED","$",`Could not build geometric model: ${u.message}`,"Fix structural errors above first."),bh(t,null)}for(let u=0;u<f.floors.length;u++){let d=f.floors[u],g=`$.floors[${u}]`,b=new Map(d.walls.map(M=>[M.id,M])),p=new Map(d.rooms.map(M=>[M.id,M])),m=new Map;for(let M=0;M<d.openings.length;M++){let y=d.openings[M],v=`${g}.openings[${M}]`;if(!y.hostAttached||!y.wallId||!b.has(y.wallId)){e("OPENING_ORPHANED",v,`Opening "${y.id}" does not lie on any wall on floor "${d.id}".`,'Move opening "from"/"to" coordinates onto an existing room boundary or wall, or run repair_plan to snap it.',y.id);continue}let w=b.get(y.wallId);y.width<.3&&e("OPENING_TOO_NARROW",v,`Opening "${y.id}" width (${y.width}m) is smaller than 0.3m.`,"Increase width to realistic dimensions (doors ~0.8\u20131.8m, windows ~0.6\u20133.0m).",y.id),(y.offset<-.02||y.offset+y.width>w.length+.02)&&e("OPENING_OUT_OF_WALL",v,`Opening "${y.id}" ([${y.offset}, ${Kt(y.offset+y.width)}]m) extends past host wall "${w.id}" (length ${w.length}m).`,`Adjust offset and width so 0 <= offset and offset + width <= ${w.length}.`,y.id);let E=y.sillHeight+y.height;E>w.height+.05&&e("OPENING_EXCEEDS_WALL_HEIGHT",v,`Opening "${y.id}" top (${Kt(E)}m = sill ${y.sillHeight}m + height ${y.height}m) exceeds wall height (${w.height}m).`,`Reduce opening height or sillHeight so sillHeight + height <= ${w.height}m.`,y.id),m.has(w.id)||m.set(w.id,[]),m.get(w.id).push({o:y,oPath:v})}for(let[M,y]of m){y.sort((v,w)=>v.o.offset-w.o.offset);for(let v=0;v<y.length-1;v++){let w=y[v],E=y[v+1];w.o.offset+w.o.width>E.o.offset+.02&&e("OVERLAPPING_OPENINGS",E.oPath,`Openings "${w.o.id}" and "${E.o.id}" overlap on wall "${M}".`,"Separate their positions or adjust their widths so they do not intersect.",E.o.id)}}for(let M=0;M<d.furniture.length;M++){let y=d.furniture[M],v=`${g}.furniture[${M}]`,w=Ks(y.type),E=y.roomId?p.get(y.roomId):d.rooms.find(R=>kn(y.position,R.polygon,!0,.05));if(!E){e("FURNITURE_OUT_OF_BOUNDS",v,`Furniture "${y.id}" at [${y.position[0]}, ${y.position[1]}] is outside all rooms on floor "${d.id}".`,"Move the furniture inside its target room polygon or run repair_plan.",y.id);continue}let x=w?.mount==="wall"||w?.mount==="wall_or_surface"?.16:.08;if(!kn(y.position,E.polygon,!0,x)){e("FURNITURE_OUTSIDE_ASSIGNED_ROOM",v,`Furniture "${y.id}" center [${y.position[0]}, ${y.position[1]}] lies outside assigned room "${E.id}".`,`Move "${y.id}" inside room "${E.id}" or update its roomId.`,y.id);continue}let A=V0(y.position,y.dimensions.width,y.dimensions.depth,y.rotation).filter(R=>!kn(R,E.polygon,!0,.12)).length;A>0&&n("FURNITURE_PROTRUDES_WALL",v,`Furniture "${y.id}" (${y.dimensions.width}\xD7${y.dimensions.depth}m) extends slightly beyond room "${E.id}" boundary (${A}/4 corners).`,`Nudge "${y.id}" inward from the wall or reduce its dimensions.`,y.id)}for(let M=0;M<d.deviceAnchors.length;M++){let y=d.deviceAnchors[M],v=p.get(y.roomId);v&&!kn(y.position,v.polygon,!0,.15)&&n("ANCHOR_OUTSIDE_ROOM",`${g}.deviceAnchors[${M}]`,`DeviceAnchor "${y.id}" at [${y.position[0]}, ${y.position[1]}] is outside room "${v.id}".`,`Move anchor inside room "${v.id}" or update roomId.`,y.id)}}return bh(t,f)}function bh(i,t){let e=i.filter(s=>s.severity==="error"),n=i.filter(s=>s.severity==="warning");return{valid:e.length===0,errorCount:e.length,warningCount:n.length,errors:e,warnings:n,issues:i,stats:t?{floors:t.floors.length,rooms:t.floors.reduce((s,r)=>s+r.rooms.length,0),walls:t.floors.reduce((s,r)=>s+r.walls.length,0),sharedWalls:t.floors.reduce((s,r)=>s+r.walls.filter(o=>o.rooms.length>1).length,0),openings:t.floors.reduce((s,r)=>s+r.openings.length,0),furniture:t.floors.reduce((s,r)=>s+r.furniture.length,0),deviceAnchors:t.floors.reduce((s,r)=>s+r.deviceAnchors.length,0),totalAreaM2:t.totalArea}:null,normalized:t}}var M1={...Ia,camera:{azimuth:27,elevation:49},rooms:Ia.rooms.map(i=>i.id==="main"?{...i,floor:"oak"}:i),openings:Ia.openings.map(i=>i.type==="window"?{...i,sill:.38,head:2.43}:i),furniture:[{type:"bed",pos:[1.22,1.27],width:1.66},{type:"nightstand",pos:[2.45,.41]},{type:"desk",pos:[4.9,.5],width:1.68},{type:"rug",pos:[2.04,3.52],size:[2.8,1.92]},{type:"sofa",pos:[2.04,4.16],rot:180,width:2.35},{type:"coffeeTable",pos:[2.04,3.1],width:.86},{type:"bookshelf",pos:[.28,4.11],rot:90},{type:"kitchen",pos:[4.73,4.38],rot:180,width:2.49,upper:!1},{type:"vanity",pos:[6.95,.41],width:1.14,wallMirror:!1},{type:"shower",pos:[7.91,.7]},{type:"toilet",pos:[6.67,1.92],rot:90},{type:"sideboard",pos:[8.08,3.73],rot:-90,width:1.62}],lights:Ia.lights.filter(i=>!i.seasonal).map(i=>i.id==="main.shelf"?{...i,color:"#ffad70",intensity:.52}:{...i,capabilities:["brightness"]})};function S1(i){let t=rm(i);if(!t.valid)throw Error("Invalid v1 floor plan: "+t.errors.map(o=>o.message).join("; "));let e=t.normalized||er(i),n=e.floors.map(o=>({id:o.id,name:o.name,wallHeight:o.height,elevation:o.elevation,bounds:o.bounds})),s=e.floors.flatMap(o=>o.rooms.map(a=>({id:a.id,name:a.name,level:o.id,x:a.bounds.minX,z:a.bounds.minZ,w:a.bounds.width,d:a.bounds.depth,floor:a.floorMaterial}))),r=e.floors.flatMap(o=>(o.deviceAnchors||[]).filter(a=>a.kind==="light").map(a=>({id:a.id,name:a.name||a.id,room:a.roomId,type:a.subtype||"ceiling",pos:a.position,y:a.elevation,rot:a.rotation??0,level:o.id,outlet:!1,capabilities:a.capabilities?.length?[...a.capabilities]:["brightness"]})));return{name:e.name,levels:n,rooms:s,lights:r,furniture:e.floors.flatMap(o=>o.furniture),bounds:e.bounds,v1:e}}function Ud(i){let{plan:t=M1,bindings:e={}}=i;if(!t||typeof t!="object"||Array.isArray(t))throw Error("Expected a floor plan object");if(!e||typeof e!="object"||Array.isArray(e))throw Error("Expected a bindings map");let n=nm(t),s=n?S1(structuredClone(t)):r0(structuredClone({...t,acs:[],tvs:[],cameras:[],vacuums:[],scenes:[]}));for(let a of s.lights)!a.outlet&&!a.capabilities.includes("brightness")&&(a.capabilities=[...a.capabilities,"brightness"]);let r=new Map(Object.entries(e)),o=new Set(s.lights.map(a=>a.id));for(let[a,l]of r){if(!o.has(a))throw Error("Unknown lamp in bindings: "+a);if(typeof l!="string"||!/^(light|switch)\.[a-z0-9_]+$/.test(l))throw Error("Expected a light or switch entity for "+a)}return{model:s,links:r,demo:r.size===0,builtin:!i.plan,isV1:n}}function Mh(i){let t=i?.attributes??{},e=t.rgb_color,n=t.color_mode!=="color_temp"&&Array.isArray(e)&&e.length===3&&e.every(s=>Number.isInteger(s)&&s>=0&&s<=255)?"#"+e.map(s=>s.toString(16).padStart(2,"0")).join(""):null;return{available:i?.state==="on"||i?.state==="off",on:i?.state==="on",brightness:Number.isFinite(t.brightness)?Math.max(0,Math.min(1,t.brightness/255)):1,temp:Number.isFinite(t.color_temp_kelvin)?t.color_temp_kelvin:3e3,color:n,dimmable:Array.isArray(t.supported_color_modes)&&t.supported_color_modes.some(s=>["brightness","color_temp","hs","xy","rgb","rgbw","rgbww","white"].includes(s))}}async function om(i,t,e,n){let s=t.get(e),r=Mh(i?.states?.[s]);if(!s||!r.available||i.connected===!1||i.connection?.connected===!1)return;let o=s.split(".")[0];return n!==void 0?o!=="light"||!r.dimmable||!Number.isInteger(n)||n<1||n>100?void 0:i.callService("light","turn_on",{entity_id:s,brightness_pct:n}):i.callService(o,r.on?"turn_off":"turn_on",{entity_id:s})}function Fd({model:i,demo:t}){let e=new Set,n=Object.create(null);for(let s of i.lights)n[s.id]={...Mh(null),available:t,on:t&&["main.ceiling","main.shelf","main.bed","hall.ceiling"].includes(s.id),color:s.color??null,brightness:t?{"main.ceiling":.85,"main.bed":.48,"main.shelf":.65,"hall.ceiling":.72}[s.id]??.8:.8,dimmable:t};return{state:{lights:n,festive:!1},on(s){return e.add(s),()=>e.delete(s)},update(s,r){Object.assign(n[s],r);for(let o of e)o({type:"light",id:s})}}}var Pa="#f4ead6",w1="#d3b99a",ai="#b78960",io="#614231",Gn="#343430",so="#c59a5c",E1=be.degToRad,In=(...i)=>{let t=new kt;return i.length&&t.add(...i),t},hm=i=>typeof i=="string"?et(i):i,ie=(i,t,e,n,s,r,o,a=.012)=>rt(Rt(t,e,n,hm(i),{r:a}),s,r,o),$e=(i,t,e,n,s,r,o=t)=>rt(re(t,o,e,hm(i),32),n,s,r),Od;function T1(i,t,e=.009){if(!Od){let s=document.createElement("canvas");s.width=s.height=128;let r=s.getContext("2d");r.filter="blur(10px)",r.fillStyle="#fff",r.fillRect(20,20,88,88),Od=new hn(s)}let n=new mt(new En(i*1.43,t*1.43),new Ce({map:Od,color:2824462,transparent:!0,opacity:.42,depthWrite:!1}));return n.rotation.x=-Math.PI/2,rt(n,0,e,0)}function A1(i,t,e,n,s,r,o,a=0){let l=ie(i,t,e,n,s,r,o,Math.min(e,n)*.46);return l.rotation.set(.17,a,-a*.46),l}function am({width:i=2.35,color:t=Pa},e=!1){let n=e?.81:.95,s=In(ie(io,i-.2,.12,n-.23,0,0,0,.04),ie(t,i,.26,n,0,.08,0,.12),ie(t,i,.58,.28,0,.19,-n/2+.13,.136));for(let a of[-1,1])s.add(ie(t,.235,.45,n,a*(i/2-.117),.18,0,.115));let r=e?1:2,o=(i-.39)/r;for(let a=0;a<r;a++){let l=(a-(r-1)/2)*o;s.add(ie(t,o-.008,.22,n-.25,l,.245,.116,.104));let c=ie(t,o,.43,.245,l,.392,-n/2+.276,.118);c.rotation.x=-.19,s.add(c)}return s}var lm={sofa:am,armchair:({color:i="#cabaa4"})=>am({width:.94,color:i},!0),bed({width:i=1.6,color:t="#c4b098"}){let e=In(ie(io,i,.16,2.05,0,0,0),ie(ai,i+.14,.17,2.17,0,.12,0,.05),ie(w1,i+.15,.93,.145,0,0,-1.04,.068),ie(Pa,i,.25,2,0,.25,.029,.108),ie("#f3e5cc",i+.08,.27,1.49,0,.35,.307,.13),ie("#fff7ec",i+.07,.132,.28,0,.547,-.299,.065),ie(t,i+.12,.085,.55,0,.59,.645,.04));for(let n of[-1,1])e.add(ie(t,.065,.32,.55,n*(i/2+.033),.312,.645,.031)),e.add(A1("#fff9ee",i*.44,.22,.435,n*i*.236,.502,-.702,n*.05));return e},nightstand:()=>In($e(io,.18,.46,0,0,0),$e(ai,.231,.04,0,.46,0)),coffeeTable({width:i=.86}){return In($e("#987659",i*.255,.302,0,0,0,i*.295),$e("#ede1cd",i/2,.057,0,.302,0))},rug({size:[i,t]=[2,1.4],color:e="#d2c4af"}){return In(ie(e,i,.018,t,0,0,0,.008))},desk({width:i=1.4}){return In(ie(ai,i,.055,.68,0,.705,0),ie(ai,.34,.68,.58,-i/2+.22,.022,-.014),ie(Gn,.05,.708,.58,i/2-.09,0,0),ie(Gn,.38,.02,.24,-.09,.76,.11),ie("#abaaa5",.74,.425,.048,-.09,.846,-.15),ie(Gn,.709,.385,.01,-.09,.87,-.123),$e(Gn,.025,.125,-.09,.76,-.15),$e(Gn,.11,.018,-.09,.76,-.15),$e(ai,.25,.055,-.05,.412,.65),$e(Gn,.04,.42,-.05,.015,.65),$e(Gn,.212,.04,-.05,.009,.65),ie(ai,.47,.37,.079,-.05,.427,.857,.038))},sideboard({width:i=1.5}){let t=In(ie(io,i-.11,.14,.32,0,0,0),ie(ai,i,.641,.391,0,.114,0),ie(Pa,i+.02,.04,.417,0,.755,0));for(let e=0;e<4;e++)t.add(ie("#bea080",i/4-.012,.584,.04,i*((e+.5)/4-.5),.15,.205));return t},bookshelf({width:i=1}){let t=In(ie(ai,i,1.89,.036,0,0,-.127),ie("#c3a581",i,.715,.305,0,.06,0),ie(io,i-.08,.06,.25,0,0,0));for(let e of[-1,1])t.add(ie(ai,.035,1.157,.305,e*(i-.035)/2,.775,0));for(let e of[.775,1.326,1.895])t.add(ie(ai,i,.038,.305,0,e,0));return t},kitchen({width:i=2.5,upper:t=!1}){let e=In(ie(io,i-.1,.12,.51,0,0,0),ie("#b28a63",i,.74,.61,0,.1,0),ie("#f1e9d9",i+.036,.062,.656,0,.84,0),ie(Gn,.506,.018,.42,-i*.28,.904,0),ie("#d1c9bb",.48,.02,.35,i*.235,.902,0),ie("#827e75",.408,.016,.29,i*.235,.92,0),$e(Gn,.018,.25,i*.235,.902,-.208),ie(Gn,.038,.038,.21,i*.235,1.142,-.128));for(let n of[-1,1])e.add($e("#5e5a54",.09,.005,-i*.28+.113*n,.922,0));for(let n=0;n<5;n++)e.add(ie("#bda489",i/5-.015,.705,.027,i*((n+.5)/5-.5),.11,.31));return t&&e.add(ie(Pa,i,.745,.32,0,1.46,-.117)),e},shower(){let i=et("#c0e2db",{opacity:.22,rough:.1});return In(ie("#d4cec0",.84,.05,1.1,0,0,0),ie(i,.015,1.94,1.1,-.408,.05,0),ie(i,.82,1.94,.015,0,.05,.54),ie(Gn,.022,.022,1.1,-.41,1.98,0),ie(Gn,.82,.022,.022,0,1.98,.54),$e(Gn,.014,1.99,-.409,0,.54),$e(so,.016,1.24,0,.83,-.43),ie(so,.04,.035,.382,0,2.06,-.252),$e(so,.15,.034,0,2.04,-.06))},vanity({width:i=1.14,wallMirror:t=!0}){let e=$e("#aac1c1",.397,.024,0,1.633,-.242);e.rotation.x=Math.PI/2;let n=$e(so,.425,.026,0,1.633,-.268);return n.rotation.x=Math.PI/2,In(ie(ai,i,.454,.485,0,.359,0),ie(Pa,i+.04,.05,.525,0,.817,0),$e("#fff9f1",.192,.099,0,.868,.042,.134),$e("#d1c8b9",.157,.01,0,.965,.042),$e(so,.018,.252,0,.86,-.182),...t?[n,e]:[])}};function cm(i){let t=In(ie("#795e4b",i+.54,.033,.044,0,2.492,0));for(let e of[-1,1])for(let n=0;n<6;n++)t.add($e(n%2?"#eee1c8":"#dbccb5",.045,2.39,(i/2+.18-n*.063)*e,.1,n%2*.034,.054));return t}function R1(i){let t=i.decor.find(a=>a.nx===0&&a.nz===-1).parent,e=i.decor.find(a=>a.nx===0&&a.nz===1).parent,n=$e("#b9cfcc",.41,.018,6.95,1.646,.145),s=$e(so,.439,.021,6.95,1.646,.119);n.rotation.x=s.rotation.x=Math.PI/2,t.add(n,s);for(let a=0;a<4;a++)e.add(ie("#ddc7a7",.607,.724,.324,3.8+a*.622,1.51,4.519));let r=i.decor.find(a=>a.nx===-1&&a.nz===0).parent;t.add(rt(cm(1.6),3.4,0,.178));let o=rt(cm(1.88),.184,0,2.4);o.rotation.y=Math.PI/2,r.add(o);for(let a of[4.76,5.63])t.add(ie("#c8aa85",.862,2.68,.044,a,0,.126,.004))}function C1(i,t){let e=In();for(let n of i){if(!Array.isArray(n.pos))continue;let s=Object.hasOwn(lm,n.type)&&lm[n.type],[r,o]=n.pos,a=s?s(n):t([{...n,pos:[0,0],rot:0,y:0}]),l=n.type==="rug";a.traverse(u=>{u.isMesh&&(u.castShadow=!l&&!u.material.transparent,u.receiveShadow=!0)});let[c,h]=f0(n),f=rt(In(a),r,n.y??0,o);l||f.add(T1(c,h,.025)),f.rotation.y=E1(n.rot??0),e.add(f)}return e}function um(i){return{furnish:C1,finish(t){t.group.traverse(e=>{if(e.isMesh)if(Array.isArray(e.material)){let n=e.material.slice();n[2]=et("#fff5df"),e.material=n}else e.material.color.getHexString()==="141927"?e.material=et("#b2a495"):e.material.color.getHexString()==="9cc0ff"&&(e.material=et("#bedadc",{emissive:"#d9e5e5",emissiveIntensity:.83,opacity:.79}))}),i&&R1(t)},lighting({sky:t,moon:e,bloom:n}){t.color.set("#fffaf4"),t.groundColor.set("#d7bca7"),t.intensity=.91,e.color.set("#e1eaff"),e.intensity=1.1,n.strength=.197},fixture(t){if(t.cfg.type!=="pendant"||t.cfg.festive||t.cfg.outlet)return;let e=t.model.children.find(n=>t.glow.includes(n.material));if(e){e.scale.set(1.66,1.12,1.66);for(let n=-4;n<=4;n++){let s=new mt(new Fn(.282*Math.sqrt(1-(n/5)**2),.003,5,36),et("#bb946b"));s.rotation.x=Math.PI/2,t.model.add(rt(s,0,n*.038,0))}}}}}var Bd={pendant:'<path d="M12 2v5m-2 0h4v2h-4z"/><path class="shade" d="M4 16a8 7 0 0 1 16 0Z"/><path d="M10 18a2 2 0 0 0 4 0M5 19l-1 1m15-1 1 1"/>',table:'<path class="shade" d="M8 3h8l3 10H5Z"/><path d="M12 13v7m-4 1h8m0-7v3"/>',desk:'<path d="M4 21h12M9 21l-5-9 8-7 2 2"/><circle cx="4" cy="12" r="1.3" fill="currentColor"/><path class="shade" d="M10 13a6 6 0 0 1 9-7l2 1z"/><path d="m16 14 1 2m2-4 2 1"/>',strip:'<path class="shade" d="M3 9h18v6H3z"/><path d="M6 6V4m6 2V4m6 2V4M6 18v2m6-2v2m6-2v2M7 12h.1m4.9 0h.1m4.9 0h.1"/>',ceiling:'<path d="M3 5h18"/><path class="shade" d="M5 8h14v1a5 5 0 0 1-5 5h-4a5 5 0 0 1-5-5Z"/><path d="m6 16-2 2m8-1v3m6-4 2 2"/>',spots:'<path d="M3 4h18M7 4v4m10-4v4"/><path class="shade" d="m3 13 2-6 6 2-2 6zm12 2-2-6 6-2 2 6z"/><path d="m5 17-1 3m15-3 1 3"/>',floor:'<path class="shade" d="M8 3h8l2 8H6z"/><path d="M12 11v10m-4 0h8"/>',bulb:'<path class="shade" d="M9 16c0-3-3-3-3-8a6 6 0 0 1 12 0c0 5-3 5-3 8Z"/><path d="M10 19h4m-3 3h2"/>',reset:'<path d="M4.5 9A8 8 0 1 1 4 14M4 4v5h5"/>',edit:'<path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 1 1 3 3L7 19l-4 1 1-4Z"/>',expand:'<path d="M9 4H4v5m11-5h5v5m-5 11h5v-5m-11 5H4v-5"/>',collapse:'<path d="M4 9h5V4m6 0v5h5m0 6h-5v5m-6 0v-5H4"/>',home:'<path d="m3 10 9-7 9 7v10H3Z"/><path d="M10 20v-6h4v6"/>',main:'<path d="M5 10V7a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v3M5 18v2m14-2v2"/><path d="M6 14v-2a2 2 0 0 0-4 0v4a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-4a2 2 0 0 0-4 0v2Z"/>',bath:'<path d="M2 12h20M4 12v2a5 5 0 0 0 5 5h6a5 5 0 0 0 5-5v-2M5 12V6a3 3 0 0 1 6 0M7 19l-1 2m11-2 1 2"/>',hall:'<path d="M3 21h18M6 21V3h12v18m-4-9h.3"/>',room:'<rect x="4" y="4" width="16" height="16" rx="2"/><path d="M12 4v8h8"/>'};function Sh(i){return`<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round">${Object.hasOwn(Bd,i)?Bd[i]:Bd.bulb}</svg>`}var I1=`
:host {
  display: block;
  color: var(--primary-text-color, #222);
  font-family: var(--paper-font-body1_-_font-family, system-ui, -apple-system, sans-serif);
}
.form {
  display: flex;
  flex-direction: column;
  gap: 14px;
  padding: 4px 0;
}
.row {
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.row.inline {
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}
.grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
}
label {
  font-size: 13px;
  font-weight: 600;
  color: var(--primary-text-color, #222);
}
.hint {
  font-size: 12px;
  color: var(--secondary-text-color, #666);
  line-height: 1.45;
}
select, input[type="text"] {
  width: 100%;
  box-sizing: border-box;
  padding: 9px 10px;
  border-radius: 8px;
  border: 1px solid var(--divider-color, rgba(127, 127, 127, 0.35));
  background: var(--card-background-color, #fff);
  color: var(--primary-text-color, #222);
  font: inherit;
  font-size: 14px;
}
select:focus, input[type="text"]:focus {
  outline: 2px solid var(--primary-color, #03a9f4);
  outline-offset: -1px;
}
.plan-bar {
  display: flex;
  gap: 8px;
  align-items: center;
}
.plan-bar select {
  flex: 1;
}
button.ghost {
  padding: 8px 11px;
  border-radius: 8px;
  border: 1px solid var(--divider-color, rgba(127, 127, 127, 0.35));
  background: transparent;
  color: var(--primary-text-color, #222);
  font: inherit;
  font-size: 13px;
  cursor: pointer;
  white-space: nowrap;
}
button.ghost:hover {
  background: var(--secondary-background-color, rgba(127, 127, 127, 0.12));
}
.check {
  display: flex;
  align-items: center;
  gap: 8px;
  font-weight: 500;
  cursor: pointer;
}
.check input {
  width: 16px;
  height: 16px;
  accent-color: var(--primary-color, #03a9f4);
}
.studio-banner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 10px 12px;
  border-radius: 10px;
  background: var(--secondary-background-color, rgba(127, 127, 127, 0.1));
  font-size: 12.5px;
  line-height: 1.4;
}
.studio-banner a {
  color: var(--primary-color, #03a9f4);
  font-weight: 600;
  text-decoration: none;
  white-space: nowrap;
}
.studio-banner a:hover {
  text-decoration: underline;
}
@media (max-width: 480px) {
  .grid {
    grid-template-columns: 1fr;
  }
}
`,zd=class extends HTMLElement{constructor(){super(),this.attachShadow({mode:"open"}),this._config={},this._hass=null,this._plans=null,this._loadingPlans=!1,this._planError=null}setConfig(t){this._config={...t||{}},this._render()}set hass(t){let e=this._hass?.language;this._hass=t,t?.callWS&&this._plans===null&&!this._loadingPlans&&this._fetchPlans(),(!this.shadowRoot.childElementCount||e!==t?.language)&&this._render()}_zh(){return/^zh/i.test(this._config?.language||this._hass?.language||navigator.language)}_tr(t,e){return this._zh()?t:e}async _fetchPlans(){if(this._hass?.callWS){this._loadingPlans=!0,this._planError=null;try{let t=await this._hass.callWS({type:"house_control/plans/list"});this._plans=Array.isArray(t?.plans)?t.plans:[]}catch{this._plans=[],this._planError=!0}finally{this._loadingPlans=!1,this._render()}}}_emit(t){let e={...this._config,...t};for(let n of["plan_id","title","theme","language"])e[n]||delete e[n];e.view_mode==="isometric"&&delete e.view_mode,e.low_quality||delete e.low_quality,e.show_draft||delete e.show_draft,this._config=e,this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:e},bubbles:!0,composed:!0}))}_render(){let t=this._config||{},e=this._plans||[],n=t.plan_id||"",s=!n||e.some(g=>g.id===n),r=this.shadowRoot;r.innerHTML=`<style>${I1}</style>
      <div class="form">
        <div class="row">
          <label for="hc-plan">${this._tr("3D \u6237\u578B\u6A21\u578B","3D Floor Plan")}</label>
          <div class="plan-bar">
            <select id="hc-plan"></select>
            <button class="ghost" type="button" id="hc-refresh">${this._tr("\u5237\u65B0","Refresh")}</button>
          </div>
          <span class="hint" id="hc-plan-hint"></span>
        </div>

        <div class="row">
          <label for="hc-title">${this._tr("\u5361\u7247\u6807\u9898\uFF08\u53EF\u9009\uFF09","Card Title (optional)")}</label>
          <input id="hc-title" type="text" placeholder="${this._tr("\u9ED8\u8BA4\u4F7F\u7528\u6237\u578B\u540D\u79F0","Defaults to plan name")}">
        </div>

        <div class="grid">
          <div class="row">
            <label for="hc-theme">${this._tr("\u89C6\u89C9\u4E3B\u9898","Visual Theme")}</label>
            <select id="hc-theme">
              <option value="">${this._tr("\u8DDF\u968F\u6237\u578B\u8BBE\u7F6E","Follow plan default")}</option>
              <option value="natural">${this._tr("\u81EA\u7136\u539F\u6728 (Natural)","Natural Oak")}</option>
              <option value="architectural">${this._tr("\u7EAF\u767D\u5EFA\u7B51 (Architectural)","Architectural White")}</option>
              <option value="night">${this._tr("\u7B80\u7EA6\u591C\u95F4 (Night)","Minimal Night")}</option>
            </select>
          </div>

          <div class="row">
            <label for="hc-view">${this._tr("\u9ED8\u8BA4\u89C6\u89D2","Default View")}</label>
            <select id="hc-view">
              <option value="isometric">${this._tr("\u4E09\u7EF4\u659C\u4FEF\u89C6","3D Isometric")}</option>
              <option value="top">${this._tr("\u4E8C\u7EF4\u4FEF\u89C6","2D Top View")}</option>
            </select>
          </div>

          <div class="row">
            <label for="hc-lang">${this._tr("\u754C\u9762\u8BED\u8A00","Language")}</label>
            <select id="hc-lang">
              <option value="">${this._tr("\u81EA\u52A8\u8DDF\u968F HA","Auto (follow HA)")}</option>
              <option value="zh-Hans">\u7B80\u4F53\u4E2D\u6587</option>
              <option value="en">English</option>
            </select>
          </div>

          <div class="row" style="justify-content: flex-end;">
            <label class="check">
              <input id="hc-lowq" type="checkbox">
              <span>${this._tr("\u4F4E\u753B\u8D28\u8282\u80FD\u6A21\u5F0F","Low-quality power saver")}</span>
            </label>
            <label class="check">
              <input id="hc-draft" type="checkbox">
              <span>${this._tr("\u4F18\u5148\u663E\u793A\u672A\u53D1\u5E03\u8349\u7A3F","Show unpublished draft")}</span>
            </label>
          </div>
        </div>

        <div class="studio-banner">
          <span>${this._tr("\u65B0\u5EFA\u6237\u578B\u3001\u7528 AI \u5EFA\u6A21\u3001\u5FAE\u8C03\u5BB6\u5177\u6216\u7ED1\u5B9A\u706F\u5149\u5B9E\u4F53\uFF0C\u8BF7\u524D\u5F80\u4FA7\u8FB9\u680F\u5DE5\u4F5C\u53F0\u3002","Create plans, model with AI, tweak furniture, or bind lights in the sidebar Studio.")}</span>
          <a href="/house-control">${this._tr("\u6253\u5F00 3D \u5DE5\u4F5C\u53F0 \u2192","Open 3D Studio \u2192")}</a>
        </div>
      </div>`;let o=r.querySelector("#hc-plan");o.add(new Option(this._tr("\u5185\u7F6E\u6F14\u793A\u516C\u5BD3\uFF08\u96F6\u914D\u7F6E\uFF09","Built-in Studio Demo"),""));for(let g of e){let b=g.hasPublished?g.hasDraft?this._tr("\uFF08\u5DF2\u53D1\u5E03 + \u8349\u7A3F\uFF09"," (published + draft)"):this._tr("\uFF08\u5DF2\u53D1\u5E03\uFF09"," (published)"):this._tr("\uFF08\u4EC5\u8349\u7A3F\uFF09"," (draft only)");o.add(new Option(`${g.name||g.id} \u2014 ${g.id}${b}`,g.id))}s||o.add(new Option(`${n}${this._tr("\uFF08\u672A\u627E\u5230\uFF09"," (not found)")}`,n)),o.value=n;let a=r.querySelector("#hc-plan-hint");this._loadingPlans?a.textContent=this._tr("\u6B63\u5728\u52A0\u8F7D\u5DF2\u4FDD\u5B58\u7684\u6237\u578B\u2026","Loading saved plans\u2026"):this._planError?a.textContent=this._tr("\u672A\u68C0\u6D4B\u5230 House Control \u96C6\u6210\uFF0C\u5C06\u4F7F\u7528\u5185\u7F6E\u6F14\u793A\u6216\u624B\u52A8 YAML \u914D\u7F6E\u3002","House Control integration not detected; using built-in demo or YAML config."):e.length?a.textContent=this._tr(`\u5DF2\u627E\u5230 ${e.length} \u4E2A\u4FDD\u5B58\u7684\u6237\u578B\uFF0C\u53D1\u5E03\u6216\u7ED1\u5B9A\u66F4\u65B0\u540E\u5361\u7247\u4F1A\u81EA\u52A8\u5B9E\u65F6\u5237\u65B0\u3002`,`${e.length} saved plan(s) found. Cards auto-refresh live on publish or binding updates.`):a.textContent=this._tr("\u8FD8\u6CA1\u6709\u4FDD\u5B58\u7684\u6237\u578B\u3002\u6253\u5F00\u5DE6\u4FA7\u300CHouse Control\u300D\u5DE5\u4F5C\u53F0\uFF0C\u901A\u8FC7 AI \u6216\u5BFC\u5165\u521B\u5EFA\u60A8\u7684\u7B2C\u4E00\u4E2A\u6237\u578B\u3002",'No saved plans yet. Open the sidebar "House Control" Studio to create one via AI or import.');let l=r.querySelector("#hc-title"),c=r.querySelector("#hc-theme"),h=r.querySelector("#hc-view"),f=r.querySelector("#hc-lang"),u=r.querySelector("#hc-lowq"),d=r.querySelector("#hc-draft");l.value=t.title||"",c.value=t.theme||"",h.value=t.view_mode||"isometric",f.value=t.language||"",u.checked=!!t.low_quality,d.checked=!!t.show_draft,o.onchange=()=>this._emit({plan_id:o.value}),l.onchange=()=>this._emit({title:l.value.trim()}),c.onchange=()=>this._emit({theme:c.value}),h.onchange=()=>this._emit({view_mode:h.value}),f.onchange=()=>this._emit({language:f.value}),u.onchange=()=>this._emit({low_quality:u.checked}),d.onchange=()=>this._emit({show_draft:d.checked}),r.querySelector("#hc-refresh").onclick=()=>this._fetchPlans()}};customElements.get("ha-house-control-editor")||customElements.define("ha-house-control-editor",zd);var dm=`:host {
  display:block; min-width:0; color-scheme:dark;
  font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",system-ui,sans-serif;
}
*,*:before,*:after {box-sizing:border-box}
ha-card {
  display:block; overflow:hidden; container-type:inline-size; isolation:isolate;
  background:#1c1d20; color:#f7f6f3; border:1px solid #ffffff14;
  border-radius:26px; font:14px/1.35 -apple-system,BlinkMacSystemFont,"Segoe UI",system-ui,sans-serif;
}
[hidden] {display:none!important}
button,select,input {font:inherit;color:inherit;background:none;border:0;margin:0;padding:0;cursor:pointer}
button,select {touch-action:manipulation;-webkit-tap-highlight-color:transparent}
button {transition:background 160ms, color 160ms, transform 160ms}
button:disabled,input:disabled {cursor:default}
button:enabled:active {transform:scale(.966)}
:focus-visible {outline:2px solid #ffe6ba;outline-offset:-2px}
svg {width:20px;height:20px;flex-shrink:0;display:block}
.layout {--pad:clamp(14px,3.3cqw,24px);--gap:clamp(9px,1.7cqw,14px);background:#1b1c20}
.scene {min-width:0;display:flex;flex-direction:column;position:relative;isolation:isolate;background:radial-gradient(ellipse farthest-side at 47% 42%,#403c39,#1b1c20 100%)}
header {display:grid;grid-template-columns:minmax(0,1fr) auto;gap:4px 9px;align-items:center;padding:var(--pad) var(--pad) 0;position:relative;z-index:1}
.name {display:flex;align-items:center;gap:9px;min-width:0}
h2 {font-size:clamp(22px,3.8cqw,28px);font-weight:640;line-height:1.2;letter-spacing:-.6px;margin:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.status {color:#d1d0ce;line-height:1.6;flex:none;font-size:11px;padding:1px 7px;border-radius:7px;border:1px solid #ffffff20;background:#ffffff08}
.summary {grid-column:1;font-size:13px;color:#c4c1be}
.actions {grid-column:2;grid-row:1/3;display:flex;align-items:center;gap:9px}
header button,select {display:grid;place-content:center;background:#ffffff0b;border:1px solid #ffffff14;border-radius:50%;width:39px;height:39px;color:#ebe9e6;flex:none}
select {max-width:19cqw;width:auto;border-radius:16px;padding:0 6px;font-size:13px;background:#353639}
.stage {position:relative;height:clamp(248px,69cqw,530px)}
.stage:before {content:'';position:absolute;inset:11% 3% 1%;background:radial-gradient(ellipse at 50% 65%,#000b,transparent 67%);pointer-events:none}
canvas {width:100%;height:100%;display:block;touch-action:none;cursor:grab;mix-blend-mode:screen;position:relative;mask-image:linear-gradient(transparent,#000 5%,#000 95%,transparent)}
canvas:active {cursor:grabbing}
.lighting {padding:4px var(--pad) var(--pad);min-width:0}
.rooms {display:flex;align-items:center;gap:5px;overflow-x:auto;padding:4px;background:#1111137d;box-shadow:inset 0 0 0 1px #ffffff07;border-radius:16px;margin:0 0 var(--gap);scrollbar-width:none}
.rooms::-webkit-scrollbar {display:none}
.rooms button {display:flex;gap:7px;flex:1 0 auto;align-items:center;justify-content:center;padding:0 11px;min-height:38px;white-space:nowrap;font-weight:520;font-size:14px;line-height:1.2;border-radius:12px;color:#b6b5b8}
.rooms button[aria-pressed=true] {color:#fff;background:#434345;box-shadow:inset 0 1px 0 #ffffff18,0 1px 6px #0003}
.rooms svg {width:17px;height:17px}
.controls {display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:var(--gap)}
.tile {
  --accent:#a3a5ac;--px:clamp(14px,2.5cqw,19px);--radius:20px;
  position:relative;border-radius:var(--radius);min-width:0;height:123px;overflow:hidden;
  background:linear-gradient(128deg,#333437,#28292d);box-shadow:inset 0 0 0 1px #ffffff0e,0 2px 4px #0000000a;
  transition:box-shadow .2s;
}
.tile.on {
  --accent:color-mix(in srgb,var(--hue) 84%,#fff);
  background:radial-gradient(ellipse farthest-corner at 7% 4%,color-mix(in srgb,var(--hue) 13%,transparent),transparent 94%),#2d2c2b;
  box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--hue) 16%,transparent),0 2px 4px #0000000a;
}
.tile button {width:100%;height:100%;display:flex;flex-direction:column;text-align:left;align-items:stretch;padding:15px var(--px) 0;border-radius:inherit}
.top,.label {display:flex;align-items:center;justify-content:space-between;gap:6px}
.icon {width:35px;height:35px;border-radius:50%;background:#ffffff0c;color:var(--accent);display:grid;place-items:center}
.icon svg {width:23px;height:23px}
.on .icon {background:color-mix(in srgb,var(--hue) 12%,transparent);box-shadow:0 0 22px color-mix(in srgb,var(--hue) 10%,transparent)}
.on .shade {fill:currentColor;fill-opacity:.68}
.switch {width:33px;height:20px;padding:3px;display:flex;align-items:center;background:#56575b;border-radius:16px;transition:background .2s}
.switch:after {content:'';width:14px;height:14px;background:#e5e4e6;box-shadow:0 1px 3px #0002;border-radius:50%;transition:transform .2s}
.on .switch {background:var(--accent)}
.on .switch:after {transform:translateX(13px);background:#373028}
.label {margin-top:12px;line-height:1.3}
.label b {font-size:15px;font-weight:540;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}
.label small {font-size:13px;white-space:nowrap;color:var(--accent);font-variant-numeric:tabular-nums}
.tile:not(.adjustable):after {content:'';position:absolute;bottom:18px;left:var(--px);right:var(--px);height:5px;border-radius:9px;background:#ffffff0f;pointer-events:none}
.tile.on:not(.adjustable):after {background:var(--accent)}
.unavailable {opacity:.64}
.unavailable .switch {visibility:hidden}
input[type=range] {
  position:absolute;left:var(--px);bottom:1px;width:calc(100% - 2 * var(--px));height:39px;
  appearance:none;touch-action:pan-y;cursor:ew-resize;
  --track:linear-gradient(to right,var(--hue),var(--accent) var(--value),#ffffff24 var(--value));
}
input::-webkit-slider-runnable-track {background:var(--track);border-radius:9px;height:5px}
input::-webkit-slider-thumb {appearance:none;box-sizing:border-box;border-radius:50%;width:13px;height:13px;margin-top:-4px;background:#fff7eb;box-shadow:0 1px 5px #0004}
input::-moz-range-track {background:var(--track);border-radius:9px;height:5px}
input::-moz-range-thumb {border:none;border-radius:50%;width:13px;height:13px;background:#fff7eb;box-shadow:0 1px 5px #0004}
.message {margin:14px 0 0;color:#ffd69a}
.controls .hovered {box-shadow:inset 0 0 0 1px var(--accent)}
@media (hover:hover) {
  header button:hover,.rooms button:hover {background:#ffffff16;color:white}
  .tile:not(.unavailable):hover {box-shadow:inset 0 0 0 1px #ffffff46}
}
@container (max-width:544px) {
  .controls {grid-template-columns:repeat(2,minmax(0,1fr))}
  .tile {height:111px;--radius:17px}
  .tile button {padding-top:11px}
  .icon {width:32px;height:32px}
  .icon svg {width:21px;height:21px}
  .label {margin-top:8px}
  .label b {font-size:14px}
  .label small {font-size:12px}
  .rooms {gap:2px}
  .rooms button {font-size:13px;gap:4px;padding:0 6px}
  .rooms svg {width:16px;height:16px}
}
@container (max-width:350px){
  .rooms svg {display:none}
  .tile {--px:10px}
  .label b {font-size:13px}
  header {column-gap:4px}
  .actions {gap:5px}
  header button {width:34px;height:34px}
}
@container (min-width:940px) {
  .layout:not(.expanded,.flat) {display:grid;grid-template-columns: minmax(0,1fr) clamp(388px,40cqw,510px)}
  .scene {align-self:start}
  header {padding:24px 18px 0 28px}
  .lighting {padding:24px 24px 24px 12px;align-self:start}
  .controls {grid-template-columns:repeat(2,minmax(0,1fr))}
  .tile {height:125px;--px:16px}
  .rooms button {padding:0 6px;gap:5px}
  .stage {height:clamp(422px,39cqw,504px)}
}
.controls.single {grid-template-columns:minmax(0,1fr)}
.single .tile {height:104px}
.single .tile button {flex-direction:row;align-items:center;padding:0 var(--px) 22px;gap:12px}
.single .tile:not(.adjustable) button {padding-bottom:0}
.single .tile:not(.adjustable):after {display:none}
.single .label {margin:0;flex:1;min-width:0;padding-right:48px}
.single .switch {position:absolute;right:var(--px)}
.single input[type=range] {bottom:5px}
.layout.expanded .stage {height:clamp(380px,72cqw,78vh)}
.layout.expanded .lighting {display:none}
.layout.flat .lighting {padding:var(--pad)}
@media (prefers-reduced-motion:reduce){*,*:after{transition:none!important}}
`;var fm={"main.ceiling":["\u4E3B\u706F","Pendant"],"main.bed":["\u5E8A\u5934\u706F","Bedside"],"main.desk":["\u4E66\u684C\u706F","Desk"],"main.shelf":["\u4E66\u67B6\u706F\u5E26","Shelf"],"bath.ceiling":["\u6D74\u5BA4\u706F","Bathroom"],"hall.ceiling":["\u7384\u5173\u706F","Hall"]},Hd=class extends HTMLElement{static getStubConfig(){return{bindings:{}}}static getConfigElement(){return document.createElement("ha-house-control-editor")}constructor(){super(),this.attachShadow({mode:"open"})}getCardSize(){return 12}setConfig(t){this.rawConfig=t;let e=Ud(t);this._unsubscribePlanEvents(),this.stop(),this.plan=e,this.titleText=t.title,this.configLanguage=t.language,this.themeName=t.theme||(e.isV1?e.model.v1.theme:"night"),this.lowQuality=!!t.low_quality,this.viewMode=t.view_mode||"isometric",this.showDraft=!!t.show_draft,this.planId=t.plan_id||null,this.loadedPlanId=null,this.loadedPlanSource=null,this.store=Fd(e),this.isConnected&&this.start(),this.planId&&this.home&&(this._loadPlanFromHA(this.planId),this._subscribePlanEvents())}set hass(t){let e=this.home?.connection!==t?.connection;this.home=t,this.planId&&t?.callWS&&(this.loadedPlanId!==this.planId&&this._loadPlanFromHA(this.planId),(!this._planEventUnsub||e)&&(this._unsubscribePlanEvents(),this._subscribePlanEvents())),this.tiles&&(this.chinese!==this.useChinese()?(this.stop(),this.start()):this.sync())}async _loadPlanFromHA(t){let e=this.home;if(!t||!e?.callWS)return;this.loadedPlanId=t;let n=async s=>e.callWS({type:"house_control/plans/get",plan_id:t,target:s});try{let s=null;if(this.showDraft)s=await n("auto");else try{s=await n("published")}catch{s=await n("auto")}if(s?.plan&&this.planId===t){this.loadedPlanSource=s.source||"published";let r={...this.rawConfig,plan:s.plan,bindings:s.bindings||this.rawConfig.bindings||{}},o=Ud(r);this.stop(),this.plan=o,this.themeName=this.rawConfig.theme||o.model.v1?.theme||"natural",this.store=Fd(o),this.isConnected&&this.start()}}catch{}}_subscribePlanEvents(){if(!this.planId||!this.home?.connection?.subscribeEvents)return;let t={};this._planSubToken=t,this.home.connection.subscribeEvents(e=>{let n=e?.data||{};if(n.plan_id&&n.plan_id!==this.planId)return;let s=n.action||"updated";(this.showDraft||this.loadedPlanSource==="draft"||["published","bindings_saved","updated"].includes(s))&&this._loadPlanFromHA(this.planId)},"house_control_plan_updated").then(e=>{this._planSubToken===t?this._planEventUnsub=e:e?.()}).catch(()=>{})}_unsubscribePlanEvents(){this._planSubToken=null;try{this._planEventUnsub?.()}catch{}this._planEventUnsub=null}connectedCallback(){this.plan&&!this.tiles&&this.start(),this.planId&&this.home&&!this._planEventUnsub&&this._subscribePlanEvents()}disconnectedCallback(){this._unsubscribePlanEvents(),this.stop()}stop(){this.observer?.disconnect(),this.visibility?.disconnect(),this.world?.dispose(),this.v1Unsub?.(),this.world=this.v1Unsub=this.tiles=null,this.shadowRoot.replaceChildren()}useChinese(){return/^zh/i.test(this.configLanguage||this.home?.language||navigator.language)}start(){let{model:t,links:e,builtin:n,demo:s,isV1:r}=this.plan,o=this.shadowRoot;this.chinese=this.useChinese();let a=this.tr=(p,m)=>this.chinese?p:m;o.innerHTML=`<style></style><ha-card>
      <div class="layout">
        <section class="scene">
          <header>
            <div class="name"><h2></h2><small class="status"></small></div>
            <div class="summary"></div>
            <div class="actions">
              <select hidden></select>
              <button class="edit" type="button" hidden></button>
              <button class="reset" type="button"></button>
              <button class="expand" type="button"></button>
            </div>
          </header>
          <div class="stage"><canvas></canvas></div>
        </section>
        <section class="lighting">
          <nav class="rooms"></nav>
          <div class="controls"></div>
          <p class="message" role="status" hidden></p>
        </section>
      </div>
    </ha-card>`;let l=p=>o.querySelector(p);l("style").textContent=dm,l("h2").textContent=this.titleText||(n?a("\u6211\u7684\u516C\u5BD3","Studio"):t.name),this.hint=l(".status"),this.message=l(".message");let c=this.editBtn=l(".edit"),h=l(".reset"),f=l(".expand"),u=(p,m,M)=>{p.innerHTML=Sh(m),p.setAttribute("aria-label",M),p.title=M};u(c,"edit",a("\u7F16\u8F91\u6B64\u6237\u578B","Edit floor plan")),c.onclick=()=>{if(!this.planId)return;let p=`/house-control?plan_id=${encodeURIComponent(this.planId)}&mode=edit`;window.history.pushState(null,"",p),window.dispatchEvent(new Event("location-changed"))},this._syncEditButton(),u(h,"reset",a("\u91CD\u7F6E\u89C6\u89D2","Reset view")),h.onclick=()=>{this.selectRoom(null),this.world?.resetView()};let d=p=>{l(".layout").classList.toggle("expanded",p),f.setAttribute("aria-pressed",String(p)),p?u(f,"collapse",a("\u663E\u793A\u706F\u5149\u63A7\u5236","Show controls")):u(f,"expand",a("\u653E\u5927\u6237\u578B","Expand model"))};d(!1),f.onclick=()=>d(f.getAttribute("aria-pressed")!=="true"),l(".layout").onkeydown=p=>{p.key==="Escape"&&d(!1)};let g=l("select");g.hidden=t.levels.length<2,g.setAttribute("aria-label",a("\u697C\u5C42","Floor"));for(let p of t.levels)g.add(new Option(p.name||p.id,p.id));g.onchange=()=>{this.selectRoom(null),r?this.world?.setFloor(g.value):this.world?.setLevel(g.value),this.updateRooms(g.value)},this.tiles=new Map,this.roomButtons=new Map,this.level=t.levels[0].id,this.showHover=p=>{this.tiles.get(this.hovered)?.tile.classList.remove("hovered"),this.hovered=p,this.tiles.get(p)?.tile.classList.add("hovered")};for(let p of t.lights){if(!s&&!e.has(p.id))continue;let m=n&&fm[p.id]?a(...fm[p.id]):p.name,M=document.createElement("div");M.className="tile";let y=n&&p.id==="main.desk"?"desk":p.type;M.innerHTML=`<button type="button">
        <span class="top"><span class="icon">${Sh(y)}</span><span class="switch" aria-hidden="true"></span></span>
        <span class="label"><b></b><small></small></span>
      </button><input type="range" min="1" max="100" hidden>`;let v=M.querySelector("button"),w=M.querySelector("input");M.querySelector("b").textContent=m,v.title=m,w.setAttribute("aria-label",m+a("\u4EAE\u5EA6"," brightness"));let E=M.querySelector("small");w.oninput=()=>{E.textContent=w.value+"%",w.style.setProperty("--value",w.value+"%")},w.onchange=()=>this.send(p.id,w.valueAsNumber),v.onclick=()=>this.send(p.id),M.onpointerenter=x=>{x.pointerType!=="touch"&&this.highlight(p.id,1)},M.onpointerleave=()=>this.highlight(p.id,0),this.tiles.set(p.id,{tile:M,button:v,input:w,info:E,name:m,lamp:p}),l(".controls").append(M)}this.updateRooms(this.level),this.sync();let b=l("canvas");b.setAttribute("aria-label",a("\u4E09\u7EF4\u6237\u578B","3D floor plan"));try{if(r){b.style.mixBlendMode="normal",b.style.maskImage="none";let p=em(b,t.v1,{theme:this.themeName||"natural",lowQuality:this.lowQuality,viewMode:this.viewMode,onPick:m=>{m?.kind==="room"?this.selectRoom(m.id):m||this.selectRoom(null)},onLightToggle:m=>this.send(m),onFloorChange:m=>{g.value=m}});for(let[m,M]of Object.entries(this.store.state.lights))p.setLightState(m,M);this.v1Unsub=this.store.on(({id:m})=>{m&&this.store.state.lights[m]&&p.setLightState(m,this.store.state.lights[m])}),this.world={focus:m=>p.focusRoom(m?.kind==="room"?m.id:null),resetView:()=>p.resetView(),setFloor:m=>p.setFloor(m),dispose:()=>p.dispose()}}else this.world=U0(b,t,this.store,{background:"#000000",style:um(n),onPick:p=>{p?.kind==="light"?this.send(p.id):this.selectRoom(p?.id??null)},onHover:p=>{this.showHover(p?.id),b.title=this.tiles.get(p?.id)?.name??""},onLevel:p=>{g.value=p}}),this.world.setInsets(3,8),this.observer=new ResizeObserver(()=>this.world?.resize()),this.observer.observe(b),this.visibility=new IntersectionObserver(([p])=>this.world?.setRunning(p.isIntersecting)),this.visibility.observe(b),matchMedia("(prefers-reduced-motion: reduce)").matches||this.world.intro()}catch(p){console.warn("House Control: renderer unavailable",p),l(".stage").hidden=h.hidden=f.hidden=!0,l(".layout").classList.add("flat"),this.notice(a("\u65E0\u6CD5\u663E\u793A\u4E09\u7EF4\u6237\u578B\uFF0C\u8BF7\u68C0\u67E5 WebGL 2 \u652F\u6301\u3002","3D view unavailable. Check WebGL 2 support."))}}highlight(t,e){let n=this.world?.lights?.get(t);!n||n.hoverGoal===e||(n.hoverGoal=e,this.store.update(t,{}))}updateRooms(t){this.level=t;let e=this.shadowRoot.querySelector(".rooms");e.replaceChildren(),e.setAttribute("aria-label",this.tr("\u9009\u62E9\u623F\u95F4","Select a room")),this.roomButtons.clear();let n={main:["\u8D77\u5C45\u5BA4","Studio"],bath:["\u6D74\u5BA4","Bath"],hall:["\u7384\u5173","Hall"]},s=this.plan.model.rooms.filter(o=>o.level===t&&[...this.tiles.values()].some(({lamp:a})=>a.room===o.id)),r=(o,a,l)=>{let c=document.createElement("button");c.type="button",c.innerHTML=Sh(a),c.append(document.createTextNode(l)),c.onclick=()=>this.selectRoom(o),this.roomButtons.set(o,c),e.append(c)};r(null,"home",this.tr("\u5168\u90E8","All"));for(let o of s){let a=this.plan.builtin;r(o.id,a?o.id:"room",a?this.tr(...n[o.id]):o.name)}e.hidden=s.length<2,this.selectRoom(null)}selectRoom(t){this.world?.focus(t?{kind:"room",id:t}:null),this.roomButtons.has(t)||(t=null);for(let[e,n]of this.roomButtons)n.setAttribute("aria-pressed",String(e===t));for(let{lamp:e,tile:n}of this.tiles.values())n.hidden=e.level!==this.level||t!==null&&e.room!==t;this.summary()}summary(){let t=[...this.tiles].filter(([,r])=>!r.tile.hidden),e=t.map(([r])=>this.store.state.lights[r]),n=e.filter(r=>r.on).length,s=this.shadowRoot.querySelector(".summary");this.shadowRoot.querySelector(".controls").classList.toggle("single",t.length===1),t.length?e.every(r=>!r.available)?s.textContent=this.tr("\u706F\u5177\u4E0D\u53EF\u7528","Lights unavailable"):n?s.textContent=this.tr(n+" \u76CF\u706F\u4EAE\u7740",n+(n===1?" light on":" lights on")):s.textContent=this.tr("\u672A\u5F00\u706F","No lights on"):s.textContent=this.tr("\u6B64\u697C\u5C42\u6CA1\u6709\u706F\u5177","No lights on this floor")}notice(t){this.message.textContent=t,this.message.hidden=!t}_syncEditButton(){if(!this.editBtn)return;let t=this.home?.user?!!this.home.user.is_admin:!0;this.editBtn.hidden=!this.planId||!t}sync(){this._syncEditButton();let{links:t,demo:e}=this.plan,n=!!this.home&&this.home.connected!==!1&&this.home.connection?.connected!==!1,s=!1;for(let[r,o]of this.tiles){let a=n?this.home.states?.[t.get(r)]:void 0;!e&&(!o.loaded||a!==o.last)?(s=!0,o.loaded=!0,o.last=a,this.store.update(r,Mh(a)),this.paint(r)):e&&this.paint(r)}!e&&!s&&this.online===n||(this.online=n,this.summary(),this.hint.hidden=!e&&n,this.hint.textContent=e?this.tr("\u6F14\u793A","Demo"):this.tr("\u5DF2\u65AD\u5F00","Offline"))}paint(t){let{tile:e,input:n,button:s,info:r,busy:o}=this.tiles.get(t),a=this.store.state.lights[t],l=a.dimmable&&(this.plan.demo||this.plan.links.get(t)?.startsWith("light.")),c=Math.max(1,Math.round(a.brightness*100));e.classList.toggle("on",a.on),e.classList.toggle("unavailable",!a.available);let h=/^#[a-f0-9]{6}$/i.test(a.color)?a.color:a.temp>4700?"#bcddff":a.temp>3600?"#ffe4ae":"#ffc06e";e.style.setProperty("--hue",h),e.classList.toggle("adjustable",l&&a.on),s.setAttribute("aria-pressed",String(a.on)),s.disabled=n.disabled=!!o||!a.available,n.hidden=!l||!a.on,n.disabled||=!a.on,n.style.visibility=a.on?"visible":"hidden",n.matches(":active")||(n.value=c,n.style.setProperty("--value",c+"%")),r.textContent=a.available?a.on?l?c+"%":this.tr("\u5DF2\u6253\u5F00","On"):this.tr("\u5DF2\u5173\u95ED","Off"):this.tr("\u4E0D\u53EF\u7528","Unavailable")}async send(t,e){let n=this.tiles.get(t);if(!(!n||n.button.disabled)){if(this.plan.demo){let s=this.store.state.lights[t];this.store.update(t,e===void 0?{on:!s.on}:{brightness:e/100}),this.sync();return}n.busy=!0,this.paint(t),this.notice("");try{await om(this.home,this.plan.links,t,e)}catch{this.tiles?.get(t)===n&&this.notice(this.tr("\u64CD\u4F5C\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5\u8BBE\u5907\u548C\u63A7\u5236\u6743\u9650\u3002","Command failed. Check device access."))}finally{n.busy=!1,this.tiles?.get(t)===n&&this.paint(t)}}}};customElements.get("ha-house-control")||(customElements.define("ha-house-control",Hd),(window.customCards??=[]).push({type:"ha-house-control",name:"House Control",preview:!0,description:"Interactive 3D lighting \xB7 3D \u6237\u578B\u706F\u5149\u63A7\u5236"}));
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
