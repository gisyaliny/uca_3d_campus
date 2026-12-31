"use strict";(()=>{var Cf=0,$h=1,Rf=2;var eu=1,Pf=2,Ai=3,oi=0,_n=1,pn=2,Ti=0,Ps=1,tu=2,nu=3,iu=4,If=5,as=100,Lf=101,Ff=102,Df=103,Nf=104,Uf=200,kf=201,Of=202,Bf=203,ic=204,sc=205,zf=206,Vf=207,Gf=208,Hf=209,Wf=210,qf=211,Xf=212,jf=213,Yf=214,Pc=0,Ic=1,Lc=2,Is=3,Fc=4,Dc=5,Nc=6,Uc=7,su=0,Kf=1,Jf=2,Wi=0,Zf=1,Qf=2,$f=3,ep=4,tp=5,np=6,ip=7,qh="attached",sp="detached",ru=300,Ws=301,qs=302,kc=303,Oc=304,no=306,gi=1e3,Hn=1001,Ir=1002,rn=1003,Bc=1004;var Xs=1005;var an=1006,qr=1007;var li=1008;var hi=1009,au=1010,ou=1011,Xr=1012,zc=1013,us=1014,jn=1015,js=1016,Vc=1017,Gc=1018,jr=1020,cu=35902,lu=35899,hu=1021,uu=1022,Un=1023,Lr=1026,Yr=1027,Hc=1028,Wc=1029,qc=1030,Xc=1031;var jc=1033,io=33776,so=33777,ro=33778,ao=33779,Yc=35840,Kc=35841,Jc=35842,Zc=35843,Qc=36196,$c=37492,el=37496,tl=37808,nl=37809,il=37810,sl=37811,rl=37812,al=37813,ol=37814,cl=37815,ll=37816,hl=37817,ul=37818,dl=37819,fl=37820,pl=37821,ml=36492,xl=36494,gl=36495,bl=36283,yl=36284,vl=36285,_l=36286,rp=2200,ap=2201,op=2202,Ls=2300,Fs=2301,nc=2302,Cs=2400,Rs=2401,Ta=2402,Ml=2500,cp=2501,du=0,oo=1,Kr=2,lp=3200,hp=3201;var fu=0,up=1,qi="",Ot="srgb",on="srgb-linear",Ea="linear",xt="srgb";var Es=7680;var Xh=519,dp=512,fp=513,pp=514,pu=515,mp=516,xp=517,gp=518,bp=519,rc=35044;var mu="300 es",ri=2e3,Ca=2001;function xu(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function Fr(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function yp(){let r=Fr("canvas");return r.style.display="block",r}var Wd={},Dr=null;function Ra(...r){let e="THREE."+r.shift();Dr?Dr("log",e,...r):console.log(e,...r)}function ze(...r){let e="THREE."+r.shift();Dr?Dr("warn",e,...r):console.warn(e,...r)}function st(...r){let e="THREE."+r.shift();Dr?Dr("error",e,...r):console.error(e,...r)}function Nr(...r){let e=r.join(" ");e in Wd||(Wd[e]=!0,ze(...r))}function vp(r,e,t){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(e,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}var bi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let s=i.indexOf(t);s!==-1&&i.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let s=0,a=i.length;s<a;s++)i[s].call(this,e);e.target=null}}},dn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],qd=1234567,Ma=Math.PI/180,Ds=180/Math.PI;function ai(){let r=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(dn[r&255]+dn[r>>8&255]+dn[r>>16&255]+dn[r>>24&255]+"-"+dn[e&255]+dn[e>>8&255]+"-"+dn[e>>16&15|64]+dn[e>>24&255]+"-"+dn[t&63|128]+dn[t>>8&255]+"-"+dn[t>>16&255]+dn[t>>24&255]+dn[n&255]+dn[n>>8&255]+dn[n>>16&255]+dn[n>>24&255]).toLowerCase()}function nt(r,e,t){return Math.max(e,Math.min(t,r))}function gu(r,e){return(r%e+e)%e}function bm(r,e,t,n,i){return n+(r-e)*(i-n)/(t-e)}function ym(r,e,t){return r!==e?(t-r)/(e-r):0}function Sa(r,e,t){return(1-t)*r+t*e}function vm(r,e,t,n){return Sa(r,e,1-Math.exp(-t*n))}function _m(r,e=1){return e-Math.abs(gu(r,e*2)-e)}function Mm(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*(3-2*r))}function Sm(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*r*(r*(r*6-15)+10))}function wm(r,e){return r+Math.floor(Math.random()*(e-r+1))}function Am(r,e){return r+Math.random()*(e-r)}function Tm(r){return r*(.5-Math.random())}function Em(r){r!==void 0&&(qd=r);let e=qd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Cm(r){return r*Ma}function Rm(r){return r*Ds}function Pm(r){return(r&r-1)===0&&r!==0}function Im(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))}function Lm(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function Fm(r,e,t,n,i){let s=Math.cos,a=Math.sin,o=s(t/2),l=a(t/2),c=s((e+n)/2),h=a((e+n)/2),u=s((e-n)/2),d=a((e-n)/2),f=s((n-e)/2),x=a((n-e)/2);switch(i){case"XYX":r.set(o*h,l*u,l*d,o*c);break;case"YZY":r.set(l*d,o*h,l*u,o*c);break;case"ZXZ":r.set(l*u,l*d,o*h,o*c);break;case"XZX":r.set(o*h,l*x,l*f,o*c);break;case"YXY":r.set(l*f,o*h,l*x,o*c);break;case"ZYZ":r.set(l*x,l*f,o*h,o*c);break;default:ze("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function si(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function mt(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}var Yn={DEG2RAD:Ma,RAD2DEG:Ds,generateUUID:ai,clamp:nt,euclideanModulo:gu,mapLinear:bm,inverseLerp:ym,lerp:Sa,damp:vm,pingpong:_m,smoothstep:Mm,smootherstep:Sm,randInt:wm,randFloat:Am,randFloatSpread:Tm,seededRandom:Em,degToRad:Cm,radToDeg:Rm,isPowerOfTwo:Pm,ceilPowerOfTwo:Im,floorPowerOfTwo:Lm,setQuaternionFromProperEuler:Fm,normalize:mt,denormalize:si},Be=class r{constructor(e=0,t=0){r.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(nt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*i+e.x,this.y=s*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},sn=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],d=s[a+0],f=s[a+1],x=s[a+2],g=s[a+3];if(o<=0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(o>=1){e[t+0]=d,e[t+1]=f,e[t+2]=x,e[t+3]=g;return}if(u!==g||l!==d||c!==f||h!==x){let m=l*d+c*f+h*x+u*g;m<0&&(d=-d,f=-f,x=-x,g=-g,m=-m);let p=1-o;if(m<.9995){let y=Math.acos(m),v=Math.sin(y);p=Math.sin(p*y)/v,o=Math.sin(o*y)/v,l=l*p+d*o,c=c*p+f*o,h=h*p+x*o,u=u*p+g*o}else{l=l*p+d*o,c=c*p+f*o,h=h*p+x*o,u=u*p+g*o;let y=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=y,c*=y,h*=y,u*=y}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,s,a){let o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=s[a],d=s[a+1],f=s[a+2],x=s[a+3];return e[t]=o*x+h*u+l*f-c*d,e[t+1]=l*x+h*d+c*u-o*f,e[t+2]=c*x+h*f+o*d-l*u,e[t+3]=h*x-o*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),u=o(s/2),d=l(n/2),f=l(i/2),x=l(s/2);switch(a){case"XYZ":this._x=d*h*u+c*f*x,this._y=c*f*u-d*h*x,this._z=c*h*x+d*f*u,this._w=c*h*u-d*f*x;break;case"YXZ":this._x=d*h*u+c*f*x,this._y=c*f*u-d*h*x,this._z=c*h*x-d*f*u,this._w=c*h*u+d*f*x;break;case"ZXY":this._x=d*h*u-c*f*x,this._y=c*f*u+d*h*x,this._z=c*h*x+d*f*u,this._w=c*h*u-d*f*x;break;case"ZYX":this._x=d*h*u-c*f*x,this._y=c*f*u+d*h*x,this._z=c*h*x-d*f*u,this._w=c*h*u+d*f*x;break;case"YZX":this._x=d*h*u+c*f*x,this._y=c*f*u+d*h*x,this._z=c*h*x-d*f*u,this._w=c*h*u-d*f*x;break;case"XZY":this._x=d*h*u-c*f*x,this._y=c*f*u-d*h*x,this._z=c*h*x+d*f*u,this._w=c*h*u+d*f*x;break;default:ze("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(s-c)*f,this._z=(a-i)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(i+a)/f,this._z=(s+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(s-c)/f,this._x=(i+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-i)/f,this._x=(s+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(nt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+i*c-s*l,this._y=i*h+a*l+s*o-n*c,this._z=s*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t<=0)return this;if(t>=1)return this.copy(e);let n=e._x,i=e._y,s=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,i=-i,s=-s,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class r{constructor(e=0,t=0,n=0){r.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Xd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Xd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*i-o*n),h=2*(o*t-s*i),u=2*(s*n-a*t);return this.x=t+l*c+a*u-o*h,this.y=n+l*h+o*c-s*u,this.z=i+l*u+s*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this.z=nt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this.z=nt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=i*l-s*o,this.y=s*a-n*l,this.z=n*o-i*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return mh.copy(this).projectOnVector(e),this.sub(mh)}reflect(e){return this.sub(mh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(nt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},mh=new U,Xd=new sn,$e=class r{constructor(e,t,n,i,s,a,o,l,c){r.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,a,o,l,c)}set(e,t,n,i,s,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=i,h[2]=o,h[3]=t,h[4]=s,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],x=n[8],g=i[0],m=i[3],p=i[6],y=i[1],v=i[4],M=i[7],A=i[2],_=i[5],E=i[8];return s[0]=a*g+o*y+l*A,s[3]=a*m+o*v+l*_,s[6]=a*p+o*M+l*E,s[1]=c*g+h*y+u*A,s[4]=c*m+h*v+u*_,s[7]=c*p+h*M+u*E,s[2]=d*g+f*y+x*A,s[5]=d*m+f*v+x*_,s[8]=d*p+f*M+x*E,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*s*h+n*o*l+i*s*c-i*a*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,d=o*l-h*s,f=c*s-a*l,x=t*u+n*d+i*f;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/x;return e[0]=u*g,e[1]=(i*c-h*n)*g,e[2]=(o*n-i*a)*g,e[3]=d*g,e[4]=(h*t-i*l)*g,e[5]=(i*s-o*t)*g,e[6]=f*g,e[7]=(n*l-c*t)*g,e[8]=(a*t-n*s)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-i*c,i*l,-i*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(xh.makeScale(e,t)),this}rotate(e){return this.premultiply(xh.makeRotation(-e)),this}translate(e,t){return this.premultiply(xh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},xh=new $e,jd=new $e().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Yd=new $e().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Dm(){let r={enabled:!0,workingColorSpace:on,spaces:{},convert:function(i,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===xt&&(i.r=Bi(i.r),i.g=Bi(i.g),i.b=Bi(i.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===xt&&(i.r=Pr(i.r),i.g=Pr(i.g),i.b=Pr(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===qi?Ea:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,a){return i.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,s){return Nr("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),r.workingToColorSpace(i,s)},toWorkingColorSpace:function(i,s){return Nr("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),r.colorSpaceToWorking(i,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return r.define({[on]:{primaries:e,whitePoint:n,transfer:Ea,toXYZ:jd,fromXYZ:Yd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ot},outputColorSpaceConfig:{drawingBufferColorSpace:Ot}},[Ot]:{primaries:e,whitePoint:n,transfer:xt,toXYZ:jd,fromXYZ:Yd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ot}}}),r}var ot=Dm();function Bi(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function Pr(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var xr,ac=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{xr===void 0&&(xr=Fr("canvas")),xr.width=e.width,xr.height=e.height;let i=xr.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=xr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Fr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let a=0;a<s.length;a++)s[a]=Bi(s[a]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Bi(t[n]/255)*255):t[n]=Bi(t[n]);return{data:t,width:e.width,height:e.height}}else return ze("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Nm=0,Ur=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Nm++}),this.uuid=ai(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?s.push(gh(i[a].image)):s.push(gh(i[a]))}else s=gh(i);n.url=s}return t||(e.images[this.uuid]=n),n}};function gh(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?ac.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(ze("Texture: Unable to serialize Texture."),{})}var Um=0,bh=new U,Yt=class r extends bi{constructor(e=r.DEFAULT_IMAGE,t=r.DEFAULT_MAPPING,n=Hn,i=Hn,s=an,a=li,o=Un,l=hi,c=r.DEFAULT_ANISOTROPY,h=qi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Um++}),this.uuid=ai(),this.name="",this.source=new Ur(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Be(0,0),this.repeat=new Be(1,1),this.center=new Be(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $e,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(bh).x}get height(){return this.source.getSize(bh).y}get depth(){return this.source.getSize(bh).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){ze(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){ze(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ru)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case gi:e.x=e.x-Math.floor(e.x);break;case Hn:e.x=e.x<0?0:1;break;case Ir:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case gi:e.y=e.y-Math.floor(e.y);break;case Hn:e.y=e.y<0?0:1;break;case Ir:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Yt.DEFAULT_IMAGE=null;Yt.DEFAULT_MAPPING=ru;Yt.DEFAULT_ANISOTROPY=1;var ft=class r{constructor(e=0,t=0,n=0,i=1){r.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,s,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],x=l[9],g=l[2],m=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-g)<.01&&Math.abs(x-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+g)<.1&&Math.abs(x+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(c+1)/2,M=(f+1)/2,A=(p+1)/2,_=(h+d)/4,E=(u+g)/4,R=(x+m)/4;return v>M&&v>A?v<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(v),i=_/n,s=E/n):M>A?M<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(M),n=_/i,s=R/i):A<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(A),n=E/s,i=R/s),this.set(n,i,s,t),this}let y=Math.sqrt((m-x)*(m-x)+(u-g)*(u-g)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(m-x)/y,this.y=(u-g)/y,this.z=(d-h)/y,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this.z=nt(this.z,e.z,t.z),this.w=nt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this.z=nt(this.z,e,t),this.w=nt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},oc=class extends bi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:an,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ft(0,0,e,t),this.scissorTest=!1,this.viewport=new ft(0,0,e,t);let i={width:e,height:t,depth:n.depth},s=new Yt(i);this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:an,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new Ur(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},yi=class extends oc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Pa=class extends Yt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=rn,this.minFilter=rn,this.wrapR=Hn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var cc=class extends Yt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=rn,this.minFilter=rn,this.wrapR=Hn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Dn=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ti.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ti.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ti.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,ti):ti.fromBufferAttribute(s,a),ti.applyMatrix4(e.matrixWorld),this.expandByPoint(ti);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Io.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Io.copy(n.boundingBox)),Io.applyMatrix4(e.matrixWorld),this.union(Io)}let i=e.children;for(let s=0,a=i.length;s<a;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ti),ti.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(pa),Lo.subVectors(this.max,pa),gr.subVectors(e.a,pa),br.subVectors(e.b,pa),yr.subVectors(e.c,pa),$i.subVectors(br,gr),es.subVectors(yr,br),Ss.subVectors(gr,yr);let t=[0,-$i.z,$i.y,0,-es.z,es.y,0,-Ss.z,Ss.y,$i.z,0,-$i.x,es.z,0,-es.x,Ss.z,0,-Ss.x,-$i.y,$i.x,0,-es.y,es.x,0,-Ss.y,Ss.x,0];return!yh(t,gr,br,yr,Lo)||(t=[1,0,0,0,1,0,0,0,1],!yh(t,gr,br,yr,Lo))?!1:(Fo.crossVectors($i,es),t=[Fo.x,Fo.y,Fo.z],yh(t,gr,br,yr,Lo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ti).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ti).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Fi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Fi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Fi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Fi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Fi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Fi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Fi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Fi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Fi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Fi=[new U,new U,new U,new U,new U,new U,new U,new U],ti=new U,Io=new Dn,gr=new U,br=new U,yr=new U,$i=new U,es=new U,Ss=new U,pa=new U,Lo=new U,Fo=new U,ws=new U;function yh(r,e,t,n,i){for(let s=0,a=r.length-3;s<=a;s+=3){ws.fromArray(r,s);let o=i.x*Math.abs(ws.x)+i.y*Math.abs(ws.y)+i.z*Math.abs(ws.z),l=e.dot(ws),c=t.dot(ws),h=n.dot(ws);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var km=new Dn,ma=new U,vh=new U,Kt=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):km.setFromPoints(e).getCenter(n);let i=0;for(let s=0,a=e.length;s<a;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ma.subVectors(e,this.center);let t=ma.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(ma,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(vh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ma.copy(e.center).add(vh)),this.expandByPoint(ma.copy(e.center).sub(vh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Di=new U,_h=new U,Do=new U,ts=new U,Mh=new U,No=new U,Sh=new U,Ns=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Di)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Di.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Di.copy(this.origin).addScaledVector(this.direction,t),Di.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){_h.copy(e).add(t).multiplyScalar(.5),Do.copy(t).sub(e).normalize(),ts.copy(this.origin).sub(_h);let s=e.distanceTo(t)*.5,a=-this.direction.dot(Do),o=ts.dot(this.direction),l=-ts.dot(Do),c=ts.lengthSq(),h=Math.abs(1-a*a),u,d,f,x;if(h>0)if(u=a*l-o,d=a*o-l,x=s*h,u>=0)if(d>=-x)if(d<=x){let g=1/h;u*=g,d*=g,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=s,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-s,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-x?(u=Math.max(0,-(-a*s+o)),d=u>0?-s:Math.min(Math.max(-s,-l),s),f=-u*u+d*(d+2*l)+c):d<=x?(u=0,d=Math.min(Math.max(-s,-l),s),f=d*(d+2*l)+c):(u=Math.max(0,-(a*s+o)),d=u>0?s:Math.min(Math.max(-s,-l),s),f=-u*u+d*(d+2*l)+c);else d=a>0?-s:s,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(_h).addScaledVector(Do,d),f}intersectSphere(e,t){Di.subVectors(e.center,this.origin);let n=Di.dot(this.direction),i=Di.dot(Di)-n*n,s=e.radius*e.radius;if(i>s)return null;let a=Math.sqrt(s-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,s,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,i=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,i=(e.min.x-d.x)*c),h>=0?(s=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(s=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||s>i||((s>n||isNaN(n))&&(n=s),(a<i||isNaN(i))&&(i=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Di)!==null}intersectTriangle(e,t,n,i,s){Mh.subVectors(t,e),No.subVectors(n,e),Sh.crossVectors(Mh,No);let a=this.direction.dot(Sh),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;ts.subVectors(this.origin,e);let l=o*this.direction.dot(No.crossVectors(ts,No));if(l<0)return null;let c=o*this.direction.dot(Mh.cross(ts));if(c<0||l+c>a)return null;let h=-o*ts.dot(Sh);return h<0?null:this.at(h/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ze=class r{constructor(e,t,n,i,s,a,o,l,c,h,u,d,f,x,g,m){r.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,a,o,l,c,h,u,d,f,x,g,m)}set(e,t,n,i,s,a,o,l,c,h,u,d,f,x,g,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=s,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=x,p[11]=g,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/vr.setFromMatrixColumn(e,0).length(),s=1/vr.setFromMatrixColumn(e,1).length(),a=1/vr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let d=a*h,f=a*u,x=o*h,g=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+x*c,t[5]=d-g*c,t[9]=-o*l,t[2]=g-d*c,t[6]=x+f*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*h,f=l*u,x=c*h,g=c*u;t[0]=d+g*o,t[4]=x*o-f,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=f*o-x,t[6]=g+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*h,f=l*u,x=c*h,g=c*u;t[0]=d-g*o,t[4]=-a*u,t[8]=x+f*o,t[1]=f+x*o,t[5]=a*h,t[9]=g-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*h,f=a*u,x=o*h,g=o*u;t[0]=l*h,t[4]=x*c-f,t[8]=d*c+g,t[1]=l*u,t[5]=g*c+d,t[9]=f*c-x,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,f=a*c,x=o*l,g=o*c;t[0]=l*h,t[4]=g-d*u,t[8]=x*u+f,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*u+x,t[10]=d-g*u}else if(e.order==="XZY"){let d=a*l,f=a*c,x=o*l,g=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+g,t[5]=a*h,t[9]=f*u-x,t[2]=x*u-f,t[6]=o*h,t[10]=g*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Om,e,Bm)}lookAt(e,t,n){let i=this.elements;return Ln.subVectors(e,t),Ln.lengthSq()===0&&(Ln.z=1),Ln.normalize(),ns.crossVectors(n,Ln),ns.lengthSq()===0&&(Math.abs(n.z)===1?Ln.x+=1e-4:Ln.z+=1e-4,Ln.normalize(),ns.crossVectors(n,Ln)),ns.normalize(),Uo.crossVectors(Ln,ns),i[0]=ns.x,i[4]=Uo.x,i[8]=Ln.x,i[1]=ns.y,i[5]=Uo.y,i[9]=Ln.y,i[2]=ns.z,i[6]=Uo.z,i[10]=Ln.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],x=n[2],g=n[6],m=n[10],p=n[14],y=n[3],v=n[7],M=n[11],A=n[15],_=i[0],E=i[4],R=i[8],w=i[12],S=i[1],I=i[5],F=i[9],O=i[13],q=i[2],Y=i[6],j=i[10],z=i[14],B=i[3],K=i[7],D=i[11],b=i[15];return s[0]=a*_+o*S+l*q+c*B,s[4]=a*E+o*I+l*Y+c*K,s[8]=a*R+o*F+l*j+c*D,s[12]=a*w+o*O+l*z+c*b,s[1]=h*_+u*S+d*q+f*B,s[5]=h*E+u*I+d*Y+f*K,s[9]=h*R+u*F+d*j+f*D,s[13]=h*w+u*O+d*z+f*b,s[2]=x*_+g*S+m*q+p*B,s[6]=x*E+g*I+m*Y+p*K,s[10]=x*R+g*F+m*j+p*D,s[14]=x*w+g*O+m*z+p*b,s[3]=y*_+v*S+M*q+A*B,s[7]=y*E+v*I+M*Y+A*K,s[11]=y*R+v*F+M*j+A*D,s[15]=y*w+v*O+M*z+A*b,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],x=e[3],g=e[7],m=e[11],p=e[15];return x*(+s*l*u-i*c*u-s*o*d+n*c*d+i*o*f-n*l*f)+g*(+t*l*f-t*c*d+s*a*d-i*a*f+i*c*h-s*l*h)+m*(+t*c*u-t*o*f-s*a*u+n*a*f+s*o*h-n*c*h)+p*(-i*o*h-t*l*u+t*o*d+i*a*u-n*a*d+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],x=e[12],g=e[13],m=e[14],p=e[15],y=u*m*c-g*d*c+g*l*f-o*m*f-u*l*p+o*d*p,v=x*d*c-h*m*c-x*l*f+a*m*f+h*l*p-a*d*p,M=h*g*c-x*u*c+x*o*f-a*g*f-h*o*p+a*u*p,A=x*u*l-h*g*l-x*o*d+a*g*d+h*o*m-a*u*m,_=t*y+n*v+i*M+s*A;if(_===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/_;return e[0]=y*E,e[1]=(g*d*s-u*m*s-g*i*f+n*m*f+u*i*p-n*d*p)*E,e[2]=(o*m*s-g*l*s+g*i*c-n*m*c-o*i*p+n*l*p)*E,e[3]=(u*l*s-o*d*s-u*i*c+n*d*c+o*i*f-n*l*f)*E,e[4]=v*E,e[5]=(h*m*s-x*d*s+x*i*f-t*m*f-h*i*p+t*d*p)*E,e[6]=(x*l*s-a*m*s-x*i*c+t*m*c+a*i*p-t*l*p)*E,e[7]=(a*d*s-h*l*s+h*i*c-t*d*c-a*i*f+t*l*f)*E,e[8]=M*E,e[9]=(x*u*s-h*g*s-x*n*f+t*g*f+h*n*p-t*u*p)*E,e[10]=(a*g*s-x*o*s+x*n*c-t*g*c-a*n*p+t*o*p)*E,e[11]=(h*o*s-a*u*s-h*n*c+t*u*c+a*n*f-t*o*f)*E,e[12]=A*E,e[13]=(h*g*i-x*u*i+x*n*d-t*g*d-h*n*m+t*u*m)*E,e[14]=(x*o*i-a*g*i-x*n*l+t*g*l+a*n*m-t*o*m)*E,e[15]=(a*u*i-h*o*i+h*n*l-t*u*l-a*n*d+t*o*d)*E,this}scale(e){let t=this.elements,n=e.x,i=e.y,s=e.z;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,a=e.x,o=e.y,l=e.z,c=s*a,h=s*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,a){return this.set(1,n,s,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,h=a+a,u=o+o,d=s*c,f=s*h,x=s*u,g=a*h,m=a*u,p=o*u,y=l*c,v=l*h,M=l*u,A=n.x,_=n.y,E=n.z;return i[0]=(1-(g+p))*A,i[1]=(f+M)*A,i[2]=(x-v)*A,i[3]=0,i[4]=(f-M)*_,i[5]=(1-(d+p))*_,i[6]=(m+y)*_,i[7]=0,i[8]=(x+v)*E,i[9]=(m-y)*E,i[10]=(1-(d+g))*E,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,s=vr.set(i[0],i[1],i[2]).length(),a=vr.set(i[4],i[5],i[6]).length(),o=vr.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),e.x=i[12],e.y=i[13],e.z=i[14],ni.copy(this);let c=1/s,h=1/a,u=1/o;return ni.elements[0]*=c,ni.elements[1]*=c,ni.elements[2]*=c,ni.elements[4]*=h,ni.elements[5]*=h,ni.elements[6]*=h,ni.elements[8]*=u,ni.elements[9]*=u,ni.elements[10]*=u,t.setFromRotationMatrix(ni),n.x=s,n.y=a,n.z=o,this}makePerspective(e,t,n,i,s,a,o=ri,l=!1){let c=this.elements,h=2*s/(t-e),u=2*s/(n-i),d=(t+e)/(t-e),f=(n+i)/(n-i),x,g;if(l)x=s/(a-s),g=a*s/(a-s);else if(o===ri)x=-(a+s)/(a-s),g=-2*a*s/(a-s);else if(o===Ca)x=-a/(a-s),g=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,s,a,o=ri,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-i),d=-(t+e)/(t-e),f=-(n+i)/(n-i),x,g;if(l)x=1/(a-s),g=a/(a-s);else if(o===ri)x=-2/(a-s),g=-(a+s)/(a-s);else if(o===Ca)x=-1/(a-s),g=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=x,c[14]=g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},vr=new U,ni=new Ze,Om=new U(0,0,0),Bm=new U(1,1,1),ns=new U,Uo=new U,Ln=new U,Kd=new Ze,Jd=new sn,ci=class r{constructor(e=0,t=0,n=0,i=r.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,s=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(nt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-nt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(nt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-nt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(nt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-nt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:ze("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Kd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Kd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Jd.setFromEuler(this),this.setFromQuaternion(Jd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ci.DEFAULT_ORDER="XYZ";var Ia=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},zm=0,Zd=new U,_r=new sn,Ni=new Ze,ko=new U,xa=new U,Vm=new U,Gm=new sn,Qd=new U(1,0,0),$d=new U(0,1,0),ef=new U(0,0,1),tf={type:"added"},Hm={type:"removed"},Mr={type:"childadded",child:null},wh={type:"childremoved",child:null},Rt=class r extends bi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:zm++}),this.uuid=ai(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let e=new U,t=new ci,n=new sn,i=new U(1,1,1);function s(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ze},normalMatrix:{value:new $e}}),this.matrix=new Ze,this.matrixWorld=new Ze,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ia,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return _r.setFromAxisAngle(e,t),this.quaternion.multiply(_r),this}rotateOnWorldAxis(e,t){return _r.setFromAxisAngle(e,t),this.quaternion.premultiply(_r),this}rotateX(e){return this.rotateOnAxis(Qd,e)}rotateY(e){return this.rotateOnAxis($d,e)}rotateZ(e){return this.rotateOnAxis(ef,e)}translateOnAxis(e,t){return Zd.copy(e).applyQuaternion(this.quaternion),this.position.add(Zd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Qd,e)}translateY(e){return this.translateOnAxis($d,e)}translateZ(e){return this.translateOnAxis(ef,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ni.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ko.copy(e):ko.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),xa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ni.lookAt(xa,ko,this.up):Ni.lookAt(ko,xa,this.up),this.quaternion.setFromRotationMatrix(Ni),i&&(Ni.extractRotation(i.matrixWorld),_r.setFromRotationMatrix(Ni),this.quaternion.premultiply(_r.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(st("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(tf),Mr.child=e,this.dispatchEvent(Mr),Mr.child=null):st("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Hm),wh.child=e,this.dispatchEvent(wh),wh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ni.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ni.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ni),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(tf),Mr.child=e,this.dispatchEvent(Mr),Mr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xa,e,Vm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xa,Gm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];s(e.shapes,u)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));i.material=o}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(s(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),f=a(e.animations),x=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),x.length>0&&(n.nodes=x)}return n.object=i,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};Rt.DEFAULT_UP=new U(0,1,0);Rt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Rt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ii=new U,Ui=new U,Ah=new U,ki=new U,Sr=new U,wr=new U,nf=new U,Th=new U,Eh=new U,Ch=new U,Rh=new ft,Ph=new ft,Ih=new ft,rs=class r{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),ii.subVectors(e,t),i.cross(ii);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(e,t,n,i,s){ii.subVectors(i,t),Ui.subVectors(n,t),Ah.subVectors(e,t);let a=ii.dot(ii),o=ii.dot(Ui),l=ii.dot(Ah),c=Ui.dot(Ui),h=Ui.dot(Ah),u=a*c-o*o;if(u===0)return s.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,x=(a*h-o*l)*d;return s.set(1-f-x,x,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,ki)===null?!1:ki.x>=0&&ki.y>=0&&ki.x+ki.y<=1}static getInterpolation(e,t,n,i,s,a,o,l){return this.getBarycoord(e,t,n,i,ki)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,ki.x),l.addScaledVector(a,ki.y),l.addScaledVector(o,ki.z),l)}static getInterpolatedAttribute(e,t,n,i,s,a){return Rh.setScalar(0),Ph.setScalar(0),Ih.setScalar(0),Rh.fromBufferAttribute(e,t),Ph.fromBufferAttribute(e,n),Ih.fromBufferAttribute(e,i),a.setScalar(0),a.addScaledVector(Rh,s.x),a.addScaledVector(Ph,s.y),a.addScaledVector(Ih,s.z),a}static isFrontFacing(e,t,n,i){return ii.subVectors(n,t),Ui.subVectors(e,t),ii.cross(Ui).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ii.subVectors(this.c,this.b),Ui.subVectors(this.a,this.b),ii.cross(Ui).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return r.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return r.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return r.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return r.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return r.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,s=this.c,a,o;Sr.subVectors(i,n),wr.subVectors(s,n),Th.subVectors(e,n);let l=Sr.dot(Th),c=wr.dot(Th);if(l<=0&&c<=0)return t.copy(n);Eh.subVectors(e,i);let h=Sr.dot(Eh),u=wr.dot(Eh);if(h>=0&&u<=h)return t.copy(i);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(n).addScaledVector(Sr,a);Ch.subVectors(e,s);let f=Sr.dot(Ch),x=wr.dot(Ch);if(x>=0&&f<=x)return t.copy(s);let g=f*c-l*x;if(g<=0&&c>=0&&x<=0)return o=c/(c-x),t.copy(n).addScaledVector(wr,o);let m=h*x-f*u;if(m<=0&&u-h>=0&&f-x>=0)return nf.subVectors(s,i),o=(u-h)/(u-h+(f-x)),t.copy(i).addScaledVector(nf,o);let p=1/(m+g+d);return a=g*p,o=d*p,t.copy(n).addScaledVector(Sr,a).addScaledVector(wr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},_p={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},is={h:0,s:0,l:0},Oo={h:0,s:0,l:0};function Lh(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+(e-r)*6*t:t<1/2?e:t<2/3?r+(e-r)*6*(2/3-t):r}var He=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ot){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ot.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=ot.workingColorSpace){return this.r=e,this.g=t,this.b=n,ot.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=ot.workingColorSpace){if(e=gu(e,1),t=nt(t,0,1),n=nt(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=Lh(a,s,e+1/3),this.g=Lh(a,s,e),this.b=Lh(a,s,e-1/3)}return ot.colorSpaceToWorking(this,i),this}setStyle(e,t=Ot){function n(s){s!==void 0&&parseFloat(s)<1&&ze("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:ze("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);ze("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ot){let n=_p[e.toLowerCase()];return n!==void 0?this.setHex(n,t):ze("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Bi(e.r),this.g=Bi(e.g),this.b=Bi(e.b),this}copyLinearToSRGB(e){return this.r=Pr(e.r),this.g=Pr(e.g),this.b=Pr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ot){return ot.workingToColorSpace(fn.copy(this),e),Math.round(nt(fn.r*255,0,255))*65536+Math.round(nt(fn.g*255,0,255))*256+Math.round(nt(fn.b*255,0,255))}getHexString(e=Ot){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ot.workingColorSpace){ot.workingToColorSpace(fn.copy(this),t);let n=fn.r,i=fn.g,s=fn.b,a=Math.max(n,i,s),o=Math.min(n,i,s),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(i-s)/u+(i<s?6:0);break;case i:l=(s-n)/u+2;break;case s:l=(n-i)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=ot.workingColorSpace){return ot.workingToColorSpace(fn.copy(this),t),e.r=fn.r,e.g=fn.g,e.b=fn.b,e}getStyle(e=Ot){ot.workingToColorSpace(fn.copy(this),e);let t=fn.r,n=fn.g,i=fn.b;return e!==Ot?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(is),this.setHSL(is.h+e,is.s+t,is.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(is),e.getHSL(Oo);let n=Sa(is.h,Oo.h,t),i=Sa(is.s,Oo.s,t),s=Sa(is.l,Oo.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},fn=new He;He.NAMES=_p;var Wm=0,An=class extends bi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Wm++}),this.uuid=ai(),this.name="",this.type="Material",this.blending=Ps,this.side=oi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ic,this.blendDst=sc,this.blendEquation=as,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new He(0,0,0),this.blendAlpha=0,this.depthFunc=Is,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Xh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Es,this.stencilZFail=Es,this.stencilZPass=Es,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){ze(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){ze(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ps&&(n.blending=this.blending),this.side!==oi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ic&&(n.blendSrc=this.blendSrc),this.blendDst!==sc&&(n.blendDst=this.blendDst),this.blendEquation!==as&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Is&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Xh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Es&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Es&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Es&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(t){let s=i(e.textures),a=i(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Nn=class extends An{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new He(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ci,this.combine=su,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Vt=new U,Bo=new Be,qm=0,Wt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:qm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=rc,this.updateRanges=[],this.gpuType=jn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Bo.fromBufferAttribute(this,t),Bo.applyMatrix3(e),this.setXY(t,Bo.x,Bo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Vt.fromBufferAttribute(this,t),Vt.applyMatrix3(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Vt.fromBufferAttribute(this,t),Vt.applyMatrix4(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Vt.fromBufferAttribute(this,t),Vt.applyNormalMatrix(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Vt.fromBufferAttribute(this,t),Vt.transformDirection(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=si(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=mt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=si(t,this.array)),t}setX(e,t){return this.normalized&&(t=mt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=si(t,this.array)),t}setY(e,t){return this.normalized&&(t=mt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=si(t,this.array)),t}setZ(e,t){return this.normalized&&(t=mt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=si(t,this.array)),t}setW(e,t){return this.normalized&&(t=mt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=mt(t,this.array),n=mt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=mt(t,this.array),n=mt(n,this.array),i=mt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e*=this.itemSize,this.normalized&&(t=mt(t,this.array),n=mt(n,this.array),i=mt(i,this.array),s=mt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==rc&&(e.usage=this.usage),e}};var Us=class extends Wt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var La=class extends Wt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var lt=class extends Wt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Xm=0,Gn=new Ze,Fh=new Rt,Ar=new U,Fn=new Dn,ga=new Dn,tn=new U,Dt=class r extends bi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Xm++}),this.uuid=ai(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(xu(e)?La:Us)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new $e().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Gn.makeRotationFromQuaternion(e),this.applyMatrix4(Gn),this}rotateX(e){return Gn.makeRotationX(e),this.applyMatrix4(Gn),this}rotateY(e){return Gn.makeRotationY(e),this.applyMatrix4(Gn),this}rotateZ(e){return Gn.makeRotationZ(e),this.applyMatrix4(Gn),this}translate(e,t,n){return Gn.makeTranslation(e,t,n),this.applyMatrix4(Gn),this}scale(e,t,n){return Gn.makeScale(e,t,n),this.applyMatrix4(Gn),this}lookAt(e){return Fh.lookAt(e),Fh.updateMatrix(),this.applyMatrix4(Fh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ar).negate(),this.translate(Ar.x,Ar.y,Ar.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,s=e.length;i<s;i++){let a=e[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new lt(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}e.length>t.count&&ze("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Dn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){st("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let s=t[n];Fn.setFromBufferAttribute(s),this.morphTargetsRelative?(tn.addVectors(this.boundingBox.min,Fn.min),this.boundingBox.expandByPoint(tn),tn.addVectors(this.boundingBox.max,Fn.max),this.boundingBox.expandByPoint(tn)):(this.boundingBox.expandByPoint(Fn.min),this.boundingBox.expandByPoint(Fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&st('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Kt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){st("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){let n=this.boundingSphere.center;if(Fn.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];ga.setFromBufferAttribute(o),this.morphTargetsRelative?(tn.addVectors(Fn.min,ga.min),Fn.expandByPoint(tn),tn.addVectors(Fn.max,ga.max),Fn.expandByPoint(tn)):(Fn.expandByPoint(ga.min),Fn.expandByPoint(ga.max))}Fn.getCenter(n);let i=0;for(let s=0,a=e.count;s<a;s++)tn.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(tn));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)tn.fromBufferAttribute(o,c),l&&(Ar.fromBufferAttribute(e,c),tn.add(Ar)),i=Math.max(i,n.distanceToSquared(tn))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&st('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){st("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Wt(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let R=0;R<n.count;R++)o[R]=new U,l[R]=new U;let c=new U,h=new U,u=new U,d=new Be,f=new Be,x=new Be,g=new U,m=new U;function p(R,w,S){c.fromBufferAttribute(n,R),h.fromBufferAttribute(n,w),u.fromBufferAttribute(n,S),d.fromBufferAttribute(s,R),f.fromBufferAttribute(s,w),x.fromBufferAttribute(s,S),h.sub(c),u.sub(c),f.sub(d),x.sub(d);let I=1/(f.x*x.y-x.x*f.y);isFinite(I)&&(g.copy(h).multiplyScalar(x.y).addScaledVector(u,-f.y).multiplyScalar(I),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-x.x).multiplyScalar(I),o[R].add(g),o[w].add(g),o[S].add(g),l[R].add(m),l[w].add(m),l[S].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let R=0,w=y.length;R<w;++R){let S=y[R],I=S.start,F=S.count;for(let O=I,q=I+F;O<q;O+=3)p(e.getX(O+0),e.getX(O+1),e.getX(O+2))}let v=new U,M=new U,A=new U,_=new U;function E(R){A.fromBufferAttribute(i,R),_.copy(A);let w=o[R];v.copy(w),v.sub(A.multiplyScalar(A.dot(w))).normalize(),M.crossVectors(_,w);let I=M.dot(l[R])<0?-1:1;a.setXYZW(R,v.x,v.y,v.z,I)}for(let R=0,w=y.length;R<w;++R){let S=y[R],I=S.start,F=S.count;for(let O=I,q=I+F;O<q;O+=3)E(e.getX(O+0)),E(e.getX(O+1)),E(e.getX(O+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Wt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let i=new U,s=new U,a=new U,o=new U,l=new U,c=new U,h=new U,u=new U;if(e)for(let d=0,f=e.count;d<f;d+=3){let x=e.getX(d+0),g=e.getX(d+1),m=e.getX(d+2);i.fromBufferAttribute(t,x),s.fromBufferAttribute(t,g),a.fromBufferAttribute(t,m),h.subVectors(a,s),u.subVectors(i,s),h.cross(u),o.fromBufferAttribute(n,x),l.fromBufferAttribute(n,g),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)i.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,s),u.subVectors(i,s),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)tn.fromBufferAttribute(e,t),tn.normalize(),e.setXYZ(t,tn.x,tn.y,tn.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,x=0;for(let g=0,m=l.length;g<m;g++){o.isInterleavedBufferAttribute?f=l[g]*o.data.stride+o.offset:f=l[g]*h;for(let p=0;p<h;p++)d[x++]=c[f++]}return new Wt(d,h,u)}if(this.index===null)return ze("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new r,n=this.index.array,i=this.attributes;for(let o in i){let l=i[o],c=e(l,n);t.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=e(d,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(i[l]=h,s=!0)}s&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(t))}let s=e.morphAttributes;for(let c in s){let h=[],u=s[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},sf=new Ze,As=new Ns,zo=new Kt,rf=new U,Vo=new U,Go=new U,Ho=new U,Dh=new U,Wo=new U,af=new U,qo=new U,nn=class extends Rt{constructor(e=new Dt,t=new Nn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){let o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let o=this.morphTargetInfluences;if(s&&o){Wo.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=o[l],u=s[l];h!==0&&(Dh.fromBufferAttribute(u,e),a?Wo.addScaledVector(Dh,h):Wo.addScaledVector(Dh.sub(t),h))}t.add(Wo)}return t}raycast(e,t){let n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),zo.copy(n.boundingSphere),zo.applyMatrix4(s),As.copy(e.ray).recast(e.near),!(zo.containsPoint(As.origin)===!1&&(As.intersectSphere(zo,rf)===null||As.origin.distanceToSquared(rf)>(e.far-e.near)**2))&&(sf.copy(s).invert(),As.copy(e.ray).applyMatrix4(sf),!(n.boundingBox!==null&&As.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,As)))}_computeIntersections(e,t,n){let i,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,d=s.groups,f=s.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,g=d.length;x<g;x++){let m=d[x],p=a[m.materialIndex],y=Math.max(m.start,f.start),v=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let M=y,A=v;M<A;M+=3){let _=o.getX(M),E=o.getX(M+1),R=o.getX(M+2);i=Xo(this,p,e,n,c,h,u,_,E,R),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let x=Math.max(0,f.start),g=Math.min(o.count,f.start+f.count);for(let m=x,p=g;m<p;m+=3){let y=o.getX(m),v=o.getX(m+1),M=o.getX(m+2);i=Xo(this,a,e,n,c,h,u,y,v,M),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let x=0,g=d.length;x<g;x++){let m=d[x],p=a[m.materialIndex],y=Math.max(m.start,f.start),v=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let M=y,A=v;M<A;M+=3){let _=M,E=M+1,R=M+2;i=Xo(this,p,e,n,c,h,u,_,E,R),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let x=Math.max(0,f.start),g=Math.min(l.count,f.start+f.count);for(let m=x,p=g;m<p;m+=3){let y=m,v=m+1,M=m+2;i=Xo(this,a,e,n,c,h,u,y,v,M),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}};function jm(r,e,t,n,i,s,a,o){let l;if(e.side===_n?l=n.intersectTriangle(a,s,i,!0,o):l=n.intersectTriangle(i,s,a,e.side===oi,o),l===null)return null;qo.copy(o),qo.applyMatrix4(r.matrixWorld);let c=t.ray.origin.distanceTo(qo);return c<t.near||c>t.far?null:{distance:c,point:qo.clone(),object:r}}function Xo(r,e,t,n,i,s,a,o,l,c){r.getVertexPosition(o,Vo),r.getVertexPosition(l,Go),r.getVertexPosition(c,Ho);let h=jm(r,e,t,n,Vo,Go,Ho,af);if(h){let u=new U;rs.getBarycoord(af,Vo,Go,Ho,u),i&&(h.uv=rs.getInterpolatedAttribute(i,o,l,c,u,new Be)),s&&(h.uv1=rs.getInterpolatedAttribute(s,o,l,c,u,new Be)),a&&(h.normal=rs.getInterpolatedAttribute(a,o,l,c,u,new U),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new U,materialIndex:0};rs.getNormal(Vo,Go,Ho,d.normal),h.face=d,h.barycoord=u}return h}var cn=class r extends Dt{constructor(e=1,t=1,n=1,i=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:a};let o=this;i=Math.floor(i),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;x("z","y","x",-1,-1,n,t,e,a,s,0),x("z","y","x",1,-1,n,t,-e,a,s,1),x("x","z","y",1,1,e,n,t,i,a,2),x("x","z","y",1,-1,e,n,-t,i,a,3),x("x","y","z",1,-1,e,t,n,i,s,4),x("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new lt(c,3)),this.setAttribute("normal",new lt(h,3)),this.setAttribute("uv",new lt(u,2));function x(g,m,p,y,v,M,A,_,E,R,w){let S=M/E,I=A/R,F=M/2,O=A/2,q=_/2,Y=E+1,j=R+1,z=0,B=0,K=new U;for(let D=0;D<j;D++){let b=D*I-O;for(let N=0;N<Y;N++){let te=N*S-F;K[g]=te*y,K[m]=b*v,K[p]=q,c.push(K.x,K.y,K.z),K[g]=0,K[m]=0,K[p]=_>0?1:-1,h.push(K.x,K.y,K.z),u.push(N/E),u.push(1-D/R),z+=1}}for(let D=0;D<R;D++)for(let b=0;b<E;b++){let N=d+b+Y*D,te=d+b+Y*(D+1),ne=d+(b+1)+Y*(D+1),we=d+(b+1)+Y*D;l.push(N,te,we),l.push(te,ne,we),B+=6}o.addGroup(f,B,w),f+=B,d+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Ys(r){let e={};for(let t in r){e[t]={};for(let n in r[t]){let i=r[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(ze("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function mn(r){let e={};for(let t=0;t<r.length;t++){let n=Ys(r[t]);for(let i in n)e[i]=n[i]}return e}function Ym(r){let e=[];for(let t=0;t<r.length;t++)e.push(r[t].clone());return e}function bu(r){let e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ot.workingColorSpace}var Mp={clone:Ys,merge:mn},Km=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Jm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Wn=class extends An{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Km,this.fragmentShader=Jm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ys(e.uniforms),this.uniformsGroups=Ym(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?t.uniforms[i]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[i]={type:"m4",value:a.toArray()}:t.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Fa=class extends Rt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ze,this.projectionMatrix=new Ze,this.projectionMatrixInverse=new Ze,this.coordinateSystem=ri,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ss=new U,of=new Be,cf=new Be,Gt=class extends Fa{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ds*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ma*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ds*2*Math.atan(Math.tan(Ma*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ss.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ss.x,ss.y).multiplyScalar(-e/ss.z),ss.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ss.x,ss.y).multiplyScalar(-e/ss.z)}getViewSize(e,t){return this.getViewBounds(e,of,cf),t.subVectors(cf,of)}setViewOffset(e,t,n,i,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ma*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*i/l,t-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Tr=-90,Er=1,lc=class extends Rt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Gt(Tr,Er,e,t);i.layers=this.layers,this.add(i);let s=new Gt(Tr,Er,e,t);s.layers=this.layers,this.add(s);let a=new Gt(Tr,Er,e,t);a.layers=this.layers,this.add(a);let o=new Gt(Tr,Er,e,t);o.layers=this.layers,this.add(o);let l=new Gt(Tr,Er,e,t);l.layers=this.layers,this.add(l);let c=new Gt(Tr,Er,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,s,a,o,l]=t;for(let c of t)this.remove(c);if(e===ri)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ca)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,s),e.setRenderTarget(n,1,i),e.render(t,a),e.setRenderTarget(n,2,i),e.render(t,o),e.setRenderTarget(n,3,i),e.render(t,l),e.setRenderTarget(n,4,i),e.render(t,c),n.texture.generateMipmaps=g,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},Da=class extends Yt{constructor(e=[],t=Ws,n,i,s,a,o,l,c,h){super(e,t,n,i,s,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},hc=class extends yi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Da(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new cn(5,5,5),s=new Wn({name:"CubemapFromEquirect",uniforms:Ys(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:_n,blending:Ti});s.uniforms.tEquirect.value=t;let a=new nn(i,s),o=t.minFilter;return t.minFilter===li&&(t.minFilter=an),new lc(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(s)}},Ht=class extends Rt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Zm={type:"move"},kr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ht,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ht,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ht,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let g of e.hand.values()){let m=t.getJointPose(g,n),p=this._getHandJoint(c,g);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,x=.005;c.inputState.pinching&&d>f+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Zm)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ht;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var Na=class extends Rt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ci,this.environmentIntensity=1,this.environmentRotation=new ci,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Or=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=rc,this.updateRanges=[],this.version=0,this.uuid=ai()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,s=this.stride;i<s;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ai()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ai()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},vn=new U,Br=class r{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)vn.fromBufferAttribute(this,t),vn.applyMatrix4(e),this.setXYZ(t,vn.x,vn.y,vn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)vn.fromBufferAttribute(this,t),vn.applyNormalMatrix(e),this.setXYZ(t,vn.x,vn.y,vn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)vn.fromBufferAttribute(this,t),vn.transformDirection(e),this.setXYZ(t,vn.x,vn.y,vn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=si(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=mt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=mt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=si(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=si(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=si(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=si(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=mt(t,this.array),n=mt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=mt(t,this.array),n=mt(n,this.array),i=mt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=mt(t,this.array),n=mt(n,this.array),i=mt(i,this.array),s=mt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=s,this}clone(e){if(e===void 0){Ra("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return new Wt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new r(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Ra("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var lf=new U,hf=new ft,uf=new ft,Qm=new U,df=new Ze,jo=new U,Nh=new Kt,ff=new Ze,Uh=new Ns,qt=class extends nn{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=qh,this.bindMatrix=new Ze,this.bindMatrixInverse=new Ze,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Dn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,jo),this.boundingBox.expandByPoint(jo)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Kt),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,jo),this.boundingSphere.expandByPoint(jo)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Nh.copy(this.boundingSphere),Nh.applyMatrix4(i),e.ray.intersectsSphere(Nh)!==!1&&(ff.copy(i).invert(),Uh.copy(e.ray).applyMatrix4(ff),!(this.boundingBox!==null&&Uh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Uh)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new ft,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===qh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===sp?this.bindMatrixInverse.copy(this.bindMatrix).invert():ze("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;hf.fromBufferAttribute(i.attributes.skinIndex,e),uf.fromBufferAttribute(i.attributes.skinWeight,e),lf.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let s=0;s<4;s++){let a=uf.getComponent(s);if(a!==0){let o=hf.getComponent(s);df.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(Qm.copy(lf).applyMatrix4(df),a)}}return t.applyMatrix4(this.bindMatrixInverse)}},os=class extends Rt{constructor(){super(),this.isBone=!0,this.type="Bone"}},zr=class extends Yt{constructor(e=null,t=1,n=1,i,s,a,o,l,c=rn,h=rn,u,d){super(null,a,o,l,c,h,i,s,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},pf=new Ze,$m=new Ze,ks=class r{constructor(e=[],t=[]){this.uuid=ai(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){ze("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Ze)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Ze;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let s=0,a=e.length;s<a;s++){let o=e[s]?e[s].matrixWorld:$m;pf.multiplyMatrices(o,t[s]),pf.toArray(n,s*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new r(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new zr(t,e,e,Un,jn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let s=e.bones[n],a=t[s];a===void 0&&(ze("Skeleton: No bone found with UUID:",s),a=new os),this.bones.push(a),this.boneInverses.push(new Ze().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,s=t.length;i<s;i++){let a=t[i];e.bones.push(a.uuid);let o=n[i];e.boneInverses.push(o.toArray())}return e}},cs=class extends Wt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Cr=new Ze,mf=new Ze,Yo=[],xf=new Dn,ex=new Ze,ba=new nn,ya=new Kt,Ua=class extends nn{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new cs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,ex)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Dn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Cr),xf.copy(e.boundingBox).applyMatrix4(Cr),this.boundingBox.union(xf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Kt),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Cr),ya.copy(e.boundingSphere).applyMatrix4(Cr),this.boundingSphere.union(ya)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,a=e*s+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(ba.geometry=this.geometry,ba.material=this.material,ba.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ya.copy(this.boundingSphere),ya.applyMatrix4(n),e.ray.intersectsSphere(ya)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,Cr),mf.multiplyMatrices(n,Cr),ba.matrixWorld=mf,ba.raycast(e,Yo);for(let a=0,o=Yo.length;a<o;a++){let l=Yo[a];l.instanceId=s,l.object=this,t.push(l)}Yo.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new cs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new zr(new Float32Array(i*this.count),i,this.count,Hc,jn));let s=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=i*e;s[l]=o,s.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},kh=new U,tx=new U,nx=new $e,mi=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=kh.subVectors(n,t).cross(tx.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(kh),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||nx.getNormalMatrix(e),i=this.coplanarPoint(kh).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ts=new Kt,ix=new Be(.5,.5),Ko=new U,Vr=class{constructor(e=new mi,t=new mi,n=new mi,i=new mi,s=new mi,a=new mi){this.planes=[e,t,n,i,s,a]}set(e,t,n,i,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ri,n=!1){let i=this.planes,s=e.elements,a=s[0],o=s[1],l=s[2],c=s[3],h=s[4],u=s[5],d=s[6],f=s[7],x=s[8],g=s[9],m=s[10],p=s[11],y=s[12],v=s[13],M=s[14],A=s[15];if(i[0].setComponents(c-a,f-h,p-x,A-y).normalize(),i[1].setComponents(c+a,f+h,p+x,A+y).normalize(),i[2].setComponents(c+o,f+u,p+g,A+v).normalize(),i[3].setComponents(c-o,f-u,p-g,A-v).normalize(),n)i[4].setComponents(l,d,m,M).normalize(),i[5].setComponents(c-l,f-d,p-m,A-M).normalize();else if(i[4].setComponents(c-l,f-d,p-m,A-M).normalize(),t===ri)i[5].setComponents(c+l,f+d,p+m,A+M).normalize();else if(t===Ca)i[5].setComponents(l,d,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ts.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ts.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ts)}intersectsSprite(e){Ts.center.set(0,0,0);let t=ix.distanceTo(e.center);return Ts.radius=.7071067811865476+t,Ts.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ts)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Ko.x=i.normal.x>0?e.max.x:e.min.x,Ko.y=i.normal.y>0?e.max.y:e.min.y,Ko.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Ko)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Gr=class extends An{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new He(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},uc=new U,dc=new U,gf=new Ze,va=new Ns,Jo=new Kt,Oh=new U,bf=new U,Os=class extends Rt{constructor(e=new Dt,t=new Gr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,s=t.count;i<s;i++)uc.fromBufferAttribute(t,i-1),dc.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=uc.distanceTo(dc);e.setAttribute("lineDistance",new lt(n,1))}else ze("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Jo.copy(n.boundingSphere),Jo.applyMatrix4(i),Jo.radius+=s,e.ray.intersectsSphere(Jo)===!1)return;gf.copy(i).invert(),va.copy(e.ray).applyMatrix4(gf);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,a.start),x=Math.min(h.count,a.start+a.count);for(let g=f,m=x-1;g<m;g+=c){let p=h.getX(g),y=h.getX(g+1),v=Zo(this,e,va,l,p,y,g);v&&t.push(v)}if(this.isLineLoop){let g=h.getX(x-1),m=h.getX(f),p=Zo(this,e,va,l,g,m,x-1);p&&t.push(p)}}else{let f=Math.max(0,a.start),x=Math.min(d.count,a.start+a.count);for(let g=f,m=x-1;g<m;g+=c){let p=Zo(this,e,va,l,g,g+1,g);p&&t.push(p)}if(this.isLineLoop){let g=Zo(this,e,va,l,x-1,f,x-1);g&&t.push(g)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){let o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function Zo(r,e,t,n,i,s,a){let o=r.geometry.attributes.position;if(uc.fromBufferAttribute(o,i),dc.fromBufferAttribute(o,s),t.distanceSqToSegment(uc,dc,Oh,bf)>n)return;Oh.applyMatrix4(r.matrixWorld);let c=e.ray.origin.distanceTo(Oh);if(!(c<e.near||c>e.far))return{distance:c,point:bf.clone().applyMatrix4(r.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:r}}var yf=new U,vf=new U,ka=class extends Os{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,s=t.count;i<s;i+=2)yf.fromBufferAttribute(t,i),vf.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+yf.distanceTo(vf);e.setAttribute("lineDistance",new lt(n,1))}else ze("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Oa=class extends Os{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Hr=class extends An{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new He(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},_f=new Ze,jh=new Ns,Qo=new Kt,$o=new U,Ba=class extends Rt{constructor(e=new Dt,t=new Hr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Qo.copy(n.boundingSphere),Qo.applyMatrix4(i),Qo.radius+=s,e.ray.intersectsSphere(Qo)===!1)return;_f.copy(i).invert(),jh.copy(e.ray).applyMatrix4(_f);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let x=d,g=f;x<g;x++){let m=c.getX(x);$o.fromBufferAttribute(u,m),Mf($o,m,l,i,e,t,this)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let x=d,g=f;x<g;x++)$o.fromBufferAttribute(u,x),Mf($o,x,l,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){let o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function Mf(r,e,t,n,i,s,a){let o=jh.distanceSqToPoint(r);if(o<t){let l=new U;jh.closestPointToPoint(r,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;s.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var za=class extends Yt{constructor(e,t,n,i,s,a,o,l,c){super(e,t,n,i,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Va=class extends Yt{constructor(e,t,n=us,i,s,a,o=rn,l=rn,c,h=Lr,u=1){if(h!==Lr&&h!==Yr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,i,s,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ur(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Ga=class extends Yt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var vi=class r extends Dt{constructor(e=1,t=1,n=1,i=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};let c=this;i=Math.floor(i),s=Math.floor(s);let h=[],u=[],d=[],f=[],x=0,g=[],m=n/2,p=0;y(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new lt(u,3)),this.setAttribute("normal",new lt(d,3)),this.setAttribute("uv",new lt(f,2));function y(){let M=new U,A=new U,_=0,E=(t-e)/n;for(let R=0;R<=s;R++){let w=[],S=R/s,I=S*(t-e)+e;for(let F=0;F<=i;F++){let O=F/i,q=O*l+o,Y=Math.sin(q),j=Math.cos(q);A.x=I*Y,A.y=-S*n+m,A.z=I*j,u.push(A.x,A.y,A.z),M.set(Y,E,j).normalize(),d.push(M.x,M.y,M.z),f.push(O,1-S),w.push(x++)}g.push(w)}for(let R=0;R<i;R++)for(let w=0;w<s;w++){let S=g[w][R],I=g[w+1][R],F=g[w+1][R+1],O=g[w][R+1];(e>0||w!==0)&&(h.push(S,I,O),_+=3),(t>0||w!==s-1)&&(h.push(I,F,O),_+=3)}c.addGroup(p,_,0),p+=_}function v(M){let A=x,_=new Be,E=new U,R=0,w=M===!0?e:t,S=M===!0?1:-1;for(let F=1;F<=i;F++)u.push(0,m*S,0),d.push(0,S,0),f.push(.5,.5),x++;let I=x;for(let F=0;F<=i;F++){let q=F/i*l+o,Y=Math.cos(q),j=Math.sin(q);E.x=w*j,E.y=m*S,E.z=w*Y,u.push(E.x,E.y,E.z),d.push(0,S,0),_.x=Y*.5+.5,_.y=j*.5*S+.5,f.push(_.x,_.y),x++}for(let F=0;F<i;F++){let O=A+F,q=I+F;M===!0?h.push(q,q+1,O):h.push(q+1,q,O),R+=3}c.addGroup(p,R,M===!0?1:2),p+=R}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var qn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ze("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),s+=n.distanceTo(i),t.push(s),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,s=n.length,a;t?a=t:a=e*n[s-1];let o=0,l=s-1,c;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),c=n[i]-a,c<0)o=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===a)return i/(s-1);let h=n[i],d=n[i+1]-h,f=(a-h)/d;return(i+f)/(s-1)}getTangent(e,t){let i=e-1e-4,s=e+1e-4;i<0&&(i=0),s>1&&(s=1);let a=this.getPoint(i),o=this.getPoint(s),l=t||(a.isVector2?new Be:new U);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new U,i=[],s=[],a=[],o=new U,l=new Ze;for(let f=0;f<=e;f++){let x=f/e;i[f]=this.getTangentAt(x,new U)}s[0]=new U,a[0]=new U;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],o),a[0].crossVectors(i[0],s[0]);for(let f=1;f<=e;f++){if(s[f]=s[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(i[f-1],i[f]),o.length()>Number.EPSILON){o.normalize();let x=Math.acos(nt(i[f-1].dot(i[f]),-1,1));s[f].applyMatrix4(l.makeRotationAxis(o,x))}a[f].crossVectors(i[f],s[f])}if(t===!0){let f=Math.acos(nt(s[0].dot(s[e]),-1,1));f/=e,i[0].dot(o.crossVectors(s[0],s[e]))>0&&(f=-f);for(let x=1;x<=e;x++)s[x].applyMatrix4(l.makeRotationAxis(i[x],f*x)),a[x].crossVectors(i[x],s[x])}return{tangents:i,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Ha=class extends qn{constructor(e=0,t=0,n=1,i=1,s=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new Be){let n=t,i=Math.PI*2,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(a?s=0:s=i),this.aClockwise===!0&&!a&&(s===i?s=-i:s=s-i);let o=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},fc=class extends Ha{constructor(e,t,n,i,s,a){super(e,t,n,n,i,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function yu(){let r=0,e=0,t=0,n=0;function i(s,a,o,l){r=s,e=o,t=-3*s+3*a-2*o-l,n=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){i(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,h,u){let d=(a-s)/c-(o-s)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,f*=h,i(a,o,d,f)},calc:function(s){let a=s*s,o=a*s;return r+e*s+t*a+n*o}}}var ec=new U,Bh=new yu,zh=new yu,Vh=new yu,Bs=class extends qn{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new U){let n=t,i=this.points,s=i.length,a=(s-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:l===0&&o===s-1&&(o=s-2,l=1);let c,h;this.closed||o>0?c=i[(o-1)%s]:(ec.subVectors(i[0],i[1]).add(i[0]),c=ec);let u=i[o%s],d=i[(o+1)%s];if(this.closed||o+2<s?h=i[(o+2)%s]:(ec.subVectors(i[s-1],i[s-2]).add(i[s-1]),h=ec),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,x=Math.pow(c.distanceToSquared(u),f),g=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);g<1e-4&&(g=1),x<1e-4&&(x=g),m<1e-4&&(m=g),Bh.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,x,g,m),zh.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,x,g,m),Vh.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,x,g,m)}else this.curveType==="catmullrom"&&(Bh.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),zh.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Vh.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(Bh.calc(l),zh.calc(l),Vh.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new U().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Sf(r,e,t,n,i){let s=(n-e)*.5,a=(i-t)*.5,o=r*r,l=r*o;return(2*t-2*n+s+a)*l+(-3*t+3*n-2*s-a)*o+s*r+t}function sx(r,e){let t=1-r;return t*t*e}function rx(r,e){return 2*(1-r)*r*e}function ax(r,e){return r*r*e}function wa(r,e,t,n){return sx(r,e)+rx(r,t)+ax(r,n)}function ox(r,e){let t=1-r;return t*t*t*e}function cx(r,e){let t=1-r;return 3*t*t*r*e}function lx(r,e){return 3*(1-r)*r*r*e}function hx(r,e){return r*r*r*e}function Aa(r,e,t,n,i){return ox(r,e)+cx(r,t)+lx(r,n)+hx(r,i)}var pc=class extends qn{constructor(e=new Be,t=new Be,n=new Be,i=new Be){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new Be){let n=t,i=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(Aa(e,i.x,s.x,a.x,o.x),Aa(e,i.y,s.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},mc=class extends qn{constructor(e=new U,t=new U,n=new U,i=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new U){let n=t,i=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(Aa(e,i.x,s.x,a.x,o.x),Aa(e,i.y,s.y,a.y,o.y),Aa(e,i.z,s.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},xc=class extends qn{constructor(e=new Be,t=new Be){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Be){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Be){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},gc=class extends qn{constructor(e=new U,t=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new U){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},bc=class extends qn{constructor(e=new Be,t=new Be,n=new Be){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Be){let n=t,i=this.v0,s=this.v1,a=this.v2;return n.set(wa(e,i.x,s.x,a.x),wa(e,i.y,s.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Wa=class extends qn{constructor(e=new U,t=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new U){let n=t,i=this.v0,s=this.v1,a=this.v2;return n.set(wa(e,i.x,s.x,a.x),wa(e,i.y,s.y,a.y),wa(e,i.z,s.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},yc=class extends qn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Be){let n=t,i=this.points,s=(i.length-1)*e,a=Math.floor(s),o=s-a,l=i[a===0?a:a-1],c=i[a],h=i[a>i.length-2?i.length-1:a+1],u=i[a>i.length-3?i.length-1:a+2];return n.set(Sf(o,l.x,c.x,h.x,u.x),Sf(o,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new Be().fromArray(i))}return this}},ux=Object.freeze({__proto__:null,ArcCurve:fc,CatmullRomCurve3:Bs,CubicBezierCurve:pc,CubicBezierCurve3:mc,EllipseCurve:Ha,LineCurve:xc,LineCurve3:gc,QuadraticBezierCurve:bc,QuadraticBezierCurve3:Wa,SplineCurve:yc});var ls=class r extends Dt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let s=e/2,a=t/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,u=e/o,d=t/l,f=[],x=[],g=[],m=[];for(let p=0;p<h;p++){let y=p*d-a;for(let v=0;v<c;v++){let M=v*u-s;x.push(M,-y,0),g.push(0,0,1),m.push(v/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let y=0;y<o;y++){let v=y+c*p,M=y+c*(p+1),A=y+1+c*(p+1),_=y+1+c*p;f.push(v,M,_),f.push(M,A,_)}this.setIndex(f),this.setAttribute("position",new lt(x,3)),this.setAttribute("normal",new lt(g,3)),this.setAttribute("uv",new lt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.widthSegments,e.heightSegments)}};var qa=class r extends Dt{constructor(e=1,t=32,n=16,i=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new U,d=new U,f=[],x=[],g=[],m=[];for(let p=0;p<=n;p++){let y=[],v=p/n,M=0;p===0&&a===0?M=.5/t:p===n&&l===Math.PI&&(M=-.5/t);for(let A=0;A<=t;A++){let _=A/t;u.x=-e*Math.cos(i+_*s)*Math.sin(a+v*o),u.y=e*Math.cos(a+v*o),u.z=e*Math.sin(i+_*s)*Math.sin(a+v*o),x.push(u.x,u.y,u.z),d.copy(u).normalize(),g.push(d.x,d.y,d.z),m.push(_+M,1-v),y.push(c++)}h.push(y)}for(let p=0;p<n;p++)for(let y=0;y<t;y++){let v=h[p][y+1],M=h[p][y],A=h[p+1][y],_=h[p+1][y+1];(p!==0||a>0)&&f.push(v,M,_),(p!==n-1||l<Math.PI)&&f.push(M,A,_)}this.setIndex(f),this.setAttribute("position",new lt(x,3)),this.setAttribute("normal",new lt(g,3)),this.setAttribute("uv",new lt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Xa=class r extends Dt{constructor(e=1,t=.4,n=12,i=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:s},n=Math.floor(n),i=Math.floor(i);let a=[],o=[],l=[],c=[],h=new U,u=new U,d=new U;for(let f=0;f<=n;f++)for(let x=0;x<=i;x++){let g=x/i*s,m=f/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(g),u.y=(e+t*Math.cos(m))*Math.sin(g),u.z=t*Math.sin(m),o.push(u.x,u.y,u.z),h.x=e*Math.cos(g),h.y=e*Math.sin(g),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(x/i),c.push(f/n)}for(let f=1;f<=n;f++)for(let x=1;x<=i;x++){let g=(i+1)*f+x-1,m=(i+1)*(f-1)+x-1,p=(i+1)*(f-1)+x,y=(i+1)*f+x;a.push(g,m,y),a.push(m,p,y)}this.setIndex(a),this.setAttribute("position",new lt(o,3)),this.setAttribute("normal",new lt(l,3)),this.setAttribute("uv",new lt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var ja=class r extends Dt{constructor(e=new Wa(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),t=64,n=1,i=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:s};let a=e.computeFrenetFrames(t,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new U,l=new U,c=new Be,h=new U,u=[],d=[],f=[],x=[];g(),this.setIndex(x),this.setAttribute("position",new lt(u,3)),this.setAttribute("normal",new lt(d,3)),this.setAttribute("uv",new lt(f,2));function g(){for(let v=0;v<t;v++)m(v);m(s===!1?t:0),y(),p()}function m(v){h=e.getPointAt(v/t,h);let M=a.normals[v],A=a.binormals[v];for(let _=0;_<=i;_++){let E=_/i*Math.PI*2,R=Math.sin(E),w=-Math.cos(E);l.x=w*M.x+R*A.x,l.y=w*M.y+R*A.y,l.z=w*M.z+R*A.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}function p(){for(let v=1;v<=t;v++)for(let M=1;M<=i;M++){let A=(i+1)*(v-1)+(M-1),_=(i+1)*v+(M-1),E=(i+1)*v+M,R=(i+1)*(v-1)+M;x.push(A,_,R),x.push(_,E,R)}}function y(){for(let v=0;v<=t;v++)for(let M=0;M<=i;M++)c.x=v/t,c.y=M/i,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new r(new ux[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var Xn=class extends An{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new He(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new He(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=fu,this.normalScale=new Be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ci,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Tn=class extends Xn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Be(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return nt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new He(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new He(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new He(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var vc=class extends An{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=lp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},_c=class extends An{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function tc(r,e){return!r||r.constructor===e?r:typeof e.BYTES_PER_ELEMENT=="number"?new e(r):Array.prototype.slice.call(r)}function dx(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function fx(r){function e(i,s){return r[i]-r[s]}let t=r.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function wf(r,e,t){let n=r.length,i=new r.constructor(n);for(let s=0,a=0;a!==n;++s){let o=t[s]*e;for(let l=0;l!==e;++l)i[a++]=r[o+l]}return i}function Sp(r,e,t,n){let i=1,s=r[0];for(;s!==void 0&&s[n]===void 0;)s=r[i++];if(s===void 0)return;let a=s[n];if(a!==void 0)if(Array.isArray(a))do a=s[n],a!==void 0&&(e.push(s.time),t.push(...a)),s=r[i++];while(s!==void 0);else if(a.toArray!==void 0)do a=s[n],a!==void 0&&(e.push(s.time),a.toArray(t,t.length)),s=r[i++];while(s!==void 0);else do a=s[n],a!==void 0&&(e.push(s.time),t.push(a)),s=r[i++];while(s!==void 0)}var zi=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];e:{t:{let a;n:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=i,i=t[++n],e<i)break t}a=t.length;break n}if(!(e>=s)){let o=t[1];e<o&&(n=2,s=o);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=s,s=t[--n-1],e>=s)break t}a=n,n=0;break n}break e}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let a=0;a!==i;++a)t[a]=n[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Mc=class extends zi{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Cs,endingEnd:Cs}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,a=e+1,o=i[s],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case Rs:s=e,o=2*t-n;break;case Ta:s=i.length-2,o=t+i[s]-i[s+1];break;default:s=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Rs:a=e,l=2*n-t;break;case Ta:a=1,l=n+i[1]-i[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,x=(n-t)/(i-t),g=x*x,m=g*x,p=-d*m+2*d*g-d*x,y=(1+d)*m+(-1.5-2*d)*g+(-.5+d)*x+1,v=(-1-f)*m+(1.5+f)*g+.5*x,M=f*m-f*g;for(let A=0;A!==o;++A)s[A]=p*a[h+A]+y*a[c+A]+v*a[l+A]+M*a[u+A];return s}},Ya=class extends zi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(i-t),u=1-h;for(let d=0;d!==o;++d)s[d]=a[c+d]*u+a[l+d]*h;return s}},Sc=class extends zi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},En=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=tc(t,this.TimeBufferType),this.values=tc(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:tc(e.times,Array),values:tc(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Sc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ya(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Mc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ls:t=this.InterpolantFactoryMethodDiscrete;break;case Fs:t=this.InterpolantFactoryMethodLinear;break;case nc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ze("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ls;case this.InterpolantFactoryMethodLinear:return Fs;case this.InterpolantFactoryMethodSmooth:return nc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,s=0,a=i-1;for(;s!==i&&n[s]<e;)++s;for(;a!==-1&&n[a]>t;)--a;if(++a,s!==0||a!==i){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(st("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,s=n.length;s===0&&(st("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){st("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){st("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(i!==void 0&&dx(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){st("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===nc,s=e.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(i)l=!0;else{let u=o*n,d=u-n,f=u+n;for(let x=0;x!==n;++x){let g=t[u+x];if(g!==t[d+x]||g!==t[f+x]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*n,d=a*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++a}}if(s>0){e[a]=e[s];for(let o=s*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};En.prototype.ValueTypeName="";En.prototype.TimeBufferType=Float32Array;En.prototype.ValueBufferType=Float32Array;En.prototype.DefaultInterpolation=Fs;var Vi=class extends En{constructor(e,t,n){super(e,t,n)}};Vi.prototype.ValueTypeName="bool";Vi.prototype.ValueBufferType=Array;Vi.prototype.DefaultInterpolation=Ls;Vi.prototype.InterpolantFactoryMethodLinear=void 0;Vi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ka=class extends En{constructor(e,t,n,i){super(e,t,n,i)}};Ka.prototype.ValueTypeName="color";var _i=class extends En{constructor(e,t,n,i){super(e,t,n,i)}};_i.prototype.ValueTypeName="number";var wc=class extends zi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(i-t),c=e*o;for(let h=c+o;c!==h;c+=4)sn.slerpFlat(s,0,a,c-o,a,c,l);return s}},Mi=class extends En{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new wc(this.times,this.values,this.getValueSize(),e)}};Mi.prototype.ValueTypeName="quaternion";Mi.prototype.InterpolantFactoryMethodSmooth=void 0;var Gi=class extends En{constructor(e,t,n){super(e,t,n)}};Gi.prototype.ValueTypeName="string";Gi.prototype.ValueBufferType=Array;Gi.prototype.DefaultInterpolation=Ls;Gi.prototype.InterpolantFactoryMethodLinear=void 0;Gi.prototype.InterpolantFactoryMethodSmooth=void 0;var Si=class extends En{constructor(e,t,n,i){super(e,t,n,i)}};Si.prototype.ValueTypeName="vector";var zs=class{constructor(e="",t=-1,n=[],i=Ml){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=ai(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(mx(n[a]).scale(i));let s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s.userData=JSON.parse(e.userData||"{}"),s}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let s=0,a=n.length;s!==a;++s)t.push(En.toJSON(n[s]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let s=t.length,a=[];for(let o=0;o<s;o++){let l=[],c=[];l.push((o+s-1)%s,o,(o+1)%s),c.push(0,1,0);let h=fx(l);l=wf(l,1,h),c=wf(c,1,h),!i&&l[0]===0&&(l.push(s),c.push(c[0])),a.push(new _i(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},s=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){let c=e[o],h=c.name.match(s);if(h&&h.length>1){let u=h[1],d=i[u];d||(i[u]=d=[]),d.push(c)}}let a=[];for(let o in i)a.push(this.CreateFromMorphTargetSequence(o,i[o],t,n));return a}static parseAnimation(e,t){if(ze("AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return st("AnimationClip: No animation in JSONLoader data."),null;let n=function(u,d,f,x,g){if(f.length!==0){let m=[],p=[];Sp(f,m,p,x),m.length!==0&&g.push(new u(d,m,p))}},i=[],s=e.name||"default",a=e.fps||30,o=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let u=0;u<c.length;u++){let d=c[u].keys;if(!(!d||d.length===0))if(d[0].morphTargets){let f={},x;for(x=0;x<d.length;x++)if(d[x].morphTargets)for(let g=0;g<d[x].morphTargets.length;g++)f[d[x].morphTargets[g]]=-1;for(let g in f){let m=[],p=[];for(let y=0;y!==d[x].morphTargets.length;++y){let v=d[x];m.push(v.time),p.push(v.morphTarget===g?1:0)}i.push(new _i(".morphTargetInfluence["+g+"]",m,p))}l=f.length*a}else{let f=".bones["+t[u].name+"]";n(Si,f+".position",d,"pos",i),n(Mi,f+".quaternion",d,"rot",i),n(Si,f+".scale",d,"scl",i)}}return i.length===0?null:new this(s,l,i,o)}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let s=this.tracks[n];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function px(r){switch(r.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return _i;case"vector":case"vector2":case"vector3":case"vector4":return Si;case"color":return Ka;case"quaternion":return Mi;case"bool":case"boolean":return Vi;case"string":return Gi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+r)}function mx(r){if(r.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=px(r.type);if(r.times===void 0){let t=[],n=[];Sp(r.keys,t,n,"value"),r.times=t,r.values=n}return e.parse!==void 0?e.parse(r):new e(r.name,r.times,r.values,r.interpolation)}var xi={enabled:!1,files:{},add:function(r,e){this.enabled!==!1&&(this.files[r]=e)},get:function(r){if(this.enabled!==!1)return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}},Ac=class{constructor(e,t,n){let i=this,s=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,s===!1&&i.onStart!==void 0&&i.onStart(h,a,o),s=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],x=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},wp=new Ac,wi=class{constructor(e){this.manager=e!==void 0?e:wp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};wi.DEFAULT_MATERIAL_NAME="__DEFAULT";var Oi={},Yh=class extends Error{constructor(e,t){super(e),this.response=t}},Wr=class extends wi{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=xi.get(`file:${e}`);if(s!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0),s;if(Oi[e]!==void 0){Oi[e].push({onLoad:t,onProgress:n,onError:i});return}Oi[e]=[],Oi[e].push({onLoad:t,onProgress:n,onError:i});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&ze("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=Oi[e],u=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,x=f!==0,g=0,m=new ReadableStream({start(p){y();function y(){u.read().then(({done:v,value:M})=>{if(v)p.close();else{g+=M.byteLength;let A=new ProgressEvent("progress",{lengthComputable:x,loaded:g,total:f});for(let _=0,E=h.length;_<E;_++){let R=h[_];R.onProgress&&R.onProgress(A)}p.enqueue(M),y()}},v=>{p.error(v)})}}});return new Response(m)}else throw new Yh(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o==="")return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(o),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(x=>f.decode(x))}}}).then(c=>{xi.add(`file:${e}`,c);let h=Oi[e];delete Oi[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onLoad&&f.onLoad(c)}}).catch(c=>{let h=Oi[e];if(h===void 0)throw this.manager.itemError(e),c;delete Oi[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Rr=new WeakMap,Tc=class extends wi{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=xi.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0);else{let u=Rr.get(a);u===void 0&&(u=[],Rr.set(a,u)),u.push({onLoad:t,onError:i})}return a}let o=Fr("img");function l(){h(),t&&t(this);let u=Rr.get(this)||[];for(let d=0;d<u.length;d++){let f=u[d];f.onLoad&&f.onLoad(this)}Rr.delete(this),s.manager.itemEnd(e)}function c(u){h(),i&&i(u),xi.remove(`image:${e}`);let d=Rr.get(this)||[];for(let f=0;f<d.length;f++){let x=d[f];x.onError&&x.onError(u)}Rr.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),xi.add(`image:${e}`,o),s.manager.itemStart(e),o.src=e,o}};var Vs=class extends wi{constructor(e){super(e)}load(e,t,n,i){let s=new Yt,a=new Tc(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){s.image=o,s.needsUpdate=!0,t!==void 0&&t(s)},n,i),s}},Gs=class extends Rt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new He(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Ja=class extends Gs{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Rt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new He(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Gh=new Ze,Af=new U,Tf=new U,Za=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Be(512,512),this.mapType=hi,this.map=null,this.mapPass=null,this.matrix=new Ze,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Vr,this._frameExtents=new Be(1,1),this._viewportCount=1,this._viewports=[new ft(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Af.setFromMatrixPosition(e.matrixWorld),t.position.copy(Af),Tf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Tf),t.updateMatrixWorld(),Gh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Gh,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Gh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Kh=class extends Za{constructor(){super(new Gt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Ds*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,s=e.distance||t.far;(n!==t.fov||i!==t.aspect||s!==t.far)&&(t.fov=n,t.aspect=i,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Qa=class extends Gs{constructor(e,t,n=0,i=Math.PI/3,s=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Rt.DEFAULT_UP),this.updateMatrix(),this.target=new Rt,this.distance=n,this.angle=i,this.penumbra=s,this.decay=a,this.map=null,this.shadow=new Kh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Ef=new Ze,_a=new U,Hh=new U,Jh=class extends Za{constructor(){super(new Gt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Be(4,2),this._viewportCount=6,this._viewports=[new ft(2,1,1,1),new ft(0,1,1,1),new ft(3,1,1,1),new ft(1,1,1,1),new ft(3,0,1,1),new ft(1,0,1,1)],this._cubeDirections=[new U(1,0,0),new U(-1,0,0),new U(0,0,1),new U(0,0,-1),new U(0,1,0),new U(0,-1,0)],this._cubeUps=[new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,0,1),new U(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),_a.setFromMatrixPosition(e.matrixWorld),n.position.copy(_a),Hh.copy(n.position),Hh.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Hh),n.updateMatrixWorld(),i.makeTranslation(-_a.x,-_a.y,-_a.z),Ef.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ef,n.coordinateSystem,n.reversedDepth)}},$a=class extends Gs{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Jh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Hs=class extends Fa{constructor(e=-1,t=1,n=1,i=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-e,a=n+e,o=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Zh=class extends Za{constructor(){super(new Hs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},hs=class extends Gs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Rt.DEFAULT_UP),this.updateMatrix(),this.target=new Rt,this.shadow=new Zh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Hi=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Wh=new WeakMap,eo=class extends wi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&ze("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&ze("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=xi.get(`image-bitmap:${e}`);if(a!==void 0){if(s.manager.itemStart(e),a.then){a.then(c=>{if(Wh.has(a)===!0)i&&i(Wh.get(a)),s.manager.itemError(e),s.manager.itemEnd(e);else return t&&t(c),s.manager.itemEnd(e),c});return}return setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0),a}let o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(c){return xi.add(`image-bitmap:${e}`,c),t&&t(c),s.manager.itemEnd(e),c}).catch(function(c){i&&i(c),Wh.set(l,c),xi.remove(`image-bitmap:${e}`),s.manager.itemError(e),s.manager.itemEnd(e)});xi.add(`image-bitmap:${e}`,l),s.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Ec=class extends Gt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Cc=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let i,s,a;switch(t){case"quaternion":i=this._slerp,s=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":i=this._select,s=this._select,a=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:i=this._lerp,s=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=s,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,i=this.valueSize,s=e*i+i,a=this.cumulativeWeight;if(a===0){for(let o=0;o!==i;++o)n[s+o]=n[o];a=t}else{a+=t;let o=t/a;this._mixBufferRegion(n,s,0,o,i)}this.cumulativeWeight=a}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,i,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,i=e*t+t,s=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,s<1){let l=t*this._origIndex;this._mixBufferRegion(n,i,l,1-s,t)}a>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(n[l]!==n[l+t]){o.setValue(n,i);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,i=n*this._origIndex;e.getValue(t,i);for(let s=n,a=i;s!==a;++s)t[s]=t[i+s%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,i,s){if(i>=.5)for(let a=0;a!==s;++a)e[t+a]=e[n+a]}_slerp(e,t,n,i){sn.slerpFlat(e,t,e,t,e,n,i)}_slerpAdditive(e,t,n,i,s){let a=this._workIndex*s;sn.multiplyQuaternionsFlat(e,a,e,t,e,n),sn.slerpFlat(e,t,e,t,e,a,i)}_lerp(e,t,n,i,s){let a=1-i;for(let o=0;o!==s;++o){let l=t+o;e[l]=e[l]*a+e[n+o]*i}}_lerpAdditive(e,t,n,i,s){for(let a=0;a!==s;++a){let o=t+a;e[o]=e[o]+e[n+a]*i}}},vu="\\[\\]\\.:\\/",xx=new RegExp("["+vu+"]","g"),_u="[^"+vu+"]",gx="[^"+vu.replace("\\.","")+"]",bx=/((?:WC+[\/:])*)/.source.replace("WC",_u),yx=/(WCOD+)?/.source.replace("WCOD",gx),vx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",_u),_x=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",_u),Mx=new RegExp("^"+bx+yx+vx+_x+"$"),Sx=["material","materials","bones","map"],Qh=class{constructor(e,t,n){let i=n||_t.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},_t=class r{constructor(e,t,n){this.path=t,this.parsedPath=n||r.parseTrackName(t),this.node=r.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new r.Composite(e,t,n):new r(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(xx,"")}static parseTrackName(e){let t=Mx.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);Sx.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,s=t.propertyIndex;if(e||(e=r.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){ze("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){st("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){st("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){st("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){st("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){st("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){st("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){st("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[i];if(a===void 0){let c=t.nodeName;st("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){st("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){st("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};_t.Composite=Qh;_t.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};_t.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};_t.prototype.GetterByBindingType=[_t.prototype._getValue_direct,_t.prototype._getValue_array,_t.prototype._getValue_arrayElement,_t.prototype._getValue_toArray];_t.prototype.SetterByBindingTypeAndVersioning=[[_t.prototype._setValue_direct,_t.prototype._setValue_direct_setNeedsUpdate,_t.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[_t.prototype._setValue_array,_t.prototype._setValue_array_setNeedsUpdate,_t.prototype._setValue_array_setMatrixWorldNeedsUpdate],[_t.prototype._setValue_arrayElement,_t.prototype._setValue_arrayElement_setNeedsUpdate,_t.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[_t.prototype._setValue_fromArray,_t.prototype._setValue_fromArray_setNeedsUpdate,_t.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Rc=class{constructor(e,t,n=null,i=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=i;let s=t.tracks,a=s.length,o=new Array(a),l={endingStart:Cs,endingEnd:Cs};for(let c=0;c!==a;++c){let h=s[c].createInterpolant(null);o[c]=h,h.settings=l}this._interpolantSettings=l,this._interpolants=o,this._propertyBindings=new Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=ap,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let i=this._clip.duration,s=e._clip.duration,a=s/i,o=i/s;e.warp(1,a,t),this.warp(o,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let i=this._mixer,s=i.time,a=this.timeScale,o=this._timeScaleInterpolant;o===null&&(o=i._lendControlInterpolant(),this._timeScaleInterpolant=o);let l=o.parameterPositions,c=o.sampleValues;return l[0]=s,l[1]=s+n,c[0]=e/a,c[1]=t/a,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,i){if(!this.enabled){this._updateWeight(e);return}let s=this._startTime;if(s!==null){let l=(e-s)*n;l<0||n===0?t=0:(this._startTime=null,t=n*l)}t*=this._updateTimeScale(e);let a=this._updateTime(t),o=this._updateWeight(e);if(o>0){let l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case cp:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(a),c[h].accumulateAdditive(o);break;case Ml:default:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(a),c[h].accumulate(i,o)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t)}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,i=this.time+e,s=this._loopCount,a=n===op;if(e===0)return s===-1?i:a&&(s&1)===1?t-i:i;if(n===rp){s===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(i>=t)i=t;else if(i<0)i=0;else{this.time=i;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(s===-1&&(e>=0?(s=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),i>=t||i<0){let o=Math.floor(i/t);i-=t*o,s+=Math.abs(o);let l=this.repetitions-s;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=e>0?t:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){let c=e<0;this._setEndings(c,!c,a)}else this._setEndings(!1,!1,a);this._loopCount=s,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:o})}}else this.time=i;if(a&&(s&1)===1)return t-i}return i}_setEndings(e,t,n){let i=this._interpolantSettings;n?(i.endingStart=Rs,i.endingEnd=Rs):(e?i.endingStart=this.zeroSlopeAtStart?Rs:Cs:i.endingStart=Ta,t?i.endingEnd=this.zeroSlopeAtEnd?Rs:Cs:i.endingEnd=Ta)}_scheduleFading(e,t,n){let i=this._mixer,s=i.time,a=this._weightInterpolant;a===null&&(a=i._lendControlInterpolant(),this._weightInterpolant=a);let o=a.parameterPositions,l=a.sampleValues;return o[0]=s,l[0]=t,o[1]=s+e,l[1]=n,this}},wx=new Float32Array(1),to=class extends bi{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(e,t){let n=e._localRoot||this._root,i=e._clip.tracks,s=i.length,a=e._propertyBindings,o=e._interpolants,l=n.uuid,c=this._bindingsByRootAndName,h=c[l];h===void 0&&(h={},c[l]=h);for(let u=0;u!==s;++u){let d=i[u],f=d.name,x=h[f];if(x!==void 0)++x.referenceCount,a[u]=x;else{if(x=a[u],x!==void 0){x._cacheIndex===null&&(++x.referenceCount,this._addInactiveBinding(x,l,f));continue}let g=t&&t._propertyBindings[u].binding.parsedPath;x=new Cc(_t.create(n,f,g),d.ValueTypeName,d.getValueSize()),++x.referenceCount,this._addInactiveBinding(x,l,f),a[u]=x}o[u].resultBuffer=x.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,i=e._clip.uuid,s=this._actionsByClip[i];this._bindAction(e,s&&s.knownActions[0]),this._addInactiveAction(e,i,n)}let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let s=t[n];s.useCount++===0&&(this._lendBinding(s),s.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let s=t[n];--s.useCount===0&&(s.restoreOriginalState(),this._takeBackBinding(s))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let i=this._actions,s=this._actionsByClip,a=s[t];if(a===void 0)a={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,s[t]=a;else{let o=a.knownActions;e._byClipCacheIndex=o.length,o.push(e)}e._cacheIndex=i.length,i.push(e),a.actionByRoot[n]=e}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],i=e._cacheIndex;n._cacheIndex=i,t[i]=n,t.pop(),e._cacheIndex=null;let s=e._clip.uuid,a=this._actionsByClip,o=a[s],l=o.knownActions,c=l[l.length-1],h=e._byClipCacheIndex;c._byClipCacheIndex=h,l[h]=c,l.pop(),e._byClipCacheIndex=null;let u=o.actionByRoot,d=(e._localRoot||this._root).uuid;delete u[d],l.length===0&&delete a[s],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let s=t[n];--s.referenceCount===0&&this._removeInactiveBinding(s)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,i=this._nActiveActions++,s=t[i];e._cacheIndex=i,t[i]=e,s._cacheIndex=n,t[n]=s}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,i=--this._nActiveActions,s=t[i];e._cacheIndex=i,t[i]=e,s._cacheIndex=n,t[n]=s}_addInactiveBinding(e,t,n){let i=this._bindingsByRootAndName,s=this._bindings,a=i[t];a===void 0&&(a={},i[t]=a),a[n]=e,e._cacheIndex=s.length,s.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,i=n.rootNode.uuid,s=n.path,a=this._bindingsByRootAndName,o=a[i],l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),delete o[s],Object.keys(o).length===0&&delete a[i]}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,i=this._nActiveBindings++,s=t[i];e._cacheIndex=i,t[i]=e,s._cacheIndex=n,t[n]=s}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,i=--this._nActiveBindings,s=t[i];e._cacheIndex=i,t[i]=e,s._cacheIndex=n,t[n]=s}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new Ya(new Float32Array(2),new Float32Array(2),1,wx),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,i=--this._nActiveControlInterpolants,s=t[i];e.__cacheIndex=i,t[i]=e,s.__cacheIndex=n,t[n]=s}clipAction(e,t,n){let i=t||this._root,s=i.uuid,a=typeof e=="string"?zs.findByName(i,e):e,o=a!==null?a.uuid:e,l=this._actionsByClip[o],c=null;if(n===void 0&&(a!==null?n=a.blendMode:n=Ml),l!==void 0){let u=l.actionByRoot[s];if(u!==void 0&&u.blendMode===n)return u;c=l.knownActions[0],a===null&&(a=c._clip)}if(a===null)return null;let h=new Rc(this,a,t,n);return this._bindAction(h,c),this._addInactiveAction(h,o,s),h}existingAction(e,t){let n=t||this._root,i=n.uuid,s=typeof e=="string"?zs.findByName(n,e):e,a=s?s.uuid:e,o=this._actionsByClip[a];return o!==void 0&&o.actionByRoot[i]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,i=this.time+=e,s=Math.sign(e),a=this._accuIndex^=1;for(let c=0;c!==n;++c)t[c]._update(i,e,s,a);let o=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)o[c].apply(a);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,i=this._actionsByClip,s=i[n];if(s!==void 0){let a=s.knownActions;for(let o=0,l=a.length;o!==l;++o){let c=a[o];this._deactivateAction(c);let h=c._cacheIndex,u=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,u._cacheIndex=h,t[h]=u,t.pop(),this._removeInactiveBindingsForAction(c)}delete i[n]}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let a in n){let o=n[a].actionByRoot,l=o[t];l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}let i=this._bindingsByRootAndName,s=i[t];if(s!==void 0)for(let a in s){let o=s[a];o.restoreOriginalState(),this._removeInactiveBinding(o)}}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}};function Mu(r,e,t,n){let i=Ax(n);switch(t){case hu:return r*e;case Hc:return r*e/i.components*i.byteLength;case Wc:return r*e/i.components*i.byteLength;case qc:return r*e*2/i.components*i.byteLength;case Xc:return r*e*2/i.components*i.byteLength;case uu:return r*e*3/i.components*i.byteLength;case Un:return r*e*4/i.components*i.byteLength;case jc:return r*e*4/i.components*i.byteLength;case io:case so:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case ro:case ao:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Kc:case Zc:return Math.max(r,16)*Math.max(e,8)/4;case Yc:case Jc:return Math.max(r,8)*Math.max(e,8)/2;case Qc:case $c:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case el:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case tl:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case nl:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case il:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case sl:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case rl:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case al:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case ol:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case cl:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case ll:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case hl:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case ul:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case dl:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case fl:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case pl:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case ml:case xl:case gl:return Math.ceil(r/4)*Math.ceil(e/4)*16;case bl:case yl:return Math.ceil(r/4)*Math.ceil(e/4)*8;case vl:case _l:return Math.ceil(r/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Ax(r){switch(r){case hi:case au:return{byteLength:1,components:1};case Xr:case ou:case js:return{byteLength:2,components:1};case Vc:case Gc:return{byteLength:2,components:4};case us:case zc:case jn:return{byteLength:4,components:1};case cu:case lu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"181"}}));typeof window<"u"&&(window.__THREE__?ze("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="181");function jp(){let r=null,e=!1,t=null,n=null;function i(s,a){t(s,a),n=r.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=r.requestAnimationFrame(i),e=!0)},stop:function(){r.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){r=s}}}function Ex(r){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,u=c.byteLength,d=r.createBuffer();r.bindBuffer(l,d),r.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=r.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=r.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=r.HALF_FLOAT:f=r.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=r.SHORT;else if(c instanceof Uint32Array)f=r.UNSIGNED_INT;else if(c instanceof Int32Array)f=r.INT;else if(c instanceof Int8Array)f=r.BYTE;else if(c instanceof Uint8Array)f=r.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){let h=l.array,u=l.updateRanges;if(r.bindBuffer(c,o),u.length===0)r.bufferSubData(c,0,h);else{u.sort((f,x)=>f.start-x.start);let d=0;for(let f=1;f<u.length;f++){let x=u[d],g=u[f];g.start<=x.start+x.count+1?x.count=Math.max(x.count,g.start+g.count-x.start):(++d,u[d]=g)}u.length=d+1;for(let f=0,x=u.length;f<x;f++){let g=u[f];r.bufferSubData(c,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(r.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:i,remove:s,update:a}}var Cx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Rx=`#ifdef USE_ALPHAHASH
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
#endif`,Px=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ix=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Lx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Fx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Dx=`#ifdef USE_AOMAP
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
#endif`,Nx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ux=`#ifdef USE_BATCHING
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
#endif`,kx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ox=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Bx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,zx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Vx=`#ifdef USE_IRIDESCENCE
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
#endif`,Gx=`#ifdef USE_BUMPMAP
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
#endif`,Hx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Wx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,qx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Xx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,jx=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Yx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Kx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Jx=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Zx=`#define PI 3.141592653589793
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
} // validated`,Qx=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,$x=`vec3 transformedNormal = objectNormal;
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
#endif`,sg="gl_FragColor = linearToOutputTexel( gl_FragColor );",rg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ag=`#ifdef USE_ENVMAP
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
#endif`,og=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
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
#endif`,hg=`#ifdef USE_ENVMAP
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
#endif`,ug=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,dg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fg=`#ifdef USE_FOG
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
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,xg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,gg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,bg=`varying vec3 vViewPosition;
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
#endif`,vg=`#ifdef USE_ENVMAP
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
#endif`,_g=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Mg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Sg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,wg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ag=`PhysicalMaterial material;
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
#endif`,Tg=`uniform sampler2D dfgLUT;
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
}`,Eg=`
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
#endif`,Cg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Rg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Pg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ig=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Lg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Fg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Dg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ng=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ug=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,kg=`#if defined( USE_POINTS_UV )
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
#endif`,Og=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Bg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,zg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Vg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Gg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Hg=`#ifdef USE_MORPHTARGETS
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
#endif`,Wg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,qg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,jg=`#ifndef FLAT_SHADED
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
#endif`,Zg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Qg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,$g=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,eb=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,tb=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,nb=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ib=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,sb=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,rb=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ab=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ob=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,cb=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,lb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,hb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ub=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,db=`float getShadowMask() {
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
}`,fb=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,pb=`#ifdef USE_SKINNING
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
#endif`,mb=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,xb=`#ifdef USE_SKINNING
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
#endif`,gb=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,bb=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,yb=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,vb=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,_b=`#ifdef USE_TRANSMISSION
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
#endif`,Mb=`#ifdef USE_TRANSMISSION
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
#endif`,Sb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ab=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Tb=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Eb=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Cb=`uniform sampler2D t2D;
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
}`,Rb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Pb=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Ib=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Lb=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Fb=`#include <common>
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
}`,Db=`#if DEPTH_PACKING == 3200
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
}`,Nb=`#define DISTANCE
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
}`,Ub=`#define DISTANCE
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
}`,kb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ob=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Bb=`uniform float scale;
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
}`,zb=`uniform vec3 diffuse;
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
}`,Vb=`#include <common>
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
}`,Gb=`uniform vec3 diffuse;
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
}`,Hb=`#define LAMBERT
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
}`,Wb=`#define LAMBERT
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
}`,qb=`#define MATCAP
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
}`,Xb=`#define MATCAP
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
}`,jb=`#define NORMAL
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
}`,Yb=`#define NORMAL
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
}`,Kb=`#define PHONG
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
}`,Jb=`#define PHONG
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
}`,Zb=`#define STANDARD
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
}`,Qb=`#define STANDARD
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
}`,$b=`#define TOON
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
}`,ey=`#define TOON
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
}`,ty=`uniform float size;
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
}`,ny=`uniform vec3 diffuse;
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
}`,iy=`#include <common>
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
}`,sy=`uniform vec3 color;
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
}`,ry=`uniform float rotation;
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
}`,ay=`uniform vec3 diffuse;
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
}`,tt={alphahash_fragment:Cx,alphahash_pars_fragment:Rx,alphamap_fragment:Px,alphamap_pars_fragment:Ix,alphatest_fragment:Lx,alphatest_pars_fragment:Fx,aomap_fragment:Dx,aomap_pars_fragment:Nx,batching_pars_vertex:Ux,batching_vertex:kx,begin_vertex:Ox,beginnormal_vertex:Bx,bsdfs:zx,iridescence_fragment:Vx,bumpmap_pars_fragment:Gx,clipping_planes_fragment:Hx,clipping_planes_pars_fragment:Wx,clipping_planes_pars_vertex:qx,clipping_planes_vertex:Xx,color_fragment:jx,color_pars_fragment:Yx,color_pars_vertex:Kx,color_vertex:Jx,common:Zx,cube_uv_reflection_fragment:Qx,defaultnormal_vertex:$x,displacementmap_pars_vertex:eg,displacementmap_vertex:tg,emissivemap_fragment:ng,emissivemap_pars_fragment:ig,colorspace_fragment:sg,colorspace_pars_fragment:rg,envmap_fragment:ag,envmap_common_pars_fragment:og,envmap_pars_fragment:cg,envmap_pars_vertex:lg,envmap_physical_pars_fragment:vg,envmap_vertex:hg,fog_vertex:ug,fog_pars_vertex:dg,fog_fragment:fg,fog_pars_fragment:pg,gradientmap_pars_fragment:mg,lightmap_pars_fragment:xg,lights_lambert_fragment:gg,lights_lambert_pars_fragment:bg,lights_pars_begin:yg,lights_toon_fragment:_g,lights_toon_pars_fragment:Mg,lights_phong_fragment:Sg,lights_phong_pars_fragment:wg,lights_physical_fragment:Ag,lights_physical_pars_fragment:Tg,lights_fragment_begin:Eg,lights_fragment_maps:Cg,lights_fragment_end:Rg,logdepthbuf_fragment:Pg,logdepthbuf_pars_fragment:Ig,logdepthbuf_pars_vertex:Lg,logdepthbuf_vertex:Fg,map_fragment:Dg,map_pars_fragment:Ng,map_particle_fragment:Ug,map_particle_pars_fragment:kg,metalnessmap_fragment:Og,metalnessmap_pars_fragment:Bg,morphinstance_vertex:zg,morphcolor_vertex:Vg,morphnormal_vertex:Gg,morphtarget_pars_vertex:Hg,morphtarget_vertex:Wg,normal_fragment_begin:qg,normal_fragment_maps:Xg,normal_pars_fragment:jg,normal_pars_vertex:Yg,normal_vertex:Kg,normalmap_pars_fragment:Jg,clearcoat_normal_fragment_begin:Zg,clearcoat_normal_fragment_maps:Qg,clearcoat_pars_fragment:$g,iridescence_pars_fragment:eb,opaque_fragment:tb,packing:nb,premultiplied_alpha_fragment:ib,project_vertex:sb,dithering_fragment:rb,dithering_pars_fragment:ab,roughnessmap_fragment:ob,roughnessmap_pars_fragment:cb,shadowmap_pars_fragment:lb,shadowmap_pars_vertex:hb,shadowmap_vertex:ub,shadowmask_pars_fragment:db,skinbase_vertex:fb,skinning_pars_vertex:pb,skinning_vertex:mb,skinnormal_vertex:xb,specularmap_fragment:gb,specularmap_pars_fragment:bb,tonemapping_fragment:yb,tonemapping_pars_fragment:vb,transmission_fragment:_b,transmission_pars_fragment:Mb,uv_pars_fragment:Sb,uv_pars_vertex:wb,uv_vertex:Ab,worldpos_vertex:Tb,background_vert:Eb,background_frag:Cb,backgroundCube_vert:Rb,backgroundCube_frag:Pb,cube_vert:Ib,cube_frag:Lb,depth_vert:Fb,depth_frag:Db,distanceRGBA_vert:Nb,distanceRGBA_frag:Ub,equirect_vert:kb,equirect_frag:Ob,linedashed_vert:Bb,linedashed_frag:zb,meshbasic_vert:Vb,meshbasic_frag:Gb,meshlambert_vert:Hb,meshlambert_frag:Wb,meshmatcap_vert:qb,meshmatcap_frag:Xb,meshnormal_vert:jb,meshnormal_frag:Yb,meshphong_vert:Kb,meshphong_frag:Jb,meshphysical_vert:Zb,meshphysical_frag:Qb,meshtoon_vert:$b,meshtoon_frag:ey,points_vert:ty,points_frag:ny,shadow_vert:iy,shadow_frag:sy,sprite_vert:ry,sprite_frag:ay},Te={common:{diffuse:{value:new He(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $e}},envmap:{envMap:{value:null},envMapRotation:{value:new $e},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $e}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $e}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $e},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $e},normalScale:{value:new Be(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $e},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $e}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $e}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $e}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new He(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new He(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0},uvTransform:{value:new $e}},sprite:{diffuse:{value:new He(16777215)},opacity:{value:1},center:{value:new Be(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}}},Ei={basic:{uniforms:mn([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.fog]),vertexShader:tt.meshbasic_vert,fragmentShader:tt.meshbasic_frag},lambert:{uniforms:mn([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new He(0)}}]),vertexShader:tt.meshlambert_vert,fragmentShader:tt.meshlambert_frag},phong:{uniforms:mn([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new He(0)},specular:{value:new He(1118481)},shininess:{value:30}}]),vertexShader:tt.meshphong_vert,fragmentShader:tt.meshphong_frag},standard:{uniforms:mn([Te.common,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.roughnessmap,Te.metalnessmap,Te.fog,Te.lights,{emissive:{value:new He(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag},toon:{uniforms:mn([Te.common,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.gradientmap,Te.fog,Te.lights,{emissive:{value:new He(0)}}]),vertexShader:tt.meshtoon_vert,fragmentShader:tt.meshtoon_frag},matcap:{uniforms:mn([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,{matcap:{value:null}}]),vertexShader:tt.meshmatcap_vert,fragmentShader:tt.meshmatcap_frag},points:{uniforms:mn([Te.points,Te.fog]),vertexShader:tt.points_vert,fragmentShader:tt.points_frag},dashed:{uniforms:mn([Te.common,Te.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:tt.linedashed_vert,fragmentShader:tt.linedashed_frag},depth:{uniforms:mn([Te.common,Te.displacementmap]),vertexShader:tt.depth_vert,fragmentShader:tt.depth_frag},normal:{uniforms:mn([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,{opacity:{value:1}}]),vertexShader:tt.meshnormal_vert,fragmentShader:tt.meshnormal_frag},sprite:{uniforms:mn([Te.sprite,Te.fog]),vertexShader:tt.sprite_vert,fragmentShader:tt.sprite_frag},background:{uniforms:{uvTransform:{value:new $e},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:tt.background_vert,fragmentShader:tt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $e}},vertexShader:tt.backgroundCube_vert,fragmentShader:tt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:tt.cube_vert,fragmentShader:tt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:tt.equirect_vert,fragmentShader:tt.equirect_frag},distanceRGBA:{uniforms:mn([Te.common,Te.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:tt.distanceRGBA_vert,fragmentShader:tt.distanceRGBA_frag},shadow:{uniforms:mn([Te.lights,Te.fog,{color:{value:new He(0)},opacity:{value:1}}]),vertexShader:tt.shadow_vert,fragmentShader:tt.shadow_frag}};Ei.physical={uniforms:mn([Ei.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $e},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $e},clearcoatNormalScale:{value:new Be(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $e},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $e},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $e},sheen:{value:0},sheenColor:{value:new He(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $e},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $e},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $e},transmissionSamplerSize:{value:new Be},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $e},attenuationDistance:{value:0},attenuationColor:{value:new He(0)},specularColor:{value:new He(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $e},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $e},anisotropyVector:{value:new Be},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $e}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag};var Sl={r:0,b:0,g:0},Ks=new ci,oy=new Ze;function cy(r,e,t,n,i,s,a){let o=new He(0),l=s===!0?0:1,c,h,u=null,d=0,f=null;function x(v){let M=v.isScene===!0?v.background:null;return M&&M.isTexture&&(M=(v.backgroundBlurriness>0?t:e).get(M)),M}function g(v){let M=!1,A=x(v);A===null?p(o,l):A&&A.isColor&&(p(A,1),M=!0);let _=r.xr.getEnvironmentBlendMode();_==="additive"?n.buffers.color.setClear(0,0,0,1,a):_==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(r.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function m(v,M){let A=x(M);A&&(A.isCubeTexture||A.mapping===no)?(h===void 0&&(h=new nn(new cn(1,1,1),new Wn({name:"BackgroundCubeMaterial",uniforms:Ys(Ei.backgroundCube.uniforms),vertexShader:Ei.backgroundCube.vertexShader,fragmentShader:Ei.backgroundCube.fragmentShader,side:_n,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(_,E,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),Ks.copy(M.backgroundRotation),Ks.x*=-1,Ks.y*=-1,Ks.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(Ks.y*=-1,Ks.z*=-1),h.material.uniforms.envMap.value=A,h.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(oy.makeRotationFromEuler(Ks)),h.material.toneMapped=ot.getTransfer(A.colorSpace)!==xt,(u!==A||d!==A.version||f!==r.toneMapping)&&(h.material.needsUpdate=!0,u=A,d=A.version,f=r.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):A&&A.isTexture&&(c===void 0&&(c=new nn(new ls(2,2),new Wn({name:"BackgroundMaterial",uniforms:Ys(Ei.background.uniforms),vertexShader:Ei.background.vertexShader,fragmentShader:Ei.background.fragmentShader,side:oi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=A,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=ot.getTransfer(A.colorSpace)!==xt,A.matrixAutoUpdate===!0&&A.updateMatrix(),c.material.uniforms.uvTransform.value.copy(A.matrix),(u!==A||d!==A.version||f!==r.toneMapping)&&(c.material.needsUpdate=!0,u=A,d=A.version,f=r.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function p(v,M){v.getRGB(Sl,bu(r)),n.buffers.color.setClear(Sl.r,Sl.g,Sl.b,M,a)}function y(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(v,M=1){o.set(v),l=M,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(v){l=v,p(o,l)},render:g,addToRenderList:m,dispose:y}}function ly(r,e){let t=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=d(null),s=i,a=!1;function o(S,I,F,O,q){let Y=!1,j=u(O,F,I);s!==j&&(s=j,c(s.object)),Y=f(S,O,F,q),Y&&x(S,O,F,q),q!==null&&e.update(q,r.ELEMENT_ARRAY_BUFFER),(Y||a)&&(a=!1,M(S,I,F,O),q!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(q).buffer))}function l(){return r.createVertexArray()}function c(S){return r.bindVertexArray(S)}function h(S){return r.deleteVertexArray(S)}function u(S,I,F){let O=F.wireframe===!0,q=n[S.id];q===void 0&&(q={},n[S.id]=q);let Y=q[I.id];Y===void 0&&(Y={},q[I.id]=Y);let j=Y[O];return j===void 0&&(j=d(l()),Y[O]=j),j}function d(S){let I=[],F=[],O=[];for(let q=0;q<t;q++)I[q]=0,F[q]=0,O[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:F,attributeDivisors:O,object:S,attributes:{},index:null}}function f(S,I,F,O){let q=s.attributes,Y=I.attributes,j=0,z=F.getAttributes();for(let B in z)if(z[B].location>=0){let D=q[B],b=Y[B];if(b===void 0&&(B==="instanceMatrix"&&S.instanceMatrix&&(b=S.instanceMatrix),B==="instanceColor"&&S.instanceColor&&(b=S.instanceColor)),D===void 0||D.attribute!==b||b&&D.data!==b.data)return!0;j++}return s.attributesNum!==j||s.index!==O}function x(S,I,F,O){let q={},Y=I.attributes,j=0,z=F.getAttributes();for(let B in z)if(z[B].location>=0){let D=Y[B];D===void 0&&(B==="instanceMatrix"&&S.instanceMatrix&&(D=S.instanceMatrix),B==="instanceColor"&&S.instanceColor&&(D=S.instanceColor));let b={};b.attribute=D,D&&D.data&&(b.data=D.data),q[B]=b,j++}s.attributes=q,s.attributesNum=j,s.index=O}function g(){let S=s.newAttributes;for(let I=0,F=S.length;I<F;I++)S[I]=0}function m(S){p(S,0)}function p(S,I){let F=s.newAttributes,O=s.enabledAttributes,q=s.attributeDivisors;F[S]=1,O[S]===0&&(r.enableVertexAttribArray(S),O[S]=1),q[S]!==I&&(r.vertexAttribDivisor(S,I),q[S]=I)}function y(){let S=s.newAttributes,I=s.enabledAttributes;for(let F=0,O=I.length;F<O;F++)I[F]!==S[F]&&(r.disableVertexAttribArray(F),I[F]=0)}function v(S,I,F,O,q,Y,j){j===!0?r.vertexAttribIPointer(S,I,F,q,Y):r.vertexAttribPointer(S,I,F,O,q,Y)}function M(S,I,F,O){g();let q=O.attributes,Y=F.getAttributes(),j=I.defaultAttributeValues;for(let z in Y){let B=Y[z];if(B.location>=0){let K=q[z];if(K===void 0&&(z==="instanceMatrix"&&S.instanceMatrix&&(K=S.instanceMatrix),z==="instanceColor"&&S.instanceColor&&(K=S.instanceColor)),K!==void 0){let D=K.normalized,b=K.itemSize,N=e.get(K);if(N===void 0)continue;let te=N.buffer,ne=N.type,we=N.bytesPerElement,X=ne===r.INT||ne===r.UNSIGNED_INT||K.gpuType===zc;if(K.isInterleavedBufferAttribute){let G=K.data,J=G.stride,ve=K.offset;if(G.isInstancedInterleavedBuffer){for(let fe=0;fe<B.locationSize;fe++)p(B.location+fe,G.meshPerAttribute);S.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let fe=0;fe<B.locationSize;fe++)m(B.location+fe);r.bindBuffer(r.ARRAY_BUFFER,te);for(let fe=0;fe<B.locationSize;fe++)v(B.location+fe,b/B.locationSize,ne,D,J*we,(ve+b/B.locationSize*fe)*we,X)}else{if(K.isInstancedBufferAttribute){for(let G=0;G<B.locationSize;G++)p(B.location+G,K.meshPerAttribute);S.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let G=0;G<B.locationSize;G++)m(B.location+G);r.bindBuffer(r.ARRAY_BUFFER,te);for(let G=0;G<B.locationSize;G++)v(B.location+G,b/B.locationSize,ne,D,b*we,b/B.locationSize*G*we,X)}}else if(j!==void 0){let D=j[z];if(D!==void 0)switch(D.length){case 2:r.vertexAttrib2fv(B.location,D);break;case 3:r.vertexAttrib3fv(B.location,D);break;case 4:r.vertexAttrib4fv(B.location,D);break;default:r.vertexAttrib1fv(B.location,D)}}}}y()}function A(){R();for(let S in n){let I=n[S];for(let F in I){let O=I[F];for(let q in O)h(O[q].object),delete O[q];delete I[F]}delete n[S]}}function _(S){if(n[S.id]===void 0)return;let I=n[S.id];for(let F in I){let O=I[F];for(let q in O)h(O[q].object),delete O[q];delete I[F]}delete n[S.id]}function E(S){for(let I in n){let F=n[I];if(F[S.id]===void 0)continue;let O=F[S.id];for(let q in O)h(O[q].object),delete O[q];delete F[S.id]}}function R(){w(),a=!0,s!==i&&(s=i,c(s.object))}function w(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:R,resetDefaultState:w,dispose:A,releaseStatesOfGeometry:_,releaseStatesOfProgram:E,initAttributes:g,enableAttribute:m,disableUnusedAttributes:y}}function hy(r,e,t){let n;function i(c){n=c}function s(c,h){r.drawArrays(n,c,h),t.update(h,n,1)}function a(c,h,u){u!==0&&(r.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function o(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let f=0;for(let x=0;x<u;x++)f+=h[x];t.update(f,n,1)}function l(c,h,u,d){if(u===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let x=0;x<c.length;x++)a(c[x],h[x],d[x]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let x=0;for(let g=0;g<u;g++)x+=h[g]*d[g];t.update(x,n,1)}}this.setMode=i,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function uy(r,e,t,n){let i;function s(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let E=e.get("EXT_texture_filter_anisotropic");i=r.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(E){return!(E!==Un&&n.convert(E)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(E){let R=E===js&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(E!==hi&&n.convert(E)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==jn&&!R)}function l(E){if(E==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(ze("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),x=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=r.getParameter(r.MAX_TEXTURE_SIZE),m=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),p=r.getParameter(r.MAX_VERTEX_ATTRIBS),y=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),v=r.getParameter(r.MAX_VARYING_VECTORS),M=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),A=x>0,_=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:x,maxTextureSize:g,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:y,maxVaryings:v,maxFragmentUniforms:M,vertexTextures:A,maxSamples:_}}function dy(r){let e=this,t=null,n=0,i=!1,s=!1,a=new mi,o=new $e,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let x=u.clippingPlanes,g=u.clipIntersection,m=u.clipShadows,p=r.get(u);if(!i||x===null||x.length===0||s&&!m)s?h(null):c();else{let y=s?0:n,v=y*4,M=p.clippingState||null;l.value=M,M=h(x,d,v,f);for(let A=0;A!==v;++A)M[A]=t[A];p.clippingState=M,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,x){let g=u!==null?u.length:0,m=null;if(g!==0){if(m=l.value,x!==!0||m===null){let p=f+g*4,y=d.matrixWorldInverse;o.getNormalMatrix(y),(m===null||m.length<p)&&(m=new Float32Array(p));for(let v=0,M=f;v!==g;++v,M+=4)a.copy(u[v]).applyMatrix4(y,o),a.normal.toArray(m,M),m[M+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,m}}function fy(r){let e=new WeakMap;function t(a,o){return o===kc?a.mapping=Ws:o===Oc&&(a.mapping=qs),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===kc||o===Oc)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new hc(l.height);return c.fromEquirectangularTexture(r,a),e.set(a,c),a.addEventListener("dispose",i),t(c.texture,a.mapping)}else return null}}return a}function i(a){let o=a.target;o.removeEventListener("dispose",i);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}var ds=4,Ap=[.125,.215,.35,.446,.526,.582],Zs=20,py=256,co=new Hs,Tp=new He,Su=null,wu=0,Au=0,Tu=!1,my=new U,Al=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,i=100,s={}){let{size:a=256,position:o=my}=s;Su=this._renderer.getRenderTarget(),wu=this._renderer.getActiveCubeFace(),Au=this._renderer.getActiveMipmapLevel(),Tu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,i,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Rp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Cp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(Su,wu,Au),this._renderer.xr.enabled=Tu,e.scissorTest=!1,Jr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ws||e.mapping===qs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Su=this._renderer.getRenderTarget(),wu=this._renderer.getActiveCubeFace(),Au=this._renderer.getActiveMipmapLevel(),Tu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:an,minFilter:an,generateMipmaps:!1,type:js,format:Un,colorSpace:on,depthBuffer:!1},i=Ep(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ep(e,t,n);let{_lodMax:s}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=xy(s)),this._blurMaterial=by(s,e,t),this._ggxMaterial=gy(s,e,t)}return i}_compileMaterial(e){let t=new nn(new Dt,e);this._renderer.compile(t,co)}_sceneToCubeUV(e,t,n,i,s){let l=new Gt(90,1,t,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(Tp),u.toneMapping=Wi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(i),u.clearDepth(),u.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new nn(new cn,new Nn({name:"PMREM.Background",side:_n,depthWrite:!1,depthTest:!1})));let g=this._backgroundBox,m=g.material,p=!1,y=e.background;y?y.isColor&&(m.color.copy(y),e.background=null,p=!0):(m.color.copy(Tp),p=!0);for(let v=0;v<6;v++){let M=v%3;M===0?(l.up.set(0,c[v],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+h[v],s.y,s.z)):M===1?(l.up.set(0,0,c[v]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+h[v],s.z)):(l.up.set(0,c[v],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+h[v]));let A=this._cubeSize;Jr(i,M*A,v>2?A:0,A,A),u.setRenderTarget(i),p&&u.render(g,l),u.render(e,l)}u.toneMapping=f,u.autoClear=d,e.background=y}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===Ws||e.mapping===qs;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Rp()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Cp());let s=i?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=s;let o=s.uniforms;o.envMap.value=e;let l=this._cubeSize;Jr(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,co)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodMeshes.length;for(let s=1;s<i;s++)this._applyGGXFilter(e,s-1,s);t.autoClear=n}_applyGGXFilter(e,t,n){let i=this._renderer,s=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;let l=a.uniforms,c=n/(this._lodMeshes.length-1),h=t/(this._lodMeshes.length-1),u=Math.sqrt(c*c-h*h),d=.05+c*.95,f=u*d,{_lodMax:x}=this,g=this._sizeLods[n],m=3*g*(n>x-ds?n-x+ds:0),p=4*(this._cubeSize-g);l.envMap.value=e.texture,l.roughness.value=f,l.mipInt.value=x-t,Jr(s,m,p,3*g,2*g),i.setRenderTarget(s),i.render(o,co),l.envMap.value=s.texture,l.roughness.value=0,l.mipInt.value=x-n,Jr(e,m,p,3*g,2*g),i.setRenderTarget(e),i.render(o,co)}_blur(e,t,n,i,s){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,i,"latitudinal",s),this._halfBlur(a,e,n,n,i,"longitudinal",s)}_halfBlur(e,t,n,i,s,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&st("blur direction must be either latitudinal or longitudinal!");let h=3,u=this._lodMeshes[i];u.material=c;let d=c.uniforms,f=this._sizeLods[n]-1,x=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*Zs-1),g=s/x,m=isFinite(s)?1+Math.floor(h*g):Zs;m>Zs&&ze(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Zs}`);let p=[],y=0;for(let E=0;E<Zs;++E){let R=E/g,w=Math.exp(-R*R/2);p.push(w),E===0?y+=w:E<m&&(y+=2*w)}for(let E=0;E<p.length;E++)p[E]=p[E]/y;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:v}=this;d.dTheta.value=x,d.mipInt.value=v-n;let M=this._sizeLods[i],A=3*M*(i>v-ds?i-v+ds:0),_=4*(this._cubeSize-M);Jr(t,A,_,3*M,2*M),l.setRenderTarget(t),l.render(u,co)}};function xy(r){let e=[],t=[],n=[],i=r,s=r-ds+1+Ap.length;for(let a=0;a<s;a++){let o=Math.pow(2,i);e.push(o);let l=1/o;a>r-ds?l=Ap[a-r+ds-1]:a===0&&(l=0),t.push(l);let c=1/(o-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,x=6,g=3,m=2,p=1,y=new Float32Array(g*x*f),v=new Float32Array(m*x*f),M=new Float32Array(p*x*f);for(let _=0;_<f;_++){let E=_%3*2/3-1,R=_>2?0:-1,w=[E,R,0,E+2/3,R,0,E+2/3,R+1,0,E,R,0,E+2/3,R+1,0,E,R+1,0];y.set(w,g*x*_),v.set(d,m*x*_);let S=[_,_,_,_,_,_];M.set(S,p*x*_)}let A=new Dt;A.setAttribute("position",new Wt(y,g)),A.setAttribute("uv",new Wt(v,m)),A.setAttribute("faceIndex",new Wt(M,p)),n.push(new nn(A,null)),i>ds&&i--}return{lodMeshes:n,sizeLods:e,sigmas:t}}function Ep(r,e,t){let n=new yi(r,e,t);return n.texture.mapping=no,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Jr(r,e,t,n,i){r.viewport.set(e,t,n,i),r.scissor.set(e,t,n,i)}function gy(r,e,t){return new Wn({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:py,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:El(),fragmentShader:`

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
		`,blending:Ti,depthTest:!1,depthWrite:!1})}function by(r,e,t){let n=new Float32Array(Zs),i=new U(0,1,0);return new Wn({name:"SphericalGaussianBlur",defines:{n:Zs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:El(),fragmentShader:`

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
		`,blending:Ti,depthTest:!1,depthWrite:!1})}function Cp(){return new Wn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:El(),fragmentShader:`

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
		`,blending:Ti,depthTest:!1,depthWrite:!1})}function Rp(){return new Wn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:El(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ti,depthTest:!1,depthWrite:!1})}function El(){return`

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
	`}function yy(r){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===kc||l===Oc,h=l===Ws||l===qs;if(c||h){let u=e.get(o),d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return t===null&&(t=new Al(r)),u=c?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{let f=o.image;return c&&f&&f.height>0||h&&f&&i(f)?(t===null&&(t=new Al(r)),u=c?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",s),u.texture):null}}}return o}function i(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function s(o){let l=o.target;l.removeEventListener("dispose",s);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function vy(r){let e={};function t(n){if(e[n]!==void 0)return e[n];let i=r.getExtension(n);return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&Nr("WebGLRenderer: "+n+" extension not supported."),i}}}function _y(r,e,t,n){let i={},s=new WeakMap;function a(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let x in d.attributes)e.remove(d.attributes[x]);d.removeEventListener("dispose",a),delete i[d.id];let f=s.get(d);f&&(e.remove(f),s.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(u,d){return i[d.id]===!0||(d.addEventListener("dispose",a),i[d.id]=!0,t.memory.geometries++),d}function l(u){let d=u.attributes;for(let f in d)e.update(d[f],r.ARRAY_BUFFER)}function c(u){let d=[],f=u.index,x=u.attributes.position,g=0;if(f!==null){let y=f.array;g=f.version;for(let v=0,M=y.length;v<M;v+=3){let A=y[v+0],_=y[v+1],E=y[v+2];d.push(A,_,_,E,E,A)}}else if(x!==void 0){let y=x.array;g=x.version;for(let v=0,M=y.length/3-1;v<M;v+=3){let A=v+0,_=v+1,E=v+2;d.push(A,_,_,E,E,A)}}else return;let m=new(xu(d)?La:Us)(d,1);m.version=g;let p=s.get(u);p&&e.remove(p),s.set(u,m)}function h(u){let d=s.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return s.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function My(r,e,t){let n;function i(d){n=d}let s,a;function o(d){s=d.type,a=d.bytesPerElement}function l(d,f){r.drawElements(n,f,s,d*a),t.update(f,n,1)}function c(d,f,x){x!==0&&(r.drawElementsInstanced(n,f,s,d*a,x),t.update(f,n,x))}function h(d,f,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,s,d,0,x);let m=0;for(let p=0;p<x;p++)m+=f[p];t.update(m,n,1)}function u(d,f,x,g){if(x===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/a,f[p],g[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,s,d,0,g,0,x);let p=0;for(let y=0;y<x;y++)p+=f[y]*g[y];t.update(p,n,1)}}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Sy(r){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(t.calls++,a){case r.TRIANGLES:t.triangles+=o*(s/3);break;case r.LINES:t.lines+=o*(s/2);break;case r.LINE_STRIP:t.lines+=o*(s-1);break;case r.LINE_LOOP:t.lines+=o*s;break;case r.POINTS:t.points+=o*s;break;default:st("WebGLInfo: Unknown draw mode:",a);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function wy(r,e,t){let n=new WeakMap,i=new ft;function s(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let w=function(){E.dispose(),n.delete(o),o.removeEventListener("dispose",w)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],v=0;f===!0&&(v=1),x===!0&&(v=2),g===!0&&(v=3);let M=o.attributes.position.count*v,A=1;M>e.maxTextureSize&&(A=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let _=new Float32Array(M*A*4*u),E=new Pa(_,M,A,u);E.type=jn,E.needsUpdate=!0;let R=v*4;for(let S=0;S<u;S++){let I=m[S],F=p[S],O=y[S],q=M*A*4*S;for(let Y=0;Y<I.count;Y++){let j=Y*R;f===!0&&(i.fromBufferAttribute(I,Y),_[q+j+0]=i.x,_[q+j+1]=i.y,_[q+j+2]=i.z,_[q+j+3]=0),x===!0&&(i.fromBufferAttribute(F,Y),_[q+j+4]=i.x,_[q+j+5]=i.y,_[q+j+6]=i.z,_[q+j+7]=0),g===!0&&(i.fromBufferAttribute(O,Y),_[q+j+8]=i.x,_[q+j+9]=i.y,_[q+j+10]=i.z,_[q+j+11]=O.itemSize===4?i.w:1)}}d={count:u,texture:E,size:new Be(M,A)},n.set(o,d),o.addEventListener("dispose",w)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",a.morphTexture,t);else{let f=0;for(let g=0;g<c.length;g++)f+=c[g];let x=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(r,"morphTargetBaseInfluence",x),l.getUniforms().setValue(r,"morphTargetInfluences",c)}l.getUniforms().setValue(r,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(r,"morphTargetsTextureSize",d.size)}return{update:s}}function Ay(r,e,t,n){let i=new WeakMap;function s(l){let c=n.render.frame,h=l.geometry,u=e.get(l,h);if(i.get(u)!==c&&(e.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),i.get(l)!==c&&(t.update(l.instanceMatrix,r.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,r.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;i.get(d)!==c&&(d.update(),i.set(d,c))}return u}function a(){i=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:a}}var Yp=new Yt,Pp=new Va(1,1),Kp=new Pa,Jp=new cc,Zp=new Da,Ip=[],Lp=[],Fp=new Float32Array(16),Dp=new Float32Array(9),Np=new Float32Array(4);function Qr(r,e,t){let n=r[0];if(n<=0||n>0)return r;let i=e*t,s=Ip[i];if(s===void 0&&(s=new Float32Array(i),Ip[i]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,r[a].toArray(s,o)}return s}function Jt(r,e){if(r.length!==e.length)return!1;for(let t=0,n=r.length;t<n;t++)if(r[t]!==e[t])return!1;return!0}function Zt(r,e){for(let t=0,n=e.length;t<n;t++)r[t]=e[t]}function Cl(r,e){let t=Lp[e];t===void 0&&(t=new Int32Array(e),Lp[e]=t);for(let n=0;n!==e;++n)t[n]=r.allocateTextureUnit();return t}function Ty(r,e){let t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function Ey(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;r.uniform2fv(this.addr,e),Zt(t,e)}}function Cy(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Jt(t,e))return;r.uniform3fv(this.addr,e),Zt(t,e)}}function Ry(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;r.uniform4fv(this.addr,e),Zt(t,e)}}function Py(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(Jt(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),Zt(t,e)}else{if(Jt(t,n))return;Np.set(n),r.uniformMatrix2fv(this.addr,!1,Np),Zt(t,n)}}function Iy(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(Jt(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),Zt(t,e)}else{if(Jt(t,n))return;Dp.set(n),r.uniformMatrix3fv(this.addr,!1,Dp),Zt(t,n)}}function Ly(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(Jt(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),Zt(t,e)}else{if(Jt(t,n))return;Fp.set(n),r.uniformMatrix4fv(this.addr,!1,Fp),Zt(t,n)}}function Fy(r,e){let t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function Dy(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;r.uniform2iv(this.addr,e),Zt(t,e)}}function Ny(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Jt(t,e))return;r.uniform3iv(this.addr,e),Zt(t,e)}}function Uy(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;r.uniform4iv(this.addr,e),Zt(t,e)}}function ky(r,e){let t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function Oy(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;r.uniform2uiv(this.addr,e),Zt(t,e)}}function By(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Jt(t,e))return;r.uniform3uiv(this.addr,e),Zt(t,e)}}function zy(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;r.uniform4uiv(this.addr,e),Zt(t,e)}}function Vy(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?(Pp.compareFunction=pu,s=Pp):s=Yp,t.setTexture2D(e||s,i)}function Gy(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Jp,i)}function Hy(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||Zp,i)}function Wy(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Kp,i)}function qy(r){switch(r){case 5126:return Ty;case 35664:return Ey;case 35665:return Cy;case 35666:return Ry;case 35674:return Py;case 35675:return Iy;case 35676:return Ly;case 5124:case 35670:return Fy;case 35667:case 35671:return Dy;case 35668:case 35672:return Ny;case 35669:case 35673:return Uy;case 5125:return ky;case 36294:return Oy;case 36295:return By;case 36296:return zy;case 35678:case 36198:case 36298:case 36306:case 35682:return Vy;case 35679:case 36299:case 36307:return Gy;case 35680:case 36300:case 36308:case 36293:return Hy;case 36289:case 36303:case 36311:case 36292:return Wy}}function Xy(r,e){r.uniform1fv(this.addr,e)}function jy(r,e){let t=Qr(e,this.size,2);r.uniform2fv(this.addr,t)}function Yy(r,e){let t=Qr(e,this.size,3);r.uniform3fv(this.addr,t)}function Ky(r,e){let t=Qr(e,this.size,4);r.uniform4fv(this.addr,t)}function Jy(r,e){let t=Qr(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function Zy(r,e){let t=Qr(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function Qy(r,e){let t=Qr(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function $y(r,e){r.uniform1iv(this.addr,e)}function ev(r,e){r.uniform2iv(this.addr,e)}function tv(r,e){r.uniform3iv(this.addr,e)}function nv(r,e){r.uniform4iv(this.addr,e)}function iv(r,e){r.uniform1uiv(this.addr,e)}function sv(r,e){r.uniform2uiv(this.addr,e)}function rv(r,e){r.uniform3uiv(this.addr,e)}function av(r,e){r.uniform4uiv(this.addr,e)}function ov(r,e,t){let n=this.cache,i=e.length,s=Cl(t,i);Jt(n,s)||(r.uniform1iv(this.addr,s),Zt(n,s));for(let a=0;a!==i;++a)t.setTexture2D(e[a]||Yp,s[a])}function cv(r,e,t){let n=this.cache,i=e.length,s=Cl(t,i);Jt(n,s)||(r.uniform1iv(this.addr,s),Zt(n,s));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||Jp,s[a])}function lv(r,e,t){let n=this.cache,i=e.length,s=Cl(t,i);Jt(n,s)||(r.uniform1iv(this.addr,s),Zt(n,s));for(let a=0;a!==i;++a)t.setTextureCube(e[a]||Zp,s[a])}function hv(r,e,t){let n=this.cache,i=e.length,s=Cl(t,i);Jt(n,s)||(r.uniform1iv(this.addr,s),Zt(n,s));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||Kp,s[a])}function uv(r){switch(r){case 5126:return Xy;case 35664:return jy;case 35665:return Yy;case 35666:return Ky;case 35674:return Jy;case 35675:return Zy;case 35676:return Qy;case 5124:case 35670:return $y;case 35667:case 35671:return ev;case 35668:case 35672:return tv;case 35669:case 35673:return nv;case 5125:return iv;case 36294:return sv;case 36295:return rv;case 36296:return av;case 35678:case 36198:case 36298:case 36306:case 35682:return ov;case 35679:case 36299:case 36307:return cv;case 35680:case 36300:case 36308:case 36293:return lv;case 36289:case 36303:case 36311:case 36292:return hv}}var Cu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=qy(t.type)}},Ru=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=uv(t.type)}},Pu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let s=0,a=i.length;s!==a;++s){let o=i[s];o.setValue(e,t[o.id],n)}}},Eu=/(\w+)(\])?(\[|\.)?/g;function Up(r,e){r.seq.push(e),r.map[e.id]=e}function dv(r,e,t){let n=r.name,i=n.length;for(Eu.lastIndex=0;;){let s=Eu.exec(n),a=Eu.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){Up(t,c===void 0?new Cu(o,r,e):new Ru(o,r,e));break}else{let u=t.map[o];u===void 0&&(u=new Pu(o),Up(t,u)),t=u}}}var Zr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let s=e.getActiveUniform(t,i),a=e.getUniformLocation(t,s.name);dv(s,a,this)}}setValue(e,t,n,i){let s=this.map[t];s!==void 0&&s.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,a=t.length;s!==a;++s){let o=t[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,s=e.length;i!==s;++i){let a=e[i];a.id in t&&n.push(a)}return n}};function kp(r,e,t){let n=r.createShader(e);return r.shaderSource(n,t),r.compileShader(n),n}var fv=37297,pv=0;function mv(r,e){let t=r.split(`
`),n=[],i=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=i;a<s;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Op=new $e;function xv(r){ot._getMatrix(Op,ot.workingColorSpace,r);let e=`mat3( ${Op.elements.map(t=>t.toFixed(4))} )`;switch(ot.getTransfer(r)){case Ea:return[e,"LinearTransferOETF"];case xt:return[e,"sRGBTransferOETF"];default:return ze("WebGLProgram: Unsupported color space: ",r),[e,"LinearTransferOETF"]}}function Bp(r,e,t){let n=r.getShaderParameter(e,r.COMPILE_STATUS),s=(r.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+mv(r.getShaderSource(e),o)}else return s}function gv(r,e){let t=xv(e);return[`vec4 ${r}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function bv(r,e){let t;switch(e){case Zf:t="Linear";break;case Qf:t="Reinhard";break;case $f:t="Cineon";break;case ep:t="ACESFilmic";break;case np:t="AgX";break;case ip:t="Neutral";break;case tp:t="Custom";break;default:ze("WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var wl=new U;function yv(){ot.getLuminanceCoefficients(wl);let r=wl.x.toFixed(4),e=wl.y.toFixed(4),t=wl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function vv(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(lo).join(`
`)}function _v(r){let e=[];for(let t in r){let n=r[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Mv(r,e){let t={},n=r.getProgramParameter(e,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let s=r.getActiveAttrib(e,i),a=s.name,o=1;s.type===r.FLOAT_MAT2&&(o=2),s.type===r.FLOAT_MAT3&&(o=3),s.type===r.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:r.getAttribLocation(e,a),locationSize:o}}return t}function lo(r){return r!==""}function zp(r,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Vp(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Sv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Iu(r){return r.replace(Sv,Av)}var wv=new Map;function Av(r,e){let t=tt[e];if(t===void 0){let n=wv.get(e);if(n!==void 0)t=tt[n],ze('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Iu(t)}var Tv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Gp(r){return r.replace(Tv,Ev)}function Ev(r,e,t,n){let i="";for(let s=parseInt(e);s<parseInt(t);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function Hp(r){let e=`precision ${r.precision} float;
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
#define LOW_PRECISION`),e}function Cv(r){let e="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===eu?e="SHADOWMAP_TYPE_PCF":r.shadowMapType===Pf?e="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===Ai&&(e="SHADOWMAP_TYPE_VSM"),e}function Rv(r){let e="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case Ws:case qs:e="ENVMAP_TYPE_CUBE";break;case no:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Pv(r){let e="ENVMAP_MODE_REFLECTION";if(r.envMap)switch(r.envMapMode){case qs:e="ENVMAP_MODE_REFRACTION";break}return e}function Iv(r){let e="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case su:e="ENVMAP_BLENDING_MULTIPLY";break;case Kf:e="ENVMAP_BLENDING_MIX";break;case Jf:e="ENVMAP_BLENDING_ADD";break}return e}function Lv(r){let e=r.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Fv(r,e,t,n){let i=r.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,l=Cv(t),c=Rv(t),h=Pv(t),u=Iv(t),d=Lv(t),f=vv(t),x=_v(s),g=i.createProgram(),m,p,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(lo).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(lo).join(`
`),p.length>0&&(p+=`
`)):(m=[Hp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(lo).join(`
`),p=[Hp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Wi?"#define TONE_MAPPING":"",t.toneMapping!==Wi?tt.tonemapping_pars_fragment:"",t.toneMapping!==Wi?bv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",tt.colorspace_pars_fragment,gv("linearToOutputTexel",t.outputColorSpace),yv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(lo).join(`
`)),a=Iu(a),a=zp(a,t),a=Vp(a,t),o=Iu(o),o=zp(o,t),o=Vp(o,t),a=Gp(a),o=Gp(o),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===mu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===mu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=y+m+a,M=y+p+o,A=kp(i,i.VERTEX_SHADER,v),_=kp(i,i.FRAGMENT_SHADER,M);i.attachShader(g,A),i.attachShader(g,_),t.index0AttributeName!==void 0?i.bindAttribLocation(g,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(g,0,"position"),i.linkProgram(g);function E(I){if(r.debug.checkShaderErrors){let F=i.getProgramInfoLog(g)||"",O=i.getShaderInfoLog(A)||"",q=i.getShaderInfoLog(_)||"",Y=F.trim(),j=O.trim(),z=q.trim(),B=!0,K=!0;if(i.getProgramParameter(g,i.LINK_STATUS)===!1)if(B=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,g,A,_);else{let D=Bp(i,A,"vertex"),b=Bp(i,_,"fragment");st("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(g,i.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+Y+`
`+D+`
`+b)}else Y!==""?ze("WebGLProgram: Program Info Log:",Y):(j===""||z==="")&&(K=!1);K&&(I.diagnostics={runnable:B,programLog:Y,vertexShader:{log:j,prefix:m},fragmentShader:{log:z,prefix:p}})}i.deleteShader(A),i.deleteShader(_),R=new Zr(i,g),w=Mv(i,g)}let R;this.getUniforms=function(){return R===void 0&&E(this),R};let w;this.getAttributes=function(){return w===void 0&&E(this),w};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=i.getProgramParameter(g,fv)),S},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=pv++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=A,this.fragmentShader=_,this}var Dv=0,Lu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Fu(e),t.set(e,n)),n}},Fu=class{constructor(e){this.id=Dv++,this.code=e,this.usedTimes=0}};function Nv(r,e,t,n,i,s,a){let o=new Ia,l=new Lu,c=new Set,h=[],u=i.logarithmicDepthBuffer,d=i.vertexTextures,f=i.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(w){return c.add(w),w===0?"uv":`uv${w}`}function m(w,S,I,F,O){let q=F.fog,Y=O.geometry,j=w.isMeshStandardMaterial?F.environment:null,z=(w.isMeshStandardMaterial?t:e).get(w.envMap||j),B=z&&z.mapping===no?z.image.height:null,K=x[w.type];w.precision!==null&&(f=i.getMaxPrecision(w.precision),f!==w.precision&&ze("WebGLProgram.getParameters:",w.precision,"not supported, using",f,"instead."));let D=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,b=D!==void 0?D.length:0,N=0;Y.morphAttributes.position!==void 0&&(N=1),Y.morphAttributes.normal!==void 0&&(N=2),Y.morphAttributes.color!==void 0&&(N=3);let te,ne,we,X;if(K){let yt=Ei[K];te=yt.vertexShader,ne=yt.fragmentShader}else te=w.vertexShader,ne=w.fragmentShader,l.update(w),we=l.getVertexShaderID(w),X=l.getFragmentShaderID(w);let G=r.getRenderTarget(),J=r.state.buffers.depth.getReversed(),ve=O.isInstancedMesh===!0,fe=O.isBatchedMesh===!0,Ee=!!w.map,Ue=!!w.matcap,_e=!!z,Ne=!!w.aoMap,L=!!w.lightMap,ce=!!w.bumpMap,xe=!!w.normalMap,ee=!!w.displacementMap,se=!!w.emissiveMap,he=!!w.metalnessMap,le=!!w.roughnessMap,Se=w.anisotropy>0,P=w.clearcoat>0,T=w.dispersion>0,V=w.iridescence>0,ie=w.sheen>0,re=w.transmission>0,$=Se&&!!w.anisotropyMap,Ie=P&&!!w.clearcoatMap,Me=P&&!!w.clearcoatNormalMap,De=P&&!!w.clearcoatRoughnessMap,Ce=V&&!!w.iridescenceMap,oe=V&&!!w.iridescenceThicknessMap,de=ie&&!!w.sheenColorMap,Ve=ie&&!!w.sheenRoughnessMap,ke=!!w.specularMap,Ae=!!w.specularColorMap,Ge=!!w.specularIntensityMap,k=re&&!!w.transmissionMap,ye=re&&!!w.thicknessMap,me=!!w.gradientMap,be=!!w.alphaMap,ue=w.alphaTest>0,ae=!!w.alphaHash,Le=!!w.extensions,Je=Wi;w.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(Je=r.toneMapping);let wt={shaderID:K,shaderType:w.type,shaderName:w.name,vertexShader:te,fragmentShader:ne,defines:w.defines,customVertexShaderID:we,customFragmentShaderID:X,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:f,batching:fe,batchingColor:fe&&O._colorsTexture!==null,instancing:ve,instancingColor:ve&&O.instanceColor!==null,instancingMorph:ve&&O.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:G===null?r.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:on,alphaToCoverage:!!w.alphaToCoverage,map:Ee,matcap:Ue,envMap:_e,envMapMode:_e&&z.mapping,envMapCubeUVHeight:B,aoMap:Ne,lightMap:L,bumpMap:ce,normalMap:xe,displacementMap:d&&ee,emissiveMap:se,normalMapObjectSpace:xe&&w.normalMapType===up,normalMapTangentSpace:xe&&w.normalMapType===fu,metalnessMap:he,roughnessMap:le,anisotropy:Se,anisotropyMap:$,clearcoat:P,clearcoatMap:Ie,clearcoatNormalMap:Me,clearcoatRoughnessMap:De,dispersion:T,iridescence:V,iridescenceMap:Ce,iridescenceThicknessMap:oe,sheen:ie,sheenColorMap:de,sheenRoughnessMap:Ve,specularMap:ke,specularColorMap:Ae,specularIntensityMap:Ge,transmission:re,transmissionMap:k,thicknessMap:ye,gradientMap:me,opaque:w.transparent===!1&&w.blending===Ps&&w.alphaToCoverage===!1,alphaMap:be,alphaTest:ue,alphaHash:ae,combine:w.combine,mapUv:Ee&&g(w.map.channel),aoMapUv:Ne&&g(w.aoMap.channel),lightMapUv:L&&g(w.lightMap.channel),bumpMapUv:ce&&g(w.bumpMap.channel),normalMapUv:xe&&g(w.normalMap.channel),displacementMapUv:ee&&g(w.displacementMap.channel),emissiveMapUv:se&&g(w.emissiveMap.channel),metalnessMapUv:he&&g(w.metalnessMap.channel),roughnessMapUv:le&&g(w.roughnessMap.channel),anisotropyMapUv:$&&g(w.anisotropyMap.channel),clearcoatMapUv:Ie&&g(w.clearcoatMap.channel),clearcoatNormalMapUv:Me&&g(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:De&&g(w.clearcoatRoughnessMap.channel),iridescenceMapUv:Ce&&g(w.iridescenceMap.channel),iridescenceThicknessMapUv:oe&&g(w.iridescenceThicknessMap.channel),sheenColorMapUv:de&&g(w.sheenColorMap.channel),sheenRoughnessMapUv:Ve&&g(w.sheenRoughnessMap.channel),specularMapUv:ke&&g(w.specularMap.channel),specularColorMapUv:Ae&&g(w.specularColorMap.channel),specularIntensityMapUv:Ge&&g(w.specularIntensityMap.channel),transmissionMapUv:k&&g(w.transmissionMap.channel),thicknessMapUv:ye&&g(w.thicknessMap.channel),alphaMapUv:be&&g(w.alphaMap.channel),vertexTangents:!!Y.attributes.tangent&&(xe||Se),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!Y.attributes.uv&&(Ee||be),fog:!!q,useFog:w.fog===!0,fogExp2:!!q&&q.isFogExp2,flatShading:w.flatShading===!0&&w.wireframe===!1,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:J,skinning:O.isSkinnedMesh===!0,morphTargets:Y.morphAttributes.position!==void 0,morphNormals:Y.morphAttributes.normal!==void 0,morphColors:Y.morphAttributes.color!==void 0,morphTargetsCount:b,morphTextureStride:N,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:w.dithering,shadowMapEnabled:r.shadowMap.enabled&&I.length>0,shadowMapType:r.shadowMap.type,toneMapping:Je,decodeVideoTexture:Ee&&w.map.isVideoTexture===!0&&ot.getTransfer(w.map.colorSpace)===xt,decodeVideoTextureEmissive:se&&w.emissiveMap.isVideoTexture===!0&&ot.getTransfer(w.emissiveMap.colorSpace)===xt,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===pn,flipSided:w.side===_n,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Le&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Le&&w.extensions.multiDraw===!0||fe)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return wt.vertexUv1s=c.has(1),wt.vertexUv2s=c.has(2),wt.vertexUv3s=c.has(3),c.clear(),wt}function p(w){let S=[];if(w.shaderID?S.push(w.shaderID):(S.push(w.customVertexShaderID),S.push(w.customFragmentShaderID)),w.defines!==void 0)for(let I in w.defines)S.push(I),S.push(w.defines[I]);return w.isRawShaderMaterial===!1&&(y(S,w),v(S,w),S.push(r.outputColorSpace)),S.push(w.customProgramCacheKey),S.join()}function y(w,S){w.push(S.precision),w.push(S.outputColorSpace),w.push(S.envMapMode),w.push(S.envMapCubeUVHeight),w.push(S.mapUv),w.push(S.alphaMapUv),w.push(S.lightMapUv),w.push(S.aoMapUv),w.push(S.bumpMapUv),w.push(S.normalMapUv),w.push(S.displacementMapUv),w.push(S.emissiveMapUv),w.push(S.metalnessMapUv),w.push(S.roughnessMapUv),w.push(S.anisotropyMapUv),w.push(S.clearcoatMapUv),w.push(S.clearcoatNormalMapUv),w.push(S.clearcoatRoughnessMapUv),w.push(S.iridescenceMapUv),w.push(S.iridescenceThicknessMapUv),w.push(S.sheenColorMapUv),w.push(S.sheenRoughnessMapUv),w.push(S.specularMapUv),w.push(S.specularColorMapUv),w.push(S.specularIntensityMapUv),w.push(S.transmissionMapUv),w.push(S.thicknessMapUv),w.push(S.combine),w.push(S.fogExp2),w.push(S.sizeAttenuation),w.push(S.morphTargetsCount),w.push(S.morphAttributeCount),w.push(S.numDirLights),w.push(S.numPointLights),w.push(S.numSpotLights),w.push(S.numSpotLightMaps),w.push(S.numHemiLights),w.push(S.numRectAreaLights),w.push(S.numDirLightShadows),w.push(S.numPointLightShadows),w.push(S.numSpotLightShadows),w.push(S.numSpotLightShadowsWithMaps),w.push(S.numLightProbes),w.push(S.shadowMapType),w.push(S.toneMapping),w.push(S.numClippingPlanes),w.push(S.numClipIntersection),w.push(S.depthPacking)}function v(w,S){o.disableAll(),S.supportsVertexTextures&&o.enable(0),S.instancing&&o.enable(1),S.instancingColor&&o.enable(2),S.instancingMorph&&o.enable(3),S.matcap&&o.enable(4),S.envMap&&o.enable(5),S.normalMapObjectSpace&&o.enable(6),S.normalMapTangentSpace&&o.enable(7),S.clearcoat&&o.enable(8),S.iridescence&&o.enable(9),S.alphaTest&&o.enable(10),S.vertexColors&&o.enable(11),S.vertexAlphas&&o.enable(12),S.vertexUv1s&&o.enable(13),S.vertexUv2s&&o.enable(14),S.vertexUv3s&&o.enable(15),S.vertexTangents&&o.enable(16),S.anisotropy&&o.enable(17),S.alphaHash&&o.enable(18),S.batching&&o.enable(19),S.dispersion&&o.enable(20),S.batchingColor&&o.enable(21),S.gradientMap&&o.enable(22),w.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),w.push(o.mask)}function M(w){let S=x[w.type],I;if(S){let F=Ei[S];I=Mp.clone(F.uniforms)}else I=w.uniforms;return I}function A(w,S){let I;for(let F=0,O=h.length;F<O;F++){let q=h[F];if(q.cacheKey===S){I=q,++I.usedTimes;break}}return I===void 0&&(I=new Fv(r,S,w,s),h.push(I)),I}function _(w){if(--w.usedTimes===0){let S=h.indexOf(w);h[S]=h[h.length-1],h.pop(),w.destroy()}}function E(w){l.remove(w)}function R(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:M,acquireProgram:A,releaseProgram:_,releaseShaderCache:E,programs:h,dispose:R}}function Uv(){let r=new WeakMap;function e(a){return r.has(a)}function t(a){let o=r.get(a);return o===void 0&&(o={},r.set(a,o)),o}function n(a){r.delete(a)}function i(a,o,l){r.get(a)[o]=l}function s(){r=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:s}}function kv(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.z!==e.z?r.z-e.z:r.id-e.id}function Wp(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function qp(){let r=[],e=0,t=[],n=[],i=[];function s(){e=0,t.length=0,n.length=0,i.length=0}function a(u,d,f,x,g,m){let p=r[e];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:x,renderOrder:u.renderOrder,z:g,group:m},r[e]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=x,p.renderOrder=u.renderOrder,p.z=g,p.group=m),e++,p}function o(u,d,f,x,g,m){let p=a(u,d,f,x,g,m);f.transmission>0?n.push(p):f.transparent===!0?i.push(p):t.push(p)}function l(u,d,f,x,g,m){let p=a(u,d,f,x,g,m);f.transmission>0?n.unshift(p):f.transparent===!0?i.unshift(p):t.unshift(p)}function c(u,d){t.length>1&&t.sort(u||kv),n.length>1&&n.sort(d||Wp),i.length>1&&i.sort(d||Wp)}function h(){for(let u=e,d=r.length;u<d;u++){let f=r[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:i,init:s,push:o,unshift:l,finish:h,sort:c}}function Ov(){let r=new WeakMap;function e(n,i){let s=r.get(n),a;return s===void 0?(a=new qp,r.set(n,[a])):i>=s.length?(a=new qp,s.push(a)):a=s[i],a}function t(){r=new WeakMap}return{get:e,dispose:t}}function Bv(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new U,color:new He};break;case"SpotLight":t={position:new U,direction:new U,color:new He,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new He,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new He,groundColor:new He};break;case"RectAreaLight":t={color:new He,position:new U,halfWidth:new U,halfHeight:new U};break}return r[e.id]=t,t}}}function zv(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Be};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Be};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Be,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[e.id]=t,t}}}var Vv=0;function Gv(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function Hv(r){let e=new Bv,t=zv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new U);let i=new U,s=new Ze,a=new Ze;function o(c){let h=0,u=0,d=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let f=0,x=0,g=0,m=0,p=0,y=0,v=0,M=0,A=0,_=0,E=0;c.sort(Gv);for(let w=0,S=c.length;w<S;w++){let I=c[w],F=I.color,O=I.intensity,q=I.distance,Y=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)h+=F.r*O,u+=F.g*O,d+=F.b*O;else if(I.isLightProbe){for(let j=0;j<9;j++)n.probe[j].addScaledVector(I.sh.coefficients[j],O);E++}else if(I.isDirectionalLight){let j=e.get(I);if(j.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let z=I.shadow,B=t.get(I);B.shadowIntensity=z.intensity,B.shadowBias=z.bias,B.shadowNormalBias=z.normalBias,B.shadowRadius=z.radius,B.shadowMapSize=z.mapSize,n.directionalShadow[f]=B,n.directionalShadowMap[f]=Y,n.directionalShadowMatrix[f]=I.shadow.matrix,y++}n.directional[f]=j,f++}else if(I.isSpotLight){let j=e.get(I);j.position.setFromMatrixPosition(I.matrixWorld),j.color.copy(F).multiplyScalar(O),j.distance=q,j.coneCos=Math.cos(I.angle),j.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),j.decay=I.decay,n.spot[g]=j;let z=I.shadow;if(I.map&&(n.spotLightMap[A]=I.map,A++,z.updateMatrices(I),I.castShadow&&_++),n.spotLightMatrix[g]=z.matrix,I.castShadow){let B=t.get(I);B.shadowIntensity=z.intensity,B.shadowBias=z.bias,B.shadowNormalBias=z.normalBias,B.shadowRadius=z.radius,B.shadowMapSize=z.mapSize,n.spotShadow[g]=B,n.spotShadowMap[g]=Y,M++}g++}else if(I.isRectAreaLight){let j=e.get(I);j.color.copy(F).multiplyScalar(O),j.halfWidth.set(I.width*.5,0,0),j.halfHeight.set(0,I.height*.5,0),n.rectArea[m]=j,m++}else if(I.isPointLight){let j=e.get(I);if(j.color.copy(I.color).multiplyScalar(I.intensity),j.distance=I.distance,j.decay=I.decay,I.castShadow){let z=I.shadow,B=t.get(I);B.shadowIntensity=z.intensity,B.shadowBias=z.bias,B.shadowNormalBias=z.normalBias,B.shadowRadius=z.radius,B.shadowMapSize=z.mapSize,B.shadowCameraNear=z.camera.near,B.shadowCameraFar=z.camera.far,n.pointShadow[x]=B,n.pointShadowMap[x]=Y,n.pointShadowMatrix[x]=I.shadow.matrix,v++}n.point[x]=j,x++}else if(I.isHemisphereLight){let j=e.get(I);j.skyColor.copy(I.color).multiplyScalar(O),j.groundColor.copy(I.groundColor).multiplyScalar(O),n.hemi[p]=j,p++}}m>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Te.LTC_FLOAT_1,n.rectAreaLTC2=Te.LTC_FLOAT_2):(n.rectAreaLTC1=Te.LTC_HALF_1,n.rectAreaLTC2=Te.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let R=n.hash;(R.directionalLength!==f||R.pointLength!==x||R.spotLength!==g||R.rectAreaLength!==m||R.hemiLength!==p||R.numDirectionalShadows!==y||R.numPointShadows!==v||R.numSpotShadows!==M||R.numSpotMaps!==A||R.numLightProbes!==E)&&(n.directional.length=f,n.spot.length=g,n.rectArea.length=m,n.point.length=x,n.hemi.length=p,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=M+A-_,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=_,n.numLightProbes=E,R.directionalLength=f,R.pointLength=x,R.spotLength=g,R.rectAreaLength=m,R.hemiLength=p,R.numDirectionalShadows=y,R.numPointShadows=v,R.numSpotShadows=M,R.numSpotMaps=A,R.numLightProbes=E,n.version=Vv++)}function l(c,h){let u=0,d=0,f=0,x=0,g=0,m=h.matrixWorldInverse;for(let p=0,y=c.length;p<y;p++){let v=c[p];if(v.isDirectionalLight){let M=n.directional[u];M.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),M.direction.sub(i),M.direction.transformDirection(m),u++}else if(v.isSpotLight){let M=n.spot[f];M.position.setFromMatrixPosition(v.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),M.direction.sub(i),M.direction.transformDirection(m),f++}else if(v.isRectAreaLight){let M=n.rectArea[x];M.position.setFromMatrixPosition(v.matrixWorld),M.position.applyMatrix4(m),a.identity(),s.copy(v.matrixWorld),s.premultiply(m),a.extractRotation(s),M.halfWidth.set(v.width*.5,0,0),M.halfHeight.set(0,v.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),x++}else if(v.isPointLight){let M=n.point[d];M.position.setFromMatrixPosition(v.matrixWorld),M.position.applyMatrix4(m),d++}else if(v.isHemisphereLight){let M=n.hemi[g];M.direction.setFromMatrixPosition(v.matrixWorld),M.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:n}}function Xp(r){let e=new Hv(r),t=[],n=[];function i(h){c.camera=h,t.length=0,n.length=0}function s(h){t.push(h)}function a(h){n.push(h)}function o(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:o,setupLightsView:l,pushLight:s,pushShadow:a}}function Wv(r){let e=new WeakMap;function t(i,s=0){let a=e.get(i),o;return a===void 0?(o=new Xp(r),e.set(i,[o])):s>=a.length?(o=new Xp(r),a.push(o)):o=a[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var qv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Xv=`uniform sampler2D shadow_pass;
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
}`;function jv(r,e,t){let n=new Vr,i=new Be,s=new Be,a=new ft,o=new vc({depthPacking:hp}),l=new _c,c={},h=t.maxTextureSize,u={[oi]:_n,[_n]:oi,[pn]:pn},d=new Wn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Be},radius:{value:4}},vertexShader:qv,fragmentShader:Xv}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let x=new Dt;x.setAttribute("position",new Wt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new nn(x,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=eu;let p=this.type;this.render=function(_,E,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||_.length===0)return;let w=r.getRenderTarget(),S=r.getActiveCubeFace(),I=r.getActiveMipmapLevel(),F=r.state;F.setBlending(Ti),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let O=p!==Ai&&this.type===Ai,q=p===Ai&&this.type!==Ai;for(let Y=0,j=_.length;Y<j;Y++){let z=_[Y],B=z.shadow;if(B===void 0){ze("WebGLShadowMap:",z,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;i.copy(B.mapSize);let K=B.getFrameExtents();if(i.multiply(K),s.copy(B.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/K.x),i.x=s.x*K.x,B.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/K.y),i.y=s.y*K.y,B.mapSize.y=s.y)),B.map===null||O===!0||q===!0){let b=this.type!==Ai?{minFilter:rn,magFilter:rn}:{};B.map!==null&&B.map.dispose(),B.map=new yi(i.x,i.y,b),B.map.texture.name=z.name+".shadowMap",B.camera.updateProjectionMatrix()}r.setRenderTarget(B.map),r.clear();let D=B.getViewportCount();for(let b=0;b<D;b++){let N=B.getViewport(b);a.set(s.x*N.x,s.y*N.y,s.x*N.z,s.y*N.w),F.viewport(a),B.updateMatrices(z,b),n=B.getFrustum(),M(E,R,B.camera,z,this.type)}B.isPointLightShadow!==!0&&this.type===Ai&&y(B,R),B.needsUpdate=!1}p=this.type,m.needsUpdate=!1,r.setRenderTarget(w,S,I)};function y(_,E){let R=e.update(g);d.defines.VSM_SAMPLES!==_.blurSamples&&(d.defines.VSM_SAMPLES=_.blurSamples,f.defines.VSM_SAMPLES=_.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),_.mapPass===null&&(_.mapPass=new yi(i.x,i.y)),d.uniforms.shadow_pass.value=_.map.texture,d.uniforms.resolution.value=_.mapSize,d.uniforms.radius.value=_.radius,r.setRenderTarget(_.mapPass),r.clear(),r.renderBufferDirect(E,null,R,d,g,null),f.uniforms.shadow_pass.value=_.mapPass.texture,f.uniforms.resolution.value=_.mapSize,f.uniforms.radius.value=_.radius,r.setRenderTarget(_.map),r.clear(),r.renderBufferDirect(E,null,R,f,g,null)}function v(_,E,R,w){let S=null,I=R.isPointLight===!0?_.customDistanceMaterial:_.customDepthMaterial;if(I!==void 0)S=I;else if(S=R.isPointLight===!0?l:o,r.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){let F=S.uuid,O=E.uuid,q=c[F];q===void 0&&(q={},c[F]=q);let Y=q[O];Y===void 0&&(Y=S.clone(),q[O]=Y,E.addEventListener("dispose",A)),S=Y}if(S.visible=E.visible,S.wireframe=E.wireframe,w===Ai?S.side=E.shadowSide!==null?E.shadowSide:E.side:S.side=E.shadowSide!==null?E.shadowSide:u[E.side],S.alphaMap=E.alphaMap,S.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,S.map=E.map,S.clipShadows=E.clipShadows,S.clippingPlanes=E.clippingPlanes,S.clipIntersection=E.clipIntersection,S.displacementMap=E.displacementMap,S.displacementScale=E.displacementScale,S.displacementBias=E.displacementBias,S.wireframeLinewidth=E.wireframeLinewidth,S.linewidth=E.linewidth,R.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let F=r.properties.get(S);F.light=R}return S}function M(_,E,R,w,S){if(_.visible===!1)return;if(_.layers.test(E.layers)&&(_.isMesh||_.isLine||_.isPoints)&&(_.castShadow||_.receiveShadow&&S===Ai)&&(!_.frustumCulled||n.intersectsObject(_))){_.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,_.matrixWorld);let O=e.update(_),q=_.material;if(Array.isArray(q)){let Y=O.groups;for(let j=0,z=Y.length;j<z;j++){let B=Y[j],K=q[B.materialIndex];if(K&&K.visible){let D=v(_,K,w,S);_.onBeforeShadow(r,_,E,R,O,D,B),r.renderBufferDirect(R,null,O,D,_,B),_.onAfterShadow(r,_,E,R,O,D,B)}}}else if(q.visible){let Y=v(_,q,w,S);_.onBeforeShadow(r,_,E,R,O,Y,null),r.renderBufferDirect(R,null,O,Y,_,null),_.onAfterShadow(r,_,E,R,O,Y,null)}}let F=_.children;for(let O=0,q=F.length;O<q;O++)M(F[O],E,R,w,S)}function A(_){_.target.removeEventListener("dispose",A);for(let R in c){let w=c[R],S=_.target.uuid;S in w&&(w[S].dispose(),delete w[S])}}}var Yv={[Pc]:Ic,[Lc]:Nc,[Fc]:Uc,[Is]:Dc,[Ic]:Pc,[Nc]:Lc,[Uc]:Fc,[Dc]:Is};function Kv(r,e){function t(){let k=!1,ye=new ft,me=null,be=new ft(0,0,0,0);return{setMask:function(ue){me!==ue&&!k&&(r.colorMask(ue,ue,ue,ue),me=ue)},setLocked:function(ue){k=ue},setClear:function(ue,ae,Le,Je,wt){wt===!0&&(ue*=Je,ae*=Je,Le*=Je),ye.set(ue,ae,Le,Je),be.equals(ye)===!1&&(r.clearColor(ue,ae,Le,Je),be.copy(ye))},reset:function(){k=!1,me=null,be.set(-1,0,0,0)}}}function n(){let k=!1,ye=!1,me=null,be=null,ue=null;return{setReversed:function(ae){if(ye!==ae){let Le=e.get("EXT_clip_control");ae?Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.ZERO_TO_ONE_EXT):Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.NEGATIVE_ONE_TO_ONE_EXT),ye=ae;let Je=ue;ue=null,this.setClear(Je)}},getReversed:function(){return ye},setTest:function(ae){ae?G(r.DEPTH_TEST):J(r.DEPTH_TEST)},setMask:function(ae){me!==ae&&!k&&(r.depthMask(ae),me=ae)},setFunc:function(ae){if(ye&&(ae=Yv[ae]),be!==ae){switch(ae){case Pc:r.depthFunc(r.NEVER);break;case Ic:r.depthFunc(r.ALWAYS);break;case Lc:r.depthFunc(r.LESS);break;case Is:r.depthFunc(r.LEQUAL);break;case Fc:r.depthFunc(r.EQUAL);break;case Dc:r.depthFunc(r.GEQUAL);break;case Nc:r.depthFunc(r.GREATER);break;case Uc:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}be=ae}},setLocked:function(ae){k=ae},setClear:function(ae){ue!==ae&&(ye&&(ae=1-ae),r.clearDepth(ae),ue=ae)},reset:function(){k=!1,me=null,be=null,ue=null,ye=!1}}}function i(){let k=!1,ye=null,me=null,be=null,ue=null,ae=null,Le=null,Je=null,wt=null;return{setTest:function(yt){k||(yt?G(r.STENCIL_TEST):J(r.STENCIL_TEST))},setMask:function(yt){ye!==yt&&!k&&(r.stencilMask(yt),ye=yt)},setFunc:function(yt,pi,ei){(me!==yt||be!==pi||ue!==ei)&&(r.stencilFunc(yt,pi,ei),me=yt,be=pi,ue=ei)},setOp:function(yt,pi,ei){(ae!==yt||Le!==pi||Je!==ei)&&(r.stencilOp(yt,pi,ei),ae=yt,Le=pi,Je=ei)},setLocked:function(yt){k=yt},setClear:function(yt){wt!==yt&&(r.clearStencil(yt),wt=yt)},reset:function(){k=!1,ye=null,me=null,be=null,ue=null,ae=null,Le=null,Je=null,wt=null}}}let s=new t,a=new n,o=new i,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,f=[],x=null,g=!1,m=null,p=null,y=null,v=null,M=null,A=null,_=null,E=new He(0,0,0),R=0,w=!1,S=null,I=null,F=null,O=null,q=null,Y=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),j=!1,z=0,B=r.getParameter(r.VERSION);B.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(B)[1]),j=z>=1):B.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),j=z>=2);let K=null,D={},b=r.getParameter(r.SCISSOR_BOX),N=r.getParameter(r.VIEWPORT),te=new ft().fromArray(b),ne=new ft().fromArray(N);function we(k,ye,me,be){let ue=new Uint8Array(4),ae=r.createTexture();r.bindTexture(k,ae),r.texParameteri(k,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(k,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let Le=0;Le<me;Le++)k===r.TEXTURE_3D||k===r.TEXTURE_2D_ARRAY?r.texImage3D(ye,0,r.RGBA,1,1,be,0,r.RGBA,r.UNSIGNED_BYTE,ue):r.texImage2D(ye+Le,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,ue);return ae}let X={};X[r.TEXTURE_2D]=we(r.TEXTURE_2D,r.TEXTURE_2D,1),X[r.TEXTURE_CUBE_MAP]=we(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),X[r.TEXTURE_2D_ARRAY]=we(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),X[r.TEXTURE_3D]=we(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),G(r.DEPTH_TEST),a.setFunc(Is),ce(!1),xe($h),G(r.CULL_FACE),Ne(Ti);function G(k){h[k]!==!0&&(r.enable(k),h[k]=!0)}function J(k){h[k]!==!1&&(r.disable(k),h[k]=!1)}function ve(k,ye){return u[k]!==ye?(r.bindFramebuffer(k,ye),u[k]=ye,k===r.DRAW_FRAMEBUFFER&&(u[r.FRAMEBUFFER]=ye),k===r.FRAMEBUFFER&&(u[r.DRAW_FRAMEBUFFER]=ye),!0):!1}function fe(k,ye){let me=f,be=!1;if(k){me=d.get(ye),me===void 0&&(me=[],d.set(ye,me));let ue=k.textures;if(me.length!==ue.length||me[0]!==r.COLOR_ATTACHMENT0){for(let ae=0,Le=ue.length;ae<Le;ae++)me[ae]=r.COLOR_ATTACHMENT0+ae;me.length=ue.length,be=!0}}else me[0]!==r.BACK&&(me[0]=r.BACK,be=!0);be&&r.drawBuffers(me)}function Ee(k){return x!==k?(r.useProgram(k),x=k,!0):!1}let Ue={[as]:r.FUNC_ADD,[Lf]:r.FUNC_SUBTRACT,[Ff]:r.FUNC_REVERSE_SUBTRACT};Ue[Df]=r.MIN,Ue[Nf]=r.MAX;let _e={[Uf]:r.ZERO,[kf]:r.ONE,[Of]:r.SRC_COLOR,[ic]:r.SRC_ALPHA,[Wf]:r.SRC_ALPHA_SATURATE,[Gf]:r.DST_COLOR,[zf]:r.DST_ALPHA,[Bf]:r.ONE_MINUS_SRC_COLOR,[sc]:r.ONE_MINUS_SRC_ALPHA,[Hf]:r.ONE_MINUS_DST_COLOR,[Vf]:r.ONE_MINUS_DST_ALPHA,[qf]:r.CONSTANT_COLOR,[Xf]:r.ONE_MINUS_CONSTANT_COLOR,[jf]:r.CONSTANT_ALPHA,[Yf]:r.ONE_MINUS_CONSTANT_ALPHA};function Ne(k,ye,me,be,ue,ae,Le,Je,wt,yt){if(k===Ti){g===!0&&(J(r.BLEND),g=!1);return}if(g===!1&&(G(r.BLEND),g=!0),k!==If){if(k!==m||yt!==w){if((p!==as||M!==as)&&(r.blendEquation(r.FUNC_ADD),p=as,M=as),yt)switch(k){case Ps:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case tu:r.blendFunc(r.ONE,r.ONE);break;case nu:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case iu:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:st("WebGLState: Invalid blending: ",k);break}else switch(k){case Ps:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case tu:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case nu:st("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case iu:st("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:st("WebGLState: Invalid blending: ",k);break}y=null,v=null,A=null,_=null,E.set(0,0,0),R=0,m=k,w=yt}return}ue=ue||ye,ae=ae||me,Le=Le||be,(ye!==p||ue!==M)&&(r.blendEquationSeparate(Ue[ye],Ue[ue]),p=ye,M=ue),(me!==y||be!==v||ae!==A||Le!==_)&&(r.blendFuncSeparate(_e[me],_e[be],_e[ae],_e[Le]),y=me,v=be,A=ae,_=Le),(Je.equals(E)===!1||wt!==R)&&(r.blendColor(Je.r,Je.g,Je.b,wt),E.copy(Je),R=wt),m=k,w=!1}function L(k,ye){k.side===pn?J(r.CULL_FACE):G(r.CULL_FACE);let me=k.side===_n;ye&&(me=!me),ce(me),k.blending===Ps&&k.transparent===!1?Ne(Ti):Ne(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),a.setFunc(k.depthFunc),a.setTest(k.depthTest),a.setMask(k.depthWrite),s.setMask(k.colorWrite);let be=k.stencilWrite;o.setTest(be),be&&(o.setMask(k.stencilWriteMask),o.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),o.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),se(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?G(r.SAMPLE_ALPHA_TO_COVERAGE):J(r.SAMPLE_ALPHA_TO_COVERAGE)}function ce(k){S!==k&&(k?r.frontFace(r.CW):r.frontFace(r.CCW),S=k)}function xe(k){k!==Cf?(G(r.CULL_FACE),k!==I&&(k===$h?r.cullFace(r.BACK):k===Rf?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):J(r.CULL_FACE),I=k}function ee(k){k!==F&&(j&&r.lineWidth(k),F=k)}function se(k,ye,me){k?(G(r.POLYGON_OFFSET_FILL),(O!==ye||q!==me)&&(r.polygonOffset(ye,me),O=ye,q=me)):J(r.POLYGON_OFFSET_FILL)}function he(k){k?G(r.SCISSOR_TEST):J(r.SCISSOR_TEST)}function le(k){k===void 0&&(k=r.TEXTURE0+Y-1),K!==k&&(r.activeTexture(k),K=k)}function Se(k,ye,me){me===void 0&&(K===null?me=r.TEXTURE0+Y-1:me=K);let be=D[me];be===void 0&&(be={type:void 0,texture:void 0},D[me]=be),(be.type!==k||be.texture!==ye)&&(K!==me&&(r.activeTexture(me),K=me),r.bindTexture(k,ye||X[k]),be.type=k,be.texture=ye)}function P(){let k=D[K];k!==void 0&&k.type!==void 0&&(r.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function T(){try{r.compressedTexImage2D(...arguments)}catch(k){k("WebGLState:",k)}}function V(){try{r.compressedTexImage3D(...arguments)}catch(k){k("WebGLState:",k)}}function ie(){try{r.texSubImage2D(...arguments)}catch(k){k("WebGLState:",k)}}function re(){try{r.texSubImage3D(...arguments)}catch(k){k("WebGLState:",k)}}function $(){try{r.compressedTexSubImage2D(...arguments)}catch(k){k("WebGLState:",k)}}function Ie(){try{r.compressedTexSubImage3D(...arguments)}catch(k){k("WebGLState:",k)}}function Me(){try{r.texStorage2D(...arguments)}catch(k){k("WebGLState:",k)}}function De(){try{r.texStorage3D(...arguments)}catch(k){k("WebGLState:",k)}}function Ce(){try{r.texImage2D(...arguments)}catch(k){k("WebGLState:",k)}}function oe(){try{r.texImage3D(...arguments)}catch(k){k("WebGLState:",k)}}function de(k){te.equals(k)===!1&&(r.scissor(k.x,k.y,k.z,k.w),te.copy(k))}function Ve(k){ne.equals(k)===!1&&(r.viewport(k.x,k.y,k.z,k.w),ne.copy(k))}function ke(k,ye){let me=c.get(ye);me===void 0&&(me=new WeakMap,c.set(ye,me));let be=me.get(k);be===void 0&&(be=r.getUniformBlockIndex(ye,k.name),me.set(k,be))}function Ae(k,ye){let be=c.get(ye).get(k);l.get(ye)!==be&&(r.uniformBlockBinding(ye,be,k.__bindingPointIndex),l.set(ye,be))}function Ge(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),a.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),h={},K=null,D={},u={},d=new WeakMap,f=[],x=null,g=!1,m=null,p=null,y=null,v=null,M=null,A=null,_=null,E=new He(0,0,0),R=0,w=!1,S=null,I=null,F=null,O=null,q=null,te.set(0,0,r.canvas.width,r.canvas.height),ne.set(0,0,r.canvas.width,r.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:G,disable:J,bindFramebuffer:ve,drawBuffers:fe,useProgram:Ee,setBlending:Ne,setMaterial:L,setFlipSided:ce,setCullFace:xe,setLineWidth:ee,setPolygonOffset:se,setScissorTest:he,activeTexture:le,bindTexture:Se,unbindTexture:P,compressedTexImage2D:T,compressedTexImage3D:V,texImage2D:Ce,texImage3D:oe,updateUBOMapping:ke,uniformBlockBinding:Ae,texStorage2D:Me,texStorage3D:De,texSubImage2D:ie,texSubImage3D:re,compressedTexSubImage2D:$,compressedTexSubImage3D:Ie,scissor:de,viewport:Ve,reset:Ge}}function Jv(r,e,t,n,i,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Be,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(P,T){return f?new OffscreenCanvas(P,T):Fr("canvas")}function g(P,T,V){let ie=1,re=Se(P);if((re.width>V||re.height>V)&&(ie=V/Math.max(re.width,re.height)),ie<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let $=Math.floor(ie*re.width),Ie=Math.floor(ie*re.height);u===void 0&&(u=x($,Ie));let Me=T?x($,Ie):u;return Me.width=$,Me.height=Ie,Me.getContext("2d").drawImage(P,0,0,$,Ie),ze("WebGLRenderer: Texture has been resized from ("+re.width+"x"+re.height+") to ("+$+"x"+Ie+")."),Me}else return"data"in P&&ze("WebGLRenderer: Image in DataTexture is too big ("+re.width+"x"+re.height+")."),P;return P}function m(P){return P.generateMipmaps}function p(P){r.generateMipmap(P)}function y(P){return P.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?r.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function v(P,T,V,ie,re=!1){if(P!==null){if(r[P]!==void 0)return r[P];ze("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let $=T;if(T===r.RED&&(V===r.FLOAT&&($=r.R32F),V===r.HALF_FLOAT&&($=r.R16F),V===r.UNSIGNED_BYTE&&($=r.R8)),T===r.RED_INTEGER&&(V===r.UNSIGNED_BYTE&&($=r.R8UI),V===r.UNSIGNED_SHORT&&($=r.R16UI),V===r.UNSIGNED_INT&&($=r.R32UI),V===r.BYTE&&($=r.R8I),V===r.SHORT&&($=r.R16I),V===r.INT&&($=r.R32I)),T===r.RG&&(V===r.FLOAT&&($=r.RG32F),V===r.HALF_FLOAT&&($=r.RG16F),V===r.UNSIGNED_BYTE&&($=r.RG8)),T===r.RG_INTEGER&&(V===r.UNSIGNED_BYTE&&($=r.RG8UI),V===r.UNSIGNED_SHORT&&($=r.RG16UI),V===r.UNSIGNED_INT&&($=r.RG32UI),V===r.BYTE&&($=r.RG8I),V===r.SHORT&&($=r.RG16I),V===r.INT&&($=r.RG32I)),T===r.RGB_INTEGER&&(V===r.UNSIGNED_BYTE&&($=r.RGB8UI),V===r.UNSIGNED_SHORT&&($=r.RGB16UI),V===r.UNSIGNED_INT&&($=r.RGB32UI),V===r.BYTE&&($=r.RGB8I),V===r.SHORT&&($=r.RGB16I),V===r.INT&&($=r.RGB32I)),T===r.RGBA_INTEGER&&(V===r.UNSIGNED_BYTE&&($=r.RGBA8UI),V===r.UNSIGNED_SHORT&&($=r.RGBA16UI),V===r.UNSIGNED_INT&&($=r.RGBA32UI),V===r.BYTE&&($=r.RGBA8I),V===r.SHORT&&($=r.RGBA16I),V===r.INT&&($=r.RGBA32I)),T===r.RGB&&(V===r.UNSIGNED_INT_5_9_9_9_REV&&($=r.RGB9_E5),V===r.UNSIGNED_INT_10F_11F_11F_REV&&($=r.R11F_G11F_B10F)),T===r.RGBA){let Ie=re?Ea:ot.getTransfer(ie);V===r.FLOAT&&($=r.RGBA32F),V===r.HALF_FLOAT&&($=r.RGBA16F),V===r.UNSIGNED_BYTE&&($=Ie===xt?r.SRGB8_ALPHA8:r.RGBA8),V===r.UNSIGNED_SHORT_4_4_4_4&&($=r.RGBA4),V===r.UNSIGNED_SHORT_5_5_5_1&&($=r.RGB5_A1)}return($===r.R16F||$===r.R32F||$===r.RG16F||$===r.RG32F||$===r.RGBA16F||$===r.RGBA32F)&&e.get("EXT_color_buffer_float"),$}function M(P,T){let V;return P?T===null||T===us||T===jr?V=r.DEPTH24_STENCIL8:T===jn?V=r.DEPTH32F_STENCIL8:T===Xr&&(V=r.DEPTH24_STENCIL8,ze("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===us||T===jr?V=r.DEPTH_COMPONENT24:T===jn?V=r.DEPTH_COMPONENT32F:T===Xr&&(V=r.DEPTH_COMPONENT16),V}function A(P,T){return m(P)===!0||P.isFramebufferTexture&&P.minFilter!==rn&&P.minFilter!==an?Math.log2(Math.max(T.width,T.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?T.mipmaps.length:1}function _(P){let T=P.target;T.removeEventListener("dispose",_),R(T),T.isVideoTexture&&h.delete(T)}function E(P){let T=P.target;T.removeEventListener("dispose",E),S(T)}function R(P){let T=n.get(P);if(T.__webglInit===void 0)return;let V=P.source,ie=d.get(V);if(ie){let re=ie[T.__cacheKey];re.usedTimes--,re.usedTimes===0&&w(P),Object.keys(ie).length===0&&d.delete(V)}n.remove(P)}function w(P){let T=n.get(P);r.deleteTexture(T.__webglTexture);let V=P.source,ie=d.get(V);delete ie[T.__cacheKey],a.memory.textures--}function S(P){let T=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let ie=0;ie<6;ie++){if(Array.isArray(T.__webglFramebuffer[ie]))for(let re=0;re<T.__webglFramebuffer[ie].length;re++)r.deleteFramebuffer(T.__webglFramebuffer[ie][re]);else r.deleteFramebuffer(T.__webglFramebuffer[ie]);T.__webglDepthbuffer&&r.deleteRenderbuffer(T.__webglDepthbuffer[ie])}else{if(Array.isArray(T.__webglFramebuffer))for(let ie=0;ie<T.__webglFramebuffer.length;ie++)r.deleteFramebuffer(T.__webglFramebuffer[ie]);else r.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&r.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&r.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let ie=0;ie<T.__webglColorRenderbuffer.length;ie++)T.__webglColorRenderbuffer[ie]&&r.deleteRenderbuffer(T.__webglColorRenderbuffer[ie]);T.__webglDepthRenderbuffer&&r.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let V=P.textures;for(let ie=0,re=V.length;ie<re;ie++){let $=n.get(V[ie]);$.__webglTexture&&(r.deleteTexture($.__webglTexture),a.memory.textures--),n.remove(V[ie])}n.remove(P)}let I=0;function F(){I=0}function O(){let P=I;return P>=i.maxTextures&&ze("WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+i.maxTextures),I+=1,P}function q(P){let T=[];return T.push(P.wrapS),T.push(P.wrapT),T.push(P.wrapR||0),T.push(P.magFilter),T.push(P.minFilter),T.push(P.anisotropy),T.push(P.internalFormat),T.push(P.format),T.push(P.type),T.push(P.generateMipmaps),T.push(P.premultiplyAlpha),T.push(P.flipY),T.push(P.unpackAlignment),T.push(P.colorSpace),T.join()}function Y(P,T){let V=n.get(P);if(P.isVideoTexture&&he(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&V.__version!==P.version){let ie=P.image;if(ie===null)ze("WebGLRenderer: Texture marked for update but no image data found.");else if(ie.complete===!1)ze("WebGLRenderer: Texture marked for update but image is incomplete");else{X(V,P,T);return}}else P.isExternalTexture&&(V.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(r.TEXTURE_2D,V.__webglTexture,r.TEXTURE0+T)}function j(P,T){let V=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&V.__version!==P.version){X(V,P,T);return}else P.isExternalTexture&&(V.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(r.TEXTURE_2D_ARRAY,V.__webglTexture,r.TEXTURE0+T)}function z(P,T){let V=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&V.__version!==P.version){X(V,P,T);return}t.bindTexture(r.TEXTURE_3D,V.__webglTexture,r.TEXTURE0+T)}function B(P,T){let V=n.get(P);if(P.version>0&&V.__version!==P.version){G(V,P,T);return}t.bindTexture(r.TEXTURE_CUBE_MAP,V.__webglTexture,r.TEXTURE0+T)}let K={[gi]:r.REPEAT,[Hn]:r.CLAMP_TO_EDGE,[Ir]:r.MIRRORED_REPEAT},D={[rn]:r.NEAREST,[Bc]:r.NEAREST_MIPMAP_NEAREST,[Xs]:r.NEAREST_MIPMAP_LINEAR,[an]:r.LINEAR,[qr]:r.LINEAR_MIPMAP_NEAREST,[li]:r.LINEAR_MIPMAP_LINEAR},b={[dp]:r.NEVER,[bp]:r.ALWAYS,[fp]:r.LESS,[pu]:r.LEQUAL,[pp]:r.EQUAL,[gp]:r.GEQUAL,[mp]:r.GREATER,[xp]:r.NOTEQUAL};function N(P,T){if(T.type===jn&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===an||T.magFilter===qr||T.magFilter===Xs||T.magFilter===li||T.minFilter===an||T.minFilter===qr||T.minFilter===Xs||T.minFilter===li)&&ze("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(P,r.TEXTURE_WRAP_S,K[T.wrapS]),r.texParameteri(P,r.TEXTURE_WRAP_T,K[T.wrapT]),(P===r.TEXTURE_3D||P===r.TEXTURE_2D_ARRAY)&&r.texParameteri(P,r.TEXTURE_WRAP_R,K[T.wrapR]),r.texParameteri(P,r.TEXTURE_MAG_FILTER,D[T.magFilter]),r.texParameteri(P,r.TEXTURE_MIN_FILTER,D[T.minFilter]),T.compareFunction&&(r.texParameteri(P,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(P,r.TEXTURE_COMPARE_FUNC,b[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===rn||T.minFilter!==Xs&&T.minFilter!==li||T.type===jn&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let V=e.get("EXT_texture_filter_anisotropic");r.texParameterf(P,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,i.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function te(P,T){let V=!1;P.__webglInit===void 0&&(P.__webglInit=!0,T.addEventListener("dispose",_));let ie=T.source,re=d.get(ie);re===void 0&&(re={},d.set(ie,re));let $=q(T);if($!==P.__cacheKey){re[$]===void 0&&(re[$]={texture:r.createTexture(),usedTimes:0},a.memory.textures++,V=!0),re[$].usedTimes++;let Ie=re[P.__cacheKey];Ie!==void 0&&(re[P.__cacheKey].usedTimes--,Ie.usedTimes===0&&w(T)),P.__cacheKey=$,P.__webglTexture=re[$].texture}return V}function ne(P,T,V){return Math.floor(Math.floor(P/V)/T)}function we(P,T,V,ie){let $=P.updateRanges;if($.length===0)t.texSubImage2D(r.TEXTURE_2D,0,0,0,T.width,T.height,V,ie,T.data);else{$.sort((oe,de)=>oe.start-de.start);let Ie=0;for(let oe=1;oe<$.length;oe++){let de=$[Ie],Ve=$[oe],ke=de.start+de.count,Ae=ne(Ve.start,T.width,4),Ge=ne(de.start,T.width,4);Ve.start<=ke+1&&Ae===Ge&&ne(Ve.start+Ve.count-1,T.width,4)===Ae?de.count=Math.max(de.count,Ve.start+Ve.count-de.start):(++Ie,$[Ie]=Ve)}$.length=Ie+1;let Me=r.getParameter(r.UNPACK_ROW_LENGTH),De=r.getParameter(r.UNPACK_SKIP_PIXELS),Ce=r.getParameter(r.UNPACK_SKIP_ROWS);r.pixelStorei(r.UNPACK_ROW_LENGTH,T.width);for(let oe=0,de=$.length;oe<de;oe++){let Ve=$[oe],ke=Math.floor(Ve.start/4),Ae=Math.ceil(Ve.count/4),Ge=ke%T.width,k=Math.floor(ke/T.width),ye=Ae,me=1;r.pixelStorei(r.UNPACK_SKIP_PIXELS,Ge),r.pixelStorei(r.UNPACK_SKIP_ROWS,k),t.texSubImage2D(r.TEXTURE_2D,0,Ge,k,ye,me,V,ie,T.data)}P.clearUpdateRanges(),r.pixelStorei(r.UNPACK_ROW_LENGTH,Me),r.pixelStorei(r.UNPACK_SKIP_PIXELS,De),r.pixelStorei(r.UNPACK_SKIP_ROWS,Ce)}}function X(P,T,V){let ie=r.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(ie=r.TEXTURE_2D_ARRAY),T.isData3DTexture&&(ie=r.TEXTURE_3D);let re=te(P,T),$=T.source;t.bindTexture(ie,P.__webglTexture,r.TEXTURE0+V);let Ie=n.get($);if($.version!==Ie.__version||re===!0){t.activeTexture(r.TEXTURE0+V);let Me=ot.getPrimaries(ot.workingColorSpace),De=T.colorSpace===qi?null:ot.getPrimaries(T.colorSpace),Ce=T.colorSpace===qi||Me===De?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,T.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,T.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ce);let oe=g(T.image,!1,i.maxTextureSize);oe=le(T,oe);let de=s.convert(T.format,T.colorSpace),Ve=s.convert(T.type),ke=v(T.internalFormat,de,Ve,T.colorSpace,T.isVideoTexture);N(ie,T);let Ae,Ge=T.mipmaps,k=T.isVideoTexture!==!0,ye=Ie.__version===void 0||re===!0,me=$.dataReady,be=A(T,oe);if(T.isDepthTexture)ke=M(T.format===Yr,T.type),ye&&(k?t.texStorage2D(r.TEXTURE_2D,1,ke,oe.width,oe.height):t.texImage2D(r.TEXTURE_2D,0,ke,oe.width,oe.height,0,de,Ve,null));else if(T.isDataTexture)if(Ge.length>0){k&&ye&&t.texStorage2D(r.TEXTURE_2D,be,ke,Ge[0].width,Ge[0].height);for(let ue=0,ae=Ge.length;ue<ae;ue++)Ae=Ge[ue],k?me&&t.texSubImage2D(r.TEXTURE_2D,ue,0,0,Ae.width,Ae.height,de,Ve,Ae.data):t.texImage2D(r.TEXTURE_2D,ue,ke,Ae.width,Ae.height,0,de,Ve,Ae.data);T.generateMipmaps=!1}else k?(ye&&t.texStorage2D(r.TEXTURE_2D,be,ke,oe.width,oe.height),me&&we(T,oe,de,Ve)):t.texImage2D(r.TEXTURE_2D,0,ke,oe.width,oe.height,0,de,Ve,oe.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){k&&ye&&t.texStorage3D(r.TEXTURE_2D_ARRAY,be,ke,Ge[0].width,Ge[0].height,oe.depth);for(let ue=0,ae=Ge.length;ue<ae;ue++)if(Ae=Ge[ue],T.format!==Un)if(de!==null)if(k){if(me)if(T.layerUpdates.size>0){let Le=Mu(Ae.width,Ae.height,T.format,T.type);for(let Je of T.layerUpdates){let wt=Ae.data.subarray(Je*Le/Ae.data.BYTES_PER_ELEMENT,(Je+1)*Le/Ae.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ue,0,0,Je,Ae.width,Ae.height,1,de,wt)}T.clearLayerUpdates()}else t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ue,0,0,0,Ae.width,Ae.height,oe.depth,de,Ae.data)}else t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,ue,ke,Ae.width,Ae.height,oe.depth,0,Ae.data,0,0);else ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else k?me&&t.texSubImage3D(r.TEXTURE_2D_ARRAY,ue,0,0,0,Ae.width,Ae.height,oe.depth,de,Ve,Ae.data):t.texImage3D(r.TEXTURE_2D_ARRAY,ue,ke,Ae.width,Ae.height,oe.depth,0,de,Ve,Ae.data)}else{k&&ye&&t.texStorage2D(r.TEXTURE_2D,be,ke,Ge[0].width,Ge[0].height);for(let ue=0,ae=Ge.length;ue<ae;ue++)Ae=Ge[ue],T.format!==Un?de!==null?k?me&&t.compressedTexSubImage2D(r.TEXTURE_2D,ue,0,0,Ae.width,Ae.height,de,Ae.data):t.compressedTexImage2D(r.TEXTURE_2D,ue,ke,Ae.width,Ae.height,0,Ae.data):ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):k?me&&t.texSubImage2D(r.TEXTURE_2D,ue,0,0,Ae.width,Ae.height,de,Ve,Ae.data):t.texImage2D(r.TEXTURE_2D,ue,ke,Ae.width,Ae.height,0,de,Ve,Ae.data)}else if(T.isDataArrayTexture)if(k){if(ye&&t.texStorage3D(r.TEXTURE_2D_ARRAY,be,ke,oe.width,oe.height,oe.depth),me)if(T.layerUpdates.size>0){let ue=Mu(oe.width,oe.height,T.format,T.type);for(let ae of T.layerUpdates){let Le=oe.data.subarray(ae*ue/oe.data.BYTES_PER_ELEMENT,(ae+1)*ue/oe.data.BYTES_PER_ELEMENT);t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,ae,oe.width,oe.height,1,de,Ve,Le)}T.clearLayerUpdates()}else t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,oe.width,oe.height,oe.depth,de,Ve,oe.data)}else t.texImage3D(r.TEXTURE_2D_ARRAY,0,ke,oe.width,oe.height,oe.depth,0,de,Ve,oe.data);else if(T.isData3DTexture)k?(ye&&t.texStorage3D(r.TEXTURE_3D,be,ke,oe.width,oe.height,oe.depth),me&&t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,oe.width,oe.height,oe.depth,de,Ve,oe.data)):t.texImage3D(r.TEXTURE_3D,0,ke,oe.width,oe.height,oe.depth,0,de,Ve,oe.data);else if(T.isFramebufferTexture){if(ye)if(k)t.texStorage2D(r.TEXTURE_2D,be,ke,oe.width,oe.height);else{let ue=oe.width,ae=oe.height;for(let Le=0;Le<be;Le++)t.texImage2D(r.TEXTURE_2D,Le,ke,ue,ae,0,de,Ve,null),ue>>=1,ae>>=1}}else if(Ge.length>0){if(k&&ye){let ue=Se(Ge[0]);t.texStorage2D(r.TEXTURE_2D,be,ke,ue.width,ue.height)}for(let ue=0,ae=Ge.length;ue<ae;ue++)Ae=Ge[ue],k?me&&t.texSubImage2D(r.TEXTURE_2D,ue,0,0,de,Ve,Ae):t.texImage2D(r.TEXTURE_2D,ue,ke,de,Ve,Ae);T.generateMipmaps=!1}else if(k){if(ye){let ue=Se(oe);t.texStorage2D(r.TEXTURE_2D,be,ke,ue.width,ue.height)}me&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,de,Ve,oe)}else t.texImage2D(r.TEXTURE_2D,0,ke,de,Ve,oe);m(T)&&p(ie),Ie.__version=$.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function G(P,T,V){if(T.image.length!==6)return;let ie=te(P,T),re=T.source;t.bindTexture(r.TEXTURE_CUBE_MAP,P.__webglTexture,r.TEXTURE0+V);let $=n.get(re);if(re.version!==$.__version||ie===!0){t.activeTexture(r.TEXTURE0+V);let Ie=ot.getPrimaries(ot.workingColorSpace),Me=T.colorSpace===qi?null:ot.getPrimaries(T.colorSpace),De=T.colorSpace===qi||Ie===Me?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,T.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,T.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,De);let Ce=T.isCompressedTexture||T.image[0].isCompressedTexture,oe=T.image[0]&&T.image[0].isDataTexture,de=[];for(let ae=0;ae<6;ae++)!Ce&&!oe?de[ae]=g(T.image[ae],!0,i.maxCubemapSize):de[ae]=oe?T.image[ae].image:T.image[ae],de[ae]=le(T,de[ae]);let Ve=de[0],ke=s.convert(T.format,T.colorSpace),Ae=s.convert(T.type),Ge=v(T.internalFormat,ke,Ae,T.colorSpace),k=T.isVideoTexture!==!0,ye=$.__version===void 0||ie===!0,me=re.dataReady,be=A(T,Ve);N(r.TEXTURE_CUBE_MAP,T);let ue;if(Ce){k&&ye&&t.texStorage2D(r.TEXTURE_CUBE_MAP,be,Ge,Ve.width,Ve.height);for(let ae=0;ae<6;ae++){ue=de[ae].mipmaps;for(let Le=0;Le<ue.length;Le++){let Je=ue[Le];T.format!==Un?ke!==null?k?me&&t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Le,0,0,Je.width,Je.height,ke,Je.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Le,Ge,Je.width,Je.height,0,Je.data):ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):k?me&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Le,0,0,Je.width,Je.height,ke,Ae,Je.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Le,Ge,Je.width,Je.height,0,ke,Ae,Je.data)}}}else{if(ue=T.mipmaps,k&&ye){ue.length>0&&be++;let ae=Se(de[0]);t.texStorage2D(r.TEXTURE_CUBE_MAP,be,Ge,ae.width,ae.height)}for(let ae=0;ae<6;ae++)if(oe){k?me&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,0,0,de[ae].width,de[ae].height,ke,Ae,de[ae].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,Ge,de[ae].width,de[ae].height,0,ke,Ae,de[ae].data);for(let Le=0;Le<ue.length;Le++){let wt=ue[Le].image[ae].image;k?me&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Le+1,0,0,wt.width,wt.height,ke,Ae,wt.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Le+1,Ge,wt.width,wt.height,0,ke,Ae,wt.data)}}else{k?me&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,0,0,ke,Ae,de[ae]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,Ge,ke,Ae,de[ae]);for(let Le=0;Le<ue.length;Le++){let Je=ue[Le];k?me&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Le+1,0,0,ke,Ae,Je.image[ae]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Le+1,Ge,ke,Ae,Je.image[ae])}}}m(T)&&p(r.TEXTURE_CUBE_MAP),$.__version=re.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function J(P,T,V,ie,re,$){let Ie=s.convert(V.format,V.colorSpace),Me=s.convert(V.type),De=v(V.internalFormat,Ie,Me,V.colorSpace),Ce=n.get(T),oe=n.get(V);if(oe.__renderTarget=T,!Ce.__hasExternalTextures){let de=Math.max(1,T.width>>$),Ve=Math.max(1,T.height>>$);re===r.TEXTURE_3D||re===r.TEXTURE_2D_ARRAY?t.texImage3D(re,$,De,de,Ve,T.depth,0,Ie,Me,null):t.texImage2D(re,$,De,de,Ve,0,Ie,Me,null)}t.bindFramebuffer(r.FRAMEBUFFER,P),se(T)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,ie,re,oe.__webglTexture,0,ee(T)):(re===r.TEXTURE_2D||re>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&re<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,ie,re,oe.__webglTexture,$),t.bindFramebuffer(r.FRAMEBUFFER,null)}function ve(P,T,V){if(r.bindRenderbuffer(r.RENDERBUFFER,P),T.depthBuffer){let ie=T.depthTexture,re=ie&&ie.isDepthTexture?ie.type:null,$=M(T.stencilBuffer,re),Ie=T.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Me=ee(T);se(T)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Me,$,T.width,T.height):V?r.renderbufferStorageMultisample(r.RENDERBUFFER,Me,$,T.width,T.height):r.renderbufferStorage(r.RENDERBUFFER,$,T.width,T.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,Ie,r.RENDERBUFFER,P)}else{let ie=T.textures;for(let re=0;re<ie.length;re++){let $=ie[re],Ie=s.convert($.format,$.colorSpace),Me=s.convert($.type),De=v($.internalFormat,Ie,Me,$.colorSpace),Ce=ee(T);V&&se(T)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,Ce,De,T.width,T.height):se(T)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Ce,De,T.width,T.height):r.renderbufferStorage(r.RENDERBUFFER,De,T.width,T.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function fe(P,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(r.FRAMEBUFFER,P),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ie=n.get(T.depthTexture);ie.__renderTarget=T,(!ie.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),Y(T.depthTexture,0);let re=ie.__webglTexture,$=ee(T);if(T.depthTexture.format===Lr)se(T)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,re,0,$):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,re,0);else if(T.depthTexture.format===Yr)se(T)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,re,0,$):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,re,0);else throw new Error("Unknown depthTexture format")}function Ee(P){let T=n.get(P),V=P.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==P.depthTexture){let ie=P.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),ie){let re=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,ie.removeEventListener("dispose",re)};ie.addEventListener("dispose",re),T.__depthDisposeCallback=re}T.__boundDepthTexture=ie}if(P.depthTexture&&!T.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");let ie=P.texture.mipmaps;ie&&ie.length>0?fe(T.__webglFramebuffer[0],P):fe(T.__webglFramebuffer,P)}else if(V){T.__webglDepthbuffer=[];for(let ie=0;ie<6;ie++)if(t.bindFramebuffer(r.FRAMEBUFFER,T.__webglFramebuffer[ie]),T.__webglDepthbuffer[ie]===void 0)T.__webglDepthbuffer[ie]=r.createRenderbuffer(),ve(T.__webglDepthbuffer[ie],P,!1);else{let re=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,$=T.__webglDepthbuffer[ie];r.bindRenderbuffer(r.RENDERBUFFER,$),r.framebufferRenderbuffer(r.FRAMEBUFFER,re,r.RENDERBUFFER,$)}}else{let ie=P.texture.mipmaps;if(ie&&ie.length>0?t.bindFramebuffer(r.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(r.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=r.createRenderbuffer(),ve(T.__webglDepthbuffer,P,!1);else{let re=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,$=T.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,$),r.framebufferRenderbuffer(r.FRAMEBUFFER,re,r.RENDERBUFFER,$)}}t.bindFramebuffer(r.FRAMEBUFFER,null)}function Ue(P,T,V){let ie=n.get(P);T!==void 0&&J(ie.__webglFramebuffer,P,P.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),V!==void 0&&Ee(P)}function _e(P){let T=P.texture,V=n.get(P),ie=n.get(T);P.addEventListener("dispose",E);let re=P.textures,$=P.isWebGLCubeRenderTarget===!0,Ie=re.length>1;if(Ie||(ie.__webglTexture===void 0&&(ie.__webglTexture=r.createTexture()),ie.__version=T.version,a.memory.textures++),$){V.__webglFramebuffer=[];for(let Me=0;Me<6;Me++)if(T.mipmaps&&T.mipmaps.length>0){V.__webglFramebuffer[Me]=[];for(let De=0;De<T.mipmaps.length;De++)V.__webglFramebuffer[Me][De]=r.createFramebuffer()}else V.__webglFramebuffer[Me]=r.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){V.__webglFramebuffer=[];for(let Me=0;Me<T.mipmaps.length;Me++)V.__webglFramebuffer[Me]=r.createFramebuffer()}else V.__webglFramebuffer=r.createFramebuffer();if(Ie)for(let Me=0,De=re.length;Me<De;Me++){let Ce=n.get(re[Me]);Ce.__webglTexture===void 0&&(Ce.__webglTexture=r.createTexture(),a.memory.textures++)}if(P.samples>0&&se(P)===!1){V.__webglMultisampledFramebuffer=r.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let Me=0;Me<re.length;Me++){let De=re[Me];V.__webglColorRenderbuffer[Me]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,V.__webglColorRenderbuffer[Me]);let Ce=s.convert(De.format,De.colorSpace),oe=s.convert(De.type),de=v(De.internalFormat,Ce,oe,De.colorSpace,P.isXRRenderTarget===!0),Ve=ee(P);r.renderbufferStorageMultisample(r.RENDERBUFFER,Ve,de,P.width,P.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Me,r.RENDERBUFFER,V.__webglColorRenderbuffer[Me])}r.bindRenderbuffer(r.RENDERBUFFER,null),P.depthBuffer&&(V.__webglDepthRenderbuffer=r.createRenderbuffer(),ve(V.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if($){t.bindTexture(r.TEXTURE_CUBE_MAP,ie.__webglTexture),N(r.TEXTURE_CUBE_MAP,T);for(let Me=0;Me<6;Me++)if(T.mipmaps&&T.mipmaps.length>0)for(let De=0;De<T.mipmaps.length;De++)J(V.__webglFramebuffer[Me][De],P,T,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+Me,De);else J(V.__webglFramebuffer[Me],P,T,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0);m(T)&&p(r.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ie){for(let Me=0,De=re.length;Me<De;Me++){let Ce=re[Me],oe=n.get(Ce),de=r.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(de=P.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(de,oe.__webglTexture),N(de,Ce),J(V.__webglFramebuffer,P,Ce,r.COLOR_ATTACHMENT0+Me,de,0),m(Ce)&&p(de)}t.unbindTexture()}else{let Me=r.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(Me=P.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(Me,ie.__webglTexture),N(Me,T),T.mipmaps&&T.mipmaps.length>0)for(let De=0;De<T.mipmaps.length;De++)J(V.__webglFramebuffer[De],P,T,r.COLOR_ATTACHMENT0,Me,De);else J(V.__webglFramebuffer,P,T,r.COLOR_ATTACHMENT0,Me,0);m(T)&&p(Me),t.unbindTexture()}P.depthBuffer&&Ee(P)}function Ne(P){let T=P.textures;for(let V=0,ie=T.length;V<ie;V++){let re=T[V];if(m(re)){let $=y(P),Ie=n.get(re).__webglTexture;t.bindTexture($,Ie),p($),t.unbindTexture()}}}let L=[],ce=[];function xe(P){if(P.samples>0){if(se(P)===!1){let T=P.textures,V=P.width,ie=P.height,re=r.COLOR_BUFFER_BIT,$=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Ie=n.get(P),Me=T.length>1;if(Me)for(let Ce=0;Ce<T.length;Ce++)t.bindFramebuffer(r.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ce,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,Ie.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ce,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer);let De=P.texture.mipmaps;De&&De.length>0?t.bindFramebuffer(r.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer[0]):t.bindFramebuffer(r.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer);for(let Ce=0;Ce<T.length;Ce++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(re|=r.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(re|=r.STENCIL_BUFFER_BIT)),Me){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,Ie.__webglColorRenderbuffer[Ce]);let oe=n.get(T[Ce]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,oe,0)}r.blitFramebuffer(0,0,V,ie,0,0,V,ie,re,r.NEAREST),l===!0&&(L.length=0,ce.length=0,L.push(r.COLOR_ATTACHMENT0+Ce),P.depthBuffer&&P.resolveDepthBuffer===!1&&(L.push($),ce.push($),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,ce)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,L))}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),Me)for(let Ce=0;Ce<T.length;Ce++){t.bindFramebuffer(r.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ce,r.RENDERBUFFER,Ie.__webglColorRenderbuffer[Ce]);let oe=n.get(T[Ce]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,Ie.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ce,r.TEXTURE_2D,oe,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){let T=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[T])}}}function ee(P){return Math.min(i.maxSamples,P.samples)}function se(P){let T=n.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function he(P){let T=a.render.frame;h.get(P)!==T&&(h.set(P,T),P.update())}function le(P,T){let V=P.colorSpace,ie=P.format,re=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||V!==on&&V!==qi&&(ot.getTransfer(V)===xt?(ie!==Un||re!==hi)&&ze("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):st("WebGLTextures: Unsupported texture color space:",V)),T}function Se(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=O,this.resetTextureUnits=F,this.setTexture2D=Y,this.setTexture2DArray=j,this.setTexture3D=z,this.setTextureCube=B,this.rebindTextures=Ue,this.setupRenderTarget=_e,this.updateRenderTargetMipmap=Ne,this.updateMultisampleRenderTarget=xe,this.setupDepthRenderbuffer=Ee,this.setupFrameBufferTexture=J,this.useMultisampledRTT=se}function Zv(r,e){function t(n,i=qi){let s,a=ot.getTransfer(i);if(n===hi)return r.UNSIGNED_BYTE;if(n===Vc)return r.UNSIGNED_SHORT_4_4_4_4;if(n===Gc)return r.UNSIGNED_SHORT_5_5_5_1;if(n===cu)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===lu)return r.UNSIGNED_INT_10F_11F_11F_REV;if(n===au)return r.BYTE;if(n===ou)return r.SHORT;if(n===Xr)return r.UNSIGNED_SHORT;if(n===zc)return r.INT;if(n===us)return r.UNSIGNED_INT;if(n===jn)return r.FLOAT;if(n===js)return r.HALF_FLOAT;if(n===hu)return r.ALPHA;if(n===uu)return r.RGB;if(n===Un)return r.RGBA;if(n===Lr)return r.DEPTH_COMPONENT;if(n===Yr)return r.DEPTH_STENCIL;if(n===Hc)return r.RED;if(n===Wc)return r.RED_INTEGER;if(n===qc)return r.RG;if(n===Xc)return r.RG_INTEGER;if(n===jc)return r.RGBA_INTEGER;if(n===io||n===so||n===ro||n===ao)if(a===xt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===io)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===so)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ro)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ao)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===io)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===so)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ro)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ao)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Yc||n===Kc||n===Jc||n===Zc)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Yc)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Kc)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Jc)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Zc)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Qc||n===$c||n===el)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Qc||n===$c)return a===xt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===el)return a===xt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===tl||n===nl||n===il||n===sl||n===rl||n===al||n===ol||n===cl||n===ll||n===hl||n===ul||n===dl||n===fl||n===pl)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===tl)return a===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===nl)return a===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===il)return a===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===sl)return a===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===rl)return a===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===al)return a===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ol)return a===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===cl)return a===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ll)return a===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===hl)return a===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ul)return a===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===dl)return a===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===fl)return a===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===pl)return a===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ml||n===xl||n===gl)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===ml)return a===xt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===xl)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===gl)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===bl||n===yl||n===vl||n===_l)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===bl)return s.COMPRESSED_RED_RGTC1_EXT;if(n===yl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===vl)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===_l)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===jr?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:t}}var Qv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,$v=`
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

}`,Du=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ga(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Wn({vertexShader:Qv,fragmentShader:$v,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new nn(new ls(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Nu=class extends bi{constructor(e,t){super();let n=this,i=null,s=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,x=null,g=typeof XRWebGLBinding<"u",m=new Du,p={},y=t.getContextAttributes(),v=null,M=null,A=[],_=[],E=new Be,R=null,w=new Gt;w.viewport=new ft;let S=new Gt;S.viewport=new ft;let I=[w,S],F=new Ec,O=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let G=A[X];return G===void 0&&(G=new kr,A[X]=G),G.getTargetRaySpace()},this.getControllerGrip=function(X){let G=A[X];return G===void 0&&(G=new kr,A[X]=G),G.getGripSpace()},this.getHand=function(X){let G=A[X];return G===void 0&&(G=new kr,A[X]=G),G.getHandSpace()};function Y(X){let G=_.indexOf(X.inputSource);if(G===-1)return;let J=A[G];J!==void 0&&(J.update(X.inputSource,X.frame,c||a),J.dispatchEvent({type:X.type,data:X.inputSource}))}function j(){i.removeEventListener("select",Y),i.removeEventListener("selectstart",Y),i.removeEventListener("selectend",Y),i.removeEventListener("squeeze",Y),i.removeEventListener("squeezestart",Y),i.removeEventListener("squeezeend",Y),i.removeEventListener("end",j),i.removeEventListener("inputsourceschange",z);for(let X=0;X<A.length;X++){let G=_[X];G!==null&&(_[X]=null,A[X].disconnect(G))}O=null,q=null,m.reset();for(let X in p)delete p[X];e.setRenderTarget(v),f=null,d=null,u=null,i=null,M=null,we.stop(),n.isPresenting=!1,e.setPixelRatio(R),e.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){s=X,n.isPresenting===!0&&ze("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){o=X,n.isPresenting===!0&&ze("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&g&&(u=new XRWebGLBinding(i,t)),u},this.getFrame=function(){return x},this.getSession=function(){return i},this.setSession=async function(X){if(i=X,i!==null){if(v=e.getRenderTarget(),i.addEventListener("select",Y),i.addEventListener("selectstart",Y),i.addEventListener("selectend",Y),i.addEventListener("squeeze",Y),i.addEventListener("squeezestart",Y),i.addEventListener("squeezeend",Y),i.addEventListener("end",j),i.addEventListener("inputsourceschange",z),y.xrCompatible!==!0&&await t.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(E),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let J=null,ve=null,fe=null;y.depth&&(fe=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,J=y.stencil?Yr:Lr,ve=y.stencil?jr:us);let Ee={colorFormat:t.RGBA8,depthFormat:fe,scaleFactor:s};u=this.getBinding(),d=u.createProjectionLayer(Ee),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),M=new yi(d.textureWidth,d.textureHeight,{format:Un,type:hi,depthTexture:new Va(d.textureWidth,d.textureHeight,ve,void 0,void 0,void 0,void 0,void 0,void 0,J),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let J={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(i,t,J),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new yi(f.framebufferWidth,f.framebufferHeight,{format:Un,type:hi,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),we.setContext(i),we.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function z(X){for(let G=0;G<X.removed.length;G++){let J=X.removed[G],ve=_.indexOf(J);ve>=0&&(_[ve]=null,A[ve].disconnect(J))}for(let G=0;G<X.added.length;G++){let J=X.added[G],ve=_.indexOf(J);if(ve===-1){for(let Ee=0;Ee<A.length;Ee++)if(Ee>=_.length){_.push(J),ve=Ee;break}else if(_[Ee]===null){_[Ee]=J,ve=Ee;break}if(ve===-1)break}let fe=A[ve];fe&&fe.connect(J)}}let B=new U,K=new U;function D(X,G,J){B.setFromMatrixPosition(G.matrixWorld),K.setFromMatrixPosition(J.matrixWorld);let ve=B.distanceTo(K),fe=G.projectionMatrix.elements,Ee=J.projectionMatrix.elements,Ue=fe[14]/(fe[10]-1),_e=fe[14]/(fe[10]+1),Ne=(fe[9]+1)/fe[5],L=(fe[9]-1)/fe[5],ce=(fe[8]-1)/fe[0],xe=(Ee[8]+1)/Ee[0],ee=Ue*ce,se=Ue*xe,he=ve/(-ce+xe),le=he*-ce;if(G.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(le),X.translateZ(he),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),fe[10]===-1)X.projectionMatrix.copy(G.projectionMatrix),X.projectionMatrixInverse.copy(G.projectionMatrixInverse);else{let Se=Ue+he,P=_e+he,T=ee-le,V=se+(ve-le),ie=Ne*_e/P*Se,re=L*_e/P*Se;X.projectionMatrix.makePerspective(T,V,ie,re,Se,P),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function b(X,G){G===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(G.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(i===null)return;let G=X.near,J=X.far;m.texture!==null&&(m.depthNear>0&&(G=m.depthNear),m.depthFar>0&&(J=m.depthFar)),F.near=S.near=w.near=G,F.far=S.far=w.far=J,(O!==F.near||q!==F.far)&&(i.updateRenderState({depthNear:F.near,depthFar:F.far}),O=F.near,q=F.far),F.layers.mask=X.layers.mask|6,w.layers.mask=F.layers.mask&3,S.layers.mask=F.layers.mask&5;let ve=X.parent,fe=F.cameras;b(F,ve);for(let Ee=0;Ee<fe.length;Ee++)b(fe[Ee],ve);fe.length===2?D(F,w,S):F.projectionMatrix.copy(w.projectionMatrix),N(X,F,ve)};function N(X,G,J){J===null?X.matrix.copy(G.matrixWorld):(X.matrix.copy(J.matrixWorld),X.matrix.invert(),X.matrix.multiply(G.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(G.projectionMatrix),X.projectionMatrixInverse.copy(G.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Ds*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(X){l=X,d!==null&&(d.fixedFoveation=X),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=X)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(F)},this.getCameraTexture=function(X){return p[X]};let te=null;function ne(X,G){if(h=G.getViewerPose(c||a),x=G,h!==null){let J=h.views;f!==null&&(e.setRenderTargetFramebuffer(M,f.framebuffer),e.setRenderTarget(M));let ve=!1;J.length!==F.cameras.length&&(F.cameras.length=0,ve=!0);for(let _e=0;_e<J.length;_e++){let Ne=J[_e],L=null;if(f!==null)L=f.getViewport(Ne);else{let xe=u.getViewSubImage(d,Ne);L=xe.viewport,_e===0&&(e.setRenderTargetTextures(M,xe.colorTexture,xe.depthStencilTexture),e.setRenderTarget(M))}let ce=I[_e];ce===void 0&&(ce=new Gt,ce.layers.enable(_e),ce.viewport=new ft,I[_e]=ce),ce.matrix.fromArray(Ne.transform.matrix),ce.matrix.decompose(ce.position,ce.quaternion,ce.scale),ce.projectionMatrix.fromArray(Ne.projectionMatrix),ce.projectionMatrixInverse.copy(ce.projectionMatrix).invert(),ce.viewport.set(L.x,L.y,L.width,L.height),_e===0&&(F.matrix.copy(ce.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),ve===!0&&F.cameras.push(ce)}let fe=i.enabledFeatures;if(fe&&fe.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&g){u=n.getBinding();let _e=u.getDepthInformation(J[0]);_e&&_e.isValid&&_e.texture&&m.init(_e,i.renderState)}if(fe&&fe.includes("camera-access")&&g){e.state.unbindTexture(),u=n.getBinding();for(let _e=0;_e<J.length;_e++){let Ne=J[_e].camera;if(Ne){let L=p[Ne];L||(L=new Ga,p[Ne]=L);let ce=u.getCameraImage(Ne);L.sourceTexture=ce}}}}for(let J=0;J<A.length;J++){let ve=_[J],fe=A[J];ve!==null&&fe!==void 0&&fe.update(ve,G,c||a)}te&&te(X,G),G.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:G}),x=null}let we=new jp;we.setAnimationLoop(ne),this.setAnimationLoop=function(X){te=X},this.dispose=function(){}}},Js=new ci,e_=new Ze;function t_(r,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,bu(r)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,y,v,M){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),u(m,p)):p.isMeshPhongMaterial?(s(m,p),h(m,p)):p.isMeshStandardMaterial?(s(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,M)):p.isMeshMatcapMaterial?(s(m,p),x(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),g(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,y,v):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===_n&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===_n&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let y=e.get(p),v=y.envMap,M=y.envMapRotation;v&&(m.envMap.value=v,Js.copy(M),Js.x*=-1,Js.y*=-1,Js.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Js.y*=-1,Js.z*=-1),m.envMapRotation.value.setFromMatrix4(e_.makeRotationFromEuler(Js)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,y,v){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*y,m.scale.value=v*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,y){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===_n&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,p){p.matcap&&(m.matcap.value=p.matcap)}function g(m,p){let y=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function n_(r,e,t,n){let i={},s={},a=[],o=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,v){let M=v.program;n.uniformBlockBinding(y,M)}function c(y,v){let M=i[y.id];M===void 0&&(x(y),M=h(y),i[y.id]=M,y.addEventListener("dispose",m));let A=v.program;n.updateUBOMapping(y,A);let _=e.render.frame;s[y.id]!==_&&(d(y),s[y.id]=_)}function h(y){let v=u();y.__bindingPointIndex=v;let M=r.createBuffer(),A=y.__size,_=y.usage;return r.bindBuffer(r.UNIFORM_BUFFER,M),r.bufferData(r.UNIFORM_BUFFER,A,_),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,v,M),M}function u(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return st("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){let v=i[y.id],M=y.uniforms,A=y.__cache;r.bindBuffer(r.UNIFORM_BUFFER,v);for(let _=0,E=M.length;_<E;_++){let R=Array.isArray(M[_])?M[_]:[M[_]];for(let w=0,S=R.length;w<S;w++){let I=R[w];if(f(I,_,w,A)===!0){let F=I.__offset,O=Array.isArray(I.value)?I.value:[I.value],q=0;for(let Y=0;Y<O.length;Y++){let j=O[Y],z=g(j);typeof j=="number"||typeof j=="boolean"?(I.__data[0]=j,r.bufferSubData(r.UNIFORM_BUFFER,F+q,I.__data)):j.isMatrix3?(I.__data[0]=j.elements[0],I.__data[1]=j.elements[1],I.__data[2]=j.elements[2],I.__data[3]=0,I.__data[4]=j.elements[3],I.__data[5]=j.elements[4],I.__data[6]=j.elements[5],I.__data[7]=0,I.__data[8]=j.elements[6],I.__data[9]=j.elements[7],I.__data[10]=j.elements[8],I.__data[11]=0):(j.toArray(I.__data,q),q+=z.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,F,I.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function f(y,v,M,A){let _=y.value,E=v+"_"+M;if(A[E]===void 0)return typeof _=="number"||typeof _=="boolean"?A[E]=_:A[E]=_.clone(),!0;{let R=A[E];if(typeof _=="number"||typeof _=="boolean"){if(R!==_)return A[E]=_,!0}else if(R.equals(_)===!1)return R.copy(_),!0}return!1}function x(y){let v=y.uniforms,M=0,A=16;for(let E=0,R=v.length;E<R;E++){let w=Array.isArray(v[E])?v[E]:[v[E]];for(let S=0,I=w.length;S<I;S++){let F=w[S],O=Array.isArray(F.value)?F.value:[F.value];for(let q=0,Y=O.length;q<Y;q++){let j=O[q],z=g(j),B=M%A,K=B%z.boundary,D=B+K;M+=K,D!==0&&A-D<z.storage&&(M+=A-D),F.__data=new Float32Array(z.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=M,M+=z.storage}}}let _=M%A;return _>0&&(M+=A-_),y.__size=M,y.__cache={},this}function g(y){let v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=48,v.storage=48):y.isMatrix4?(v.boundary=64,v.storage=64):y.isTexture?ze("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ze("WebGLRenderer: Unsupported uniform value type.",y),v}function m(y){let v=y.target;v.removeEventListener("dispose",m);let M=a.indexOf(v.__bindingPointIndex);a.splice(M,1),r.deleteBuffer(i[v.id]),delete i[v.id],delete s[v.id]}function p(){for(let y in i)r.deleteBuffer(i[y]);a=[],i={},s={}}return{bind:l,update:c,dispose:p}}var i_=new Uint16Array([11481,15204,11534,15171,11808,15015,12385,14843,12894,14716,13396,14600,13693,14483,13976,14366,14237,14171,14405,13961,14511,13770,14605,13598,14687,13444,14760,13305,14822,13066,14876,12857,14923,12675,14963,12517,14997,12379,15025,12230,15049,12023,15070,11843,15086,11687,15100,11551,15111,11433,15120,11330,15127,11217,15132,11060,15135,10922,15138,10801,15139,10695,15139,10600,13012,14923,13020,14917,13064,14886,13176,14800,13349,14666,13513,14526,13724,14398,13960,14230,14200,14020,14383,13827,14488,13651,14583,13491,14667,13348,14740,13132,14803,12908,14856,12713,14901,12542,14938,12394,14968,12241,14992,12017,15010,11822,15024,11654,15034,11507,15041,11380,15044,11269,15044,11081,15042,10913,15037,10764,15031,10635,15023,10520,15014,10419,15003,10330,13657,14676,13658,14673,13670,14660,13698,14622,13750,14547,13834,14442,13956,14317,14112,14093,14291,13889,14407,13704,14499,13538,14586,13389,14664,13201,14733,12966,14792,12758,14842,12577,14882,12418,14915,12272,14940,12033,14959,11826,14972,11646,14980,11490,14983,11355,14983,11212,14979,11008,14971,10830,14961,10675,14950,10540,14936,10420,14923,10315,14909,10204,14894,10041,14089,14460,14090,14459,14096,14452,14112,14431,14141,14388,14186,14305,14252,14130,14341,13941,14399,13756,14467,13585,14539,13430,14610,13272,14677,13026,14737,12808,14790,12617,14833,12449,14869,12303,14896,12065,14916,11845,14929,11655,14937,11490,14939,11347,14936,11184,14930,10970,14921,10783,14912,10621,14900,10480,14885,10356,14867,10247,14848,10062,14827,9894,14805,9745,14400,14208,14400,14206,14402,14198,14406,14174,14415,14122,14427,14035,14444,13913,14469,13767,14504,13613,14548,13463,14598,13324,14651,13082,14704,12858,14752,12658,14795,12483,14831,12330,14860,12106,14881,11875,14895,11675,14903,11501,14905,11351,14903,11178,14900,10953,14892,10757,14880,10589,14865,10442,14847,10313,14827,10162,14805,9965,14782,9792,14757,9642,14731,9507,14562,13883,14562,13883,14563,13877,14566,13862,14570,13830,14576,13773,14584,13689,14595,13582,14613,13461,14637,13336,14668,13120,14704,12897,14741,12695,14776,12516,14808,12358,14835,12150,14856,11910,14870,11701,14878,11519,14882,11361,14884,11187,14880,10951,14871,10748,14858,10572,14842,10418,14823,10286,14801,10099,14777,9897,14751,9722,14725,9567,14696,9430,14666,9309,14702,13604,14702,13604,14702,13600,14703,13591,14705,13570,14707,13533,14709,13477,14712,13400,14718,13305,14727,13106,14743,12907,14762,12716,14784,12539,14807,12380,14827,12190,14844,11943,14855,11727,14863,11539,14870,11376,14871,11204,14868,10960,14858,10748,14845,10565,14829,10406,14809,10269,14786,10058,14761,9852,14734,9671,14705,9512,14674,9374,14641,9253,14608,9076,14821,13366,14821,13365,14821,13364,14821,13358,14821,13344,14821,13320,14819,13252,14817,13145,14815,13011,14814,12858,14817,12698,14823,12539,14832,12389,14841,12214,14850,11968,14856,11750,14861,11558,14866,11390,14867,11226,14862,10972,14853,10754,14840,10565,14823,10401,14803,10259,14780,10032,14754,9820,14725,9635,14694,9473,14661,9333,14627,9203,14593,8988,14557,8798,14923,13014,14922,13014,14922,13012,14922,13004,14920,12987,14919,12957,14915,12907,14909,12834,14902,12738,14894,12623,14888,12498,14883,12370,14880,12203,14878,11970,14875,11759,14873,11569,14874,11401,14872,11243,14865,10986,14855,10762,14842,10568,14825,10401,14804,10255,14781,10017,14754,9799,14725,9611,14692,9445,14658,9301,14623,9139,14587,8920,14548,8729,14509,8562,15008,12672,15008,12672,15008,12671,15007,12667,15005,12656,15001,12637,14997,12605,14989,12556,14978,12490,14966,12407,14953,12313,14940,12136,14927,11934,14914,11742,14903,11563,14896,11401,14889,11247,14879,10992,14866,10767,14851,10570,14833,10400,14812,10252,14789,10007,14761,9784,14731,9592,14698,9424,14663,9279,14627,9088,14588,8868,14548,8676,14508,8508,14467,8360,15080,12386,15080,12386,15079,12385,15078,12383,15076,12378,15072,12367,15066,12347,15057,12315,15045,12253,15030,12138,15012,11998,14993,11845,14972,11685,14951,11530,14935,11383,14920,11228,14904,10981,14887,10762,14870,10567,14850,10397,14827,10248,14803,9997,14774,9771,14743,9578,14710,9407,14674,9259,14637,9048,14596,8826,14555,8632,14514,8464,14471,8317,14427,8182,15139,12008,15139,12008,15138,12008,15137,12007,15135,12003,15130,11990,15124,11969,15115,11929,15102,11872,15086,11794,15064,11693,15041,11581,15013,11459,14987,11336,14966,11170,14944,10944,14921,10738,14898,10552,14875,10387,14850,10239,14824,9983,14794,9758,14762,9563,14728,9392,14692,9244,14653,9014,14611,8791,14569,8597,14526,8427,14481,8281,14436,8110,14391,7885,15188,11617,15188,11617,15187,11617,15186,11618,15183,11617,15179,11612,15173,11601,15163,11581,15150,11546,15133,11495,15110,11427,15083,11346,15051,11246,15024,11057,14996,10868,14967,10687,14938,10517,14911,10362,14882,10206,14853,9956,14821,9737,14787,9543,14752,9375,14715,9228,14675,8980,14632,8760,14589,8565,14544,8395,14498,8248,14451,8049,14404,7824,14357,7630,15228,11298,15228,11298,15227,11299,15226,11301,15223,11303,15219,11302,15213,11299,15204,11290,15191,11271,15174,11217,15150,11129,15119,11015,15087,10886,15057,10744,15024,10599,14990,10455,14957,10318,14924,10143,14891,9911,14856,9701,14820,9516,14782,9352,14744,9200,14703,8946,14659,8725,14615,8533,14568,8366,14521,8220,14472,7992,14423,7770,14374,7578,14315,7408,15260,10819,15260,10819,15259,10822,15258,10826,15256,10832,15251,10836,15246,10841,15237,10838,15225,10821,15207,10788,15183,10734,15151,10660,15120,10571,15087,10469,15049,10359,15012,10249,14974,10041,14937,9837,14900,9647,14860,9475,14820,9320,14779,9147,14736,8902,14691,8688,14646,8499,14598,8335,14549,8189,14499,7940,14448,7720,14397,7529,14347,7363,14256,7218,15285,10410,15285,10411,15285,10413,15284,10418,15282,10425,15278,10434,15272,10442,15264,10449,15252,10445,15235,10433,15210,10403,15179,10358,15149,10301,15113,10218,15073,10059,15033,9894,14991,9726,14951,9565,14909,9413,14865,9273,14822,9073,14777,8845,14730,8641,14682,8459,14633,8300,14583,8129,14531,7883,14479,7670,14426,7482,14373,7321,14305,7176,14201,6939,15305,9939,15305,9940,15305,9945,15304,9955,15302,9967,15298,9989,15293,10010,15286,10033,15274,10044,15258,10045,15233,10022,15205,9975,15174,9903,15136,9808,15095,9697,15053,9578,15009,9451,14965,9327,14918,9198,14871,8973,14825,8766,14775,8579,14725,8408,14675,8259,14622,8058,14569,7821,14515,7615,14460,7435,14405,7276,14350,7108,14256,6866,14149,6653,15321,9444,15321,9445,15321,9448,15320,9458,15317,9470,15314,9490,15310,9515,15302,9540,15292,9562,15276,9579,15251,9577,15226,9559,15195,9519,15156,9463,15116,9389,15071,9304,15025,9208,14978,9023,14927,8838,14878,8661,14827,8496,14774,8344,14722,8206,14667,7973,14612,7749,14556,7555,14499,7382,14443,7229,14385,7025,14322,6791,14210,6588,14100,6409,15333,8920,15333,8921,15332,8927,15332,8943,15329,8965,15326,9002,15322,9048,15316,9106,15307,9162,15291,9204,15267,9221,15244,9221,15212,9196,15175,9134,15133,9043,15088,8930,15040,8801,14990,8665,14938,8526,14886,8391,14830,8261,14775,8087,14719,7866,14661,7664,14603,7482,14544,7322,14485,7178,14426,6936,14367,6713,14281,6517,14166,6348,14054,6198,15341,8360,15341,8361,15341,8366,15341,8379,15339,8399,15336,8431,15332,8473,15326,8527,15318,8585,15302,8632,15281,8670,15258,8690,15227,8690,15191,8664,15149,8612,15104,8543,15055,8456,15001,8360,14948,8259,14892,8122,14834,7923,14776,7734,14716,7558,14656,7397,14595,7250,14534,7070,14472,6835,14410,6628,14350,6443,14243,6283,14125,6135,14010,5889,15348,7715,15348,7717,15348,7725,15347,7745,15345,7780,15343,7836,15339,7905,15334,8e3,15326,8103,15310,8193,15293,8239,15270,8270,15240,8287,15204,8283,15163,8260,15118,8223,15067,8143,15014,8014,14958,7873,14899,7723,14839,7573,14778,7430,14715,7293,14652,7164,14588,6931,14524,6720,14460,6531,14396,6362,14330,6210,14207,6015,14086,5781,13969,5576,15352,7114,15352,7116,15352,7128,15352,7159,15350,7195,15348,7237,15345,7299,15340,7374,15332,7457,15317,7544,15301,7633,15280,7703,15251,7754,15216,7775,15176,7767,15131,7733,15079,7670,15026,7588,14967,7492,14906,7387,14844,7278,14779,7171,14714,6965,14648,6770,14581,6587,14515,6420,14448,6269,14382,6123,14299,5881,14172,5665,14049,5477,13929,5310,15355,6329,15355,6330,15355,6339,15355,6362,15353,6410,15351,6472,15349,6572,15344,6688,15337,6835,15323,6985,15309,7142,15287,7220,15260,7277,15226,7310,15188,7326,15142,7318,15090,7285,15036,7239,14976,7177,14914,7045,14849,6892,14782,6736,14714,6581,14645,6433,14576,6293,14506,6164,14438,5946,14369,5733,14270,5540,14140,5369,14014,5216,13892,5043,15357,5483,15357,5484,15357,5496,15357,5528,15356,5597,15354,5692,15351,5835,15347,6011,15339,6195,15328,6317,15314,6446,15293,6566,15268,6668,15235,6746,15197,6796,15152,6811,15101,6790,15046,6748,14985,6673,14921,6583,14854,6479,14785,6371,14714,6259,14643,6149,14571,5946,14499,5750,14428,5567,14358,5401,14242,5250,14109,5111,13980,4870,13856,4657,15359,4555,15359,4557,15358,4573,15358,4633,15357,4715,15355,4841,15353,5061,15349,5216,15342,5391,15331,5577,15318,5770,15299,5967,15274,6150,15243,6223,15206,6280,15161,6310,15111,6317,15055,6300,14994,6262,14928,6208,14860,6141,14788,5994,14715,5838,14641,5684,14566,5529,14492,5384,14418,5247,14346,5121,14216,4892,14079,4682,13948,4496,13822,4330,15359,3498,15359,3501,15359,3520,15359,3598,15358,3719,15356,3860,15355,4137,15351,4305,15344,4563,15334,4809,15321,5116,15303,5273,15280,5418,15250,5547,15214,5653,15170,5722,15120,5761,15064,5763,15002,5733,14935,5673,14865,5597,14792,5504,14716,5400,14640,5294,14563,5185,14486,5041,14410,4841,14335,4655,14191,4482,14051,4325,13918,4183,13790,4012,15360,2282,15360,2285,15360,2306,15360,2401,15359,2547,15357,2748,15355,3103,15352,3349,15345,3675,15336,4020,15324,4272,15307,4496,15285,4716,15255,4908,15220,5086,15178,5170,15128,5214,15072,5234,15010,5231,14943,5206,14871,5166,14796,5102,14718,4971,14639,4833,14559,4687,14480,4541,14402,4401,14315,4268,14167,4142,14025,3958,13888,3747,13759,3556,15360,923,15360,925,15360,946,15360,1052,15359,1214,15357,1494,15356,1892,15352,2274,15346,2663,15338,3099,15326,3393,15309,3679,15288,3980,15260,4183,15226,4325,15185,4437,15136,4517,15080,4570,15018,4591,14950,4581,14877,4545,14800,4485,14720,4411,14638,4325,14556,4231,14475,4136,14395,3988,14297,3803,14145,3628,13999,3465,13861,3314,13729,3177,15360,263,15360,264,15360,272,15360,325,15359,407,15358,548,15356,780,15352,1144,15347,1580,15339,2099,15328,2425,15312,2795,15292,3133,15264,3329,15232,3517,15191,3689,15143,3819,15088,3923,15025,3978,14956,3999,14882,3979,14804,3931,14722,3855,14639,3756,14554,3645,14470,3529,14388,3409,14279,3289,14124,3173,13975,3055,13834,2848,13701,2658,15360,49,15360,49,15360,52,15360,75,15359,111,15358,201,15356,283,15353,519,15348,726,15340,1045,15329,1415,15314,1795,15295,2173,15269,2410,15237,2649,15197,2866,15150,3054,15095,3140,15032,3196,14963,3228,14888,3236,14808,3224,14725,3191,14639,3146,14553,3088,14466,2976,14382,2836,14262,2692,14103,2549,13952,2409,13808,2278,13674,2154,15360,4,15360,4,15360,4,15360,13,15359,33,15358,59,15357,112,15353,199,15348,302,15341,456,15331,628,15316,827,15297,1082,15272,1332,15241,1601,15202,1851,15156,2069,15101,2172,15039,2256,14970,2314,14894,2348,14813,2358,14728,2344,14640,2311,14551,2263,14463,2203,14376,2133,14247,2059,14084,1915,13930,1761,13784,1609,13648,1464,15360,0,15360,0,15360,0,15360,3,15359,18,15358,26,15357,53,15354,80,15348,97,15341,165,15332,238,15318,326,15299,427,15275,529,15245,654,15207,771,15161,885,15108,994,15046,1089,14976,1170,14900,1229,14817,1266,14731,1284,14641,1282,14550,1260,14460,1223,14370,1174,14232,1116,14066,1050,13909,981,13761,910,13623,839]),Xi=null;function s_(){return Xi===null&&(Xi=new zr(i_,32,32,qc,js),Xi.minFilter=an,Xi.magFilter=an,Xi.wrapS=Hn,Xi.wrapT=Hn,Xi.generateMipmaps=!1,Xi.needsUpdate=!0),Xi}var Tl=class{constructor(e={}){let{canvas:t=yp(),context:n=null,depth:i=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;let x=new Set([jc,Xc,Wc]),g=new Set([hi,us,Xr,jr,Vc,Gc]),m=new Uint32Array(4),p=new Int32Array(4),y=null,v=null,M=[],A=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Wi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,E=!1;this._outputColorSpace=Ot;let R=0,w=0,S=null,I=-1,F=null,O=new ft,q=new ft,Y=null,j=new He(0),z=0,B=t.width,K=t.height,D=1,b=null,N=null,te=new ft(0,0,B,K),ne=new ft(0,0,B,K),we=!1,X=new Vr,G=!1,J=!1,ve=new Ze,fe=new U,Ee=new ft,Ue={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},_e=!1;function Ne(){return S===null?D:1}let L=n;function ce(C,H){return t.getContext(C,H)}try{let C={alpha:!0,depth:i,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"181"}`),t.addEventListener("webglcontextlost",ue,!1),t.addEventListener("webglcontextrestored",ae,!1),t.addEventListener("webglcontextcreationerror",Le,!1),L===null){let H="webgl2";if(L=ce(H,C),L===null)throw ce(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw C("WebGLRenderer: "+C.message),C}let xe,ee,se,he,le,Se,P,T,V,ie,re,$,Ie,Me,De,Ce,oe,de,Ve,ke,Ae,Ge,k,ye;function me(){xe=new vy(L),xe.init(),Ge=new Zv(L,xe),ee=new uy(L,xe,e,Ge),se=new Kv(L,xe),ee.reversedDepthBuffer&&d&&se.buffers.depth.setReversed(!0),he=new Sy(L),le=new Uv,Se=new Jv(L,xe,se,le,ee,Ge,he),P=new fy(_),T=new yy(_),V=new Ex(L),k=new ly(L,V),ie=new _y(L,V,he,k),re=new Ay(L,ie,V,he),Ve=new wy(L,ee,Se),Ce=new dy(le),$=new Nv(_,P,T,xe,ee,k,Ce),Ie=new t_(_,le),Me=new Ov,De=new Wv(xe),de=new cy(_,P,T,se,re,f,l),oe=new jv(_,re,ee),ye=new n_(L,he,ee,se),ke=new hy(L,xe,he),Ae=new My(L,xe,he),he.programs=$.programs,_.capabilities=ee,_.extensions=xe,_.properties=le,_.renderLists=Me,_.shadowMap=oe,_.state=se,_.info=he}me();let be=new Nu(_,L);this.xr=be,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let C=xe.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=xe.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return D},this.setPixelRatio=function(C){C!==void 0&&(D=C,this.setSize(B,K,!1))},this.getSize=function(C){return C.set(B,K)},this.setSize=function(C,H,Z=!0){if(be.isPresenting){ze("WebGLRenderer: Can't change size while VR device is presenting.");return}B=C,K=H,t.width=Math.floor(C*D),t.height=Math.floor(H*D),Z===!0&&(t.style.width=C+"px",t.style.height=H+"px"),this.setViewport(0,0,C,H)},this.getDrawingBufferSize=function(C){return C.set(B*D,K*D).floor()},this.setDrawingBufferSize=function(C,H,Z){B=C,K=H,D=Z,t.width=Math.floor(C*Z),t.height=Math.floor(H*Z),this.setViewport(0,0,C,H)},this.getCurrentViewport=function(C){return C.copy(O)},this.getViewport=function(C){return C.copy(te)},this.setViewport=function(C,H,Z,Q){C.isVector4?te.set(C.x,C.y,C.z,C.w):te.set(C,H,Z,Q),se.viewport(O.copy(te).multiplyScalar(D).round())},this.getScissor=function(C){return C.copy(ne)},this.setScissor=function(C,H,Z,Q){C.isVector4?ne.set(C.x,C.y,C.z,C.w):ne.set(C,H,Z,Q),se.scissor(q.copy(ne).multiplyScalar(D).round())},this.getScissorTest=function(){return we},this.setScissorTest=function(C){se.setScissorTest(we=C)},this.setOpaqueSort=function(C){b=C},this.setTransparentSort=function(C){N=C},this.getClearColor=function(C){return C.copy(de.getClearColor())},this.setClearColor=function(){de.setClearColor(...arguments)},this.getClearAlpha=function(){return de.getClearAlpha()},this.setClearAlpha=function(){de.setClearAlpha(...arguments)},this.clear=function(C=!0,H=!0,Z=!0){let Q=0;if(C){let W=!1;if(S!==null){let ge=S.texture.format;W=x.has(ge)}if(W){let ge=S.texture.type,Re=g.has(ge),Fe=de.getClearColor(),Pe=de.getClearAlpha(),je=Fe.r,Ke=Fe.g,We=Fe.b;Re?(m[0]=je,m[1]=Ke,m[2]=We,m[3]=Pe,L.clearBufferuiv(L.COLOR,0,m)):(p[0]=je,p[1]=Ke,p[2]=We,p[3]=Pe,L.clearBufferiv(L.COLOR,0,p))}else Q|=L.COLOR_BUFFER_BIT}H&&(Q|=L.DEPTH_BUFFER_BIT),Z&&(Q|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ue,!1),t.removeEventListener("webglcontextrestored",ae,!1),t.removeEventListener("webglcontextcreationerror",Le,!1),de.dispose(),Me.dispose(),De.dispose(),le.dispose(),P.dispose(),T.dispose(),re.dispose(),k.dispose(),ye.dispose(),$.dispose(),be.dispose(),be.removeEventListener("sessionstart",kd),be.removeEventListener("sessionend",Od),_s.stop()};function ue(C){C.preventDefault(),Ra("WebGLRenderer: Context Lost."),E=!0}function ae(){Ra("WebGLRenderer: Context Restored."),E=!1;let C=he.autoReset,H=oe.enabled,Z=oe.autoUpdate,Q=oe.needsUpdate,W=oe.type;me(),he.autoReset=C,oe.enabled=H,oe.autoUpdate=Z,oe.needsUpdate=Q,oe.type=W}function Le(C){st("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function Je(C){let H=C.target;H.removeEventListener("dispose",Je),wt(H)}function wt(C){yt(C),le.remove(C)}function yt(C){let H=le.get(C).programs;H!==void 0&&(H.forEach(function(Z){$.releaseProgram(Z)}),C.isShaderMaterial&&$.releaseShaderCache(C))}this.renderBufferDirect=function(C,H,Z,Q,W,ge){H===null&&(H=Ue);let Re=W.isMesh&&W.matrixWorld.determinant()<0,Fe=dm(C,H,Z,Q,W);se.setMaterial(Q,Re);let Pe=Z.index,je=1;if(Q.wireframe===!0){if(Pe=ie.getWireframeAttribute(Z),Pe===void 0)return;je=2}let Ke=Z.drawRange,We=Z.attributes.position,at=Ke.start*je,vt=(Ke.start+Ke.count)*je;ge!==null&&(at=Math.max(at,ge.start*je),vt=Math.min(vt,(ge.start+ge.count)*je)),Pe!==null?(at=Math.max(at,0),vt=Math.min(vt,Pe.count)):We!=null&&(at=Math.max(at,0),vt=Math.min(vt,We.count));let Ut=vt-at;if(Ut<0||Ut===1/0)return;k.setup(W,Q,Fe,Z,Pe);let kt,Mt=ke;if(Pe!==null&&(kt=V.get(Pe),Mt=Ae,Mt.setIndex(kt)),W.isMesh)Q.wireframe===!0?(se.setLineWidth(Q.wireframeLinewidth*Ne()),Mt.setMode(L.LINES)):Mt.setMode(L.TRIANGLES);else if(W.isLine){let qe=Q.linewidth;qe===void 0&&(qe=1),se.setLineWidth(qe*Ne()),W.isLineSegments?Mt.setMode(L.LINES):W.isLineLoop?Mt.setMode(L.LINE_LOOP):Mt.setMode(L.LINE_STRIP)}else W.isPoints?Mt.setMode(L.POINTS):W.isSprite&&Mt.setMode(L.TRIANGLES);if(W.isBatchedMesh)if(W._multiDrawInstances!==null)Nr("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Mt.renderMultiDrawInstances(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount,W._multiDrawInstances);else if(xe.get("WEBGL_multi_draw"))Mt.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let qe=W._multiDrawStarts,Lt=W._multiDrawCounts,dt=W._multiDrawCount,Pn=Pe?V.get(Pe).bytesPerElement:1,mr=le.get(Q).currentProgram.getUniforms();for(let In=0;In<dt;In++)mr.setValue(L,"_gl_DrawID",In),Mt.render(qe[In]/Pn,Lt[In])}else if(W.isInstancedMesh)Mt.renderInstances(at,Ut,W.count);else if(Z.isInstancedBufferGeometry){let qe=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Lt=Math.min(Z.instanceCount,qe);Mt.renderInstances(at,Ut,Lt)}else Mt.render(at,Ut)};function pi(C,H,Z){C.transparent===!0&&C.side===pn&&C.forceSinglePass===!1?(C.side=_n,C.needsUpdate=!0,Po(C,H,Z),C.side=oi,C.needsUpdate=!0,Po(C,H,Z),C.side=pn):Po(C,H,Z)}this.compile=function(C,H,Z=null){Z===null&&(Z=C),v=De.get(Z),v.init(H),A.push(v),Z.traverseVisible(function(W){W.isLight&&W.layers.test(H.layers)&&(v.pushLight(W),W.castShadow&&v.pushShadow(W))}),C!==Z&&C.traverseVisible(function(W){W.isLight&&W.layers.test(H.layers)&&(v.pushLight(W),W.castShadow&&v.pushShadow(W))}),v.setupLights();let Q=new Set;return C.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let ge=W.material;if(ge)if(Array.isArray(ge))for(let Re=0;Re<ge.length;Re++){let Fe=ge[Re];pi(Fe,Z,W),Q.add(Fe)}else pi(ge,Z,W),Q.add(ge)}),v=A.pop(),Q},this.compileAsync=function(C,H,Z=null){let Q=this.compile(C,H,Z);return new Promise(W=>{function ge(){if(Q.forEach(function(Re){le.get(Re).currentProgram.isReady()&&Q.delete(Re)}),Q.size===0){W(C);return}setTimeout(ge,10)}xe.get("KHR_parallel_shader_compile")!==null?ge():setTimeout(ge,10)})};let ei=null;function um(C){ei&&ei(C)}function kd(){_s.stop()}function Od(){_s.start()}let _s=new jp;_s.setAnimationLoop(um),typeof self<"u"&&_s.setContext(self),this.setAnimationLoop=function(C){ei=C,be.setAnimationLoop(C),C===null?_s.stop():_s.start()},be.addEventListener("sessionstart",kd),be.addEventListener("sessionend",Od),this.render=function(C,H){if(H!==void 0&&H.isCamera!==!0){st("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),be.enabled===!0&&be.isPresenting===!0&&(be.cameraAutoUpdate===!0&&be.updateCamera(H),H=be.getCamera()),C.isScene===!0&&C.onBeforeRender(_,C,H,S),v=De.get(C,A.length),v.init(H),A.push(v),ve.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),X.setFromProjectionMatrix(ve,ri,H.reversedDepth),J=this.localClippingEnabled,G=Ce.init(this.clippingPlanes,J),y=Me.get(C,M.length),y.init(),M.push(y),be.enabled===!0&&be.isPresenting===!0){let ge=_.xr.getDepthSensingMesh();ge!==null&&fh(ge,H,-1/0,_.sortObjects)}fh(C,H,0,_.sortObjects),y.finish(),_.sortObjects===!0&&y.sort(b,N),_e=be.enabled===!1||be.isPresenting===!1||be.hasDepthSensing()===!1,_e&&de.addToRenderList(y,C),this.info.render.frame++,G===!0&&Ce.beginShadows();let Z=v.state.shadowsArray;oe.render(Z,C,H),G===!0&&Ce.endShadows(),this.info.autoReset===!0&&this.info.reset();let Q=y.opaque,W=y.transmissive;if(v.setupLights(),H.isArrayCamera){let ge=H.cameras;if(W.length>0)for(let Re=0,Fe=ge.length;Re<Fe;Re++){let Pe=ge[Re];zd(Q,W,C,Pe)}_e&&de.render(C);for(let Re=0,Fe=ge.length;Re<Fe;Re++){let Pe=ge[Re];Bd(y,C,Pe,Pe.viewport)}}else W.length>0&&zd(Q,W,C,H),_e&&de.render(C),Bd(y,C,H);S!==null&&w===0&&(Se.updateMultisampleRenderTarget(S),Se.updateRenderTargetMipmap(S)),C.isScene===!0&&C.onAfterRender(_,C,H),k.resetDefaultState(),I=-1,F=null,A.pop(),A.length>0?(v=A[A.length-1],G===!0&&Ce.setGlobalState(_.clippingPlanes,v.state.camera)):v=null,M.pop(),M.length>0?y=M[M.length-1]:y=null};function fh(C,H,Z,Q){if(C.visible===!1)return;if(C.layers.test(H.layers)){if(C.isGroup)Z=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(H);else if(C.isLight)v.pushLight(C),C.castShadow&&v.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||X.intersectsSprite(C)){Q&&Ee.setFromMatrixPosition(C.matrixWorld).applyMatrix4(ve);let Re=re.update(C),Fe=C.material;Fe.visible&&y.push(C,Re,Fe,Z,Ee.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||X.intersectsObject(C))){let Re=re.update(C),Fe=C.material;if(Q&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Ee.copy(C.boundingSphere.center)):(Re.boundingSphere===null&&Re.computeBoundingSphere(),Ee.copy(Re.boundingSphere.center)),Ee.applyMatrix4(C.matrixWorld).applyMatrix4(ve)),Array.isArray(Fe)){let Pe=Re.groups;for(let je=0,Ke=Pe.length;je<Ke;je++){let We=Pe[je],at=Fe[We.materialIndex];at&&at.visible&&y.push(C,Re,at,Z,Ee.z,We)}}else Fe.visible&&y.push(C,Re,Fe,Z,Ee.z,null)}}let ge=C.children;for(let Re=0,Fe=ge.length;Re<Fe;Re++)fh(ge[Re],H,Z,Q)}function Bd(C,H,Z,Q){let{opaque:W,transmissive:ge,transparent:Re}=C;v.setupLightsView(Z),G===!0&&Ce.setGlobalState(_.clippingPlanes,Z),Q&&se.viewport(O.copy(Q)),W.length>0&&Ro(W,H,Z),ge.length>0&&Ro(ge,H,Z),Re.length>0&&Ro(Re,H,Z),se.buffers.depth.setTest(!0),se.buffers.depth.setMask(!0),se.buffers.color.setMask(!0),se.setPolygonOffset(!1)}function zd(C,H,Z,Q){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;v.state.transmissionRenderTarget[Q.id]===void 0&&(v.state.transmissionRenderTarget[Q.id]=new yi(1,1,{generateMipmaps:!0,type:xe.has("EXT_color_buffer_half_float")||xe.has("EXT_color_buffer_float")?js:hi,minFilter:li,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ot.workingColorSpace}));let ge=v.state.transmissionRenderTarget[Q.id],Re=Q.viewport||O;ge.setSize(Re.z*_.transmissionResolutionScale,Re.w*_.transmissionResolutionScale);let Fe=_.getRenderTarget(),Pe=_.getActiveCubeFace(),je=_.getActiveMipmapLevel();_.setRenderTarget(ge),_.getClearColor(j),z=_.getClearAlpha(),z<1&&_.setClearColor(16777215,.5),_.clear(),_e&&de.render(Z);let Ke=_.toneMapping;_.toneMapping=Wi;let We=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),v.setupLightsView(Q),G===!0&&Ce.setGlobalState(_.clippingPlanes,Q),Ro(C,Z,Q),Se.updateMultisampleRenderTarget(ge),Se.updateRenderTargetMipmap(ge),xe.has("WEBGL_multisampled_render_to_texture")===!1){let at=!1;for(let vt=0,Ut=H.length;vt<Ut;vt++){let kt=H[vt],{object:Mt,geometry:qe,material:Lt,group:dt}=kt;if(Lt.side===pn&&Mt.layers.test(Q.layers)){let Pn=Lt.side;Lt.side=_n,Lt.needsUpdate=!0,Vd(Mt,Z,Q,qe,Lt,dt),Lt.side=Pn,Lt.needsUpdate=!0,at=!0}}at===!0&&(Se.updateMultisampleRenderTarget(ge),Se.updateRenderTargetMipmap(ge))}_.setRenderTarget(Fe,Pe,je),_.setClearColor(j,z),We!==void 0&&(Q.viewport=We),_.toneMapping=Ke}function Ro(C,H,Z){let Q=H.isScene===!0?H.overrideMaterial:null;for(let W=0,ge=C.length;W<ge;W++){let Re=C[W],{object:Fe,geometry:Pe,group:je}=Re,Ke=Re.material;Ke.allowOverride===!0&&Q!==null&&(Ke=Q),Fe.layers.test(Z.layers)&&Vd(Fe,H,Z,Pe,Ke,je)}}function Vd(C,H,Z,Q,W,ge){C.onBeforeRender(_,H,Z,Q,W,ge),C.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),W.onBeforeRender(_,H,Z,Q,C,ge),W.transparent===!0&&W.side===pn&&W.forceSinglePass===!1?(W.side=_n,W.needsUpdate=!0,_.renderBufferDirect(Z,H,Q,W,C,ge),W.side=oi,W.needsUpdate=!0,_.renderBufferDirect(Z,H,Q,W,C,ge),W.side=pn):_.renderBufferDirect(Z,H,Q,W,C,ge),C.onAfterRender(_,H,Z,Q,W,ge)}function Po(C,H,Z){H.isScene!==!0&&(H=Ue);let Q=le.get(C),W=v.state.lights,ge=v.state.shadowsArray,Re=W.state.version,Fe=$.getParameters(C,W.state,ge,H,Z),Pe=$.getProgramCacheKey(Fe),je=Q.programs;Q.environment=C.isMeshStandardMaterial?H.environment:null,Q.fog=H.fog,Q.envMap=(C.isMeshStandardMaterial?T:P).get(C.envMap||Q.environment),Q.envMapRotation=Q.environment!==null&&C.envMap===null?H.environmentRotation:C.envMapRotation,je===void 0&&(C.addEventListener("dispose",Je),je=new Map,Q.programs=je);let Ke=je.get(Pe);if(Ke!==void 0){if(Q.currentProgram===Ke&&Q.lightsStateVersion===Re)return Hd(C,Fe),Ke}else Fe.uniforms=$.getUniforms(C),C.onBeforeCompile(Fe,_),Ke=$.acquireProgram(Fe,Pe),je.set(Pe,Ke),Q.uniforms=Fe.uniforms;let We=Q.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(We.clippingPlanes=Ce.uniform),Hd(C,Fe),Q.needsLights=pm(C),Q.lightsStateVersion=Re,Q.needsLights&&(We.ambientLightColor.value=W.state.ambient,We.lightProbe.value=W.state.probe,We.directionalLights.value=W.state.directional,We.directionalLightShadows.value=W.state.directionalShadow,We.spotLights.value=W.state.spot,We.spotLightShadows.value=W.state.spotShadow,We.rectAreaLights.value=W.state.rectArea,We.ltc_1.value=W.state.rectAreaLTC1,We.ltc_2.value=W.state.rectAreaLTC2,We.pointLights.value=W.state.point,We.pointLightShadows.value=W.state.pointShadow,We.hemisphereLights.value=W.state.hemi,We.directionalShadowMap.value=W.state.directionalShadowMap,We.directionalShadowMatrix.value=W.state.directionalShadowMatrix,We.spotShadowMap.value=W.state.spotShadowMap,We.spotLightMatrix.value=W.state.spotLightMatrix,We.spotLightMap.value=W.state.spotLightMap,We.pointShadowMap.value=W.state.pointShadowMap,We.pointShadowMatrix.value=W.state.pointShadowMatrix),Q.currentProgram=Ke,Q.uniformsList=null,Ke}function Gd(C){if(C.uniformsList===null){let H=C.currentProgram.getUniforms();C.uniformsList=Zr.seqWithValue(H.seq,C.uniforms)}return C.uniformsList}function Hd(C,H){let Z=le.get(C);Z.outputColorSpace=H.outputColorSpace,Z.batching=H.batching,Z.batchingColor=H.batchingColor,Z.instancing=H.instancing,Z.instancingColor=H.instancingColor,Z.instancingMorph=H.instancingMorph,Z.skinning=H.skinning,Z.morphTargets=H.morphTargets,Z.morphNormals=H.morphNormals,Z.morphColors=H.morphColors,Z.morphTargetsCount=H.morphTargetsCount,Z.numClippingPlanes=H.numClippingPlanes,Z.numIntersection=H.numClipIntersection,Z.vertexAlphas=H.vertexAlphas,Z.vertexTangents=H.vertexTangents,Z.toneMapping=H.toneMapping}function dm(C,H,Z,Q,W){H.isScene!==!0&&(H=Ue),Se.resetTextureUnits();let ge=H.fog,Re=Q.isMeshStandardMaterial?H.environment:null,Fe=S===null?_.outputColorSpace:S.isXRRenderTarget===!0?S.texture.colorSpace:on,Pe=(Q.isMeshStandardMaterial?T:P).get(Q.envMap||Re),je=Q.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,Ke=!!Z.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),We=!!Z.morphAttributes.position,at=!!Z.morphAttributes.normal,vt=!!Z.morphAttributes.color,Ut=Wi;Q.toneMapped&&(S===null||S.isXRRenderTarget===!0)&&(Ut=_.toneMapping);let kt=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,Mt=kt!==void 0?kt.length:0,qe=le.get(Q),Lt=v.state.lights;if(G===!0&&(J===!0||C!==F)){let yn=C===F&&Q.id===I;Ce.setState(Q,C,yn)}let dt=!1;Q.version===qe.__version?(qe.needsLights&&qe.lightsStateVersion!==Lt.state.version||qe.outputColorSpace!==Fe||W.isBatchedMesh&&qe.batching===!1||!W.isBatchedMesh&&qe.batching===!0||W.isBatchedMesh&&qe.batchingColor===!0&&W.colorTexture===null||W.isBatchedMesh&&qe.batchingColor===!1&&W.colorTexture!==null||W.isInstancedMesh&&qe.instancing===!1||!W.isInstancedMesh&&qe.instancing===!0||W.isSkinnedMesh&&qe.skinning===!1||!W.isSkinnedMesh&&qe.skinning===!0||W.isInstancedMesh&&qe.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&qe.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&qe.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&qe.instancingMorph===!1&&W.morphTexture!==null||qe.envMap!==Pe||Q.fog===!0&&qe.fog!==ge||qe.numClippingPlanes!==void 0&&(qe.numClippingPlanes!==Ce.numPlanes||qe.numIntersection!==Ce.numIntersection)||qe.vertexAlphas!==je||qe.vertexTangents!==Ke||qe.morphTargets!==We||qe.morphNormals!==at||qe.morphColors!==vt||qe.toneMapping!==Ut||qe.morphTargetsCount!==Mt)&&(dt=!0):(dt=!0,qe.__version=Q.version);let Pn=qe.currentProgram;dt===!0&&(Pn=Po(Q,H,W));let mr=!1,In=!1,fa=!1,Ft=Pn.getUniforms(),Sn=qe.uniforms;if(se.useProgram(Pn.program)&&(mr=!0,In=!0,fa=!0),Q.id!==I&&(I=Q.id,In=!0),mr||F!==C){se.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),Ft.setValue(L,"projectionMatrix",C.projectionMatrix),Ft.setValue(L,"viewMatrix",C.matrixWorldInverse);let wn=Ft.map.cameraPosition;wn!==void 0&&wn.setValue(L,fe.setFromMatrixPosition(C.matrixWorld)),ee.logarithmicDepthBuffer&&Ft.setValue(L,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&Ft.setValue(L,"isOrthographic",C.isOrthographicCamera===!0),F!==C&&(F=C,In=!0,fa=!0)}if(W.isSkinnedMesh){Ft.setOptional(L,W,"bindMatrix"),Ft.setOptional(L,W,"bindMatrixInverse");let yn=W.skeleton;yn&&(yn.boneTexture===null&&yn.computeBoneTexture(),Ft.setValue(L,"boneTexture",yn.boneTexture,Se))}W.isBatchedMesh&&(Ft.setOptional(L,W,"batchingTexture"),Ft.setValue(L,"batchingTexture",W._matricesTexture,Se),Ft.setOptional(L,W,"batchingIdTexture"),Ft.setValue(L,"batchingIdTexture",W._indirectTexture,Se),Ft.setOptional(L,W,"batchingColorTexture"),W._colorsTexture!==null&&Ft.setValue(L,"batchingColorTexture",W._colorsTexture,Se));let Vn=Z.morphAttributes;if((Vn.position!==void 0||Vn.normal!==void 0||Vn.color!==void 0)&&Ve.update(W,Z,Pn),(In||qe.receiveShadow!==W.receiveShadow)&&(qe.receiveShadow=W.receiveShadow,Ft.setValue(L,"receiveShadow",W.receiveShadow)),Q.isMeshGouraudMaterial&&Q.envMap!==null&&(Sn.envMap.value=Pe,Sn.flipEnvMap.value=Pe.isCubeTexture&&Pe.isRenderTargetTexture===!1?-1:1),Q.isMeshStandardMaterial&&Q.envMap===null&&H.environment!==null&&(Sn.envMapIntensity.value=H.environmentIntensity),Sn.dfgLUT!==void 0&&(Sn.dfgLUT.value=s_()),In&&(Ft.setValue(L,"toneMappingExposure",_.toneMappingExposure),qe.needsLights&&fm(Sn,fa),ge&&Q.fog===!0&&Ie.refreshFogUniforms(Sn,ge),Ie.refreshMaterialUniforms(Sn,Q,D,K,v.state.transmissionRenderTarget[C.id]),Zr.upload(L,Gd(qe),Sn,Se)),Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(Zr.upload(L,Gd(qe),Sn,Se),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&Ft.setValue(L,"center",W.center),Ft.setValue(L,"modelViewMatrix",W.modelViewMatrix),Ft.setValue(L,"normalMatrix",W.normalMatrix),Ft.setValue(L,"modelMatrix",W.matrixWorld),Q.isShaderMaterial||Q.isRawShaderMaterial){let yn=Q.uniformsGroups;for(let wn=0,ph=yn.length;wn<ph;wn++){let Ms=yn[wn];ye.update(Ms,Pn),ye.bind(Ms,Pn)}}return Pn}function fm(C,H){C.ambientLightColor.needsUpdate=H,C.lightProbe.needsUpdate=H,C.directionalLights.needsUpdate=H,C.directionalLightShadows.needsUpdate=H,C.pointLights.needsUpdate=H,C.pointLightShadows.needsUpdate=H,C.spotLights.needsUpdate=H,C.spotLightShadows.needsUpdate=H,C.rectAreaLights.needsUpdate=H,C.hemisphereLights.needsUpdate=H}function pm(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return S},this.setRenderTargetTextures=function(C,H,Z){let Q=le.get(C);Q.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,Q.__autoAllocateDepthBuffer===!1&&(Q.__useRenderToTexture=!1),le.get(C.texture).__webglTexture=H,le.get(C.depthTexture).__webglTexture=Q.__autoAllocateDepthBuffer?void 0:Z,Q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,H){let Z=le.get(C);Z.__webglFramebuffer=H,Z.__useDefaultFramebuffer=H===void 0};let mm=L.createFramebuffer();this.setRenderTarget=function(C,H=0,Z=0){S=C,R=H,w=Z;let Q=!0,W=null,ge=!1,Re=!1;if(C){let Pe=le.get(C);if(Pe.__useDefaultFramebuffer!==void 0)se.bindFramebuffer(L.FRAMEBUFFER,null),Q=!1;else if(Pe.__webglFramebuffer===void 0)Se.setupRenderTarget(C);else if(Pe.__hasExternalTextures)Se.rebindTextures(C,le.get(C.texture).__webglTexture,le.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let We=C.depthTexture;if(Pe.__boundDepthTexture!==We){if(We!==null&&le.has(We)&&(C.width!==We.image.width||C.height!==We.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Se.setupDepthRenderbuffer(C)}}let je=C.texture;(je.isData3DTexture||je.isDataArrayTexture||je.isCompressedArrayTexture)&&(Re=!0);let Ke=le.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Ke[H])?W=Ke[H][Z]:W=Ke[H],ge=!0):C.samples>0&&Se.useMultisampledRTT(C)===!1?W=le.get(C).__webglMultisampledFramebuffer:Array.isArray(Ke)?W=Ke[Z]:W=Ke,O.copy(C.viewport),q.copy(C.scissor),Y=C.scissorTest}else O.copy(te).multiplyScalar(D).floor(),q.copy(ne).multiplyScalar(D).floor(),Y=we;if(Z!==0&&(W=mm),se.bindFramebuffer(L.FRAMEBUFFER,W)&&Q&&se.drawBuffers(C,W),se.viewport(O),se.scissor(q),se.setScissorTest(Y),ge){let Pe=le.get(C.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+H,Pe.__webglTexture,Z)}else if(Re){let Pe=H;for(let je=0;je<C.textures.length;je++){let Ke=le.get(C.textures[je]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+je,Ke.__webglTexture,Z,Pe)}}else if(C!==null&&Z!==0){let Pe=le.get(C.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Pe.__webglTexture,Z)}I=-1},this.readRenderTargetPixels=function(C,H,Z,Q,W,ge,Re,Fe=0){if(!(C&&C.isWebGLRenderTarget)){st("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pe=le.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Re!==void 0&&(Pe=Pe[Re]),Pe){se.bindFramebuffer(L.FRAMEBUFFER,Pe);try{let je=C.textures[Fe],Ke=je.format,We=je.type;if(!ee.textureFormatReadable(Ke)){st("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ee.textureTypeReadable(We)){st("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=C.width-Q&&Z>=0&&Z<=C.height-W&&(C.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Fe),L.readPixels(H,Z,Q,W,Ge.convert(Ke),Ge.convert(We),ge))}finally{let je=S!==null?le.get(S).__webglFramebuffer:null;se.bindFramebuffer(L.FRAMEBUFFER,je)}}},this.readRenderTargetPixelsAsync=async function(C,H,Z,Q,W,ge,Re,Fe=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pe=le.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Re!==void 0&&(Pe=Pe[Re]),Pe)if(H>=0&&H<=C.width-Q&&Z>=0&&Z<=C.height-W){se.bindFramebuffer(L.FRAMEBUFFER,Pe);let je=C.textures[Fe],Ke=je.format,We=je.type;if(!ee.textureFormatReadable(Ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ee.textureTypeReadable(We))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let at=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,at),L.bufferData(L.PIXEL_PACK_BUFFER,ge.byteLength,L.STREAM_READ),C.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Fe),L.readPixels(H,Z,Q,W,Ge.convert(Ke),Ge.convert(We),0);let vt=S!==null?le.get(S).__webglFramebuffer:null;se.bindFramebuffer(L.FRAMEBUFFER,vt);let Ut=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await vp(L,Ut,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,at),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,ge),L.deleteBuffer(at),L.deleteSync(Ut),ge}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,H=null,Z=0){let Q=Math.pow(2,-Z),W=Math.floor(C.image.width*Q),ge=Math.floor(C.image.height*Q),Re=H!==null?H.x:0,Fe=H!==null?H.y:0;Se.setTexture2D(C,0),L.copyTexSubImage2D(L.TEXTURE_2D,Z,0,0,Re,Fe,W,ge),se.unbindTexture()};let xm=L.createFramebuffer(),gm=L.createFramebuffer();this.copyTextureToTexture=function(C,H,Z=null,Q=null,W=0,ge=null){ge===null&&(W!==0?(Nr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ge=W,W=0):ge=0);let Re,Fe,Pe,je,Ke,We,at,vt,Ut,kt=C.isCompressedTexture?C.mipmaps[ge]:C.image;if(Z!==null)Re=Z.max.x-Z.min.x,Fe=Z.max.y-Z.min.y,Pe=Z.isBox3?Z.max.z-Z.min.z:1,je=Z.min.x,Ke=Z.min.y,We=Z.isBox3?Z.min.z:0;else{let Vn=Math.pow(2,-W);Re=Math.floor(kt.width*Vn),Fe=Math.floor(kt.height*Vn),C.isDataArrayTexture?Pe=kt.depth:C.isData3DTexture?Pe=Math.floor(kt.depth*Vn):Pe=1,je=0,Ke=0,We=0}Q!==null?(at=Q.x,vt=Q.y,Ut=Q.z):(at=0,vt=0,Ut=0);let Mt=Ge.convert(H.format),qe=Ge.convert(H.type),Lt;H.isData3DTexture?(Se.setTexture3D(H,0),Lt=L.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(Se.setTexture2DArray(H,0),Lt=L.TEXTURE_2D_ARRAY):(Se.setTexture2D(H,0),Lt=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,H.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,H.unpackAlignment);let dt=L.getParameter(L.UNPACK_ROW_LENGTH),Pn=L.getParameter(L.UNPACK_IMAGE_HEIGHT),mr=L.getParameter(L.UNPACK_SKIP_PIXELS),In=L.getParameter(L.UNPACK_SKIP_ROWS),fa=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,kt.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,kt.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,je),L.pixelStorei(L.UNPACK_SKIP_ROWS,Ke),L.pixelStorei(L.UNPACK_SKIP_IMAGES,We);let Ft=C.isDataArrayTexture||C.isData3DTexture,Sn=H.isDataArrayTexture||H.isData3DTexture;if(C.isDepthTexture){let Vn=le.get(C),yn=le.get(H),wn=le.get(Vn.__renderTarget),ph=le.get(yn.__renderTarget);se.bindFramebuffer(L.READ_FRAMEBUFFER,wn.__webglFramebuffer),se.bindFramebuffer(L.DRAW_FRAMEBUFFER,ph.__webglFramebuffer);for(let Ms=0;Ms<Pe;Ms++)Ft&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,le.get(C).__webglTexture,W,We+Ms),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,le.get(H).__webglTexture,ge,Ut+Ms)),L.blitFramebuffer(je,Ke,Re,Fe,at,vt,Re,Fe,L.DEPTH_BUFFER_BIT,L.NEAREST);se.bindFramebuffer(L.READ_FRAMEBUFFER,null),se.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(W!==0||C.isRenderTargetTexture||le.has(C)){let Vn=le.get(C),yn=le.get(H);se.bindFramebuffer(L.READ_FRAMEBUFFER,xm),se.bindFramebuffer(L.DRAW_FRAMEBUFFER,gm);for(let wn=0;wn<Pe;wn++)Ft?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Vn.__webglTexture,W,We+wn):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Vn.__webglTexture,W),Sn?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,yn.__webglTexture,ge,Ut+wn):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,yn.__webglTexture,ge),W!==0?L.blitFramebuffer(je,Ke,Re,Fe,at,vt,Re,Fe,L.COLOR_BUFFER_BIT,L.NEAREST):Sn?L.copyTexSubImage3D(Lt,ge,at,vt,Ut+wn,je,Ke,Re,Fe):L.copyTexSubImage2D(Lt,ge,at,vt,je,Ke,Re,Fe);se.bindFramebuffer(L.READ_FRAMEBUFFER,null),se.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else Sn?C.isDataTexture||C.isData3DTexture?L.texSubImage3D(Lt,ge,at,vt,Ut,Re,Fe,Pe,Mt,qe,kt.data):H.isCompressedArrayTexture?L.compressedTexSubImage3D(Lt,ge,at,vt,Ut,Re,Fe,Pe,Mt,kt.data):L.texSubImage3D(Lt,ge,at,vt,Ut,Re,Fe,Pe,Mt,qe,kt):C.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,ge,at,vt,Re,Fe,Mt,qe,kt.data):C.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,ge,at,vt,kt.width,kt.height,Mt,kt.data):L.texSubImage2D(L.TEXTURE_2D,ge,at,vt,Re,Fe,Mt,qe,kt);L.pixelStorei(L.UNPACK_ROW_LENGTH,dt),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Pn),L.pixelStorei(L.UNPACK_SKIP_PIXELS,mr),L.pixelStorei(L.UNPACK_SKIP_ROWS,In),L.pixelStorei(L.UNPACK_SKIP_IMAGES,fa),ge===0&&H.generateMipmaps&&L.generateMipmap(Lt),se.unbindTexture()},this.initRenderTarget=function(C){le.get(C).__webglFramebuffer===void 0&&Se.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?Se.setTextureCube(C,0):C.isData3DTexture?Se.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?Se.setTexture2DArray(C,0):Se.setTexture2D(C,0),se.unbindTexture()},this.resetState=function(){R=0,w=0,S=null,se.reset(),k.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ri}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ot._getDrawingBufferColorSpace(e),t.unpackColorSpace=ot._getUnpackColorSpace()}};var ho=new U;function Kn(r,e,t,n,i,s){let a=2*Math.PI*i/4,o=Math.max(s-2*i,0),l=Math.PI/4;ho.copy(e),ho[n]=0,ho.normalize();let c=.5*a/(a+o),h=1-ho.angleTo(r)/l;return Math.sign(ho[t])===1?h*c:o/(a+o)+c+c*(1-h)}var Rl=class r extends cn{constructor(e=1,t=1,n=1,i=2,s=.1){let a=i*2+1;if(s=Math.min(e/2,t/2,n/2,s),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:i,radius:s},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new U,c=new U,h=new U(e,t,n).divideScalar(2).subScalar(s),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,x=u.length/6,g=new U,m=.5/a;for(let p=0,y=0;p<u.length;p+=3,y+=2)switch(l.fromArray(u,p),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),u[p+0]=h.x*Math.sign(l.x)+c.x*s,u[p+1]=h.y*Math.sign(l.y)+c.y*s,u[p+2]=h.z*Math.sign(l.z)+c.z*s,d[p+0]=c.x,d[p+1]=c.y,d[p+2]=c.z,Math.floor(p/x)){case 0:g.set(1,0,0),f[y+0]=Kn(g,c,"z","y",s,n),f[y+1]=1-Kn(g,c,"y","z",s,t);break;case 1:g.set(-1,0,0),f[y+0]=1-Kn(g,c,"z","y",s,n),f[y+1]=1-Kn(g,c,"y","z",s,t);break;case 2:g.set(0,1,0),f[y+0]=1-Kn(g,c,"x","z",s,e),f[y+1]=Kn(g,c,"z","x",s,n);break;case 3:g.set(0,-1,0),f[y+0]=1-Kn(g,c,"x","z",s,e),f[y+1]=1-Kn(g,c,"z","x",s,n);break;case 4:g.set(0,0,1),f[y+0]=1-Kn(g,c,"x","y",s,e),f[y+1]=1-Kn(g,c,"y","x",s,t);break;case 5:g.set(0,0,-1),f[y+0]=Kn(g,c,"x","y",s,e),f[y+1]=1-Kn(g,c,"y","x",s,t);break}}static fromJSON(e){return new r(e.width,e.height,e.depth,e.segments,e.radius)}};function e0(r){if(r.userData.cut436)return;let e=r.getAttribute("position"),t=r.getAttribute("uv"),n=new lt(new Float32Array(3*e.count),3),i=0,s=0;for(let a=0;a<e.count;a++){let o=e.getX(a),l=e.getY(a),c=e.getZ(a);n.setXYZ(a,o,l,c);let h=Math.abs(t.getX(a)-.5),u=1-t.getY(a);if(h>.18||u>.792||c<84||c>131||Math.abs(o)>17)continue;let d=Yn.smoothstep(131-c,0,34),f=Math.hypot(o,l);if(f<4)continue;let x=d*(2.45+.6*Math.cos(6*Math.atan2(l,o))),g=Yn.smoothstep(105-c,0,14)*(4.6+.1*l);n.setXYZ(a,o*(1+x/f),l*(1+x/f),c-g),(x>.01||g>.01)&&i++,s=Math.max(s,Math.hypot(x,g))}r.setAttribute("position",n),r.deleteAttribute("normal"),r.computeVertexNormals(),r.computeBoundingBox(),r.computeBoundingSphere(),r.userData.cut436={changed:i,peak:s}}var Qp=new WeakMap;function t0(r,e){r.traverse(t=>{if(!(t instanceof qt))return;let n=t.geometry,i=Qp.get(n)??new Map;Qp.set(n,i);let s=i.get(e);if(s){t.geometry=s;return}let a=new Dt;for(let[d,f]of Object.entries(n.attributes))d!=="normal"&&d!=="position"&&a.setAttribute(d,f);a.setIndex(n.index);let o=n.getAttribute("position"),l=new lt(new Float32Array(3*o.count),3),c=t.material.name.startsWith("f"),h=!t.material.name.endsWith("_body"),u=Yn.smoothstep;for(let d=0;d<o.count;d++){let f=o.getX(d),x=o.getY(d),g=o.getZ(d),m=g-(c?0:6);if(h){let p=u(m,144,157)*(e===1?-.027:.053);l.setXYZ(d,f*(1+p),x*(1+p*.54),g+(m-149)*p)}else{let p=u(m,43,82)*(1-u(m,136,149))*(1-u(Math.abs(f),15,28)),y=u(m,109,133),v=1-u(m,105,135),M=e===1?.025+.085*y:.144*v-.034,A=e===1?.03+.04*y:.145*v+.025;l.setXYZ(d,f*(1+M*p),x*(1+A*p),g)}}a.setAttribute("position",l),a.computeVertexNormals(),a.userData={...n.userData,shape:e},i.set(e,a),t.geometry=a})}var Qs=U,$p=new WeakMap,r_=new Xn({name:"Campus canvas 436",roughness:.83,vertexColors:!0}),n0=[[0,0,0,0],[4926840,7688355,16762968,2301499],[10372400,13396032,15777163,4796716],[1261653,2190200,16558407,1516087],[2503748,4479594,14988148,2367788],[3165761,5077084,15841389,3616550]];function a_(r,e,t){let n=[],i=[],s=[],a=[],o=[],l=[],c=b=>r.skeleton.bones.findIndex(N=>N.name==="Bip01_"+b),h=c("Spine2"),u=c("Spine1"),d=c("Head"),f="back",x=0;function g(b,N){let te=b.getAttribute("position"),ne=b.getAttribute("normal"),we=n.length/3,X=new He(N);for(let G=0;G<te.count;G++){let J=te.getX(G),ve=te.getY(G),fe=te.getZ(G);n.push(J,ve,fe),s.push(ne.getX(G),ne.getY(G),ne.getZ(G)),i.push(X.r,X.g,X.b);let Ee=f==="face"||f==="sleeve"?0:Yn.smoothstep(135-fe,1,22)*(f==="back"?.34:.7);o.push(f==="face"?d:f==="sleeve"?x:h,u,0,0),l.push(1-Ee,Ee,0,0)}if(b.index)for(let G of b.index.array)a.push(G+we);else for(let G=0;G<te.count;G++)a.push(G+we)}function m(b,N,te,ne,we,X,G,J=0,ve=0){let fe=J?new Rl(ne,we,X,1,J):new cn(ne,we,X);g(fe.rotateX(ve).translate(b,N,te),G)}function p(b,N,te,ne=12){g(new ja(new Bs(b.map(we=>new Qs(...we))),ne,N,5),te)}function y(b,N,te,ne,we,X,G=!1){let J=new vi(ne,ne,we,12);G?J.rotateZ(Math.PI/2):J.rotateX(Math.PI/2),g(J.translate(b,N,te),X)}let[v,M,A,_]=n0[e],E=t?0:5,R=(e===3?113:100)+E,w=(e===3?138:142)+E,S=(R+w)/2,I=w-R,F=e===3?21:e===4?26:29,O=e===3?9:e===4?12:15,q=12+O;if(m(0,12+O*.5,S,F,O,I,v,Math.min(5,O*.46)),m(0,q-.2,S-.4,F-3,2.3,I-6,M,1.1),m(0,q+1.9,R+11,F-4,5.3,15,v,2.4),m(0,q+4.6,R+15.8,F-7,.32,.78,_),m(-F*.26,q+4.87,R+14.8,.81,.43,2.72,A),m(0,q+4.58,R+9.5,6,.5,3.5,A,.2),m(0,q+4.86,R+9.6,4.2,.15,.76,v),e===1||e===5){let b=R+21;for(let N of[-1,1]){let te=[];for(let ne=0;ne<4;ne++){let we=N*(ne%2===0?9:-9),X=b+4.5*ne;m(we,q+1.33,X,2.28,.67,1.56,_,.25),te.push([we,q+1.84+.22*N,X])}for(let ne=0;ne<3;ne++)p([te[ne],te[ne+1]],.24,e===1?15777908:2239780,2)}}let Y=w-.5;if(p([[-5,19,Y-1],[-4.2,19,Y+2],[0,19,Y+3],[4.2,19,Y+2],[5,19,Y-1]],.82,_),e!==3&&(p([[-F*.5,20,R+14],[-F*.5,20,w-7],[-F*.39,20,w-.2],[0,20,w+.2],[F*.39,20,w-.2],[F*.5,20,w-7],[F*.5,20,R+14]],.4,_,24),m(F*.5,20,w-10,.77,1.45,3.9,A)),e===1||e===5||e===2){let b=F*.5+.8;y(b,19,R+13,3.25,19,e===2?15983551:6394514),y(b,19,R+4.9,3.55,10,v),y(b,19,R+10,3.6,1.15,_),y(b,19,R+22.8,2.62,2.15,_),y(b,19,R+24,2.35,1,A)}if(e===5||e===2){let b=e===2?3.6:5.4;y(0,23,w+1,b,36,e===2?15918021:10201493,!0);for(let N of[-1,1])y(N*9,23,w+1,b+.17,2.1,_,!0),y(N*18,23,w+1,b*.59,.28,e===2?8606785:4874581,!0),m(N*9,q+1,w-7,2,.78,10,_),m(N*9,q+1.5,w-11,3.16,.97,2.7,A)}let j=r.geometry,z=j.getAttribute("position"),B=j.index;function K(b,N,te){let ne=1/0;for(let we=0;we<B.count;we+=3){let X=B.getX(we),G=B.getX(we+1),J=B.getX(we+2),ve=z.getX(X),fe=z.getZ(X);if(Math.abs(ve-b)>17||Math.abs(fe-N)>18)continue;let Ee=z.getX(G)-ve,Ue=z.getZ(G)-fe,_e=z.getX(J)-ve,Ne=z.getZ(J)-fe,L=Ee*Ne-Ue*_e;if(!L)continue;let ce=((b-ve)*Ne-(N-fe)*_e)/L,xe=((N-fe)*Ee-(b-ve)*Ue)/L;ce<0||xe<0||ce+xe>1||(ne=Math.min(ne,z.getY(X)*(1-ce-xe)+z.getY(G)*ce+z.getY(J)*xe))}return Number.isFinite(ne)?ne:te}f="strap";for(let b of[-1,1]){let N=t?9.8:12.1,te=t?0:4.5,ne=_e=>Math.min(K(b*N,_e+E,-7),K(b*(N-1.8),_e+E,-8)),we=t?146.6:152.6,X=[[b*7,17,w-1],[b*N,12,we-2.2],[b*N,6-te,we],[b*N,1-te,we-1.2],[b*N,ne(140)-1.35,140+E],[b*N,ne(134)-1.35,134+E],[b*N,ne(128)-1.35,128+E],[b*(N+1),ne(122)-1.22,122+E],[b*(N+3),ne(117)-1.15,117+E],[b*(N+5),2,114+E],[b*(N+4),10,112+E],[b*(F*.4),17,R+4]],G=new Bs(X.map(_e=>new Qs(..._e))),J=[],ve=[],fe=[];for(let _e=0;_e<=28;_e++){let Ne=_e/28,L=G.getPoint(Ne),ce=G.getTangent(Ne),xe=new Qs(1,0,0).addScaledVector(ce,-ce.x).normalize(),ee=new Qs().crossVectors(xe,ce),se=(e===3?1.77:2.38)*(1-.52*Yn.smoothstep(Ne,.58,.76));for(let[le,Se]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let P=L.clone().addScaledVector(xe,se*le).addScaledVector(ee,.53*Se);J.push(P.x,P.y,P.z)}let he=L.clone().addScaledVector(xe,se*.76*b).addScaledVector(ee,-.56);if(fe.push([he.x,he.y,he.z]),_e)for(let le=0;le<4;le++){let Se=(_e-1)*4+le,P=(_e-1)*4+(le+1)%4;ve.push(Se,Se+4,P,P,Se+4,P+4)}}let Ee=new Dt;Ee.setAttribute("position",new lt(J,3)),Ee.setIndex(ve),Ee.computeVertexNormals(),g(Ee,v),p(fe,.205,A,28);let Ue=G.getPoint(.556);m(Ue.x,Ue.y-.6,Ue.z,5.1,1.35,3.4,_,.55),m(Ue.x,Ue.y-1.32,Ue.z,3.21,.23,1.1,A)}if(e===1||e===4){let b=K(0,121+E,-12)-2.2;for(let ne of[-1,1])p([[ne*6,5,146+E],[ne*6,-4,144+E],[ne*5,K(ne*5,136+E,-11)-1.1,136+E],[ne*3,K(ne*3,131+E,-13)-1.2,131+E],[0,b,126+E]],.54,e===1?2252914:A);m(0,b,121+E,6.4,.64,9.5,15657439,.3),m(0,b-.36,124+E,6.3,.2,1.68,v),m(0,b-.37,121.2+E,3.1,.24,2.85,8498602),m(0,b-.38,118.5+E,4.35,.22,.64,v),f="face";let N=t?-6.48:-13.06,te=t?161.1:168.6;for(let ne of[-1,1]){let we=new Xa(2.56,.238,6,20).rotateX(Math.PI/2).scale(1.06,1,.87);g(we.translate(3.18*ne,N,te),_),p([[ne*5.7,N,te+.38],[ne*6.53,N+1.12,te+.33],[ne*7.63,N+6.91,te+.32],[ne*7.57,N+9.27,te-.52]],.195,_,8),m(5.96*ne,N,te+.36,.69,.6,.58,A)}p([[-.65,N,te+.24],[0,N-.3,te+.66],[.65,N,te+.24]],.195,_,4)}if(e===3){f="face";let b=t?158.8:166.1,N=t?3.9:-1.5;for(let te of[-1,1])y(te*8.42,N,b,4.28,2.7,_,!0),y(te*10.03,N,b,3.86,1.47,A,!0),y(te*10.94,N,b,2.53,.61,v,!0);p([[-9,N,b],[-9.65,N,b+8],[-6,N,b+14],[0,N,b+15.7],[6,N,b+14],[9.65,N,b+8],[9,N,b]],1.02,_,22)}if(e===1&&r.material.name==="f08_body"){f="sleeve";let b=N=>new Qs().setFromMatrixPosition(r.skeleton.boneInverses[N].clone().invert());for(let N of["L","R"]){x=c(N+"_UpperArm");let te=b(x),ne=b(c(N+"_Forearm")).sub(te).normalize(),we=new Qs(0,1,0).cross(ne).normalize(),X=ne.clone().cross(we),G=[[-5.9,.2,v],[-5.1,3.21,v],[-3.47,4.95,v],[-1.4,5.97,v],[.55,6.25,v],[3.1,6.34,v],[8.5,5.88,v],[9.5,5.85,A],[10.5,5.82,v],[11.9,5.73,16114876],[13.1,5.69,v],[13.4,5.9,_],[14.7,5.85,_],[14.7,4.35,_]];for(let J=1;J<G.length;J++){let ve=[],fe=[];for(let[Ue,_e]of[G[J-1],G[J]])for(let Ne=0;Ne<16;Ne++){let L=Ne*Math.PI/8,ce=_e+.085*Math.cos(L*5),xe=te.clone().addScaledVector(ne,Ue).addScaledVector(we,Math.cos(L)*ce).addScaledVector(X,Math.sin(L)*ce);ve.push(xe.x,xe.y,xe.z)}for(let Ue=0;Ue<16;Ue++){let _e=(Ue+1)%16;fe.push(Ue,_e,Ue+16,_e,_e+16,Ue+16)}let Ee=new Dt;if(Ee.setAttribute("position",new lt(ve,3)),Ee.setIndex(fe),Ee.computeVertexNormals(),J<G.length-1){let Ue=Ee.getAttribute("normal");for(let _e=0;_e<2;_e++){let Ne=J-1+_e,L=G[Math.max(0,Ne-1)],ce=G[Math.min(Ne+1,G.length-2)],xe=(ce[1]-L[1])/(ce[0]-L[0]);for(let ee=0;ee<16;ee++){let se=ee*Math.PI/8,he=we.clone().multiplyScalar(Math.cos(se)).addScaledVector(X,Math.sin(se)).addScaledVector(ne,-xe).normalize();Ue.setXYZ(_e*16+ee,he.x,he.y,he.z)}}}g(Ee,G[J][2])}}}let D=new Dt;return D.setAttribute("position",new lt(n,3)),D.setAttribute("normal",new lt(s,3)),D.setAttribute("skinIndex",new Us(o,4)),D.setAttribute("skinWeight",new lt(l,4)),D.setAttribute("color",new lt(i,3)),D.setIndex(a),D}function i0(r,e){if(!n0[e])return;let t;if(r.traverse(o=>{o instanceof qt&&o.material.name.endsWith("_body")&&(t=o)}),!t?.parent||!t.geometry.index||!t.skeleton?.bones.length)return;let n=t.material,i=$p.get(t.geometry)??new Map;$p.set(t.geometry,i);let s=i.get(e);s||(s=a_(t,e,n.name.startsWith("f")),i.set(e,s));let a=new qt(s,r_);a.name="Campus gear 436",a.userData.kit=e,a.position.copy(t.position),a.quaternion.copy(t.quaternion),a.scale.copy(t.scale),a.bind(t.skeleton,t.bindMatrix),a.boundingSphere=new Kt(new Qs(0,7,131),79),a.receiveShadow=!0,a.layers.mask=t.layers.mask,t.parent.add(a)}var ea=["Student","Faculty","Campus staff","Visitor"],o_=["Curious","Outgoing","Thoughtful","Practical"],Ci=["Unspecified","Asian","Black or African American","Hispanic or Latino","Indigenous","Middle Eastern or North African","Native Hawaiian or Pacific Islander","White","Multiracial","Self-described"],ku=["Original","Bear purple","Moss","Clay","Navy","Lake","Ochre"],Pl=["#ffffff","#794da8","#437660","#b45743","#304264","#26899c","#d09b4b"],Ou=["Original","Light","Warm","Medium","Tan","Deep"],Il=["#ffffff","#f3cca7","#e6ae87","#c78a61","#935736","#5c3425"],Ll=["Classic","Athletic","Compact"],Fl={f08:1,m17:1,f17:2,m04:2,m06:1,f02:2,m01:2},Bu={f08:4},uo=["No accessories","Field pack","Art studio","Track team","Library","Day hike"],Dl={f07:4,m18:3,f14:2,m17:5,f08:1,m06:1,f17:3,m01:4,m07:4,f02:2,m09:5},fo=["Original","Everyday tee","Denim & leather","Campus jacket","Smart layers","Training kit","Button-up"],Nl=["Original","Short","Swept back","Textured","Side part","Tied or cropped"],$s=["Unspecified","United States","Brazil","Japan","Nigeria","Mexico","Canada","India","Ghana","France","Australia","China","Kenya","South Korea","Colombia","Germany","Vietnam","T\xFCrkiye","Argentina","Egypt","Indonesia","Italy","New Zealand","Spain","United Kingdom"],c_=["f07","m18","f14","m17","f13","m04","f08","m12","f04","m06","f17","m10","m01","f01","m07","f02","m09"];var l_={player:{name:"Alex",role:"Student",country:$s[0],kit:4,shape:0,style:0,hair:0,origin:Ci[0],trait:"Curious",model:"f07",top:1,tone:0},slot:0,friends:[{person:{name:"Jamie",role:"Visitor",origin:Ci[0],trait:"Thoughtful",model:"m04",top:4,tone:0},invite:!1},{person:{name:"Maya",role:"Student",origin:Ci[0],trait:"Outgoing",model:"f14",top:2,tone:0},invite:!1},{person:{name:"Avery",role:"Faculty",origin:Ci[0],trait:"Practical",model:"m10",top:0,tone:0},invite:!1}]},zu="fwu-mini",C3={name:"Dr. Yanan Wu",role:"Faculty",model:zu,origin:Ci[0],trait:"Curious",top:0,tone:0},Uu=(r,e)=>typeof r=="string"&&r.trim().replace(/[<>\x00-\x1f]/g,"").slice(0,30)||e;function h_(r,e){return{name:Uu(r?.name,e.name),model:c_.includes(r?.model)?r.model:e.model,role:ea.includes(r?.role)?r.role:e.role,trait:o_.includes(r?.trait)?r.trait:e.trait,origin:Uu(r?.origin,e.origin),top:Number.isInteger(r?.top)&&Pl[r.top]?r.top:0,country:Uu(r?.country,$s[0]),kit:Number.isInteger(r?.kit)&&uo[r.kit]?r.kit:r?.kit===void 0?Dl[r?.model]??0:0,shape:Number.isInteger(r?.shape)&&Ll[r.shape]?r.shape:r?.shape===void 0?Fl[r?.model]??0:0,style:Number.isInteger(r?.style)&&fo[r.style]?r.style:0,hair:Number.isInteger(r?.hair)&&Nl[r.hair]?r.hair:r?.hair===void 0?Bu[r?.model]??0:0,tone:Number.isInteger(r?.tone)&&Il[r.tone]?r.tone:0}}function er(r){return h_(r,l_.player)}var s0={f01:14986642,f02:13670778,m07:13931881,m09:15250564,f14:13405290,f07:13999227,f04:14458752,f13:13865585,f17:14391930,f08:13604983,m10:14852719,m04:10580048,m01:13277311,m06:14131073,m17:12024400,m18:7422254,m12:7949880};function r0(r,e){let t=e.kit??Dl[e.model]??0,n=e.shape??Fl[e.model]??0;n&&t0(r,n),r.userData.appearance={model:e.model,kit:t,shape:n,style:e.style??0,hair:e.hair??0,top:e.top,tone:e.tone},r.traverse(i=>{if(!(i instanceof qt))return;let s=i.material,a=s.name.endsWith("_head"),o=s.name.split("_")[0],l=!!e.tone||o!==e.model;if(s.name.endsWith("opacity")||!l&&(a||!e.top&&!e.style&&!(o==="f08"&&t===1)))return;let c=i.material=s.clone();i.userData.previewMaterial=!0,c.customProgramCacheKey=()=>a?"face30":"cloth30",c.onBeforeCompile=h=>{h.uniforms.fieldJersey={value:o==="f08"&&t===1?1:0},h.uniforms.coat={value:new He(Pl[e.top])};let u=new He(e.tone?Il[e.tone]:s0[e.model]??13077089),d=new He(s0[o]??13077089);h.uniforms.skinTint={value:new U(u.r/d.r,u.g/d.g,u.b/d.b)};let f={f01:.28,f08:.156,f13:.185,f17:.212,m01:.61,m06:.722,m09:.635};h.uniforms.details={value:new U(o==="f02"?1:o==="m01"?2:0,o==="f01"?1:["f07","f17","f04"].includes(o)?2:0,o==="m12"?1:0)},h.uniforms.garment={value:new U(o.startsWith("f")?1:0,f[o]??.83,o==="m18"?.65:o==="m04"?.79:.85)},h.uniforms.dressFlags={value:new U(e.top?1:0,l?1:0,e.style??0)},h.vertexShader=`varying vec3 bindCoord;
`+h.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
bindCoord=position;`);let x=`
        vec3 b=diffuseColor.rgb;
        float lum=dot(b,vec3(.28,.58,.14));
        vec2 tex=vec2(abs(vMapUv.x-.5),1.-vMapUv.y);
        float u=tex.x, v=tex.y;
        float skinArea=0.,cloth=0.;
        ${a?`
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
        if(fieldJersey>.5 && cloth>.5){
          float ax=abs(bindCoord.x);
          float edge=bindCoord.z-133.+.44*ax;
          float seam=smoothstep(0.,.42,edge);
          vec3 contrast=vec3(.079,.031,.161);
          dye=mix(dye,contrast*structure,seam*.945);
          float hem=smoothstep(.1,.7,94.-bindCoord.z+.1*bindCoord.y);
          dye=mix(dye,contrast*structure,hem*.94);
          dye=mix(dye,vec3(.91,.84,.67)*structure,(1.-smoothstep(.42,.72,abs(edge+1.3)))*.87);
        }
        diffuseColor.rgb=dye;
      `;h.fragmentShader=`varying vec3 bindCoord; uniform vec3 coat,skinTint,garment,details;uniform vec3 dressFlags;uniform float fieldJersey;
`+h.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
`+x)}}),t&&i0(r,t)}function ln(r,e,t,n,i,s=0){return{name:r,model:e,top:t,tone:s,role:n,trait:i,country:$s[0],kit:Dl[e]??0,style:0,hair:Bu[e]??0,shape:Fl[e]??0,origin:Ci[0]}}var ji=[ln("Alex","f07",1,"Student","Curious"),ln("Marcus","m18",2,"Student","Outgoing"),ln("Mia","f14",3,"Visitor","Thoughtful"),ln("Noah","m17",0,"Student","Practical"),ln("Sof\xEDa","f13",5,"Campus staff","Outgoing"),ln("Eli","m04",4,"Faculty","Thoughtful"),ln("Zoe","f08",6,"Student","Practical"),ln("Jay","m12",3,"Visitor","Curious"),ln("Nina","f04",0,"Faculty","Outgoing"),ln("Liam","m06",4,"Student","Curious"),ln("Ava","f17",0,"Campus staff","Practical"),ln("Leo","m10",2,"Visitor","Outgoing"),ln("Sam","m01",1,"Student","Thoughtful"),ln("Iris","f01",0,"Visitor","Outgoing"),ln("Owen","m07",0,"Faculty","Practical"),ln("June","f02",0,"Student","Curious"),ln("Theo","m09",0,"Campus staff","Thoughtful")];function Ul(r){let e=new Map,t=new Map,n=r.clone();return a0(r,n,function(i,s){e.set(s,i),t.set(i,s)}),n.traverse(function(i){if(!i.isSkinnedMesh)return;let s=i,a=e.get(i),o=a.skeleton.bones;s.skeleton=a.skeleton.clone(),s.bindMatrix.copy(a.bindMatrix),s.skeleton.bones=o.map(function(l){return t.get(l)}),s.bind(s.skeleton,s.bindMatrix)}),n}function a0(r,e,t){t(r,e);for(let n=0;n<r.children.length;n++)a0(r.children[n],e.children[n],t)}var u_={f:["","f08","f04","f07","f02","f17","f01"],m:["","m09","m12","m17","m07","m10","m01"]},d_={f:["","f13","f07","f04","f14","f01"],m:["","m07","m09","m04","m01","m12"]};function Vu(r){let e=r.model.startsWith("f")?"f":"m",t=u_[e][r.style??0]||r.model,n=d_[e][r.hair??0]||r.model;return t==="m18"&&n!=="m18"&&(t="m06"),n==="m18"&&t!=="m18"&&(n="m12"),{body:t,head:n,motion:e==="f"?"f08":"m17"}}function o0(r){let e;return r.traverse(t=>{t instanceof qt&&t.material.name.endsWith("_body")&&(e=t)}),e}function c0(r,e){let{body:t,head:n}=Vu(r),i=e.find(h=>h.id===n),s=e.find(h=>h.id===t);if(!i||!s)return;if(i===s)return i;let a=Ul(i.scene),o=o0(a),l=o0(s.scene);if(!l||!o)return;let c=l.skeleton.bones.map(h=>a.getObjectByName(h.name));if(!c.some(h=>!h))return o.geometry=l.geometry,o.material=l.material,o.bind(new ks(c,l.skeleton.boneInverses),l.bindMatrix),{id:n,scene:a,animations:i.animations}}function l0(r){r.traverse(e=>{e instanceof qt&&(e.skeleton.dispose(),e.userData.previewMaterial&&e.material.dispose())})}var kl=class{bones;parent;joints;blink;clips;byName=new Map;frames;frameCount;channels;qScale;pScale;constructor(e,t=!1){let n=new Uint32Array(e,0,1)[0],i=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,n)));if(this.bones=i.bones,this.parent=Int8Array.from(i.parent),this.joints={m:Float32Array.from(i.joints.m.flat()),f:Float32Array.from(i.joints.f.flat())},this.blink=i.blink,this.frameCount=i.frames,this.channels=i.channels,this.qScale=1/i.quant,this.pScale=1/i.pos,this.frames=new Int16Array(i.frames*i.channels),this.work=this.unpack(i,e,4+n),!t)for(;!this.work.next().done;);this.clips=i.clips.map(s=>({speed:0,right:.5,travel:[0,0],...s,duration:(s.frames-1)/s.fps}));for(let s of this.clips)this.byName.set(s.g+s.name,s)}work;*unpack(e,t,n){let i=e.frames,s=e.channels,a=e.step.flatMap((d,f)=>d?[f]:[]),o=a.length,l=new Uint8Array(t,n,i*o),c=new Uint8Array(t,n+i*o,i*o),h=this.frames,u=e.quant*e.quant;for(let d=0;d<o;d++){let f=a[d],x=e.step[f];for(let g of e.clips){let m=0,p=0;for(let y=0,v=d*i+g.start,M=g.start*s+f;y<g.frames;y++,v++,M+=s){let A=l[v]|c[v]<<8,_=A>>>1^-(A&1);y?(p+=_,m+=p):m=_,h[M]=m*x}}yield}for(let d=0;d<i;d++){for(let f=d*s,x=f+152;f<x;f+=4)h[f+3]=Math.sqrt(Math.max(0,u-h[f]*h[f]-h[f+1]*h[f+1]-h[f+2]*h[f+2]));(d&255)===255&&(yield)}}add(e){if(e.channels!==this.channels||e.pScale!==this.pScale)throw new Error("movements of another kind");let t=new Int16Array(this.frames.length+e.frames.length);t.set(this.frames),t.set(e.frames,this.frames.length);for(let n of e.clips){let i={...n,start:n.start+this.frameCount};this.clips.push(i),this.byName.set(i.g+i.name,i)}this.frames=t,this.frameCount+=e.frameCount}clip(e,t){let n=this.byName.get(e+t);if(!n)throw new Error(`no clip ${t}/${e}`);return n}bone(e){return this.bones.indexOf(e)}};var f_={a:[.52,.16,0,0,0,12],e:[.26,.42,0,0,0,9],i:[.14,.58,0,0,0,8],y:[.1,.6,0,0,0,8],o:[.34,0,.62,0,0,12],u:[.12,0,.8,0,0,10],w:[.05,0,.9,0,0,6],r:[.12,0,.35,0,.1,6],m:[0,0,0,.9,0,8],b:[0,0,0,1,0,6],p:[0,0,0,1,0,7],f:[.04,.1,0,0,.9,8],v:[.04,.1,0,0,.8,6],s:[.05,.3,0,0,.35,8],z:[.05,.3,0,0,.3,7],c:[.08,.1,.3,0,.3,7],j:[.08,0,.4,0,.25,7],t:[.1,.2,0,0,.15,5],d:[.12,.2,0,0,.1,5],n:[.14,.2,0,0,0,6],l:[.2,.2,0,0,0,6],h:[.24,.1,0,0,0,5],k:[.18,.15,0,0,0,5],g:[.18,.12,0,0,0,5],x:[.1,.25,0,0,.3,9],q:[.1,0,.4,0,0,6]},p_=`so the lab moved to thursday, which is fine by me. i mean, we still have to finish the poster before noon, but most of it is there. did you see the leaves on the quad this morning? it was beautiful, really.
 anyway, i was thinking we could grab a coffee first, and then walk over together. my roommate said the line was not that long. oh, and bring the book, would you? the blue one. we need it for the last two pages, maybe three.
 no, i have not heard back from him yet. he usually answers by friday. but you know what, it is going to work out, it always does. how was your weekend, by the way?`,Gu=50,tr=5,u0=r=>{let e=[],t=7,n=()=>(t=t*16807%2147483647)/2147483647,i=1;for(let l of p_){if(l===" "||l===`
`){i=.72+n()*.5;continue}if(l===","||l==="."||l==="?"){for(let h=r?l===","?.24+n()*.2:.5+n()*.7:0;h>0;h-=1/Gu)e.push([0,0,0,0,0]);continue}let c=f_[l];if(c)for(let h=c[5]/100*(.8+n()*.4);h>0;h-=1/Gu)e.push([c[0]*i,c[1]*i,c[2]*i,c[3],c[4]])}let s=e.length,a=new Float32Array(s*tr),o=[.06,.12,.2,.24,.2,.12,.06];for(let l=0;l<s;l++)for(let c=0;c<tr;c++){let h=0;for(let u=0;u<7;u++)h+=o[u]*e[(l+u-3+s)%s][c];a[l*tr+c]=h}return a},m_=u0(!0),x_=null;function h0(r,e,t,n,i){let s=r.length/tr,a=e*Gu%s,o=Math.floor(a),l=a-o,c=o*tr,h=(o+1)%s*tr;for(let u=0;u<tr;u++)n[i+u]+=(r[c+u]*(1-l)+r[h+u]*l)*t}var Ol=class{voice=0;smile=0;brow=0;frown=0;open=0;jaw=0;pin=null;follow=null;real=0;said=0;show(e,t,n,i,s,a,o,l,c,h){let u=1-Math.exp(-6*e),d=this.follow?this.follow():-1;d<0?this.follow=null:(this.real=1,this.said+=d>.05?e:0),d<0&&(t||this.voice<.02)&&(this.real=0),this.voice+=((d>=0?d:t?1:0)-this.voice)*(1-Math.exp((d>=0?-36:-14)*e)),this.smile+=(i-this.smile)*u,this.brow+=(s-this.brow)*u,this.frown+=(a-this.frown)*u,this.open+=(o-this.open)*u*1.4;for(let m=0;m<8;m++)c[h+m]=0;this.voice>.01&&(this.real?(h0(x_??=u0(!1),this.said,this.voice,c,h),c[h+0]=c[h+0]*.6+.26*this.voice):h0(m_,n,this.voice,c,h));let f=this.smile;c[h+0]=Math.max(c[h+0],this.open);let x=Math.max(0,f-.55);if(c[h+1]=c[h+1]*(1-.5*f)+x*.55,c[h+4]+=x*.3,c[h+5]=f*1.55*(1-.35*c[h+2]),c[h+6]=Math.max(0,this.brow),c[h+7]=Math.max(this.frown,-this.brow,x*.5),this.pin)for(let m=0;m<8;m++)c[h+m]=this.pin[m];let g=0;for(let m=0;m<8;m++)g+=c[h+m]*(l?l[m]:g_[m]);this.jaw=g}},g_=[.24,.05,.055,0,-.03,0,0,0];var d0=(r,e,t=1)=>{let n=t<1?63-Math.round(15*Math.max(0,t)):Math.round(47*(1-Math.min(1,Math.max(0,e))));return n?n+(r?64:0):0},f0={uEmWind:{value:{x:.8,y:.6,z:.25,w:.4}}};var Bl=(r,e,t)=>r<e?e:r>t?t:r;function Bt(r,e,t,n,i,s){let a=r[e],o=r[e+1],l=r[e+2],c=r[e+3],h=t[n],u=t[n+1],d=t[n+2],f=t[n+3];i[s]=c*h+a*f+o*d-l*u,i[s+1]=c*u-a*d+o*f+l*h,i[s+2]=c*d+a*u-o*h+l*f,i[s+3]=c*f-a*h-o*u-l*d}function nr(r,e,t,n){let i=r[0],s=e[0],a=t[0],o=r[1],l=e[1],c=t[1],h=r[2],u=e[2],d=t[2],f=i+l+d;if(f>0){let x=.5/Math.sqrt(f+1);n[3]=.25/x,n[0]=(u-c)*x,n[1]=(a-h)*x,n[2]=(o-s)*x}else if(i>l&&i>d){let x=2*Math.sqrt(1+i-l-d);n[3]=(u-c)/x,n[0]=.25*x,n[1]=(s+o)/x,n[2]=(a+h)/x}else if(l>d){let x=2*Math.sqrt(1+l-i-d);n[3]=(a-h)/x,n[0]=(s+o)/x,n[1]=.25*x,n[2]=(c+u)/x}else{let x=2*Math.sqrt(1+d-i-l);n[3]=(o-s)/x,n[0]=(a+h)/x,n[1]=(c+u)/x,n[2]=.25*x}return n}var Qt=r=>{let e=Math.hypot(r[0],r[1],r[2]);return e>1e-9&&(r[0]/=e,r[1]/=e,r[2]/=e),e},Cn=(r,e,t)=>{let n=r[1]*e[2]-r[2]*e[1],i=r[2]*e[0]-r[0]*e[2],s=r[0]*e[1]-r[1]*e[0];return t[0]=n,t[1]=i,t[2]=s,t},Yi=(r,e)=>r[0]*e[0]+r[1]*e[1]+r[2]*e[2],Vl=class{origin=new Float32Array(3);q=new Float32Array(4);bend=new Float32Array(3);x=new Float32Array(3);y=new Float32Array(3);z=new Float32Array(3);bones;constructor(e,t,n){let i=n==="left"?"L ":"R ",s=x=>e.bone(i+x),a=x=>t.subarray(x*3,x*3+3);this.bones={hand:s("Hand"),thumb:[s("Thumb1"),s("Thumb2")],index:[s("Index1"),s("Index2")],mid:[s("Mid1"),s("Mid2")]};let o=a(this.bones.hand),l=a(this.bones.mid[0]),c=a(this.bones.index[0]),h=this.y,u=this.z,d=this.x,f=n==="left"?1:-1;for(let x=0;x<3;x++)h[x]=l[x]-o[x],d[x]=c[x]-l[x];Qt(h),Cn(h,d,u);for(let x=0;x<3;x++)u[x]*=f;Qt(u),Cn(h,u,d);for(let x=0;x<3;x++)this.origin[x]=o[x]+(l[x]-o[x])*.85+u[x]*.028,this.bend[x]=d[x];nr(d,h,u,this.q)}},Ki={u:new Float32Array(3),v:new Float32Array(3),n:new Float32Array(3),t:new Float32Array(3),w:new Float32Array(3),q:new Float32Array(4),r:new Float32Array(4),s:new Float32Array(4)},Gl=class{constructor(e,t,n){this.anim=e;this.g=t;this.sk=n;let i=h=>e.bone(h),s=n.J,a=(h,u)=>Math.hypot(s[h*3]-s[u*3],s[h*3+1]-s[u*3+1],s[h*3+2]-s[u*3+2]);this.par=e.parent;let o=(h,u,d,f)=>({a:i(h),b:i(u),c:i(d),last:i(f)}),l=h=>e.bones.filter(u=>u.startsWith(h)&&e.bone(u)<(h==="L "?20:30)&&e.bone(u)>=(h==="L "?10:20)).pop();this.arm={left:o("L UpperArm","L Forearm","L Hand",l("L ")),right:o("R UpperArm","R Forearm","R Hand",l("R "))},this.leg={left:o("L Thigh","L Calf","L Foot","L Toe"),right:o("R Thigh","R Calf","R Foot","R Toe")},this.palm={left:new Vl(e,s,"left"),right:new Vl(e,s,"right")},this.armLength=a(this.arm.left.a,this.arm.left.b)+a(this.arm.left.b,this.arm.left.c),this.legLength=a(this.leg.left.a,this.leg.left.b)+a(this.leg.left.b,this.leg.left.c),this.footLength=s[this.leg.left.last*3+2]-s[this.leg.left.c*3+2];let c=h=>{let u=[0,1,2].map(f=>s[h.b*3+f]-s[h.a*3+f]),d=new Float32Array(3);return Cn(u,[0,0,1],d),Qt(d),d};this.hinge={left:c(this.arm.left),right:c(this.arm.right)}}arm;leg;palm;armLength;legLength;footLength;par;hinge;turn(e,t,n){let i=this.sk.D,s=this.par[t],a=Ki.s;if(Bt(n,0,i,t*4,a,0),s<0){e.q.set(a,t*4);return}let o=Ki.r;o[0]=-i[s*4],o[1]=-i[s*4+1],o[2]=-i[s*4+2],o[3]=i[s*4+3],Bt(o,0,a,0,e.q,t*4)}orient(e,t,n,i=1){let s=this.sk.D,a=this.par[t]*4,o=Ki.r,l=Ki.s,c=e.q,h=t*4;o[0]=-s[a],o[1]=-s[a+1],o[2]=-s[a+2],o[3]=s[a+3],Bt(o,0,n,0,l,0);let u=l[0]*c[h]+l[1]*c[h+1]+l[2]*c[h+2]+l[3]*c[h+3]<0?-i:i,d=0;for(let f=0;f<4;f++)c[h+f]=c[h+f]*(1-i)+l[f]*u,d+=c[h+f]**2;d=1/Math.sqrt(d);for(let f=0;f<4;f++)c[h+f]*=d}axis(e,t){let n=Math.sin(t/2),i=Ki.q;return i[0]=e[0]*n,i[1]=e[1]*n,i[2]=e[2]*n,i[3]=Math.cos(t/2),i}arc(e,t){let n=Ki.q,i=Yi(e,t);Cn(e,t,n),n[3]=1+i;let s=Math.hypot(n[0],n[1],n[2],n[3]);if(s<1e-6)return n[0]=1,n[1]=n[2]=n[3]=0,n;for(let a=0;a<4;a++)n[a]/=s;return n}bend(e,t,n,i,s,a,o,l,c){let{P:h,D:u}=this.sk,{u:d,v:f,n:x,t:g}=Ki,m=t.a*3,p=t.b*3,y=t.c*3;for(let S=0;S<3;S++)d[S]=h[p+S]-h[m+S],f[S]=h[y+S]-h[p+S];let v=Math.hypot(d[0],d[1],d[2]),M=Math.hypot(f[0],f[1],f[2]);g[0]=h[y]+(i-h[y])*o-h[m],g[1]=h[y+1]+(s-h[y+1])*o-h[m+1],g[2]=h[y+2]+(a-h[y+2])*o-h[m+2];let A=Math.hypot(g[0],g[1],g[2])||.001,_=Bl(A,Math.abs(v-M)+.02,(v+M)*.9985);for(let S=0;S<3;S++)g[S]/=A;Cn(d,f,x);let E=Ki.w;ht(u,t.a*4,n,E);{let S=Qt(x)/(v*M),I=Bl((S-.03)/.22,0,1),F=Yi(x,E)<0?0:I*I*(3-2*I);if(F<1){for(let O=0;O<3;O++)x[O]=x[O]*F+E[O]*(1-F);Qt(x)}}Cn(d,f,E);let R=Math.atan2(Yi(E,x),Yi(d,f)),w=Math.PI-Math.acos(Bl((v*v+M*M-_*_)/(2*v*M),-1,1));this.turn(e,t.b,this.axis(x,w-R)),this.sk.solve(e,t.b,t.last);for(let S=0;S<3;S++)d[S]=h[y+S]-h[m+S];if(Qt(d),this.turn(e,t.a,this.arc(d,g)),this.sk.solve(e,t.a,t.last),l&&c>0){for(let F=0;F<3;F++)d[F]=h[p+F]-h[m+F];let S=Yi(d,g),I=Yi(l,g);for(let F=0;F<3;F++)d[F]-=g[F]*S,f[F]=l[F]-g[F]*I;if(Qt(d)>.01&&Qt(f)>.05){Cn(d,f,x);let F=Yi(x,g),O=Math.atan2(F,Yi(d,f));this.turn(e,t.a,this.axis(g,O*c)),this.sk.solve(e,t.a,t.last)}}return A-v-M}reach(e,t,n,i,s,a=1,o=null,l=1){return this.bend(e,this.arm[t],this.hinge[t],n,i,s,a,o,l)}step(e,t,n,i,s,a=1,o=null,l=1){this.bend(e,this.leg[t],y_,n,i,s,a,o,l)}plant(e,t){let{P:n,D:i,J:s}=this.sk;for(let a of["left","right"]){let o=this.leg[a],l=o.c*3,c=o.c*4,h=1-Bl((n[l+1]-s[l+1]-.02)/.06,0,1);if(!(h<.02)){for(let u=0;u<4;u++)p0[u]=i[c+u];this.step(e,a,n[l],n[l+1]+t*h,n[l+2]),this.orient(e,o.c,p0),this.sk.solve(e,o.c,o.last)}}}place(e,t,n,i,s,a=1,o=null,l=1){if(a<=0)return-1;let c=this.arm[t];this.wrist(t,n,i,s,hn);let h=this.reach(e,t,hn[0],hn[1],hn[2],a,o,l);return this.orient(e,c.c,m0,a),this.sk.solve(e,c.c,c.last),h}wrist(e,t,n,i,s){let a=this.palm[e],o=this.arm[e],l=__,c=M_,h=v_,u=S_;for(let p=0;p<3;p++)l[p]=n[p];Qt(l);let d=Yi(i,l);for(let p=0;p<3;p++)c[p]=i[p]-l[p]*d;Qt(c)<1e-4&&(c[0]=0,c[1]=-1,c[2]=0),Cn(l,c,h),nr(h,l,c,u);let f=a.q,x=m0;po[0]=-f[0],po[1]=-f[1],po[2]=-f[2],po[3]=f[3],Bt(u,0,po,0,x,0);let g=this.sk.J,m=o.c*3;for(let p=0;p<3;p++)zl[p]=a.origin[p]-g[m+p];ht(x,0,zl,zl);for(let p=0;p<3;p++)s[p]=t[p]-zl[p]}palmAt(e,t,n,i){let s=this.palm[e],a=this.arm[e].c,{D:o,P:l,J:c}=this.sk;for(let h=0;h<3;h++)hn[h]=s.origin[h]-c[a*3+h];ht(o,a*4,hn,hn);for(let h=0;h<3;h++)t[h]=l[a*3+h]+hn[h];n&&ht(o,a*4,s.y,n),i&&ht(o,a*4,s.z,i)}grip(e,t,n,i,s,a=1){if(a<=0)return;let o=this.palm[t],l=o.bones,c=(h,u,d)=>{let f=e.q,x=h*4,g=Math.sin(u/2),m=[d[0]*g,d[1]*g,d[2]*g,Math.cos(u/2)],p=f[x]*m[0]+f[x+1]*m[1]+f[x+2]*m[2]+f[x+3]*m[3]<0?-a:a,y=0;for(let v=0;v<4;v++)f[x+v]=f[x+v]*(1-a)+m[v]*p,y+=f[x+v]**2;y=1/Math.sqrt(y);for(let v=0;v<4;v++)f[x+v]*=y};c(l.index[0],i*1.25,o.bend),c(l.index[1],i*1.45,o.bend),c(l.mid[0],s*1.3,o.bend),c(l.mid[1],s*1.5,o.bend);for(let h=0;h<3;h++)hn[h]=o.bend[h]*.75+o.y[h]*(t==="left"?-.65:.65);Qt(hn),c(l.thumb[0],n*.7,hn),c(l.thumb[1],n*.8,hn)}press(e,t,n,i=1){if(i<=0)return;let[s,a]=this.palm[t].bones.thumb,{P:o,D:l,J:c}=this.sk,{u:h,v:u}=Ki,d=s*3,f=a*3;this.sk.solve(e,s,a);for(let y=0;y<3;y++)hn[y]=c[f+y]-c[d+y];Qt(hn),ht(l,a*4,hn,hn);for(let y=0;y<3;y++)h[y]=o[f+y]+hn[y]*b_-o[d+y],u[y]=n[y]-o[d+y];Qt(h),Qt(u);let x=this.arc(h,u),g=Math.hypot(x[0],x[1],x[2]),m=Math.min(.4,Math.atan2(g,x[3]))*i;if(g<1e-5)return;let p=Math.sin(m)/g;x[0]*=p,x[1]*=p,x[2]*=p,x[3]=Math.cos(m),this.turn(e,s,x),this.sk.solve(e,s,a)}},b_=.031,p0=new Float32Array(4),y_=new Float32Array([1,0,0]),v_=new Float32Array(3),__=new Float32Array(3),M_=new Float32Array(3),S_=new Float32Array(4),po=new Float32Array(4),m0=new Float32Array(4),hn=new Float32Array(3),zl=new Float32Array(3);function ht(r,e,t,n){let i=r[e],s=r[e+1],a=r[e+2],o=r[e+3],l=t[0],c=t[1],h=t[2],u=2*(s*h-a*c),d=2*(a*l-i*h),f=2*(i*c-s*l);return n[0]=l+o*u+s*f-a*d,n[1]=c+o*d+a*u-i*f,n[2]=h+o*f+i*d-s*u,n}var zt=class{q=new Float32Array(152);root=new Float32Array(3);constructor(){for(let e=0;e<38;e++)this.q[e*4+3]=1}copy(e){return this.q.set(e.q),this.root.set(e.root),this}};function Tt(r,e,t,n,i=!1){let s=e.frames-1,a=i?t*e.fps:t*s;e.kind==="move"||e.kind==="loop"?a-=Math.floor(a/s)*s:a=a<0?0:a>s?s:a;let o=Math.floor(a);return o>=s&&(o=s-1),w_(r,e.start+o,a-o,n)}function w_(r,e,t,n){let i=r.channels,s=e*i,a=t>0?s+i:s,o=r.frames,l=n.q;for(let d=0,f=0;d<38;d++,f+=4){let x=o[s+f],g=o[s+f+1],m=o[s+f+2],p=o[s+f+3],y=o[a+f],v=o[a+f+1],M=o[a+f+2],A=o[a+f+3];x*y+g*v+m*M+p*A<0&&(y=-y,v=-v,M=-M,A=-A);let _=x+(y-x)*t,E=g+(v-g)*t,R=m+(M-m)*t,w=p+(A-p)*t,S=1/Math.sqrt(_*_+E*E+R*R+w*w);l[f]=_*S,l[f+1]=E*S,l[f+2]=R*S,l[f+3]=w*S}let c=s+152,h=a+152,u=r.pScale;for(let d=0;d<3;d++)n.root[d]=(o[c+d]+(o[h+d]-o[c+d])*t)*u;return n}function un(r,e,t,n){if(t<=0)return r;let i=r.q,s=e.q;for(let o=0,l=0;o<38;o++,l+=4){let c=n?t*n[o]:t;if(c<=0)continue;let h=i[l]*s[l]+i[l+1]*s[l+1]+i[l+2]*s[l+2]+i[l+3]*s[l+3]<0?-c:c,u=1-c,d=i[l]*u+s[l]*h,f=i[l+1]*u+s[l+1]*h,x=i[l+2]*u+s[l+2]*h,g=i[l+3]*u+s[l+3]*h,m=1/Math.sqrt(d*d+f*f+x*x+g*g);i[l]=d*m,i[l+1]=f*m,i[l+2]=x*m,i[l+3]=g*m}let a=n?t*n[0]:t;for(let o=0;o<3;o++)r.root[o]+=(e.root[o]-r.root[o])*a;return r}function Xe(r,e,t,n,i=0){if(t===0&&n===0&&i===0)return;let s=Math.cos(t/2),a=Math.sin(t/2),o=Math.cos(n/2),l=Math.sin(n/2),c=Math.cos(i/2),h=Math.sin(i/2),u=o*a*c+l*s*h,d=l*s*c-o*a*h,f=o*s*h-l*a*c,x=o*s*c+l*a*h;Hu(r.q,e*4,u,d,f,x)}function Hu(r,e,t,n,i,s){let a=r[e],o=r[e+1],l=r[e+2],c=r[e+3];r[e]=s*a+t*c+n*l-i*o,r[e+1]=s*o-t*l+n*c+i*a,r[e+2]=s*l+t*o-n*a+i*c,r[e+3]=s*c-t*a-n*o-i*l}var fs=class{constructor(e,t){this.a=e;this.J=e.joints[t]}D=new Float32Array(152);P=new Float32Array(114);J;solve(e,t=0,n=37){let{D:i,P:s,J:a}=this,o=this.a.parent,l=e.q;for(let c=t;c<=n;c++){let h=o[c],u=c*4,d=c*3;if(h<0){i[u]=l[u],i[u+1]=l[u+1],i[u+2]=l[u+2],i[u+3]=l[u+3],s[d]=e.root[0],s[d+1]=e.root[1],s[d+2]=e.root[2];continue}let f=h*4,x=i[f],g=i[f+1],m=i[f+2],p=i[f+3],y=l[u],v=l[u+1],M=l[u+2],A=l[u+3];i[u]=p*y+x*A+g*M-m*v,i[u+1]=p*v-x*M+g*A+m*y,i[u+2]=p*M+x*v-g*y+m*A,i[u+3]=p*A-x*y-g*v-m*M;let _=h*3,E=a[d]-a[_],R=a[d+1]-a[_+1],w=a[d+2]-a[_+2],S=2*(g*w-m*R),I=2*(m*E-x*w),F=2*(x*R-g*E);s[d]=s[_]+E+p*S+g*F-m*I,s[d+1]=s[_+1]+R+p*I+m*S-x*F,s[d+2]=s[_+2]+w+p*F+x*I-g*S}}};var Wu=(r,e,t)=>r<e?e:r>t?t:r,Ri=(r,e,t)=>r+(e-r)*t,Ji=(r,e,t)=>{let n=Wu((t-r)/(e-r),0,1);return n*n*(3-2*n)},x0=["L Thumb2","L Index1","L Mid1","L Index2","L Mid2"];function A_(r,e){let t=new fs(r,e);t.solve(Tt(r,r.clip(e,"umbrella"),.5,new zt));let{P:n,D:i,J:s}=t,a=r.bone("L Hand"),o=[0,0,0],l=[0,0,0],c=[.07,.385,.13],h=r.bone("Head")*3;for(let p of x0)for(let y=0;y<3;y++)o[y]+=n[r.bone(p)*3+y]/x0.length;for(let p=0;p<3;p++)l[p]=n[h+p]+c[p]-o[p];let u=Math.hypot(l[0],l[1],l[2]);for(let p=0;p<3;p++)l[p]/=u,o[p]-=n[a*3+p];let d=Math.hypot(l[0],l[1]),f=[l[1]/d,-l[0]/d,0],x=[-i[a*4],-i[a*4+1],-i[a*4+2],i[a*4+3]],g=p=>ht(x,0,p,new Float32Array(3)),m=g(o);for(let p=0;p<3;p++)m[p]+=s[a*3+p];return{grip:m,up:g(l),rib:g(f),length:u}}var T_=[.8,.8],E_=[.88,.85],C_=[.32,.46],mo=.42,R_=.74,xn=new Float32Array(3),ta=new Float32Array(3),Jn=new Float32Array(3),Zi=new Float32Array(4),g0=new Float32Array(4),b0=new Float32Array(4),P_=new Float32Array([Math.sin(.3),0,0,Math.cos(.3)]),Wl=class{constructor(e,t,n){this.g=t;this.limbs=n;this.rod=A_(e,t)}want=0;tempo=1;out=0;up=0;open=0;rod;s=new Float32Array(3);fresh=!0;t=0;pace=0;wx=0;wz=0;settle(e){this.want===e&&this.out===(e?1:0)&&this.up===(e===2?1:0)||(this.want=e,this.out=e?1:0,this.up=this.open=e===2?1:0,this.fresh=!0)}advance(e){let t=this.tempo,n=(s,a,[o,l])=>s+Wu(a-s,-e*t/l,e*t/o),i=this.want===2&&this.out>.62;this.up=n(this.up,i?this.open>.75?1:.5:this.open>.12?.5:0,E_),this.open=n(this.open,(i?this.up>.47:this.up>.56&&this.open>.5)?1:0,C_),this.out=n(this.out,this.want||this.up>.05||this.open>.05?1:0,T_),this.t+=e}get seen(){return this.out>mo}get fold(){return d0(this.g==="f",Ji(0,1,this.open),(this.out-mo)/(R_-mo))}get lift(){return Ji(0,.5,this.up)}get fist(){return Ji(mo-.12,mo+.03,this.out)}pose(e,t,n,i){let s=this.limbs,{P:a,D:o,J:l}=s.sk,c=s.arm.left,h=c.a*3,u=c.c*3,d=this.rod,f=this.s;if(this.out<=.001){this.fresh=!0;return}let x=this.fresh?1:1-Math.exp(-t/.13),g=f0.uEmWind.value,m=Math.cos(i),p=Math.sin(i),y=g.z*(.7+.3*Math.sin(this.t*.9)*(.4+g.w));for(let K=0;K<3;K++)f[K]=Wu(f[K]+(a[h+K]-f[K])*x,a[h+K]-.05,a[h+K]+.05);let v=this.fresh?1:1-Math.exp(-t/.45);this.pace+=(n-this.pace)*v,this.wx+=(-(m*g.x-p*g.y)*y-this.wx)*v,this.wz+=(-(p*g.x+m*g.y)*y-this.wz)*v,this.fresh=!1;let M=Ji(0,.4,this.out)*(1-Ji(.6,1,this.out)),A=this.lift,_=Ji(.5,1,this.up),E=1-(1-M)*(1-A),R=E>0?A/(A+M*(1-A)):0,w=this.pace,S=Ji(2.2,4,w),I=Ji(4.6,6.2,w),F=Ji(.3,1.4,w),O=s.leg.left.a*3,q=.28*R*(1-R);ta[0]=Ri(a[O]+.1,f[0]-.025,R)+q,ta[1]=Ri(a[O+1]+.07,f[1]+Ri(-.24,-.095,_),R),ta[2]=Ri(a[O+2]-.13,f[2]+Ri(.36,.195+.06*S,_),R);let Y=Ri(-.08,-.105+.08*this.wx+.012*Math.sin(this.t*1.7),_),j=Ri(1.15,-.05+.05*F+.18*S+.07*I+.1*this.wz+.01*Math.sin(this.t*1.3+1),_),z=1/Math.hypot(Y,1,j);Jn[0]=Y*z,Jn[1]=z,Jn[2]=j*z;let B=c.c*4;ht(o,B,d.up,xn),Zi[0]=xn[1]*Jn[2]-xn[2]*Jn[1],Zi[1]=xn[2]*Jn[0]-xn[0]*Jn[2],Zi[2]=xn[0]*Jn[1]-xn[1]*Jn[0],Zi[3]=1+xn[0]*Jn[0]+xn[1]*Jn[1]+xn[2]*Jn[2],y0(Zi),Bt(Zi,0,o,B,g0,0),Bt(P_,0,o,B,b0,0),I_(b0,g0,A,Zi);for(let K=0;K<3;K++)xn[K]=d.grip[K]-l[u+K];ht(Zi,0,xn,xn),Hl[0]=Ri(.6,.42,R),Hl[1]=Ri(-.1,-1,R),Hl[2]=Ri(-1,-.35,R),s.reach(e,"left",ta[0]-xn[0],ta[1]-xn[1],ta[2]-xn[2],E,Hl,.85*E),s.orient(e,c.c,Zi,this.fist),s.sk.solve(e,c.c,c.last)}},Hl=new Float32Array(3);function y0(r){let e=1/(Math.hypot(r[0],r[1],r[2],r[3])||1);for(let t=0;t<4;t++)r[t]*=e}function I_(r,e,t,n){let i=r[0]*e[0]+r[1]*e[1]+r[2]*e[2]+r[3]*e[3]<0?-t:t;for(let s=0;s<4;s++)n[s]=r[s]*(1-t)+e[s]*i;y0(n)}var ql=class{n=0;p=new Float32Array(64);h=new Float32Array(64);edge=0;steps=0;cuts=new Float32Array(32);put(e,t){this.n<this.p.length&&(this.p[this.n]=e,this.h[this.n++]=t)}read(e,t,n,i,s,a,o,l,c,h=0,u=1){let d=h?(p,y,v)=>{let M=Math.min(1,Math.max(0,((p-t)*i+(y-n)*s)/u)),A=4*h*M*(1-M);return e(p-s*A,y+i*A,v)}:e;this.n=this.edge=this.steps=0;let f=Math.max(1,Math.min(26,Math.ceil((o-a)/.075))),x=(o-a)/f,g=d(t+i*a,n+s*a,l),m=a;this.put(m,g);for(let p=1;p<=f;p++){let y=a+x*p,v=d(t+i*y,n+s*y,g);if(Math.abs(v-g)>.045+x*c*.35){let A=m,_=y,E=g,R=v;for(let w=0;w<3;w++){let S=(A+_)/2,I=d(t+i*S,n+s*S,g);Math.abs(I-E)<Math.abs(I-R)?(A=S,E=I):(_=S,R=I)}this.edge=Math.max(this.edge,Math.abs(R-E)),this.cuts[this.steps++]=(A+_)/2,this.put(A,E),this.put(_,R)}this.put(y,v),m=y,g=v}return this}at(e){let{p:t,h:n,n:i}=this;if(e<=t[0])return n[0];for(let s=1;s<i;s++)if(e<t[s])return n[s-1]+(n[s]-n[s-1])*(e-t[s-1])/(t[s]-t[s-1]);return n[i-1]}cut(e,t){for(let n=0;n<this.steps;n++)if(this.cuts[n]>e&&this.cuts[n]<t)return!0;return!1}top(e,t){let{p:n,h:i,n:s}=this,a=Math.max(this.at(e),this.at(t));for(let o=0;o<s;o++)n[o]>e&&n[o]<t&&i[o]>a&&(a=i[o]);return a}};var pt=(r,e,t)=>r<e?e:r>t?t:r,ut=(r,e,t)=>{let n=pt((t-r)/(e-r),0,1);return n*n*(3-2*n)},ir=r=>Math.atan2(Math.sin(r),Math.cos(r)),na=["left","right"],pe=new Float32Array(3),Xt=new Float32Array(4),gt=new Float32Array(4),v0=new Float32Array(4),Oe=new Float32Array(6),en=new Float32Array(6),Et=new Float32Array(6),Zn=new Float32Array(6),ia=new Float32Array(2),gn=new Float32Array(6),sr=new Float32Array(2),Xl=new Float32Array(2),qu=new Float32Array(2),xo=new Float32Array(2),Xu=[en,Et,Zn],Rn=new Float32Array(4),sa={m:[.078,.218],f:[.042,.222]},_0=.05,L_=[0,.33,.66,1,1.3],M0=.147,jl=[0,.17,.34,.5,.66,.84,1],ra=15,F_=.3,D_=.1,N_=.36,S0=.12,ju=.5,Yl=class{pressed=!1;down=!0;own=!1;early=!1;u=1;left=0;dur=.3;still=9;x=0;z=0;a=0;x0=0;z0=0;a0=0;tx=0;tz=0;ta=0;hx=0;hz=0;bx=0;bz=0;d=0;px=0;pz=0;air=0;plan=!1;sx=0;sz=0;sd=0;sp=0;ex=0;ez=0;ed=0;ep=0;hump=0;up=0;draw=0;ahead=0;stops=!1;sees=0;sink=0;gx=0;gz=0;bend=0;nx=0;nz=0;nd=0;nv=0;rx=0;rz=0;deep=0;led=!1;vx=0;vy=0;vz=0;cx=0;cy=0;cz=0;ax=0;az=0;hold=0;tilt=0;wx=0;wz=0;y=0;t=0;y0=0;t0=0;y1=0;t1=0;looks=0;way=0;p=0;ye=0;c=1;roll=0;lack=0;fold=-1;rod=new Float64Array(ra+1);skim=0;high=0;dip=0;held=0;halts=!1;move(e,t,n){let i=this.ax,s=this.az;this.ax=i*t+s*n+e.x,this.az=s*t-i*n+e.z,i=this.nx,s=this.nz,this.nx=i*t+s*n+e.x,this.nz=s*t-i*n+e.z,this.nd+=e.yaw,this.plan&&(i=this.sx,s=this.sz,this.sx=i*t+s*n+e.x,this.sz=s*t-i*n+e.z,i=this.ex,s=this.ez,this.ex=i*t+s*n+e.x,this.ez=s*t-i*n+e.z,i=this.cx,s=this.cz,this.cx=i*t+s*n,this.cz=s*t-i*n,i=this.gx,s=this.gz,this.gx=i*t+s*n,this.gz=s*t-i*n,this.sd+=e.yaw,this.ed+=e.yaw)}},Kl=class{feet=[new Yl,new Yl];drop=0;fall=0;w=1;fresh=!0;calm=0;stepped=null;tell=null;sole={x:0,y:0,z:0,yaw:0,slope:0,half:.15,speed:0,left:!0,hard:!1};fell=9;base=0;lag=0;reset(){this.fresh=this.placed=!0,this.last=NaN;for(let e of this.feet)e.pressed=!1}get print(){return this.tell}set print(e){this.tell=e;for(let t of this.feet)t.pressed=!1}get sunk(){return this.drop*this.w}get climbing(){for(let e of this.feet)if(e.plan||e.led||e.hold>0)return!0;return!1}leave(){this.fresh=!0,this.w=0,this.drop=0;for(let e of this.feet)e.pressed=!1}touch(){this.fresh=!0,this.w=1,this.fell=0}get behind(){let[e,t]=this.feet;return!e.down&&e.plan?!0:!t.down&&t.plan?!1:e.hz<t.hz-.02?!0:t.hz<e.hz-.02?!1:e.still>t.still}apply(e,t,n,i,s,a,o,l,c,h,u,d,f=g=>c*g,x=0){this.sx=Math.sin(x),this.sz=Math.cos(x);for(let D of this.feet)Number.isFinite(D.ax+D.az+D.y+D.a+this.span+this.lag)||(this.fresh=!0,this.span=this.lag=this.fall=this.sway[0]=this.sway[1]=0);if(this.w+=((s?1:0)-this.w)*(1-Math.exp(-(s?14:18)*d)),this.fell+=d,!s&&this.w<.01){this.w=0,this.fresh=!0,this.drop=0;return}let g=this.w,{P:m,D:p,J:y}=t.sk,v=Math.cos(n.yaw)*n.scale,M=Math.sin(n.yaw)*n.scale,A=n.scale,_=this.feet;Rn[0]=-u[0],Rn[1]=-u[1],Rn[2]=-u[2],Rn[3]=u[3];let E=(D,b,N=this.base,te)=>i?i(n.x+v*D+M*b,n.z-M*D+v*b,N+.55,te):n.y;this.base=n.y,s&&this.level(e,t,u),(this.sway[0]||this.sway[1])&&this.shift(e,m,this.sway[0]*g,this.sway[1]*g);for(let D=0;D<2;D++){let b=t.leg[na[D]],N=b.c*3,te=b.last*3,ne=D*3;pe[0]=m[N],pe[1]=m[N+1],pe[2]=m[N+2],ht(Rn,0,pe,pe),Oe[ne]=pe[0],Oe[ne+1]=pe[1],Oe[ne+2]=pe[2],pe[0]=0,pe[1]=-y[N+1],pe[2]=-.05,ht(p,b.c*4,pe,pe);for(let J=0;J<3;J++)pe[J]+=m[N+J];ht(Rn,0,pe,pe),en[ne]=pe[0],en[ne+1]=pe[1],en[ne+2]=pe[2],pe[0]=0,pe[1]=-y[te+1],pe[2]=.03,ht(p,b.last*4,pe,pe);for(let J=0;J<3;J++)pe[J]+=m[te+J];ht(Rn,0,pe,pe),Et[ne]=pe[0],Et[ne+1]=pe[1],Et[ne+2]=pe[2],pe[0]=0,pe[1]=.007-y[te+1],pe[2]=.066,ht(p,b.last*4,pe,pe);for(let J=0;J<3;J++)pe[J]+=m[te+J];ht(Rn,0,pe,pe),Zn[ne]=pe[0],Zn[ne+1]=pe[1],Zn[ne+2]=pe[2],ia[D]=Math.min(en[ne+1],Et[ne+1],pe[1]);let we=y[te]-y[N],X=y[te+2]-y[N+2],G=Math.hypot(we,X)||1;pe[0]=X/G,pe[1]=0,pe[2]=-we/G,ht(p,b.c*4,pe,pe),ht(Rn,0,pe,pe),sr[D]=Math.atan2(-pe[2],pe[0])}if(this.fresh){this.fresh=!1,this.drop=0;for(let D=0;D<2;D++){let b=_[D],N=D*3;b.dur=.2,b.x=b.z=b.a=b.x0=b.z0=b.a0=b.roll=b.way=b.p=b.air=b.skim=0,b.still=9,b.looks=0,b.y=b.y0=b.y1=b.ye=this.rest(b,en[N],en[N+2],Et[N],Et[N+2],E,n,A),b.t=b.t0=b.t1=this.slope,b.plan=!1,b.hold=b.tilt=0,b.down=a.on&&s?a.since(D)<a.down:ia[D]-(b.y-n.y)/A<.05,b.own=!b.down&&!a.on,b.u=b.down?1:0,b.left=1-a.since(D),b.c=b.down?1:0,b.hx=en[N],b.hz=en[N+2],b.bx=Et[N],b.bz=Et[N+2],b.px=Zn[N],b.pz=Zn[N+2],b.d=sr[D],b.ax=Oe[N],b.az=Oe[N+2],b.wx=b.wz=0}if(this.span=this.low=0,this.placed&&!a.on&&i)for(let D=0;D<2;D++){let b=_[D];this.settle(D,E,n,t.g),(b.wx||b.wz)&&(b.hx+=b.wx,b.bx+=b.wx,b.px+=b.wx,b.ax+=b.wx,b.hz+=b.wz,b.bz+=b.wz,b.pz+=b.wz,b.az+=b.wz,b.y=b.y0=b.y1=b.ye=St[2])}this.placed=!1}let R=d>0&&Math.abs(n.y-this.last)<1?(n.y-this.last)/d:0;this.last=n.y;let w=a.on,S=Math.max(Math.abs(a.rate),.6),I=a.rate>=0?1:-1,F=0,O=0,q=-1,Y=0,j=Math.cos(o.yaw),z=Math.sin(o.yaw);if(d>0)for(let D of _)D.move(o,j,z);for(let D=0;D<2;D++){let b=_[D],N=D*3,te=a.since(D),ne=te<a.down;w&&!this.going&&b.own&&b.plan&&!ne&&(b.own=!1,b.looks=0,b.left=go(a,te));let we=I>0?te:(ne?0:1)+a.down-te,X=go(a,te),G=a.rest>=0?Math.min(X,a.rest):X;if(b.still+=d,i||(b.y=b.y0=b.y1=b.ye=n.y,b.t=b.t0=b.t1=0),(!ne||!w)&&(b.early=!1),w&&d>0){let ce=_[1-D],xe=ce.own&&!ce.down&&!a.running;b.down&&!xe&&b.still>.08&&(!ne&&X>.09*S||we>.35*a.down&&(I>0||a.rest<0||a.rest>.25*S)&&(b.lack-b.sink/A>.055||Math.abs(b.a)>.95)&&(_[1-D].down||_[1-D].u>.55)||b.lack<b.fold&&I*b.hz<-.12&&_[1-D].down&&_[1-D].still>.05)&&!(a.rest>=0&&i&&this.there(D,a,I*h/A,E,n,t.g))?(b.down=b.own=!1,b.early=ne,this.lift(b),b.left=G):!b.down&&!b.own&&ne&&!b.early&&(b.plan?b.own=!0:this.land(b))}else!w&&!b.down&&!b.own&&(b.u>.9&&this.land(b),b.own=!b.down,b.x0=b.x,b.z0=b.z,b.a0=b.a,b.y0=b.y,b.t0=b.t,b.u=0,b.dur=.18,b.looks=0);if(b.down){let ce=b.hx*j+b.hz*z+o.x,xe=-b.hx*z+b.hz*j+o.z,ee=b.bx*j+b.bz*z+o.x,se=-b.bx*z+b.bz*j+o.z,he=b.px*j+b.pz*z+o.x,le=-b.px*z+b.pz*j+o.z,Se=ir(b.d+o.yaw-sr[D]);if(b.a=pt(Se,-1,1),b.led&&Se!==b.a){let Ve=b.a-Se,ke=Math.cos(Ve),Ae=Math.sin(Ve),Ge=(ce+ee)/2,k=(xe+se)/2,ye=ce-Ge,me=xe-k,be=he-Ge,ue=le-k;ce=Ge+ye*ke+me*Ae,xe=k+me*ke-ye*Ae,ee=2*Ge-ce,se=2*k-xe,he=Ge+be*ke+ue*Ae,le=k+ue*ke-be*Ae}let P=Math.cos(b.a),T=Math.sin(b.a),V=en[N]-Oe[N],ie=en[N+2]-Oe[N+2],re=Et[N]-Oe[N],$=Et[N+2]-Oe[N+2],Ie=Zn[N]-Oe[N],Me=Zn[N+2]-Oe[N+2],De=ut(-.012,.012,en[N+1]-Et[N+1]),Ce=De*ut(-.003,.006,Et[N+1]-Zn[N+1]);b.x=(ce-(Oe[N]+V*P+ie*T))*(1-De)+(ee-(Oe[N]+re*P+$*T))*(De-Ce)+(he-(Oe[N]+Ie*P+Me*T))*Ce,b.z=(xe-(Oe[N+2]-V*T+ie*P))*(1-De)+(se-(Oe[N+2]-re*T+$*P))*(De-Ce)+(le-(Oe[N+2]-Ie*T+Me*P))*Ce;let oe=Math.hypot(b.x,b.z),de=F_+(b.led?.35:w?.1:0);oe>de&&(b.x*=de/oe,b.z*=de/oe)}else{let ce=0,xe=0,ee=0,se;if(b.own)b.u=Math.min(1,b.u+d/b.dur),se=ut(.05,.95,b.u),ee=w?0:pt(l*.12,-.5,.5),b.looks===0&&(this.foresee(b,en[N],en[N+2],Et[N],Et[N+2],E,n,A),i&&!w&&this.nudge(D,pt(l*Math.max(b.dur,.34),-1.2,1.2),E,n,t.g)),w||(ce=b.wx-this.sway[0],xe=b.wz-this.sway[1]);else{let he=Math.min(b.left,G+Math.abs(a.rate)*d);b.left=G,b.u=G<=1e-4||he<=1e-4?1:Math.min(1,1-(1-b.u)*Math.min(1,G/he)),se=ut(0,.92,b.u);let le=.5*a.down/S,Se=.5*a.down*a.stride,P=c<1.2?.9:.6,T=pt(l*le,-P,P),V=G/S;ee=T;let ie=a.land,re=ie[D*4],$=ie[D*4+1]-Se,Ie=Math.cos(T),Me=Math.sin(T);if(I>0){if(ce=Se*T/2+re*Ie+$*Me-re,xe=-Se*T*T/6-re*Me+$*Ie-$,a.rest>=0){let oe=Math.max(0,h-c*V*.7)+a.stand[D*2+1]-ie[D*4+1];xe=X>a.rest?0:pt(oe,-.75*Se,0),ce=X>a.rest?0:a.stand[D*2]-re}let Ce=re+ce;ce+=D?Math.min(0,.02-Ce):Math.max(0,-.02-Ce)}if(i){let Ce=a.rest>=0,oe=Math.abs(l)>1.5;this.lands(D,a,V,I*c*V/A,l,ce,xe);let de=Ce&&X+1>a.rest?I*h/A:NaN,Ve=de===de?de*this.sx:it[4],ke=de===de?de*this.sz:it[5],Ae=Math.atan2(it[2]-it[0],it[3]-it[1]);if(b.looks===0||b.looks===1&&!b.plan&&b.u>.5&&V>.08||b.u<.75&&V>.12&&(b.stops!==Ce||b.u>.2&&(Math.hypot(Ve-b.nx,ke-b.nz)>.2||b.plan&&(Math.abs(ir(Ae-b.nd))>.5||Math.abs(c/A-b.nv)>.3+.12*b.nv)))){let Ge=b.plan,k=Ce||oe?S:pt(c/A/Math.max(.1,a.stride),.6,2),ye=G/k,me=f(ye)/A;b.nx=Ve,b.nz=ke,b.nd=Ae,b.nv=me/Math.max(ye,.02),b.stops=Ce,this.lands(D,a,ye,I*me,l,ce,xe),this.seek(D,a,b.nv,E,n,t.g,de,oe,V)?(b.left=G,b.u=0):Ge&&(b.y-=Math.max(0,ia[D])*A,this.lift(b),b.left=G,se=0),this.lands(D,a,V,I*c*V/A,l,ce,xe)}!b.plan&&(b.looks===0||b.looks===1&&b.u>.5||b.looks===2&&b.u>.82)&&this.foresee(b,it[0],it[1],it[2],it[3],E,n,A)}let De=I*c*V/A+ie[D*4+1]+xe-en[N+2]-b.z;b.way===0&&(b.way=Math.max(.2,De)),b.p=Math.max(b.p,pt(1-De/b.way,0,1))}if(b.plan&&!b.own&&i&&d>0&&b.u<.92){let he=_[1-D],le=this.lacks(D,he.plan?he.ex:he.down?he.ax:9,he.plan?he.ez:he.az);le>.004&&this.slide(b,Math.min(le,2.5*d),E,n)}if(b.plan)this.along(b,Oe[N],Oe[N+2],sr[D],d);else{if(a.rest>=0&&(b.halts=!0),b.air===0||b.u<.12&&(b.own||!b.halts))b.tx=ce,b.tz=xe,b.ta=ee;else{let T=1-Math.exp(-18*d),V=2*d;b.tx+=pt((ce-b.tx)*T,-V,V),b.tz+=pt((xe-b.tz)*T,-V,V),b.ta+=pt(ir(ee-b.ta)*T,-3*V,3*V)}ce=b.tx,xe=b.tz,ee=b.ta,b.air+=d;let he=se;if(!b.own){let T=1-Math.exp(-b.air/.05);he=1-(1-se)*(1-Math.min(1,.2/(Math.abs(b.a0)+1e-4))*T),se=1-(1-se)*(1-Math.min(1,.05/(Math.hypot(b.x0,b.z0)+1e-4))*T)}b.x=b.x0+(ce-b.x0)*se,b.z=b.z0+(xe-b.z0)*se,b.a=b.a0+ir(ee-b.a0)*he,b.ye+=pt((b.y1-b.ye)*(1-Math.exp(-18*d)),-2.5*d,2.5*d);let le=b.own?0:pt(b.ye-b.y0-.05,0,.3);le>0&&(b.z-=Math.min(.09,le*.4)*Math.sin(Math.PI*Math.min(1,b.u/.75)));let Se=b.ye>b.y0?ut(0,.6-Math.min(.2,le),b.u):ut(.3,1,b.u);b.y=b.y0+(b.ye-b.y0)*Se;let P=b.own||I<0?0:ut(.3,.45,b.ye-b.y0);P>0&&(b.y+=(b.y0+(b.ye-b.y0)*b.p+.13*ut(0,.14,b.p)*(1-ut(.8,1,b.p))-b.y)*P)}b.t=b.t0+(b.t1-b.t0)*ut(.1,.8,b.u);{let he=this.round(D,Oe[N]+b.x,Oe[N+2]+b.z);he>0&&(b.x+=he*(D?-this.sz:this.sz),b.z+=he*(D?this.sx:-this.sx))}if(b.own&&b.u>=1){let he=Math.hypot(b.x0,b.z0),le=Math.abs(b.a0);this.land(b),(he>.07||le>.3)&&!w&&this.stepped&&this.stepped(D===0)}}let J=Math.cos(b.a),ve=Math.sin(b.a),fe=en[N]-Oe[N],Ee=en[N+2]-Oe[N+2],Ue=Et[N]-Oe[N],_e=Et[N+2]-Oe[N+2],Ne=Zn[N]-Oe[N],L=Zn[N+2]-Oe[N+2];if(b.px=Oe[N]+b.x+Ne*J+L*ve,b.pz=Oe[N+2]+b.z-Ne*ve+L*J,b.hx=Oe[N]+b.x+fe*J+Ee*ve,b.hz=Oe[N+2]+b.z-fe*ve+Ee*J,b.bx=Oe[N]+b.x+Ue*J+_e*ve,b.bz=Oe[N+2]+b.z-Ue*ve+_e*J,b.d=sr[D]+b.a,d>0&&(b.vx=(Oe[N]+b.x-b.ax)/d,b.vz=(Oe[N+2]+b.z-b.az)/d,!b.plan)){let ce=b.y+this.over(D,A);b.vy=b.down?0:(ce-b.high)/d,b.high=ce}if(b.ax=Oe[N]+b.x,b.az=Oe[N+2]+b.z,this.pitch(b,we/a.down,w,d),b.c+=pt((b.down?1:0)-b.c,-d/.08,d/.06),b.down&&i&&d>0&&(b.looks===0||b.still>b.looks*.4)&&(b.looks++,b.y1=this.rest(b,b.hx,b.hz,b.bx,b.bz,E,n,A),b.t1=this.slope),b.down&&d>0){let ce=1-Math.exp(-22*d);b.y+=(b.y1-b.y)*ce,b.t+=(b.t1-b.t)*ce}if(d>0&&(s&&b.down)!==b.pressed&&this.press(D,n,t,c),b.down&&w&&te>.1&&(Y=Math.max(Y,-I*b.z)),b.down&&!w){i&&d>0&&b.still>.02+.3*b.sees&&(b.sees++,this.settle(D,E,n,t.g));let ce=Math.max(Math.hypot(b.x-b.wx+this.sway[0],b.z-b.wz+this.sway[1])/D_,Math.abs(b.a)/N_);ce>O&&(O=ce,q=D)}}this.going=w,this.lag=Y,d>0&&this.measure(a,I,n,w,d);let B=this.low*g;if(B>5e-4){e.root[1]-=B;for(let D=1;D<m.length;D+=3)m[D]-=B}if(this.calm=w||Math.abs(l)>.25?0:this.calm+d,!w&&d>0&&q>=0&&_[1-q].down&&_[1-q].still>.04&&(O>1||O>.55&&this.calm>.35)){let D=_[q];D.down=!1,D.own=!0,D.dur=pt(.33-.035*Math.abs(l),.17,.33),this.lift(D)}for(let D=0;D<2;D++){let b=_[D],N=D*3,te=t.leg[na[D]],ne=te.a*3,we=b.own&&!b.down&&!b.plan?Math.sin(Math.PI*b.u):0,X=b.own&&!b.down&&!b.plan?Math.sin(Math.PI*Math.min(1,b.u*1.5))*-.24*Math.min(1,(Math.hypot(b.x0,b.z0)+Math.abs(b.a0)*.2)*9):0,G=pt((b.y-n.y)/A,b.plan?-.85:-.55,b.plan?.75:.45),J=we*.045*Math.min(1,(Math.hypot(b.x0,b.z0)+Math.abs(b.a0)*.2)*9),ve=b.plan?Math.max(b.c,ut(.5,1,b.u)):b.c;qu[D]=X,xo[D]=b.t*(.3+.7*ve)*g,pe[0]=Oe[N],pe[1]=Oe[N+1],pe[2]=Oe[N+2],ht(u,0,pe,pe);let fe=Math.max(b.c,b.own||b.plan?1:0),Ee=(pe[1]-Oe[N+1])*(1-fe)+ia[D],Ue=G+J+(b.plan?-ia[D]:b.down?-Ee*b.c:.03*Math.log(1+Math.exp(-Ee/.03*3))/3-b.held*b.c);b.dip=b.down?Math.max(0,Ee)*b.c:0,gn[N]=pe[0]+(Oe[N]-pe[0])*fe+b.x*g,gn[N+1]=pe[1]+(Oe[N+1]-pe[1])*fe+(Ue+(ve>0&&Math.abs(b.t)>.004?this.leans(D,xo[D],b.t)*ve:this.moved=0))*g,gn[N+2]=pe[2]+(Oe[N+2]-pe[2])*fe+(b.z+this.moved*ve)*g,Xl[D]=0,d>0&&(gn[N+1]+=this.skim(D,s&&i!==null&&!b.down&&!b.plan,E,n,d)*g);let _e=b.down?1:ut(.72,1,b.u),Ne=(this.thigh[D]||=Math.hypot(y[te.b*3]-y[ne],y[te.b*3+1]-y[ne+1],y[te.b*3+2]-y[ne+2])+Math.hypot(y[te.c*3]-y[te.b*3],y[te.c*3+1]-y[te.b*3+1],y[te.c*3+2]-y[te.b*3+2]))*.9975,L=gn[N]-m[ne],ce=gn[N+2]-m[ne+2],xe=L*L+ce*ce,ee=m[ne+1]-gn[N+1]-Math.sqrt(Math.max(.04,Ne*Ne-xe));if(b.roll+=((b.down&&ee>0?Math.min(.55,ee/.12)*ut(.02,.18,-ce):0)-b.roll)*(1-Math.exp(-(b.down?18:40)*d)),b.roll>.004&&(Xl[D]=b.roll,ee-=.125*Math.sin(b.roll)),b.lack=b.down?ee:0,b.fold=-.2*Ne,b.plan){let se=!b.own&&a.rest<0,he=b.own?(1-b.u)*b.dur:b.left/S,le=b.deep+((n.y+R*he-b.y1)/A-b.deep)*ut(.3,.8,b.u),Se=b.rx-m[ne],P=b.rz-(se?a.hip[D*2+1]:m[ne+2]);s&&(F=Math.max(F,pt((se?a.hip[D*2]-B:m[ne+1])+le-y[te.c*3+1]-.11*Math.sin(b.ep)-Math.sqrt(Math.max(.04,Ne*Ne-Se*Se-P*P)),0,.22)*ut(0,.8,b.u)))}else s&&(F=Math.max(F,Math.min(b.hold>0?.22:.16,Math.max(0,ee))*_e))}if(d>0&&this.follow(w,g,d),d>0){let D=this.drop;if(_[0].plan||_[1].plan||_[0].hold>0||_[1].hold>0){let b=F>D?26:10,N=D-F,te=(this.fall+b*N)*d,ne=Math.exp(-b*d);this.drop=Math.max(0,F+(N+te)*ne),this.fall=(this.fall-b*te)*ne}else this.drop+=(F-D)*(1-Math.exp(-(F>D?32:9)*d)),this.fall=(this.drop-D)/d}let K=this.drop*g;if(K>5e-4){e.root[1]-=K;for(let D=1;D<m.length;D+=3)m[D]-=K}for(let D=0;D<2;D++){let b=_[D],N=D*3,te=t.leg[na[D]],ne=te.c*3,we=te.c*4,X=te.last*4;if(K<5e-4&&Math.abs(gn[N]-m[ne])+Math.abs(gn[N+1]-m[ne+1])+Math.abs(gn[N+2]-m[ne+2])<.002&&Math.abs(b.a)<.005&&Math.abs(b.t)<.004&&Xl[D]===0&&qu[D]===0)continue;let G=Math.max(b.c,b.own||b.plan?1:0)*g,J=xo[D]/2,ve=b.a*g/2;for(let L=0;L<4;L++)Xt[L]=p[we+L];G>.01&&(gt[0]=Rn[0]*G,gt[1]=Rn[1]*G,gt[2]=Rn[2]*G,gt[3]=Math.sqrt(1-gt[0]**2-gt[1]**2-gt[2]**2),Bt(gt,0,Xt,0,Xt,0)),gt[0]=0,gt[1]=Math.sin(ve),gt[2]=0,gt[3]=Math.cos(ve),Bt(gt,0,Xt,0,Xt,0),gt[0]=Math.sin(J),gt[1]=0,gt[2]=0,gt[3]=Math.cos(J),Bt(gt,0,Xt,0,Xt,0);let fe=Xl[D]*g,Ee=qu[D]*g,Ue=gn[N],_e=gn[N+1],Ne=gn[N+2];if(fe>.002||Ee){let L=fe-Ee,ce=sr[D]+b.a,xe=Math.cos(ce),ee=-Math.sin(ce),se=Math.sin(L/2),he=Math.cos(L/2);fe>.002&&Bt(Xt,0,e.q,X,v0,0),gt[0]=xe*se,gt[1]=0,gt[2]=ee*se,gt[3]=he,Bt(gt,0,Xt,0,Xt,0),fe>.002&&(pe[0]=Ue-(b.bx*g+(1-g)*Et[N]),pe[1]=_e-.012-(b.y-n.y)/A,pe[2]=Ne-(b.bz*g+(1-g)*Et[N+2]),ht(gt,0,pe,pe),Ue=b.bx*g+(1-g)*Et[N]+pe[0],_e=.012+(b.y-n.y)/A+pe[1],Ne=b.bz*g+(1-g)*Et[N+2]+pe[2])}t.step(e,na[D],Ue,_e,Ne),t.orient(e,te.c,Xt),t.sk.solve(e,te.c,te.last),fe>.002&&(t.orient(e,te.last,v0),t.sk.solve(e,te.last,te.last))}}press(e,t,n,i){let s=this.feet[e],a=this.sole,o=e*3,[l,c]=sa[n.g],h=n.sk.J,u=n.leg[na[e]],d=u.c*3,f=u.last*3,x=(c+l)/2,g=ut(-.012,.012,en[o+1]-Et[o+1]),m=Math.sin(s.d),p=Math.cos(s.d),y=c-x,v=y+.05,M=y-.03-Math.hypot(h[f]-h[d],h[f+2]-h[d+2]),A=(s.hx+m*v)*(1-g)+(s.bx+m*M)*g,_=(s.hz+p*v)*(1-g)+(s.bz+p*M)*g,E=Math.cos(t.yaw)*t.scale,R=Math.sin(t.yaw)*t.scale;s.pressed=!s.pressed,this.tell&&(a.x=t.x+E*A+R*_,a.y=s.y1,a.z=t.z-R*A+E*_,a.yaw=t.yaw+s.d,a.slope=s.t1,a.half=x*t.scale,a.speed=i,a.left=e===0,a.hard=this.fell<.12,this.tell(a,s.pressed))}going=!1;thigh=[0,0];slope=0;moved=0;last=NaN;sx=0;sz=1;lands(e,t,n,i,s,a,o){let l=t.land,c=s*n,h=Math.cos(c),u=Math.sin(c),d=i*c*.5,f=t.rate>=0?0:t.down*t.stride,x=this.sx,g=this.sz;it[4]=d,it[5]=i,it[6]=u*g+h*x,it[7]=h*g-u*x;for(let m=0;m<4;m+=2){let p=l[e*4+m]+a,y=l[e*4+m+1]+o-f;it[m]=d+p*h+y*u,it[m+1]=i-p*u+y*h}if(x!==0)for(let m=0;m<6;m+=2){let p=it[m],y=it[m+1];it[m]=p*g+y*x,it[m+1]=y*g-p*x}}round(e,t,n){let i=this.feet[e],s=this.feet[1-e],a=e*3,o=3-a,l=e?-1:1,c=this.sx,h=this.sz,u=Math.abs((t-s.ax)*c+(n-s.az)*h);if(u>ju)return 0;let d=pt(l*((Oe[a]-Oe[o])*h-(Oe[a+2]-Oe[o+2])*c),i.plan?.03+.06*(1-ut(.1,.25,i.y-s.y)):.03,.12)-l*((t-s.ax)*h-(n-s.az)*c);return d>0?d*d/(d+.008)*(1-ut(S0,ju,u))*(.5+.5*s.c)*(1-i.c):0}over(e,t){return Math.max(0,ia[e])*t*(1-this.feet[e].c)}leans(e,t,n){let i=e*3,s=Math.sin(t),a=Math.cos(t),o=Math.tan(n),l=ut(-.012,.012,en[i+1]-Et[i+1]),c=l*ut(-.003,.006,Et[i+1]-Zn[i+1]),h=Et[i+2]-Oe[i+2]-M0,u=-1e9,d=-1e9,f=0;for(let x=0;x<3;x++){let g=Xu[x],m=g[i+1]-Oe[i+1],p=g[i+2]-Oe[i+2];f+=(x===0?1-l:x===1?l-c:c)*(p-m*s-p*a)}for(let x of Xu){let g=x[i+1]-Oe[i+1],m=x[i+2]-Oe[i+2];u=Math.max(u,-o*(g*s+m*a+f-h)-g*a+m*s),d=Math.max(d,-g)}return this.moved=f,u-d}skim(e,t,n,i,s){let a=this.feet[e],o=e*3,l=i.scale,c=0;if(t){let h=Math.sin(xo[e]),u=Math.cos(xo[e]),d=Math.cos(a.a),f=Math.sin(a.a),x=Math.max(a.y0,a.ye)+.02;for(let g of Xu){let m=g[o]-Oe[o],p=g[o+1]-Oe[o+1],y=g[o+2]-Oe[o+2],v=p*h+y*u,M=n(gn[o]+m*d+v*f,gn[o+2]-m*f+v*d);M<x&&(c=Math.max(c,(M-i.y)/l-gn[o+1]-(p*u-y*h)-.012))}}return a.skim=c>a.skim?Math.min(c,a.skim+2.5*s):Math.max(c,a.skim-.8*s),a.skim}lift(e){e.held=e.dip,e.halts=!1,e.way=e.p=0,e.x0=e.x,e.z0=e.z,e.a0=e.a,e.y0=e.y,e.t0=e.t,e.u=0,e.looks=e.sees=0,e.air=e.sink=0,e.plan=e.led=!1}land(e){e.plan&&(e.c=1),e.down=!0,e.own=e.plan=!1,e.u=1,e.still=0,e.looks=e.sees=0}rest(e,t,n,i,s,a,o,l){let c=a(t,n),h=a(i,s,this.base,$t),u=Math.max(.08,Math.hypot(i-t,s-n))*l,d=this.base-.55,f=this.base+.45,x=pt(1-M0*l/u,-.3,.6);this.slope=0;let g=Math.abs(c-h),m=g>.07+u*.35,p,y=0,v=Math.min(Math.abs(c-e.y1),Math.abs(h-e.y1));if(g>.035||e.led)for(let _=m?1:2;_<4;_+=m?1:2){let E=a(t+(i-t)*_*.25,n+(s-n)*_*.25);y=Math.max(y,Math.abs(E-c-(h-c)*_*.25)),v=Math.min(v,Math.abs(E-e.y1))}g>u||y>Math.max(.011,(m?.12:.3)*g)?p=e.led&&v<.03?e.y1:Math.max(c,h)>f?Math.min(c,h):Math.max(c,h):(this.slope=pt(Math.atan2(c-h,u),-.62,.62),p=c+(h-c)*x),e.sink=$t.y===h?Math.max(0,$t.ramp-p):0;let M=this.slope?h-c:0,A=0;for(let _ of L_){let E=(_===0?c:_===1?h:a(t+(i-t)*_,n+(s-n)*_))-p-M*(_-x);E>A&&(E<.07||_>0&&_<1&&E<.3)&&(A=E)}return pt(A>.008?p+A-.004:p,d,f)}foresee(e,t,n,i,s,a,o,l){let c=e.looks++===0,h=Math.hypot(t,n)*l,u=Math.min(6,Math.ceil(h/.28));for(let d=1;d<=u;d++)this.base=pt(a(t*d/u,n*d/u),o.y-.2-.8*h*d/u,o.y+.2+.8*h*d/u);e.y1=this.rest(e,t,n,i,s,a,o,l),e.t1=this.slope,c&&(e.ye=e.y1),this.base=o.y}span=0;low=0;sway=[0,0];placed=!0;way=new ql;seek(e,t,n,i,s,a,o,l,c){let[h,u,d,f,x,g]=it,m=this.feet[e],p=this.feet[1-e],y=this.way,v=s.scale,[M,A]=sa[a];if(o===o&&this.end(e,t,o,i,s,a))return m.ahead=9,m.looks=1,m.dur=Math.max(.15,c),this.reach(m,i,s),this.course(e,m,i,s,a,0,.12,c),!0;let _=Math.hypot(d-h,f-u)||1,E=(d-h)/_,R=(f-u)/_,w=h+E*.05,S=u+R*.05,I=w-m.ax,F=S-m.az,O=Math.hypot(I,F),q=t.rate>=0?1:-1;O<.15?(I=0,F=q):(I/=O,F/=O);let Y=I*E+F*R,j=Math.abs(I*R-F*E)*_0,z=Math.min(-M*Y,A*Y)-j,B=Math.max(-M*Y,A*Y)+j;if(y.read(i,m.ax,m.az,I,F,z-.06,O+B+.08,m.y,v).steps===0&&!(this.fit(w,S,Math.atan2(E,R),i,s,a)&&Math.hypot(St[0],St[1])>.015))return!1;let K=p.ax,D=p.az,b=p.y;p.down||(b=p.y1,p.plan?(K=p.ex,D=p.ez):(K=t.land[(1-e)*4],D=q*n*go(t,t.since(1-e))/Math.max(.6,Math.abs(t.rate))+t.land[(1-e)*4+1]+.05));let N=(K-m.ax)*I+(D-m.az)*F;y.read(i,m.ax,m.az,I,F,z-.06,O+B+.42,m.y,v);let te=t.running,ne=t.rest>=0,we=go(t,t.since(e))/(te?2:1.7),X=(q*n*we*this.sx-m.ax)*I+(q*n*we*this.sz-m.az)*F+(te?.12:.06),G=N+Math.max(.27,n/(te?3.1:2.6)),J=ne||l||y.steps<2?O:pt(X,G,G+.35),ve=Math.max(.3,J-N),fe=te?n>2.6?.56:.42:.27+pt(1.5*(X-G),0,.15),Ee=1e9,Ue=O;for(let ee=Math.max(-.1,N-.12);ee<=O+.36;ee+=.02){let se=y.at(ee+.11*Y),he=Math.abs(se-b)/v,le=Math.abs(se-m.y)/v,Se=y.cut(ee+z-.012,ee+B+.02),P=Se?y.top(ee+z-.012,ee+B+.02)-se:0,T=0;if(Se)for(let re of jl)y.at(ee+(re*(M+A)-M)*Y)<se-.035&&T++;let V=T/jl.length,ie=2.2*((ee-J)/ve)**2+(P>.03?4+8*P:0)+Math.max(0,V-.16)*2.6+Math.max(0,he-fe)*14+Math.max(0,le-2*fe)*8;ie<Ee&&(Ee=ie,Ue=ee)}m.ex=m.ax+I*Ue,m.ez=m.az+F*Ue,m.ed=Math.atan2(E,R),m.y1=m.ye=y.at(Ue+.11*Y),m.t1=m.sink=0;let _e=e?-1:1;if(m.gx=_e*it[7],m.gz=-_e*it[6],this.fit(m.ex,m.ez,m.ed,i,s,a)){m.ex+=St[0],m.ez+=St[1],m.y1=m.ye=St[2],m.sink=St[3];let ee=Math.cos(s.yaw),se=Math.sin(s.yaw),he=$t.uz*ee+$t.ux*se,le=$t.uz*se-$t.ux*ee,Se=he*m.gx+le*m.gz;Math.abs(Se)>.35&&(m.gx=Se<0?-he:he,m.gz=Se<0?-le:le)}this.lay(m,i,s);for(let ee=0,se=1;ee<3&&(se=this.lacks(e,K,D))>.01&&!this.slide(m,Math.min(se,.35),i,s);ee++)m.gx*=.6,m.gz*=.6;let Ne=Math.abs((m.ex-K)*I+(m.ez-D)*F),{sx:L,sz:ce}=this;if(m.ahead=ne?9:Math.min(Math.max(0,q*((w-x)*L+(S-g)*ce)),.9*t.down*Math.max(.15,Ne)-(te?.1:.07)),!ne){let ee=(m.ex-m.nx)*L+(m.ez-m.nz)*ce-q*m.ahead;m.nx+=L*ee,m.nz+=ce*ee}m.looks=1,m.dur=Math.max(.15,c),this.reach(m,i,s);let xe=Math.hypot(it[4],it[5]);return this.course(e,m,i,s,a,te?.14:0,te?.2:.3,c,xe>.4?ir(Math.atan2(it[6],it[7])-Math.atan2(L,ce))/xe:0),!0}lacks(e,t,n){let i=this.feet[e],s=e?-1:1,a=it[6],o=it[7],l=Math.hypot(it[2]-it[0],it[3]-it[1])||1,c=i.ex-it[0]-.05*(it[2]-it[0])/l,h=i.ez-it[1]-.05*(it[3]-it[1])/l,u=Math.abs((i.ex-t)*a+(i.ez-n)*o),d=s*(i.gx*o-i.gz*a);return d<.2?0:Math.max(-.02-s*(c*o-h*a),(.07-s*((i.ex-t)*o-(i.ez-n)*a))*(1-ut(S0,ju,u)))/d}slide(e,t,n,i){let{ex:s,ez:a,y1:o,ye:l,t1:c}=e;return e.ex+=e.gx*t,e.ez+=e.gz*t,this.lay(e,n,i),Math.abs(e.y1-o)<.02+.25*t?!0:(e.ex=s,e.ez=a,e.y1=o,e.ye=l,e.t1=c,!1)}lay(e,t,n){let{base:i}=this,{sink:s,led:a}=e,o=Math.sin(e.ed),l=Math.cos(e.ed);this.base=e.y1,e.led=!0,e.y1=e.ye=this.rest(e,e.ex-.05*o,e.ez-.05*l,e.ex+.17*o,e.ez+.17*l,t,n,n.scale),e.t1=this.slope,e.sink=s,e.led=a,this.base=i}reach(e,t,n){let i=t(e.nx,e.nz,e.y1,$t),s=$t.y===i?$t.ramp:i;e.rx=e.ex-e.nx,e.rz=e.ez-e.nz,e.deep=(s-e.y1)/n.scale}end(e,t,n,i,s,a){let o=this.feet[e],l=t.land;for(let c=0;c<2;c++)Mn[c*3]=t.stand[c*2]+n*this.sx,Mn[c*3+1]=t.stand[c*2+1]+.05+n*this.sz,Mn[c*3+2]=Math.atan2(l[c*4+2]-l[c*4],l[c*4+3]-l[c*4+1]);return this.choose(e,i,s,a)?(o.ex=Mn[e*3]+St[0],o.ez=Mn[e*3+1]+St[1],o.ed=Mn[e*3+2],o.y1=o.ye=St[2],o.t1=0,o.sink=St[3],this.lay(o,i,s),!0):!1}there(e,t,n,i,s,a){let o=this.feet[e],{ex:l,ez:c,ed:h,y1:u,ye:d,t1:f,sink:x}=o,g=o.sink>0&&this.end(e,t,n,i,s,a)&&Math.hypot(o.ex-o.ax,o.ez-o.az)<.09;return o.ex=l,o.ez=c,o.ed=h,o.y1=u,o.ye=d,o.t1=f,o.sink=x,g}nudge(e,t,n,i,s){let a=this.feet[e],o=e*3;this.settle(e,n,i,s,t),a.ex=Mn[o]+a.wx,a.ez=Mn[o+1]+a.wz,a.ed=Mn[o+2];let l=Math.hypot(a.ex-a.ax,a.ez-a.az);this.way.read(n,a.ax,a.az,l>.02?(a.ex-a.ax)/l:0,l>.02?(a.ez-a.az)/l:1,-.1,l+.24,a.y,i.scale),this.way.steps!==0&&((a.wx||a.wz||St[2])&&(a.y1=a.ye=St[2]),a.sink=St[3],this.lay(a,n,i),a.dur=Math.max(a.dur,.34),a.rx=a.ex,a.rz=a.ez,a.deep=(i.y-a.y1)/i.scale,this.course(e,a,n,i,s,0,0,a.dur))}course(e,t,n,i,s,a,o,l,c=0){let h=this.way,u=i.scale,d=t.plan||t.c<.5,f=d?Math.min(1,.4/(Math.hypot(t.vx,t.vz)*l+1e-6))*l:0;t.cx=t.vx*f,t.cz=t.vz*f,t.cy=d?pt(t.vy*l,-.3,.3):0,t.plan||(t.y+=this.over(e,u)),t.plan=t.led=!0,t.u=0,t.y0=t.y,t.sx=t.ax,t.sz=t.az,t.sd=t.d,t.sp=t.hold>.5?t.tilt:w0[e],t.up=t.y1>t.y0+.03?1:t.y1<t.y0-.03?-1:0,t.ep=t.up<0?o:a,t.hump=.035,t.draw=t.up?.06:0;let x=t.ex-t.sx,g=t.ez-t.sz,m=Math.hypot(x,g);t.bend=pt(c*m*m/8,-.45,.45),m<.02?(x=Math.sin(t.ed),g=Math.cos(t.ed)):(x/=m,g/=m);let p=x*Math.sin(t.ed)+g*Math.cos(t.ed),y=t.cx*x+t.cz*g;h.read(n,t.sx,t.sz,x,g,-.3,m+.3,t.y0,u,t.bend,m);let v=Math.max(0,this.clear(t,0,m,p,y,s,u)-t.y0),M=Math.max(0,this.clear(t,1,m,p,y,s,u)-t.y1),A=Math.max(t.y0,t.y1)+.35;for(let _=1;_<ra;_++){let E=_/ra,R=Math.min(A,this.clear(t,E,m,p,y,s,u)-v*(1-ut(0,.5,E))-M*ut(.5,1,E));t.up<0?t.rod[_]=R+.034*Math.min(1,4*E,4*(1-E)):t.hump=Math.max(t.hump,(R+.028*Math.min(1,6*E,6*(1-E))-t.y0-(t.y1-t.y0)*R0(E,t.up)-t.cy*Yu(E))/P0(E,t.up))}t.hump=Math.min(t.hump,.3),t.up<0&&k_(t.rod,t.y0,t.cy,t.y1,L0)}clear(e,t,n,i,s,a,o){let[l,c]=sa[a],h=.1,u=n*C0(t,e.up)-I0(t,e.up)*e.draw+s*Yu(t),d=F0(e,t),f=Math.sin(d),x=Math.cos(d),g=1e9,m=-1e9;for(let p of jl)g=Math.min(g,-h*x-(p*(l+c)-l)*f);for(let p of jl){let y=p*(l+c)-l,v=u+(y*x-h*f)*i;m=Math.max(m,(e.up<0&&p===1?Math.max(this.way.at(v-.04*i),this.way.at(v)):this.way.at(v))-(-h*x-y*f-g)*o)}return m}along(e,t,n,i,s){let a=e.u,o=C0(a,e.up),l=e.ex-e.sx,c=e.ez-e.sz,h=Math.hypot(l,c)||1,u=I0(a,e.up)*e.draw,d=Yu(a),f=4*e.bend*o*(1-o);if(e.x=e.sx+l*o-l/h*u-c/h*f+e.cx*d-t,e.z=e.sz+c*o-c/h*u+l/h*f+e.cz*d-n,!e.own){let{sx:g,sz:m}=this,p=e.z*g-e.x*m,y=(Math.abs(p)<.05?0:p-Math.sign(p)*.05)*ut(.05,.3,o)*(1-ut(.7,1,o));e.x+=y*m,e.z-=y*g}e.a=ir(e.sd+ir(e.ed-e.sd)*ut(.05,.9,a)-i);let x=e.y;e.y=e.up<0?O_(e.rod,a,e.cy,L0):e.y0+(e.y1-e.y0)*R0(a,e.up)+e.hump*P0(a,e.up)+e.cy*d,s>0&&(e.vy=(e.y-x)/s)}pitch(e,t,n,i){if(!(i<=0)){if(e.plan){e.hold=Math.min(1,e.hold+i/.09),e.tilt=F0(e,e.u);return}e.hold<=0||(e.down?(e.tilt*=Math.exp(-i/.045),e.hold=Math.min(e.hold,n?1-ut(.16,.5,t):Math.max(0,e.hold-i/.25))):e.hold=Math.max(0,e.hold-i/.12))}}level(e,t,n){let{D:i,J:s}=t.sk;for(let a=0;a<2;a++){let o=this.feet[a],l=t.leg[na[a]],c=l.c*3,h=l.last*3,u=l.c*4,d=s[h]-s[c],f=s[h+2]-s[c+2],x=Math.hypot(d,f)||1;if(pe[0]=0,pe[1]=0,pe[2]=1,ht(i,u,pe,pe),ht(Rn,0,pe,pe),w0[a]=Math.atan2(-pe[1],Math.hypot(pe[0],pe[2])),o.hold<.004)continue;let g=f/x,m=-d/x;pe[0]=g,pe[1]=0,pe[2]=m,ht(i,u,pe,pe),ht(Rn,0,pe,pe);let p=(Math.atan2(-pe[2],pe[0])-Math.atan2(-m,g))/2,y=o.tilt/2,v=Math.sin(y);gt[0]=g*v,gt[1]=0,gt[2]=m*v,gt[3]=Math.cos(y),Xt[0]=0,Xt[1]=Math.sin(p),Xt[2]=0,Xt[3]=Math.cos(p),Bt(Xt,0,gt,0,Xt,0),Bt(n,0,Xt,0,Xt,0),t.orient(e,l.c,Xt,o.hold),t.sk.solve(e,l.c,l.last)}}shift(e,t,n,i){e.root[0]+=n,e.root[2]+=i;for(let s=0;s<t.length;s+=3)t[s]+=n,t[s+2]+=i}follow(e,t,n){let[i,s]=this.feet,a=this.sway,o=1-Math.exp(-(e?9:5)*n),l=e||t<.5?0:.4;for(let c=0;c<2;c++)a[c]+=((c?i.wz+s.wz:i.wx+s.wx)*l-a[c])*o,Math.abs(a[c])<1e-4&&(a[c]=0)}measure(e,t,n,i,s){let a=0,o=!1,l=0,c=n.scale;for(let h=0;h<2;h++){let u=this.feet[h],d=go(e,e.since(h));u.plan&&i&&(o=!0,e.rest<0&&(a=d>.05&&!u.own?pt((t*(u.ex*this.sx+u.ez*this.sz)-u.ahead)/d,.3*e.stride,1.35*e.stride):this.span))}i&&!o&&this.feet[0].down&&this.feet[1].down&&(a=this.span),this.span=a;for(let h of this.feet)l+=h.sink/2;this.low+=(pt(l/c,0,.16)-this.low)*(1-Math.exp(-6*s)),this.low<1e-4&&(this.low=0)}settle(e,t,n,i,s=0){let a=this.feet[e],o=Math.cos(s),l=Math.sin(s);for(let c=0;c<2;c++){let h=Oe[c*3]-this.sway[0],u=Oe[c*3+2]-this.sway[1];Mn[c*3]=h*o+u*l,Mn[c*3+1]=u*o-h*l,Mn[c*3+2]=sr[c]+s}this.choose(e,t,n,i),a.wx=St[0],a.wz=St[1]}choose(e,t,n,i){let s=!1,a=1e9,o=0;for(let l=0;l<4;l++){let c=(l>>1)*3;this.fit(Mn[c],Mn[c+1],Mn[c+2],t,n,i,U_[l&1])&&(s=!0),rr.set(St,l*4)}if(!s)return St.fill(0),!1;for(let l=e*2;l<e*2+2;l++)for(let c=2-e*2;c<4-e*2;c++){let h=.6*Math.abs(rr[l*4+2]-rr[c*4+2]);for(let u of[l,c]){let d=this.feet[u>>1];h+=Math.hypot(rr[u*4],rr[u*4+1])-(d.down&&Math.abs(rr[u*4+2]-d.y)<.03?.05:0)}h<a-1e-4&&(a=h,o=l)}return St.set(rr.subarray(o*4,o*4+4)),!0}fit(e,t,n,i,s,a,o=.11){let l=Math.sin(n),c=Math.cos(n),h=s.scale,[u,d]=sa[a],f=e+l*o,x=t+c*o;St[0]=St[1]=St[3]=0;let g=St[2]=i(f,x,this.base,$t);if($t.y!==g)return!1;St[3]=Math.max(0,$t.ramp-g);let m=Math.cos(s.yaw),p=Math.sin(s.yaw),y=$t.ux*m-$t.uz*p,v=$t.ux*p+$t.uz*m,M=l*y+c*v,A=Math.abs(l*v-c*y),_=((u+d)/2*Math.abs(M)+_0*A)*h,E=M*((d-u)/2-o)*h,R=$t.below,S=$t.above;S<_+.3&&i(f+y*(S+.03)/h,x+v*(S+.03)/h,g)<g+.04&&(S=9);let I=_-R-.03,F=S-_-.02,O=I<=F?pt(E,I,F):F,q=pt(O-E,-.24,.24)/h;return St[0]=y*q,St[1]=v*q,R<5&&(St[3]*=pt((R+q*h)/Math.max(.05,R),0,3)),!0}},St=new Float32Array(4),rr=new Float32Array(16),Mn=new Float32Array(6),it=new Float32Array(8),U_=[.11,-.02],w0=new Float32Array(2),$t={ux:0,uz:0,below:0,above:0,y:NaN,ramp:0},go=(r,e)=>r.rate>=0?1-e:e<r.down?e+1-r.down:e-r.down,A0=r=>ut(.06,.97,r),T0=r=>ut(0,.66,r),E0=r=>Math.sin(Math.PI*r*(1.5-.5*r)),C0=(r,e)=>e>0?A0(r):e<0?1-A0(1-r):ut(.02,.96,r),R0=(r,e)=>e>0?T0(r):e<0?1-T0(1-r):ut(.2,.8,r),P0=(r,e)=>e>0?E0(r):e<0?E0(1-r):Math.sin(Math.PI*r),Yu=r=>r*(1-r)*(1-r),I0=(r,e)=>e>0?Math.sin(Math.PI*Math.min(1,r/.5)):e<0?-Math.sin(Math.PI*Math.min(1,(1-r)/.5)):0,Ku=new Float64Array(ra+1),L0=-.12;function k_(r,e,t,n,i){let s=ra;Ku.set(r),r[0]=e,r[s]=n;for(let a=1;a<s;a++){let o=a/s,l=1-o;r[a]=Math.max(Ku[a],e*(1+2*o)*l*l+n*o*o*(3-2*o)+t*o*l*l-i*o*o*l)}for(let a=0;a<80;a++){let o=0;for(let l=1;l<s;l++){let c=a&1?s-l:l,h=c>1?r[c-2]:r[1]-2*t/s,u=c<s-1?r[c+2]:r[s-1]+2*i/s,d=Math.max(Ku[c],r[c]+1.5*((4*(r[c-1]+r[c+1])-h-u)/6-r[c]));o=Math.max(o,Math.abs(d-r[c])),r[c]=d}if(o<1e-4)return}}function O_(r,e,t,n){let i=ra,s=Math.min(i-1e-6,e*i),a=Math.floor(s),o=s-a,l=a>0?r[a-1]:r[1]-2*t/i,c=r[a],h=r[a+1],u=a+2<=i?r[a+2]:r[i-1]+2*n/i;return c+.5*o*(h-l+o*(2*l-5*c+4*h-u+o*(3*(c-h)+u-l)))}var F0=(r,e)=>r.up>=0?r.sp*(1-ut(0,.5,e))-.07*Math.sin(Math.PI*pt((e-.35)/.65,0,1))+r.ep*ut(.6,1,e):r.sp+(r.ep-r.sp)*ut(0,.6,e);var ps=(r,e,t)=>r<e?e:r>t?t:r,oa=(r,e,t)=>{let n=ps((t-r)/(e-r),0,1);return n*n*(3-2*n)},B_=["stroll","walk","brisk","quick"],N0=["trot","jog","run","sprint"],z_=2.35,D0=2.1,aa=.26,Ju=class r{x=new Float32Array(117);v=new Float32Array(117);t=9;static between(e,t,n){for(let i=0,s=0,a=0;i<38;i++,s+=4,a+=3){let o=e.q[s],l=e.q[s+1],c=e.q[s+2],h=e.q[s+3],u=-t.q[s],d=-t.q[s+1],f=-t.q[s+2],x=t.q[s+3],g=h*x-o*u-l*d-c*f,m=2/(Math.abs(g)<.2?g<0?-.2:.2:g);n[a]=(h*u+o*x+l*f-c*d)*m,n[a+1]=(h*d-o*f+l*x+c*u)*m,n[a+2]=(h*f+o*d-l*u+c*x)*m}for(let i=0;i<3;i++)n[114+i]=e.root[i]-t.root[i]}begin(e,t,n,i,s){r.between(t,i,this.x),r.between(e,n,this.v);for(let a=0;a<this.x.length;a++)this.v[a]=ps((this.x[a]-this.v[a])/s,-12,12);this.t=0}end(){this.t=9}apply(e,t){if(this.t>.5)return;this.t+=t;let n=17,i=Math.exp(-n*this.t),s=(1+n*this.t)*i,a=this.t*i,{x:o,v:l}=this;for(let c=0,h=0;c<38;c++,h+=3){let u=(o[h]*s+l[h]*a)/2,d=(o[h+1]*s+l[h+1]*a)/2,f=(o[h+2]*s+l[h+2]*a)/2,x=u*u+d*d+f*f;if(x<1e-7)continue;let g=1/Math.sqrt(1+x);Hu(e.q,c*4,u*g,d*g,f*g,g)}for(let c=0,h=114;c<3;c++)e.root[c]+=o[h+c]*s+l[h+c]*a}};function U0(r,e,t,n,i){let s=n?.01:e==="m"?.031:.024,a=n?0:1,o=Math.cos(t*2*Math.PI);for(let[l,c,h]of[["L ",1,t],["R ",-1,t-.5]]){let u=h-Math.round(h),d=a*(u<0?oa(-.2,-.02,u):1-oa(0,.32,u)),f=a*(u<0?oa(-.17,-.03,u):1-oa(0,.13,u)),x=c*s;Xe(i,r.bone(l+"Thigh"),-.065*d,0,x),Xe(i,r.bone(l+"Calf"),-.09*f,0),Xe(i,r.bone(l+"Foot"),.065*d,0,-x),Xe(i,r.bone(l+"UpperArm"),.12*a*c*o,0)}return Xe(i,r.bone("Neck"),(e==="m"?-.03:-.07)*a,0),i.root[1]-=.012*a*(.5+.5*Math.cos(t*4*Math.PI)),i}function V_(r,e,t,n,i,s,a){let o=new Float32Array(3),l=new Float32Array(3),c=t.J;for(let h=0;h<2;h++){U0(e,r,h/2,N0.includes(n.name),Tt(e,n,h/2,i)),t.solve(i);let u=e.bone((h?"R ":"L ")+"Thigh")*3;a[h*2]=t.P[u+1],a[h*2+1]=t.P[u+2];let d=h?"R ":"L ",f=e.bone(d+"Foot"),x=e.bone(d+"Toe");for(let[g,m,p]of[[f,-.05,0],[x,.03,2]])o[0]=0,o[1]=-c[g*3+1],o[2]=m,ht(t.D,g*4,o,l),s[h*4+p]=t.P[g*3]+l[0],s[h*4+p+1]=t.P[g*3+2]+l[2]}}var Jl=class{constructor(e,t,n=!1){this.anim=e;this.g=t;let i=new fs(e,t),s=new zt,a=new Float32Array(3),o=new Float32Array(3),l=i.J,c=h=>{let u=e.clip(t,h),d=new Float32Array(8),f=new Float32Array(4);return V_(t,e,i,u,s,d,f),{clip:u,speed:u.speed,stride:u.speed*u.duration,land:d,hip:f}};this.walks=B_.map(c);for(let h of this.walks)h.stride*=1.1;if(this.runs=N0.map(c),n){let[h,u,d,f]=this.runs;this.runs=[h,u,{...d,speed:f.speed}]}Tt(e,e.clip(t,"idle"),0,s),i.solve(s);for(let h=0;h<2;h++){let u=e.bone(h?"R Foot":"L Foot");a[0]=0,a[1]=-l[u*3+1],a[2]=-.05,ht(i.D,u*4,a,o),this.stand[h*2]=i.P[u*3]+o[0],this.stand[h*2+1]=i.P[u*3+2]+o[2]}}phase=aa;rate=0;w=0;stride=1;down=.6;rest=-1;on=!1;running=!1;land=new Float32Array(8);hip=new Float32Array(4);stand=new Float32Array(4);pull=1;planted=1;walks;runs;carry=new Ju;k=0;m=0;tmp=new zt;last=new zt;before=new zt;c0=new zt;c1=new zt;h=0;seen=0;fresh=!1;ease=1;join(e,t,n){this.phase=e-Math.floor(e),this.running=t,this.on=n,this.w=n?1:0,this.rate=0,this.rest=this.due=-1,this.ease=1,this.fresh=!1,this.seen=0,this.carry.end()}pick(e){let t=this.running?this.runs:this.walks,n=t.length-1,i=0;for(;i<n-1&&e>t[i+1].speed;)i++;let s=t[i],a=t[i+1],o=ps((e-s.speed)/(a.speed-s.speed),0,1),l=e<s.speed?s.speed:e>a.speed?a.speed:e;this.k=i,this.m=o,this.stride=(s.stride+(a.stride-s.stride)*o)*(e<l?Math.pow(Math.max(e,.03)/l,this.running?.7:.55):Math.pow(e/l,.4)),this.down=(s.clip.down??.6)*(1-o)+(a.clip.down??.6)*o;for(let c=0;c<8;c++)this.land[c]=s.land[c]+(a.land[c]-s.land[c])*o;for(let c=0;c<4;c++)this.hip[c]=s.hip[c]+(a.hip[c]-s.hip[c])*o}show(e,t){return U0(this.anim,this.g,e,this.running,this.shown(e,t))}shown(e,t){let n=this.running?this.runs:this.walks,i=n[this.k],s=n[this.k+1],a=this.m;return e-=Math.floor(e),a>.985?Tt(this.anim,s.clip,e,t):(Tt(this.anim,i.clip,e,t),a<.015?t:un(t,Tt(this.anim,s.clip,e,this.tmp),a))}advance(e,t,n,i,s,a,o,l=0,c=0,h=1){let u=t,d=u>.12&&n>.05;if(e<=0)return 0;if(d&&!this.on&&(this.on=!0,this.running=!1,this.fresh=!1,this.w<.25&&(this.phase=o?aa+.5:aa)),!this.on)return this.w===0&&(this.seen=0),this.w=Math.max(0,this.w-e/.16),this.rate=0,this.rest=-1,0;n>.05&&(this.ease=h);let f=n>.05?Math.min(u/h,Math.max(u,n/h)):u/this.ease,x=f>(this.running?D0:z_);x!==this.running&&(this.running=x,this.fresh=!0),this.pick(u);let g=c>0?c:this.stride*s,m;if(n>.05)this.rest=-1,m=u>.05?Math.min((c>0&&!x?1.7:2)*e,u*e/g+l*e*(1-oa(.7,1.6,u))/2.8):0,u<.05&&(this.on=!1);else{if(this.rest<0){let _=2*i/Math.max(u,.4)+.16,E=ps(u/g,1,1.75),R=((aa-this.phase)%.5+.5)%.5;for(;R<.15||Math.abs(R+.5-_*E)<Math.abs(R-_*E);)R+=.5;this.rest=R,this.pull=Math.min(R/_,1.9),this.planted=c>0?Math.min(.53,this.down):this.down}this.down=Math.min(this.down,this.planted),m=Math.min(this.rest,this.pull*e),this.rest-=m,this.rest<=1e-4&&(this.on=!1,this.rest=-1)}Number.isFinite(m)||(m=0),Number.isFinite(this.phase)||(this.phase=aa),a&&(m=-m);let p=this.phase,y=p+m,v=this.down,M=a?(Math.floor(p-v)>Math.floor(y-v)?1:0)|(Math.floor(p+.5-v)>Math.floor(y+.5-v)?2:0):(Math.floor(y)>Math.floor(p)?1:0)|(Math.floor(y+.5)>Math.floor(p+.5)?2:0);y-=Math.floor(y),this.phase=y,this.rate=m/e;let A=this.on?this.rest>=0?oa(0,.2,this.rest):ps(u<.8?Math.pow(u/.8,.55):1,0,1):0;return this.w+=ps(A-this.w,-e/.12,e/.24),M}pose(e,t){let n=this.rate*t;return this.show(this.phase,e),this.fresh&&this.seen>1&&this.carry.begin(this.before,this.last,this.show(this.phase-n*(1+this.h/t),this.c0),this.show(this.phase-n,this.c1),this.h),this.fresh=!1,this.carry.apply(e,t),t>0&&(this.before.copy(this.last),this.last.copy(e),this.h=t,this.seen++),e}due=-1;leap(){this.on||(this.phase=aa),this.due=Math.ceil((this.phase+.1)*2)/2,this.running||(this.running=!0,this.fresh=!0),this.on=!0,this.rest=-1}fly(e,t,n){if(this.due<0||e<=0)return;this.pick(ps(t,3.4,5.4));let i=.16,s=1.35,a=this.due-i*(1-Math.exp(-s*n/i))-.2*Math.min(n,.6),o=a-this.phase,l=o>0?Math.min(o*(1-Math.exp(-16*e)),2.6*e):Math.max(o*(1-Math.exp(-8*e)),-.5*e);this.phase+=l,this.rate=l/e,this.w=Math.min(1,this.w+e/.12)}touch(e,t){if(this.due<0)return;let n=this.front*4+1,i=this.land[n]*t+.04*(1-t);this.phase=this.due-Math.floor(this.due),this.due=-1,this.fresh=!0,this.running=e>D0,this.pick(e),this.phase+=ps((this.land[n]-i)/Math.max(.6,this.stride),0,.5*this.down),this.phase-=Math.floor(this.phase)}get front(){return this.due<0?0:Math.round(this.due*2)&1}since(e){let t=this.phase+e*.5;return t-Math.floor(t)}};var la=(r,e,t)=>r<e?e:r>t?t:r,ar=(r,e,t)=>{let n=la((t-r)/(e-r),0,1);return n*n*(3-2*n)},kn=["left","right"],On=0,bo=1,Zu=2,Zl=3,or=11,ca=23,G_=.1,H_=.062,W_=3.45,yo=.5,eh=class{stage="rest";run=0;x=new Float32Array(ca);v=new Float32Array(ca);was=new Float32Array(ca);now=new Float32Array(ca);t=0;arms=0;legs=0;deep=8;vy=0;push={x:0,v:0,on:!1};jumped=!1;heel=0;lift=0;liftV=0;stop(){this.stage="rest",this.arms=this.legs=this.lift=this.liftV=0,this.x.fill(0),this.v.fill(0)}advance(e,t,n,i,s){if(e<=0)return null;let{x:a,v:o}=this,l=null;if(this.stage==="rest"&&!t&&n.load<=0)return null;if(this.t+=e,!t&&n.load>0&&this.stage!=="load")this.begin(i,s),this.stage="load",this.t=0,this.push.on=!1;else if(t&&this.stage!=="air"){this.jumped=n.vy>1,this.stage!=="load"&&this.begin(i,s),this.read(s,this.now);for(let u=or;u<ca;u++)o[u]=this.stage==="load"?la((this.now[u]-this.was[u])/e,-11,11):0,a[u]=this.now[u];o[On]=0,this.stage="air",this.t=0,this.legs=1-this.run,l="leap"}else if(!t&&this.stage==="air"){let u=Math.max(0,-this.vy)*(1-.62*this.run);this.deep=Math.max(8.2,u/1.05),o[On]=-u,this.stage="land",this.t=0,l="land"}else this.stage==="load"&&n.load<=0&&(this.stage="land",this.t=0,this.deep=10);t&&(this.vy=n.vy);let c=this.t,h=1-this.run;this.stage==="load"?this.load(e,n,h,s):this.stage==="air"?this.fly(e,n,c):this.land(e,c,i);{let u=t&&n.under>0?Math.min(.36,n.under+.03):0,d=u>this.lift?24:13,f=Math.exp(-d*e),x=this.lift-u,g=(this.liftV+d*x)*e;this.liftV=(this.liftV-d*g)*f,this.lift=u+(x+g)*f}return this.stage==="land"&&this.arms<=0&&this.legs<=0&&Math.abs(a[On])<.002&&Math.abs(o[On])<.02&&Math.abs(a[bo])<.004&&this.lift<.003&&this.stop(),l}begin(e,t){if(this.run=ar(.9,2.4,e),this.arms<=0){this.read(t,this.now);for(let n=Zl;n<ca;n++)this.x[n]=this.now[n],this.v[n]=0}}to(e,t,n,i){let{x:s,v:a}=this,o=s[e]-t,l=Math.exp(-n*i),c=(a[e]+n*o)*i;a[e]=(a[e]-n*c)*l,s[e]=t+(o+c)*l}arm(e,t,n,i,s,a,o){let l=Zl+e*4;this.to(l,t,a,o),this.to(l+1,n,a,o),this.to(l+2,i,a,o),this.to(l+3,s,a,o)}leg(e,t,n,i,s,a){let o=or+e*6;this.to(o,t,s,a),this.to(o+1,.05,s,a),this.to(o+2,n,s,a),this.to(o+3,.02,s,a),this.to(o+4,i,s,a),this.to(o+5,.13,s,a)}load(e,t,n,i){let{x:s,v:a,push:o}=this,l=Math.max(t.loads,.001),c=la(1-t.load/l,0,1),h=c>=yo;if(this.was.set(this.now),this.read(i,this.now),this.heel=0,!h)this.to(On,-G_*n,5.4/(l*yo),e);else{o.on||(o.on=!0,o.x=s[On],o.v=a[On]);let u=(c-yo)/(1-yo),d=l*(1-yo),f=u*u,x=f*u,g=W_*n,m=H_*n;this.heel=.62*n*ar(.2,1,u),s[On]=o.x*(2*x-3*f+1)+d*o.v*(x-2*f+u)+m*(3*f-2*x)+d*g*(x-f),a[On]=g*u}this.to(bo,(h?.04:.36)*n,26,e);for(let u=0;u<2;u++)h?this.arm(u,.7,.3,1.5,.1,22,e):this.arm(u,-.7,.22,.5,.1,26,e);this.arms=Math.min(n,this.arms+e/.05)}fly(e,t,n){let i=1-this.run,s=ar(.11,.33,t.left),a=ar(.8,1.25,n+t.left)*ar(.1,.3,t.left),o=this.jumped&&n<.13,l=(c,h)=>c+(h-c)*a;this.to(On,0,13,e),this.to(bo,(o?.02:.15-.07*s)*i+.12*a,11,e),this.to(Zu,this.run*ar(.03,.14,n)*ar(.1,.3,t.left),17,e);for(let c=0;c<2;c++){let h=c?.9:1;if(o){this.arm(c,.78*h,.42,1.55,.14,15,e),this.leg(c,.12,.4,.55,15,e);continue}this.arm(c,l((this.jumped?.12+.16*s:.3)*h,.35),l(.4+.16*s*h,1.05*h),l(.78+.3*s*h,.5),l(.22+.14*s,.95),11,e),this.leg(c,.15+(c?.24:.42)*s,.26+(c?.72:.95)*s,.1+.25*s,s<.6?21:14,e)}this.arms=Math.min(i,this.arms+e/.05),this.legs=i}land(e,t,n){let{x:i}=this;this.to(On,0,this.deep,e);let s=Math.max(0,-i[On]),a=t<.14;this.to(bo,Math.min(.66,2.3*s),16,e),this.to(Zu,0,17,e);for(let o=0;o<2;o++)this.arm(o,a?-.12:.02+1.1*s,a?.34:.13+.9*s,a?.6:.32+.8*s,.08,a?11:8,e),this.leg(o,.02,.06,0,16,e);t>(n>.6?.06:.3)&&(this.arms=Math.max(0,this.arms-e/.38)),this.legs=Math.max(0,this.legs-e/.17)}read(e,t){let{P:n,D:i}=e.sk;for(let s=0;s<2;s++){let a=s?-1:1;for(let[g,m]of[[e.arm[kn[s]],Zl+s*4],[e.leg[kn[s]],or+s*6]]){let p=g.a*3,y=g.b*3,v=g.c*3,M=n[y]-n[p],A=n[y+1]-n[p+1],_=n[y+2]-n[p+2],E=Math.atan2(_,-A);t[m]=E,t[m+1]=Math.asin(la(a*M/Math.hypot(M,A,_),-1,1)),M=n[v]-n[y],A=n[v+1]-n[y+1],_=n[v+2]-n[y+2];let R=Math.atan2(_,-A);t[m+2]=m<or?O0(R-E):O0(E-R),t[m+3]=Math.asin(la(a*M/Math.hypot(M,A,_),-1,1))}let o=e.leg[kn[s]].c*4,l=i[o],c=i[o+1],h=i[o+2],u=i[o+3],d=2*(l*h+c*u),f=2*(c*h-l*u),x=1-2*(l*l+c*c);t[or+s*6+4]=Math.asin(la(-f,-1,1)),t[or+s*6+5]=Math.atan2(a*d,x)}}pose(e,t,n,i){if(this.stage==="rest")return;let{x:s}=this,{sk:a}=t,o=s[On],l=s[bo],c=s[Zu];if(e.root[1]+=o,e.root[2]-=.55*Math.max(0,-o),this.heel>.002&&this.stage==="load"){let{heel:d}=this;for(let f=0;f<2;f++)Xe(e,t.leg[kn[f]].c,d,0),Xe(e,n.toes[f],-d,0)}if(Math.abs(l)>.001){Xe(e,0,l*.45,0);for(let d of kn)Xe(e,t.leg[d].a,-l*.45,0);for(let d of n.spine)Xe(e,d,l*.55/n.spine.length,0);Xe(e,n.neck,-l*.35,0),Xe(e,n.head,-l*.3,0)}if(c>.002){let d=t.leg[kn[i]],f=t.leg[kn[1-i]];Xe(e,d.a,-.32*c,0),Xe(e,d.b,.24*c,0),Xe(e,f.a,.08*c,0);for(let x of n.spine)Xe(e,x,-.03*c,0);Xe(e,t.arm.left.a,0,0,.3*c),Xe(e,t.arm.right.a,0,0,-.3*c)}a.solve(e);let{P:h,J:u}=a;if(this.legs>.002)for(let d=0;d<2;d++){let f=t.leg[kn[d]],x=or+d*6,g=d?-1:1,m=f.a*3,p=this.legs;$l(s[x],s[x+1],g,Pi),$l(s[x]-s[x+2],s[x+3],g,ms);let y=Ql(u,f.a,f.b),v=Ql(u,f.b,f.c);k0(Pi,.25),t.step(e,kn[d],h[m]+y*Pi[0]+v*ms[0],h[m+1]+y*Pi[1]+v*ms[1],h[m+2]+y*Pi[2]+v*ms[2],p,_o,p);let M=s[x+4]/2,A=g*s[x+5]/2;vo[0]=Math.cos(A)*Math.sin(M),vo[1]=Math.sin(A)*Math.cos(M),vo[2]=-Math.sin(A)*Math.sin(M),vo[3]=Math.cos(A)*Math.cos(M),t.orient(e,f.c,vo,p),a.solve(e,f.c,f.last)}if(this.arms>.002)for(let d=0;d<2;d++){let f=t.arm[kn[d]],x=Zl+d*4,g=d?-1:1,m=f.a*3,p=this.arms;$l(s[x],s[x+1],g,Pi),$l(s[x]+s[x+2],s[x+3],g,ms);let y=Ql(u,f.a,f.b),v=Ql(u,f.b,f.c);k0(Pi,-.25),t.reach(e,kn[d],h[m]+y*Pi[0]+v*ms[0],h[m+1]+y*Pi[1]+v*ms[1],h[m+2]+y*Pi[2]+v*ms[2],p,_o,p)}if(this.lift>.004)for(let d=0;d<2;d++){let f=t.leg[kn[d]],x=f.c*3,g=h[x+1]-u[x+1]-Math.max(0,-this.toe(a.D,f.c))*.16,m=this.lift-g,p=.03*Math.log(1+Math.exp(m/.03));p>.002&&t.step(e,kn[d],h[x],h[x+1]+p,h[x+2]+.35*p,1,q_,.6)}}toe(e,t){let n=t*4;return 2*(e[n+1]*e[n+2]-e[n]*e[n+3])}},Pi=new Float32Array(3),ms=new Float32Array(3),vo=new Float32Array(4),_o=new Float32Array(3),q_=[0,.35,1];function k0(r,e){_o[0]=r[0],_o[1]=r[1]+e*r[2],_o[2]=r[2]-e*r[1]}var O0=r=>Math.atan2(Math.sin(r),Math.cos(r)),Ql=(r,e,t)=>Math.hypot(r[e*3]-r[t*3],r[e*3+1]-r[t*3+1],r[e*3+2]-r[t*3+2]);function $l(r,e,t,n){let i=Math.cos(e);n[0]=t*Math.sin(e),n[1]=-i*Math.cos(r),n[2]=i*Math.sin(r)}var It=(r,e,t)=>r<e?e:r>t?t:r,ct=(r,e,t)=>{let n=It((t-r)/(e-r),0,1);return n*n*(3-2*n)},Mo=(r,e,t,n)=>Float32Array.from({length:38},(i,s)=>s===0?0:s<4?t:s<6?n:s<10?0:s<20?s===10?r*.8:r:s<30?s===20?e*.8:e:0),X_=new Float32Array(38).fill(1),j_={right:[Mo(.35,1,.7,.4),Mo(0,1,.25,0)],both:[Mo(1,1,.9,.6),Mo(1,1,.3,.2)],body:[X_,Mo(1,1,.45,.4)]},B0={wave:["wave","right",2.6,.25,1],nod:["nod","both",0,0,1],shrug:["shrug","both",0,.1,1],laugh:["laugh","both",3.2,.2,1],clap:["clap","both",3.4,.1,1],cheer:["cheer","body",3.4,.2,1]},th=[[.22,-.2,-.2,.27,1.3],[.44,-.46,-.08,.02,2.4],[.6,-.18,-.05,.4,1.45],[.72,.1,.02,.66,.4],[.8,.28,.05,.66,-.15],[.96,.58,.08,.4,-.95],[1.16,.5,-.24,.2,-.8],[1.5,.34,-.48,.08,-.3]],Y_=[[0,0],[.26,.9],[.45,1.35],[.6,.78],[.75,.1],[.95,-.38],[1.16,-.28],[1.5,0]],K_=.75,z0=.44;function So(r,e,t){let n=r.length;if(e<=r[0][0])return r[0][t];if(e>=r[n-1][0])return r[n-1][t];let i=0;for(;r[i+1][0]<e;)i++;let s=r[Math.max(0,i-1)],a=r[i],o=r[i+1],l=r[Math.min(n-1,i+2)],c=o[0]-a[0],h=(e-a[0])/c,u=(o[t]-s[t])/(o[0]-s[0])*c,d=(l[t]-a[t])/(l[0]-a[0])*c,f=h*h,x=f*h;return(2*x-3*f+1)*a[t]+(x-2*f+h)*u+(3*f-2*x)*o[t]+(x-f)*d}var Qe=new Float32Array(3),ha=new Float32Array(3),Ye=new Float32Array(3),bt=new Float32Array(3),Nt=new Float32Array(3),et=new Float32Array(3),sh=class{constructor(e,t){this.anim=e;this.g=t}act=null;old=null;tmp=new zt;busy={left:!1,right:!1};disc=!1;grip=0;head=new Float32Array(3);smile=0;brow=0;open=0;hips=new zt;shift=new Float32Array(3);feet=new Float32Array(6);heel=new Float32Array(2);bent=0;help=0;plan=null;wanted=!1;much=0;sunk=0;get name(){return this.act?.m??null}get target(){let e=this.act;return e?.at&&(e.m==="point"?e.t<.9:e.m!=="catch"||e.t<e.meet+.12)?e.at:this.wanted?this.plan?.gaze??null:null}use(e){e&&(this.plan=e),this.wanted=!!e}get works(){return this.wanted}get phone(){let e=this.act;return!!e&&e.m==="selfie"&&e.t>.12&&e.t<e.end-.12}start(e,t,n={},i=!1){this.drop();let s=B0[e],a=s?this.anim.clip(this.g,s[0]):null,o=e==="throw"?K_:e==="catch"?Math.max(.05,n.in??.6):0,l=a?Math.min(a.duration-s[3],s[2]||1e9)/s[4]:e==="point"?1.9:e==="throw"?1.5:e==="catch"?o+1.2:e==="selfie"?3.4:e==="shake"?1.5:e==="come"?1.9:1,c=e==="point"?this.busy.right?"left":this.busy.left?"right":i?"left":"right":"right";return new Promise(h=>{this.act={m:e,t:0,end:l,at:t??null,meet:o,moment:n.moment,ok:h,side:c,w:1,clip:a,mask:null,rate:s?.[4]??1,from:s?.[3]??0,hold:e==="throw"?n.hold:void 0,still:0}})}drop(){let e=this.act;e&&(this.act=null,e.moment=void 0,this.old=e,e.ok())}advance(e,t=!1){let n=this.act;this.old&&(this.old.w-=e/.25)<=0&&(this.old=null),this.old&&(this.old.t+=e*.5);let i=n?Q_[n.m]:Z_,s=1-Math.exp(-7*e),a=i[0],o=i[1],l=i[2];if(n&&(n.t>n.end-.4||n.t<.05)&&(a=o=l=0),this.plan){this.much=It(this.much+(this.wanted?e:-e)/.25,0,1);let c=this.wanted&&this.plan.face;c&&(a=Math.max(a,c[0]),o=c[1]<0?Math.min(o,c[1]):Math.max(o,c[1]),l=Math.max(l,c[2])),!this.much&&!this.wanted&&(this.plan=null)}if(this.smile+=(a-this.smile)*s,this.brow+=(o-this.brow)*s,this.open+=(l-this.open)*s,this.grip+=((this.disc?1:0)-this.grip)*(1-Math.exp(-(this.disc?12:22)*e)),this.head.fill(0),!!n){if(n.t+=e,n.hold&&n.t>=z0&&(n.hold()?(n.t=z0,n.still+=e):n.hold=void 0),n.m==="point"&&t&&n.t>n.end-.45&&(n.t=n.end-.45),n.m==="shake"){let c=ct(0,.2,n.t)*(1-ct(1,1.5,n.t));this.head[0]=Math.sin(n.t*10.5)*.3*c,this.head[1]=.06*c}else n.m==="selfie"?this.head[2]=.13*lr(n,.6,.5):n.m==="laugh"&&(this.head[1]=-.05);if(n.moment&&n.t>=n.meet){let c=n.moment;n.moment=void 0,n.m==="throw"&&(this.disc=!1),n.m==="catch"&&(this.disc=!0),c()}else n.m==="throw"&&n.t>=n.meet?this.disc=!1:n.m==="throw"&&n.t<n.meet?this.disc=!0:n.m==="catch"&&n.t>=n.meet&&(this.disc=!0);n.t>=n.end&&(this.act=null,n.ok())}}get idle(){return!this.act&&!this.old&&this.grip<.02&&!this.plan}body(e,t,n){let i=this.hips.q;i[0]=i[1]=i[2]=0,i[3]=1,this.shift.fill(0),this.feet.fill(0),this.heel.fill(0),this.bent=this.help=0,this.old&&this.torso(this.old,e,t,n),this.act&&this.torso(this.act,e,t,n),this.plan&&this.bow(this.plan,e,t)}bow(e,t,n){let i=ct(0,1,this.much)*(e.w??1),s=1-n,a=(e.lean??0)*i,o=(e.twist??0)*i,l=-(e.side??0)*i,c=1-.35*s;for(let g=1;g<4;g++)Xe(t,g,a*c/3,o*c/3,l/3);s>0&&(a||o)&&this.hip(t,a*.35*s,o*.35*s);let h=e.head,u=e.shift,d=e.feet;if(h&&(this.head[0]+=h[1]*i,this.head[1]+=h[0]*i,this.head[2]+=h[2]*i),u){for(let g=0;g<3;g++)this.shift[g]+=u[g]*i*(g===1?1:s);this.bent=Math.max(this.bent,It(-u[1]/.3,0,1)*i)}d&&(this.feet[0]+=d[0]*i*s,this.feet[2]+=d[1]*i*s,this.feet[3]+=d[2]*i*s,this.feet[5]+=d[3]*i*s);let f=e.step,x=e.heel;f&&(this.feet[1]+=f[0]*i*s,this.feet[4]+=f[1]*i*s),x&&(this.heel[0]+=x[0]*i*s,this.heel[1]+=x[1]*i*s)}hip(e,t,n){Xe(e,0,t,n,0),Xe(this.hips,0,t,n,0)}torso(e,t,n,i){if(e.clip){let o=lr(e,.32,.45)*e.w,l=j_[B0[e.m][1]];Tt(this.anim,e.clip,e.from+e.t*e.rate,this.tmp,!0);let c=h=>{if(!this.busy.left&&!this.busy.right)return h;let u=Float32Array.from(h);for(let d=10;d<30;d++)(d<20?this.busy.left:this.busy.right)&&(u[d]=0);return u};e.mask??=c(l[0]),n<.99&&un(t,this.tmp,o*(1-n),e.mask),n>.01&&un(t,this.tmp,o*n,c(l[1]));return}let s=this.facing(e,i),a=1-n;if(e.m==="throw"){let o=So(Y_,e.t,1)*e.w,l=o*.9+It(s,-1.1,1.1)*.75*ct(0,.35,e.t)*(1-ct(1.05,1.5,e.t))*e.w,c=l*.38*a,h=(l-c)/3,u=.1*ct(.1,.4,e.t)*(1-ct(1.1,1.5,e.t))*e.w;Xe(t,1,u/3,h,0),Xe(t,2,u/3,h,0),Xe(t,3,u/3+Math.sin(e.still*1.9)*.012,h,0),this.hip(t,0,c);let d=(ct(.05,.45,e.t)*-.05+ct(.45,.8,e.t)*.13-ct(.95,1.5,e.t)*.08)*a*e.w;this.shift[0]+=Math.sin(s)*d,this.shift[2]+=Math.cos(s)*d,this.shift[1]-=.035*ct(.05,.4,e.t)*(1-ct(.9,1.4,e.t))*a*e.w;let f=ct(.46,.68,e.t),x=ct(1.05,1.5,e.t),g=.24*f*(1-x)*a*e.w;this.feet[3]+=Math.sin(s)*g,this.feet[5]+=Math.cos(s)*g,this.feet[4]+=(Math.sin(Math.PI*f)+Math.sin(Math.PI*x))*.055*a*e.w,this.shift[0]+=Math.sin(s)*g*.35,this.shift[2]+=Math.cos(s)*g*.35}else if(e.m==="point"){let o=lr(e,.4,.45)*e.w,l=It(s*.35,-.5,.5)*o;Xe(t,1,0,l/3,0),Xe(t,2,0,l/3,0),Xe(t,3,0,l/3,0)}else if(e.m==="catch"&&e.at){i(e.at,Qe);let o=It((1-Qe[1])/.6,0,1),l=It((.5-Qe[1])/.38,0,1),c=It((Qe[1]-1.5)/.5,0,1),h=ct(Math.max(0,e.meet-.4-.15*l),e.meet,e.t),u=ct(e.meet+.12,e.meet+.7+.2*l,e.t),d=h*(1-u)*e.w,f=d*a,x=It(s*.55,-.6,.6)*d,g=(o*.65+l*.3-c*.12+.05)*d,m=It(-Qe[0]*.35,-.25,.25)*d*(1-.6*l);for(let R=1;R<4;R++)Xe(t,R,g/3,x/3,m/3);f>0&&this.hip(t,(.1*o+.24*l)*f,It(s*.3,-.4,.4)*f),this.bent=Math.max(this.bent,o*f),this.help=f*(1-c);let p=Math.hypot(Qe[0],Qe[2])||1,y=It(p-.68-.1*l,0,.55),v=Qe[0]/p,M=Qe[2]/p,A=l>.3||Qe[0]>.12?0:3,_=(Math.sin(Math.PI*h)+Math.sin(Math.PI*u))*e.w*a;this.feet[A]+=v*y*.95*f,this.feet[A+2]+=M*y*.95*f,this.feet[A+1]+=Math.min(.07,y*.3)*_,this.shift[0]+=(It(Qe[0]*.25,-.12,.12)*(1-l)+v*y*.55)*f,this.shift[2]+=(.05-.12*l+M*y*.55)*f,this.shift[1]-=(o*.28+l*.17+y*.12)*f,this.feet[5]-=.18*l*f,this.feet[4]+=.03*l*_,this.heel[1]+=.85*l*f;let E=It(Qe[2]-(Math.abs(Qe[0]-.1)<.24?.36:.16),0,.26)*l;this.feet[2]+=E*f,this.feet[1]+=.25*E*_}else if(e.m==="selfie"){let o=lr(e,.6,.5)*e.w;Xe(t,1,-.04*o,.06*o,.03*o),Xe(t,2,-.04*o,.06*o,.03*o)}}facing(e,t){return e.at?(t(e.at,Qe),Math.atan2(Qe[0],Qe[2])):0}arms(e,t,n){let i=this.hips.q,s=this.shift,a=this.feet;Math.abs(i[0])+Math.abs(i[1])+Math.abs(i[2])+Math.abs(s[0])+Math.abs(s[1])+Math.abs(s[2])+Math.abs(a[0])+Math.abs(a[1])+Math.abs(a[2])+Math.abs(a[3])+Math.abs(a[4])+Math.abs(a[5])>.001&&this.stand(e,t,n);for(let c of[this.old,this.act])c&&!c.clip&&this.hands(c,e,t,n);this.grip>.02&&t.grip(e,"right",.55,.55,.72,this.grip);let o=this.plan,l=o?ct(0,1,this.much)*(o.w??1):0;for(let c of wo){let h=o?.[c];h&&l>0&&!this.busy[c]&&this.hold(h,c,e,t,n,l*(h.w??1)),t.sk.solve(e,t.arm[c].c,t.arm[c].last)}}hold(e,t,n,i,s,a){if(a<=0)return;let{P:o}=i.sk,l=e.from==="chest"?9:15,c=e.from==="chest"||e.from==="head",h=e.elbow,u=e.thumb;if(e.from==="world"){xs.x=xs.y=xs.z=0,s(xs,ha);let f=(x,g,m)=>{if(xs.x=x[0],xs.y=x[1],xs.z=x[2],s(xs,g),!m)for(let p=0;p<3;p++)g[p]-=ha[p]};f(e.at,et,!0),f(e.fingers,Ye,!1),f(e.palm,bt,!1),h&&f(h,Nt,!1),u&&f(u,Qe,!0),et[1]+=this.sunk,u&&(Qe[1]+=this.sunk)}else for(let f=0;f<3;f++){let x=c?o[l+f]:0;et[f]=x+e.at[f],Ye[f]=e.fingers[f],bt[f]=e.palm[f],h&&(Nt[f]=h[f]),u&&(Qe[f]=x+u[f])}let d=e.curl;i.place(n,t,et,Ye,bt,a,h?Nt:null,.85*a),d&&i.grip(n,t,d[0],d[1],d[2],a),u&&i.press(n,t,Qe,a)}stand(e,t,n){let i=t.sk,{P:s,D:a,J:o}=i,l=this.hips.q;cr[0]=-l[0],cr[1]=-l[1],cr[2]=-l[2],cr[3]=l[3];for(let c=0;c<2;c++){let h=t.leg[wo[c]],u=h.c*3;Pt[0]=s[u]-s[0],Pt[1]=s[u+1]-s[1],Pt[2]=s[u+2]-s[2],ht(cr,0,Pt,Pt);for(let d=0;d<3;d++)nh[c*3+d]=s[d]+Pt[d];Bt(cr,0,a,h.c*4,Qu,c*4),Bt(cr,0,a,h.last*4,V0,c*4)}for(let c=0;c<3;c++)e.root[c]+=this.shift[c];if(i.solve(e),this.help>.01&&this.act?.at){n(this.act.at,Qe);let c=t.arm.right.a*3;Pt[0]=Qe[0]-.09-s[c],Pt[1]=Qe[1]-s[c+1],Pt[2]=Qe[2]-s[c+2];let h=(t.armLength+.09)*.94,u=Math.hypot(Pt[0],Pt[2])||1,d=It(u-.72*h,0,.24),f=It(-Pt[1]-Math.sqrt(h*h-Math.min(.98*h,u-d)**2),0,.36);Math.hypot(u,Pt[1])>h&&(e.root[0]+=Pt[0]/u*d*this.help,e.root[2]+=Pt[2]/u*d*this.help,e.root[1]-=f*this.help,i.solve(e))}for(let c=0;c<2;c++){let h=t.leg[wo[c]],u=h.c*3,d=h.last*3,f=this.heel[c],x=c*4,g=0,m=0;if($u.set(Qu.subarray(x,x+4)),f>.01){Pt[0]=o[u]-o[d],Pt[1]=o[u+1]-o[d+1],Pt[2]=o[u+2]-o[d+2];let y=Math.sin(f),v=Math.cos(f);g=Pt[1]*v-Pt[2]*y-Pt[1],m=Pt[1]*y+Pt[2]*v-Pt[2],ed[0]=Math.sin(f/2),ed[3]=Math.cos(f/2),Bt(ed,0,Qu,x,$u,0)}let p=c===0?1:-1;ih[0]=p*.45,ih[1]=0,ih[2]=1,t.step(e,wo[c],nh[c*3]+this.feet[c*3],nh[c*3+1]+this.feet[c*3+1]+g,nh[c*3+2]+this.feet[c*3+2]+m,1,ih,.7*this.bent),t.orient(e,h.c,$u),i.solve(e,h.c,h.last),f>.01&&(t.orient(e,h.last,V0.subarray(x,x+4)),i.solve(e,h.last,h.last))}}hands(e,t,n,i){let{P:s}=n.sk,a=n.armLength+.09,o=n.arm[e.side].a*3,l=e.side==="left"?1:-1,c=e.t;if(e.m==="point"&&e.at){let h=lr(e,.42,.45)*e.w;i(e.at,Qe);for(let g=0;g<3;g++)Ye[g]=Qe[g]-s[o+g];let u=Math.atan2(Ye[0],Ye[2]),d=Math.atan2(Ye[1],Math.hypot(Ye[0],Ye[2]));u=It(u*l,-.6,1.75)*l+Math.sin(c*2.1)*.012,d=It(d,-.9,1.15)+Math.sin(c*2.9)*.01;let f=Math.cos(d),x=a*(.8+.17*ct(.15,.42,c)-.03*ct(.45,.8,c))*Math.min(1,Math.max(.5,Math.hypot(Ye[0],Ye[1],Ye[2])/a));Ye[0]=Math.sin(u)*f,Ye[1]=Math.sin(d),Ye[2]=Math.cos(u)*f;for(let g=0;g<3;g++)et[g]=s[o+g]+Ye[g]*x;bt[0]=-l*.55*Math.cos(u),bt[1]=-.85,bt[2]=l*.55*Math.sin(u),Nt[0]=l*.5,Nt[1]=-1,Nt[2]=-.2,n.place(t,e.side,et,Ye,bt,h,Nt,.7*h),n.grip(t,e.side,.6,.04,.95,h)}else if(e.m==="throw"){let h=ct(0,.3,c)*(1-ct(1.05,1.5,c))*e.w,u=It(this.facing(e,i),-1.1,1.1),d=Math.sin(u),f=Math.cos(u),x=a/.64,g=So(th,c,1)*x,m=So(th,c,2)*x,p=So(th,c,3)*x,y=u+So(th,c,4),v=9;i(e.at??J_,Qe);let M=It((e.at?Qe[1]-1.3:0)/12,-.05,.25);et[0]=s[v]+d*p-f*g,et[1]=s[v+1]+.12+m+M*p,et[2]=s[v+2]+f*p+d*g,Ye[0]=Math.sin(y),Ye[1]=-.12,Ye[2]=Math.cos(y),bt[0]=Math.cos(y),bt[1]=.12,bt[2]=-Math.sin(y);let A=ct(.7,1,c);if(Nt[0]=d*(1-A)-A*.3,Nt[1]=-.25-A*.7,Nt[2]=f*(1-A)-A*.3,n.place(t,"right",et,Ye,bt,h,Nt,.75*h),!this.busy.left){let _=.5*h*(1-ct(.9,1.4,c)),E=n.arm.left.c*3;n.reach(t,"left",s[E]+.1*(1-A),s[E+1]+.14,s[E+2]-.05+A*.05,_,null)}}else if(e.m==="catch"){let h=ct(0,Math.min(.35,e.meet*.6),c),u=ct(e.meet,e.meet+.18,c),d=ct(e.meet+.1,e.meet+.6,c),f=ct(e.meet+.65,e.end,c),x=s[10];e.at?i(e.at,Qe):(Qe[0]=0,Qe[1]=x,Qe[2]=.5);let g=ct(Math.max(0,e.meet-.38),e.meet,c),m=Math.max(ct(.36,.56,Math.abs(Qe[0]-s[9])),ct(.32,.56,Qe[1]-x),1-ct(.55,.8,Qe[1])),p=Qe[0]-s[9],y=Qe[1]-x-.08,v=Qe[2]-s[11],M=Math.hypot(p,y,v),A=a*1.02;M>A&&(p*=A/M,y*=A/M,v*=A/M),v<.12&&(v=.12);let _=s[9]+p*g*(1-.25*u),E=x+.08+(-.12*(1-g)+y*g)*(1-.15*u),R=s[11]+.36*(1-g)+v*g*(1-.3*u),w=It((E-1.2)*.9,-.7,.9),S=.2-.065*ct(e.meet-.12,e.meet,c),I=It(Math.atan2(Qe[0]-s[n.arm.right.a*3],Math.max(.1,Qe[2]-s[n.arm.right.a*3+2]))*.8,-1,1.2),F=Math.sin(I),O=Math.cos(I),q=It((Qe[1]-1.15)*.8,-.62,.55);for(let Y of wo){if(this.busy[Y])continue;let j=Y==="right",z=j?-1:1,B=j?0:ct(e.meet+.18,e.meet+.6,c),K=h*(1-(j?f:B))*e.w*(j?1:1-.65*m),D=j?d:0,b=m*g;et[0]=_+z*S,et[1]=E,et[2]=R,Ye[0]=-z*.25,Ye[1]=w,Ye[2]=.8,bt[0]=-z,bt[1]=0,bt[2]=0,j?(et[0]+=(Qe[0]-O*.115-F*.03-et[0])*b,et[1]+=(Qe[1]-et[1])*b,et[2]+=(Qe[2]+F*.115-O*.03-et[2])*b,Ye[0]+=(F-Ye[0])*b,Ye[1]+=(q-Ye[1])*b,Ye[2]+=(O-Ye[2])*b,bt[0]+=(O-bt[0])*b,bt[2]+=(-F-bt[2])*b,et[0]+=(s[0]-.3-et[0])*D,et[1]+=(s[1]+.1-et[1])*D,et[2]+=(s[2]+.2-et[2])*D,Ye[0]+=(.25-Ye[0])*D,Ye[1]+=(-.55-Ye[1])*D,Ye[2]+=(.8-Ye[2])*D,bt[0]+=(1-bt[0])*D,bt[2]-=bt[2]*D):b>0&&(et[0]+=(s[9]+.42-et[0])*b,et[1]+=(s[1]+.12-et[1])*b,et[2]+=(s[2]+.14-et[2])*b,Ye[0]+=(.35-Ye[0])*b,Ye[1]+=(-.6-Ye[1])*b),Nt[0]=z*.7,Nt[1]=-1,Nt[2]=-.1,n.place(t,Y,et,Ye,bt,K,Nt,.6*K),n.grip(t,Y,.35,.25,.3,K*(1-g)),(j||m<.5)&&n.grip(t,Y,.55,.55,.7,K*u)}}else if(e.m==="selfie"){let h=lr(e,.55,.5)*e.w,u=15,d=Math.sin(c*1.7)*.006;et[0]=s[u]-.17,et[1]=s[u+1]+.16+d,et[2]=s[u+2]+a*.86,ha[0]=s[u],ha[1]=s[u+1]+.08,ha[2]=s[u+2]+.08;for(let f=0;f<3;f++)bt[f]=ha[f]-et[f];Ye[0]=.35,Ye[1]=.94,Ye[2]=.12,Nt[0]=-.55,Nt[1]=-1,Nt[2]=0,n.place(t,"right",et,Ye,bt,h,Nt,.8*h),n.grip(t,"right",.55,.45,.5,h)}else if(e.m==="come"){let h=lr(e,.4,.45)*e.w,u=.5-.5*Math.cos(It((c-.3)/.62,0,2)*Math.PI*2);et[0]=s[o]+l*(.16-.1*u),et[1]=s[o+1]-.26+.17*u,et[2]=s[o+2]+a*(.72-.34*u),Ye[0]=-l*.25,Ye[1]=.1+1.1*u,Ye[2]=1-.75*u,bt[0]=-l*.25,bt[1]=1-.55*u,bt[2]=-.2-.9*u,Nt[0]=l*.35,Nt[1]=-1,Nt[2]=-.15,n.place(t,e.side,et,Ye,bt,h,Nt,.7*h),n.grip(t,e.side,.15,.15+.3*u,.2+.35*u,h)}}},wo=["left","right"],cr=new Float32Array(4),Pt=new Float32Array(3),nh=new Float32Array(6),Qu=new Float32Array(8),V0=new Float32Array(8),$u=new Float32Array(4),ed=new Float32Array(4),ih=new Float32Array(3),lr=(r,e,t)=>ct(0,e,r.t)*(1-ct(r.end-t,r.end,r.t)),J_={x:0,y:0,z:0},xs={x:0,y:0,z:0},Z_=[0,0,0],Q_={wave:[.8,.4,.15],point:[.15,.2,0],nod:[.35,.15,0],shake:[0,-.25,0],shrug:[.1,.8,0],laugh:[1,.2,.55],clap:[.8,.2,.1],cheer:[1,.5,.75],throw:[.25,.1,0],catch:[.35,.4,.1],selfie:[.95,.35,.08],come:[.6,.4,0]};var td=(r,e,t)=>r<e?e:r>t?t:r,hr=(r,e,t)=>r+(e-r)*t,rh=r=>r*r*(3-2*r),nd=["left","right"],Bn=new Float32Array(3),ui=new Float32Array(3),Ao=new Float32Array(3),Qn=new Float32Array(3),di=new Float32Array(3),G0=new Float32Array(3),gs=new Float32Array(3),H0=new Float32Array(4),Qi=new Float32Array(3),ua=new Float32Array(3),ur=new Float32Array(3),$_=4,W0=5;function q0(r,e,t){let n=t(r);if(n<=0)return r;let i=r,s=r,a=5,o=(e-r)/a;for(let l=1;l<=a;l++){let c=r+o*l,h=t(c);if(h<=0){let u=c;for(let d=0;d<6;d++){let f=(i+u)/2;t(f)>0?i=f:u=f}return t(u),u}h<n&&(n=h,s=c),i=c}return t(s),s}var ah=class{constructor(e){this.l=e}stop=1;L=.5;key=0;rock=0;turnIn=0;look=0;tilt=0;walk=0;sway=0;aside=0;sink=0;dt=0;begin(e){this.stop=e<.4?1:0,this.key=0,this.turnIn=this.look=this.tilt=this.aside=this.sink=0}advance(e,t,n,i=1){this.dt=e;let s=n.feet;this.walk=s?rh(Math.min(s[0].on,s[1].on)):0,this.sway=s?.035*(s[1].air-s[0].air):0,this.aside+=(.11*td(n.steer,-.65,.65)-this.aside)*(1-Math.exp(-16*e)),this.stop+=((t<.4?1:0)-this.stop)*(1-Math.exp(-(t<.4?7:10)*e));let a=td(n.steer+n.lean,-.8,.8);this.turnIn+=(a-this.turnIn)*(1-Math.exp(-7*e)),this.look+=(a*i-this.look)*(1-Math.exp(-11*e)),this.tilt=n.lean,this.rock+=((n.coasting?0:td(t/5,.25,1.2))-this.rock)*(1-Math.exp(-3*e))}trunk(e,t,n,i,s,a){let o=.1+.34*i,l=.092,c=this.stop;e.root[0]=t.seat.x/n+hr(.07*c,this.sway+this.aside,this.walk)+a*.012,e.root[1]=t.seat.y/n+l-.07*c,e.root[2]=t.seat.z/n+.035+.17*c;for(let f=0;f<24;f++)e.q[f]=f%4===3?1:0;Xe(e,0,o,-this.turnIn*.05,s*.03);let h=(i-o)/3,u=-this.turnIn*.1,d=-s*.012-this.tilt*.17-this.turnIn*.043;Xe(e,1,h,u,d),Xe(e,2,h*1.1,u,d),Xe(e,3,h*.9,u,d)}ankle(e,t,n,i,s,a,o,l){let c=this.l.sk.J,h=Math.sin(a),u=Math.cos(a),d=c[l+1],f=c[o+1]-d,x=c[o+2]-c[l+2],g=h*d+h*f+u*x;e[0]=t+g*Math.sin(s),e[1]=n+u*d+u*f-h*x,e[2]=i+g*Math.cos(s)}pose(e,t,n,i,s=1){let a=this.l,o=a.sk,{P:l,J:c}=o,h=n.crank,u=Math.sin(h)*this.rock,d=this.stop,f=t.rest??t.bars,x=(f[0].z+f[1].z)/2/s,g=(f[0].y+f[1].y)/2/s,m=Math.round(g*90)*1e4+Math.round(t.seat.y/s*90)*100+Math.round(t.seat.z/s*50);if(m!==this.key){this.key=m;let M=this.stop,A=this.turnIn,_=this.tilt;this.stop=this.turnIn=this.tilt=0;let E=.12,R=1.05,w=a.armLength*.93,S=Math.abs(f[0].x-f[1].x)/2/s;for(let I=0;I<9;I++){let F=(E+R)/2;this.trunk(e,t,s,F,0,0),o.solve(e,0,11);let O=a.arm.left.a*3;Math.hypot(l[O]-S,l[O+1]-g,l[O+2]-x)>w?E=F:R=F}this.L=(E+R)/2,this.stop=M,this.turnIn=A,this.tilt=_}let p=hr(this.L,this.L*.5,d)+Math.cos(h*2)*.008*this.rock;this.trunk(e,t,s,p,u,Math.sin(h)*this.rock),Xe(e,$_,-p*.42,-this.look*.2,-this.tilt*.15),o.solve(e,0,W0);{let M=-this.look*.85,A=.18*p,_=Math.sin(A),E=Math.cos(A);for(let R=0;R<3;R++)Qn[R]=i[R]*.8+(R===1?.2:0);Qt(Qn),di[0]=Math.sin(M),di[1]=0,di[2]=Math.cos(M),Cn(Qn,di,Qi),Qt(Qi),Cn(Qi,Qn,di);for(let R=0;R<3;R++)ur[R]=di[R]*E-Qn[R]*_;Cn(ur,Qi,ua),a.orient(e,W0,nr(Qi,ua,ur,H0)),o.solve(e)}let y=n.feet;if(y&&this.walk>0){let M=0;for(let A=0;A<2;A++){let _=y[A],E=a.leg[nd[A]],R=E.a*3;this.ankle(ui,_.x/s,_.y/s,_.z/s,_.yaw,Math.max(.16,_.tip),E.c*3,E.last*3);let w=ui[0]-l[R],S=ui[2]-l[R+2];M=Math.max(M,l[R+1]-ui[1]-Math.sqrt(Math.max(.04,(a.legLength*.985)**2-w*w-S*S)))}this.sink+=(Math.min(.2,M)-this.sink)*(this.sink?1-Math.exp(-14*this.dt):1),e.root[1]-=this.sink*this.walk,o.solve(e)}else this.sink=0;let{legLength:v}=a;for(let M of nd){let A=a.leg[M],_=M==="left"?1:-1,E=M==="right"?h:h+Math.PI,R=t.crankLength/s,w=_*(t.stance+.006)/s,S=t.crank.y/s-R*Math.sin(E),I=t.crank.z/s+R*Math.cos(E),F=A.a*3,O=A.c*3,q=A.last*3,Y=.25+.17*Math.cos(E-2.5),j=y?.[M==="left"?0:1],z=j?rh(j.on):M==="left"?d:0,B=X=>Math.hypot(X[0]-l[F],X[1]-l[F+1],X[2]-l[F+2])-v*.992;Y=q0(Y,.8,X=>(this.ankle(Bn,w,S+.013*Math.cos(X),I+.013*Math.sin(X),0,X,O,q),B(Bn)));let D=Y,b=_*.07;if(z>.01){let X=j?j.x/s:w+.17/s,G=j?j.z/s:t.crank.z/s+.07/s,J=j?j.y/s:-(i[0]*X+i[2]*G)/i[1],ve=j?j.yaw:0,fe=q0(j?j.tip:.05,.75,Ne=>(this.ankle(ui,X,J,G,ve,Ne,O,q),B(ui))),Ee=Math.sin(z*Math.PI),Ue=rh(Math.min(1,z/.7)),_e=rh(Math.max(0,(z-.35)/.65));Bn[0]=hr(Bn[0],ui[0],Ue)+_*Ee*.03,Bn[1]=hr(Bn[1],ui[1],_e)+Ee*.05,Bn[2]=hr(Bn[2],ui[2],z),D=hr(D,fe,z),b=j?hr(b,ve,z):b+.12*z}gs[0]=_*(.1+.12*z),gs[1]=.2,gs[2]=1,a.step(e,M,Bn[0],Bn[1],Bn[2],1,gs,1);let N=Math.sin(D),te=Math.cos(D),ne=Math.sin(b),we=Math.cos(b);Qi[0]=we,Qi[1]=0,Qi[2]=-ne,ua[0]=N*ne,ua[1]=te,ua[2]=N*we,ur[0]=te*ne,ur[1]=-N,ur[2]=te*we,a.orient(e,A.c,nr(Qi,ua,ur,H0)),o.solve(e,A.c,A.last)}for(let M=0;M<3;M++)Ao[M]=t.bars[0].getComponent(M)-t.bars[1].getComponent(M);Qt(Ao),Qn[0]=0,Qn[1]=1,Qn[2]=0,Cn(Ao,Qn,di),Qt(di),Cn(di,Ao,Qn);for(let M of nd){let A=t.bars[M==="left"?0:1],_=M==="left"?1:-1;for(let E=0;E<3;E++)Bn[E]=A.getComponent(E)/s,ui[E]=di[E]*.93-Qn[E]*.34-Ao[E]*_*.12,G0[E]=-Qn[E]*.93-di[E]*.34;gs[0]=_*.75,gs[1]=-1,gs[2]=-.15,a.place(e,M,Bn,ui,G0,1,gs,.8),a.grip(e,M,.55,.62,.8,1)}}};var bn=(r,e,t)=>r<e?e:r>t?t:r,Ct=(r,e,t)=>{let n=bn((t-r)/(e-r),0,1);return n*n*(3-2*n)},dr=(r,e,t,n)=>r+(e-r)*(1-Math.exp(-t*n)),id=1.9,t1=1.75,n1=.35,X0=.46,i1=["look","fidget","wait","look","stretch"],s1=["fidget","stretch","fidget"],r1=new Set(["look","wait"]),j0=Float32Array.from({length:38},(r,e)=>e===10?.6:e>10&&e<20?1:0),Y0=Float32Array.from({length:38},(r,e)=>e===20?.6:e>20&&e<30?1:0),a1=Float32Array.from({length:38},(r,e)=>e>13&&e<20?1:0),o1=j0.map((r,e)=>Math.max(r,Y0[e])),oh=class{constructor(e,t,n=!1,i=1234567){this.anim=e;this.g=t;this.seed=i;this.skeleton=new fs(e,t),this.limbs=new Gl(e,t,this.skeleton),this.moves=new sh(e,t),this.rider=new ah(this.limbs),this.brolly=new Wl(e,t,this.limbs),this.idle=e.clip(t,"idle"),this.gait=new Jl(e,t,n);for(let a=0;a<38;a++)this.B[e.bones[a]]=a;let s=this.B;this.trunk={spine:[s.Spine,s.Spine1,s.Spine2],neck:s.Neck,head:s.Head,toes:[s["L Toe"],s["R Toe"]]},this.feet.stepped=a=>this.onFoot?.(a)}skeleton;limbs;moves;rider;brolly;onFoot=null;lookYaw=0;lookPitch=0;leanPitch=0;leanRoll=0;talking=0;held=null;mien=new Float32Array(8);jaws;face=new Ol;said=0;reel=null;bike=null;riding={crank:0,lean:0,steer:0,coasting:!0};out=new zt;a=new zt;b=new zt;from=new zt;keep=0;gait;idle;feet=new Kl;moved={yaw:0,x:0,z:0};tilt=new Float32Array([0,0,0,1]);dir=0;twist=0;sole=0;soleAt=NaN;v=0;idleT=0;rest=0;nextVariation=7;act=null;hop=new eh;trunk;leapt={load:0,loads:0,left:0,vy:0,under:0};stage="foot";stageT=0;rise=null;climbW=0;hill=0;heldW=0;heldIs=null;keen=0;look=[0,0];blinkT=2;blinkP=0;eye=[0,0];eyeT=1;aimed=new Float32Array(3);B={};set onSole(e){this.feet.print=e}get sitTravel(){return{down:this.anim.clip(this.g,"sitdown").travel[0],up:this.anim.clip(this.g,"standup").travel[1]}}rnd(){return this.seed=Math.imul(this.seed,1103515245)+12345&2147483647,this.seed/2147483647}play(e,t={}){let n=this.anim.clip(this.g,e);this.act={clip:n,t:t.from??0,rate:t.rate??1,w:0,fadeIn:t.fadeIn??.35,fadeOut:t.fadeOut??.45,peak:t.peak??1,end:t.to??n.duration,arms:0}}hush(){let e=this.act;e&&(e.end=Math.min(e.end,e.t))}get playing(){return this.act?.clip.name??null}astride(e,t){let{feet:n}=this.riding,i=this.feet.print;if(!n||!i)return;let[s,a]=sa[this.g],{J:o}=this.skeleton,l=(s+a)/2*t;for(let c=0;c<2;c++){let h=n[c];if(!h.news)continue;let u=this.limbs.leg[c?"right":"left"],d=u.c*3,f=u.last*3,x=(Math.hypot(o[f]-o[d],o[f+2]-o[d+2])-(a-s)/2)*t;i({x:h.wx-Math.sin(h.wyaw)*x,y:h.wy,z:h.wz-Math.cos(h.wyaw)*x,yaw:h.wyaw,slope:0,half:l,speed:e,left:!c,hard:!1},h.news>0)}}capture(){this.from.copy(this.out),this.keep=1}relocate(e,t){let n=this.from;if(Math.hypot(t[0],t[1],t[2])>3){this.keep=0;return}Bt(e,0,n.q.slice(0,4),0,n.q,0),ht(e,0,n.root,n.root);for(let i=0;i<3;i++)n.root[i]+=t[i]}update(e,t,n){let i=this.anim,s=this.g,a=t.mode==="sit"?"sit":t.mode==="lawn"?"lawn":t.mode==="ride"&&this.bike?"ride":"foot",o=a==="foot";if(a!==this.stage){let ee=this.stage,se=this.stageT;if(e>0&&this.capture(),o||(this.feet.leave(),this.hop.stop()),this.stage=a,this.stageT=0,this.act=null,this.rise=null,a==="ride"&&this.rider.begin(t.speed),o&&ee==="sit"&&se>id*.7){let he=i.clip(s,"standup");this.rise={clip:he,t:0,rate:he.duration/t1,z:-he.travel[1],w:1}}else o&&ee==="lawn"&&se>.8&&!this.reel&&(this.rise={clip:i.clip(s,"rise"),t:0,rate:.8,z:0,w:1})}this.rise&&Math.hypot(n.movedT[0],n.movedT[1],n.movedT[2])>3&&(this.rise=null),this.keep>0&&this.relocate(n.movedQ,n.movedT),this.stageT+=e;let l=t.speed>.12&&t.grounded&&o,c=n.stand.scale,h=o?t.speed:0;this.v=dr(this.v,h,24,e),this.v<.01&&h===0&&(this.v=0);let u=this.v;this.travel(t,n,e);let d=this.hop,f=o&&!t.grounded&&!t.climb,x=this.leapt;x.load=o?t.load??0:0,x.loads=t.loads??0,x.left=(t.left??0)/Math.sqrt(c),x.vy=t.verticalSpeed/c,x.under=(t.under??0)/c;let g=d.advance(e,f,x,h/c,this.limbs);g==="leap"&&(this.gait.w>.05||u>.9)?this.gait.leap():g==="land"&&(this.gait.touch(u/c,d.run),this.feet.touch()),f&&this.gait.fly(e,u/c,x.left),this.hill=dr(this.hill,o&&l?bn(t.grade??0,-.7,.7):0,5,e);let m=this.gait,p=o&&t.grounded&&!t.climb,y=Math.abs(this.dir)>1.9;if(p||!o){let ee=m.advance(e,p?u/c:0,p?t.wish??t.speed:0,(t.stop??.08*u*u)/c,(1-.3*Math.abs(this.hill))*(1-bn((this.feet.lag-.05)*1.7,0,.3)),y,this.feet.behind,Math.abs(t.turnRate),this.feet.span,t.ease??1);ee&&this.onFoot&&m.w>.3&&this.onFoot(ee===1)}let v=m.w;this.idleT=(this.idleT+e)%this.idle.duration,Tt(i,this.idle,this.idleT,this.out,!0),v>.002&&(m.pose(this.a,e),un(this.out,this.a,v));let M=y?Math.atan2(-Math.sin(this.dir),-Math.cos(this.dir)):this.dir,A=bn(M,-1.1,1.1);this.twist=v<.02?A:this.twist+bn(A-this.twist,-5*e,5*e);let _=this.twist*v;if(Math.abs(_)>.01){let ee=this.out;Xe(ee,0,0,_*.8);let se=Math.cos(_*.8),he=Math.sin(_*.8),le=ee.root[0],Se=ee.root[2];ee.root[0]=le*se+Se*he,ee.root[2]=Se*se-le*he;for(let P of["Spine","Spine1","Spine2"])Xe(ee,this.B[P],0,-_*.25)}let E=Math.abs(this.lookYaw)+Math.abs(this.lookPitch)>.004||!!this.moves.target;if(this.keen=dr(this.keen,E?1:0,E?5:2,e),E&&this.act&&r1.has(this.act.clip.name)&&this.act.end>this.act.t&&(this.act.end=this.act.t,this.act.fadeOut=.5),l||!t.grounded||!o||this.rise||this.moves.act||this.moves.works||Math.abs(t.turnRate)>.4){this.rest=0;let ee=this.moves.works&&!l&&t.grounded?.4:.18;this.act&&this.act.fadeOut>ee+.02&&(this.act.end=Math.min(this.act.end,this.act.t),this.act.fadeOut=ee)}else if((this.rest+=e)>this.nextVariation&&!this.act&&!this.held&&!this.brolly.out){let ee=E?s1:i1;this.play(ee[Math.floor(this.rnd()*ee.length)]),this.rest=0,this.nextVariation=9+this.rnd()*12}let R=this.act;if(R){R.t+=e*R.rate;let ee=(R.end-R.t)/R.rate;if(R.w=ee<=0?R.w-e/R.fadeOut:ee<R.fadeOut?Math.min(R.w,Math.max(0,ee/R.fadeOut)):Math.min(1,R.w+e/R.fadeIn),R.arms=R.fadeOut<.2?Math.max(R.w,R.arms-e/.4):R.w,R.arms<=0&&R.t>.05)this.act=null;else{let se=Ct(0,1,R.w)*R.peak,he=Ct(0,1,R.arms)*R.peak;un(this.out,Tt(i,R.clip,R.t,this.a,!0),se),he>se+.002&&un(this.out,this.a,1-(1-he)/(1-se),o1)}}d.pose(this.out,this.limbs,this.trunk,m.front);let w=this.rise;if(w&&(w.t+=e*w.rate,l?w.w-=e/.35:w.t>w.clip.duration-.3*w.rate&&(w.w=Math.min(w.w,Math.max(0,(w.clip.duration-w.t)/(.3*w.rate)))),w.w<=0?this.rise=null:(Tt(i,w.clip,w.t,this.a,!0),this.a.root[2]+=w.z,un(this.out,this.a,Ct(0,1,w.w)))),this.stage==="sit"){let ee=i.clip(s,"sitdown"),se=this.stageT*ee.duration/id,he=Ct(ee.duration*.78,ee.duration,se);Tt(i,ee,se,this.out,!0),he>0&&un(this.out,Tt(i,i.clip(s,"sit"),Math.abs((((this.stageT-id)/36+1)%2+2)%2-1),this.b),he),this.out.root[1]-=X0}else if(this.stage==="lawn"&&this.reel)this.reel(this.out);else if(this.stage==="lawn"){let ee=i.clip(s,"rise"),se=this.stageT*.85,he=Ct(ee.duration-.4,ee.duration+.25,se);he<1&&Tt(i,ee,ee.duration-se,this.out,!0),he>0&&(Tt(i,i.clip(s,"lawn"),this.stageT,this.a,!0),he>=1?this.out.copy(this.a):un(this.out,this.a,he))}else this.stage==="ride"&&this.bike&&(this.rider.advance(e,t.speed,this.riding,1-this.keen),this.rider.pose(this.out,this.bike,this.riding,n.up),this.astride(t.speed,n.stand.scale));if((t.climb||this.climbW>0)&&(this.climbW=t.climb?Math.min(1,this.climbW+e/.12):Math.max(0,this.climbW-e/.25),t.climb&&this.hoist(t.climb)),this.held!==this.heldIs?(this.heldW-=e/.3,this.heldW<=0&&(this.heldW=0,this.heldIs=this.held)):this.held&&this.heldW<1&&(this.heldW=Math.min(1,this.heldW+e/.35)),this.heldIs&&this.heldW>0&&this.stage!=="ride"){let ee=i.clip(s,"text");un(this.out,Tt(i,ee,Math.abs(((this.idleT/ee.duration+1)%2+2)%2-1),this.a),Ct(0,1,this.heldW),Y0)}let S=this.brolly;if(S.advance(e),S.out>0&&this.stage!=="ride"){let ee=i.clip(s,"umbrella");Tt(i,ee,Math.abs(((this.idleT/ee.duration+1)%2+2)%2-1),this.a),un(this.out,this.a,S.lift,j0),un(this.out,this.a,S.fist,a1)}let I=this.moves;I.busy.left=S.out>0||this.stage==="ride",I.busy.right=this.held==="phone"||this.stage==="ride"&&t.speed>.4,this.talking=Math.max(0,this.talking-e),I.advance(e,this.talking>0);let F=!I.idle&&this.climbW<=0;F&&I.body(this.out,this.stage==="foot"?Math.min(1,v*1.4):1,n.aim);let O=t.grounded?1:.3,q=t.across??t.turnRate*u,Y=Ct(2.4,4.4,u),j=.05+.04*Y;this.leanPitch=dr(this.leanPitch,o&&!t.climb?bn((t.along??0)*(y?-.012:.012),-j,j)*O+bn(this.hill*.12,-.05,.08):0,7,e),this.leanRoll=dr(this.leanRoll,o&&!t.climb?bn(Math.atan(q/9.81)*.35,-.055,.055)*Y*O:0,4,e);let z=1-Ct(0,1,this.keep),B=this.leanPitch*z,K=this.leanRoll*z,D=this.lookYaw,b=this.lookPitch,N=6,te=I.target;if(te){let ee=this.aimed,se=this.skeleton.P,he=this.B.Head*3;n.aim(te,ee);let le=ee[0]-se[he],Se=ee[2]-se[he+2];D=Math.atan2(le,Math.max(.05,Se)),b=Math.atan2(se[he+1]+.08-ee[1],Math.max(.2,Math.hypot(le,Se))),N=9}let ne=bn(D-bn(t.turnRate*(l?.1:.08),-.45,.45),-1.25,1.25);this.look[0]=dr(this.look[0],ne,N,e),this.look[1]=dr(this.look[1],bn(b,-.6,.65),N,e),(this.eyeT-=e)<0&&(this.eyeT=.6+this.rnd()*2.4,this.eye[0]=(this.rnd()-.5)*.24,this.eye[1]=(this.rnd()-.5)*.1),(this.blinkT-=e)<0&&(this.blinkT=1.8+this.rnd()*4.5,this.blinkP=1),this.blinkP>0&&(this.blinkP=Math.max(0,this.blinkP-e/.17));let we=this.look[0]*z,X=this.look[1]*z,G=this.B,J=this.out,ve=this.blinkP>0?Math.sin(Math.PI*this.blinkP):0,fe=B*.3+(this.hill>0?this.hill*.2:this.hill*.08)*z;this.keep>0&&(un(J,this.from,Ct(0,1,this.keep)),this.keep=Math.max(0,this.keep-e/n1));let Ee=0,Ue=0;if(this.keen>.01){this.skeleton.solve(J);let ee=this.skeleton.D,se=G.Head*4,he=ee[se],le=ee[se+1],Se=ee[se+2],P=ee[se+3],T=2*(he*Se+le*P),V=2*(le*Se-he*P),ie=1-2*(he*he+le*le);Ee=bn(Math.atan2(T,ie),-1.6,1.6)*this.keen*z,Ue=bn(Math.atan2(-V,Math.hypot(T,ie)),-.6,.6)*this.keen*z}Xe(J,G.Spine1,fe,0),Xe(J,G.Spine2,X*.1,we*.12),Xe(J,G.Spine2,0,0,-K*.2),Xe(J,G.Neck,X*.35-Ue*.4-fe*.5-B*.35+I.head[1]*.4,we*.36-Ee*.45+I.head[0]*.4,I.head[2]*.4-K*.3),Xe(J,G.Head,X*.5-Ue*.6-B*.35+I.head[1]*.6,we*.44-Ee*.55+I.head[0]*.6,I.head[2]*.6-K*.3);let _e=this.eye[0]+bn((ne-we)*.5,-.45,.45),Ne=this.eye[1];this.talking>0&&(this.said+=e),this.face.show(e,this.talking>0,this.said,Math.max(I.smile,this.talking>0?.2:0),Math.max(0,I.brow),Math.max(0,-I.brow),I.open*.6,this.jaws,this.mien,0),Xe(J,G.Jaw,this.face.jaw,0),Xe(J,G.LEye,Ne,_e),Xe(J,G.REye,Ne,_e),Xe(J,G.Lid,ve*this.anim.blink+Ne*.5+.03,0);let L=this.tilt,ce=B/2,xe=K/2;if(L[0]=Math.sin(ce)*Math.cos(xe),L[1]=-Math.sin(ce)*Math.sin(xe),L[2]=Math.cos(ce)*Math.sin(xe),L[3]=Math.cos(ce)*Math.cos(xe),Math.abs(B)+Math.abs(K)>.001&&(Bt(L,0,J.q,0,J.q,0),ht(L,0,J.root,J.root)),this.skeleton.solve(J),this.stage==="sit"&&n.ground){let ee=n.stand,se=ee.x+ee.y*7+ee.z*3;if(this.soleAt!==se){this.soleAt=se;let le=n.ground(ee.x+Math.sin(ee.yaw)*.45,ee.z+Math.cos(ee.yaw)*.45,ee.y+.2)-(ee.y-X0*ee.scale);this.sole=le<-.11||le>.2?0:bn(le,-.08,.15)/ee.scale}let he=this.sole*(1-Ct(0,1,this.keep));Math.abs(he)>.004&&this.limbs.plant(J,he)}this.stage!=="ride"&&S.pose(J,e,u/c,n.stand.yaw),F&&(I.sunk=this.feet.sunk,I.arms(J,this.limbs,n.aim)),this.feet.apply(J,this.limbs,n.stand,n.ground,p,m,this.moved,-t.turnRate,u,t.stop??.08*u*u,L,e,t.later,M*Ct(.15,.45,Math.abs(M)))}travel(e,t,n){let i=this.moved,s=t.movedQ,a=t.movedT,o=t.stand.scale;i.yaw=2*Math.atan2(s[1],s[3]),i.yaw=Math.atan2(Math.sin(i.yaw),Math.cos(i.yaw)),i.x=a[0],i.z=a[2];let l=Math.hypot(a[0],a[2])*o,c=e.speed*n;if(l>3&&this.feet.reset(),n<=0)return;Math.abs(l-c)>.04+c*.6&&(i.yaw=e.turnRate*n,i.x=0,i.z=-c/o);let h=l>.004&&e.speed>.25?Math.atan2(-i.x,-i.z):this.gait.rest>=0&&Math.abs(this.dir)>1.2?this.dir:0,u=Math.atan2(Math.sin(h-this.dir),Math.cos(h-this.dir)),d=Math.abs(e.turnRate)<2.5||e.speed>1.4;this.gait.w<.02?this.dir=d?h:0:(d||Math.abs(h)<1)&&(this.dir+=u*(1-Math.exp(-(Math.abs(u)>1.9?30:9)*n)),this.dir=Math.atan2(Math.sin(this.dir),Math.cos(this.dir))),Math.abs(this.dir)<.004&&(this.dir=0)}hoist(e){let t=this.anim,n=t.clip(this.g,"climb"),i=bn(e.t,0,1),s=this.a,a=this.climbW*(1-Ct(.82,1,i));Tt(t,n,.12+.72*Ct(.05,.95,i),s);let o=this.skeleton.J[1],l=Ct(0,.18,i)*(1-Ct(.2,.42,i)),c=Ct(.35,.75,i);s.root[0]=0,s.root[1]=o*(.96-.14*l)-.34*Ct(.35,.6,i)*(1-Ct(.68,.98,i)),s.root[2]=.02+.1*c*(1-Ct(.8,1,i)),un(this.out,s,a),this.skeleton.solve(this.out);let h=this.limbs,u=this.out,d=Ct(.02,.16,i)*(1-Ct(.6,.78,i))*this.climbW;for(let p of["left","right"]){if(p==="left"&&this.brolly.out>0)continue;let y=p==="left"?1:-1;h.place(u,p,[y*.21,e.ledge+.03,e.ahead+.07],[y*-.15,0,1],[0,-1,0],d,[y*.8,.4,-1],.6),h.grip(u,p,.2,.15,.2,d)}let f=Ct(.38,.6,i)*(1-Ct(.86,1,i))*this.climbW,x=h.leg.right.c*3,g=this.skeleton.J;h.step(u,"right",-.12,e.ledge+g[x+1],e.ahead+.12,f,[-.35,.3,1],.7);let m=Ct(.6,.85,i)*(1-Ct(.9,1,i))*this.climbW;h.step(u,"left",.1,e.ledge+g[x+1],e.ahead+.05,m,[.35,.3,1],.7)}};var{clamp:c1,smoothstep:To,lerp:fr}=Yn,jt=U,bs=sn,ys=Ze,l1=.46;var fi,K0;async function J0(r){for(let e=0;;e++)try{let t=await fetch(r);if(!t.ok||!t.body)throw new Error("Movement data: "+t.status);return new kl(await new Response(t.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer())}catch(t){if(e>1)throw t;await new Promise(n=>setTimeout(n,190))}}function tm(r,e=[]){return K0??=Promise.all([J0(r("motion439.bin")),...e.map(t=>J0(r(t)).catch(()=>{}))]).then(([t,...n])=>{for(let i of n)i&&t.add(i);return fi=t}).catch(t=>{throw K0=void 0,t})}var nm={Jaw:["MJaw"],Lid:["LEyeBlinkTop","REyeBlinkTop"]};for(let r of["L","R"])Object.assign(nm,{[r+" Thumb1"]:[r+"_Finger0"],[r+" Thumb2"]:[r+"_Finger01"],[r+" Index1"]:[r+"_Finger1"],[r+" Index2"]:[r+"_Finger11"],[r+" Mid1"]:[r+"_Finger2",r+"_Finger3",r+"_Finger4"],[r+" Mid2"]:[r+"_Finger21",r+"_Finger31",r+"_Finger41"],[r+" Toe"]:[r+"_Toe0"]});var rd=class{constructor(e,t,n){this.model=e;this.set=t;e.updateMatrixWorld(!0);let i=e.matrixWorld.clone().invert(),s=new Map;e.traverse(d=>{d instanceof qt&&d.skeleton.bones.forEach((f,x)=>{s.has(f)||s.set(f,new ys().multiplyMatrices(i,d.matrixWorld).multiply(d.skeleton.boneInverses[x].clone().invert()))})});let a=new Map;t.bones.forEach((d,f)=>{for(let x of nm[d]??[d.replaceAll(" ","_")])a.set("Bip01_"+x,f)});let o=t.joints[n],l=new Map,c=new jt,h=new jt,u=d=>s.get(d)??new ys().multiplyMatrices(i,d.matrixWorld);e.traverse(d=>{if(!(d instanceof os))return;let f=a.get(d.name)??-1,x=l.get(d.parent)??-1,g={bone:d,from:f,parent:x,rest:new bs,local:new bs,world:new bs,q:d.quaternion.clone(),p:d.position.clone()},m=u(d),p=u(d.parent);m.decompose(c,g.rest,h),x<0&&(g.fixed=new bs,p.decompose(new jt,g.fixed,new jt)),f===0&&(this.pelvis=d,this.root.copy(p).invert());let y=t.bones[f]==="Lid",v=x<0?-1:this.joints[x].from;(y||f>0&&v>=0&&v!==t.parent[f])&&(g.offset=y?c.clone().divideScalar(100).sub(new jt().fromArray(o,f*3)):new jt),s.has(d)&&new ys().copy(p).invert().multiply(m).decompose(d.position,d.quaternion,h),g.local.copy(d.quaternion),l.set(d,this.joints.push(g)-1),a.delete(d.name)}),this.missing=[...a.keys()]}joints=[];pelvis;root=new ys;missing=[];a=new bs;b=new jt;write(e,t){let{a:n,b:i}=this;for(let s of this.joints){let a=s.parent<0?s.fixed:this.joints[s.parent].world;if(s.from<0){s.world.multiplyQuaternions(a,s.local);continue}if(s.world.fromArray(e,s.from*4).multiply(s.rest),s.bone.quaternion.copy(n.copy(a).conjugate()).multiply(s.world),s.offset){let o=this.joints[s.parent].from;i.copy(s.offset).applyQuaternion(n.fromArray(e,s.from*4));for(let l=0;l<3;l++)i.setComponent(l,i.getComponent(l)+t[s.from*3+l]-t[o*3+l]);s.bone.position.copy(i.multiplyScalar(100).applyQuaternion(n.copy(a).conjugate()))}}this.pelvis.position.set(t[0]*100,t[1]*100,t[2]*100).applyMatrix4(this.root)}reset(){for(let{bone:e,q:t,p:n}of this.joints)e.quaternion.copy(t),e.position.copy(n)}keep(){return this.joints.map(e=>[e.bone.quaternion.clone(),e.bone.position.clone()])}blend(e,t){this.joints.forEach(({bone:n},i)=>{n.quaternion.copy(e[i][0].clone().slerp(n.quaternion,t)),n.position.lerpVectors(e[i][1],n.position,t)})}},Eo=(r,e,t=0)=>new Xn({color:r,roughness:e,metalness:t}),zn=(r,e,t=0,n=0,i=0)=>{let s=new nn(r,e);return s.position.set(t,n,i),s.castShadow=!0,s},h1={phone(){let r=new Ht;return r.add(zn(f1,ch),zn(p1,Z0,0,0,.0052)),r},book(){let r=new Ht;for(let e of[1,-1]){let t=zn(m1,u1,e*.079,.004),n=zn(x1,Q0,e*.075,.012);t.rotation.z=n.rotation.z=e*.1,r.add(t,n)}return r},laptop(){let r=new Ht,e=new Ht;return e.position.set(0,.012,.108),e.rotation.x=.3,e.add(zn(y1,$0,0,.104),zn(v1,Z0,0,.104,-.0045)),r.add(zn(g1,$0,0,.007),zn(b1,ch,0,.0148,.028),e),r},cup(){let r=new Ht;return r.add(zn(_1,Q0),zn(M1,d1,0,-.005),zn(S1,ch,0,.066)),r}},ch=Eo(1645090,.45),Z0=new Nn({color:11127004}),u1=Eo(4926840,.76),Q0=Eo(15789023,.86),$0=Eo(11975360,.36,.55),d1=Eo(9068091,.88),f1=new cn(.073,.15,.0095),p1=new ls(.066,.141),m1=new cn(.158,.005,.232),x1=new cn(.148,.014,.22),g1=new cn(.312,.014,.216),b1=new cn(.262,.001,.1),y1=new cn(.312,.206,.007),v1=new ls(.296,.188).rotateY(Math.PI),_1=new vi(.04,.029,.125,14),M1=new vi(.0405,.034,.055,14),S1=new vi(.043,.042,.013,14),w1=new qa(.57,16,5,0,2*Math.PI,0,1.23).scale(1,.56,1).translate(0,-.32,0),A1=new vi(.009,.009,1,6).translate(0,.5,0),T1=[6304092,3688036,10511156,3235931].map(r=>new Xn({color:r,side:pn,roughness:.8})),E1={book:{left:{from:"chest",at:[.115,-.215,.3],fingers:[-.35,.2,1],palm:[-.45,1,-.2],curl:[.25,.35,.4],elbow:[.6,-1,-.2]},right:{from:"chest",at:[-.115,-.215,.3],fingers:[.35,.2,1],palm:[.45,1,-.2],curl:[.25,.35,.4],elbow:[-.6,-1,-.2]},lean:.1,head:[.34,0,0]},laptop:{left:{from:"body",at:[.085,.245,.31],fingers:[-.22,-.12,1],palm:[0,-1,0],curl:[.15,.3,.32],elbow:[.6,-.8,-.3]},right:{from:"body",at:[-.085,.245,.31],fingers:[.22,-.12,1],palm:[0,-1,0],curl:[.15,.3,.32],elbow:[-.6,-.8,-.3]},lean:.14,head:[.3,0,0]},cup:{right:{from:"chest",at:[-.1,-.2,.27],fingers:[.75,.12,.65],palm:[.6,0,-.7],curl:[.4,.5,.55],elbow:[-.5,-1,-.1]}}},lh=class{constructor(e,t,n,i=1){this.group=e;this.model=t;this.seed=i;if(!fi)throw new Error("Movement data has not been loaded");this.sex=n,this.scale=t.scale.y*100,this.animator=new oh(fi,n,!1,1234567+i*7919),this.body=new rd(t,fi,n);let s=new ys,a=new jt;this.inverse=s,this.place={stand:{x:0,y:0,z:0,yaw:0,scale:this.scale},ground:null,up:[0,1,0],movedQ:new Float32Array([0,0,0,1]),movedT:[0,0,0],aim:(o,l)=>{a.set(o.x,o.y,o.z).applyMatrix4(s).divideScalar(this.scale),l[0]=a.x,l[1]=a.y,l[2]=a.z}}}animator;body;sex;ground=null;scale;gesture="rest";place;state={speed:0,grounded:!0,verticalSpeed:0,mode:"walk",turnRate:0};last=new jt(1e9,0,0);spun=new bs;things={};umbrella;plan;busy;clock=0;back;inverse;p=new jt;q=new bs;v=new jt;update(e,t=0,n=0,i="walk"){let{place:s,p:a,q:o,v:l,state:c,last:h,spun:u,animator:d}=this,f=this.scale;this.group.updateWorldMatrix(!0,!1),this.group.matrixWorld.decompose(a,o,l),this.inverse.copy(this.group.matrixWorld).invert(),h.x===1e9&&(h.copy(a),u.copy(o));let x=s.stand;x.x=a.x,x.y=a.y,x.z=a.z,x.yaw=Math.atan2(2*(o.w*o.y+o.x*o.z),1-2*(o.x*o.x+o.y*o.y));let g=o.clone().conjugate();l.copy(h).sub(a).divideScalar(f).applyQuaternion(g).toArray(s.movedT),u.premultiply(g).toArray(s.movedQ),l.set(0,1,0).applyQuaternion(g).toArray(s.up),h.copy(a),u.copy(o),s.ground=this.ground,c.speed=t,c.turnRate=n,c.mode=i,this.clock+=e,this.busy==="laptop"?this.type():this.busy==="cup"&&this.sip(),d.update(e,c,s),this.body.write(d.skeleton.D,d.skeleton.P),this.model.position.z=i==="sit"?(this.back??0)*To(this.clock-this.sat,0,1.9):fr(this.model.position.z,0,1-Math.exp(-e*9)),i!=="sit"&&(this.sat=this.clock),this.carry()}sat=0;settle(e,t=0,n="walk"){this.last.x=1e9;for(let i=0;i<e;i+=.25)this.update(.25,t,0,n)}play(e){let t=this.animator;t.playing!==e&&(t.playing?t.hush():e&&t.play(e,{fadeIn:.4,from:e.startsWith("talk")?this.seed*3.7%12:0}))}converse(e,t=!1){let n=this.animator;e==="talk"?(this.play(this.seed%2?"talk":"talk2"),n.talking=.4,this.gesture="explain"):e==="listen"?(this.play(this.seed%2?"listen":"listen2"),this.gesture="listen",!t&&!n.moves.act&&(this.clock+this.seed*2.3)%11<.12&&n.moves.start(this.seed%3?"nod":"laugh").catch(()=>{})):n.playing&&/^(talk|listen)/.test(n.playing)&&n.hush()}phone(e){this.animator.held=e?"phone":null,this.animator.lookPitch=e?.42:0,e&&(this.gesture="phone")}hold(e){e!==this.busy&&(this.busy=e,this.plan=e&&structuredClone(E1[e]),this.animator.moves.use(this.plan??null))}get holds(){return this.busy}type(){for(let e of["left","right"]){let t=this.clock*(e==="left"?9.1:10.3)+this.seed,n=this.plan[e],i=Math.sin(this.clock*.7+this.seed)>-.55?1:0;n.at[1]=.245+i*.006*Math.sin(t),n.curl[1]=.3+i*.12*Math.sin(t*1.3),n.curl[2]=.32+i*.1*Math.sin(t*.8+2)}}sip(){let e=(this.clock+this.seed*3)%13,t=To(e,1,2.3)*(1-To(e,3.6,4.9)),n=this.plan.right;n.at=[fr(-.1,-.055,t),fr(-.2,.165,t),fr(.27,.2,t)],n.palm=[.6,fr(0,-.12,t),-.7],this.plan.head=[-.12*t,0,0]}hand(e,t=new ys){let n=[0,0,0],i=[0,0,0],s=[0,0,0];this.animator.limbs.palmAt(e,n,i,s);let a=new jt().crossVectors(new jt(...i),new jt(...s)),o=nr(a.toArray(),i,s,new Float32Array(4));return t.compose(new jt(...n).multiplyScalar(this.scale).add(this.model.position),new bs().fromArray(o),new jt(1,1,1))}show(e,t){let n=this.things[e];if(!n){if(!t)return;n=this.things[e]=h1[e](),this.group.add(n)}return n.visible=t,n}carry(){let e=this.animator,t=e.moves,n=this.show("phone",e.held==="phone"&&this.inHand()>.45);if(n?.visible){let{P:h}=e.skeleton,{bones:u}=fi,d=u.indexOf("LEye")*3,f=u.indexOf("REye")*3,x=this.hand("right",sd),g=n.position.set(0,.022,.012).applyMatrix4(x),m=new jt(h[d]+h[f],h[d+1]+h[f+1],h[d+2]+h[f+2]).multiplyScalar(.5*this.scale).add(this.model.position).sub(g).normalize(),p=new jt().setFromMatrixColumn(x,1).multiplyScalar(.8).add(this.v.set(0,.35,.2)),y=new jt().crossVectors(p,m).normalize();n.quaternion.setFromRotationMatrix(em.makeBasis(y,p.crossVectors(m,y),m))}let{busy:i}=this,s=!t.idle,a=this.show("book",this.lap==="book"||i==="book"&&s);if(a&&i==="book"){let h=this.hand("left",sd),u=this.hand("right",em);a.position.setFromMatrixPosition(h).lerp(this.v.setFromMatrixPosition(u),.5),a.position.y+=.012,a.rotation.set(-.5,0,0)}let o=this.show("laptop",this.lap==="laptop"||i==="laptop"&&s);o&&i==="laptop"&&o.position.set(0,.2,.36).multiplyScalar(this.scale);let l=this.show("cup",i==="cup"&&s);if(l?.visible){let h=this.hand("right",sd);l.position.set(0,.02,.042).applyMatrix4(h),l.rotation.x=(this.plan.head?.[0]??0)*5}let c=e.brolly;if(c.seen){if(!this.umbrella){this.umbrella=new Ht;let v=zn(w1,T1[this.seed%4]),M=zn(A1,ch);M.scale.y=c.rod.length+.12,M.position.y=-.12,v.position.y=c.rod.length,this.umbrella.add(v,M),this.group.add(this.umbrella)}let{D:h,P:u,J:d}=e.skeleton,f=e.limbs.arm.left.c,x=this.q.fromArray(h,f*4),g=c.rod,m=this.umbrella.position.set(g.grip[0]-d[f*3],g.grip[1]-d[f*3+1],g.grip[2]-d[f*3+2]).applyQuaternion(x);m.x+=u[f*3],m.y+=u[f*3+1],m.z+=u[f*3+2],m.multiplyScalar(this.scale).add(this.model.position),this.umbrella.quaternion.setFromUnitVectors(C1,this.v.fromArray(g.up).applyQuaternion(x).normalize());let p=fr(.09,1,To(c.open,0,1));this.umbrella.children[0].scale.set(p,fr(1.9,1,To(c.open,0,1)),p)}this.umbrella&&(this.umbrella.visible=c.seen)}inHand(){return this.animator.heldW}lap;lounge(e){let t=fi.clip(this.sex,e),n=this.seed*2.7;this.animator.reel=s=>{Tt(fi,t,Yn.pingpong(this.clock+n,t.duration),s,!0)},this.lap=e==="crossread"?"book":e==="crosstype"?"laptop":void 0,this.gesture=e==="crossread"?"read":e==="crosstype"?"laptop":"rest";let i=this.lap&&this.show(this.lap,!0);i&&(i.position.set(0,e==="crossread"?.2125:.198,e==="crossread"?.251:.222).multiplyScalar(this.scale),i.rotation.x=e==="crossread"?-.6:0)}follow(e,t){let n=fi.clip(this.sex,e);this.animator.reel=i=>{Tt(fi,n,c1(t(),0,n.duration),i,!0)}}lean(e){if(this.back!==void 0)return;let{group:t,model:n,animator:{skeleton:i}}=this,s=t.position.clone(),a=t.quaternion.clone(),o=t.parent;o?.remove(t),t.position.set(0,0,0),t.quaternion.identity(),n.position.z=0,t.updateMatrixWorld(!0);let l=Tt(fi,fi.clip(this.sex,"sit"),.5,new zt);l.root[1]-=l1,i.solve(l),this.body.write(i.D,i.P),e(n),this.back=n.position.z,n.position.z=0,t.position.copy(s),t.quaternion.copy(a),o?.add(t)}},C1=new jt(0,1,0),sd=new ys,em=new ys;function ad(r,e){if(e===du)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),r;if(e===Kr||e===oo){let t=r.getIndex();if(t===null){let a=[],o=r.getAttribute("position");if(o!==void 0){for(let l=0;l<o.count;l++)a.push(l);r.setIndex(a),t=r.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),r}let n=t.count-2,i=[];if(e===Kr)for(let a=1;a<=n;a++)i.push(t.getX(0)),i.push(t.getX(a)),i.push(t.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(i.push(t.getX(a)),i.push(t.getX(a+1)),i.push(t.getX(a+2))):(i.push(t.getX(a+2)),i.push(t.getX(a+1)),i.push(t.getX(a)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let s=r.clone();return s.setIndex(i),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),r}var hh=class extends wi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new fd(t)}),this.register(function(t){return new pd(t)}),this.register(function(t){return new Sd(t)}),this.register(function(t){return new wd(t)}),this.register(function(t){return new Ad(t)}),this.register(function(t){return new xd(t)}),this.register(function(t){return new gd(t)}),this.register(function(t){return new bd(t)}),this.register(function(t){return new yd(t)}),this.register(function(t){return new dd(t)}),this.register(function(t){return new vd(t)}),this.register(function(t){return new md(t)}),this.register(function(t){return new Md(t)}),this.register(function(t){return new _d(t)}),this.register(function(t){return new hd(t)}),this.register(function(t){return new Td(t)}),this.register(function(t){return new Ed(t)})}load(e,t,n,i){let s=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let c=Hi.extractUrlBase(e);a=Hi.resolveURL(c,this.path)}else a=Hi.extractUrlBase(e);this.manager.itemStart(e);let o=function(c){i?i(c):console.error(c),s.manager.itemError(e),s.manager.itemEnd(e)},l=new Wr(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{s.parse(c,a,function(h){t(h),s.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let s,a={},o={},l=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===om){try{a[rt.KHR_BINARY_GLTF]=new Cd(e)}catch(u){i&&i(u);return}s=JSON.parse(a[rt.KHR_BINARY_GLTF].content)}else s=JSON.parse(l.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Nd(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,a[u.name]=!0}if(s.extensionsUsed)for(let h=0;h<s.extensionsUsed.length;++h){let u=s.extensionsUsed[h],d=s.extensionsRequired||[];switch(u){case rt.KHR_MATERIALS_UNLIT:a[u]=new ud;break;case rt.KHR_DRACO_MESH_COMPRESSION:a[u]=new Rd(s,this.dracoLoader);break;case rt.KHR_TEXTURE_TRANSFORM:a[u]=new Pd;break;case rt.KHR_MESH_QUANTIZATION:a[u]=new Id;break;default:d.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,s){n.parse(e,t,i,s)})}};function R1(){let r={};return{get:function(e){return r[e]},add:function(e,t){r[e]=t},remove:function(e){delete r[e]},removeAll:function(){r={}}}}var rt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},hd=class{constructor(e){this.parser=e,this.name=rt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let s=t[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let s=t.json,l=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e],c,h=new He(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],on);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new hs(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new $a(h),c.distance=u;break;case"spot":c=new Qa(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Ii(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),i=Promise.resolve(c),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,s=n.json.nodes[e],o=(s.extensions&&s.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(t.cache,o,l)})}},ud=class{constructor(){this.name=rt.KHR_MATERIALS_UNLIT}getMaterialType(){return Nn}extendParams(e,t,n){let i=[];e.color=new He(1,1,1),e.opacity=1;let s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){let a=s.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],on),e.opacity=a[3]}s.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",s.baseColorTexture,Ot))}return Promise.all(i)}},dd=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=i.extensions[this.name].emissiveStrength;return s!==void 0&&(t.emissiveIntensity=s),Promise.resolve()}},fd=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Tn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],a=i.extensions[this.name];if(a.clearcoatFactor!==void 0&&(t.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(s.push(n.assignTexture(t,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){let o=a.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Be(o,o)}return Promise.all(s)}},pd=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Tn}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=i.extensions[this.name];return t.dispersion=s.dispersion!==void 0?s.dispersion:0,Promise.resolve()}},md=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Tn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],a=i.extensions[this.name];return a.iridescenceFactor!==void 0&&(t.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(t.iridescenceIOR=a.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(s)}},xd=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Tn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[];t.sheenColor=new He(0,0,0),t.sheenRoughness=0,t.sheen=1;let a=i.extensions[this.name];if(a.sheenColorFactor!==void 0){let o=a.sheenColorFactor;t.sheenColor.setRGB(o[0],o[1],o[2],on)}return a.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&s.push(n.assignTexture(t,"sheenColorMap",a.sheenColorTexture,Ot)),a.sheenRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(s)}},gd=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Tn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],a=i.extensions[this.name];return a.transmissionFactor!==void 0&&(t.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&s.push(n.assignTexture(t,"transmissionMap",a.transmissionTexture)),Promise.all(s)}},bd=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Tn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],a=i.extensions[this.name];t.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&s.push(n.assignTexture(t,"thicknessMap",a.thicknessTexture)),t.attenuationDistance=a.attenuationDistance||1/0;let o=a.attenuationColor||[1,1,1];return t.attenuationColor=new He().setRGB(o[0],o[1],o[2],on),Promise.all(s)}},yd=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Tn}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=i.extensions[this.name];return t.ior=s.ior!==void 0?s.ior:1.5,Promise.resolve()}},vd=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Tn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],a=i.extensions[this.name];t.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&s.push(n.assignTexture(t,"specularIntensityMap",a.specularTexture));let o=a.specularColorFactor||[1,1,1];return t.specularColor=new He().setRGB(o[0],o[1],o[2],on),a.specularColorTexture!==void 0&&s.push(n.assignTexture(t,"specularColorMap",a.specularColorTexture,Ot)),Promise.all(s)}},_d=class{constructor(e){this.parser=e,this.name=rt.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Tn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],a=i.extensions[this.name];return t.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&s.push(n.assignTexture(t,"bumpMap",a.bumpTexture)),Promise.all(s)}},Md=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Tn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],a=i.extensions[this.name];return a.anisotropyStrength!==void 0&&(t.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(t.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&s.push(n.assignTexture(t,"anisotropyMap",a.anisotropyTexture)),Promise.all(s)}},Sd=class{constructor(e){this.parser=e,this.name=rt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let s=i.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,a)}},wd=class{constructor(e){this.parser=e,this.name=rt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,i=n.json,s=i.textures[e];if(!s.extensions||!s.extensions[t])return null;let a=s.extensions[t],o=i.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}},Ad=class{constructor(e){this.parser=e,this.name=rt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,i=n.json,s=i.textures[e];if(!s.extensions||!s.extensions[t])return null;let a=s.extensions[t],o=i.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}},Td=class{constructor(e){this.name=rt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],s=this.parser.getDependency("buffer",i.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(o){let l=i.byteOffset||0,c=i.byteLength||0,h=i.count,u=i.byteStride,d=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,u,d,i.mode,i.filter).then(function(f){return f.buffer}):a.ready.then(function(){let f=new ArrayBuffer(h*u);return a.decodeGltfBuffer(new Uint8Array(f),h,u,d,i.mode,i.filter),f})})}else return null}},Ed=class{constructor(e){this.name=rt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let c of i.primitives)if(c.mode!==$n.TRIANGLES&&c.mode!==$n.TRIANGLE_STRIP&&c.mode!==$n.TRIANGLE_FAN&&c.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],l={};for(let c in a)o.push(this.parser.getDependency("accessor",a[c]).then(h=>(l[c]=h,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],d=c[0].count,f=[];for(let x of u){let g=new Ze,m=new U,p=new sn,y=new U(1,1,1),v=new Ua(x.geometry,x.material,d);for(let M=0;M<d;M++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,M),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,M),l.SCALE&&y.fromBufferAttribute(l.SCALE,M),v.setMatrixAt(M,g.compose(m,p,y));for(let M in l)if(M==="_COLOR_0"){let A=l[M];v.instanceColor=new cs(A.array,A.itemSize,A.normalized)}else M!=="TRANSLATION"&&M!=="ROTATION"&&M!=="SCALE"&&x.geometry.setAttribute(M,l[M]);Rt.prototype.copy.call(v,x),this.parser.assignFinalMaterial(v),f.push(v)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}},om="glTF",Co=12,im={JSON:1313821514,BIN:5130562},Cd=class{constructor(e){this.name=rt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Co),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==om)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-Co,s=new DataView(e,Co),a=0;for(;a<i;){let o=s.getUint32(a,!0);a+=4;let l=s.getUint32(a,!0);if(a+=4,l===im.JSON){let c=new Uint8Array(e,Co+a,o);this.content=n.decode(c)}else if(l===im.BIN){let c=Co+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Rd=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=rt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,s=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(let h in a){let u=Fd[h]||h.toLowerCase();o[u]=a[h]}for(let h in e.attributes){let u=Fd[h]||h.toLowerCase();if(a[h]!==void 0){let d=n.accessors[e.attributes[h]],f=da[d.componentType];c[u]=f.name,l[u]=d.normalized===!0}}return t.getDependency("bufferView",s).then(function(h){return new Promise(function(u,d){i.decodeDracoFile(h,function(f){for(let x in f.attributes){let g=f.attributes[x],m=l[x];m!==void 0&&(g.normalized=m)}u(f)},o,c,on,d)})})}},Pd=class{constructor(){this.name=rt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},Id=class{constructor(){this.name=rt.KHR_MESH_QUANTIZATION}},uh=class extends zi{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i*3+i;for(let a=0;a!==i;a++)t[a]=n[s+a];return t}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,h=i-t,u=(n-t)/h,d=u*u,f=d*u,x=e*c,g=x-c,m=-2*f+3*d,p=f-d,y=1-m,v=p-d+u;for(let M=0;M!==o;M++){let A=a[g+M+o],_=a[g+M+l]*h,E=a[x+M+o],R=a[x+M]*h;s[M]=y*A+v*_+m*E+p*R}return s}},P1=new sn,Ld=class extends uh{interpolate_(e,t,n,i){let s=super.interpolate_(e,t,n,i);return P1.fromArray(s).normalize().toArray(s),s}},$n={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},da={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},sm={9728:rn,9729:an,9984:Bc,9985:qr,9986:Xs,9987:li},rm={33071:Hn,33648:Ir,10497:gi},od={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Fd={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},vs={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},I1={CUBICSPLINE:void 0,LINEAR:Fs,STEP:Ls},cd={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function L1(r){return r.DefaultMaterial===void 0&&(r.DefaultMaterial=new Xn({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:oi})),r.DefaultMaterial}function pr(r,e,t){for(let n in t.extensions)r[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Ii(r,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(r.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function F1(r,e,t){let n=!1,i=!1,s=!1;for(let c=0,h=e.length;c<h;c++){let u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(s=!0),n&&i&&s)break}if(!n&&!i&&!s)return Promise.resolve(r);let a=[],o=[],l=[];for(let c=0,h=e.length;c<h;c++){let u=e[c];if(n){let d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):r.attributes.position;a.push(d)}if(i){let d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):r.attributes.normal;o.push(d)}if(s){let d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):r.attributes.color;l.push(d)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],d=c[2];return n&&(r.morphAttributes.position=h),i&&(r.morphAttributes.normal=u),s&&(r.morphAttributes.color=d),r.morphTargetsRelative=!0,r})}function D1(r,e){if(r.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)r.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(r.morphTargetInfluences.length===t.length){r.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)r.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function N1(r){let e,t=r.extensions&&r.extensions[rt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+ld(t.attributes):e=r.indices+":"+ld(r.attributes)+":"+r.mode,r.targets!==void 0)for(let n=0,i=r.targets.length;n<i;n++)e+=":"+ld(r.targets[n]);return e}function ld(r){let e="",t=Object.keys(r).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+r[t[n]]+";";return e}function Dd(r){switch(r){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function U1(r){return r.search(/\.jpe?g($|\?)/i)>0||r.search(/^data\:image\/jpeg/)===0?"image/jpeg":r.search(/\.webp($|\?)/i)>0||r.search(/^data\:image\/webp/)===0?"image/webp":r.search(/\.ktx2($|\?)/i)>0||r.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var k1=new Ze,Nd=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new R1,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,s=!1,a=-1;if(typeof navigator<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let l=o.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,s=o.indexOf("Firefox")>-1,a=s?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||s&&a<98?this.textureLoader=new Vs(this.options.manager):this.textureLoader=new eo(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Wr(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][i.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:i.asset,parser:n,userData:{}};return pr(s,o,i),Ii(o,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(let l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,s=t.length;i<s;i++){let a=t[i].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let i=0,s=e.length;i<s;i++){let a=e[i];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),s=(a,o)=>{let l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(let[c,h]of a.children.entries())s(h,o.children[c])};return s(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let s=e(t[i]);s&&n.push(s)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":i=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(s,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[rt.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(s,a){n.load(Hi.resolveURL(t.uri,i.path),s,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,s=t.byteOffset||0;return n.slice(s,s+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let a=od[i.type],o=da[i.componentType],l=i.normalized===!0,c=new o(i.count*a);return Promise.resolve(new Wt(c,a,l))}let s=[];return i.bufferView!==void 0?s.push(this.getDependency("bufferView",i.bufferView)):s.push(null),i.sparse!==void 0&&(s.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(s).then(function(a){let o=a[0],l=od[i.type],c=da[i.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,d=i.byteOffset||0,f=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,x=i.normalized===!0,g,m;if(f&&f!==u){let p=Math.floor(d/f),y="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count,v=t.cache.get(y);v||(g=new c(o,p*f,i.count*f/h),v=new Or(g,f/h),t.cache.add(y,v)),m=new Br(v,l,d%f/h,x)}else o===null?g=new c(i.count*l):g=new c(o,d,i.count*l),m=new Wt(g,l,x);if(i.sparse!==void 0){let p=od.SCALAR,y=da[i.sparse.indices.componentType],v=i.sparse.indices.byteOffset||0,M=i.sparse.values.byteOffset||0,A=new y(a[1],v,i.sparse.count*p),_=new c(a[2],M,i.sparse.count*l);o!==null&&(m=new Wt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let E=0,R=A.length;E<R;E++){let w=A[E];if(m.setX(w,_[E*l]),l>=2&&m.setY(w,_[E*l+1]),l>=3&&m.setZ(w,_[E*l+2]),l>=4&&m.setW(w,_[E*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=x}return m})}loadTexture(e){let t=this.json,n=this.options,s=t.textures[e].source,a=t.images[s],o=this.textureLoader;if(a.uri){let l=n.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,s,o)}loadTextureImage(e,t,n){let i=this,s=this.json,a=s.textures[e],o=s.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let d=(s.samplers||{})[a.sampler]||{};return h.magFilter=sm[d.magFilter]||an,h.minFilter=sm[d.minFilter]||li,h.wrapS=rm[d.wrapS]||gi,h.wrapT=rm[d.wrapT]||gi,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==rn&&h.minFilter!==an,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,i=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let a=i.images[e],o=self.URL||self.webkitURL,l=a.uri||"",c=!1;if(a.bufferView!==void 0)l=n.getDependency("bufferView",a.bufferView).then(function(u){c=!0;let d=new Blob([u],{type:a.mimeType});return l=o.createObjectURL(d),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(l).then(function(u){return new Promise(function(d,f){let x=d;t.isImageBitmapLoader===!0&&(x=function(g){let m=new Yt(g);m.needsUpdate=!0,d(m)}),t.load(Hi.resolveURL(u,s.path),x,void 0,f)})}).then(function(u){return c===!0&&o.revokeObjectURL(l),Ii(u,a),u.userData.mimeType=a.mimeType||U1(a.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,i){let s=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),s.extensions[rt.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[rt.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let l=s.associations.get(a);a=s.extensions[rt.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),s.associations.set(a,l)}}return i!==void 0&&(a.colorSpace=i),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new Hr,An.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new Gr,An.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(i||s||a){let o="ClonedMaterial:"+n.uuid+":";i&&(o+="derivative-tangents:"),s&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),s&&(l.vertexColors=!0),a&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return Xn}loadMaterial(e){let t=this,n=this.json,i=this.extensions,s=n.materials[e],a,o={},l=s.extensions||{},c=[];if(l[rt.KHR_MATERIALS_UNLIT]){let u=i[rt.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),c.push(u.extendParams(o,s,t))}else{let u=s.pbrMetallicRoughness||{};if(o.color=new He(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;o.color.setRGB(d[0],d[1],d[2],on),o.opacity=d[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",u.baseColorTexture,Ot)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,o)})))}s.doubleSided===!0&&(o.side=pn);let h=s.alphaMode||cd.OPAQUE;if(h===cd.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===cd.MASK&&(o.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&a!==Nn&&(c.push(t.assignTexture(o,"normalMap",s.normalTexture)),o.normalScale=new Be(1,1),s.normalTexture.scale!==void 0)){let u=s.normalTexture.scale;o.normalScale.set(u,u)}if(s.occlusionTexture!==void 0&&a!==Nn&&(c.push(t.assignTexture(o,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&a!==Nn){let u=s.emissiveFactor;o.emissive=new He().setRGB(u[0],u[1],u[2],on)}return s.emissiveTexture!==void 0&&a!==Nn&&c.push(t.assignTexture(o,"emissiveMap",s.emissiveTexture,Ot)),Promise.all(c).then(function(){let u=new a(o);return s.name&&(u.name=s.name),Ii(u,s),t.associations.set(u,{materials:e}),s.extensions&&pr(i,u,s),u})}createUniqueName(e){let t=_t.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function s(o){return n[rt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return am(l,o,t)})}let a=[];for(let o=0,l=e.length;o<l;o++){let c=e[o],h=N1(c),u=i[h];if(u)a.push(u.promise);else{let d;c.extensions&&c.extensions[rt.KHR_DRACO_MESH_COMPRESSION]?d=s(c):d=am(new Dt,c,t),i[h]={primitive:c,promise:d},a.push(d)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,i=this.extensions,s=n.meshes[e],a=s.primitives,o=[];for(let l=0,c=a.length;l<c;l++){let h=a[l].material===void 0?L1(this.cache):this.getDependency("material",a[l].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let f=0,x=h.length;f<x;f++){let g=h[f],m=a[f],p,y=c[f];if(m.mode===$n.TRIANGLES||m.mode===$n.TRIANGLE_STRIP||m.mode===$n.TRIANGLE_FAN||m.mode===void 0)p=s.isSkinnedMesh===!0?new qt(g,y):new nn(g,y),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===$n.TRIANGLE_STRIP?p.geometry=ad(p.geometry,oo):m.mode===$n.TRIANGLE_FAN&&(p.geometry=ad(p.geometry,Kr));else if(m.mode===$n.LINES)p=new ka(g,y);else if(m.mode===$n.LINE_STRIP)p=new Os(g,y);else if(m.mode===$n.LINE_LOOP)p=new Oa(g,y);else if(m.mode===$n.POINTS)p=new Ba(g,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&D1(p,s),p.name=t.createUniqueName(s.name||"mesh_"+e),Ii(p,s),m.extensions&&pr(i,p,m),t.assignFinalMaterial(p),u.push(p)}for(let f=0,x=u.length;f<x;f++)t.associations.set(u[f],{meshes:e,primitives:f});if(u.length===1)return s.extensions&&pr(i,u[0],s),u[0];let d=new Ht;s.extensions&&pr(i,d,s),t.associations.set(d,{meshes:e});for(let f=0,x=u.length;f<x;f++)d.add(u[f]);return d})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Gt(Yn.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new Hs(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Ii(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,s=t.joints.length;i<s;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let s=i.pop(),a=i,o=[],l=[];for(let c=0,h=a.length;c<h;c++){let u=a[c];if(u){o.push(u);let d=new Ze;s!==null&&d.fromArray(s.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new ks(o,l)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],s=i.name?i.name:"animation_"+e,a=[],o=[],l=[],c=[],h=[];for(let u=0,d=i.channels.length;u<d;u++){let f=i.channels[u],x=i.samplers[f.sampler],g=f.target,m=g.node,p=i.parameters!==void 0?i.parameters[x.input]:x.input,y=i.parameters!==void 0?i.parameters[x.output]:x.output;g.node!==void 0&&(a.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",y)),c.push(x),h.push(g))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let d=u[0],f=u[1],x=u[2],g=u[3],m=u[4],p=[];for(let v=0,M=d.length;v<M;v++){let A=d[v],_=f[v],E=x[v],R=g[v],w=m[v];if(A===void 0)continue;A.updateMatrix&&A.updateMatrix();let S=n._createAnimationTracks(A,_,E,R,w);if(S)for(let I=0;I<S.length;I++)p.push(S[I])}let y=new zs(s,void 0,p);return Ii(y,i),y})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(s){let a=n._getNodeRef(n.meshCache,i.mesh,s);return i.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=i.weights.length;l<c;l++)o.morphTargetInfluences[l]=i.weights[l]}),a})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],s=n._loadNodeShallow(e),a=[],o=i.children||[];for(let c=0,h=o.length;c<h;c++)a.push(n.getDependency("node",o[c]));let l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([s,Promise.all(a),l]).then(function(c){let h=c[0],u=c[1],d=c[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,k1)});for(let f=0,x=u.length;f<x;f++)h.add(u[f]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let s=t.nodes[e],a=s.name?i.createUniqueName(s.name):"",o=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),s.camera!==void 0&&o.push(i.getDependency("camera",s.camera).then(function(c){return i._getNodeRef(i.cameraCache,s.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let h;if(s.isBone===!0?h=new os:c.length>1?h=new Ht:c.length===1?h=c[0]:h=new Rt,h!==c[0])for(let u=0,d=c.length;u<d;u++)h.add(c[u]);if(s.name&&(h.userData.name=s.name,h.name=a),Ii(h,s),s.extensions&&pr(n,h,s),s.matrix!==void 0){let u=new Ze;u.fromArray(s.matrix),h.applyMatrix4(u)}else s.translation!==void 0&&h.position.fromArray(s.translation),s.rotation!==void 0&&h.quaternion.fromArray(s.rotation),s.scale!==void 0&&h.scale.fromArray(s.scale);if(!i.associations.has(h))i.associations.set(h,{});else if(s.mesh!==void 0&&i.meshCache.refs[s.mesh]>1){let u=i.associations.get(h);i.associations.set(h,{...u})}return i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,s=new Ht;n.name&&(s.name=i.createUniqueName(n.name)),Ii(s,n),n.extensions&&pr(t,s,n);let a=n.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(i.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let h=0,u=l.length;h<u;h++)s.add(l[h]);let c=h=>{let u=new Map;for(let[d,f]of i.associations)(d instanceof An||d instanceof Yt)&&u.set(d,f);return h.traverse(d=>{let f=i.associations.get(d);f!=null&&u.set(d,f)}),u};return i.associations=c(s),s})}_createAnimationTracks(e,t,n,i,s){let a=[],o=e.name?e.name:e.uuid,l=[];vs[s.path]===vs.weights?e.traverse(function(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}):l.push(o);let c;switch(vs[s.path]){case vs.weights:c=_i;break;case vs.rotation:c=Mi;break;case vs.translation:case vs.scale:c=Si;break;default:switch(n.itemSize){case 1:c=_i;break;case 2:case 3:default:c=Si;break}break}let h=i.interpolation!==void 0?I1[i.interpolation]:Fs,u=this._getArrayFromAccessor(n);for(let d=0,f=l.length;d<f;d++){let x=new c(l[d]+"."+vs[s.path],t.array,u,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(x),a.push(x)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Dd(t.constructor),i=new Float32Array(t.length);for(let s=0,a=t.length;s<a;s++)i[s]=t[s]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof Mi?Ld:uh;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function O1(r,e,t){let n=e.attributes,i=new Dn;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(i.set(new U(l[0],l[1],l[2]),new U(c[0],c[1],c[2])),o.normalized){let h=Dd(da[o.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let s=e.targets;if(s!==void 0){let o=new U,l=new U;for(let c=0,h=s.length;c<h;c++){let u=s[c];if(u.POSITION!==void 0){let d=t.json.accessors[u.POSITION],f=d.min,x=d.max;if(f!==void 0&&x!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(x[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(x[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(x[2]))),d.normalized){let g=Dd(da[d.componentType]);l.multiplyScalar(g)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(o)}r.boundingBox=i;let a=new Kt;i.getCenter(a.center),a.radius=i.min.distanceTo(i.max)/2,r.boundingSphere=a}function am(r,e,t){let n=e.attributes,i=[];function s(a,o){return t.getDependency("accessor",a).then(function(l){r.setAttribute(o,l)})}for(let a in n){let o=Fd[a]||a.toLowerCase();o in r.attributes||i.push(s(n[a],o))}if(e.indices!==void 0&&!r.index){let a=t.getDependency("accessor",e.indices).then(function(o){r.setIndex(o)});i.push(a)}return ot.workingColorSpace!==on&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ot.workingColorSpace}" not supported.`),Ii(r,e),O1(r,e,t),Promise.all(i).then(function(){return e.targets!==void 0?F1(r,e.targets,t):r})}var cm=(function(){var r="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuikqbeeedddillviebeoweuec:q:Odkr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbol79IV9Rbrq;w8Wqdbk;esezu8Jjjjjbcj;eb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Radz1jjjbhwcj;abad9Uc;WFbGgocjdaocjd6EhDaicefhocbhqdnindndndnaeaq9nmbaDaeaq9RaqaDfae6Egkcsfglcl4cifcd4hxalc9WGgmTmecbhPawcjdfhsaohzinaraz9Rax6mvarazaxfgo9RcK6mvczhlcbhHinalgic9WfgOawcj;cbffhldndndndndnazaOco4fRbbaHcoG4ciGPlbedibkal9cb83ibalcwf9cb83ibxikalaoRblaoRbbgOco4gAaAciSgAE86bbawcj;cbfaifglcGfaoclfaAfgARbbaOcl4ciGgCaCciSgCE86bbalcVfaAaCfgARbbaOcd4ciGgCaCciSgCE86bbalc7faAaCfgARbbaOciGgOaOciSgOE86bbalctfaAaOfgARbbaoRbegOco4gCaCciSgCE86bbalc91faAaCfgARbbaOcl4ciGgCaCciSgCE86bbalc4faAaCfgARbbaOcd4ciGgCaCciSgCE86bbalc93faAaCfgARbbaOciGgOaOciSgOE86bbalc94faAaOfgARbbaoRbdgOco4gCaCciSgCE86bbalc95faAaCfgARbbaOcl4ciGgCaCciSgCE86bbalc96faAaCfgARbbaOcd4ciGgCaCciSgCE86bbalc97faAaCfgARbbaOciGgOaOciSgOE86bbalc98faAaOfgORbbaoRbigoco4gAaAciSgAE86bbalc99faOaAfgORbbaocl4ciGgAaAciSgAE86bbalc9:faOaAfgORbbaocd4ciGgAaAciSgAE86bbalcufaOaAfglRbbaociGgoaociSgoE86bbalaofhoxdkalaoRbwaoRbbgOcl4gAaAcsSgAE86bbawcj;cbfaifglcGfaocwfaAfgARbbaOcsGgOaOcsSgOE86bbalcVfaAaOfgORbbaoRbegAcl4gCaCcsSgCE86bbalc7faOaCfgORbbaAcsGgAaAcsSgAE86bbalctfaOaAfgORbbaoRbdgAcl4gCaCcsSgCE86bbalc91faOaCfgORbbaAcsGgAaAcsSgAE86bbalc4faOaAfgORbbaoRbigAcl4gCaCcsSgCE86bbalc93faOaCfgORbbaAcsGgAaAcsSgAE86bbalc94faOaAfgORbbaoRblgAcl4gCaCcsSgCE86bbalc95faOaCfgORbbaAcsGgAaAcsSgAE86bbalc96faOaAfgORbbaoRbvgAcl4gCaCcsSgCE86bbalc97faOaCfgORbbaAcsGgAaAcsSgAE86bbalc98faOaAfgORbbaoRbogAcl4gCaCcsSgCE86bbalc99faOaCfgORbbaAcsGgAaAcsSgAE86bbalc9:faOaAfgORbbaoRbrgocl4gAaAcsSgAE86bbalcufaOaAfglRbbaocsGgoaocsSgoE86bbalaofhoxekalao8Pbb83bbalcwfaocwf8Pbb83bbaoczfhokdnaiam9pmbaHcdfhHaiczfhlarao9RcL0mekkaiam6mvaoTmvdnakTmbawaPfRbbhHawcj;cbfhlashiakhOinaialRbbgzce4cbazceG9R7aHfgH86bbaiadfhialcefhlaOcufgOmbkkascefhsaohzaPcefgPad9hmbxikkcbc99arao9Radcaadca0ESEhoxlkaoaxad2fhCdnakmbadhlinaoTmlarao9Rax6mlaoaxfhoalcufglmbkaChoxekcbhmawcjdfhAinarao9Rax6miawamfRbbhHawcj;cbfhlaAhiakhOinaialRbbgzce4cbazceG9R7aHfgH86bbaiadfhialcefhlaOcufgOmbkaAcefhAaoaxfhoamcefgmad9hmbkaChokabaqad2fawcjdfakad2z1jjjb8Aawawcjdfakcufad2fadz1jjjb8Aakaqfhqaombkc9:hoxekc9:hokavcj;ebf8Kjjjjbaok;cseHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:jjjjb8AavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhDaicefgqarfhidnaeTmbcmcsawceSEhkcbhxcbhmcbhPcbhwcbhlindnaiaD9nmbc9:hoxikdndnaqRbbgoc;Ve0mbavc;abfalaocu7gscl4fcsGcitfgzydlhrazydbhzdnaocsGgHak9pmbavawasfcsGcdtfydbaxaHEhoaHThsdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkaxasfhxcdhHavawcdtfaoBdbawasfhwcehsalhOxdkdndnaHcsSmbaHc987aHamffcefhoxekaicefhoai8SbbgHcFeGhsdndnaHcu9mmbaohixekaicvfhiascFbGhscrhHdninao8SbbgOcFbGaHtasVhsaOcu9kmeaocefhoaHcrfgHc8J9hmbxdkkaocefhikasce4cbasceG9R7amfhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhHavawcdtfaoBdbcehsawcefhwalhOaohmxekdnaocpe0mbaxcefgHavawaDaocsGfRbbgocl49RcsGcdtfydbaocz6gzEhravawao9RcsGcdtfydbaHazfgAaocsGgHEhoaHThCdndnadcd9hmbabaPcetfgHax87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHaxBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfaxBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgOaxBdlaOarBdbavawazfgwcsGcdtfaoBdbalcefcsGhOawaCfhwaxhzaAaCfhxxekaxcbaiRbbgOEgzaoc;:eSgHfhraOcsGhCaOcl4hAdndnaOcs0mbarcefhoxekarhoavawaA9RcsGcdtfydbhrkdndnaCmbaocefhxxekaohxavawaO9RcsGcdtfydbhokdndnaHTmbaicefhHxekaicdfhHai8SbegscFeGhzdnascu9kmbaicofhXazcFbGhzcrhidninaH8SbbgscFbGaitazVhzascu9kmeaHcefhHaicrfgic8J9hmbkaXhHxekaHcefhHkazce4cbazceG9R7amfgmhzkdndnaAcsSmbaHhsxekaHcefhsaH8SbbgicFeGhrdnaicu9kmbaHcvfhXarcFbGhrcrhidninas8SbbgHcFbGaitarVhraHcu9kmeascefhsaicrfgic8J9hmbkaXhsxekascefhskarce4cbarceG9R7amfgmhrkdndnaCcsSmbashixekascefhias8SbbgocFeGhHdnaocu9kmbascvfhXaHcFbGhHcrhodninai8SbbgscFbGaotaHVhHascu9kmeaicefhiaocrfgoc8J9hmbkaXhixekaicefhikaHce4cbaHceG9R7amfgmhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfazBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgXazBdlaXarBdbavawaOcz6aAcsSVfgwcsGcdtfaoBdbawaCTaCcsSVfhwalcefcsGhOkaqcefhqavc;abfaOcitfgOarBdlaOaoBdbavc;abfalasfcsGcitfgraoBdlarazBdbawcsGhwalaHfcsGhlaPcifgPae6mbkkcbc99aiaDSEhokavc;aef8Kjjjjbaok:flevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk;oiliui99iue99dnaeTmbcbhiabhlindndnJ;Zl81Zalcof8UebgvciV:Y:vgoal8Ueb:YNgrJb;:FSNJbbbZJbbb:;arJbbbb9GEMgw:lJbbb9p9DTmbaw:OhDxekcjjjj94hDkalclf8Uebhqalcdf8UebhkabaiavcefciGfcetfaD87ebdndnaoak:YNgwJb;:FSNJbbbZJbbb:;awJbbbb9GEMgx:lJbbb9p9DTmbax:OhDxekcjjjj94hDkabaiavciGfgkcd7cetfaD87ebdndnaoaq:YNgoJb;:FSNJbbbZJbbb:;aoJbbbb9GEMgx:lJbbb9p9DTmbax:OhDxekcjjjj94hDkabaiavcufciGfcetfaD87ebdndnJbbjZararN:tawawN:taoaoN:tgrJbbbbarJbbbb9GE:rJb;:FSNJbbbZMgr:lJbbb9p9DTmbar:Ohvxekcjjjj94hvkabakcetfav87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkkkebcjwklzNbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuikqbbebeedddilve9Weeeviebeoweuec:q:6dkr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbwl79IV9RbDq:p9sqlbzik9:evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaec:q:yjjbfai86bbaecitc:q1jjbfab8Piw83ibaecefgecjd9hmbkk:N8JlHud97euo978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Rad;8qbbcj;abad9UhlaicefhodnaeTmbadTmbalc;WFbGglcjdalcjd6EhwcbhDinawaeaD9RaDawfae6Egqcsfglc9WGgkci2hxakcethmalcl4cifcd4hPabaDad2fhsakc;ab6hzcbhHincbhOaohAdndninaraA9RaP6meavcj;cbfaOak2fhCaAaPfhocbhidnazmbarao9Rc;Gb6mbcbhlinaCalfhidndndndndnaAalco4fRbbgXciGPlbedibkaipxbbbbbbbbbbbbbbbbpklbxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaiaopbbbpklbaoczfhokdndndndndnaXcd4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklzxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaiaopbbbpklzaoczfhokdndndndndnaXcl4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklaxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaiaopbbbpklaaoczfhokdndndndndnaXco4Plbedibkaipxbbbbbbbbbbbbbbbbpkl8WxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WaoclfaYpQbfaXc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WaocwfaYpQbfaXc:q:yjjbfRbbfhoxekaiaopbbbpkl8Waoczfhokalc;abfhialcjefak0meaihlarao9Rc;Fb0mbkkdnaiak9pmbaici4hlinarao9RcK6miaCaifhXdndndndndnaAaico4fRbbalcoG4ciGPlbedibkaXpxbbbbbbbbbbbbbbbbpkbbxikaXaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkbbaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaXaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkbbaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaXaopbbbpkbbaoczfhokalcdfhlaiczfgiak6mbkkaoTmeaohAaOcefgOclSmdxbkkc9:hoxlkdnakTmbavcjdfaHfhiavaHfpbdbhYcbhXinaiavcj;cbfaXfglpblbgLcep9TaLpxeeeeeeeeeeeeeeeegQp9op9Hp9rgLalakfpblbg8Acep9Ta8AaQp9op9Hp9rg8ApmbzeHdOiAlCvXoQrLgEalamfpblbg3cep9Ta3aQp9op9Hp9rg3alaxfpblbg5cep9Ta5aQp9op9Hp9rg5pmbzeHdOiAlCvXoQrLg8EpmbezHdiOAlvCXorQLgQaQpmbedibedibedibediaYp9UgYp9AdbbaiadfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfglaYaEa8EpmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaladfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfglaYaLa8ApmwKDYq8AkEx3m5P8Es8FgLa3a5pmwKDYq8AkEx3m5P8Es8Fg8ApmbezHdiOAlvCXorQLgQaQpmbedibedibedibedip9UgYp9AdbbaladfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfglaYaLa8ApmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaladfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfhiaXczfgXak6mbkkaHclfgHad6mbkasavcjdfaqad2;8qbbavavcjdfaqcufad2fad;8qbbaqaDfgDae6mbkkcbc99arao9Radcaadca0ESEhokavcj;kbf8Kjjjjbaokwbz:bjjjbk::seHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhDaicefgqarfhidnaeTmbcmcsawceSEhkcbhxcbhmcbhPcbhwcbhlindnaiaD9nmbc9:hoxikdndnaqRbbgoc;Ve0mbavc;abfalaocu7gscl4fcsGcitfgzydlhrazydbhzdnaocsGgHak9pmbavawasfcsGcdtfydbaxaHEhoaHThsdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkaxasfhxcdhHavawcdtfaoBdbawasfhwcehsalhOxdkdndnaHcsSmbaHc987aHamffcefhoxekaicefhoai8SbbgHcFeGhsdndnaHcu9mmbaohixekaicvfhiascFbGhscrhHdninao8SbbgOcFbGaHtasVhsaOcu9kmeaocefhoaHcrfgHc8J9hmbxdkkaocefhikasce4cbasceG9R7amfhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhHavawcdtfaoBdbcehsawcefhwalhOaohmxekdnaocpe0mbaxcefgHavawaDaocsGfRbbgocl49RcsGcdtfydbaocz6gzEhravawao9RcsGcdtfydbaHazfgAaocsGgHEhoaHThCdndnadcd9hmbabaPcetfgHax87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHaxBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfaxBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgOaxBdlaOarBdbavawazfgwcsGcdtfaoBdbalcefcsGhOawaCfhwaxhzaAaCfhxxekaxcbaiRbbgOEgzaoc;:eSgHfhraOcsGhCaOcl4hAdndnaOcs0mbarcefhoxekarhoavawaA9RcsGcdtfydbhrkdndnaCmbaocefhxxekaohxavawaO9RcsGcdtfydbhokdndnaHTmbaicefhHxekaicdfhHai8SbegscFeGhzdnascu9kmbaicofhXazcFbGhzcrhidninaH8SbbgscFbGaitazVhzascu9kmeaHcefhHaicrfgic8J9hmbkaXhHxekaHcefhHkazce4cbazceG9R7amfgmhzkdndnaAcsSmbaHhsxekaHcefhsaH8SbbgicFeGhrdnaicu9kmbaHcvfhXarcFbGhrcrhidninas8SbbgHcFbGaitarVhraHcu9kmeascefhsaicrfgic8J9hmbkaXhsxekascefhskarce4cbarceG9R7amfgmhrkdndnaCcsSmbashixekascefhias8SbbgocFeGhHdnaocu9kmbascvfhXaHcFbGhHcrhodninai8SbbgscFbGaotaHVhHascu9kmeaicefhiaocrfgoc8J9hmbkaXhixekaicefhikaHce4cbaHceG9R7amfgmhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfazBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgXazBdlaXarBdbavawaOcz6aAcsSVfgwcsGcdtfaoBdbawaCTaCcsSVfhwalcefcsGhOkaqcefhqavc;abfaOcitfgOarBdlaOaoBdbavc;abfalasfcsGcitfgraoBdlarazBdbawcsGhwalaHfcsGhlaPcifgPae6mbkkcbc99aiaDSEhokavc;aef8Kjjjjbaok:flevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:wPliuo97eue978Jjjjjbca9Rhiaec98Ghldndnadcl9hmbdnalTmbcbhvabhdinadadpbbbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDpxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbadczfhdavclfgval6mbkkalaeSmeaipxbbbbbbbbbbbbbbbbgqpklbaiabalcdtfgdaeciGglcdtgv;8qbbdnalTmbaiaipblbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDaqp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpklbkadaiav;8qbbskdnalTmbcbhvabhdinadczfgxaxpbbbgopxbbbbbbFFbbbbbbFFgkp9oadpbbbgDaopmbediwDqkzHOAKY8AEgwczp:Reczp:Sep;6egraDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eawczp:Sep;6egwp;Gearp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegrpxb;:FSb;:FSb;:FSb;:FSararp;Meaoaop;Meawaqawamp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFFbbFFbbFFbbFFbbp9oaoawp;Meaqp;Keczp:Rep9qgoarawp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogrpmwDKYqk8AExm35Ps8E8Fp9qpkbbadaDakp9oaoarpmbezHdiOAlvCXorQLp9qpkbbadcafhdavclfgval6mbkkalaeSmbaiaeciGgvcitgdfcbcaad9R;8kbaiabalcitfglad;8qbbdnavTmbaiaipblzgopxbbbbbbFFbbbbbbFFgkp9oaipblbgDaopmbediwDqkzHOAKY8AEgwczp:Reczp:Sep;6egraDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eawczp:Sep;6egwp;Gearp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegrpxb;:FSb;:FSb;:FSb;:FSararp;Meaoaop;Meawaqawamp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFFbbFFbbFFbbFFbbp9oaoawp;Meaqp;Keczp:Rep9qgoarawp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogrpmwDKYqk8AExm35Ps8E8Fp9qpklzaiaDakp9oaoarpmbezHdiOAlvCXorQLp9qpklbkalaiad;8qbbkk;4wllue97euv978Jjjjjbc8W9Rhidnaec98GglTmbcbhvabhoinaiaopbbbgraoczfgwpbbbgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklbaopxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaDakp;Mearp;Keamp9oaqakp;Mearp;Keczp:Rep9qgkpmbezHdiOAlvCXorQLgrp5baipblbpEb:T:j83ibaocwfarp5eaipblbpEe:T:j83ibawaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblbpEd:T:j83ibaocKfakp5eaipblbpEi:T:j83ibaocafhoavclfgval6mbkkdnalaeSmbaiaeciGgvcitgofcbcaao9R;8kbaiabalcitfgwao;8qbbdnavTmbaiaipblbgraipblzgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklaaipxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaDakp;Mearp;Keamp9oaqakp;Mearp;Keczp:Rep9qgkpmbezHdiOAlvCXorQLgrp5baipblapEb:T:j83ibaiarp5eaipblapEe:T:j83iwaiaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblapEd:T:j83izaiakp5eaipblapEi:T:j83iKkawaiao;8qbbkk:Pddiue978Jjjjjbc;ab9Rhidnadcd4ae2glc98GgvTmbcbheabhdinadadpbbbgocwp:Recwp:Sep;6eaocep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbadczfhdaeclfgeav6mbkkdnavalSmbaialciGgecdtgdVcbc;abad9R;8kbaiabavcdtfgvad;8qbbdnaeTmbaiaipblbgocwp:Recwp:Sep;6eaocep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepklbkavaiad;8qbbkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkkebcjwklz:Dbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var i=WebAssembly.validate(t)?o(e):o(r),s,a=WebAssembly.instantiate(i,{}).then(function(p){s=p.instance,s.exports.__wasm_call_ctors()});function o(p){for(var y=new Uint8Array(p.length),v=0;v<p.length;++v){var M=p.charCodeAt(v);y[v]=M>96?M-97:M>64?M-39:M+4}for(var A=0,v=0;v<p.length;++v)y[A++]=y[v]<60?n[y[v]]:(y[v]-60)*64+y[++v];return y.buffer.slice(0,A)}function l(p,y,v,M,A,_,E){var R=p.exports.sbrk,w=M+3&-4,S=R(w*A),I=R(_.length),F=new Uint8Array(p.exports.memory.buffer);F.set(_,I);var O=y(S,M,A,I,_.length);if(O==0&&E&&E(S,w,A),v.set(F.subarray(S,S+M*A)),R(S-R(0)),O!=0)throw new Error("Malformed buffer data: "+O)}var c={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},u=[],d=0;function f(p){var y={object:new Worker(p),pending:0,requests:{}};return y.object.onmessage=function(v){var M=v.data;y.pending-=M.count,y.requests[M.id][M.action](M.value),delete y.requests[M.id]},y}function x(p){for(var y="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(i)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+m.name+";"+l.toString()+m.toString(),v=new Blob([y],{type:"text/javascript"}),M=URL.createObjectURL(v),A=u.length;A<p;++A)u[A]=f(M);for(var A=p;A<u.length;++A)u[A].object.postMessage({});u.length=p,URL.revokeObjectURL(M)}function g(p,y,v,M,A){for(var _=u[0],E=1;E<u.length;++E)u[E].pending<_.pending&&(_=u[E]);return new Promise(function(R,w){var S=new Uint8Array(v),I=++d;_.pending+=p,_.requests[I]={resolve:R,reject:w},_.object.postMessage({id:I,count:p,size:y,source:S,mode:M,filter:A},[S.buffer])})}function m(p){var y=p.data;if(!y.id)return self.close();self.ready.then(function(v){try{var M=new Uint8Array(y.count*y.size);l(v,v.exports[y.mode],M,y.count,y.size,y.source,v.exports[y.filter]),self.postMessage({id:y.id,count:y.count,action:"resolve",value:M},[M.buffer])}catch(A){self.postMessage({id:y.id,count:y.count,action:"reject",value:A})}})}return{ready:a,supported:!0,useWorkers:function(p){x(p)},decodeVertexBuffer:function(p,y,v,M,A){l(s,s.exports.meshopt_decodeVertexBuffer,p,y,v,M,s.exports[c[A]])},decodeIndexBuffer:function(p,y,v,M){l(s,s.exports.meshopt_decodeIndexBuffer,p,y,v,M)},decodeIndexSequence:function(p,y,v,M){l(s,s.exports.meshopt_decodeIndexSequence,p,y,v,M)},decodeGltfBuffer:function(p,y,v,M,A,_){l(s,s.exports[h[A]],p,y,v,M,s.exports[c[_]])},decodeGltfBufferAsync:function(p,y,v,M,A){return u.length>0?g(p,y,v,h[M],c[A]):a.then(function(){var _=new Uint8Array(p*y);return l(s,s.exports[h[M]],_,p,y,v,s.exports[c[A]]),_})}}})();var B1=new hh().setMeshoptDecoder(cm),z1=new Vs;async function lm(r,e){let{scene:t,animations:n}=await B1.loadAsync(e(r+".glb")),i=[];return t.traverse(s=>{if(!(s instanceof qt))return;let a=s.material;if(r===zu){s.boundingSphere=new Kt(new U(0,2.1,0),2.53),s.receiveShadow=!["Eyes","Star","Ink","Glass"].includes(a.name),a.name==="Glass"?(a.depthWrite=!1,a.forceSinglePass=!0):s.layers.enable(2);return}if(s.receiveShadow=!0,s.boundingSphere=new Kt(new U(0,0,90),126),s.frustumCulled=!0,s.layers.enable(2),a.name==="f08_body"&&e0(s.geometry),a.roughness=.86,a.name.endsWith("opacity")&&(a.alphaTest=.44,a.side=pn),i.push(z1.loadAsync(e(a.name+".webp")).then(o=>{o.colorSpace=Ot,o.anisotropy=4,o.wrapS=o.wrapT=gi,a.map=o})),a.name==="m17_body"){let o=document.createElement("canvas");o.width=512,o.height=256;let l=o.getContext("2d");l.textAlign="center",l.textBaseline="middle",l.font="900 188px Georgia",l.lineWidth=13,l.strokeStyle="#dba448",l.strokeText("UCA",256,113),l.fillStyle="#54247f",l.fillText("UCA",256,113),l.font="bold 36px Georgia",l.fillText("B E A R S",256,217);let c=new za(o);c.colorSpace=Ot,a.onBeforeCompile=h=>{h.uniforms.hoodiePrint={value:c},h.vertexShader=`varying vec3 rest;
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
          }`)}}}),await Promise.all(i),{id:r,scene:t,animations:n}}function V1(r){let e=new Tl({canvas:r,alpha:!0,antialias:!0});e.setPixelRatio(Math.min(1.6,devicePixelRatio));let t=new Na,n=new Gt(26,1,.1,20),i=new hs(16772572,2.09);i.position.set(2,3,4);let s=new hs(16771796,2.4);s.position.set(-3,3,-3),t.add(i,s,new Ja(16775420,12826831,1.82));let a=new Ht;t.add(a);let o,l,c;function h(){o&&(a.clear(),l?.stopAllAction(),c=void 0,l0(o),o=void 0,l=void 0)}function u(f,x,g,m="idle"){if(h(),o=Ul(f.scene),o.scale.setScalar(.01),r0(o,g),a.add(o),m==="idle"&&f.id!=="fwu"&&o.getObjectByName("Bip01_R_Hand")){c=new lh(a,o,f.id[0]==="f"?"f":"m",g.model.charCodeAt(2)),c.settle(.5);return}l=new to(o);let p=f.id==="fwu"&&f.animations.length?f:x;l.clipAction(p.animations.find(y=>y.name===m)).play(),l.update(0)}function d(f,x,g){let m=r.clientWidth,p=r.clientHeight;if(m&&p&&o){(r.width!==Math.floor(e.getPixelRatio()*m)||r.height!==Math.floor(e.getPixelRatio()*p))&&e.setSize(m,p,!1),n.aspect=m/p,n.updateProjectionMatrix();let y=x==="full"?.85:x==="face"?1.57:x==="portrait"?1.445:1.321;n.position.set(0,y+.035,x==="full"?Math.max(4.57,1.65/n.aspect):x==="face"?1.015:x==="portrait"?1.98:3.07),n.lookAt(0,y,0),a.rotation.y=f,l?.update(g),c?.update(g),e.render(t,n)}}return{show:u,render:d,dispose(){h(),e.dispose(),e.forceContextLoss()}}}function hm(r,e){let t=V1(r),n=new Map,i=0,s=!1,a=l=>l.scene.traverse(c=>{c instanceof qt&&(c.skeleton.dispose(),c.geometry.dispose(),c.material.map?.dispose(),c.material.dispose())});function o(l){let c=n.get(l);return c||(c=lm(l,e).catch(h=>{throw n.delete(l),h}),n.set(l,c)),c}return{async show(l){if(s)return!1;let c=++i,h=er(l),{body:u,head:d,motion:f}=Vu(h);try{let[x,g,m]=await Promise.all([o(u),o(d),o(f),tm(e)]);if(s||c!==i)return!1;let p=c0(h,[x,g]);return p?(t.show(p,m,h),t.render(-.13,"bust",0),!0):!1}catch{return!1}},render:t.render,dispose(){if(!s){s=!0,t.dispose();for(let l of n.values())l.then(a,()=>{});n.clear()}}}}var G1={arrow:"M4 12h16m-6-6 6 6-6 6",prev:"m15 6-6 6 6 6",next:"m9 6 6 6-6 6",map:"M3 5l6-2 6 2 6-2v16l-6 2-6-2-6 2zM9 3v16m6-14v16",orbit:"M2 15c2 5 23-5 20-7-2-3-23 4-20 7ZM18 12a6 6 0 1 1-12 0 6 6 0 1 1 12 0Z",shirt:"M8 3a4 4 0 0 0 8 0l6 3-2 6-3-1v10H7V11l-3 1-2-6z",close:"M6 6l12 12M18 6 6 18",reset:"M3 4v6h6M4 9a9 9 0 1 1 0 6",turn:"M5 11c-7 3-3 7 7 7 9 0 14-4 7-7M9 15l3 3-3 3M15 6a3 3 0 1 1-6 0 3 3 0 1 1 6 0M7 13a5 4 0 0 1 10 0",location:"M19 10c0 5-7 12-7 12S5 15 5 10a7 7 0 0 1 14 0ZM14 10a2 2 0 1 1-4 0 2 2 0 1 1 4 0"},Li=r=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+G1[r]+'"/></svg>',H1=new Map([[$s,"\u672A\u6307\u5B9A \u7F8E\u56FD \u5DF4\u897F \u65E5\u672C \u5C3C\u65E5\u5229\u4E9A \u58A8\u897F\u54E5 \u52A0\u62FF\u5927 \u5370\u5EA6 \u52A0\u7EB3 \u6CD5\u56FD \u6FB3\u5927\u5229\u4E9A \u4E2D\u56FD \u80AF\u5C3C\u4E9A \u97E9\u56FD \u54E5\u4F26\u6BD4\u4E9A \u5FB7\u56FD \u8D8A\u5357 \u571F\u8033\u5176 \u963F\u6839\u5EF7 \u57C3\u53CA \u5370\u5EA6\u5C3C\u897F\u4E9A \u610F\u5927\u5229 \u65B0\u897F\u5170 \u897F\u73ED\u7259 \u82F1\u56FD".split(" ")],[ea,["\u5B66\u751F","\u6559\u5E08","\u6559\u804C\u5DE5","\u8BBF\u5BA2"]],[Ci,["\u672A\u6307\u5B9A","\u4E9A\u88D4","\u9ED1\u4EBA\u6216\u975E\u88D4\u7F8E\u56FD\u4EBA","\u897F\u73ED\u7259\u88D4\u6216\u62C9\u4E01\u88D4","\u539F\u4F4F\u6C11","\u4E2D\u4E1C\u6216\u5317\u975E\u88D4","\u590F\u5A01\u5937\u539F\u4F4F\u6C11\u6216\u592A\u5E73\u6D0B\u5C9B\u6C11","\u767D\u4EBA","\u591A\u65CF\u88D4","\u81EA\u5B9A\u4E49"]],[fo,["\u539F\u88C5","\u65E5\u5E38\u77ED\u8896","\u725B\u4ED4\u4E0E\u76AE\u9769","\u6821\u56ED\u5939\u514B","\u901A\u52E4\u53E0\u7A7F","\u8FD0\u52A8\u88C5","\u886C\u886B"]],[Ll,["\u6807\u51C6","\u8FD0\u52A8\u578B","\u5C0F\u5DE7"]],[uo,["\u4E0D\u643A\u5E26","\u53CC\u80A9\u80CC\u5305","\u7F8E\u672F\u5DE5\u4F5C\u5BA4","\u7530\u5F84\u961F","\u56FE\u4E66\u9986","\u5F92\u6B65\u88C5\u5907"]],[Nl,["\u539F\u8C8C","\u77ED\u53D1","\u540E\u68B3","\u5377\u53D1","\u4FA7\u5206","\u624E\u53D1\u6216\u77ED\u526A"]],[ku,["\u539F\u8272","\u6821\u56ED\u7D2B","\u82D4\u7EFF","\u8D64\u9676","\u85CF\u84DD","\u6E56\u84DD","\u8D6D\u9EC4"]],[Ou,["\u539F\u8272","\u6D45\u8272","\u6696\u8272","\u4E2D\u7B49","\u5C0F\u9EA6\u8272","\u6DF1\u8272"]]]),Ud=r=>window.virtueCast[r],dh=r=>String(r).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll('"',"&quot;");window.virtueStudio=()=>({open({person:r,locale:e,initial:t,mode:n,onPaint:i}){return new Promise(s=>{let a=document.createElement("dialog");a.id="virtue",a.setAttribute("aria-label","UCA Virtue"),a.innerHTML='<div class="vVista"></div><div class="vLive"><img alt=""><canvas aria-label="3D character"></canvas></div><div class="vShade"></div><div class="vTop"></div><div class="vIntro"></div><div class="vPicker"></div><div class="vBase"></div>';let o=z=>a.querySelector(z);document.body.append(a);let l=o("canvas"),c=o("img"),h=(z,B)=>e==="zh"?B:z,u=(z,B)=>e==="zh"?H1.get(z)?.[B]??z[B]:z[B],d=Math.max(0,ji.findIndex(z=>z.model===r?.model)),f=er(r||ji[d]),x=!1,g=Math.floor(d/6),m=-.12,p,y,v=0,M=0,A=!1,_=!1,E=matchMedia("(prefers-reduced-motion:reduce)");function R(z){a.open&&(A&&z-v>32&&!document.hidden&&(p.render(m,_?"full":"bust",E.matches?0:Math.min(.08,(z-v)/1e3)),v=z),y=requestAnimationFrame(R))}let w;l.onpointerdown=z=>{w=z.clientX,l.setPointerCapture(z.pointerId)},l.onpointermove=z=>{w!==void 0&&(m+=(z.clientX-w)*.015,w=z.clientX)},l.onlostpointercapture=()=>{w=void 0};function S(z){cancelAnimationFrame(y),M++,p?.dispose(),a.close(),a.remove(),s(z?{person:er(f),locale:e,mode:z}:null)}function I(){c.src=Ud("roster-"+f.model+".webp");let z=++M,B=K=>{M===z&&(A=K,a.dataset.live=String(K),c.hidden=K,l.style.opacity=K?"1":"0",o(".vError").hidden=K)};try{p??=hm(l,Ud),p.show(f).then(B,()=>B(!1))}catch{B(!1)}}function F(z,B,K,D=!1){return"<label>"+z+'<select data-field="'+B+'">'+K.map((b,N)=>'<option value="'+dh(D?N:b)+'" '+((D?N:b)===f[B]?"selected":"")+">"+dh(u(K,N))+"</option>").join("")+"</select></label>"}function O(z,B,K,D){return'<div class="vChips"><span>'+z+"</span><div>"+K.map((b,N)=>'<button data-chip="'+B+'" data-n="'+N+'" title="'+u(K,N)+'" aria-label="'+u(K,N)+'" style="--shade:'+D[N]+'" aria-pressed="'+(f[B]===N)+'"></button>').join("")+"</div></div>"}function q(){let z=ji.slice(g*6,g*6+6);o(".vPicker").innerHTML='<div class="vName"><div><strong>'+dh(f.name)+"</strong><span>"+u(ea,ea.indexOf(f.role))+" \xB7 "+u(f.kit?uo:fo,f.kit||f.style||0)+'</span></div><button id="vEdit">'+Li(x?"reset":"shirt")+h(x?"Reset":"Customize",x?"\u6062\u590D\u9ED8\u8BA4":"\u6362\u88C5\u4E0E\u8D44\u6599")+'</button></div><div class="vRail"><button id="vPrev" aria-label="'+h("Previous characters","\u4E0A\u4E00\u7EC4")+'">'+Li("prev")+'</button><div class="vFaces">'+z.map((B,K)=>'<button data-slot="'+(g*6+K)+'" aria-label="'+B.name+'" title="'+B.name+'" aria-pressed="'+(g*6+K===d)+'"><img alt="" src="'+Ud("roster-"+B.model+".webp")+'"></button>').join("")+'</div><button id="vNext" aria-label="'+h("Next characters","\u4E0B\u4E00\u7EC4")+'">'+Li("next")+'</button></div><div class="vFoot"><button id="vTurn">'+Li("turn")+h(_?"Portrait":"Full outfit",_?"\u534A\u8EAB":"\u5168\u8EAB")+'</button><small class="vError" hidden>'+h("3D preview unavailable","\u6682\u7528\u89D2\u8272\u7167\u7247")+"</small><span>"+h("Cast","\u89D2\u8272")+"\u3000"+(g+1)+" / "+Math.ceil(ji.length/6)+"</span></div>"}function Y(){a.lang=e,a.dataset.edit=String(x),o(".vTop").innerHTML='<div class="vUca" role="img" aria-label="University of Central Arkansas"></div><div class="vNav">'+(t?'<button data-go="map">'+Li("map")+h("Atlas","\u6821\u56ED\u5730\u56FE")+'</button><button data-go="orbit">'+Li("orbit")+h("Skyline","\u7A7A\u4E2D\u73AF\u6E38")+"</button>":"")+'<button id="vLang">'+h("\u4E2D\u6587","English")+"</button>"+(t?"":'<button id="vClose" aria-label="'+h("Cancel","\u53D6\u6D88")+'">'+Li("close")+"</button>")+"</div>",o(".vIntro").innerHTML=x?'<div class="vEditor"><div class="vHeading"><h2>'+h("Your character","\u4F60\u7684\u89D2\u8272")+'</h2><button id="vDone">'+h("Done","\u5B8C\u6210")+" "+Li("arrow")+'</button></div><div class="vForm"><label>'+h("Name","\u540D\u5B57")+'<input maxlength="30" id="vName" value="'+dh(f.name)+'"></label>'+F(h("Campus role","\u8EAB\u4EFD"),"role",ea)+F(h("Outfit","\u670D\u9970"),"style",fo,!0)+F(h("Hair & face","\u53D1\u578B\u4E0E\u8138\u578B"),"hair",Nl,!0)+F(h("Build","\u4F53\u578B"),"shape",Ll,!0)+F(h("Campus gear","\u6821\u56ED\u88C5\u5907"),"kit",uo,!0)+F(h("Home (optional)","\u5BB6\u4E61\uFF08\u9009\u586B\uFF09"),"country",$s)+F(h("Background (optional)","\u80CC\u666F\uFF08\u9009\u586B\uFF09"),"origin",Ci)+"</div>"+O(h("Fabric","\u670D\u9970\u989C\u8272"),"top",ku,Pl)+O(h("Skin tone","\u80A4\u8272"),"tone",Ou,Il)+"</div>":'<div class="vByline">'+Li("location")+'Conway, Arkansas</div><h1><small>UCA</small>Virtue<span aria-hidden="true">\u2726</span></h1><p>'+(t?h("Walk or cycle through the University of Central Arkansas. Start at Old Main.","\u4ECE\u4E3B\u697C\u51FA\u53D1\uFF0C\u6B65\u884C\u6216\u9A91\u8F66\u63A2\u7D22\u4E2D\u963F\u80AF\u8272\u5927\u5B66\u3002"):h("Change your look and pick up where you left off.","\u6362\u4E2A\u9020\u578B\uFF0C\u4ECE\u521A\u624D\u7684\u4F4D\u7F6E\u7EE7\u7EED\u63A2\u7D22\u3002"))+'</p><button id="vPlay" autofocus data-go="'+(t?"walk":n)+'">'+(t?h("Enter campus","\u8FDB\u5165\u6821\u56ED"):h("Save and return","\u4FDD\u5B58\u5E76\u8FD4\u56DE"))+Li("arrow")+"</button>",q(),o(".vBase").innerHTML="<div><kbd>W A S D</kbd> "+h("Move","\u79FB\u52A8")+"<kbd>B</kbd> "+h("Ride","\u9A91\u884C")+"<kbd>M</kbd> "+h("Map","\u5730\u56FE")+"</div><span>"+h("Old Main \xB7 Campus illustration","\u4E3B\u697C \xB7 \u6821\u56ED\u63D2\u753B")+"</span>"}function j(z){d=(z+ji.length)%ji.length,g=Math.floor(d/6),f=er(ji[d]),m=-.12,Y(),I()}a.onchange=z=>{let B=z.target.dataset.field;B&&(f[B]=["style","hair","kit","shape"].includes(B)?Number(z.target.value):z.target.value,q(),(B==="style"||B==="hair"||B==="kit"||B==="shape")&&I())},a.oninput=z=>{z.target.id==="vName"&&(f.name=z.target.value,o(".vName strong").textContent=f.name)},a.onclick=z=>{let B=z.target.closest("button");if(!B)return;let{go:K,slot:D,chip:b,n:N}=B.dataset;if(K)return S(K);if(D!=null)return j(+D);if(b){f[b]=+N;for(let te of a.querySelectorAll('[data-chip="'+b+'"]'))te.setAttribute("aria-pressed",String(te===B));I();return}switch(B.id){case"vEdit":if(x)return j(d);x=!0,Y();break;case"vDone":f=er(f),x=!1,Y(),o("#vPlay").focus();break;case"vClose":S();break;case"vLang":e=h("zh","en"),Y();break;case"vNext":case"vPrev":{let te=Math.ceil(ji.length/6);g=(g+te+(B.id==="vNext"?1:-1))%te,q(),o("#"+B.id).focus();break}case"vTurn":_=!_,q();break}},a.oncancel=z=>{z.preventDefault(),x?(x=!1,Y()):S(t?"map":null)},a.onkeydown=z=>{z.stopPropagation(),!z.target.matches("select,input")&&(z.key==="ArrowLeft"||z.key==="ArrowRight")&&(z.preventDefault(),j(d+(z.key==="ArrowLeft"?-1:1)))},Y(),a.showModal(),o("#vPlay").focus({preventScroll:!0}),i(),I(),y=requestAnimationFrame(R)})}});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
