"use strict";(()=>{var ef=0,Ch=1,tf=2;var Rh=1,nf=2,_i=3,ii=0,vn=1,fn=2,Mi=0,Rs=1,Ph=2,Ih=3,Lh=4,sf=5,rs=100,rf=101,af=102,of=103,cf=104,lf=200,hf=201,uf=202,df=203,Ho=204,Wo=205,ff=206,pf=207,mf=208,xf=209,gf=210,bf=211,yf=212,vf=213,_f=214,lc=0,hc=1,uc=2,Ps=3,dc=4,fc=5,pc=6,mc=7,Fh=0,Mf=1,Sf=2,Vi=0,wf=1,Af=2,Tf=3,Ef=4,Cf=5,Rf=6,Pf=7,vh="attached",If="detached",Dh=300,zs=301,Vs=302,xc=303,gc=304,Xa=306,di=1e3,Hn=1001,Tr=1002,sn=1003,bc=1004;var Gs=1005;var rn=1006,zr=1007;var ri=1008;var ai=1009,Nh=1010,Uh=1011,Vr=1012,yc=1013,us=1014,qn=1015,Hs=1016,vc=1017,_c=1018,Gr=1020,kh=35902,Oh=35899,Bh=1021,zh=1022,Un=1023,Er=1026,Hr=1027,Mc=1028,Sc=1029,wc=1030,Ac=1031;var Tc=1033,ja=33776,Ya=33777,Ka=33778,Ja=33779,Ec=35840,Cc=35841,Rc=35842,Pc=35843,Ic=36196,Lc=37492,Fc=37496,Dc=37808,Nc=37809,Uc=37810,kc=37811,Oc=37812,Bc=37813,zc=37814,Vc=37815,Gc=37816,Hc=37817,Wc=37818,qc=37819,Xc=37820,jc=37821,Yc=36492,Kc=36494,Jc=36495,Zc=36283,Qc=36284,$c=36285,el=36286,Lf=2200,Ff=2201,Df=2202,Is=2300,Ls=2301,Go=2302,Es=2400,Cs=2401,ya=2402,tl=2500,Nf=2501,Vh=0,Za=1,Wr=2,Uf=3200,kf=3201;var Gh=0,Of=1,Gi="",Ut="srgb",an="srgb-linear",va="linear",mt="srgb";var Ts=7680;var _h=519,Bf=512,zf=513,Vf=514,Hh=515,Gf=516,Hf=517,Wf=518,qf=519,qo=35044;var Wh="300 es",ti=2e3,_a=2001;function qh(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function Cr(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function Xf(){let r=Cr("canvas");return r.style.display="block",r}var bd={},Rr=null;function Ma(...r){let e="THREE."+r.shift();Rr?Rr("log",e,...r):console.log(e,...r)}function Ne(...r){let e="THREE."+r.shift();Rr?Rr("warn",e,...r):console.warn(e,...r)}function tt(...r){let e="THREE."+r.shift();Rr?Rr("error",e,...r):console.error(e,...r)}function Pr(...r){let e=r.join(" ");e in bd||(bd[e]=!0,Ne(...r))}function jf(r,e,t){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(e,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}var fi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let s=i.indexOf(t);s!==-1&&i.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let s=0,a=i.length;s<a;s++)i[s].call(this,e);e.target=null}}},un=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],yd=1234567,ga=Math.PI/180,Fs=180/Math.PI;function ni(){let r=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(un[r&255]+un[r>>8&255]+un[r>>16&255]+un[r>>24&255]+"-"+un[e&255]+un[e>>8&255]+"-"+un[e>>16&15|64]+un[e>>24&255]+"-"+un[t&63|128]+un[t>>8&255]+"-"+un[t>>16&255]+un[t>>24&255]+un[n&255]+un[n>>8&255]+un[n>>16&255]+un[n>>24&255]).toLowerCase()}function st(r,e,t){return Math.max(e,Math.min(t,r))}function Xh(r,e){return(r%e+e)%e}function G0(r,e,t,n,i){return n+(r-e)*(i-n)/(t-e)}function H0(r,e,t){return r!==e?(t-r)/(e-r):0}function ba(r,e,t){return(1-t)*r+t*e}function W0(r,e,t,n){return ba(r,e,1-Math.exp(-t*n))}function q0(r,e=1){return e-Math.abs(Xh(r,e*2)-e)}function X0(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*(3-2*r))}function j0(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*r*(r*(r*6-15)+10))}function Y0(r,e){return r+Math.floor(Math.random()*(e-r+1))}function K0(r,e){return r+Math.random()*(e-r)}function J0(r){return r*(.5-Math.random())}function Z0(r){r!==void 0&&(yd=r);let e=yd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Q0(r){return r*ga}function $0(r){return r*Fs}function em(r){return(r&r-1)===0&&r!==0}function tm(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))}function nm(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function im(r,e,t,n,i){let s=Math.cos,a=Math.sin,o=s(t/2),l=a(t/2),c=s((e+n)/2),h=a((e+n)/2),u=s((e-n)/2),d=a((e-n)/2),f=s((n-e)/2),x=a((n-e)/2);switch(i){case"XYX":r.set(o*h,l*u,l*d,o*c);break;case"YZY":r.set(l*d,o*h,l*u,o*c);break;case"ZXZ":r.set(l*u,l*d,o*h,o*c);break;case"XZX":r.set(o*h,l*x,l*f,o*c);break;case"YXY":r.set(l*f,o*h,l*x,o*c);break;case"ZYZ":r.set(l*x,l*f,o*h,o*c);break;default:Ne("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function ei(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function pt(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}var Si={DEG2RAD:ga,RAD2DEG:Fs,generateUUID:ni,clamp:st,euclideanModulo:Xh,mapLinear:G0,inverseLerp:H0,lerp:ba,damp:W0,pingpong:q0,smoothstep:X0,smootherstep:j0,randInt:Y0,randFloat:K0,randFloatSpread:J0,seededRandom:Z0,degToRad:Q0,radToDeg:$0,isPowerOfTwo:em,ceilPowerOfTwo:tm,floorPowerOfTwo:nm,setQuaternionFromProperEuler:im,normalize:pt,denormalize:ei},nt=class r{constructor(e=0,t=0){r.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(st(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*i+e.x,this.y=s*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},nn=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],d=s[a+0],f=s[a+1],x=s[a+2],g=s[a+3];if(o<=0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(o>=1){e[t+0]=d,e[t+1]=f,e[t+2]=x,e[t+3]=g;return}if(u!==g||l!==d||c!==f||h!==x){let m=l*d+c*f+h*x+u*g;m<0&&(d=-d,f=-f,x=-x,g=-g,m=-m);let p=1-o;if(m<.9995){let y=Math.acos(m),v=Math.sin(y);p=Math.sin(p*y)/v,o=Math.sin(o*y)/v,l=l*p+d*o,c=c*p+f*o,h=h*p+x*o,u=u*p+g*o}else{l=l*p+d*o,c=c*p+f*o,h=h*p+x*o,u=u*p+g*o;let y=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=y,c*=y,h*=y,u*=y}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,s,a){let o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=s[a],d=s[a+1],f=s[a+2],x=s[a+3];return e[t]=o*x+h*u+l*f-c*d,e[t+1]=l*x+h*d+c*u-o*f,e[t+2]=c*x+h*f+o*d-l*u,e[t+3]=h*x-o*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),u=o(s/2),d=l(n/2),f=l(i/2),x=l(s/2);switch(a){case"XYZ":this._x=d*h*u+c*f*x,this._y=c*f*u-d*h*x,this._z=c*h*x+d*f*u,this._w=c*h*u-d*f*x;break;case"YXZ":this._x=d*h*u+c*f*x,this._y=c*f*u-d*h*x,this._z=c*h*x-d*f*u,this._w=c*h*u+d*f*x;break;case"ZXY":this._x=d*h*u-c*f*x,this._y=c*f*u+d*h*x,this._z=c*h*x+d*f*u,this._w=c*h*u-d*f*x;break;case"ZYX":this._x=d*h*u-c*f*x,this._y=c*f*u+d*h*x,this._z=c*h*x-d*f*u,this._w=c*h*u+d*f*x;break;case"YZX":this._x=d*h*u+c*f*x,this._y=c*f*u+d*h*x,this._z=c*h*x-d*f*u,this._w=c*h*u-d*f*x;break;case"XZY":this._x=d*h*u-c*f*x,this._y=c*f*u-d*h*x,this._z=c*h*x+d*f*u,this._w=c*h*u+d*f*x;break;default:Ne("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(s-c)*f,this._z=(a-i)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(i+a)/f,this._z=(s+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(s-c)/f,this._x=(i+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-i)/f,this._x=(s+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(st(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+i*c-s*l,this._y=i*h+a*l+s*o-n*c,this._z=s*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t<=0)return this;if(t>=1)return this.copy(e);let n=e._x,i=e._y,s=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,i=-i,s=-s,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},k=class r{constructor(e=0,t=0,n=0){r.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(vd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(vd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*i-o*n),h=2*(o*t-s*i),u=2*(s*n-a*t);return this.x=t+l*c+a*u-o*h,this.y=n+l*h+o*c-s*u,this.z=i+l*u+s*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=i*l-s*o,this.y=s*a-n*l,this.z=n*o-i*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return jl.copy(this).projectOnVector(e),this.sub(jl)}reflect(e){return this.sub(jl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(st(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},jl=new k,vd=new nn,Ze=class r{constructor(e,t,n,i,s,a,o,l,c){r.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,a,o,l,c)}set(e,t,n,i,s,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=i,h[2]=o,h[3]=t,h[4]=s,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],x=n[8],g=i[0],m=i[3],p=i[6],y=i[1],v=i[4],M=i[7],T=i[2],_=i[5],E=i[8];return s[0]=a*g+o*y+l*T,s[3]=a*m+o*v+l*_,s[6]=a*p+o*M+l*E,s[1]=c*g+h*y+u*T,s[4]=c*m+h*v+u*_,s[7]=c*p+h*M+u*E,s[2]=d*g+f*y+x*T,s[5]=d*m+f*v+x*_,s[8]=d*p+f*M+x*E,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*s*h+n*o*l+i*s*c-i*a*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,d=o*l-h*s,f=c*s-a*l,x=t*u+n*d+i*f;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/x;return e[0]=u*g,e[1]=(i*c-h*n)*g,e[2]=(o*n-i*a)*g,e[3]=d*g,e[4]=(h*t-i*l)*g,e[5]=(i*s-o*t)*g,e[6]=f*g,e[7]=(n*l-c*t)*g,e[8]=(a*t-n*s)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-i*c,i*l,-i*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Yl.makeScale(e,t)),this}rotate(e){return this.premultiply(Yl.makeRotation(-e)),this}translate(e,t){return this.premultiply(Yl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Yl=new Ze,_d=new Ze().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Md=new Ze().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function sm(){let r={enabled:!0,workingColorSpace:an,spaces:{},convert:function(i,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===mt&&(i.r=Ui(i.r),i.g=Ui(i.g),i.b=Ui(i.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===mt&&(i.r=Ar(i.r),i.g=Ar(i.g),i.b=Ar(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Gi?va:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,a){return i.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,s){return Pr("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),r.workingToColorSpace(i,s)},toWorkingColorSpace:function(i,s){return Pr("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),r.colorSpaceToWorking(i,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return r.define({[an]:{primaries:e,whitePoint:n,transfer:va,toXYZ:_d,fromXYZ:Md,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ut},outputColorSpaceConfig:{drawingBufferColorSpace:Ut}},[Ut]:{primaries:e,whitePoint:n,transfer:mt,toXYZ:_d,fromXYZ:Md,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ut}}}),r}var ot=sm();function Ui(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function Ar(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var ur,Xo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ur===void 0&&(ur=Cr("canvas")),ur.width=e.width,ur.height=e.height;let i=ur.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=ur}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Cr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let a=0;a<s.length;a++)s[a]=Ui(s[a]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ui(t[n]/255)*255):t[n]=Ui(t[n]);return{data:t,width:e.width,height:e.height}}else return Ne("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},rm=0,Ir=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:rm++}),this.uuid=ni(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?s.push(Kl(i[a].image)):s.push(Kl(i[a]))}else s=Kl(i);n.url=s}return t||(e.images[this.uuid]=n),n}};function Kl(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Xo.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(Ne("Texture: Unable to serialize Texture."),{})}var am=0,Jl=new k,qt=class r extends fi{constructor(e=r.DEFAULT_IMAGE,t=r.DEFAULT_MAPPING,n=Hn,i=Hn,s=rn,a=ri,o=Un,l=ai,c=r.DEFAULT_ANISOTROPY,h=Gi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:am++}),this.uuid=ni(),this.name="",this.source=new Ir(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new nt(0,0),this.repeat=new nt(1,1),this.center=new nt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ze,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Jl).x}get height(){return this.source.getSize(Jl).y}get depth(){return this.source.getSize(Jl).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ne(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Ne(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Dh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case di:e.x=e.x-Math.floor(e.x);break;case Hn:e.x=e.x<0?0:1;break;case Tr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case di:e.y=e.y-Math.floor(e.y);break;case Hn:e.y=e.y<0?0:1;break;case Tr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};qt.DEFAULT_IMAGE=null;qt.DEFAULT_MAPPING=Dh;qt.DEFAULT_ANISOTROPY=1;var dt=class r{constructor(e=0,t=0,n=0,i=1){r.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,s,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],x=l[9],g=l[2],m=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-g)<.01&&Math.abs(x-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+g)<.1&&Math.abs(x+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(c+1)/2,M=(f+1)/2,T=(p+1)/2,_=(h+d)/4,E=(u+g)/4,I=(x+m)/4;return v>M&&v>T?v<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(v),i=_/n,s=E/n):M>T?M<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(M),n=_/i,s=I/i):T<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(T),n=E/s,i=I/s),this.set(n,i,s,t),this}let y=Math.sqrt((m-x)*(m-x)+(u-g)*(u-g)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(m-x)/y,this.y=(u-g)/y,this.z=(d-h)/y,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this.w=st(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this.w=st(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},jo=class extends fi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:rn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new dt(0,0,e,t),this.scissorTest=!1,this.viewport=new dt(0,0,e,t);let i={width:e,height:t,depth:n.depth},s=new qt(i);this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:rn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new Ir(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},pi=class extends jo{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Sa=class extends qt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=sn,this.minFilter=sn,this.wrapR=Hn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Yo=class extends qt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=sn,this.minFilter=sn,this.wrapR=Hn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Fn=class{constructor(e=new k(1/0,1/0,1/0),t=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Zn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Zn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Zn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Zn):Zn.fromBufferAttribute(s,a),Zn.applyMatrix4(e.matrixWorld),this.expandByPoint(Zn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),bo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),bo.copy(n.boundingBox)),bo.applyMatrix4(e.matrixWorld),this.union(bo)}let i=e.children;for(let s=0,a=i.length;s<a;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Zn),Zn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(la),yo.subVectors(this.max,la),dr.subVectors(e.a,la),fr.subVectors(e.b,la),pr.subVectors(e.c,la),Qi.subVectors(fr,dr),$i.subVectors(pr,fr),Ms.subVectors(dr,pr);let t=[0,-Qi.z,Qi.y,0,-$i.z,$i.y,0,-Ms.z,Ms.y,Qi.z,0,-Qi.x,$i.z,0,-$i.x,Ms.z,0,-Ms.x,-Qi.y,Qi.x,0,-$i.y,$i.x,0,-Ms.y,Ms.x,0];return!Zl(t,dr,fr,pr,yo)||(t=[1,0,0,0,1,0,0,0,1],!Zl(t,dr,fr,pr,yo))?!1:(vo.crossVectors(Qi,$i),t=[vo.x,vo.y,vo.z],Zl(t,dr,fr,pr,yo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Zn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Zn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Pi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Pi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Pi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Pi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Pi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Pi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Pi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Pi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Pi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Pi=[new k,new k,new k,new k,new k,new k,new k,new k],Zn=new k,bo=new Fn,dr=new k,fr=new k,pr=new k,Qi=new k,$i=new k,Ms=new k,la=new k,yo=new k,vo=new k,Ss=new k;function Zl(r,e,t,n,i){for(let s=0,a=r.length-3;s<=a;s+=3){Ss.fromArray(r,s);let o=i.x*Math.abs(Ss.x)+i.y*Math.abs(Ss.y)+i.z*Math.abs(Ss.z),l=e.dot(Ss),c=t.dot(Ss),h=n.dot(Ss);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var om=new Fn,ha=new k,Ql=new k,on=class{constructor(e=new k,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):om.setFromPoints(e).getCenter(n);let i=0;for(let s=0,a=e.length;s<a;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ha.subVectors(e,this.center);let t=ha.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(ha,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ql.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ha.copy(e.center).add(Ql)),this.expandByPoint(ha.copy(e.center).sub(Ql))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ii=new k,$l=new k,_o=new k,es=new k,eh=new k,Mo=new k,th=new k,Ds=class{constructor(e=new k,t=new k(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ii)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ii.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ii.copy(this.origin).addScaledVector(this.direction,t),Ii.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){$l.copy(e).add(t).multiplyScalar(.5),_o.copy(t).sub(e).normalize(),es.copy(this.origin).sub($l);let s=e.distanceTo(t)*.5,a=-this.direction.dot(_o),o=es.dot(this.direction),l=-es.dot(_o),c=es.lengthSq(),h=Math.abs(1-a*a),u,d,f,x;if(h>0)if(u=a*l-o,d=a*o-l,x=s*h,u>=0)if(d>=-x)if(d<=x){let g=1/h;u*=g,d*=g,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=s,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-s,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-x?(u=Math.max(0,-(-a*s+o)),d=u>0?-s:Math.min(Math.max(-s,-l),s),f=-u*u+d*(d+2*l)+c):d<=x?(u=0,d=Math.min(Math.max(-s,-l),s),f=d*(d+2*l)+c):(u=Math.max(0,-(a*s+o)),d=u>0?s:Math.min(Math.max(-s,-l),s),f=-u*u+d*(d+2*l)+c);else d=a>0?-s:s,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy($l).addScaledVector(_o,d),f}intersectSphere(e,t){Ii.subVectors(e.center,this.origin);let n=Ii.dot(this.direction),i=Ii.dot(Ii)-n*n,s=e.radius*e.radius;if(i>s)return null;let a=Math.sqrt(s-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,s,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,i=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,i=(e.min.x-d.x)*c),h>=0?(s=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(s=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||s>i||((s>n||isNaN(n))&&(n=s),(a<i||isNaN(i))&&(i=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Ii)!==null}intersectTriangle(e,t,n,i,s){eh.subVectors(t,e),Mo.subVectors(n,e),th.crossVectors(eh,Mo);let a=this.direction.dot(th),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;es.subVectors(this.origin,e);let l=o*this.direction.dot(Mo.crossVectors(es,Mo));if(l<0)return null;let c=o*this.direction.dot(eh.cross(es));if(c<0||l+c>a)return null;let h=-o*es.dot(th);return h<0?null:this.at(h/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Je=class r{constructor(e,t,n,i,s,a,o,l,c,h,u,d,f,x,g,m){r.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,a,o,l,c,h,u,d,f,x,g,m)}set(e,t,n,i,s,a,o,l,c,h,u,d,f,x,g,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=s,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=x,p[11]=g,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/mr.setFromMatrixColumn(e,0).length(),s=1/mr.setFromMatrixColumn(e,1).length(),a=1/mr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let d=a*h,f=a*u,x=o*h,g=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+x*c,t[5]=d-g*c,t[9]=-o*l,t[2]=g-d*c,t[6]=x+f*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*h,f=l*u,x=c*h,g=c*u;t[0]=d+g*o,t[4]=x*o-f,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=f*o-x,t[6]=g+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*h,f=l*u,x=c*h,g=c*u;t[0]=d-g*o,t[4]=-a*u,t[8]=x+f*o,t[1]=f+x*o,t[5]=a*h,t[9]=g-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*h,f=a*u,x=o*h,g=o*u;t[0]=l*h,t[4]=x*c-f,t[8]=d*c+g,t[1]=l*u,t[5]=g*c+d,t[9]=f*c-x,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,f=a*c,x=o*l,g=o*c;t[0]=l*h,t[4]=g-d*u,t[8]=x*u+f,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*u+x,t[10]=d-g*u}else if(e.order==="XZY"){let d=a*l,f=a*c,x=o*l,g=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+g,t[5]=a*h,t[9]=f*u-x,t[2]=x*u-f,t[6]=o*h,t[10]=g*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(cm,e,lm)}lookAt(e,t,n){let i=this.elements;return In.subVectors(e,t),In.lengthSq()===0&&(In.z=1),In.normalize(),ts.crossVectors(n,In),ts.lengthSq()===0&&(Math.abs(n.z)===1?In.x+=1e-4:In.z+=1e-4,In.normalize(),ts.crossVectors(n,In)),ts.normalize(),So.crossVectors(In,ts),i[0]=ts.x,i[4]=So.x,i[8]=In.x,i[1]=ts.y,i[5]=So.y,i[9]=In.y,i[2]=ts.z,i[6]=So.z,i[10]=In.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],x=n[2],g=n[6],m=n[10],p=n[14],y=n[3],v=n[7],M=n[11],T=n[15],_=i[0],E=i[4],I=i[8],A=i[12],S=i[1],P=i[5],F=i[9],U=i[13],q=i[2],X=i[6],W=i[10],V=i[14],B=i[3],Z=i[7],D=i[11],b=i[15];return s[0]=a*_+o*S+l*q+c*B,s[4]=a*E+o*P+l*X+c*Z,s[8]=a*I+o*F+l*W+c*D,s[12]=a*A+o*U+l*V+c*b,s[1]=h*_+u*S+d*q+f*B,s[5]=h*E+u*P+d*X+f*Z,s[9]=h*I+u*F+d*W+f*D,s[13]=h*A+u*U+d*V+f*b,s[2]=x*_+g*S+m*q+p*B,s[6]=x*E+g*P+m*X+p*Z,s[10]=x*I+g*F+m*W+p*D,s[14]=x*A+g*U+m*V+p*b,s[3]=y*_+v*S+M*q+T*B,s[7]=y*E+v*P+M*X+T*Z,s[11]=y*I+v*F+M*W+T*D,s[15]=y*A+v*U+M*V+T*b,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],x=e[3],g=e[7],m=e[11],p=e[15];return x*(+s*l*u-i*c*u-s*o*d+n*c*d+i*o*f-n*l*f)+g*(+t*l*f-t*c*d+s*a*d-i*a*f+i*c*h-s*l*h)+m*(+t*c*u-t*o*f-s*a*u+n*a*f+s*o*h-n*c*h)+p*(-i*o*h-t*l*u+t*o*d+i*a*u-n*a*d+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],x=e[12],g=e[13],m=e[14],p=e[15],y=u*m*c-g*d*c+g*l*f-o*m*f-u*l*p+o*d*p,v=x*d*c-h*m*c-x*l*f+a*m*f+h*l*p-a*d*p,M=h*g*c-x*u*c+x*o*f-a*g*f-h*o*p+a*u*p,T=x*u*l-h*g*l-x*o*d+a*g*d+h*o*m-a*u*m,_=t*y+n*v+i*M+s*T;if(_===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/_;return e[0]=y*E,e[1]=(g*d*s-u*m*s-g*i*f+n*m*f+u*i*p-n*d*p)*E,e[2]=(o*m*s-g*l*s+g*i*c-n*m*c-o*i*p+n*l*p)*E,e[3]=(u*l*s-o*d*s-u*i*c+n*d*c+o*i*f-n*l*f)*E,e[4]=v*E,e[5]=(h*m*s-x*d*s+x*i*f-t*m*f-h*i*p+t*d*p)*E,e[6]=(x*l*s-a*m*s-x*i*c+t*m*c+a*i*p-t*l*p)*E,e[7]=(a*d*s-h*l*s+h*i*c-t*d*c-a*i*f+t*l*f)*E,e[8]=M*E,e[9]=(x*u*s-h*g*s-x*n*f+t*g*f+h*n*p-t*u*p)*E,e[10]=(a*g*s-x*o*s+x*n*c-t*g*c-a*n*p+t*o*p)*E,e[11]=(h*o*s-a*u*s-h*n*c+t*u*c+a*n*f-t*o*f)*E,e[12]=T*E,e[13]=(h*g*i-x*u*i+x*n*d-t*g*d-h*n*m+t*u*m)*E,e[14]=(x*o*i-a*g*i-x*n*l+t*g*l+a*n*m-t*o*m)*E,e[15]=(a*u*i-h*o*i+h*n*l-t*u*l-a*n*d+t*o*d)*E,this}scale(e){let t=this.elements,n=e.x,i=e.y,s=e.z;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,a=e.x,o=e.y,l=e.z,c=s*a,h=s*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,a){return this.set(1,n,s,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,h=a+a,u=o+o,d=s*c,f=s*h,x=s*u,g=a*h,m=a*u,p=o*u,y=l*c,v=l*h,M=l*u,T=n.x,_=n.y,E=n.z;return i[0]=(1-(g+p))*T,i[1]=(f+M)*T,i[2]=(x-v)*T,i[3]=0,i[4]=(f-M)*_,i[5]=(1-(d+p))*_,i[6]=(m+y)*_,i[7]=0,i[8]=(x+v)*E,i[9]=(m-y)*E,i[10]=(1-(d+g))*E,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,s=mr.set(i[0],i[1],i[2]).length(),a=mr.set(i[4],i[5],i[6]).length(),o=mr.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),e.x=i[12],e.y=i[13],e.z=i[14],Qn.copy(this);let c=1/s,h=1/a,u=1/o;return Qn.elements[0]*=c,Qn.elements[1]*=c,Qn.elements[2]*=c,Qn.elements[4]*=h,Qn.elements[5]*=h,Qn.elements[6]*=h,Qn.elements[8]*=u,Qn.elements[9]*=u,Qn.elements[10]*=u,t.setFromRotationMatrix(Qn),n.x=s,n.y=a,n.z=o,this}makePerspective(e,t,n,i,s,a,o=ti,l=!1){let c=this.elements,h=2*s/(t-e),u=2*s/(n-i),d=(t+e)/(t-e),f=(n+i)/(n-i),x,g;if(l)x=s/(a-s),g=a*s/(a-s);else if(o===ti)x=-(a+s)/(a-s),g=-2*a*s/(a-s);else if(o===_a)x=-a/(a-s),g=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,s,a,o=ti,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-i),d=-(t+e)/(t-e),f=-(n+i)/(n-i),x,g;if(l)x=1/(a-s),g=a/(a-s);else if(o===ti)x=-2/(a-s),g=-(a+s)/(a-s);else if(o===_a)x=-1/(a-s),g=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=x,c[14]=g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},mr=new k,Qn=new Je,cm=new k(0,0,0),lm=new k(1,1,1),ts=new k,So=new k,In=new k,Sd=new Je,wd=new nn,si=class r{constructor(e=0,t=0,n=0,i=r.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,s=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(st(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-st(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(st(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-st(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(st(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-st(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Ne("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Sd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Sd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return wd.setFromEuler(this),this.setFromQuaternion(wd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};si.DEFAULT_ORDER="XYZ";var wa=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},hm=0,Ad=new k,xr=new nn,Li=new Je,wo=new k,ua=new k,um=new k,dm=new nn,Td=new k(1,0,0),Ed=new k(0,1,0),Cd=new k(0,0,1),Rd={type:"added"},fm={type:"removed"},gr={type:"childadded",child:null},nh={type:"childremoved",child:null},Et=class r extends fi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:hm++}),this.uuid=ni(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let e=new k,t=new si,n=new nn,i=new k(1,1,1);function s(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Je},normalMatrix:{value:new Ze}}),this.matrix=new Je,this.matrixWorld=new Je,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new wa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return xr.setFromAxisAngle(e,t),this.quaternion.multiply(xr),this}rotateOnWorldAxis(e,t){return xr.setFromAxisAngle(e,t),this.quaternion.premultiply(xr),this}rotateX(e){return this.rotateOnAxis(Td,e)}rotateY(e){return this.rotateOnAxis(Ed,e)}rotateZ(e){return this.rotateOnAxis(Cd,e)}translateOnAxis(e,t){return Ad.copy(e).applyQuaternion(this.quaternion),this.position.add(Ad.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Td,e)}translateY(e){return this.translateOnAxis(Ed,e)}translateZ(e){return this.translateOnAxis(Cd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Li.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?wo.copy(e):wo.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),ua.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Li.lookAt(ua,wo,this.up):Li.lookAt(wo,ua,this.up),this.quaternion.setFromRotationMatrix(Li),i&&(Li.extractRotation(i.matrixWorld),xr.setFromRotationMatrix(Li),this.quaternion.premultiply(xr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(tt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Rd),gr.child=e,this.dispatchEvent(gr),gr.child=null):tt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(fm),nh.child=e,this.dispatchEvent(nh),nh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Li.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Li.multiply(e.parent.matrixWorld)),e.applyMatrix4(Li),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Rd),gr.child=e,this.dispatchEvent(gr),gr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ua,e,um),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ua,dm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];s(e.shapes,u)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));i.material=o}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(s(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),f=a(e.animations),x=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),x.length>0&&(n.nodes=x)}return n.object=i,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};Et.DEFAULT_UP=new k(0,1,0);Et.DEFAULT_MATRIX_AUTO_UPDATE=!0;Et.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var $n=new k,Fi=new k,ih=new k,Di=new k,br=new k,yr=new k,Pd=new k,sh=new k,rh=new k,ah=new k,oh=new dt,ch=new dt,lh=new dt,ss=class r{constructor(e=new k,t=new k,n=new k){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),$n.subVectors(e,t),i.cross($n);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(e,t,n,i,s){$n.subVectors(i,t),Fi.subVectors(n,t),ih.subVectors(e,t);let a=$n.dot($n),o=$n.dot(Fi),l=$n.dot(ih),c=Fi.dot(Fi),h=Fi.dot(ih),u=a*c-o*o;if(u===0)return s.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,x=(a*h-o*l)*d;return s.set(1-f-x,x,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Di)===null?!1:Di.x>=0&&Di.y>=0&&Di.x+Di.y<=1}static getInterpolation(e,t,n,i,s,a,o,l){return this.getBarycoord(e,t,n,i,Di)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Di.x),l.addScaledVector(a,Di.y),l.addScaledVector(o,Di.z),l)}static getInterpolatedAttribute(e,t,n,i,s,a){return oh.setScalar(0),ch.setScalar(0),lh.setScalar(0),oh.fromBufferAttribute(e,t),ch.fromBufferAttribute(e,n),lh.fromBufferAttribute(e,i),a.setScalar(0),a.addScaledVector(oh,s.x),a.addScaledVector(ch,s.y),a.addScaledVector(lh,s.z),a}static isFrontFacing(e,t,n,i){return $n.subVectors(n,t),Fi.subVectors(e,t),$n.cross(Fi).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return $n.subVectors(this.c,this.b),Fi.subVectors(this.a,this.b),$n.cross(Fi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return r.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return r.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return r.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return r.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return r.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,s=this.c,a,o;br.subVectors(i,n),yr.subVectors(s,n),sh.subVectors(e,n);let l=br.dot(sh),c=yr.dot(sh);if(l<=0&&c<=0)return t.copy(n);rh.subVectors(e,i);let h=br.dot(rh),u=yr.dot(rh);if(h>=0&&u<=h)return t.copy(i);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(n).addScaledVector(br,a);ah.subVectors(e,s);let f=br.dot(ah),x=yr.dot(ah);if(x>=0&&f<=x)return t.copy(s);let g=f*c-l*x;if(g<=0&&c>=0&&x<=0)return o=c/(c-x),t.copy(n).addScaledVector(yr,o);let m=h*x-f*u;if(m<=0&&u-h>=0&&f-x>=0)return Pd.subVectors(s,i),o=(u-h)/(u-h+(f-x)),t.copy(i).addScaledVector(Pd,o);let p=1/(m+g+d);return a=g*p,o=d*p,t.copy(n).addScaledVector(br,a).addScaledVector(yr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Yf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ns={h:0,s:0,l:0},Ao={h:0,s:0,l:0};function hh(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+(e-r)*6*t:t<1/2?e:t<2/3?r+(e-r)*6*(2/3-t):r}var ze=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ut){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ot.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=ot.workingColorSpace){return this.r=e,this.g=t,this.b=n,ot.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=ot.workingColorSpace){if(e=Xh(e,1),t=st(t,0,1),n=st(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=hh(a,s,e+1/3),this.g=hh(a,s,e),this.b=hh(a,s,e-1/3)}return ot.colorSpaceToWorking(this,i),this}setStyle(e,t=Ut){function n(s){s!==void 0&&parseFloat(s)<1&&Ne("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:Ne("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);Ne("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ut){let n=Yf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ne("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ui(e.r),this.g=Ui(e.g),this.b=Ui(e.b),this}copyLinearToSRGB(e){return this.r=Ar(e.r),this.g=Ar(e.g),this.b=Ar(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ut){return ot.workingToColorSpace(dn.copy(this),e),Math.round(st(dn.r*255,0,255))*65536+Math.round(st(dn.g*255,0,255))*256+Math.round(st(dn.b*255,0,255))}getHexString(e=Ut){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ot.workingColorSpace){ot.workingToColorSpace(dn.copy(this),t);let n=dn.r,i=dn.g,s=dn.b,a=Math.max(n,i,s),o=Math.min(n,i,s),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(i-s)/u+(i<s?6:0);break;case i:l=(s-n)/u+2;break;case s:l=(n-i)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=ot.workingColorSpace){return ot.workingToColorSpace(dn.copy(this),t),e.r=dn.r,e.g=dn.g,e.b=dn.b,e}getStyle(e=Ut){ot.workingToColorSpace(dn.copy(this),e);let t=dn.r,n=dn.g,i=dn.b;return e!==Ut?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(ns),this.setHSL(ns.h+e,ns.s+t,ns.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ns),e.getHSL(Ao);let n=ba(ns.h,Ao.h,t),i=ba(ns.s,Ao.s,t),s=ba(ns.l,Ao.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},dn=new ze;ze.NAMES=Yf;var pm=0,wn=class extends fi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:pm++}),this.uuid=ni(),this.name="",this.type="Material",this.blending=Rs,this.side=ii,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ho,this.blendDst=Wo,this.blendEquation=rs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ze(0,0,0),this.blendAlpha=0,this.depthFunc=Ps,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=_h,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ts,this.stencilZFail=Ts,this.stencilZPass=Ts,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ne(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Ne(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Rs&&(n.blending=this.blending),this.side!==ii&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ho&&(n.blendSrc=this.blendSrc),this.blendDst!==Wo&&(n.blendDst=this.blendDst),this.blendEquation!==rs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ps&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==_h&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ts&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ts&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ts&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(t){let s=i(e.textures),a=i(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Dn=class extends wn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new si,this.combine=Fh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Bt=new k,To=new nt,mm=0,Gt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:mm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=qo,this.updateRanges=[],this.gpuType=qn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)To.fromBufferAttribute(this,t),To.applyMatrix3(e),this.setXY(t,To.x,To.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.applyMatrix3(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.applyMatrix4(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.applyNormalMatrix(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.transformDirection(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=ei(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=pt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ei(t,this.array)),t}setX(e,t){return this.normalized&&(t=pt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ei(t,this.array)),t}setY(e,t){return this.normalized&&(t=pt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ei(t,this.array)),t}setZ(e,t){return this.normalized&&(t=pt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ei(t,this.array)),t}setW(e,t){return this.normalized&&(t=pt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=pt(t,this.array),n=pt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=pt(t,this.array),n=pt(n,this.array),i=pt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e*=this.itemSize,this.normalized&&(t=pt(t,this.array),n=pt(n,this.array),i=pt(i,this.array),s=pt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==qo&&(e.usage=this.usage),e}};var Aa=class extends Gt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Ta=class extends Gt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var kt=class extends Gt{constructor(e,t,n){super(new Float32Array(e),t,n)}},xm=0,Gn=new Je,uh=new Et,vr=new k,Ln=new Fn,da=new Fn,$t=new k,en=class r extends fi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:xm++}),this.uuid=ni(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(qh(e)?Ta:Aa)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Ze().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Gn.makeRotationFromQuaternion(e),this.applyMatrix4(Gn),this}rotateX(e){return Gn.makeRotationX(e),this.applyMatrix4(Gn),this}rotateY(e){return Gn.makeRotationY(e),this.applyMatrix4(Gn),this}rotateZ(e){return Gn.makeRotationZ(e),this.applyMatrix4(Gn),this}translate(e,t,n){return Gn.makeTranslation(e,t,n),this.applyMatrix4(Gn),this}scale(e,t,n){return Gn.makeScale(e,t,n),this.applyMatrix4(Gn),this}lookAt(e){return uh.lookAt(e),uh.updateMatrix(),this.applyMatrix4(uh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(vr).negate(),this.translate(vr.x,vr.y,vr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,s=e.length;i<s;i++){let a=e[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new kt(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}e.length>t.count&&Ne("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Fn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){tt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let s=t[n];Ln.setFromBufferAttribute(s),this.morphTargetsRelative?($t.addVectors(this.boundingBox.min,Ln.min),this.boundingBox.expandByPoint($t),$t.addVectors(this.boundingBox.max,Ln.max),this.boundingBox.expandByPoint($t)):(this.boundingBox.expandByPoint(Ln.min),this.boundingBox.expandByPoint(Ln.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&tt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new on);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){tt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(e){let n=this.boundingSphere.center;if(Ln.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];da.setFromBufferAttribute(o),this.morphTargetsRelative?($t.addVectors(Ln.min,da.min),Ln.expandByPoint($t),$t.addVectors(Ln.max,da.max),Ln.expandByPoint($t)):(Ln.expandByPoint(da.min),Ln.expandByPoint(da.max))}Ln.getCenter(n);let i=0;for(let s=0,a=e.count;s<a;s++)$t.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared($t));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)$t.fromBufferAttribute(o,c),l&&(vr.fromBufferAttribute(e,c),$t.add(vr)),i=Math.max(i,n.distanceToSquared($t))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&tt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){tt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Gt(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let I=0;I<n.count;I++)o[I]=new k,l[I]=new k;let c=new k,h=new k,u=new k,d=new nt,f=new nt,x=new nt,g=new k,m=new k;function p(I,A,S){c.fromBufferAttribute(n,I),h.fromBufferAttribute(n,A),u.fromBufferAttribute(n,S),d.fromBufferAttribute(s,I),f.fromBufferAttribute(s,A),x.fromBufferAttribute(s,S),h.sub(c),u.sub(c),f.sub(d),x.sub(d);let P=1/(f.x*x.y-x.x*f.y);isFinite(P)&&(g.copy(h).multiplyScalar(x.y).addScaledVector(u,-f.y).multiplyScalar(P),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-x.x).multiplyScalar(P),o[I].add(g),o[A].add(g),o[S].add(g),l[I].add(m),l[A].add(m),l[S].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let I=0,A=y.length;I<A;++I){let S=y[I],P=S.start,F=S.count;for(let U=P,q=P+F;U<q;U+=3)p(e.getX(U+0),e.getX(U+1),e.getX(U+2))}let v=new k,M=new k,T=new k,_=new k;function E(I){T.fromBufferAttribute(i,I),_.copy(T);let A=o[I];v.copy(A),v.sub(T.multiplyScalar(T.dot(A))).normalize(),M.crossVectors(_,A);let P=M.dot(l[I])<0?-1:1;a.setXYZW(I,v.x,v.y,v.z,P)}for(let I=0,A=y.length;I<A;++I){let S=y[I],P=S.start,F=S.count;for(let U=P,q=P+F;U<q;U+=3)E(e.getX(U+0)),E(e.getX(U+1)),E(e.getX(U+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Gt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let i=new k,s=new k,a=new k,o=new k,l=new k,c=new k,h=new k,u=new k;if(e)for(let d=0,f=e.count;d<f;d+=3){let x=e.getX(d+0),g=e.getX(d+1),m=e.getX(d+2);i.fromBufferAttribute(t,x),s.fromBufferAttribute(t,g),a.fromBufferAttribute(t,m),h.subVectors(a,s),u.subVectors(i,s),h.cross(u),o.fromBufferAttribute(n,x),l.fromBufferAttribute(n,g),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)i.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,s),u.subVectors(i,s),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)$t.fromBufferAttribute(e,t),$t.normalize(),e.setXYZ(t,$t.x,$t.y,$t.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,x=0;for(let g=0,m=l.length;g<m;g++){o.isInterleavedBufferAttribute?f=l[g]*o.data.stride+o.offset:f=l[g]*h;for(let p=0;p<h;p++)d[x++]=c[f++]}return new Gt(d,h,u)}if(this.index===null)return Ne("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new r,n=this.index.array,i=this.attributes;for(let o in i){let l=i[o],c=e(l,n);t.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=e(d,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(i[l]=h,s=!0)}s&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(t))}let s=e.morphAttributes;for(let c in s){let h=[],u=s[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Id=new Je,ws=new Ds,Eo=new on,Ld=new k,Co=new k,Ro=new k,Po=new k,dh=new k,Io=new k,Fd=new k,Lo=new k,tn=class extends Et{constructor(e=new en,t=new Dn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){let o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let o=this.morphTargetInfluences;if(s&&o){Io.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=o[l],u=s[l];h!==0&&(dh.fromBufferAttribute(u,e),a?Io.addScaledVector(dh,h):Io.addScaledVector(dh.sub(t),h))}t.add(Io)}return t}raycast(e,t){let n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Eo.copy(n.boundingSphere),Eo.applyMatrix4(s),ws.copy(e.ray).recast(e.near),!(Eo.containsPoint(ws.origin)===!1&&(ws.intersectSphere(Eo,Ld)===null||ws.origin.distanceToSquared(Ld)>(e.far-e.near)**2))&&(Id.copy(s).invert(),ws.copy(e.ray).applyMatrix4(Id),!(n.boundingBox!==null&&ws.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ws)))}_computeIntersections(e,t,n){let i,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,d=s.groups,f=s.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,g=d.length;x<g;x++){let m=d[x],p=a[m.materialIndex],y=Math.max(m.start,f.start),v=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let M=y,T=v;M<T;M+=3){let _=o.getX(M),E=o.getX(M+1),I=o.getX(M+2);i=Fo(this,p,e,n,c,h,u,_,E,I),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let x=Math.max(0,f.start),g=Math.min(o.count,f.start+f.count);for(let m=x,p=g;m<p;m+=3){let y=o.getX(m),v=o.getX(m+1),M=o.getX(m+2);i=Fo(this,a,e,n,c,h,u,y,v,M),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let x=0,g=d.length;x<g;x++){let m=d[x],p=a[m.materialIndex],y=Math.max(m.start,f.start),v=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let M=y,T=v;M<T;M+=3){let _=M,E=M+1,I=M+2;i=Fo(this,p,e,n,c,h,u,_,E,I),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let x=Math.max(0,f.start),g=Math.min(l.count,f.start+f.count);for(let m=x,p=g;m<p;m+=3){let y=m,v=m+1,M=m+2;i=Fo(this,a,e,n,c,h,u,y,v,M),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}};function gm(r,e,t,n,i,s,a,o){let l;if(e.side===vn?l=n.intersectTriangle(a,s,i,!0,o):l=n.intersectTriangle(i,s,a,e.side===ii,o),l===null)return null;Lo.copy(o),Lo.applyMatrix4(r.matrixWorld);let c=t.ray.origin.distanceTo(Lo);return c<t.near||c>t.far?null:{distance:c,point:Lo.clone(),object:r}}function Fo(r,e,t,n,i,s,a,o,l,c){r.getVertexPosition(o,Co),r.getVertexPosition(l,Ro),r.getVertexPosition(c,Po);let h=gm(r,e,t,n,Co,Ro,Po,Fd);if(h){let u=new k;ss.getBarycoord(Fd,Co,Ro,Po,u),i&&(h.uv=ss.getInterpolatedAttribute(i,o,l,c,u,new nt)),s&&(h.uv1=ss.getInterpolatedAttribute(s,o,l,c,u,new nt)),a&&(h.normal=ss.getInterpolatedAttribute(a,o,l,c,u,new k),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new k,materialIndex:0};ss.getNormal(Co,Ro,Po,d.normal),h.face=d,h.barycoord=u}return h}var Nn=class r extends en{constructor(e=1,t=1,n=1,i=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:a};let o=this;i=Math.floor(i),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;x("z","y","x",-1,-1,n,t,e,a,s,0),x("z","y","x",1,-1,n,t,-e,a,s,1),x("x","z","y",1,1,e,n,t,i,a,2),x("x","z","y",1,-1,e,n,-t,i,a,3),x("x","y","z",1,-1,e,t,n,i,s,4),x("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new kt(c,3)),this.setAttribute("normal",new kt(h,3)),this.setAttribute("uv",new kt(u,2));function x(g,m,p,y,v,M,T,_,E,I,A){let S=M/E,P=T/I,F=M/2,U=T/2,q=_/2,X=E+1,W=I+1,V=0,B=0,Z=new k;for(let D=0;D<W;D++){let b=D*P-U;for(let H=0;H<X;H++){let ce=H*S-F;Z[g]=ce*y,Z[m]=b*v,Z[p]=q,c.push(Z.x,Z.y,Z.z),Z[g]=0,Z[m]=0,Z[p]=_>0?1:-1,h.push(Z.x,Z.y,Z.z),u.push(H/E),u.push(1-D/I),V+=1}}for(let D=0;D<I;D++)for(let b=0;b<E;b++){let H=d+b+X*D,ce=d+b+X*(D+1),be=d+(b+1)+X*(D+1),qe=d+(b+1)+X*D;l.push(H,ce,qe),l.push(ce,be,qe),B+=6}o.addGroup(f,B,A),f+=B,d+=V}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Ws(r){let e={};for(let t in r){e[t]={};for(let n in r[t]){let i=r[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(Ne("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function pn(r){let e={};for(let t=0;t<r.length;t++){let n=Ws(r[t]);for(let i in n)e[i]=n[i]}return e}function bm(r){let e=[];for(let t=0;t<r.length;t++)e.push(r[t].clone());return e}function jh(r){let e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ot.workingColorSpace}var Kf={clone:Ws,merge:pn},ym=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,vm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Wn=class extends wn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ym,this.fragmentShader=vm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ws(e.uniforms),this.uniformsGroups=bm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?t.uniforms[i]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[i]={type:"m4",value:a.toArray()}:t.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Ea=class extends Et{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Je,this.projectionMatrix=new Je,this.projectionMatrixInverse=new Je,this.coordinateSystem=ti,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},is=new k,Dd=new nt,Nd=new nt,zt=class extends Ea{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Fs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ga*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Fs*2*Math.atan(Math.tan(ga*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){is.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(is.x,is.y).multiplyScalar(-e/is.z),is.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(is.x,is.y).multiplyScalar(-e/is.z)}getViewSize(e,t){return this.getViewBounds(e,Dd,Nd),t.subVectors(Nd,Dd)}setViewOffset(e,t,n,i,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ga*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*i/l,t-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},_r=-90,Mr=1,Ko=class extends Et{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new zt(_r,Mr,e,t);i.layers=this.layers,this.add(i);let s=new zt(_r,Mr,e,t);s.layers=this.layers,this.add(s);let a=new zt(_r,Mr,e,t);a.layers=this.layers,this.add(a);let o=new zt(_r,Mr,e,t);o.layers=this.layers,this.add(o);let l=new zt(_r,Mr,e,t);l.layers=this.layers,this.add(l);let c=new zt(_r,Mr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,s,a,o,l]=t;for(let c of t)this.remove(c);if(e===ti)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===_a)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,s),e.setRenderTarget(n,1,i),e.render(t,a),e.setRenderTarget(n,2,i),e.render(t,o),e.setRenderTarget(n,3,i),e.render(t,l),e.setRenderTarget(n,4,i),e.render(t,c),n.texture.generateMipmaps=g,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},Ca=class extends qt{constructor(e=[],t=zs,n,i,s,a,o,l,c,h){super(e,t,n,i,s,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Jo=class extends pi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Ca(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Nn(5,5,5),s=new Wn({name:"CubemapFromEquirect",uniforms:Ws(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:vn,blending:Mi});s.uniforms.tEquirect.value=t;let a=new tn(i,s),o=t.minFilter;return t.minFilter===ri&&(t.minFilter=rn),new Ko(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(s)}},Vt=class extends Et{constructor(){super(),this.isGroup=!0,this.type="Group"}},_m={type:"move"},Lr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Vt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Vt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Vt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let g of e.hand.values()){let m=t.getJointPose(g,n),p=this._getHandJoint(c,g);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,x=.005;c.inputState.pinching&&d>f+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(_m)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Vt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var Ra=class extends Et{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new si,this.environmentIntensity=1,this.environmentRotation=new si,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Fr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=qo,this.updateRanges=[],this.version=0,this.uuid=ni()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,s=this.stride;i<s;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ni()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ni()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},yn=new k,Dr=class r{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)yn.fromBufferAttribute(this,t),yn.applyMatrix4(e),this.setXYZ(t,yn.x,yn.y,yn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)yn.fromBufferAttribute(this,t),yn.applyNormalMatrix(e),this.setXYZ(t,yn.x,yn.y,yn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)yn.fromBufferAttribute(this,t),yn.transformDirection(e),this.setXYZ(t,yn.x,yn.y,yn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=ei(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=pt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=pt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=pt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=pt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=pt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=ei(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=ei(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=ei(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=ei(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=pt(t,this.array),n=pt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=pt(t,this.array),n=pt(n,this.array),i=pt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=pt(t,this.array),n=pt(n,this.array),i=pt(i,this.array),s=pt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=s,this}clone(e){if(e===void 0){Ma("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return new Gt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new r(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Ma("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var Ud=new k,kd=new dt,Od=new dt,Mm=new k,Bd=new Je,Do=new k,fh=new on,zd=new Je,ph=new Ds,Xt=class extends tn{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=vh,this.bindMatrix=new Je,this.bindMatrixInverse=new Je,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Fn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Do),this.boundingBox.expandByPoint(Do)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new on),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Do),this.boundingSphere.expandByPoint(Do)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),fh.copy(this.boundingSphere),fh.applyMatrix4(i),e.ray.intersectsSphere(fh)!==!1&&(zd.copy(i).invert(),ph.copy(e.ray).applyMatrix4(zd),!(this.boundingBox!==null&&ph.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,ph)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new dt,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===vh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===If?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ne("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;kd.fromBufferAttribute(i.attributes.skinIndex,e),Od.fromBufferAttribute(i.attributes.skinWeight,e),Ud.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let s=0;s<4;s++){let a=Od.getComponent(s);if(a!==0){let o=kd.getComponent(s);Bd.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(Mm.copy(Ud).applyMatrix4(Bd),a)}}return t.applyMatrix4(this.bindMatrixInverse)}},as=class extends Et{constructor(){super(),this.isBone=!0,this.type="Bone"}},Nr=class extends qt{constructor(e=null,t=1,n=1,i,s,a,o,l,c=sn,h=sn,u,d){super(null,a,o,l,c,h,i,s,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Vd=new Je,Sm=new Je,mi=class r{constructor(e=[],t=[]){this.uuid=ni(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Ne("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Je)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Je;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let s=0,a=e.length;s<a;s++){let o=e[s]?e[s].matrixWorld:Sm;Vd.multiplyMatrices(o,t[s]),Vd.toArray(n,s*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new r(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Nr(t,e,e,Un,qn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let s=e.bones[n],a=t[s];a===void 0&&(Ne("Skeleton: No bone found with UUID:",s),a=new as),this.bones.push(a),this.boneInverses.push(new Je().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,s=t.length;i<s;i++){let a=t[i];e.bones.push(a.uuid);let o=n[i];e.boneInverses.push(o.toArray())}return e}},os=class extends Gt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Sr=new Je,Gd=new Je,No=[],Hd=new Fn,wm=new Je,fa=new tn,pa=new on,Pa=class extends tn{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new os(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,wm)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Fn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Sr),Hd.copy(e.boundingBox).applyMatrix4(Sr),this.boundingBox.union(Hd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new on),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Sr),pa.copy(e.boundingSphere).applyMatrix4(Sr),this.boundingSphere.union(pa)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,a=e*s+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(fa.geometry=this.geometry,fa.material=this.material,fa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),pa.copy(this.boundingSphere),pa.applyMatrix4(n),e.ray.intersectsSphere(pa)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,Sr),Gd.multiplyMatrices(n,Sr),fa.matrixWorld=Gd,fa.raycast(e,No);for(let a=0,o=No.length;a<o;a++){let l=No[a];l.instanceId=s,l.object=this,t.push(l)}No.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new os(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Nr(new Float32Array(i*this.count),i,this.count,Mc,qn));let s=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=i*e;s[l]=o,s.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},mh=new k,Am=new k,Tm=new Ze,hi=class{constructor(e=new k(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=mh.subVectors(n,t).cross(Am.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(mh),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Tm.getNormalMatrix(e),i=this.coplanarPoint(mh).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},As=new on,Em=new nt(.5,.5),Uo=new k,Ur=class{constructor(e=new hi,t=new hi,n=new hi,i=new hi,s=new hi,a=new hi){this.planes=[e,t,n,i,s,a]}set(e,t,n,i,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ti,n=!1){let i=this.planes,s=e.elements,a=s[0],o=s[1],l=s[2],c=s[3],h=s[4],u=s[5],d=s[6],f=s[7],x=s[8],g=s[9],m=s[10],p=s[11],y=s[12],v=s[13],M=s[14],T=s[15];if(i[0].setComponents(c-a,f-h,p-x,T-y).normalize(),i[1].setComponents(c+a,f+h,p+x,T+y).normalize(),i[2].setComponents(c+o,f+u,p+g,T+v).normalize(),i[3].setComponents(c-o,f-u,p-g,T-v).normalize(),n)i[4].setComponents(l,d,m,M).normalize(),i[5].setComponents(c-l,f-d,p-m,T-M).normalize();else if(i[4].setComponents(c-l,f-d,p-m,T-M).normalize(),t===ti)i[5].setComponents(c+l,f+d,p+m,T+M).normalize();else if(t===_a)i[5].setComponents(l,d,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),As.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),As.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(As)}intersectsSprite(e){As.center.set(0,0,0);let t=Em.distanceTo(e.center);return As.radius=.7071067811865476+t,As.applyMatrix4(e.matrixWorld),this.intersectsSphere(As)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Uo.x=i.normal.x>0?e.max.x:e.min.x,Uo.y=i.normal.y>0?e.max.y:e.min.y,Uo.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Uo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var kr=class extends wn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ze(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Zo=new k,Qo=new k,Wd=new Je,ma=new Ds,ko=new on,xh=new k,qd=new k,Ns=class extends Et{constructor(e=new en,t=new kr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,s=t.count;i<s;i++)Zo.fromBufferAttribute(t,i-1),Qo.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Zo.distanceTo(Qo);e.setAttribute("lineDistance",new kt(n,1))}else Ne("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ko.copy(n.boundingSphere),ko.applyMatrix4(i),ko.radius+=s,e.ray.intersectsSphere(ko)===!1)return;Wd.copy(i).invert(),ma.copy(e.ray).applyMatrix4(Wd);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,a.start),x=Math.min(h.count,a.start+a.count);for(let g=f,m=x-1;g<m;g+=c){let p=h.getX(g),y=h.getX(g+1),v=Oo(this,e,ma,l,p,y,g);v&&t.push(v)}if(this.isLineLoop){let g=h.getX(x-1),m=h.getX(f),p=Oo(this,e,ma,l,g,m,x-1);p&&t.push(p)}}else{let f=Math.max(0,a.start),x=Math.min(d.count,a.start+a.count);for(let g=f,m=x-1;g<m;g+=c){let p=Oo(this,e,ma,l,g,g+1,g);p&&t.push(p)}if(this.isLineLoop){let g=Oo(this,e,ma,l,x-1,f,x-1);g&&t.push(g)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){let o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function Oo(r,e,t,n,i,s,a){let o=r.geometry.attributes.position;if(Zo.fromBufferAttribute(o,i),Qo.fromBufferAttribute(o,s),t.distanceSqToSegment(Zo,Qo,xh,qd)>n)return;xh.applyMatrix4(r.matrixWorld);let c=e.ray.origin.distanceTo(xh);if(!(c<e.near||c>e.far))return{distance:c,point:qd.clone().applyMatrix4(r.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:r}}var Xd=new k,jd=new k,Ia=class extends Ns{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,s=t.count;i<s;i+=2)Xd.fromBufferAttribute(t,i),jd.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Xd.distanceTo(jd);e.setAttribute("lineDistance",new kt(n,1))}else Ne("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},La=class extends Ns{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Or=class extends wn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ze(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Yd=new Je,Mh=new Ds,Bo=new on,zo=new k,Fa=class extends Et{constructor(e=new en,t=new Or){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Bo.copy(n.boundingSphere),Bo.applyMatrix4(i),Bo.radius+=s,e.ray.intersectsSphere(Bo)===!1)return;Yd.copy(i).invert(),Mh.copy(e.ray).applyMatrix4(Yd);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let x=d,g=f;x<g;x++){let m=c.getX(x);zo.fromBufferAttribute(u,m),Kd(zo,m,l,i,e,t,this)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let x=d,g=f;x<g;x++)zo.fromBufferAttribute(u,x),Kd(zo,x,l,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){let o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function Kd(r,e,t,n,i,s,a){let o=Mh.distanceSqToPoint(r);if(o<t){let l=new k;Mh.closestPointToPoint(r,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;s.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Da=class extends qt{constructor(e,t,n,i,s,a,o,l,c){super(e,t,n,i,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Na=class extends qt{constructor(e,t,n=us,i,s,a,o=sn,l=sn,c,h=Er,u=1){if(h!==Er&&h!==Hr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,i,s,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ir(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Ua=class extends qt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var cs=class r extends en{constructor(e=1,t=1,n=1,i=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};let c=this;i=Math.floor(i),s=Math.floor(s);let h=[],u=[],d=[],f=[],x=0,g=[],m=n/2,p=0;y(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new kt(u,3)),this.setAttribute("normal",new kt(d,3)),this.setAttribute("uv",new kt(f,2));function y(){let M=new k,T=new k,_=0,E=(t-e)/n;for(let I=0;I<=s;I++){let A=[],S=I/s,P=S*(t-e)+e;for(let F=0;F<=i;F++){let U=F/i,q=U*l+o,X=Math.sin(q),W=Math.cos(q);T.x=P*X,T.y=-S*n+m,T.z=P*W,u.push(T.x,T.y,T.z),M.set(X,E,W).normalize(),d.push(M.x,M.y,M.z),f.push(U,1-S),A.push(x++)}g.push(A)}for(let I=0;I<i;I++)for(let A=0;A<s;A++){let S=g[A][I],P=g[A+1][I],F=g[A+1][I+1],U=g[A][I+1];(e>0||A!==0)&&(h.push(S,P,U),_+=3),(t>0||A!==s-1)&&(h.push(P,F,U),_+=3)}c.addGroup(p,_,0),p+=_}function v(M){let T=x,_=new nt,E=new k,I=0,A=M===!0?e:t,S=M===!0?1:-1;for(let F=1;F<=i;F++)u.push(0,m*S,0),d.push(0,S,0),f.push(.5,.5),x++;let P=x;for(let F=0;F<=i;F++){let q=F/i*l+o,X=Math.cos(q),W=Math.sin(q);E.x=A*W,E.y=m*S,E.z=A*X,u.push(E.x,E.y,E.z),d.push(0,S,0),_.x=X*.5+.5,_.y=W*.5*S+.5,f.push(_.x,_.y),x++}for(let F=0;F<i;F++){let U=T+F,q=P+F;M===!0?h.push(q,q+1,U):h.push(q+1,q,U),I+=3}c.addGroup(p,I,M===!0?1:2),p+=I}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var ls=class r extends en{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let s=e/2,a=t/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,u=e/o,d=t/l,f=[],x=[],g=[],m=[];for(let p=0;p<h;p++){let y=p*d-a;for(let v=0;v<c;v++){let M=v*u-s;x.push(M,-y,0),g.push(0,0,1),m.push(v/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let y=0;y<o;y++){let v=y+c*p,M=y+c*(p+1),T=y+1+c*(p+1),_=y+1+c*p;f.push(v,M,_),f.push(M,T,_)}this.setIndex(f),this.setAttribute("position",new kt(x,3)),this.setAttribute("normal",new kt(g,3)),this.setAttribute("uv",new kt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.widthSegments,e.heightSegments)}};var ka=class r extends en{constructor(e=1,t=32,n=16,i=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new k,d=new k,f=[],x=[],g=[],m=[];for(let p=0;p<=n;p++){let y=[],v=p/n,M=0;p===0&&a===0?M=.5/t:p===n&&l===Math.PI&&(M=-.5/t);for(let T=0;T<=t;T++){let _=T/t;u.x=-e*Math.cos(i+_*s)*Math.sin(a+v*o),u.y=e*Math.cos(a+v*o),u.z=e*Math.sin(i+_*s)*Math.sin(a+v*o),x.push(u.x,u.y,u.z),d.copy(u).normalize(),g.push(d.x,d.y,d.z),m.push(_+M,1-v),y.push(c++)}h.push(y)}for(let p=0;p<n;p++)for(let y=0;y<t;y++){let v=h[p][y+1],M=h[p][y],T=h[p+1][y],_=h[p+1][y+1];(p!==0||a>0)&&f.push(v,M,_),(p!==n-1||l<Math.PI)&&f.push(M,T,_)}this.setIndex(f),this.setAttribute("position",new kt(x,3)),this.setAttribute("normal",new kt(g,3)),this.setAttribute("uv",new kt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var xi=class extends wn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ze(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Gh,this.normalScale=new nt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new si,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},An=class extends xi{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new nt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return st(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ze(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ze(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ze(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var $o=class extends wn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Uf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ec=class extends wn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Vo(r,e){return!r||r.constructor===e?r:typeof e.BYTES_PER_ELEMENT=="number"?new e(r):Array.prototype.slice.call(r)}function Cm(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function Rm(r){function e(i,s){return r[i]-r[s]}let t=r.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function Jd(r,e,t){let n=r.length,i=new r.constructor(n);for(let s=0,a=0;a!==n;++s){let o=t[s]*e;for(let l=0;l!==e;++l)i[a++]=r[o+l]}return i}function Jf(r,e,t,n){let i=1,s=r[0];for(;s!==void 0&&s[n]===void 0;)s=r[i++];if(s===void 0)return;let a=s[n];if(a!==void 0)if(Array.isArray(a))do a=s[n],a!==void 0&&(e.push(s.time),t.push(...a)),s=r[i++];while(s!==void 0);else if(a.toArray!==void 0)do a=s[n],a!==void 0&&(e.push(s.time),a.toArray(t,t.length)),s=r[i++];while(s!==void 0);else do a=s[n],a!==void 0&&(e.push(s.time),t.push(a)),s=r[i++];while(s!==void 0)}var ki=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];e:{t:{let a;n:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=i,i=t[++n],e<i)break t}a=t.length;break n}if(!(e>=s)){let o=t[1];e<o&&(n=2,s=o);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=s,s=t[--n-1],e>=s)break t}a=n,n=0;break n}break e}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let a=0;a!==i;++a)t[a]=n[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},tc=class extends ki{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Es,endingEnd:Es}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,a=e+1,o=i[s],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case Cs:s=e,o=2*t-n;break;case ya:s=i.length-2,o=t+i[s]-i[s+1];break;default:s=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Cs:a=e,l=2*n-t;break;case ya:a=1,l=n+i[1]-i[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,x=(n-t)/(i-t),g=x*x,m=g*x,p=-d*m+2*d*g-d*x,y=(1+d)*m+(-1.5-2*d)*g+(-.5+d)*x+1,v=(-1-f)*m+(1.5+f)*g+.5*x,M=f*m-f*g;for(let T=0;T!==o;++T)s[T]=p*a[h+T]+y*a[c+T]+v*a[l+T]+M*a[u+T];return s}},Oa=class extends ki{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(i-t),u=1-h;for(let d=0;d!==o;++d)s[d]=a[c+d]*u+a[l+d]*h;return s}},nc=class extends ki{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},Tn=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Vo(t,this.TimeBufferType),this.values=Vo(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Vo(e.times,Array),values:Vo(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new nc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Oa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new tc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Is:t=this.InterpolantFactoryMethodDiscrete;break;case Ls:t=this.InterpolantFactoryMethodLinear;break;case Go:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ne("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Is;case this.InterpolantFactoryMethodLinear:return Ls;case this.InterpolantFactoryMethodSmooth:return Go}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,s=0,a=i-1;for(;s!==i&&n[s]<e;)++s;for(;a!==-1&&n[a]>t;)--a;if(++a,s!==0||a!==i){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(tt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,s=n.length;s===0&&(tt("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){tt("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){tt("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(i!==void 0&&Cm(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){tt("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Go,s=e.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(i)l=!0;else{let u=o*n,d=u-n,f=u+n;for(let x=0;x!==n;++x){let g=t[u+x];if(g!==t[d+x]||g!==t[f+x]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*n,d=a*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++a}}if(s>0){e[a]=e[s];for(let o=s*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};Tn.prototype.ValueTypeName="";Tn.prototype.TimeBufferType=Float32Array;Tn.prototype.ValueBufferType=Float32Array;Tn.prototype.DefaultInterpolation=Ls;var Oi=class extends Tn{constructor(e,t,n){super(e,t,n)}};Oi.prototype.ValueTypeName="bool";Oi.prototype.ValueBufferType=Array;Oi.prototype.DefaultInterpolation=Is;Oi.prototype.InterpolantFactoryMethodLinear=void 0;Oi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ba=class extends Tn{constructor(e,t,n,i){super(e,t,n,i)}};Ba.prototype.ValueTypeName="color";var gi=class extends Tn{constructor(e,t,n,i){super(e,t,n,i)}};gi.prototype.ValueTypeName="number";var ic=class extends ki{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(i-t),c=e*o;for(let h=c+o;c!==h;c+=4)nn.slerpFlat(s,0,a,c-o,a,c,l);return s}},bi=class extends Tn{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new ic(this.times,this.values,this.getValueSize(),e)}};bi.prototype.ValueTypeName="quaternion";bi.prototype.InterpolantFactoryMethodSmooth=void 0;var Bi=class extends Tn{constructor(e,t,n){super(e,t,n)}};Bi.prototype.ValueTypeName="string";Bi.prototype.ValueBufferType=Array;Bi.prototype.DefaultInterpolation=Is;Bi.prototype.InterpolantFactoryMethodLinear=void 0;Bi.prototype.InterpolantFactoryMethodSmooth=void 0;var yi=class extends Tn{constructor(e,t,n,i){super(e,t,n,i)}};yi.prototype.ValueTypeName="vector";var Us=class{constructor(e="",t=-1,n=[],i=tl){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=ni(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(Im(n[a]).scale(i));let s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s.userData=JSON.parse(e.userData||"{}"),s}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let s=0,a=n.length;s!==a;++s)t.push(Tn.toJSON(n[s]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let s=t.length,a=[];for(let o=0;o<s;o++){let l=[],c=[];l.push((o+s-1)%s,o,(o+1)%s),c.push(0,1,0);let h=Rm(l);l=Jd(l,1,h),c=Jd(c,1,h),!i&&l[0]===0&&(l.push(s),c.push(c[0])),a.push(new gi(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},s=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){let c=e[o],h=c.name.match(s);if(h&&h.length>1){let u=h[1],d=i[u];d||(i[u]=d=[]),d.push(c)}}let a=[];for(let o in i)a.push(this.CreateFromMorphTargetSequence(o,i[o],t,n));return a}static parseAnimation(e,t){if(Ne("AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return tt("AnimationClip: No animation in JSONLoader data."),null;let n=function(u,d,f,x,g){if(f.length!==0){let m=[],p=[];Jf(f,m,p,x),m.length!==0&&g.push(new u(d,m,p))}},i=[],s=e.name||"default",a=e.fps||30,o=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let u=0;u<c.length;u++){let d=c[u].keys;if(!(!d||d.length===0))if(d[0].morphTargets){let f={},x;for(x=0;x<d.length;x++)if(d[x].morphTargets)for(let g=0;g<d[x].morphTargets.length;g++)f[d[x].morphTargets[g]]=-1;for(let g in f){let m=[],p=[];for(let y=0;y!==d[x].morphTargets.length;++y){let v=d[x];m.push(v.time),p.push(v.morphTarget===g?1:0)}i.push(new gi(".morphTargetInfluence["+g+"]",m,p))}l=f.length*a}else{let f=".bones["+t[u].name+"]";n(yi,f+".position",d,"pos",i),n(bi,f+".quaternion",d,"rot",i),n(yi,f+".scale",d,"scl",i)}}return i.length===0?null:new this(s,l,i,o)}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let s=this.tracks[n];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Pm(r){switch(r.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return gi;case"vector":case"vector2":case"vector3":case"vector4":return yi;case"color":return Ba;case"quaternion":return bi;case"bool":case"boolean":return Oi;case"string":return Bi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+r)}function Im(r){if(r.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Pm(r.type);if(r.times===void 0){let t=[],n=[];Jf(r.keys,t,n,"value"),r.times=t,r.values=n}return e.parse!==void 0?e.parse(r):new e(r.name,r.times,r.values,r.interpolation)}var ui={enabled:!1,files:{},add:function(r,e){this.enabled!==!1&&(this.files[r]=e)},get:function(r){if(this.enabled!==!1)return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}},sc=class{constructor(e,t,n){let i=this,s=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,s===!1&&i.onStart!==void 0&&i.onStart(h,a,o),s=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],x=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Zf=new sc,vi=class{constructor(e){this.manager=e!==void 0?e:Zf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};vi.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ni={},Sh=class extends Error{constructor(e,t){super(e),this.response=t}},Br=class extends vi{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=ui.get(`file:${e}`);if(s!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0),s;if(Ni[e]!==void 0){Ni[e].push({onLoad:t,onProgress:n,onError:i});return}Ni[e]=[],Ni[e].push({onLoad:t,onProgress:n,onError:i});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Ne("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=Ni[e],u=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,x=f!==0,g=0,m=new ReadableStream({start(p){y();function y(){u.read().then(({done:v,value:M})=>{if(v)p.close();else{g+=M.byteLength;let T=new ProgressEvent("progress",{lengthComputable:x,loaded:g,total:f});for(let _=0,E=h.length;_<E;_++){let I=h[_];I.onProgress&&I.onProgress(T)}p.enqueue(M),y()}},v=>{p.error(v)})}}});return new Response(m)}else throw new Sh(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o==="")return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(o),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(x=>f.decode(x))}}}).then(c=>{ui.add(`file:${e}`,c);let h=Ni[e];delete Ni[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onLoad&&f.onLoad(c)}}).catch(c=>{let h=Ni[e];if(h===void 0)throw this.manager.itemError(e),c;delete Ni[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var wr=new WeakMap,rc=class extends vi{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=ui.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0);else{let u=wr.get(a);u===void 0&&(u=[],wr.set(a,u)),u.push({onLoad:t,onError:i})}return a}let o=Cr("img");function l(){h(),t&&t(this);let u=wr.get(this)||[];for(let d=0;d<u.length;d++){let f=u[d];f.onLoad&&f.onLoad(this)}wr.delete(this),s.manager.itemEnd(e)}function c(u){h(),i&&i(u),ui.remove(`image:${e}`);let d=wr.get(this)||[];for(let f=0;f<d.length;f++){let x=d[f];x.onError&&x.onError(u)}wr.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),ui.add(`image:${e}`,o),s.manager.itemStart(e),o.src=e,o}};var ks=class extends vi{constructor(e){super(e)}load(e,t,n,i){let s=new qt,a=new rc(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){s.image=o,s.needsUpdate=!0,t!==void 0&&t(s)},n,i),s}},Os=class extends Et{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ze(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},za=class extends Os{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Et.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ze(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},gh=new Je,Zd=new k,Qd=new k,Va=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new nt(512,512),this.mapType=ai,this.map=null,this.mapPass=null,this.matrix=new Je,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ur,this._frameExtents=new nt(1,1),this._viewportCount=1,this._viewports=[new dt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Zd.setFromMatrixPosition(e.matrixWorld),t.position.copy(Zd),Qd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Qd),t.updateMatrixWorld(),gh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(gh,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(gh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},wh=class extends Va{constructor(){super(new zt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Fs*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,s=e.distance||t.far;(n!==t.fov||i!==t.aspect||s!==t.far)&&(t.fov=n,t.aspect=i,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Ga=class extends Os{constructor(e,t,n=0,i=Math.PI/3,s=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Et.DEFAULT_UP),this.updateMatrix(),this.target=new Et,this.distance=n,this.angle=i,this.penumbra=s,this.decay=a,this.map=null,this.shadow=new wh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},$d=new Je,xa=new k,bh=new k,Ah=class extends Va{constructor(){super(new zt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new nt(4,2),this._viewportCount=6,this._viewports=[new dt(2,1,1,1),new dt(0,1,1,1),new dt(3,1,1,1),new dt(1,1,1,1),new dt(3,0,1,1),new dt(1,0,1,1)],this._cubeDirections=[new k(1,0,0),new k(-1,0,0),new k(0,0,1),new k(0,0,-1),new k(0,1,0),new k(0,-1,0)],this._cubeUps=[new k(0,1,0),new k(0,1,0),new k(0,1,0),new k(0,1,0),new k(0,0,1),new k(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),xa.setFromMatrixPosition(e.matrixWorld),n.position.copy(xa),bh.copy(n.position),bh.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(bh),n.updateMatrixWorld(),i.makeTranslation(-xa.x,-xa.y,-xa.z),$d.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix($d,n.coordinateSystem,n.reversedDepth)}},Ha=class extends Os{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Ah}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Bs=class extends Ea{constructor(e=-1,t=1,n=1,i=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-e,a=n+e,o=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Th=class extends Va{constructor(){super(new Bs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},hs=class extends Os{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Et.DEFAULT_UP),this.updateMatrix(),this.target=new Et,this.shadow=new Th}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var zi=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var yh=new WeakMap,Wa=class extends vi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Ne("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Ne("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=ui.get(`image-bitmap:${e}`);if(a!==void 0){if(s.manager.itemStart(e),a.then){a.then(c=>{if(yh.has(a)===!0)i&&i(yh.get(a)),s.manager.itemError(e),s.manager.itemEnd(e);else return t&&t(c),s.manager.itemEnd(e),c});return}return setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0),a}let o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(c){return ui.add(`image-bitmap:${e}`,c),t&&t(c),s.manager.itemEnd(e),c}).catch(function(c){i&&i(c),yh.set(l,c),ui.remove(`image-bitmap:${e}`),s.manager.itemError(e),s.manager.itemEnd(e)});ui.add(`image-bitmap:${e}`,l),s.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var ac=class extends zt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var oc=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let i,s,a;switch(t){case"quaternion":i=this._slerp,s=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":i=this._select,s=this._select,a=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:i=this._lerp,s=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=s,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,i=this.valueSize,s=e*i+i,a=this.cumulativeWeight;if(a===0){for(let o=0;o!==i;++o)n[s+o]=n[o];a=t}else{a+=t;let o=t/a;this._mixBufferRegion(n,s,0,o,i)}this.cumulativeWeight=a}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,i,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,i=e*t+t,s=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,s<1){let l=t*this._origIndex;this._mixBufferRegion(n,i,l,1-s,t)}a>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(n[l]!==n[l+t]){o.setValue(n,i);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,i=n*this._origIndex;e.getValue(t,i);for(let s=n,a=i;s!==a;++s)t[s]=t[i+s%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,i,s){if(i>=.5)for(let a=0;a!==s;++a)e[t+a]=e[n+a]}_slerp(e,t,n,i){nn.slerpFlat(e,t,e,t,e,n,i)}_slerpAdditive(e,t,n,i,s){let a=this._workIndex*s;nn.multiplyQuaternionsFlat(e,a,e,t,e,n),nn.slerpFlat(e,t,e,t,e,a,i)}_lerp(e,t,n,i,s){let a=1-i;for(let o=0;o!==s;++o){let l=t+o;e[l]=e[l]*a+e[n+o]*i}}_lerpAdditive(e,t,n,i,s){for(let a=0;a!==s;++a){let o=t+a;e[o]=e[o]+e[n+a]*i}}},Yh="\\[\\]\\.:\\/",Lm=new RegExp("["+Yh+"]","g"),Kh="[^"+Yh+"]",Fm="[^"+Yh.replace("\\.","")+"]",Dm=/((?:WC+[\/:])*)/.source.replace("WC",Kh),Nm=/(WCOD+)?/.source.replace("WCOD",Fm),Um=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Kh),km=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Kh),Om=new RegExp("^"+Dm+Nm+Um+km+"$"),Bm=["material","materials","bones","map"],Eh=class{constructor(e,t,n){let i=n||vt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},vt=class r{constructor(e,t,n){this.path=t,this.parsedPath=n||r.parseTrackName(t),this.node=r.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new r.Composite(e,t,n):new r(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Lm,"")}static parseTrackName(e){let t=Om.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);Bm.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,s=t.propertyIndex;if(e||(e=r.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ne("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){tt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){tt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){tt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){tt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){tt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){tt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){tt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[i];if(a===void 0){let c=t.nodeName;tt("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){tt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){tt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};vt.Composite=Eh;vt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};vt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};vt.prototype.GetterByBindingType=[vt.prototype._getValue_direct,vt.prototype._getValue_array,vt.prototype._getValue_arrayElement,vt.prototype._getValue_toArray];vt.prototype.SetterByBindingTypeAndVersioning=[[vt.prototype._setValue_direct,vt.prototype._setValue_direct_setNeedsUpdate,vt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_array,vt.prototype._setValue_array_setNeedsUpdate,vt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_arrayElement,vt.prototype._setValue_arrayElement_setNeedsUpdate,vt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_fromArray,vt.prototype._setValue_fromArray_setNeedsUpdate,vt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var cc=class{constructor(e,t,n=null,i=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=i;let s=t.tracks,a=s.length,o=new Array(a),l={endingStart:Es,endingEnd:Es};for(let c=0;c!==a;++c){let h=s[c].createInterpolant(null);o[c]=h,h.settings=l}this._interpolantSettings=l,this._interpolants=o,this._propertyBindings=new Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=Ff,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let i=this._clip.duration,s=e._clip.duration,a=s/i,o=i/s;e.warp(1,a,t),this.warp(o,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let i=this._mixer,s=i.time,a=this.timeScale,o=this._timeScaleInterpolant;o===null&&(o=i._lendControlInterpolant(),this._timeScaleInterpolant=o);let l=o.parameterPositions,c=o.sampleValues;return l[0]=s,l[1]=s+n,c[0]=e/a,c[1]=t/a,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,i){if(!this.enabled){this._updateWeight(e);return}let s=this._startTime;if(s!==null){let l=(e-s)*n;l<0||n===0?t=0:(this._startTime=null,t=n*l)}t*=this._updateTimeScale(e);let a=this._updateTime(t),o=this._updateWeight(e);if(o>0){let l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case Nf:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(a),c[h].accumulateAdditive(o);break;case tl:default:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(a),c[h].accumulate(i,o)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t)}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,i=this.time+e,s=this._loopCount,a=n===Df;if(e===0)return s===-1?i:a&&(s&1)===1?t-i:i;if(n===Lf){s===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(i>=t)i=t;else if(i<0)i=0;else{this.time=i;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(s===-1&&(e>=0?(s=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),i>=t||i<0){let o=Math.floor(i/t);i-=t*o,s+=Math.abs(o);let l=this.repetitions-s;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=e>0?t:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){let c=e<0;this._setEndings(c,!c,a)}else this._setEndings(!1,!1,a);this._loopCount=s,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:o})}}else this.time=i;if(a&&(s&1)===1)return t-i}return i}_setEndings(e,t,n){let i=this._interpolantSettings;n?(i.endingStart=Cs,i.endingEnd=Cs):(e?i.endingStart=this.zeroSlopeAtStart?Cs:Es:i.endingStart=ya,t?i.endingEnd=this.zeroSlopeAtEnd?Cs:Es:i.endingEnd=ya)}_scheduleFading(e,t,n){let i=this._mixer,s=i.time,a=this._weightInterpolant;a===null&&(a=i._lendControlInterpolant(),this._weightInterpolant=a);let o=a.parameterPositions,l=a.sampleValues;return o[0]=s,l[0]=t,o[1]=s+e,l[1]=n,this}},zm=new Float32Array(1),qa=class extends fi{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(e,t){let n=e._localRoot||this._root,i=e._clip.tracks,s=i.length,a=e._propertyBindings,o=e._interpolants,l=n.uuid,c=this._bindingsByRootAndName,h=c[l];h===void 0&&(h={},c[l]=h);for(let u=0;u!==s;++u){let d=i[u],f=d.name,x=h[f];if(x!==void 0)++x.referenceCount,a[u]=x;else{if(x=a[u],x!==void 0){x._cacheIndex===null&&(++x.referenceCount,this._addInactiveBinding(x,l,f));continue}let g=t&&t._propertyBindings[u].binding.parsedPath;x=new oc(vt.create(n,f,g),d.ValueTypeName,d.getValueSize()),++x.referenceCount,this._addInactiveBinding(x,l,f),a[u]=x}o[u].resultBuffer=x.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,i=e._clip.uuid,s=this._actionsByClip[i];this._bindAction(e,s&&s.knownActions[0]),this._addInactiveAction(e,i,n)}let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let s=t[n];s.useCount++===0&&(this._lendBinding(s),s.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let s=t[n];--s.useCount===0&&(s.restoreOriginalState(),this._takeBackBinding(s))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let i=this._actions,s=this._actionsByClip,a=s[t];if(a===void 0)a={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,s[t]=a;else{let o=a.knownActions;e._byClipCacheIndex=o.length,o.push(e)}e._cacheIndex=i.length,i.push(e),a.actionByRoot[n]=e}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],i=e._cacheIndex;n._cacheIndex=i,t[i]=n,t.pop(),e._cacheIndex=null;let s=e._clip.uuid,a=this._actionsByClip,o=a[s],l=o.knownActions,c=l[l.length-1],h=e._byClipCacheIndex;c._byClipCacheIndex=h,l[h]=c,l.pop(),e._byClipCacheIndex=null;let u=o.actionByRoot,d=(e._localRoot||this._root).uuid;delete u[d],l.length===0&&delete a[s],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let s=t[n];--s.referenceCount===0&&this._removeInactiveBinding(s)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,i=this._nActiveActions++,s=t[i];e._cacheIndex=i,t[i]=e,s._cacheIndex=n,t[n]=s}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,i=--this._nActiveActions,s=t[i];e._cacheIndex=i,t[i]=e,s._cacheIndex=n,t[n]=s}_addInactiveBinding(e,t,n){let i=this._bindingsByRootAndName,s=this._bindings,a=i[t];a===void 0&&(a={},i[t]=a),a[n]=e,e._cacheIndex=s.length,s.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,i=n.rootNode.uuid,s=n.path,a=this._bindingsByRootAndName,o=a[i],l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),delete o[s],Object.keys(o).length===0&&delete a[i]}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,i=this._nActiveBindings++,s=t[i];e._cacheIndex=i,t[i]=e,s._cacheIndex=n,t[n]=s}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,i=--this._nActiveBindings,s=t[i];e._cacheIndex=i,t[i]=e,s._cacheIndex=n,t[n]=s}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new Oa(new Float32Array(2),new Float32Array(2),1,zm),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,i=--this._nActiveControlInterpolants,s=t[i];e.__cacheIndex=i,t[i]=e,s.__cacheIndex=n,t[n]=s}clipAction(e,t,n){let i=t||this._root,s=i.uuid,a=typeof e=="string"?Us.findByName(i,e):e,o=a!==null?a.uuid:e,l=this._actionsByClip[o],c=null;if(n===void 0&&(a!==null?n=a.blendMode:n=tl),l!==void 0){let u=l.actionByRoot[s];if(u!==void 0&&u.blendMode===n)return u;c=l.knownActions[0],a===null&&(a=c._clip)}if(a===null)return null;let h=new cc(this,a,t,n);return this._bindAction(h,c),this._addInactiveAction(h,o,s),h}existingAction(e,t){let n=t||this._root,i=n.uuid,s=typeof e=="string"?Us.findByName(n,e):e,a=s?s.uuid:e,o=this._actionsByClip[a];return o!==void 0&&o.actionByRoot[i]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,i=this.time+=e,s=Math.sign(e),a=this._accuIndex^=1;for(let c=0;c!==n;++c)t[c]._update(i,e,s,a);let o=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)o[c].apply(a);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,i=this._actionsByClip,s=i[n];if(s!==void 0){let a=s.knownActions;for(let o=0,l=a.length;o!==l;++o){let c=a[o];this._deactivateAction(c);let h=c._cacheIndex,u=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,u._cacheIndex=h,t[h]=u,t.pop(),this._removeInactiveBindingsForAction(c)}delete i[n]}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let a in n){let o=n[a].actionByRoot,l=o[t];l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}let i=this._bindingsByRootAndName,s=i[t];if(s!==void 0)for(let a in s){let o=s[a];o.restoreOriginalState(),this._removeInactiveBinding(o)}}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}};function Jh(r,e,t,n){let i=Vm(n);switch(t){case Bh:return r*e;case Mc:return r*e/i.components*i.byteLength;case Sc:return r*e/i.components*i.byteLength;case wc:return r*e*2/i.components*i.byteLength;case Ac:return r*e*2/i.components*i.byteLength;case zh:return r*e*3/i.components*i.byteLength;case Un:return r*e*4/i.components*i.byteLength;case Tc:return r*e*4/i.components*i.byteLength;case ja:case Ya:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case Ka:case Ja:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Cc:case Pc:return Math.max(r,16)*Math.max(e,8)/4;case Ec:case Rc:return Math.max(r,8)*Math.max(e,8)/2;case Ic:case Lc:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case Fc:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Dc:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Nc:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case Uc:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case kc:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case Oc:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case Bc:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case zc:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case Vc:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case Gc:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case Hc:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case Wc:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case qc:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case Xc:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case jc:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case Yc:case Kc:case Jc:return Math.ceil(r/4)*Math.ceil(e/4)*16;case Zc:case Qc:return Math.ceil(r/4)*Math.ceil(e/4)*8;case $c:case el:return Math.ceil(r/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Vm(r){switch(r){case ai:case Nh:return{byteLength:1,components:1};case Vr:case Uh:case Hs:return{byteLength:2,components:1};case vc:case _c:return{byteLength:2,components:4};case us:case yc:case qn:return{byteLength:4,components:1};case kh:case Oh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"181"}}));typeof window<"u"&&(window.__THREE__?Ne("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="181");function vp(){let r=null,e=!1,t=null,n=null;function i(s,a){t(s,a),n=r.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=r.requestAnimationFrame(i),e=!0)},stop:function(){r.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){r=s}}}function Hm(r){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,u=c.byteLength,d=r.createBuffer();r.bindBuffer(l,d),r.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=r.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=r.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=r.HALF_FLOAT:f=r.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=r.SHORT;else if(c instanceof Uint32Array)f=r.UNSIGNED_INT;else if(c instanceof Int32Array)f=r.INT;else if(c instanceof Int8Array)f=r.BYTE;else if(c instanceof Uint8Array)f=r.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){let h=l.array,u=l.updateRanges;if(r.bindBuffer(c,o),u.length===0)r.bufferSubData(c,0,h);else{u.sort((f,x)=>f.start-x.start);let d=0;for(let f=1;f<u.length;f++){let x=u[d],g=u[f];g.start<=x.start+x.count+1?x.count=Math.max(x.count,g.start+g.count-x.start):(++d,u[d]=g)}u.length=d+1;for(let f=0,x=u.length;f<x;f++){let g=u[f];r.bufferSubData(c,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(r.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:i,remove:s,update:a}}var Wm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,qm=`#ifdef USE_ALPHAHASH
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
#endif`,Xm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,jm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ym=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Km=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Jm=`#ifdef USE_AOMAP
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
#endif`,Zm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Qm=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,$m=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ex=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,tx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,nx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ix=`#ifdef USE_IRIDESCENCE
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
#endif`,sx=`#ifdef USE_BUMPMAP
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
#endif`,rx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ax=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ox=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,cx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,lx=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,hx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,ux=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,dx=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,fx=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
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
} // validated`,px=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,mx=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,xx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,gx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,bx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,yx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,vx="gl_FragColor = linearToOutputTexel( gl_FragColor );",_x=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Mx=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Sx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,wx=`#ifdef USE_ENVMAP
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
#endif`,Tx=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Ex=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Cx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Rx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Px=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ix=`#ifdef USE_GRADIENTMAP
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
}`,Lx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Fx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Dx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Nx=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,Ux=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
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
	#endif
#endif`,kx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ox=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Bx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,zx=`varying vec3 vViewPosition;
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
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,Gx=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
	vec3 f0 = material.specularColor;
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 uv = vec2( roughness, dotNV );
	return texture2D( dfgLUT, uv ).rg;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = DFGApprox( vec3(0.0, 0.0, 1.0), vec3(sqrt(1.0 - dotNV * dotNV), 0.0, dotNV), material.roughness );
	vec2 dfgL = DFGApprox( vec3(0.0, 0.0, 1.0), vec3(sqrt(1.0 - dotNL * dotNL), 0.0, dotNL), material.roughness );
	vec3 FssEss_V = material.specularColor * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColor * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColor + ( 1.0 - material.specularColor ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Hx=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Wx=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,qx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Xx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,jx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Yx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Kx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Jx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Zx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Qx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,$x=`#if defined( USE_POINTS_UV )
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
#endif`,eg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,tg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ng=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ig=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,sg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,rg=`#ifdef USE_MORPHTARGETS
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
#endif`,ag=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,og=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,cg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,lg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ug=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,dg=`#ifdef USE_NORMALMAP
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
#endif`,fg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,pg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,mg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,xg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,gg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,bg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,yg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,vg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,_g=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Mg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Sg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,wg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ag=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Tg=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,Eg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,Cg=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,Rg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Pg=`#ifdef USE_SKINNING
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
#endif`,Ig=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Lg=`#ifdef USE_SKINNING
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
#endif`,Fg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Dg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ng=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ug=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,kg=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Og=`#ifdef USE_TRANSMISSION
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
#endif`,Bg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Hg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Wg=`uniform sampler2D t2D;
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
}`,qg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Xg=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Yg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Kg=`#include <common>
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
}`,Jg=`#if DEPTH_PACKING == 3200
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
}`,Zg=`#define DISTANCE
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
}`,Qg=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,$g=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,eb=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tb=`uniform float scale;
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
}`,nb=`uniform vec3 diffuse;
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
}`,ib=`#include <common>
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
}`,sb=`uniform vec3 diffuse;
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
}`,rb=`#define LAMBERT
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
}`,ab=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,ob=`#define MATCAP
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
}`,cb=`#define MATCAP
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
}`,lb=`#define NORMAL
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
}`,hb=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,ub=`#define PHONG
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
}`,db=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,fb=`#define STANDARD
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
}`,pb=`#define STANDARD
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
#include <packing>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,mb=`#define TOON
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
}`,xb=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,gb=`uniform float size;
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
}`,bb=`uniform vec3 diffuse;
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
}`,yb=`#include <common>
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
}`,vb=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,_b=`uniform float rotation;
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
}`,Mb=`uniform vec3 diffuse;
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
}`,$e={alphahash_fragment:Wm,alphahash_pars_fragment:qm,alphamap_fragment:Xm,alphamap_pars_fragment:jm,alphatest_fragment:Ym,alphatest_pars_fragment:Km,aomap_fragment:Jm,aomap_pars_fragment:Zm,batching_pars_vertex:Qm,batching_vertex:$m,begin_vertex:ex,beginnormal_vertex:tx,bsdfs:nx,iridescence_fragment:ix,bumpmap_pars_fragment:sx,clipping_planes_fragment:rx,clipping_planes_pars_fragment:ax,clipping_planes_pars_vertex:ox,clipping_planes_vertex:cx,color_fragment:lx,color_pars_fragment:hx,color_pars_vertex:ux,color_vertex:dx,common:fx,cube_uv_reflection_fragment:px,defaultnormal_vertex:mx,displacementmap_pars_vertex:xx,displacementmap_vertex:gx,emissivemap_fragment:bx,emissivemap_pars_fragment:yx,colorspace_fragment:vx,colorspace_pars_fragment:_x,envmap_fragment:Mx,envmap_common_pars_fragment:Sx,envmap_pars_fragment:wx,envmap_pars_vertex:Ax,envmap_physical_pars_fragment:Ux,envmap_vertex:Tx,fog_vertex:Ex,fog_pars_vertex:Cx,fog_fragment:Rx,fog_pars_fragment:Px,gradientmap_pars_fragment:Ix,lightmap_pars_fragment:Lx,lights_lambert_fragment:Fx,lights_lambert_pars_fragment:Dx,lights_pars_begin:Nx,lights_toon_fragment:kx,lights_toon_pars_fragment:Ox,lights_phong_fragment:Bx,lights_phong_pars_fragment:zx,lights_physical_fragment:Vx,lights_physical_pars_fragment:Gx,lights_fragment_begin:Hx,lights_fragment_maps:Wx,lights_fragment_end:qx,logdepthbuf_fragment:Xx,logdepthbuf_pars_fragment:jx,logdepthbuf_pars_vertex:Yx,logdepthbuf_vertex:Kx,map_fragment:Jx,map_pars_fragment:Zx,map_particle_fragment:Qx,map_particle_pars_fragment:$x,metalnessmap_fragment:eg,metalnessmap_pars_fragment:tg,morphinstance_vertex:ng,morphcolor_vertex:ig,morphnormal_vertex:sg,morphtarget_pars_vertex:rg,morphtarget_vertex:ag,normal_fragment_begin:og,normal_fragment_maps:cg,normal_pars_fragment:lg,normal_pars_vertex:hg,normal_vertex:ug,normalmap_pars_fragment:dg,clearcoat_normal_fragment_begin:fg,clearcoat_normal_fragment_maps:pg,clearcoat_pars_fragment:mg,iridescence_pars_fragment:xg,opaque_fragment:gg,packing:bg,premultiplied_alpha_fragment:yg,project_vertex:vg,dithering_fragment:_g,dithering_pars_fragment:Mg,roughnessmap_fragment:Sg,roughnessmap_pars_fragment:wg,shadowmap_pars_fragment:Ag,shadowmap_pars_vertex:Tg,shadowmap_vertex:Eg,shadowmask_pars_fragment:Cg,skinbase_vertex:Rg,skinning_pars_vertex:Pg,skinning_vertex:Ig,skinnormal_vertex:Lg,specularmap_fragment:Fg,specularmap_pars_fragment:Dg,tonemapping_fragment:Ng,tonemapping_pars_fragment:Ug,transmission_fragment:kg,transmission_pars_fragment:Og,uv_pars_fragment:Bg,uv_pars_vertex:zg,uv_vertex:Vg,worldpos_vertex:Gg,background_vert:Hg,background_frag:Wg,backgroundCube_vert:qg,backgroundCube_frag:Xg,cube_vert:jg,cube_frag:Yg,depth_vert:Kg,depth_frag:Jg,distanceRGBA_vert:Zg,distanceRGBA_frag:Qg,equirect_vert:$g,equirect_frag:eb,linedashed_vert:tb,linedashed_frag:nb,meshbasic_vert:ib,meshbasic_frag:sb,meshlambert_vert:rb,meshlambert_frag:ab,meshmatcap_vert:ob,meshmatcap_frag:cb,meshnormal_vert:lb,meshnormal_frag:hb,meshphong_vert:ub,meshphong_frag:db,meshphysical_vert:fb,meshphysical_frag:pb,meshtoon_vert:mb,meshtoon_frag:xb,points_vert:gb,points_frag:bb,shadow_vert:yb,shadow_frag:vb,sprite_vert:_b,sprite_frag:Mb},_e={common:{diffuse:{value:new ze(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ze}},envmap:{envMap:{value:null},envMapRotation:{value:new Ze},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ze},normalScale:{value:new nt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ze(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ze(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0},uvTransform:{value:new Ze}},sprite:{diffuse:{value:new ze(16777215)},opacity:{value:1},center:{value:new nt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}}},wi={basic:{uniforms:pn([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.fog]),vertexShader:$e.meshbasic_vert,fragmentShader:$e.meshbasic_frag},lambert:{uniforms:pn([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new ze(0)}}]),vertexShader:$e.meshlambert_vert,fragmentShader:$e.meshlambert_frag},phong:{uniforms:pn([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new ze(0)},specular:{value:new ze(1118481)},shininess:{value:30}}]),vertexShader:$e.meshphong_vert,fragmentShader:$e.meshphong_frag},standard:{uniforms:pn([_e.common,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.roughnessmap,_e.metalnessmap,_e.fog,_e.lights,{emissive:{value:new ze(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag},toon:{uniforms:pn([_e.common,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.gradientmap,_e.fog,_e.lights,{emissive:{value:new ze(0)}}]),vertexShader:$e.meshtoon_vert,fragmentShader:$e.meshtoon_frag},matcap:{uniforms:pn([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,{matcap:{value:null}}]),vertexShader:$e.meshmatcap_vert,fragmentShader:$e.meshmatcap_frag},points:{uniforms:pn([_e.points,_e.fog]),vertexShader:$e.points_vert,fragmentShader:$e.points_frag},dashed:{uniforms:pn([_e.common,_e.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$e.linedashed_vert,fragmentShader:$e.linedashed_frag},depth:{uniforms:pn([_e.common,_e.displacementmap]),vertexShader:$e.depth_vert,fragmentShader:$e.depth_frag},normal:{uniforms:pn([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,{opacity:{value:1}}]),vertexShader:$e.meshnormal_vert,fragmentShader:$e.meshnormal_frag},sprite:{uniforms:pn([_e.sprite,_e.fog]),vertexShader:$e.sprite_vert,fragmentShader:$e.sprite_frag},background:{uniforms:{uvTransform:{value:new Ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$e.background_vert,fragmentShader:$e.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ze}},vertexShader:$e.backgroundCube_vert,fragmentShader:$e.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$e.cube_vert,fragmentShader:$e.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$e.equirect_vert,fragmentShader:$e.equirect_frag},distanceRGBA:{uniforms:pn([_e.common,_e.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$e.distanceRGBA_vert,fragmentShader:$e.distanceRGBA_frag},shadow:{uniforms:pn([_e.lights,_e.fog,{color:{value:new ze(0)},opacity:{value:1}}]),vertexShader:$e.shadow_vert,fragmentShader:$e.shadow_frag}};wi.physical={uniforms:pn([wi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ze},clearcoatNormalScale:{value:new nt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ze},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ze},sheen:{value:0},sheenColor:{value:new ze(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ze},transmissionSamplerSize:{value:new nt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ze},attenuationDistance:{value:0},attenuationColor:{value:new ze(0)},specularColor:{value:new ze(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ze},anisotropyVector:{value:new nt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ze}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag};var nl={r:0,b:0,g:0},qs=new si,Sb=new Je;function wb(r,e,t,n,i,s,a){let o=new ze(0),l=s===!0?0:1,c,h,u=null,d=0,f=null;function x(v){let M=v.isScene===!0?v.background:null;return M&&M.isTexture&&(M=(v.backgroundBlurriness>0?t:e).get(M)),M}function g(v){let M=!1,T=x(v);T===null?p(o,l):T&&T.isColor&&(p(T,1),M=!0);let _=r.xr.getEnvironmentBlendMode();_==="additive"?n.buffers.color.setClear(0,0,0,1,a):_==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(r.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function m(v,M){let T=x(M);T&&(T.isCubeTexture||T.mapping===Xa)?(h===void 0&&(h=new tn(new Nn(1,1,1),new Wn({name:"BackgroundCubeMaterial",uniforms:Ws(wi.backgroundCube.uniforms),vertexShader:wi.backgroundCube.vertexShader,fragmentShader:wi.backgroundCube.fragmentShader,side:vn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(_,E,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),qs.copy(M.backgroundRotation),qs.x*=-1,qs.y*=-1,qs.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(qs.y*=-1,qs.z*=-1),h.material.uniforms.envMap.value=T,h.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Sb.makeRotationFromEuler(qs)),h.material.toneMapped=ot.getTransfer(T.colorSpace)!==mt,(u!==T||d!==T.version||f!==r.toneMapping)&&(h.material.needsUpdate=!0,u=T,d=T.version,f=r.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):T&&T.isTexture&&(c===void 0&&(c=new tn(new ls(2,2),new Wn({name:"BackgroundMaterial",uniforms:Ws(wi.background.uniforms),vertexShader:wi.background.vertexShader,fragmentShader:wi.background.fragmentShader,side:ii,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=T,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=ot.getTransfer(T.colorSpace)!==mt,T.matrixAutoUpdate===!0&&T.updateMatrix(),c.material.uniforms.uvTransform.value.copy(T.matrix),(u!==T||d!==T.version||f!==r.toneMapping)&&(c.material.needsUpdate=!0,u=T,d=T.version,f=r.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function p(v,M){v.getRGB(nl,jh(r)),n.buffers.color.setClear(nl.r,nl.g,nl.b,M,a)}function y(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(v,M=1){o.set(v),l=M,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(v){l=v,p(o,l)},render:g,addToRenderList:m,dispose:y}}function Ab(r,e){let t=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=d(null),s=i,a=!1;function o(S,P,F,U,q){let X=!1,W=u(U,F,P);s!==W&&(s=W,c(s.object)),X=f(S,U,F,q),X&&x(S,U,F,q),q!==null&&e.update(q,r.ELEMENT_ARRAY_BUFFER),(X||a)&&(a=!1,M(S,P,F,U),q!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(q).buffer))}function l(){return r.createVertexArray()}function c(S){return r.bindVertexArray(S)}function h(S){return r.deleteVertexArray(S)}function u(S,P,F){let U=F.wireframe===!0,q=n[S.id];q===void 0&&(q={},n[S.id]=q);let X=q[P.id];X===void 0&&(X={},q[P.id]=X);let W=X[U];return W===void 0&&(W=d(l()),X[U]=W),W}function d(S){let P=[],F=[],U=[];for(let q=0;q<t;q++)P[q]=0,F[q]=0,U[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:F,attributeDivisors:U,object:S,attributes:{},index:null}}function f(S,P,F,U){let q=s.attributes,X=P.attributes,W=0,V=F.getAttributes();for(let B in V)if(V[B].location>=0){let D=q[B],b=X[B];if(b===void 0&&(B==="instanceMatrix"&&S.instanceMatrix&&(b=S.instanceMatrix),B==="instanceColor"&&S.instanceColor&&(b=S.instanceColor)),D===void 0||D.attribute!==b||b&&D.data!==b.data)return!0;W++}return s.attributesNum!==W||s.index!==U}function x(S,P,F,U){let q={},X=P.attributes,W=0,V=F.getAttributes();for(let B in V)if(V[B].location>=0){let D=X[B];D===void 0&&(B==="instanceMatrix"&&S.instanceMatrix&&(D=S.instanceMatrix),B==="instanceColor"&&S.instanceColor&&(D=S.instanceColor));let b={};b.attribute=D,D&&D.data&&(b.data=D.data),q[B]=b,W++}s.attributes=q,s.attributesNum=W,s.index=U}function g(){let S=s.newAttributes;for(let P=0,F=S.length;P<F;P++)S[P]=0}function m(S){p(S,0)}function p(S,P){let F=s.newAttributes,U=s.enabledAttributes,q=s.attributeDivisors;F[S]=1,U[S]===0&&(r.enableVertexAttribArray(S),U[S]=1),q[S]!==P&&(r.vertexAttribDivisor(S,P),q[S]=P)}function y(){let S=s.newAttributes,P=s.enabledAttributes;for(let F=0,U=P.length;F<U;F++)P[F]!==S[F]&&(r.disableVertexAttribArray(F),P[F]=0)}function v(S,P,F,U,q,X,W){W===!0?r.vertexAttribIPointer(S,P,F,q,X):r.vertexAttribPointer(S,P,F,U,q,X)}function M(S,P,F,U){g();let q=U.attributes,X=F.getAttributes(),W=P.defaultAttributeValues;for(let V in X){let B=X[V];if(B.location>=0){let Z=q[V];if(Z===void 0&&(V==="instanceMatrix"&&S.instanceMatrix&&(Z=S.instanceMatrix),V==="instanceColor"&&S.instanceColor&&(Z=S.instanceColor)),Z!==void 0){let D=Z.normalized,b=Z.itemSize,H=e.get(Z);if(H===void 0)continue;let ce=H.buffer,be=H.type,qe=H.bytesPerElement,j=be===r.INT||be===r.UNSIGNED_INT||Z.gpuType===yc;if(Z.isInterleavedBufferAttribute){let K=Z.data,ne=K.stride,Ee=Z.offset;if(K.isInstancedInterleavedBuffer){for(let ve=0;ve<B.locationSize;ve++)p(B.location+ve,K.meshPerAttribute);S.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let ve=0;ve<B.locationSize;ve++)m(B.location+ve);r.bindBuffer(r.ARRAY_BUFFER,ce);for(let ve=0;ve<B.locationSize;ve++)v(B.location+ve,b/B.locationSize,be,D,ne*qe,(Ee+b/B.locationSize*ve)*qe,j)}else{if(Z.isInstancedBufferAttribute){for(let K=0;K<B.locationSize;K++)p(B.location+K,Z.meshPerAttribute);S.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let K=0;K<B.locationSize;K++)m(B.location+K);r.bindBuffer(r.ARRAY_BUFFER,ce);for(let K=0;K<B.locationSize;K++)v(B.location+K,b/B.locationSize,be,D,b*qe,b/B.locationSize*K*qe,j)}}else if(W!==void 0){let D=W[V];if(D!==void 0)switch(D.length){case 2:r.vertexAttrib2fv(B.location,D);break;case 3:r.vertexAttrib3fv(B.location,D);break;case 4:r.vertexAttrib4fv(B.location,D);break;default:r.vertexAttrib1fv(B.location,D)}}}}y()}function T(){I();for(let S in n){let P=n[S];for(let F in P){let U=P[F];for(let q in U)h(U[q].object),delete U[q];delete P[F]}delete n[S]}}function _(S){if(n[S.id]===void 0)return;let P=n[S.id];for(let F in P){let U=P[F];for(let q in U)h(U[q].object),delete U[q];delete P[F]}delete n[S.id]}function E(S){for(let P in n){let F=n[P];if(F[S.id]===void 0)continue;let U=F[S.id];for(let q in U)h(U[q].object),delete U[q];delete F[S.id]}}function I(){A(),a=!0,s!==i&&(s=i,c(s.object))}function A(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:I,resetDefaultState:A,dispose:T,releaseStatesOfGeometry:_,releaseStatesOfProgram:E,initAttributes:g,enableAttribute:m,disableUnusedAttributes:y}}function Tb(r,e,t){let n;function i(c){n=c}function s(c,h){r.drawArrays(n,c,h),t.update(h,n,1)}function a(c,h,u){u!==0&&(r.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function o(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let f=0;for(let x=0;x<u;x++)f+=h[x];t.update(f,n,1)}function l(c,h,u,d){if(u===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let x=0;x<c.length;x++)a(c[x],h[x],d[x]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let x=0;for(let g=0;g<u;g++)x+=h[g]*d[g];t.update(x,n,1)}}this.setMode=i,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Eb(r,e,t,n){let i;function s(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let E=e.get("EXT_texture_filter_anisotropic");i=r.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(E){return!(E!==Un&&n.convert(E)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(E){let I=E===Hs&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(E!==ai&&n.convert(E)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==qn&&!I)}function l(E){if(E==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Ne("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),x=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=r.getParameter(r.MAX_TEXTURE_SIZE),m=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),p=r.getParameter(r.MAX_VERTEX_ATTRIBS),y=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),v=r.getParameter(r.MAX_VARYING_VECTORS),M=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),T=x>0,_=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:x,maxTextureSize:g,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:y,maxVaryings:v,maxFragmentUniforms:M,vertexTextures:T,maxSamples:_}}function Cb(r){let e=this,t=null,n=0,i=!1,s=!1,a=new hi,o=new Ze,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let x=u.clippingPlanes,g=u.clipIntersection,m=u.clipShadows,p=r.get(u);if(!i||x===null||x.length===0||s&&!m)s?h(null):c();else{let y=s?0:n,v=y*4,M=p.clippingState||null;l.value=M,M=h(x,d,v,f);for(let T=0;T!==v;++T)M[T]=t[T];p.clippingState=M,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,x){let g=u!==null?u.length:0,m=null;if(g!==0){if(m=l.value,x!==!0||m===null){let p=f+g*4,y=d.matrixWorldInverse;o.getNormalMatrix(y),(m===null||m.length<p)&&(m=new Float32Array(p));for(let v=0,M=f;v!==g;++v,M+=4)a.copy(u[v]).applyMatrix4(y,o),a.normal.toArray(m,M),m[M+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,m}}function Rb(r){let e=new WeakMap;function t(a,o){return o===xc?a.mapping=zs:o===gc&&(a.mapping=Vs),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===xc||o===gc)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new Jo(l.height);return c.fromEquirectangularTexture(r,a),e.set(a,c),a.addEventListener("dispose",i),t(c.texture,a.mapping)}else return null}}return a}function i(a){let o=a.target;o.removeEventListener("dispose",i);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}var ds=4,Qf=[.125,.215,.35,.446,.526,.582],js=20,Pb=256,Qa=new Bs,$f=new ze,Zh=null,Qh=0,$h=0,eu=!1,Ib=new k,sl=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,i=100,s={}){let{size:a=256,position:o=Ib}=s;Zh=this._renderer.getRenderTarget(),Qh=this._renderer.getActiveCubeFace(),$h=this._renderer.getActiveMipmapLevel(),eu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,i,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=np(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=tp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(Zh,Qh,$h),this._renderer.xr.enabled=eu,e.scissorTest=!1,qr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===zs||e.mapping===Vs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Zh=this._renderer.getRenderTarget(),Qh=this._renderer.getActiveCubeFace(),$h=this._renderer.getActiveMipmapLevel(),eu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:rn,minFilter:rn,generateMipmaps:!1,type:Hs,format:Un,colorSpace:an,depthBuffer:!1},i=ep(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ep(e,t,n);let{_lodMax:s}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=Lb(s)),this._blurMaterial=Db(s,e,t),this._ggxMaterial=Fb(s,e,t)}return i}_compileMaterial(e){let t=new tn(new en,e);this._renderer.compile(t,Qa)}_sceneToCubeUV(e,t,n,i,s){let l=new zt(90,1,t,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor($f),u.toneMapping=Vi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(i),u.clearDepth(),u.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new tn(new Nn,new Dn({name:"PMREM.Background",side:vn,depthWrite:!1,depthTest:!1})));let g=this._backgroundBox,m=g.material,p=!1,y=e.background;y?y.isColor&&(m.color.copy(y),e.background=null,p=!0):(m.color.copy($f),p=!0);for(let v=0;v<6;v++){let M=v%3;M===0?(l.up.set(0,c[v],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+h[v],s.y,s.z)):M===1?(l.up.set(0,0,c[v]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+h[v],s.z)):(l.up.set(0,c[v],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+h[v]));let T=this._cubeSize;qr(i,M*T,v>2?T:0,T,T),u.setRenderTarget(i),p&&u.render(g,l),u.render(e,l)}u.toneMapping=f,u.autoClear=d,e.background=y}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===zs||e.mapping===Vs;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=np()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=tp());let s=i?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=s;let o=s.uniforms;o.envMap.value=e;let l=this._cubeSize;qr(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,Qa)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodMeshes.length;for(let s=1;s<i;s++)this._applyGGXFilter(e,s-1,s);t.autoClear=n}_applyGGXFilter(e,t,n){let i=this._renderer,s=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;let l=a.uniforms,c=n/(this._lodMeshes.length-1),h=t/(this._lodMeshes.length-1),u=Math.sqrt(c*c-h*h),d=.05+c*.95,f=u*d,{_lodMax:x}=this,g=this._sizeLods[n],m=3*g*(n>x-ds?n-x+ds:0),p=4*(this._cubeSize-g);l.envMap.value=e.texture,l.roughness.value=f,l.mipInt.value=x-t,qr(s,m,p,3*g,2*g),i.setRenderTarget(s),i.render(o,Qa),l.envMap.value=s.texture,l.roughness.value=0,l.mipInt.value=x-n,qr(e,m,p,3*g,2*g),i.setRenderTarget(e),i.render(o,Qa)}_blur(e,t,n,i,s){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,i,"latitudinal",s),this._halfBlur(a,e,n,n,i,"longitudinal",s)}_halfBlur(e,t,n,i,s,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&tt("blur direction must be either latitudinal or longitudinal!");let h=3,u=this._lodMeshes[i];u.material=c;let d=c.uniforms,f=this._sizeLods[n]-1,x=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*js-1),g=s/x,m=isFinite(s)?1+Math.floor(h*g):js;m>js&&Ne(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${js}`);let p=[],y=0;for(let E=0;E<js;++E){let I=E/g,A=Math.exp(-I*I/2);p.push(A),E===0?y+=A:E<m&&(y+=2*A)}for(let E=0;E<p.length;E++)p[E]=p[E]/y;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:v}=this;d.dTheta.value=x,d.mipInt.value=v-n;let M=this._sizeLods[i],T=3*M*(i>v-ds?i-v+ds:0),_=4*(this._cubeSize-M);qr(t,T,_,3*M,2*M),l.setRenderTarget(t),l.render(u,Qa)}};function Lb(r){let e=[],t=[],n=[],i=r,s=r-ds+1+Qf.length;for(let a=0;a<s;a++){let o=Math.pow(2,i);e.push(o);let l=1/o;a>r-ds?l=Qf[a-r+ds-1]:a===0&&(l=0),t.push(l);let c=1/(o-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,x=6,g=3,m=2,p=1,y=new Float32Array(g*x*f),v=new Float32Array(m*x*f),M=new Float32Array(p*x*f);for(let _=0;_<f;_++){let E=_%3*2/3-1,I=_>2?0:-1,A=[E,I,0,E+2/3,I,0,E+2/3,I+1,0,E,I,0,E+2/3,I+1,0,E,I+1,0];y.set(A,g*x*_),v.set(d,m*x*_);let S=[_,_,_,_,_,_];M.set(S,p*x*_)}let T=new en;T.setAttribute("position",new Gt(y,g)),T.setAttribute("uv",new Gt(v,m)),T.setAttribute("faceIndex",new Gt(M,p)),n.push(new tn(T,null)),i>ds&&i--}return{lodMeshes:n,sizeLods:e,sigmas:t}}function ep(r,e,t){let n=new pi(r,e,t);return n.texture.mapping=Xa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function qr(r,e,t,n,i){r.viewport.set(e,t,n,i),r.scissor.set(e,t,n,i)}function Fb(r,e,t){return new Wn({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:Pb,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:al(),fragmentShader:`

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

				// Section 3.2: Transform view direction to hemisphere configuration
				vec3 Vh = normalize(vec3(alpha * V.x, alpha * V.y, V.z));

				// Section 4.1: Orthonormal basis
				float lensq = Vh.x * Vh.x + Vh.y * Vh.y;
				vec3 T1 = lensq > 0.0 ? vec3(-Vh.y, Vh.x, 0.0) / sqrt(lensq) : vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(Vh, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + Vh.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * Vh;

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
		`,blending:Mi,depthTest:!1,depthWrite:!1})}function Db(r,e,t){let n=new Float32Array(js),i=new k(0,1,0);return new Wn({name:"SphericalGaussianBlur",defines:{n:js,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:al(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Mi,depthTest:!1,depthWrite:!1})}function tp(){return new Wn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:al(),fragmentShader:`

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
		`,blending:Mi,depthTest:!1,depthWrite:!1})}function np(){return new Wn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:al(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Mi,depthTest:!1,depthWrite:!1})}function al(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Nb(r){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===xc||l===gc,h=l===zs||l===Vs;if(c||h){let u=e.get(o),d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return t===null&&(t=new sl(r)),u=c?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{let f=o.image;return c&&f&&f.height>0||h&&f&&i(f)?(t===null&&(t=new sl(r)),u=c?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",s),u.texture):null}}}return o}function i(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function s(o){let l=o.target;l.removeEventListener("dispose",s);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function Ub(r){let e={};function t(n){if(e[n]!==void 0)return e[n];let i=r.getExtension(n);return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&Pr("WebGLRenderer: "+n+" extension not supported."),i}}}function kb(r,e,t,n){let i={},s=new WeakMap;function a(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let x in d.attributes)e.remove(d.attributes[x]);d.removeEventListener("dispose",a),delete i[d.id];let f=s.get(d);f&&(e.remove(f),s.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(u,d){return i[d.id]===!0||(d.addEventListener("dispose",a),i[d.id]=!0,t.memory.geometries++),d}function l(u){let d=u.attributes;for(let f in d)e.update(d[f],r.ARRAY_BUFFER)}function c(u){let d=[],f=u.index,x=u.attributes.position,g=0;if(f!==null){let y=f.array;g=f.version;for(let v=0,M=y.length;v<M;v+=3){let T=y[v+0],_=y[v+1],E=y[v+2];d.push(T,_,_,E,E,T)}}else if(x!==void 0){let y=x.array;g=x.version;for(let v=0,M=y.length/3-1;v<M;v+=3){let T=v+0,_=v+1,E=v+2;d.push(T,_,_,E,E,T)}}else return;let m=new(qh(d)?Ta:Aa)(d,1);m.version=g;let p=s.get(u);p&&e.remove(p),s.set(u,m)}function h(u){let d=s.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return s.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function Ob(r,e,t){let n;function i(d){n=d}let s,a;function o(d){s=d.type,a=d.bytesPerElement}function l(d,f){r.drawElements(n,f,s,d*a),t.update(f,n,1)}function c(d,f,x){x!==0&&(r.drawElementsInstanced(n,f,s,d*a,x),t.update(f,n,x))}function h(d,f,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,s,d,0,x);let m=0;for(let p=0;p<x;p++)m+=f[p];t.update(m,n,1)}function u(d,f,x,g){if(x===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/a,f[p],g[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,s,d,0,g,0,x);let p=0;for(let y=0;y<x;y++)p+=f[y]*g[y];t.update(p,n,1)}}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Bb(r){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(t.calls++,a){case r.TRIANGLES:t.triangles+=o*(s/3);break;case r.LINES:t.lines+=o*(s/2);break;case r.LINE_STRIP:t.lines+=o*(s-1);break;case r.LINE_LOOP:t.lines+=o*s;break;case r.POINTS:t.points+=o*s;break;default:tt("WebGLInfo: Unknown draw mode:",a);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function zb(r,e,t){let n=new WeakMap,i=new dt;function s(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let A=function(){E.dispose(),n.delete(o),o.removeEventListener("dispose",A)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],v=0;f===!0&&(v=1),x===!0&&(v=2),g===!0&&(v=3);let M=o.attributes.position.count*v,T=1;M>e.maxTextureSize&&(T=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let _=new Float32Array(M*T*4*u),E=new Sa(_,M,T,u);E.type=qn,E.needsUpdate=!0;let I=v*4;for(let S=0;S<u;S++){let P=m[S],F=p[S],U=y[S],q=M*T*4*S;for(let X=0;X<P.count;X++){let W=X*I;f===!0&&(i.fromBufferAttribute(P,X),_[q+W+0]=i.x,_[q+W+1]=i.y,_[q+W+2]=i.z,_[q+W+3]=0),x===!0&&(i.fromBufferAttribute(F,X),_[q+W+4]=i.x,_[q+W+5]=i.y,_[q+W+6]=i.z,_[q+W+7]=0),g===!0&&(i.fromBufferAttribute(U,X),_[q+W+8]=i.x,_[q+W+9]=i.y,_[q+W+10]=i.z,_[q+W+11]=U.itemSize===4?i.w:1)}}d={count:u,texture:E,size:new nt(M,T)},n.set(o,d),o.addEventListener("dispose",A)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",a.morphTexture,t);else{let f=0;for(let g=0;g<c.length;g++)f+=c[g];let x=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(r,"morphTargetBaseInfluence",x),l.getUniforms().setValue(r,"morphTargetInfluences",c)}l.getUniforms().setValue(r,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(r,"morphTargetsTextureSize",d.size)}return{update:s}}function Vb(r,e,t,n){let i=new WeakMap;function s(l){let c=n.render.frame,h=l.geometry,u=e.get(l,h);if(i.get(u)!==c&&(e.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),i.get(l)!==c&&(t.update(l.instanceMatrix,r.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,r.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;i.get(d)!==c&&(d.update(),i.set(d,c))}return u}function a(){i=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:a}}var _p=new qt,ip=new Na(1,1),Mp=new Sa,Sp=new Yo,wp=new Ca,sp=[],rp=[],ap=new Float32Array(16),op=new Float32Array(9),cp=new Float32Array(4);function jr(r,e,t){let n=r[0];if(n<=0||n>0)return r;let i=e*t,s=sp[i];if(s===void 0&&(s=new Float32Array(i),sp[i]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,r[a].toArray(s,o)}return s}function jt(r,e){if(r.length!==e.length)return!1;for(let t=0,n=r.length;t<n;t++)if(r[t]!==e[t])return!1;return!0}function Yt(r,e){for(let t=0,n=e.length;t<n;t++)r[t]=e[t]}function ol(r,e){let t=rp[e];t===void 0&&(t=new Int32Array(e),rp[e]=t);for(let n=0;n!==e;++n)t[n]=r.allocateTextureUnit();return t}function Gb(r,e){let t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function Hb(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;r.uniform2fv(this.addr,e),Yt(t,e)}}function Wb(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(jt(t,e))return;r.uniform3fv(this.addr,e),Yt(t,e)}}function qb(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;r.uniform4fv(this.addr,e),Yt(t,e)}}function Xb(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(jt(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),Yt(t,e)}else{if(jt(t,n))return;cp.set(n),r.uniformMatrix2fv(this.addr,!1,cp),Yt(t,n)}}function jb(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(jt(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),Yt(t,e)}else{if(jt(t,n))return;op.set(n),r.uniformMatrix3fv(this.addr,!1,op),Yt(t,n)}}function Yb(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(jt(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),Yt(t,e)}else{if(jt(t,n))return;ap.set(n),r.uniformMatrix4fv(this.addr,!1,ap),Yt(t,n)}}function Kb(r,e){let t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function Jb(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;r.uniform2iv(this.addr,e),Yt(t,e)}}function Zb(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(jt(t,e))return;r.uniform3iv(this.addr,e),Yt(t,e)}}function Qb(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;r.uniform4iv(this.addr,e),Yt(t,e)}}function $b(r,e){let t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function ey(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;r.uniform2uiv(this.addr,e),Yt(t,e)}}function ty(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(jt(t,e))return;r.uniform3uiv(this.addr,e),Yt(t,e)}}function ny(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;r.uniform4uiv(this.addr,e),Yt(t,e)}}function iy(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?(ip.compareFunction=Hh,s=ip):s=_p,t.setTexture2D(e||s,i)}function sy(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Sp,i)}function ry(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||wp,i)}function ay(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Mp,i)}function oy(r){switch(r){case 5126:return Gb;case 35664:return Hb;case 35665:return Wb;case 35666:return qb;case 35674:return Xb;case 35675:return jb;case 35676:return Yb;case 5124:case 35670:return Kb;case 35667:case 35671:return Jb;case 35668:case 35672:return Zb;case 35669:case 35673:return Qb;case 5125:return $b;case 36294:return ey;case 36295:return ty;case 36296:return ny;case 35678:case 36198:case 36298:case 36306:case 35682:return iy;case 35679:case 36299:case 36307:return sy;case 35680:case 36300:case 36308:case 36293:return ry;case 36289:case 36303:case 36311:case 36292:return ay}}function cy(r,e){r.uniform1fv(this.addr,e)}function ly(r,e){let t=jr(e,this.size,2);r.uniform2fv(this.addr,t)}function hy(r,e){let t=jr(e,this.size,3);r.uniform3fv(this.addr,t)}function uy(r,e){let t=jr(e,this.size,4);r.uniform4fv(this.addr,t)}function dy(r,e){let t=jr(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function fy(r,e){let t=jr(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function py(r,e){let t=jr(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function my(r,e){r.uniform1iv(this.addr,e)}function xy(r,e){r.uniform2iv(this.addr,e)}function gy(r,e){r.uniform3iv(this.addr,e)}function by(r,e){r.uniform4iv(this.addr,e)}function yy(r,e){r.uniform1uiv(this.addr,e)}function vy(r,e){r.uniform2uiv(this.addr,e)}function _y(r,e){r.uniform3uiv(this.addr,e)}function My(r,e){r.uniform4uiv(this.addr,e)}function Sy(r,e,t){let n=this.cache,i=e.length,s=ol(t,i);jt(n,s)||(r.uniform1iv(this.addr,s),Yt(n,s));for(let a=0;a!==i;++a)t.setTexture2D(e[a]||_p,s[a])}function wy(r,e,t){let n=this.cache,i=e.length,s=ol(t,i);jt(n,s)||(r.uniform1iv(this.addr,s),Yt(n,s));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||Sp,s[a])}function Ay(r,e,t){let n=this.cache,i=e.length,s=ol(t,i);jt(n,s)||(r.uniform1iv(this.addr,s),Yt(n,s));for(let a=0;a!==i;++a)t.setTextureCube(e[a]||wp,s[a])}function Ty(r,e,t){let n=this.cache,i=e.length,s=ol(t,i);jt(n,s)||(r.uniform1iv(this.addr,s),Yt(n,s));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||Mp,s[a])}function Ey(r){switch(r){case 5126:return cy;case 35664:return ly;case 35665:return hy;case 35666:return uy;case 35674:return dy;case 35675:return fy;case 35676:return py;case 5124:case 35670:return my;case 35667:case 35671:return xy;case 35668:case 35672:return gy;case 35669:case 35673:return by;case 5125:return yy;case 36294:return vy;case 36295:return _y;case 36296:return My;case 35678:case 36198:case 36298:case 36306:case 35682:return Sy;case 35679:case 36299:case 36307:return wy;case 35680:case 36300:case 36308:case 36293:return Ay;case 36289:case 36303:case 36311:case 36292:return Ty}}var nu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=oy(t.type)}},iu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Ey(t.type)}},su=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let s=0,a=i.length;s!==a;++s){let o=i[s];o.setValue(e,t[o.id],n)}}},tu=/(\w+)(\])?(\[|\.)?/g;function lp(r,e){r.seq.push(e),r.map[e.id]=e}function Cy(r,e,t){let n=r.name,i=n.length;for(tu.lastIndex=0;;){let s=tu.exec(n),a=tu.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){lp(t,c===void 0?new nu(o,r,e):new iu(o,r,e));break}else{let u=t.map[o];u===void 0&&(u=new su(o),lp(t,u)),t=u}}}var Xr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let s=e.getActiveUniform(t,i),a=e.getUniformLocation(t,s.name);Cy(s,a,this)}}setValue(e,t,n,i){let s=this.map[t];s!==void 0&&s.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,a=t.length;s!==a;++s){let o=t[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,s=e.length;i!==s;++i){let a=e[i];a.id in t&&n.push(a)}return n}};function hp(r,e,t){let n=r.createShader(e);return r.shaderSource(n,t),r.compileShader(n),n}var Ry=37297,Py=0;function Iy(r,e){let t=r.split(`
`),n=[],i=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=i;a<s;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var up=new Ze;function Ly(r){ot._getMatrix(up,ot.workingColorSpace,r);let e=`mat3( ${up.elements.map(t=>t.toFixed(4))} )`;switch(ot.getTransfer(r)){case va:return[e,"LinearTransferOETF"];case mt:return[e,"sRGBTransferOETF"];default:return Ne("WebGLProgram: Unsupported color space: ",r),[e,"LinearTransferOETF"]}}function dp(r,e,t){let n=r.getShaderParameter(e,r.COMPILE_STATUS),s=(r.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+Iy(r.getShaderSource(e),o)}else return s}function Fy(r,e){let t=Ly(e);return[`vec4 ${r}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Dy(r,e){let t;switch(e){case wf:t="Linear";break;case Af:t="Reinhard";break;case Tf:t="Cineon";break;case Ef:t="ACESFilmic";break;case Rf:t="AgX";break;case Pf:t="Neutral";break;case Cf:t="Custom";break;default:Ne("WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var il=new k;function Ny(){ot.getLuminanceCoefficients(il);let r=il.x.toFixed(4),e=il.y.toFixed(4),t=il.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Uy(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter($a).join(`
`)}function ky(r){let e=[];for(let t in r){let n=r[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Oy(r,e){let t={},n=r.getProgramParameter(e,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let s=r.getActiveAttrib(e,i),a=s.name,o=1;s.type===r.FLOAT_MAT2&&(o=2),s.type===r.FLOAT_MAT3&&(o=3),s.type===r.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:r.getAttribLocation(e,a),locationSize:o}}return t}function $a(r){return r!==""}function fp(r,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function pp(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var By=/^[ \t]*#include +<([\w\d./]+)>/gm;function ru(r){return r.replace(By,Vy)}var zy=new Map;function Vy(r,e){let t=$e[e];if(t===void 0){let n=zy.get(e);if(n!==void 0)t=$e[n],Ne('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return ru(t)}var Gy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function mp(r){return r.replace(Gy,Hy)}function Hy(r,e,t,n){let i="";for(let s=parseInt(e);s<parseInt(t);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function xp(r){let e=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?e+=`
#define HIGH_PRECISION`:r.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Wy(r){let e="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===Rh?e="SHADOWMAP_TYPE_PCF":r.shadowMapType===nf?e="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===_i&&(e="SHADOWMAP_TYPE_VSM"),e}function qy(r){let e="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case zs:case Vs:e="ENVMAP_TYPE_CUBE";break;case Xa:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Xy(r){let e="ENVMAP_MODE_REFLECTION";if(r.envMap)switch(r.envMapMode){case Vs:e="ENVMAP_MODE_REFRACTION";break}return e}function jy(r){let e="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case Fh:e="ENVMAP_BLENDING_MULTIPLY";break;case Mf:e="ENVMAP_BLENDING_MIX";break;case Sf:e="ENVMAP_BLENDING_ADD";break}return e}function Yy(r){let e=r.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Ky(r,e,t,n){let i=r.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,l=Wy(t),c=qy(t),h=Xy(t),u=jy(t),d=Yy(t),f=Uy(t),x=ky(s),g=i.createProgram(),m,p,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter($a).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter($a).join(`
`),p.length>0&&(p+=`
`)):(m=[xp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter($a).join(`
`),p=[xp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Vi?"#define TONE_MAPPING":"",t.toneMapping!==Vi?$e.tonemapping_pars_fragment:"",t.toneMapping!==Vi?Dy("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",$e.colorspace_pars_fragment,Fy("linearToOutputTexel",t.outputColorSpace),Ny(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter($a).join(`
`)),a=ru(a),a=fp(a,t),a=pp(a,t),o=ru(o),o=fp(o,t),o=pp(o,t),a=mp(a),o=mp(o),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Wh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Wh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=y+m+a,M=y+p+o,T=hp(i,i.VERTEX_SHADER,v),_=hp(i,i.FRAGMENT_SHADER,M);i.attachShader(g,T),i.attachShader(g,_),t.index0AttributeName!==void 0?i.bindAttribLocation(g,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(g,0,"position"),i.linkProgram(g);function E(P){if(r.debug.checkShaderErrors){let F=i.getProgramInfoLog(g)||"",U=i.getShaderInfoLog(T)||"",q=i.getShaderInfoLog(_)||"",X=F.trim(),W=U.trim(),V=q.trim(),B=!0,Z=!0;if(i.getProgramParameter(g,i.LINK_STATUS)===!1)if(B=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,g,T,_);else{let D=dp(i,T,"vertex"),b=dp(i,_,"fragment");tt("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(g,i.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+X+`
`+D+`
`+b)}else X!==""?Ne("WebGLProgram: Program Info Log:",X):(W===""||V==="")&&(Z=!1);Z&&(P.diagnostics={runnable:B,programLog:X,vertexShader:{log:W,prefix:m},fragmentShader:{log:V,prefix:p}})}i.deleteShader(T),i.deleteShader(_),I=new Xr(i,g),A=Oy(i,g)}let I;this.getUniforms=function(){return I===void 0&&E(this),I};let A;this.getAttributes=function(){return A===void 0&&E(this),A};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=i.getProgramParameter(g,Ry)),S},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Py++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=T,this.fragmentShader=_,this}var Jy=0,au=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new ou(e),t.set(e,n)),n}},ou=class{constructor(e){this.id=Jy++,this.code=e,this.usedTimes=0}};function Zy(r,e,t,n,i,s,a){let o=new wa,l=new au,c=new Set,h=[],u=i.logarithmicDepthBuffer,d=i.vertexTextures,f=i.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(A){return c.add(A),A===0?"uv":`uv${A}`}function m(A,S,P,F,U){let q=F.fog,X=U.geometry,W=A.isMeshStandardMaterial?F.environment:null,V=(A.isMeshStandardMaterial?t:e).get(A.envMap||W),B=V&&V.mapping===Xa?V.image.height:null,Z=x[A.type];A.precision!==null&&(f=i.getMaxPrecision(A.precision),f!==A.precision&&Ne("WebGLProgram.getParameters:",A.precision,"not supported, using",f,"instead."));let D=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,b=D!==void 0?D.length:0,H=0;X.morphAttributes.position!==void 0&&(H=1),X.morphAttributes.normal!==void 0&&(H=2),X.morphAttributes.color!==void 0&&(H=3);let ce,be,qe,j;if(Z){let bt=wi[Z];ce=bt.vertexShader,be=bt.fragmentShader}else ce=A.vertexShader,be=A.fragmentShader,l.update(A),qe=l.getVertexShaderID(A),j=l.getFragmentShaderID(A);let K=r.getRenderTarget(),ne=r.state.buffers.depth.getReversed(),Ee=U.isInstancedMesh===!0,ve=U.isBatchedMesh===!0,De=!!A.map,it=!!A.matcap,Ue=!!V,je=!!A.aoMap,L=!!A.lightMap,fe=!!A.bumpMap,Ae=!!A.normalMap,$=!!A.displacementMap,te=!!A.emissiveMap,ue=!!A.metalnessMap,le=!!A.roughnessMap,Me=A.anisotropy>0,R=A.clearcoat>0,w=A.dispersion>0,O=A.iridescence>0,ee=A.sheen>0,ie=A.transmission>0,Q=Me&&!!A.anisotropyMap,Ce=R&&!!A.clearcoatMap,ge=R&&!!A.clearcoatNormalMap,Ie=R&&!!A.clearcoatRoughnessMap,Se=O&&!!A.iridescenceMap,re=O&&!!A.iridescenceThicknessMap,oe=ee&&!!A.sheenColorMap,ke=ee&&!!A.sheenRoughnessMap,Le=!!A.specularMap,ye=!!A.specularColorMap,Oe=!!A.specularIntensityMap,N=ie&&!!A.transmissionMap,xe=ie&&!!A.thicknessMap,de=!!A.gradientMap,me=!!A.alphaMap,ae=A.alphaTest>0,se=!!A.alphaHash,Re=!!A.extensions,Ye=Vi;A.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(Ye=r.toneMapping);let St={shaderID:Z,shaderType:A.type,shaderName:A.name,vertexShader:ce,fragmentShader:be,defines:A.defines,customVertexShaderID:qe,customFragmentShaderID:j,isRawShaderMaterial:A.isRawShaderMaterial===!0,glslVersion:A.glslVersion,precision:f,batching:ve,batchingColor:ve&&U._colorsTexture!==null,instancing:Ee,instancingColor:Ee&&U.instanceColor!==null,instancingMorph:Ee&&U.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:K===null?r.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:an,alphaToCoverage:!!A.alphaToCoverage,map:De,matcap:it,envMap:Ue,envMapMode:Ue&&V.mapping,envMapCubeUVHeight:B,aoMap:je,lightMap:L,bumpMap:fe,normalMap:Ae,displacementMap:d&&$,emissiveMap:te,normalMapObjectSpace:Ae&&A.normalMapType===Of,normalMapTangentSpace:Ae&&A.normalMapType===Gh,metalnessMap:ue,roughnessMap:le,anisotropy:Me,anisotropyMap:Q,clearcoat:R,clearcoatMap:Ce,clearcoatNormalMap:ge,clearcoatRoughnessMap:Ie,dispersion:w,iridescence:O,iridescenceMap:Se,iridescenceThicknessMap:re,sheen:ee,sheenColorMap:oe,sheenRoughnessMap:ke,specularMap:Le,specularColorMap:ye,specularIntensityMap:Oe,transmission:ie,transmissionMap:N,thicknessMap:xe,gradientMap:de,opaque:A.transparent===!1&&A.blending===Rs&&A.alphaToCoverage===!1,alphaMap:me,alphaTest:ae,alphaHash:se,combine:A.combine,mapUv:De&&g(A.map.channel),aoMapUv:je&&g(A.aoMap.channel),lightMapUv:L&&g(A.lightMap.channel),bumpMapUv:fe&&g(A.bumpMap.channel),normalMapUv:Ae&&g(A.normalMap.channel),displacementMapUv:$&&g(A.displacementMap.channel),emissiveMapUv:te&&g(A.emissiveMap.channel),metalnessMapUv:ue&&g(A.metalnessMap.channel),roughnessMapUv:le&&g(A.roughnessMap.channel),anisotropyMapUv:Q&&g(A.anisotropyMap.channel),clearcoatMapUv:Ce&&g(A.clearcoatMap.channel),clearcoatNormalMapUv:ge&&g(A.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ie&&g(A.clearcoatRoughnessMap.channel),iridescenceMapUv:Se&&g(A.iridescenceMap.channel),iridescenceThicknessMapUv:re&&g(A.iridescenceThicknessMap.channel),sheenColorMapUv:oe&&g(A.sheenColorMap.channel),sheenRoughnessMapUv:ke&&g(A.sheenRoughnessMap.channel),specularMapUv:Le&&g(A.specularMap.channel),specularColorMapUv:ye&&g(A.specularColorMap.channel),specularIntensityMapUv:Oe&&g(A.specularIntensityMap.channel),transmissionMapUv:N&&g(A.transmissionMap.channel),thicknessMapUv:xe&&g(A.thicknessMap.channel),alphaMapUv:me&&g(A.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(Ae||Me),vertexColors:A.vertexColors,vertexAlphas:A.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!X.attributes.uv&&(De||me),fog:!!q,useFog:A.fog===!0,fogExp2:!!q&&q.isFogExp2,flatShading:A.flatShading===!0&&A.wireframe===!1,sizeAttenuation:A.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ne,skinning:U.isSkinnedMesh===!0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:b,morphTextureStride:H,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:A.dithering,shadowMapEnabled:r.shadowMap.enabled&&P.length>0,shadowMapType:r.shadowMap.type,toneMapping:Ye,decodeVideoTexture:De&&A.map.isVideoTexture===!0&&ot.getTransfer(A.map.colorSpace)===mt,decodeVideoTextureEmissive:te&&A.emissiveMap.isVideoTexture===!0&&ot.getTransfer(A.emissiveMap.colorSpace)===mt,premultipliedAlpha:A.premultipliedAlpha,doubleSided:A.side===fn,flipSided:A.side===vn,useDepthPacking:A.depthPacking>=0,depthPacking:A.depthPacking||0,index0AttributeName:A.index0AttributeName,extensionClipCullDistance:Re&&A.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Re&&A.extensions.multiDraw===!0||ve)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:A.customProgramCacheKey()};return St.vertexUv1s=c.has(1),St.vertexUv2s=c.has(2),St.vertexUv3s=c.has(3),c.clear(),St}function p(A){let S=[];if(A.shaderID?S.push(A.shaderID):(S.push(A.customVertexShaderID),S.push(A.customFragmentShaderID)),A.defines!==void 0)for(let P in A.defines)S.push(P),S.push(A.defines[P]);return A.isRawShaderMaterial===!1&&(y(S,A),v(S,A),S.push(r.outputColorSpace)),S.push(A.customProgramCacheKey),S.join()}function y(A,S){A.push(S.precision),A.push(S.outputColorSpace),A.push(S.envMapMode),A.push(S.envMapCubeUVHeight),A.push(S.mapUv),A.push(S.alphaMapUv),A.push(S.lightMapUv),A.push(S.aoMapUv),A.push(S.bumpMapUv),A.push(S.normalMapUv),A.push(S.displacementMapUv),A.push(S.emissiveMapUv),A.push(S.metalnessMapUv),A.push(S.roughnessMapUv),A.push(S.anisotropyMapUv),A.push(S.clearcoatMapUv),A.push(S.clearcoatNormalMapUv),A.push(S.clearcoatRoughnessMapUv),A.push(S.iridescenceMapUv),A.push(S.iridescenceThicknessMapUv),A.push(S.sheenColorMapUv),A.push(S.sheenRoughnessMapUv),A.push(S.specularMapUv),A.push(S.specularColorMapUv),A.push(S.specularIntensityMapUv),A.push(S.transmissionMapUv),A.push(S.thicknessMapUv),A.push(S.combine),A.push(S.fogExp2),A.push(S.sizeAttenuation),A.push(S.morphTargetsCount),A.push(S.morphAttributeCount),A.push(S.numDirLights),A.push(S.numPointLights),A.push(S.numSpotLights),A.push(S.numSpotLightMaps),A.push(S.numHemiLights),A.push(S.numRectAreaLights),A.push(S.numDirLightShadows),A.push(S.numPointLightShadows),A.push(S.numSpotLightShadows),A.push(S.numSpotLightShadowsWithMaps),A.push(S.numLightProbes),A.push(S.shadowMapType),A.push(S.toneMapping),A.push(S.numClippingPlanes),A.push(S.numClipIntersection),A.push(S.depthPacking)}function v(A,S){o.disableAll(),S.supportsVertexTextures&&o.enable(0),S.instancing&&o.enable(1),S.instancingColor&&o.enable(2),S.instancingMorph&&o.enable(3),S.matcap&&o.enable(4),S.envMap&&o.enable(5),S.normalMapObjectSpace&&o.enable(6),S.normalMapTangentSpace&&o.enable(7),S.clearcoat&&o.enable(8),S.iridescence&&o.enable(9),S.alphaTest&&o.enable(10),S.vertexColors&&o.enable(11),S.vertexAlphas&&o.enable(12),S.vertexUv1s&&o.enable(13),S.vertexUv2s&&o.enable(14),S.vertexUv3s&&o.enable(15),S.vertexTangents&&o.enable(16),S.anisotropy&&o.enable(17),S.alphaHash&&o.enable(18),S.batching&&o.enable(19),S.dispersion&&o.enable(20),S.batchingColor&&o.enable(21),S.gradientMap&&o.enable(22),A.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),A.push(o.mask)}function M(A){let S=x[A.type],P;if(S){let F=wi[S];P=Kf.clone(F.uniforms)}else P=A.uniforms;return P}function T(A,S){let P;for(let F=0,U=h.length;F<U;F++){let q=h[F];if(q.cacheKey===S){P=q,++P.usedTimes;break}}return P===void 0&&(P=new Ky(r,S,A,s),h.push(P)),P}function _(A){if(--A.usedTimes===0){let S=h.indexOf(A);h[S]=h[h.length-1],h.pop(),A.destroy()}}function E(A){l.remove(A)}function I(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:M,acquireProgram:T,releaseProgram:_,releaseShaderCache:E,programs:h,dispose:I}}function Qy(){let r=new WeakMap;function e(a){return r.has(a)}function t(a){let o=r.get(a);return o===void 0&&(o={},r.set(a,o)),o}function n(a){r.delete(a)}function i(a,o,l){r.get(a)[o]=l}function s(){r=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:s}}function $y(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.z!==e.z?r.z-e.z:r.id-e.id}function gp(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function bp(){let r=[],e=0,t=[],n=[],i=[];function s(){e=0,t.length=0,n.length=0,i.length=0}function a(u,d,f,x,g,m){let p=r[e];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:x,renderOrder:u.renderOrder,z:g,group:m},r[e]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=x,p.renderOrder=u.renderOrder,p.z=g,p.group=m),e++,p}function o(u,d,f,x,g,m){let p=a(u,d,f,x,g,m);f.transmission>0?n.push(p):f.transparent===!0?i.push(p):t.push(p)}function l(u,d,f,x,g,m){let p=a(u,d,f,x,g,m);f.transmission>0?n.unshift(p):f.transparent===!0?i.unshift(p):t.unshift(p)}function c(u,d){t.length>1&&t.sort(u||$y),n.length>1&&n.sort(d||gp),i.length>1&&i.sort(d||gp)}function h(){for(let u=e,d=r.length;u<d;u++){let f=r[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:i,init:s,push:o,unshift:l,finish:h,sort:c}}function ev(){let r=new WeakMap;function e(n,i){let s=r.get(n),a;return s===void 0?(a=new bp,r.set(n,[a])):i>=s.length?(a=new bp,s.push(a)):a=s[i],a}function t(){r=new WeakMap}return{get:e,dispose:t}}function tv(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new k,color:new ze};break;case"SpotLight":t={position:new k,direction:new k,color:new ze,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new k,color:new ze,distance:0,decay:0};break;case"HemisphereLight":t={direction:new k,skyColor:new ze,groundColor:new ze};break;case"RectAreaLight":t={color:new ze,position:new k,halfWidth:new k,halfHeight:new k};break}return r[e.id]=t,t}}}function nv(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[e.id]=t,t}}}var iv=0;function sv(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function rv(r){let e=new tv,t=nv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new k);let i=new k,s=new Je,a=new Je;function o(c){let h=0,u=0,d=0;for(let A=0;A<9;A++)n.probe[A].set(0,0,0);let f=0,x=0,g=0,m=0,p=0,y=0,v=0,M=0,T=0,_=0,E=0;c.sort(sv);for(let A=0,S=c.length;A<S;A++){let P=c[A],F=P.color,U=P.intensity,q=P.distance,X=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=F.r*U,u+=F.g*U,d+=F.b*U;else if(P.isLightProbe){for(let W=0;W<9;W++)n.probe[W].addScaledVector(P.sh.coefficients[W],U);E++}else if(P.isDirectionalLight){let W=e.get(P);if(W.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let V=P.shadow,B=t.get(P);B.shadowIntensity=V.intensity,B.shadowBias=V.bias,B.shadowNormalBias=V.normalBias,B.shadowRadius=V.radius,B.shadowMapSize=V.mapSize,n.directionalShadow[f]=B,n.directionalShadowMap[f]=X,n.directionalShadowMatrix[f]=P.shadow.matrix,y++}n.directional[f]=W,f++}else if(P.isSpotLight){let W=e.get(P);W.position.setFromMatrixPosition(P.matrixWorld),W.color.copy(F).multiplyScalar(U),W.distance=q,W.coneCos=Math.cos(P.angle),W.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),W.decay=P.decay,n.spot[g]=W;let V=P.shadow;if(P.map&&(n.spotLightMap[T]=P.map,T++,V.updateMatrices(P),P.castShadow&&_++),n.spotLightMatrix[g]=V.matrix,P.castShadow){let B=t.get(P);B.shadowIntensity=V.intensity,B.shadowBias=V.bias,B.shadowNormalBias=V.normalBias,B.shadowRadius=V.radius,B.shadowMapSize=V.mapSize,n.spotShadow[g]=B,n.spotShadowMap[g]=X,M++}g++}else if(P.isRectAreaLight){let W=e.get(P);W.color.copy(F).multiplyScalar(U),W.halfWidth.set(P.width*.5,0,0),W.halfHeight.set(0,P.height*.5,0),n.rectArea[m]=W,m++}else if(P.isPointLight){let W=e.get(P);if(W.color.copy(P.color).multiplyScalar(P.intensity),W.distance=P.distance,W.decay=P.decay,P.castShadow){let V=P.shadow,B=t.get(P);B.shadowIntensity=V.intensity,B.shadowBias=V.bias,B.shadowNormalBias=V.normalBias,B.shadowRadius=V.radius,B.shadowMapSize=V.mapSize,B.shadowCameraNear=V.camera.near,B.shadowCameraFar=V.camera.far,n.pointShadow[x]=B,n.pointShadowMap[x]=X,n.pointShadowMatrix[x]=P.shadow.matrix,v++}n.point[x]=W,x++}else if(P.isHemisphereLight){let W=e.get(P);W.skyColor.copy(P.color).multiplyScalar(U),W.groundColor.copy(P.groundColor).multiplyScalar(U),n.hemi[p]=W,p++}}m>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=_e.LTC_FLOAT_1,n.rectAreaLTC2=_e.LTC_FLOAT_2):(n.rectAreaLTC1=_e.LTC_HALF_1,n.rectAreaLTC2=_e.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let I=n.hash;(I.directionalLength!==f||I.pointLength!==x||I.spotLength!==g||I.rectAreaLength!==m||I.hemiLength!==p||I.numDirectionalShadows!==y||I.numPointShadows!==v||I.numSpotShadows!==M||I.numSpotMaps!==T||I.numLightProbes!==E)&&(n.directional.length=f,n.spot.length=g,n.rectArea.length=m,n.point.length=x,n.hemi.length=p,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=M+T-_,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=_,n.numLightProbes=E,I.directionalLength=f,I.pointLength=x,I.spotLength=g,I.rectAreaLength=m,I.hemiLength=p,I.numDirectionalShadows=y,I.numPointShadows=v,I.numSpotShadows=M,I.numSpotMaps=T,I.numLightProbes=E,n.version=iv++)}function l(c,h){let u=0,d=0,f=0,x=0,g=0,m=h.matrixWorldInverse;for(let p=0,y=c.length;p<y;p++){let v=c[p];if(v.isDirectionalLight){let M=n.directional[u];M.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),M.direction.sub(i),M.direction.transformDirection(m),u++}else if(v.isSpotLight){let M=n.spot[f];M.position.setFromMatrixPosition(v.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),M.direction.sub(i),M.direction.transformDirection(m),f++}else if(v.isRectAreaLight){let M=n.rectArea[x];M.position.setFromMatrixPosition(v.matrixWorld),M.position.applyMatrix4(m),a.identity(),s.copy(v.matrixWorld),s.premultiply(m),a.extractRotation(s),M.halfWidth.set(v.width*.5,0,0),M.halfHeight.set(0,v.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),x++}else if(v.isPointLight){let M=n.point[d];M.position.setFromMatrixPosition(v.matrixWorld),M.position.applyMatrix4(m),d++}else if(v.isHemisphereLight){let M=n.hemi[g];M.direction.setFromMatrixPosition(v.matrixWorld),M.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:n}}function yp(r){let e=new rv(r),t=[],n=[];function i(h){c.camera=h,t.length=0,n.length=0}function s(h){t.push(h)}function a(h){n.push(h)}function o(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:o,setupLightsView:l,pushLight:s,pushShadow:a}}function av(r){let e=new WeakMap;function t(i,s=0){let a=e.get(i),o;return a===void 0?(o=new yp(r),e.set(i,[o])):s>=a.length?(o=new yp(r),a.push(o)):o=a[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var ov=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,cv=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function lv(r,e,t){let n=new Ur,i=new nt,s=new nt,a=new dt,o=new $o({depthPacking:kf}),l=new ec,c={},h=t.maxTextureSize,u={[ii]:vn,[vn]:ii,[fn]:fn},d=new Wn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new nt},radius:{value:4}},vertexShader:ov,fragmentShader:cv}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let x=new en;x.setAttribute("position",new Gt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new tn(x,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Rh;let p=this.type;this.render=function(_,E,I){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||_.length===0)return;let A=r.getRenderTarget(),S=r.getActiveCubeFace(),P=r.getActiveMipmapLevel(),F=r.state;F.setBlending(Mi),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let U=p!==_i&&this.type===_i,q=p===_i&&this.type!==_i;for(let X=0,W=_.length;X<W;X++){let V=_[X],B=V.shadow;if(B===void 0){Ne("WebGLShadowMap:",V,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;i.copy(B.mapSize);let Z=B.getFrameExtents();if(i.multiply(Z),s.copy(B.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/Z.x),i.x=s.x*Z.x,B.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/Z.y),i.y=s.y*Z.y,B.mapSize.y=s.y)),B.map===null||U===!0||q===!0){let b=this.type!==_i?{minFilter:sn,magFilter:sn}:{};B.map!==null&&B.map.dispose(),B.map=new pi(i.x,i.y,b),B.map.texture.name=V.name+".shadowMap",B.camera.updateProjectionMatrix()}r.setRenderTarget(B.map),r.clear();let D=B.getViewportCount();for(let b=0;b<D;b++){let H=B.getViewport(b);a.set(s.x*H.x,s.y*H.y,s.x*H.z,s.y*H.w),F.viewport(a),B.updateMatrices(V,b),n=B.getFrustum(),M(E,I,B.camera,V,this.type)}B.isPointLightShadow!==!0&&this.type===_i&&y(B,I),B.needsUpdate=!1}p=this.type,m.needsUpdate=!1,r.setRenderTarget(A,S,P)};function y(_,E){let I=e.update(g);d.defines.VSM_SAMPLES!==_.blurSamples&&(d.defines.VSM_SAMPLES=_.blurSamples,f.defines.VSM_SAMPLES=_.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),_.mapPass===null&&(_.mapPass=new pi(i.x,i.y)),d.uniforms.shadow_pass.value=_.map.texture,d.uniforms.resolution.value=_.mapSize,d.uniforms.radius.value=_.radius,r.setRenderTarget(_.mapPass),r.clear(),r.renderBufferDirect(E,null,I,d,g,null),f.uniforms.shadow_pass.value=_.mapPass.texture,f.uniforms.resolution.value=_.mapSize,f.uniforms.radius.value=_.radius,r.setRenderTarget(_.map),r.clear(),r.renderBufferDirect(E,null,I,f,g,null)}function v(_,E,I,A){let S=null,P=I.isPointLight===!0?_.customDistanceMaterial:_.customDepthMaterial;if(P!==void 0)S=P;else if(S=I.isPointLight===!0?l:o,r.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){let F=S.uuid,U=E.uuid,q=c[F];q===void 0&&(q={},c[F]=q);let X=q[U];X===void 0&&(X=S.clone(),q[U]=X,E.addEventListener("dispose",T)),S=X}if(S.visible=E.visible,S.wireframe=E.wireframe,A===_i?S.side=E.shadowSide!==null?E.shadowSide:E.side:S.side=E.shadowSide!==null?E.shadowSide:u[E.side],S.alphaMap=E.alphaMap,S.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,S.map=E.map,S.clipShadows=E.clipShadows,S.clippingPlanes=E.clippingPlanes,S.clipIntersection=E.clipIntersection,S.displacementMap=E.displacementMap,S.displacementScale=E.displacementScale,S.displacementBias=E.displacementBias,S.wireframeLinewidth=E.wireframeLinewidth,S.linewidth=E.linewidth,I.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let F=r.properties.get(S);F.light=I}return S}function M(_,E,I,A,S){if(_.visible===!1)return;if(_.layers.test(E.layers)&&(_.isMesh||_.isLine||_.isPoints)&&(_.castShadow||_.receiveShadow&&S===_i)&&(!_.frustumCulled||n.intersectsObject(_))){_.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,_.matrixWorld);let U=e.update(_),q=_.material;if(Array.isArray(q)){let X=U.groups;for(let W=0,V=X.length;W<V;W++){let B=X[W],Z=q[B.materialIndex];if(Z&&Z.visible){let D=v(_,Z,A,S);_.onBeforeShadow(r,_,E,I,U,D,B),r.renderBufferDirect(I,null,U,D,_,B),_.onAfterShadow(r,_,E,I,U,D,B)}}}else if(q.visible){let X=v(_,q,A,S);_.onBeforeShadow(r,_,E,I,U,X,null),r.renderBufferDirect(I,null,U,X,_,null),_.onAfterShadow(r,_,E,I,U,X,null)}}let F=_.children;for(let U=0,q=F.length;U<q;U++)M(F[U],E,I,A,S)}function T(_){_.target.removeEventListener("dispose",T);for(let I in c){let A=c[I],S=_.target.uuid;S in A&&(A[S].dispose(),delete A[S])}}}var hv={[lc]:hc,[uc]:pc,[dc]:mc,[Ps]:fc,[hc]:lc,[pc]:uc,[mc]:dc,[fc]:Ps};function uv(r,e){function t(){let N=!1,xe=new dt,de=null,me=new dt(0,0,0,0);return{setMask:function(ae){de!==ae&&!N&&(r.colorMask(ae,ae,ae,ae),de=ae)},setLocked:function(ae){N=ae},setClear:function(ae,se,Re,Ye,St){St===!0&&(ae*=Ye,se*=Ye,Re*=Ye),xe.set(ae,se,Re,Ye),me.equals(xe)===!1&&(r.clearColor(ae,se,Re,Ye),me.copy(xe))},reset:function(){N=!1,de=null,me.set(-1,0,0,0)}}}function n(){let N=!1,xe=!1,de=null,me=null,ae=null;return{setReversed:function(se){if(xe!==se){let Re=e.get("EXT_clip_control");se?Re.clipControlEXT(Re.LOWER_LEFT_EXT,Re.ZERO_TO_ONE_EXT):Re.clipControlEXT(Re.LOWER_LEFT_EXT,Re.NEGATIVE_ONE_TO_ONE_EXT),xe=se;let Ye=ae;ae=null,this.setClear(Ye)}},getReversed:function(){return xe},setTest:function(se){se?K(r.DEPTH_TEST):ne(r.DEPTH_TEST)},setMask:function(se){de!==se&&!N&&(r.depthMask(se),de=se)},setFunc:function(se){if(xe&&(se=hv[se]),me!==se){switch(se){case lc:r.depthFunc(r.NEVER);break;case hc:r.depthFunc(r.ALWAYS);break;case uc:r.depthFunc(r.LESS);break;case Ps:r.depthFunc(r.LEQUAL);break;case dc:r.depthFunc(r.EQUAL);break;case fc:r.depthFunc(r.GEQUAL);break;case pc:r.depthFunc(r.GREATER);break;case mc:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}me=se}},setLocked:function(se){N=se},setClear:function(se){ae!==se&&(xe&&(se=1-se),r.clearDepth(se),ae=se)},reset:function(){N=!1,de=null,me=null,ae=null,xe=!1}}}function i(){let N=!1,xe=null,de=null,me=null,ae=null,se=null,Re=null,Ye=null,St=null;return{setTest:function(bt){N||(bt?K(r.STENCIL_TEST):ne(r.STENCIL_TEST))},setMask:function(bt){xe!==bt&&!N&&(r.stencilMask(bt),xe=bt)},setFunc:function(bt,li,Jn){(de!==bt||me!==li||ae!==Jn)&&(r.stencilFunc(bt,li,Jn),de=bt,me=li,ae=Jn)},setOp:function(bt,li,Jn){(se!==bt||Re!==li||Ye!==Jn)&&(r.stencilOp(bt,li,Jn),se=bt,Re=li,Ye=Jn)},setLocked:function(bt){N=bt},setClear:function(bt){St!==bt&&(r.clearStencil(bt),St=bt)},reset:function(){N=!1,xe=null,de=null,me=null,ae=null,se=null,Re=null,Ye=null,St=null}}}let s=new t,a=new n,o=new i,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,f=[],x=null,g=!1,m=null,p=null,y=null,v=null,M=null,T=null,_=null,E=new ze(0,0,0),I=0,A=!1,S=null,P=null,F=null,U=null,q=null,X=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,V=0,B=r.getParameter(r.VERSION);B.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(B)[1]),W=V>=1):B.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),W=V>=2);let Z=null,D={},b=r.getParameter(r.SCISSOR_BOX),H=r.getParameter(r.VIEWPORT),ce=new dt().fromArray(b),be=new dt().fromArray(H);function qe(N,xe,de,me){let ae=new Uint8Array(4),se=r.createTexture();r.bindTexture(N,se),r.texParameteri(N,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(N,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let Re=0;Re<de;Re++)N===r.TEXTURE_3D||N===r.TEXTURE_2D_ARRAY?r.texImage3D(xe,0,r.RGBA,1,1,me,0,r.RGBA,r.UNSIGNED_BYTE,ae):r.texImage2D(xe+Re,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,ae);return se}let j={};j[r.TEXTURE_2D]=qe(r.TEXTURE_2D,r.TEXTURE_2D,1),j[r.TEXTURE_CUBE_MAP]=qe(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),j[r.TEXTURE_2D_ARRAY]=qe(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),j[r.TEXTURE_3D]=qe(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),K(r.DEPTH_TEST),a.setFunc(Ps),fe(!1),Ae(Ch),K(r.CULL_FACE),je(Mi);function K(N){h[N]!==!0&&(r.enable(N),h[N]=!0)}function ne(N){h[N]!==!1&&(r.disable(N),h[N]=!1)}function Ee(N,xe){return u[N]!==xe?(r.bindFramebuffer(N,xe),u[N]=xe,N===r.DRAW_FRAMEBUFFER&&(u[r.FRAMEBUFFER]=xe),N===r.FRAMEBUFFER&&(u[r.DRAW_FRAMEBUFFER]=xe),!0):!1}function ve(N,xe){let de=f,me=!1;if(N){de=d.get(xe),de===void 0&&(de=[],d.set(xe,de));let ae=N.textures;if(de.length!==ae.length||de[0]!==r.COLOR_ATTACHMENT0){for(let se=0,Re=ae.length;se<Re;se++)de[se]=r.COLOR_ATTACHMENT0+se;de.length=ae.length,me=!0}}else de[0]!==r.BACK&&(de[0]=r.BACK,me=!0);me&&r.drawBuffers(de)}function De(N){return x!==N?(r.useProgram(N),x=N,!0):!1}let it={[rs]:r.FUNC_ADD,[rf]:r.FUNC_SUBTRACT,[af]:r.FUNC_REVERSE_SUBTRACT};it[of]=r.MIN,it[cf]=r.MAX;let Ue={[lf]:r.ZERO,[hf]:r.ONE,[uf]:r.SRC_COLOR,[Ho]:r.SRC_ALPHA,[gf]:r.SRC_ALPHA_SATURATE,[mf]:r.DST_COLOR,[ff]:r.DST_ALPHA,[df]:r.ONE_MINUS_SRC_COLOR,[Wo]:r.ONE_MINUS_SRC_ALPHA,[xf]:r.ONE_MINUS_DST_COLOR,[pf]:r.ONE_MINUS_DST_ALPHA,[bf]:r.CONSTANT_COLOR,[yf]:r.ONE_MINUS_CONSTANT_COLOR,[vf]:r.CONSTANT_ALPHA,[_f]:r.ONE_MINUS_CONSTANT_ALPHA};function je(N,xe,de,me,ae,se,Re,Ye,St,bt){if(N===Mi){g===!0&&(ne(r.BLEND),g=!1);return}if(g===!1&&(K(r.BLEND),g=!0),N!==sf){if(N!==m||bt!==A){if((p!==rs||M!==rs)&&(r.blendEquation(r.FUNC_ADD),p=rs,M=rs),bt)switch(N){case Rs:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Ph:r.blendFunc(r.ONE,r.ONE);break;case Ih:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Lh:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:tt("WebGLState: Invalid blending: ",N);break}else switch(N){case Rs:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Ph:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case Ih:tt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Lh:tt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:tt("WebGLState: Invalid blending: ",N);break}y=null,v=null,T=null,_=null,E.set(0,0,0),I=0,m=N,A=bt}return}ae=ae||xe,se=se||de,Re=Re||me,(xe!==p||ae!==M)&&(r.blendEquationSeparate(it[xe],it[ae]),p=xe,M=ae),(de!==y||me!==v||se!==T||Re!==_)&&(r.blendFuncSeparate(Ue[de],Ue[me],Ue[se],Ue[Re]),y=de,v=me,T=se,_=Re),(Ye.equals(E)===!1||St!==I)&&(r.blendColor(Ye.r,Ye.g,Ye.b,St),E.copy(Ye),I=St),m=N,A=!1}function L(N,xe){N.side===fn?ne(r.CULL_FACE):K(r.CULL_FACE);let de=N.side===vn;xe&&(de=!de),fe(de),N.blending===Rs&&N.transparent===!1?je(Mi):je(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),s.setMask(N.colorWrite);let me=N.stencilWrite;o.setTest(me),me&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),te(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?K(r.SAMPLE_ALPHA_TO_COVERAGE):ne(r.SAMPLE_ALPHA_TO_COVERAGE)}function fe(N){S!==N&&(N?r.frontFace(r.CW):r.frontFace(r.CCW),S=N)}function Ae(N){N!==ef?(K(r.CULL_FACE),N!==P&&(N===Ch?r.cullFace(r.BACK):N===tf?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):ne(r.CULL_FACE),P=N}function $(N){N!==F&&(W&&r.lineWidth(N),F=N)}function te(N,xe,de){N?(K(r.POLYGON_OFFSET_FILL),(U!==xe||q!==de)&&(r.polygonOffset(xe,de),U=xe,q=de)):ne(r.POLYGON_OFFSET_FILL)}function ue(N){N?K(r.SCISSOR_TEST):ne(r.SCISSOR_TEST)}function le(N){N===void 0&&(N=r.TEXTURE0+X-1),Z!==N&&(r.activeTexture(N),Z=N)}function Me(N,xe,de){de===void 0&&(Z===null?de=r.TEXTURE0+X-1:de=Z);let me=D[de];me===void 0&&(me={type:void 0,texture:void 0},D[de]=me),(me.type!==N||me.texture!==xe)&&(Z!==de&&(r.activeTexture(de),Z=de),r.bindTexture(N,xe||j[N]),me.type=N,me.texture=xe)}function R(){let N=D[Z];N!==void 0&&N.type!==void 0&&(r.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function w(){try{r.compressedTexImage2D(...arguments)}catch(N){N("WebGLState:",N)}}function O(){try{r.compressedTexImage3D(...arguments)}catch(N){N("WebGLState:",N)}}function ee(){try{r.texSubImage2D(...arguments)}catch(N){N("WebGLState:",N)}}function ie(){try{r.texSubImage3D(...arguments)}catch(N){N("WebGLState:",N)}}function Q(){try{r.compressedTexSubImage2D(...arguments)}catch(N){N("WebGLState:",N)}}function Ce(){try{r.compressedTexSubImage3D(...arguments)}catch(N){N("WebGLState:",N)}}function ge(){try{r.texStorage2D(...arguments)}catch(N){N("WebGLState:",N)}}function Ie(){try{r.texStorage3D(...arguments)}catch(N){N("WebGLState:",N)}}function Se(){try{r.texImage2D(...arguments)}catch(N){N("WebGLState:",N)}}function re(){try{r.texImage3D(...arguments)}catch(N){N("WebGLState:",N)}}function oe(N){ce.equals(N)===!1&&(r.scissor(N.x,N.y,N.z,N.w),ce.copy(N))}function ke(N){be.equals(N)===!1&&(r.viewport(N.x,N.y,N.z,N.w),be.copy(N))}function Le(N,xe){let de=c.get(xe);de===void 0&&(de=new WeakMap,c.set(xe,de));let me=de.get(N);me===void 0&&(me=r.getUniformBlockIndex(xe,N.name),de.set(N,me))}function ye(N,xe){let me=c.get(xe).get(N);l.get(xe)!==me&&(r.uniformBlockBinding(xe,me,N.__bindingPointIndex),l.set(xe,me))}function Oe(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),a.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),h={},Z=null,D={},u={},d=new WeakMap,f=[],x=null,g=!1,m=null,p=null,y=null,v=null,M=null,T=null,_=null,E=new ze(0,0,0),I=0,A=!1,S=null,P=null,F=null,U=null,q=null,ce.set(0,0,r.canvas.width,r.canvas.height),be.set(0,0,r.canvas.width,r.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:K,disable:ne,bindFramebuffer:Ee,drawBuffers:ve,useProgram:De,setBlending:je,setMaterial:L,setFlipSided:fe,setCullFace:Ae,setLineWidth:$,setPolygonOffset:te,setScissorTest:ue,activeTexture:le,bindTexture:Me,unbindTexture:R,compressedTexImage2D:w,compressedTexImage3D:O,texImage2D:Se,texImage3D:re,updateUBOMapping:Le,uniformBlockBinding:ye,texStorage2D:ge,texStorage3D:Ie,texSubImage2D:ee,texSubImage3D:ie,compressedTexSubImage2D:Q,compressedTexSubImage3D:Ce,scissor:oe,viewport:ke,reset:Oe}}function dv(r,e,t,n,i,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new nt,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(R,w){return f?new OffscreenCanvas(R,w):Cr("canvas")}function g(R,w,O){let ee=1,ie=Me(R);if((ie.width>O||ie.height>O)&&(ee=O/Math.max(ie.width,ie.height)),ee<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let Q=Math.floor(ee*ie.width),Ce=Math.floor(ee*ie.height);u===void 0&&(u=x(Q,Ce));let ge=w?x(Q,Ce):u;return ge.width=Q,ge.height=Ce,ge.getContext("2d").drawImage(R,0,0,Q,Ce),Ne("WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+Q+"x"+Ce+")."),ge}else return"data"in R&&Ne("WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+")."),R;return R}function m(R){return R.generateMipmaps}function p(R){r.generateMipmap(R)}function y(R){return R.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?r.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function v(R,w,O,ee,ie=!1){if(R!==null){if(r[R]!==void 0)return r[R];Ne("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let Q=w;if(w===r.RED&&(O===r.FLOAT&&(Q=r.R32F),O===r.HALF_FLOAT&&(Q=r.R16F),O===r.UNSIGNED_BYTE&&(Q=r.R8)),w===r.RED_INTEGER&&(O===r.UNSIGNED_BYTE&&(Q=r.R8UI),O===r.UNSIGNED_SHORT&&(Q=r.R16UI),O===r.UNSIGNED_INT&&(Q=r.R32UI),O===r.BYTE&&(Q=r.R8I),O===r.SHORT&&(Q=r.R16I),O===r.INT&&(Q=r.R32I)),w===r.RG&&(O===r.FLOAT&&(Q=r.RG32F),O===r.HALF_FLOAT&&(Q=r.RG16F),O===r.UNSIGNED_BYTE&&(Q=r.RG8)),w===r.RG_INTEGER&&(O===r.UNSIGNED_BYTE&&(Q=r.RG8UI),O===r.UNSIGNED_SHORT&&(Q=r.RG16UI),O===r.UNSIGNED_INT&&(Q=r.RG32UI),O===r.BYTE&&(Q=r.RG8I),O===r.SHORT&&(Q=r.RG16I),O===r.INT&&(Q=r.RG32I)),w===r.RGB_INTEGER&&(O===r.UNSIGNED_BYTE&&(Q=r.RGB8UI),O===r.UNSIGNED_SHORT&&(Q=r.RGB16UI),O===r.UNSIGNED_INT&&(Q=r.RGB32UI),O===r.BYTE&&(Q=r.RGB8I),O===r.SHORT&&(Q=r.RGB16I),O===r.INT&&(Q=r.RGB32I)),w===r.RGBA_INTEGER&&(O===r.UNSIGNED_BYTE&&(Q=r.RGBA8UI),O===r.UNSIGNED_SHORT&&(Q=r.RGBA16UI),O===r.UNSIGNED_INT&&(Q=r.RGBA32UI),O===r.BYTE&&(Q=r.RGBA8I),O===r.SHORT&&(Q=r.RGBA16I),O===r.INT&&(Q=r.RGBA32I)),w===r.RGB&&(O===r.UNSIGNED_INT_5_9_9_9_REV&&(Q=r.RGB9_E5),O===r.UNSIGNED_INT_10F_11F_11F_REV&&(Q=r.R11F_G11F_B10F)),w===r.RGBA){let Ce=ie?va:ot.getTransfer(ee);O===r.FLOAT&&(Q=r.RGBA32F),O===r.HALF_FLOAT&&(Q=r.RGBA16F),O===r.UNSIGNED_BYTE&&(Q=Ce===mt?r.SRGB8_ALPHA8:r.RGBA8),O===r.UNSIGNED_SHORT_4_4_4_4&&(Q=r.RGBA4),O===r.UNSIGNED_SHORT_5_5_5_1&&(Q=r.RGB5_A1)}return(Q===r.R16F||Q===r.R32F||Q===r.RG16F||Q===r.RG32F||Q===r.RGBA16F||Q===r.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function M(R,w){let O;return R?w===null||w===us||w===Gr?O=r.DEPTH24_STENCIL8:w===qn?O=r.DEPTH32F_STENCIL8:w===Vr&&(O=r.DEPTH24_STENCIL8,Ne("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===us||w===Gr?O=r.DEPTH_COMPONENT24:w===qn?O=r.DEPTH_COMPONENT32F:w===Vr&&(O=r.DEPTH_COMPONENT16),O}function T(R,w){return m(R)===!0||R.isFramebufferTexture&&R.minFilter!==sn&&R.minFilter!==rn?Math.log2(Math.max(w.width,w.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?w.mipmaps.length:1}function _(R){let w=R.target;w.removeEventListener("dispose",_),I(w),w.isVideoTexture&&h.delete(w)}function E(R){let w=R.target;w.removeEventListener("dispose",E),S(w)}function I(R){let w=n.get(R);if(w.__webglInit===void 0)return;let O=R.source,ee=d.get(O);if(ee){let ie=ee[w.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&A(R),Object.keys(ee).length===0&&d.delete(O)}n.remove(R)}function A(R){let w=n.get(R);r.deleteTexture(w.__webglTexture);let O=R.source,ee=d.get(O);delete ee[w.__cacheKey],a.memory.textures--}function S(R){let w=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(w.__webglFramebuffer[ee]))for(let ie=0;ie<w.__webglFramebuffer[ee].length;ie++)r.deleteFramebuffer(w.__webglFramebuffer[ee][ie]);else r.deleteFramebuffer(w.__webglFramebuffer[ee]);w.__webglDepthbuffer&&r.deleteRenderbuffer(w.__webglDepthbuffer[ee])}else{if(Array.isArray(w.__webglFramebuffer))for(let ee=0;ee<w.__webglFramebuffer.length;ee++)r.deleteFramebuffer(w.__webglFramebuffer[ee]);else r.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&r.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&r.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let ee=0;ee<w.__webglColorRenderbuffer.length;ee++)w.__webglColorRenderbuffer[ee]&&r.deleteRenderbuffer(w.__webglColorRenderbuffer[ee]);w.__webglDepthRenderbuffer&&r.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let O=R.textures;for(let ee=0,ie=O.length;ee<ie;ee++){let Q=n.get(O[ee]);Q.__webglTexture&&(r.deleteTexture(Q.__webglTexture),a.memory.textures--),n.remove(O[ee])}n.remove(R)}let P=0;function F(){P=0}function U(){let R=P;return R>=i.maxTextures&&Ne("WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+i.maxTextures),P+=1,R}function q(R){let w=[];return w.push(R.wrapS),w.push(R.wrapT),w.push(R.wrapR||0),w.push(R.magFilter),w.push(R.minFilter),w.push(R.anisotropy),w.push(R.internalFormat),w.push(R.format),w.push(R.type),w.push(R.generateMipmaps),w.push(R.premultiplyAlpha),w.push(R.flipY),w.push(R.unpackAlignment),w.push(R.colorSpace),w.join()}function X(R,w){let O=n.get(R);if(R.isVideoTexture&&ue(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&O.__version!==R.version){let ee=R.image;if(ee===null)Ne("WebGLRenderer: Texture marked for update but no image data found.");else if(ee.complete===!1)Ne("WebGLRenderer: Texture marked for update but image is incomplete");else{j(O,R,w);return}}else R.isExternalTexture&&(O.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(r.TEXTURE_2D,O.__webglTexture,r.TEXTURE0+w)}function W(R,w){let O=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&O.__version!==R.version){j(O,R,w);return}else R.isExternalTexture&&(O.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(r.TEXTURE_2D_ARRAY,O.__webglTexture,r.TEXTURE0+w)}function V(R,w){let O=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&O.__version!==R.version){j(O,R,w);return}t.bindTexture(r.TEXTURE_3D,O.__webglTexture,r.TEXTURE0+w)}function B(R,w){let O=n.get(R);if(R.version>0&&O.__version!==R.version){K(O,R,w);return}t.bindTexture(r.TEXTURE_CUBE_MAP,O.__webglTexture,r.TEXTURE0+w)}let Z={[di]:r.REPEAT,[Hn]:r.CLAMP_TO_EDGE,[Tr]:r.MIRRORED_REPEAT},D={[sn]:r.NEAREST,[bc]:r.NEAREST_MIPMAP_NEAREST,[Gs]:r.NEAREST_MIPMAP_LINEAR,[rn]:r.LINEAR,[zr]:r.LINEAR_MIPMAP_NEAREST,[ri]:r.LINEAR_MIPMAP_LINEAR},b={[Bf]:r.NEVER,[qf]:r.ALWAYS,[zf]:r.LESS,[Hh]:r.LEQUAL,[Vf]:r.EQUAL,[Wf]:r.GEQUAL,[Gf]:r.GREATER,[Hf]:r.NOTEQUAL};function H(R,w){if(w.type===qn&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===rn||w.magFilter===zr||w.magFilter===Gs||w.magFilter===ri||w.minFilter===rn||w.minFilter===zr||w.minFilter===Gs||w.minFilter===ri)&&Ne("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(R,r.TEXTURE_WRAP_S,Z[w.wrapS]),r.texParameteri(R,r.TEXTURE_WRAP_T,Z[w.wrapT]),(R===r.TEXTURE_3D||R===r.TEXTURE_2D_ARRAY)&&r.texParameteri(R,r.TEXTURE_WRAP_R,Z[w.wrapR]),r.texParameteri(R,r.TEXTURE_MAG_FILTER,D[w.magFilter]),r.texParameteri(R,r.TEXTURE_MIN_FILTER,D[w.minFilter]),w.compareFunction&&(r.texParameteri(R,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(R,r.TEXTURE_COMPARE_FUNC,b[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===sn||w.minFilter!==Gs&&w.minFilter!==ri||w.type===qn&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let O=e.get("EXT_texture_filter_anisotropic");r.texParameterf(R,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,i.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function ce(R,w){let O=!1;R.__webglInit===void 0&&(R.__webglInit=!0,w.addEventListener("dispose",_));let ee=w.source,ie=d.get(ee);ie===void 0&&(ie={},d.set(ee,ie));let Q=q(w);if(Q!==R.__cacheKey){ie[Q]===void 0&&(ie[Q]={texture:r.createTexture(),usedTimes:0},a.memory.textures++,O=!0),ie[Q].usedTimes++;let Ce=ie[R.__cacheKey];Ce!==void 0&&(ie[R.__cacheKey].usedTimes--,Ce.usedTimes===0&&A(w)),R.__cacheKey=Q,R.__webglTexture=ie[Q].texture}return O}function be(R,w,O){return Math.floor(Math.floor(R/O)/w)}function qe(R,w,O,ee){let Q=R.updateRanges;if(Q.length===0)t.texSubImage2D(r.TEXTURE_2D,0,0,0,w.width,w.height,O,ee,w.data);else{Q.sort((re,oe)=>re.start-oe.start);let Ce=0;for(let re=1;re<Q.length;re++){let oe=Q[Ce],ke=Q[re],Le=oe.start+oe.count,ye=be(ke.start,w.width,4),Oe=be(oe.start,w.width,4);ke.start<=Le+1&&ye===Oe&&be(ke.start+ke.count-1,w.width,4)===ye?oe.count=Math.max(oe.count,ke.start+ke.count-oe.start):(++Ce,Q[Ce]=ke)}Q.length=Ce+1;let ge=r.getParameter(r.UNPACK_ROW_LENGTH),Ie=r.getParameter(r.UNPACK_SKIP_PIXELS),Se=r.getParameter(r.UNPACK_SKIP_ROWS);r.pixelStorei(r.UNPACK_ROW_LENGTH,w.width);for(let re=0,oe=Q.length;re<oe;re++){let ke=Q[re],Le=Math.floor(ke.start/4),ye=Math.ceil(ke.count/4),Oe=Le%w.width,N=Math.floor(Le/w.width),xe=ye,de=1;r.pixelStorei(r.UNPACK_SKIP_PIXELS,Oe),r.pixelStorei(r.UNPACK_SKIP_ROWS,N),t.texSubImage2D(r.TEXTURE_2D,0,Oe,N,xe,de,O,ee,w.data)}R.clearUpdateRanges(),r.pixelStorei(r.UNPACK_ROW_LENGTH,ge),r.pixelStorei(r.UNPACK_SKIP_PIXELS,Ie),r.pixelStorei(r.UNPACK_SKIP_ROWS,Se)}}function j(R,w,O){let ee=r.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(ee=r.TEXTURE_2D_ARRAY),w.isData3DTexture&&(ee=r.TEXTURE_3D);let ie=ce(R,w),Q=w.source;t.bindTexture(ee,R.__webglTexture,r.TEXTURE0+O);let Ce=n.get(Q);if(Q.version!==Ce.__version||ie===!0){t.activeTexture(r.TEXTURE0+O);let ge=ot.getPrimaries(ot.workingColorSpace),Ie=w.colorSpace===Gi?null:ot.getPrimaries(w.colorSpace),Se=w.colorSpace===Gi||ge===Ie?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,w.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,w.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Se);let re=g(w.image,!1,i.maxTextureSize);re=le(w,re);let oe=s.convert(w.format,w.colorSpace),ke=s.convert(w.type),Le=v(w.internalFormat,oe,ke,w.colorSpace,w.isVideoTexture);H(ee,w);let ye,Oe=w.mipmaps,N=w.isVideoTexture!==!0,xe=Ce.__version===void 0||ie===!0,de=Q.dataReady,me=T(w,re);if(w.isDepthTexture)Le=M(w.format===Hr,w.type),xe&&(N?t.texStorage2D(r.TEXTURE_2D,1,Le,re.width,re.height):t.texImage2D(r.TEXTURE_2D,0,Le,re.width,re.height,0,oe,ke,null));else if(w.isDataTexture)if(Oe.length>0){N&&xe&&t.texStorage2D(r.TEXTURE_2D,me,Le,Oe[0].width,Oe[0].height);for(let ae=0,se=Oe.length;ae<se;ae++)ye=Oe[ae],N?de&&t.texSubImage2D(r.TEXTURE_2D,ae,0,0,ye.width,ye.height,oe,ke,ye.data):t.texImage2D(r.TEXTURE_2D,ae,Le,ye.width,ye.height,0,oe,ke,ye.data);w.generateMipmaps=!1}else N?(xe&&t.texStorage2D(r.TEXTURE_2D,me,Le,re.width,re.height),de&&qe(w,re,oe,ke)):t.texImage2D(r.TEXTURE_2D,0,Le,re.width,re.height,0,oe,ke,re.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){N&&xe&&t.texStorage3D(r.TEXTURE_2D_ARRAY,me,Le,Oe[0].width,Oe[0].height,re.depth);for(let ae=0,se=Oe.length;ae<se;ae++)if(ye=Oe[ae],w.format!==Un)if(oe!==null)if(N){if(de)if(w.layerUpdates.size>0){let Re=Jh(ye.width,ye.height,w.format,w.type);for(let Ye of w.layerUpdates){let St=ye.data.subarray(Ye*Re/ye.data.BYTES_PER_ELEMENT,(Ye+1)*Re/ye.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ae,0,0,Ye,ye.width,ye.height,1,oe,St)}w.clearLayerUpdates()}else t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ae,0,0,0,ye.width,ye.height,re.depth,oe,ye.data)}else t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,ae,Le,ye.width,ye.height,re.depth,0,ye.data,0,0);else Ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else N?de&&t.texSubImage3D(r.TEXTURE_2D_ARRAY,ae,0,0,0,ye.width,ye.height,re.depth,oe,ke,ye.data):t.texImage3D(r.TEXTURE_2D_ARRAY,ae,Le,ye.width,ye.height,re.depth,0,oe,ke,ye.data)}else{N&&xe&&t.texStorage2D(r.TEXTURE_2D,me,Le,Oe[0].width,Oe[0].height);for(let ae=0,se=Oe.length;ae<se;ae++)ye=Oe[ae],w.format!==Un?oe!==null?N?de&&t.compressedTexSubImage2D(r.TEXTURE_2D,ae,0,0,ye.width,ye.height,oe,ye.data):t.compressedTexImage2D(r.TEXTURE_2D,ae,Le,ye.width,ye.height,0,ye.data):Ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):N?de&&t.texSubImage2D(r.TEXTURE_2D,ae,0,0,ye.width,ye.height,oe,ke,ye.data):t.texImage2D(r.TEXTURE_2D,ae,Le,ye.width,ye.height,0,oe,ke,ye.data)}else if(w.isDataArrayTexture)if(N){if(xe&&t.texStorage3D(r.TEXTURE_2D_ARRAY,me,Le,re.width,re.height,re.depth),de)if(w.layerUpdates.size>0){let ae=Jh(re.width,re.height,w.format,w.type);for(let se of w.layerUpdates){let Re=re.data.subarray(se*ae/re.data.BYTES_PER_ELEMENT,(se+1)*ae/re.data.BYTES_PER_ELEMENT);t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,se,re.width,re.height,1,oe,ke,Re)}w.clearLayerUpdates()}else t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,re.width,re.height,re.depth,oe,ke,re.data)}else t.texImage3D(r.TEXTURE_2D_ARRAY,0,Le,re.width,re.height,re.depth,0,oe,ke,re.data);else if(w.isData3DTexture)N?(xe&&t.texStorage3D(r.TEXTURE_3D,me,Le,re.width,re.height,re.depth),de&&t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,re.width,re.height,re.depth,oe,ke,re.data)):t.texImage3D(r.TEXTURE_3D,0,Le,re.width,re.height,re.depth,0,oe,ke,re.data);else if(w.isFramebufferTexture){if(xe)if(N)t.texStorage2D(r.TEXTURE_2D,me,Le,re.width,re.height);else{let ae=re.width,se=re.height;for(let Re=0;Re<me;Re++)t.texImage2D(r.TEXTURE_2D,Re,Le,ae,se,0,oe,ke,null),ae>>=1,se>>=1}}else if(Oe.length>0){if(N&&xe){let ae=Me(Oe[0]);t.texStorage2D(r.TEXTURE_2D,me,Le,ae.width,ae.height)}for(let ae=0,se=Oe.length;ae<se;ae++)ye=Oe[ae],N?de&&t.texSubImage2D(r.TEXTURE_2D,ae,0,0,oe,ke,ye):t.texImage2D(r.TEXTURE_2D,ae,Le,oe,ke,ye);w.generateMipmaps=!1}else if(N){if(xe){let ae=Me(re);t.texStorage2D(r.TEXTURE_2D,me,Le,ae.width,ae.height)}de&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,oe,ke,re)}else t.texImage2D(r.TEXTURE_2D,0,Le,oe,ke,re);m(w)&&p(ee),Ce.__version=Q.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function K(R,w,O){if(w.image.length!==6)return;let ee=ce(R,w),ie=w.source;t.bindTexture(r.TEXTURE_CUBE_MAP,R.__webglTexture,r.TEXTURE0+O);let Q=n.get(ie);if(ie.version!==Q.__version||ee===!0){t.activeTexture(r.TEXTURE0+O);let Ce=ot.getPrimaries(ot.workingColorSpace),ge=w.colorSpace===Gi?null:ot.getPrimaries(w.colorSpace),Ie=w.colorSpace===Gi||Ce===ge?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,w.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,w.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ie);let Se=w.isCompressedTexture||w.image[0].isCompressedTexture,re=w.image[0]&&w.image[0].isDataTexture,oe=[];for(let se=0;se<6;se++)!Se&&!re?oe[se]=g(w.image[se],!0,i.maxCubemapSize):oe[se]=re?w.image[se].image:w.image[se],oe[se]=le(w,oe[se]);let ke=oe[0],Le=s.convert(w.format,w.colorSpace),ye=s.convert(w.type),Oe=v(w.internalFormat,Le,ye,w.colorSpace),N=w.isVideoTexture!==!0,xe=Q.__version===void 0||ee===!0,de=ie.dataReady,me=T(w,ke);H(r.TEXTURE_CUBE_MAP,w);let ae;if(Se){N&&xe&&t.texStorage2D(r.TEXTURE_CUBE_MAP,me,Oe,ke.width,ke.height);for(let se=0;se<6;se++){ae=oe[se].mipmaps;for(let Re=0;Re<ae.length;Re++){let Ye=ae[Re];w.format!==Un?Le!==null?N?de&&t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+se,Re,0,0,Ye.width,Ye.height,Le,Ye.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+se,Re,Oe,Ye.width,Ye.height,0,Ye.data):Ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):N?de&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+se,Re,0,0,Ye.width,Ye.height,Le,ye,Ye.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+se,Re,Oe,Ye.width,Ye.height,0,Le,ye,Ye.data)}}}else{if(ae=w.mipmaps,N&&xe){ae.length>0&&me++;let se=Me(oe[0]);t.texStorage2D(r.TEXTURE_CUBE_MAP,me,Oe,se.width,se.height)}for(let se=0;se<6;se++)if(re){N?de&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,0,0,oe[se].width,oe[se].height,Le,ye,oe[se].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,Oe,oe[se].width,oe[se].height,0,Le,ye,oe[se].data);for(let Re=0;Re<ae.length;Re++){let St=ae[Re].image[se].image;N?de&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+se,Re+1,0,0,St.width,St.height,Le,ye,St.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+se,Re+1,Oe,St.width,St.height,0,Le,ye,St.data)}}else{N?de&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,0,0,Le,ye,oe[se]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,Oe,Le,ye,oe[se]);for(let Re=0;Re<ae.length;Re++){let Ye=ae[Re];N?de&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+se,Re+1,0,0,Le,ye,Ye.image[se]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+se,Re+1,Oe,Le,ye,Ye.image[se])}}}m(w)&&p(r.TEXTURE_CUBE_MAP),Q.__version=ie.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function ne(R,w,O,ee,ie,Q){let Ce=s.convert(O.format,O.colorSpace),ge=s.convert(O.type),Ie=v(O.internalFormat,Ce,ge,O.colorSpace),Se=n.get(w),re=n.get(O);if(re.__renderTarget=w,!Se.__hasExternalTextures){let oe=Math.max(1,w.width>>Q),ke=Math.max(1,w.height>>Q);ie===r.TEXTURE_3D||ie===r.TEXTURE_2D_ARRAY?t.texImage3D(ie,Q,Ie,oe,ke,w.depth,0,Ce,ge,null):t.texImage2D(ie,Q,Ie,oe,ke,0,Ce,ge,null)}t.bindFramebuffer(r.FRAMEBUFFER,R),te(w)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,ee,ie,re.__webglTexture,0,$(w)):(ie===r.TEXTURE_2D||ie>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,ee,ie,re.__webglTexture,Q),t.bindFramebuffer(r.FRAMEBUFFER,null)}function Ee(R,w,O){if(r.bindRenderbuffer(r.RENDERBUFFER,R),w.depthBuffer){let ee=w.depthTexture,ie=ee&&ee.isDepthTexture?ee.type:null,Q=M(w.stencilBuffer,ie),Ce=w.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ge=$(w);te(w)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,ge,Q,w.width,w.height):O?r.renderbufferStorageMultisample(r.RENDERBUFFER,ge,Q,w.width,w.height):r.renderbufferStorage(r.RENDERBUFFER,Q,w.width,w.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,Ce,r.RENDERBUFFER,R)}else{let ee=w.textures;for(let ie=0;ie<ee.length;ie++){let Q=ee[ie],Ce=s.convert(Q.format,Q.colorSpace),ge=s.convert(Q.type),Ie=v(Q.internalFormat,Ce,ge,Q.colorSpace),Se=$(w);O&&te(w)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,Se,Ie,w.width,w.height):te(w)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Se,Ie,w.width,w.height):r.renderbufferStorage(r.RENDERBUFFER,Ie,w.width,w.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function ve(R,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(r.FRAMEBUFFER,R),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ee=n.get(w.depthTexture);ee.__renderTarget=w,(!ee.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),X(w.depthTexture,0);let ie=ee.__webglTexture,Q=$(w);if(w.depthTexture.format===Er)te(w)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,ie,0,Q):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,ie,0);else if(w.depthTexture.format===Hr)te(w)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,ie,0,Q):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,ie,0);else throw new Error("Unknown depthTexture format")}function De(R){let w=n.get(R),O=R.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==R.depthTexture){let ee=R.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),ee){let ie=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,ee.removeEventListener("dispose",ie)};ee.addEventListener("dispose",ie),w.__depthDisposeCallback=ie}w.__boundDepthTexture=ee}if(R.depthTexture&&!w.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");let ee=R.texture.mipmaps;ee&&ee.length>0?ve(w.__webglFramebuffer[0],R):ve(w.__webglFramebuffer,R)}else if(O){w.__webglDepthbuffer=[];for(let ee=0;ee<6;ee++)if(t.bindFramebuffer(r.FRAMEBUFFER,w.__webglFramebuffer[ee]),w.__webglDepthbuffer[ee]===void 0)w.__webglDepthbuffer[ee]=r.createRenderbuffer(),Ee(w.__webglDepthbuffer[ee],R,!1);else{let ie=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Q=w.__webglDepthbuffer[ee];r.bindRenderbuffer(r.RENDERBUFFER,Q),r.framebufferRenderbuffer(r.FRAMEBUFFER,ie,r.RENDERBUFFER,Q)}}else{let ee=R.texture.mipmaps;if(ee&&ee.length>0?t.bindFramebuffer(r.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(r.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=r.createRenderbuffer(),Ee(w.__webglDepthbuffer,R,!1);else{let ie=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Q=w.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,Q),r.framebufferRenderbuffer(r.FRAMEBUFFER,ie,r.RENDERBUFFER,Q)}}t.bindFramebuffer(r.FRAMEBUFFER,null)}function it(R,w,O){let ee=n.get(R);w!==void 0&&ne(ee.__webglFramebuffer,R,R.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),O!==void 0&&De(R)}function Ue(R){let w=R.texture,O=n.get(R),ee=n.get(w);R.addEventListener("dispose",E);let ie=R.textures,Q=R.isWebGLCubeRenderTarget===!0,Ce=ie.length>1;if(Ce||(ee.__webglTexture===void 0&&(ee.__webglTexture=r.createTexture()),ee.__version=w.version,a.memory.textures++),Q){O.__webglFramebuffer=[];for(let ge=0;ge<6;ge++)if(w.mipmaps&&w.mipmaps.length>0){O.__webglFramebuffer[ge]=[];for(let Ie=0;Ie<w.mipmaps.length;Ie++)O.__webglFramebuffer[ge][Ie]=r.createFramebuffer()}else O.__webglFramebuffer[ge]=r.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){O.__webglFramebuffer=[];for(let ge=0;ge<w.mipmaps.length;ge++)O.__webglFramebuffer[ge]=r.createFramebuffer()}else O.__webglFramebuffer=r.createFramebuffer();if(Ce)for(let ge=0,Ie=ie.length;ge<Ie;ge++){let Se=n.get(ie[ge]);Se.__webglTexture===void 0&&(Se.__webglTexture=r.createTexture(),a.memory.textures++)}if(R.samples>0&&te(R)===!1){O.__webglMultisampledFramebuffer=r.createFramebuffer(),O.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let ge=0;ge<ie.length;ge++){let Ie=ie[ge];O.__webglColorRenderbuffer[ge]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,O.__webglColorRenderbuffer[ge]);let Se=s.convert(Ie.format,Ie.colorSpace),re=s.convert(Ie.type),oe=v(Ie.internalFormat,Se,re,Ie.colorSpace,R.isXRRenderTarget===!0),ke=$(R);r.renderbufferStorageMultisample(r.RENDERBUFFER,ke,oe,R.width,R.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ge,r.RENDERBUFFER,O.__webglColorRenderbuffer[ge])}r.bindRenderbuffer(r.RENDERBUFFER,null),R.depthBuffer&&(O.__webglDepthRenderbuffer=r.createRenderbuffer(),Ee(O.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(Q){t.bindTexture(r.TEXTURE_CUBE_MAP,ee.__webglTexture),H(r.TEXTURE_CUBE_MAP,w);for(let ge=0;ge<6;ge++)if(w.mipmaps&&w.mipmaps.length>0)for(let Ie=0;Ie<w.mipmaps.length;Ie++)ne(O.__webglFramebuffer[ge][Ie],R,w,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ie);else ne(O.__webglFramebuffer[ge],R,w,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0);m(w)&&p(r.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ce){for(let ge=0,Ie=ie.length;ge<Ie;ge++){let Se=ie[ge],re=n.get(Se),oe=r.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(oe=R.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(oe,re.__webglTexture),H(oe,Se),ne(O.__webglFramebuffer,R,Se,r.COLOR_ATTACHMENT0+ge,oe,0),m(Se)&&p(oe)}t.unbindTexture()}else{let ge=r.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ge=R.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(ge,ee.__webglTexture),H(ge,w),w.mipmaps&&w.mipmaps.length>0)for(let Ie=0;Ie<w.mipmaps.length;Ie++)ne(O.__webglFramebuffer[Ie],R,w,r.COLOR_ATTACHMENT0,ge,Ie);else ne(O.__webglFramebuffer,R,w,r.COLOR_ATTACHMENT0,ge,0);m(w)&&p(ge),t.unbindTexture()}R.depthBuffer&&De(R)}function je(R){let w=R.textures;for(let O=0,ee=w.length;O<ee;O++){let ie=w[O];if(m(ie)){let Q=y(R),Ce=n.get(ie).__webglTexture;t.bindTexture(Q,Ce),p(Q),t.unbindTexture()}}}let L=[],fe=[];function Ae(R){if(R.samples>0){if(te(R)===!1){let w=R.textures,O=R.width,ee=R.height,ie=r.COLOR_BUFFER_BIT,Q=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Ce=n.get(R),ge=w.length>1;if(ge)for(let Se=0;Se<w.length;Se++)t.bindFramebuffer(r.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Se,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,Ce.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Se,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer);let Ie=R.texture.mipmaps;Ie&&Ie.length>0?t.bindFramebuffer(r.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer[0]):t.bindFramebuffer(r.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer);for(let Se=0;Se<w.length;Se++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(ie|=r.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(ie|=r.STENCIL_BUFFER_BIT)),ge){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,Ce.__webglColorRenderbuffer[Se]);let re=n.get(w[Se]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,re,0)}r.blitFramebuffer(0,0,O,ee,0,0,O,ee,ie,r.NEAREST),l===!0&&(L.length=0,fe.length=0,L.push(r.COLOR_ATTACHMENT0+Se),R.depthBuffer&&R.resolveDepthBuffer===!1&&(L.push(Q),fe.push(Q),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,fe)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,L))}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),ge)for(let Se=0;Se<w.length;Se++){t.bindFramebuffer(r.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Se,r.RENDERBUFFER,Ce.__webglColorRenderbuffer[Se]);let re=n.get(w[Se]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,Ce.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Se,r.TEXTURE_2D,re,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){let w=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[w])}}}function $(R){return Math.min(i.maxSamples,R.samples)}function te(R){let w=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function ue(R){let w=a.render.frame;h.get(R)!==w&&(h.set(R,w),R.update())}function le(R,w){let O=R.colorSpace,ee=R.format,ie=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||O!==an&&O!==Gi&&(ot.getTransfer(O)===mt?(ee!==Un||ie!==ai)&&Ne("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):tt("WebGLTextures: Unsupported texture color space:",O)),w}function Me(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=U,this.resetTextureUnits=F,this.setTexture2D=X,this.setTexture2DArray=W,this.setTexture3D=V,this.setTextureCube=B,this.rebindTextures=it,this.setupRenderTarget=Ue,this.updateRenderTargetMipmap=je,this.updateMultisampleRenderTarget=Ae,this.setupDepthRenderbuffer=De,this.setupFrameBufferTexture=ne,this.useMultisampledRTT=te}function fv(r,e){function t(n,i=Gi){let s,a=ot.getTransfer(i);if(n===ai)return r.UNSIGNED_BYTE;if(n===vc)return r.UNSIGNED_SHORT_4_4_4_4;if(n===_c)return r.UNSIGNED_SHORT_5_5_5_1;if(n===kh)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===Oh)return r.UNSIGNED_INT_10F_11F_11F_REV;if(n===Nh)return r.BYTE;if(n===Uh)return r.SHORT;if(n===Vr)return r.UNSIGNED_SHORT;if(n===yc)return r.INT;if(n===us)return r.UNSIGNED_INT;if(n===qn)return r.FLOAT;if(n===Hs)return r.HALF_FLOAT;if(n===Bh)return r.ALPHA;if(n===zh)return r.RGB;if(n===Un)return r.RGBA;if(n===Er)return r.DEPTH_COMPONENT;if(n===Hr)return r.DEPTH_STENCIL;if(n===Mc)return r.RED;if(n===Sc)return r.RED_INTEGER;if(n===wc)return r.RG;if(n===Ac)return r.RG_INTEGER;if(n===Tc)return r.RGBA_INTEGER;if(n===ja||n===Ya||n===Ka||n===Ja)if(a===mt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===ja)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ya)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ka)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ja)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===ja)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ya)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ka)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ja)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ec||n===Cc||n===Rc||n===Pc)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Ec)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Cc)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Rc)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Pc)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ic||n===Lc||n===Fc)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Ic||n===Lc)return a===mt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Fc)return a===mt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Dc||n===Nc||n===Uc||n===kc||n===Oc||n===Bc||n===zc||n===Vc||n===Gc||n===Hc||n===Wc||n===qc||n===Xc||n===jc)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Dc)return a===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Nc)return a===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Uc)return a===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===kc)return a===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Oc)return a===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Bc)return a===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===zc)return a===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Vc)return a===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Gc)return a===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Hc)return a===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Wc)return a===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===qc)return a===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Xc)return a===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===jc)return a===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Yc||n===Kc||n===Jc)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===Yc)return a===mt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Kc)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Jc)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Zc||n===Qc||n===$c||n===el)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===Zc)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Qc)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===$c)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===el)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Gr?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:t}}var pv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,mv=`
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

}`,cu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ua(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Wn({vertexShader:pv,fragmentShader:mv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new tn(new ls(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},lu=class extends fi{constructor(e,t){super();let n=this,i=null,s=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,x=null,g=typeof XRWebGLBinding<"u",m=new cu,p={},y=t.getContextAttributes(),v=null,M=null,T=[],_=[],E=new nt,I=null,A=new zt;A.viewport=new dt;let S=new zt;S.viewport=new dt;let P=[A,S],F=new ac,U=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let K=T[j];return K===void 0&&(K=new Lr,T[j]=K),K.getTargetRaySpace()},this.getControllerGrip=function(j){let K=T[j];return K===void 0&&(K=new Lr,T[j]=K),K.getGripSpace()},this.getHand=function(j){let K=T[j];return K===void 0&&(K=new Lr,T[j]=K),K.getHandSpace()};function X(j){let K=_.indexOf(j.inputSource);if(K===-1)return;let ne=T[K];ne!==void 0&&(ne.update(j.inputSource,j.frame,c||a),ne.dispatchEvent({type:j.type,data:j.inputSource}))}function W(){i.removeEventListener("select",X),i.removeEventListener("selectstart",X),i.removeEventListener("selectend",X),i.removeEventListener("squeeze",X),i.removeEventListener("squeezestart",X),i.removeEventListener("squeezeend",X),i.removeEventListener("end",W),i.removeEventListener("inputsourceschange",V);for(let j=0;j<T.length;j++){let K=_[j];K!==null&&(_[j]=null,T[j].disconnect(K))}U=null,q=null,m.reset();for(let j in p)delete p[j];e.setRenderTarget(v),f=null,d=null,u=null,i=null,M=null,qe.stop(),n.isPresenting=!1,e.setPixelRatio(I),e.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){s=j,n.isPresenting===!0&&Ne("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){o=j,n.isPresenting===!0&&Ne("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&g&&(u=new XRWebGLBinding(i,t)),u},this.getFrame=function(){return x},this.getSession=function(){return i},this.setSession=async function(j){if(i=j,i!==null){if(v=e.getRenderTarget(),i.addEventListener("select",X),i.addEventListener("selectstart",X),i.addEventListener("selectend",X),i.addEventListener("squeeze",X),i.addEventListener("squeezestart",X),i.addEventListener("squeezeend",X),i.addEventListener("end",W),i.addEventListener("inputsourceschange",V),y.xrCompatible!==!0&&await t.makeXRCompatible(),I=e.getPixelRatio(),e.getSize(E),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let ne=null,Ee=null,ve=null;y.depth&&(ve=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ne=y.stencil?Hr:Er,Ee=y.stencil?Gr:us);let De={colorFormat:t.RGBA8,depthFormat:ve,scaleFactor:s};u=this.getBinding(),d=u.createProjectionLayer(De),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),M=new pi(d.textureWidth,d.textureHeight,{format:Un,type:ai,depthTexture:new Na(d.textureWidth,d.textureHeight,Ee,void 0,void 0,void 0,void 0,void 0,void 0,ne),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let ne={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(i,t,ne),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new pi(f.framebufferWidth,f.framebufferHeight,{format:Un,type:ai,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),qe.setContext(i),qe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function V(j){for(let K=0;K<j.removed.length;K++){let ne=j.removed[K],Ee=_.indexOf(ne);Ee>=0&&(_[Ee]=null,T[Ee].disconnect(ne))}for(let K=0;K<j.added.length;K++){let ne=j.added[K],Ee=_.indexOf(ne);if(Ee===-1){for(let De=0;De<T.length;De++)if(De>=_.length){_.push(ne),Ee=De;break}else if(_[De]===null){_[De]=ne,Ee=De;break}if(Ee===-1)break}let ve=T[Ee];ve&&ve.connect(ne)}}let B=new k,Z=new k;function D(j,K,ne){B.setFromMatrixPosition(K.matrixWorld),Z.setFromMatrixPosition(ne.matrixWorld);let Ee=B.distanceTo(Z),ve=K.projectionMatrix.elements,De=ne.projectionMatrix.elements,it=ve[14]/(ve[10]-1),Ue=ve[14]/(ve[10]+1),je=(ve[9]+1)/ve[5],L=(ve[9]-1)/ve[5],fe=(ve[8]-1)/ve[0],Ae=(De[8]+1)/De[0],$=it*fe,te=it*Ae,ue=Ee/(-fe+Ae),le=ue*-fe;if(K.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(le),j.translateZ(ue),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),ve[10]===-1)j.projectionMatrix.copy(K.projectionMatrix),j.projectionMatrixInverse.copy(K.projectionMatrixInverse);else{let Me=it+ue,R=Ue+ue,w=$-le,O=te+(Ee-le),ee=je*Ue/R*Me,ie=L*Ue/R*Me;j.projectionMatrix.makePerspective(w,O,ee,ie,Me,R),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function b(j,K){K===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(K.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(i===null)return;let K=j.near,ne=j.far;m.texture!==null&&(m.depthNear>0&&(K=m.depthNear),m.depthFar>0&&(ne=m.depthFar)),F.near=S.near=A.near=K,F.far=S.far=A.far=ne,(U!==F.near||q!==F.far)&&(i.updateRenderState({depthNear:F.near,depthFar:F.far}),U=F.near,q=F.far),F.layers.mask=j.layers.mask|6,A.layers.mask=F.layers.mask&3,S.layers.mask=F.layers.mask&5;let Ee=j.parent,ve=F.cameras;b(F,Ee);for(let De=0;De<ve.length;De++)b(ve[De],Ee);ve.length===2?D(F,A,S):F.projectionMatrix.copy(A.projectionMatrix),H(j,F,Ee)};function H(j,K,ne){ne===null?j.matrix.copy(K.matrixWorld):(j.matrix.copy(ne.matrixWorld),j.matrix.invert(),j.matrix.multiply(K.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(K.projectionMatrix),j.projectionMatrixInverse.copy(K.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=Fs*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(j){l=j,d!==null&&(d.fixedFoveation=j),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=j)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(F)},this.getCameraTexture=function(j){return p[j]};let ce=null;function be(j,K){if(h=K.getViewerPose(c||a),x=K,h!==null){let ne=h.views;f!==null&&(e.setRenderTargetFramebuffer(M,f.framebuffer),e.setRenderTarget(M));let Ee=!1;ne.length!==F.cameras.length&&(F.cameras.length=0,Ee=!0);for(let Ue=0;Ue<ne.length;Ue++){let je=ne[Ue],L=null;if(f!==null)L=f.getViewport(je);else{let Ae=u.getViewSubImage(d,je);L=Ae.viewport,Ue===0&&(e.setRenderTargetTextures(M,Ae.colorTexture,Ae.depthStencilTexture),e.setRenderTarget(M))}let fe=P[Ue];fe===void 0&&(fe=new zt,fe.layers.enable(Ue),fe.viewport=new dt,P[Ue]=fe),fe.matrix.fromArray(je.transform.matrix),fe.matrix.decompose(fe.position,fe.quaternion,fe.scale),fe.projectionMatrix.fromArray(je.projectionMatrix),fe.projectionMatrixInverse.copy(fe.projectionMatrix).invert(),fe.viewport.set(L.x,L.y,L.width,L.height),Ue===0&&(F.matrix.copy(fe.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),Ee===!0&&F.cameras.push(fe)}let ve=i.enabledFeatures;if(ve&&ve.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&g){u=n.getBinding();let Ue=u.getDepthInformation(ne[0]);Ue&&Ue.isValid&&Ue.texture&&m.init(Ue,i.renderState)}if(ve&&ve.includes("camera-access")&&g){e.state.unbindTexture(),u=n.getBinding();for(let Ue=0;Ue<ne.length;Ue++){let je=ne[Ue].camera;if(je){let L=p[je];L||(L=new Ua,p[je]=L);let fe=u.getCameraImage(je);L.sourceTexture=fe}}}}for(let ne=0;ne<T.length;ne++){let Ee=_[ne],ve=T[ne];Ee!==null&&ve!==void 0&&ve.update(Ee,K,c||a)}ce&&ce(j,K),K.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:K}),x=null}let qe=new vp;qe.setAnimationLoop(be),this.setAnimationLoop=function(j){ce=j},this.dispose=function(){}}},Xs=new si,xv=new Je;function gv(r,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,jh(r)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,y,v,M){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),u(m,p)):p.isMeshPhongMaterial?(s(m,p),h(m,p)):p.isMeshStandardMaterial?(s(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,M)):p.isMeshMatcapMaterial?(s(m,p),x(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),g(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,y,v):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===vn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===vn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let y=e.get(p),v=y.envMap,M=y.envMapRotation;v&&(m.envMap.value=v,Xs.copy(M),Xs.x*=-1,Xs.y*=-1,Xs.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Xs.y*=-1,Xs.z*=-1),m.envMapRotation.value.setFromMatrix4(xv.makeRotationFromEuler(Xs)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,y,v){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*y,m.scale.value=v*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,y){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===vn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,p){p.matcap&&(m.matcap.value=p.matcap)}function g(m,p){let y=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function bv(r,e,t,n){let i={},s={},a=[],o=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,v){let M=v.program;n.uniformBlockBinding(y,M)}function c(y,v){let M=i[y.id];M===void 0&&(x(y),M=h(y),i[y.id]=M,y.addEventListener("dispose",m));let T=v.program;n.updateUBOMapping(y,T);let _=e.render.frame;s[y.id]!==_&&(d(y),s[y.id]=_)}function h(y){let v=u();y.__bindingPointIndex=v;let M=r.createBuffer(),T=y.__size,_=y.usage;return r.bindBuffer(r.UNIFORM_BUFFER,M),r.bufferData(r.UNIFORM_BUFFER,T,_),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,v,M),M}function u(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return tt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){let v=i[y.id],M=y.uniforms,T=y.__cache;r.bindBuffer(r.UNIFORM_BUFFER,v);for(let _=0,E=M.length;_<E;_++){let I=Array.isArray(M[_])?M[_]:[M[_]];for(let A=0,S=I.length;A<S;A++){let P=I[A];if(f(P,_,A,T)===!0){let F=P.__offset,U=Array.isArray(P.value)?P.value:[P.value],q=0;for(let X=0;X<U.length;X++){let W=U[X],V=g(W);typeof W=="number"||typeof W=="boolean"?(P.__data[0]=W,r.bufferSubData(r.UNIFORM_BUFFER,F+q,P.__data)):W.isMatrix3?(P.__data[0]=W.elements[0],P.__data[1]=W.elements[1],P.__data[2]=W.elements[2],P.__data[3]=0,P.__data[4]=W.elements[3],P.__data[5]=W.elements[4],P.__data[6]=W.elements[5],P.__data[7]=0,P.__data[8]=W.elements[6],P.__data[9]=W.elements[7],P.__data[10]=W.elements[8],P.__data[11]=0):(W.toArray(P.__data,q),q+=V.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,F,P.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function f(y,v,M,T){let _=y.value,E=v+"_"+M;if(T[E]===void 0)return typeof _=="number"||typeof _=="boolean"?T[E]=_:T[E]=_.clone(),!0;{let I=T[E];if(typeof _=="number"||typeof _=="boolean"){if(I!==_)return T[E]=_,!0}else if(I.equals(_)===!1)return I.copy(_),!0}return!1}function x(y){let v=y.uniforms,M=0,T=16;for(let E=0,I=v.length;E<I;E++){let A=Array.isArray(v[E])?v[E]:[v[E]];for(let S=0,P=A.length;S<P;S++){let F=A[S],U=Array.isArray(F.value)?F.value:[F.value];for(let q=0,X=U.length;q<X;q++){let W=U[q],V=g(W),B=M%T,Z=B%V.boundary,D=B+Z;M+=Z,D!==0&&T-D<V.storage&&(M+=T-D),F.__data=new Float32Array(V.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=M,M+=V.storage}}}let _=M%T;return _>0&&(M+=T-_),y.__size=M,y.__cache={},this}function g(y){let v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=48,v.storage=48):y.isMatrix4?(v.boundary=64,v.storage=64):y.isTexture?Ne("WebGLRenderer: Texture samplers can not be part of an uniforms group."):Ne("WebGLRenderer: Unsupported uniform value type.",y),v}function m(y){let v=y.target;v.removeEventListener("dispose",m);let M=a.indexOf(v.__bindingPointIndex);a.splice(M,1),r.deleteBuffer(i[v.id]),delete i[v.id],delete s[v.id]}function p(){for(let y in i)r.deleteBuffer(i[y]);a=[],i={},s={}}return{bind:l,update:c,dispose:p}}var yv=new Uint16Array([11481,15204,11534,15171,11808,15015,12385,14843,12894,14716,13396,14600,13693,14483,13976,14366,14237,14171,14405,13961,14511,13770,14605,13598,14687,13444,14760,13305,14822,13066,14876,12857,14923,12675,14963,12517,14997,12379,15025,12230,15049,12023,15070,11843,15086,11687,15100,11551,15111,11433,15120,11330,15127,11217,15132,11060,15135,10922,15138,10801,15139,10695,15139,10600,13012,14923,13020,14917,13064,14886,13176,14800,13349,14666,13513,14526,13724,14398,13960,14230,14200,14020,14383,13827,14488,13651,14583,13491,14667,13348,14740,13132,14803,12908,14856,12713,14901,12542,14938,12394,14968,12241,14992,12017,15010,11822,15024,11654,15034,11507,15041,11380,15044,11269,15044,11081,15042,10913,15037,10764,15031,10635,15023,10520,15014,10419,15003,10330,13657,14676,13658,14673,13670,14660,13698,14622,13750,14547,13834,14442,13956,14317,14112,14093,14291,13889,14407,13704,14499,13538,14586,13389,14664,13201,14733,12966,14792,12758,14842,12577,14882,12418,14915,12272,14940,12033,14959,11826,14972,11646,14980,11490,14983,11355,14983,11212,14979,11008,14971,10830,14961,10675,14950,10540,14936,10420,14923,10315,14909,10204,14894,10041,14089,14460,14090,14459,14096,14452,14112,14431,14141,14388,14186,14305,14252,14130,14341,13941,14399,13756,14467,13585,14539,13430,14610,13272,14677,13026,14737,12808,14790,12617,14833,12449,14869,12303,14896,12065,14916,11845,14929,11655,14937,11490,14939,11347,14936,11184,14930,10970,14921,10783,14912,10621,14900,10480,14885,10356,14867,10247,14848,10062,14827,9894,14805,9745,14400,14208,14400,14206,14402,14198,14406,14174,14415,14122,14427,14035,14444,13913,14469,13767,14504,13613,14548,13463,14598,13324,14651,13082,14704,12858,14752,12658,14795,12483,14831,12330,14860,12106,14881,11875,14895,11675,14903,11501,14905,11351,14903,11178,14900,10953,14892,10757,14880,10589,14865,10442,14847,10313,14827,10162,14805,9965,14782,9792,14757,9642,14731,9507,14562,13883,14562,13883,14563,13877,14566,13862,14570,13830,14576,13773,14584,13689,14595,13582,14613,13461,14637,13336,14668,13120,14704,12897,14741,12695,14776,12516,14808,12358,14835,12150,14856,11910,14870,11701,14878,11519,14882,11361,14884,11187,14880,10951,14871,10748,14858,10572,14842,10418,14823,10286,14801,10099,14777,9897,14751,9722,14725,9567,14696,9430,14666,9309,14702,13604,14702,13604,14702,13600,14703,13591,14705,13570,14707,13533,14709,13477,14712,13400,14718,13305,14727,13106,14743,12907,14762,12716,14784,12539,14807,12380,14827,12190,14844,11943,14855,11727,14863,11539,14870,11376,14871,11204,14868,10960,14858,10748,14845,10565,14829,10406,14809,10269,14786,10058,14761,9852,14734,9671,14705,9512,14674,9374,14641,9253,14608,9076,14821,13366,14821,13365,14821,13364,14821,13358,14821,13344,14821,13320,14819,13252,14817,13145,14815,13011,14814,12858,14817,12698,14823,12539,14832,12389,14841,12214,14850,11968,14856,11750,14861,11558,14866,11390,14867,11226,14862,10972,14853,10754,14840,10565,14823,10401,14803,10259,14780,10032,14754,9820,14725,9635,14694,9473,14661,9333,14627,9203,14593,8988,14557,8798,14923,13014,14922,13014,14922,13012,14922,13004,14920,12987,14919,12957,14915,12907,14909,12834,14902,12738,14894,12623,14888,12498,14883,12370,14880,12203,14878,11970,14875,11759,14873,11569,14874,11401,14872,11243,14865,10986,14855,10762,14842,10568,14825,10401,14804,10255,14781,10017,14754,9799,14725,9611,14692,9445,14658,9301,14623,9139,14587,8920,14548,8729,14509,8562,15008,12672,15008,12672,15008,12671,15007,12667,15005,12656,15001,12637,14997,12605,14989,12556,14978,12490,14966,12407,14953,12313,14940,12136,14927,11934,14914,11742,14903,11563,14896,11401,14889,11247,14879,10992,14866,10767,14851,10570,14833,10400,14812,10252,14789,10007,14761,9784,14731,9592,14698,9424,14663,9279,14627,9088,14588,8868,14548,8676,14508,8508,14467,8360,15080,12386,15080,12386,15079,12385,15078,12383,15076,12378,15072,12367,15066,12347,15057,12315,15045,12253,15030,12138,15012,11998,14993,11845,14972,11685,14951,11530,14935,11383,14920,11228,14904,10981,14887,10762,14870,10567,14850,10397,14827,10248,14803,9997,14774,9771,14743,9578,14710,9407,14674,9259,14637,9048,14596,8826,14555,8632,14514,8464,14471,8317,14427,8182,15139,12008,15139,12008,15138,12008,15137,12007,15135,12003,15130,11990,15124,11969,15115,11929,15102,11872,15086,11794,15064,11693,15041,11581,15013,11459,14987,11336,14966,11170,14944,10944,14921,10738,14898,10552,14875,10387,14850,10239,14824,9983,14794,9758,14762,9563,14728,9392,14692,9244,14653,9014,14611,8791,14569,8597,14526,8427,14481,8281,14436,8110,14391,7885,15188,11617,15188,11617,15187,11617,15186,11618,15183,11617,15179,11612,15173,11601,15163,11581,15150,11546,15133,11495,15110,11427,15083,11346,15051,11246,15024,11057,14996,10868,14967,10687,14938,10517,14911,10362,14882,10206,14853,9956,14821,9737,14787,9543,14752,9375,14715,9228,14675,8980,14632,8760,14589,8565,14544,8395,14498,8248,14451,8049,14404,7824,14357,7630,15228,11298,15228,11298,15227,11299,15226,11301,15223,11303,15219,11302,15213,11299,15204,11290,15191,11271,15174,11217,15150,11129,15119,11015,15087,10886,15057,10744,15024,10599,14990,10455,14957,10318,14924,10143,14891,9911,14856,9701,14820,9516,14782,9352,14744,9200,14703,8946,14659,8725,14615,8533,14568,8366,14521,8220,14472,7992,14423,7770,14374,7578,14315,7408,15260,10819,15260,10819,15259,10822,15258,10826,15256,10832,15251,10836,15246,10841,15237,10838,15225,10821,15207,10788,15183,10734,15151,10660,15120,10571,15087,10469,15049,10359,15012,10249,14974,10041,14937,9837,14900,9647,14860,9475,14820,9320,14779,9147,14736,8902,14691,8688,14646,8499,14598,8335,14549,8189,14499,7940,14448,7720,14397,7529,14347,7363,14256,7218,15285,10410,15285,10411,15285,10413,15284,10418,15282,10425,15278,10434,15272,10442,15264,10449,15252,10445,15235,10433,15210,10403,15179,10358,15149,10301,15113,10218,15073,10059,15033,9894,14991,9726,14951,9565,14909,9413,14865,9273,14822,9073,14777,8845,14730,8641,14682,8459,14633,8300,14583,8129,14531,7883,14479,7670,14426,7482,14373,7321,14305,7176,14201,6939,15305,9939,15305,9940,15305,9945,15304,9955,15302,9967,15298,9989,15293,10010,15286,10033,15274,10044,15258,10045,15233,10022,15205,9975,15174,9903,15136,9808,15095,9697,15053,9578,15009,9451,14965,9327,14918,9198,14871,8973,14825,8766,14775,8579,14725,8408,14675,8259,14622,8058,14569,7821,14515,7615,14460,7435,14405,7276,14350,7108,14256,6866,14149,6653,15321,9444,15321,9445,15321,9448,15320,9458,15317,9470,15314,9490,15310,9515,15302,9540,15292,9562,15276,9579,15251,9577,15226,9559,15195,9519,15156,9463,15116,9389,15071,9304,15025,9208,14978,9023,14927,8838,14878,8661,14827,8496,14774,8344,14722,8206,14667,7973,14612,7749,14556,7555,14499,7382,14443,7229,14385,7025,14322,6791,14210,6588,14100,6409,15333,8920,15333,8921,15332,8927,15332,8943,15329,8965,15326,9002,15322,9048,15316,9106,15307,9162,15291,9204,15267,9221,15244,9221,15212,9196,15175,9134,15133,9043,15088,8930,15040,8801,14990,8665,14938,8526,14886,8391,14830,8261,14775,8087,14719,7866,14661,7664,14603,7482,14544,7322,14485,7178,14426,6936,14367,6713,14281,6517,14166,6348,14054,6198,15341,8360,15341,8361,15341,8366,15341,8379,15339,8399,15336,8431,15332,8473,15326,8527,15318,8585,15302,8632,15281,8670,15258,8690,15227,8690,15191,8664,15149,8612,15104,8543,15055,8456,15001,8360,14948,8259,14892,8122,14834,7923,14776,7734,14716,7558,14656,7397,14595,7250,14534,7070,14472,6835,14410,6628,14350,6443,14243,6283,14125,6135,14010,5889,15348,7715,15348,7717,15348,7725,15347,7745,15345,7780,15343,7836,15339,7905,15334,8e3,15326,8103,15310,8193,15293,8239,15270,8270,15240,8287,15204,8283,15163,8260,15118,8223,15067,8143,15014,8014,14958,7873,14899,7723,14839,7573,14778,7430,14715,7293,14652,7164,14588,6931,14524,6720,14460,6531,14396,6362,14330,6210,14207,6015,14086,5781,13969,5576,15352,7114,15352,7116,15352,7128,15352,7159,15350,7195,15348,7237,15345,7299,15340,7374,15332,7457,15317,7544,15301,7633,15280,7703,15251,7754,15216,7775,15176,7767,15131,7733,15079,7670,15026,7588,14967,7492,14906,7387,14844,7278,14779,7171,14714,6965,14648,6770,14581,6587,14515,6420,14448,6269,14382,6123,14299,5881,14172,5665,14049,5477,13929,5310,15355,6329,15355,6330,15355,6339,15355,6362,15353,6410,15351,6472,15349,6572,15344,6688,15337,6835,15323,6985,15309,7142,15287,7220,15260,7277,15226,7310,15188,7326,15142,7318,15090,7285,15036,7239,14976,7177,14914,7045,14849,6892,14782,6736,14714,6581,14645,6433,14576,6293,14506,6164,14438,5946,14369,5733,14270,5540,14140,5369,14014,5216,13892,5043,15357,5483,15357,5484,15357,5496,15357,5528,15356,5597,15354,5692,15351,5835,15347,6011,15339,6195,15328,6317,15314,6446,15293,6566,15268,6668,15235,6746,15197,6796,15152,6811,15101,6790,15046,6748,14985,6673,14921,6583,14854,6479,14785,6371,14714,6259,14643,6149,14571,5946,14499,5750,14428,5567,14358,5401,14242,5250,14109,5111,13980,4870,13856,4657,15359,4555,15359,4557,15358,4573,15358,4633,15357,4715,15355,4841,15353,5061,15349,5216,15342,5391,15331,5577,15318,5770,15299,5967,15274,6150,15243,6223,15206,6280,15161,6310,15111,6317,15055,6300,14994,6262,14928,6208,14860,6141,14788,5994,14715,5838,14641,5684,14566,5529,14492,5384,14418,5247,14346,5121,14216,4892,14079,4682,13948,4496,13822,4330,15359,3498,15359,3501,15359,3520,15359,3598,15358,3719,15356,3860,15355,4137,15351,4305,15344,4563,15334,4809,15321,5116,15303,5273,15280,5418,15250,5547,15214,5653,15170,5722,15120,5761,15064,5763,15002,5733,14935,5673,14865,5597,14792,5504,14716,5400,14640,5294,14563,5185,14486,5041,14410,4841,14335,4655,14191,4482,14051,4325,13918,4183,13790,4012,15360,2282,15360,2285,15360,2306,15360,2401,15359,2547,15357,2748,15355,3103,15352,3349,15345,3675,15336,4020,15324,4272,15307,4496,15285,4716,15255,4908,15220,5086,15178,5170,15128,5214,15072,5234,15010,5231,14943,5206,14871,5166,14796,5102,14718,4971,14639,4833,14559,4687,14480,4541,14402,4401,14315,4268,14167,4142,14025,3958,13888,3747,13759,3556,15360,923,15360,925,15360,946,15360,1052,15359,1214,15357,1494,15356,1892,15352,2274,15346,2663,15338,3099,15326,3393,15309,3679,15288,3980,15260,4183,15226,4325,15185,4437,15136,4517,15080,4570,15018,4591,14950,4581,14877,4545,14800,4485,14720,4411,14638,4325,14556,4231,14475,4136,14395,3988,14297,3803,14145,3628,13999,3465,13861,3314,13729,3177,15360,263,15360,264,15360,272,15360,325,15359,407,15358,548,15356,780,15352,1144,15347,1580,15339,2099,15328,2425,15312,2795,15292,3133,15264,3329,15232,3517,15191,3689,15143,3819,15088,3923,15025,3978,14956,3999,14882,3979,14804,3931,14722,3855,14639,3756,14554,3645,14470,3529,14388,3409,14279,3289,14124,3173,13975,3055,13834,2848,13701,2658,15360,49,15360,49,15360,52,15360,75,15359,111,15358,201,15356,283,15353,519,15348,726,15340,1045,15329,1415,15314,1795,15295,2173,15269,2410,15237,2649,15197,2866,15150,3054,15095,3140,15032,3196,14963,3228,14888,3236,14808,3224,14725,3191,14639,3146,14553,3088,14466,2976,14382,2836,14262,2692,14103,2549,13952,2409,13808,2278,13674,2154,15360,4,15360,4,15360,4,15360,13,15359,33,15358,59,15357,112,15353,199,15348,302,15341,456,15331,628,15316,827,15297,1082,15272,1332,15241,1601,15202,1851,15156,2069,15101,2172,15039,2256,14970,2314,14894,2348,14813,2358,14728,2344,14640,2311,14551,2263,14463,2203,14376,2133,14247,2059,14084,1915,13930,1761,13784,1609,13648,1464,15360,0,15360,0,15360,0,15360,3,15359,18,15358,26,15357,53,15354,80,15348,97,15341,165,15332,238,15318,326,15299,427,15275,529,15245,654,15207,771,15161,885,15108,994,15046,1089,14976,1170,14900,1229,14817,1266,14731,1284,14641,1282,14550,1260,14460,1223,14370,1174,14232,1116,14066,1050,13909,981,13761,910,13623,839]),Hi=null;function vv(){return Hi===null&&(Hi=new Nr(yv,32,32,wc,Hs),Hi.minFilter=rn,Hi.magFilter=rn,Hi.wrapS=Hn,Hi.wrapT=Hn,Hi.generateMipmaps=!1,Hi.needsUpdate=!0),Hi}var rl=class{constructor(e={}){let{canvas:t=Xf(),context:n=null,depth:i=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;let x=new Set([Tc,Ac,Sc]),g=new Set([ai,us,Vr,Gr,vc,_c]),m=new Uint32Array(4),p=new Int32Array(4),y=null,v=null,M=[],T=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Vi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,E=!1;this._outputColorSpace=Ut;let I=0,A=0,S=null,P=-1,F=null,U=new dt,q=new dt,X=null,W=new ze(0),V=0,B=t.width,Z=t.height,D=1,b=null,H=null,ce=new dt(0,0,B,Z),be=new dt(0,0,B,Z),qe=!1,j=new Ur,K=!1,ne=!1,Ee=new Je,ve=new k,De=new dt,it={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ue=!1;function je(){return S===null?D:1}let L=n;function fe(C,z){return t.getContext(C,z)}try{let C={alpha:!0,depth:i,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"181"}`),t.addEventListener("webglcontextlost",ae,!1),t.addEventListener("webglcontextrestored",se,!1),t.addEventListener("webglcontextcreationerror",Re,!1),L===null){let z="webgl2";if(L=fe(z,C),L===null)throw fe(z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw C("WebGLRenderer: "+C.message),C}let Ae,$,te,ue,le,Me,R,w,O,ee,ie,Q,Ce,ge,Ie,Se,re,oe,ke,Le,ye,Oe,N,xe;function de(){Ae=new Ub(L),Ae.init(),Oe=new fv(L,Ae),$=new Eb(L,Ae,e,Oe),te=new uv(L,Ae),$.reversedDepthBuffer&&d&&te.buffers.depth.setReversed(!0),ue=new Bb(L),le=new Qy,Me=new dv(L,Ae,te,le,$,Oe,ue),R=new Rb(_),w=new Nb(_),O=new Hm(L),N=new Ab(L,O),ee=new kb(L,O,ue,N),ie=new Vb(L,ee,O,ue),ke=new zb(L,$,Me),Se=new Cb(le),Q=new Zy(_,R,w,Ae,$,N,Se),Ce=new gv(_,le),ge=new ev,Ie=new av(Ae),oe=new wb(_,R,w,te,ie,f,l),re=new lv(_,ie,$),xe=new bv(L,ue,$,te),Le=new Tb(L,Ae,ue),ye=new Ob(L,Ae,ue),ue.programs=Q.programs,_.capabilities=$,_.extensions=Ae,_.properties=le,_.renderLists=ge,_.shadowMap=re,_.state=te,_.info=ue}de();let me=new lu(_,L);this.xr=me,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let C=Ae.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=Ae.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return D},this.setPixelRatio=function(C){C!==void 0&&(D=C,this.setSize(B,Z,!1))},this.getSize=function(C){return C.set(B,Z)},this.setSize=function(C,z,Y=!0){if(me.isPresenting){Ne("WebGLRenderer: Can't change size while VR device is presenting.");return}B=C,Z=z,t.width=Math.floor(C*D),t.height=Math.floor(z*D),Y===!0&&(t.style.width=C+"px",t.style.height=z+"px"),this.setViewport(0,0,C,z)},this.getDrawingBufferSize=function(C){return C.set(B*D,Z*D).floor()},this.setDrawingBufferSize=function(C,z,Y){B=C,Z=z,D=Y,t.width=Math.floor(C*Y),t.height=Math.floor(z*Y),this.setViewport(0,0,C,z)},this.getCurrentViewport=function(C){return C.copy(U)},this.getViewport=function(C){return C.copy(ce)},this.setViewport=function(C,z,Y,J){C.isVector4?ce.set(C.x,C.y,C.z,C.w):ce.set(C,z,Y,J),te.viewport(U.copy(ce).multiplyScalar(D).round())},this.getScissor=function(C){return C.copy(be)},this.setScissor=function(C,z,Y,J){C.isVector4?be.set(C.x,C.y,C.z,C.w):be.set(C,z,Y,J),te.scissor(q.copy(be).multiplyScalar(D).round())},this.getScissorTest=function(){return qe},this.setScissorTest=function(C){te.setScissorTest(qe=C)},this.setOpaqueSort=function(C){b=C},this.setTransparentSort=function(C){H=C},this.getClearColor=function(C){return C.copy(oe.getClearColor())},this.setClearColor=function(){oe.setClearColor(...arguments)},this.getClearAlpha=function(){return oe.getClearAlpha()},this.setClearAlpha=function(){oe.setClearAlpha(...arguments)},this.clear=function(C=!0,z=!0,Y=!0){let J=0;if(C){let G=!1;if(S!==null){let pe=S.texture.format;G=x.has(pe)}if(G){let pe=S.texture.type,we=g.has(pe),Pe=oe.getClearColor(),Te=oe.getClearAlpha(),He=Pe.r,Xe=Pe.g,Be=Pe.b;we?(m[0]=He,m[1]=Xe,m[2]=Be,m[3]=Te,L.clearBufferuiv(L.COLOR,0,m)):(p[0]=He,p[1]=Xe,p[2]=Be,p[3]=Te,L.clearBufferiv(L.COLOR,0,p))}else J|=L.COLOR_BUFFER_BIT}z&&(J|=L.DEPTH_BUFFER_BIT),Y&&(J|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ae,!1),t.removeEventListener("webglcontextrestored",se,!1),t.removeEventListener("webglcontextcreationerror",Re,!1),oe.dispose(),ge.dispose(),Ie.dispose(),le.dispose(),R.dispose(),w.dispose(),ie.dispose(),N.dispose(),xe.dispose(),Q.dispose(),me.dispose(),me.removeEventListener("sessionstart",ud),me.removeEventListener("sessionend",dd),vs.stop()};function ae(C){C.preventDefault(),Ma("WebGLRenderer: Context Lost."),E=!0}function se(){Ma("WebGLRenderer: Context Restored."),E=!1;let C=ue.autoReset,z=re.enabled,Y=re.autoUpdate,J=re.needsUpdate,G=re.type;de(),ue.autoReset=C,re.enabled=z,re.autoUpdate=Y,re.needsUpdate=J,re.type=G}function Re(C){tt("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function Ye(C){let z=C.target;z.removeEventListener("dispose",Ye),St(z)}function St(C){bt(C),le.remove(C)}function bt(C){let z=le.get(C).programs;z!==void 0&&(z.forEach(function(Y){Q.releaseProgram(Y)}),C.isShaderMaterial&&Q.releaseShaderCache(C))}this.renderBufferDirect=function(C,z,Y,J,G,pe){z===null&&(z=it);let we=G.isMesh&&G.matrixWorld.determinant()<0,Pe=U0(C,z,Y,J,G);te.setMaterial(J,we);let Te=Y.index,He=1;if(J.wireframe===!0){if(Te=ee.getWireframeAttribute(Y),Te===void 0)return;He=2}let Xe=Y.drawRange,Be=Y.attributes.position,at=Xe.start*He,yt=(Xe.start+Xe.count)*He;pe!==null&&(at=Math.max(at,pe.start*He),yt=Math.min(yt,(pe.start+pe.count)*He)),Te!==null?(at=Math.max(at,0),yt=Math.min(yt,Te.count)):Be!=null&&(at=Math.max(at,0),yt=Math.min(yt,Be.count));let Dt=yt-at;if(Dt<0||Dt===1/0)return;N.setup(G,J,Pe,Y,Te);let Nt,_t=Le;if(Te!==null&&(Nt=O.get(Te),_t=ye,_t.setIndex(Nt)),G.isMesh)J.wireframe===!0?(te.setLineWidth(J.wireframeLinewidth*je()),_t.setMode(L.LINES)):_t.setMode(L.TRIANGLES);else if(G.isLine){let Ve=J.linewidth;Ve===void 0&&(Ve=1),te.setLineWidth(Ve*je()),G.isLineSegments?_t.setMode(L.LINES):G.isLineLoop?_t.setMode(L.LINE_LOOP):_t.setMode(L.LINE_STRIP)}else G.isPoints?_t.setMode(L.POINTS):G.isSprite&&_t.setMode(L.TRIANGLES);if(G.isBatchedMesh)if(G._multiDrawInstances!==null)Pr("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),_t.renderMultiDrawInstances(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount,G._multiDrawInstances);else if(Ae.get("WEBGL_multi_draw"))_t.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let Ve=G._multiDrawStarts,It=G._multiDrawCounts,ut=G._multiDrawCount,Rn=Te?O.get(Te).bytesPerElement:1,hr=le.get(J).currentProgram.getUniforms();for(let Pn=0;Pn<ut;Pn++)hr.setValue(L,"_gl_DrawID",Pn),_t.render(Ve[Pn]/Rn,It[Pn])}else if(G.isInstancedMesh)_t.renderInstances(at,Dt,G.count);else if(Y.isInstancedBufferGeometry){let Ve=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,It=Math.min(Y.instanceCount,Ve);_t.renderInstances(at,Dt,It)}else _t.render(at,Dt)};function li(C,z,Y){C.transparent===!0&&C.side===fn&&C.forceSinglePass===!1?(C.side=vn,C.needsUpdate=!0,go(C,z,Y),C.side=ii,C.needsUpdate=!0,go(C,z,Y),C.side=fn):go(C,z,Y)}this.compile=function(C,z,Y=null){Y===null&&(Y=C),v=Ie.get(Y),v.init(z),T.push(v),Y.traverseVisible(function(G){G.isLight&&G.layers.test(z.layers)&&(v.pushLight(G),G.castShadow&&v.pushShadow(G))}),C!==Y&&C.traverseVisible(function(G){G.isLight&&G.layers.test(z.layers)&&(v.pushLight(G),G.castShadow&&v.pushShadow(G))}),v.setupLights();let J=new Set;return C.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let pe=G.material;if(pe)if(Array.isArray(pe))for(let we=0;we<pe.length;we++){let Pe=pe[we];li(Pe,Y,G),J.add(Pe)}else li(pe,Y,G),J.add(pe)}),v=T.pop(),J},this.compileAsync=function(C,z,Y=null){let J=this.compile(C,z,Y);return new Promise(G=>{function pe(){if(J.forEach(function(we){le.get(we).currentProgram.isReady()&&J.delete(we)}),J.size===0){G(C);return}setTimeout(pe,10)}Ae.get("KHR_parallel_shader_compile")!==null?pe():setTimeout(pe,10)})};let Jn=null;function N0(C){Jn&&Jn(C)}function ud(){vs.stop()}function dd(){vs.start()}let vs=new vp;vs.setAnimationLoop(N0),typeof self<"u"&&vs.setContext(self),this.setAnimationLoop=function(C){Jn=C,me.setAnimationLoop(C),C===null?vs.stop():vs.start()},me.addEventListener("sessionstart",ud),me.addEventListener("sessionend",dd),this.render=function(C,z){if(z!==void 0&&z.isCamera!==!0){tt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),me.enabled===!0&&me.isPresenting===!0&&(me.cameraAutoUpdate===!0&&me.updateCamera(z),z=me.getCamera()),C.isScene===!0&&C.onBeforeRender(_,C,z,S),v=Ie.get(C,T.length),v.init(z),T.push(v),Ee.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),j.setFromProjectionMatrix(Ee,ti,z.reversedDepth),ne=this.localClippingEnabled,K=Se.init(this.clippingPlanes,ne),y=ge.get(C,M.length),y.init(),M.push(y),me.enabled===!0&&me.isPresenting===!0){let pe=_.xr.getDepthSensingMesh();pe!==null&&ql(pe,z,-1/0,_.sortObjects)}ql(C,z,0,_.sortObjects),y.finish(),_.sortObjects===!0&&y.sort(b,H),Ue=me.enabled===!1||me.isPresenting===!1||me.hasDepthSensing()===!1,Ue&&oe.addToRenderList(y,C),this.info.render.frame++,K===!0&&Se.beginShadows();let Y=v.state.shadowsArray;re.render(Y,C,z),K===!0&&Se.endShadows(),this.info.autoReset===!0&&this.info.reset();let J=y.opaque,G=y.transmissive;if(v.setupLights(),z.isArrayCamera){let pe=z.cameras;if(G.length>0)for(let we=0,Pe=pe.length;we<Pe;we++){let Te=pe[we];pd(J,G,C,Te)}Ue&&oe.render(C);for(let we=0,Pe=pe.length;we<Pe;we++){let Te=pe[we];fd(y,C,Te,Te.viewport)}}else G.length>0&&pd(J,G,C,z),Ue&&oe.render(C),fd(y,C,z);S!==null&&A===0&&(Me.updateMultisampleRenderTarget(S),Me.updateRenderTargetMipmap(S)),C.isScene===!0&&C.onAfterRender(_,C,z),N.resetDefaultState(),P=-1,F=null,T.pop(),T.length>0?(v=T[T.length-1],K===!0&&Se.setGlobalState(_.clippingPlanes,v.state.camera)):v=null,M.pop(),M.length>0?y=M[M.length-1]:y=null};function ql(C,z,Y,J){if(C.visible===!1)return;if(C.layers.test(z.layers)){if(C.isGroup)Y=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(z);else if(C.isLight)v.pushLight(C),C.castShadow&&v.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||j.intersectsSprite(C)){J&&De.setFromMatrixPosition(C.matrixWorld).applyMatrix4(Ee);let we=ie.update(C),Pe=C.material;Pe.visible&&y.push(C,we,Pe,Y,De.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||j.intersectsObject(C))){let we=ie.update(C),Pe=C.material;if(J&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),De.copy(C.boundingSphere.center)):(we.boundingSphere===null&&we.computeBoundingSphere(),De.copy(we.boundingSphere.center)),De.applyMatrix4(C.matrixWorld).applyMatrix4(Ee)),Array.isArray(Pe)){let Te=we.groups;for(let He=0,Xe=Te.length;He<Xe;He++){let Be=Te[He],at=Pe[Be.materialIndex];at&&at.visible&&y.push(C,we,at,Y,De.z,Be)}}else Pe.visible&&y.push(C,we,Pe,Y,De.z,null)}}let pe=C.children;for(let we=0,Pe=pe.length;we<Pe;we++)ql(pe[we],z,Y,J)}function fd(C,z,Y,J){let{opaque:G,transmissive:pe,transparent:we}=C;v.setupLightsView(Y),K===!0&&Se.setGlobalState(_.clippingPlanes,Y),J&&te.viewport(U.copy(J)),G.length>0&&xo(G,z,Y),pe.length>0&&xo(pe,z,Y),we.length>0&&xo(we,z,Y),te.buffers.depth.setTest(!0),te.buffers.depth.setMask(!0),te.buffers.color.setMask(!0),te.setPolygonOffset(!1)}function pd(C,z,Y,J){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;v.state.transmissionRenderTarget[J.id]===void 0&&(v.state.transmissionRenderTarget[J.id]=new pi(1,1,{generateMipmaps:!0,type:Ae.has("EXT_color_buffer_half_float")||Ae.has("EXT_color_buffer_float")?Hs:ai,minFilter:ri,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ot.workingColorSpace}));let pe=v.state.transmissionRenderTarget[J.id],we=J.viewport||U;pe.setSize(we.z*_.transmissionResolutionScale,we.w*_.transmissionResolutionScale);let Pe=_.getRenderTarget(),Te=_.getActiveCubeFace(),He=_.getActiveMipmapLevel();_.setRenderTarget(pe),_.getClearColor(W),V=_.getClearAlpha(),V<1&&_.setClearColor(16777215,.5),_.clear(),Ue&&oe.render(Y);let Xe=_.toneMapping;_.toneMapping=Vi;let Be=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),v.setupLightsView(J),K===!0&&Se.setGlobalState(_.clippingPlanes,J),xo(C,Y,J),Me.updateMultisampleRenderTarget(pe),Me.updateRenderTargetMipmap(pe),Ae.has("WEBGL_multisampled_render_to_texture")===!1){let at=!1;for(let yt=0,Dt=z.length;yt<Dt;yt++){let Nt=z[yt],{object:_t,geometry:Ve,material:It,group:ut}=Nt;if(It.side===fn&&_t.layers.test(J.layers)){let Rn=It.side;It.side=vn,It.needsUpdate=!0,md(_t,Y,J,Ve,It,ut),It.side=Rn,It.needsUpdate=!0,at=!0}}at===!0&&(Me.updateMultisampleRenderTarget(pe),Me.updateRenderTargetMipmap(pe))}_.setRenderTarget(Pe,Te,He),_.setClearColor(W,V),Be!==void 0&&(J.viewport=Be),_.toneMapping=Xe}function xo(C,z,Y){let J=z.isScene===!0?z.overrideMaterial:null;for(let G=0,pe=C.length;G<pe;G++){let we=C[G],{object:Pe,geometry:Te,group:He}=we,Xe=we.material;Xe.allowOverride===!0&&J!==null&&(Xe=J),Pe.layers.test(Y.layers)&&md(Pe,z,Y,Te,Xe,He)}}function md(C,z,Y,J,G,pe){C.onBeforeRender(_,z,Y,J,G,pe),C.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),G.onBeforeRender(_,z,Y,J,C,pe),G.transparent===!0&&G.side===fn&&G.forceSinglePass===!1?(G.side=vn,G.needsUpdate=!0,_.renderBufferDirect(Y,z,J,G,C,pe),G.side=ii,G.needsUpdate=!0,_.renderBufferDirect(Y,z,J,G,C,pe),G.side=fn):_.renderBufferDirect(Y,z,J,G,C,pe),C.onAfterRender(_,z,Y,J,G,pe)}function go(C,z,Y){z.isScene!==!0&&(z=it);let J=le.get(C),G=v.state.lights,pe=v.state.shadowsArray,we=G.state.version,Pe=Q.getParameters(C,G.state,pe,z,Y),Te=Q.getProgramCacheKey(Pe),He=J.programs;J.environment=C.isMeshStandardMaterial?z.environment:null,J.fog=z.fog,J.envMap=(C.isMeshStandardMaterial?w:R).get(C.envMap||J.environment),J.envMapRotation=J.environment!==null&&C.envMap===null?z.environmentRotation:C.envMapRotation,He===void 0&&(C.addEventListener("dispose",Ye),He=new Map,J.programs=He);let Xe=He.get(Te);if(Xe!==void 0){if(J.currentProgram===Xe&&J.lightsStateVersion===we)return gd(C,Pe),Xe}else Pe.uniforms=Q.getUniforms(C),C.onBeforeCompile(Pe,_),Xe=Q.acquireProgram(Pe,Te),He.set(Te,Xe),J.uniforms=Pe.uniforms;let Be=J.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Be.clippingPlanes=Se.uniform),gd(C,Pe),J.needsLights=O0(C),J.lightsStateVersion=we,J.needsLights&&(Be.ambientLightColor.value=G.state.ambient,Be.lightProbe.value=G.state.probe,Be.directionalLights.value=G.state.directional,Be.directionalLightShadows.value=G.state.directionalShadow,Be.spotLights.value=G.state.spot,Be.spotLightShadows.value=G.state.spotShadow,Be.rectAreaLights.value=G.state.rectArea,Be.ltc_1.value=G.state.rectAreaLTC1,Be.ltc_2.value=G.state.rectAreaLTC2,Be.pointLights.value=G.state.point,Be.pointLightShadows.value=G.state.pointShadow,Be.hemisphereLights.value=G.state.hemi,Be.directionalShadowMap.value=G.state.directionalShadowMap,Be.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Be.spotShadowMap.value=G.state.spotShadowMap,Be.spotLightMatrix.value=G.state.spotLightMatrix,Be.spotLightMap.value=G.state.spotLightMap,Be.pointShadowMap.value=G.state.pointShadowMap,Be.pointShadowMatrix.value=G.state.pointShadowMatrix),J.currentProgram=Xe,J.uniformsList=null,Xe}function xd(C){if(C.uniformsList===null){let z=C.currentProgram.getUniforms();C.uniformsList=Xr.seqWithValue(z.seq,C.uniforms)}return C.uniformsList}function gd(C,z){let Y=le.get(C);Y.outputColorSpace=z.outputColorSpace,Y.batching=z.batching,Y.batchingColor=z.batchingColor,Y.instancing=z.instancing,Y.instancingColor=z.instancingColor,Y.instancingMorph=z.instancingMorph,Y.skinning=z.skinning,Y.morphTargets=z.morphTargets,Y.morphNormals=z.morphNormals,Y.morphColors=z.morphColors,Y.morphTargetsCount=z.morphTargetsCount,Y.numClippingPlanes=z.numClippingPlanes,Y.numIntersection=z.numClipIntersection,Y.vertexAlphas=z.vertexAlphas,Y.vertexTangents=z.vertexTangents,Y.toneMapping=z.toneMapping}function U0(C,z,Y,J,G){z.isScene!==!0&&(z=it),Me.resetTextureUnits();let pe=z.fog,we=J.isMeshStandardMaterial?z.environment:null,Pe=S===null?_.outputColorSpace:S.isXRRenderTarget===!0?S.texture.colorSpace:an,Te=(J.isMeshStandardMaterial?w:R).get(J.envMap||we),He=J.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,Xe=!!Y.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),Be=!!Y.morphAttributes.position,at=!!Y.morphAttributes.normal,yt=!!Y.morphAttributes.color,Dt=Vi;J.toneMapped&&(S===null||S.isXRRenderTarget===!0)&&(Dt=_.toneMapping);let Nt=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,_t=Nt!==void 0?Nt.length:0,Ve=le.get(J),It=v.state.lights;if(K===!0&&(ne===!0||C!==F)){let bn=C===F&&J.id===P;Se.setState(J,C,bn)}let ut=!1;J.version===Ve.__version?(Ve.needsLights&&Ve.lightsStateVersion!==It.state.version||Ve.outputColorSpace!==Pe||G.isBatchedMesh&&Ve.batching===!1||!G.isBatchedMesh&&Ve.batching===!0||G.isBatchedMesh&&Ve.batchingColor===!0&&G.colorTexture===null||G.isBatchedMesh&&Ve.batchingColor===!1&&G.colorTexture!==null||G.isInstancedMesh&&Ve.instancing===!1||!G.isInstancedMesh&&Ve.instancing===!0||G.isSkinnedMesh&&Ve.skinning===!1||!G.isSkinnedMesh&&Ve.skinning===!0||G.isInstancedMesh&&Ve.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Ve.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Ve.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Ve.instancingMorph===!1&&G.morphTexture!==null||Ve.envMap!==Te||J.fog===!0&&Ve.fog!==pe||Ve.numClippingPlanes!==void 0&&(Ve.numClippingPlanes!==Se.numPlanes||Ve.numIntersection!==Se.numIntersection)||Ve.vertexAlphas!==He||Ve.vertexTangents!==Xe||Ve.morphTargets!==Be||Ve.morphNormals!==at||Ve.morphColors!==yt||Ve.toneMapping!==Dt||Ve.morphTargetsCount!==_t)&&(ut=!0):(ut=!0,Ve.__version=J.version);let Rn=Ve.currentProgram;ut===!0&&(Rn=go(J,z,G));let hr=!1,Pn=!1,ca=!1,Lt=Rn.getUniforms(),Mn=Ve.uniforms;if(te.useProgram(Rn.program)&&(hr=!0,Pn=!0,ca=!0),J.id!==P&&(P=J.id,Pn=!0),hr||F!==C){te.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),Lt.setValue(L,"projectionMatrix",C.projectionMatrix),Lt.setValue(L,"viewMatrix",C.matrixWorldInverse);let Sn=Lt.map.cameraPosition;Sn!==void 0&&Sn.setValue(L,ve.setFromMatrixPosition(C.matrixWorld)),$.logarithmicDepthBuffer&&Lt.setValue(L,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&Lt.setValue(L,"isOrthographic",C.isOrthographicCamera===!0),F!==C&&(F=C,Pn=!0,ca=!0)}if(G.isSkinnedMesh){Lt.setOptional(L,G,"bindMatrix"),Lt.setOptional(L,G,"bindMatrixInverse");let bn=G.skeleton;bn&&(bn.boneTexture===null&&bn.computeBoneTexture(),Lt.setValue(L,"boneTexture",bn.boneTexture,Me))}G.isBatchedMesh&&(Lt.setOptional(L,G,"batchingTexture"),Lt.setValue(L,"batchingTexture",G._matricesTexture,Me),Lt.setOptional(L,G,"batchingIdTexture"),Lt.setValue(L,"batchingIdTexture",G._indirectTexture,Me),Lt.setOptional(L,G,"batchingColorTexture"),G._colorsTexture!==null&&Lt.setValue(L,"batchingColorTexture",G._colorsTexture,Me));let Vn=Y.morphAttributes;if((Vn.position!==void 0||Vn.normal!==void 0||Vn.color!==void 0)&&ke.update(G,Y,Rn),(Pn||Ve.receiveShadow!==G.receiveShadow)&&(Ve.receiveShadow=G.receiveShadow,Lt.setValue(L,"receiveShadow",G.receiveShadow)),J.isMeshGouraudMaterial&&J.envMap!==null&&(Mn.envMap.value=Te,Mn.flipEnvMap.value=Te.isCubeTexture&&Te.isRenderTargetTexture===!1?-1:1),J.isMeshStandardMaterial&&J.envMap===null&&z.environment!==null&&(Mn.envMapIntensity.value=z.environmentIntensity),Mn.dfgLUT!==void 0&&(Mn.dfgLUT.value=vv()),Pn&&(Lt.setValue(L,"toneMappingExposure",_.toneMappingExposure),Ve.needsLights&&k0(Mn,ca),pe&&J.fog===!0&&Ce.refreshFogUniforms(Mn,pe),Ce.refreshMaterialUniforms(Mn,J,D,Z,v.state.transmissionRenderTarget[C.id]),Xr.upload(L,xd(Ve),Mn,Me)),J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(Xr.upload(L,xd(Ve),Mn,Me),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&Lt.setValue(L,"center",G.center),Lt.setValue(L,"modelViewMatrix",G.modelViewMatrix),Lt.setValue(L,"normalMatrix",G.normalMatrix),Lt.setValue(L,"modelMatrix",G.matrixWorld),J.isShaderMaterial||J.isRawShaderMaterial){let bn=J.uniformsGroups;for(let Sn=0,Xl=bn.length;Sn<Xl;Sn++){let _s=bn[Sn];xe.update(_s,Rn),xe.bind(_s,Rn)}}return Rn}function k0(C,z){C.ambientLightColor.needsUpdate=z,C.lightProbe.needsUpdate=z,C.directionalLights.needsUpdate=z,C.directionalLightShadows.needsUpdate=z,C.pointLights.needsUpdate=z,C.pointLightShadows.needsUpdate=z,C.spotLights.needsUpdate=z,C.spotLightShadows.needsUpdate=z,C.rectAreaLights.needsUpdate=z,C.hemisphereLights.needsUpdate=z}function O0(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return I},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return S},this.setRenderTargetTextures=function(C,z,Y){let J=le.get(C);J.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,J.__autoAllocateDepthBuffer===!1&&(J.__useRenderToTexture=!1),le.get(C.texture).__webglTexture=z,le.get(C.depthTexture).__webglTexture=J.__autoAllocateDepthBuffer?void 0:Y,J.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,z){let Y=le.get(C);Y.__webglFramebuffer=z,Y.__useDefaultFramebuffer=z===void 0};let B0=L.createFramebuffer();this.setRenderTarget=function(C,z=0,Y=0){S=C,I=z,A=Y;let J=!0,G=null,pe=!1,we=!1;if(C){let Te=le.get(C);if(Te.__useDefaultFramebuffer!==void 0)te.bindFramebuffer(L.FRAMEBUFFER,null),J=!1;else if(Te.__webglFramebuffer===void 0)Me.setupRenderTarget(C);else if(Te.__hasExternalTextures)Me.rebindTextures(C,le.get(C.texture).__webglTexture,le.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let Be=C.depthTexture;if(Te.__boundDepthTexture!==Be){if(Be!==null&&le.has(Be)&&(C.width!==Be.image.width||C.height!==Be.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Me.setupDepthRenderbuffer(C)}}let He=C.texture;(He.isData3DTexture||He.isDataArrayTexture||He.isCompressedArrayTexture)&&(we=!0);let Xe=le.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Xe[z])?G=Xe[z][Y]:G=Xe[z],pe=!0):C.samples>0&&Me.useMultisampledRTT(C)===!1?G=le.get(C).__webglMultisampledFramebuffer:Array.isArray(Xe)?G=Xe[Y]:G=Xe,U.copy(C.viewport),q.copy(C.scissor),X=C.scissorTest}else U.copy(ce).multiplyScalar(D).floor(),q.copy(be).multiplyScalar(D).floor(),X=qe;if(Y!==0&&(G=B0),te.bindFramebuffer(L.FRAMEBUFFER,G)&&J&&te.drawBuffers(C,G),te.viewport(U),te.scissor(q),te.setScissorTest(X),pe){let Te=le.get(C.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+z,Te.__webglTexture,Y)}else if(we){let Te=z;for(let He=0;He<C.textures.length;He++){let Xe=le.get(C.textures[He]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+He,Xe.__webglTexture,Y,Te)}}else if(C!==null&&Y!==0){let Te=le.get(C.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Te.__webglTexture,Y)}P=-1},this.readRenderTargetPixels=function(C,z,Y,J,G,pe,we,Pe=0){if(!(C&&C.isWebGLRenderTarget)){tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Te=le.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&we!==void 0&&(Te=Te[we]),Te){te.bindFramebuffer(L.FRAMEBUFFER,Te);try{let He=C.textures[Pe],Xe=He.format,Be=He.type;if(!$.textureFormatReadable(Xe)){tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!$.textureTypeReadable(Be)){tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=C.width-J&&Y>=0&&Y<=C.height-G&&(C.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Pe),L.readPixels(z,Y,J,G,Oe.convert(Xe),Oe.convert(Be),pe))}finally{let He=S!==null?le.get(S).__webglFramebuffer:null;te.bindFramebuffer(L.FRAMEBUFFER,He)}}},this.readRenderTargetPixelsAsync=async function(C,z,Y,J,G,pe,we,Pe=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Te=le.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&we!==void 0&&(Te=Te[we]),Te)if(z>=0&&z<=C.width-J&&Y>=0&&Y<=C.height-G){te.bindFramebuffer(L.FRAMEBUFFER,Te);let He=C.textures[Pe],Xe=He.format,Be=He.type;if(!$.textureFormatReadable(Xe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!$.textureTypeReadable(Be))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let at=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,at),L.bufferData(L.PIXEL_PACK_BUFFER,pe.byteLength,L.STREAM_READ),C.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Pe),L.readPixels(z,Y,J,G,Oe.convert(Xe),Oe.convert(Be),0);let yt=S!==null?le.get(S).__webglFramebuffer:null;te.bindFramebuffer(L.FRAMEBUFFER,yt);let Dt=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await jf(L,Dt,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,at),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,pe),L.deleteBuffer(at),L.deleteSync(Dt),pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,z=null,Y=0){let J=Math.pow(2,-Y),G=Math.floor(C.image.width*J),pe=Math.floor(C.image.height*J),we=z!==null?z.x:0,Pe=z!==null?z.y:0;Me.setTexture2D(C,0),L.copyTexSubImage2D(L.TEXTURE_2D,Y,0,0,we,Pe,G,pe),te.unbindTexture()};let z0=L.createFramebuffer(),V0=L.createFramebuffer();this.copyTextureToTexture=function(C,z,Y=null,J=null,G=0,pe=null){pe===null&&(G!==0?(Pr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),pe=G,G=0):pe=0);let we,Pe,Te,He,Xe,Be,at,yt,Dt,Nt=C.isCompressedTexture?C.mipmaps[pe]:C.image;if(Y!==null)we=Y.max.x-Y.min.x,Pe=Y.max.y-Y.min.y,Te=Y.isBox3?Y.max.z-Y.min.z:1,He=Y.min.x,Xe=Y.min.y,Be=Y.isBox3?Y.min.z:0;else{let Vn=Math.pow(2,-G);we=Math.floor(Nt.width*Vn),Pe=Math.floor(Nt.height*Vn),C.isDataArrayTexture?Te=Nt.depth:C.isData3DTexture?Te=Math.floor(Nt.depth*Vn):Te=1,He=0,Xe=0,Be=0}J!==null?(at=J.x,yt=J.y,Dt=J.z):(at=0,yt=0,Dt=0);let _t=Oe.convert(z.format),Ve=Oe.convert(z.type),It;z.isData3DTexture?(Me.setTexture3D(z,0),It=L.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(Me.setTexture2DArray(z,0),It=L.TEXTURE_2D_ARRAY):(Me.setTexture2D(z,0),It=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,z.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,z.unpackAlignment);let ut=L.getParameter(L.UNPACK_ROW_LENGTH),Rn=L.getParameter(L.UNPACK_IMAGE_HEIGHT),hr=L.getParameter(L.UNPACK_SKIP_PIXELS),Pn=L.getParameter(L.UNPACK_SKIP_ROWS),ca=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,Nt.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Nt.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,He),L.pixelStorei(L.UNPACK_SKIP_ROWS,Xe),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Be);let Lt=C.isDataArrayTexture||C.isData3DTexture,Mn=z.isDataArrayTexture||z.isData3DTexture;if(C.isDepthTexture){let Vn=le.get(C),bn=le.get(z),Sn=le.get(Vn.__renderTarget),Xl=le.get(bn.__renderTarget);te.bindFramebuffer(L.READ_FRAMEBUFFER,Sn.__webglFramebuffer),te.bindFramebuffer(L.DRAW_FRAMEBUFFER,Xl.__webglFramebuffer);for(let _s=0;_s<Te;_s++)Lt&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,le.get(C).__webglTexture,G,Be+_s),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,le.get(z).__webglTexture,pe,Dt+_s)),L.blitFramebuffer(He,Xe,we,Pe,at,yt,we,Pe,L.DEPTH_BUFFER_BIT,L.NEAREST);te.bindFramebuffer(L.READ_FRAMEBUFFER,null),te.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(G!==0||C.isRenderTargetTexture||le.has(C)){let Vn=le.get(C),bn=le.get(z);te.bindFramebuffer(L.READ_FRAMEBUFFER,z0),te.bindFramebuffer(L.DRAW_FRAMEBUFFER,V0);for(let Sn=0;Sn<Te;Sn++)Lt?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Vn.__webglTexture,G,Be+Sn):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Vn.__webglTexture,G),Mn?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,bn.__webglTexture,pe,Dt+Sn):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,bn.__webglTexture,pe),G!==0?L.blitFramebuffer(He,Xe,we,Pe,at,yt,we,Pe,L.COLOR_BUFFER_BIT,L.NEAREST):Mn?L.copyTexSubImage3D(It,pe,at,yt,Dt+Sn,He,Xe,we,Pe):L.copyTexSubImage2D(It,pe,at,yt,He,Xe,we,Pe);te.bindFramebuffer(L.READ_FRAMEBUFFER,null),te.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else Mn?C.isDataTexture||C.isData3DTexture?L.texSubImage3D(It,pe,at,yt,Dt,we,Pe,Te,_t,Ve,Nt.data):z.isCompressedArrayTexture?L.compressedTexSubImage3D(It,pe,at,yt,Dt,we,Pe,Te,_t,Nt.data):L.texSubImage3D(It,pe,at,yt,Dt,we,Pe,Te,_t,Ve,Nt):C.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,pe,at,yt,we,Pe,_t,Ve,Nt.data):C.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,pe,at,yt,Nt.width,Nt.height,_t,Nt.data):L.texSubImage2D(L.TEXTURE_2D,pe,at,yt,we,Pe,_t,Ve,Nt);L.pixelStorei(L.UNPACK_ROW_LENGTH,ut),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Rn),L.pixelStorei(L.UNPACK_SKIP_PIXELS,hr),L.pixelStorei(L.UNPACK_SKIP_ROWS,Pn),L.pixelStorei(L.UNPACK_SKIP_IMAGES,ca),pe===0&&z.generateMipmaps&&L.generateMipmap(It),te.unbindTexture()},this.initRenderTarget=function(C){le.get(C).__webglFramebuffer===void 0&&Me.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?Me.setTextureCube(C,0):C.isData3DTexture?Me.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?Me.setTexture2DArray(C,0):Me.setTexture2D(C,0),te.unbindTexture()},this.resetState=function(){I=0,A=0,S=null,te.reset(),N.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ti}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ot._getDrawingBufferColorSpace(e),t.unpackColorSpace=ot._getUnpackColorSpace()}};function Tp(r){if(r.userData.cut436)return;let e=r.getAttribute("position"),t=r.getAttribute("uv"),n=new kt(new Float32Array(3*e.count),3),i=0,s=0;for(let a=0;a<e.count;a++){let o=e.getX(a),l=e.getY(a),c=e.getZ(a);n.setXYZ(a,o,l,c);let h=Math.abs(t.getX(a)-.5),u=1-t.getY(a);if(h>.18||u>.792||c<84||c>131||Math.abs(o)>17)continue;let d=Si.smoothstep(131-c,0,34),f=Math.hypot(o,l);if(f<4)continue;let x=d*(2.45+.6*Math.cos(6*Math.atan2(l,o))),g=Si.smoothstep(105-c,0,14)*(4.6+.1*l);n.setXYZ(a,o*(1+x/f),l*(1+x/f),c-g),(x>.01||g>.01)&&i++,s=Math.max(s,Math.hypot(x,g))}r.setAttribute("position",n),r.deleteAttribute("normal"),r.computeVertexNormals(),r.computeBoundingBox(),r.computeBoundingSphere(),r.userData.cut436={changed:i,peak:s}}var Ap=new WeakMap;function Ep(r,e){r.traverse(t=>{if(!(t instanceof Xt))return;let n=t.geometry,i=Ap.get(n)??new Map;Ap.set(n,i);let s=i.get(e);if(s){t.geometry=s;return}let a=new en;for(let[d,f]of Object.entries(n.attributes))d!=="normal"&&d!=="position"&&a.setAttribute(d,f);a.setIndex(n.index);let o=n.getAttribute("position"),l=new kt(new Float32Array(3*o.count),3),c=t.material.name.startsWith("f"),h=!t.material.name.endsWith("_body"),u=Si.smoothstep;for(let d=0;d<o.count;d++){let f=o.getX(d),x=o.getY(d),g=o.getZ(d),m=g-(c?0:6);if(h){let p=u(m,144,157)*(e===1?-.027:.053);l.setXYZ(d,f*(1+p),x*(1+p*.54),g+(m-149)*p)}else{let p=u(m,43,82)*(1-u(m,136,149))*(1-u(Math.abs(f),15,28)),y=u(m,109,133),v=1-u(m,105,135),M=e===1?.025+.085*y:.144*v-.034,T=e===1?.03+.04*y:.145*v+.025;l.setXYZ(d,f*(1+M*p),x*(1+T*p),g)}}a.setAttribute("position",l),a.computeVertexNormals(),a.userData={...n.userData,shape:e},i.set(e,a),t.geometry=a})}var Kr=["Student","Faculty","Campus staff","Visitor"],_v=["Curious","Outgoing","Thoughtful","Practical"],Ai=["Unspecified","Asian","Black or African American","Hispanic or Latino","Indigenous","Middle Eastern or North African","Native Hawaiian or Pacific Islander","White","Multiracial","Self-described"],uu=["Original","Bear purple","Moss","Clay","Navy","Lake","Ochre"],cl=["#ffffff","#794da8","#437660","#b45743","#304264","#26899c","#d09b4b"],du=["Original","Light","Warm","Medium","Tan","Deep"],ll=["#ffffff","#f3cca7","#e6ae87","#c78a61","#935736","#5c3425"],hl=["Classic","Athletic","Compact"],ul={f08:1,m17:1,f17:2,m04:2,m06:1,f02:2,m01:2},fu={f08:4},eo=["Original","Everyday tee","Denim & leather","Campus jacket","Smart layers","Training kit","Button-up"],dl=["Original","Short","Swept back","Textured","Side part","Tied or cropped"],Ys=["Unspecified","United States","Brazil","Japan","Nigeria","Mexico","Canada","India","Ghana","France","Australia","China","Kenya","South Korea","Colombia","Germany","Vietnam","T\xFCrkiye","Argentina","Egypt","Indonesia","Italy","New Zealand","Spain","United Kingdom"],Mv=["f07","m18","f14","m17","f13","m04","f08","m12","f04","m06","f17","m10","m01","f01","m07","f02","m09"];var Sv={player:{name:"Alex",role:"Student",country:Ys[0],shape:0,style:0,hair:0,origin:Ai[0],trait:"Curious",model:"f07",top:1,tone:0},slot:0,friends:[{person:{name:"Jamie",role:"Visitor",origin:Ai[0],trait:"Thoughtful",model:"m04",top:4,tone:0},invite:!1},{person:{name:"Maya",role:"Student",origin:Ai[0],trait:"Outgoing",model:"f14",top:2,tone:0},invite:!1},{person:{name:"Avery",role:"Faculty",origin:Ai[0],trait:"Practical",model:"m10",top:0,tone:0},invite:!1}]},pu="fwu-mini",$S={name:"Dr. Yanan Wu",role:"Faculty",model:pu,origin:Ai[0],trait:"Curious",top:0,tone:0},hu=(r,e)=>typeof r=="string"&&r.trim().replace(/[<>\x00-\x1f]/g,"").slice(0,30)||e;function wv(r,e){return{name:hu(r?.name,e.name),model:Mv.includes(r?.model)?r.model:e.model,role:Kr.includes(r?.role)?r.role:e.role,trait:_v.includes(r?.trait)?r.trait:e.trait,origin:hu(r?.origin,e.origin),top:Number.isInteger(r?.top)&&cl[r.top]?r.top:0,country:hu(r?.country,Ys[0]),shape:Number.isInteger(r?.shape)&&hl[r.shape]?r.shape:r?.shape===void 0?ul[r?.model]??0:0,style:Number.isInteger(r?.style)&&eo[r.style]?r.style:0,hair:Number.isInteger(r?.hair)&&dl[r.hair]?r.hair:r?.hair===void 0?fu[r?.model]??0:0,tone:Number.isInteger(r?.tone)&&ll[r.tone]?r.tone:0}}function Ks(r){return wv(r,Sv.player)}var Cp={f01:14986642,f02:13670778,m07:13931881,m09:15250564,f14:13405290,f07:13999227,f04:14458752,f13:13865585,f17:14391930,f08:13604983,m10:14852719,m04:10580048,m01:13277311,m06:14131073,m17:12024400,m18:7422254,m12:7949880};function Rp(r,e){let t=e.shape??ul[e.model]??0;t&&Ep(r,t),r.userData.appearance={model:e.model,shape:t,style:e.style??0,hair:e.hair??0,top:e.top,tone:e.tone},r.traverse(n=>{if(!(n instanceof Xt))return;let i=n.material,s=i.name.endsWith("_head"),a=i.name.split("_")[0],o=!!e.tone||a!==e.model;if(i.name.endsWith("opacity")||!o&&(s||!e.top&&!e.style))return;let l=n.material=i.clone();n.userData.previewMaterial=!0,l.customProgramCacheKey=()=>s?"face30":"cloth30",l.onBeforeCompile=c=>{c.uniforms.coat={value:new ze(cl[e.top])};let h=new ze(e.tone?ll[e.tone]:Cp[e.model]??13077089),u=new ze(Cp[a]??13077089);c.uniforms.skinTint={value:new k(h.r/u.r,h.g/u.g,h.b/u.b)};let d={f01:.28,f08:.156,f13:.185,f17:.212,m01:.61,m06:.722,m09:.635};c.uniforms.details={value:new k(a==="f02"?1:a==="m01"?2:0,a==="f01"?1:["f07","f17","f04"].includes(a)?2:0,a==="m12"?1:0)},c.uniforms.garment={value:new k(a.startsWith("f")?1:0,d[a]??.83,a==="m18"?.65:a==="m04"?.79:.85)},c.uniforms.dressFlags={value:new k(e.top?1:0,o?1:0,e.style??0)},c.vertexShader=`varying vec3 bindCoord;
`+c.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
bindCoord=position;`);let f=`
        vec3 b=diffuseColor.rgb;
        float lum=dot(b,vec3(.28,.58,.14));
        vec2 tex=vec2(abs(vMapUv.x-.5),1.-vMapUv.y);
        float u=tex.x, v=tex.y;
        float skinArea=0.,cloth=0.;
        ${s?`
          // Exclude eyeballs, hair islands and mouth in the lower atlas.
          float face=1.-smoothstep(.95,1.10,length((tex-vec2(0.,.332))/vec2(.218,.224)));
          float ear=smoothstep(.26,.32,v)*(1.-smoothstep(.433,.48,v))*(1.-smoothstep(.3,.34,u));
          float neck=smoothstep(.36,.47,v)*(1.-smoothstep(.81,.84,v));
          float warm=smoothstep(.005,.042,b.r-b.b);
          skinArea=max(face,max(ear,neck)*warm);
        `:`
          // Torso, sleeves and hands occupy different UV islands. The two
          // rig families pack their hands at opposite ends of the atlas.
          bool female=garment.x>.5;
          float arm=abs(bindCoord.x);
          bool upper=bindCoord.z>72.;
          bool hand=arm>32.&&(female?v<.28:v>.835);
          bool forearm=female?(arm>16.&&u>garment.y):(arm>19.&&v>garment.y&&(garment.y<.7||vMapUv.x<.5));
          bool sleeve=arm>16.&&(female?(v>.265&&v<.51):(v>.415&&v<.84));
          bool torso=u<(female?.19:.184)&&v<(female?1.:garment.z);
          float neckline=details.y==1.?(u<.026&&v>.457&&v<.531&&b.g>b.b*.97?1.:0.):
            (details.y==2.&&u<.078&&v>.421&&v<.54?1.:0.);
          bool leg=(details.x==1.&&bindCoord.z<65.&&u>.18&&(v>.751||v<.296))
            ||(details.x==2.&&bindCoord.z<54.&&u>.19&&v>.236&&v<.46);
          float peach=smoothstep(.026,.085,b.r-b.g)*smoothstep(.038,.099,b.g);
          skinArea=(hand||forearm||leg)?1.:neckline*peach;
          cloth=upper&&!hand&&!forearm&&(torso||sleeve)?1.-skinArea:0.;
        `}
        vec3 toned=b*clamp(skinTint,vec3(.055),vec3(7.5));
        // Avoid clipping the palms when a dark donor atlas has bright nails.
        float peak=max(max(toned.r,toned.g),toned.b);
        toned/=1.+max(0.,peak-.73)*.88;
        if(details.z>.5&&lum>.16)toned=mix(toned,b,.62);
        b=mix(b,toned,skinArea*dressFlags.y*.982);
        float structure=.095+1.52*sqrt(lum)+.25*lum;
        vec3 dye=mix(b,coat*structure,cloth*dressFlags.x*.965);
        if(cloth>.5&&dressFlags.z>0.){
          // Patterns stay in the bind frame. They follow the same skinning
          // as the cloth when seated, cycling and swinging the arms.
          float height=bindCoord.z,side=abs(bindCoord.x);
          float amount=0.;
          if(dressFlags.z==1.){
            float y=abs(height-(garment.x>.5?124.:131.));
            amount=1.-smoothstep(1.2,1.55,abs(y-2.7));
          }else if(dressFlags.z==5.){
            float y=abs(height-(garment.x>.5?119.:128.)-side*.34);
            amount=1.-smoothstep(1.3,1.6,abs(y-3.));
          }else if(dressFlags.z==6.){
            vec2 cell=abs(fract(bindCoord.xz/6.)-.5);
            amount=.43*(1.-smoothstep(.022,.075,min(cell.x,cell.y)));
          }
          dye=mix(dye,vec3(.9,.88,.81)*structure,amount*.85);
        }
        diffuseColor.rgb=dye;
      `;c.fragmentShader=`varying vec3 bindCoord; uniform vec3 coat,skinTint,garment,details;uniform vec3 dressFlags;
`+c.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
`+f)}})}function cn(r,e,t,n,i,s=0){return{name:r,model:e,top:t,tone:s,role:n,trait:i,country:Ys[0],style:0,hair:fu[e]??0,shape:ul[e]??0,origin:Ai[0]}}var Wi=[cn("Alex","f07",1,"Student","Curious"),cn("Marcus","m18",2,"Student","Outgoing"),cn("Mia","f14",3,"Visitor","Thoughtful"),cn("Noah","m17",0,"Student","Practical"),cn("Sof\xEDa","f13",5,"Campus staff","Outgoing"),cn("Eli","m04",4,"Faculty","Thoughtful"),cn("Zoe","f08",6,"Student","Practical"),cn("Jay","m12",3,"Visitor","Curious"),cn("Nina","f04",0,"Faculty","Outgoing"),cn("Liam","m06",4,"Student","Curious"),cn("Ava","f17",0,"Campus staff","Practical"),cn("Leo","m10",2,"Visitor","Outgoing"),cn("Sam","m01",1,"Student","Thoughtful"),cn("Iris","f01",0,"Visitor","Outgoing"),cn("Owen","m07",0,"Faculty","Practical"),cn("June","f02",0,"Student","Curious"),cn("Theo","m09",0,"Campus staff","Thoughtful")];function fl(r){let e=new Map,t=new Map,n=r.clone();return Pp(r,n,function(i,s){e.set(s,i),t.set(i,s)}),n.traverse(function(i){if(!i.isSkinnedMesh)return;let s=i,a=e.get(i),o=a.skeleton.bones;s.skeleton=a.skeleton.clone(),s.bindMatrix.copy(a.bindMatrix),s.skeleton.bones=o.map(function(l){return t.get(l)}),s.bind(s.skeleton,s.bindMatrix)}),n}function Pp(r,e,t){t(r,e);for(let n=0;n<r.children.length;n++)Pp(r.children[n],e.children[n],t)}var Av={f:["","f08","f04","f07","f02","f17","f01"],m:["","m09","m12","m17","m07","m10","m01"]},Tv={f:["","f13","f07","f04","f14","f01"],m:["","m07","m09","m04","m01","m12"]};function mu(r){let e=r.model.startsWith("f")?"f":"m",t=Av[e][r.style??0]||r.model,n=Tv[e][r.hair??0]||r.model;return t==="m18"&&n!=="m18"&&(t="m06"),n==="m18"&&t!=="m18"&&(n="m12"),{body:t,head:n,motion:e==="f"?"f08":"m17"}}function Ip(r){let e;return r.traverse(t=>{t instanceof Xt&&t.material.name.endsWith("_body")&&(e=t)}),e}function Lp(r,e){let{body:t,head:n}=mu(r),i=e.find(h=>h.id===n),s=e.find(h=>h.id===t);if(!i||!s)return;if(i===s)return i;let a=fl(i.scene),o=Ip(a),l=Ip(s.scene);if(!l||!o)return;let c=l.skeleton.bones.map(h=>a.getObjectByName(h.name));if(!c.some(h=>!h))return o.geometry=l.geometry,o.material=l.material,o.bind(new mi(c,l.skeleton.boneInverses),l.bindMatrix),{id:n,scene:a,animations:i.animations}}function Fp(r){r.traverse(e=>{e instanceof Xt&&(e.skeleton.dispose(),e.userData.previewMaterial&&e.material.dispose())})}var pl=class{bones;parent;joints;blink;clips;byName=new Map;frames;frameCount;channels;qScale;pScale;constructor(e,t=!1){let n=new Uint32Array(e,0,1)[0],i=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,n)));if(this.bones=i.bones,this.parent=Int8Array.from(i.parent),this.joints={m:Float32Array.from(i.joints.m.flat()),f:Float32Array.from(i.joints.f.flat())},this.blink=i.blink,this.frameCount=i.frames,this.channels=i.channels,this.qScale=1/i.quant,this.pScale=1/i.pos,this.frames=new Int16Array(i.frames*i.channels),this.work=this.unpack(i,e,4+n),!t)for(;!this.work.next().done;);this.clips=i.clips.map(s=>({speed:0,right:.5,travel:[0,0],...s,duration:(s.frames-1)/s.fps}));for(let s of this.clips)this.byName.set(s.g+s.name,s)}work;*unpack(e,t,n){let i=e.frames,s=e.channels,a=e.step.flatMap((d,f)=>d?[f]:[]),o=a.length,l=new Uint8Array(t,n,i*o),c=new Uint8Array(t,n+i*o,i*o),h=this.frames,u=e.quant*e.quant;for(let d=0;d<o;d++){let f=a[d],x=e.step[f];for(let g of e.clips){let m=0,p=0;for(let y=0,v=d*i+g.start,M=g.start*s+f;y<g.frames;y++,v++,M+=s){let T=l[v]|c[v]<<8,_=T>>>1^-(T&1);y?(p+=_,m+=p):m=_,h[M]=m*x}}yield}for(let d=0;d<i;d++){for(let f=d*s,x=f+152;f<x;f+=4)h[f+3]=Math.sqrt(Math.max(0,u-h[f]*h[f]-h[f+1]*h[f+1]-h[f+2]*h[f+2]));(d&255)===255&&(yield)}}add(e){if(e.channels!==this.channels||e.pScale!==this.pScale)throw new Error("movements of another kind");let t=new Int16Array(this.frames.length+e.frames.length);t.set(this.frames),t.set(e.frames,this.frames.length);for(let n of e.clips){let i={...n,start:n.start+this.frameCount};this.clips.push(i),this.byName.set(i.g+i.name,i)}this.frames=t,this.frameCount+=e.frameCount}clip(e,t){let n=this.byName.get(e+t);if(!n)throw new Error(`no clip ${t}/${e}`);return n}bone(e){return this.bones.indexOf(e)}};var Ev={a:[.52,.16,0,0,0,12],e:[.26,.42,0,0,0,9],i:[.14,.58,0,0,0,8],y:[.1,.6,0,0,0,8],o:[.34,0,.62,0,0,12],u:[.12,0,.8,0,0,10],w:[.05,0,.9,0,0,6],r:[.12,0,.35,0,.1,6],m:[0,0,0,.9,0,8],b:[0,0,0,1,0,6],p:[0,0,0,1,0,7],f:[.04,.1,0,0,.9,8],v:[.04,.1,0,0,.8,6],s:[.05,.3,0,0,.35,8],z:[.05,.3,0,0,.3,7],c:[.08,.1,.3,0,.3,7],j:[.08,0,.4,0,.25,7],t:[.1,.2,0,0,.15,5],d:[.12,.2,0,0,.1,5],n:[.14,.2,0,0,0,6],l:[.2,.2,0,0,0,6],h:[.24,.1,0,0,0,5],k:[.18,.15,0,0,0,5],g:[.18,.12,0,0,0,5],x:[.1,.25,0,0,.3,9],q:[.1,0,.4,0,0,6]},Cv=`so the lab moved to thursday, which is fine by me. i mean, we still have to finish the poster before noon, but most of it is there. did you see the leaves on the quad this morning? it was beautiful, really.
 anyway, i was thinking we could grab a coffee first, and then walk over together. my roommate said the line was not that long. oh, and bring the book, would you? the blue one. we need it for the last two pages, maybe three.
 no, i have not heard back from him yet. he usually answers by friday. but you know what, it is going to work out, it always does. how was your weekend, by the way?`,xu=50,Js=5,Np=r=>{let e=[],t=7,n=()=>(t=t*16807%2147483647)/2147483647,i=1;for(let l of Cv){if(l===" "||l===`
`){i=.72+n()*.5;continue}if(l===","||l==="."||l==="?"){for(let h=r?l===","?.24+n()*.2:.5+n()*.7:0;h>0;h-=1/xu)e.push([0,0,0,0,0]);continue}let c=Ev[l];if(c)for(let h=c[5]/100*(.8+n()*.4);h>0;h-=1/xu)e.push([c[0]*i,c[1]*i,c[2]*i,c[3],c[4]])}let s=e.length,a=new Float32Array(s*Js),o=[.06,.12,.2,.24,.2,.12,.06];for(let l=0;l<s;l++)for(let c=0;c<Js;c++){let h=0;for(let u=0;u<7;u++)h+=o[u]*e[(l+u-3+s)%s][c];a[l*Js+c]=h}return a},Rv=Np(!0),Pv=null;function Dp(r,e,t,n,i){let s=r.length/Js,a=e*xu%s,o=Math.floor(a),l=a-o,c=o*Js,h=(o+1)%s*Js;for(let u=0;u<Js;u++)n[i+u]+=(r[c+u]*(1-l)+r[h+u]*l)*t}var ml=class{voice=0;smile=0;brow=0;frown=0;open=0;jaw=0;pin=null;follow=null;real=0;said=0;show(e,t,n,i,s,a,o,l,c,h){let u=1-Math.exp(-6*e),d=this.follow?this.follow():-1;d<0?this.follow=null:(this.real=1,this.said+=d>.05?e:0),d<0&&(t||this.voice<.02)&&(this.real=0),this.voice+=((d>=0?d:t?1:0)-this.voice)*(1-Math.exp((d>=0?-36:-14)*e)),this.smile+=(i-this.smile)*u,this.brow+=(s-this.brow)*u,this.frown+=(a-this.frown)*u,this.open+=(o-this.open)*u*1.4;for(let m=0;m<8;m++)c[h+m]=0;this.voice>.01&&(this.real?(Dp(Pv??=Np(!1),this.said,this.voice,c,h),c[h+0]=c[h+0]*.6+.26*this.voice):Dp(Rv,n,this.voice,c,h));let f=this.smile;c[h+0]=Math.max(c[h+0],this.open);let x=Math.max(0,f-.55);if(c[h+1]=c[h+1]*(1-.5*f)+x*.55,c[h+4]+=x*.3,c[h+5]=f*1.55*(1-.35*c[h+2]),c[h+6]=Math.max(0,this.brow),c[h+7]=Math.max(this.frown,-this.brow,x*.5),this.pin)for(let m=0;m<8;m++)c[h+m]=this.pin[m];let g=0;for(let m=0;m<8;m++)g+=c[h+m]*(l?l[m]:Iv[m]);this.jaw=g}},Iv=[.24,.05,.055,0,-.03,0,0,0];var Up=(r,e,t=1)=>{let n=t<1?63-Math.round(15*Math.max(0,t)):Math.round(47*(1-Math.min(1,Math.max(0,e))));return n?n+(r?64:0):0},kp={uEmWind:{value:{x:.8,y:.6,z:.25,w:.4}}};var xl=(r,e,t)=>r<e?e:r>t?t:r;function Ot(r,e,t,n,i,s){let a=r[e],o=r[e+1],l=r[e+2],c=r[e+3],h=t[n],u=t[n+1],d=t[n+2],f=t[n+3];i[s]=c*h+a*f+o*d-l*u,i[s+1]=c*u-a*d+o*f+l*h,i[s+2]=c*d+a*u-o*h+l*f,i[s+3]=c*f-a*h-o*u-l*d}function Zs(r,e,t,n){let i=r[0],s=e[0],a=t[0],o=r[1],l=e[1],c=t[1],h=r[2],u=e[2],d=t[2],f=i+l+d;if(f>0){let x=.5/Math.sqrt(f+1);n[3]=.25/x,n[0]=(u-c)*x,n[1]=(a-h)*x,n[2]=(o-s)*x}else if(i>l&&i>d){let x=2*Math.sqrt(1+i-l-d);n[3]=(u-c)/x,n[0]=.25*x,n[1]=(s+o)/x,n[2]=(a+h)/x}else if(l>d){let x=2*Math.sqrt(1+l-i-d);n[3]=(a-h)/x,n[0]=(s+o)/x,n[1]=.25*x,n[2]=(c+u)/x}else{let x=2*Math.sqrt(1+d-i-l);n[3]=(o-s)/x,n[0]=(a+h)/x,n[1]=(c+u)/x,n[2]=.25*x}return n}var Kt=r=>{let e=Math.hypot(r[0],r[1],r[2]);return e>1e-9&&(r[0]/=e,r[1]/=e,r[2]/=e),e},En=(r,e,t)=>{let n=r[1]*e[2]-r[2]*e[1],i=r[2]*e[0]-r[0]*e[2],s=r[0]*e[1]-r[1]*e[0];return t[0]=n,t[1]=i,t[2]=s,t},qi=(r,e)=>r[0]*e[0]+r[1]*e[1]+r[2]*e[2],bl=class{origin=new Float32Array(3);q=new Float32Array(4);bend=new Float32Array(3);x=new Float32Array(3);y=new Float32Array(3);z=new Float32Array(3);bones;constructor(e,t,n){let i=n==="left"?"L ":"R ",s=x=>e.bone(i+x),a=x=>t.subarray(x*3,x*3+3);this.bones={hand:s("Hand"),thumb:[s("Thumb1"),s("Thumb2")],index:[s("Index1"),s("Index2")],mid:[s("Mid1"),s("Mid2")]};let o=a(this.bones.hand),l=a(this.bones.mid[0]),c=a(this.bones.index[0]),h=this.y,u=this.z,d=this.x,f=n==="left"?1:-1;for(let x=0;x<3;x++)h[x]=l[x]-o[x],d[x]=c[x]-l[x];Kt(h),En(h,d,u);for(let x=0;x<3;x++)u[x]*=f;Kt(u),En(h,u,d);for(let x=0;x<3;x++)this.origin[x]=o[x]+(l[x]-o[x])*.85+u[x]*.028,this.bend[x]=d[x];Zs(d,h,u,this.q)}},Xi={u:new Float32Array(3),v:new Float32Array(3),n:new Float32Array(3),t:new Float32Array(3),w:new Float32Array(3),q:new Float32Array(4),r:new Float32Array(4),s:new Float32Array(4)},yl=class{constructor(e,t,n){this.anim=e;this.g=t;this.sk=n;let i=h=>e.bone(h),s=n.J,a=(h,u)=>Math.hypot(s[h*3]-s[u*3],s[h*3+1]-s[u*3+1],s[h*3+2]-s[u*3+2]);this.par=e.parent;let o=(h,u,d,f)=>({a:i(h),b:i(u),c:i(d),last:i(f)}),l=h=>e.bones.filter(u=>u.startsWith(h)&&e.bone(u)<(h==="L "?20:30)&&e.bone(u)>=(h==="L "?10:20)).pop();this.arm={left:o("L UpperArm","L Forearm","L Hand",l("L ")),right:o("R UpperArm","R Forearm","R Hand",l("R "))},this.leg={left:o("L Thigh","L Calf","L Foot","L Toe"),right:o("R Thigh","R Calf","R Foot","R Toe")},this.palm={left:new bl(e,s,"left"),right:new bl(e,s,"right")},this.armLength=a(this.arm.left.a,this.arm.left.b)+a(this.arm.left.b,this.arm.left.c),this.legLength=a(this.leg.left.a,this.leg.left.b)+a(this.leg.left.b,this.leg.left.c),this.footLength=s[this.leg.left.last*3+2]-s[this.leg.left.c*3+2];let c=h=>{let u=[0,1,2].map(f=>s[h.b*3+f]-s[h.a*3+f]),d=new Float32Array(3);return En(u,[0,0,1],d),Kt(d),d};this.hinge={left:c(this.arm.left),right:c(this.arm.right)}}arm;leg;palm;armLength;legLength;footLength;par;hinge;turn(e,t,n){let i=this.sk.D,s=this.par[t],a=Xi.s;if(Ot(n,0,i,t*4,a,0),s<0){e.q.set(a,t*4);return}let o=Xi.r;o[0]=-i[s*4],o[1]=-i[s*4+1],o[2]=-i[s*4+2],o[3]=i[s*4+3],Ot(o,0,a,0,e.q,t*4)}orient(e,t,n,i=1){let s=this.sk.D,a=this.par[t]*4,o=Xi.r,l=Xi.s,c=e.q,h=t*4;o[0]=-s[a],o[1]=-s[a+1],o[2]=-s[a+2],o[3]=s[a+3],Ot(o,0,n,0,l,0);let u=l[0]*c[h]+l[1]*c[h+1]+l[2]*c[h+2]+l[3]*c[h+3]<0?-i:i,d=0;for(let f=0;f<4;f++)c[h+f]=c[h+f]*(1-i)+l[f]*u,d+=c[h+f]**2;d=1/Math.sqrt(d);for(let f=0;f<4;f++)c[h+f]*=d}axis(e,t){let n=Math.sin(t/2),i=Xi.q;return i[0]=e[0]*n,i[1]=e[1]*n,i[2]=e[2]*n,i[3]=Math.cos(t/2),i}arc(e,t){let n=Xi.q,i=qi(e,t);En(e,t,n),n[3]=1+i;let s=Math.hypot(n[0],n[1],n[2],n[3]);if(s<1e-6)return n[0]=1,n[1]=n[2]=n[3]=0,n;for(let a=0;a<4;a++)n[a]/=s;return n}bend(e,t,n,i,s,a,o,l,c){let{P:h,D:u}=this.sk,{u:d,v:f,n:x,t:g}=Xi,m=t.a*3,p=t.b*3,y=t.c*3;for(let S=0;S<3;S++)d[S]=h[p+S]-h[m+S],f[S]=h[y+S]-h[p+S];let v=Math.hypot(d[0],d[1],d[2]),M=Math.hypot(f[0],f[1],f[2]);g[0]=h[y]+(i-h[y])*o-h[m],g[1]=h[y+1]+(s-h[y+1])*o-h[m+1],g[2]=h[y+2]+(a-h[y+2])*o-h[m+2];let T=Math.hypot(g[0],g[1],g[2])||.001,_=xl(T,Math.abs(v-M)+.02,(v+M)*.9985);for(let S=0;S<3;S++)g[S]/=T;En(d,f,x);let E=Xi.w;lt(u,t.a*4,n,E);{let S=Kt(x)/(v*M),P=xl((S-.03)/.22,0,1),F=qi(x,E)<0?0:P*P*(3-2*P);if(F<1){for(let U=0;U<3;U++)x[U]=x[U]*F+E[U]*(1-F);Kt(x)}}En(d,f,E);let I=Math.atan2(qi(E,x),qi(d,f)),A=Math.PI-Math.acos(xl((v*v+M*M-_*_)/(2*v*M),-1,1));this.turn(e,t.b,this.axis(x,A-I)),this.sk.solve(e,t.b,t.last);for(let S=0;S<3;S++)d[S]=h[y+S]-h[m+S];if(Kt(d),this.turn(e,t.a,this.arc(d,g)),this.sk.solve(e,t.a,t.last),l&&c>0){for(let F=0;F<3;F++)d[F]=h[p+F]-h[m+F];let S=qi(d,g),P=qi(l,g);for(let F=0;F<3;F++)d[F]-=g[F]*S,f[F]=l[F]-g[F]*P;if(Kt(d)>.01&&Kt(f)>.05){En(d,f,x);let F=qi(x,g),U=Math.atan2(F,qi(d,f));this.turn(e,t.a,this.axis(g,U*c)),this.sk.solve(e,t.a,t.last)}}return T-v-M}reach(e,t,n,i,s,a=1,o=null,l=1){return this.bend(e,this.arm[t],this.hinge[t],n,i,s,a,o,l)}step(e,t,n,i,s,a=1,o=null,l=1){this.bend(e,this.leg[t],Fv,n,i,s,a,o,l)}plant(e,t){let{P:n,D:i,J:s}=this.sk;for(let a of["left","right"]){let o=this.leg[a],l=o.c*3,c=o.c*4,h=1-xl((n[l+1]-s[l+1]-.02)/.06,0,1);if(!(h<.02)){for(let u=0;u<4;u++)Op[u]=i[c+u];this.step(e,a,n[l],n[l+1]+t*h,n[l+2]),this.orient(e,o.c,Op),this.sk.solve(e,o.c,o.last)}}}place(e,t,n,i,s,a=1,o=null,l=1){if(a<=0)return-1;let c=this.arm[t];this.wrist(t,n,i,s,ln);let h=this.reach(e,t,ln[0],ln[1],ln[2],a,o,l);return this.orient(e,c.c,Bp,a),this.sk.solve(e,c.c,c.last),h}wrist(e,t,n,i,s){let a=this.palm[e],o=this.arm[e],l=Nv,c=Uv,h=Dv,u=kv;for(let p=0;p<3;p++)l[p]=n[p];Kt(l);let d=qi(i,l);for(let p=0;p<3;p++)c[p]=i[p]-l[p]*d;Kt(c)<1e-4&&(c[0]=0,c[1]=-1,c[2]=0),En(l,c,h),Zs(h,l,c,u);let f=a.q,x=Bp;to[0]=-f[0],to[1]=-f[1],to[2]=-f[2],to[3]=f[3],Ot(u,0,to,0,x,0);let g=this.sk.J,m=o.c*3;for(let p=0;p<3;p++)gl[p]=a.origin[p]-g[m+p];lt(x,0,gl,gl);for(let p=0;p<3;p++)s[p]=t[p]-gl[p]}palmAt(e,t,n,i){let s=this.palm[e],a=this.arm[e].c,{D:o,P:l,J:c}=this.sk;for(let h=0;h<3;h++)ln[h]=s.origin[h]-c[a*3+h];lt(o,a*4,ln,ln);for(let h=0;h<3;h++)t[h]=l[a*3+h]+ln[h];n&&lt(o,a*4,s.y,n),i&&lt(o,a*4,s.z,i)}grip(e,t,n,i,s,a=1){if(a<=0)return;let o=this.palm[t],l=o.bones,c=(h,u,d)=>{let f=e.q,x=h*4,g=Math.sin(u/2),m=[d[0]*g,d[1]*g,d[2]*g,Math.cos(u/2)],p=f[x]*m[0]+f[x+1]*m[1]+f[x+2]*m[2]+f[x+3]*m[3]<0?-a:a,y=0;for(let v=0;v<4;v++)f[x+v]=f[x+v]*(1-a)+m[v]*p,y+=f[x+v]**2;y=1/Math.sqrt(y);for(let v=0;v<4;v++)f[x+v]*=y};c(l.index[0],i*1.25,o.bend),c(l.index[1],i*1.45,o.bend),c(l.mid[0],s*1.3,o.bend),c(l.mid[1],s*1.5,o.bend);for(let h=0;h<3;h++)ln[h]=o.bend[h]*.75+o.y[h]*(t==="left"?-.65:.65);Kt(ln),c(l.thumb[0],n*.7,ln),c(l.thumb[1],n*.8,ln)}press(e,t,n,i=1){if(i<=0)return;let[s,a]=this.palm[t].bones.thumb,{P:o,D:l,J:c}=this.sk,{u:h,v:u}=Xi,d=s*3,f=a*3;this.sk.solve(e,s,a);for(let y=0;y<3;y++)ln[y]=c[f+y]-c[d+y];Kt(ln),lt(l,a*4,ln,ln);for(let y=0;y<3;y++)h[y]=o[f+y]+ln[y]*Lv-o[d+y],u[y]=n[y]-o[d+y];Kt(h),Kt(u);let x=this.arc(h,u),g=Math.hypot(x[0],x[1],x[2]),m=Math.min(.4,Math.atan2(g,x[3]))*i;if(g<1e-5)return;let p=Math.sin(m)/g;x[0]*=p,x[1]*=p,x[2]*=p,x[3]=Math.cos(m),this.turn(e,s,x),this.sk.solve(e,s,a)}},Lv=.031,Op=new Float32Array(4),Fv=new Float32Array([1,0,0]),Dv=new Float32Array(3),Nv=new Float32Array(3),Uv=new Float32Array(3),kv=new Float32Array(4),to=new Float32Array(4),Bp=new Float32Array(4),ln=new Float32Array(3),gl=new Float32Array(3);function lt(r,e,t,n){let i=r[e],s=r[e+1],a=r[e+2],o=r[e+3],l=t[0],c=t[1],h=t[2],u=2*(s*h-a*c),d=2*(a*l-i*h),f=2*(i*c-s*l);return n[0]=l+o*u+s*f-a*d,n[1]=c+o*d+a*u-i*f,n[2]=h+o*f+i*d-s*u,n}var Jt=class{q=new Float32Array(152);root=new Float32Array(3);constructor(){for(let e=0;e<38;e++)this.q[e*4+3]=1}copy(e){return this.q.set(e.q),this.root.set(e.root),this}};function Ct(r,e,t,n,i=!1){let s=e.frames-1,a=i?t*e.fps:t*s;e.kind==="move"||e.kind==="loop"?a-=Math.floor(a/s)*s:a=a<0?0:a>s?s:a;let o=Math.floor(a);return o>=s&&(o=s-1),Ov(r,e.start+o,a-o,n)}function Ov(r,e,t,n){let i=r.channels,s=e*i,a=t>0?s+i:s,o=r.frames,l=n.q;for(let d=0,f=0;d<38;d++,f+=4){let x=o[s+f],g=o[s+f+1],m=o[s+f+2],p=o[s+f+3],y=o[a+f],v=o[a+f+1],M=o[a+f+2],T=o[a+f+3];x*y+g*v+m*M+p*T<0&&(y=-y,v=-v,M=-M,T=-T);let _=x+(y-x)*t,E=g+(v-g)*t,I=m+(M-m)*t,A=p+(T-p)*t,S=1/Math.sqrt(_*_+E*E+I*I+A*A);l[f]=_*S,l[f+1]=E*S,l[f+2]=I*S,l[f+3]=A*S}let c=s+152,h=a+152,u=r.pScale;for(let d=0;d<3;d++)n.root[d]=(o[c+d]+(o[h+d]-o[c+d])*t)*u;return n}function hn(r,e,t,n){if(t<=0)return r;let i=r.q,s=e.q;for(let o=0,l=0;o<38;o++,l+=4){let c=n?t*n[o]:t;if(c<=0)continue;let h=i[l]*s[l]+i[l+1]*s[l+1]+i[l+2]*s[l+2]+i[l+3]*s[l+3]<0?-c:c,u=1-c,d=i[l]*u+s[l]*h,f=i[l+1]*u+s[l+1]*h,x=i[l+2]*u+s[l+2]*h,g=i[l+3]*u+s[l+3]*h,m=1/Math.sqrt(d*d+f*f+x*x+g*g);i[l]=d*m,i[l+1]=f*m,i[l+2]=x*m,i[l+3]=g*m}let a=n?t*n[0]:t;for(let o=0;o<3;o++)r.root[o]+=(e.root[o]-r.root[o])*a;return r}function Ge(r,e,t,n,i=0){if(t===0&&n===0&&i===0)return;let s=Math.cos(t/2),a=Math.sin(t/2),o=Math.cos(n/2),l=Math.sin(n/2),c=Math.cos(i/2),h=Math.sin(i/2),u=o*a*c+l*s*h,d=l*s*c-o*a*h,f=o*s*h-l*a*c,x=o*s*c+l*a*h;gu(r.q,e*4,u,d,f,x)}function gu(r,e,t,n,i,s){let a=r[e],o=r[e+1],l=r[e+2],c=r[e+3];r[e]=s*a+t*c+n*l-i*o,r[e+1]=s*o-t*l+n*c+i*a,r[e+2]=s*l+t*o-n*a+i*c,r[e+3]=s*c-t*a-n*o-i*l}var fs=class{constructor(e,t){this.a=e;this.J=e.joints[t]}D=new Float32Array(152);P=new Float32Array(114);J;solve(e,t=0,n=37){let{D:i,P:s,J:a}=this,o=this.a.parent,l=e.q;for(let c=t;c<=n;c++){let h=o[c],u=c*4,d=c*3;if(h<0){i[u]=l[u],i[u+1]=l[u+1],i[u+2]=l[u+2],i[u+3]=l[u+3],s[d]=e.root[0],s[d+1]=e.root[1],s[d+2]=e.root[2];continue}let f=h*4,x=i[f],g=i[f+1],m=i[f+2],p=i[f+3],y=l[u],v=l[u+1],M=l[u+2],T=l[u+3];i[u]=p*y+x*T+g*M-m*v,i[u+1]=p*v-x*M+g*T+m*y,i[u+2]=p*M+x*v-g*y+m*T,i[u+3]=p*T-x*y-g*v-m*M;let _=h*3,E=a[d]-a[_],I=a[d+1]-a[_+1],A=a[d+2]-a[_+2],S=2*(g*A-m*I),P=2*(m*E-x*A),F=2*(x*I-g*E);s[d]=s[_]+E+p*S+g*F-m*P,s[d+1]=s[_+1]+I+p*P+m*S-x*F,s[d+2]=s[_+2]+A+p*F+x*P-g*S}}};var bu=(r,e,t)=>r<e?e:r>t?t:r,Ti=(r,e,t)=>r+(e-r)*t,ji=(r,e,t)=>{let n=bu((t-r)/(e-r),0,1);return n*n*(3-2*n)},zp=["L Thumb2","L Index1","L Mid1","L Index2","L Mid2"];function Bv(r,e){let t=new fs(r,e);t.solve(Ct(r,r.clip(e,"umbrella"),.5,new Jt));let{P:n,D:i,J:s}=t,a=r.bone("L Hand"),o=[0,0,0],l=[0,0,0],c=[.07,.385,.13],h=r.bone("Head")*3;for(let p of zp)for(let y=0;y<3;y++)o[y]+=n[r.bone(p)*3+y]/zp.length;for(let p=0;p<3;p++)l[p]=n[h+p]+c[p]-o[p];let u=Math.hypot(l[0],l[1],l[2]);for(let p=0;p<3;p++)l[p]/=u,o[p]-=n[a*3+p];let d=Math.hypot(l[0],l[1]),f=[l[1]/d,-l[0]/d,0],x=[-i[a*4],-i[a*4+1],-i[a*4+2],i[a*4+3]],g=p=>lt(x,0,p,new Float32Array(3)),m=g(o);for(let p=0;p<3;p++)m[p]+=s[a*3+p];return{grip:m,up:g(l),rib:g(f),length:u}}var zv=[.8,.8],Vv=[.88,.85],Gv=[.32,.46],no=.42,Hv=.74,mn=new Float32Array(3),Jr=new Float32Array(3),Xn=new Float32Array(3),Yi=new Float32Array(4),Vp=new Float32Array(4),Gp=new Float32Array(4),Wv=new Float32Array([Math.sin(.3),0,0,Math.cos(.3)]),_l=class{constructor(e,t,n){this.g=t;this.limbs=n;this.rod=Bv(e,t)}want=0;tempo=1;out=0;up=0;open=0;rod;s=new Float32Array(3);fresh=!0;t=0;pace=0;wx=0;wz=0;settle(e){this.want===e&&this.out===(e?1:0)&&this.up===(e===2?1:0)||(this.want=e,this.out=e?1:0,this.up=this.open=e===2?1:0,this.fresh=!0)}advance(e){let t=this.tempo,n=(s,a,[o,l])=>s+bu(a-s,-e*t/l,e*t/o),i=this.want===2&&this.out>.62;this.up=n(this.up,i?this.open>.75?1:.5:this.open>.12?.5:0,Vv),this.open=n(this.open,(i?this.up>.47:this.up>.56&&this.open>.5)?1:0,Gv),this.out=n(this.out,this.want||this.up>.05||this.open>.05?1:0,zv),this.t+=e}get seen(){return this.out>no}get fold(){return Up(this.g==="f",ji(0,1,this.open),(this.out-no)/(Hv-no))}get lift(){return ji(0,.5,this.up)}get fist(){return ji(no-.12,no+.03,this.out)}pose(e,t,n,i){let s=this.limbs,{P:a,D:o,J:l}=s.sk,c=s.arm.left,h=c.a*3,u=c.c*3,d=this.rod,f=this.s;if(this.out<=.001){this.fresh=!0;return}let x=this.fresh?1:1-Math.exp(-t/.13),g=kp.uEmWind.value,m=Math.cos(i),p=Math.sin(i),y=g.z*(.7+.3*Math.sin(this.t*.9)*(.4+g.w));for(let Z=0;Z<3;Z++)f[Z]=bu(f[Z]+(a[h+Z]-f[Z])*x,a[h+Z]-.05,a[h+Z]+.05);let v=this.fresh?1:1-Math.exp(-t/.45);this.pace+=(n-this.pace)*v,this.wx+=(-(m*g.x-p*g.y)*y-this.wx)*v,this.wz+=(-(p*g.x+m*g.y)*y-this.wz)*v,this.fresh=!1;let M=ji(0,.4,this.out)*(1-ji(.6,1,this.out)),T=this.lift,_=ji(.5,1,this.up),E=1-(1-M)*(1-T),I=E>0?T/(T+M*(1-T)):0,A=this.pace,S=ji(2.2,4,A),P=ji(4.6,6.2,A),F=ji(.3,1.4,A),U=s.leg.left.a*3,q=.28*I*(1-I);Jr[0]=Ti(a[U]+.1,f[0]-.025,I)+q,Jr[1]=Ti(a[U+1]+.07,f[1]+Ti(-.24,-.095,_),I),Jr[2]=Ti(a[U+2]-.13,f[2]+Ti(.36,.195+.06*S,_),I);let X=Ti(-.08,-.105+.08*this.wx+.012*Math.sin(this.t*1.7),_),W=Ti(1.15,-.05+.05*F+.18*S+.07*P+.1*this.wz+.01*Math.sin(this.t*1.3+1),_),V=1/Math.hypot(X,1,W);Xn[0]=X*V,Xn[1]=V,Xn[2]=W*V;let B=c.c*4;lt(o,B,d.up,mn),Yi[0]=mn[1]*Xn[2]-mn[2]*Xn[1],Yi[1]=mn[2]*Xn[0]-mn[0]*Xn[2],Yi[2]=mn[0]*Xn[1]-mn[1]*Xn[0],Yi[3]=1+mn[0]*Xn[0]+mn[1]*Xn[1]+mn[2]*Xn[2],Hp(Yi),Ot(Yi,0,o,B,Vp,0),Ot(Wv,0,o,B,Gp,0),qv(Gp,Vp,T,Yi);for(let Z=0;Z<3;Z++)mn[Z]=d.grip[Z]-l[u+Z];lt(Yi,0,mn,mn),vl[0]=Ti(.6,.42,I),vl[1]=Ti(-.1,-1,I),vl[2]=Ti(-1,-.35,I),s.reach(e,"left",Jr[0]-mn[0],Jr[1]-mn[1],Jr[2]-mn[2],E,vl,.85*E),s.orient(e,c.c,Yi,this.fist),s.sk.solve(e,c.c,c.last)}},vl=new Float32Array(3);function Hp(r){let e=1/(Math.hypot(r[0],r[1],r[2],r[3])||1);for(let t=0;t<4;t++)r[t]*=e}function qv(r,e,t,n){let i=r[0]*e[0]+r[1]*e[1]+r[2]*e[2]+r[3]*e[3]<0?-t:t;for(let s=0;s<4;s++)n[s]=r[s]*(1-t)+e[s]*i;Hp(n)}var Ml=class{n=0;p=new Float32Array(64);h=new Float32Array(64);edge=0;steps=0;cuts=new Float32Array(32);put(e,t){this.n<this.p.length&&(this.p[this.n]=e,this.h[this.n++]=t)}read(e,t,n,i,s,a,o,l,c,h=0,u=1){let d=h?(p,y,v)=>{let M=Math.min(1,Math.max(0,((p-t)*i+(y-n)*s)/u)),T=4*h*M*(1-M);return e(p-s*T,y+i*T,v)}:e;this.n=this.edge=this.steps=0;let f=Math.max(1,Math.min(26,Math.ceil((o-a)/.075))),x=(o-a)/f,g=d(t+i*a,n+s*a,l),m=a;this.put(m,g);for(let p=1;p<=f;p++){let y=a+x*p,v=d(t+i*y,n+s*y,g);if(Math.abs(v-g)>.045+x*c*.35){let T=m,_=y,E=g,I=v;for(let A=0;A<3;A++){let S=(T+_)/2,P=d(t+i*S,n+s*S,g);Math.abs(P-E)<Math.abs(P-I)?(T=S,E=P):(_=S,I=P)}this.edge=Math.max(this.edge,Math.abs(I-E)),this.cuts[this.steps++]=(T+_)/2,this.put(T,E),this.put(_,I)}this.put(y,v),m=y,g=v}return this}at(e){let{p:t,h:n,n:i}=this;if(e<=t[0])return n[0];for(let s=1;s<i;s++)if(e<t[s])return n[s-1]+(n[s]-n[s-1])*(e-t[s-1])/(t[s]-t[s-1]);return n[i-1]}cut(e,t){for(let n=0;n<this.steps;n++)if(this.cuts[n]>e&&this.cuts[n]<t)return!0;return!1}top(e,t){let{p:n,h:i,n:s}=this,a=Math.max(this.at(e),this.at(t));for(let o=0;o<s;o++)n[o]>e&&n[o]<t&&i[o]>a&&(a=i[o]);return a}};var ft=(r,e,t)=>r<e?e:r>t?t:r,ht=(r,e,t)=>{let n=ft((t-r)/(e-r),0,1);return n*n*(3-2*n)},Qs=r=>Math.atan2(Math.sin(r),Math.cos(r)),Zr=["left","right"],he=new Float32Array(3),Ht=new Float32Array(4),xt=new Float32Array(4),Wp=new Float32Array(4),Fe=new Float32Array(6),Qt=new Float32Array(6),At=new Float32Array(6),jn=new Float32Array(6),Qr=new Float32Array(2),xn=new Float32Array(6),$s=new Float32Array(2),Sl=new Float32Array(2),yu=new Float32Array(2),io=new Float32Array(2),vu=[Qt,At,jn],Cn=new Float32Array(4),$r={m:[.078,.218],f:[.042,.222]},qp=.05,Xv=[0,.33,.66,1,1.3],Xp=.147,wl=[0,.17,.34,.5,.66,.84,1],ea=15,jv=.3,Yv=.1,Kv=.36,jp=.12,_u=.5,Al=class{pressed=!1;down=!0;own=!1;early=!1;u=1;left=0;dur=.3;still=9;x=0;z=0;a=0;x0=0;z0=0;a0=0;tx=0;tz=0;ta=0;hx=0;hz=0;bx=0;bz=0;d=0;px=0;pz=0;air=0;plan=!1;sx=0;sz=0;sd=0;sp=0;ex=0;ez=0;ed=0;ep=0;hump=0;up=0;draw=0;ahead=0;stops=!1;sees=0;sink=0;gx=0;gz=0;bend=0;nx=0;nz=0;nd=0;nv=0;rx=0;rz=0;deep=0;led=!1;vx=0;vy=0;vz=0;cx=0;cy=0;cz=0;ax=0;az=0;hold=0;tilt=0;wx=0;wz=0;y=0;t=0;y0=0;t0=0;y1=0;t1=0;looks=0;way=0;p=0;ye=0;c=1;roll=0;lack=0;fold=-1;rod=new Float64Array(ea+1);skim=0;high=0;dip=0;held=0;halts=!1;move(e,t,n){let i=this.ax,s=this.az;this.ax=i*t+s*n+e.x,this.az=s*t-i*n+e.z,i=this.nx,s=this.nz,this.nx=i*t+s*n+e.x,this.nz=s*t-i*n+e.z,this.nd+=e.yaw,this.plan&&(i=this.sx,s=this.sz,this.sx=i*t+s*n+e.x,this.sz=s*t-i*n+e.z,i=this.ex,s=this.ez,this.ex=i*t+s*n+e.x,this.ez=s*t-i*n+e.z,i=this.cx,s=this.cz,this.cx=i*t+s*n,this.cz=s*t-i*n,i=this.gx,s=this.gz,this.gx=i*t+s*n,this.gz=s*t-i*n,this.sd+=e.yaw,this.ed+=e.yaw)}},Tl=class{feet=[new Al,new Al];drop=0;fall=0;w=1;fresh=!0;calm=0;stepped=null;tell=null;sole={x:0,y:0,z:0,yaw:0,slope:0,half:.15,speed:0,left:!0,hard:!1};fell=9;base=0;lag=0;reset(){this.fresh=this.placed=!0,this.last=NaN;for(let e of this.feet)e.pressed=!1}get print(){return this.tell}set print(e){this.tell=e;for(let t of this.feet)t.pressed=!1}get sunk(){return this.drop*this.w}get climbing(){for(let e of this.feet)if(e.plan||e.led||e.hold>0)return!0;return!1}leave(){this.fresh=!0,this.w=0,this.drop=0;for(let e of this.feet)e.pressed=!1}touch(){this.fresh=!0,this.w=1,this.fell=0}get behind(){let[e,t]=this.feet;return!e.down&&e.plan?!0:!t.down&&t.plan?!1:e.hz<t.hz-.02?!0:t.hz<e.hz-.02?!1:e.still>t.still}apply(e,t,n,i,s,a,o,l,c,h,u,d,f=g=>c*g,x=0){this.sx=Math.sin(x),this.sz=Math.cos(x);for(let D of this.feet)Number.isFinite(D.ax+D.az+D.y+D.a+this.span+this.lag)||(this.fresh=!0,this.span=this.lag=this.fall=this.sway[0]=this.sway[1]=0);if(this.w+=((s?1:0)-this.w)*(1-Math.exp(-(s?14:18)*d)),this.fell+=d,!s&&this.w<.01){this.w=0,this.fresh=!0,this.drop=0;return}let g=this.w,{P:m,D:p,J:y}=t.sk,v=Math.cos(n.yaw)*n.scale,M=Math.sin(n.yaw)*n.scale,T=n.scale,_=this.feet;Cn[0]=-u[0],Cn[1]=-u[1],Cn[2]=-u[2],Cn[3]=u[3];let E=(D,b,H=this.base,ce)=>i?i(n.x+v*D+M*b,n.z-M*D+v*b,H+.55,ce):n.y;this.base=n.y,s&&this.level(e,t,u),(this.sway[0]||this.sway[1])&&this.shift(e,m,this.sway[0]*g,this.sway[1]*g);for(let D=0;D<2;D++){let b=t.leg[Zr[D]],H=b.c*3,ce=b.last*3,be=D*3;he[0]=m[H],he[1]=m[H+1],he[2]=m[H+2],lt(Cn,0,he,he),Fe[be]=he[0],Fe[be+1]=he[1],Fe[be+2]=he[2],he[0]=0,he[1]=-y[H+1],he[2]=-.05,lt(p,b.c*4,he,he);for(let ne=0;ne<3;ne++)he[ne]+=m[H+ne];lt(Cn,0,he,he),Qt[be]=he[0],Qt[be+1]=he[1],Qt[be+2]=he[2],he[0]=0,he[1]=-y[ce+1],he[2]=.03,lt(p,b.last*4,he,he);for(let ne=0;ne<3;ne++)he[ne]+=m[ce+ne];lt(Cn,0,he,he),At[be]=he[0],At[be+1]=he[1],At[be+2]=he[2],he[0]=0,he[1]=.007-y[ce+1],he[2]=.066,lt(p,b.last*4,he,he);for(let ne=0;ne<3;ne++)he[ne]+=m[ce+ne];lt(Cn,0,he,he),jn[be]=he[0],jn[be+1]=he[1],jn[be+2]=he[2],Qr[D]=Math.min(Qt[be+1],At[be+1],he[1]);let qe=y[ce]-y[H],j=y[ce+2]-y[H+2],K=Math.hypot(qe,j)||1;he[0]=j/K,he[1]=0,he[2]=-qe/K,lt(p,b.c*4,he,he),lt(Cn,0,he,he),$s[D]=Math.atan2(-he[2],he[0])}if(this.fresh){this.fresh=!1,this.drop=0;for(let D=0;D<2;D++){let b=_[D],H=D*3;b.dur=.2,b.x=b.z=b.a=b.x0=b.z0=b.a0=b.roll=b.way=b.p=b.air=b.skim=0,b.still=9,b.looks=0,b.y=b.y0=b.y1=b.ye=this.rest(b,Qt[H],Qt[H+2],At[H],At[H+2],E,n,T),b.t=b.t0=b.t1=this.slope,b.plan=!1,b.hold=b.tilt=0,b.down=a.on&&s?a.since(D)<a.down:Qr[D]-(b.y-n.y)/T<.05,b.own=!b.down&&!a.on,b.u=b.down?1:0,b.left=1-a.since(D),b.c=b.down?1:0,b.hx=Qt[H],b.hz=Qt[H+2],b.bx=At[H],b.bz=At[H+2],b.px=jn[H],b.pz=jn[H+2],b.d=$s[D],b.ax=Fe[H],b.az=Fe[H+2],b.wx=b.wz=0}if(this.span=this.low=0,this.placed&&!a.on&&i)for(let D=0;D<2;D++){let b=_[D];this.settle(D,E,n,t.g),(b.wx||b.wz)&&(b.hx+=b.wx,b.bx+=b.wx,b.px+=b.wx,b.ax+=b.wx,b.hz+=b.wz,b.bz+=b.wz,b.pz+=b.wz,b.az+=b.wz,b.y=b.y0=b.y1=b.ye=Mt[2])}this.placed=!1}let I=d>0&&Math.abs(n.y-this.last)<1?(n.y-this.last)/d:0;this.last=n.y;let A=a.on,S=Math.max(Math.abs(a.rate),.6),P=a.rate>=0?1:-1,F=0,U=0,q=-1,X=0,W=Math.cos(o.yaw),V=Math.sin(o.yaw);if(d>0)for(let D of _)D.move(o,W,V);for(let D=0;D<2;D++){let b=_[D],H=D*3,ce=a.since(D),be=ce<a.down;A&&!this.going&&b.own&&b.plan&&!be&&(b.own=!1,b.looks=0,b.left=so(a,ce));let qe=P>0?ce:(be?0:1)+a.down-ce,j=so(a,ce),K=a.rest>=0?Math.min(j,a.rest):j;if(b.still+=d,i||(b.y=b.y0=b.y1=b.ye=n.y,b.t=b.t0=b.t1=0),(!be||!A)&&(b.early=!1),A&&d>0){let fe=_[1-D],Ae=fe.own&&!fe.down&&!a.running;b.down&&!Ae&&b.still>.08&&(!be&&j>.09*S||qe>.35*a.down&&(P>0||a.rest<0||a.rest>.25*S)&&(b.lack-b.sink/T>.055||Math.abs(b.a)>.95)&&(_[1-D].down||_[1-D].u>.55)||b.lack<b.fold&&P*b.hz<-.12&&_[1-D].down&&_[1-D].still>.05)&&!(a.rest>=0&&i&&this.there(D,a,P*h/T,E,n,t.g))?(b.down=b.own=!1,b.early=be,this.lift(b),b.left=K):!b.down&&!b.own&&be&&!b.early&&(b.plan?b.own=!0:this.land(b))}else!A&&!b.down&&!b.own&&(b.u>.9&&this.land(b),b.own=!b.down,b.x0=b.x,b.z0=b.z,b.a0=b.a,b.y0=b.y,b.t0=b.t,b.u=0,b.dur=.18,b.looks=0);if(b.down){let fe=b.hx*W+b.hz*V+o.x,Ae=-b.hx*V+b.hz*W+o.z,$=b.bx*W+b.bz*V+o.x,te=-b.bx*V+b.bz*W+o.z,ue=b.px*W+b.pz*V+o.x,le=-b.px*V+b.pz*W+o.z,Me=Qs(b.d+o.yaw-$s[D]);if(b.a=ft(Me,-1,1),b.led&&Me!==b.a){let ke=b.a-Me,Le=Math.cos(ke),ye=Math.sin(ke),Oe=(fe+$)/2,N=(Ae+te)/2,xe=fe-Oe,de=Ae-N,me=ue-Oe,ae=le-N;fe=Oe+xe*Le+de*ye,Ae=N+de*Le-xe*ye,$=2*Oe-fe,te=2*N-Ae,ue=Oe+me*Le+ae*ye,le=N+ae*Le-me*ye}let R=Math.cos(b.a),w=Math.sin(b.a),O=Qt[H]-Fe[H],ee=Qt[H+2]-Fe[H+2],ie=At[H]-Fe[H],Q=At[H+2]-Fe[H+2],Ce=jn[H]-Fe[H],ge=jn[H+2]-Fe[H+2],Ie=ht(-.012,.012,Qt[H+1]-At[H+1]),Se=Ie*ht(-.003,.006,At[H+1]-jn[H+1]);b.x=(fe-(Fe[H]+O*R+ee*w))*(1-Ie)+($-(Fe[H]+ie*R+Q*w))*(Ie-Se)+(ue-(Fe[H]+Ce*R+ge*w))*Se,b.z=(Ae-(Fe[H+2]-O*w+ee*R))*(1-Ie)+(te-(Fe[H+2]-ie*w+Q*R))*(Ie-Se)+(le-(Fe[H+2]-Ce*w+ge*R))*Se;let re=Math.hypot(b.x,b.z),oe=jv+(b.led?.35:A?.1:0);re>oe&&(b.x*=oe/re,b.z*=oe/re)}else{let fe=0,Ae=0,$=0,te;if(b.own)b.u=Math.min(1,b.u+d/b.dur),te=ht(.05,.95,b.u),$=A?0:ft(l*.12,-.5,.5),b.looks===0&&(this.foresee(b,Qt[H],Qt[H+2],At[H],At[H+2],E,n,T),i&&!A&&this.nudge(D,ft(l*Math.max(b.dur,.34),-1.2,1.2),E,n,t.g)),A||(fe=b.wx-this.sway[0],Ae=b.wz-this.sway[1]);else{let ue=Math.min(b.left,K+Math.abs(a.rate)*d);b.left=K,b.u=K<=1e-4||ue<=1e-4?1:Math.min(1,1-(1-b.u)*Math.min(1,K/ue)),te=ht(0,.92,b.u);let le=.5*a.down/S,Me=.5*a.down*a.stride,R=c<1.2?.9:.6,w=ft(l*le,-R,R),O=K/S;$=w;let ee=a.land,ie=ee[D*4],Q=ee[D*4+1]-Me,Ce=Math.cos(w),ge=Math.sin(w);if(P>0){if(fe=Me*w/2+ie*Ce+Q*ge-ie,Ae=-Me*w*w/6-ie*ge+Q*Ce-Q,a.rest>=0){let re=Math.max(0,h-c*O*.7)+a.stand[D*2+1]-ee[D*4+1];Ae=j>a.rest?0:ft(re,-.75*Me,0),fe=j>a.rest?0:a.stand[D*2]-ie}let Se=ie+fe;fe+=D?Math.min(0,.02-Se):Math.max(0,-.02-Se)}if(i){let Se=a.rest>=0,re=Math.abs(l)>1.5;this.lands(D,a,O,P*c*O/T,l,fe,Ae);let oe=Se&&j+1>a.rest?P*h/T:NaN,ke=oe===oe?oe*this.sx:et[4],Le=oe===oe?oe*this.sz:et[5],ye=Math.atan2(et[2]-et[0],et[3]-et[1]);if(b.looks===0||b.looks===1&&!b.plan&&b.u>.5&&O>.08||b.u<.75&&O>.12&&(b.stops!==Se||b.u>.2&&(Math.hypot(ke-b.nx,Le-b.nz)>.2||b.plan&&(Math.abs(Qs(ye-b.nd))>.5||Math.abs(c/T-b.nv)>.3+.12*b.nv)))){let Oe=b.plan,N=Se||re?S:ft(c/T/Math.max(.1,a.stride),.6,2),xe=K/N,de=f(xe)/T;b.nx=ke,b.nz=Le,b.nd=ye,b.nv=de/Math.max(xe,.02),b.stops=Se,this.lands(D,a,xe,P*de,l,fe,Ae),this.seek(D,a,b.nv,E,n,t.g,oe,re,O)?(b.left=K,b.u=0):Oe&&(b.y-=Math.max(0,Qr[D])*T,this.lift(b),b.left=K,te=0),this.lands(D,a,O,P*c*O/T,l,fe,Ae)}!b.plan&&(b.looks===0||b.looks===1&&b.u>.5||b.looks===2&&b.u>.82)&&this.foresee(b,et[0],et[1],et[2],et[3],E,n,T)}let Ie=P*c*O/T+ee[D*4+1]+Ae-Qt[H+2]-b.z;b.way===0&&(b.way=Math.max(.2,Ie)),b.p=Math.max(b.p,ft(1-Ie/b.way,0,1))}if(b.plan&&!b.own&&i&&d>0&&b.u<.92){let ue=_[1-D],le=this.lacks(D,ue.plan?ue.ex:ue.down?ue.ax:9,ue.plan?ue.ez:ue.az);le>.004&&this.slide(b,Math.min(le,2.5*d),E,n)}if(b.plan)this.along(b,Fe[H],Fe[H+2],$s[D],d);else{if(a.rest>=0&&(b.halts=!0),b.air===0||b.u<.12&&(b.own||!b.halts))b.tx=fe,b.tz=Ae,b.ta=$;else{let w=1-Math.exp(-18*d),O=2*d;b.tx+=ft((fe-b.tx)*w,-O,O),b.tz+=ft((Ae-b.tz)*w,-O,O),b.ta+=ft(Qs($-b.ta)*w,-3*O,3*O)}fe=b.tx,Ae=b.tz,$=b.ta,b.air+=d;let ue=te;if(!b.own){let w=1-Math.exp(-b.air/.05);ue=1-(1-te)*(1-Math.min(1,.2/(Math.abs(b.a0)+1e-4))*w),te=1-(1-te)*(1-Math.min(1,.05/(Math.hypot(b.x0,b.z0)+1e-4))*w)}b.x=b.x0+(fe-b.x0)*te,b.z=b.z0+(Ae-b.z0)*te,b.a=b.a0+Qs($-b.a0)*ue,b.ye+=ft((b.y1-b.ye)*(1-Math.exp(-18*d)),-2.5*d,2.5*d);let le=b.own?0:ft(b.ye-b.y0-.05,0,.3);le>0&&(b.z-=Math.min(.09,le*.4)*Math.sin(Math.PI*Math.min(1,b.u/.75)));let Me=b.ye>b.y0?ht(0,.6-Math.min(.2,le),b.u):ht(.3,1,b.u);b.y=b.y0+(b.ye-b.y0)*Me;let R=b.own||P<0?0:ht(.3,.45,b.ye-b.y0);R>0&&(b.y+=(b.y0+(b.ye-b.y0)*b.p+.13*ht(0,.14,b.p)*(1-ht(.8,1,b.p))-b.y)*R)}b.t=b.t0+(b.t1-b.t0)*ht(.1,.8,b.u);{let ue=this.round(D,Fe[H]+b.x,Fe[H+2]+b.z);ue>0&&(b.x+=ue*(D?-this.sz:this.sz),b.z+=ue*(D?this.sx:-this.sx))}if(b.own&&b.u>=1){let ue=Math.hypot(b.x0,b.z0),le=Math.abs(b.a0);this.land(b),(ue>.07||le>.3)&&!A&&this.stepped&&this.stepped(D===0)}}let ne=Math.cos(b.a),Ee=Math.sin(b.a),ve=Qt[H]-Fe[H],De=Qt[H+2]-Fe[H+2],it=At[H]-Fe[H],Ue=At[H+2]-Fe[H+2],je=jn[H]-Fe[H],L=jn[H+2]-Fe[H+2];if(b.px=Fe[H]+b.x+je*ne+L*Ee,b.pz=Fe[H+2]+b.z-je*Ee+L*ne,b.hx=Fe[H]+b.x+ve*ne+De*Ee,b.hz=Fe[H+2]+b.z-ve*Ee+De*ne,b.bx=Fe[H]+b.x+it*ne+Ue*Ee,b.bz=Fe[H+2]+b.z-it*Ee+Ue*ne,b.d=$s[D]+b.a,d>0&&(b.vx=(Fe[H]+b.x-b.ax)/d,b.vz=(Fe[H+2]+b.z-b.az)/d,!b.plan)){let fe=b.y+this.over(D,T);b.vy=b.down?0:(fe-b.high)/d,b.high=fe}if(b.ax=Fe[H]+b.x,b.az=Fe[H+2]+b.z,this.pitch(b,qe/a.down,A,d),b.c+=ft((b.down?1:0)-b.c,-d/.08,d/.06),b.down&&i&&d>0&&(b.looks===0||b.still>b.looks*.4)&&(b.looks++,b.y1=this.rest(b,b.hx,b.hz,b.bx,b.bz,E,n,T),b.t1=this.slope),b.down&&d>0){let fe=1-Math.exp(-22*d);b.y+=(b.y1-b.y)*fe,b.t+=(b.t1-b.t)*fe}if(d>0&&(s&&b.down)!==b.pressed&&this.press(D,n,t,c),b.down&&A&&ce>.1&&(X=Math.max(X,-P*b.z)),b.down&&!A){i&&d>0&&b.still>.02+.3*b.sees&&(b.sees++,this.settle(D,E,n,t.g));let fe=Math.max(Math.hypot(b.x-b.wx+this.sway[0],b.z-b.wz+this.sway[1])/Yv,Math.abs(b.a)/Kv);fe>U&&(U=fe,q=D)}}this.going=A,this.lag=X,d>0&&this.measure(a,P,n,A,d);let B=this.low*g;if(B>5e-4){e.root[1]-=B;for(let D=1;D<m.length;D+=3)m[D]-=B}if(this.calm=A||Math.abs(l)>.25?0:this.calm+d,!A&&d>0&&q>=0&&_[1-q].down&&_[1-q].still>.04&&(U>1||U>.55&&this.calm>.35)){let D=_[q];D.down=!1,D.own=!0,D.dur=ft(.33-.035*Math.abs(l),.17,.33),this.lift(D)}for(let D=0;D<2;D++){let b=_[D],H=D*3,ce=t.leg[Zr[D]],be=ce.a*3,qe=b.own&&!b.down&&!b.plan?Math.sin(Math.PI*b.u):0,j=b.own&&!b.down&&!b.plan?Math.sin(Math.PI*Math.min(1,b.u*1.5))*-.24*Math.min(1,(Math.hypot(b.x0,b.z0)+Math.abs(b.a0)*.2)*9):0,K=ft((b.y-n.y)/T,b.plan?-.85:-.55,b.plan?.75:.45),ne=qe*.045*Math.min(1,(Math.hypot(b.x0,b.z0)+Math.abs(b.a0)*.2)*9),Ee=b.plan?Math.max(b.c,ht(.5,1,b.u)):b.c;yu[D]=j,io[D]=b.t*(.3+.7*Ee)*g,he[0]=Fe[H],he[1]=Fe[H+1],he[2]=Fe[H+2],lt(u,0,he,he);let ve=Math.max(b.c,b.own||b.plan?1:0),De=(he[1]-Fe[H+1])*(1-ve)+Qr[D],it=K+ne+(b.plan?-Qr[D]:b.down?-De*b.c:.03*Math.log(1+Math.exp(-De/.03*3))/3-b.held*b.c);b.dip=b.down?Math.max(0,De)*b.c:0,xn[H]=he[0]+(Fe[H]-he[0])*ve+b.x*g,xn[H+1]=he[1]+(Fe[H+1]-he[1])*ve+(it+(Ee>0&&Math.abs(b.t)>.004?this.leans(D,io[D],b.t)*Ee:this.moved=0))*g,xn[H+2]=he[2]+(Fe[H+2]-he[2])*ve+(b.z+this.moved*Ee)*g,Sl[D]=0,d>0&&(xn[H+1]+=this.skim(D,s&&i!==null&&!b.down&&!b.plan,E,n,d)*g);let Ue=b.down?1:ht(.72,1,b.u),je=(this.thigh[D]||=Math.hypot(y[ce.b*3]-y[be],y[ce.b*3+1]-y[be+1],y[ce.b*3+2]-y[be+2])+Math.hypot(y[ce.c*3]-y[ce.b*3],y[ce.c*3+1]-y[ce.b*3+1],y[ce.c*3+2]-y[ce.b*3+2]))*.9975,L=xn[H]-m[be],fe=xn[H+2]-m[be+2],Ae=L*L+fe*fe,$=m[be+1]-xn[H+1]-Math.sqrt(Math.max(.04,je*je-Ae));if(b.roll+=((b.down&&$>0?Math.min(.55,$/.12)*ht(.02,.18,-fe):0)-b.roll)*(1-Math.exp(-(b.down?18:40)*d)),b.roll>.004&&(Sl[D]=b.roll,$-=.125*Math.sin(b.roll)),b.lack=b.down?$:0,b.fold=-.2*je,b.plan){let te=!b.own&&a.rest<0,ue=b.own?(1-b.u)*b.dur:b.left/S,le=b.deep+((n.y+I*ue-b.y1)/T-b.deep)*ht(.3,.8,b.u),Me=b.rx-m[be],R=b.rz-(te?a.hip[D*2+1]:m[be+2]);s&&(F=Math.max(F,ft((te?a.hip[D*2]-B:m[be+1])+le-y[ce.c*3+1]-.11*Math.sin(b.ep)-Math.sqrt(Math.max(.04,je*je-Me*Me-R*R)),0,.22)*ht(0,.8,b.u)))}else s&&(F=Math.max(F,Math.min(b.hold>0?.22:.16,Math.max(0,$))*Ue))}if(d>0&&this.follow(A,g,d),d>0){let D=this.drop;if(_[0].plan||_[1].plan||_[0].hold>0||_[1].hold>0){let b=F>D?26:10,H=D-F,ce=(this.fall+b*H)*d,be=Math.exp(-b*d);this.drop=Math.max(0,F+(H+ce)*be),this.fall=(this.fall-b*ce)*be}else this.drop+=(F-D)*(1-Math.exp(-(F>D?32:9)*d)),this.fall=(this.drop-D)/d}let Z=this.drop*g;if(Z>5e-4){e.root[1]-=Z;for(let D=1;D<m.length;D+=3)m[D]-=Z}for(let D=0;D<2;D++){let b=_[D],H=D*3,ce=t.leg[Zr[D]],be=ce.c*3,qe=ce.c*4,j=ce.last*4;if(Z<5e-4&&Math.abs(xn[H]-m[be])+Math.abs(xn[H+1]-m[be+1])+Math.abs(xn[H+2]-m[be+2])<.002&&Math.abs(b.a)<.005&&Math.abs(b.t)<.004&&Sl[D]===0&&yu[D]===0)continue;let K=Math.max(b.c,b.own||b.plan?1:0)*g,ne=io[D]/2,Ee=b.a*g/2;for(let L=0;L<4;L++)Ht[L]=p[qe+L];K>.01&&(xt[0]=Cn[0]*K,xt[1]=Cn[1]*K,xt[2]=Cn[2]*K,xt[3]=Math.sqrt(1-xt[0]**2-xt[1]**2-xt[2]**2),Ot(xt,0,Ht,0,Ht,0)),xt[0]=0,xt[1]=Math.sin(Ee),xt[2]=0,xt[3]=Math.cos(Ee),Ot(xt,0,Ht,0,Ht,0),xt[0]=Math.sin(ne),xt[1]=0,xt[2]=0,xt[3]=Math.cos(ne),Ot(xt,0,Ht,0,Ht,0);let ve=Sl[D]*g,De=yu[D]*g,it=xn[H],Ue=xn[H+1],je=xn[H+2];if(ve>.002||De){let L=ve-De,fe=$s[D]+b.a,Ae=Math.cos(fe),$=-Math.sin(fe),te=Math.sin(L/2),ue=Math.cos(L/2);ve>.002&&Ot(Ht,0,e.q,j,Wp,0),xt[0]=Ae*te,xt[1]=0,xt[2]=$*te,xt[3]=ue,Ot(xt,0,Ht,0,Ht,0),ve>.002&&(he[0]=it-(b.bx*g+(1-g)*At[H]),he[1]=Ue-.012-(b.y-n.y)/T,he[2]=je-(b.bz*g+(1-g)*At[H+2]),lt(xt,0,he,he),it=b.bx*g+(1-g)*At[H]+he[0],Ue=.012+(b.y-n.y)/T+he[1],je=b.bz*g+(1-g)*At[H+2]+he[2])}t.step(e,Zr[D],it,Ue,je),t.orient(e,ce.c,Ht),t.sk.solve(e,ce.c,ce.last),ve>.002&&(t.orient(e,ce.last,Wp),t.sk.solve(e,ce.last,ce.last))}}press(e,t,n,i){let s=this.feet[e],a=this.sole,o=e*3,[l,c]=$r[n.g],h=n.sk.J,u=n.leg[Zr[e]],d=u.c*3,f=u.last*3,x=(c+l)/2,g=ht(-.012,.012,Qt[o+1]-At[o+1]),m=Math.sin(s.d),p=Math.cos(s.d),y=c-x,v=y+.05,M=y-.03-Math.hypot(h[f]-h[d],h[f+2]-h[d+2]),T=(s.hx+m*v)*(1-g)+(s.bx+m*M)*g,_=(s.hz+p*v)*(1-g)+(s.bz+p*M)*g,E=Math.cos(t.yaw)*t.scale,I=Math.sin(t.yaw)*t.scale;s.pressed=!s.pressed,this.tell&&(a.x=t.x+E*T+I*_,a.y=s.y1,a.z=t.z-I*T+E*_,a.yaw=t.yaw+s.d,a.slope=s.t1,a.half=x*t.scale,a.speed=i,a.left=e===0,a.hard=this.fell<.12,this.tell(a,s.pressed))}going=!1;thigh=[0,0];slope=0;moved=0;last=NaN;sx=0;sz=1;lands(e,t,n,i,s,a,o){let l=t.land,c=s*n,h=Math.cos(c),u=Math.sin(c),d=i*c*.5,f=t.rate>=0?0:t.down*t.stride,x=this.sx,g=this.sz;et[4]=d,et[5]=i,et[6]=u*g+h*x,et[7]=h*g-u*x;for(let m=0;m<4;m+=2){let p=l[e*4+m]+a,y=l[e*4+m+1]+o-f;et[m]=d+p*h+y*u,et[m+1]=i-p*u+y*h}if(x!==0)for(let m=0;m<6;m+=2){let p=et[m],y=et[m+1];et[m]=p*g+y*x,et[m+1]=y*g-p*x}}round(e,t,n){let i=this.feet[e],s=this.feet[1-e],a=e*3,o=3-a,l=e?-1:1,c=this.sx,h=this.sz,u=Math.abs((t-s.ax)*c+(n-s.az)*h);if(u>_u)return 0;let d=ft(l*((Fe[a]-Fe[o])*h-(Fe[a+2]-Fe[o+2])*c),i.plan?.03+.06*(1-ht(.1,.25,i.y-s.y)):.03,.12)-l*((t-s.ax)*h-(n-s.az)*c);return d>0?d*d/(d+.008)*(1-ht(jp,_u,u))*(.5+.5*s.c)*(1-i.c):0}over(e,t){return Math.max(0,Qr[e])*t*(1-this.feet[e].c)}leans(e,t,n){let i=e*3,s=Math.sin(t),a=Math.cos(t),o=Math.tan(n),l=ht(-.012,.012,Qt[i+1]-At[i+1]),c=l*ht(-.003,.006,At[i+1]-jn[i+1]),h=At[i+2]-Fe[i+2]-Xp,u=-1e9,d=-1e9,f=0;for(let x=0;x<3;x++){let g=vu[x],m=g[i+1]-Fe[i+1],p=g[i+2]-Fe[i+2];f+=(x===0?1-l:x===1?l-c:c)*(p-m*s-p*a)}for(let x of vu){let g=x[i+1]-Fe[i+1],m=x[i+2]-Fe[i+2];u=Math.max(u,-o*(g*s+m*a+f-h)-g*a+m*s),d=Math.max(d,-g)}return this.moved=f,u-d}skim(e,t,n,i,s){let a=this.feet[e],o=e*3,l=i.scale,c=0;if(t){let h=Math.sin(io[e]),u=Math.cos(io[e]),d=Math.cos(a.a),f=Math.sin(a.a),x=Math.max(a.y0,a.ye)+.02;for(let g of vu){let m=g[o]-Fe[o],p=g[o+1]-Fe[o+1],y=g[o+2]-Fe[o+2],v=p*h+y*u,M=n(xn[o]+m*d+v*f,xn[o+2]-m*f+v*d);M<x&&(c=Math.max(c,(M-i.y)/l-xn[o+1]-(p*u-y*h)-.012))}}return a.skim=c>a.skim?Math.min(c,a.skim+2.5*s):Math.max(c,a.skim-.8*s),a.skim}lift(e){e.held=e.dip,e.halts=!1,e.way=e.p=0,e.x0=e.x,e.z0=e.z,e.a0=e.a,e.y0=e.y,e.t0=e.t,e.u=0,e.looks=e.sees=0,e.air=e.sink=0,e.plan=e.led=!1}land(e){e.plan&&(e.c=1),e.down=!0,e.own=e.plan=!1,e.u=1,e.still=0,e.looks=e.sees=0}rest(e,t,n,i,s,a,o,l){let c=a(t,n),h=a(i,s,this.base,Zt),u=Math.max(.08,Math.hypot(i-t,s-n))*l,d=this.base-.55,f=this.base+.45,x=ft(1-Xp*l/u,-.3,.6);this.slope=0;let g=Math.abs(c-h),m=g>.07+u*.35,p,y=0,v=Math.min(Math.abs(c-e.y1),Math.abs(h-e.y1));if(g>.035||e.led)for(let _=m?1:2;_<4;_+=m?1:2){let E=a(t+(i-t)*_*.25,n+(s-n)*_*.25);y=Math.max(y,Math.abs(E-c-(h-c)*_*.25)),v=Math.min(v,Math.abs(E-e.y1))}g>u||y>Math.max(.011,(m?.12:.3)*g)?p=e.led&&v<.03?e.y1:Math.max(c,h)>f?Math.min(c,h):Math.max(c,h):(this.slope=ft(Math.atan2(c-h,u),-.62,.62),p=c+(h-c)*x),e.sink=Zt.y===h?Math.max(0,Zt.ramp-p):0;let M=this.slope?h-c:0,T=0;for(let _ of Xv){let E=(_===0?c:_===1?h:a(t+(i-t)*_,n+(s-n)*_))-p-M*(_-x);E>T&&(E<.07||_>0&&_<1&&E<.3)&&(T=E)}return ft(T>.008?p+T-.004:p,d,f)}foresee(e,t,n,i,s,a,o,l){let c=e.looks++===0,h=Math.hypot(t,n)*l,u=Math.min(6,Math.ceil(h/.28));for(let d=1;d<=u;d++)this.base=ft(a(t*d/u,n*d/u),o.y-.2-.8*h*d/u,o.y+.2+.8*h*d/u);e.y1=this.rest(e,t,n,i,s,a,o,l),e.t1=this.slope,c&&(e.ye=e.y1),this.base=o.y}span=0;low=0;sway=[0,0];placed=!0;way=new Ml;seek(e,t,n,i,s,a,o,l,c){let[h,u,d,f,x,g]=et,m=this.feet[e],p=this.feet[1-e],y=this.way,v=s.scale,[M,T]=$r[a];if(o===o&&this.end(e,t,o,i,s,a))return m.ahead=9,m.looks=1,m.dur=Math.max(.15,c),this.reach(m,i,s),this.course(e,m,i,s,a,0,.12,c),!0;let _=Math.hypot(d-h,f-u)||1,E=(d-h)/_,I=(f-u)/_,A=h+E*.05,S=u+I*.05,P=A-m.ax,F=S-m.az,U=Math.hypot(P,F),q=t.rate>=0?1:-1;U<.15?(P=0,F=q):(P/=U,F/=U);let X=P*E+F*I,W=Math.abs(P*I-F*E)*qp,V=Math.min(-M*X,T*X)-W,B=Math.max(-M*X,T*X)+W;if(y.read(i,m.ax,m.az,P,F,V-.06,U+B+.08,m.y,v).steps===0&&!(this.fit(A,S,Math.atan2(E,I),i,s,a)&&Math.hypot(Mt[0],Mt[1])>.015))return!1;let Z=p.ax,D=p.az,b=p.y;p.down||(b=p.y1,p.plan?(Z=p.ex,D=p.ez):(Z=t.land[(1-e)*4],D=q*n*so(t,t.since(1-e))/Math.max(.6,Math.abs(t.rate))+t.land[(1-e)*4+1]+.05));let H=(Z-m.ax)*P+(D-m.az)*F;y.read(i,m.ax,m.az,P,F,V-.06,U+B+.42,m.y,v);let ce=t.running,be=t.rest>=0,qe=so(t,t.since(e))/(ce?2:1.7),j=(q*n*qe*this.sx-m.ax)*P+(q*n*qe*this.sz-m.az)*F+(ce?.12:.06),K=H+Math.max(.27,n/(ce?3.1:2.6)),ne=be||l||y.steps<2?U:ft(j,K,K+.35),Ee=Math.max(.3,ne-H),ve=ce?n>2.6?.56:.42:.27+ft(1.5*(j-K),0,.15),De=1e9,it=U;for(let $=Math.max(-.1,H-.12);$<=U+.36;$+=.02){let te=y.at($+.11*X),ue=Math.abs(te-b)/v,le=Math.abs(te-m.y)/v,Me=y.cut($+V-.012,$+B+.02),R=Me?y.top($+V-.012,$+B+.02)-te:0,w=0;if(Me)for(let ie of wl)y.at($+(ie*(M+T)-M)*X)<te-.035&&w++;let O=w/wl.length,ee=2.2*(($-ne)/Ee)**2+(R>.03?4+8*R:0)+Math.max(0,O-.16)*2.6+Math.max(0,ue-ve)*14+Math.max(0,le-2*ve)*8;ee<De&&(De=ee,it=$)}m.ex=m.ax+P*it,m.ez=m.az+F*it,m.ed=Math.atan2(E,I),m.y1=m.ye=y.at(it+.11*X),m.t1=m.sink=0;let Ue=e?-1:1;if(m.gx=Ue*et[7],m.gz=-Ue*et[6],this.fit(m.ex,m.ez,m.ed,i,s,a)){m.ex+=Mt[0],m.ez+=Mt[1],m.y1=m.ye=Mt[2],m.sink=Mt[3];let $=Math.cos(s.yaw),te=Math.sin(s.yaw),ue=Zt.uz*$+Zt.ux*te,le=Zt.uz*te-Zt.ux*$,Me=ue*m.gx+le*m.gz;Math.abs(Me)>.35&&(m.gx=Me<0?-ue:ue,m.gz=Me<0?-le:le)}this.lay(m,i,s);for(let $=0,te=1;$<3&&(te=this.lacks(e,Z,D))>.01&&!this.slide(m,Math.min(te,.35),i,s);$++)m.gx*=.6,m.gz*=.6;let je=Math.abs((m.ex-Z)*P+(m.ez-D)*F),{sx:L,sz:fe}=this;if(m.ahead=be?9:Math.min(Math.max(0,q*((A-x)*L+(S-g)*fe)),.9*t.down*Math.max(.15,je)-(ce?.1:.07)),!be){let $=(m.ex-m.nx)*L+(m.ez-m.nz)*fe-q*m.ahead;m.nx+=L*$,m.nz+=fe*$}m.looks=1,m.dur=Math.max(.15,c),this.reach(m,i,s);let Ae=Math.hypot(et[4],et[5]);return this.course(e,m,i,s,a,ce?.14:0,ce?.2:.3,c,Ae>.4?Qs(Math.atan2(et[6],et[7])-Math.atan2(L,fe))/Ae:0),!0}lacks(e,t,n){let i=this.feet[e],s=e?-1:1,a=et[6],o=et[7],l=Math.hypot(et[2]-et[0],et[3]-et[1])||1,c=i.ex-et[0]-.05*(et[2]-et[0])/l,h=i.ez-et[1]-.05*(et[3]-et[1])/l,u=Math.abs((i.ex-t)*a+(i.ez-n)*o),d=s*(i.gx*o-i.gz*a);return d<.2?0:Math.max(-.02-s*(c*o-h*a),(.07-s*((i.ex-t)*o-(i.ez-n)*a))*(1-ht(jp,_u,u)))/d}slide(e,t,n,i){let{ex:s,ez:a,y1:o,ye:l,t1:c}=e;return e.ex+=e.gx*t,e.ez+=e.gz*t,this.lay(e,n,i),Math.abs(e.y1-o)<.02+.25*t?!0:(e.ex=s,e.ez=a,e.y1=o,e.ye=l,e.t1=c,!1)}lay(e,t,n){let{base:i}=this,{sink:s,led:a}=e,o=Math.sin(e.ed),l=Math.cos(e.ed);this.base=e.y1,e.led=!0,e.y1=e.ye=this.rest(e,e.ex-.05*o,e.ez-.05*l,e.ex+.17*o,e.ez+.17*l,t,n,n.scale),e.t1=this.slope,e.sink=s,e.led=a,this.base=i}reach(e,t,n){let i=t(e.nx,e.nz,e.y1,Zt),s=Zt.y===i?Zt.ramp:i;e.rx=e.ex-e.nx,e.rz=e.ez-e.nz,e.deep=(s-e.y1)/n.scale}end(e,t,n,i,s,a){let o=this.feet[e],l=t.land;for(let c=0;c<2;c++)_n[c*3]=t.stand[c*2]+n*this.sx,_n[c*3+1]=t.stand[c*2+1]+.05+n*this.sz,_n[c*3+2]=Math.atan2(l[c*4+2]-l[c*4],l[c*4+3]-l[c*4+1]);return this.choose(e,i,s,a)?(o.ex=_n[e*3]+Mt[0],o.ez=_n[e*3+1]+Mt[1],o.ed=_n[e*3+2],o.y1=o.ye=Mt[2],o.t1=0,o.sink=Mt[3],this.lay(o,i,s),!0):!1}there(e,t,n,i,s,a){let o=this.feet[e],{ex:l,ez:c,ed:h,y1:u,ye:d,t1:f,sink:x}=o,g=o.sink>0&&this.end(e,t,n,i,s,a)&&Math.hypot(o.ex-o.ax,o.ez-o.az)<.09;return o.ex=l,o.ez=c,o.ed=h,o.y1=u,o.ye=d,o.t1=f,o.sink=x,g}nudge(e,t,n,i,s){let a=this.feet[e],o=e*3;this.settle(e,n,i,s,t),a.ex=_n[o]+a.wx,a.ez=_n[o+1]+a.wz,a.ed=_n[o+2];let l=Math.hypot(a.ex-a.ax,a.ez-a.az);this.way.read(n,a.ax,a.az,l>.02?(a.ex-a.ax)/l:0,l>.02?(a.ez-a.az)/l:1,-.1,l+.24,a.y,i.scale),this.way.steps!==0&&((a.wx||a.wz||Mt[2])&&(a.y1=a.ye=Mt[2]),a.sink=Mt[3],this.lay(a,n,i),a.dur=Math.max(a.dur,.34),a.rx=a.ex,a.rz=a.ez,a.deep=(i.y-a.y1)/i.scale,this.course(e,a,n,i,s,0,0,a.dur))}course(e,t,n,i,s,a,o,l,c=0){let h=this.way,u=i.scale,d=t.plan||t.c<.5,f=d?Math.min(1,.4/(Math.hypot(t.vx,t.vz)*l+1e-6))*l:0;t.cx=t.vx*f,t.cz=t.vz*f,t.cy=d?ft(t.vy*l,-.3,.3):0,t.plan||(t.y+=this.over(e,u)),t.plan=t.led=!0,t.u=0,t.y0=t.y,t.sx=t.ax,t.sz=t.az,t.sd=t.d,t.sp=t.hold>.5?t.tilt:Yp[e],t.up=t.y1>t.y0+.03?1:t.y1<t.y0-.03?-1:0,t.ep=t.up<0?o:a,t.hump=.035,t.draw=t.up?.06:0;let x=t.ex-t.sx,g=t.ez-t.sz,m=Math.hypot(x,g);t.bend=ft(c*m*m/8,-.45,.45),m<.02?(x=Math.sin(t.ed),g=Math.cos(t.ed)):(x/=m,g/=m);let p=x*Math.sin(t.ed)+g*Math.cos(t.ed),y=t.cx*x+t.cz*g;h.read(n,t.sx,t.sz,x,g,-.3,m+.3,t.y0,u,t.bend,m);let v=Math.max(0,this.clear(t,0,m,p,y,s,u)-t.y0),M=Math.max(0,this.clear(t,1,m,p,y,s,u)-t.y1),T=Math.max(t.y0,t.y1)+.35;for(let _=1;_<ea;_++){let E=_/ea,I=Math.min(T,this.clear(t,E,m,p,y,s,u)-v*(1-ht(0,.5,E))-M*ht(.5,1,E));t.up<0?t.rod[_]=I+.034*Math.min(1,4*E,4*(1-E)):t.hump=Math.max(t.hump,(I+.028*Math.min(1,6*E,6*(1-E))-t.y0-(t.y1-t.y0)*$p(E,t.up)-t.cy*Mu(E))/e0(E,t.up))}t.hump=Math.min(t.hump,.3),t.up<0&&Zv(t.rod,t.y0,t.cy,t.y1,n0)}clear(e,t,n,i,s,a,o){let[l,c]=$r[a],h=.1,u=n*Qp(t,e.up)-t0(t,e.up)*e.draw+s*Mu(t),d=i0(e,t),f=Math.sin(d),x=Math.cos(d),g=1e9,m=-1e9;for(let p of wl)g=Math.min(g,-h*x-(p*(l+c)-l)*f);for(let p of wl){let y=p*(l+c)-l,v=u+(y*x-h*f)*i;m=Math.max(m,(e.up<0&&p===1?Math.max(this.way.at(v-.04*i),this.way.at(v)):this.way.at(v))-(-h*x-y*f-g)*o)}return m}along(e,t,n,i,s){let a=e.u,o=Qp(a,e.up),l=e.ex-e.sx,c=e.ez-e.sz,h=Math.hypot(l,c)||1,u=t0(a,e.up)*e.draw,d=Mu(a),f=4*e.bend*o*(1-o);if(e.x=e.sx+l*o-l/h*u-c/h*f+e.cx*d-t,e.z=e.sz+c*o-c/h*u+l/h*f+e.cz*d-n,!e.own){let{sx:g,sz:m}=this,p=e.z*g-e.x*m,y=(Math.abs(p)<.05?0:p-Math.sign(p)*.05)*ht(.05,.3,o)*(1-ht(.7,1,o));e.x+=y*m,e.z-=y*g}e.a=Qs(e.sd+Qs(e.ed-e.sd)*ht(.05,.9,a)-i);let x=e.y;e.y=e.up<0?Qv(e.rod,a,e.cy,n0):e.y0+(e.y1-e.y0)*$p(a,e.up)+e.hump*e0(a,e.up)+e.cy*d,s>0&&(e.vy=(e.y-x)/s)}pitch(e,t,n,i){if(!(i<=0)){if(e.plan){e.hold=Math.min(1,e.hold+i/.09),e.tilt=i0(e,e.u);return}e.hold<=0||(e.down?(e.tilt*=Math.exp(-i/.045),e.hold=Math.min(e.hold,n?1-ht(.16,.5,t):Math.max(0,e.hold-i/.25))):e.hold=Math.max(0,e.hold-i/.12))}}level(e,t,n){let{D:i,J:s}=t.sk;for(let a=0;a<2;a++){let o=this.feet[a],l=t.leg[Zr[a]],c=l.c*3,h=l.last*3,u=l.c*4,d=s[h]-s[c],f=s[h+2]-s[c+2],x=Math.hypot(d,f)||1;if(he[0]=0,he[1]=0,he[2]=1,lt(i,u,he,he),lt(Cn,0,he,he),Yp[a]=Math.atan2(-he[1],Math.hypot(he[0],he[2])),o.hold<.004)continue;let g=f/x,m=-d/x;he[0]=g,he[1]=0,he[2]=m,lt(i,u,he,he),lt(Cn,0,he,he);let p=(Math.atan2(-he[2],he[0])-Math.atan2(-m,g))/2,y=o.tilt/2,v=Math.sin(y);xt[0]=g*v,xt[1]=0,xt[2]=m*v,xt[3]=Math.cos(y),Ht[0]=0,Ht[1]=Math.sin(p),Ht[2]=0,Ht[3]=Math.cos(p),Ot(Ht,0,xt,0,Ht,0),Ot(n,0,Ht,0,Ht,0),t.orient(e,l.c,Ht,o.hold),t.sk.solve(e,l.c,l.last)}}shift(e,t,n,i){e.root[0]+=n,e.root[2]+=i;for(let s=0;s<t.length;s+=3)t[s]+=n,t[s+2]+=i}follow(e,t,n){let[i,s]=this.feet,a=this.sway,o=1-Math.exp(-(e?9:5)*n),l=e||t<.5?0:.4;for(let c=0;c<2;c++)a[c]+=((c?i.wz+s.wz:i.wx+s.wx)*l-a[c])*o,Math.abs(a[c])<1e-4&&(a[c]=0)}measure(e,t,n,i,s){let a=0,o=!1,l=0,c=n.scale;for(let h=0;h<2;h++){let u=this.feet[h],d=so(e,e.since(h));u.plan&&i&&(o=!0,e.rest<0&&(a=d>.05&&!u.own?ft((t*(u.ex*this.sx+u.ez*this.sz)-u.ahead)/d,.3*e.stride,1.35*e.stride):this.span))}i&&!o&&this.feet[0].down&&this.feet[1].down&&(a=this.span),this.span=a;for(let h of this.feet)l+=h.sink/2;this.low+=(ft(l/c,0,.16)-this.low)*(1-Math.exp(-6*s)),this.low<1e-4&&(this.low=0)}settle(e,t,n,i,s=0){let a=this.feet[e],o=Math.cos(s),l=Math.sin(s);for(let c=0;c<2;c++){let h=Fe[c*3]-this.sway[0],u=Fe[c*3+2]-this.sway[1];_n[c*3]=h*o+u*l,_n[c*3+1]=u*o-h*l,_n[c*3+2]=$s[c]+s}this.choose(e,t,n,i),a.wx=Mt[0],a.wz=Mt[1]}choose(e,t,n,i){let s=!1,a=1e9,o=0;for(let l=0;l<4;l++){let c=(l>>1)*3;this.fit(_n[c],_n[c+1],_n[c+2],t,n,i,Jv[l&1])&&(s=!0),er.set(Mt,l*4)}if(!s)return Mt.fill(0),!1;for(let l=e*2;l<e*2+2;l++)for(let c=2-e*2;c<4-e*2;c++){let h=.6*Math.abs(er[l*4+2]-er[c*4+2]);for(let u of[l,c]){let d=this.feet[u>>1];h+=Math.hypot(er[u*4],er[u*4+1])-(d.down&&Math.abs(er[u*4+2]-d.y)<.03?.05:0)}h<a-1e-4&&(a=h,o=l)}return Mt.set(er.subarray(o*4,o*4+4)),!0}fit(e,t,n,i,s,a,o=.11){let l=Math.sin(n),c=Math.cos(n),h=s.scale,[u,d]=$r[a],f=e+l*o,x=t+c*o;Mt[0]=Mt[1]=Mt[3]=0;let g=Mt[2]=i(f,x,this.base,Zt);if(Zt.y!==g)return!1;Mt[3]=Math.max(0,Zt.ramp-g);let m=Math.cos(s.yaw),p=Math.sin(s.yaw),y=Zt.ux*m-Zt.uz*p,v=Zt.ux*p+Zt.uz*m,M=l*y+c*v,T=Math.abs(l*v-c*y),_=((u+d)/2*Math.abs(M)+qp*T)*h,E=M*((d-u)/2-o)*h,I=Zt.below,S=Zt.above;S<_+.3&&i(f+y*(S+.03)/h,x+v*(S+.03)/h,g)<g+.04&&(S=9);let P=_-I-.03,F=S-_-.02,U=P<=F?ft(E,P,F):F,q=ft(U-E,-.24,.24)/h;return Mt[0]=y*q,Mt[1]=v*q,I<5&&(Mt[3]*=ft((I+q*h)/Math.max(.05,I),0,3)),!0}},Mt=new Float32Array(4),er=new Float32Array(16),_n=new Float32Array(6),et=new Float32Array(8),Jv=[.11,-.02],Yp=new Float32Array(2),Zt={ux:0,uz:0,below:0,above:0,y:NaN,ramp:0},so=(r,e)=>r.rate>=0?1-e:e<r.down?e+1-r.down:e-r.down,Kp=r=>ht(.06,.97,r),Jp=r=>ht(0,.66,r),Zp=r=>Math.sin(Math.PI*r*(1.5-.5*r)),Qp=(r,e)=>e>0?Kp(r):e<0?1-Kp(1-r):ht(.02,.96,r),$p=(r,e)=>e>0?Jp(r):e<0?1-Jp(1-r):ht(.2,.8,r),e0=(r,e)=>e>0?Zp(r):e<0?Zp(1-r):Math.sin(Math.PI*r),Mu=r=>r*(1-r)*(1-r),t0=(r,e)=>e>0?Math.sin(Math.PI*Math.min(1,r/.5)):e<0?-Math.sin(Math.PI*Math.min(1,(1-r)/.5)):0,Su=new Float64Array(ea+1),n0=-.12;function Zv(r,e,t,n,i){let s=ea;Su.set(r),r[0]=e,r[s]=n;for(let a=1;a<s;a++){let o=a/s,l=1-o;r[a]=Math.max(Su[a],e*(1+2*o)*l*l+n*o*o*(3-2*o)+t*o*l*l-i*o*o*l)}for(let a=0;a<80;a++){let o=0;for(let l=1;l<s;l++){let c=a&1?s-l:l,h=c>1?r[c-2]:r[1]-2*t/s,u=c<s-1?r[c+2]:r[s-1]+2*i/s,d=Math.max(Su[c],r[c]+1.5*((4*(r[c-1]+r[c+1])-h-u)/6-r[c]));o=Math.max(o,Math.abs(d-r[c])),r[c]=d}if(o<1e-4)return}}function Qv(r,e,t,n){let i=ea,s=Math.min(i-1e-6,e*i),a=Math.floor(s),o=s-a,l=a>0?r[a-1]:r[1]-2*t/i,c=r[a],h=r[a+1],u=a+2<=i?r[a+2]:r[i-1]+2*n/i;return c+.5*o*(h-l+o*(2*l-5*c+4*h-u+o*(3*(c-h)+u-l)))}var i0=(r,e)=>r.up>=0?r.sp*(1-ht(0,.5,e))-.07*Math.sin(Math.PI*ft((e-.35)/.65,0,1))+r.ep*ht(.6,1,e):r.sp+(r.ep-r.sp)*ht(0,.6,e);var ps=(r,e,t)=>r<e?e:r>t?t:r,na=(r,e,t)=>{let n=ps((t-r)/(e-r),0,1);return n*n*(3-2*n)},$v=["stroll","walk","brisk","quick"],r0=["trot","jog","run","sprint"],e_=2.35,s0=2.1,ta=.26,wu=class r{x=new Float32Array(117);v=new Float32Array(117);t=9;static between(e,t,n){for(let i=0,s=0,a=0;i<38;i++,s+=4,a+=3){let o=e.q[s],l=e.q[s+1],c=e.q[s+2],h=e.q[s+3],u=-t.q[s],d=-t.q[s+1],f=-t.q[s+2],x=t.q[s+3],g=h*x-o*u-l*d-c*f,m=2/(Math.abs(g)<.2?g<0?-.2:.2:g);n[a]=(h*u+o*x+l*f-c*d)*m,n[a+1]=(h*d-o*f+l*x+c*u)*m,n[a+2]=(h*f+o*d-l*u+c*x)*m}for(let i=0;i<3;i++)n[114+i]=e.root[i]-t.root[i]}begin(e,t,n,i,s){r.between(t,i,this.x),r.between(e,n,this.v);for(let a=0;a<this.x.length;a++)this.v[a]=ps((this.x[a]-this.v[a])/s,-12,12);this.t=0}end(){this.t=9}apply(e,t){if(this.t>.5)return;this.t+=t;let n=17,i=Math.exp(-n*this.t),s=(1+n*this.t)*i,a=this.t*i,{x:o,v:l}=this;for(let c=0,h=0;c<38;c++,h+=3){let u=(o[h]*s+l[h]*a)/2,d=(o[h+1]*s+l[h+1]*a)/2,f=(o[h+2]*s+l[h+2]*a)/2,x=u*u+d*d+f*f;if(x<1e-7)continue;let g=1/Math.sqrt(1+x);gu(e.q,c*4,u*g,d*g,f*g,g)}for(let c=0,h=114;c<3;c++)e.root[c]+=o[h+c]*s+l[h+c]*a}};function a0(r,e,t,n,i){let s=n?.01:e==="m"?.031:.024,a=n?0:1,o=Math.cos(t*2*Math.PI);for(let[l,c,h]of[["L ",1,t],["R ",-1,t-.5]]){let u=h-Math.round(h),d=a*(u<0?na(-.2,-.02,u):1-na(0,.32,u)),f=a*(u<0?na(-.17,-.03,u):1-na(0,.13,u)),x=c*s;Ge(i,r.bone(l+"Thigh"),-.065*d,0,x),Ge(i,r.bone(l+"Calf"),-.09*f,0),Ge(i,r.bone(l+"Foot"),.065*d,0,-x),Ge(i,r.bone(l+"UpperArm"),.12*a*c*o,0)}return Ge(i,r.bone("Neck"),(e==="m"?-.03:-.07)*a,0),i.root[1]-=.012*a*(.5+.5*Math.cos(t*4*Math.PI)),i}function t_(r,e,t,n,i,s,a){let o=new Float32Array(3),l=new Float32Array(3),c=t.J;for(let h=0;h<2;h++){a0(e,r,h/2,r0.includes(n.name),Ct(e,n,h/2,i)),t.solve(i);let u=e.bone((h?"R ":"L ")+"Thigh")*3;a[h*2]=t.P[u+1],a[h*2+1]=t.P[u+2];let d=h?"R ":"L ",f=e.bone(d+"Foot"),x=e.bone(d+"Toe");for(let[g,m,p]of[[f,-.05,0],[x,.03,2]])o[0]=0,o[1]=-c[g*3+1],o[2]=m,lt(t.D,g*4,o,l),s[h*4+p]=t.P[g*3]+l[0],s[h*4+p+1]=t.P[g*3+2]+l[2]}}var El=class{constructor(e,t,n=!1){this.anim=e;this.g=t;let i=new fs(e,t),s=new Jt,a=new Float32Array(3),o=new Float32Array(3),l=i.J,c=h=>{let u=e.clip(t,h),d=new Float32Array(8),f=new Float32Array(4);return t_(t,e,i,u,s,d,f),{clip:u,speed:u.speed,stride:u.speed*u.duration,land:d,hip:f}};this.walks=$v.map(c);for(let h of this.walks)h.stride*=1.1;if(this.runs=r0.map(c),n){let[h,u,d,f]=this.runs;this.runs=[h,u,{...d,speed:f.speed}]}Ct(e,e.clip(t,"idle"),0,s),i.solve(s);for(let h=0;h<2;h++){let u=e.bone(h?"R Foot":"L Foot");a[0]=0,a[1]=-l[u*3+1],a[2]=-.05,lt(i.D,u*4,a,o),this.stand[h*2]=i.P[u*3]+o[0],this.stand[h*2+1]=i.P[u*3+2]+o[2]}}phase=ta;rate=0;w=0;stride=1;down=.6;rest=-1;on=!1;running=!1;land=new Float32Array(8);hip=new Float32Array(4);stand=new Float32Array(4);pull=1;planted=1;walks;runs;carry=new wu;k=0;m=0;tmp=new Jt;last=new Jt;before=new Jt;c0=new Jt;c1=new Jt;h=0;seen=0;fresh=!1;ease=1;join(e,t,n){this.phase=e-Math.floor(e),this.running=t,this.on=n,this.w=n?1:0,this.rate=0,this.rest=this.due=-1,this.ease=1,this.fresh=!1,this.seen=0,this.carry.end()}pick(e){let t=this.running?this.runs:this.walks,n=t.length-1,i=0;for(;i<n-1&&e>t[i+1].speed;)i++;let s=t[i],a=t[i+1],o=ps((e-s.speed)/(a.speed-s.speed),0,1),l=e<s.speed?s.speed:e>a.speed?a.speed:e;this.k=i,this.m=o,this.stride=(s.stride+(a.stride-s.stride)*o)*(e<l?Math.pow(Math.max(e,.03)/l,this.running?.7:.55):Math.pow(e/l,.4)),this.down=(s.clip.down??.6)*(1-o)+(a.clip.down??.6)*o;for(let c=0;c<8;c++)this.land[c]=s.land[c]+(a.land[c]-s.land[c])*o;for(let c=0;c<4;c++)this.hip[c]=s.hip[c]+(a.hip[c]-s.hip[c])*o}show(e,t){return a0(this.anim,this.g,e,this.running,this.shown(e,t))}shown(e,t){let n=this.running?this.runs:this.walks,i=n[this.k],s=n[this.k+1],a=this.m;return e-=Math.floor(e),a>.985?Ct(this.anim,s.clip,e,t):(Ct(this.anim,i.clip,e,t),a<.015?t:hn(t,Ct(this.anim,s.clip,e,this.tmp),a))}advance(e,t,n,i,s,a,o,l=0,c=0,h=1){let u=t,d=u>.12&&n>.05;if(e<=0)return 0;if(d&&!this.on&&(this.on=!0,this.running=!1,this.fresh=!1,this.w<.25&&(this.phase=o?ta+.5:ta)),!this.on)return this.w===0&&(this.seen=0),this.w=Math.max(0,this.w-e/.16),this.rate=0,this.rest=-1,0;n>.05&&(this.ease=h);let f=n>.05?Math.min(u/h,Math.max(u,n/h)):u/this.ease,x=f>(this.running?s0:e_);x!==this.running&&(this.running=x,this.fresh=!0),this.pick(u);let g=c>0?c:this.stride*s,m;if(n>.05)this.rest=-1,m=u>.05?Math.min((c>0&&!x?1.7:2)*e,u*e/g+l*e*(1-na(.7,1.6,u))/2.8):0,u<.05&&(this.on=!1);else{if(this.rest<0){let _=2*i/Math.max(u,.4)+.16,E=ps(u/g,1,1.75),I=((ta-this.phase)%.5+.5)%.5;for(;I<.15||Math.abs(I+.5-_*E)<Math.abs(I-_*E);)I+=.5;this.rest=I,this.pull=Math.min(I/_,1.9),this.planted=c>0?Math.min(.53,this.down):this.down}this.down=Math.min(this.down,this.planted),m=Math.min(this.rest,this.pull*e),this.rest-=m,this.rest<=1e-4&&(this.on=!1,this.rest=-1)}Number.isFinite(m)||(m=0),Number.isFinite(this.phase)||(this.phase=ta),a&&(m=-m);let p=this.phase,y=p+m,v=this.down,M=a?(Math.floor(p-v)>Math.floor(y-v)?1:0)|(Math.floor(p+.5-v)>Math.floor(y+.5-v)?2:0):(Math.floor(y)>Math.floor(p)?1:0)|(Math.floor(y+.5)>Math.floor(p+.5)?2:0);y-=Math.floor(y),this.phase=y,this.rate=m/e;let T=this.on?this.rest>=0?na(0,.2,this.rest):ps(u<.8?Math.pow(u/.8,.55):1,0,1):0;return this.w+=ps(T-this.w,-e/.12,e/.24),M}pose(e,t){let n=this.rate*t;return this.show(this.phase,e),this.fresh&&this.seen>1&&this.carry.begin(this.before,this.last,this.show(this.phase-n*(1+this.h/t),this.c0),this.show(this.phase-n,this.c1),this.h),this.fresh=!1,this.carry.apply(e,t),t>0&&(this.before.copy(this.last),this.last.copy(e),this.h=t,this.seen++),e}due=-1;leap(){this.on||(this.phase=ta),this.due=Math.ceil((this.phase+.1)*2)/2,this.running||(this.running=!0,this.fresh=!0),this.on=!0,this.rest=-1}fly(e,t,n){if(this.due<0||e<=0)return;this.pick(ps(t,3.4,5.4));let i=.16,s=1.35,a=this.due-i*(1-Math.exp(-s*n/i))-.2*Math.min(n,.6),o=a-this.phase,l=o>0?Math.min(o*(1-Math.exp(-16*e)),2.6*e):Math.max(o*(1-Math.exp(-8*e)),-.5*e);this.phase+=l,this.rate=l/e,this.w=Math.min(1,this.w+e/.12)}touch(e,t){if(this.due<0)return;let n=this.front*4+1,i=this.land[n]*t+.04*(1-t);this.phase=this.due-Math.floor(this.due),this.due=-1,this.fresh=!0,this.running=e>s0,this.pick(e),this.phase+=ps((this.land[n]-i)/Math.max(.6,this.stride),0,.5*this.down),this.phase-=Math.floor(this.phase)}get front(){return this.due<0?0:Math.round(this.due*2)&1}since(e){let t=this.phase+e*.5;return t-Math.floor(t)}};var sa=(r,e,t)=>r<e?e:r>t?t:r,tr=(r,e,t)=>{let n=sa((t-r)/(e-r),0,1);return n*n*(3-2*n)},kn=["left","right"],On=0,ro=1,Au=2,Cl=3,nr=11,ia=23,n_=.1,i_=.062,s_=3.45,ao=.5,Il=class{stage="rest";run=0;x=new Float32Array(ia);v=new Float32Array(ia);was=new Float32Array(ia);now=new Float32Array(ia);t=0;arms=0;legs=0;deep=8;vy=0;push={x:0,v:0,on:!1};jumped=!1;heel=0;lift=0;liftV=0;stop(){this.stage="rest",this.arms=this.legs=this.lift=this.liftV=0,this.x.fill(0),this.v.fill(0)}advance(e,t,n,i,s){if(e<=0)return null;let{x:a,v:o}=this,l=null;if(this.stage==="rest"&&!t&&n.load<=0)return null;if(this.t+=e,!t&&n.load>0&&this.stage!=="load")this.begin(i,s),this.stage="load",this.t=0,this.push.on=!1;else if(t&&this.stage!=="air"){this.jumped=n.vy>1,this.stage!=="load"&&this.begin(i,s),this.read(s,this.now);for(let u=nr;u<ia;u++)o[u]=this.stage==="load"?sa((this.now[u]-this.was[u])/e,-11,11):0,a[u]=this.now[u];o[On]=0,this.stage="air",this.t=0,this.legs=1-this.run,l="leap"}else if(!t&&this.stage==="air"){let u=Math.max(0,-this.vy)*(1-.62*this.run);this.deep=Math.max(8.2,u/1.05),o[On]=-u,this.stage="land",this.t=0,l="land"}else this.stage==="load"&&n.load<=0&&(this.stage="land",this.t=0,this.deep=10);t&&(this.vy=n.vy);let c=this.t,h=1-this.run;this.stage==="load"?this.load(e,n,h,s):this.stage==="air"?this.fly(e,n,c):this.land(e,c,i);{let u=t&&n.under>0?Math.min(.36,n.under+.03):0,d=u>this.lift?24:13,f=Math.exp(-d*e),x=this.lift-u,g=(this.liftV+d*x)*e;this.liftV=(this.liftV-d*g)*f,this.lift=u+(x+g)*f}return this.stage==="land"&&this.arms<=0&&this.legs<=0&&Math.abs(a[On])<.002&&Math.abs(o[On])<.02&&Math.abs(a[ro])<.004&&this.lift<.003&&this.stop(),l}begin(e,t){if(this.run=tr(.9,2.4,e),this.arms<=0){this.read(t,this.now);for(let n=Cl;n<ia;n++)this.x[n]=this.now[n],this.v[n]=0}}to(e,t,n,i){let{x:s,v:a}=this,o=s[e]-t,l=Math.exp(-n*i),c=(a[e]+n*o)*i;a[e]=(a[e]-n*c)*l,s[e]=t+(o+c)*l}arm(e,t,n,i,s,a,o){let l=Cl+e*4;this.to(l,t,a,o),this.to(l+1,n,a,o),this.to(l+2,i,a,o),this.to(l+3,s,a,o)}leg(e,t,n,i,s,a){let o=nr+e*6;this.to(o,t,s,a),this.to(o+1,.05,s,a),this.to(o+2,n,s,a),this.to(o+3,.02,s,a),this.to(o+4,i,s,a),this.to(o+5,.13,s,a)}load(e,t,n,i){let{x:s,v:a,push:o}=this,l=Math.max(t.loads,.001),c=sa(1-t.load/l,0,1),h=c>=ao;if(this.was.set(this.now),this.read(i,this.now),this.heel=0,!h)this.to(On,-n_*n,5.4/(l*ao),e);else{o.on||(o.on=!0,o.x=s[On],o.v=a[On]);let u=(c-ao)/(1-ao),d=l*(1-ao),f=u*u,x=f*u,g=s_*n,m=i_*n;this.heel=.62*n*tr(.2,1,u),s[On]=o.x*(2*x-3*f+1)+d*o.v*(x-2*f+u)+m*(3*f-2*x)+d*g*(x-f),a[On]=g*u}this.to(ro,(h?.04:.36)*n,26,e);for(let u=0;u<2;u++)h?this.arm(u,.7,.3,1.5,.1,22,e):this.arm(u,-.7,.22,.5,.1,26,e);this.arms=Math.min(n,this.arms+e/.05)}fly(e,t,n){let i=1-this.run,s=tr(.11,.33,t.left),a=tr(.8,1.25,n+t.left)*tr(.1,.3,t.left),o=this.jumped&&n<.13,l=(c,h)=>c+(h-c)*a;this.to(On,0,13,e),this.to(ro,(o?.02:.15-.07*s)*i+.12*a,11,e),this.to(Au,this.run*tr(.03,.14,n)*tr(.1,.3,t.left),17,e);for(let c=0;c<2;c++){let h=c?.9:1;if(o){this.arm(c,.78*h,.42,1.55,.14,15,e),this.leg(c,.12,.4,.55,15,e);continue}this.arm(c,l((this.jumped?.12+.16*s:.3)*h,.35),l(.4+.16*s*h,1.05*h),l(.78+.3*s*h,.5),l(.22+.14*s,.95),11,e),this.leg(c,.15+(c?.24:.42)*s,.26+(c?.72:.95)*s,.1+.25*s,s<.6?21:14,e)}this.arms=Math.min(i,this.arms+e/.05),this.legs=i}land(e,t,n){let{x:i}=this;this.to(On,0,this.deep,e);let s=Math.max(0,-i[On]),a=t<.14;this.to(ro,Math.min(.66,2.3*s),16,e),this.to(Au,0,17,e);for(let o=0;o<2;o++)this.arm(o,a?-.12:.02+1.1*s,a?.34:.13+.9*s,a?.6:.32+.8*s,.08,a?11:8,e),this.leg(o,.02,.06,0,16,e);t>(n>.6?.06:.3)&&(this.arms=Math.max(0,this.arms-e/.38)),this.legs=Math.max(0,this.legs-e/.17)}read(e,t){let{P:n,D:i}=e.sk;for(let s=0;s<2;s++){let a=s?-1:1;for(let[g,m]of[[e.arm[kn[s]],Cl+s*4],[e.leg[kn[s]],nr+s*6]]){let p=g.a*3,y=g.b*3,v=g.c*3,M=n[y]-n[p],T=n[y+1]-n[p+1],_=n[y+2]-n[p+2],E=Math.atan2(_,-T);t[m]=E,t[m+1]=Math.asin(sa(a*M/Math.hypot(M,T,_),-1,1)),M=n[v]-n[y],T=n[v+1]-n[y+1],_=n[v+2]-n[y+2];let I=Math.atan2(_,-T);t[m+2]=m<nr?c0(I-E):c0(E-I),t[m+3]=Math.asin(sa(a*M/Math.hypot(M,T,_),-1,1))}let o=e.leg[kn[s]].c*4,l=i[o],c=i[o+1],h=i[o+2],u=i[o+3],d=2*(l*h+c*u),f=2*(c*h-l*u),x=1-2*(l*l+c*c);t[nr+s*6+4]=Math.asin(sa(-f,-1,1)),t[nr+s*6+5]=Math.atan2(a*d,x)}}pose(e,t,n,i){if(this.stage==="rest")return;let{x:s}=this,{sk:a}=t,o=s[On],l=s[ro],c=s[Au];if(e.root[1]+=o,e.root[2]-=.55*Math.max(0,-o),this.heel>.002&&this.stage==="load"){let{heel:d}=this;for(let f=0;f<2;f++)Ge(e,t.leg[kn[f]].c,d,0),Ge(e,n.toes[f],-d,0)}if(Math.abs(l)>.001){Ge(e,0,l*.45,0);for(let d of kn)Ge(e,t.leg[d].a,-l*.45,0);for(let d of n.spine)Ge(e,d,l*.55/n.spine.length,0);Ge(e,n.neck,-l*.35,0),Ge(e,n.head,-l*.3,0)}if(c>.002){let d=t.leg[kn[i]],f=t.leg[kn[1-i]];Ge(e,d.a,-.32*c,0),Ge(e,d.b,.24*c,0),Ge(e,f.a,.08*c,0);for(let x of n.spine)Ge(e,x,-.03*c,0);Ge(e,t.arm.left.a,0,0,.3*c),Ge(e,t.arm.right.a,0,0,-.3*c)}a.solve(e);let{P:h,J:u}=a;if(this.legs>.002)for(let d=0;d<2;d++){let f=t.leg[kn[d]],x=nr+d*6,g=d?-1:1,m=f.a*3,p=this.legs;Pl(s[x],s[x+1],g,Ei),Pl(s[x]-s[x+2],s[x+3],g,ms);let y=Rl(u,f.a,f.b),v=Rl(u,f.b,f.c);o0(Ei,.25),t.step(e,kn[d],h[m]+y*Ei[0]+v*ms[0],h[m+1]+y*Ei[1]+v*ms[1],h[m+2]+y*Ei[2]+v*ms[2],p,co,p);let M=s[x+4]/2,T=g*s[x+5]/2;oo[0]=Math.cos(T)*Math.sin(M),oo[1]=Math.sin(T)*Math.cos(M),oo[2]=-Math.sin(T)*Math.sin(M),oo[3]=Math.cos(T)*Math.cos(M),t.orient(e,f.c,oo,p),a.solve(e,f.c,f.last)}if(this.arms>.002)for(let d=0;d<2;d++){let f=t.arm[kn[d]],x=Cl+d*4,g=d?-1:1,m=f.a*3,p=this.arms;Pl(s[x],s[x+1],g,Ei),Pl(s[x]+s[x+2],s[x+3],g,ms);let y=Rl(u,f.a,f.b),v=Rl(u,f.b,f.c);o0(Ei,-.25),t.reach(e,kn[d],h[m]+y*Ei[0]+v*ms[0],h[m+1]+y*Ei[1]+v*ms[1],h[m+2]+y*Ei[2]+v*ms[2],p,co,p)}if(this.lift>.004)for(let d=0;d<2;d++){let f=t.leg[kn[d]],x=f.c*3,g=h[x+1]-u[x+1]-Math.max(0,-this.toe(a.D,f.c))*.16,m=this.lift-g,p=.03*Math.log(1+Math.exp(m/.03));p>.002&&t.step(e,kn[d],h[x],h[x+1]+p,h[x+2]+.35*p,1,r_,.6)}}toe(e,t){let n=t*4;return 2*(e[n+1]*e[n+2]-e[n]*e[n+3])}},Ei=new Float32Array(3),ms=new Float32Array(3),oo=new Float32Array(4),co=new Float32Array(3),r_=[0,.35,1];function o0(r,e){co[0]=r[0],co[1]=r[1]+e*r[2],co[2]=r[2]-e*r[1]}var c0=r=>Math.atan2(Math.sin(r),Math.cos(r)),Rl=(r,e,t)=>Math.hypot(r[e*3]-r[t*3],r[e*3+1]-r[t*3+1],r[e*3+2]-r[t*3+2]);function Pl(r,e,t,n){let i=Math.cos(e);n[0]=t*Math.sin(e),n[1]=-i*Math.cos(r),n[2]=i*Math.sin(r)}var Pt=(r,e,t)=>r<e?e:r>t?t:r,ct=(r,e,t)=>{let n=Pt((t-r)/(e-r),0,1);return n*n*(3-2*n)},lo=(r,e,t,n)=>Float32Array.from({length:38},(i,s)=>s===0?0:s<4?t:s<6?n:s<10?0:s<20?s===10?r*.8:r:s<30?s===20?e*.8:e:0),a_=new Float32Array(38).fill(1),o_={right:[lo(.35,1,.7,.4),lo(0,1,.25,0)],both:[lo(1,1,.9,.6),lo(1,1,.3,.2)],body:[a_,lo(1,1,.45,.4)]},l0={wave:["wave","right",2.6,.25,1],nod:["nod","both",0,0,1],shrug:["shrug","both",0,.1,1],laugh:["laugh","both",3.2,.2,1],clap:["clap","both",3.4,.1,1],cheer:["cheer","body",3.4,.2,1]},Ll=[[.22,-.2,-.2,.27,1.3],[.44,-.46,-.08,.02,2.4],[.6,-.18,-.05,.4,1.45],[.72,.1,.02,.66,.4],[.8,.28,.05,.66,-.15],[.96,.58,.08,.4,-.95],[1.16,.5,-.24,.2,-.8],[1.5,.34,-.48,.08,-.3]],c_=[[0,0],[.26,.9],[.45,1.35],[.6,.78],[.75,.1],[.95,-.38],[1.16,-.28],[1.5,0]],l_=.75,h0=.44;function ho(r,e,t){let n=r.length;if(e<=r[0][0])return r[0][t];if(e>=r[n-1][0])return r[n-1][t];let i=0;for(;r[i+1][0]<e;)i++;let s=r[Math.max(0,i-1)],a=r[i],o=r[i+1],l=r[Math.min(n-1,i+2)],c=o[0]-a[0],h=(e-a[0])/c,u=(o[t]-s[t])/(o[0]-s[0])*c,d=(l[t]-a[t])/(l[0]-a[0])*c,f=h*h,x=f*h;return(2*x-3*f+1)*a[t]+(x-2*f+h)*u+(3*f-2*x)*o[t]+(x-f)*d}var Ke=new Float32Array(3),ra=new Float32Array(3),We=new Float32Array(3),gt=new Float32Array(3),Ft=new Float32Array(3),Qe=new Float32Array(3),Nl=class{constructor(e,t){this.anim=e;this.g=t}act=null;old=null;tmp=new Jt;busy={left:!1,right:!1};disc=!1;grip=0;head=new Float32Array(3);smile=0;brow=0;open=0;hips=new Jt;shift=new Float32Array(3);feet=new Float32Array(6);heel=new Float32Array(2);bent=0;help=0;plan=null;wanted=!1;much=0;sunk=0;get name(){return this.act?.m??null}get target(){let e=this.act;return e?.at&&(e.m==="point"?e.t<.9:e.m!=="catch"||e.t<e.meet+.12)?e.at:this.wanted?this.plan?.gaze??null:null}use(e){e&&(this.plan=e),this.wanted=!!e}get works(){return this.wanted}get phone(){let e=this.act;return!!e&&e.m==="selfie"&&e.t>.12&&e.t<e.end-.12}start(e,t,n={},i=!1){this.drop();let s=l0[e],a=s?this.anim.clip(this.g,s[0]):null,o=e==="throw"?l_:e==="catch"?Math.max(.05,n.in??.6):0,l=a?Math.min(a.duration-s[3],s[2]||1e9)/s[4]:e==="point"?1.9:e==="throw"?1.5:e==="catch"?o+1.2:e==="selfie"?3.4:e==="shake"?1.5:e==="come"?1.9:1,c=e==="point"?this.busy.right?"left":this.busy.left?"right":i?"left":"right":"right";return new Promise(h=>{this.act={m:e,t:0,end:l,at:t??null,meet:o,moment:n.moment,ok:h,side:c,w:1,clip:a,mask:null,rate:s?.[4]??1,from:s?.[3]??0,hold:e==="throw"?n.hold:void 0,still:0}})}drop(){let e=this.act;e&&(this.act=null,e.moment=void 0,this.old=e,e.ok())}advance(e,t=!1){let n=this.act;this.old&&(this.old.w-=e/.25)<=0&&(this.old=null),this.old&&(this.old.t+=e*.5);let i=n?d_[n.m]:u_,s=1-Math.exp(-7*e),a=i[0],o=i[1],l=i[2];if(n&&(n.t>n.end-.4||n.t<.05)&&(a=o=l=0),this.plan){this.much=Pt(this.much+(this.wanted?e:-e)/.25,0,1);let c=this.wanted&&this.plan.face;c&&(a=Math.max(a,c[0]),o=c[1]<0?Math.min(o,c[1]):Math.max(o,c[1]),l=Math.max(l,c[2])),!this.much&&!this.wanted&&(this.plan=null)}if(this.smile+=(a-this.smile)*s,this.brow+=(o-this.brow)*s,this.open+=(l-this.open)*s,this.grip+=((this.disc?1:0)-this.grip)*(1-Math.exp(-(this.disc?12:22)*e)),this.head.fill(0),!!n){if(n.t+=e,n.hold&&n.t>=h0&&(n.hold()?(n.t=h0,n.still+=e):n.hold=void 0),n.m==="point"&&t&&n.t>n.end-.45&&(n.t=n.end-.45),n.m==="shake"){let c=ct(0,.2,n.t)*(1-ct(1,1.5,n.t));this.head[0]=Math.sin(n.t*10.5)*.3*c,this.head[1]=.06*c}else n.m==="selfie"?this.head[2]=.13*sr(n,.6,.5):n.m==="laugh"&&(this.head[1]=-.05);if(n.moment&&n.t>=n.meet){let c=n.moment;n.moment=void 0,n.m==="throw"&&(this.disc=!1),n.m==="catch"&&(this.disc=!0),c()}else n.m==="throw"&&n.t>=n.meet?this.disc=!1:n.m==="throw"&&n.t<n.meet?this.disc=!0:n.m==="catch"&&n.t>=n.meet&&(this.disc=!0);n.t>=n.end&&(this.act=null,n.ok())}}get idle(){return!this.act&&!this.old&&this.grip<.02&&!this.plan}body(e,t,n){let i=this.hips.q;i[0]=i[1]=i[2]=0,i[3]=1,this.shift.fill(0),this.feet.fill(0),this.heel.fill(0),this.bent=this.help=0,this.old&&this.torso(this.old,e,t,n),this.act&&this.torso(this.act,e,t,n),this.plan&&this.bow(this.plan,e,t)}bow(e,t,n){let i=ct(0,1,this.much)*(e.w??1),s=1-n,a=(e.lean??0)*i,o=(e.twist??0)*i,l=-(e.side??0)*i,c=1-.35*s;for(let g=1;g<4;g++)Ge(t,g,a*c/3,o*c/3,l/3);s>0&&(a||o)&&this.hip(t,a*.35*s,o*.35*s);let h=e.head,u=e.shift,d=e.feet;if(h&&(this.head[0]+=h[1]*i,this.head[1]+=h[0]*i,this.head[2]+=h[2]*i),u){for(let g=0;g<3;g++)this.shift[g]+=u[g]*i*(g===1?1:s);this.bent=Math.max(this.bent,Pt(-u[1]/.3,0,1)*i)}d&&(this.feet[0]+=d[0]*i*s,this.feet[2]+=d[1]*i*s,this.feet[3]+=d[2]*i*s,this.feet[5]+=d[3]*i*s);let f=e.step,x=e.heel;f&&(this.feet[1]+=f[0]*i*s,this.feet[4]+=f[1]*i*s),x&&(this.heel[0]+=x[0]*i*s,this.heel[1]+=x[1]*i*s)}hip(e,t,n){Ge(e,0,t,n,0),Ge(this.hips,0,t,n,0)}torso(e,t,n,i){if(e.clip){let o=sr(e,.32,.45)*e.w,l=o_[l0[e.m][1]];Ct(this.anim,e.clip,e.from+e.t*e.rate,this.tmp,!0);let c=h=>{if(!this.busy.left&&!this.busy.right)return h;let u=Float32Array.from(h);for(let d=10;d<30;d++)(d<20?this.busy.left:this.busy.right)&&(u[d]=0);return u};e.mask??=c(l[0]),n<.99&&hn(t,this.tmp,o*(1-n),e.mask),n>.01&&hn(t,this.tmp,o*n,c(l[1]));return}let s=this.facing(e,i),a=1-n;if(e.m==="throw"){let o=ho(c_,e.t,1)*e.w,l=o*.9+Pt(s,-1.1,1.1)*.75*ct(0,.35,e.t)*(1-ct(1.05,1.5,e.t))*e.w,c=l*.38*a,h=(l-c)/3,u=.1*ct(.1,.4,e.t)*(1-ct(1.1,1.5,e.t))*e.w;Ge(t,1,u/3,h,0),Ge(t,2,u/3,h,0),Ge(t,3,u/3+Math.sin(e.still*1.9)*.012,h,0),this.hip(t,0,c);let d=(ct(.05,.45,e.t)*-.05+ct(.45,.8,e.t)*.13-ct(.95,1.5,e.t)*.08)*a*e.w;this.shift[0]+=Math.sin(s)*d,this.shift[2]+=Math.cos(s)*d,this.shift[1]-=.035*ct(.05,.4,e.t)*(1-ct(.9,1.4,e.t))*a*e.w;let f=ct(.46,.68,e.t),x=ct(1.05,1.5,e.t),g=.24*f*(1-x)*a*e.w;this.feet[3]+=Math.sin(s)*g,this.feet[5]+=Math.cos(s)*g,this.feet[4]+=(Math.sin(Math.PI*f)+Math.sin(Math.PI*x))*.055*a*e.w,this.shift[0]+=Math.sin(s)*g*.35,this.shift[2]+=Math.cos(s)*g*.35}else if(e.m==="point"){let o=sr(e,.4,.45)*e.w,l=Pt(s*.35,-.5,.5)*o;Ge(t,1,0,l/3,0),Ge(t,2,0,l/3,0),Ge(t,3,0,l/3,0)}else if(e.m==="catch"&&e.at){i(e.at,Ke);let o=Pt((1-Ke[1])/.6,0,1),l=Pt((.5-Ke[1])/.38,0,1),c=Pt((Ke[1]-1.5)/.5,0,1),h=ct(Math.max(0,e.meet-.4-.15*l),e.meet,e.t),u=ct(e.meet+.12,e.meet+.7+.2*l,e.t),d=h*(1-u)*e.w,f=d*a,x=Pt(s*.55,-.6,.6)*d,g=(o*.65+l*.3-c*.12+.05)*d,m=Pt(-Ke[0]*.35,-.25,.25)*d*(1-.6*l);for(let I=1;I<4;I++)Ge(t,I,g/3,x/3,m/3);f>0&&this.hip(t,(.1*o+.24*l)*f,Pt(s*.3,-.4,.4)*f),this.bent=Math.max(this.bent,o*f),this.help=f*(1-c);let p=Math.hypot(Ke[0],Ke[2])||1,y=Pt(p-.68-.1*l,0,.55),v=Ke[0]/p,M=Ke[2]/p,T=l>.3||Ke[0]>.12?0:3,_=(Math.sin(Math.PI*h)+Math.sin(Math.PI*u))*e.w*a;this.feet[T]+=v*y*.95*f,this.feet[T+2]+=M*y*.95*f,this.feet[T+1]+=Math.min(.07,y*.3)*_,this.shift[0]+=(Pt(Ke[0]*.25,-.12,.12)*(1-l)+v*y*.55)*f,this.shift[2]+=(.05-.12*l+M*y*.55)*f,this.shift[1]-=(o*.28+l*.17+y*.12)*f,this.feet[5]-=.18*l*f,this.feet[4]+=.03*l*_,this.heel[1]+=.85*l*f;let E=Pt(Ke[2]-(Math.abs(Ke[0]-.1)<.24?.36:.16),0,.26)*l;this.feet[2]+=E*f,this.feet[1]+=.25*E*_}else if(e.m==="selfie"){let o=sr(e,.6,.5)*e.w;Ge(t,1,-.04*o,.06*o,.03*o),Ge(t,2,-.04*o,.06*o,.03*o)}}facing(e,t){return e.at?(t(e.at,Ke),Math.atan2(Ke[0],Ke[2])):0}arms(e,t,n){let i=this.hips.q,s=this.shift,a=this.feet;Math.abs(i[0])+Math.abs(i[1])+Math.abs(i[2])+Math.abs(s[0])+Math.abs(s[1])+Math.abs(s[2])+Math.abs(a[0])+Math.abs(a[1])+Math.abs(a[2])+Math.abs(a[3])+Math.abs(a[4])+Math.abs(a[5])>.001&&this.stand(e,t,n);for(let c of[this.old,this.act])c&&!c.clip&&this.hands(c,e,t,n);this.grip>.02&&t.grip(e,"right",.55,.55,.72,this.grip);let o=this.plan,l=o?ct(0,1,this.much)*(o.w??1):0;for(let c of uo){let h=o?.[c];h&&l>0&&!this.busy[c]&&this.hold(h,c,e,t,n,l*(h.w??1)),t.sk.solve(e,t.arm[c].c,t.arm[c].last)}}hold(e,t,n,i,s,a){if(a<=0)return;let{P:o}=i.sk,l=e.from==="chest"?9:15,c=e.from==="chest"||e.from==="head",h=e.elbow,u=e.thumb;if(e.from==="world"){xs.x=xs.y=xs.z=0,s(xs,ra);let f=(x,g,m)=>{if(xs.x=x[0],xs.y=x[1],xs.z=x[2],s(xs,g),!m)for(let p=0;p<3;p++)g[p]-=ra[p]};f(e.at,Qe,!0),f(e.fingers,We,!1),f(e.palm,gt,!1),h&&f(h,Ft,!1),u&&f(u,Ke,!0),Qe[1]+=this.sunk,u&&(Ke[1]+=this.sunk)}else for(let f=0;f<3;f++){let x=c?o[l+f]:0;Qe[f]=x+e.at[f],We[f]=e.fingers[f],gt[f]=e.palm[f],h&&(Ft[f]=h[f]),u&&(Ke[f]=x+u[f])}let d=e.curl;i.place(n,t,Qe,We,gt,a,h?Ft:null,.85*a),d&&i.grip(n,t,d[0],d[1],d[2],a),u&&i.press(n,t,Ke,a)}stand(e,t,n){let i=t.sk,{P:s,D:a,J:o}=i,l=this.hips.q;ir[0]=-l[0],ir[1]=-l[1],ir[2]=-l[2],ir[3]=l[3];for(let c=0;c<2;c++){let h=t.leg[uo[c]],u=h.c*3;Rt[0]=s[u]-s[0],Rt[1]=s[u+1]-s[1],Rt[2]=s[u+2]-s[2],lt(ir,0,Rt,Rt);for(let d=0;d<3;d++)Fl[c*3+d]=s[d]+Rt[d];Ot(ir,0,a,h.c*4,Tu,c*4),Ot(ir,0,a,h.last*4,u0,c*4)}for(let c=0;c<3;c++)e.root[c]+=this.shift[c];if(i.solve(e),this.help>.01&&this.act?.at){n(this.act.at,Ke);let c=t.arm.right.a*3;Rt[0]=Ke[0]-.09-s[c],Rt[1]=Ke[1]-s[c+1],Rt[2]=Ke[2]-s[c+2];let h=(t.armLength+.09)*.94,u=Math.hypot(Rt[0],Rt[2])||1,d=Pt(u-.72*h,0,.24),f=Pt(-Rt[1]-Math.sqrt(h*h-Math.min(.98*h,u-d)**2),0,.36);Math.hypot(u,Rt[1])>h&&(e.root[0]+=Rt[0]/u*d*this.help,e.root[2]+=Rt[2]/u*d*this.help,e.root[1]-=f*this.help,i.solve(e))}for(let c=0;c<2;c++){let h=t.leg[uo[c]],u=h.c*3,d=h.last*3,f=this.heel[c],x=c*4,g=0,m=0;if(Eu.set(Tu.subarray(x,x+4)),f>.01){Rt[0]=o[u]-o[d],Rt[1]=o[u+1]-o[d+1],Rt[2]=o[u+2]-o[d+2];let y=Math.sin(f),v=Math.cos(f);g=Rt[1]*v-Rt[2]*y-Rt[1],m=Rt[1]*y+Rt[2]*v-Rt[2],Cu[0]=Math.sin(f/2),Cu[3]=Math.cos(f/2),Ot(Cu,0,Tu,x,Eu,0)}let p=c===0?1:-1;Dl[0]=p*.45,Dl[1]=0,Dl[2]=1,t.step(e,uo[c],Fl[c*3]+this.feet[c*3],Fl[c*3+1]+this.feet[c*3+1]+g,Fl[c*3+2]+this.feet[c*3+2]+m,1,Dl,.7*this.bent),t.orient(e,h.c,Eu),i.solve(e,h.c,h.last),f>.01&&(t.orient(e,h.last,u0.subarray(x,x+4)),i.solve(e,h.last,h.last))}}hands(e,t,n,i){let{P:s}=n.sk,a=n.armLength+.09,o=n.arm[e.side].a*3,l=e.side==="left"?1:-1,c=e.t;if(e.m==="point"&&e.at){let h=sr(e,.42,.45)*e.w;i(e.at,Ke);for(let g=0;g<3;g++)We[g]=Ke[g]-s[o+g];let u=Math.atan2(We[0],We[2]),d=Math.atan2(We[1],Math.hypot(We[0],We[2]));u=Pt(u*l,-.6,1.75)*l+Math.sin(c*2.1)*.012,d=Pt(d,-.9,1.15)+Math.sin(c*2.9)*.01;let f=Math.cos(d),x=a*(.8+.17*ct(.15,.42,c)-.03*ct(.45,.8,c))*Math.min(1,Math.max(.5,Math.hypot(We[0],We[1],We[2])/a));We[0]=Math.sin(u)*f,We[1]=Math.sin(d),We[2]=Math.cos(u)*f;for(let g=0;g<3;g++)Qe[g]=s[o+g]+We[g]*x;gt[0]=-l*.55*Math.cos(u),gt[1]=-.85,gt[2]=l*.55*Math.sin(u),Ft[0]=l*.5,Ft[1]=-1,Ft[2]=-.2,n.place(t,e.side,Qe,We,gt,h,Ft,.7*h),n.grip(t,e.side,.6,.04,.95,h)}else if(e.m==="throw"){let h=ct(0,.3,c)*(1-ct(1.05,1.5,c))*e.w,u=Pt(this.facing(e,i),-1.1,1.1),d=Math.sin(u),f=Math.cos(u),x=a/.64,g=ho(Ll,c,1)*x,m=ho(Ll,c,2)*x,p=ho(Ll,c,3)*x,y=u+ho(Ll,c,4),v=9;i(e.at??h_,Ke);let M=Pt((e.at?Ke[1]-1.3:0)/12,-.05,.25);Qe[0]=s[v]+d*p-f*g,Qe[1]=s[v+1]+.12+m+M*p,Qe[2]=s[v+2]+f*p+d*g,We[0]=Math.sin(y),We[1]=-.12,We[2]=Math.cos(y),gt[0]=Math.cos(y),gt[1]=.12,gt[2]=-Math.sin(y);let T=ct(.7,1,c);if(Ft[0]=d*(1-T)-T*.3,Ft[1]=-.25-T*.7,Ft[2]=f*(1-T)-T*.3,n.place(t,"right",Qe,We,gt,h,Ft,.75*h),!this.busy.left){let _=.5*h*(1-ct(.9,1.4,c)),E=n.arm.left.c*3;n.reach(t,"left",s[E]+.1*(1-T),s[E+1]+.14,s[E+2]-.05+T*.05,_,null)}}else if(e.m==="catch"){let h=ct(0,Math.min(.35,e.meet*.6),c),u=ct(e.meet,e.meet+.18,c),d=ct(e.meet+.1,e.meet+.6,c),f=ct(e.meet+.65,e.end,c),x=s[10];e.at?i(e.at,Ke):(Ke[0]=0,Ke[1]=x,Ke[2]=.5);let g=ct(Math.max(0,e.meet-.38),e.meet,c),m=Math.max(ct(.36,.56,Math.abs(Ke[0]-s[9])),ct(.32,.56,Ke[1]-x),1-ct(.55,.8,Ke[1])),p=Ke[0]-s[9],y=Ke[1]-x-.08,v=Ke[2]-s[11],M=Math.hypot(p,y,v),T=a*1.02;M>T&&(p*=T/M,y*=T/M,v*=T/M),v<.12&&(v=.12);let _=s[9]+p*g*(1-.25*u),E=x+.08+(-.12*(1-g)+y*g)*(1-.15*u),I=s[11]+.36*(1-g)+v*g*(1-.3*u),A=Pt((E-1.2)*.9,-.7,.9),S=.2-.065*ct(e.meet-.12,e.meet,c),P=Pt(Math.atan2(Ke[0]-s[n.arm.right.a*3],Math.max(.1,Ke[2]-s[n.arm.right.a*3+2]))*.8,-1,1.2),F=Math.sin(P),U=Math.cos(P),q=Pt((Ke[1]-1.15)*.8,-.62,.55);for(let X of uo){if(this.busy[X])continue;let W=X==="right",V=W?-1:1,B=W?0:ct(e.meet+.18,e.meet+.6,c),Z=h*(1-(W?f:B))*e.w*(W?1:1-.65*m),D=W?d:0,b=m*g;Qe[0]=_+V*S,Qe[1]=E,Qe[2]=I,We[0]=-V*.25,We[1]=A,We[2]=.8,gt[0]=-V,gt[1]=0,gt[2]=0,W?(Qe[0]+=(Ke[0]-U*.115-F*.03-Qe[0])*b,Qe[1]+=(Ke[1]-Qe[1])*b,Qe[2]+=(Ke[2]+F*.115-U*.03-Qe[2])*b,We[0]+=(F-We[0])*b,We[1]+=(q-We[1])*b,We[2]+=(U-We[2])*b,gt[0]+=(U-gt[0])*b,gt[2]+=(-F-gt[2])*b,Qe[0]+=(s[0]-.3-Qe[0])*D,Qe[1]+=(s[1]+.1-Qe[1])*D,Qe[2]+=(s[2]+.2-Qe[2])*D,We[0]+=(.25-We[0])*D,We[1]+=(-.55-We[1])*D,We[2]+=(.8-We[2])*D,gt[0]+=(1-gt[0])*D,gt[2]-=gt[2]*D):b>0&&(Qe[0]+=(s[9]+.42-Qe[0])*b,Qe[1]+=(s[1]+.12-Qe[1])*b,Qe[2]+=(s[2]+.14-Qe[2])*b,We[0]+=(.35-We[0])*b,We[1]+=(-.6-We[1])*b),Ft[0]=V*.7,Ft[1]=-1,Ft[2]=-.1,n.place(t,X,Qe,We,gt,Z,Ft,.6*Z),n.grip(t,X,.35,.25,.3,Z*(1-g)),(W||m<.5)&&n.grip(t,X,.55,.55,.7,Z*u)}}else if(e.m==="selfie"){let h=sr(e,.55,.5)*e.w,u=15,d=Math.sin(c*1.7)*.006;Qe[0]=s[u]-.17,Qe[1]=s[u+1]+.16+d,Qe[2]=s[u+2]+a*.86,ra[0]=s[u],ra[1]=s[u+1]+.08,ra[2]=s[u+2]+.08;for(let f=0;f<3;f++)gt[f]=ra[f]-Qe[f];We[0]=.35,We[1]=.94,We[2]=.12,Ft[0]=-.55,Ft[1]=-1,Ft[2]=0,n.place(t,"right",Qe,We,gt,h,Ft,.8*h),n.grip(t,"right",.55,.45,.5,h)}else if(e.m==="come"){let h=sr(e,.4,.45)*e.w,u=.5-.5*Math.cos(Pt((c-.3)/.62,0,2)*Math.PI*2);Qe[0]=s[o]+l*(.16-.1*u),Qe[1]=s[o+1]-.26+.17*u,Qe[2]=s[o+2]+a*(.72-.34*u),We[0]=-l*.25,We[1]=.1+1.1*u,We[2]=1-.75*u,gt[0]=-l*.25,gt[1]=1-.55*u,gt[2]=-.2-.9*u,Ft[0]=l*.35,Ft[1]=-1,Ft[2]=-.15,n.place(t,e.side,Qe,We,gt,h,Ft,.7*h),n.grip(t,e.side,.15,.15+.3*u,.2+.35*u,h)}}},uo=["left","right"],ir=new Float32Array(4),Rt=new Float32Array(3),Fl=new Float32Array(6),Tu=new Float32Array(8),u0=new Float32Array(8),Eu=new Float32Array(4),Cu=new Float32Array(4),Dl=new Float32Array(3),sr=(r,e,t)=>ct(0,e,r.t)*(1-ct(r.end-t,r.end,r.t)),h_={x:0,y:0,z:0},xs={x:0,y:0,z:0},u_=[0,0,0],d_={wave:[.8,.4,.15],point:[.15,.2,0],nod:[.35,.15,0],shake:[0,-.25,0],shrug:[.1,.8,0],laugh:[1,.2,.55],clap:[.8,.2,.1],cheer:[1,.5,.75],throw:[.25,.1,0],catch:[.35,.4,.1],selfie:[.95,.35,.08],come:[.6,.4,0]};var Ru=(r,e,t)=>r<e?e:r>t?t:r,rr=(r,e,t)=>r+(e-r)*t,Ul=r=>r*r*(3-2*r),Pu=["left","right"],Bn=new Float32Array(3),oi=new Float32Array(3),fo=new Float32Array(3),Yn=new Float32Array(3),ci=new Float32Array(3),d0=new Float32Array(3),gs=new Float32Array(3),f0=new Float32Array(4),Ki=new Float32Array(3),aa=new Float32Array(3),ar=new Float32Array(3),f_=4,p0=5;function m0(r,e,t){let n=t(r);if(n<=0)return r;let i=r,s=r,a=5,o=(e-r)/a;for(let l=1;l<=a;l++){let c=r+o*l,h=t(c);if(h<=0){let u=c;for(let d=0;d<6;d++){let f=(i+u)/2;t(f)>0?i=f:u=f}return t(u),u}h<n&&(n=h,s=c),i=c}return t(s),s}var kl=class{constructor(e){this.l=e}stop=1;L=.5;key=0;rock=0;turnIn=0;look=0;tilt=0;walk=0;sway=0;aside=0;sink=0;dt=0;begin(e){this.stop=e<.4?1:0,this.key=0,this.turnIn=this.look=this.tilt=this.aside=this.sink=0}advance(e,t,n,i=1){this.dt=e;let s=n.feet;this.walk=s?Ul(Math.min(s[0].on,s[1].on)):0,this.sway=s?.035*(s[1].air-s[0].air):0,this.aside+=(.11*Ru(n.steer,-.65,.65)-this.aside)*(1-Math.exp(-16*e)),this.stop+=((t<.4?1:0)-this.stop)*(1-Math.exp(-(t<.4?7:10)*e));let a=Ru(n.steer+n.lean,-.8,.8);this.turnIn+=(a-this.turnIn)*(1-Math.exp(-7*e)),this.look+=(a*i-this.look)*(1-Math.exp(-11*e)),this.tilt=n.lean,this.rock+=((n.coasting?0:Ru(t/5,.25,1.2))-this.rock)*(1-Math.exp(-3*e))}trunk(e,t,n,i,s,a){let o=.1+.34*i,l=.092,c=this.stop;e.root[0]=t.seat.x/n+rr(.07*c,this.sway+this.aside,this.walk)+a*.012,e.root[1]=t.seat.y/n+l-.07*c,e.root[2]=t.seat.z/n+.035+.17*c;for(let f=0;f<24;f++)e.q[f]=f%4===3?1:0;Ge(e,0,o,-this.turnIn*.05,s*.03);let h=(i-o)/3,u=-this.turnIn*.1,d=-s*.012-this.tilt*.17-this.turnIn*.043;Ge(e,1,h,u,d),Ge(e,2,h*1.1,u,d),Ge(e,3,h*.9,u,d)}ankle(e,t,n,i,s,a,o,l){let c=this.l.sk.J,h=Math.sin(a),u=Math.cos(a),d=c[l+1],f=c[o+1]-d,x=c[o+2]-c[l+2],g=h*d+h*f+u*x;e[0]=t+g*Math.sin(s),e[1]=n+u*d+u*f-h*x,e[2]=i+g*Math.cos(s)}pose(e,t,n,i,s=1){let a=this.l,o=a.sk,{P:l,J:c}=o,h=n.crank,u=Math.sin(h)*this.rock,d=this.stop,f=t.rest??t.bars,x=(f[0].z+f[1].z)/2/s,g=(f[0].y+f[1].y)/2/s,m=Math.round(g*90)*1e4+Math.round(t.seat.y/s*90)*100+Math.round(t.seat.z/s*50);if(m!==this.key){this.key=m;let M=this.stop,T=this.turnIn,_=this.tilt;this.stop=this.turnIn=this.tilt=0;let E=.12,I=1.05,A=a.armLength*.93,S=Math.abs(f[0].x-f[1].x)/2/s;for(let P=0;P<9;P++){let F=(E+I)/2;this.trunk(e,t,s,F,0,0),o.solve(e,0,11);let U=a.arm.left.a*3;Math.hypot(l[U]-S,l[U+1]-g,l[U+2]-x)>A?E=F:I=F}this.L=(E+I)/2,this.stop=M,this.turnIn=T,this.tilt=_}let p=rr(this.L,this.L*.5,d)+Math.cos(h*2)*.008*this.rock;this.trunk(e,t,s,p,u,Math.sin(h)*this.rock),Ge(e,f_,-p*.42,-this.look*.2,-this.tilt*.15),o.solve(e,0,p0);{let M=-this.look*.85,T=.18*p,_=Math.sin(T),E=Math.cos(T);for(let I=0;I<3;I++)Yn[I]=i[I]*.8+(I===1?.2:0);Kt(Yn),ci[0]=Math.sin(M),ci[1]=0,ci[2]=Math.cos(M),En(Yn,ci,Ki),Kt(Ki),En(Ki,Yn,ci);for(let I=0;I<3;I++)ar[I]=ci[I]*E-Yn[I]*_;En(ar,Ki,aa),a.orient(e,p0,Zs(Ki,aa,ar,f0)),o.solve(e)}let y=n.feet;if(y&&this.walk>0){let M=0;for(let T=0;T<2;T++){let _=y[T],E=a.leg[Pu[T]],I=E.a*3;this.ankle(oi,_.x/s,_.y/s,_.z/s,_.yaw,Math.max(.16,_.tip),E.c*3,E.last*3);let A=oi[0]-l[I],S=oi[2]-l[I+2];M=Math.max(M,l[I+1]-oi[1]-Math.sqrt(Math.max(.04,(a.legLength*.985)**2-A*A-S*S)))}this.sink+=(Math.min(.2,M)-this.sink)*(this.sink?1-Math.exp(-14*this.dt):1),e.root[1]-=this.sink*this.walk,o.solve(e)}else this.sink=0;let{legLength:v}=a;for(let M of Pu){let T=a.leg[M],_=M==="left"?1:-1,E=M==="right"?h:h+Math.PI,I=t.crankLength/s,A=_*(t.stance+.006)/s,S=t.crank.y/s-I*Math.sin(E),P=t.crank.z/s+I*Math.cos(E),F=T.a*3,U=T.c*3,q=T.last*3,X=.25+.17*Math.cos(E-2.5),W=y?.[M==="left"?0:1],V=W?Ul(W.on):M==="left"?d:0,B=j=>Math.hypot(j[0]-l[F],j[1]-l[F+1],j[2]-l[F+2])-v*.992;X=m0(X,.8,j=>(this.ankle(Bn,A,S+.013*Math.cos(j),P+.013*Math.sin(j),0,j,U,q),B(Bn)));let D=X,b=_*.07;if(V>.01){let j=W?W.x/s:A+.17/s,K=W?W.z/s:t.crank.z/s+.07/s,ne=W?W.y/s:-(i[0]*j+i[2]*K)/i[1],Ee=W?W.yaw:0,ve=m0(W?W.tip:.05,.75,je=>(this.ankle(oi,j,ne,K,Ee,je,U,q),B(oi))),De=Math.sin(V*Math.PI),it=Ul(Math.min(1,V/.7)),Ue=Ul(Math.max(0,(V-.35)/.65));Bn[0]=rr(Bn[0],oi[0],it)+_*De*.03,Bn[1]=rr(Bn[1],oi[1],Ue)+De*.05,Bn[2]=rr(Bn[2],oi[2],V),D=rr(D,ve,V),b=W?rr(b,Ee,V):b+.12*V}gs[0]=_*(.1+.12*V),gs[1]=.2,gs[2]=1,a.step(e,M,Bn[0],Bn[1],Bn[2],1,gs,1);let H=Math.sin(D),ce=Math.cos(D),be=Math.sin(b),qe=Math.cos(b);Ki[0]=qe,Ki[1]=0,Ki[2]=-be,aa[0]=H*be,aa[1]=ce,aa[2]=H*qe,ar[0]=ce*be,ar[1]=-H,ar[2]=ce*qe,a.orient(e,T.c,Zs(Ki,aa,ar,f0)),o.solve(e,T.c,T.last)}for(let M=0;M<3;M++)fo[M]=t.bars[0].getComponent(M)-t.bars[1].getComponent(M);Kt(fo),Yn[0]=0,Yn[1]=1,Yn[2]=0,En(fo,Yn,ci),Kt(ci),En(ci,fo,Yn);for(let M of Pu){let T=t.bars[M==="left"?0:1],_=M==="left"?1:-1;for(let E=0;E<3;E++)Bn[E]=T.getComponent(E)/s,oi[E]=ci[E]*.93-Yn[E]*.34-fo[E]*_*.12,d0[E]=-Yn[E]*.93-ci[E]*.34;gs[0]=_*.75,gs[1]=-1,gs[2]=-.15,a.place(e,M,Bn,oi,d0,1,gs,.8),a.grip(e,M,.55,.62,.8,1)}}};var gn=(r,e,t)=>r<e?e:r>t?t:r,Tt=(r,e,t)=>{let n=gn((t-r)/(e-r),0,1);return n*n*(3-2*n)},or=(r,e,t,n)=>r+(e-r)*(1-Math.exp(-t*n)),Iu=1.9,m_=1.75,x_=.35,x0=.46,g_=["look","fidget","wait","look","stretch"],b_=["fidget","stretch","fidget"],y_=new Set(["look","wait"]),g0=Float32Array.from({length:38},(r,e)=>e===10?.6:e>10&&e<20?1:0),b0=Float32Array.from({length:38},(r,e)=>e===20?.6:e>20&&e<30?1:0),v_=Float32Array.from({length:38},(r,e)=>e>13&&e<20?1:0),__=g0.map((r,e)=>Math.max(r,b0[e])),Ol=class{constructor(e,t,n=!1,i=1234567){this.anim=e;this.g=t;this.seed=i;this.skeleton=new fs(e,t),this.limbs=new yl(e,t,this.skeleton),this.moves=new Nl(e,t),this.rider=new kl(this.limbs),this.brolly=new _l(e,t,this.limbs),this.idle=e.clip(t,"idle"),this.gait=new El(e,t,n);for(let a=0;a<38;a++)this.B[e.bones[a]]=a;let s=this.B;this.trunk={spine:[s.Spine,s.Spine1,s.Spine2],neck:s.Neck,head:s.Head,toes:[s["L Toe"],s["R Toe"]]},this.feet.stepped=a=>this.onFoot?.(a)}skeleton;limbs;moves;rider;brolly;onFoot=null;lookYaw=0;lookPitch=0;leanPitch=0;leanRoll=0;talking=0;held=null;mien=new Float32Array(8);jaws;face=new ml;said=0;reel=null;bike=null;riding={crank:0,lean:0,steer:0,coasting:!0};out=new Jt;a=new Jt;b=new Jt;from=new Jt;keep=0;gait;idle;feet=new Tl;moved={yaw:0,x:0,z:0};tilt=new Float32Array([0,0,0,1]);dir=0;twist=0;sole=0;soleAt=NaN;v=0;idleT=0;rest=0;nextVariation=7;act=null;hop=new Il;trunk;leapt={load:0,loads:0,left:0,vy:0,under:0};stage="foot";stageT=0;rise=null;climbW=0;hill=0;heldW=0;heldIs=null;keen=0;look=[0,0];blinkT=2;blinkP=0;eye=[0,0];eyeT=1;aimed=new Float32Array(3);B={};set onSole(e){this.feet.print=e}get sitTravel(){return{down:this.anim.clip(this.g,"sitdown").travel[0],up:this.anim.clip(this.g,"standup").travel[1]}}rnd(){return this.seed=Math.imul(this.seed,1103515245)+12345&2147483647,this.seed/2147483647}play(e,t={}){let n=this.anim.clip(this.g,e);this.act={clip:n,t:t.from??0,rate:t.rate??1,w:0,fadeIn:t.fadeIn??.35,fadeOut:t.fadeOut??.45,peak:t.peak??1,end:t.to??n.duration,arms:0}}hush(){let e=this.act;e&&(e.end=Math.min(e.end,e.t))}get playing(){return this.act?.clip.name??null}astride(e,t){let{feet:n}=this.riding,i=this.feet.print;if(!n||!i)return;let[s,a]=$r[this.g],{J:o}=this.skeleton,l=(s+a)/2*t;for(let c=0;c<2;c++){let h=n[c];if(!h.news)continue;let u=this.limbs.leg[c?"right":"left"],d=u.c*3,f=u.last*3,x=(Math.hypot(o[f]-o[d],o[f+2]-o[d+2])-(a-s)/2)*t;i({x:h.wx-Math.sin(h.wyaw)*x,y:h.wy,z:h.wz-Math.cos(h.wyaw)*x,yaw:h.wyaw,slope:0,half:l,speed:e,left:!c,hard:!1},h.news>0)}}capture(){this.from.copy(this.out),this.keep=1}relocate(e,t){let n=this.from;if(Math.hypot(t[0],t[1],t[2])>3){this.keep=0;return}Ot(e,0,n.q.slice(0,4),0,n.q,0),lt(e,0,n.root,n.root);for(let i=0;i<3;i++)n.root[i]+=t[i]}update(e,t,n){let i=this.anim,s=this.g,a=t.mode==="sit"?"sit":t.mode==="lawn"?"lawn":t.mode==="ride"&&this.bike?"ride":"foot",o=a==="foot";if(a!==this.stage){let $=this.stage,te=this.stageT;if(e>0&&this.capture(),o||(this.feet.leave(),this.hop.stop()),this.stage=a,this.stageT=0,this.act=null,this.rise=null,a==="ride"&&this.rider.begin(t.speed),o&&$==="sit"&&te>Iu*.7){let ue=i.clip(s,"standup");this.rise={clip:ue,t:0,rate:ue.duration/m_,z:-ue.travel[1],w:1}}else o&&$==="lawn"&&te>.8&&!this.reel&&(this.rise={clip:i.clip(s,"rise"),t:0,rate:.8,z:0,w:1})}this.rise&&Math.hypot(n.movedT[0],n.movedT[1],n.movedT[2])>3&&(this.rise=null),this.keep>0&&this.relocate(n.movedQ,n.movedT),this.stageT+=e;let l=t.speed>.12&&t.grounded&&o,c=n.stand.scale,h=o?t.speed:0;this.v=or(this.v,h,24,e),this.v<.01&&h===0&&(this.v=0);let u=this.v;this.travel(t,n,e);let d=this.hop,f=o&&!t.grounded&&!t.climb,x=this.leapt;x.load=o?t.load??0:0,x.loads=t.loads??0,x.left=(t.left??0)/Math.sqrt(c),x.vy=t.verticalSpeed/c,x.under=(t.under??0)/c;let g=d.advance(e,f,x,h/c,this.limbs);g==="leap"&&(this.gait.w>.05||u>.9)?this.gait.leap():g==="land"&&(this.gait.touch(u/c,d.run),this.feet.touch()),f&&this.gait.fly(e,u/c,x.left),this.hill=or(this.hill,o&&l?gn(t.grade??0,-.7,.7):0,5,e);let m=this.gait,p=o&&t.grounded&&!t.climb,y=Math.abs(this.dir)>1.9;if(p||!o){let $=m.advance(e,p?u/c:0,p?t.wish??t.speed:0,(t.stop??.08*u*u)/c,(1-.3*Math.abs(this.hill))*(1-gn((this.feet.lag-.05)*1.7,0,.3)),y,this.feet.behind,Math.abs(t.turnRate),this.feet.span,t.ease??1);$&&this.onFoot&&m.w>.3&&this.onFoot($===1)}let v=m.w;this.idleT=(this.idleT+e)%this.idle.duration,Ct(i,this.idle,this.idleT,this.out,!0),v>.002&&(m.pose(this.a,e),hn(this.out,this.a,v));let M=y?Math.atan2(-Math.sin(this.dir),-Math.cos(this.dir)):this.dir,T=gn(M,-1.1,1.1);this.twist=v<.02?T:this.twist+gn(T-this.twist,-5*e,5*e);let _=this.twist*v;if(Math.abs(_)>.01){let $=this.out;Ge($,0,0,_*.8);let te=Math.cos(_*.8),ue=Math.sin(_*.8),le=$.root[0],Me=$.root[2];$.root[0]=le*te+Me*ue,$.root[2]=Me*te-le*ue;for(let R of["Spine","Spine1","Spine2"])Ge($,this.B[R],0,-_*.25)}let E=Math.abs(this.lookYaw)+Math.abs(this.lookPitch)>.004||!!this.moves.target;if(this.keen=or(this.keen,E?1:0,E?5:2,e),E&&this.act&&y_.has(this.act.clip.name)&&this.act.end>this.act.t&&(this.act.end=this.act.t,this.act.fadeOut=.5),l||!t.grounded||!o||this.rise||this.moves.act||this.moves.works||Math.abs(t.turnRate)>.4){this.rest=0;let $=this.moves.works&&!l&&t.grounded?.4:.18;this.act&&this.act.fadeOut>$+.02&&(this.act.end=Math.min(this.act.end,this.act.t),this.act.fadeOut=$)}else if((this.rest+=e)>this.nextVariation&&!this.act&&!this.held&&!this.brolly.out){let $=E?b_:g_;this.play($[Math.floor(this.rnd()*$.length)]),this.rest=0,this.nextVariation=9+this.rnd()*12}let I=this.act;if(I){I.t+=e*I.rate;let $=(I.end-I.t)/I.rate;if(I.w=$<=0?I.w-e/I.fadeOut:$<I.fadeOut?Math.min(I.w,Math.max(0,$/I.fadeOut)):Math.min(1,I.w+e/I.fadeIn),I.arms=I.fadeOut<.2?Math.max(I.w,I.arms-e/.4):I.w,I.arms<=0&&I.t>.05)this.act=null;else{let te=Tt(0,1,I.w)*I.peak,ue=Tt(0,1,I.arms)*I.peak;hn(this.out,Ct(i,I.clip,I.t,this.a,!0),te),ue>te+.002&&hn(this.out,this.a,1-(1-ue)/(1-te),__)}}d.pose(this.out,this.limbs,this.trunk,m.front);let A=this.rise;if(A&&(A.t+=e*A.rate,l?A.w-=e/.35:A.t>A.clip.duration-.3*A.rate&&(A.w=Math.min(A.w,Math.max(0,(A.clip.duration-A.t)/(.3*A.rate)))),A.w<=0?this.rise=null:(Ct(i,A.clip,A.t,this.a,!0),this.a.root[2]+=A.z,hn(this.out,this.a,Tt(0,1,A.w)))),this.stage==="sit"){let $=i.clip(s,"sitdown"),te=this.stageT*$.duration/Iu,ue=Tt($.duration*.78,$.duration,te);Ct(i,$,te,this.out,!0),ue>0&&hn(this.out,Ct(i,i.clip(s,"sit"),Math.abs((((this.stageT-Iu)/36+1)%2+2)%2-1),this.b),ue),this.out.root[1]-=x0}else if(this.stage==="lawn"&&this.reel)this.reel(this.out);else if(this.stage==="lawn"){let $=i.clip(s,"rise"),te=this.stageT*.85,ue=Tt($.duration-.4,$.duration+.25,te);ue<1&&Ct(i,$,$.duration-te,this.out,!0),ue>0&&(Ct(i,i.clip(s,"lawn"),this.stageT,this.a,!0),ue>=1?this.out.copy(this.a):hn(this.out,this.a,ue))}else this.stage==="ride"&&this.bike&&(this.rider.advance(e,t.speed,this.riding,1-this.keen),this.rider.pose(this.out,this.bike,this.riding,n.up),this.astride(t.speed,n.stand.scale));if((t.climb||this.climbW>0)&&(this.climbW=t.climb?Math.min(1,this.climbW+e/.12):Math.max(0,this.climbW-e/.25),t.climb&&this.hoist(t.climb)),this.held!==this.heldIs?(this.heldW-=e/.3,this.heldW<=0&&(this.heldW=0,this.heldIs=this.held)):this.held&&this.heldW<1&&(this.heldW=Math.min(1,this.heldW+e/.35)),this.heldIs&&this.heldW>0&&this.stage!=="ride"){let $=i.clip(s,"text");hn(this.out,Ct(i,$,Math.abs(((this.idleT/$.duration+1)%2+2)%2-1),this.a),Tt(0,1,this.heldW),b0)}let S=this.brolly;if(S.advance(e),S.out>0&&this.stage!=="ride"){let $=i.clip(s,"umbrella");Ct(i,$,Math.abs(((this.idleT/$.duration+1)%2+2)%2-1),this.a),hn(this.out,this.a,S.lift,g0),hn(this.out,this.a,S.fist,v_)}let P=this.moves;P.busy.left=S.out>0||this.stage==="ride",P.busy.right=this.held==="phone"||this.stage==="ride"&&t.speed>.4,this.talking=Math.max(0,this.talking-e),P.advance(e,this.talking>0);let F=!P.idle&&this.climbW<=0;F&&P.body(this.out,this.stage==="foot"?Math.min(1,v*1.4):1,n.aim);let U=t.grounded?1:.3,q=t.across??t.turnRate*u,X=Tt(2.4,4.4,u),W=.05+.04*X;this.leanPitch=or(this.leanPitch,o&&!t.climb?gn((t.along??0)*(y?-.012:.012),-W,W)*U+gn(this.hill*.12,-.05,.08):0,7,e),this.leanRoll=or(this.leanRoll,o&&!t.climb?gn(Math.atan(q/9.81)*.35,-.055,.055)*X*U:0,4,e);let V=1-Tt(0,1,this.keep),B=this.leanPitch*V,Z=this.leanRoll*V,D=this.lookYaw,b=this.lookPitch,H=6,ce=P.target;if(ce){let $=this.aimed,te=this.skeleton.P,ue=this.B.Head*3;n.aim(ce,$);let le=$[0]-te[ue],Me=$[2]-te[ue+2];D=Math.atan2(le,Math.max(.05,Me)),b=Math.atan2(te[ue+1]+.08-$[1],Math.max(.2,Math.hypot(le,Me))),H=9}let be=gn(D-gn(t.turnRate*(l?.1:.08),-.45,.45),-1.25,1.25);this.look[0]=or(this.look[0],be,H,e),this.look[1]=or(this.look[1],gn(b,-.6,.65),H,e),(this.eyeT-=e)<0&&(this.eyeT=.6+this.rnd()*2.4,this.eye[0]=(this.rnd()-.5)*.24,this.eye[1]=(this.rnd()-.5)*.1),(this.blinkT-=e)<0&&(this.blinkT=1.8+this.rnd()*4.5,this.blinkP=1),this.blinkP>0&&(this.blinkP=Math.max(0,this.blinkP-e/.17));let qe=this.look[0]*V,j=this.look[1]*V,K=this.B,ne=this.out,Ee=this.blinkP>0?Math.sin(Math.PI*this.blinkP):0,ve=B*.3+(this.hill>0?this.hill*.2:this.hill*.08)*V;this.keep>0&&(hn(ne,this.from,Tt(0,1,this.keep)),this.keep=Math.max(0,this.keep-e/x_));let De=0,it=0;if(this.keen>.01){this.skeleton.solve(ne);let $=this.skeleton.D,te=K.Head*4,ue=$[te],le=$[te+1],Me=$[te+2],R=$[te+3],w=2*(ue*Me+le*R),O=2*(le*Me-ue*R),ee=1-2*(ue*ue+le*le);De=gn(Math.atan2(w,ee),-1.6,1.6)*this.keen*V,it=gn(Math.atan2(-O,Math.hypot(w,ee)),-.6,.6)*this.keen*V}Ge(ne,K.Spine1,ve,0),Ge(ne,K.Spine2,j*.1,qe*.12),Ge(ne,K.Spine2,0,0,-Z*.2),Ge(ne,K.Neck,j*.35-it*.4-ve*.5-B*.35+P.head[1]*.4,qe*.36-De*.45+P.head[0]*.4,P.head[2]*.4-Z*.3),Ge(ne,K.Head,j*.5-it*.6-B*.35+P.head[1]*.6,qe*.44-De*.55+P.head[0]*.6,P.head[2]*.6-Z*.3);let Ue=this.eye[0]+gn((be-qe)*.5,-.45,.45),je=this.eye[1];this.talking>0&&(this.said+=e),this.face.show(e,this.talking>0,this.said,Math.max(P.smile,this.talking>0?.2:0),Math.max(0,P.brow),Math.max(0,-P.brow),P.open*.6,this.jaws,this.mien,0),Ge(ne,K.Jaw,this.face.jaw,0),Ge(ne,K.LEye,je,Ue),Ge(ne,K.REye,je,Ue),Ge(ne,K.Lid,Ee*this.anim.blink+je*.5+.03,0);let L=this.tilt,fe=B/2,Ae=Z/2;if(L[0]=Math.sin(fe)*Math.cos(Ae),L[1]=-Math.sin(fe)*Math.sin(Ae),L[2]=Math.cos(fe)*Math.sin(Ae),L[3]=Math.cos(fe)*Math.cos(Ae),Math.abs(B)+Math.abs(Z)>.001&&(Ot(L,0,ne.q,0,ne.q,0),lt(L,0,ne.root,ne.root)),this.skeleton.solve(ne),this.stage==="sit"&&n.ground){let $=n.stand,te=$.x+$.y*7+$.z*3;if(this.soleAt!==te){this.soleAt=te;let le=n.ground($.x+Math.sin($.yaw)*.45,$.z+Math.cos($.yaw)*.45,$.y+.2)-($.y-x0*$.scale);this.sole=le<-.11||le>.2?0:gn(le,-.08,.15)/$.scale}let ue=this.sole*(1-Tt(0,1,this.keep));Math.abs(ue)>.004&&this.limbs.plant(ne,ue)}this.stage!=="ride"&&S.pose(ne,e,u/c,n.stand.yaw),F&&(P.sunk=this.feet.sunk,P.arms(ne,this.limbs,n.aim)),this.feet.apply(ne,this.limbs,n.stand,n.ground,p,m,this.moved,-t.turnRate,u,t.stop??.08*u*u,L,e,t.later,M*Tt(.15,.45,Math.abs(M)))}travel(e,t,n){let i=this.moved,s=t.movedQ,a=t.movedT,o=t.stand.scale;i.yaw=2*Math.atan2(s[1],s[3]),i.yaw=Math.atan2(Math.sin(i.yaw),Math.cos(i.yaw)),i.x=a[0],i.z=a[2];let l=Math.hypot(a[0],a[2])*o,c=e.speed*n;if(l>3&&this.feet.reset(),n<=0)return;Math.abs(l-c)>.04+c*.6&&(i.yaw=e.turnRate*n,i.x=0,i.z=-c/o);let h=l>.004&&e.speed>.25?Math.atan2(-i.x,-i.z):this.gait.rest>=0&&Math.abs(this.dir)>1.2?this.dir:0,u=Math.atan2(Math.sin(h-this.dir),Math.cos(h-this.dir)),d=Math.abs(e.turnRate)<2.5||e.speed>1.4;this.gait.w<.02?this.dir=d?h:0:(d||Math.abs(h)<1)&&(this.dir+=u*(1-Math.exp(-(Math.abs(u)>1.9?30:9)*n)),this.dir=Math.atan2(Math.sin(this.dir),Math.cos(this.dir))),Math.abs(this.dir)<.004&&(this.dir=0)}hoist(e){let t=this.anim,n=t.clip(this.g,"climb"),i=gn(e.t,0,1),s=this.a,a=this.climbW*(1-Tt(.82,1,i));Ct(t,n,.12+.72*Tt(.05,.95,i),s);let o=this.skeleton.J[1],l=Tt(0,.18,i)*(1-Tt(.2,.42,i)),c=Tt(.35,.75,i);s.root[0]=0,s.root[1]=o*(.96-.14*l)-.34*Tt(.35,.6,i)*(1-Tt(.68,.98,i)),s.root[2]=.02+.1*c*(1-Tt(.8,1,i)),hn(this.out,s,a),this.skeleton.solve(this.out);let h=this.limbs,u=this.out,d=Tt(.02,.16,i)*(1-Tt(.6,.78,i))*this.climbW;for(let p of["left","right"]){if(p==="left"&&this.brolly.out>0)continue;let y=p==="left"?1:-1;h.place(u,p,[y*.21,e.ledge+.03,e.ahead+.07],[y*-.15,0,1],[0,-1,0],d,[y*.8,.4,-1],.6),h.grip(u,p,.2,.15,.2,d)}let f=Tt(.38,.6,i)*(1-Tt(.86,1,i))*this.climbW,x=h.leg.right.c*3,g=this.skeleton.J;h.step(u,"right",-.12,e.ledge+g[x+1],e.ahead+.12,f,[-.35,.3,1],.7);let m=Tt(.6,.85,i)*(1-Tt(.9,1,i))*this.climbW;h.step(u,"left",.1,e.ledge+g[x+1],e.ahead+.05,m,[.35,.3,1],.7)}};var{clamp:M_,smoothstep:Bl,lerp:cr}=Si,Wt=k,bs=nn,Zi=Je;var Ji,y0;async function v0(r){for(let e=0;;e++)try{let t=await fetch(r);if(!t.ok||!t.body)throw new Error("Movement data: "+t.status);return new pl(await new Response(t.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer())}catch(t){if(e>1)throw t;await new Promise(n=>setTimeout(n,190))}}function A0(r,e=[]){return y0??=Promise.all([v0(r("motion439.bin")),...e.map(t=>v0(r(t)).catch(()=>{}))]).then(([t,...n])=>{for(let i of n)i&&t.add(i);return Ji=t}).catch(t=>{throw y0=void 0,t})}var T0={Jaw:["MJaw"],Lid:["LEyeBlinkTop","REyeBlinkTop"]};for(let r of["L","R"])Object.assign(T0,{[r+" Thumb1"]:[r+"_Finger0"],[r+" Thumb2"]:[r+"_Finger01"],[r+" Index1"]:[r+"_Finger1"],[r+" Index2"]:[r+"_Finger11"],[r+" Mid1"]:[r+"_Finger2",r+"_Finger3",r+"_Finger4"],[r+" Mid2"]:[r+"_Finger21",r+"_Finger31",r+"_Finger41"],[r+" Toe"]:[r+"_Toe0"]});var Fu=class{constructor(e,t,n){this.model=e;this.set=t;e.updateMatrixWorld(!0);let i=e.matrixWorld.clone().invert(),s=new Map;e.traverse(d=>{d instanceof Xt&&d.skeleton.bones.forEach((f,x)=>{s.has(f)||s.set(f,new Zi().multiplyMatrices(i,d.matrixWorld).multiply(d.skeleton.boneInverses[x].clone().invert()))})});let a=new Map;t.bones.forEach((d,f)=>{for(let x of T0[d]??[d.replaceAll(" ","_")])a.set("Bip01_"+x,f)});let o=t.joints[n],l=new Map,c=new Wt,h=new Wt,u=d=>s.get(d)??new Zi().multiplyMatrices(i,d.matrixWorld);e.traverse(d=>{if(!(d instanceof as))return;let f=a.get(d.name)??-1,x=l.get(d.parent)??-1,g={bone:d,from:f,parent:x,rest:new bs,local:new bs,world:new bs,q:d.quaternion.clone(),p:d.position.clone()},m=u(d),p=u(d.parent);m.decompose(c,g.rest,h),x<0&&(g.fixed=new bs,p.decompose(new Wt,g.fixed,new Wt)),f===0&&(this.pelvis=d,this.root.copy(p).invert());let y=t.bones[f]==="Lid",v=x<0?-1:this.joints[x].from;(y||f>0&&v>=0&&v!==t.parent[f])&&(g.offset=y?c.clone().divideScalar(100).sub(new Wt().fromArray(o,f*3)):new Wt),s.has(d)&&new Zi().copy(p).invert().multiply(m).decompose(d.position,d.quaternion,h),g.local.copy(d.quaternion),l.set(d,this.joints.push(g)-1),a.delete(d.name)}),this.missing=[...a.keys()]}joints=[];pelvis;root=new Zi;missing=[];a=new bs;b=new Wt;write(e,t){let{a:n,b:i}=this;for(let s of this.joints){let a=s.parent<0?s.fixed:this.joints[s.parent].world;if(s.from<0){s.world.multiplyQuaternions(a,s.local);continue}if(s.world.fromArray(e,s.from*4).multiply(s.rest),s.bone.quaternion.copy(n.copy(a).conjugate()).multiply(s.world),s.offset){let o=this.joints[s.parent].from;i.copy(s.offset).applyQuaternion(n.fromArray(e,s.from*4));for(let l=0;l<3;l++)i.setComponent(l,i.getComponent(l)+t[s.from*3+l]-t[o*3+l]);s.bone.position.copy(i.multiplyScalar(100).applyQuaternion(n.copy(a).conjugate()))}}this.pelvis.position.set(t[0]*100,t[1]*100,t[2]*100).applyMatrix4(this.root)}reset(){for(let{bone:e,q:t,p:n}of this.joints)e.quaternion.copy(t),e.position.copy(n)}keep(){return this.joints.map(e=>[e.bone.quaternion.clone(),e.bone.position.clone()])}blend(e,t){this.joints.forEach(({bone:n},i)=>{n.quaternion.copy(e[i][0].clone().slerp(n.quaternion,t)),n.position.lerpVectors(e[i][1],n.position,t)})}},po=(r,e,t=0)=>new xi({color:r,roughness:e,metalness:t}),zn=(r,e,t=0,n=0,i=0)=>{let s=new tn(r,e);return s.position.set(t,n,i),s.castShadow=!0,s},S_={phone(){let r=new Vt;return r.add(zn(T_,zl),zn(E_,_0,0,0,.0052)),r},book(){let r=new Vt;for(let e of[1,-1]){let t=zn(C_,w_,e*.079,.004),n=zn(R_,M0,e*.075,.012);t.rotation.z=n.rotation.z=e*.1,r.add(t,n)}return r},laptop(){let r=new Vt,e=new Vt;return e.position.set(0,.012,.108),e.rotation.x=.3,e.add(zn(L_,S0,0,.104),zn(F_,_0,0,.104,-.0045)),r.add(zn(P_,S0,0,.007),zn(I_,zl,0,.0148,.028),e),r},cup(){let r=new Vt;return r.add(zn(D_,M0),zn(N_,A_,0,-.005),zn(U_,zl,0,.066)),r}},zl=po(1645090,.45),_0=new Dn({color:11127004}),w_=po(4926840,.76),M0=po(15789023,.86),S0=po(11975360,.36,.55),A_=po(9068091,.88),T_=new Nn(.073,.15,.0095),E_=new ls(.066,.141),C_=new Nn(.158,.005,.232),R_=new Nn(.148,.014,.22),P_=new Nn(.312,.014,.216),I_=new Nn(.262,.001,.1),L_=new Nn(.312,.206,.007),F_=new ls(.296,.188).rotateY(Math.PI),D_=new cs(.04,.029,.125,14),N_=new cs(.0405,.034,.055,14),U_=new cs(.043,.042,.013,14),k_=new ka(.57,16,5,0,2*Math.PI,0,1.23).scale(1,.56,1).translate(0,-.32,0),O_=new cs(.009,.009,1,6).translate(0,.5,0),B_=[6304092,3688036,10511156,3235931].map(r=>new xi({color:r,side:fn,roughness:.8})),z_={book:{left:{from:"chest",at:[.115,-.215,.3],fingers:[-.35,.2,1],palm:[-.45,1,-.2],curl:[.25,.35,.4],elbow:[.6,-1,-.2]},right:{from:"chest",at:[-.115,-.215,.3],fingers:[.35,.2,1],palm:[.45,1,-.2],curl:[.25,.35,.4],elbow:[-.6,-1,-.2]},lean:.1,head:[.34,0,0]},laptop:{left:{from:"body",at:[.085,.245,.31],fingers:[-.22,-.12,1],palm:[0,-1,0],curl:[.15,.3,.32],elbow:[.6,-.8,-.3]},right:{from:"body",at:[-.085,.245,.31],fingers:[.22,-.12,1],palm:[0,-1,0],curl:[.15,.3,.32],elbow:[-.6,-.8,-.3]},lean:.14,head:[.3,0,0]},cup:{right:{from:"chest",at:[-.1,-.2,.27],fingers:[.75,.12,.65],palm:[.6,0,-.7],curl:[.4,.5,.55],elbow:[-.5,-1,-.1]}}},V_=new WeakMap,G_=mi.prototype.update;mi.prototype.update=function(){this.still||G_.call(this)};var Vl=class{constructor(e,t,n,i=1){this.group=e;this.model=t;this.seed=i;if(!Ji)throw new Error("Movement data has not been loaded");this.sex=n,this.scale=t.scale.y*100,V_.set(e,this.rest),t.traverse(o=>{o instanceof Xt&&!this.rest.skins.includes(o.skeleton)&&this.rest.skins.push(o.skeleton)}),this.animator=new Ol(Ji,n,!1,1234567+i*7919),this.body=new Fu(t,Ji,n);let s=new Zi,a=new Wt;this.inverse=s,this.place={stand:{x:0,y:0,z:0,yaw:0,scale:this.scale},ground:null,up:[0,1,0],movedQ:new Float32Array([0,0,0,1]),movedT:[0,0,0],aim:(o,l)=>{a.set(o.x,o.y,o.z).applyMatrix4(s).divideScalar(this.scale),l[0]=a.x,l[1]=a.y,l[2]=a.z}}}animator;body;sex;ground=null;scale;gesture="rest";place;state={speed:0,grounded:!0,verticalSpeed:0,mode:"walk",turnRate:0};last=new Wt(1e9,0,0);spun=new bs;things={};umbrella;plan;busy;clock=0;rest={fresh:!0,at:new Zi,skins:[]};inverse;p=new Wt;q=new bs;v=new Wt;update(e,t=0,n=0,i="walk"){let{place:s,p:a,q:o,v:l,state:c,last:h,spun:u,animator:d}=this,f=this.scale;this.group.updateWorldMatrix(!0,!1),this.group.matrixWorld.decompose(a,o,l),this.inverse.copy(this.group.matrixWorld).invert(),h.x===1e9&&(h.copy(a),u.copy(o));let x=s.stand;x.x=a.x,x.y=a.y,x.z=a.z,x.yaw=Math.atan2(2*(o.w*o.y+o.x*o.z),1-2*(o.x*o.x+o.y*o.y));let g=o.clone().conjugate();l.copy(h).sub(a).divideScalar(f).applyQuaternion(g).toArray(s.movedT),u.premultiply(g).toArray(s.movedQ),l.set(0,1,0).applyQuaternion(g).toArray(s.up),h.copy(a),u.copy(o),s.ground=this.ground,c.speed=t,c.turnRate=-n,c.mode=i,this.clock+=e,this.busy==="laptop"?this.type():this.busy==="cup"&&this.sip(),d.update(e,c,s),this.rest.fresh=!0,this.body.write(d.skeleton.D,d.skeleton.P),this.model.position.z=cr(this.model.position.z,0,1-Math.exp(-e*9)),this.carry()}sat=0;settle(e,t=0,n="walk"){this.last.x=1e9;for(let i=0;i<e;i+=.25)this.update(.25,t,0,n)}play(e){let t=this.animator;t.playing!==e&&(t.playing?t.hush():e&&t.play(e,{fadeIn:.4,from:e.startsWith("talk")?this.seed*3.7%12:0}))}converse(e,t=!1){let n=this.animator;e==="talk"?(this.play(this.seed%2?"talk":"talk2"),n.talking=.4,this.gesture="explain"):e==="listen"?(this.play(this.seed%2?"listen":"listen2"),this.gesture="listen",!t&&!n.moves.act&&(this.clock+this.seed*2.3)%11<.12&&n.moves.start(this.seed%3?"nod":"laugh").catch(()=>{})):n.playing&&/^(talk|listen)/.test(n.playing)&&n.hush()}phone(e){this.animator.held=e?"phone":null,this.animator.lookPitch=e?.42:0,e&&(this.gesture="phone")}hold(e){e!==this.busy&&(this.busy=e,this.plan=e&&structuredClone(z_[e]),this.animator.moves.use(this.plan??null))}get holds(){return this.busy}type(){for(let e of["left","right"]){let t=this.clock*(e==="left"?9.1:10.3)+this.seed,n=this.plan[e],i=Math.sin(this.clock*.7+this.seed)>-.55?1:0;n.at[1]=.245+i*.006*Math.sin(t),n.curl[1]=.3+i*.12*Math.sin(t*1.3),n.curl[2]=.32+i*.1*Math.sin(t*.8+2)}}sip(){let e=(this.clock+this.seed*3)%13,t=Bl(e,1,2.3)*(1-Bl(e,3.6,4.9)),n=this.plan.right;n.at=[cr(-.1,-.055,t),cr(-.2,.165,t),cr(.27,.2,t)],n.palm=[.6,cr(0,-.12,t),-.7],this.plan.head=[-.12*t,0,0]}hand(e,t=new Zi){let n=[0,0,0],i=[0,0,0],s=[0,0,0];this.animator.limbs.palmAt(e,n,i,s);let a=new Wt().crossVectors(new Wt(...i),new Wt(...s)),o=Zs(a.toArray(),i,s,new Float32Array(4));return t.compose(new Wt(...n).multiplyScalar(this.scale).add(this.model.position),new bs().fromArray(o),new Wt(1,1,1))}show(e,t){let n=this.things[e];if(!n){if(!t)return;n=this.things[e]=S_[e](),this.group.add(n)}return n.visible=t,n}carry(){let e=this.animator,t=e.moves,n=this.show("phone",e.held==="phone"&&this.inHand()>.45);if(n?.visible){let{P:h}=e.skeleton,{bones:u}=Ji,d=u.indexOf("LEye")*3,f=u.indexOf("REye")*3,x=this.hand("right",Lu),g=n.position.set(0,.022,.012).applyMatrix4(x),m=new Wt(h[d]+h[f],h[d+1]+h[f+1],h[d+2]+h[f+2]).multiplyScalar(.5*this.scale).add(this.model.position).sub(g).normalize(),p=new Wt().setFromMatrixColumn(x,1).multiplyScalar(.8).add(this.v.set(0,.35,.2)),y=new Wt().crossVectors(p,m).normalize();n.quaternion.setFromRotationMatrix(w0.makeBasis(y,p.crossVectors(m,y),m))}let{busy:i}=this,s=!t.idle,a=this.show("book",this.lap==="book"||i==="book"&&s);if(a&&i==="book"){let h=this.hand("left",Lu),u=this.hand("right",w0);a.position.setFromMatrixPosition(h).lerp(this.v.setFromMatrixPosition(u),.5),a.position.y+=.012,a.rotation.set(-.5,0,0)}let o=this.show("laptop",this.lap==="laptop"||i==="laptop"&&s);o&&i==="laptop"&&o.position.set(0,.2,.36).multiplyScalar(this.scale);let l=this.show("cup",i==="cup"&&s);if(l?.visible){let h=this.hand("right",Lu);l.position.set(0,.02,.042).applyMatrix4(h),l.rotation.x=(this.plan.head?.[0]??0)*5}let c=e.brolly;if(c.seen){if(!this.umbrella){this.umbrella=new Vt;let v=zn(k_,B_[this.seed%4]),M=zn(O_,zl);M.scale.y=c.rod.length+.12,M.position.y=-.12,v.position.y=c.rod.length,this.umbrella.add(v,M),this.group.add(this.umbrella)}let{D:h,P:u,J:d}=e.skeleton,f=e.limbs.arm.left.c,x=this.q.fromArray(h,f*4),g=c.rod,m=this.umbrella.position.set(g.grip[0]-d[f*3],g.grip[1]-d[f*3+1],g.grip[2]-d[f*3+2]).applyQuaternion(x);m.x+=u[f*3],m.y+=u[f*3+1],m.z+=u[f*3+2],m.multiplyScalar(this.scale).add(this.model.position),this.umbrella.quaternion.setFromUnitVectors(H_,this.v.fromArray(g.up).applyQuaternion(x).normalize());let p=cr(.09,1,Bl(c.open,0,1));this.umbrella.children[0].scale.set(p,cr(1.9,1,Bl(c.open,0,1)),p)}this.umbrella&&(this.umbrella.visible=c.seen)}inHand(){return this.animator.heldW}lap;lounge(e){let t=Ji.clip(this.sex,e),n=this.seed*2.7;this.animator.reel=s=>{Ct(Ji,t,Si.pingpong(this.clock+n,t.duration),s,!0)},this.lap=e==="crossread"?"book":e==="crosstype"?"laptop":void 0,this.gesture=e==="crossread"?"read":e==="crosstype"?"laptop":"rest";let i=this.lap&&this.show(this.lap,!0);i&&(i.position.set(0,e==="crossread"?.2125:.198,e==="crossread"?.251:.222).multiplyScalar(this.scale),i.rotation.x=e==="crossread"?-.6:0)}follow(e,t){let n=Ji.clip(this.sex,e);this.animator.reel=i=>{Ct(Ji,n,M_(t(),0,n.duration),i,!0)}}},H_=new Wt(0,1,0),Lu=new Zi,w0=new Zi;function Du(r,e){if(e===Vh)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),r;if(e===Wr||e===Za){let t=r.getIndex();if(t===null){let a=[],o=r.getAttribute("position");if(o!==void 0){for(let l=0;l<o.count;l++)a.push(l);r.setIndex(a),t=r.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),r}let n=t.count-2,i=[];if(e===Wr)for(let a=1;a<=n;a++)i.push(t.getX(0)),i.push(t.getX(a)),i.push(t.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(i.push(t.getX(a)),i.push(t.getX(a+1)),i.push(t.getX(a+2))):(i.push(t.getX(a+2)),i.push(t.getX(a+1)),i.push(t.getX(a)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let s=r.clone();return s.setIndex(i),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),r}var Gl=class extends vi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Vu(t)}),this.register(function(t){return new Gu(t)}),this.register(function(t){return new Zu(t)}),this.register(function(t){return new Qu(t)}),this.register(function(t){return new $u(t)}),this.register(function(t){return new Wu(t)}),this.register(function(t){return new qu(t)}),this.register(function(t){return new Xu(t)}),this.register(function(t){return new ju(t)}),this.register(function(t){return new zu(t)}),this.register(function(t){return new Yu(t)}),this.register(function(t){return new Hu(t)}),this.register(function(t){return new Ju(t)}),this.register(function(t){return new Ku(t)}),this.register(function(t){return new Ou(t)}),this.register(function(t){return new ed(t)}),this.register(function(t){return new td(t)})}load(e,t,n,i){let s=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let c=zi.extractUrlBase(e);a=zi.resolveURL(c,this.path)}else a=zi.extractUrlBase(e);this.manager.itemStart(e);let o=function(c){i?i(c):console.error(c),s.manager.itemError(e),s.manager.itemEnd(e)},l=new Br(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{s.parse(c,a,function(h){t(h),s.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let s,a={},o={},l=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===I0){try{a[rt.KHR_BINARY_GLTF]=new nd(e)}catch(u){i&&i(u);return}s=JSON.parse(a[rt.KHR_BINARY_GLTF].content)}else s=JSON.parse(l.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new ld(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,a[u.name]=!0}if(s.extensionsUsed)for(let h=0;h<s.extensionsUsed.length;++h){let u=s.extensionsUsed[h],d=s.extensionsRequired||[];switch(u){case rt.KHR_MATERIALS_UNLIT:a[u]=new Bu;break;case rt.KHR_DRACO_MESH_COMPRESSION:a[u]=new id(s,this.dracoLoader);break;case rt.KHR_TEXTURE_TRANSFORM:a[u]=new sd;break;case rt.KHR_MESH_QUANTIZATION:a[u]=new rd;break;default:d.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,s){n.parse(e,t,i,s)})}};function W_(){let r={};return{get:function(e){return r[e]},add:function(e,t){r[e]=t},remove:function(e){delete r[e]},removeAll:function(){r={}}}}var rt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Ou=class{constructor(e){this.parser=e,this.name=rt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let s=t[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let s=t.json,l=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e],c,h=new ze(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],an);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new hs(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Ha(h),c.distance=u;break;case"spot":c=new Ga(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Ci(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),i=Promise.resolve(c),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,s=n.json.nodes[e],o=(s.extensions&&s.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(t.cache,o,l)})}},Bu=class{constructor(){this.name=rt.KHR_MATERIALS_UNLIT}getMaterialType(){return Dn}extendParams(e,t,n){let i=[];e.color=new ze(1,1,1),e.opacity=1;let s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){let a=s.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],an),e.opacity=a[3]}s.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",s.baseColorTexture,Ut))}return Promise.all(i)}},zu=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=i.extensions[this.name].emissiveStrength;return s!==void 0&&(t.emissiveIntensity=s),Promise.resolve()}},Vu=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:An}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],a=i.extensions[this.name];if(a.clearcoatFactor!==void 0&&(t.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(s.push(n.assignTexture(t,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){let o=a.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new nt(o,o)}return Promise.all(s)}},Gu=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:An}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=i.extensions[this.name];return t.dispersion=s.dispersion!==void 0?s.dispersion:0,Promise.resolve()}},Hu=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:An}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],a=i.extensions[this.name];return a.iridescenceFactor!==void 0&&(t.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(t.iridescenceIOR=a.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(s)}},Wu=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:An}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[];t.sheenColor=new ze(0,0,0),t.sheenRoughness=0,t.sheen=1;let a=i.extensions[this.name];if(a.sheenColorFactor!==void 0){let o=a.sheenColorFactor;t.sheenColor.setRGB(o[0],o[1],o[2],an)}return a.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&s.push(n.assignTexture(t,"sheenColorMap",a.sheenColorTexture,Ut)),a.sheenRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(s)}},qu=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:An}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],a=i.extensions[this.name];return a.transmissionFactor!==void 0&&(t.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&s.push(n.assignTexture(t,"transmissionMap",a.transmissionTexture)),Promise.all(s)}},Xu=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:An}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],a=i.extensions[this.name];t.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&s.push(n.assignTexture(t,"thicknessMap",a.thicknessTexture)),t.attenuationDistance=a.attenuationDistance||1/0;let o=a.attenuationColor||[1,1,1];return t.attenuationColor=new ze().setRGB(o[0],o[1],o[2],an),Promise.all(s)}},ju=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:An}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=i.extensions[this.name];return t.ior=s.ior!==void 0?s.ior:1.5,Promise.resolve()}},Yu=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:An}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],a=i.extensions[this.name];t.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&s.push(n.assignTexture(t,"specularIntensityMap",a.specularTexture));let o=a.specularColorFactor||[1,1,1];return t.specularColor=new ze().setRGB(o[0],o[1],o[2],an),a.specularColorTexture!==void 0&&s.push(n.assignTexture(t,"specularColorMap",a.specularColorTexture,Ut)),Promise.all(s)}},Ku=class{constructor(e){this.parser=e,this.name=rt.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:An}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],a=i.extensions[this.name];return t.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&s.push(n.assignTexture(t,"bumpMap",a.bumpTexture)),Promise.all(s)}},Ju=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:An}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],a=i.extensions[this.name];return a.anisotropyStrength!==void 0&&(t.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(t.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&s.push(n.assignTexture(t,"anisotropyMap",a.anisotropyTexture)),Promise.all(s)}},Zu=class{constructor(e){this.parser=e,this.name=rt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let s=i.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,a)}},Qu=class{constructor(e){this.parser=e,this.name=rt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,i=n.json,s=i.textures[e];if(!s.extensions||!s.extensions[t])return null;let a=s.extensions[t],o=i.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}},$u=class{constructor(e){this.parser=e,this.name=rt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,i=n.json,s=i.textures[e];if(!s.extensions||!s.extensions[t])return null;let a=s.extensions[t],o=i.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}},ed=class{constructor(e){this.name=rt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],s=this.parser.getDependency("buffer",i.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(o){let l=i.byteOffset||0,c=i.byteLength||0,h=i.count,u=i.byteStride,d=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,u,d,i.mode,i.filter).then(function(f){return f.buffer}):a.ready.then(function(){let f=new ArrayBuffer(h*u);return a.decodeGltfBuffer(new Uint8Array(f),h,u,d,i.mode,i.filter),f})})}else return null}},td=class{constructor(e){this.name=rt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let c of i.primitives)if(c.mode!==Kn.TRIANGLES&&c.mode!==Kn.TRIANGLE_STRIP&&c.mode!==Kn.TRIANGLE_FAN&&c.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],l={};for(let c in a)o.push(this.parser.getDependency("accessor",a[c]).then(h=>(l[c]=h,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],d=c[0].count,f=[];for(let x of u){let g=new Je,m=new k,p=new nn,y=new k(1,1,1),v=new Pa(x.geometry,x.material,d);for(let M=0;M<d;M++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,M),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,M),l.SCALE&&y.fromBufferAttribute(l.SCALE,M),v.setMatrixAt(M,g.compose(m,p,y));for(let M in l)if(M==="_COLOR_0"){let T=l[M];v.instanceColor=new os(T.array,T.itemSize,T.normalized)}else M!=="TRANSLATION"&&M!=="ROTATION"&&M!=="SCALE"&&x.geometry.setAttribute(M,l[M]);Et.prototype.copy.call(v,x),this.parser.assignFinalMaterial(v),f.push(v)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}},I0="glTF",mo=12,E0={JSON:1313821514,BIN:5130562},nd=class{constructor(e){this.name=rt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,mo),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==I0)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-mo,s=new DataView(e,mo),a=0;for(;a<i;){let o=s.getUint32(a,!0);a+=4;let l=s.getUint32(a,!0);if(a+=4,l===E0.JSON){let c=new Uint8Array(e,mo+a,o);this.content=n.decode(c)}else if(l===E0.BIN){let c=mo+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},id=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=rt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,s=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(let h in a){let u=od[h]||h.toLowerCase();o[u]=a[h]}for(let h in e.attributes){let u=od[h]||h.toLowerCase();if(a[h]!==void 0){let d=n.accessors[e.attributes[h]],f=oa[d.componentType];c[u]=f.name,l[u]=d.normalized===!0}}return t.getDependency("bufferView",s).then(function(h){return new Promise(function(u,d){i.decodeDracoFile(h,function(f){for(let x in f.attributes){let g=f.attributes[x],m=l[x];m!==void 0&&(g.normalized=m)}u(f)},o,c,an,d)})})}},sd=class{constructor(){this.name=rt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},rd=class{constructor(){this.name=rt.KHR_MESH_QUANTIZATION}},Hl=class extends ki{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i*3+i;for(let a=0;a!==i;a++)t[a]=n[s+a];return t}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,h=i-t,u=(n-t)/h,d=u*u,f=d*u,x=e*c,g=x-c,m=-2*f+3*d,p=f-d,y=1-m,v=p-d+u;for(let M=0;M!==o;M++){let T=a[g+M+o],_=a[g+M+l]*h,E=a[x+M+o],I=a[x+M]*h;s[M]=y*T+v*_+m*E+p*I}return s}},q_=new nn,ad=class extends Hl{interpolate_(e,t,n,i){let s=super.interpolate_(e,t,n,i);return q_.fromArray(s).normalize().toArray(s),s}},Kn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},oa={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},C0={9728:sn,9729:rn,9984:bc,9985:zr,9986:Gs,9987:ri},R0={33071:Hn,33648:Tr,10497:di},Nu={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},od={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ys={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},X_={CUBICSPLINE:void 0,LINEAR:Ls,STEP:Is},Uu={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function j_(r){return r.DefaultMaterial===void 0&&(r.DefaultMaterial=new xi({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:ii})),r.DefaultMaterial}function lr(r,e,t){for(let n in t.extensions)r[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Ci(r,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(r.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Y_(r,e,t){let n=!1,i=!1,s=!1;for(let c=0,h=e.length;c<h;c++){let u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(s=!0),n&&i&&s)break}if(!n&&!i&&!s)return Promise.resolve(r);let a=[],o=[],l=[];for(let c=0,h=e.length;c<h;c++){let u=e[c];if(n){let d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):r.attributes.position;a.push(d)}if(i){let d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):r.attributes.normal;o.push(d)}if(s){let d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):r.attributes.color;l.push(d)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],d=c[2];return n&&(r.morphAttributes.position=h),i&&(r.morphAttributes.normal=u),s&&(r.morphAttributes.color=d),r.morphTargetsRelative=!0,r})}function K_(r,e){if(r.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)r.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(r.morphTargetInfluences.length===t.length){r.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)r.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function J_(r){let e,t=r.extensions&&r.extensions[rt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+ku(t.attributes):e=r.indices+":"+ku(r.attributes)+":"+r.mode,r.targets!==void 0)for(let n=0,i=r.targets.length;n<i;n++)e+=":"+ku(r.targets[n]);return e}function ku(r){let e="",t=Object.keys(r).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+r[t[n]]+";";return e}function cd(r){switch(r){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Z_(r){return r.search(/\.jpe?g($|\?)/i)>0||r.search(/^data\:image\/jpeg/)===0?"image/jpeg":r.search(/\.webp($|\?)/i)>0||r.search(/^data\:image\/webp/)===0?"image/webp":r.search(/\.ktx2($|\?)/i)>0||r.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var Q_=new Je,ld=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new W_,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,s=!1,a=-1;if(typeof navigator<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let l=o.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,s=o.indexOf("Firefox")>-1,a=s?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||s&&a<98?this.textureLoader=new ks(this.options.manager):this.textureLoader=new Wa(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Br(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][i.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:i.asset,parser:n,userData:{}};return lr(s,o,i),Ci(o,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(let l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,s=t.length;i<s;i++){let a=t[i].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let i=0,s=e.length;i<s;i++){let a=e[i];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),s=(a,o)=>{let l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(let[c,h]of a.children.entries())s(h,o.children[c])};return s(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let s=e(t[i]);s&&n.push(s)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":i=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(s,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[rt.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(s,a){n.load(zi.resolveURL(t.uri,i.path),s,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,s=t.byteOffset||0;return n.slice(s,s+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let a=Nu[i.type],o=oa[i.componentType],l=i.normalized===!0,c=new o(i.count*a);return Promise.resolve(new Gt(c,a,l))}let s=[];return i.bufferView!==void 0?s.push(this.getDependency("bufferView",i.bufferView)):s.push(null),i.sparse!==void 0&&(s.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(s).then(function(a){let o=a[0],l=Nu[i.type],c=oa[i.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,d=i.byteOffset||0,f=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,x=i.normalized===!0,g,m;if(f&&f!==u){let p=Math.floor(d/f),y="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count,v=t.cache.get(y);v||(g=new c(o,p*f,i.count*f/h),v=new Fr(g,f/h),t.cache.add(y,v)),m=new Dr(v,l,d%f/h,x)}else o===null?g=new c(i.count*l):g=new c(o,d,i.count*l),m=new Gt(g,l,x);if(i.sparse!==void 0){let p=Nu.SCALAR,y=oa[i.sparse.indices.componentType],v=i.sparse.indices.byteOffset||0,M=i.sparse.values.byteOffset||0,T=new y(a[1],v,i.sparse.count*p),_=new c(a[2],M,i.sparse.count*l);o!==null&&(m=new Gt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let E=0,I=T.length;E<I;E++){let A=T[E];if(m.setX(A,_[E*l]),l>=2&&m.setY(A,_[E*l+1]),l>=3&&m.setZ(A,_[E*l+2]),l>=4&&m.setW(A,_[E*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=x}return m})}loadTexture(e){let t=this.json,n=this.options,s=t.textures[e].source,a=t.images[s],o=this.textureLoader;if(a.uri){let l=n.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,s,o)}loadTextureImage(e,t,n){let i=this,s=this.json,a=s.textures[e],o=s.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let d=(s.samplers||{})[a.sampler]||{};return h.magFilter=C0[d.magFilter]||rn,h.minFilter=C0[d.minFilter]||ri,h.wrapS=R0[d.wrapS]||di,h.wrapT=R0[d.wrapT]||di,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==sn&&h.minFilter!==rn,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,i=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let a=i.images[e],o=self.URL||self.webkitURL,l=a.uri||"",c=!1;if(a.bufferView!==void 0)l=n.getDependency("bufferView",a.bufferView).then(function(u){c=!0;let d=new Blob([u],{type:a.mimeType});return l=o.createObjectURL(d),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(l).then(function(u){return new Promise(function(d,f){let x=d;t.isImageBitmapLoader===!0&&(x=function(g){let m=new qt(g);m.needsUpdate=!0,d(m)}),t.load(zi.resolveURL(u,s.path),x,void 0,f)})}).then(function(u){return c===!0&&o.revokeObjectURL(l),Ci(u,a),u.userData.mimeType=a.mimeType||Z_(a.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,i){let s=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),s.extensions[rt.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[rt.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let l=s.associations.get(a);a=s.extensions[rt.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),s.associations.set(a,l)}}return i!==void 0&&(a.colorSpace=i),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new Or,wn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new kr,wn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(i||s||a){let o="ClonedMaterial:"+n.uuid+":";i&&(o+="derivative-tangents:"),s&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),s&&(l.vertexColors=!0),a&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return xi}loadMaterial(e){let t=this,n=this.json,i=this.extensions,s=n.materials[e],a,o={},l=s.extensions||{},c=[];if(l[rt.KHR_MATERIALS_UNLIT]){let u=i[rt.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),c.push(u.extendParams(o,s,t))}else{let u=s.pbrMetallicRoughness||{};if(o.color=new ze(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;o.color.setRGB(d[0],d[1],d[2],an),o.opacity=d[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",u.baseColorTexture,Ut)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,o)})))}s.doubleSided===!0&&(o.side=fn);let h=s.alphaMode||Uu.OPAQUE;if(h===Uu.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===Uu.MASK&&(o.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&a!==Dn&&(c.push(t.assignTexture(o,"normalMap",s.normalTexture)),o.normalScale=new nt(1,1),s.normalTexture.scale!==void 0)){let u=s.normalTexture.scale;o.normalScale.set(u,u)}if(s.occlusionTexture!==void 0&&a!==Dn&&(c.push(t.assignTexture(o,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&a!==Dn){let u=s.emissiveFactor;o.emissive=new ze().setRGB(u[0],u[1],u[2],an)}return s.emissiveTexture!==void 0&&a!==Dn&&c.push(t.assignTexture(o,"emissiveMap",s.emissiveTexture,Ut)),Promise.all(c).then(function(){let u=new a(o);return s.name&&(u.name=s.name),Ci(u,s),t.associations.set(u,{materials:e}),s.extensions&&lr(i,u,s),u})}createUniqueName(e){let t=vt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function s(o){return n[rt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return P0(l,o,t)})}let a=[];for(let o=0,l=e.length;o<l;o++){let c=e[o],h=J_(c),u=i[h];if(u)a.push(u.promise);else{let d;c.extensions&&c.extensions[rt.KHR_DRACO_MESH_COMPRESSION]?d=s(c):d=P0(new en,c,t),i[h]={primitive:c,promise:d},a.push(d)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,i=this.extensions,s=n.meshes[e],a=s.primitives,o=[];for(let l=0,c=a.length;l<c;l++){let h=a[l].material===void 0?j_(this.cache):this.getDependency("material",a[l].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let f=0,x=h.length;f<x;f++){let g=h[f],m=a[f],p,y=c[f];if(m.mode===Kn.TRIANGLES||m.mode===Kn.TRIANGLE_STRIP||m.mode===Kn.TRIANGLE_FAN||m.mode===void 0)p=s.isSkinnedMesh===!0?new Xt(g,y):new tn(g,y),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===Kn.TRIANGLE_STRIP?p.geometry=Du(p.geometry,Za):m.mode===Kn.TRIANGLE_FAN&&(p.geometry=Du(p.geometry,Wr));else if(m.mode===Kn.LINES)p=new Ia(g,y);else if(m.mode===Kn.LINE_STRIP)p=new Ns(g,y);else if(m.mode===Kn.LINE_LOOP)p=new La(g,y);else if(m.mode===Kn.POINTS)p=new Fa(g,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&K_(p,s),p.name=t.createUniqueName(s.name||"mesh_"+e),Ci(p,s),m.extensions&&lr(i,p,m),t.assignFinalMaterial(p),u.push(p)}for(let f=0,x=u.length;f<x;f++)t.associations.set(u[f],{meshes:e,primitives:f});if(u.length===1)return s.extensions&&lr(i,u[0],s),u[0];let d=new Vt;s.extensions&&lr(i,d,s),t.associations.set(d,{meshes:e});for(let f=0,x=u.length;f<x;f++)d.add(u[f]);return d})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new zt(Si.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new Bs(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Ci(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,s=t.joints.length;i<s;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let s=i.pop(),a=i,o=[],l=[];for(let c=0,h=a.length;c<h;c++){let u=a[c];if(u){o.push(u);let d=new Je;s!==null&&d.fromArray(s.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new mi(o,l)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],s=i.name?i.name:"animation_"+e,a=[],o=[],l=[],c=[],h=[];for(let u=0,d=i.channels.length;u<d;u++){let f=i.channels[u],x=i.samplers[f.sampler],g=f.target,m=g.node,p=i.parameters!==void 0?i.parameters[x.input]:x.input,y=i.parameters!==void 0?i.parameters[x.output]:x.output;g.node!==void 0&&(a.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",y)),c.push(x),h.push(g))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let d=u[0],f=u[1],x=u[2],g=u[3],m=u[4],p=[];for(let v=0,M=d.length;v<M;v++){let T=d[v],_=f[v],E=x[v],I=g[v],A=m[v];if(T===void 0)continue;T.updateMatrix&&T.updateMatrix();let S=n._createAnimationTracks(T,_,E,I,A);if(S)for(let P=0;P<S.length;P++)p.push(S[P])}let y=new Us(s,void 0,p);return Ci(y,i),y})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(s){let a=n._getNodeRef(n.meshCache,i.mesh,s);return i.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=i.weights.length;l<c;l++)o.morphTargetInfluences[l]=i.weights[l]}),a})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],s=n._loadNodeShallow(e),a=[],o=i.children||[];for(let c=0,h=o.length;c<h;c++)a.push(n.getDependency("node",o[c]));let l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([s,Promise.all(a),l]).then(function(c){let h=c[0],u=c[1],d=c[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,Q_)});for(let f=0,x=u.length;f<x;f++)h.add(u[f]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let s=t.nodes[e],a=s.name?i.createUniqueName(s.name):"",o=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),s.camera!==void 0&&o.push(i.getDependency("camera",s.camera).then(function(c){return i._getNodeRef(i.cameraCache,s.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let h;if(s.isBone===!0?h=new as:c.length>1?h=new Vt:c.length===1?h=c[0]:h=new Et,h!==c[0])for(let u=0,d=c.length;u<d;u++)h.add(c[u]);if(s.name&&(h.userData.name=s.name,h.name=a),Ci(h,s),s.extensions&&lr(n,h,s),s.matrix!==void 0){let u=new Je;u.fromArray(s.matrix),h.applyMatrix4(u)}else s.translation!==void 0&&h.position.fromArray(s.translation),s.rotation!==void 0&&h.quaternion.fromArray(s.rotation),s.scale!==void 0&&h.scale.fromArray(s.scale);if(!i.associations.has(h))i.associations.set(h,{});else if(s.mesh!==void 0&&i.meshCache.refs[s.mesh]>1){let u=i.associations.get(h);i.associations.set(h,{...u})}return i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,s=new Vt;n.name&&(s.name=i.createUniqueName(n.name)),Ci(s,n),n.extensions&&lr(t,s,n);let a=n.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(i.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let h=0,u=l.length;h<u;h++)s.add(l[h]);let c=h=>{let u=new Map;for(let[d,f]of i.associations)(d instanceof wn||d instanceof qt)&&u.set(d,f);return h.traverse(d=>{let f=i.associations.get(d);f!=null&&u.set(d,f)}),u};return i.associations=c(s),s})}_createAnimationTracks(e,t,n,i,s){let a=[],o=e.name?e.name:e.uuid,l=[];ys[s.path]===ys.weights?e.traverse(function(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}):l.push(o);let c;switch(ys[s.path]){case ys.weights:c=gi;break;case ys.rotation:c=bi;break;case ys.translation:case ys.scale:c=yi;break;default:switch(n.itemSize){case 1:c=gi;break;case 2:case 3:default:c=yi;break}break}let h=i.interpolation!==void 0?X_[i.interpolation]:Ls,u=this._getArrayFromAccessor(n);for(let d=0,f=l.length;d<f;d++){let x=new c(l[d]+"."+ys[s.path],t.array,u,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(x),a.push(x)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=cd(t.constructor),i=new Float32Array(t.length);for(let s=0,a=t.length;s<a;s++)i[s]=t[s]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof bi?ad:Hl;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function $_(r,e,t){let n=e.attributes,i=new Fn;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(i.set(new k(l[0],l[1],l[2]),new k(c[0],c[1],c[2])),o.normalized){let h=cd(oa[o.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let s=e.targets;if(s!==void 0){let o=new k,l=new k;for(let c=0,h=s.length;c<h;c++){let u=s[c];if(u.POSITION!==void 0){let d=t.json.accessors[u.POSITION],f=d.min,x=d.max;if(f!==void 0&&x!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(x[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(x[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(x[2]))),d.normalized){let g=cd(oa[d.componentType]);l.multiplyScalar(g)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(o)}r.boundingBox=i;let a=new on;i.getCenter(a.center),a.radius=i.min.distanceTo(i.max)/2,r.boundingSphere=a}function P0(r,e,t){let n=e.attributes,i=[];function s(a,o){return t.getDependency("accessor",a).then(function(l){r.setAttribute(o,l)})}for(let a in n){let o=od[a]||a.toLowerCase();o in r.attributes||i.push(s(n[a],o))}if(e.indices!==void 0&&!r.index){let a=t.getDependency("accessor",e.indices).then(function(o){r.setIndex(o)});i.push(a)}return ot.workingColorSpace!==an&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ot.workingColorSpace}" not supported.`),Ci(r,e),$_(r,e,t),Promise.all(i).then(function(){return e.targets!==void 0?Y_(r,e.targets,t):r})}var L0=(function(){var r="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuikqbeeedddillviebeoweuec:q:Odkr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbol79IV9Rbrq;w8Wqdbk;esezu8Jjjjjbcj;eb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Radz1jjjbhwcj;abad9Uc;WFbGgocjdaocjd6EhDaicefhocbhqdnindndndnaeaq9nmbaDaeaq9RaqaDfae6Egkcsfglcl4cifcd4hxalc9WGgmTmecbhPawcjdfhsaohzinaraz9Rax6mvarazaxfgo9RcK6mvczhlcbhHinalgic9WfgOawcj;cbffhldndndndndnazaOco4fRbbaHcoG4ciGPlbedibkal9cb83ibalcwf9cb83ibxikalaoRblaoRbbgOco4gAaAciSgAE86bbawcj;cbfaifglcGfaoclfaAfgARbbaOcl4ciGgCaCciSgCE86bbalcVfaAaCfgARbbaOcd4ciGgCaCciSgCE86bbalc7faAaCfgARbbaOciGgOaOciSgOE86bbalctfaAaOfgARbbaoRbegOco4gCaCciSgCE86bbalc91faAaCfgARbbaOcl4ciGgCaCciSgCE86bbalc4faAaCfgARbbaOcd4ciGgCaCciSgCE86bbalc93faAaCfgARbbaOciGgOaOciSgOE86bbalc94faAaOfgARbbaoRbdgOco4gCaCciSgCE86bbalc95faAaCfgARbbaOcl4ciGgCaCciSgCE86bbalc96faAaCfgARbbaOcd4ciGgCaCciSgCE86bbalc97faAaCfgARbbaOciGgOaOciSgOE86bbalc98faAaOfgORbbaoRbigoco4gAaAciSgAE86bbalc99faOaAfgORbbaocl4ciGgAaAciSgAE86bbalc9:faOaAfgORbbaocd4ciGgAaAciSgAE86bbalcufaOaAfglRbbaociGgoaociSgoE86bbalaofhoxdkalaoRbwaoRbbgOcl4gAaAcsSgAE86bbawcj;cbfaifglcGfaocwfaAfgARbbaOcsGgOaOcsSgOE86bbalcVfaAaOfgORbbaoRbegAcl4gCaCcsSgCE86bbalc7faOaCfgORbbaAcsGgAaAcsSgAE86bbalctfaOaAfgORbbaoRbdgAcl4gCaCcsSgCE86bbalc91faOaCfgORbbaAcsGgAaAcsSgAE86bbalc4faOaAfgORbbaoRbigAcl4gCaCcsSgCE86bbalc93faOaCfgORbbaAcsGgAaAcsSgAE86bbalc94faOaAfgORbbaoRblgAcl4gCaCcsSgCE86bbalc95faOaCfgORbbaAcsGgAaAcsSgAE86bbalc96faOaAfgORbbaoRbvgAcl4gCaCcsSgCE86bbalc97faOaCfgORbbaAcsGgAaAcsSgAE86bbalc98faOaAfgORbbaoRbogAcl4gCaCcsSgCE86bbalc99faOaCfgORbbaAcsGgAaAcsSgAE86bbalc9:faOaAfgORbbaoRbrgocl4gAaAcsSgAE86bbalcufaOaAfglRbbaocsGgoaocsSgoE86bbalaofhoxekalao8Pbb83bbalcwfaocwf8Pbb83bbaoczfhokdnaiam9pmbaHcdfhHaiczfhlarao9RcL0mekkaiam6mvaoTmvdnakTmbawaPfRbbhHawcj;cbfhlashiakhOinaialRbbgzce4cbazceG9R7aHfgH86bbaiadfhialcefhlaOcufgOmbkkascefhsaohzaPcefgPad9hmbxikkcbc99arao9Radcaadca0ESEhoxlkaoaxad2fhCdnakmbadhlinaoTmlarao9Rax6mlaoaxfhoalcufglmbkaChoxekcbhmawcjdfhAinarao9Rax6miawamfRbbhHawcj;cbfhlaAhiakhOinaialRbbgzce4cbazceG9R7aHfgH86bbaiadfhialcefhlaOcufgOmbkaAcefhAaoaxfhoamcefgmad9hmbkaChokabaqad2fawcjdfakad2z1jjjb8Aawawcjdfakcufad2fadz1jjjb8Aakaqfhqaombkc9:hoxekc9:hokavcj;ebf8Kjjjjbaok;cseHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:jjjjb8AavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhDaicefgqarfhidnaeTmbcmcsawceSEhkcbhxcbhmcbhPcbhwcbhlindnaiaD9nmbc9:hoxikdndnaqRbbgoc;Ve0mbavc;abfalaocu7gscl4fcsGcitfgzydlhrazydbhzdnaocsGgHak9pmbavawasfcsGcdtfydbaxaHEhoaHThsdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkaxasfhxcdhHavawcdtfaoBdbawasfhwcehsalhOxdkdndnaHcsSmbaHc987aHamffcefhoxekaicefhoai8SbbgHcFeGhsdndnaHcu9mmbaohixekaicvfhiascFbGhscrhHdninao8SbbgOcFbGaHtasVhsaOcu9kmeaocefhoaHcrfgHc8J9hmbxdkkaocefhikasce4cbasceG9R7amfhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhHavawcdtfaoBdbcehsawcefhwalhOaohmxekdnaocpe0mbaxcefgHavawaDaocsGfRbbgocl49RcsGcdtfydbaocz6gzEhravawao9RcsGcdtfydbaHazfgAaocsGgHEhoaHThCdndnadcd9hmbabaPcetfgHax87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHaxBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfaxBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgOaxBdlaOarBdbavawazfgwcsGcdtfaoBdbalcefcsGhOawaCfhwaxhzaAaCfhxxekaxcbaiRbbgOEgzaoc;:eSgHfhraOcsGhCaOcl4hAdndnaOcs0mbarcefhoxekarhoavawaA9RcsGcdtfydbhrkdndnaCmbaocefhxxekaohxavawaO9RcsGcdtfydbhokdndnaHTmbaicefhHxekaicdfhHai8SbegscFeGhzdnascu9kmbaicofhXazcFbGhzcrhidninaH8SbbgscFbGaitazVhzascu9kmeaHcefhHaicrfgic8J9hmbkaXhHxekaHcefhHkazce4cbazceG9R7amfgmhzkdndnaAcsSmbaHhsxekaHcefhsaH8SbbgicFeGhrdnaicu9kmbaHcvfhXarcFbGhrcrhidninas8SbbgHcFbGaitarVhraHcu9kmeascefhsaicrfgic8J9hmbkaXhsxekascefhskarce4cbarceG9R7amfgmhrkdndnaCcsSmbashixekascefhias8SbbgocFeGhHdnaocu9kmbascvfhXaHcFbGhHcrhodninai8SbbgscFbGaotaHVhHascu9kmeaicefhiaocrfgoc8J9hmbkaXhixekaicefhikaHce4cbaHceG9R7amfgmhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfazBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgXazBdlaXarBdbavawaOcz6aAcsSVfgwcsGcdtfaoBdbawaCTaCcsSVfhwalcefcsGhOkaqcefhqavc;abfaOcitfgOarBdlaOaoBdbavc;abfalasfcsGcitfgraoBdlarazBdbawcsGhwalaHfcsGhlaPcifgPae6mbkkcbc99aiaDSEhokavc;aef8Kjjjjbaok:flevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk;oiliui99iue99dnaeTmbcbhiabhlindndnJ;Zl81Zalcof8UebgvciV:Y:vgoal8Ueb:YNgrJb;:FSNJbbbZJbbb:;arJbbbb9GEMgw:lJbbb9p9DTmbaw:OhDxekcjjjj94hDkalclf8Uebhqalcdf8UebhkabaiavcefciGfcetfaD87ebdndnaoak:YNgwJb;:FSNJbbbZJbbb:;awJbbbb9GEMgx:lJbbb9p9DTmbax:OhDxekcjjjj94hDkabaiavciGfgkcd7cetfaD87ebdndnaoaq:YNgoJb;:FSNJbbbZJbbb:;aoJbbbb9GEMgx:lJbbb9p9DTmbax:OhDxekcjjjj94hDkabaiavcufciGfcetfaD87ebdndnJbbjZararN:tawawN:taoaoN:tgrJbbbbarJbbbb9GE:rJb;:FSNJbbbZMgr:lJbbb9p9DTmbar:Ohvxekcjjjj94hvkabakcetfav87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkkkebcjwklzNbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuikqbbebeedddilve9Weeeviebeoweuec:q:6dkr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbwl79IV9RbDq:p9sqlbzik9:evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaec:q:yjjbfai86bbaecitc:q1jjbfab8Piw83ibaecefgecjd9hmbkk:N8JlHud97euo978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Rad;8qbbcj;abad9UhlaicefhodnaeTmbadTmbalc;WFbGglcjdalcjd6EhwcbhDinawaeaD9RaDawfae6Egqcsfglc9WGgkci2hxakcethmalcl4cifcd4hPabaDad2fhsakc;ab6hzcbhHincbhOaohAdndninaraA9RaP6meavcj;cbfaOak2fhCaAaPfhocbhidnazmbarao9Rc;Gb6mbcbhlinaCalfhidndndndndnaAalco4fRbbgXciGPlbedibkaipxbbbbbbbbbbbbbbbbpklbxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaiaopbbbpklbaoczfhokdndndndndnaXcd4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklzxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaiaopbbbpklzaoczfhokdndndndndnaXcl4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklaxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaiaopbbbpklaaoczfhokdndndndndnaXco4Plbedibkaipxbbbbbbbbbbbbbbbbpkl8WxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WaoclfaYpQbfaXc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WaocwfaYpQbfaXc:q:yjjbfRbbfhoxekaiaopbbbpkl8Waoczfhokalc;abfhialcjefak0meaihlarao9Rc;Fb0mbkkdnaiak9pmbaici4hlinarao9RcK6miaCaifhXdndndndndnaAaico4fRbbalcoG4ciGPlbedibkaXpxbbbbbbbbbbbbbbbbpkbbxikaXaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkbbaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaXaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkbbaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaXaopbbbpkbbaoczfhokalcdfhlaiczfgiak6mbkkaoTmeaohAaOcefgOclSmdxbkkc9:hoxlkdnakTmbavcjdfaHfhiavaHfpbdbhYcbhXinaiavcj;cbfaXfglpblbgLcep9TaLpxeeeeeeeeeeeeeeeegQp9op9Hp9rgLalakfpblbg8Acep9Ta8AaQp9op9Hp9rg8ApmbzeHdOiAlCvXoQrLgEalamfpblbg3cep9Ta3aQp9op9Hp9rg3alaxfpblbg5cep9Ta5aQp9op9Hp9rg5pmbzeHdOiAlCvXoQrLg8EpmbezHdiOAlvCXorQLgQaQpmbedibedibedibediaYp9UgYp9AdbbaiadfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfglaYaEa8EpmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaladfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfglaYaLa8ApmwKDYq8AkEx3m5P8Es8FgLa3a5pmwKDYq8AkEx3m5P8Es8Fg8ApmbezHdiOAlvCXorQLgQaQpmbedibedibedibedip9UgYp9AdbbaladfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfglaYaLa8ApmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaladfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfhiaXczfgXak6mbkkaHclfgHad6mbkasavcjdfaqad2;8qbbavavcjdfaqcufad2fad;8qbbaqaDfgDae6mbkkcbc99arao9Radcaadca0ESEhokavcj;kbf8Kjjjjbaokwbz:bjjjbk::seHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhDaicefgqarfhidnaeTmbcmcsawceSEhkcbhxcbhmcbhPcbhwcbhlindnaiaD9nmbc9:hoxikdndnaqRbbgoc;Ve0mbavc;abfalaocu7gscl4fcsGcitfgzydlhrazydbhzdnaocsGgHak9pmbavawasfcsGcdtfydbaxaHEhoaHThsdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkaxasfhxcdhHavawcdtfaoBdbawasfhwcehsalhOxdkdndnaHcsSmbaHc987aHamffcefhoxekaicefhoai8SbbgHcFeGhsdndnaHcu9mmbaohixekaicvfhiascFbGhscrhHdninao8SbbgOcFbGaHtasVhsaOcu9kmeaocefhoaHcrfgHc8J9hmbxdkkaocefhikasce4cbasceG9R7amfhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhHavawcdtfaoBdbcehsawcefhwalhOaohmxekdnaocpe0mbaxcefgHavawaDaocsGfRbbgocl49RcsGcdtfydbaocz6gzEhravawao9RcsGcdtfydbaHazfgAaocsGgHEhoaHThCdndnadcd9hmbabaPcetfgHax87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHaxBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfaxBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgOaxBdlaOarBdbavawazfgwcsGcdtfaoBdbalcefcsGhOawaCfhwaxhzaAaCfhxxekaxcbaiRbbgOEgzaoc;:eSgHfhraOcsGhCaOcl4hAdndnaOcs0mbarcefhoxekarhoavawaA9RcsGcdtfydbhrkdndnaCmbaocefhxxekaohxavawaO9RcsGcdtfydbhokdndnaHTmbaicefhHxekaicdfhHai8SbegscFeGhzdnascu9kmbaicofhXazcFbGhzcrhidninaH8SbbgscFbGaitazVhzascu9kmeaHcefhHaicrfgic8J9hmbkaXhHxekaHcefhHkazce4cbazceG9R7amfgmhzkdndnaAcsSmbaHhsxekaHcefhsaH8SbbgicFeGhrdnaicu9kmbaHcvfhXarcFbGhrcrhidninas8SbbgHcFbGaitarVhraHcu9kmeascefhsaicrfgic8J9hmbkaXhsxekascefhskarce4cbarceG9R7amfgmhrkdndnaCcsSmbashixekascefhias8SbbgocFeGhHdnaocu9kmbascvfhXaHcFbGhHcrhodninai8SbbgscFbGaotaHVhHascu9kmeaicefhiaocrfgoc8J9hmbkaXhixekaicefhikaHce4cbaHceG9R7amfgmhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfazBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgXazBdlaXarBdbavawaOcz6aAcsSVfgwcsGcdtfaoBdbawaCTaCcsSVfhwalcefcsGhOkaqcefhqavc;abfaOcitfgOarBdlaOaoBdbavc;abfalasfcsGcitfgraoBdlarazBdbawcsGhwalaHfcsGhlaPcifgPae6mbkkcbc99aiaDSEhokavc;aef8Kjjjjbaok:flevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:wPliuo97eue978Jjjjjbca9Rhiaec98Ghldndnadcl9hmbdnalTmbcbhvabhdinadadpbbbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDpxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbadczfhdavclfgval6mbkkalaeSmeaipxbbbbbbbbbbbbbbbbgqpklbaiabalcdtfgdaeciGglcdtgv;8qbbdnalTmbaiaipblbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDaqp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpklbkadaiav;8qbbskdnalTmbcbhvabhdinadczfgxaxpbbbgopxbbbbbbFFbbbbbbFFgkp9oadpbbbgDaopmbediwDqkzHOAKY8AEgwczp:Reczp:Sep;6egraDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eawczp:Sep;6egwp;Gearp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegrpxb;:FSb;:FSb;:FSb;:FSararp;Meaoaop;Meawaqawamp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFFbbFFbbFFbbFFbbp9oaoawp;Meaqp;Keczp:Rep9qgoarawp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogrpmwDKYqk8AExm35Ps8E8Fp9qpkbbadaDakp9oaoarpmbezHdiOAlvCXorQLp9qpkbbadcafhdavclfgval6mbkkalaeSmbaiaeciGgvcitgdfcbcaad9R;8kbaiabalcitfglad;8qbbdnavTmbaiaipblzgopxbbbbbbFFbbbbbbFFgkp9oaipblbgDaopmbediwDqkzHOAKY8AEgwczp:Reczp:Sep;6egraDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eawczp:Sep;6egwp;Gearp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegrpxb;:FSb;:FSb;:FSb;:FSararp;Meaoaop;Meawaqawamp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFFbbFFbbFFbbFFbbp9oaoawp;Meaqp;Keczp:Rep9qgoarawp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogrpmwDKYqk8AExm35Ps8E8Fp9qpklzaiaDakp9oaoarpmbezHdiOAlvCXorQLp9qpklbkalaiad;8qbbkk;4wllue97euv978Jjjjjbc8W9Rhidnaec98GglTmbcbhvabhoinaiaopbbbgraoczfgwpbbbgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklbaopxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaDakp;Mearp;Keamp9oaqakp;Mearp;Keczp:Rep9qgkpmbezHdiOAlvCXorQLgrp5baipblbpEb:T:j83ibaocwfarp5eaipblbpEe:T:j83ibawaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblbpEd:T:j83ibaocKfakp5eaipblbpEi:T:j83ibaocafhoavclfgval6mbkkdnalaeSmbaiaeciGgvcitgofcbcaao9R;8kbaiabalcitfgwao;8qbbdnavTmbaiaipblbgraipblzgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklaaipxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaDakp;Mearp;Keamp9oaqakp;Mearp;Keczp:Rep9qgkpmbezHdiOAlvCXorQLgrp5baipblapEb:T:j83ibaiarp5eaipblapEe:T:j83iwaiaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblapEd:T:j83izaiakp5eaipblapEi:T:j83iKkawaiao;8qbbkk:Pddiue978Jjjjjbc;ab9Rhidnadcd4ae2glc98GgvTmbcbheabhdinadadpbbbgocwp:Recwp:Sep;6eaocep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbadczfhdaeclfgeav6mbkkdnavalSmbaialciGgecdtgdVcbc;abad9R;8kbaiabavcdtfgvad;8qbbdnaeTmbaiaipblbgocwp:Recwp:Sep;6eaocep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepklbkavaiad;8qbbkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkkebcjwklz:Dbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var i=WebAssembly.validate(t)?o(e):o(r),s,a=WebAssembly.instantiate(i,{}).then(function(p){s=p.instance,s.exports.__wasm_call_ctors()});function o(p){for(var y=new Uint8Array(p.length),v=0;v<p.length;++v){var M=p.charCodeAt(v);y[v]=M>96?M-97:M>64?M-39:M+4}for(var T=0,v=0;v<p.length;++v)y[T++]=y[v]<60?n[y[v]]:(y[v]-60)*64+y[++v];return y.buffer.slice(0,T)}function l(p,y,v,M,T,_,E){var I=p.exports.sbrk,A=M+3&-4,S=I(A*T),P=I(_.length),F=new Uint8Array(p.exports.memory.buffer);F.set(_,P);var U=y(S,M,T,P,_.length);if(U==0&&E&&E(S,A,T),v.set(F.subarray(S,S+M*T)),I(S-I(0)),U!=0)throw new Error("Malformed buffer data: "+U)}var c={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},u=[],d=0;function f(p){var y={object:new Worker(p),pending:0,requests:{}};return y.object.onmessage=function(v){var M=v.data;y.pending-=M.count,y.requests[M.id][M.action](M.value),delete y.requests[M.id]},y}function x(p){for(var y="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(i)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+m.name+";"+l.toString()+m.toString(),v=new Blob([y],{type:"text/javascript"}),M=URL.createObjectURL(v),T=u.length;T<p;++T)u[T]=f(M);for(var T=p;T<u.length;++T)u[T].object.postMessage({});u.length=p,URL.revokeObjectURL(M)}function g(p,y,v,M,T){for(var _=u[0],E=1;E<u.length;++E)u[E].pending<_.pending&&(_=u[E]);return new Promise(function(I,A){var S=new Uint8Array(v),P=++d;_.pending+=p,_.requests[P]={resolve:I,reject:A},_.object.postMessage({id:P,count:p,size:y,source:S,mode:M,filter:T},[S.buffer])})}function m(p){var y=p.data;if(!y.id)return self.close();self.ready.then(function(v){try{var M=new Uint8Array(y.count*y.size);l(v,v.exports[y.mode],M,y.count,y.size,y.source,v.exports[y.filter]),self.postMessage({id:y.id,count:y.count,action:"resolve",value:M},[M.buffer])}catch(T){self.postMessage({id:y.id,count:y.count,action:"reject",value:T})}})}return{ready:a,supported:!0,useWorkers:function(p){x(p)},decodeVertexBuffer:function(p,y,v,M,T){l(s,s.exports.meshopt_decodeVertexBuffer,p,y,v,M,s.exports[c[T]])},decodeIndexBuffer:function(p,y,v,M){l(s,s.exports.meshopt_decodeIndexBuffer,p,y,v,M)},decodeIndexSequence:function(p,y,v,M){l(s,s.exports.meshopt_decodeIndexSequence,p,y,v,M)},decodeGltfBuffer:function(p,y,v,M,T,_){l(s,s.exports[h[T]],p,y,v,M,s.exports[c[_]])},decodeGltfBufferAsync:function(p,y,v,M,T){return u.length>0?g(p,y,v,h[M],c[T]):a.then(function(){var _=new Uint8Array(p*y);return l(s,s.exports[h[M]],_,p,y,v,s.exports[c[T]]),_})}}})();var e1=new Gl().setMeshoptDecoder(L0),t1=new ks;async function F0(r,e){let{scene:t,animations:n}=await e1.loadAsync(e(r+".glb")),i=[];return t.traverse(s=>{if(!(s instanceof Xt))return;let a=s.material;if(r===pu){s.boundingSphere=new on(new k(0,2.1,0),2.53),s.receiveShadow=!["Eyes","Star","Ink","Glass"].includes(a.name),a.name==="Glass"?(a.depthWrite=!1,a.forceSinglePass=!0):s.layers.enable(2);return}if(s.receiveShadow=!0,s.boundingSphere=new on(new k(0,0,90),126),s.frustumCulled=!0,s.layers.enable(2),a.name==="f08_body"&&Tp(s.geometry),a.roughness=.86,a.name.endsWith("opacity")&&(a.alphaTest=.44,a.side=fn),i.push(t1.loadAsync(e(a.name+".webp")).then(o=>{o.colorSpace=Ut,o.anisotropy=4,o.wrapS=o.wrapT=di,a.map=o})),a.name==="m17_body"){let o=document.createElement("canvas");o.width=512,o.height=256;let l=o.getContext("2d");l.textAlign="center",l.textBaseline="middle",l.font="900 188px Georgia",l.lineWidth=13,l.strokeStyle="#dba448",l.strokeText("UCA",256,113),l.fillStyle="#54247f",l.fillText("UCA",256,113),l.font="bold 36px Georgia",l.fillText("B E A R S",256,217);let c=new Da(o);c.colorSpace=Ut,a.onBeforeCompile=h=>{h.uniforms.hoodiePrint={value:c},h.vertexShader=`varying vec3 rest;
`+h.vertexShader.replace("#include <begin_vertex>",`
          #include <begin_vertex>
          rest=position;`),h.fragmentShader=`uniform sampler2D hoodiePrint;varying vec3 rest;
`+h.fragmentShader.replace("#include <map_fragment>",`
          #include <map_fragment>
          vec3 fabric=diffuseColor.rgb;
          float indigo=smoothstep(.014,.085,fabric.b-max(fabric.r,fabric.g)*1.15);
          diffuseColor.rgb=mix(fabric,vec3(.48,.127,.88)*fabric.b,indigo);
          vec2 center=vec2(-rest.x/24.,(rest.z-113.)/12.);
          vec4 label=texture2D(hoodiePrint,center+.5);
          if(rest.y>6. && max(abs(center.x),abs(center.y))<.5){
            diffuseColor.rgb=mix(diffuseColor.rgb,label.rgb*(.35+fabric.r),label.a);
          }`)}}}),await Promise.all(i),{id:r,scene:t,animations:n}}function n1(r){let e=new rl({canvas:r,alpha:!0,antialias:!0});e.setPixelRatio(Math.min(1.6,devicePixelRatio));let t=new Ra,n=new zt(26,1,.1,20),i=new hs(16772572,2.09);i.position.set(2,3,4);let s=new hs(16771796,2.4);s.position.set(-3,3,-3),t.add(i,s,new za(16775420,12826831,1.82));let a=new Vt;t.add(a);let o,l,c;function h(){o&&(a.clear(),l?.stopAllAction(),c=void 0,Fp(o),o=void 0,l=void 0)}function u(f,x,g,m="idle"){if(h(),o=fl(f.scene),o.scale.setScalar(.01),Rp(o,g),a.add(o),m==="idle"&&f.id!=="fwu"&&o.getObjectByName("Bip01_R_Hand")){c=new Vl(a,o,f.id[0]==="f"?"f":"m",g.model.charCodeAt(2)),c.settle(.5);return}l=new qa(o);let p=f.id==="fwu"&&f.animations.length?f:x;l.clipAction(p.animations.find(y=>y.name===m)).play(),l.update(0)}function d(f,x,g){let m=r.clientWidth,p=r.clientHeight;if(m&&p&&o){(r.width!==Math.floor(e.getPixelRatio()*m)||r.height!==Math.floor(e.getPixelRatio()*p))&&e.setSize(m,p,!1),n.aspect=m/p,n.updateProjectionMatrix();let y=x==="full"?.85:x==="face"?1.57:x==="portrait"?1.445:1.321;n.position.set(0,y+.035,x==="full"?Math.max(4.57,1.65/n.aspect):x==="face"?1.015:x==="portrait"?1.98:3.07),n.lookAt(0,y,0),a.rotation.y=f,l?.update(g),c?.update(g),e.render(t,n)}}return{show:u,render:d,dispose(){h(),e.dispose(),e.forceContextLoss()}}}function D0(r,e){let t=n1(r),n=new Map,i=0,s=!1,a=l=>l.scene.traverse(c=>{c instanceof Xt&&(c.skeleton.dispose(),c.geometry.dispose(),c.material.map?.dispose(),c.material.dispose())});function o(l){let c=n.get(l);return c||(c=F0(l,e).catch(h=>{throw n.delete(l),h}),n.set(l,c)),c}return{async show(l){if(s)return!1;let c=++i,h=Ks(l),{body:u,head:d,motion:f}=mu(h);try{let[x,g,m]=await Promise.all([o(u),o(d),o(f),A0(e)]);if(s||c!==i)return!1;let p=Lp(h,[x,g]);return p?(t.show(p,m,h),t.render(-.13,"bust",0),!0):!1}catch{return!1}},render:t.render,dispose(){if(!s){s=!0,t.dispose();for(let l of n.values())l.then(a,()=>{});n.clear()}}}}var i1={arrow:"M4 12h16m-6-6 6 6-6 6",prev:"m15 6-6 6 6 6",next:"m9 6 6 6-6 6",map:"M3 5l6-2 6 2 6-2v16l-6 2-6-2-6 2zM9 3v16m6-14v16",orbit:"M2 15c2 5 23-5 20-7-2-3-23 4-20 7ZM18 12a6 6 0 1 1-12 0 6 6 0 1 1 12 0Z",shirt:"M8 3a4 4 0 0 0 8 0l6 3-2 6-3-1v10H7V11l-3 1-2-6z",close:"M6 6l12 12M18 6 6 18",reset:"M3 4v6h6M4 9a9 9 0 1 1 0 6",turn:"M5 11c-7 3-3 7 7 7 9 0 14-4 7-7M9 15l3 3-3 3M15 6a3 3 0 1 1-6 0 3 3 0 1 1 6 0M7 13a5 4 0 0 1 10 0",location:"M19 10c0 5-7 12-7 12S5 15 5 10a7 7 0 0 1 14 0ZM14 10a2 2 0 1 1-4 0 2 2 0 1 1 4 0"},Ri=r=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+i1[r]+'"/></svg>',s1=new Map([[Ys,"\u672A\u6307\u5B9A \u7F8E\u56FD \u5DF4\u897F \u65E5\u672C \u5C3C\u65E5\u5229\u4E9A \u58A8\u897F\u54E5 \u52A0\u62FF\u5927 \u5370\u5EA6 \u52A0\u7EB3 \u6CD5\u56FD \u6FB3\u5927\u5229\u4E9A \u4E2D\u56FD \u80AF\u5C3C\u4E9A \u97E9\u56FD \u54E5\u4F26\u6BD4\u4E9A \u5FB7\u56FD \u8D8A\u5357 \u571F\u8033\u5176 \u963F\u6839\u5EF7 \u57C3\u53CA \u5370\u5EA6\u5C3C\u897F\u4E9A \u610F\u5927\u5229 \u65B0\u897F\u5170 \u897F\u73ED\u7259 \u82F1\u56FD".split(" ")],[Kr,["\u5B66\u751F","\u6559\u5E08","\u6559\u804C\u5DE5","\u8BBF\u5BA2"]],[Ai,["\u672A\u6307\u5B9A","\u4E9A\u88D4","\u9ED1\u4EBA\u6216\u975E\u88D4\u7F8E\u56FD\u4EBA","\u897F\u73ED\u7259\u88D4\u6216\u62C9\u4E01\u88D4","\u539F\u4F4F\u6C11","\u4E2D\u4E1C\u6216\u5317\u975E\u88D4","\u590F\u5A01\u5937\u539F\u4F4F\u6C11\u6216\u592A\u5E73\u6D0B\u5C9B\u6C11","\u767D\u4EBA","\u591A\u65CF\u88D4","\u81EA\u5B9A\u4E49"]],[eo,["\u539F\u88C5","\u65E5\u5E38\u77ED\u8896","\u725B\u4ED4\u4E0E\u76AE\u9769","\u6821\u56ED\u5939\u514B","\u901A\u52E4\u53E0\u7A7F","\u8FD0\u52A8\u88C5","\u886C\u886B"]],[hl,["\u6807\u51C6","\u8FD0\u52A8\u578B","\u5C0F\u5DE7"]],[dl,["\u539F\u8C8C","\u77ED\u53D1","\u540E\u68B3","\u5377\u53D1","\u4FA7\u5206","\u624E\u53D1\u6216\u77ED\u526A"]],[uu,["\u539F\u8272","\u6821\u56ED\u7D2B","\u82D4\u7EFF","\u8D64\u9676","\u85CF\u84DD","\u6E56\u84DD","\u8D6D\u9EC4"]],[du,["\u539F\u8272","\u6D45\u8272","\u6696\u8272","\u4E2D\u7B49","\u5C0F\u9EA6\u8272","\u6DF1\u8272"]]]),hd=r=>window.virtueCast[r],Wl=r=>String(r).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll('"',"&quot;");window.virtueStudio=()=>({open({person:r,locale:e,initial:t,mode:n,onPaint:i}){return new Promise(s=>{let a=document.createElement("dialog");a.id="virtue",a.setAttribute("aria-label","UCA Virtue"),a.innerHTML='<div class="vVista"></div><div class="vLive"><img alt=""><canvas aria-label="3D character"></canvas></div><div class="vShade"></div><div class="vTop"></div><div class="vIntro"></div><div class="vPicker"></div><div class="vBase"></div>';let o=V=>a.querySelector(V);document.body.append(a);let l=o("canvas"),c=o("img"),h=(V,B)=>e==="zh"?B:V,u=(V,B)=>e==="zh"?s1.get(V)?.[B]??V[B]:V[B],d=Math.max(0,Wi.findIndex(V=>V.model===r?.model)),f=Ks(r||Wi[d]),x=!1,g=Math.floor(d/6),m=-.12,p,y,v=0,M=0,T=!1,_=!1,E=matchMedia("(prefers-reduced-motion:reduce)");function I(V){a.open&&(T&&V-v>32&&!document.hidden&&(p.render(m,_?"full":"bust",E.matches?0:Math.min(.08,(V-v)/1e3)),v=V),y=requestAnimationFrame(I))}let A;l.onpointerdown=V=>{A=V.clientX,l.setPointerCapture(V.pointerId)},l.onpointermove=V=>{A!==void 0&&(m+=(V.clientX-A)*.015,A=V.clientX)},l.onlostpointercapture=()=>{A=void 0};function S(V){cancelAnimationFrame(y),M++,p?.dispose(),a.close(),a.remove(),s(V?{person:Ks(f),locale:e,mode:V}:null)}function P(){c.src=hd("roster-"+f.model+".webp");let V=++M,B=Z=>{M===V&&(T=Z,a.dataset.live=String(Z),c.hidden=Z,l.style.opacity=Z?"1":"0",o(".vError").hidden=Z)};try{p??=D0(l,hd),p.show(f).then(B,()=>B(!1))}catch{B(!1)}}function F(V,B,Z,D=!1){return"<label>"+V+'<select data-field="'+B+'">'+Z.map((b,H)=>'<option value="'+Wl(D?H:b)+'" '+((D?H:b)===f[B]?"selected":"")+">"+Wl(u(Z,H))+"</option>").join("")+"</select></label>"}function U(V,B,Z,D){return'<div class="vChips"><span>'+V+"</span><div>"+Z.map((b,H)=>'<button data-chip="'+B+'" data-n="'+H+'" title="'+u(Z,H)+'" aria-label="'+u(Z,H)+'" style="--shade:'+D[H]+'" aria-pressed="'+(f[B]===H)+'"></button>').join("")+"</div></div>"}function q(){let V=Wi.slice(g*6,g*6+6);o(".vPicker").innerHTML='<div class="vName"><div><strong>'+Wl(f.name)+"</strong><span>"+u(Kr,Kr.indexOf(f.role))+" \xB7 "+u(eo,f.style||0)+'</span></div><button id="vEdit">'+Ri(x?"reset":"shirt")+h(x?"Reset":"Customize",x?"\u6062\u590D\u9ED8\u8BA4":"\u6362\u88C5\u4E0E\u8D44\u6599")+'</button></div><div class="vRail"><button id="vPrev" aria-label="'+h("Previous characters","\u4E0A\u4E00\u7EC4")+'">'+Ri("prev")+'</button><div class="vFaces">'+V.map((B,Z)=>'<button data-slot="'+(g*6+Z)+'" aria-label="'+B.name+'" title="'+B.name+'" aria-pressed="'+(g*6+Z===d)+'"><img alt="" src="'+hd("roster-"+B.model+".webp")+'"></button>').join("")+'</div><button id="vNext" aria-label="'+h("Next characters","\u4E0B\u4E00\u7EC4")+'">'+Ri("next")+'</button></div><div class="vFoot"><button id="vTurn">'+Ri("turn")+h(_?"Portrait":"Full outfit",_?"\u534A\u8EAB":"\u5168\u8EAB")+'</button><small class="vError" hidden>'+h("3D preview unavailable","\u6682\u7528\u89D2\u8272\u7167\u7247")+"</small><span>"+h("Cast","\u89D2\u8272")+"\u3000"+(g+1)+" / "+Math.ceil(Wi.length/6)+"</span></div>"}function X(){a.lang=e,a.dataset.edit=String(x),o(".vTop").innerHTML='<div class="vUca" role="img" aria-label="University of Central Arkansas"></div><div class="vNav">'+(t?'<button data-go="map">'+Ri("map")+h("Atlas","\u6821\u56ED\u5730\u56FE")+'</button><button data-go="orbit">'+Ri("orbit")+h("Skyline","\u7A7A\u4E2D\u73AF\u6E38")+"</button>":"")+'<button id="vLang">'+h("\u4E2D\u6587","English")+"</button>"+(t?"":'<button id="vClose" aria-label="'+h("Cancel","\u53D6\u6D88")+'">'+Ri("close")+"</button>")+"</div>",o(".vIntro").innerHTML=x?'<div class="vEditor"><div class="vHeading"><h2>'+h("Your character","\u4F60\u7684\u89D2\u8272")+'</h2><button id="vDone">'+h("Done","\u5B8C\u6210")+" "+Ri("arrow")+'</button></div><div class="vForm"><label>'+h("Name","\u540D\u5B57")+'<input maxlength="30" id="vName" value="'+Wl(f.name)+'"></label>'+F(h("Campus role","\u8EAB\u4EFD"),"role",Kr)+F(h("Outfit","\u670D\u9970"),"style",eo,!0)+F(h("Hair & face","\u53D1\u578B\u4E0E\u8138\u578B"),"hair",dl,!0)+F(h("Build","\u4F53\u578B"),"shape",hl,!0)+F(h("Home (optional)","\u5BB6\u4E61\uFF08\u9009\u586B\uFF09"),"country",Ys)+F(h("Background (optional)","\u80CC\u666F\uFF08\u9009\u586B\uFF09"),"origin",Ai)+"</div>"+U(h("Fabric","\u670D\u9970\u989C\u8272"),"top",uu,cl)+U(h("Skin tone","\u80A4\u8272"),"tone",du,ll)+"</div>":'<div class="vByline">'+Ri("location")+'Conway, Arkansas</div><h1><small>UCA</small>Virtue<span aria-hidden="true">\u2726</span></h1><p>'+(t?h("Walk or cycle through the University of Central Arkansas. Start at Old Main.","\u4ECE\u4E3B\u697C\u51FA\u53D1\uFF0C\u6B65\u884C\u6216\u9A91\u8F66\u63A2\u7D22\u4E2D\u963F\u80AF\u8272\u5927\u5B66\u3002"):h("Change your look and pick up where you left off.","\u6362\u4E2A\u9020\u578B\uFF0C\u4ECE\u521A\u624D\u7684\u4F4D\u7F6E\u7EE7\u7EED\u63A2\u7D22\u3002"))+'</p><button id="vPlay" autofocus data-go="'+(t?"walk":n)+'">'+(t?h("Enter campus","\u8FDB\u5165\u6821\u56ED"):h("Save and return","\u4FDD\u5B58\u5E76\u8FD4\u56DE"))+Ri("arrow")+"</button>",q(),o(".vBase").innerHTML="<div><kbd>W A S D</kbd> "+h("Move","\u79FB\u52A8")+"<kbd>B</kbd> "+h("Ride","\u9A91\u884C")+"<kbd>M</kbd> "+h("Map","\u5730\u56FE")+"</div><span>"+h("Old Main \xB7 Campus illustration","\u4E3B\u697C \xB7 \u6821\u56ED\u63D2\u753B")+"</span>"}function W(V){d=(V+Wi.length)%Wi.length,g=Math.floor(d/6),f=Ks(Wi[d]),m=-.12,X(),P()}a.onchange=V=>{let B=V.target.dataset.field;B&&(f[B]=["style","hair","shape"].includes(B)?Number(V.target.value):V.target.value,q(),(B==="style"||B==="hair"||B==="shape")&&P())},a.oninput=V=>{V.target.id==="vName"&&(f.name=V.target.value,o(".vName strong").textContent=f.name)},a.onclick=V=>{let B=V.target.closest("button");if(!B)return;let{go:Z,slot:D,chip:b,n:H}=B.dataset;if(Z)return S(Z);if(D!=null)return W(+D);if(b){f[b]=+H;for(let ce of a.querySelectorAll('[data-chip="'+b+'"]'))ce.setAttribute("aria-pressed",String(ce===B));P();return}switch(B.id){case"vEdit":if(x)return W(d);x=!0,X();break;case"vDone":f=Ks(f),x=!1,X(),o("#vPlay").focus();break;case"vClose":S();break;case"vLang":e=h("zh","en"),X();break;case"vNext":case"vPrev":{let ce=Math.ceil(Wi.length/6);g=(g+ce+(B.id==="vNext"?1:-1))%ce,q(),o("#"+B.id).focus();break}case"vTurn":_=!_,q();break}},a.oncancel=V=>{V.preventDefault(),x?(x=!1,X()):S(t?"map":null)},a.onkeydown=V=>{V.stopPropagation(),!V.target.matches("select,input")&&(V.key==="ArrowLeft"||V.key==="ArrowRight")&&(V.preventDefault(),W(d+(V.key==="ArrowLeft"?-1:1)))},X(),a.showModal(),o("#vPlay").focus({preventScroll:!0}),i(),P(),y=requestAnimationFrame(I)})}});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
