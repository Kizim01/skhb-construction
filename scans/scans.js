/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Cr={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Pr={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Rp=0,ud=1,Cp=2;var Nc=1,su=2,Ts=3,ns=0,Ei=1,ei=2,Qs=0,sa=1,ca=2,dd=3,fd=4,Ca=5,br=100,Pp=101,Ip=102,Dp=103,Lp=104,Up=200,Ir=201,Np=202,ru=203,zl=204,la=205,Fp=206,Op=207,kp=208,Bp=209,zp=210,Hp=211,Vp=212,Gp=213,Wp=214,Hl=0,Vl=1,Gl=2,ha=3,Wl=4,Xl=5,ql=6,jl=7,Uf=0,Xp=1,qp=2,$s=0,jp=1,Yp=2,Kp=3,au=4,Zp=5,Jp=6,Qp=7,pd="attached",$p="detached",Nf=300,ua=301,da=302,Yl=303,Kl=304,Fc=306,ds=1e3,Rs=1001,Qa=1002,wi=1003,ou=1004;var ta=1005;var Si=1006,qa=1007;var es=1008;var Is=1009,Ff=1010,Of=1011,$a=1012,cu=1013,vr=1014,Wi=1015,Dr=1016,lu=1017,hu=1018,fa=1020,kf=35902,Bf=1021,zf=1022,Fi=1023,Hf=1024,Vf=1025,ra=1026,pa=1027,uu=1028,du=1029,Gf=1030,fu=1031;var pu=1033,nc=33776,ic=33777,sc=33778,rc=33779,Zl=35840,Jl=35841,Ql=35842,$l=35843,eh=36196,th=37492,nh=37496,ih=37808,sh=37809,rh=37810,ah=37811,oh=37812,ch=37813,lh=37814,hh=37815,uh=37816,dh=37817,fh=37818,ph=37819,mh=37820,gh=37821,ac=36492,bh=36494,xh=36495,Wf=36283,_h=36284,vh=36285,yh=36286;var ma=2300,ga=2301,rl=2302,md=2400,gd=2401,bd=2402,em=2500;var Xf=0,Oc=1,_o=2,tm=3200,nm=3201;var qf=0,im=1,us="",Zn="srgb",Ri="srgb-linear",kc="linear",zn="srgb";var zr=7680;var xd=519,sm=512,rm=513,am=514,jf=515,om=516,cm=517,lm=518,hm=519,Mh=35044;var _d="300 es",Cs=2e3,oc=2001,Ds=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let i=this._listeners[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,e);e.target=null}}},yi=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],vd=1234567,ja=Math.PI/180,ba=180/Math.PI;function ts(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(yi[s&255]+yi[s>>8&255]+yi[s>>16&255]+yi[s>>24&255]+"-"+yi[e&255]+yi[e>>8&255]+"-"+yi[e>>16&15|64]+yi[e>>24&255]+"-"+yi[t&63|128]+yi[t>>8&255]+"-"+yi[t>>16&255]+yi[t>>24&255]+yi[n&255]+yi[n>>8&255]+yi[n>>16&255]+yi[n>>24&255]).toLowerCase()}function $n(s,e,t){return Math.max(e,Math.min(t,s))}function mu(s,e){return(s%e+e)%e}function um(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function dm(s,e,t){return s!==e?(t-s)/(e-s):0}function Ya(s,e,t){return(1-t)*s+t*e}function fm(s,e,t,n){return Ya(s,e,1-Math.exp(-t*n))}function pm(s,e=1){return e-Math.abs(mu(s,e*2)-e)}function mm(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function gm(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function bm(s,e){return s+Math.floor(Math.random()*(e-s+1))}function xm(s,e){return s+Math.random()*(e-s)}function _m(s){return s*(.5-Math.random())}function vm(s){s!==void 0&&(vd=s);let e=vd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function ym(s){return s*ja}function Mm(s){return s*ba}function Sm(s){return(s&s-1)===0&&s!==0}function Em(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function wm(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Tm(s,e,t,n,i){let r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+n)/2),h=a((e+n)/2),u=r((e-n)/2),d=a((e-n)/2),p=r((n-e)/2),g=a((n-e)/2);switch(i){case"XYX":s.set(o*h,c*u,c*d,o*l);break;case"YZY":s.set(c*d,o*h,c*u,o*l);break;case"ZXZ":s.set(c*u,c*d,o*h,o*l);break;case"XZX":s.set(o*h,c*g,c*p,o*l);break;case"YXY":s.set(c*p,o*h,c*g,o*l);break;case"ZYZ":s.set(c*g,c*p,o*h,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Ui(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function bn(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var Bc={DEG2RAD:ja,RAD2DEG:ba,generateUUID:ts,clamp:$n,euclideanModulo:mu,mapLinear:um,inverseLerp:dm,lerp:Ya,damp:fm,pingpong:pm,smoothstep:mm,smootherstep:gm,randInt:bm,randFloat:xm,randFloatSpread:_m,seededRandom:vm,degToRad:ym,radToDeg:Mm,isPowerOfTwo:Sm,ceilPowerOfTwo:Em,floorPowerOfTwo:wm,setQuaternionFromProperEuler:Tm,normalize:bn,denormalize:Ui},Re=class s{constructor(e=0,t=0){s.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos($n(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*i+e.x,this.y=r*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},cn=class s{constructor(e,t,n,i,r,a,o,c,l){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,c,l)}set(e,t,n,i,r,a,o,c,l){let h=this.elements;return h[0]=e,h[1]=i,h[2]=o,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],p=n[5],g=n[8],x=i[0],m=i[3],f=i[6],y=i[1],v=i[4],b=i[7],I=i[2],C=i[5],U=i[8];return r[0]=a*x+o*y+c*I,r[3]=a*m+o*v+c*C,r[6]=a*f+o*b+c*U,r[1]=l*x+h*y+u*I,r[4]=l*m+h*v+u*C,r[7]=l*f+h*b+u*U,r[2]=d*x+p*y+g*I,r[5]=d*m+p*v+g*C,r[8]=d*f+p*b+g*U,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-n*r*h+n*o*c+i*r*l-i*a*c}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=h*a-o*l,d=o*c-h*r,p=l*r-a*c,g=t*u+n*d+i*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=u*x,e[1]=(i*l-h*n)*x,e[2]=(o*n-i*a)*x,e[3]=d*x,e[4]=(h*t-i*c)*x,e[5]=(i*r-o*t)*x,e[6]=p*x,e[7]=(n*c-l*t)*x,e[8]=(a*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-i*l,i*c,-i*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(al.makeScale(e,t)),this}rotate(e){return this.premultiply(al.makeRotation(-e)),this}translate(e,t){return this.premultiply(al.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},al=new cn;function Yf(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function eo(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Am(){let s=eo("canvas");return s.style.display="block",s}var yd={};function Ga(s){s in yd||(yd[s]=!0,console.warn(s))}function Rm(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function Cm(s){let e=s.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Pm(s){let e=s.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var En={enabled:!0,workingColorSpace:Ri,spaces:{},convert:function(s,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===zn&&(s.r=Ps(s.r),s.g=Ps(s.g),s.b=Ps(s.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(s.applyMatrix3(this.spaces[e].toXYZ),s.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===zn&&(s.r=aa(s.r),s.g=aa(s.g),s.b=aa(s.b))),s},fromWorkingColorSpace:function(s,e){return this.convert(s,this.workingColorSpace,e)},toWorkingColorSpace:function(s,e){return this.convert(s,e,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===us?kc:this.spaces[s].transfer},getLuminanceCoefficients:function(s,e=this.workingColorSpace){return s.fromArray(this.spaces[e].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,e,t){return s.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}};function Ps(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function aa(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Md=[.64,.33,.3,.6,.15,.06],Sd=[.2126,.7152,.0722],Ed=[.3127,.329],wd=new cn().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Td=new cn().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);En.define({[Ri]:{primaries:Md,whitePoint:Ed,transfer:kc,toXYZ:wd,fromXYZ:Td,luminanceCoefficients:Sd,workingColorSpaceConfig:{unpackColorSpace:Zn},outputColorSpaceConfig:{drawingBufferColorSpace:Zn}},[Zn]:{primaries:Md,whitePoint:Ed,transfer:zn,toXYZ:wd,fromXYZ:Td,luminanceCoefficients:Sd,outputColorSpaceConfig:{drawingBufferColorSpace:Zn}}});var Hr,Sh=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Hr===void 0&&(Hr=eo("canvas")),Hr.width=e.width,Hr.height=e.height;let n=Hr.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Hr}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=eo("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=Ps(r[a]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ps(t[n]/255)*255):t[n]=Ps(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Im=0,cc=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Im++}),this.uuid=ts(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(ol(i[a].image)):r.push(ol(i[a]))}else r=ol(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function ol(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Sh.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Dm=0,pi=class s extends Ds{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=Rs,i=Rs,r=Si,a=es,o=Fi,c=Is,l=s.DEFAULT_ANISOTROPY,h=us){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Dm++}),this.uuid=ts(),this.name="",this.source=new cc(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Re(0,0),this.repeat=new Re(1,1),this.center=new Re(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new cn,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Nf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ds:e.x=e.x-Math.floor(e.x);break;case Rs:e.x=e.x<0?0:1;break;case Qa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ds:e.y=e.y-Math.floor(e.y);break;case Rs:e.y=e.y<0?0:1;break;case Qa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};pi.DEFAULT_IMAGE=null;pi.DEFAULT_MAPPING=Nf;pi.DEFAULT_ANISOTROPY=1;var Ln=class s{constructor(e=0,t=0,n=0,i=1){s.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,c=e.elements,l=c[0],h=c[4],u=c[8],d=c[1],p=c[5],g=c[9],x=c[2],m=c[6],f=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(l+p+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(l+1)/2,b=(p+1)/2,I=(f+1)/2,C=(h+d)/4,U=(u+x)/4,F=(g+m)/4;return v>b&&v>I?v<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(v),i=C/n,r=U/n):b>I?b<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(b),n=C/i,r=F/i):I<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(I),n=U/r,i=F/r),this.set(n,i,r,t),this}let y=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(u-x)/y,this.z=(d-h)/y,this.w=Math.acos((l+p+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Eh=class extends Ds{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Ln(0,0,e,t),this.scissorTest=!1,this.viewport=new Ln(0,0,e,t);let i={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Si,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new pi(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new cc(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},fs=class extends Eh{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},lc=class extends pi{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=wi,this.minFilter=wi,this.wrapR=Rs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var wh=class extends pi{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=wi,this.minFilter=wi,this.wrapR=Rs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Oi=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,a,o){let c=n[i+0],l=n[i+1],h=n[i+2],u=n[i+3],d=r[a+0],p=r[a+1],g=r[a+2],x=r[a+3];if(o===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(o===1){e[t+0]=d,e[t+1]=p,e[t+2]=g,e[t+3]=x;return}if(u!==x||c!==d||l!==p||h!==g){let m=1-o,f=c*d+l*p+h*g+u*x,y=f>=0?1:-1,v=1-f*f;if(v>Number.EPSILON){let I=Math.sqrt(v),C=Math.atan2(I,f*y);m=Math.sin(m*C)/I,o=Math.sin(o*C)/I}let b=o*y;if(c=c*m+d*b,l=l*m+p*b,h=h*m+g*b,u=u*m+x*b,m===1-o){let I=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=I,l*=I,h*=I,u*=I}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,r,a){let o=n[i],c=n[i+1],l=n[i+2],h=n[i+3],u=r[a],d=r[a+1],p=r[a+2],g=r[a+3];return e[t]=o*g+h*u+c*p-l*d,e[t+1]=c*g+h*d+l*u-o*p,e[t+2]=l*g+h*p+o*d-c*u,e[t+3]=h*g-o*u-c*d-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(i/2),u=o(r/2),d=c(n/2),p=c(i/2),g=c(r/2);switch(a){case"XYZ":this._x=d*h*u+l*p*g,this._y=l*p*u-d*h*g,this._z=l*h*g+d*p*u,this._w=l*h*u-d*p*g;break;case"YXZ":this._x=d*h*u+l*p*g,this._y=l*p*u-d*h*g,this._z=l*h*g-d*p*u,this._w=l*h*u+d*p*g;break;case"ZXY":this._x=d*h*u-l*p*g,this._y=l*p*u+d*h*g,this._z=l*h*g+d*p*u,this._w=l*h*u-d*p*g;break;case"ZYX":this._x=d*h*u-l*p*g,this._y=l*p*u+d*h*g,this._z=l*h*g-d*p*u,this._w=l*h*u+d*p*g;break;case"YZX":this._x=d*h*u+l*p*g,this._y=l*p*u+d*h*g,this._z=l*h*g-d*p*u,this._w=l*h*u-d*p*g;break;case"XZY":this._x=d*h*u-l*p*g,this._y=l*p*u-d*h*g,this._z=l*h*g+d*p*u,this._w=l*h*u+d*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],u=t[10],d=n+o+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-c)*p,this._y=(r-l)*p,this._z=(a-i)*p}else if(n>o&&n>u){let p=2*Math.sqrt(1+n-o-u);this._w=(h-c)/p,this._x=.25*p,this._y=(i+a)/p,this._z=(r+l)/p}else if(o>u){let p=2*Math.sqrt(1+o-n-u);this._w=(r-l)/p,this._x=(i+a)/p,this._y=.25*p,this._z=(c+h)/p}else{let p=2*Math.sqrt(1+u-n-o);this._w=(a-i)/p,this._x=(r+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs($n(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+a*o+i*l-r*c,this._y=i*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-i*o,this._w=a*h-n*o-i*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,r=this._z,a=this._w,o=a*e._w+n*e._x+i*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=i,this._z=r,this;let c=1-o*o;if(c<=Number.EPSILON){let p=1-t;return this._w=p*a+t*this._w,this._x=p*n+t*this._x,this._y=p*i+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,o),u=Math.sin((1-t)*h)/l,d=Math.sin(t*h)/l;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},A=class s{constructor(e=0,t=0,n=0){s.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ad.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ad.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*i-o*n),h=2*(o*t-r*i),u=2*(r*n-a*t);return this.x=t+c*l+a*u-o*h,this.y=n+c*h+o*l-r*u,this.z=i+c*u+r*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=i*c-r*o,this.y=r*a-n*c,this.z=n*o-i*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return cl.copy(this).projectOnVector(e),this.sub(cl)}reflect(e){return this.sub(cl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos($n(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},cl=new A,Ad=new Oi,Nn=class{constructor(e=new A(1/0,1/0,1/0),t=new A(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(cs.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(cs.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=cs.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,cs):cs.fromBufferAttribute(r,a),cs.applyMatrix4(e.matrixWorld),this.expandByPoint(cs);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),To.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),To.copy(n.boundingBox)),To.applyMatrix4(e.matrixWorld),this.union(To)}let i=e.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,cs),cs.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Na),Ao.subVectors(this.max,Na),Vr.subVectors(e.a,Na),Gr.subVectors(e.b,Na),Wr.subVectors(e.c,Na),Xs.subVectors(Gr,Vr),qs.subVectors(Wr,Gr),hr.subVectors(Vr,Wr);let t=[0,-Xs.z,Xs.y,0,-qs.z,qs.y,0,-hr.z,hr.y,Xs.z,0,-Xs.x,qs.z,0,-qs.x,hr.z,0,-hr.x,-Xs.y,Xs.x,0,-qs.y,qs.x,0,-hr.y,hr.x,0];return!ll(t,Vr,Gr,Wr,Ao)||(t=[1,0,0,0,1,0,0,0,1],!ll(t,Vr,Gr,Wr,Ao))?!1:(Ro.crossVectors(Xs,qs),t=[Ro.x,Ro.y,Ro.z],ll(t,Vr,Gr,Wr,Ao))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,cs).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(cs).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(vs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),vs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),vs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),vs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),vs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),vs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),vs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),vs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(vs),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},vs=[new A,new A,new A,new A,new A,new A,new A,new A],cs=new A,To=new Nn,Vr=new A,Gr=new A,Wr=new A,Xs=new A,qs=new A,hr=new A,Na=new A,Ao=new A,Ro=new A,ur=new A;function ll(s,e,t,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){ur.fromArray(s,r);let o=i.x*Math.abs(ur.x)+i.y*Math.abs(ur.y)+i.z*Math.abs(ur.z),c=e.dot(ur),l=t.dot(ur),h=n.dot(ur);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var Lm=new Nn,Fa=new A,hl=new A,Xi=class{constructor(e=new A,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Lm.setFromPoints(e).getCenter(n);let i=0;for(let r=0,a=e.length;r<a;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Fa.subVectors(e,this.center);let t=Fa.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Fa,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(hl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Fa.copy(e.center).add(hl)),this.expandByPoint(Fa.copy(e.center).sub(hl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},ys=new A,ul=new A,Co=new A,js=new A,dl=new A,Po=new A,fl=new A,er=class{constructor(e=new A,t=new A(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ys)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ys.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ys.copy(this.origin).addScaledVector(this.direction,t),ys.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){ul.copy(e).add(t).multiplyScalar(.5),Co.copy(t).sub(e).normalize(),js.copy(this.origin).sub(ul);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Co),o=js.dot(this.direction),c=-js.dot(Co),l=js.lengthSq(),h=Math.abs(1-a*a),u,d,p,g;if(h>0)if(u=a*c-o,d=a*o-c,g=r*h,u>=0)if(d>=-g)if(d<=g){let x=1/h;u*=x,d*=x,p=u*(u+a*d+2*o)+d*(a*u+d+2*c)+l}else d=r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*c)+l;else d<=-g?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-c),r),p=-u*u+d*(d+2*c)+l):d<=g?(u=0,d=Math.min(Math.max(-r,-c),r),p=d*(d+2*c)+l):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-c),r),p=-u*u+d*(d+2*c)+l);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(ul).addScaledVector(Co,d),p}intersectSphere(e,t){ys.subVectors(e.center,this.origin);let n=ys.dot(this.direction),i=ys.dot(ys)-n*n,r=e.radius*e.radius;if(i>r)return null;let a=Math.sqrt(r-i),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,i=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,i=(e.min.x-d.x)*l),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),u>=0?(o=(e.min.z-d.z)*u,c=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,c=(e.min.z-d.z)*u),n>c||o>i)||((o>n||n!==n)&&(n=o),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,ys)!==null}intersectTriangle(e,t,n,i,r){dl.subVectors(t,e),Po.subVectors(n,e),fl.crossVectors(dl,Po);let a=this.direction.dot(fl),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;js.subVectors(this.origin,e);let c=o*this.direction.dot(Po.crossVectors(js,Po));if(c<0)return null;let l=o*this.direction.dot(dl.cross(js));if(l<0||c+l>a)return null;let h=-o*js.dot(fl);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Yt=class s{constructor(e,t,n,i,r,a,o,c,l,h,u,d,p,g,x,m){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,c,l,h,u,d,p,g,x,m)}set(e,t,n,i,r,a,o,c,l,h,u,d,p,g,x,m){let f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=i,f[1]=r,f[5]=a,f[9]=o,f[13]=c,f[2]=l,f[6]=h,f[10]=u,f[14]=d,f[3]=p,f[7]=g,f[11]=x,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/Xr.setFromMatrixColumn(e,0).length(),r=1/Xr.setFromMatrixColumn(e,1).length(),a=1/Xr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=a*h,p=a*u,g=o*h,x=o*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=p+g*l,t[5]=d-x*l,t[9]=-o*c,t[2]=x-d*l,t[6]=g+p*l,t[10]=a*c}else if(e.order==="YXZ"){let d=c*h,p=c*u,g=l*h,x=l*u;t[0]=d+x*o,t[4]=g*o-p,t[8]=a*l,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=p*o-g,t[6]=x+d*o,t[10]=a*c}else if(e.order==="ZXY"){let d=c*h,p=c*u,g=l*h,x=l*u;t[0]=d-x*o,t[4]=-a*u,t[8]=g+p*o,t[1]=p+g*o,t[5]=a*h,t[9]=x-d*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let d=a*h,p=a*u,g=o*h,x=o*u;t[0]=c*h,t[4]=g*l-p,t[8]=d*l+x,t[1]=c*u,t[5]=x*l+d,t[9]=p*l-g,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let d=a*c,p=a*l,g=o*c,x=o*l;t[0]=c*h,t[4]=x-d*u,t[8]=g*u+p,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=p*u+g,t[10]=d-x*u}else if(e.order==="XZY"){let d=a*c,p=a*l,g=o*c,x=o*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=d*u+x,t[5]=a*h,t[9]=p*u-g,t[2]=g*u-p,t[6]=o*h,t[10]=x*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Um,e,Nm)}lookAt(e,t,n){let i=this.elements;return Vi.subVectors(e,t),Vi.lengthSq()===0&&(Vi.z=1),Vi.normalize(),Ys.crossVectors(n,Vi),Ys.lengthSq()===0&&(Math.abs(n.z)===1?Vi.x+=1e-4:Vi.z+=1e-4,Vi.normalize(),Ys.crossVectors(n,Vi)),Ys.normalize(),Io.crossVectors(Vi,Ys),i[0]=Ys.x,i[4]=Io.x,i[8]=Vi.x,i[1]=Ys.y,i[5]=Io.y,i[9]=Vi.y,i[2]=Ys.z,i[6]=Io.z,i[10]=Vi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],p=n[13],g=n[2],x=n[6],m=n[10],f=n[14],y=n[3],v=n[7],b=n[11],I=n[15],C=i[0],U=i[4],F=i[8],T=i[12],S=i[1],N=i[5],ie=i[9],J=i[13],se=i[2],Ee=i[6],ae=i[10],ye=i[14],ne=i[3],st=i[7],dt=i[11],At=i[15];return r[0]=a*C+o*S+c*se+l*ne,r[4]=a*U+o*N+c*Ee+l*st,r[8]=a*F+o*ie+c*ae+l*dt,r[12]=a*T+o*J+c*ye+l*At,r[1]=h*C+u*S+d*se+p*ne,r[5]=h*U+u*N+d*Ee+p*st,r[9]=h*F+u*ie+d*ae+p*dt,r[13]=h*T+u*J+d*ye+p*At,r[2]=g*C+x*S+m*se+f*ne,r[6]=g*U+x*N+m*Ee+f*st,r[10]=g*F+x*ie+m*ae+f*dt,r[14]=g*T+x*J+m*ye+f*At,r[3]=y*C+v*S+b*se+I*ne,r[7]=y*U+v*N+b*Ee+I*st,r[11]=y*F+v*ie+b*ae+I*dt,r[15]=y*T+v*J+b*ye+I*At,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],u=e[6],d=e[10],p=e[14],g=e[3],x=e[7],m=e[11],f=e[15];return g*(+r*c*u-i*l*u-r*o*d+n*l*d+i*o*p-n*c*p)+x*(+t*c*p-t*l*d+r*a*d-i*a*p+i*l*h-r*c*h)+m*(+t*l*u-t*o*p-r*a*u+n*a*p+r*o*h-n*l*h)+f*(-i*o*h-t*c*u+t*o*d+i*a*u-n*a*d+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=e[9],d=e[10],p=e[11],g=e[12],x=e[13],m=e[14],f=e[15],y=u*m*l-x*d*l+x*c*p-o*m*p-u*c*f+o*d*f,v=g*d*l-h*m*l-g*c*p+a*m*p+h*c*f-a*d*f,b=h*x*l-g*u*l+g*o*p-a*x*p-h*o*f+a*u*f,I=g*u*c-h*x*c-g*o*d+a*x*d+h*o*m-a*u*m,C=t*y+n*v+i*b+r*I;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/C;return e[0]=y*U,e[1]=(x*d*r-u*m*r-x*i*p+n*m*p+u*i*f-n*d*f)*U,e[2]=(o*m*r-x*c*r+x*i*l-n*m*l-o*i*f+n*c*f)*U,e[3]=(u*c*r-o*d*r-u*i*l+n*d*l+o*i*p-n*c*p)*U,e[4]=v*U,e[5]=(h*m*r-g*d*r+g*i*p-t*m*p-h*i*f+t*d*f)*U,e[6]=(g*c*r-a*m*r-g*i*l+t*m*l+a*i*f-t*c*f)*U,e[7]=(a*d*r-h*c*r+h*i*l-t*d*l-a*i*p+t*c*p)*U,e[8]=b*U,e[9]=(g*u*r-h*x*r-g*n*p+t*x*p+h*n*f-t*u*f)*U,e[10]=(a*x*r-g*o*r+g*n*l-t*x*l-a*n*f+t*o*f)*U,e[11]=(h*o*r-a*u*r-h*n*l+t*u*l+a*n*p-t*o*p)*U,e[12]=I*U,e[13]=(h*x*i-g*u*i+g*n*d-t*x*d-h*n*m+t*u*m)*U,e[14]=(g*o*i-a*x*i-g*n*c+t*x*c+a*n*m-t*o*m)*U,e[15]=(a*u*i-h*o*i+h*n*c-t*u*c-a*n*d+t*o*d)*U,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-i*c,l*c+i*o,0,l*o+i*c,h*o+n,h*c-i*a,0,l*c-i*o,h*c+i*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,a){return this.set(1,n,r,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,h=a+a,u=o+o,d=r*l,p=r*h,g=r*u,x=a*h,m=a*u,f=o*u,y=c*l,v=c*h,b=c*u,I=n.x,C=n.y,U=n.z;return i[0]=(1-(x+f))*I,i[1]=(p+b)*I,i[2]=(g-v)*I,i[3]=0,i[4]=(p-b)*C,i[5]=(1-(d+f))*C,i[6]=(m+y)*C,i[7]=0,i[8]=(g+v)*U,i[9]=(m-y)*U,i[10]=(1-(d+x))*U,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,r=Xr.set(i[0],i[1],i[2]).length(),a=Xr.set(i[4],i[5],i[6]).length(),o=Xr.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],ls.copy(this);let l=1/r,h=1/a,u=1/o;return ls.elements[0]*=l,ls.elements[1]*=l,ls.elements[2]*=l,ls.elements[4]*=h,ls.elements[5]*=h,ls.elements[6]*=h,ls.elements[8]*=u,ls.elements[9]*=u,ls.elements[10]*=u,t.setFromRotationMatrix(ls),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,i,r,a,o=Cs){let c=this.elements,l=2*r/(t-e),h=2*r/(n-i),u=(t+e)/(t-e),d=(n+i)/(n-i),p,g;if(o===Cs)p=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===oc)p=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,r,a,o=Cs){let c=this.elements,l=1/(t-e),h=1/(n-i),u=1/(a-r),d=(t+e)*l,p=(n+i)*h,g,x;if(o===Cs)g=(a+r)*u,x=-2*u;else if(o===oc)g=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-p,c[2]=0,c[6]=0,c[10]=x,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Xr=new A,ls=new Yt,Um=new A(0,0,0),Nm=new A(1,1,1),Ys=new A,Io=new A,Vi=new A,Rd=new Yt,Cd=new Oi,gs=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],a=i[4],o=i[8],c=i[1],l=i[5],h=i[9],u=i[2],d=i[6],p=i[10];switch(t){case"XYZ":this._y=Math.asin($n(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-$n(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin($n(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-$n(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin($n(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-$n(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Rd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Rd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Cd.setFromEuler(this),this.setFromQuaternion(Cd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};gs.DEFAULT_ORDER="XYZ";var hc=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Fm=0,Pd=new A,qr=new Oi,Ms=new Yt,Do=new A,Oa=new A,Om=new A,km=new Oi,Id=new A(1,0,0),Dd=new A(0,1,0),Ld=new A(0,0,1),Ud={type:"added"},Bm={type:"removed"},jr={type:"childadded",child:null},pl={type:"childremoved",child:null},Wn=class s extends Ds{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Fm++}),this.uuid=ts(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new A,t=new gs,n=new Oi,i=new A(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Yt},normalMatrix:{value:new cn}}),this.matrix=new Yt,this.matrixWorld=new Yt,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new hc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return qr.setFromAxisAngle(e,t),this.quaternion.multiply(qr),this}rotateOnWorldAxis(e,t){return qr.setFromAxisAngle(e,t),this.quaternion.premultiply(qr),this}rotateX(e){return this.rotateOnAxis(Id,e)}rotateY(e){return this.rotateOnAxis(Dd,e)}rotateZ(e){return this.rotateOnAxis(Ld,e)}translateOnAxis(e,t){return Pd.copy(e).applyQuaternion(this.quaternion),this.position.add(Pd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Id,e)}translateY(e){return this.translateOnAxis(Dd,e)}translateZ(e){return this.translateOnAxis(Ld,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ms.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Do.copy(e):Do.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Oa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ms.lookAt(Oa,Do,this.up):Ms.lookAt(Do,Oa,this.up),this.quaternion.setFromRotationMatrix(Ms),i&&(Ms.extractRotation(i.matrixWorld),qr.setFromRotationMatrix(Ms),this.quaternion.premultiply(qr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ud),jr.child=e,this.dispatchEvent(jr),jr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Bm),pl.child=e,this.dispatchEvent(pl),pl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ms.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ms.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ms),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ud),jr.child=e,this.dispatchEvent(jr),jr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Oa,e,Om),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Oa,km,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));i.material=o}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];i.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),p=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=i,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};Wn.DEFAULT_UP=new A(0,1,0);Wn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Wn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var hs=new A,Ss=new A,ml=new A,Es=new A,Yr=new A,Kr=new A,Nd=new A,gl=new A,bl=new A,xl=new A,_l=new Ln,vl=new Ln,yl=new Ln,xr=class s{constructor(e=new A,t=new A,n=new A){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),hs.subVectors(e,t),i.cross(hs);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){hs.subVectors(i,t),Ss.subVectors(n,t),ml.subVectors(e,t);let a=hs.dot(hs),o=hs.dot(Ss),c=hs.dot(ml),l=Ss.dot(Ss),h=Ss.dot(ml),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,p=(l*c-o*h)*d,g=(a*h-o*c)*d;return r.set(1-p-g,g,p)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Es)===null?!1:Es.x>=0&&Es.y>=0&&Es.x+Es.y<=1}static getInterpolation(e,t,n,i,r,a,o,c){return this.getBarycoord(e,t,n,i,Es)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Es.x),c.addScaledVector(a,Es.y),c.addScaledVector(o,Es.z),c)}static getInterpolatedAttribute(e,t,n,i,r,a){return _l.setScalar(0),vl.setScalar(0),yl.setScalar(0),_l.fromBufferAttribute(e,t),vl.fromBufferAttribute(e,n),yl.fromBufferAttribute(e,i),a.setScalar(0),a.addScaledVector(_l,r.x),a.addScaledVector(vl,r.y),a.addScaledVector(yl,r.z),a}static isFrontFacing(e,t,n,i){return hs.subVectors(n,t),Ss.subVectors(e,t),hs.cross(Ss).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return hs.subVectors(this.c,this.b),Ss.subVectors(this.a,this.b),hs.cross(Ss).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,a,o;Yr.subVectors(i,n),Kr.subVectors(r,n),gl.subVectors(e,n);let c=Yr.dot(gl),l=Kr.dot(gl);if(c<=0&&l<=0)return t.copy(n);bl.subVectors(e,i);let h=Yr.dot(bl),u=Kr.dot(bl);if(h>=0&&u<=h)return t.copy(i);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return a=c/(c-h),t.copy(n).addScaledVector(Yr,a);xl.subVectors(e,r);let p=Yr.dot(xl),g=Kr.dot(xl);if(g>=0&&p<=g)return t.copy(r);let x=p*l-c*g;if(x<=0&&l>=0&&g<=0)return o=l/(l-g),t.copy(n).addScaledVector(Kr,o);let m=h*g-p*u;if(m<=0&&u-h>=0&&p-g>=0)return Nd.subVectors(r,i),o=(u-h)/(u-h+(p-g)),t.copy(i).addScaledVector(Nd,o);let f=1/(m+x+d);return a=x*f,o=d*f,t.copy(n).addScaledVector(Yr,a).addScaledVector(Kr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Kf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ks={h:0,s:0,l:0},Lo={h:0,s:0,l:0};function Ml(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var Ot=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Zn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,En.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=En.workingColorSpace){return this.r=e,this.g=t,this.b=n,En.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=En.workingColorSpace){if(e=mu(e,1),t=$n(t,0,1),n=$n(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Ml(a,r,e+1/3),this.g=Ml(a,r,e),this.b=Ml(a,r,e-1/3)}return En.toWorkingColorSpace(this,i),this}setStyle(e,t=Zn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Zn){let n=Kf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ps(e.r),this.g=Ps(e.g),this.b=Ps(e.b),this}copyLinearToSRGB(e){return this.r=aa(e.r),this.g=aa(e.g),this.b=aa(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Zn){return En.fromWorkingColorSpace(Mi.copy(this),e),Math.round($n(Mi.r*255,0,255))*65536+Math.round($n(Mi.g*255,0,255))*256+Math.round($n(Mi.b*255,0,255))}getHexString(e=Zn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=En.workingColorSpace){En.fromWorkingColorSpace(Mi.copy(this),t);let n=Mi.r,i=Mi.g,r=Mi.b,a=Math.max(n,i,r),o=Math.min(n,i,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case n:c=(i-r)/u+(i<r?6:0);break;case i:c=(r-n)/u+2;break;case r:c=(n-i)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=En.workingColorSpace){return En.fromWorkingColorSpace(Mi.copy(this),t),e.r=Mi.r,e.g=Mi.g,e.b=Mi.b,e}getStyle(e=Zn){En.fromWorkingColorSpace(Mi.copy(this),e);let t=Mi.r,n=Mi.g,i=Mi.b;return e!==Zn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Ks),this.setHSL(Ks.h+e,Ks.s+t,Ks.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ks),e.getHSL(Lo);let n=Ya(Ks.h,Lo.h,t),i=Ya(Ks.s,Lo.s,t),r=Ya(Ks.l,Lo.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Mi=new Ot;Ot.NAMES=Kf;var zm=0,qi=class extends Ds{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:zm++}),this.uuid=ts(),this.name="",this.blending=sa,this.side=ns,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=zl,this.blendDst=la,this.blendEquation=br,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ot(0,0,0),this.blendAlpha=0,this.depthFunc=ha,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=xd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=zr,this.stencilZFail=zr,this.stencilZPass=zr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==sa&&(n.blending=this.blending),this.side!==ns&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==zl&&(n.blendSrc=this.blendSrc),this.blendDst!==la&&(n.blendDst=this.blendDst),this.blendEquation!==br&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ha&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==xd&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==zr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==zr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==zr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=i(e.textures),a=i(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Ti=class extends qi{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Ot(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gs,this.combine=Uf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},As=Hm();function Hm(){let s=new ArrayBuffer(4),e=new Float32Array(s),t=new Uint32Array(s),n=new Uint32Array(512),i=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(n[c]=0,n[c|256]=32768,i[c]=24,i[c|256]=24):l<-14?(n[c]=1024>>-l-14,n[c|256]=1024>>-l-14|32768,i[c]=-l-1,i[c|256]=-l-1):l<=15?(n[c]=l+15<<10,n[c|256]=l+15<<10|32768,i[c]=13,i[c|256]=13):l<128?(n[c]=31744,n[c|256]=64512,i[c]=24,i[c|256]=24):(n[c]=31744,n[c|256]=64512,i[c]=13,i[c|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,h=0;for(;(l&8388608)===0;)l<<=1,h-=8388608;l&=-8388609,h+=947912704,r[c]=l|h}for(let c=1024;c<2048;++c)r[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)a[c]=c<<23;a[31]=1199570944,a[32]=2147483648;for(let c=33;c<63;++c)a[c]=2147483648+(c-32<<23);a[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(o[c]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:i,mantissaTable:r,exponentTable:a,offsetTable:o}}function Ni(s){Math.abs(s)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),s=$n(s,-65504,65504),As.floatView[0]=s;let e=As.uint32View[0],t=e>>23&511;return As.baseTable[t]+((e&8388607)>>As.shiftTable[t])}function Wa(s){let e=s>>10;return As.uint32View[0]=As.mantissaTable[As.offsetTable[e]+(s&1023)]+As.exponentTable[e],As.floatView[0]}var Zf={toHalfFloat:Ni,fromHalfFloat:Wa},ni=new A,Uo=new Re,Mn=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Mh,this.updateRanges=[],this.gpuType=Wi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Uo.fromBufferAttribute(this,t),Uo.applyMatrix3(e),this.setXY(t,Uo.x,Uo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)ni.fromBufferAttribute(this,t),ni.applyMatrix3(e),this.setXYZ(t,ni.x,ni.y,ni.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)ni.fromBufferAttribute(this,t),ni.applyMatrix4(e),this.setXYZ(t,ni.x,ni.y,ni.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ni.fromBufferAttribute(this,t),ni.applyNormalMatrix(e),this.setXYZ(t,ni.x,ni.y,ni.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ni.fromBufferAttribute(this,t),ni.transformDirection(e),this.setXYZ(t,ni.x,ni.y,ni.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Ui(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=bn(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ui(t,this.array)),t}setX(e,t){return this.normalized&&(t=bn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ui(t,this.array)),t}setY(e,t){return this.normalized&&(t=bn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ui(t,this.array)),t}setZ(e,t){return this.normalized&&(t=bn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ui(t,this.array)),t}setW(e,t){return this.normalized&&(t=bn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=bn(t,this.array),n=bn(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=bn(t,this.array),n=bn(n,this.array),i=bn(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=bn(t,this.array),n=bn(n,this.array),i=bn(i,this.array),r=bn(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Mh&&(e.usage=this.usage),e}};var uc=class extends Mn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var dc=class extends Mn{constructor(e,t,n){super(new Uint32Array(e),t,n)}},to=class extends Mn{constructor(e,t,n){super(new Uint16Array(e),t,n),this.isFloat16BufferAttribute=!0}getX(e){let t=Wa(this.array[e*this.itemSize]);return this.normalized&&(t=Ui(t,this.array)),t}setX(e,t){return this.normalized&&(t=bn(t,this.array)),this.array[e*this.itemSize]=Ni(t),this}getY(e){let t=Wa(this.array[e*this.itemSize+1]);return this.normalized&&(t=Ui(t,this.array)),t}setY(e,t){return this.normalized&&(t=bn(t,this.array)),this.array[e*this.itemSize+1]=Ni(t),this}getZ(e){let t=Wa(this.array[e*this.itemSize+2]);return this.normalized&&(t=Ui(t,this.array)),t}setZ(e,t){return this.normalized&&(t=bn(t,this.array)),this.array[e*this.itemSize+2]=Ni(t),this}getW(e){let t=Wa(this.array[e*this.itemSize+3]);return this.normalized&&(t=Ui(t,this.array)),t}setW(e,t){return this.normalized&&(t=bn(t,this.array)),this.array[e*this.itemSize+3]=Ni(t),this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=bn(t,this.array),n=bn(n,this.array)),this.array[e+0]=Ni(t),this.array[e+1]=Ni(n),this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=bn(t,this.array),n=bn(n,this.array),i=bn(i,this.array)),this.array[e+0]=Ni(t),this.array[e+1]=Ni(n),this.array[e+2]=Ni(i),this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=bn(t,this.array),n=bn(n,this.array),i=bn(i,this.array),r=bn(r,this.array)),this.array[e+0]=Ni(t),this.array[e+1]=Ni(n),this.array[e+2]=Ni(i),this.array[e+3]=Ni(r),this}},dn=class extends Mn{constructor(e,t,n){super(new Float32Array(e),t,n)}},Vm=0,$i=new Yt,Sl=new Wn,Zr=new A,Gi=new Nn,ka=new Nn,di=new A,vn=class s extends Ds{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Vm++}),this.uuid=ts(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Yf(e)?dc:uc)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new cn().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return $i.makeRotationFromQuaternion(e),this.applyMatrix4($i),this}rotateX(e){return $i.makeRotationX(e),this.applyMatrix4($i),this}rotateY(e){return $i.makeRotationY(e),this.applyMatrix4($i),this}rotateZ(e){return $i.makeRotationZ(e),this.applyMatrix4($i),this}translate(e,t,n){return $i.makeTranslation(e,t,n),this.applyMatrix4($i),this}scale(e,t,n){return $i.makeScale(e,t,n),this.applyMatrix4($i),this}lookAt(e){return Sl.lookAt(e),Sl.updateMatrix(),this.applyMatrix4(Sl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Zr).negate(),this.translate(Zr.x,Zr.y,Zr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let a=e[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new dn(n,3))}else{for(let n=0,i=t.count;n<i;n++){let r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Nn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new A(-1/0,-1/0,-1/0),new A(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];Gi.setFromBufferAttribute(r),this.morphTargetsRelative?(di.addVectors(this.boundingBox.min,Gi.min),this.boundingBox.expandByPoint(di),di.addVectors(this.boundingBox.max,Gi.max),this.boundingBox.expandByPoint(di)):(this.boundingBox.expandByPoint(Gi.min),this.boundingBox.expandByPoint(Gi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Xi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new A,1/0);return}if(e){let n=this.boundingSphere.center;if(Gi.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];ka.setFromBufferAttribute(o),this.morphTargetsRelative?(di.addVectors(Gi.min,ka.min),Gi.expandByPoint(di),di.addVectors(Gi.max,ka.max),Gi.expandByPoint(di)):(Gi.expandByPoint(ka.min),Gi.expandByPoint(ka.max))}Gi.getCenter(n);let i=0;for(let r=0,a=e.count;r<a;r++)di.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(di));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)di.fromBufferAttribute(o,l),c&&(Zr.fromBufferAttribute(e,l),di.add(Zr)),i=Math.max(i,n.distanceToSquared(di))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Mn(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let F=0;F<n.count;F++)o[F]=new A,c[F]=new A;let l=new A,h=new A,u=new A,d=new Re,p=new Re,g=new Re,x=new A,m=new A;function f(F,T,S){l.fromBufferAttribute(n,F),h.fromBufferAttribute(n,T),u.fromBufferAttribute(n,S),d.fromBufferAttribute(r,F),p.fromBufferAttribute(r,T),g.fromBufferAttribute(r,S),h.sub(l),u.sub(l),p.sub(d),g.sub(d);let N=1/(p.x*g.y-g.x*p.y);isFinite(N)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(N),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(N),o[F].add(x),o[T].add(x),o[S].add(x),c[F].add(m),c[T].add(m),c[S].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let F=0,T=y.length;F<T;++F){let S=y[F],N=S.start,ie=S.count;for(let J=N,se=N+ie;J<se;J+=3)f(e.getX(J+0),e.getX(J+1),e.getX(J+2))}let v=new A,b=new A,I=new A,C=new A;function U(F){I.fromBufferAttribute(i,F),C.copy(I);let T=o[F];v.copy(T),v.sub(I.multiplyScalar(I.dot(T))).normalize(),b.crossVectors(C,T);let N=b.dot(c[F])<0?-1:1;a.setXYZW(F,v.x,v.y,v.z,N)}for(let F=0,T=y.length;F<T;++F){let S=y[F],N=S.start,ie=S.count;for(let J=N,se=N+ie;J<se;J+=3)U(e.getX(J+0)),U(e.getX(J+1)),U(e.getX(J+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Mn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let i=new A,r=new A,a=new A,o=new A,c=new A,l=new A,h=new A,u=new A;if(e)for(let d=0,p=e.count;d<p;d+=3){let g=e.getX(d+0),x=e.getX(d+1),m=e.getX(d+2);i.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,m),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,m),o.add(h),c.add(h),l.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,p=t.count;d<p;d+=3)i.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)di.fromBufferAttribute(e,t),di.normalize(),e.setXYZ(t,di.x,di.y,di.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,u=o.normalized,d=new l.constructor(c.length*h),p=0,g=0;for(let x=0,m=c.length;x<m;x++){o.isInterleavedBufferAttribute?p=c[x]*o.data.stride+o.offset:p=c[x]*h;for(let f=0;f<h;f++)d[g++]=l[p++]}return new Mn(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let o in i){let c=i[o],l=e(c,n);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){let d=l[h],p=e(d,n);c.push(p)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let i={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let p=l[u];h.push(p.toJSON(e.data))}h.length>0&&(i[c]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let i=e.attributes;for(let l in i){let h=i[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Fd=new Yt,dr=new er,No=new Xi,Od=new A,Fo=new A,Oo=new A,ko=new A,El=new A,Bo=new A,kd=new A,zo=new A,Ht=class extends Wn{constructor(e=new vn,t=new Ti){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let o=this.morphTargetInfluences;if(r&&o){Bo.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],u=r[c];h!==0&&(El.fromBufferAttribute(u,e),a?Bo.addScaledVector(El,h):Bo.addScaledVector(El.sub(t),h))}t.add(Bo)}return t}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),No.copy(n.boundingSphere),No.applyMatrix4(r),dr.copy(e.ray).recast(e.near),!(No.containsPoint(dr.origin)===!1&&(dr.intersectSphere(No,Od)===null||dr.origin.distanceToSquared(Od)>(e.far-e.near)**2))&&(Fd.copy(r).invert(),dr.copy(e.ray).applyMatrix4(Fd),!(n.boundingBox!==null&&dr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,dr)))}_computeIntersections(e,t,n){let i,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=d.length;g<x;g++){let m=d[g],f=a[m.materialIndex],y=Math.max(m.start,p.start),v=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let b=y,I=v;b<I;b+=3){let C=o.getX(b),U=o.getX(b+1),F=o.getX(b+2);i=Ho(this,f,e,n,l,h,u,C,U,F),i&&(i.faceIndex=Math.floor(b/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let g=Math.max(0,p.start),x=Math.min(o.count,p.start+p.count);for(let m=g,f=x;m<f;m+=3){let y=o.getX(m),v=o.getX(m+1),b=o.getX(m+2);i=Ho(this,a,e,n,l,h,u,y,v,b),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,x=d.length;g<x;g++){let m=d[g],f=a[m.materialIndex],y=Math.max(m.start,p.start),v=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let b=y,I=v;b<I;b+=3){let C=b,U=b+1,F=b+2;i=Ho(this,f,e,n,l,h,u,C,U,F),i&&(i.faceIndex=Math.floor(b/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let g=Math.max(0,p.start),x=Math.min(c.count,p.start+p.count);for(let m=g,f=x;m<f;m+=3){let y=m,v=m+1,b=m+2;i=Ho(this,a,e,n,l,h,u,y,v,b),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}};function Gm(s,e,t,n,i,r,a,o){let c;if(e.side===Ei?c=n.intersectTriangle(a,r,i,!0,o):c=n.intersectTriangle(i,r,a,e.side===ns,o),c===null)return null;zo.copy(o),zo.applyMatrix4(s.matrixWorld);let l=t.ray.origin.distanceTo(zo);return l<t.near||l>t.far?null:{distance:l,point:zo.clone(),object:s}}function Ho(s,e,t,n,i,r,a,o,c,l){s.getVertexPosition(o,Fo),s.getVertexPosition(c,Oo),s.getVertexPosition(l,ko);let h=Gm(s,e,t,n,Fo,Oo,ko,kd);if(h){let u=new A;xr.getBarycoord(kd,Fo,Oo,ko,u),i&&(h.uv=xr.getInterpolatedAttribute(i,o,c,l,u,new Re)),r&&(h.uv1=xr.getInterpolatedAttribute(r,o,c,l,u,new Re)),a&&(h.normal=xr.getInterpolatedAttribute(a,o,c,l,u,new A),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:c,c:l,normal:new A,materialIndex:0};xr.getNormal(Fo,Oo,ko,d.normal),h.face=d,h.barycoord=u}return h}var Ai=class s extends vn{constructor(e=1,t=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],u=[],d=0,p=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,i,a,2),g("x","z","y",1,-1,e,n,-t,i,a,3),g("x","y","z",1,-1,e,t,n,i,r,4),g("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new dn(l,3)),this.setAttribute("normal",new dn(h,3)),this.setAttribute("uv",new dn(u,2));function g(x,m,f,y,v,b,I,C,U,F,T){let S=b/U,N=I/F,ie=b/2,J=I/2,se=C/2,Ee=U+1,ae=F+1,ye=0,ne=0,st=new A;for(let dt=0;dt<ae;dt++){let At=dt*N-J;for(let ln=0;ln<Ee;ln++){let Un=ln*S-ie;st[x]=Un*y,st[m]=At*v,st[f]=se,l.push(st.x,st.y,st.z),st[x]=0,st[m]=0,st[f]=C>0?1:-1,h.push(st.x,st.y,st.z),u.push(ln/U),u.push(1-dt/F),ye+=1}}for(let dt=0;dt<F;dt++)for(let At=0;At<U;At++){let ln=d+At+Ee*dt,Un=d+At+Ee*(dt+1),Me=d+(At+1)+Ee*(dt+1),He=d+(At+1)+Ee*dt;c.push(ln,Un,He),c.push(Un,Me,He),ne+=6}o.addGroup(p,ne,T),p+=ne,d+=ye}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function xa(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function Li(s){let e={};for(let t=0;t<s.length;t++){let n=xa(s[t]);for(let i in n)e[i]=n[i]}return e}function Wm(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Jf(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:En.workingColorSpace}var Xm={clone:xa,merge:Li},qm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,jm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,mi=class extends qi{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=qm,this.fragmentShader=jm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=xa(e.uniforms),this.uniformsGroups=Wm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?t.uniforms[i]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[i]={type:"m4",value:a.toArray()}:t.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},fc=class extends Wn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Yt,this.projectionMatrix=new Yt,this.projectionMatrixInverse=new Yt,this.coordinateSystem=Cs}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Zs=new A,Bd=new Re,zd=new Re,ri=class extends fc{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ba*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ja*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ba*2*Math.atan(Math.tan(ja*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Zs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Zs.x,Zs.y).multiplyScalar(-e/Zs.z),Zs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Zs.x,Zs.y).multiplyScalar(-e/Zs.z)}getViewSize(e,t){return this.getViewBounds(e,Bd,zd),t.subVectors(zd,Bd)}setViewOffset(e,t,n,i,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ja*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*i/c,t-=a.offsetY*n/l,i*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Jr=-90,Qr=1,Th=class extends Wn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new ri(Jr,Qr,e,t);i.layers=this.layers,this.add(i);let r=new ri(Jr,Qr,e,t);r.layers=this.layers,this.add(r);let a=new ri(Jr,Qr,e,t);a.layers=this.layers,this.add(a);let o=new ri(Jr,Qr,e,t);o.layers=this.layers,this.add(o);let c=new ri(Jr,Qr,e,t);c.layers=this.layers,this.add(c);let l=new ri(Jr,Qr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===Cs)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===oc)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,a),e.setRenderTarget(n,2,i),e.render(t,o),e.setRenderTarget(n,3,i),e.render(t,c),e.setRenderTarget(n,4,i),e.render(t,l),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(u,d,p),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},pc=class extends pi{constructor(e,t,n,i,r,a,o,c,l,h){e=e!==void 0?e:[],t=t!==void 0?t:ua,super(e,t,n,i,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ah=class extends fs{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new pc(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Si}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Ai(5,5,5),r=new mi({name:"CubemapFromEquirect",uniforms:xa(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ei,blending:Qs});r.uniforms.tEquirect.value=t;let a=new Ht(i,r),o=t.minFilter;return t.minFilter===es&&(t.minFilter=Si),new Th(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,i){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(r)}},wl=new A,Ym=new A,Km=new cn,ii=class{constructor(e=new A(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=wl.subVectors(n,t).cross(Ym.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(wl),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Km.getNormalMatrix(e),i=this.coplanarPoint(wl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},fr=new Xi,Vo=new A,no=class{constructor(e=new ii,t=new ii,n=new ii,i=new ii,r=new ii,a=new ii){this.planes=[e,t,n,i,r,a]}set(e,t,n,i,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Cs){let n=this.planes,i=e.elements,r=i[0],a=i[1],o=i[2],c=i[3],l=i[4],h=i[5],u=i[6],d=i[7],p=i[8],g=i[9],x=i[10],m=i[11],f=i[12],y=i[13],v=i[14],b=i[15];if(n[0].setComponents(c-r,d-l,m-p,b-f).normalize(),n[1].setComponents(c+r,d+l,m+p,b+f).normalize(),n[2].setComponents(c+a,d+h,m+g,b+y).normalize(),n[3].setComponents(c-a,d-h,m-g,b-y).normalize(),n[4].setComponents(c-o,d-u,m-x,b-v).normalize(),t===Cs)n[5].setComponents(c+o,d+u,m+x,b+v).normalize();else if(t===oc)n[5].setComponents(o,u,x,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),fr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),fr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(fr)}intersectsSprite(e){return fr.center.set(0,0,0),fr.radius=.7071067811865476,fr.applyMatrix4(e.matrixWorld),this.intersectsSphere(fr)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Vo.x=i.normal.x>0?e.max.x:e.min.x,Vo.y=i.normal.y>0?e.max.y:e.min.y,Vo.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Vo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Qf(){let s=null,e=!1,t=null,n=null;function i(r,a){t(r,a),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function Zm(s){let e=new WeakMap;function t(o,c){let l=o.array,h=o.usage,u=l.byteLength,d=s.createBuffer();s.bindBuffer(c,d),s.bufferData(c,l,h),o.onUploadCallback();let p;if(l instanceof Float32Array)p=s.FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?p=s.HALF_FLOAT:p=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=s.SHORT;else if(l instanceof Uint32Array)p=s.UNSIGNED_INT;else if(l instanceof Int32Array)p=s.INT;else if(l instanceof Int8Array)p=s.BYTE;else if(l instanceof Uint8Array)p=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,c,l){let h=c.array,u=c.updateRanges;if(s.bindBuffer(l,o),u.length===0)s.bufferSubData(l,0,h);else{u.sort((p,g)=>p.start-g.start);let d=0;for(let p=1;p<u.length;p++){let g=u[d],x=u[p];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,u[d]=x)}u.length=d+1;for(let p=0,g=u.length;p<g;p++){let x=u[p];s.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(s.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:i,remove:r,update:a}}var Ls=class s extends vn{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(i),l=o+1,h=c+1,u=e/o,d=t/c,p=[],g=[],x=[],m=[];for(let f=0;f<h;f++){let y=f*d-a;for(let v=0;v<l;v++){let b=v*u-r;g.push(b,-y,0),x.push(0,0,1),m.push(v/o),m.push(1-f/c)}}for(let f=0;f<c;f++)for(let y=0;y<o;y++){let v=y+l*f,b=y+l*(f+1),I=y+1+l*(f+1),C=y+1+l*f;p.push(v,b,C),p.push(b,I,C)}this.setIndex(p),this.setAttribute("position",new dn(g,3)),this.setAttribute("normal",new dn(x,3)),this.setAttribute("uv",new dn(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}},Jm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Qm=`#ifdef USE_ALPHAHASH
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
#endif`,$m=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,eg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,tg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ng=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ig=`#ifdef USE_AOMAP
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
#endif`,sg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,rg=`#ifdef USE_BATCHING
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
#endif`,ag=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,og=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,cg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,lg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,hg=`#ifdef USE_IRIDESCENCE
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
#endif`,ug=`#ifdef USE_BUMPMAP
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
#endif`,dg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,fg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,pg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,mg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,gg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,bg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,xg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,_g=`#if defined( USE_COLOR_ALPHA )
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
#endif`,vg=`#define PI 3.141592653589793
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
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,yg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Mg=`vec3 transformedNormal = objectNormal;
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
#endif`,Sg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Eg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,wg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Tg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ag="gl_FragColor = linearToOutputTexel( gl_FragColor );",Rg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Cg=`#ifdef USE_ENVMAP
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
#endif`,Pg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Ig=`#ifdef USE_ENVMAP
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
#endif`,Dg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Lg=`#ifdef USE_ENVMAP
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
#endif`,Ug=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ng=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Fg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Og=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,kg=`#ifdef USE_GRADIENTMAP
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
}`,Bg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,zg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Hg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Vg=`uniform bool receiveShadow;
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
#endif`,Gg=`#ifdef USE_ENVMAP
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
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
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
#endif`,Wg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Xg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,qg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,jg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Yg=`PhysicalMaterial material;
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
#endif`,Kg=`struct PhysicalMaterial {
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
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
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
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
}`,Zg=`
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
#endif`,Jg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Qg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,$g=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,e0=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,t0=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,n0=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,i0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,s0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,r0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,a0=`#if defined( USE_POINTS_UV )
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
#endif`,o0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,c0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,l0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,h0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,u0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,d0=`#ifdef USE_MORPHTARGETS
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
#endif`,f0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,p0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,m0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,g0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,b0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,x0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,_0=`#ifdef USE_NORMALMAP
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
#endif`,v0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,y0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,M0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,S0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,E0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,w0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,T0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,A0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,R0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,C0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,P0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,I0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,D0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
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
#endif`,L0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,U0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,N0=`float getShadowMask() {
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
}`,F0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,O0=`#ifdef USE_SKINNING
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
#endif`,k0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,B0=`#ifdef USE_SKINNING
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
#endif`,z0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,H0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,V0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,G0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,W0=`#ifdef USE_TRANSMISSION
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
#endif`,X0=`#ifdef USE_TRANSMISSION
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
#endif`,q0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,j0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Y0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,K0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Z0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,J0=`uniform sampler2D t2D;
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
}`,Q0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,eb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,tb=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,nb=`#include <common>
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
}`,ib=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,sb=`#define DISTANCE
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
}`,rb=`#define DISTANCE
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
}`,ab=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ob=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cb=`uniform float scale;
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
}`,lb=`uniform vec3 diffuse;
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
}`,hb=`#include <common>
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
}`,ub=`uniform vec3 diffuse;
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
}`,db=`#define LAMBERT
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
}`,fb=`#define LAMBERT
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
}`,pb=`#define MATCAP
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
}`,mb=`#define MATCAP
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
}`,gb=`#define NORMAL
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
}`,bb=`#define NORMAL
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
}`,xb=`#define PHONG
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
}`,_b=`#define PHONG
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
}`,vb=`#define STANDARD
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
}`,yb=`#define STANDARD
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
}`,Mb=`#define TOON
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
}`,Sb=`#define TOON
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
}`,Eb=`uniform float size;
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
}`,wb=`uniform vec3 diffuse;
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
}`,Tb=`#include <common>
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
}`,Ab=`uniform vec3 color;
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
}`,Rb=`uniform float rotation;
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
}`,Cb=`uniform vec3 diffuse;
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
}`,_n={alphahash_fragment:Jm,alphahash_pars_fragment:Qm,alphamap_fragment:$m,alphamap_pars_fragment:eg,alphatest_fragment:tg,alphatest_pars_fragment:ng,aomap_fragment:ig,aomap_pars_fragment:sg,batching_pars_vertex:rg,batching_vertex:ag,begin_vertex:og,beginnormal_vertex:cg,bsdfs:lg,iridescence_fragment:hg,bumpmap_pars_fragment:ug,clipping_planes_fragment:dg,clipping_planes_pars_fragment:fg,clipping_planes_pars_vertex:pg,clipping_planes_vertex:mg,color_fragment:gg,color_pars_fragment:bg,color_pars_vertex:xg,color_vertex:_g,common:vg,cube_uv_reflection_fragment:yg,defaultnormal_vertex:Mg,displacementmap_pars_vertex:Sg,displacementmap_vertex:Eg,emissivemap_fragment:wg,emissivemap_pars_fragment:Tg,colorspace_fragment:Ag,colorspace_pars_fragment:Rg,envmap_fragment:Cg,envmap_common_pars_fragment:Pg,envmap_pars_fragment:Ig,envmap_pars_vertex:Dg,envmap_physical_pars_fragment:Gg,envmap_vertex:Lg,fog_vertex:Ug,fog_pars_vertex:Ng,fog_fragment:Fg,fog_pars_fragment:Og,gradientmap_pars_fragment:kg,lightmap_pars_fragment:Bg,lights_lambert_fragment:zg,lights_lambert_pars_fragment:Hg,lights_pars_begin:Vg,lights_toon_fragment:Wg,lights_toon_pars_fragment:Xg,lights_phong_fragment:qg,lights_phong_pars_fragment:jg,lights_physical_fragment:Yg,lights_physical_pars_fragment:Kg,lights_fragment_begin:Zg,lights_fragment_maps:Jg,lights_fragment_end:Qg,logdepthbuf_fragment:$g,logdepthbuf_pars_fragment:e0,logdepthbuf_pars_vertex:t0,logdepthbuf_vertex:n0,map_fragment:i0,map_pars_fragment:s0,map_particle_fragment:r0,map_particle_pars_fragment:a0,metalnessmap_fragment:o0,metalnessmap_pars_fragment:c0,morphinstance_vertex:l0,morphcolor_vertex:h0,morphnormal_vertex:u0,morphtarget_pars_vertex:d0,morphtarget_vertex:f0,normal_fragment_begin:p0,normal_fragment_maps:m0,normal_pars_fragment:g0,normal_pars_vertex:b0,normal_vertex:x0,normalmap_pars_fragment:_0,clearcoat_normal_fragment_begin:v0,clearcoat_normal_fragment_maps:y0,clearcoat_pars_fragment:M0,iridescence_pars_fragment:S0,opaque_fragment:E0,packing:w0,premultiplied_alpha_fragment:T0,project_vertex:A0,dithering_fragment:R0,dithering_pars_fragment:C0,roughnessmap_fragment:P0,roughnessmap_pars_fragment:I0,shadowmap_pars_fragment:D0,shadowmap_pars_vertex:L0,shadowmap_vertex:U0,shadowmask_pars_fragment:N0,skinbase_vertex:F0,skinning_pars_vertex:O0,skinning_vertex:k0,skinnormal_vertex:B0,specularmap_fragment:z0,specularmap_pars_fragment:H0,tonemapping_fragment:V0,tonemapping_pars_fragment:G0,transmission_fragment:W0,transmission_pars_fragment:X0,uv_pars_fragment:q0,uv_pars_vertex:j0,uv_vertex:Y0,worldpos_vertex:K0,background_vert:Z0,background_frag:J0,backgroundCube_vert:Q0,backgroundCube_frag:$0,cube_vert:eb,cube_frag:tb,depth_vert:nb,depth_frag:ib,distanceRGBA_vert:sb,distanceRGBA_frag:rb,equirect_vert:ab,equirect_frag:ob,linedashed_vert:cb,linedashed_frag:lb,meshbasic_vert:hb,meshbasic_frag:ub,meshlambert_vert:db,meshlambert_frag:fb,meshmatcap_vert:pb,meshmatcap_frag:mb,meshnormal_vert:gb,meshnormal_frag:bb,meshphong_vert:xb,meshphong_frag:_b,meshphysical_vert:vb,meshphysical_frag:yb,meshtoon_vert:Mb,meshtoon_frag:Sb,points_vert:Eb,points_frag:wb,shadow_vert:Tb,shadow_frag:Ab,sprite_vert:Rb,sprite_frag:Cb},ht={common:{diffuse:{value:new Ot(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new cn},alphaMap:{value:null},alphaMapTransform:{value:new cn},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new cn}},envmap:{envMap:{value:null},envMapRotation:{value:new cn},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new cn}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new cn}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new cn},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new cn},normalScale:{value:new Re(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new cn},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new cn}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new cn}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new cn}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ot(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ot(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new cn},alphaTest:{value:0},uvTransform:{value:new cn}},sprite:{diffuse:{value:new Ot(16777215)},opacity:{value:1},center:{value:new Re(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new cn},alphaMap:{value:null},alphaMapTransform:{value:new cn},alphaTest:{value:0}}},ps={basic:{uniforms:Li([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.fog]),vertexShader:_n.meshbasic_vert,fragmentShader:_n.meshbasic_frag},lambert:{uniforms:Li([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,ht.lights,{emissive:{value:new Ot(0)}}]),vertexShader:_n.meshlambert_vert,fragmentShader:_n.meshlambert_frag},phong:{uniforms:Li([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,ht.lights,{emissive:{value:new Ot(0)},specular:{value:new Ot(1118481)},shininess:{value:30}}]),vertexShader:_n.meshphong_vert,fragmentShader:_n.meshphong_frag},standard:{uniforms:Li([ht.common,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.roughnessmap,ht.metalnessmap,ht.fog,ht.lights,{emissive:{value:new Ot(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:_n.meshphysical_vert,fragmentShader:_n.meshphysical_frag},toon:{uniforms:Li([ht.common,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.gradientmap,ht.fog,ht.lights,{emissive:{value:new Ot(0)}}]),vertexShader:_n.meshtoon_vert,fragmentShader:_n.meshtoon_frag},matcap:{uniforms:Li([ht.common,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,{matcap:{value:null}}]),vertexShader:_n.meshmatcap_vert,fragmentShader:_n.meshmatcap_frag},points:{uniforms:Li([ht.points,ht.fog]),vertexShader:_n.points_vert,fragmentShader:_n.points_frag},dashed:{uniforms:Li([ht.common,ht.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:_n.linedashed_vert,fragmentShader:_n.linedashed_frag},depth:{uniforms:Li([ht.common,ht.displacementmap]),vertexShader:_n.depth_vert,fragmentShader:_n.depth_frag},normal:{uniforms:Li([ht.common,ht.bumpmap,ht.normalmap,ht.displacementmap,{opacity:{value:1}}]),vertexShader:_n.meshnormal_vert,fragmentShader:_n.meshnormal_frag},sprite:{uniforms:Li([ht.sprite,ht.fog]),vertexShader:_n.sprite_vert,fragmentShader:_n.sprite_frag},background:{uniforms:{uvTransform:{value:new cn},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:_n.background_vert,fragmentShader:_n.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new cn}},vertexShader:_n.backgroundCube_vert,fragmentShader:_n.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:_n.cube_vert,fragmentShader:_n.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:_n.equirect_vert,fragmentShader:_n.equirect_frag},distanceRGBA:{uniforms:Li([ht.common,ht.displacementmap,{referencePosition:{value:new A},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:_n.distanceRGBA_vert,fragmentShader:_n.distanceRGBA_frag},shadow:{uniforms:Li([ht.lights,ht.fog,{color:{value:new Ot(0)},opacity:{value:1}}]),vertexShader:_n.shadow_vert,fragmentShader:_n.shadow_frag}};ps.physical={uniforms:Li([ps.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new cn},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new cn},clearcoatNormalScale:{value:new Re(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new cn},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new cn},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new cn},sheen:{value:0},sheenColor:{value:new Ot(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new cn},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new cn},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new cn},transmissionSamplerSize:{value:new Re},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new cn},attenuationDistance:{value:0},attenuationColor:{value:new Ot(0)},specularColor:{value:new Ot(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new cn},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new cn},anisotropyVector:{value:new Re},anisotropyMap:{value:null},anisotropyMapTransform:{value:new cn}}]),vertexShader:_n.meshphysical_vert,fragmentShader:_n.meshphysical_frag};var Go={r:0,b:0,g:0},pr=new gs,Pb=new Yt;function Ib(s,e,t,n,i,r,a){let o=new Ot(0),c=r===!0?0:1,l,h,u=null,d=0,p=null;function g(y){let v=y.isScene===!0?y.background:null;return v&&v.isTexture&&(v=(y.backgroundBlurriness>0?t:e).get(v)),v}function x(y){let v=!1,b=g(y);b===null?f(o,c):b&&b.isColor&&(f(b,1),v=!0);let I=s.xr.getEnvironmentBlendMode();I==="additive"?n.buffers.color.setClear(0,0,0,1,a):I==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(s.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(y,v){let b=g(v);b&&(b.isCubeTexture||b.mapping===Fc)?(h===void 0&&(h=new Ht(new Ai(1,1,1),new mi({name:"BackgroundCubeMaterial",uniforms:xa(ps.backgroundCube.uniforms),vertexShader:ps.backgroundCube.vertexShader,fragmentShader:ps.backgroundCube.fragmentShader,side:Ei,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(I,C,U){this.matrixWorld.copyPosition(U.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),pr.copy(v.backgroundRotation),pr.x*=-1,pr.y*=-1,pr.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(pr.y*=-1,pr.z*=-1),h.material.uniforms.envMap.value=b,h.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Pb.makeRotationFromEuler(pr)),h.material.toneMapped=En.getTransfer(b.colorSpace)!==zn,(u!==b||d!==b.version||p!==s.toneMapping)&&(h.material.needsUpdate=!0,u=b,d=b.version,p=s.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new Ht(new Ls(2,2),new mi({name:"BackgroundMaterial",uniforms:xa(ps.background.uniforms),vertexShader:ps.background.vertexShader,fragmentShader:ps.background.fragmentShader,side:ns,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=En.getTransfer(b.colorSpace)!==zn,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(u!==b||d!==b.version||p!==s.toneMapping)&&(l.material.needsUpdate=!0,u=b,d=b.version,p=s.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function f(y,v){y.getRGB(Go,Jf(s)),n.buffers.color.setClear(Go.r,Go.g,Go.b,v,a)}return{getClearColor:function(){return o},setClearColor:function(y,v=1){o.set(y),c=v,f(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,f(o,c)},render:x,addToRenderList:m}}function Db(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null),r=i,a=!1;function o(S,N,ie,J,se){let Ee=!1,ae=u(J,ie,N);r!==ae&&(r=ae,l(r.object)),Ee=p(S,J,ie,se),Ee&&g(S,J,ie,se),se!==null&&e.update(se,s.ELEMENT_ARRAY_BUFFER),(Ee||a)&&(a=!1,b(S,N,ie,J),se!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(se).buffer))}function c(){return s.createVertexArray()}function l(S){return s.bindVertexArray(S)}function h(S){return s.deleteVertexArray(S)}function u(S,N,ie){let J=ie.wireframe===!0,se=n[S.id];se===void 0&&(se={},n[S.id]=se);let Ee=se[N.id];Ee===void 0&&(Ee={},se[N.id]=Ee);let ae=Ee[J];return ae===void 0&&(ae=d(c()),Ee[J]=ae),ae}function d(S){let N=[],ie=[],J=[];for(let se=0;se<t;se++)N[se]=0,ie[se]=0,J[se]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:ie,attributeDivisors:J,object:S,attributes:{},index:null}}function p(S,N,ie,J){let se=r.attributes,Ee=N.attributes,ae=0,ye=ie.getAttributes();for(let ne in ye)if(ye[ne].location>=0){let dt=se[ne],At=Ee[ne];if(At===void 0&&(ne==="instanceMatrix"&&S.instanceMatrix&&(At=S.instanceMatrix),ne==="instanceColor"&&S.instanceColor&&(At=S.instanceColor)),dt===void 0||dt.attribute!==At||At&&dt.data!==At.data)return!0;ae++}return r.attributesNum!==ae||r.index!==J}function g(S,N,ie,J){let se={},Ee=N.attributes,ae=0,ye=ie.getAttributes();for(let ne in ye)if(ye[ne].location>=0){let dt=Ee[ne];dt===void 0&&(ne==="instanceMatrix"&&S.instanceMatrix&&(dt=S.instanceMatrix),ne==="instanceColor"&&S.instanceColor&&(dt=S.instanceColor));let At={};At.attribute=dt,dt&&dt.data&&(At.data=dt.data),se[ne]=At,ae++}r.attributes=se,r.attributesNum=ae,r.index=J}function x(){let S=r.newAttributes;for(let N=0,ie=S.length;N<ie;N++)S[N]=0}function m(S){f(S,0)}function f(S,N){let ie=r.newAttributes,J=r.enabledAttributes,se=r.attributeDivisors;ie[S]=1,J[S]===0&&(s.enableVertexAttribArray(S),J[S]=1),se[S]!==N&&(s.vertexAttribDivisor(S,N),se[S]=N)}function y(){let S=r.newAttributes,N=r.enabledAttributes;for(let ie=0,J=N.length;ie<J;ie++)N[ie]!==S[ie]&&(s.disableVertexAttribArray(ie),N[ie]=0)}function v(S,N,ie,J,se,Ee,ae){ae===!0?s.vertexAttribIPointer(S,N,ie,se,Ee):s.vertexAttribPointer(S,N,ie,J,se,Ee)}function b(S,N,ie,J){x();let se=J.attributes,Ee=ie.getAttributes(),ae=N.defaultAttributeValues;for(let ye in Ee){let ne=Ee[ye];if(ne.location>=0){let st=se[ye];if(st===void 0&&(ye==="instanceMatrix"&&S.instanceMatrix&&(st=S.instanceMatrix),ye==="instanceColor"&&S.instanceColor&&(st=S.instanceColor)),st!==void 0){let dt=st.normalized,At=st.itemSize,ln=e.get(st);if(ln===void 0)continue;let Un=ln.buffer,Me=ln.type,He=ln.bytesPerElement,Fe=Me===s.INT||Me===s.UNSIGNED_INT||st.gpuType===cu;if(st.isInterleavedBufferAttribute){let q=st.data,Gt=q.stride,sn=st.offset;if(q.isInstancedInterleavedBuffer){for(let $t=0;$t<ne.locationSize;$t++)f(ne.location+$t,q.meshPerAttribute);S.isInstancedMesh!==!0&&J._maxInstanceCount===void 0&&(J._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let $t=0;$t<ne.locationSize;$t++)m(ne.location+$t);s.bindBuffer(s.ARRAY_BUFFER,Un);for(let $t=0;$t<ne.locationSize;$t++)v(ne.location+$t,At/ne.locationSize,Me,dt,Gt*He,(sn+At/ne.locationSize*$t)*He,Fe)}else{if(st.isInstancedBufferAttribute){for(let q=0;q<ne.locationSize;q++)f(ne.location+q,st.meshPerAttribute);S.isInstancedMesh!==!0&&J._maxInstanceCount===void 0&&(J._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let q=0;q<ne.locationSize;q++)m(ne.location+q);s.bindBuffer(s.ARRAY_BUFFER,Un);for(let q=0;q<ne.locationSize;q++)v(ne.location+q,At/ne.locationSize,Me,dt,At*He,At/ne.locationSize*q*He,Fe)}}else if(ae!==void 0){let dt=ae[ye];if(dt!==void 0)switch(dt.length){case 2:s.vertexAttrib2fv(ne.location,dt);break;case 3:s.vertexAttrib3fv(ne.location,dt);break;case 4:s.vertexAttrib4fv(ne.location,dt);break;default:s.vertexAttrib1fv(ne.location,dt)}}}}y()}function I(){F();for(let S in n){let N=n[S];for(let ie in N){let J=N[ie];for(let se in J)h(J[se].object),delete J[se];delete N[ie]}delete n[S]}}function C(S){if(n[S.id]===void 0)return;let N=n[S.id];for(let ie in N){let J=N[ie];for(let se in J)h(J[se].object),delete J[se];delete N[ie]}delete n[S.id]}function U(S){for(let N in n){let ie=n[N];if(ie[S.id]===void 0)continue;let J=ie[S.id];for(let se in J)h(J[se].object),delete J[se];delete ie[S.id]}}function F(){T(),a=!0,r!==i&&(r=i,l(r.object))}function T(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:F,resetDefaultState:T,dispose:I,releaseStatesOfGeometry:C,releaseStatesOfProgram:U,initAttributes:x,enableAttribute:m,disableUnusedAttributes:y}}function Lb(s,e,t){let n;function i(l){n=l}function r(l,h){s.drawArrays(n,l,h),t.update(h,n,1)}function a(l,h,u){u!==0&&(s.drawArraysInstanced(n,l,h,u),t.update(h,n,u))}function o(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let p=0;for(let g=0;g<u;g++)p+=h[g];t.update(p,n,1)}function c(l,h,u,d){if(u===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<l.length;g++)a(l[g],h[g],d[g]);else{p.multiDrawArraysInstancedWEBGL(n,l,0,h,0,d,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*d[x];t.update(g,n,1)}}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function Ub(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let U=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(U.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(U){return!(U!==Fi&&n.convert(U)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(U){let F=U===Dr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(U!==Is&&n.convert(U)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&U!==Wi&&!F)}function c(U){if(U==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";U="mediump"}return U==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),p=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),f=s.getParameter(s.MAX_VERTEX_ATTRIBS),y=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),v=s.getParameter(s.MAX_VARYING_VECTORS),b=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),I=g>0,C=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:p,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:y,maxVaryings:v,maxFragmentUniforms:b,vertexTextures:I,maxSamples:C}}function Nb(s){let e=this,t=null,n=0,i=!1,r=!1,a=new ii,o=new cn,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let p=u.length!==0||d||n!==0||i;return i=d,n=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,p){let g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,f=s.get(u);if(!i||g===null||g.length===0||r&&!m)r?h(null):l();else{let y=r?0:n,v=y*4,b=f.clippingState||null;c.value=b,b=h(g,d,v,p);for(let I=0;I!==v;++I)b[I]=t[I];f.clippingState=b,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,p,g){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=c.value,g!==!0||m===null){let f=p+x*4,y=d.matrixWorldInverse;o.getNormalMatrix(y),(m===null||m.length<f)&&(m=new Float32Array(f));for(let v=0,b=p;v!==x;++v,b+=4)a.copy(u[v]).applyMatrix4(y,o),a.normal.toArray(m,b),m[b+3]=a.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function Fb(s){let e=new WeakMap;function t(a,o){return o===Yl?a.mapping=ua:o===Kl&&(a.mapping=da),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Yl||o===Kl)if(e.has(a)){let c=e.get(a).texture;return t(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new Ah(c.height);return l.fromEquirectangularTexture(s,a),e.set(a,l),a.addEventListener("dispose",i),t(l.texture,a.mapping)}else return null}}return a}function i(a){let o=a.target;o.removeEventListener("dispose",i);let c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var _a=class extends fc{constructor(e=-1,t=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,a=n+e,o=i+t,c=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},na=4,Hd=[.125,.215,.35,.446,.526,.582],_r=20,Tl=new _a,Vd=new Ot,Al=null,Rl=0,Cl=0,Pl=!1,gr=(1+Math.sqrt(5))/2,$r=1/gr,Gd=[new A(-gr,$r,0),new A(gr,$r,0),new A(-$r,0,gr),new A($r,0,gr),new A(0,gr,-$r),new A(0,gr,$r),new A(-1,1,-1),new A(1,1,-1),new A(-1,1,1),new A(1,1,1)],va=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100){Al=this._renderer.getRenderTarget(),Rl=this._renderer.getActiveCubeFace(),Cl=this._renderer.getActiveMipmapLevel(),Pl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,i,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=qd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Xd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Al,Rl,Cl),this._renderer.xr.enabled=Pl,e.scissorTest=!1,Wo(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ua||e.mapping===da?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Al=this._renderer.getRenderTarget(),Rl=this._renderer.getActiveCubeFace(),Cl=this._renderer.getActiveMipmapLevel(),Pl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Si,minFilter:Si,generateMipmaps:!1,type:Dr,format:Fi,colorSpace:Ri,depthBuffer:!1},i=Wd(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Wd(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Ob(r)),this._blurMaterial=kb(r,e,t)}return i}_compileMaterial(e){let t=new Ht(this._lodPlanes[0],e);this._renderer.compile(t,Tl)}_sceneToCubeUV(e,t,n,i){let o=new ri(90,1,t,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(Vd),h.toneMapping=$s,h.autoClear=!1;let p=new Ti({name:"PMREM.Background",side:Ei,depthWrite:!1,depthTest:!1}),g=new Ht(new Ai,p),x=!1,m=e.background;m?m.isColor&&(p.color.copy(m),e.background=null,x=!0):(p.color.copy(Vd),x=!0);for(let f=0;f<6;f++){let y=f%3;y===0?(o.up.set(0,c[f],0),o.lookAt(l[f],0,0)):y===1?(o.up.set(0,0,c[f]),o.lookAt(0,l[f],0)):(o.up.set(0,c[f],0),o.lookAt(0,0,l[f]));let v=this._cubeSize;Wo(i,y*v,f>2?v:0,v,v),h.setRenderTarget(i),x&&h.render(g,o),h.render(e,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===ua||e.mapping===da;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=qd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Xd());let r=i?this._cubemapMaterial:this._equirectMaterial,a=new Ht(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let c=this._cubeSize;Wo(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(a,Tl)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodPlanes.length;for(let r=1;r<i;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Gd[(i-r-1)%Gd.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,i,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,i,"latitudinal",r),this._halfBlur(a,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Ht(this._lodPlanes[i],l),d=l.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*_r-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):_r;m>_r&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${_r}`);let f=[],y=0;for(let U=0;U<_r;++U){let F=U/x,T=Math.exp(-F*F/2);f.push(T),U===0?y+=T:U<m&&(y+=2*T)}for(let U=0;U<f.length;U++)f[U]=f[U]/y;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=f,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:v}=this;d.dTheta.value=g,d.mipInt.value=v-n;let b=this._sizeLods[i],I=3*b*(i>v-na?i-v+na:0),C=4*(this._cubeSize-b);Wo(t,I,C,3*b,2*b),c.setRenderTarget(t),c.render(u,Tl)}};function Ob(s){let e=[],t=[],n=[],i=s,r=s-na+1+Hd.length;for(let a=0;a<r;a++){let o=Math.pow(2,i);t.push(o);let c=1/o;a>s-na?c=Hd[a-s+na-1]:a===0&&(c=0),n.push(c);let l=1/(o-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,g=6,x=3,m=2,f=1,y=new Float32Array(x*g*p),v=new Float32Array(m*g*p),b=new Float32Array(f*g*p);for(let C=0;C<p;C++){let U=C%3*2/3-1,F=C>2?0:-1,T=[U,F,0,U+2/3,F,0,U+2/3,F+1,0,U,F,0,U+2/3,F+1,0,U,F+1,0];y.set(T,x*g*C),v.set(d,m*g*C);let S=[C,C,C,C,C,C];b.set(S,f*g*C)}let I=new vn;I.setAttribute("position",new Mn(y,x)),I.setAttribute("uv",new Mn(v,m)),I.setAttribute("faceIndex",new Mn(b,f)),e.push(I),i>na&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Wd(s,e,t){let n=new fs(s,e,t);return n.texture.mapping=Fc,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Wo(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function kb(s,e,t){let n=new Float32Array(_r),i=new A(0,1,0);return new mi({name:"SphericalGaussianBlur",defines:{n:_r,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:gu(),fragmentShader:`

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
		`,blending:Qs,depthTest:!1,depthWrite:!1})}function Xd(){return new mi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:gu(),fragmentShader:`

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
		`,blending:Qs,depthTest:!1,depthWrite:!1})}function qd(){return new mi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:gu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Qs,depthTest:!1,depthWrite:!1})}function gu(){return`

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
	`}function Bb(s){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let c=o.mapping,l=c===Yl||c===Kl,h=c===ua||c===da;if(l||h){let u=e.get(o),d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return t===null&&(t=new va(s)),u=l?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{let p=o.image;return l&&p&&p.height>0||h&&p&&i(p)?(t===null&&(t=new va(s)),u=l?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function i(o){let c=0,l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function r(o){let c=o.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function zb(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&Ga("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Hb(s,e,t,n){let i={},r=new WeakMap;function a(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);for(let g in d.morphAttributes){let x=d.morphAttributes[g];for(let m=0,f=x.length;m<f;m++)e.remove(x[m])}d.removeEventListener("dispose",a),delete i[d.id];let p=r.get(d);p&&(e.remove(p),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(u,d){return i[d.id]===!0||(d.addEventListener("dispose",a),i[d.id]=!0,t.memory.geometries++),d}function c(u){let d=u.attributes;for(let g in d)e.update(d[g],s.ARRAY_BUFFER);let p=u.morphAttributes;for(let g in p){let x=p[g];for(let m=0,f=x.length;m<f;m++)e.update(x[m],s.ARRAY_BUFFER)}}function l(u){let d=[],p=u.index,g=u.attributes.position,x=0;if(p!==null){let y=p.array;x=p.version;for(let v=0,b=y.length;v<b;v+=3){let I=y[v+0],C=y[v+1],U=y[v+2];d.push(I,C,C,U,U,I)}}else if(g!==void 0){let y=g.array;x=g.version;for(let v=0,b=y.length/3-1;v<b;v+=3){let I=v+0,C=v+1,U=v+2;d.push(I,C,C,U,U,I)}}else return;let m=new(Yf(d)?dc:uc)(d,1);m.version=x;let f=r.get(u);f&&e.remove(f),r.set(u,m)}function h(u){let d=r.get(u);if(d){let p=u.index;p!==null&&d.version<p.version&&l(u)}else l(u);return r.get(u)}return{get:o,update:c,getWireframeAttribute:h}}function Vb(s,e,t){let n;function i(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function c(d,p){s.drawElements(n,p,r,d*a),t.update(p,n,1)}function l(d,p,g){g!==0&&(s.drawElementsInstanced(n,p,r,d*a,g),t.update(p,n,g))}function h(d,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,d,0,g);let m=0;for(let f=0;f<g;f++)m+=p[f];t.update(m,n,1)}function u(d,p,g,x){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<d.length;f++)l(d[f]/a,p[f],x[f]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,d,0,x,0,g);let f=0;for(let y=0;y<g;y++)f+=p[y]*x[y];t.update(f,n,1)}}this.setMode=i,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Gb(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case s.TRIANGLES:t.triangles+=o*(r/3);break;case s.LINES:t.lines+=o*(r/2);break;case s.LINE_STRIP:t.lines+=o*(r-1);break;case s.LINE_LOOP:t.lines+=o*r;break;case s.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function Wb(s,e,t){let n=new WeakMap,i=new Ln;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let T=function(){U.dispose(),n.delete(o),o.removeEventListener("dispose",T)};d!==void 0&&d.texture.dispose();let p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],v=0;p===!0&&(v=1),g===!0&&(v=2),x===!0&&(v=3);let b=o.attributes.position.count*v,I=1;b>e.maxTextureSize&&(I=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let C=new Float32Array(b*I*4*u),U=new lc(C,b,I,u);U.type=Wi,U.needsUpdate=!0;let F=v*4;for(let S=0;S<u;S++){let N=m[S],ie=f[S],J=y[S],se=b*I*4*S;for(let Ee=0;Ee<N.count;Ee++){let ae=Ee*F;p===!0&&(i.fromBufferAttribute(N,Ee),C[se+ae+0]=i.x,C[se+ae+1]=i.y,C[se+ae+2]=i.z,C[se+ae+3]=0),g===!0&&(i.fromBufferAttribute(ie,Ee),C[se+ae+4]=i.x,C[se+ae+5]=i.y,C[se+ae+6]=i.z,C[se+ae+7]=0),x===!0&&(i.fromBufferAttribute(J,Ee),C[se+ae+8]=i.x,C[se+ae+9]=i.y,C[se+ae+10]=i.z,C[se+ae+11]=J.itemSize===4?i.w:1)}}d={count:u,texture:U,size:new Re(b,I)},n.set(o,d),o.addEventListener("dispose",T)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",a.morphTexture,t);else{let p=0;for(let x=0;x<l.length;x++)p+=l[x];let g=o.morphTargetsRelative?1:1-p;c.getUniforms().setValue(s,"morphTargetBaseInfluence",g),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function Xb(s,e,t,n){let i=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=e.get(c,h);if(i.get(u)!==l&&(e.update(u),i.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),i.get(c)!==l&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;i.get(d)!==l&&(d.update(),i.set(d,l))}return u}function a(){i=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:a}}var mc=class extends pi{constructor(e,t,n,i,r,a,o,c,l,h=ra){if(h!==ra&&h!==pa)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===ra&&(n=vr),n===void 0&&h===pa&&(n=fa),super(null,i,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:wi,this.minFilter=c!==void 0?c:wi,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},$f=new pi,jd=new mc(1,1),ep=new lc,tp=new wh,np=new pc,Yd=[],Kd=[],Zd=new Float32Array(16),Jd=new Float32Array(9),Qd=new Float32Array(4);function Pa(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=Yd[i];if(r===void 0&&(r=new Float32Array(i),Yd[i]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,s[a].toArray(r,o)}return r}function ai(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function oi(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function zc(s,e){let t=Kd[e];t===void 0&&(t=new Int32Array(e),Kd[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function qb(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function jb(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ai(t,e))return;s.uniform2fv(this.addr,e),oi(t,e)}}function Yb(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(ai(t,e))return;s.uniform3fv(this.addr,e),oi(t,e)}}function Kb(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ai(t,e))return;s.uniform4fv(this.addr,e),oi(t,e)}}function Zb(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(ai(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),oi(t,e)}else{if(ai(t,n))return;Qd.set(n),s.uniformMatrix2fv(this.addr,!1,Qd),oi(t,n)}}function Jb(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(ai(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),oi(t,e)}else{if(ai(t,n))return;Jd.set(n),s.uniformMatrix3fv(this.addr,!1,Jd),oi(t,n)}}function Qb(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(ai(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),oi(t,e)}else{if(ai(t,n))return;Zd.set(n),s.uniformMatrix4fv(this.addr,!1,Zd),oi(t,n)}}function $b(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function ex(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ai(t,e))return;s.uniform2iv(this.addr,e),oi(t,e)}}function tx(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ai(t,e))return;s.uniform3iv(this.addr,e),oi(t,e)}}function nx(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ai(t,e))return;s.uniform4iv(this.addr,e),oi(t,e)}}function ix(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function sx(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ai(t,e))return;s.uniform2uiv(this.addr,e),oi(t,e)}}function rx(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ai(t,e))return;s.uniform3uiv(this.addr,e),oi(t,e)}}function ax(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ai(t,e))return;s.uniform4uiv(this.addr,e),oi(t,e)}}function ox(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(jd.compareFunction=jf,r=jd):r=$f,t.setTexture2D(e||r,i)}function cx(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||tp,i)}function lx(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||np,i)}function hx(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||ep,i)}function ux(s){switch(s){case 5126:return qb;case 35664:return jb;case 35665:return Yb;case 35666:return Kb;case 35674:return Zb;case 35675:return Jb;case 35676:return Qb;case 5124:case 35670:return $b;case 35667:case 35671:return ex;case 35668:case 35672:return tx;case 35669:case 35673:return nx;case 5125:return ix;case 36294:return sx;case 36295:return rx;case 36296:return ax;case 35678:case 36198:case 36298:case 36306:case 35682:return ox;case 35679:case 36299:case 36307:return cx;case 35680:case 36300:case 36308:case 36293:return lx;case 36289:case 36303:case 36311:case 36292:return hx}}function dx(s,e){s.uniform1fv(this.addr,e)}function fx(s,e){let t=Pa(e,this.size,2);s.uniform2fv(this.addr,t)}function px(s,e){let t=Pa(e,this.size,3);s.uniform3fv(this.addr,t)}function mx(s,e){let t=Pa(e,this.size,4);s.uniform4fv(this.addr,t)}function gx(s,e){let t=Pa(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function bx(s,e){let t=Pa(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function xx(s,e){let t=Pa(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function _x(s,e){s.uniform1iv(this.addr,e)}function vx(s,e){s.uniform2iv(this.addr,e)}function yx(s,e){s.uniform3iv(this.addr,e)}function Mx(s,e){s.uniform4iv(this.addr,e)}function Sx(s,e){s.uniform1uiv(this.addr,e)}function Ex(s,e){s.uniform2uiv(this.addr,e)}function wx(s,e){s.uniform3uiv(this.addr,e)}function Tx(s,e){s.uniform4uiv(this.addr,e)}function Ax(s,e,t){let n=this.cache,i=e.length,r=zc(t,i);ai(n,r)||(s.uniform1iv(this.addr,r),oi(n,r));for(let a=0;a!==i;++a)t.setTexture2D(e[a]||$f,r[a])}function Rx(s,e,t){let n=this.cache,i=e.length,r=zc(t,i);ai(n,r)||(s.uniform1iv(this.addr,r),oi(n,r));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||tp,r[a])}function Cx(s,e,t){let n=this.cache,i=e.length,r=zc(t,i);ai(n,r)||(s.uniform1iv(this.addr,r),oi(n,r));for(let a=0;a!==i;++a)t.setTextureCube(e[a]||np,r[a])}function Px(s,e,t){let n=this.cache,i=e.length,r=zc(t,i);ai(n,r)||(s.uniform1iv(this.addr,r),oi(n,r));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||ep,r[a])}function Ix(s){switch(s){case 5126:return dx;case 35664:return fx;case 35665:return px;case 35666:return mx;case 35674:return gx;case 35675:return bx;case 35676:return xx;case 5124:case 35670:return _x;case 35667:case 35671:return vx;case 35668:case 35672:return yx;case 35669:case 35673:return Mx;case 5125:return Sx;case 36294:return Ex;case 36295:return wx;case 36296:return Tx;case 35678:case 36198:case 36298:case 36306:case 35682:return Ax;case 35679:case 36299:case 36307:return Rx;case 35680:case 36300:case 36308:case 36293:return Cx;case 36289:case 36303:case 36311:case 36292:return Px}}var Rh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=ux(t.type)}},Ch=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Ix(t.type)}},Ph=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let o=i[r];o.setValue(e,t[o.id],n)}}},Il=/(\w+)(\])?(\[|\.)?/g;function $d(s,e){s.seq.push(e),s.map[e.id]=e}function Dx(s,e,t){let n=s.name,i=n.length;for(Il.lastIndex=0;;){let r=Il.exec(n),a=Il.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===i){$d(t,l===void 0?new Rh(o,s,e):new Ch(o,s,e));break}else{let u=t.map[o];u===void 0&&(u=new Ph(o),$d(t,u)),t=u}}}var oa=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=e.getActiveUniform(t,i),a=e.getUniformLocation(t,r.name);Dx(r,a,this)}}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let a=e[i];a.id in t&&n.push(a)}return n}};function ef(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var Lx=37297,Ux=0;function Nx(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=i;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var tf=new cn;function Fx(s){En._getMatrix(tf,En.workingColorSpace,s);let e=`mat3( ${tf.elements.map(t=>t.toFixed(4))} )`;switch(En.getTransfer(s)){case kc:return[e,"LinearTransferOETF"];case zn:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function nf(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),i=s.getShaderInfoLog(e).trim();if(n&&i==="")return"";let r=/ERROR: 0:(\d+)/.exec(i);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+i+`

`+Nx(s.getShaderSource(e),a)}else return i}function Ox(s,e){let t=Fx(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function kx(s,e){let t;switch(e){case jp:t="Linear";break;case Yp:t="Reinhard";break;case Kp:t="Cineon";break;case au:t="ACESFilmic";break;case Jp:t="AgX";break;case Qp:t="Neutral";break;case Zp:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Xo=new A;function Bx(){En.getLuminanceCoefficients(Xo);let s=Xo.x.toFixed(4),e=Xo.y.toFixed(4),t=Xo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function zx(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Xa).join(`
`)}function Hx(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Vx(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:s.getAttribLocation(e,a),locationSize:o}}return t}function Xa(s){return s!==""}function sf(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function rf(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Gx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ih(s){return s.replace(Gx,Xx)}var Wx=new Map;function Xx(s,e){let t=_n[e];if(t===void 0){let n=Wx.get(e);if(n!==void 0)t=_n[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Ih(t)}var qx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function af(s){return s.replace(qx,jx)}function jx(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function of(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Yx(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Nc?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===su?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Ts&&(e="SHADOWMAP_TYPE_VSM"),e}function Kx(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case ua:case da:e="ENVMAP_TYPE_CUBE";break;case Fc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Zx(s){let e="ENVMAP_MODE_REFLECTION";return s.envMap&&s.envMapMode===da&&(e="ENVMAP_MODE_REFRACTION"),e}function Jx(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Uf:e="ENVMAP_BLENDING_MULTIPLY";break;case Xp:e="ENVMAP_BLENDING_MIX";break;case qp:e="ENVMAP_BLENDING_ADD";break}return e}function Qx(s){let e=s.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function $x(s,e,t,n){let i=s.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=Yx(t),l=Kx(t),h=Zx(t),u=Jx(t),d=Qx(t),p=zx(t),g=Hx(r),x=i.createProgram(),m,f,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Xa).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Xa).join(`
`),f.length>0&&(f+=`
`)):(m=[of(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Xa).join(`
`),f=[of(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==$s?"#define TONE_MAPPING":"",t.toneMapping!==$s?_n.tonemapping_pars_fragment:"",t.toneMapping!==$s?kx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",_n.colorspace_pars_fragment,Ox("linearToOutputTexel",t.outputColorSpace),Bx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Xa).join(`
`)),a=Ih(a),a=sf(a,t),a=rf(a,t),o=Ih(o),o=sf(o,t),o=rf(o,t),a=af(a),o=af(o),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",t.glslVersion===_d?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===_d?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let v=y+m+a,b=y+f+o,I=ef(i,i.VERTEX_SHADER,v),C=ef(i,i.FRAGMENT_SHADER,b);i.attachShader(x,I),i.attachShader(x,C),t.index0AttributeName!==void 0?i.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(x,0,"position"),i.linkProgram(x);function U(N){if(s.debug.checkShaderErrors){let ie=i.getProgramInfoLog(x).trim(),J=i.getShaderInfoLog(I).trim(),se=i.getShaderInfoLog(C).trim(),Ee=!0,ae=!0;if(i.getProgramParameter(x,i.LINK_STATUS)===!1)if(Ee=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,x,I,C);else{let ye=nf(i,I,"vertex"),ne=nf(i,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(x,i.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+ie+`
`+ye+`
`+ne)}else ie!==""?console.warn("THREE.WebGLProgram: Program Info Log:",ie):(J===""||se==="")&&(ae=!1);ae&&(N.diagnostics={runnable:Ee,programLog:ie,vertexShader:{log:J,prefix:m},fragmentShader:{log:se,prefix:f}})}i.deleteShader(I),i.deleteShader(C),F=new oa(i,x),T=Vx(i,x)}let F;this.getUniforms=function(){return F===void 0&&U(this),F};let T;this.getAttributes=function(){return T===void 0&&U(this),T};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=i.getProgramParameter(x,Lx)),S},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Ux++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=I,this.fragmentShader=C,this}var e_=0,Dh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Lh(e),t.set(e,n)),n}},Lh=class{constructor(e){this.id=e_++,this.code=e,this.usedTimes=0}};function t_(s,e,t,n,i,r,a){let o=new hc,c=new Dh,l=new Set,h=[],u=i.logarithmicDepthBuffer,d=i.vertexTextures,p=i.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(T){return l.add(T),T===0?"uv":`uv${T}`}function m(T,S,N,ie,J){let se=ie.fog,Ee=J.geometry,ae=T.isMeshStandardMaterial?ie.environment:null,ye=(T.isMeshStandardMaterial?t:e).get(T.envMap||ae),ne=ye&&ye.mapping===Fc?ye.image.height:null,st=g[T.type];T.precision!==null&&(p=i.getMaxPrecision(T.precision),p!==T.precision&&console.warn("THREE.WebGLProgram.getParameters:",T.precision,"not supported, using",p,"instead."));let dt=Ee.morphAttributes.position||Ee.morphAttributes.normal||Ee.morphAttributes.color,At=dt!==void 0?dt.length:0,ln=0;Ee.morphAttributes.position!==void 0&&(ln=1),Ee.morphAttributes.normal!==void 0&&(ln=2),Ee.morphAttributes.color!==void 0&&(ln=3);let Un,Me,He,Fe;if(st){let jt=ps[st];Un=jt.vertexShader,Me=jt.fragmentShader}else Un=T.vertexShader,Me=T.fragmentShader,c.update(T),He=c.getVertexShaderID(T),Fe=c.getFragmentShaderID(T);let q=s.getRenderTarget(),Gt=s.state.buffers.depth.getReversed(),sn=J.isInstancedMesh===!0,$t=J.isBatchedMesh===!0,wn=!!T.map,we=!!T.matcap,Oe=!!ye,D=!!T.aoMap,ft=!!T.lightMap,ke=!!T.bumpMap,rt=!!T.normalMap,Je=!!T.displacementMap,tn=!!T.emissiveMap,bt=!!T.metalnessMap,R=!!T.roughnessMap,M=T.anisotropy>0,j=T.clearcoat>0,ce=T.dispersion>0,z=T.iridescence>0,be=T.sheen>0,Rt=T.transmission>0,ct=M&&!!T.anisotropyMap,xt=j&&!!T.clearcoatMap,gn=j&&!!T.clearcoatNormalMap,We=j&&!!T.clearcoatRoughnessMap,Mt=z&&!!T.iridescenceMap,nn=z&&!!T.iridescenceThicknessMap,an=be&&!!T.sheenColorMap,St=be&&!!T.sheenRoughnessMap,yn=!!T.specularMap,hn=!!T.specularColorMap,Fn=!!T.specularIntensityMap,B=Rt&&!!T.transmissionMap,ut=Rt&&!!T.thicknessMap,le=!!T.gradientMap,Ae=!!T.alphaMap,lt=T.alphaTest>0,pt=!!T.alphaHash,fn=!!T.extensions,Rn=$s;T.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(Rn=s.toneMapping);let si={shaderID:st,shaderType:T.type,shaderName:T.name,vertexShader:Un,fragmentShader:Me,defines:T.defines,customVertexShaderID:He,customFragmentShaderID:Fe,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:p,batching:$t,batchingColor:$t&&J._colorsTexture!==null,instancing:sn,instancingColor:sn&&J.instanceColor!==null,instancingMorph:sn&&J.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:q===null?s.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:Ri,alphaToCoverage:!!T.alphaToCoverage,map:wn,matcap:we,envMap:Oe,envMapMode:Oe&&ye.mapping,envMapCubeUVHeight:ne,aoMap:D,lightMap:ft,bumpMap:ke,normalMap:rt,displacementMap:d&&Je,emissiveMap:tn,normalMapObjectSpace:rt&&T.normalMapType===im,normalMapTangentSpace:rt&&T.normalMapType===qf,metalnessMap:bt,roughnessMap:R,anisotropy:M,anisotropyMap:ct,clearcoat:j,clearcoatMap:xt,clearcoatNormalMap:gn,clearcoatRoughnessMap:We,dispersion:ce,iridescence:z,iridescenceMap:Mt,iridescenceThicknessMap:nn,sheen:be,sheenColorMap:an,sheenRoughnessMap:St,specularMap:yn,specularColorMap:hn,specularIntensityMap:Fn,transmission:Rt,transmissionMap:B,thicknessMap:ut,gradientMap:le,opaque:T.transparent===!1&&T.blending===sa&&T.alphaToCoverage===!1,alphaMap:Ae,alphaTest:lt,alphaHash:pt,combine:T.combine,mapUv:wn&&x(T.map.channel),aoMapUv:D&&x(T.aoMap.channel),lightMapUv:ft&&x(T.lightMap.channel),bumpMapUv:ke&&x(T.bumpMap.channel),normalMapUv:rt&&x(T.normalMap.channel),displacementMapUv:Je&&x(T.displacementMap.channel),emissiveMapUv:tn&&x(T.emissiveMap.channel),metalnessMapUv:bt&&x(T.metalnessMap.channel),roughnessMapUv:R&&x(T.roughnessMap.channel),anisotropyMapUv:ct&&x(T.anisotropyMap.channel),clearcoatMapUv:xt&&x(T.clearcoatMap.channel),clearcoatNormalMapUv:gn&&x(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:We&&x(T.clearcoatRoughnessMap.channel),iridescenceMapUv:Mt&&x(T.iridescenceMap.channel),iridescenceThicknessMapUv:nn&&x(T.iridescenceThicknessMap.channel),sheenColorMapUv:an&&x(T.sheenColorMap.channel),sheenRoughnessMapUv:St&&x(T.sheenRoughnessMap.channel),specularMapUv:yn&&x(T.specularMap.channel),specularColorMapUv:hn&&x(T.specularColorMap.channel),specularIntensityMapUv:Fn&&x(T.specularIntensityMap.channel),transmissionMapUv:B&&x(T.transmissionMap.channel),thicknessMapUv:ut&&x(T.thicknessMap.channel),alphaMapUv:Ae&&x(T.alphaMap.channel),vertexTangents:!!Ee.attributes.tangent&&(rt||M),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!Ee.attributes.color&&Ee.attributes.color.itemSize===4,pointsUvs:J.isPoints===!0&&!!Ee.attributes.uv&&(wn||Ae),fog:!!se,useFog:T.fog===!0,fogExp2:!!se&&se.isFogExp2,flatShading:T.flatShading===!0,sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Gt,skinning:J.isSkinnedMesh===!0,morphTargets:Ee.morphAttributes.position!==void 0,morphNormals:Ee.morphAttributes.normal!==void 0,morphColors:Ee.morphAttributes.color!==void 0,morphTargetsCount:At,morphTextureStride:ln,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:T.dithering,shadowMapEnabled:s.shadowMap.enabled&&N.length>0,shadowMapType:s.shadowMap.type,toneMapping:Rn,decodeVideoTexture:wn&&T.map.isVideoTexture===!0&&En.getTransfer(T.map.colorSpace)===zn,decodeVideoTextureEmissive:tn&&T.emissiveMap.isVideoTexture===!0&&En.getTransfer(T.emissiveMap.colorSpace)===zn,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===ei,flipSided:T.side===Ei,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:fn&&T.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(fn&&T.extensions.multiDraw===!0||$t)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return si.vertexUv1s=l.has(1),si.vertexUv2s=l.has(2),si.vertexUv3s=l.has(3),l.clear(),si}function f(T){let S=[];if(T.shaderID?S.push(T.shaderID):(S.push(T.customVertexShaderID),S.push(T.customFragmentShaderID)),T.defines!==void 0)for(let N in T.defines)S.push(N),S.push(T.defines[N]);return T.isRawShaderMaterial===!1&&(y(S,T),v(S,T),S.push(s.outputColorSpace)),S.push(T.customProgramCacheKey),S.join()}function y(T,S){T.push(S.precision),T.push(S.outputColorSpace),T.push(S.envMapMode),T.push(S.envMapCubeUVHeight),T.push(S.mapUv),T.push(S.alphaMapUv),T.push(S.lightMapUv),T.push(S.aoMapUv),T.push(S.bumpMapUv),T.push(S.normalMapUv),T.push(S.displacementMapUv),T.push(S.emissiveMapUv),T.push(S.metalnessMapUv),T.push(S.roughnessMapUv),T.push(S.anisotropyMapUv),T.push(S.clearcoatMapUv),T.push(S.clearcoatNormalMapUv),T.push(S.clearcoatRoughnessMapUv),T.push(S.iridescenceMapUv),T.push(S.iridescenceThicknessMapUv),T.push(S.sheenColorMapUv),T.push(S.sheenRoughnessMapUv),T.push(S.specularMapUv),T.push(S.specularColorMapUv),T.push(S.specularIntensityMapUv),T.push(S.transmissionMapUv),T.push(S.thicknessMapUv),T.push(S.combine),T.push(S.fogExp2),T.push(S.sizeAttenuation),T.push(S.morphTargetsCount),T.push(S.morphAttributeCount),T.push(S.numDirLights),T.push(S.numPointLights),T.push(S.numSpotLights),T.push(S.numSpotLightMaps),T.push(S.numHemiLights),T.push(S.numRectAreaLights),T.push(S.numDirLightShadows),T.push(S.numPointLightShadows),T.push(S.numSpotLightShadows),T.push(S.numSpotLightShadowsWithMaps),T.push(S.numLightProbes),T.push(S.shadowMapType),T.push(S.toneMapping),T.push(S.numClippingPlanes),T.push(S.numClipIntersection),T.push(S.depthPacking)}function v(T,S){o.disableAll(),S.supportsVertexTextures&&o.enable(0),S.instancing&&o.enable(1),S.instancingColor&&o.enable(2),S.instancingMorph&&o.enable(3),S.matcap&&o.enable(4),S.envMap&&o.enable(5),S.normalMapObjectSpace&&o.enable(6),S.normalMapTangentSpace&&o.enable(7),S.clearcoat&&o.enable(8),S.iridescence&&o.enable(9),S.alphaTest&&o.enable(10),S.vertexColors&&o.enable(11),S.vertexAlphas&&o.enable(12),S.vertexUv1s&&o.enable(13),S.vertexUv2s&&o.enable(14),S.vertexUv3s&&o.enable(15),S.vertexTangents&&o.enable(16),S.anisotropy&&o.enable(17),S.alphaHash&&o.enable(18),S.batching&&o.enable(19),S.dispersion&&o.enable(20),S.batchingColor&&o.enable(21),T.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reverseDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),T.push(o.mask)}function b(T){let S=g[T.type],N;if(S){let ie=ps[S];N=Xm.clone(ie.uniforms)}else N=T.uniforms;return N}function I(T,S){let N;for(let ie=0,J=h.length;ie<J;ie++){let se=h[ie];if(se.cacheKey===S){N=se,++N.usedTimes;break}}return N===void 0&&(N=new $x(s,S,T,r),h.push(N)),N}function C(T){if(--T.usedTimes===0){let S=h.indexOf(T);h[S]=h[h.length-1],h.pop(),T.destroy()}}function U(T){c.remove(T)}function F(){c.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:b,acquireProgram:I,releaseProgram:C,releaseShaderCache:U,programs:h,dispose:F}}function n_(){let s=new WeakMap;function e(a){return s.has(a)}function t(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,c){s.get(a)[o]=c}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function i_(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function cf(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function lf(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function a(u,d,p,g,x,m){let f=s[e];return f===void 0?(f={id:u.id,object:u,geometry:d,material:p,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},s[e]=f):(f.id=u.id,f.object=u,f.geometry=d,f.material=p,f.groupOrder=g,f.renderOrder=u.renderOrder,f.z=x,f.group=m),e++,f}function o(u,d,p,g,x,m){let f=a(u,d,p,g,x,m);p.transmission>0?n.push(f):p.transparent===!0?i.push(f):t.push(f)}function c(u,d,p,g,x,m){let f=a(u,d,p,g,x,m);p.transmission>0?n.unshift(f):p.transparent===!0?i.unshift(f):t.unshift(f)}function l(u,d){t.length>1&&t.sort(u||i_),n.length>1&&n.sort(d||cf),i.length>1&&i.sort(d||cf)}function h(){for(let u=e,d=s.length;u<d;u++){let p=s[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:o,unshift:c,finish:h,sort:l}}function s_(){let s=new WeakMap;function e(n,i){let r=s.get(n),a;return r===void 0?(a=new lf,s.set(n,[a])):i>=r.length?(a=new lf,r.push(a)):a=r[i],a}function t(){s=new WeakMap}return{get:e,dispose:t}}function r_(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new A,color:new Ot};break;case"SpotLight":t={position:new A,direction:new A,color:new Ot,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new A,color:new Ot,distance:0,decay:0};break;case"HemisphereLight":t={direction:new A,skyColor:new Ot,groundColor:new Ot};break;case"RectAreaLight":t={color:new Ot,position:new A,halfWidth:new A,halfHeight:new A};break}return s[e.id]=t,t}}}function a_(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var o_=0;function c_(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function l_(s){let e=new r_,t=a_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new A);let i=new A,r=new Yt,a=new Yt;function o(l){let h=0,u=0,d=0;for(let T=0;T<9;T++)n.probe[T].set(0,0,0);let p=0,g=0,x=0,m=0,f=0,y=0,v=0,b=0,I=0,C=0,U=0;l.sort(c_);for(let T=0,S=l.length;T<S;T++){let N=l[T],ie=N.color,J=N.intensity,se=N.distance,Ee=N.shadow&&N.shadow.map?N.shadow.map.texture:null;if(N.isAmbientLight)h+=ie.r*J,u+=ie.g*J,d+=ie.b*J;else if(N.isLightProbe){for(let ae=0;ae<9;ae++)n.probe[ae].addScaledVector(N.sh.coefficients[ae],J);U++}else if(N.isDirectionalLight){let ae=e.get(N);if(ae.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let ye=N.shadow,ne=t.get(N);ne.shadowIntensity=ye.intensity,ne.shadowBias=ye.bias,ne.shadowNormalBias=ye.normalBias,ne.shadowRadius=ye.radius,ne.shadowMapSize=ye.mapSize,n.directionalShadow[p]=ne,n.directionalShadowMap[p]=Ee,n.directionalShadowMatrix[p]=N.shadow.matrix,y++}n.directional[p]=ae,p++}else if(N.isSpotLight){let ae=e.get(N);ae.position.setFromMatrixPosition(N.matrixWorld),ae.color.copy(ie).multiplyScalar(J),ae.distance=se,ae.coneCos=Math.cos(N.angle),ae.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),ae.decay=N.decay,n.spot[x]=ae;let ye=N.shadow;if(N.map&&(n.spotLightMap[I]=N.map,I++,ye.updateMatrices(N),N.castShadow&&C++),n.spotLightMatrix[x]=ye.matrix,N.castShadow){let ne=t.get(N);ne.shadowIntensity=ye.intensity,ne.shadowBias=ye.bias,ne.shadowNormalBias=ye.normalBias,ne.shadowRadius=ye.radius,ne.shadowMapSize=ye.mapSize,n.spotShadow[x]=ne,n.spotShadowMap[x]=Ee,b++}x++}else if(N.isRectAreaLight){let ae=e.get(N);ae.color.copy(ie).multiplyScalar(J),ae.halfWidth.set(N.width*.5,0,0),ae.halfHeight.set(0,N.height*.5,0),n.rectArea[m]=ae,m++}else if(N.isPointLight){let ae=e.get(N);if(ae.color.copy(N.color).multiplyScalar(N.intensity),ae.distance=N.distance,ae.decay=N.decay,N.castShadow){let ye=N.shadow,ne=t.get(N);ne.shadowIntensity=ye.intensity,ne.shadowBias=ye.bias,ne.shadowNormalBias=ye.normalBias,ne.shadowRadius=ye.radius,ne.shadowMapSize=ye.mapSize,ne.shadowCameraNear=ye.camera.near,ne.shadowCameraFar=ye.camera.far,n.pointShadow[g]=ne,n.pointShadowMap[g]=Ee,n.pointShadowMatrix[g]=N.shadow.matrix,v++}n.point[g]=ae,g++}else if(N.isHemisphereLight){let ae=e.get(N);ae.skyColor.copy(N.color).multiplyScalar(J),ae.groundColor.copy(N.groundColor).multiplyScalar(J),n.hemi[f]=ae,f++}}m>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ht.LTC_FLOAT_1,n.rectAreaLTC2=ht.LTC_FLOAT_2):(n.rectAreaLTC1=ht.LTC_HALF_1,n.rectAreaLTC2=ht.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let F=n.hash;(F.directionalLength!==p||F.pointLength!==g||F.spotLength!==x||F.rectAreaLength!==m||F.hemiLength!==f||F.numDirectionalShadows!==y||F.numPointShadows!==v||F.numSpotShadows!==b||F.numSpotMaps!==I||F.numLightProbes!==U)&&(n.directional.length=p,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=f,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=b,n.spotShadowMap.length=b,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=b+I-C,n.spotLightMap.length=I,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=U,F.directionalLength=p,F.pointLength=g,F.spotLength=x,F.rectAreaLength=m,F.hemiLength=f,F.numDirectionalShadows=y,F.numPointShadows=v,F.numSpotShadows=b,F.numSpotMaps=I,F.numLightProbes=U,n.version=o_++)}function c(l,h){let u=0,d=0,p=0,g=0,x=0,m=h.matrixWorldInverse;for(let f=0,y=l.length;f<y;f++){let v=l[f];if(v.isDirectionalLight){let b=n.directional[u];b.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),b.direction.sub(i),b.direction.transformDirection(m),u++}else if(v.isSpotLight){let b=n.spot[p];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(m),b.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),b.direction.sub(i),b.direction.transformDirection(m),p++}else if(v.isRectAreaLight){let b=n.rectArea[g];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(m),a.identity(),r.copy(v.matrixWorld),r.premultiply(m),a.extractRotation(r),b.halfWidth.set(v.width*.5,0,0),b.halfHeight.set(0,v.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),g++}else if(v.isPointLight){let b=n.point[d];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(m),d++}else if(v.isHemisphereLight){let b=n.hemi[x];b.direction.setFromMatrixPosition(v.matrixWorld),b.direction.transformDirection(m),x++}}}return{setup:o,setupView:c,state:n}}function hf(s){let e=new l_(s),t=[],n=[];function i(h){l.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function a(h){n.push(h)}function o(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function h_(s){let e=new WeakMap;function t(i,r=0){let a=e.get(i),o;return a===void 0?(o=new hf(s),e.set(i,[o])):r>=a.length?(o=new hf(s),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var Uh=class extends qi{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=tm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Nh=class extends qi{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},u_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,d_=`uniform sampler2D shadow_pass;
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
}`;function f_(s,e,t){let n=new no,i=new Re,r=new Re,a=new Ln,o=new Uh({depthPacking:nm}),c=new Nh,l={},h=t.maxTextureSize,u={[ns]:Ei,[Ei]:ns,[ei]:ei},d=new mi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Re},radius:{value:4}},vertexShader:u_,fragmentShader:d_}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let g=new vn;g.setAttribute("position",new Mn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Ht(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Nc;let f=this.type;this.render=function(C,U,F){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||C.length===0)return;let T=s.getRenderTarget(),S=s.getActiveCubeFace(),N=s.getActiveMipmapLevel(),ie=s.state;ie.setBlending(Qs),ie.buffers.color.setClear(1,1,1,1),ie.buffers.depth.setTest(!0),ie.setScissorTest(!1);let J=f!==Ts&&this.type===Ts,se=f===Ts&&this.type!==Ts;for(let Ee=0,ae=C.length;Ee<ae;Ee++){let ye=C[Ee],ne=ye.shadow;if(ne===void 0){console.warn("THREE.WebGLShadowMap:",ye,"has no shadow.");continue}if(ne.autoUpdate===!1&&ne.needsUpdate===!1)continue;i.copy(ne.mapSize);let st=ne.getFrameExtents();if(i.multiply(st),r.copy(ne.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/st.x),i.x=r.x*st.x,ne.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/st.y),i.y=r.y*st.y,ne.mapSize.y=r.y)),ne.map===null||J===!0||se===!0){let At=this.type!==Ts?{minFilter:wi,magFilter:wi}:{};ne.map!==null&&ne.map.dispose(),ne.map=new fs(i.x,i.y,At),ne.map.texture.name=ye.name+".shadowMap",ne.camera.updateProjectionMatrix()}s.setRenderTarget(ne.map),s.clear();let dt=ne.getViewportCount();for(let At=0;At<dt;At++){let ln=ne.getViewport(At);a.set(r.x*ln.x,r.y*ln.y,r.x*ln.z,r.y*ln.w),ie.viewport(a),ne.updateMatrices(ye,At),n=ne.getFrustum(),b(U,F,ne.camera,ye,this.type)}ne.isPointLightShadow!==!0&&this.type===Ts&&y(ne,F),ne.needsUpdate=!1}f=this.type,m.needsUpdate=!1,s.setRenderTarget(T,S,N)};function y(C,U){let F=e.update(x);d.defines.VSM_SAMPLES!==C.blurSamples&&(d.defines.VSM_SAMPLES=C.blurSamples,p.defines.VSM_SAMPLES=C.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new fs(i.x,i.y)),d.uniforms.shadow_pass.value=C.map.texture,d.uniforms.resolution.value=C.mapSize,d.uniforms.radius.value=C.radius,s.setRenderTarget(C.mapPass),s.clear(),s.renderBufferDirect(U,null,F,d,x,null),p.uniforms.shadow_pass.value=C.mapPass.texture,p.uniforms.resolution.value=C.mapSize,p.uniforms.radius.value=C.radius,s.setRenderTarget(C.map),s.clear(),s.renderBufferDirect(U,null,F,p,x,null)}function v(C,U,F,T){let S=null,N=F.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(N!==void 0)S=N;else if(S=F.isPointLight===!0?c:o,s.localClippingEnabled&&U.clipShadows===!0&&Array.isArray(U.clippingPlanes)&&U.clippingPlanes.length!==0||U.displacementMap&&U.displacementScale!==0||U.alphaMap&&U.alphaTest>0||U.map&&U.alphaTest>0){let ie=S.uuid,J=U.uuid,se=l[ie];se===void 0&&(se={},l[ie]=se);let Ee=se[J];Ee===void 0&&(Ee=S.clone(),se[J]=Ee,U.addEventListener("dispose",I)),S=Ee}if(S.visible=U.visible,S.wireframe=U.wireframe,T===Ts?S.side=U.shadowSide!==null?U.shadowSide:U.side:S.side=U.shadowSide!==null?U.shadowSide:u[U.side],S.alphaMap=U.alphaMap,S.alphaTest=U.alphaTest,S.map=U.map,S.clipShadows=U.clipShadows,S.clippingPlanes=U.clippingPlanes,S.clipIntersection=U.clipIntersection,S.displacementMap=U.displacementMap,S.displacementScale=U.displacementScale,S.displacementBias=U.displacementBias,S.wireframeLinewidth=U.wireframeLinewidth,S.linewidth=U.linewidth,F.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let ie=s.properties.get(S);ie.light=F}return S}function b(C,U,F,T,S){if(C.visible===!1)return;if(C.layers.test(U.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&S===Ts)&&(!C.frustumCulled||n.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse,C.matrixWorld);let J=e.update(C),se=C.material;if(Array.isArray(se)){let Ee=J.groups;for(let ae=0,ye=Ee.length;ae<ye;ae++){let ne=Ee[ae],st=se[ne.materialIndex];if(st&&st.visible){let dt=v(C,st,T,S);C.onBeforeShadow(s,C,U,F,J,dt,ne),s.renderBufferDirect(F,null,J,dt,C,ne),C.onAfterShadow(s,C,U,F,J,dt,ne)}}}else if(se.visible){let Ee=v(C,se,T,S);C.onBeforeShadow(s,C,U,F,J,Ee,null),s.renderBufferDirect(F,null,J,Ee,C,null),C.onAfterShadow(s,C,U,F,J,Ee,null)}}let ie=C.children;for(let J=0,se=ie.length;J<se;J++)b(ie[J],U,F,T,S)}function I(C){C.target.removeEventListener("dispose",I);for(let F in l){let T=l[F],S=C.target.uuid;S in T&&(T[S].dispose(),delete T[S])}}}var p_={[Hl]:Vl,[Gl]:ql,[Wl]:jl,[ha]:Xl,[Vl]:Hl,[ql]:Gl,[jl]:Wl,[Xl]:ha};function m_(s,e){function t(){let B=!1,ut=new Ln,le=null,Ae=new Ln(0,0,0,0);return{setMask:function(lt){le!==lt&&!B&&(s.colorMask(lt,lt,lt,lt),le=lt)},setLocked:function(lt){B=lt},setClear:function(lt,pt,fn,Rn,si){si===!0&&(lt*=Rn,pt*=Rn,fn*=Rn),ut.set(lt,pt,fn,Rn),Ae.equals(ut)===!1&&(s.clearColor(lt,pt,fn,Rn),Ae.copy(ut))},reset:function(){B=!1,le=null,Ae.set(-1,0,0,0)}}}function n(){let B=!1,ut=!1,le=null,Ae=null,lt=null;return{setReversed:function(pt){if(ut!==pt){let fn=e.get("EXT_clip_control");ut?fn.clipControlEXT(fn.LOWER_LEFT_EXT,fn.ZERO_TO_ONE_EXT):fn.clipControlEXT(fn.LOWER_LEFT_EXT,fn.NEGATIVE_ONE_TO_ONE_EXT);let Rn=lt;lt=null,this.setClear(Rn)}ut=pt},getReversed:function(){return ut},setTest:function(pt){pt?q(s.DEPTH_TEST):Gt(s.DEPTH_TEST)},setMask:function(pt){le!==pt&&!B&&(s.depthMask(pt),le=pt)},setFunc:function(pt){if(ut&&(pt=p_[pt]),Ae!==pt){switch(pt){case Hl:s.depthFunc(s.NEVER);break;case Vl:s.depthFunc(s.ALWAYS);break;case Gl:s.depthFunc(s.LESS);break;case ha:s.depthFunc(s.LEQUAL);break;case Wl:s.depthFunc(s.EQUAL);break;case Xl:s.depthFunc(s.GEQUAL);break;case ql:s.depthFunc(s.GREATER);break;case jl:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Ae=pt}},setLocked:function(pt){B=pt},setClear:function(pt){lt!==pt&&(ut&&(pt=1-pt),s.clearDepth(pt),lt=pt)},reset:function(){B=!1,le=null,Ae=null,lt=null,ut=!1}}}function i(){let B=!1,ut=null,le=null,Ae=null,lt=null,pt=null,fn=null,Rn=null,si=null;return{setTest:function(jt){B||(jt?q(s.STENCIL_TEST):Gt(s.STENCIL_TEST))},setMask:function(jt){ut!==jt&&!B&&(s.stencilMask(jt),ut=jt)},setFunc:function(jt,ti,bi){(le!==jt||Ae!==ti||lt!==bi)&&(s.stencilFunc(jt,ti,bi),le=jt,Ae=ti,lt=bi)},setOp:function(jt,ti,bi){(pt!==jt||fn!==ti||Rn!==bi)&&(s.stencilOp(jt,ti,bi),pt=jt,fn=ti,Rn=bi)},setLocked:function(jt){B=jt},setClear:function(jt){si!==jt&&(s.clearStencil(jt),si=jt)},reset:function(){B=!1,ut=null,le=null,Ae=null,lt=null,pt=null,fn=null,Rn=null,si=null}}}let r=new t,a=new n,o=new i,c=new WeakMap,l=new WeakMap,h={},u={},d=new WeakMap,p=[],g=null,x=!1,m=null,f=null,y=null,v=null,b=null,I=null,C=null,U=new Ot(0,0,0),F=0,T=!1,S=null,N=null,ie=null,J=null,se=null,Ee=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),ae=!1,ye=0,ne=s.getParameter(s.VERSION);ne.indexOf("WebGL")!==-1?(ye=parseFloat(/^WebGL (\d)/.exec(ne)[1]),ae=ye>=1):ne.indexOf("OpenGL ES")!==-1&&(ye=parseFloat(/^OpenGL ES (\d)/.exec(ne)[1]),ae=ye>=2);let st=null,dt={},At=s.getParameter(s.SCISSOR_BOX),ln=s.getParameter(s.VIEWPORT),Un=new Ln().fromArray(At),Me=new Ln().fromArray(ln);function He(B,ut,le,Ae){let lt=new Uint8Array(4),pt=s.createTexture();s.bindTexture(B,pt),s.texParameteri(B,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(B,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let fn=0;fn<le;fn++)B===s.TEXTURE_3D||B===s.TEXTURE_2D_ARRAY?s.texImage3D(ut,0,s.RGBA,1,1,Ae,0,s.RGBA,s.UNSIGNED_BYTE,lt):s.texImage2D(ut+fn,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,lt);return pt}let Fe={};Fe[s.TEXTURE_2D]=He(s.TEXTURE_2D,s.TEXTURE_2D,1),Fe[s.TEXTURE_CUBE_MAP]=He(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Fe[s.TEXTURE_2D_ARRAY]=He(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Fe[s.TEXTURE_3D]=He(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),q(s.DEPTH_TEST),a.setFunc(ha),ke(!1),rt(ud),q(s.CULL_FACE),D(Qs);function q(B){h[B]!==!0&&(s.enable(B),h[B]=!0)}function Gt(B){h[B]!==!1&&(s.disable(B),h[B]=!1)}function sn(B,ut){return u[B]!==ut?(s.bindFramebuffer(B,ut),u[B]=ut,B===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=ut),B===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=ut),!0):!1}function $t(B,ut){let le=p,Ae=!1;if(B){le=d.get(ut),le===void 0&&(le=[],d.set(ut,le));let lt=B.textures;if(le.length!==lt.length||le[0]!==s.COLOR_ATTACHMENT0){for(let pt=0,fn=lt.length;pt<fn;pt++)le[pt]=s.COLOR_ATTACHMENT0+pt;le.length=lt.length,Ae=!0}}else le[0]!==s.BACK&&(le[0]=s.BACK,Ae=!0);Ae&&s.drawBuffers(le)}function wn(B){return g!==B?(s.useProgram(B),g=B,!0):!1}let we={[br]:s.FUNC_ADD,[Pp]:s.FUNC_SUBTRACT,[Ip]:s.FUNC_REVERSE_SUBTRACT};we[Dp]=s.MIN,we[Lp]=s.MAX;let Oe={[Up]:s.ZERO,[Ir]:s.ONE,[Np]:s.SRC_COLOR,[zl]:s.SRC_ALPHA,[zp]:s.SRC_ALPHA_SATURATE,[kp]:s.DST_COLOR,[Fp]:s.DST_ALPHA,[ru]:s.ONE_MINUS_SRC_COLOR,[la]:s.ONE_MINUS_SRC_ALPHA,[Bp]:s.ONE_MINUS_DST_COLOR,[Op]:s.ONE_MINUS_DST_ALPHA,[Hp]:s.CONSTANT_COLOR,[Vp]:s.ONE_MINUS_CONSTANT_COLOR,[Gp]:s.CONSTANT_ALPHA,[Wp]:s.ONE_MINUS_CONSTANT_ALPHA};function D(B,ut,le,Ae,lt,pt,fn,Rn,si,jt){if(B===Qs){x===!0&&(Gt(s.BLEND),x=!1);return}if(x===!1&&(q(s.BLEND),x=!0),B!==Ca){if(B!==m||jt!==T){if((f!==br||b!==br)&&(s.blendEquation(s.FUNC_ADD),f=br,b=br),jt)switch(B){case sa:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ca:s.blendFunc(s.ONE,s.ONE);break;case dd:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case fd:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}else switch(B){case sa:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ca:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case dd:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case fd:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}y=null,v=null,I=null,C=null,U.set(0,0,0),F=0,m=B,T=jt}return}lt=lt||ut,pt=pt||le,fn=fn||Ae,(ut!==f||lt!==b)&&(s.blendEquationSeparate(we[ut],we[lt]),f=ut,b=lt),(le!==y||Ae!==v||pt!==I||fn!==C)&&(s.blendFuncSeparate(Oe[le],Oe[Ae],Oe[pt],Oe[fn]),y=le,v=Ae,I=pt,C=fn),(Rn.equals(U)===!1||si!==F)&&(s.blendColor(Rn.r,Rn.g,Rn.b,si),U.copy(Rn),F=si),m=B,T=!1}function ft(B,ut){B.side===ei?Gt(s.CULL_FACE):q(s.CULL_FACE);let le=B.side===Ei;ut&&(le=!le),ke(le),B.blending===sa&&B.transparent===!1?D(Qs):D(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),a.setFunc(B.depthFunc),a.setTest(B.depthTest),a.setMask(B.depthWrite),r.setMask(B.colorWrite);let Ae=B.stencilWrite;o.setTest(Ae),Ae&&(o.setMask(B.stencilWriteMask),o.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),o.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),tn(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?q(s.SAMPLE_ALPHA_TO_COVERAGE):Gt(s.SAMPLE_ALPHA_TO_COVERAGE)}function ke(B){S!==B&&(B?s.frontFace(s.CW):s.frontFace(s.CCW),S=B)}function rt(B){B!==Rp?(q(s.CULL_FACE),B!==N&&(B===ud?s.cullFace(s.BACK):B===Cp?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Gt(s.CULL_FACE),N=B}function Je(B){B!==ie&&(ae&&s.lineWidth(B),ie=B)}function tn(B,ut,le){B?(q(s.POLYGON_OFFSET_FILL),(J!==ut||se!==le)&&(s.polygonOffset(ut,le),J=ut,se=le)):Gt(s.POLYGON_OFFSET_FILL)}function bt(B){B?q(s.SCISSOR_TEST):Gt(s.SCISSOR_TEST)}function R(B){B===void 0&&(B=s.TEXTURE0+Ee-1),st!==B&&(s.activeTexture(B),st=B)}function M(B,ut,le){le===void 0&&(st===null?le=s.TEXTURE0+Ee-1:le=st);let Ae=dt[le];Ae===void 0&&(Ae={type:void 0,texture:void 0},dt[le]=Ae),(Ae.type!==B||Ae.texture!==ut)&&(st!==le&&(s.activeTexture(le),st=le),s.bindTexture(B,ut||Fe[B]),Ae.type=B,Ae.texture=ut)}function j(){let B=dt[st];B!==void 0&&B.type!==void 0&&(s.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function ce(){try{s.compressedTexImage2D.apply(s,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function z(){try{s.compressedTexImage3D.apply(s,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function be(){try{s.texSubImage2D.apply(s,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Rt(){try{s.texSubImage3D.apply(s,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ct(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function xt(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function gn(){try{s.texStorage2D.apply(s,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function We(){try{s.texStorage3D.apply(s,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Mt(){try{s.texImage2D.apply(s,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function nn(){try{s.texImage3D.apply(s,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function an(B){Un.equals(B)===!1&&(s.scissor(B.x,B.y,B.z,B.w),Un.copy(B))}function St(B){Me.equals(B)===!1&&(s.viewport(B.x,B.y,B.z,B.w),Me.copy(B))}function yn(B,ut){let le=l.get(ut);le===void 0&&(le=new WeakMap,l.set(ut,le));let Ae=le.get(B);Ae===void 0&&(Ae=s.getUniformBlockIndex(ut,B.name),le.set(B,Ae))}function hn(B,ut){let Ae=l.get(ut).get(B);c.get(ut)!==Ae&&(s.uniformBlockBinding(ut,Ae,B.__bindingPointIndex),c.set(ut,Ae))}function Fn(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},st=null,dt={},u={},d=new WeakMap,p=[],g=null,x=!1,m=null,f=null,y=null,v=null,b=null,I=null,C=null,U=new Ot(0,0,0),F=0,T=!1,S=null,N=null,ie=null,J=null,se=null,Un.set(0,0,s.canvas.width,s.canvas.height),Me.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:q,disable:Gt,bindFramebuffer:sn,drawBuffers:$t,useProgram:wn,setBlending:D,setMaterial:ft,setFlipSided:ke,setCullFace:rt,setLineWidth:Je,setPolygonOffset:tn,setScissorTest:bt,activeTexture:R,bindTexture:M,unbindTexture:j,compressedTexImage2D:ce,compressedTexImage3D:z,texImage2D:Mt,texImage3D:nn,updateUBOMapping:yn,uniformBlockBinding:hn,texStorage2D:gn,texStorage3D:We,texSubImage2D:be,texSubImage3D:Rt,compressedTexSubImage2D:ct,compressedTexSubImage3D:xt,scissor:an,viewport:St,reset:Fn}}function uf(s,e,t,n){let i=g_(n);switch(t){case Bf:return s*e;case Hf:return s*e;case Vf:return s*e*2;case uu:return s*e/i.components*i.byteLength;case du:return s*e/i.components*i.byteLength;case Gf:return s*e*2/i.components*i.byteLength;case fu:return s*e*2/i.components*i.byteLength;case zf:return s*e*3/i.components*i.byteLength;case Fi:return s*e*4/i.components*i.byteLength;case pu:return s*e*4/i.components*i.byteLength;case nc:case ic:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case sc:case rc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Jl:case $l:return Math.max(s,16)*Math.max(e,8)/4;case Zl:case Ql:return Math.max(s,8)*Math.max(e,8)/2;case eh:case th:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case nh:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case ih:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case sh:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case rh:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case ah:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case oh:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case ch:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case lh:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case hh:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case uh:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case dh:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case fh:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case ph:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case mh:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case gh:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case ac:case bh:case xh:return Math.ceil(s/4)*Math.ceil(e/4)*16;case Wf:case _h:return Math.ceil(s/4)*Math.ceil(e/4)*8;case vh:case yh:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function g_(s){switch(s){case Is:case Ff:return{byteLength:1,components:1};case $a:case Of:case Dr:return{byteLength:2,components:1};case lu:case hu:return{byteLength:2,components:4};case vr:case cu:case Wi:return{byteLength:4,components:1};case kf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function b_(s,e,t,n,i,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Re,h=new WeakMap,u,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,M){return p?new OffscreenCanvas(R,M):eo("canvas")}function x(R,M,j){let ce=1,z=bt(R);if((z.width>j||z.height>j)&&(ce=j/Math.max(z.width,z.height)),ce<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let be=Math.floor(ce*z.width),Rt=Math.floor(ce*z.height);u===void 0&&(u=g(be,Rt));let ct=M?g(be,Rt):u;return ct.width=be,ct.height=Rt,ct.getContext("2d").drawImage(R,0,0,be,Rt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+z.width+"x"+z.height+") to ("+be+"x"+Rt+")."),ct}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+z.width+"x"+z.height+")."),R;return R}function m(R){return R.generateMipmaps}function f(R){s.generateMipmap(R)}function y(R){return R.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?s.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function v(R,M,j,ce,z=!1){if(R!==null){if(s[R]!==void 0)return s[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let be=M;if(M===s.RED&&(j===s.FLOAT&&(be=s.R32F),j===s.HALF_FLOAT&&(be=s.R16F),j===s.UNSIGNED_BYTE&&(be=s.R8)),M===s.RED_INTEGER&&(j===s.UNSIGNED_BYTE&&(be=s.R8UI),j===s.UNSIGNED_SHORT&&(be=s.R16UI),j===s.UNSIGNED_INT&&(be=s.R32UI),j===s.BYTE&&(be=s.R8I),j===s.SHORT&&(be=s.R16I),j===s.INT&&(be=s.R32I)),M===s.RG&&(j===s.FLOAT&&(be=s.RG32F),j===s.HALF_FLOAT&&(be=s.RG16F),j===s.UNSIGNED_BYTE&&(be=s.RG8)),M===s.RG_INTEGER&&(j===s.UNSIGNED_BYTE&&(be=s.RG8UI),j===s.UNSIGNED_SHORT&&(be=s.RG16UI),j===s.UNSIGNED_INT&&(be=s.RG32UI),j===s.BYTE&&(be=s.RG8I),j===s.SHORT&&(be=s.RG16I),j===s.INT&&(be=s.RG32I)),M===s.RGB_INTEGER&&(j===s.UNSIGNED_BYTE&&(be=s.RGB8UI),j===s.UNSIGNED_SHORT&&(be=s.RGB16UI),j===s.UNSIGNED_INT&&(be=s.RGB32UI),j===s.BYTE&&(be=s.RGB8I),j===s.SHORT&&(be=s.RGB16I),j===s.INT&&(be=s.RGB32I)),M===s.RGBA_INTEGER&&(j===s.UNSIGNED_BYTE&&(be=s.RGBA8UI),j===s.UNSIGNED_SHORT&&(be=s.RGBA16UI),j===s.UNSIGNED_INT&&(be=s.RGBA32UI),j===s.BYTE&&(be=s.RGBA8I),j===s.SHORT&&(be=s.RGBA16I),j===s.INT&&(be=s.RGBA32I)),M===s.RGB&&j===s.UNSIGNED_INT_5_9_9_9_REV&&(be=s.RGB9_E5),M===s.RGBA){let Rt=z?kc:En.getTransfer(ce);j===s.FLOAT&&(be=s.RGBA32F),j===s.HALF_FLOAT&&(be=s.RGBA16F),j===s.UNSIGNED_BYTE&&(be=Rt===zn?s.SRGB8_ALPHA8:s.RGBA8),j===s.UNSIGNED_SHORT_4_4_4_4&&(be=s.RGBA4),j===s.UNSIGNED_SHORT_5_5_5_1&&(be=s.RGB5_A1)}return(be===s.R16F||be===s.R32F||be===s.RG16F||be===s.RG32F||be===s.RGBA16F||be===s.RGBA32F)&&e.get("EXT_color_buffer_float"),be}function b(R,M){let j;return R?M===null||M===vr||M===fa?j=s.DEPTH24_STENCIL8:M===Wi?j=s.DEPTH32F_STENCIL8:M===$a&&(j=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===vr||M===fa?j=s.DEPTH_COMPONENT24:M===Wi?j=s.DEPTH_COMPONENT32F:M===$a&&(j=s.DEPTH_COMPONENT16),j}function I(R,M){return m(R)===!0||R.isFramebufferTexture&&R.minFilter!==wi&&R.minFilter!==Si?Math.log2(Math.max(M.width,M.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?M.mipmaps.length:1}function C(R){let M=R.target;M.removeEventListener("dispose",C),F(M),M.isVideoTexture&&h.delete(M)}function U(R){let M=R.target;M.removeEventListener("dispose",U),S(M)}function F(R){let M=n.get(R);if(M.__webglInit===void 0)return;let j=R.source,ce=d.get(j);if(ce){let z=ce[M.__cacheKey];z.usedTimes--,z.usedTimes===0&&T(R),Object.keys(ce).length===0&&d.delete(j)}n.remove(R)}function T(R){let M=n.get(R);s.deleteTexture(M.__webglTexture);let j=R.source,ce=d.get(j);delete ce[M.__cacheKey],a.memory.textures--}function S(R){let M=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let ce=0;ce<6;ce++){if(Array.isArray(M.__webglFramebuffer[ce]))for(let z=0;z<M.__webglFramebuffer[ce].length;z++)s.deleteFramebuffer(M.__webglFramebuffer[ce][z]);else s.deleteFramebuffer(M.__webglFramebuffer[ce]);M.__webglDepthbuffer&&s.deleteRenderbuffer(M.__webglDepthbuffer[ce])}else{if(Array.isArray(M.__webglFramebuffer))for(let ce=0;ce<M.__webglFramebuffer.length;ce++)s.deleteFramebuffer(M.__webglFramebuffer[ce]);else s.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&s.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&s.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let ce=0;ce<M.__webglColorRenderbuffer.length;ce++)M.__webglColorRenderbuffer[ce]&&s.deleteRenderbuffer(M.__webglColorRenderbuffer[ce]);M.__webglDepthRenderbuffer&&s.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let j=R.textures;for(let ce=0,z=j.length;ce<z;ce++){let be=n.get(j[ce]);be.__webglTexture&&(s.deleteTexture(be.__webglTexture),a.memory.textures--),n.remove(j[ce])}n.remove(R)}let N=0;function ie(){N=0}function J(){let R=N;return R>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+i.maxTextures),N+=1,R}function se(R){let M=[];return M.push(R.wrapS),M.push(R.wrapT),M.push(R.wrapR||0),M.push(R.magFilter),M.push(R.minFilter),M.push(R.anisotropy),M.push(R.internalFormat),M.push(R.format),M.push(R.type),M.push(R.generateMipmaps),M.push(R.premultiplyAlpha),M.push(R.flipY),M.push(R.unpackAlignment),M.push(R.colorSpace),M.join()}function Ee(R,M){let j=n.get(R);if(R.isVideoTexture&&Je(R),R.isRenderTargetTexture===!1&&R.version>0&&j.__version!==R.version){let ce=R.image;if(ce===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ce.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Me(j,R,M);return}}t.bindTexture(s.TEXTURE_2D,j.__webglTexture,s.TEXTURE0+M)}function ae(R,M){let j=n.get(R);if(R.version>0&&j.__version!==R.version){Me(j,R,M);return}t.bindTexture(s.TEXTURE_2D_ARRAY,j.__webglTexture,s.TEXTURE0+M)}function ye(R,M){let j=n.get(R);if(R.version>0&&j.__version!==R.version){Me(j,R,M);return}t.bindTexture(s.TEXTURE_3D,j.__webglTexture,s.TEXTURE0+M)}function ne(R,M){let j=n.get(R);if(R.version>0&&j.__version!==R.version){He(j,R,M);return}t.bindTexture(s.TEXTURE_CUBE_MAP,j.__webglTexture,s.TEXTURE0+M)}let st={[ds]:s.REPEAT,[Rs]:s.CLAMP_TO_EDGE,[Qa]:s.MIRRORED_REPEAT},dt={[wi]:s.NEAREST,[ou]:s.NEAREST_MIPMAP_NEAREST,[ta]:s.NEAREST_MIPMAP_LINEAR,[Si]:s.LINEAR,[qa]:s.LINEAR_MIPMAP_NEAREST,[es]:s.LINEAR_MIPMAP_LINEAR},At={[sm]:s.NEVER,[hm]:s.ALWAYS,[rm]:s.LESS,[jf]:s.LEQUAL,[am]:s.EQUAL,[lm]:s.GEQUAL,[om]:s.GREATER,[cm]:s.NOTEQUAL};function ln(R,M){if(M.type===Wi&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===Si||M.magFilter===qa||M.magFilter===ta||M.magFilter===es||M.minFilter===Si||M.minFilter===qa||M.minFilter===ta||M.minFilter===es)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(R,s.TEXTURE_WRAP_S,st[M.wrapS]),s.texParameteri(R,s.TEXTURE_WRAP_T,st[M.wrapT]),(R===s.TEXTURE_3D||R===s.TEXTURE_2D_ARRAY)&&s.texParameteri(R,s.TEXTURE_WRAP_R,st[M.wrapR]),s.texParameteri(R,s.TEXTURE_MAG_FILTER,dt[M.magFilter]),s.texParameteri(R,s.TEXTURE_MIN_FILTER,dt[M.minFilter]),M.compareFunction&&(s.texParameteri(R,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(R,s.TEXTURE_COMPARE_FUNC,At[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===wi||M.minFilter!==ta&&M.minFilter!==es||M.type===Wi&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let j=e.get("EXT_texture_filter_anisotropic");s.texParameterf(R,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,i.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function Un(R,M){let j=!1;R.__webglInit===void 0&&(R.__webglInit=!0,M.addEventListener("dispose",C));let ce=M.source,z=d.get(ce);z===void 0&&(z={},d.set(ce,z));let be=se(M);if(be!==R.__cacheKey){z[be]===void 0&&(z[be]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,j=!0),z[be].usedTimes++;let Rt=z[R.__cacheKey];Rt!==void 0&&(z[R.__cacheKey].usedTimes--,Rt.usedTimes===0&&T(M)),R.__cacheKey=be,R.__webglTexture=z[be].texture}return j}function Me(R,M,j){let ce=s.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(ce=s.TEXTURE_2D_ARRAY),M.isData3DTexture&&(ce=s.TEXTURE_3D);let z=Un(R,M),be=M.source;t.bindTexture(ce,R.__webglTexture,s.TEXTURE0+j);let Rt=n.get(be);if(be.version!==Rt.__version||z===!0){t.activeTexture(s.TEXTURE0+j);let ct=En.getPrimaries(En.workingColorSpace),xt=M.colorSpace===us?null:En.getPrimaries(M.colorSpace),gn=M.colorSpace===us||ct===xt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,M.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,M.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,gn);let We=x(M.image,!1,i.maxTextureSize);We=tn(M,We);let Mt=r.convert(M.format,M.colorSpace),nn=r.convert(M.type),an=v(M.internalFormat,Mt,nn,M.colorSpace,M.isVideoTexture);ln(ce,M);let St,yn=M.mipmaps,hn=M.isVideoTexture!==!0,Fn=Rt.__version===void 0||z===!0,B=be.dataReady,ut=I(M,We);if(M.isDepthTexture)an=b(M.format===pa,M.type),Fn&&(hn?t.texStorage2D(s.TEXTURE_2D,1,an,We.width,We.height):t.texImage2D(s.TEXTURE_2D,0,an,We.width,We.height,0,Mt,nn,null));else if(M.isDataTexture)if(yn.length>0){hn&&Fn&&t.texStorage2D(s.TEXTURE_2D,ut,an,yn[0].width,yn[0].height);for(let le=0,Ae=yn.length;le<Ae;le++)St=yn[le],hn?B&&t.texSubImage2D(s.TEXTURE_2D,le,0,0,St.width,St.height,Mt,nn,St.data):t.texImage2D(s.TEXTURE_2D,le,an,St.width,St.height,0,Mt,nn,St.data);M.generateMipmaps=!1}else hn?(Fn&&t.texStorage2D(s.TEXTURE_2D,ut,an,We.width,We.height),B&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,We.width,We.height,Mt,nn,We.data)):t.texImage2D(s.TEXTURE_2D,0,an,We.width,We.height,0,Mt,nn,We.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){hn&&Fn&&t.texStorage3D(s.TEXTURE_2D_ARRAY,ut,an,yn[0].width,yn[0].height,We.depth);for(let le=0,Ae=yn.length;le<Ae;le++)if(St=yn[le],M.format!==Fi)if(Mt!==null)if(hn){if(B)if(M.layerUpdates.size>0){let lt=uf(St.width,St.height,M.format,M.type);for(let pt of M.layerUpdates){let fn=St.data.subarray(pt*lt/St.data.BYTES_PER_ELEMENT,(pt+1)*lt/St.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,le,0,0,pt,St.width,St.height,1,Mt,fn)}M.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,le,0,0,0,St.width,St.height,We.depth,Mt,St.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,le,an,St.width,St.height,We.depth,0,St.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else hn?B&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,le,0,0,0,St.width,St.height,We.depth,Mt,nn,St.data):t.texImage3D(s.TEXTURE_2D_ARRAY,le,an,St.width,St.height,We.depth,0,Mt,nn,St.data)}else{hn&&Fn&&t.texStorage2D(s.TEXTURE_2D,ut,an,yn[0].width,yn[0].height);for(let le=0,Ae=yn.length;le<Ae;le++)St=yn[le],M.format!==Fi?Mt!==null?hn?B&&t.compressedTexSubImage2D(s.TEXTURE_2D,le,0,0,St.width,St.height,Mt,St.data):t.compressedTexImage2D(s.TEXTURE_2D,le,an,St.width,St.height,0,St.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):hn?B&&t.texSubImage2D(s.TEXTURE_2D,le,0,0,St.width,St.height,Mt,nn,St.data):t.texImage2D(s.TEXTURE_2D,le,an,St.width,St.height,0,Mt,nn,St.data)}else if(M.isDataArrayTexture)if(hn){if(Fn&&t.texStorage3D(s.TEXTURE_2D_ARRAY,ut,an,We.width,We.height,We.depth),B)if(M.layerUpdates.size>0){let le=uf(We.width,We.height,M.format,M.type);for(let Ae of M.layerUpdates){let lt=We.data.subarray(Ae*le/We.data.BYTES_PER_ELEMENT,(Ae+1)*le/We.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Ae,We.width,We.height,1,Mt,nn,lt)}M.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,We.width,We.height,We.depth,Mt,nn,We.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,an,We.width,We.height,We.depth,0,Mt,nn,We.data);else if(M.isData3DTexture)hn?(Fn&&t.texStorage3D(s.TEXTURE_3D,ut,an,We.width,We.height,We.depth),B&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,We.width,We.height,We.depth,Mt,nn,We.data)):t.texImage3D(s.TEXTURE_3D,0,an,We.width,We.height,We.depth,0,Mt,nn,We.data);else if(M.isFramebufferTexture){if(Fn)if(hn)t.texStorage2D(s.TEXTURE_2D,ut,an,We.width,We.height);else{let le=We.width,Ae=We.height;for(let lt=0;lt<ut;lt++)t.texImage2D(s.TEXTURE_2D,lt,an,le,Ae,0,Mt,nn,null),le>>=1,Ae>>=1}}else if(yn.length>0){if(hn&&Fn){let le=bt(yn[0]);t.texStorage2D(s.TEXTURE_2D,ut,an,le.width,le.height)}for(let le=0,Ae=yn.length;le<Ae;le++)St=yn[le],hn?B&&t.texSubImage2D(s.TEXTURE_2D,le,0,0,Mt,nn,St):t.texImage2D(s.TEXTURE_2D,le,an,Mt,nn,St);M.generateMipmaps=!1}else if(hn){if(Fn){let le=bt(We);t.texStorage2D(s.TEXTURE_2D,ut,an,le.width,le.height)}B&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Mt,nn,We)}else t.texImage2D(s.TEXTURE_2D,0,an,Mt,nn,We);m(M)&&f(ce),Rt.__version=be.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function He(R,M,j){if(M.image.length!==6)return;let ce=Un(R,M),z=M.source;t.bindTexture(s.TEXTURE_CUBE_MAP,R.__webglTexture,s.TEXTURE0+j);let be=n.get(z);if(z.version!==be.__version||ce===!0){t.activeTexture(s.TEXTURE0+j);let Rt=En.getPrimaries(En.workingColorSpace),ct=M.colorSpace===us?null:En.getPrimaries(M.colorSpace),xt=M.colorSpace===us||Rt===ct?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,M.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,M.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,xt);let gn=M.isCompressedTexture||M.image[0].isCompressedTexture,We=M.image[0]&&M.image[0].isDataTexture,Mt=[];for(let Ae=0;Ae<6;Ae++)!gn&&!We?Mt[Ae]=x(M.image[Ae],!0,i.maxCubemapSize):Mt[Ae]=We?M.image[Ae].image:M.image[Ae],Mt[Ae]=tn(M,Mt[Ae]);let nn=Mt[0],an=r.convert(M.format,M.colorSpace),St=r.convert(M.type),yn=v(M.internalFormat,an,St,M.colorSpace),hn=M.isVideoTexture!==!0,Fn=be.__version===void 0||ce===!0,B=z.dataReady,ut=I(M,nn);ln(s.TEXTURE_CUBE_MAP,M);let le;if(gn){hn&&Fn&&t.texStorage2D(s.TEXTURE_CUBE_MAP,ut,yn,nn.width,nn.height);for(let Ae=0;Ae<6;Ae++){le=Mt[Ae].mipmaps;for(let lt=0;lt<le.length;lt++){let pt=le[lt];M.format!==Fi?an!==null?hn?B&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,lt,0,0,pt.width,pt.height,an,pt.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,lt,yn,pt.width,pt.height,0,pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):hn?B&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,lt,0,0,pt.width,pt.height,an,St,pt.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,lt,yn,pt.width,pt.height,0,an,St,pt.data)}}}else{if(le=M.mipmaps,hn&&Fn){le.length>0&&ut++;let Ae=bt(Mt[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,ut,yn,Ae.width,Ae.height)}for(let Ae=0;Ae<6;Ae++)if(We){hn?B&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,0,0,Mt[Ae].width,Mt[Ae].height,an,St,Mt[Ae].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,yn,Mt[Ae].width,Mt[Ae].height,0,an,St,Mt[Ae].data);for(let lt=0;lt<le.length;lt++){let fn=le[lt].image[Ae].image;hn?B&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,lt+1,0,0,fn.width,fn.height,an,St,fn.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,lt+1,yn,fn.width,fn.height,0,an,St,fn.data)}}else{hn?B&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,0,0,an,St,Mt[Ae]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,yn,an,St,Mt[Ae]);for(let lt=0;lt<le.length;lt++){let pt=le[lt];hn?B&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,lt+1,0,0,an,St,pt.image[Ae]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,lt+1,yn,an,St,pt.image[Ae])}}}m(M)&&f(s.TEXTURE_CUBE_MAP),be.__version=z.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function Fe(R,M,j,ce,z,be){let Rt=r.convert(j.format,j.colorSpace),ct=r.convert(j.type),xt=v(j.internalFormat,Rt,ct,j.colorSpace),gn=n.get(M),We=n.get(j);if(We.__renderTarget=M,!gn.__hasExternalTextures){let Mt=Math.max(1,M.width>>be),nn=Math.max(1,M.height>>be);z===s.TEXTURE_3D||z===s.TEXTURE_2D_ARRAY?t.texImage3D(z,be,xt,Mt,nn,M.depth,0,Rt,ct,null):t.texImage2D(z,be,xt,Mt,nn,0,Rt,ct,null)}t.bindFramebuffer(s.FRAMEBUFFER,R),rt(M)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ce,z,We.__webglTexture,0,ke(M)):(z===s.TEXTURE_2D||z>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&z<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,ce,z,We.__webglTexture,be),t.bindFramebuffer(s.FRAMEBUFFER,null)}function q(R,M,j){if(s.bindRenderbuffer(s.RENDERBUFFER,R),M.depthBuffer){let ce=M.depthTexture,z=ce&&ce.isDepthTexture?ce.type:null,be=b(M.stencilBuffer,z),Rt=M.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ct=ke(M);rt(M)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ct,be,M.width,M.height):j?s.renderbufferStorageMultisample(s.RENDERBUFFER,ct,be,M.width,M.height):s.renderbufferStorage(s.RENDERBUFFER,be,M.width,M.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Rt,s.RENDERBUFFER,R)}else{let ce=M.textures;for(let z=0;z<ce.length;z++){let be=ce[z],Rt=r.convert(be.format,be.colorSpace),ct=r.convert(be.type),xt=v(be.internalFormat,Rt,ct,be.colorSpace),gn=ke(M);j&&rt(M)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,gn,xt,M.width,M.height):rt(M)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,gn,xt,M.width,M.height):s.renderbufferStorage(s.RENDERBUFFER,xt,M.width,M.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Gt(R,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,R),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ce=n.get(M.depthTexture);ce.__renderTarget=M,(!ce.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),Ee(M.depthTexture,0);let z=ce.__webglTexture,be=ke(M);if(M.depthTexture.format===ra)rt(M)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,z,0,be):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,z,0);else if(M.depthTexture.format===pa)rt(M)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,z,0,be):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,z,0);else throw new Error("Unknown depthTexture format")}function sn(R){let M=n.get(R),j=R.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==R.depthTexture){let ce=R.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),ce){let z=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,ce.removeEventListener("dispose",z)};ce.addEventListener("dispose",z),M.__depthDisposeCallback=z}M.__boundDepthTexture=ce}if(R.depthTexture&&!M.__autoAllocateDepthBuffer){if(j)throw new Error("target.depthTexture not supported in Cube render targets");Gt(M.__webglFramebuffer,R)}else if(j){M.__webglDepthbuffer=[];for(let ce=0;ce<6;ce++)if(t.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer[ce]),M.__webglDepthbuffer[ce]===void 0)M.__webglDepthbuffer[ce]=s.createRenderbuffer(),q(M.__webglDepthbuffer[ce],R,!1);else{let z=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,be=M.__webglDepthbuffer[ce];s.bindRenderbuffer(s.RENDERBUFFER,be),s.framebufferRenderbuffer(s.FRAMEBUFFER,z,s.RENDERBUFFER,be)}}else if(t.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=s.createRenderbuffer(),q(M.__webglDepthbuffer,R,!1);else{let ce=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,z=M.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,z),s.framebufferRenderbuffer(s.FRAMEBUFFER,ce,s.RENDERBUFFER,z)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function $t(R,M,j){let ce=n.get(R);M!==void 0&&Fe(ce.__webglFramebuffer,R,R.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),j!==void 0&&sn(R)}function wn(R){let M=R.texture,j=n.get(R),ce=n.get(M);R.addEventListener("dispose",U);let z=R.textures,be=R.isWebGLCubeRenderTarget===!0,Rt=z.length>1;if(Rt||(ce.__webglTexture===void 0&&(ce.__webglTexture=s.createTexture()),ce.__version=M.version,a.memory.textures++),be){j.__webglFramebuffer=[];for(let ct=0;ct<6;ct++)if(M.mipmaps&&M.mipmaps.length>0){j.__webglFramebuffer[ct]=[];for(let xt=0;xt<M.mipmaps.length;xt++)j.__webglFramebuffer[ct][xt]=s.createFramebuffer()}else j.__webglFramebuffer[ct]=s.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){j.__webglFramebuffer=[];for(let ct=0;ct<M.mipmaps.length;ct++)j.__webglFramebuffer[ct]=s.createFramebuffer()}else j.__webglFramebuffer=s.createFramebuffer();if(Rt)for(let ct=0,xt=z.length;ct<xt;ct++){let gn=n.get(z[ct]);gn.__webglTexture===void 0&&(gn.__webglTexture=s.createTexture(),a.memory.textures++)}if(R.samples>0&&rt(R)===!1){j.__webglMultisampledFramebuffer=s.createFramebuffer(),j.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let ct=0;ct<z.length;ct++){let xt=z[ct];j.__webglColorRenderbuffer[ct]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,j.__webglColorRenderbuffer[ct]);let gn=r.convert(xt.format,xt.colorSpace),We=r.convert(xt.type),Mt=v(xt.internalFormat,gn,We,xt.colorSpace,R.isXRRenderTarget===!0),nn=ke(R);s.renderbufferStorageMultisample(s.RENDERBUFFER,nn,Mt,R.width,R.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ct,s.RENDERBUFFER,j.__webglColorRenderbuffer[ct])}s.bindRenderbuffer(s.RENDERBUFFER,null),R.depthBuffer&&(j.__webglDepthRenderbuffer=s.createRenderbuffer(),q(j.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(be){t.bindTexture(s.TEXTURE_CUBE_MAP,ce.__webglTexture),ln(s.TEXTURE_CUBE_MAP,M);for(let ct=0;ct<6;ct++)if(M.mipmaps&&M.mipmaps.length>0)for(let xt=0;xt<M.mipmaps.length;xt++)Fe(j.__webglFramebuffer[ct][xt],R,M,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ct,xt);else Fe(j.__webglFramebuffer[ct],R,M,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0);m(M)&&f(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Rt){for(let ct=0,xt=z.length;ct<xt;ct++){let gn=z[ct],We=n.get(gn);t.bindTexture(s.TEXTURE_2D,We.__webglTexture),ln(s.TEXTURE_2D,gn),Fe(j.__webglFramebuffer,R,gn,s.COLOR_ATTACHMENT0+ct,s.TEXTURE_2D,0),m(gn)&&f(s.TEXTURE_2D)}t.unbindTexture()}else{let ct=s.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ct=R.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(ct,ce.__webglTexture),ln(ct,M),M.mipmaps&&M.mipmaps.length>0)for(let xt=0;xt<M.mipmaps.length;xt++)Fe(j.__webglFramebuffer[xt],R,M,s.COLOR_ATTACHMENT0,ct,xt);else Fe(j.__webglFramebuffer,R,M,s.COLOR_ATTACHMENT0,ct,0);m(M)&&f(ct),t.unbindTexture()}R.depthBuffer&&sn(R)}function we(R){let M=R.textures;for(let j=0,ce=M.length;j<ce;j++){let z=M[j];if(m(z)){let be=y(R),Rt=n.get(z).__webglTexture;t.bindTexture(be,Rt),f(be),t.unbindTexture()}}}let Oe=[],D=[];function ft(R){if(R.samples>0){if(rt(R)===!1){let M=R.textures,j=R.width,ce=R.height,z=s.COLOR_BUFFER_BIT,be=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Rt=n.get(R),ct=M.length>1;if(ct)for(let xt=0;xt<M.length;xt++)t.bindFramebuffer(s.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+xt,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Rt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+xt,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer);for(let xt=0;xt<M.length;xt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(z|=s.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(z|=s.STENCIL_BUFFER_BIT)),ct){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Rt.__webglColorRenderbuffer[xt]);let gn=n.get(M[xt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,gn,0)}s.blitFramebuffer(0,0,j,ce,0,0,j,ce,z,s.NEAREST),c===!0&&(Oe.length=0,D.length=0,Oe.push(s.COLOR_ATTACHMENT0+xt),R.depthBuffer&&R.resolveDepthBuffer===!1&&(Oe.push(be),D.push(be),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,D)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Oe))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ct)for(let xt=0;xt<M.length;xt++){t.bindFramebuffer(s.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+xt,s.RENDERBUFFER,Rt.__webglColorRenderbuffer[xt]);let gn=n.get(M[xt]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Rt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+xt,s.TEXTURE_2D,gn,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&c){let M=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[M])}}}function ke(R){return Math.min(i.maxSamples,R.samples)}function rt(R){let M=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Je(R){let M=a.render.frame;h.get(R)!==M&&(h.set(R,M),R.update())}function tn(R,M){let j=R.colorSpace,ce=R.format,z=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||j!==Ri&&j!==us&&(En.getTransfer(j)===zn?(ce!==Fi||z!==Is)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",j)),M}function bt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=J,this.resetTextureUnits=ie,this.setTexture2D=Ee,this.setTexture2DArray=ae,this.setTexture3D=ye,this.setTextureCube=ne,this.rebindTextures=$t,this.setupRenderTarget=wn,this.updateRenderTargetMipmap=we,this.updateMultisampleRenderTarget=ft,this.setupDepthRenderbuffer=sn,this.setupFrameBufferTexture=Fe,this.useMultisampledRTT=rt}function x_(s,e){function t(n,i=us){let r,a=En.getTransfer(i);if(n===Is)return s.UNSIGNED_BYTE;if(n===lu)return s.UNSIGNED_SHORT_4_4_4_4;if(n===hu)return s.UNSIGNED_SHORT_5_5_5_1;if(n===kf)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Ff)return s.BYTE;if(n===Of)return s.SHORT;if(n===$a)return s.UNSIGNED_SHORT;if(n===cu)return s.INT;if(n===vr)return s.UNSIGNED_INT;if(n===Wi)return s.FLOAT;if(n===Dr)return s.HALF_FLOAT;if(n===Bf)return s.ALPHA;if(n===zf)return s.RGB;if(n===Fi)return s.RGBA;if(n===Hf)return s.LUMINANCE;if(n===Vf)return s.LUMINANCE_ALPHA;if(n===ra)return s.DEPTH_COMPONENT;if(n===pa)return s.DEPTH_STENCIL;if(n===uu)return s.RED;if(n===du)return s.RED_INTEGER;if(n===Gf)return s.RG;if(n===fu)return s.RG_INTEGER;if(n===pu)return s.RGBA_INTEGER;if(n===nc||n===ic||n===sc||n===rc)if(a===zn)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===nc)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ic)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===sc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===rc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===nc)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ic)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===sc)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===rc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Zl||n===Jl||n===Ql||n===$l)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Zl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Jl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ql)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===$l)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===eh||n===th||n===nh)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===eh||n===th)return a===zn?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===nh)return a===zn?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ih||n===sh||n===rh||n===ah||n===oh||n===ch||n===lh||n===hh||n===uh||n===dh||n===fh||n===ph||n===mh||n===gh)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ih)return a===zn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===sh)return a===zn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===rh)return a===zn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ah)return a===zn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===oh)return a===zn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ch)return a===zn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===lh)return a===zn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===hh)return a===zn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===uh)return a===zn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===dh)return a===zn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===fh)return a===zn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ph)return a===zn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===mh)return a===zn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===gh)return a===zn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ac||n===bh||n===xh)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===ac)return a===zn?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===bh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===xh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Wf||n===_h||n===vh||n===yh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===ac)return r.COMPRESSED_RED_RGTC1_EXT;if(n===_h)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===vh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===yh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===fa?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var Fh=class extends ri{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},fi=class extends Wn{constructor(){super(),this.isGroup=!0,this.type="Group"}},__={type:"move"},Ka=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new fi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new fi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new A,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new A),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new fi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new A,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new A),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),f=this._getHandJoint(l,x);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,g=.005;l.inputState.pinching&&d>p+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=p-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(__)))}return o!==null&&(o.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new fi;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},v_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,y_=`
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

}`,Oh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let i=new pi,r=e.properties.get(i);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new mi({vertexShader:v_,fragmentShader:y_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ht(new Ls(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},kh=class extends Ds{constructor(e,t){super();let n=this,i=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,d=null,p=null,g=null,x=new Oh,m=t.getContextAttributes(),f=null,y=null,v=[],b=[],I=new Re,C=null,U=new ri;U.viewport=new Ln;let F=new ri;F.viewport=new Ln;let T=[U,F],S=new Fh,N=null,ie=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Me){let He=v[Me];return He===void 0&&(He=new Ka,v[Me]=He),He.getTargetRaySpace()},this.getControllerGrip=function(Me){let He=v[Me];return He===void 0&&(He=new Ka,v[Me]=He),He.getGripSpace()},this.getHand=function(Me){let He=v[Me];return He===void 0&&(He=new Ka,v[Me]=He),He.getHandSpace()};function J(Me){let He=b.indexOf(Me.inputSource);if(He===-1)return;let Fe=v[He];Fe!==void 0&&(Fe.update(Me.inputSource,Me.frame,l||a),Fe.dispatchEvent({type:Me.type,data:Me.inputSource}))}function se(){i.removeEventListener("select",J),i.removeEventListener("selectstart",J),i.removeEventListener("selectend",J),i.removeEventListener("squeeze",J),i.removeEventListener("squeezestart",J),i.removeEventListener("squeezeend",J),i.removeEventListener("end",se),i.removeEventListener("inputsourceschange",Ee);for(let Me=0;Me<v.length;Me++){let He=b[Me];He!==null&&(b[Me]=null,v[Me].disconnect(He))}N=null,ie=null,x.reset(),e.setRenderTarget(f),p=null,d=null,u=null,i=null,y=null,Un.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(I.width,I.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Me){r=Me,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Me){o=Me,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(Me){l=Me},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(Me){if(i=Me,i!==null){if(f=e.getRenderTarget(),i.addEventListener("select",J),i.addEventListener("selectstart",J),i.addEventListener("selectend",J),i.addEventListener("squeeze",J),i.addEventListener("squeezestart",J),i.addEventListener("squeezeend",J),i.addEventListener("end",se),i.addEventListener("inputsourceschange",Ee),m.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(I),i.renderState.layers===void 0){let He={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(i,t,He),i.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new fs(p.framebufferWidth,p.framebufferHeight,{format:Fi,type:Is,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let He=null,Fe=null,q=null;m.depth&&(q=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,He=m.stencil?pa:ra,Fe=m.stencil?fa:vr);let Gt={colorFormat:t.RGBA8,depthFormat:q,scaleFactor:r};u=new XRWebGLBinding(i,t),d=u.createProjectionLayer(Gt),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new fs(d.textureWidth,d.textureHeight,{format:Fi,type:Is,depthTexture:new mc(d.textureWidth,d.textureHeight,Fe,void 0,void 0,void 0,void 0,void 0,void 0,He),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await i.requestReferenceSpace(o),Un.setContext(i),Un.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function Ee(Me){for(let He=0;He<Me.removed.length;He++){let Fe=Me.removed[He],q=b.indexOf(Fe);q>=0&&(b[q]=null,v[q].disconnect(Fe))}for(let He=0;He<Me.added.length;He++){let Fe=Me.added[He],q=b.indexOf(Fe);if(q===-1){for(let sn=0;sn<v.length;sn++)if(sn>=b.length){b.push(Fe),q=sn;break}else if(b[sn]===null){b[sn]=Fe,q=sn;break}if(q===-1)break}let Gt=v[q];Gt&&Gt.connect(Fe)}}let ae=new A,ye=new A;function ne(Me,He,Fe){ae.setFromMatrixPosition(He.matrixWorld),ye.setFromMatrixPosition(Fe.matrixWorld);let q=ae.distanceTo(ye),Gt=He.projectionMatrix.elements,sn=Fe.projectionMatrix.elements,$t=Gt[14]/(Gt[10]-1),wn=Gt[14]/(Gt[10]+1),we=(Gt[9]+1)/Gt[5],Oe=(Gt[9]-1)/Gt[5],D=(Gt[8]-1)/Gt[0],ft=(sn[8]+1)/sn[0],ke=$t*D,rt=$t*ft,Je=q/(-D+ft),tn=Je*-D;if(He.matrixWorld.decompose(Me.position,Me.quaternion,Me.scale),Me.translateX(tn),Me.translateZ(Je),Me.matrixWorld.compose(Me.position,Me.quaternion,Me.scale),Me.matrixWorldInverse.copy(Me.matrixWorld).invert(),Gt[10]===-1)Me.projectionMatrix.copy(He.projectionMatrix),Me.projectionMatrixInverse.copy(He.projectionMatrixInverse);else{let bt=$t+Je,R=wn+Je,M=ke-tn,j=rt+(q-tn),ce=we*wn/R*bt,z=Oe*wn/R*bt;Me.projectionMatrix.makePerspective(M,j,ce,z,bt,R),Me.projectionMatrixInverse.copy(Me.projectionMatrix).invert()}}function st(Me,He){He===null?Me.matrixWorld.copy(Me.matrix):Me.matrixWorld.multiplyMatrices(He.matrixWorld,Me.matrix),Me.matrixWorldInverse.copy(Me.matrixWorld).invert()}this.updateCamera=function(Me){if(i===null)return;let He=Me.near,Fe=Me.far;x.texture!==null&&(x.depthNear>0&&(He=x.depthNear),x.depthFar>0&&(Fe=x.depthFar)),S.near=F.near=U.near=He,S.far=F.far=U.far=Fe,(N!==S.near||ie!==S.far)&&(i.updateRenderState({depthNear:S.near,depthFar:S.far}),N=S.near,ie=S.far),U.layers.mask=Me.layers.mask|2,F.layers.mask=Me.layers.mask|4,S.layers.mask=U.layers.mask|F.layers.mask;let q=Me.parent,Gt=S.cameras;st(S,q);for(let sn=0;sn<Gt.length;sn++)st(Gt[sn],q);Gt.length===2?ne(S,U,F):S.projectionMatrix.copy(U.projectionMatrix),dt(Me,S,q)};function dt(Me,He,Fe){Fe===null?Me.matrix.copy(He.matrixWorld):(Me.matrix.copy(Fe.matrixWorld),Me.matrix.invert(),Me.matrix.multiply(He.matrixWorld)),Me.matrix.decompose(Me.position,Me.quaternion,Me.scale),Me.updateMatrixWorld(!0),Me.projectionMatrix.copy(He.projectionMatrix),Me.projectionMatrixInverse.copy(He.projectionMatrixInverse),Me.isPerspectiveCamera&&(Me.fov=ba*2*Math.atan(1/Me.projectionMatrix.elements[5]),Me.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(d===null&&p===null))return c},this.setFoveation=function(Me){c=Me,d!==null&&(d.fixedFoveation=Me),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Me)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(S)};let At=null;function ln(Me,He){if(h=He.getViewerPose(l||a),g=He,h!==null){let Fe=h.views;p!==null&&(e.setRenderTargetFramebuffer(y,p.framebuffer),e.setRenderTarget(y));let q=!1;Fe.length!==S.cameras.length&&(S.cameras.length=0,q=!0);for(let sn=0;sn<Fe.length;sn++){let $t=Fe[sn],wn=null;if(p!==null)wn=p.getViewport($t);else{let Oe=u.getViewSubImage(d,$t);wn=Oe.viewport,sn===0&&(e.setRenderTargetTextures(y,Oe.colorTexture,d.ignoreDepthValues?void 0:Oe.depthStencilTexture),e.setRenderTarget(y))}let we=T[sn];we===void 0&&(we=new ri,we.layers.enable(sn),we.viewport=new Ln,T[sn]=we),we.matrix.fromArray($t.transform.matrix),we.matrix.decompose(we.position,we.quaternion,we.scale),we.projectionMatrix.fromArray($t.projectionMatrix),we.projectionMatrixInverse.copy(we.projectionMatrix).invert(),we.viewport.set(wn.x,wn.y,wn.width,wn.height),sn===0&&(S.matrix.copy(we.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),q===!0&&S.cameras.push(we)}let Gt=i.enabledFeatures;if(Gt&&Gt.includes("depth-sensing")){let sn=u.getDepthInformation(Fe[0]);sn&&sn.isValid&&sn.texture&&x.init(e,sn,i.renderState)}}for(let Fe=0;Fe<v.length;Fe++){let q=b[Fe],Gt=v[Fe];q!==null&&Gt!==void 0&&Gt.update(q,He,l||a)}At&&At(Me,He),He.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:He}),g=null}let Un=new Qf;Un.setAnimationLoop(ln),this.setAnimationLoop=function(Me){At=Me},this.dispose=function(){}}},mr=new gs,M_=new Yt;function S_(s,e){function t(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function n(m,f){f.color.getRGB(m.fogColor.value,Jf(s)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function i(m,f,y,v,b){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(m,f):f.isMeshToonMaterial?(r(m,f),u(m,f)):f.isMeshPhongMaterial?(r(m,f),h(m,f)):f.isMeshStandardMaterial?(r(m,f),d(m,f),f.isMeshPhysicalMaterial&&p(m,f,b)):f.isMeshMatcapMaterial?(r(m,f),g(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),x(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(a(m,f),f.isLineDashedMaterial&&o(m,f)):f.isPointsMaterial?c(m,f,y,v):f.isSpriteMaterial?l(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,t(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===Ei&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,t(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===Ei&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,t(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,t(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let y=e.get(f),v=y.envMap,b=y.envMapRotation;v&&(m.envMap.value=v,mr.copy(b),mr.x*=-1,mr.y*=-1,mr.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(mr.y*=-1,mr.z*=-1),m.envMapRotation.value.setFromMatrix4(M_.makeRotationFromEuler(mr)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,m.aoMapTransform))}function a(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform))}function o(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function c(m,f,y,v){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*y,m.scale.value=v*.5,f.map&&(m.map.value=f.map,t(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function l(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function u(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function d(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,y){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Ei&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function x(m,f){let y=e.get(f).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function E_(s,e,t,n){let i={},r={},a=[],o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,v){let b=v.program;n.uniformBlockBinding(y,b)}function l(y,v){let b=i[y.id];b===void 0&&(g(y),b=h(y),i[y.id]=b,y.addEventListener("dispose",m));let I=v.program;n.updateUBOMapping(y,I);let C=e.render.frame;r[y.id]!==C&&(d(y),r[y.id]=C)}function h(y){let v=u();y.__bindingPointIndex=v;let b=s.createBuffer(),I=y.__size,C=y.usage;return s.bindBuffer(s.UNIFORM_BUFFER,b),s.bufferData(s.UNIFORM_BUFFER,I,C),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,v,b),b}function u(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){let v=i[y.id],b=y.uniforms,I=y.__cache;s.bindBuffer(s.UNIFORM_BUFFER,v);for(let C=0,U=b.length;C<U;C++){let F=Array.isArray(b[C])?b[C]:[b[C]];for(let T=0,S=F.length;T<S;T++){let N=F[T];if(p(N,C,T,I)===!0){let ie=N.__offset,J=Array.isArray(N.value)?N.value:[N.value],se=0;for(let Ee=0;Ee<J.length;Ee++){let ae=J[Ee],ye=x(ae);typeof ae=="number"||typeof ae=="boolean"?(N.__data[0]=ae,s.bufferSubData(s.UNIFORM_BUFFER,ie+se,N.__data)):ae.isMatrix3?(N.__data[0]=ae.elements[0],N.__data[1]=ae.elements[1],N.__data[2]=ae.elements[2],N.__data[3]=0,N.__data[4]=ae.elements[3],N.__data[5]=ae.elements[4],N.__data[6]=ae.elements[5],N.__data[7]=0,N.__data[8]=ae.elements[6],N.__data[9]=ae.elements[7],N.__data[10]=ae.elements[8],N.__data[11]=0):(ae.toArray(N.__data,se),se+=ye.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,ie,N.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function p(y,v,b,I){let C=y.value,U=v+"_"+b;if(I[U]===void 0)return typeof C=="number"||typeof C=="boolean"?I[U]=C:I[U]=C.clone(),!0;{let F=I[U];if(typeof C=="number"||typeof C=="boolean"){if(F!==C)return I[U]=C,!0}else if(F.equals(C)===!1)return F.copy(C),!0}return!1}function g(y){let v=y.uniforms,b=0,I=16;for(let U=0,F=v.length;U<F;U++){let T=Array.isArray(v[U])?v[U]:[v[U]];for(let S=0,N=T.length;S<N;S++){let ie=T[S],J=Array.isArray(ie.value)?ie.value:[ie.value];for(let se=0,Ee=J.length;se<Ee;se++){let ae=J[se],ye=x(ae),ne=b%I,st=ne%ye.boundary,dt=ne+st;b+=st,dt!==0&&I-dt<ye.storage&&(b+=I-dt),ie.__data=new Float32Array(ye.storage/Float32Array.BYTES_PER_ELEMENT),ie.__offset=b,b+=ye.storage}}}let C=b%I;return C>0&&(b+=I-C),y.__size=b,y.__cache={},this}function x(y){let v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=48,v.storage=48):y.isMatrix4?(v.boundary=64,v.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),v}function m(y){let v=y.target;v.removeEventListener("dispose",m);let b=a.indexOf(v.__bindingPointIndex);a.splice(b,1),s.deleteBuffer(i[v.id]),delete i[v.id],delete r[v.id]}function f(){for(let y in i)s.deleteBuffer(i[y]);a=[],i={},r={}}return{bind:c,update:l,dispose:f}}var gc=class{constructor(e={}){let{canvas:t=Am(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let g=new Uint32Array(4),x=new Int32Array(4),m=null,f=null,y=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Zn,this.toneMapping=$s,this.toneMappingExposure=1;let b=this,I=!1,C=0,U=0,F=null,T=-1,S=null,N=new Ln,ie=new Ln,J=null,se=new Ot(0),Ee=0,ae=t.width,ye=t.height,ne=1,st=null,dt=null,At=new Ln(0,0,ae,ye),ln=new Ln(0,0,ae,ye),Un=!1,Me=new no,He=!1,Fe=!1,q=new Yt,Gt=new Yt,sn=new A,$t=new Ln,wn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},we=!1;function Oe(){return F===null?ne:1}let D=n;function ft(w,H){return t.getContext(w,H)}try{let w={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r170"),t.addEventListener("webglcontextlost",Ae,!1),t.addEventListener("webglcontextrestored",lt,!1),t.addEventListener("webglcontextcreationerror",pt,!1),D===null){let H="webgl2";if(D=ft(H,w),D===null)throw ft(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let ke,rt,Je,tn,bt,R,M,j,ce,z,be,Rt,ct,xt,gn,We,Mt,nn,an,St,yn,hn,Fn,B;function ut(){ke=new zb(D),ke.init(),hn=new x_(D,ke),rt=new Ub(D,ke,e,hn),Je=new m_(D,ke),rt.reverseDepthBuffer&&d&&Je.buffers.depth.setReversed(!0),tn=new Gb(D),bt=new n_,R=new b_(D,ke,Je,bt,rt,hn,tn),M=new Fb(b),j=new Bb(b),ce=new Zm(D),Fn=new Db(D,ce),z=new Hb(D,ce,tn,Fn),be=new Xb(D,z,ce,tn),an=new Wb(D,rt,R),We=new Nb(bt),Rt=new t_(b,M,j,ke,rt,Fn,We),ct=new S_(b,bt),xt=new s_,gn=new h_(ke),nn=new Ib(b,M,j,Je,be,p,c),Mt=new f_(b,be,rt),B=new E_(D,tn,rt,Je),St=new Lb(D,ke,tn),yn=new Vb(D,ke,tn),tn.programs=Rt.programs,b.capabilities=rt,b.extensions=ke,b.properties=bt,b.renderLists=xt,b.shadowMap=Mt,b.state=Je,b.info=tn}ut();let le=new kh(b,D);this.xr=le,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let w=ke.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=ke.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return ne},this.setPixelRatio=function(w){w!==void 0&&(ne=w,this.setSize(ae,ye,!1))},this.getSize=function(w){return w.set(ae,ye)},this.setSize=function(w,H,te=!0){if(le.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}ae=w,ye=H,t.width=Math.floor(w*ne),t.height=Math.floor(H*ne),te===!0&&(t.style.width=w+"px",t.style.height=H+"px"),this.setViewport(0,0,w,H)},this.getDrawingBufferSize=function(w){return w.set(ae*ne,ye*ne).floor()},this.setDrawingBufferSize=function(w,H,te){ae=w,ye=H,ne=te,t.width=Math.floor(w*te),t.height=Math.floor(H*te),this.setViewport(0,0,w,H)},this.getCurrentViewport=function(w){return w.copy(N)},this.getViewport=function(w){return w.copy(At)},this.setViewport=function(w,H,te,Q){w.isVector4?At.set(w.x,w.y,w.z,w.w):At.set(w,H,te,Q),Je.viewport(N.copy(At).multiplyScalar(ne).round())},this.getScissor=function(w){return w.copy(ln)},this.setScissor=function(w,H,te,Q){w.isVector4?ln.set(w.x,w.y,w.z,w.w):ln.set(w,H,te,Q),Je.scissor(ie.copy(ln).multiplyScalar(ne).round())},this.getScissorTest=function(){return Un},this.setScissorTest=function(w){Je.setScissorTest(Un=w)},this.setOpaqueSort=function(w){st=w},this.setTransparentSort=function(w){dt=w},this.getClearColor=function(w){return w.copy(nn.getClearColor())},this.setClearColor=function(){nn.setClearColor.apply(nn,arguments)},this.getClearAlpha=function(){return nn.getClearAlpha()},this.setClearAlpha=function(){nn.setClearAlpha.apply(nn,arguments)},this.clear=function(w=!0,H=!0,te=!0){let Q=0;if(w){let k=!1;if(F!==null){let je=F.texture.format;k=je===pu||je===fu||je===du}if(k){let je=F.texture.type,nt=je===Is||je===vr||je===$a||je===fa||je===lu||je===hu,tt=nn.getClearColor(),Ut=nn.getClearAlpha(),on=tt.r,Jt=tt.g,Lt=tt.b;nt?(g[0]=on,g[1]=Jt,g[2]=Lt,g[3]=Ut,D.clearBufferuiv(D.COLOR,0,g)):(x[0]=on,x[1]=Jt,x[2]=Lt,x[3]=Ut,D.clearBufferiv(D.COLOR,0,x))}else Q|=D.COLOR_BUFFER_BIT}H&&(Q|=D.DEPTH_BUFFER_BIT),te&&(Q|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Ae,!1),t.removeEventListener("webglcontextrestored",lt,!1),t.removeEventListener("webglcontextcreationerror",pt,!1),xt.dispose(),gn.dispose(),bt.dispose(),M.dispose(),j.dispose(),be.dispose(),Fn.dispose(),B.dispose(),Rt.dispose(),le.dispose(),le.removeEventListener("sessionstart",bs),le.removeEventListener("sessionend",Ci),Yi.stop()};function Ae(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),I=!0}function lt(){console.log("THREE.WebGLRenderer: Context Restored."),I=!1;let w=tn.autoReset,H=Mt.enabled,te=Mt.autoUpdate,Q=Mt.needsUpdate,k=Mt.type;ut(),tn.autoReset=w,Mt.enabled=H,Mt.autoUpdate=te,Mt.needsUpdate=Q,Mt.type=k}function pt(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function fn(w){let H=w.target;H.removeEventListener("dispose",fn),Rn(H)}function Rn(w){si(w),bt.remove(w)}function si(w){let H=bt.get(w).programs;H!==void 0&&(H.forEach(function(te){Rt.releaseProgram(te)}),w.isShaderMaterial&&Rt.releaseShaderCache(w))}this.renderBufferDirect=function(w,H,te,Q,k,je){H===null&&(H=wn);let nt=k.isMesh&&k.matrixWorld.determinant()<0,tt=So(w,H,te,Q,k);Je.setMaterial(Q,nt);let Ut=te.index,on=1;if(Q.wireframe===!0){if(Ut=z.getWireframeAttribute(te),Ut===void 0)return;on=2}let Jt=te.drawRange,Lt=te.attributes.position,Cn=Jt.start*on,Tn=(Jt.start+Jt.count)*on;je!==null&&(Cn=Math.max(Cn,je.start*on),Tn=Math.min(Tn,(je.start+je.count)*on)),Ut!==null?(Cn=Math.max(Cn,0),Tn=Math.min(Tn,Ut.count)):Lt!=null&&(Cn=Math.max(Cn,0),Tn=Math.min(Tn,Lt.count));let kn=Tn-Cn;if(kn<0||kn===1/0)return;Fn.setup(k,Q,tt,te,Ut);let xi,Pn=St;if(Ut!==null&&(xi=ce.get(Ut),Pn=yn,Pn.setIndex(xi)),k.isMesh)Q.wireframe===!0?(Je.setLineWidth(Q.wireframeLinewidth*Oe()),Pn.setMode(D.LINES)):Pn.setMode(D.TRIANGLES);else if(k.isLine){let Vt=Q.linewidth;Vt===void 0&&(Vt=1),Je.setLineWidth(Vt*Oe()),k.isLineSegments?Pn.setMode(D.LINES):k.isLineLoop?Pn.setMode(D.LINE_LOOP):Pn.setMode(D.LINE_STRIP)}else k.isPoints?Pn.setMode(D.POINTS):k.isSprite&&Pn.setMode(D.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)Pn.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if(ke.get("WEBGL_multi_draw"))Pn.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{let Vt=k._multiDrawStarts,hi=k._multiDrawCounts,An=k._multiDrawCount,Jn=Ut?ce.get(Ut).bytesPerElement:1,Bi=bt.get(Q).currentProgram.getUniforms();for(let Pi=0;Pi<An;Pi++)Bi.setValue(D,"_gl_DrawID",Pi),Pn.render(Vt[Pi]/Jn,hi[Pi])}else if(k.isInstancedMesh)Pn.renderInstances(Cn,kn,k.count);else if(te.isInstancedBufferGeometry){let Vt=te._maxInstanceCount!==void 0?te._maxInstanceCount:1/0,hi=Math.min(te.instanceCount,Vt);Pn.renderInstances(Cn,kn,hi)}else Pn.render(Cn,kn)};function jt(w,H,te){w.transparent===!0&&w.side===ei&&w.forceSinglePass===!1?(w.side=Ei,w.needsUpdate=!0,Zi(w,H,te),w.side=ns,w.needsUpdate=!0,Zi(w,H,te),w.side=ei):Zi(w,H,te)}this.compile=function(w,H,te=null){te===null&&(te=w),f=gn.get(te),f.init(H),v.push(f),te.traverseVisible(function(k){k.isLight&&k.layers.test(H.layers)&&(f.pushLight(k),k.castShadow&&f.pushShadow(k))}),w!==te&&w.traverseVisible(function(k){k.isLight&&k.layers.test(H.layers)&&(f.pushLight(k),k.castShadow&&f.pushShadow(k))}),f.setupLights();let Q=new Set;return w.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;let je=k.material;if(je)if(Array.isArray(je))for(let nt=0;nt<je.length;nt++){let tt=je[nt];jt(tt,te,k),Q.add(tt)}else jt(je,te,k),Q.add(je)}),v.pop(),f=null,Q},this.compileAsync=function(w,H,te=null){let Q=this.compile(w,H,te);return new Promise(k=>{function je(){if(Q.forEach(function(nt){bt.get(nt).currentProgram.isReady()&&Q.delete(nt)}),Q.size===0){k(w);return}setTimeout(je,10)}ke.get("KHR_parallel_shader_compile")!==null?je():setTimeout(je,10)})};let ti=null;function bi(w){ti&&ti(w)}function bs(){Yi.stop()}function Ci(){Yi.start()}let Yi=new Qf;Yi.setAnimationLoop(bi),typeof self<"u"&&Yi.setContext(self),this.setAnimationLoop=function(w){ti=w,le.setAnimationLoop(w),w===null?Yi.stop():Yi.start()},le.addEventListener("sessionstart",bs),le.addEventListener("sessionend",Ci),this.render=function(w,H){if(H!==void 0&&H.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),le.enabled===!0&&le.isPresenting===!0&&(le.cameraAutoUpdate===!0&&le.updateCamera(H),H=le.getCamera()),w.isScene===!0&&w.onBeforeRender(b,w,H,F),f=gn.get(w,v.length),f.init(H),v.push(f),Gt.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),Me.setFromProjectionMatrix(Gt),Fe=this.localClippingEnabled,He=We.init(this.clippingPlanes,Fe),m=xt.get(w,y.length),m.init(),y.push(m),le.enabled===!0&&le.isPresenting===!0){let je=b.xr.getDepthSensingMesh();je!==null&&Ki(je,H,-1/0,b.sortObjects)}Ki(w,H,0,b.sortObjects),m.finish(),b.sortObjects===!0&&m.sort(st,dt),we=le.enabled===!1||le.isPresenting===!1||le.hasDepthSensing()===!1,we&&nn.addToRenderList(m,w),this.info.render.frame++,He===!0&&We.beginShadows();let te=f.state.shadowsArray;Mt.render(te,w,H),He===!0&&We.endShadows(),this.info.autoReset===!0&&this.info.reset();let Q=m.opaque,k=m.transmissive;if(f.setupLights(),H.isArrayCamera){let je=H.cameras;if(k.length>0)for(let nt=0,tt=je.length;nt<tt;nt++){let Ut=je[nt];La(Q,k,w,Ut)}we&&nn.render(w);for(let nt=0,tt=je.length;nt<tt;nt++){let Ut=je[nt];_i(m,w,Ut,Ut.viewport)}}else k.length>0&&La(Q,k,w,H),we&&nn.render(w),_i(m,w,H);F!==null&&(R.updateMultisampleRenderTarget(F),R.updateRenderTargetMipmap(F)),w.isScene===!0&&w.onAfterRender(b,w,H),Fn.resetDefaultState(),T=-1,S=null,v.pop(),v.length>0?(f=v[v.length-1],He===!0&&We.setGlobalState(b.clippingPlanes,f.state.camera)):f=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function Ki(w,H,te,Q){if(w.visible===!1)return;if(w.layers.test(H.layers)){if(w.isGroup)te=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(H);else if(w.isLight)f.pushLight(w),w.castShadow&&f.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||Me.intersectsSprite(w)){Q&&$t.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Gt);let nt=be.update(w),tt=w.material;tt.visible&&m.push(w,nt,tt,te,$t.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||Me.intersectsObject(w))){let nt=be.update(w),tt=w.material;if(Q&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),$t.copy(w.boundingSphere.center)):(nt.boundingSphere===null&&nt.computeBoundingSphere(),$t.copy(nt.boundingSphere.center)),$t.applyMatrix4(w.matrixWorld).applyMatrix4(Gt)),Array.isArray(tt)){let Ut=nt.groups;for(let on=0,Jt=Ut.length;on<Jt;on++){let Lt=Ut[on],Cn=tt[Lt.materialIndex];Cn&&Cn.visible&&m.push(w,nt,Cn,te,$t.z,Lt)}}else tt.visible&&m.push(w,nt,tt,te,$t.z,null)}}let je=w.children;for(let nt=0,tt=je.length;nt<tt;nt++)Ki(je[nt],H,te,Q)}function _i(w,H,te,Q){let k=w.opaque,je=w.transmissive,nt=w.transparent;f.setupLightsView(te),He===!0&&We.setGlobalState(b.clippingPlanes,te),Q&&Je.viewport(N.copy(Q)),k.length>0&&On(k,H,te),je.length>0&&On(je,H,te),nt.length>0&&On(nt,H,te),Je.buffers.depth.setTest(!0),Je.buffers.depth.setMask(!0),Je.buffers.color.setMask(!0),Je.setPolygonOffset(!1)}function La(w,H,te,Q){if((te.isScene===!0?te.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[Q.id]===void 0&&(f.state.transmissionRenderTarget[Q.id]=new fs(1,1,{generateMipmaps:!0,type:ke.has("EXT_color_buffer_half_float")||ke.has("EXT_color_buffer_float")?Dr:Is,minFilter:es,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:En.workingColorSpace}));let je=f.state.transmissionRenderTarget[Q.id],nt=Q.viewport||N;je.setSize(nt.z,nt.w);let tt=b.getRenderTarget();b.setRenderTarget(je),b.getClearColor(se),Ee=b.getClearAlpha(),Ee<1&&b.setClearColor(16777215,.5),b.clear(),we&&nn.render(te);let Ut=b.toneMapping;b.toneMapping=$s;let on=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),f.setupLightsView(Q),He===!0&&We.setGlobalState(b.clippingPlanes,Q),On(w,te,Q),R.updateMultisampleRenderTarget(je),R.updateRenderTargetMipmap(je),ke.has("WEBGL_multisampled_render_to_texture")===!1){let Jt=!1;for(let Lt=0,Cn=H.length;Lt<Cn;Lt++){let Tn=H[Lt],kn=Tn.object,xi=Tn.geometry,Pn=Tn.material,Vt=Tn.group;if(Pn.side===ei&&kn.layers.test(Q.layers)){let hi=Pn.side;Pn.side=Ei,Pn.needsUpdate=!0,Ur(kn,te,Q,xi,Pn,Vt),Pn.side=hi,Pn.needsUpdate=!0,Jt=!0}}Jt===!0&&(R.updateMultisampleRenderTarget(je),R.updateRenderTargetMipmap(je))}b.setRenderTarget(tt),b.setClearColor(se,Ee),on!==void 0&&(Q.viewport=on),b.toneMapping=Ut}function On(w,H,te){let Q=H.isScene===!0?H.overrideMaterial:null;for(let k=0,je=w.length;k<je;k++){let nt=w[k],tt=nt.object,Ut=nt.geometry,on=Q===null?nt.material:Q,Jt=nt.group;tt.layers.test(te.layers)&&Ur(tt,H,te,Ut,on,Jt)}}function Ur(w,H,te,Q,k,je){w.onBeforeRender(b,H,te,Q,k,je),w.modelViewMatrix.multiplyMatrices(te.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),k.onBeforeRender(b,H,te,Q,w,je),k.transparent===!0&&k.side===ei&&k.forceSinglePass===!1?(k.side=Ei,k.needsUpdate=!0,b.renderBufferDirect(te,H,Q,k,w,je),k.side=ns,k.needsUpdate=!0,b.renderBufferDirect(te,H,Q,k,w,je),k.side=ei):b.renderBufferDirect(te,H,Q,k,w,je),w.onAfterRender(b,H,te,Q,k,je)}function Zi(w,H,te){H.isScene!==!0&&(H=wn);let Q=bt.get(w),k=f.state.lights,je=f.state.shadowsArray,nt=k.state.version,tt=Rt.getParameters(w,k.state,je,H,te),Ut=Rt.getProgramCacheKey(tt),on=Q.programs;Q.environment=w.isMeshStandardMaterial?H.environment:null,Q.fog=H.fog,Q.envMap=(w.isMeshStandardMaterial?j:M).get(w.envMap||Q.environment),Q.envMapRotation=Q.environment!==null&&w.envMap===null?H.environmentRotation:w.envMapRotation,on===void 0&&(w.addEventListener("dispose",fn),on=new Map,Q.programs=on);let Jt=on.get(Ut);if(Jt!==void 0){if(Q.currentProgram===Jt&&Q.lightsStateVersion===nt)return zs(w,tt),Jt}else tt.uniforms=Rt.getUniforms(w),w.onBeforeCompile(tt,b),Jt=Rt.acquireProgram(tt,Ut),on.set(Ut,Jt),Q.uniforms=tt.uniforms;let Lt=Q.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Lt.clippingPlanes=We.uniform),zs(w,tt),Q.needsLights=Fr(w),Q.lightsStateVersion=nt,Q.needsLights&&(Lt.ambientLightColor.value=k.state.ambient,Lt.lightProbe.value=k.state.probe,Lt.directionalLights.value=k.state.directional,Lt.directionalLightShadows.value=k.state.directionalShadow,Lt.spotLights.value=k.state.spot,Lt.spotLightShadows.value=k.state.spotShadow,Lt.rectAreaLights.value=k.state.rectArea,Lt.ltc_1.value=k.state.rectAreaLTC1,Lt.ltc_2.value=k.state.rectAreaLTC2,Lt.pointLights.value=k.state.point,Lt.pointLightShadows.value=k.state.pointShadow,Lt.hemisphereLights.value=k.state.hemi,Lt.directionalShadowMap.value=k.state.directionalShadowMap,Lt.directionalShadowMatrix.value=k.state.directionalShadowMatrix,Lt.spotShadowMap.value=k.state.spotShadowMap,Lt.spotLightMatrix.value=k.state.spotLightMatrix,Lt.spotLightMap.value=k.state.spotLightMap,Lt.pointShadowMap.value=k.state.pointShadowMap,Lt.pointShadowMatrix.value=k.state.pointShadowMatrix),Q.currentProgram=Jt,Q.uniformsList=null,Jt}function Bs(w){if(w.uniformsList===null){let H=w.currentProgram.getUniforms();w.uniformsList=oa.seqWithValue(H.seq,w.uniforms)}return w.uniformsList}function zs(w,H){let te=bt.get(w);te.outputColorSpace=H.outputColorSpace,te.batching=H.batching,te.batchingColor=H.batchingColor,te.instancing=H.instancing,te.instancingColor=H.instancingColor,te.instancingMorph=H.instancingMorph,te.skinning=H.skinning,te.morphTargets=H.morphTargets,te.morphNormals=H.morphNormals,te.morphColors=H.morphColors,te.morphTargetsCount=H.morphTargetsCount,te.numClippingPlanes=H.numClippingPlanes,te.numIntersection=H.numClipIntersection,te.vertexAlphas=H.vertexAlphas,te.vertexTangents=H.vertexTangents,te.toneMapping=H.toneMapping}function So(w,H,te,Q,k){H.isScene!==!0&&(H=wn),R.resetTextureUnits();let je=H.fog,nt=Q.isMeshStandardMaterial?H.environment:null,tt=F===null?b.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:Ri,Ut=(Q.isMeshStandardMaterial?j:M).get(Q.envMap||nt),on=Q.vertexColors===!0&&!!te.attributes.color&&te.attributes.color.itemSize===4,Jt=!!te.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),Lt=!!te.morphAttributes.position,Cn=!!te.morphAttributes.normal,Tn=!!te.morphAttributes.color,kn=$s;Q.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(kn=b.toneMapping);let xi=te.morphAttributes.position||te.morphAttributes.normal||te.morphAttributes.color,Pn=xi!==void 0?xi.length:0,Vt=bt.get(Q),hi=f.state.lights;if(He===!0&&(Fe===!0||w!==S)){let ui=w===S&&Q.id===T;We.setState(Q,w,ui)}let An=!1;Q.version===Vt.__version?(Vt.needsLights&&Vt.lightsStateVersion!==hi.state.version||Vt.outputColorSpace!==tt||k.isBatchedMesh&&Vt.batching===!1||!k.isBatchedMesh&&Vt.batching===!0||k.isBatchedMesh&&Vt.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&Vt.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&Vt.instancing===!1||!k.isInstancedMesh&&Vt.instancing===!0||k.isSkinnedMesh&&Vt.skinning===!1||!k.isSkinnedMesh&&Vt.skinning===!0||k.isInstancedMesh&&Vt.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Vt.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&Vt.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&Vt.instancingMorph===!1&&k.morphTexture!==null||Vt.envMap!==Ut||Q.fog===!0&&Vt.fog!==je||Vt.numClippingPlanes!==void 0&&(Vt.numClippingPlanes!==We.numPlanes||Vt.numIntersection!==We.numIntersection)||Vt.vertexAlphas!==on||Vt.vertexTangents!==Jt||Vt.morphTargets!==Lt||Vt.morphNormals!==Cn||Vt.morphColors!==Tn||Vt.toneMapping!==kn||Vt.morphTargetsCount!==Pn)&&(An=!0):(An=!0,Vt.__version=Q.version);let Jn=Vt.currentProgram;An===!0&&(Jn=Zi(Q,H,k));let Bi=!1,Pi=!1,os=!1,Vn=Jn.getUniforms(),vi=Vt.uniforms;if(Je.useProgram(Jn.program)&&(Bi=!0,Pi=!0,os=!0),Q.id!==T&&(T=Q.id,Pi=!0),Bi||S!==w){Je.buffers.depth.getReversed()?(q.copy(w.projectionMatrix),Cm(q),Pm(q),Vn.setValue(D,"projectionMatrix",q)):Vn.setValue(D,"projectionMatrix",w.projectionMatrix),Vn.setValue(D,"viewMatrix",w.matrixWorldInverse);let zi=Vn.map.cameraPosition;zi!==void 0&&zi.setValue(D,sn.setFromMatrixPosition(w.matrixWorld)),rt.logarithmicDepthBuffer&&Vn.setValue(D,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&Vn.setValue(D,"isOrthographic",w.isOrthographicCamera===!0),S!==w&&(S=w,Pi=!0,os=!0)}if(k.isSkinnedMesh){Vn.setOptional(D,k,"bindMatrix"),Vn.setOptional(D,k,"bindMatrixInverse");let ui=k.skeleton;ui&&(ui.boneTexture===null&&ui.computeBoneTexture(),Vn.setValue(D,"boneTexture",ui.boneTexture,R))}k.isBatchedMesh&&(Vn.setOptional(D,k,"batchingTexture"),Vn.setValue(D,"batchingTexture",k._matricesTexture,R),Vn.setOptional(D,k,"batchingIdTexture"),Vn.setValue(D,"batchingIdTexture",k._indirectTexture,R),Vn.setOptional(D,k,"batchingColorTexture"),k._colorsTexture!==null&&Vn.setValue(D,"batchingColorTexture",k._colorsTexture,R));let xs=te.morphAttributes;if((xs.position!==void 0||xs.normal!==void 0||xs.color!==void 0)&&an.update(k,te,Jn),(Pi||Vt.receiveShadow!==k.receiveShadow)&&(Vt.receiveShadow=k.receiveShadow,Vn.setValue(D,"receiveShadow",k.receiveShadow)),Q.isMeshGouraudMaterial&&Q.envMap!==null&&(vi.envMap.value=Ut,vi.flipEnvMap.value=Ut.isCubeTexture&&Ut.isRenderTargetTexture===!1?-1:1),Q.isMeshStandardMaterial&&Q.envMap===null&&H.environment!==null&&(vi.envMapIntensity.value=H.environmentIntensity),Pi&&(Vn.setValue(D,"toneMappingExposure",b.toneMappingExposure),Vt.needsLights&&Nr(vi,os),je&&Q.fog===!0&&ct.refreshFogUniforms(vi,je),ct.refreshMaterialUniforms(vi,Q,ne,ye,f.state.transmissionRenderTarget[w.id]),oa.upload(D,Bs(Vt),vi,R)),Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(oa.upload(D,Bs(Vt),vi,R),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&Vn.setValue(D,"center",k.center),Vn.setValue(D,"modelViewMatrix",k.modelViewMatrix),Vn.setValue(D,"normalMatrix",k.normalMatrix),Vn.setValue(D,"modelMatrix",k.matrixWorld),Q.isShaderMaterial||Q.isRawShaderMaterial){let ui=Q.uniformsGroups;for(let zi=0,Ji=ui.length;zi<Ji;zi++){let Eo=ui[zi];B.update(Eo,Jn),B.bind(Eo,Jn)}}return Jn}function Nr(w,H){w.ambientLightColor.needsUpdate=H,w.lightProbe.needsUpdate=H,w.directionalLights.needsUpdate=H,w.directionalLightShadows.needsUpdate=H,w.pointLights.needsUpdate=H,w.pointLightShadows.needsUpdate=H,w.spotLights.needsUpdate=H,w.spotLightShadows.needsUpdate=H,w.rectAreaLights.needsUpdate=H,w.hemisphereLights.needsUpdate=H}function Fr(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(w,H,te){bt.get(w.texture).__webglTexture=H,bt.get(w.depthTexture).__webglTexture=te;let Q=bt.get(w);Q.__hasExternalTextures=!0,Q.__autoAllocateDepthBuffer=te===void 0,Q.__autoAllocateDepthBuffer||ke.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Q.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,H){let te=bt.get(w);te.__webglFramebuffer=H,te.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(w,H=0,te=0){F=w,C=H,U=te;let Q=!0,k=null,je=!1,nt=!1;if(w){let Ut=bt.get(w);if(Ut.__useDefaultFramebuffer!==void 0)Je.bindFramebuffer(D.FRAMEBUFFER,null),Q=!1;else if(Ut.__webglFramebuffer===void 0)R.setupRenderTarget(w);else if(Ut.__hasExternalTextures)R.rebindTextures(w,bt.get(w.texture).__webglTexture,bt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Lt=w.depthTexture;if(Ut.__boundDepthTexture!==Lt){if(Lt!==null&&bt.has(Lt)&&(w.width!==Lt.image.width||w.height!==Lt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");R.setupDepthRenderbuffer(w)}}let on=w.texture;(on.isData3DTexture||on.isDataArrayTexture||on.isCompressedArrayTexture)&&(nt=!0);let Jt=bt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Jt[H])?k=Jt[H][te]:k=Jt[H],je=!0):w.samples>0&&R.useMultisampledRTT(w)===!1?k=bt.get(w).__webglMultisampledFramebuffer:Array.isArray(Jt)?k=Jt[te]:k=Jt,N.copy(w.viewport),ie.copy(w.scissor),J=w.scissorTest}else N.copy(At).multiplyScalar(ne).floor(),ie.copy(ln).multiplyScalar(ne).floor(),J=Un;if(Je.bindFramebuffer(D.FRAMEBUFFER,k)&&Q&&Je.drawBuffers(w,k),Je.viewport(N),Je.scissor(ie),Je.setScissorTest(J),je){let Ut=bt.get(w.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+H,Ut.__webglTexture,te)}else if(nt){let Ut=bt.get(w.texture),on=H||0;D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ut.__webglTexture,te||0,on)}T=-1},this.readRenderTargetPixels=function(w,H,te,Q,k,je,nt){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let tt=bt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&nt!==void 0&&(tt=tt[nt]),tt){Je.bindFramebuffer(D.FRAMEBUFFER,tt);try{let Ut=w.texture,on=Ut.format,Jt=Ut.type;if(!rt.textureFormatReadable(on)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!rt.textureTypeReadable(Jt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=w.width-Q&&te>=0&&te<=w.height-k&&D.readPixels(H,te,Q,k,hn.convert(on),hn.convert(Jt),je)}finally{let Ut=F!==null?bt.get(F).__webglFramebuffer:null;Je.bindFramebuffer(D.FRAMEBUFFER,Ut)}}},this.readRenderTargetPixelsAsync=async function(w,H,te,Q,k,je,nt){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let tt=bt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&nt!==void 0&&(tt=tt[nt]),tt){let Ut=w.texture,on=Ut.format,Jt=Ut.type;if(!rt.textureFormatReadable(on))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!rt.textureTypeReadable(Jt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(H>=0&&H<=w.width-Q&&te>=0&&te<=w.height-k){Je.bindFramebuffer(D.FRAMEBUFFER,tt);let Lt=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,Lt),D.bufferData(D.PIXEL_PACK_BUFFER,je.byteLength,D.STREAM_READ),D.readPixels(H,te,Q,k,hn.convert(on),hn.convert(Jt),0);let Cn=F!==null?bt.get(F).__webglFramebuffer:null;Je.bindFramebuffer(D.FRAMEBUFFER,Cn);let Tn=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Rm(D,Tn,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,Lt),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,je),D.deleteBuffer(Lt),D.deleteSync(Tn),je}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,H=null,te=0){w.isTexture!==!0&&(Ga("WebGLRenderer: copyFramebufferToTexture function signature has changed."),H=arguments[0]||null,w=arguments[1]);let Q=Math.pow(2,-te),k=Math.floor(w.image.width*Q),je=Math.floor(w.image.height*Q),nt=H!==null?H.x:0,tt=H!==null?H.y:0;R.setTexture2D(w,0),D.copyTexSubImage2D(D.TEXTURE_2D,te,0,0,nt,tt,k,je),Je.unbindTexture()},this.copyTextureToTexture=function(w,H,te=null,Q=null,k=0){w.isTexture!==!0&&(Ga("WebGLRenderer: copyTextureToTexture function signature has changed."),Q=arguments[0]||null,w=arguments[1],H=arguments[2],k=arguments[3]||0,te=null);let je,nt,tt,Ut,on,Jt,Lt,Cn,Tn,kn=w.isCompressedTexture?w.mipmaps[k]:w.image;te!==null?(je=te.max.x-te.min.x,nt=te.max.y-te.min.y,tt=te.isBox3?te.max.z-te.min.z:1,Ut=te.min.x,on=te.min.y,Jt=te.isBox3?te.min.z:0):(je=kn.width,nt=kn.height,tt=kn.depth||1,Ut=0,on=0,Jt=0),Q!==null?(Lt=Q.x,Cn=Q.y,Tn=Q.z):(Lt=0,Cn=0,Tn=0);let xi=hn.convert(H.format),Pn=hn.convert(H.type),Vt;H.isData3DTexture?(R.setTexture3D(H,0),Vt=D.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(R.setTexture2DArray(H,0),Vt=D.TEXTURE_2D_ARRAY):(R.setTexture2D(H,0),Vt=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,H.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,H.unpackAlignment);let hi=D.getParameter(D.UNPACK_ROW_LENGTH),An=D.getParameter(D.UNPACK_IMAGE_HEIGHT),Jn=D.getParameter(D.UNPACK_SKIP_PIXELS),Bi=D.getParameter(D.UNPACK_SKIP_ROWS),Pi=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,kn.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,kn.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Ut),D.pixelStorei(D.UNPACK_SKIP_ROWS,on),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Jt);let os=w.isDataArrayTexture||w.isData3DTexture,Vn=H.isDataArrayTexture||H.isData3DTexture;if(w.isRenderTargetTexture||w.isDepthTexture){let vi=bt.get(w),xs=bt.get(H),ui=bt.get(vi.__renderTarget),zi=bt.get(xs.__renderTarget);Je.bindFramebuffer(D.READ_FRAMEBUFFER,ui.__webglFramebuffer),Je.bindFramebuffer(D.DRAW_FRAMEBUFFER,zi.__webglFramebuffer);for(let Ji=0;Ji<tt;Ji++)os&&D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,bt.get(w).__webglTexture,k,Jt+Ji),w.isDepthTexture?(Vn&&D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,bt.get(H).__webglTexture,k,Tn+Ji),D.blitFramebuffer(Ut,on,je,nt,Lt,Cn,je,nt,D.DEPTH_BUFFER_BIT,D.NEAREST)):Vn?D.copyTexSubImage3D(Vt,k,Lt,Cn,Tn+Ji,Ut,on,je,nt):D.copyTexSubImage2D(Vt,k,Lt,Cn,Tn+Ji,Ut,on,je,nt);Je.bindFramebuffer(D.READ_FRAMEBUFFER,null),Je.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else Vn?w.isDataTexture||w.isData3DTexture?D.texSubImage3D(Vt,k,Lt,Cn,Tn,je,nt,tt,xi,Pn,kn.data):H.isCompressedArrayTexture?D.compressedTexSubImage3D(Vt,k,Lt,Cn,Tn,je,nt,tt,xi,kn.data):D.texSubImage3D(Vt,k,Lt,Cn,Tn,je,nt,tt,xi,Pn,kn):w.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,k,Lt,Cn,je,nt,xi,Pn,kn.data):w.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,k,Lt,Cn,kn.width,kn.height,xi,kn.data):D.texSubImage2D(D.TEXTURE_2D,k,Lt,Cn,je,nt,xi,Pn,kn);D.pixelStorei(D.UNPACK_ROW_LENGTH,hi),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,An),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Jn),D.pixelStorei(D.UNPACK_SKIP_ROWS,Bi),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Pi),k===0&&H.generateMipmaps&&D.generateMipmap(Vt),Je.unbindTexture()},this.copyTextureToTexture3D=function(w,H,te=null,Q=null,k=0){return w.isTexture!==!0&&(Ga("WebGLRenderer: copyTextureToTexture3D function signature has changed."),te=arguments[0]||null,Q=arguments[1]||null,w=arguments[2],H=arguments[3],k=arguments[4]||0),Ga('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(w,H,te,Q,k)},this.initRenderTarget=function(w){bt.get(w).__webglFramebuffer===void 0&&R.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?R.setTextureCube(w,0):w.isData3DTexture?R.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?R.setTexture2DArray(w,0):R.setTexture2D(w,0),Je.unbindTexture()},this.resetState=function(){C=0,U=0,F=null,Je.reset(),Fn.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Cs}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=En._getDrawingBufferColorSpace(e),t.unpackColorSpace=En._getUnpackColorSpace()}};var yr=class extends Wn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new gs,this.environmentIntensity=1,this.environmentRotation=new gs,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},io=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Mh,this.updateRanges=[],this.version=0,this.uuid=ts()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ts()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ts()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Di=new A,so=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Di.fromBufferAttribute(this,t),Di.applyMatrix4(e),this.setXYZ(t,Di.x,Di.y,Di.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Di.fromBufferAttribute(this,t),Di.applyNormalMatrix(e),this.setXYZ(t,Di.x,Di.y,Di.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Di.fromBufferAttribute(this,t),Di.transformDirection(e),this.setXYZ(t,Di.x,Di.y,Di.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Ui(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=bn(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=bn(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=bn(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=bn(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=bn(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Ui(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Ui(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Ui(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Ui(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=bn(t,this.array),n=bn(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=bn(t,this.array),n=bn(n,this.array),i=bn(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=bn(t,this.array),n=bn(n,this.array),i=bn(i,this.array),r=bn(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new Mn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var df=new A,ff=new Ln,pf=new Ln,w_=new A,mf=new Yt,qo=new A,Dl=new Xi,gf=new Yt,Ll=new er,bc=class extends Ht{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=pd,this.bindMatrix=new Yt,this.bindMatrixInverse=new Yt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Nn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,qo),this.boundingBox.expandByPoint(qo)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Xi),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,qo),this.boundingSphere.expandByPoint(qo)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Dl.copy(this.boundingSphere),Dl.applyMatrix4(i),e.ray.intersectsSphere(Dl)!==!1&&(gf.copy(i).invert(),Ll.copy(e.ray).applyMatrix4(gf),!(this.boundingBox!==null&&Ll.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Ll)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Ln,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===pd?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===$p?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;ff.fromBufferAttribute(i.attributes.skinIndex,e),pf.fromBufferAttribute(i.attributes.skinWeight,e),df.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let a=pf.getComponent(r);if(a!==0){let o=ff.getComponent(r);mf.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(w_.copy(df).applyMatrix4(mf),a)}}return t.applyMatrix4(this.bindMatrixInverse)}},ro=class extends Wn{constructor(){super(),this.isBone=!0,this.type="Bone"}},ya=class extends pi{constructor(e=null,t=1,n=1,i,r,a,o,c,l=wi,h=wi,u,d){super(null,a,o,c,l,h,i,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},bf=new Yt,T_=new Yt,xc=class s{constructor(e=[],t=[]){this.uuid=ts(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Yt)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Yt;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:T_;bf.multiplyMatrices(o,t[r]),bf.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new ya(t,e,e,Fi,Wi);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let r=e.bones[n],a=t[r];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),a=new ro),this.bones.push(a),this.boneInverses.push(new Yt().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){let a=t[i];e.bones.push(a.uuid);let o=n[i];e.boneInverses.push(o.toArray())}return e}},Mr=class extends Mn{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ea=new Yt,xf=new Yt,jo=[],_f=new Nn,A_=new Yt,Ba=new Ht,za=new Xi,Sr=class extends Ht{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Mr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,A_)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Nn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ea),_f.copy(e.boundingBox).applyMatrix4(ea),this.boundingBox.union(_f)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Xi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ea),za.copy(e.boundingSphere).applyMatrix4(ea),this.boundingSphere.union(za)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(Ba.geometry=this.geometry,Ba.material=this.material,Ba.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),za.copy(this.boundingSphere),za.applyMatrix4(n),e.ray.intersectsSphere(za)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,ea),xf.multiplyMatrices(n,ea),Ba.matrixWorld=xf,Ba.raycast(e,jo);for(let a=0,o=jo.length;a<o;a++){let c=jo[a];c.instanceId=r,c.object=this,t.push(c)}jo.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Mr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new ya(new Float32Array(i*this.count),i,this.count,uu,Wi));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=i*e;r[c]=o,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var ao=class extends qi{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new Ot(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},_c=new A,vc=new A,vf=new Yt,Ha=new er,Yo=new Xi,Ul=new A,yf=new A,Ma=class extends Wn{constructor(e=new vn,t=new ao){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)_c.fromBufferAttribute(t,i-1),vc.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=_c.distanceTo(vc);e.setAttribute("lineDistance",new dn(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Yo.copy(n.boundingSphere),Yo.applyMatrix4(i),Yo.radius+=r,e.ray.intersectsSphere(Yo)===!1)return;vf.copy(i).invert(),Ha.copy(e.ray).applyMatrix4(vf);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let p=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let x=p,m=g-1;x<m;x+=l){let f=h.getX(x),y=h.getX(x+1),v=Ko(this,e,Ha,c,f,y);v&&t.push(v)}if(this.isLineLoop){let x=h.getX(g-1),m=h.getX(p),f=Ko(this,e,Ha,c,x,m);f&&t.push(f)}}else{let p=Math.max(0,a.start),g=Math.min(d.count,a.start+a.count);for(let x=p,m=g-1;x<m;x+=l){let f=Ko(this,e,Ha,c,x,x+1);f&&t.push(f)}if(this.isLineLoop){let x=Ko(this,e,Ha,c,g-1,p);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Ko(s,e,t,n,i,r){let a=s.geometry.attributes.position;if(_c.fromBufferAttribute(a,i),vc.fromBufferAttribute(a,r),t.distanceSqToSegment(_c,vc,Ul,yf)>n)return;Ul.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(Ul);if(!(c<e.near||c>e.far))return{distance:c,point:yf.clone().applyMatrix4(s.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:s}}var Mf=new A,Sf=new A,yc=class extends Ma{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)Mf.fromBufferAttribute(t,i),Sf.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Mf.distanceTo(Sf);e.setAttribute("lineDistance",new dn(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Mc=class extends Ma{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},oo=class extends qi{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new Ot(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ef=new Yt,Bh=new er,Zo=new Xi,Jo=new A,Er=class extends Wn{constructor(e=new vn,t=new oo){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Zo.copy(n.boundingSphere),Zo.applyMatrix4(i),Zo.radius+=r,e.ray.intersectsSphere(Zo)===!1)return;Ef.copy(i).invert(),Bh.copy(e.ray).applyMatrix4(Ef);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,u=n.attributes.position;if(l!==null){let d=Math.max(0,a.start),p=Math.min(l.count,a.start+a.count);for(let g=d,x=p;g<x;g++){let m=l.getX(g);Jo.fromBufferAttribute(u,m),wf(Jo,m,c,i,e,t,this)}}else{let d=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let g=d,x=p;g<x;g++)Jo.fromBufferAttribute(u,g),wf(Jo,g,c,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function wf(s,e,t,n,i,r,a){let o=Bh.distanceSqToPoint(s);if(o<t){let c=new A;Bh.closestPointToPoint(s,c),c.applyMatrix4(n);let l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Sa=class extends pi{constructor(e,t,n,i,r,a,o,c,l){super(e,t,n,i,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},is=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),i=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(i=Math.floor(o+(c-o)/2),l=n[i]-a,l<0)o=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===a)return i/(r-1);let h=n[i],d=n[i+1]-h,p=(a-h)/d;return(i+p)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let a=this.getPoint(i),o=this.getPoint(r),c=t||(a.isVector2?new Re:new A);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new A,i=[],r=[],a=[],o=new A,c=new Yt;for(let p=0;p<=e;p++){let g=p/e;i[p]=this.getTangentAt(g,new A)}r[0]=new A,a[0]=new A;let l=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(i[p-1],i[p]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos($n(i[p-1].dot(i[p]),-1,1));r[p].applyMatrix4(c.makeRotationAxis(o,g))}a[p].crossVectors(i[p],r[p])}if(t===!0){let p=Math.acos($n(r[0].dot(r[e]),-1,1));p/=e,i[0].dot(o.crossVectors(r[0],r[e]))>0&&(p=-p);for(let g=1;g<=e;g++)r[g].applyMatrix4(c.makeRotationAxis(i[g],p*g)),a[g].crossVectors(i[g],r[g])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},co=class extends is{constructor(e=0,t=0,n=1,i=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new Re){let n=t,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(a?r=0:r=i),this.aClockwise===!0&&!a&&(r===i?r=-i:r=r-i);let o=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,p=l-this.aY;c=d*h-p*u+this.aX,l=d*u+p*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},zh=class extends co{constructor(e,t,n,i,r,a){super(e,t,n,n,i,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function bu(){let s=0,e=0,t=0,n=0;function i(r,a,o,c){s=r,e=o,t=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){i(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,u){let d=(a-r)/l-(o-r)/(l+h)+(o-a)/h,p=(o-a)/h-(c-a)/(h+u)+(c-o)/u;d*=h,p*=h,i(a,o,d,p)},calc:function(r){let a=r*r,o=a*r;return s+e*r+t*a+n*o}}}var Qo=new A,Nl=new bu,Fl=new bu,Ol=new bu,Hh=class extends is{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new A){let n=t,i=this.points,r=i.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=i[(o-1)%r]:(Qo.subVectors(i[0],i[1]).add(i[0]),l=Qo);let u=i[o%r],d=i[(o+1)%r];if(this.closed||o+2<r?h=i[(o+2)%r]:(Qo.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=Qo),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(u),p),x=Math.pow(u.distanceToSquared(d),p),m=Math.pow(d.distanceToSquared(h),p);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),Nl.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,g,x,m),Fl.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,g,x,m),Ol.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(Nl.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),Fl.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),Ol.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return n.set(Nl.calc(c),Fl.calc(c),Ol.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new A().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Tf(s,e,t,n,i){let r=(n-e)*.5,a=(i-t)*.5,o=s*s,c=s*o;return(2*t-2*n+r+a)*c+(-3*t+3*n-2*r-a)*o+r*s+t}function R_(s,e){let t=1-s;return t*t*e}function C_(s,e){return 2*(1-s)*s*e}function P_(s,e){return s*s*e}function Za(s,e,t,n){return R_(s,e)+C_(s,t)+P_(s,n)}function I_(s,e){let t=1-s;return t*t*t*e}function D_(s,e){let t=1-s;return 3*t*t*s*e}function L_(s,e){return 3*(1-s)*s*s*e}function U_(s,e){return s*s*s*e}function Ja(s,e,t,n,i){return I_(s,e)+D_(s,t)+L_(s,n)+U_(s,i)}var Sc=class extends is{constructor(e=new Re,t=new Re,n=new Re,i=new Re){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new Re){let n=t,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ja(e,i.x,r.x,a.x,o.x),Ja(e,i.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Vh=class extends is{constructor(e=new A,t=new A,n=new A,i=new A){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new A){let n=t,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ja(e,i.x,r.x,a.x,o.x),Ja(e,i.y,r.y,a.y,o.y),Ja(e,i.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ec=class extends is{constructor(e=new Re,t=new Re){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Re){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Re){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Gh=class extends is{constructor(e=new A,t=new A){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new A){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new A){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},wc=class extends is{constructor(e=new Re,t=new Re,n=new Re){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Re){let n=t,i=this.v0,r=this.v1,a=this.v2;return n.set(Za(e,i.x,r.x,a.x),Za(e,i.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},wr=class extends is{constructor(e=new A,t=new A,n=new A){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new A){let n=t,i=this.v0,r=this.v1,a=this.v2;return n.set(Za(e,i.x,r.x,a.x),Za(e,i.y,r.y,a.y),Za(e,i.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Tc=class extends is{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Re){let n=t,i=this.points,r=(i.length-1)*e,a=Math.floor(r),o=r-a,c=i[a===0?a:a-1],l=i[a],h=i[a>i.length-2?i.length-1:a+1],u=i[a>i.length-3?i.length-1:a+2];return n.set(Tf(o,c.x,l.x,h.x,u.x),Tf(o,c.y,l.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new Re().fromArray(i))}return this}},Ac=Object.freeze({__proto__:null,ArcCurve:zh,CatmullRomCurve3:Hh,CubicBezierCurve:Sc,CubicBezierCurve3:Vh,EllipseCurve:co,LineCurve:Ec,LineCurve3:Gh,QuadraticBezierCurve:wc,QuadraticBezierCurve3:wr,SplineCurve:Tc}),Wh=class extends is{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ac[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let a=i[r]-n,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,r=this.curves;i<r.length;i++){let a=r[i],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new Ac[i.type]().fromJSON(i))}return this}},Ea=class extends Wh{constructor(e){super(),this.type="Path",this.currentPoint=new Re,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Ec(this.currentPoint.clone(),new Re(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let r=new wc(this.currentPoint.clone(),new Re(e,t),new Re(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,a){let o=new Sc(this.currentPoint.clone(),new Re(e,t),new Re(n,i),new Re(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Tc(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,n,i,r,a),this}absarc(e,t,n,i,r,a){return this.absellipse(e,t,n,n,i,r,a),this}ellipse(e,t,n,i,r,a,o,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,i,r,a,o,c),this}absellipse(e,t,n,i,r,a,o,c){let l=new co(e,t,n,i,r,a,o,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},lo=class s extends vn{constructor(e=[new Re(0,-.5),new Re(.5,0),new Re(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=$n(i,0,Math.PI*2);let r=[],a=[],o=[],c=[],l=[],h=1/t,u=new A,d=new Re,p=new A,g=new A,x=new A,m=0,f=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:m=e[y+1].x-e[y].x,f=e[y+1].y-e[y].y,p.x=f*1,p.y=-m,p.z=f*0,x.copy(p),p.normalize(),c.push(p.x,p.y,p.z);break;case e.length-1:c.push(x.x,x.y,x.z);break;default:m=e[y+1].x-e[y].x,f=e[y+1].y-e[y].y,p.x=f*1,p.y=-m,p.z=f*0,g.copy(p),p.x+=x.x,p.y+=x.y,p.z+=x.z,p.normalize(),c.push(p.x,p.y,p.z),x.copy(g)}for(let y=0;y<=t;y++){let v=n+y*h*i,b=Math.sin(v),I=Math.cos(v);for(let C=0;C<=e.length-1;C++){u.x=e[C].x*b,u.y=e[C].y,u.z=e[C].x*I,a.push(u.x,u.y,u.z),d.x=y/t,d.y=C/(e.length-1),o.push(d.x,d.y);let U=c[3*C+0]*b,F=c[3*C+1],T=c[3*C+0]*I;l.push(U,F,T)}}for(let y=0;y<t;y++)for(let v=0;v<e.length-1;v++){let b=v+y*e.length,I=b,C=b+e.length,U=b+e.length+1,F=b+1;r.push(I,C,F),r.push(U,F,C)}this.setIndex(r),this.setAttribute("position",new dn(a,3)),this.setAttribute("uv",new dn(o,2)),this.setAttribute("normal",new dn(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.points,e.segments,e.phiStart,e.phiLength)}};var Tr=class s extends vn{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let r=[],a=[],o=[],c=[],l=new A,h=new Re;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let p=n+u/t*i;l.x=e*Math.cos(p),l.y=e*Math.sin(p),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new dn(a,3)),this.setAttribute("normal",new dn(o,3)),this.setAttribute("uv",new dn(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.segments,e.thetaStart,e.thetaLength)}},ci=class s extends vn{constructor(e=1,t=1,n=1,i=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;i=Math.floor(i),r=Math.floor(r);let h=[],u=[],d=[],p=[],g=0,x=[],m=n/2,f=0;y(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new dn(u,3)),this.setAttribute("normal",new dn(d,3)),this.setAttribute("uv",new dn(p,2));function y(){let b=new A,I=new A,C=0,U=(t-e)/n;for(let F=0;F<=r;F++){let T=[],S=F/r,N=S*(t-e)+e;for(let ie=0;ie<=i;ie++){let J=ie/i,se=J*c+o,Ee=Math.sin(se),ae=Math.cos(se);I.x=N*Ee,I.y=-S*n+m,I.z=N*ae,u.push(I.x,I.y,I.z),b.set(Ee,U,ae).normalize(),d.push(b.x,b.y,b.z),p.push(J,1-S),T.push(g++)}x.push(T)}for(let F=0;F<i;F++)for(let T=0;T<r;T++){let S=x[T][F],N=x[T+1][F],ie=x[T+1][F+1],J=x[T][F+1];(e>0||T!==0)&&(h.push(S,N,J),C+=3),(t>0||T!==r-1)&&(h.push(N,ie,J),C+=3)}l.addGroup(f,C,0),f+=C}function v(b){let I=g,C=new Re,U=new A,F=0,T=b===!0?e:t,S=b===!0?1:-1;for(let ie=1;ie<=i;ie++)u.push(0,m*S,0),d.push(0,S,0),p.push(.5,.5),g++;let N=g;for(let ie=0;ie<=i;ie++){let se=ie/i*c+o,Ee=Math.cos(se),ae=Math.sin(se);U.x=T*ae,U.y=m*S,U.z=T*Ee,u.push(U.x,U.y,U.z),d.push(0,S,0),C.x=Ee*.5+.5,C.y=ae*.5*S+.5,p.push(C.x,C.y),g++}for(let ie=0;ie<i;ie++){let J=I+ie,se=N+ie;b===!0?h.push(se,se+1,J):h.push(se+1,se,J),F+=3}l.addGroup(f,F,b===!0?1:2),f+=F}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Rc=class s extends ci{constructor(e=1,t=1,n=32,i=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,i,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new s(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var tr=class extends Ea{constructor(e){super(e),this.uuid=ts(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new Ea().fromJSON(i))}return this}},N_={triangulate:function(s,e,t=2){let n=e&&e.length,i=n?e[0]*t:s.length,r=ip(s,0,i,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,l,h,u,d,p;if(n&&(r=z_(s,e,r,t)),s.length>80*t){o=l=s[0],c=h=s[1];for(let g=t;g<i;g+=t)u=s[g],d=s[g+1],u<o&&(o=u),d<c&&(c=d),u>l&&(l=u),d>h&&(h=d);p=Math.max(l-o,h-c),p=p!==0?32767/p:0}return ho(r,a,t,o,c,p,0),a}};function ip(s,e,t,n,i){let r,a;if(i===J_(s,e,t,n)>0)for(r=e;r<t;r+=n)a=Af(r,s[r],s[r+1],a);else for(r=t-n;r>=e;r-=n)a=Af(r,s[r],s[r+1],a);return a&&Hc(a,a.next)&&(fo(a),a=a.next),a}function Ar(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&(Hc(t,t.next)||Kn(t.prev,t,t.next)===0)){if(fo(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function ho(s,e,t,n,i,r,a){if(!s)return;!a&&r&&X_(s,n,i,r);let o=s,c,l;for(;s.prev!==s.next;){if(c=s.prev,l=s.next,r?O_(s,n,i,r):F_(s)){e.push(c.i/t|0),e.push(s.i/t|0),e.push(l.i/t|0),fo(s),s=l.next,o=l.next;continue}if(s=l,s===o){a?a===1?(s=k_(Ar(s),e,t),ho(s,e,t,n,i,r,2)):a===2&&B_(s,e,t,n,i,r):ho(Ar(s),e,t,n,i,r,1);break}}}function F_(s){let e=s.prev,t=s,n=s.next;if(Kn(e,t,n)>=0)return!1;let i=e.x,r=t.x,a=n.x,o=e.y,c=t.y,l=n.y,h=i<r?i<a?i:a:r<a?r:a,u=o<c?o<l?o:l:c<l?c:l,d=i>r?i>a?i:a:r>a?r:a,p=o>c?o>l?o:l:c>l?c:l,g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=p&&ia(i,o,r,c,a,l,g.x,g.y)&&Kn(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function O_(s,e,t,n){let i=s.prev,r=s,a=s.next;if(Kn(i,r,a)>=0)return!1;let o=i.x,c=r.x,l=a.x,h=i.y,u=r.y,d=a.y,p=o<c?o<l?o:l:c<l?c:l,g=h<u?h<d?h:d:u<d?u:d,x=o>c?o>l?o:l:c>l?c:l,m=h>u?h>d?h:d:u>d?u:d,f=Xh(p,g,e,t,n),y=Xh(x,m,e,t,n),v=s.prevZ,b=s.nextZ;for(;v&&v.z>=f&&b&&b.z<=y;){if(v.x>=p&&v.x<=x&&v.y>=g&&v.y<=m&&v!==i&&v!==a&&ia(o,h,c,u,l,d,v.x,v.y)&&Kn(v.prev,v,v.next)>=0||(v=v.prevZ,b.x>=p&&b.x<=x&&b.y>=g&&b.y<=m&&b!==i&&b!==a&&ia(o,h,c,u,l,d,b.x,b.y)&&Kn(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;v&&v.z>=f;){if(v.x>=p&&v.x<=x&&v.y>=g&&v.y<=m&&v!==i&&v!==a&&ia(o,h,c,u,l,d,v.x,v.y)&&Kn(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;b&&b.z<=y;){if(b.x>=p&&b.x<=x&&b.y>=g&&b.y<=m&&b!==i&&b!==a&&ia(o,h,c,u,l,d,b.x,b.y)&&Kn(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function k_(s,e,t){let n=s;do{let i=n.prev,r=n.next.next;!Hc(i,r)&&sp(i,n,n.next,r)&&uo(i,r)&&uo(r,i)&&(e.push(i.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),fo(n),fo(n.next),n=s=r),n=n.next}while(n!==s);return Ar(n)}function B_(s,e,t,n,i,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Y_(a,o)){let c=rp(a,o);a=Ar(a,a.next),c=Ar(c,c.next),ho(a,e,t,n,i,r,0),ho(c,e,t,n,i,r,0);return}o=o.next}a=a.next}while(a!==s)}function z_(s,e,t,n){let i=[],r,a,o,c,l;for(r=0,a=e.length;r<a;r++)o=e[r]*n,c=r<a-1?e[r+1]*n:s.length,l=ip(s,o,c,n,!1),l===l.next&&(l.steiner=!0),i.push(j_(l));for(i.sort(H_),r=0;r<i.length;r++)t=V_(i[r],t);return t}function H_(s,e){return s.x-e.x}function V_(s,e){let t=G_(s,e);if(!t)return e;let n=rp(t,s);return Ar(n,n.next),Ar(t,t.next)}function G_(s,e){let t=e,n=-1/0,i,r=s.x,a=s.y;do{if(a<=t.y&&a>=t.next.y&&t.next.y!==t.y){let d=t.x+(a-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=r&&d>n&&(n=d,i=t.x<t.next.x?t:t.next,d===r))return i}t=t.next}while(t!==e);if(!i)return null;let o=i,c=i.x,l=i.y,h=1/0,u;t=i;do r>=t.x&&t.x>=c&&r!==t.x&&ia(a<l?r:n,a,c,l,a<l?n:r,a,t.x,t.y)&&(u=Math.abs(a-t.y)/(r-t.x),uo(t,s)&&(u<h||u===h&&(t.x>i.x||t.x===i.x&&W_(i,t)))&&(i=t,h=u)),t=t.next;while(t!==o);return i}function W_(s,e){return Kn(s.prev,s,e.prev)<0&&Kn(e.next,s,s.next)<0}function X_(s,e,t,n){let i=s;do i.z===0&&(i.z=Xh(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,q_(i)}function q_(s){let e,t,n,i,r,a,o,c,l=1;do{for(t=s,s=null,r=null,a=0;t;){for(a++,n=t,o=0,e=0;e<l&&(o++,n=n.nextZ,!!n);e++);for(c=l;o>0||c>0&&n;)o!==0&&(c===0||!n||t.z<=n.z)?(i=t,t=t.nextZ,o--):(i=n,n=n.nextZ,c--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;t=n}r.nextZ=null,l*=2}while(a>1);return s}function Xh(s,e,t,n,i){return s=(s-t)*i|0,e=(e-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function j_(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function ia(s,e,t,n,i,r,a,o){return(i-a)*(e-o)>=(s-a)*(r-o)&&(s-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(i-a)*(n-o)}function Y_(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!K_(s,e)&&(uo(s,e)&&uo(e,s)&&Z_(s,e)&&(Kn(s.prev,s,e.prev)||Kn(s,e.prev,e))||Hc(s,e)&&Kn(s.prev,s,s.next)>0&&Kn(e.prev,e,e.next)>0)}function Kn(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function Hc(s,e){return s.x===e.x&&s.y===e.y}function sp(s,e,t,n){let i=ec(Kn(s,e,t)),r=ec(Kn(s,e,n)),a=ec(Kn(t,n,s)),o=ec(Kn(t,n,e));return!!(i!==r&&a!==o||i===0&&$o(s,t,e)||r===0&&$o(s,n,e)||a===0&&$o(t,s,n)||o===0&&$o(t,e,n))}function $o(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function ec(s){return s>0?1:s<0?-1:0}function K_(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&sp(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function uo(s,e){return Kn(s.prev,s,s.next)<0?Kn(s,e,s.next)>=0&&Kn(s,s.prev,e)>=0:Kn(s,e,s.prev)<0||Kn(s,s.next,e)<0}function Z_(s,e){let t=s,n=!1,i=(s.x+e.x)/2,r=(s.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&i<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function rp(s,e){let t=new qh(s.i,s.x,s.y),n=new qh(e.i,e.x,e.y),i=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Af(s,e,t,n){let i=new qh(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function fo(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function qh(s,e,t){this.i=s,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function J_(s,e,t,n){let i=0;for(let r=e,a=t-n;r<t;r+=n)i+=(s[a]-s[r])*(s[r+1]+s[a+1]),a=r;return i}var ms=class s{static area(e){let t=e.length,n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return n*.5}static isClockWise(e){return s.area(e)<0}static triangulateShape(e,t){let n=[],i=[],r=[];Rf(e),Cf(n,e);let a=e.length;t.forEach(Rf);for(let c=0;c<t.length;c++)i.push(a),a+=t[c].length,Cf(n,t[c]);let o=N_.triangulate(n,i);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function Rf(s){let e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function Cf(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}var wa=class s extends vn{constructor(e=new tr([new Re(.5,.5),new Re(-.5,.5),new Re(-.5,-.5),new Re(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],r=[];for(let o=0,c=e.length;o<c;o++){let l=e[o];a(l)}this.setAttribute("position",new dn(i,3)),this.setAttribute("uv",new dn(r,2)),this.computeVertexNormals();function a(o){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:p-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,f=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:Q_,v,b=!1,I,C,U,F;f&&(v=f.getSpacedPoints(h),b=!0,d=!1,I=f.computeFrenetFrames(h,!1),C=new A,U=new A,F=new A),d||(m=0,p=0,g=0,x=0);let T=o.extractPoints(l),S=T.shape,N=T.holes;if(!ms.isClockWise(S)){S=S.reverse();for(let we=0,Oe=N.length;we<Oe;we++){let D=N[we];ms.isClockWise(D)&&(N[we]=D.reverse())}}let J=ms.triangulateShape(S,N),se=S;for(let we=0,Oe=N.length;we<Oe;we++){let D=N[we];S=S.concat(D)}function Ee(we,Oe,D){return Oe||console.error("THREE.ExtrudeGeometry: vec does not exist"),we.clone().addScaledVector(Oe,D)}let ae=S.length,ye=J.length;function ne(we,Oe,D){let ft,ke,rt,Je=we.x-Oe.x,tn=we.y-Oe.y,bt=D.x-we.x,R=D.y-we.y,M=Je*Je+tn*tn,j=Je*R-tn*bt;if(Math.abs(j)>Number.EPSILON){let ce=Math.sqrt(M),z=Math.sqrt(bt*bt+R*R),be=Oe.x-tn/ce,Rt=Oe.y+Je/ce,ct=D.x-R/z,xt=D.y+bt/z,gn=((ct-be)*R-(xt-Rt)*bt)/(Je*R-tn*bt);ft=be+Je*gn-we.x,ke=Rt+tn*gn-we.y;let We=ft*ft+ke*ke;if(We<=2)return new Re(ft,ke);rt=Math.sqrt(We/2)}else{let ce=!1;Je>Number.EPSILON?bt>Number.EPSILON&&(ce=!0):Je<-Number.EPSILON?bt<-Number.EPSILON&&(ce=!0):Math.sign(tn)===Math.sign(R)&&(ce=!0),ce?(ft=-tn,ke=Je,rt=Math.sqrt(M)):(ft=Je,ke=tn,rt=Math.sqrt(M/2))}return new Re(ft/rt,ke/rt)}let st=[];for(let we=0,Oe=se.length,D=Oe-1,ft=we+1;we<Oe;we++,D++,ft++)D===Oe&&(D=0),ft===Oe&&(ft=0),st[we]=ne(se[we],se[D],se[ft]);let dt=[],At,ln=st.concat();for(let we=0,Oe=N.length;we<Oe;we++){let D=N[we];At=[];for(let ft=0,ke=D.length,rt=ke-1,Je=ft+1;ft<ke;ft++,rt++,Je++)rt===ke&&(rt=0),Je===ke&&(Je=0),At[ft]=ne(D[ft],D[rt],D[Je]);dt.push(At),ln=ln.concat(At)}for(let we=0;we<m;we++){let Oe=we/m,D=p*Math.cos(Oe*Math.PI/2),ft=g*Math.sin(Oe*Math.PI/2)+x;for(let ke=0,rt=se.length;ke<rt;ke++){let Je=Ee(se[ke],st[ke],ft);q(Je.x,Je.y,-D)}for(let ke=0,rt=N.length;ke<rt;ke++){let Je=N[ke];At=dt[ke];for(let tn=0,bt=Je.length;tn<bt;tn++){let R=Ee(Je[tn],At[tn],ft);q(R.x,R.y,-D)}}}let Un=g+x;for(let we=0;we<ae;we++){let Oe=d?Ee(S[we],ln[we],Un):S[we];b?(U.copy(I.normals[0]).multiplyScalar(Oe.x),C.copy(I.binormals[0]).multiplyScalar(Oe.y),F.copy(v[0]).add(U).add(C),q(F.x,F.y,F.z)):q(Oe.x,Oe.y,0)}for(let we=1;we<=h;we++)for(let Oe=0;Oe<ae;Oe++){let D=d?Ee(S[Oe],ln[Oe],Un):S[Oe];b?(U.copy(I.normals[we]).multiplyScalar(D.x),C.copy(I.binormals[we]).multiplyScalar(D.y),F.copy(v[we]).add(U).add(C),q(F.x,F.y,F.z)):q(D.x,D.y,u/h*we)}for(let we=m-1;we>=0;we--){let Oe=we/m,D=p*Math.cos(Oe*Math.PI/2),ft=g*Math.sin(Oe*Math.PI/2)+x;for(let ke=0,rt=se.length;ke<rt;ke++){let Je=Ee(se[ke],st[ke],ft);q(Je.x,Je.y,u+D)}for(let ke=0,rt=N.length;ke<rt;ke++){let Je=N[ke];At=dt[ke];for(let tn=0,bt=Je.length;tn<bt;tn++){let R=Ee(Je[tn],At[tn],ft);b?q(R.x,R.y+v[h-1].y,v[h-1].x+D):q(R.x,R.y,u+D)}}}Me(),He();function Me(){let we=i.length/3;if(d){let Oe=0,D=ae*Oe;for(let ft=0;ft<ye;ft++){let ke=J[ft];Gt(ke[2]+D,ke[1]+D,ke[0]+D)}Oe=h+m*2,D=ae*Oe;for(let ft=0;ft<ye;ft++){let ke=J[ft];Gt(ke[0]+D,ke[1]+D,ke[2]+D)}}else{for(let Oe=0;Oe<ye;Oe++){let D=J[Oe];Gt(D[2],D[1],D[0])}for(let Oe=0;Oe<ye;Oe++){let D=J[Oe];Gt(D[0]+ae*h,D[1]+ae*h,D[2]+ae*h)}}n.addGroup(we,i.length/3-we,0)}function He(){let we=i.length/3,Oe=0;Fe(se,Oe),Oe+=se.length;for(let D=0,ft=N.length;D<ft;D++){let ke=N[D];Fe(ke,Oe),Oe+=ke.length}n.addGroup(we,i.length/3-we,1)}function Fe(we,Oe){let D=we.length;for(;--D>=0;){let ft=D,ke=D-1;ke<0&&(ke=we.length-1);for(let rt=0,Je=h+m*2;rt<Je;rt++){let tn=ae*rt,bt=ae*(rt+1),R=Oe+ft+tn,M=Oe+ke+tn,j=Oe+ke+bt,ce=Oe+ft+bt;sn(R,M,j,ce)}}}function q(we,Oe,D){c.push(we),c.push(Oe),c.push(D)}function Gt(we,Oe,D){$t(we),$t(Oe),$t(D);let ft=i.length/3,ke=y.generateTopUV(n,i,ft-3,ft-2,ft-1);wn(ke[0]),wn(ke[1]),wn(ke[2])}function sn(we,Oe,D,ft){$t(we),$t(Oe),$t(ft),$t(Oe),$t(D),$t(ft);let ke=i.length/3,rt=y.generateSideWallUV(n,i,ke-6,ke-3,ke-2,ke-1);wn(rt[0]),wn(rt[1]),wn(rt[3]),wn(rt[1]),wn(rt[2]),wn(rt[3])}function $t(we){i.push(c[we*3+0]),i.push(c[we*3+1]),i.push(c[we*3+2])}function wn(we){r.push(we.x),r.push(we.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return $_(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new Ac[i.type]().fromJSON(i)),new s(n,e.options)}},Q_={generateTopUV:function(s,e,t,n,i){let r=e[t*3],a=e[t*3+1],o=e[n*3],c=e[n*3+1],l=e[i*3],h=e[i*3+1];return[new Re(r,a),new Re(o,c),new Re(l,h)]},generateSideWallUV:function(s,e,t,n,i,r){let a=e[t*3],o=e[t*3+1],c=e[t*3+2],l=e[n*3],h=e[n*3+1],u=e[n*3+2],d=e[i*3],p=e[i*3+1],g=e[i*3+2],x=e[r*3],m=e[r*3+1],f=e[r*3+2];return Math.abs(o-h)<Math.abs(a-l)?[new Re(a,1-c),new Re(l,1-u),new Re(d,1-g),new Re(x,1-f)]:[new Re(o,1-c),new Re(h,1-u),new Re(p,1-g),new Re(m,1-f)]}};function $_(s,e,t){if(t.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];t.shapes.push(r.uuid)}else t.shapes.push(s.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Cc=class s extends vn{constructor(e=new tr([new Re(0,.5),new Re(-.5,-.5),new Re(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],i=[],r=[],a=[],o=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let h=0;h<e.length;h++)l(e[h]),this.addGroup(o,c,h),o+=c,c=0;this.setIndex(n),this.setAttribute("position",new dn(i,3)),this.setAttribute("normal",new dn(r,3)),this.setAttribute("uv",new dn(a,2));function l(h){let u=i.length/3,d=h.extractPoints(t),p=d.shape,g=d.holes;ms.isClockWise(p)===!1&&(p=p.reverse());for(let m=0,f=g.length;m<f;m++){let y=g[m];ms.isClockWise(y)===!0&&(g[m]=y.reverse())}let x=ms.triangulateShape(p,g);for(let m=0,f=g.length;m<f;m++){let y=g[m];p=p.concat(y)}for(let m=0,f=p.length;m<f;m++){let y=p[m];i.push(y.x,y.y,0),r.push(0,0,1),a.push(y.x,y.y)}for(let m=0,f=x.length;m<f;m++){let y=x[m],v=y[0]+u,b=y[1]+u,I=y[2]+u;n.push(v,b,I),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return ev(t,e)}static fromJSON(e,t){let n=[];for(let i=0,r=e.shapes.length;i<r;i++){let a=t[e.shapes[i]];n.push(a)}return new s(n,e.curveSegments)}};function ev(s,e){if(e.shapes=[],Array.isArray(s))for(let t=0,n=s.length;t<n;t++){let i=s[t];e.shapes.push(i.uuid)}else e.shapes.push(s.uuid);return e}var po=class s extends vn{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,h=[],u=new A,d=new A,p=[],g=[],x=[],m=[];for(let f=0;f<=n;f++){let y=[],v=f/n,b=0;f===0&&a===0?b=.5/t:f===n&&c===Math.PI&&(b=-.5/t);for(let I=0;I<=t;I++){let C=I/t;u.x=-e*Math.cos(i+C*r)*Math.sin(a+v*o),u.y=e*Math.cos(a+v*o),u.z=e*Math.sin(i+C*r)*Math.sin(a+v*o),g.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),m.push(C+b,1-v),y.push(l++)}h.push(y)}for(let f=0;f<n;f++)for(let y=0;y<t;y++){let v=h[f][y+1],b=h[f][y],I=h[f+1][y],C=h[f+1][y+1];(f!==0||a>0)&&p.push(v,b,C),(f!==n-1||c<Math.PI)&&p.push(b,I,C)}this.setIndex(p),this.setAttribute("position",new dn(g,3)),this.setAttribute("normal",new dn(x,3)),this.setAttribute("uv",new dn(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Ta=class s extends vn{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);let a=[],o=[],c=[],l=[],h=new A,u=new A,d=new A;for(let p=0;p<=n;p++)for(let g=0;g<=i;g++){let x=g/i*r,m=p/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(x),u.y=(e+t*Math.cos(m))*Math.sin(x),u.z=t*Math.sin(m),o.push(u.x,u.y,u.z),h.x=e*Math.cos(x),h.y=e*Math.sin(x),d.subVectors(u,h).normalize(),c.push(d.x,d.y,d.z),l.push(g/i),l.push(p/n)}for(let p=1;p<=n;p++)for(let g=1;g<=i;g++){let x=(i+1)*p+g-1,m=(i+1)*(p-1)+g-1,f=(i+1)*(p-1)+g,y=(i+1)*p+g;a.push(x,m,y),a.push(m,f,y)}this.setIndex(a),this.setAttribute("position",new dn(o,3)),this.setAttribute("normal",new dn(c,3)),this.setAttribute("uv",new dn(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var mo=class s extends vn{constructor(e=new wr(new A(-1,-1,0),new A(-1,1,0),new A(1,1,0)),t=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new A,c=new A,l=new Re,h=new A,u=[],d=[],p=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new dn(u,3)),this.setAttribute("normal",new dn(d,3)),this.setAttribute("uv",new dn(p,2));function x(){for(let v=0;v<t;v++)m(v);m(r===!1?t:0),y(),f()}function m(v){h=e.getPointAt(v/t,h);let b=a.normals[v],I=a.binormals[v];for(let C=0;C<=i;C++){let U=C/i*Math.PI*2,F=Math.sin(U),T=-Math.cos(U);c.x=T*b.x+F*I.x,c.y=T*b.y+F*I.y,c.z=T*b.z+F*I.z,c.normalize(),d.push(c.x,c.y,c.z),o.x=h.x+n*c.x,o.y=h.y+n*c.y,o.z=h.z+n*c.z,u.push(o.x,o.y,o.z)}}function f(){for(let v=1;v<=t;v++)for(let b=1;b<=i;b++){let I=(i+1)*(v-1)+(b-1),C=(i+1)*v+(b-1),U=(i+1)*v+b,F=(i+1)*(v-1)+b;g.push(I,C,F),g.push(C,U,F)}}function y(){for(let v=0;v<=t;v++)for(let b=0;b<=i;b++)l.x=v/t,l.y=b/i,p.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new s(new Ac[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var qn=class extends qi{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Ot(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ot(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=qf,this.normalScale=new Re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gs,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},gi=class extends qn{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Re(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return $n(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ot(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ot(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ot(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function tc(s,e,t){return!s||!t&&s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function tv(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function nv(s){function e(i,r){return s[i]-s[r]}let t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function Pf(s,e,t){let n=s.length,i=new s.constructor(n);for(let r=0,a=0;a!==n;++r){let o=t[r]*e;for(let c=0;c!==e;++c)i[a++]=s[o+c]}return i}function ap(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push.apply(t,a)),r=s[i++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=s[i++];while(r!==void 0)}var nr=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=t[++n],e<i)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let a=0;a!==i;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},jh=class extends nr{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:md,endingEnd:md}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,a=e+1,o=i[r],c=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case gd:r=e,o=2*t-n;break;case bd:r=i.length-2,o=t+i[r]-i[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case gd:a=e,c=2*n-t;break;case bd:a=1,c=n+i[1]-i[0];break;default:a=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,g=(n-t)/(i-t),x=g*g,m=x*g,f=-d*m+2*d*x-d*g,y=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*g+1,v=(-1-p)*m+(1.5+p)*x+.5*g,b=p*m-p*x;for(let I=0;I!==o;++I)r[I]=f*a[h+I]+y*a[l+I]+v*a[c+I]+b*a[u+I];return r}},Yh=class extends nr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(n-t)/(i-t),u=1-h;for(let d=0;d!==o;++d)r[d]=a[l+d]*u+a[c+d]*h;return r}},Kh=class extends nr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},ss=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=tc(t,this.TimeBufferType),this.values=tc(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:tc(e.times,Array),values:tc(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Kh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Yh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new jh(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case ma:t=this.InterpolantFactoryMethodDiscrete;break;case ga:t=this.InterpolantFactoryMethodLinear;break;case rl:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ma;case this.InterpolantFactoryMethodLinear:return ga;case this.InterpolantFactoryMethodSmooth:return rl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(i!==void 0&&tv(i))for(let o=0,c=i.length;o!==c;++o){let l=i[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===rl,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(i)c=!0;else{let u=o*n,d=u-n,p=u+n;for(let g=0;g!==n;++g){let x=t[u+g];if(x!==t[d+g]||x!==t[p+g]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let u=o*n,d=a*n;for(let p=0;p!==n;++p)t[d+p]=t[u+p]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};ss.prototype.TimeBufferType=Float32Array;ss.prototype.ValueBufferType=Float32Array;ss.prototype.DefaultInterpolation=ga;var ir=class extends ss{constructor(e,t,n){super(e,t,n)}};ir.prototype.ValueTypeName="bool";ir.prototype.ValueBufferType=Array;ir.prototype.DefaultInterpolation=ma;ir.prototype.InterpolantFactoryMethodLinear=void 0;ir.prototype.InterpolantFactoryMethodSmooth=void 0;var Pc=class extends ss{};Pc.prototype.ValueTypeName="color";var Us=class extends ss{};Us.prototype.ValueTypeName="number";var Zh=class extends nr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(i-t),l=e*o;for(let h=l+o;l!==h;l+=4)Oi.slerpFlat(r,0,a,l-o,a,l,c);return r}},Ns=class extends ss{InterpolantFactoryMethodLinear(e){return new Zh(this.times,this.values,this.getValueSize(),e)}};Ns.prototype.ValueTypeName="quaternion";Ns.prototype.InterpolantFactoryMethodSmooth=void 0;var sr=class extends ss{constructor(e,t,n){super(e,t,n)}};sr.prototype.ValueTypeName="string";sr.prototype.ValueBufferType=Array;sr.prototype.DefaultInterpolation=ma;sr.prototype.InterpolantFactoryMethodLinear=void 0;sr.prototype.InterpolantFactoryMethodSmooth=void 0;var Fs=class extends ss{};Fs.prototype.ValueTypeName="vector";var Ic=class{constructor(e="",t=-1,n=[],i=em){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=ts(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(sv(n[a]).scale(i));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,a=n.length;r!==a;++r)t.push(ss.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let r=t.length,a=[];for(let o=0;o<r;o++){let c=[],l=[];c.push((o+r-1)%r,o,(o+1)%r),l.push(0,1,0);let h=nv(c);c=Pf(c,1,h),l=Pf(l,1,h),!i&&c[0]===0&&(c.push(r),l.push(l[0])),a.push(new Us(".morphTargetInfluences["+t[o].name+"]",c,l).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,c=e.length;o<c;o++){let l=e[o],h=l.name.match(r);if(h&&h.length>1){let u=h[1],d=i[u];d||(i[u]=d=[]),d.push(l)}}let a=[];for(let o in i)a.push(this.CreateFromMorphTargetSequence(o,i[o],t,n));return a}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,d,p,g,x){if(p.length!==0){let m=[],f=[];ap(p,m,f,g),m.length!==0&&x.push(new u(d,m,f))}},i=[],r=e.name||"default",a=e.fps||30,o=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let u=0;u<l.length;u++){let d=l[u].keys;if(!(!d||d.length===0))if(d[0].morphTargets){let p={},g;for(g=0;g<d.length;g++)if(d[g].morphTargets)for(let x=0;x<d[g].morphTargets.length;x++)p[d[g].morphTargets[x]]=-1;for(let x in p){let m=[],f=[];for(let y=0;y!==d[g].morphTargets.length;++y){let v=d[g];m.push(v.time),f.push(v.morphTarget===x?1:0)}i.push(new Us(".morphTargetInfluence["+x+"]",m,f))}c=p.length*a}else{let p=".bones["+t[u].name+"]";n(Fs,p+".position",d,"pos",i),n(Ns,p+".quaternion",d,"rot",i),n(Fs,p+".scale",d,"scl",i)}}return i.length===0?null:new this(r,c,i,o)}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function iv(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Us;case"vector":case"vector2":case"vector3":case"vector4":return Fs;case"color":return Pc;case"quaternion":return Ns;case"bool":case"boolean":return ir;case"string":return sr}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function sv(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=iv(s.type);if(s.times===void 0){let t=[],n=[];ap(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}var Js={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}},Jh=class{constructor(e,t,n){let i=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){o++,r===!1&&i.onStart!==void 0&&i.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let p=l[u],g=l[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null}}},rv=new Jh,Os=class{constructor(e){this.manager=e!==void 0?e:rv,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Os.DEFAULT_MATERIAL_NAME="__DEFAULT";var ws={},Qh=class extends Error{constructor(e,t){super(e),this.response=t}},go=class extends Os{constructor(e){super(e)}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Js.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(ws[e]!==void 0){ws[e].push({onLoad:t,onProgress:n,onError:i});return}ws[e]=[],ws[e].push({onLoad:t,onProgress:n,onError:i});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),o=this.mimeType,c=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=ws[e],u=l.body.getReader(),d=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),p=d?parseInt(d):0,g=p!==0,x=0,m=new ReadableStream({start(f){y();function y(){u.read().then(({done:v,value:b})=>{if(v)f.close();else{x+=b.byteLength;let I=new ProgressEvent("progress",{lengthComputable:g,loaded:x,total:p});for(let C=0,U=h.length;C<U;C++){let F=h[C];F.onProgress&&F.onProgress(I)}f.enqueue(b),y()}},v=>{f.error(v)})}}});return new Response(m)}else throw new Qh(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return l.json();default:if(o===void 0)return l.text();{let u=/charset="?([^;"\s]*)"?/i.exec(o),d=u&&u[1]?u[1].toLowerCase():void 0,p=new TextDecoder(d);return l.arrayBuffer().then(g=>p.decode(g))}}}).then(l=>{Js.add(e,l);let h=ws[e];delete ws[e];for(let u=0,d=h.length;u<d;u++){let p=h[u];p.onLoad&&p.onLoad(l)}}).catch(l=>{let h=ws[e];if(h===void 0)throw this.manager.itemError(e),l;delete ws[e];for(let u=0,d=h.length;u<d;u++){let p=h[u];p.onError&&p.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var $h=class extends Os{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Js.get(e);if(a!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a;let o=eo("img");function c(){h(),Js.add(e,this),t&&t(this),r.manager.itemEnd(e)}function l(u){h(),i&&i(u),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r.manager.itemStart(e),o.src=e,o}};var Rr=class extends Os{constructor(e){super(e)}load(e,t,n,i){let r=new pi,a=new $h(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}},Aa=class extends Wn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ot(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Dc=class extends Aa{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Wn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ot(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},kl=new Yt,If=new A,Df=new A,bo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Re(512,512),this.map=null,this.mapPass=null,this.matrix=new Yt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new no,this._frameExtents=new Re(1,1),this._viewportCount=1,this._viewports=[new Ln(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;If.setFromMatrixPosition(e.matrixWorld),t.position.copy(If),Df.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Df),t.updateMatrixWorld(),kl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(kl),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(kl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},eu=class extends bo{constructor(){super(new ri(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=ba*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},rr=class extends Aa{constructor(e,t,n=0,i=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Wn.DEFAULT_UP),this.updateMatrix(),this.target=new Wn,this.distance=n,this.angle=i,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new eu}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Lf=new Yt,Va=new A,Bl=new A,tu=class extends bo{constructor(){super(new ri(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Re(4,2),this._viewportCount=6,this._viewports=[new Ln(2,1,1,1),new Ln(0,1,1,1),new Ln(3,1,1,1),new Ln(1,1,1,1),new Ln(3,0,1,1),new Ln(1,0,1,1)],this._cubeDirections=[new A(1,0,0),new A(-1,0,0),new A(0,0,1),new A(0,0,-1),new A(0,1,0),new A(0,-1,0)],this._cubeUps=[new A(0,1,0),new A(0,1,0),new A(0,1,0),new A(0,1,0),new A(0,0,1),new A(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Va.setFromMatrixPosition(e.matrixWorld),n.position.copy(Va),Bl.copy(n.position),Bl.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Bl),n.updateMatrixWorld(),i.makeTranslation(-Va.x,-Va.y,-Va.z),Lf.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Lf)}},ji=class extends Aa{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new tu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},nu=class extends bo{constructor(){super(new _a(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ra=class extends Aa{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Wn.DEFAULT_UP),this.updateMatrix(),this.target=new Wn,this.shadow=new nu}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var ar=class{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,i=e.length;n<i;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Lc=class extends Os{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Js.get(e);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(l=>{t&&t(l),r.manager.itemEnd(e)}).catch(l=>{i&&i(l)});return}return setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a}let o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader;let c=fetch(e,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return Js.add(e,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){i&&i(l),Js.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});Js.add(e,c),r.manager.itemStart(e)}};var xu="\\[\\]\\.:\\/",av=new RegExp("["+xu+"]","g"),_u="[^"+xu+"]",ov="[^"+xu.replace("\\.","")+"]",cv=/((?:WC+[\/:])*)/.source.replace("WC",_u),lv=/(WCOD+)?/.source.replace("WCOD",ov),hv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",_u),uv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",_u),dv=new RegExp("^"+cv+lv+hv+uv+"$"),fv=["material","materials","bones","map"],iu=class{constructor(e,t,n){let i=n||Gn.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Gn=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(av,"")}static parseTrackName(e){let t=dv.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);fv.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[i];if(a===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Gn.Composite=iu;Gn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Gn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Gn.prototype.GetterByBindingType=[Gn.prototype._getValue_direct,Gn.prototype._getValue_array,Gn.prototype._getValue_arrayElement,Gn.prototype._getValue_toArray];Gn.prototype.SetterByBindingTypeAndVersioning=[[Gn.prototype._setValue_direct,Gn.prototype._setValue_direct_setNeedsUpdate,Gn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Gn.prototype._setValue_array,Gn.prototype._setValue_array_setNeedsUpdate,Gn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Gn.prototype._setValue_arrayElement,Gn.prototype._setValue_arrayElement_setNeedsUpdate,Gn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Gn.prototype._setValue_fromArray,Gn.prototype._setValue_fromArray_setNeedsUpdate,Gn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var kv=new Float32Array(1);var xo=class{constructor(e=1,t=0,n=0){return this.radius=e,this.phi=t,this.theta=n,this}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos($n(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Uc=class extends Ds{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var op={type:"change"},yu={type:"start"},lp={type:"end"},Vc=new er,cp=new ii,mv=Math.cos(70*Bc.DEG2RAD),li=new A,ki=2*Math.PI,Hn={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},vu=1e-6,Gc=class extends Uc{constructor(e,t=null){super(e,t),this.state=Hn.NONE,this.enabled=!0,this.target=new A,this.cursor=new A,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Cr.ROTATE,MIDDLE:Cr.DOLLY,RIGHT:Cr.PAN},this.touches={ONE:Pr.ROTATE,TWO:Pr.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new A,this._lastQuaternion=new Oi,this._lastTargetPosition=new A,this._quat=new Oi().setFromUnitVectors(e.up,new A(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new xo,this._sphericalDelta=new xo,this._scale=1,this._panOffset=new A,this._rotateStart=new Re,this._rotateEnd=new Re,this._rotateDelta=new Re,this._panStart=new Re,this._panEnd=new Re,this._panDelta=new Re,this._dollyStart=new Re,this._dollyEnd=new Re,this._dollyDelta=new Re,this._dollyDirection=new A,this._mouse=new Re,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=bv.bind(this),this._onPointerDown=gv.bind(this),this._onPointerUp=xv.bind(this),this._onContextMenu=wv.bind(this),this._onMouseWheel=yv.bind(this),this._onKeyDown=Mv.bind(this),this._onTouchStart=Sv.bind(this),this._onTouchMove=Ev.bind(this),this._onMouseDown=_v.bind(this),this._onMouseMove=vv.bind(this),this._interceptControlDown=Tv.bind(this),this._interceptControlUp=Av.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(op),this.update(),this.state=Hn.NONE}update(e=null){let t=this.object.position;li.copy(t).sub(this.target),li.applyQuaternion(this._quat),this._spherical.setFromVector3(li),this.autoRotate&&this.state===Hn.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,i=this.maxAzimuthAngle;isFinite(n)&&isFinite(i)&&(n<-Math.PI?n+=ki:n>Math.PI&&(n-=ki),i<-Math.PI?i+=ki:i>Math.PI&&(i-=ki),n<=i?this._spherical.theta=Math.max(n,Math.min(i,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+i)/2?Math.max(n,this._spherical.theta):Math.min(i,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(li.setFromSpherical(this._spherical),li.applyQuaternion(this._quatInverse),t.copy(this.target).add(li),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=li.length();a=this._clampDistance(o*this._scale);let c=o-a;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),r=!!c}else if(this.object.isOrthographicCamera){let o=new A(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=c!==this.object.zoom;let l=new A(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(o),this.object.updateMatrixWorld(),a=li.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(Vc.origin.copy(this.object.position),Vc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Vc.direction))<mv?this.object.lookAt(this.target):(cp.setFromNormalAndCoplanarPoint(this.object.up,this.target),Vc.intersectPlane(cp,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>vu||8*(1-this._lastQuaternion.dot(this.object.quaternion))>vu||this._lastTargetPosition.distanceToSquared(this.target)>vu?(this.dispatchEvent(op),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?ki/60*this.autoRotateSpeed*e:ki/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){li.setFromMatrixColumn(t,0),li.multiplyScalar(-e),this._panOffset.add(li)}_panUp(e,t){this.screenSpacePanning===!0?li.setFromMatrixColumn(t,1):(li.setFromMatrixColumn(t,0),li.crossVectors(this.object.up,li)),li.multiplyScalar(e),this._panOffset.add(li)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let i=this.object.position;li.copy(i).sub(this.target);let r=li.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/n.clientHeight,this.object.matrix),this._panUp(2*t*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),i=e-n.left,r=t-n.top,a=n.width,o=n.height;this._mouse.x=i/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(ki*this._rotateDelta.x/t.clientHeight),this._rotateUp(ki*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(ki*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(-ki*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(ki*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(-ki*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),i=.5*(e.pageY+t.y);this._rotateStart.set(n,i)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),i=.5*(e.pageY+t.y);this._panStart.set(n,i)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,i=e.pageY-t.y,r=Math.sqrt(n*n+i*i);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),i=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateEnd.set(i,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(ki*this._rotateDelta.x/t.clientHeight),this._rotateUp(ki*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),i=.5*(e.pageY+t.y);this._panEnd.set(n,i)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,i=e.pageY-t.y,r=Math.sqrt(n*n+i*i);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new Re,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function gv(s){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(s.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(s)&&(this._addPointer(s),s.pointerType==="touch"?this._onTouchStart(s):this._onMouseDown(s)))}function bv(s){this.enabled!==!1&&(s.pointerType==="touch"?this._onTouchMove(s):this._onMouseMove(s))}function xv(s){switch(this._removePointer(s),this._pointers.length){case 0:this.domElement.releasePointerCapture(s.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(lp),this.state=Hn.NONE;break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function _v(s){let e;switch(s.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Cr.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(s),this.state=Hn.DOLLY;break;case Cr.ROTATE:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=Hn.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=Hn.ROTATE}break;case Cr.PAN:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=Hn.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=Hn.PAN}break;default:this.state=Hn.NONE}this.state!==Hn.NONE&&this.dispatchEvent(yu)}function vv(s){switch(this.state){case Hn.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(s);break;case Hn.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(s);break;case Hn.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(s);break}}function yv(s){this.enabled===!1||this.enableZoom===!1||this.state!==Hn.NONE||(s.preventDefault(),this.dispatchEvent(yu),this._handleMouseWheel(this._customWheelEvent(s)),this.dispatchEvent(lp))}function Mv(s){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(s)}function Sv(s){switch(this._trackPointer(s),this._pointers.length){case 1:switch(this.touches.ONE){case Pr.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(s),this.state=Hn.TOUCH_ROTATE;break;case Pr.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(s),this.state=Hn.TOUCH_PAN;break;default:this.state=Hn.NONE}break;case 2:switch(this.touches.TWO){case Pr.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(s),this.state=Hn.TOUCH_DOLLY_PAN;break;case Pr.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(s),this.state=Hn.TOUCH_DOLLY_ROTATE;break;default:this.state=Hn.NONE}break;default:this.state=Hn.NONE}this.state!==Hn.NONE&&this.dispatchEvent(yu)}function Ev(s){switch(this._trackPointer(s),this.state){case Hn.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(s),this.update();break;case Hn.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(s),this.update();break;case Hn.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(s),this.update();break;case Hn.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(s),this.update();break;default:this.state=Hn.NONE}}function wv(s){this.enabled!==!1&&s.preventDefault()}function Tv(s){s.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Av(s){s.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Mu(s,e){if(e===Xf)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===_o||e===Oc){let t=s.getIndex();if(t===null){let a=[],o=s.getAttribute("position");if(o!==void 0){for(let c=0;c<o.count;c++)a.push(c);s.setIndex(a),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let n=t.count-2,i=[];if(e===_o)for(let a=1;a<=n;a++)i.push(t.getX(0)),i.push(t.getX(a)),i.push(t.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(i.push(t.getX(a)),i.push(t.getX(a+1)),i.push(t.getX(a+2))):(i.push(t.getX(a+2)),i.push(t.getX(a+1)),i.push(t.getX(a)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}var Wc=class extends Os{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Cu(t)}),this.register(function(t){return new Pu(t)}),this.register(function(t){return new Bu(t)}),this.register(function(t){return new zu(t)}),this.register(function(t){return new Hu(t)}),this.register(function(t){return new Du(t)}),this.register(function(t){return new Lu(t)}),this.register(function(t){return new Uu(t)}),this.register(function(t){return new Nu(t)}),this.register(function(t){return new Ru(t)}),this.register(function(t){return new Fu(t)}),this.register(function(t){return new Iu(t)}),this.register(function(t){return new ku(t)}),this.register(function(t){return new Ou(t)}),this.register(function(t){return new Tu(t)}),this.register(function(t){return new Vu(t)}),this.register(function(t){return new Gu(t)})}load(e,t,n,i){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let l=ar.extractUrlBase(e);a=ar.resolveURL(l,this.path)}else a=ar.extractUrlBase(e);this.manager.itemStart(e);let o=function(l){i?i(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new go(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,a,function(h){t(h),r.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r,a={},o={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===pp){try{a[Sn.KHR_BINARY_GLTF]=new Wu(e)}catch(u){i&&i(u);return}r=JSON.parse(a[Sn.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new Ju(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,a[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],d=r.extensionsRequired||[];switch(u){case Sn.KHR_MATERIALS_UNLIT:a[u]=new Au;break;case Sn.KHR_DRACO_MESH_COMPRESSION:a[u]=new Xu(r,this.dracoLoader);break;case Sn.KHR_TEXTURE_TRANSFORM:a[u]=new qu;break;case Sn.KHR_MESH_QUANTIZATION:a[u]=new ju;break;default:d.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(a),l.setPlugins(o),l.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}};function Rv(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}var Sn={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Tu=class{constructor(e){this.parser=e,this.name=Sn.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,h=new Ot(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],Ri);let u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Ra(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new ji(h),l.distance=u;break;case"spot":l=new rr(h),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),l.decay=2,ks(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),i=Promise.resolve(l),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(c){return n._getNodeRef(t.cache,o,c)})}},Au=class{constructor(){this.name=Sn.KHR_MATERIALS_UNLIT}getMaterialType(){return Ti}extendParams(e,t,n){let i=[];e.color=new Ot(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],Ri),e.opacity=a[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,Zn))}return Promise.all(i)}},Ru=class{constructor(e){this.parser=e,this.name=Sn.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},Cu=class{constructor(e){this.parser=e,this.name=Sn.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:gi}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];if(a.clearcoatFactor!==void 0&&(t.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){let o=a.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Re(o,o)}return Promise.all(r)}},Pu=class{constructor(e){this.parser=e,this.name=Sn.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:gi}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},Iu=class{constructor(e){this.parser=e,this.name=Sn.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:gi}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];return a.iridescenceFactor!==void 0&&(t.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(t.iridescenceIOR=a.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(r)}},Du=class{constructor(e){this.parser=e,this.name=Sn.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:gi}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new Ot(0,0,0),t.sheenRoughness=0,t.sheen=1;let a=i.extensions[this.name];if(a.sheenColorFactor!==void 0){let o=a.sheenColorFactor;t.sheenColor.setRGB(o[0],o[1],o[2],Ri)}return a.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",a.sheenColorTexture,Zn)),a.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(r)}},Lu=class{constructor(e){this.parser=e,this.name=Sn.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:gi}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];return a.transmissionFactor!==void 0&&(t.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",a.transmissionTexture)),Promise.all(r)}},Uu=class{constructor(e){this.parser=e,this.name=Sn.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:gi}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];t.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",a.thicknessTexture)),t.attenuationDistance=a.attenuationDistance||1/0;let o=a.attenuationColor||[1,1,1];return t.attenuationColor=new Ot().setRGB(o[0],o[1],o[2],Ri),Promise.all(r)}},Nu=class{constructor(e){this.parser=e,this.name=Sn.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:gi}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},Fu=class{constructor(e){this.parser=e,this.name=Sn.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:gi}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];t.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",a.specularTexture));let o=a.specularColorFactor||[1,1,1];return t.specularColor=new Ot().setRGB(o[0],o[1],o[2],Ri),a.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",a.specularColorTexture,Zn)),Promise.all(r)}},Ou=class{constructor(e){this.parser=e,this.name=Sn.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:gi}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];return t.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",a.bumpTexture)),Promise.all(r)}},ku=class{constructor(e){this.parser=e,this.name=Sn.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:gi}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];return a.anisotropyStrength!==void 0&&(t.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(t.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",a.anisotropyTexture)),Promise.all(r)}},Bu=class{constructor(e){this.parser=e,this.name=Sn.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let r=i.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},zu=class{constructor(e){this.parser=e,this.name=Sn.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=i.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,a.source,c);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Hu=class{constructor(e){this.parser=e,this.name=Sn.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=i.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,a.source,c);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Vu=class{constructor(e){this.name=Sn.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let c=i.byteOffset||0,l=i.byteLength||0,h=i.count,u=i.byteStride,d=new Uint8Array(o,c,l);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,u,d,i.mode,i.filter).then(function(p){return p.buffer}):a.ready.then(function(){let p=new ArrayBuffer(h*u);return a.decodeGltfBuffer(new Uint8Array(p),h,u,d,i.mode,i.filter),p})})}else return null}},Gu=class{constructor(e){this.name=Sn.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let l of i.primitives)if(l.mode!==rs.TRIANGLES&&l.mode!==rs.TRIANGLE_STRIP&&l.mode!==rs.TRIANGLE_FAN&&l.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],c={};for(let l in a)o.push(this.parser.getDependency("accessor",a[l]).then(h=>(c[l]=h,c[l])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(l=>{let h=l.pop(),u=h.isGroup?h.children:[h],d=l[0].count,p=[];for(let g of u){let x=new Yt,m=new A,f=new Oi,y=new A(1,1,1),v=new Sr(g.geometry,g.material,d);for(let b=0;b<d;b++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,b),c.ROTATION&&f.fromBufferAttribute(c.ROTATION,b),c.SCALE&&y.fromBufferAttribute(c.SCALE,b),v.setMatrixAt(b,x.compose(m,f,y));for(let b in c)if(b==="_COLOR_0"){let I=c[b];v.instanceColor=new Mr(I.array,I.itemSize,I.normalized)}else b!=="TRANSLATION"&&b!=="ROTATION"&&b!=="SCALE"&&g.geometry.setAttribute(b,c[b]);Wn.prototype.copy.call(v,g),this.parser.assignFinalMaterial(v),p.push(v)}return h.isGroup?(h.clear(),h.add(...p),h):p[0]}))}},pp="glTF",vo=12,hp={JSON:1313821514,BIN:5130562},Wu=class{constructor(e){this.name=Sn.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,vo),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==pp)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-vo,r=new DataView(e,vo),a=0;for(;a<i;){let o=r.getUint32(a,!0);a+=4;let c=r.getUint32(a,!0);if(a+=4,c===hp.JSON){let l=new Uint8Array(e,vo+a,o);this.content=n.decode(l)}else if(c===hp.BIN){let l=vo+a;this.body=e.slice(l,l+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Xu=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Sn.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},c={},l={};for(let h in a){let u=Ku[h]||h.toLowerCase();o[u]=a[h]}for(let h in e.attributes){let u=Ku[h]||h.toLowerCase();if(a[h]!==void 0){let d=n.accessors[e.attributes[h]],p=Ia[d.componentType];l[u]=p.name,c[u]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,d){i.decodeDracoFile(h,function(p){for(let g in p.attributes){let x=p.attributes[g],m=c[g];m!==void 0&&(x.normalized=m)}u(p)},o,l,Ri,d)})})}},qu=class{constructor(){this.name=Sn.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},ju=class{constructor(){this.name=Sn.KHR_MESH_QUANTIZATION}},Xc=class extends nr{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let a=0;a!==i;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=o*2,l=o*3,h=i-t,u=(n-t)/h,d=u*u,p=d*u,g=e*l,x=g-l,m=-2*p+3*d,f=p-d,y=1-m,v=f-d+u;for(let b=0;b!==o;b++){let I=a[x+b+o],C=a[x+b+c]*h,U=a[g+b+o],F=a[g+b]*h;r[b]=y*I+v*C+m*U+f*F}return r}},Cv=new Oi,Yu=class extends Xc{interpolate_(e,t,n,i){let r=super.interpolate_(e,t,n,i);return Cv.fromArray(r).normalize().toArray(r),r}},rs={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Ia={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},up={9728:wi,9729:Si,9984:ou,9985:qa,9986:ta,9987:es},dp={33071:Rs,33648:Qa,10497:ds},Su={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Ku={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},or={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Pv={CUBICSPLINE:void 0,LINEAR:ga,STEP:ma},Eu={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Iv(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new qn({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:ns})),s.DefaultMaterial}function Lr(s,e,t){for(let n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function ks(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Dv(s,e,t){let n=!1,i=!1,r=!1;for(let l=0,h=e.length;l<h;l++){let u=e[l];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);let a=[],o=[],c=[];for(let l=0,h=e.length;l<h;l++){let u=e[l];if(n){let d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):s.attributes.position;a.push(d)}if(i){let d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):s.attributes.normal;o.push(d)}if(r){let d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):s.attributes.color;c.push(d)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c)]).then(function(l){let h=l[0],u=l[1],d=l[2];return n&&(s.morphAttributes.position=h),i&&(s.morphAttributes.normal=u),r&&(s.morphAttributes.color=d),s.morphTargetsRelative=!0,s})}function Lv(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Uv(s){let e,t=s.extensions&&s.extensions[Sn.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+wu(t.attributes):e=s.indices+":"+wu(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+wu(s.targets[n]);return e}function wu(s){let e="",t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function Zu(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Nv(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var Fv=new Yt,Ju=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Rv,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,a=-1;if(typeof navigator<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let c=o.match(/Version\/(\d+)/);i=n&&c?parseInt(c[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&a<98?this.textureLoader=new Rr(this.options.manager):this.textureLoader=new Lc(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new go(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][i.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:i.asset,parser:n,userData:{}};return Lr(r,o,i),ks(o,i),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(o)})).then(function(){for(let c of o.scenes)c.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){let a=t[i].joints;for(let o=0,c=a.length;o<c;o++)e[a[o]].isBone=!0}for(let i=0,r=e.length;i<r;i++){let a=e[i];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),r=(a,o)=>{let c=this.associations.get(a);c!=null&&this.associations.set(o,c);for(let[l,h]of a.children.entries())r(h,o.children[l])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Sn.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(r,a){n.load(ar.resolveURL(t.uri,i.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let a=Su[i.type],o=Ia[i.componentType],c=i.normalized===!0,l=new o(i.count*a);return Promise.resolve(new Mn(l,a,c))}let r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],c=Su[i.type],l=Ia[i.componentType],h=l.BYTES_PER_ELEMENT,u=h*c,d=i.byteOffset||0,p=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,g=i.normalized===!0,x,m;if(p&&p!==u){let f=Math.floor(d/p),y="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+f+":"+i.count,v=t.cache.get(y);v||(x=new l(o,f*p,i.count*p/h),v=new io(x,p/h),t.cache.add(y,v)),m=new so(v,c,d%p/h,g)}else o===null?x=new l(i.count*c):x=new l(o,d,i.count*c),m=new Mn(x,c,g);if(i.sparse!==void 0){let f=Su.SCALAR,y=Ia[i.sparse.indices.componentType],v=i.sparse.indices.byteOffset||0,b=i.sparse.values.byteOffset||0,I=new y(a[1],v,i.sparse.count*f),C=new l(a[2],b,i.sparse.count*c);o!==null&&(m=new Mn(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let U=0,F=I.length;U<F;U++){let T=I[U];if(m.setX(T,C[U*c]),c>=2&&m.setY(T,C[U*c+1]),c>=3&&m.setZ(T,C[U*c+2]),c>=4&&m.setW(T,C[U*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let c=n.manager.getHandler(a.uri);c!==null&&(o=c)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){let i=this,r=this.json,a=r.textures[e],o=r.images[t],c=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let d=(r.samplers||{})[a.sampler]||{};return h.magFilter=up[d.magFilter]||Si,h.minFilter=up[d.minFilter]||es,h.wrapS=dp[d.wrapS]||ds,h.wrapT=dp[d.wrapT]||ds,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==wi&&h.minFilter!==Si,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let a=i.images[e],o=self.URL||self.webkitURL,c=a.uri||"",l=!1;if(a.bufferView!==void 0)c=n.getDependency("bufferView",a.bufferView).then(function(u){l=!0;let d=new Blob([u],{type:a.mimeType});return c=o.createObjectURL(d),c});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(c).then(function(u){return new Promise(function(d,p){let g=d;t.isImageBitmapLoader===!0&&(g=function(x){let m=new pi(x);m.needsUpdate=!0,d(m)}),t.load(ar.resolveURL(u,r.path),g,void 0,p)})}).then(function(u){return l===!0&&o.revokeObjectURL(c),ks(u,a),u.userData.mimeType=a.mimeType||Nv(a.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,i){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[Sn.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[Sn.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let c=r.associations.get(a);a=r.extensions[Sn.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,c)}}return i!==void 0&&(a.colorSpace=i),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new oo,qi.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(o,c)),n=c}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new ao,qi.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(o,c)),n=c}if(i||r||a){let o="ClonedMaterial:"+n.uuid+":";i&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let c=this.cache.get(o);c||(c=n.clone(),r&&(c.vertexColors=!0),a&&(c.flatShading=!0),i&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(o,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return qn}loadMaterial(e){let t=this,n=this.json,i=this.extensions,r=n.materials[e],a,o={},c=r.extensions||{},l=[];if(c[Sn.KHR_MATERIALS_UNLIT]){let u=i[Sn.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),l.push(u.extendParams(o,r,t))}else{let u=r.pbrMetallicRoughness||{};if(o.color=new Ot(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;o.color.setRGB(d[0],d[1],d[2],Ri),o.opacity=d[3]}u.baseColorTexture!==void 0&&l.push(t.assignTexture(o,"map",u.baseColorTexture,Zn)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),l.push(t.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=ei);let h=r.alphaMode||Eu.OPAQUE;if(h===Eu.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===Eu.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==Ti&&(l.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new Re(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;o.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&a!==Ti&&(l.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==Ti){let u=r.emissiveFactor;o.emissive=new Ot().setRGB(u[0],u[1],u[2],Ri)}return r.emissiveTexture!==void 0&&a!==Ti&&l.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,Zn)),Promise.all(l).then(function(){let u=new a(o);return r.name&&(u.name=r.name),ks(u,r),t.associations.set(u,{materials:e}),r.extensions&&Lr(i,u,r),u})}createUniqueName(e){let t=Gn.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function r(o){return n[Sn.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(c){return fp(c,o,t)})}let a=[];for(let o=0,c=e.length;o<c;o++){let l=e[o],h=Uv(l),u=i[h];if(u)a.push(u.promise);else{let d;l.extensions&&l.extensions[Sn.KHR_DRACO_MESH_COMPRESSION]?d=r(l):d=fp(new vn,l,t),i[h]={primitive:l,promise:d},a.push(d)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,i=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let c=0,l=a.length;c<l;c++){let h=a[c].material===void 0?Iv(this.cache):this.getDependency("material",a[c].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(function(c){let l=c.slice(0,c.length-1),h=c[c.length-1],u=[];for(let p=0,g=h.length;p<g;p++){let x=h[p],m=a[p],f,y=l[p];if(m.mode===rs.TRIANGLES||m.mode===rs.TRIANGLE_STRIP||m.mode===rs.TRIANGLE_FAN||m.mode===void 0)f=r.isSkinnedMesh===!0?new bc(x,y):new Ht(x,y),f.isSkinnedMesh===!0&&f.normalizeSkinWeights(),m.mode===rs.TRIANGLE_STRIP?f.geometry=Mu(f.geometry,Oc):m.mode===rs.TRIANGLE_FAN&&(f.geometry=Mu(f.geometry,_o));else if(m.mode===rs.LINES)f=new yc(x,y);else if(m.mode===rs.LINE_STRIP)f=new Ma(x,y);else if(m.mode===rs.LINE_LOOP)f=new Mc(x,y);else if(m.mode===rs.POINTS)f=new Er(x,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(f.geometry.morphAttributes).length>0&&Lv(f,r),f.name=t.createUniqueName(r.name||"mesh_"+e),ks(f,r),m.extensions&&Lr(i,f,m),t.assignFinalMaterial(f),u.push(f)}for(let p=0,g=u.length;p<g;p++)t.associations.set(u[p],{meshes:e,primitives:p});if(u.length===1)return r.extensions&&Lr(i,u[0],r),u[0];let d=new fi;r.extensions&&Lr(i,d,r),t.associations.set(d,{meshes:e});for(let p=0,g=u.length;p<g;p++)d.add(u[p]);return d})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new ri(Bc.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new _a(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),ks(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let r=i.pop(),a=i,o=[],c=[];for(let l=0,h=a.length;l<h;l++){let u=a[l];if(u){o.push(u);let d=new Yt;r!==null&&d.fromArray(r.array,l*16),c.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new xc(o,c)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,a=[],o=[],c=[],l=[],h=[];for(let u=0,d=i.channels.length;u<d;u++){let p=i.channels[u],g=i.samplers[p.sampler],x=p.target,m=x.node,f=i.parameters!==void 0?i.parameters[g.input]:g.input,y=i.parameters!==void 0?i.parameters[g.output]:g.output;x.node!==void 0&&(a.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",f)),c.push(this.getDependency("accessor",y)),l.push(g),h.push(x))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(u){let d=u[0],p=u[1],g=u[2],x=u[3],m=u[4],f=[];for(let y=0,v=d.length;y<v;y++){let b=d[y],I=p[y],C=g[y],U=x[y],F=m[y];if(b===void 0)continue;b.updateMatrix&&b.updateMatrix();let T=n._createAnimationTracks(b,I,C,U,F);if(T)for(let S=0;S<T.length;S++)f.push(T[S])}return new Ic(r,void 0,f)})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let c=0,l=i.weights.length;c<l;c++)o.morphTargetInfluences[c]=i.weights[c]}),a})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=i.children||[];for(let l=0,h=o.length;l<h;l++)a.push(n.getDependency("node",o[l]));let c=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(a),c]).then(function(l){let h=l[0],u=l[1],d=l[2];d!==null&&h.traverse(function(p){p.isSkinnedMesh&&p.bind(d,Fv)});for(let p=0,g=u.length;p<g;p++)h.add(u[p]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?i.createUniqueName(r.name):"",o=[],c=i._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&o.push(c),r.camera!==void 0&&o.push(i.getDependency("camera",r.camera).then(function(l){return i._getNodeRef(i.cameraCache,r.camera,l)})),i._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){o.push(l)}),this.nodeCache[e]=Promise.all(o).then(function(l){let h;if(r.isBone===!0?h=new ro:l.length>1?h=new fi:l.length===1?h=l[0]:h=new Wn,h!==l[0])for(let u=0,d=l.length;u<d;u++)h.add(l[u]);if(r.name&&(h.userData.name=r.name,h.name=a),ks(h,r),r.extensions&&Lr(n,h,r),r.matrix!==void 0){let u=new Yt;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);return i.associations.has(h)||i.associations.set(h,{}),i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,r=new fi;n.name&&(r.name=i.createUniqueName(n.name)),ks(r,n),n.extensions&&Lr(t,r,n);let a=n.nodes||[],o=[];for(let c=0,l=a.length;c<l;c++)o.push(i.getDependency("node",a[c]));return Promise.all(o).then(function(c){for(let h=0,u=c.length;h<u;h++)r.add(c[h]);let l=h=>{let u=new Map;for(let[d,p]of i.associations)(d instanceof qi||d instanceof pi)&&u.set(d,p);return h.traverse(d=>{let p=i.associations.get(d);p!=null&&u.set(d,p)}),u};return i.associations=l(r),r})}_createAnimationTracks(e,t,n,i,r){let a=[],o=e.name?e.name:e.uuid,c=[];or[r.path]===or.weights?e.traverse(function(d){d.morphTargetInfluences&&c.push(d.name?d.name:d.uuid)}):c.push(o);let l;switch(or[r.path]){case or.weights:l=Us;break;case or.rotation:l=Ns;break;case or.position:case or.scale:l=Fs;break;default:n.itemSize===1?l=Us:l=Fs;break}let h=i.interpolation!==void 0?Pv[i.interpolation]:ga,u=this._getArrayFromAccessor(n);for(let d=0,p=c.length;d<p;d++){let g=new l(c[d]+"."+or[r.path],t.array,u,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),a.push(g)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Zu(t.constructor),i=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof Ns?Yu:Xc;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function Ov(s,e,t){let n=e.attributes,i=new Nn;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],c=o.min,l=o.max;if(c!==void 0&&l!==void 0){if(i.set(new A(c[0],c[1],c[2]),new A(l[0],l[1],l[2])),o.normalized){let h=Zu(Ia[o.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new A,c=new A;for(let l=0,h=r.length;l<h;l++){let u=r[l];if(u.POSITION!==void 0){let d=t.json.accessors[u.POSITION],p=d.min,g=d.max;if(p!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(p[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(p[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(p[2]),Math.abs(g[2]))),d.normalized){let x=Zu(Ia[d.componentType]);c.multiplyScalar(x)}o.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(o)}s.boundingBox=i;let a=new Xi;i.getCenter(a.center),a.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=a}function fp(s,e,t){let n=e.attributes,i=[];function r(a,o){return t.getDependency("accessor",a).then(function(c){s.setAttribute(o,c)})}for(let a in n){let o=Ku[a]||a.toLowerCase();o in s.attributes||i.push(r(n[a],o))}if(e.indices!==void 0&&!s.index){let a=t.getDependency("accessor",e.indices).then(function(o){s.setIndex(o)});i.push(a)}return En.workingColorSpace!==Ri&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${En.workingColorSpace}" not supported.`),ks(s,e),Ov(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?Dv(s,e.targets,t):s})}var mp=(function(){"use strict";var s="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuikqbeeedddillviebeoweuec:q;iekr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbol79IV9Rbrq:P8Yqdbk;3sezu8Jjjjjbcj;eb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Radz1jjjbhwcj;abad9UhoaicefhldnadTmbaoc;WFbGgocjdaocjd6EhDcbhqinaqae9pmeaDaeaq9RaqaDfae6Egkcsfgocl4cifcd4hxdndndndnaoc9WGgmTmbcbhPcehsawcjdfhzalhHinaraH9Rax6midnaraHaxfgl9RcK6mbczhoinawcj;cbfaogifgoc9WfhOdndndndndnaHaic9WfgAco4fRbbaAci4coG4ciGPlbedibkaO9cb83ibaOcwf9cb83ibxikaOalRblalRbbgAco4gCaCciSgCE86bbaocGfalclfaCfgORbbaAcl4ciGgCaCciSgCE86bbaocVfaOaCfgORbbaAcd4ciGgCaCciSgCE86bbaoc7faOaCfgORbbaAciGgAaAciSgAE86bbaoctfaOaAfgARbbalRbegOco4gCaCciSgCE86bbaoc91faAaCfgARbbaOcl4ciGgCaCciSgCE86bbaoc4faAaCfgARbbaOcd4ciGgCaCciSgCE86bbaoc93faAaCfgARbbaOciGgOaOciSgOE86bbaoc94faAaOfgARbbalRbdgOco4gCaCciSgCE86bbaoc95faAaCfgARbbaOcl4ciGgCaCciSgCE86bbaoc96faAaCfgARbbaOcd4ciGgCaCciSgCE86bbaoc97faAaCfgARbbaOciGgOaOciSgOE86bbaoc98faAaOfgORbbalRbiglco4gAaAciSgAE86bbaoc99faOaAfgORbbalcl4ciGgAaAciSgAE86bbaoc9:faOaAfgORbbalcd4ciGgAaAciSgAE86bbaocufaOaAfgoRbbalciGglalciSglE86bbaoalfhlxdkaOalRbwalRbbgAcl4gCaCcsSgCE86bbaocGfalcwfaCfgORbbaAcsGgAaAcsSgAE86bbaocVfaOaAfgORbbalRbegAcl4gCaCcsSgCE86bbaoc7faOaCfgORbbaAcsGgAaAcsSgAE86bbaoctfaOaAfgORbbalRbdgAcl4gCaCcsSgCE86bbaoc91faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc4faOaAfgORbbalRbigAcl4gCaCcsSgCE86bbaoc93faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc94faOaAfgORbbalRblgAcl4gCaCcsSgCE86bbaoc95faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc96faOaAfgORbbalRbvgAcl4gCaCcsSgCE86bbaoc97faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc98faOaAfgORbbalRbogAcl4gCaCcsSgCE86bbaoc99faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc9:faOaAfgORbbalRbrglcl4gAaAcsSgAE86bbaocufaOaAfgoRbbalcsGglalcsSglE86bbaoalfhlxekaOal8Pbb83bbaOcwfalcwf8Pbb83bbalczfhlkdnaiam9pmbaiczfhoaral9RcL0mekkaiam6mialTmidnakTmbawaPfRbbhOcbhoazhiinaiawcj;cbfaofRbbgAce4cbaAceG9R7aOfgO86bbaiadfhiaocefgoak9hmbkkazcefhzaPcefgPad6hsalhHaPad9hmexvkkcbhlasceGmdxikalaxad2fhCdnakTmbcbhHcehsawcjdfhminaral9Rax6mialTmdalaxfhlawaHfRbbhOcbhoamhiinaiawcj;cbfaofRbbgAce4cbaAceG9R7aOfgO86bbaiadfhiaocefgoak9hmbkamcefhmaHcefgHad6hsaHad9hmbkaChlxikcbhocehsinaral9Rax6mdalTmealaxfhlaocefgoad6hsadao9hmbkaChlxdkcbhlasceGTmekc9:hoxikabaqad2fawcjdfakad2z1jjjb8Aawawcjdfakcufad2fadz1jjjb8Aakaqfhqalmbkc9:hoxekcbc99aral9Radcaadca0ESEhokavcj;ebf8Kjjjjbaok;yzeHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecjez:jjjjb8AavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhodnaeTmbcmcsaDceSEhkcbhxcbhmcbhDcbhicbhlindnaoaq9nmbc9:hoxikdndnawRbbgrc;Ve0mbavc;abfalarcl4cu7fcsGcitfgPydlhsaPydbhzdnarcsGgPak9pmbavaiarcu7fcsGcdtfydbaxaPEhraPThPdndnadcd9hmbabaDcetfgHaz87ebaHcdfas87ebaHclfar87ebxekabaDcdtfgHazBdbaHclfasBdbaHcwfarBdbkaxaPfhxavc;abfalcitfgHarBdbaHasBdlavaicdtfarBdbavc;abfalcefcsGglcitfgHazBdbaHarBdlaiaPfhialcefhlxdkdndnaPcsSmbamaPfaPc987fcefhmxekaocefhrao8SbbgPcFeGhHdndnaPcu9mmbarhoxekaocvfhoaHcFbGhHcrhPdninar8SbbgOcFbGaPtaHVhHaOcu9kmearcefhraPcrfgPc8J9hmbxdkkarcefhokaHce4cbaHceG9R7amfhmkdndnadcd9hmbabaDcetfgraz87ebarcdfas87ebarclfam87ebxekabaDcdtfgrazBdbarclfasBdbarcwfamBdbkavc;abfalcitfgramBdbarasBdlavaicdtfamBdbavc;abfalcefcsGglcitfgrazBdbaramBdlaicefhialcefhlxekdnarcpe0mbaxcefgOavaiaqarcsGfRbbgPcl49RcsGcdtfydbaPcz6gHEhravaiaP9RcsGcdtfydbaOaHfgsaPcsGgOEhPaOThOdndnadcd9hmbabaDcetfgzax87ebazcdfar87ebazclfaP87ebxekabaDcdtfgzaxBdbazclfarBdbazcwfaPBdbkavaicdtfaxBdbavc;abfalcitfgzarBdbazaxBdlavaicefgicsGcdtfarBdbavc;abfalcefcsGcitfgzaPBdbazarBdlavaiaHfcsGgicdtfaPBdbavc;abfalcdfcsGglcitfgraxBdbaraPBdlalcefhlaiaOfhiasaOfhxxekaxcbaoRbbgzEgAarc;:eSgrfhsazcsGhCazcl4hXdndnazcs0mbascefhOxekashOavaiaX9RcsGcdtfydbhskdndnaCmbaOcefhxxekaOhxavaiaz9RcsGcdtfydbhOkdndnarTmbaocefhrxekaocdfhrao8SbegHcFeGhPdnaHcu9kmbaocofhAaPcFbGhPcrhodninar8SbbgHcFbGaotaPVhPaHcu9kmearcefhraocrfgoc8J9hmbkaAhrxekarcefhrkaPce4cbaPceG9R7amfgmhAkdndnaXcsSmbarhPxekarcefhPar8SbbgocFeGhHdnaocu9kmbarcvfhsaHcFbGhHcrhodninaP8SbbgrcFbGaotaHVhHarcu9kmeaPcefhPaocrfgoc8J9hmbkashPxekaPcefhPkaHce4cbaHceG9R7amfgmhskdndnaCcsSmbaPhoxekaPcefhoaP8SbbgrcFeGhHdnarcu9kmbaPcvfhOaHcFbGhHcrhrdninao8SbbgPcFbGartaHVhHaPcu9kmeaocefhoarcrfgrc8J9hmbkaOhoxekaocefhokaHce4cbaHceG9R7amfgmhOkdndnadcd9hmbabaDcetfgraA87ebarcdfas87ebarclfaO87ebxekabaDcdtfgraABdbarclfasBdbarcwfaOBdbkavc;abfalcitfgrasBdbaraABdlavaicdtfaABdbavc;abfalcefcsGcitfgraOBdbarasBdlavaicefgicsGcdtfasBdbavc;abfalcdfcsGcitfgraABdbaraOBdlavaiazcz6aXcsSVfgicsGcdtfaOBdbaiaCTaCcsSVfhialcifhlkawcefhwalcsGhlaicsGhiaDcifgDae6mbkkcbc99aoaqSEhokavc;aef8Kjjjjbaok:llevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk;siliui99iue99dnaeTmbcbhiabhlindndnJ;Zl81Zalcof8UebgvciV:Y:vgoal8Ueb:YNgrJb;:FSNJbbbZJbbb:;arJbbbb9GEMgw:lJbbb9p9DTmbaw:OhDxekcjjjj94hDkalclf8Uebhqalcdf8UebhkabavcefciGaiVcetfaD87ebdndnaoak:YNgwJb;:FSNJbbbZJbbb:;awJbbbb9GEMgx:lJbbb9p9DTmbax:Ohkxekcjjjj94hkkabavcdfciGaiVcetfak87ebdndnaoaq:YNgoJb;:FSNJbbbZJbbb:;aoJbbbb9GEMgx:lJbbb9p9DTmbax:Ohqxekcjjjj94hqkabavcufciGaiVcetfaq87ebdndnJbbjZararN:tawawN:taoaoN:tgrJbbbbarJbbbb9GE:rJb;:FSNJbbbZMgr:lJbbb9p9DTmbar:Ohqxekcjjjj94hqkabavciGaiVcetfaq87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2geTmbinababydbgdcwtcw91:Yadce91cjjj;8ifcjjj98G::NUdbabclfhbaecufgembkkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaiczfhiaeczfheadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkkkebcjwklz9Kbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuikqbbebeedddilve9Weeeviebeoweuec:q;Aekr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbwl79IV9RbDq;t9tqlbzik9:evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaec:q:yjjbfai86bbaecitc:q1jjbfab8Piw83ibaecefgecjd9hmbkk;h8JlHud97euo978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Rad;8qbbcj;abad9UhoaicefhldnadTmbaoc;WFbGgocjdaocjd6EhwcbhDinaDae9pmeawaeaD9RaDawfae6Egqcsfgoc9WGgkci2hxakcethmaocl4cifcd4hPabaDad2fhscbhzdnincehHalhOcbhAdninaraO9RaP6miavcj;cbfaAak2fhCaOaPfhlcbhidnakc;ab6mbaral9Rc;Gb6mbcbhoinaCaofhidndndndndnaOaoco4fRbbgXciGPlbedibkaipxbbbbbbbbbbbbbbbbpklbxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaialpbbbpklbalczfhlkdndndndndnaXcd4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklzxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaialpbbbpklzalczfhlkdndndndndnaXcl4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklaxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaialpbbbpklaalczfhlkdndndndndnaXco4Plbedibkaipxbbbbbbbbbbbbbbbbpkl8WxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WalclfaYpQbfaXc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WalcwfaYpQbfaXc:q:yjjbfRbbfhlxekaialpbbbpkl8Walczfhlkaoc;abfhiaocjefak0meaihoaral9Rc;Fb0mbkkdndnaiak9pmbaici4hoinaral9RcK6mdaCaifhXdndndndndnaOaico4fRbbaocoG4ciGPlbedibkaXpxbbbbbbbbbbbbbbbbpklbxikaXalpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaXalpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaXalpbbbpklbalczfhlkaocdfhoaiczfgiak6mbkkalTmbaAci6hHalhOaAcefgohAaoclSmdxekkcbhlaHceGmdkdnakTmbavcjdfazfhiavazfpbdbhYcbhXinaiavcj;cbfaXfgopblbgLcep9TaLpxeeeeeeeeeeeeeeeegQp9op9Hp9rgLaoakfpblbg8Acep9Ta8AaQp9op9Hp9rg8ApmbzeHdOiAlCvXoQrLgEaoamfpblbg3cep9Ta3aQp9op9Hp9rg3aoaxfpblbg5cep9Ta5aQp9op9Hp9rg5pmbzeHdOiAlCvXoQrLg8EpmbezHdiOAlvCXorQLgQaQpmbedibedibedibediaYp9UgYp9AdbbaiadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfgoaYaEa8EpmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaoadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfgoaYaLa8ApmwKDYq8AkEx3m5P8Es8FgLa3a5pmwKDYq8AkEx3m5P8Es8Fg8ApmbezHdiOAlvCXorQLgQaQpmbedibedibedibedip9UgYp9AdbbaoadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfgoaYaLa8ApmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaoadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfhiaXczfgXak6mbkkazclfgzad6mbkasavcjdfaqad2;8qbbavavcjdfaqcufad2fad;8qbbaqaDfhDc9:hoalmexikkc9:hoxekcbc99aral9Radcaadca0ESEhokavcj;kbf8Kjjjjbaokwbz:bjjjbk;uzeHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecje;8kbavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhodnaeTmbcmcsaDceSEhkcbhxcbhmcbhDcbhicbhlindnaoaq9nmbc9:hoxikdndnawRbbgrc;Ve0mbavc;abfalarcl4cu7fcsGcitfgPydlhsaPydbhzdnarcsGgPak9pmbavaiarcu7fcsGcdtfydbaxaPEhraPThPdndnadcd9hmbabaDcetfgHaz87ebaHcdfas87ebaHclfar87ebxekabaDcdtfgHazBdbaHclfasBdbaHcwfarBdbkaxaPfhxavc;abfalcitfgHarBdbaHasBdlavaicdtfarBdbavc;abfalcefcsGglcitfgHazBdbaHarBdlaiaPfhialcefhlxdkdndnaPcsSmbamaPfaPc987fcefhmxekaocefhrao8SbbgPcFeGhHdndnaPcu9mmbarhoxekaocvfhoaHcFbGhHcrhPdninar8SbbgOcFbGaPtaHVhHaOcu9kmearcefhraPcrfgPc8J9hmbxdkkarcefhokaHce4cbaHceG9R7amfhmkdndnadcd9hmbabaDcetfgraz87ebarcdfas87ebarclfam87ebxekabaDcdtfgrazBdbarclfasBdbarcwfamBdbkavc;abfalcitfgramBdbarasBdlavaicdtfamBdbavc;abfalcefcsGglcitfgrazBdbaramBdlaicefhialcefhlxekdnarcpe0mbaxcefgOavaiaqarcsGfRbbgPcl49RcsGcdtfydbaPcz6gHEhravaiaP9RcsGcdtfydbaOaHfgsaPcsGgOEhPaOThOdndnadcd9hmbabaDcetfgzax87ebazcdfar87ebazclfaP87ebxekabaDcdtfgzaxBdbazclfarBdbazcwfaPBdbkavaicdtfaxBdbavc;abfalcitfgzarBdbazaxBdlavaicefgicsGcdtfarBdbavc;abfalcefcsGcitfgzaPBdbazarBdlavaiaHfcsGgicdtfaPBdbavc;abfalcdfcsGglcitfgraxBdbaraPBdlalcefhlaiaOfhiasaOfhxxekaxcbaoRbbgzEgAarc;:eSgrfhsazcsGhCazcl4hXdndnazcs0mbascefhOxekashOavaiaX9RcsGcdtfydbhskdndnaCmbaOcefhxxekaOhxavaiaz9RcsGcdtfydbhOkdndnarTmbaocefhrxekaocdfhrao8SbegHcFeGhPdnaHcu9kmbaocofhAaPcFbGhPcrhodninar8SbbgHcFbGaotaPVhPaHcu9kmearcefhraocrfgoc8J9hmbkaAhrxekarcefhrkaPce4cbaPceG9R7amfgmhAkdndnaXcsSmbarhPxekarcefhPar8SbbgocFeGhHdnaocu9kmbarcvfhsaHcFbGhHcrhodninaP8SbbgrcFbGaotaHVhHarcu9kmeaPcefhPaocrfgoc8J9hmbkashPxekaPcefhPkaHce4cbaHceG9R7amfgmhskdndnaCcsSmbaPhoxekaPcefhoaP8SbbgrcFeGhHdnarcu9kmbaPcvfhOaHcFbGhHcrhrdninao8SbbgPcFbGartaHVhHaPcu9kmeaocefhoarcrfgrc8J9hmbkaOhoxekaocefhokaHce4cbaHceG9R7amfgmhOkdndnadcd9hmbabaDcetfgraA87ebarcdfas87ebarclfaO87ebxekabaDcdtfgraABdbarclfasBdbarcwfaOBdbkavc;abfalcitfgrasBdbaraABdlavaicdtfaABdbavc;abfalcefcsGcitfgraOBdbarasBdlavaicefgicsGcdtfasBdbavc;abfalcdfcsGcitfgraABdbaraOBdlavaiazcz6aXcsSVfgicsGcdtfaOBdbaiaCTaCcsSVfhialcifhlkawcefhwalcsGhlaicsGhiaDcifgDae6mbkkcbc99aoaqSEhokavc;aef8Kjjjjbaok:llevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:EPliuo97eue978Jjjjjbca9Rhidndnadcl9hmbdnaec98GglTmbcbhvabhdinadadpbbbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDpxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbadczfhdavclfgval6mbkkalae9pmeaiaeciGgvcdtgdVcbczad9R;8kbaiabalcdtfglad;8qbbdnavTmbaiaipblbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDpxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpklbkalaiad;8qbbskdnaec98GgxTmbcbhvabhdinadczfglalpbbbgopxbbbbbbFFbbbbbbFFgkp9oadpbbbgDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eaDaopmbediwDqkzHOAKY8AEgoczp:Sep;6egrp;Geaoczp:Reczp:Sep;6egwp;Gep;Kep;Legopxb;:FSb;:FSb;:FSb;:FSawaopxbbbbbbbbbbbbbbbbp:2egqawpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegwawp;Meaoaop;Mearaqaramp9op9rp;Kegoaop;Mep;Kep;Kep;Jep;Negrp;Mepxbbn0bbn0bbn0bbn0gqp;Keczp:Reawarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9op9qgwaoarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogopmwDKYqk8AExm35Ps8E8Fp9qpkbbadaDakp9oawaopmbezHdiOAlvCXorQLp9qpkbbadcafhdavclfgvax6mbkkaxae9pmbaiaeciGgvcitgdfcbcaad9R;8kbaiabaxcitfglad;8qbbdnavTmbaiaipblzgopxbbbbbbFFbbbbbbFFgkp9oaipblbgDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eaDaopmbediwDqkzHOAKY8AEgoczp:Sep;6egrp;Geaoczp:Reczp:Sep;6egwp;Gep;Kep;Legopxb;:FSb;:FSb;:FSb;:FSawaopxbbbbbbbbbbbbbbbbp:2egqawpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegwawp;Meaoaop;Mearaqaramp9op9rp;Kegoaop;Mep;Kep;Kep;Jep;Negrp;Mepxbbn0bbn0bbn0bbn0gqp;Keczp:Reawarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9op9qgwaoarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogopmwDKYqk8AExm35Ps8E8Fp9qpklzaiaDakp9oawaopmbezHdiOAlvCXorQLp9qpklbkalaiad;8qbbkk;4wllue97euv978Jjjjjbc8W9Rhidnaec98GglTmbcbhvabhoinaiaopbbbgraoczfgwpbbbgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklbaopxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaqakp;Mearp;Keczp:ReaDakp;Mearp;Keamp9op9qgkpmbezHdiOAlvCXorQLgrp5baipblbpEb:T:j83ibaocwfarp5eaipblbpEe:T:j83ibawaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblbpEd:T:j83ibaocKfakp5eaipblbpEi:T:j83ibaocafhoavclfgval6mbkkdnalae9pmbaiaeciGgvcitgofcbcaao9R;8kbaiabalcitfgwao;8qbbdnavTmbaiaipblbgraipblzgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklaaipxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaqakp;Mearp;Keczp:ReaDakp;Mearp;Keamp9op9qgkpmbezHdiOAlvCXorQLgrp5baipblapEb:T:j83ibaiarp5eaipblapEe:T:j83iwaiaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblapEd:T:j83izaiakp5eaipblapEi:T:j83iKkawaiao;8qbbkk:Pddiue978Jjjjjbc;ab9Rhidnadcd4ae2glc98GgvTmbcbhdabheinaeaepbbbgocwp:Recwp:Sep;6eaocep:SepxbbjZbbjZbbjZbbjZp:UepxbbjFbbjFbbjFbbjFp9op;Mepkbbaeczfheadclfgdav6mbkkdnaval9pmbaialciGgdcdtgeVcbc;abae9R;8kbaiabavcdtfgvae;8qbbdnadTmbaiaipblbgocwp:Recwp:Sep;6eaocep:SepxbbjZbbjZbbjZbbjZp:UepxbbjFbbjFbbjFbbjFp9op;Mepklbkavaiae;8qbbkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkkebcjwklz9Tbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var i=WebAssembly.validate(t)?e:s,r,a=WebAssembly.instantiate(o(i),{}).then(function(f){r=f.instance,r.exports.__wasm_call_ctors()});function o(f){for(var y=new Uint8Array(f.length),v=0;v<f.length;++v){var b=f.charCodeAt(v);y[v]=b>96?b-97:b>64?b-39:b+4}for(var I=0,v=0;v<f.length;++v)y[I++]=y[v]<60?n[y[v]]:(y[v]-60)*64+y[++v];return y.buffer.slice(0,I)}function c(f,y,v,b,I,C){var U=r.exports.sbrk,F=v+3&-4,T=U(F*b),S=U(I.length),N=new Uint8Array(r.exports.memory.buffer);N.set(I,S);var ie=f(T,v,b,S,I.length);if(ie==0&&C&&C(T,F,b),y.set(N.subarray(T,T+v*b)),U(T-U(0)),ie!=0)throw new Error("Malformed buffer data: "+ie)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},u=[],d=0;function p(f){var y={object:new Worker(f),pending:0,requests:{}};return y.object.onmessage=function(v){var b=v.data;y.pending-=b.count,y.requests[b.id][b.action](b.value),delete y.requests[b.id]},y}function g(f){for(var y="var instance; var ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(o(i))+"]), {}).then(function(result) { instance = result.instance; instance.exports.__wasm_call_ctors(); });self.onmessage = workerProcess;"+c.toString()+m.toString(),v=new Blob([y],{type:"text/javascript"}),b=URL.createObjectURL(v),I=0;I<f;++I)u[I]=p(b);URL.revokeObjectURL(b)}function x(f,y,v,b,I){for(var C=u[0],U=1;U<u.length;++U)u[U].pending<C.pending&&(C=u[U]);return new Promise(function(F,T){var S=new Uint8Array(v),N=d++;C.pending+=f,C.requests[N]={resolve:F,reject:T},C.object.postMessage({id:N,count:f,size:y,source:S,mode:b,filter:I},[S.buffer])})}function m(f){a.then(function(){var y=f.data;try{var v=new Uint8Array(y.count*y.size);c(r.exports[y.mode],v,y.count,y.size,y.source,r.exports[y.filter]),self.postMessage({id:y.id,count:y.count,action:"resolve",value:v},[v.buffer])}catch(b){self.postMessage({id:y.id,count:y.count,action:"reject",value:b})}})}return{ready:a,supported:!0,useWorkers:function(f){g(f)},decodeVertexBuffer:function(f,y,v,b,I){c(r.exports.meshopt_decodeVertexBuffer,f,y,v,b,r.exports[l[I]])},decodeIndexBuffer:function(f,y,v,b){c(r.exports.meshopt_decodeIndexBuffer,f,y,v,b)},decodeIndexSequence:function(f,y,v,b){c(r.exports.meshopt_decodeIndexSequence,f,y,v,b)},decodeGltfBuffer:function(f,y,v,b,I,C){c(r.exports[h[I]],f,y,v,b,r.exports[l[C]])},decodeGltfBufferAsync:function(f,y,v,b,I){return u.length>0?x(f,y,v,h[b],l[I]):a.then(function(){var C=new Uint8Array(f*y);return c(r.exports[h[b]],C,f,y,v,r.exports[l[I]]),C})}}})();var qc=class extends yr{constructor(){super();let e=new Ai;e.deleteAttribute("uv");let t=new qn({side:Ei}),n=new qn,i=new ji(16777215,900,28,2);i.position.set(.418,16.199,.3),this.add(i);let r=new Ht(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new Ht(e,n);a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),this.add(a);let o=new Ht(e,n);o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),this.add(o);let c=new Ht(e,n);c.position.set(6.167,.857,7.803),c.rotation.set(0,.561,0),c.scale.set(3.927,6.285,3.687),this.add(c);let l=new Ht(e,n);l.position.set(-2.017,.018,6.124),l.rotation.set(0,.333,0),l.scale.set(2.002,4.566,2.064),this.add(l);let h=new Ht(e,n);h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),this.add(h);let u=new Ht(e,n);u.position.set(-2.193,-.369,-5.547),u.rotation.set(0,.516,0),u.scale.set(3.875,3.487,2.986),this.add(u);let d=new Ht(e,Da(50));d.position.set(-16.116,14.37,8.208),d.scale.set(.1,2.428,2.739),this.add(d);let p=new Ht(e,Da(50));p.position.set(-16.109,18.021,-8.207),p.scale.set(.1,2.425,2.751),this.add(p);let g=new Ht(e,Da(17));g.position.set(14.904,12.198,-1.832),g.scale.set(.15,4.265,6.331),this.add(g);let x=new Ht(e,Da(43));x.position.set(-.462,8.89,14.52),x.scale.set(4.38,5.441,.088),this.add(x);let m=new Ht(e,Da(20));m.position.set(3.235,11.486,-12.541),m.scale.set(2.5,2,.1),this.add(m);let f=new Ht(e,Da(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Da(s){let e=new Ti;return e.color.setScalar(s),e}var yo=new A;function as(s,e,t,n,i,r){let a=2*Math.PI*i/4,o=Math.max(r-2*i,0),c=Math.PI/4;yo.copy(e),yo[n]=0,yo.normalize();let l=.5*a/(a+o),h=1-yo.angleTo(s)/c;return Math.sign(yo[t])===1?h*l:o/(a+o)+l+l*(1-h)}var Mo=class extends Ai{constructor(e=1,t=1,n=1,i=2,r=.1){if(i=i*2+1,r=Math.min(e/2,t/2,n/2,r),super(1,1,1,i,i,i),i===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let o=new A,c=new A,l=new A(e,t,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,u=this.attributes.normal.array,d=this.attributes.uv.array,p=h.length/6,g=new A,x=.5/i;for(let m=0,f=0;m<h.length;m+=3,f+=2)switch(o.fromArray(h,m),c.copy(o),c.x-=Math.sign(c.x)*x,c.y-=Math.sign(c.y)*x,c.z-=Math.sign(c.z)*x,c.normalize(),h[m+0]=l.x*Math.sign(o.x)+c.x*r,h[m+1]=l.y*Math.sign(o.y)+c.y*r,h[m+2]=l.z*Math.sign(o.z)+c.z*r,u[m+0]=c.x,u[m+1]=c.y,u[m+2]=c.z,Math.floor(m/p)){case 0:g.set(1,0,0),d[f+0]=as(g,c,"z","y",r,n),d[f+1]=1-as(g,c,"y","z",r,t);break;case 1:g.set(-1,0,0),d[f+0]=1-as(g,c,"z","y",r,n),d[f+1]=1-as(g,c,"y","z",r,t);break;case 2:g.set(0,1,0),d[f+0]=1-as(g,c,"x","z",r,e),d[f+1]=as(g,c,"z","x",r,n);break;case 3:g.set(0,-1,0),d[f+0]=1-as(g,c,"x","z",r,e),d[f+1]=1-as(g,c,"z","x",r,n);break;case 4:g.set(0,0,1),d[f+0]=1-as(g,c,"x","y",r,e),d[f+1]=1-as(g,c,"y","x",r,t);break;case 5:g.set(0,0,-1),d[f+0]=as(g,c,"x","y",r,e),d[f+1]=1-as(g,c,"y","x",r,t);break}}};{let F=function(_){if(_.userData.poche)return;_.userData.poche=!0;let P=_.onBeforeCompile;_.onBeforeCompile=(E,O)=>{P&&P.call(_,E,O),E.uniforms.uCut=U,E.vertexShader=E.vertexShader.replace("#include <common>",`#include <common>
varying float vWpY;`).replace("#include <project_vertex>",`#include <project_vertex>
{vec4 wq=vec4(transformed,1.0);
#ifdef USE_INSTANCING
wq=instanceMatrix*wq;
#endif
vWpY=(modelMatrix*wq).y;}`),E.fragmentShader=E.fragmentShader.replace("#include <common>",`#include <common>
varying float vWpY;uniform float uCut;`).replace(/}\s*$/,`if(!gl_FrontFacing&&vWpY>uCut-1.2)gl_FragColor=vec4(0.012,0.012,0.012,1.0);
}`)},_.customProgramCacheKey=()=>"poche",_.needsUpdate=!0},dt=function(_){if(_.secT)return _.secT;let P=[],E=new A,O=new Yt,W=new Yt;_.model.updateMatrixWorld(!0),_.model.traverseVisible(G=>{if(!G.isMesh||G.userData.noSec)return;let Z=[].concat(G.material)[0];if(!Z||Z.transparent||Z.blending===ca||Z.vertexColors||Z.opacity<1)return;let Te=G.geometry,K=Te.attributes.position,Pe=Te.index,it=Pe?Pe.count/3:K.count/3,$e=G.isInstancedMesh?G.count:1;for(let Ve=0;Ve<$e;Ve++){O.copy(G.matrixWorld),G.isInstancedMesh&&(G.getMatrixAt(Ve,W),O.multiply(W));let Ie=O.elements;for(let Be=0;Be<it;Be++)for(let Xe=0;Xe<3;Xe++){let he=Pe?Pe.getX(3*Be+Xe):3*Be+Xe,Ne=K.getX(he),at=K.getY(he),mt=K.getZ(he);P.push(Ie[0]*Ne+Ie[4]*at+Ie[8]*mt+Ie[12],Ie[1]*Ne+Ie[5]*at+Ie[9]*mt+Ie[13],Ie[2]*Ne+Ie[6]*at+Ie[10]*mt+Ie[14])}}}),_.secT=new Float32Array(P);let pe=new Nn().setFromObject(_.model);return _.secB=pe,_.secT},At=function(_,P){let E=dt(_),O=L=>Math.round(L*500),W=(L,$)=>O(L)+","+O($),pe=new Map;for(let L=0;L<E.length;L+=9){let $=E[L+1],ee=E[L+4],de=E[L+7];if($>P==ee>P&&ee>P==de>P)continue;let ue=[],fe=(Qe,Ce)=>{let Ye=E[Qe+1],ze=E[Ce+1];if(Ye>P!=ze>P){let ve=Ye<ze?Qe:Ce,xe=Ye<ze?Ce:Qe,Ue=(P-E[ve+1])/(E[xe+1]-E[ve+1]);ue.push(E[ve]+(E[xe]-E[ve])*Ue,E[ve+2]+(E[xe+2]-E[ve+2])*Ue)}};if(fe(L,L+3),fe(L+3,L+6),fe(L+6,L),ue.length<4)continue;let Le=W(ue[0],ue[1]),V=W(ue[2],ue[3]);if(Le===V)continue;let me=Le<V?Le+"|"+V:V+"|"+Le;if(!pe.get(me)){let Qe=E[L+3]-E[L],Ce=E[L+4]-E[L+1],Ye=E[L+5]-E[L+2],ze=E[L+6]-E[L],ve=E[L+7]-E[L+1],xe=E[L+8]-E[L+2],Ue=Ce*xe-Ye*ve,Ke=Qe*ve-Ce*ze,qe=Math.hypot(Ue,Ke)||1;pe.set(me,[Le,V,ue[0],ue[1],ue[2],ue[3],Ue/qe,Ke/qe])}}let G=new Map,Z=new Map;for(let[L,$]of pe){for(let[ee,de]of[[$[0],$[1]],[$[1],$[0]]]){let ue=G.get(ee);ue||G.set(ee,ue=[]),ue.push(L)}Z.set($[0],[$[2],$[3]]),Z.set($[1],[$[4],$[5]])}let Te=new Set,K=[],Pe=[],it=(L,$)=>{let ee=[L],de=L,ue=$;for(;ue;){Te.add(ue);let fe=pe.get(ue);if(de=fe[0]===de?fe[1]:fe[0],ee.push(de),de===L)return{ch:ee,closed:!0};ue=(G.get(de)||[]).find(Le=>!Te.has(Le))}return{ch:ee,closed:!1}};for(let[L,$]of pe){if(Te.has(L))continue;let ee=it($[0],L);if(ee.closed){K.push(ee.ch);continue}let de=(G.get($[0])||[]).find(ue=>!Te.has(ue));if(de){let ue=it($[0],de);if(ee.ch=ue.ch.slice(1).reverse().concat(ee.ch),ue.closed){K.push(ee.ch);continue}}Pe.push(ee.ch)}let $e=L=>Z.get(L),Ve=(L,$)=>{let ee=$e(L),de=$e($);return(ee[0]-de[0])**2+(ee[1]-de[1])**2},Ie=ne.join*ne.join,Be=!0;for(;Be&&Pe.length;){Be=!1;for(let L=0;L<Pe.length;L++){let $=Pe[L],ee=$[0],de=$[$.length-1];if($.length>2&&(Ve(ee,de)<Ie||pe.has(ee<de?ee+"|"+de:de+"|"+ee))){K.push($),Pe.splice(L,1),Be=!0;break}let ue=-1,fe=Ie,Le=0;for(let V=0;V<Pe.length;V++){if(V===L)continue;let me=Pe[V],_e=$[$.length-1],Qe=Ve(_e,me[0]),Ce=Ve(_e,me[me.length-1]);Qe<fe&&(fe=Qe,ue=V,Le=0),Ce<fe&&(fe=Ce,ue=V,Le=1)}if(ue>=0){let V=Pe[ue];Pe[L]=$.concat(Le?V.slice().reverse():V),Pe.splice(ue,1),Be=!0;break}}}let Xe=_.secB,he=ne.r,Ne=Xe.min.x-.05,at=Xe.min.z-.05,mt=Math.min(4096,Math.ceil((Xe.max.x-Ne+.05)/he)),Wt=Math.min(4096,Math.ceil((Xe.max.z-at+.05)/he)),Nt=_.secCv||(_.secCv=document.createElement("canvas"));Nt.width=mt,Nt.height=Wt;let De=Nt.getContext("2d");De.fillStyle="#000",De.fillRect(0,0,mt,Wt),De.beginPath();for(let L of K)L.forEach(($,ee)=>{let de=$e($),ue=(de[0]-Ne)/he,fe=(de[1]-at)/he;ee?De.lineTo(ue,fe):De.moveTo(ue,fe)}),De.closePath();De.fillStyle="#fff",De.fill("evenodd");let Ze=[];for(let L of pe.values())Math.hypot(L[4]-L[2],L[5]-L[3])>=ne.wallMin&&Ze.push(L);let kt=new Map,oe=(L,$)=>Math.floor(L/.25)+":"+Math.floor($/.25);Ze.forEach((L,$)=>{let ee=Math.ceil(Math.hypot(L[4]-L[2],L[5]-L[3])/.1);for(let de=0;de<=ee;de++){let ue=L[2]+(L[4]-L[2])*de/ee,fe=L[3]+(L[5]-L[3])*de/ee,Le=oe(ue,fe),V=kt.get(Le);V||kt.set(Le,V=new Set),V.add($)}}),De.strokeStyle="#fff",De.lineCap="butt",De.lineWidth=ne.step/he+1,De.beginPath(),Ze.forEach((L,$)=>{let ee=-L[6],de=-L[7],ue=Math.hypot(L[4]-L[2],L[5]-L[3]),fe=Math.max(1,Math.round(ue/ne.step));for(let Le=0;Le<fe;Le++){let V=(Le+.5)/fe,me=L[2]+(L[4]-L[2])*V,_e=L[3]+(L[5]-L[3])*V,Qe=ne.wallMax+1e-6,Ce=!1,Ye=new Set;for(let ze=0;ze<=ne.wallMax+.25;ze+=.12){let ve=kt.get(oe(me+ee*ze,_e+de*ze));if(ve)for(let xe of ve){if(xe===$||Ye.has(xe))continue;Ye.add(xe);let Ue=Ze[xe],Ke=Ue[4]-Ue[2],qe=Ue[5]-Ue[3],_t=ee*qe-de*Ke;if(Math.abs(_t)<1e-9)continue;let et=Ue[2]-me,Ct=Ue[3]-_e,Kt=(et*qe-Ct*Ke)/_t,Ft=(et*de-Ct*ee)/_t;Kt>.005&&Ft>=-.02&&Ft<=1.02&&Kt<Qe&&(Qe=Kt,Ce=L[6]*Ue[6]+L[7]*Ue[7]<-.8)}}Ce&&Qe<=ne.wallMax&&(De.moveTo((me-Ne)/he,(_e-at)/he),De.lineTo((me+ee*Qe-Ne)/he,(_e+de*Qe-at)/he))}}),De.stroke(),De.lineWidth=ne.line/he,De.lineJoin="round",De.beginPath();for(let L of Pe){let $=0;for(let ee=1;ee<L.length;ee++)$+=Math.sqrt(Ve(L[ee-1],L[ee]));$<ne.lineMin||L.forEach((ee,de)=>{let ue=$e(ee),fe=(ue[0]-Ne)/he,Le=(ue[1]-at)/he;de?De.lineTo(fe,Le):De.moveTo(fe,Le)})}De.stroke();let re=_.secMesh;if(!re){let L=new Ls(1,1).rotateX(-Math.PI/2),$=L.attributes.uv;for(let ee=0;ee<$.count;ee++)$.setY(ee,1-$.getY(ee));re=new Ht(L,st.clone()),re.material.clippingPlanes=st.clippingPlanes,re.renderOrder=2,re.frustumCulled=!1,_.secMesh=re}if(re.material.alphaMap)re.material.alphaMap.image=Nt,re.material.alphaMap.needsUpdate=!0;else{let L=new Sa(Nt);L.flipY=!1,L.colorSpace=us,re.material.alphaMap=L,re.material.needsUpdate=!0}return re.scale.set(mt*he,1,Wt*he),re.position.set(Ne+mt*he/2,P-.003,at+Wt*he/2),{mesh:re,nS:K.length,open:Pe.length}},Un=function(){if(!z||!z.model)return;let _=++ln;p(()=>{let P=z;if(_!==ln||!P||!P.model)return;let E=At(P,S.constant);E.mesh.parent!==P.model&&P.model.add(E.mesh),E.mesh.visible=E.nS>0,x=!0,y()})},ct=function(){let _=0;for(let P in Rt)P!=="cloud"&&P!=="hd"&&(_+=Rt[P]);ce&&!i[ce].scanOnly&&!(be[ce]&&be[ce].model)&&(e("la").textContent=_?`Model ${(_/1e6).toFixed(1)} MB`:"3D design")},Mt=function(_,P,E,O){let W=()=>{let Z=new vn;return Z.setAttribute("position",pe),Z.setAttribute("rgbl",G),Z},pe=new Mn(_,3,!0),G=new Mn(P,4,!0);return{g:W(),g2:W(),n:E,real:E,hdr:O,P:_,C:P}},nn=function(_,P){let E=_.n,O=Math.min(24e5,Math.round(E*P)),{min:W,max:pe}=_.hdr,G=_.P,Z=_.C;if(O<=E)return _;let Te=pe.map((oe,re)=>(oe-W[re])/65535),K=21,Pe=1<<K,it=Pe-1,$e=(oe,re,L)=>{let $=Math.imul(oe,73856093)^Math.imul(re,19349663)^Math.imul(L,83492791);return($^$>>>15)&it},Ve=9871,Ie=()=>(Ve=Math.imul(Ve,1664525)+1013904223>>>0)/4294967296,Be=new Set;for(let oe=0;oe<E;oe+=3)Be.add(((G[oe*3]*Te[0]/.2|0)*4096+(G[oe*3+1]*Te[1]/.2|0))*4096+(G[oe*3+2]*Te[2]/.2|0));let Xe=l(Math.sqrt(Be.size*.04/E)*1.7,.02,.12),he=Te.map(oe=>oe/Xe),Ne=(Xe*1.7)**2,at=new Uint32Array(Pe+1),mt=new Uint32Array(E),Wt=new Uint32Array(E);for(let oe=0;oe<E;oe++)at[(Wt[oe]=$e(G[oe*3]*he[0]|0,G[oe*3+1]*he[1]|0,G[oe*3+2]*he[2]|0))+1]++;for(let oe=0;oe<Pe;oe++)at[oe+1]+=at[oe];let Nt=at.slice(0,Pe);for(let oe=0;oe<E;oe++)mt[Nt[Wt[oe]]++]=oe;let De=new Uint16Array(O*3),Ze=new Uint8Array(O*4);De.set(G.subarray(0,E*3)),Ze.set(Z.subarray(0,E*4));let kt=E;for(let oe=0,re=0;kt<O&&oe<(O-E)*4;oe++,re=re+1<E?re+1:0){let L=G[re*3]*he[0],$=G[re*3+1]*he[1],ee=G[re*3+2]*he[2],de=$e(L+Ie()*2-1|0,$+Ie()*2-1|0,ee+Ie()*2-1|0),ue=at[de],fe=at[de+1]-ue;if(!fe)continue;let Le=mt[ue+(Ie()*fe|0)];if(Le===re)continue;let V=(G[Le*3]-G[re*3])*Te[0],me=(G[Le*3+1]-G[re*3+1])*Te[1],_e=(G[Le*3+2]-G[re*3+2])*Te[2];if(V*V+me*me+_e*_e>Ne)continue;let Qe=.2+.6*Ie();for(let Ce=0;Ce<3;Ce++)De[kt*3+Ce]=G[re*3+Ce]+(G[Le*3+Ce]-G[re*3+Ce])*Qe;for(let Ce=0;Ce<4;Ce++)Ze[kt*4+Ce]=Z[re*4+Ce]+(Z[Le*4+Ce]-Z[re*4+Ce])*Qe;kt++}return _.g.dispose(),_.g2.dispose(),Object.assign(_,Mt(De,Ze,kt,_.hdr),{real:E})},an=function(_,P){if(P.mid)return;let{min:E,max:O}=_.hdr,W=(at,mt)=>E[mt]+_.P[at*3+mt]/65535*(O[mt]-E[mt]),pe=[],G=[],Z=[],Te=Math.min(_.n,6e4);for(let at=0;at<Te;at++){let mt=W(at,1);mt<P.lo||mt>P.cut||(pe.push(W(at,0)),G.push(mt),Z.push(W(at,2)))}let K=(at,mt)=>[...at].sort((Wt,Nt)=>Wt-Nt)[Math.floor((at.length-1)*mt)],Pe=K(pe,.02),it=K(pe,.98),$e=K(Z,.02),Ve=K(Z,.98),Ie=K(G,.03),Be=(Pe+it)/2,Xe=($e+Ve)/2,he=G.filter((at,mt)=>Math.hypot(pe[mt]-Be,Z[mt]-Xe)<3),Ne=he.length>20?K(he,.08):Ie;P.floor=Ie,P.mid=[Be,Ie+(K(G,.9)-Ie)*.3,Xe],P.dist=Math.hypot(it-Pe,Ve-$e)*.92,P.eye=[Be,Ne+1.65,Xe],P.look=it-Pe>Ve-$e?[it,Ne+1.65,Xe]:[Be,Ne+1.65,Ve]},Fn=function(_){if(_.userData.baked)return;_.userData.baked=!0;let P=_.onBeforeCompile;_.onBeforeCompile=function(E,O){P&&P.call(this,E,O),this.userData.bakeCube&&(E.uniforms.bakeCube={value:this.userData.bakeCube}),E.vertexShader=E.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vBkF;varying vec3 vBkB;
#ifdef USE_INSTANCING
uniform sampler2D bakeCube;
#else
attribute vec3 bakeF;attribute vec3 bakeB;
#endif`).replace("#include <defaultnormal_vertex>",`#include <defaultnormal_vertex>
#ifdef USE_INSTANCING
{vec3 wn=normalize(mat3(modelMatrix)*mat3(instanceMatrix)*objectNormal);vec3 n2=wn*wn;int id=gl_InstanceID;
vec3 px=texelFetch(bakeCube,ivec2(0,id),0).rgb,nx=texelFetch(bakeCube,ivec2(1,id),0).rgb,py=texelFetch(bakeCube,ivec2(2,id),0).rgb,ny=texelFetch(bakeCube,ivec2(3,id),0).rgb,pz=texelFetch(bakeCube,ivec2(4,id),0).rgb,nz=texelFetch(bakeCube,ivec2(5,id),0).rgb;
vBkF=n2.x*(wn.x>0.0?px:nx)+n2.y*(wn.y>0.0?py:ny)+n2.z*(wn.z>0.0?pz:nz);vBkB=n2.x*(wn.x>0.0?nx:px)+n2.y*(wn.y>0.0?ny:py)+n2.z*(wn.z>0.0?nz:pz);}
#else
vBkF=bakeF;vBkB=bakeB;
#endif`),this.userData.mute&&(E.fragmentShader=E.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
diffuseColor.rgb=mix(vec3(dot(diffuseColor.rgb,vec3(0.3,0.59,0.11))),diffuseColor.rgb,`+this.userData.mute.toFixed(2)+");")),E.fragmentShader=E.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vBkF;varying vec3 vBkB;`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
{vec3 bk=gl_FrontFacing?vBkF:vBkB;`+(this.userData.paint?"vec3 wn=inverseTransformDirection(normal,viewMatrix);bk=mix(vec3(dot(bk,vec3(0.3333))),bk,"+(this.userData.warm?"0.6":"0.62")+")*0.8+"+this.userData.paint.toFixed(2)+"*vec3("+(this.userData.warm?"0.9,0.76,0.62":i.restaurant.paint.fill)+")*(0.9+0.45*wn.y+0.13*wn.x-0.08*wn.z);":"")+"reflectedLight.directDiffuse+=bk*BRDF_Lambert(material.diffuseColor);reflectedLight.directSpecular+=bk*BRDF_Lambert(material.specularColor)*mix(0.6,1.0,metalnessFactor)*smoothstep(0.15,0.6,roughnessFactor);}")},_.customProgramCacheKey=()=>"bake1"+(_.userData.paint?"p"+_.userData.paint+(_.userData.warm?"w":""):"")+(_.userData.mute?"m"+_.userData.mute:""),_.needsUpdate=!0},B=function(_,P){_.updateMatrixWorld(!0);let E=performance.now(),O=[],W=new A,pe=new A;if(P.traverse(V=>{if(!(V.isPointLight||V.isSpotLight))return;V.getWorldPosition(W);let me={x:W.x,y:W.y,z:W.z,r:V.color.r*V.intensity,g:V.color.g*V.intensity,b:V.color.b*V.intensity,d:V.distance>0?V.distance:1e9,dec:V.decay,s:0,dx:0,dy:0,dz:0,cc:0,pc:1};if(V.isSpotLight){V.target.getWorldPosition(pe);let _e=W.clone().sub(pe).normalize();me.s=1,me.dx=_e.x,me.dy=_e.y,me.dz=_e.z,me.cc=Math.cos(V.angle),me.pc=Math.cos(V.angle*(1-V.penumbra))}O.push(me)}),!O.length)return;let G=new Nn().setFromObject(_).expandByScalar(.5),Z=1,Te=G.min.x,K=G.min.y,Pe=G.min.z,it=Math.ceil((G.max.x-Te)/Z),$e=Math.ceil((G.max.y-K)/Z),Ve=Math.ceil((G.max.z-Pe)/Z),Ie=new Array(it*$e*Ve),Be=[],Xe=(V,me)=>Math.min(me-1,Math.max(0,Math.floor(V)));for(let V of O){let me=Math.min(V.d,60);for(let _e=Xe((V.x-me-Te)/Z,it);_e<=Xe((V.x+me-Te)/Z,it);_e++)for(let Qe=Xe((V.y-me-K)/Z,$e);Qe<=Xe((V.y+me-K)/Z,$e);Qe++)for(let Ce=Xe((V.z-me-Pe)/Z,Ve);Ce<=Xe((V.z+me-Pe)/Z,Ve);Ce++){let Ye=(_e*$e+Qe)*Ve+Ce;(Ie[Ye]||(Ie[Ye]=[])).push(V)}}let he=(V,me,_e)=>Ie[(Xe((V-Te)/Z,it)*$e+Xe((me-K)/Z,$e))*Ve+Xe((_e-Pe)/Z,Ve)]||Be,Ne=(V,me,_e,Qe,Ce,Ye,ze,ve)=>{let xe=0,Ue=0,Ke=0,qe=0,_t=0,et=0;for(let Ct of he(V,me,_e)){let Kt=Ct.x-V,Ft=Ct.y-me,pn=Ct.z-_e,ot=Math.sqrt(Kt*Kt+Ft*Ft+pn*pn)||1e-4;if(ot>=Ct.d)continue;Kt/=ot,Ft/=ot,pn/=ot;let ge=1/Math.max(Math.pow(ot,Ct.dec),.01);{let vt=ot/Ct.d,Xt=vt*vt*vt*vt,In=Math.min(1,Math.max(0,1-Xt));ge*=In*In}if(Ct.s){let Xt=(Kt*Ct.dx+Ft*Ct.dy+pn*Ct.dz-Ct.cc)/(Ct.pc-Ct.cc);if(Xt=Math.min(1,Math.max(0,Xt)),ge*=Xt*Xt*(3-2*Xt),ge<=0)continue}let Zt=Qe*Kt+Ce*Ft+Ye*pn;if(Zt>0){let vt=ge*Zt;xe+=vt*Ct.r,Ue+=vt*Ct.g,Ke+=vt*Ct.b}else if(Zt<0){let vt=-ge*Zt;qe+=vt*Ct.r,_t+=vt*Ct.g,et+=vt*Ct.b}}ze[ve]=xe,ze[ve+1]=Ue,ze[ve+2]=Ke,ze[ve+3]=qe,ze[ve+4]=_t,ze[ve+5]=et},at=new Float64Array(6),mt=V=>{let me=0;for(let _e=0;_e<6;_e+=3){let Qe=(at[_e]+at[_e+1]+at[_e+2])/3,Ce=(V[_e]+V[_e+1]+V[_e+2])/3,Ye=(Math.abs(at[_e]-V[_e])+Math.abs(at[_e+1]-V[_e+1])+Math.abs(at[_e+2]-V[_e+2]))/3;me=Math.max(me,Ye/(.05+.07*Math.max(Qe,Ce)))}return me>1},Wt=Zf.toHalfFloat,Nt=new cn,De=new A,Ze=new A,kt=new Nn,oe=new Yt,re=new Yt,L=new Float64Array(6),$=[];_.traverse(V=>{V.isMesh&&$.push(V)});let ee=new Set,de=0,ue=0,fe=0;for(let V of $){let me=[].concat(V.material);if(!me.some(et=>et.isMeshStandardMaterial))continue;if(ee.has(V.geometry)&&(V.geometry=V.geometry.clone()),ee.add(V.geometry),V.isInstancedMesh){V.geometry.computeBoundingBox();let et=V.count,Ct=new Float32Array(6*et*4),Kt=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]];for(let pn=0;pn<et;pn++){V.getMatrixAt(pn,oe),re.multiplyMatrices(V.matrixWorld,oe),kt.copy(V.geometry.boundingBox).applyMatrix4(re),kt.getCenter(De);for(let ot=0;ot<6;ot++)Ne(De.x,De.y,De.z,Kt[ot][0],Kt[ot][1],Kt[ot][2],L,0),Ct.set([L[0],L[1],L[2],1],4*(pn*6+ot))}let Ft=new ya(Ct,6,et,Fi,Wi);Ft.needsUpdate=!0,V.material=Array.isArray(V.material)?V.material.map(pn=>pn.clone()):V.material.clone();for(let pn of[].concat(V.material))pn.clippingPlanes=ye,pn.clipShadows=!0,pn.userData={bakeCube:Ft},pn.onBeforeCompile=()=>{},pn.isMeshStandardMaterial&&Fn(pn);continue}let _e=V.geometry,Qe=_e.attributes.position,Ce=_e.attributes.normal;if(!Ce)continue;let Ye=Qe.count;Nt.getNormalMatrix(V.matrixWorld);let ze=[],ve=[],xe=[];for(let et=0;et<Ye;et++)De.fromBufferAttribute(Qe,et).applyMatrix4(V.matrixWorld),Ze.fromBufferAttribute(Ce,et).applyMatrix3(Nt).normalize(),ze.push(De.x,De.y,De.z),ve.push(Ze.x,Ze.y,Ze.z),Ne(De.x,De.y,De.z,Ze.x,Ze.y,Ze.z,L,0),xe.push(L[0],L[1],L[2],L[3],L[4],L[5]);if(!Array.isArray(V.material)){let et=_e.index?_e.index.array:Array.from({length:Ye},(rn,Pt)=>Pt),Ct=St*St,Kt=yn*yn,Ft=(rn,Pt)=>{let qt=ze[3*rn]-ze[3*Pt],Et=ze[3*rn+1]-ze[3*Pt+1],gt=ze[3*rn+2]-ze[3*Pt+2];return qt*qt+Et*Et+gt*gt},pn=[],ot=[];for(let rn=0;rn<et.length;rn+=3){let Pt=et[rn],qt=et[rn+1],Et=et[rn+2];Math.max(Ft(Pt,qt),Ft(qt,Et),Ft(Et,Pt))<=Ct?pn.push(Pt,qt,Et):ot.push(Pt,qt,Et)}let ge=new Uint8Array(ot.length/3),Zt=(rn,Pt)=>rn<Pt?rn*hn+Pt:Pt*hn+rn,vt={},Xt=!1,In=rn=>{let Pt=0,qt=0,Et=0,gt=0,Bt=0,yt=0;for(let Dt of rn)Pt+=ze[3*Dt],qt+=ze[3*Dt+1],Et+=ze[3*Dt+2],gt+=ve[3*Dt],Bt+=ve[3*Dt+1],yt+=ve[3*Dt+2];let Ge=rn.length,wt=Math.hypot(gt,Bt,yt)||1;Ne(Pt/Ge,qt/Ge,Et/Ge,gt/wt,Bt/wt,yt/wt,at,0);for(let Dt=0;Dt<6;Dt++){let It=0;for(let en of rn)It+=xe[6*en+Dt];L[Dt]=It/Ge}return mt(L)};for(let rn=0;rn<40;rn++){let Pt=new Map;for(let Bt=0,yt=0;Bt<ot.length;Bt+=3,yt++){if(ge[yt])continue;let Ge=ot[Bt],wt=ot[Bt+1],Dt=ot[Bt+2],It=Ft(Ge,wt),en=Ft(wt,Dt),mn=Ft(Dt,Ge),Xn=Math.max(It,en,mn);if(Xn<=Ct){ge[yt]=1;continue}let Hi=Xn===It?[Ge,wt]:Xn===en?[wt,Dt]:[Dt,Ge];Xn>Kt||In(Hi)||In([Ge,wt,Dt])?Pt.set(Zt(Hi[0],Hi[1]),-1):ge[yt]=1}if(!Pt.size)break;if(!Xt){Xt=!0;for(let Bt in _e.attributes){if(Bt==="bakeF"||Bt==="bakeB")continue;let yt=_e.attributes[Bt],Ge=yt.itemSize,wt=new Array(Ye*Ge),Dt=[yt.getX,yt.getY,yt.getZ,yt.getW];for(let It=0;It<Ye;It++)for(let en=0;en<Ge;en++)wt[It*Ge+en]=Dt[en].call(yt,It);vt[Bt]={s:Ge,arr:wt}}}for(let Bt of Pt.keys()){let yt=Math.floor(Bt/hn),Ge=Bt-yt*hn,wt=ze.length/3;ze.push((ze[3*yt]+ze[3*Ge])/2,(ze[3*yt+1]+ze[3*Ge+1])/2,(ze[3*yt+2]+ze[3*Ge+2])/2);let Dt=ve[3*yt]+ve[3*Ge],It=ve[3*yt+1]+ve[3*Ge+1],en=ve[3*yt+2]+ve[3*Ge+2],mn=Math.hypot(Dt,It,en)||1;ve.push(Dt/mn,It/mn,en/mn),Ne(ze[3*wt],ze[3*wt+1],ze[3*wt+2],Dt/mn,It/mn,en/mn,L,0),xe.push(L[0],L[1],L[2],L[3],L[4],L[5]);for(let Xn in vt){let{s:Hi,arr:X}=vt[Xn];for(let Se=0;Se<Hi;Se++)X.push((X[yt*Hi+Se]+X[Ge*Hi+Se])/2)}Pt.set(Bt,wt),fe++}let qt=(Bt,yt)=>{let Ge=Pt.get(Zt(Bt,yt));return Ge===void 0?-1:Ge},Et=[],gt=[];for(let Bt=0,yt=0;Bt<ot.length;Bt+=3,yt++){let Ge=ot[Bt],wt=ot[Bt+1],Dt=ot[Bt+2],It=qt(Ge,wt),en=qt(wt,Dt),mn=qt(Dt,Ge);switch((It>=0?1:0)|(en>=0?2:0)|(mn>=0?4:0)){case 0:Et.push(Ge,wt,Dt),gt.push(ge[yt]);break;case 1:Et.push(Ge,It,Dt,It,wt,Dt),gt.push(0,0);break;case 2:Et.push(wt,en,Ge,en,Dt,Ge),gt.push(0,0);break;case 4:Et.push(Dt,mn,wt,mn,Ge,wt),gt.push(0,0);break;case 3:Et.push(It,wt,en,Ge,It,en,Ge,en,Dt),gt.push(0,0,0);break;case 6:Et.push(en,Dt,mn,wt,en,mn,wt,mn,Ge),gt.push(0,0,0);break;case 5:Et.push(mn,Ge,It,Dt,mn,It,Dt,It,wt),gt.push(0,0,0);break;default:Et.push(Ge,It,mn,It,wt,en,mn,en,Dt,It,en,mn),gt.push(0,0,0,0)}}ot=Et,ge=Uint8Array.from(gt)}if(Xt){let rn=new vn;for(let Et in vt){let{s:gt,arr:Bt}=vt[Et],yt=new Float32Array(Bt);if(Et==="normal")for(let Ge=0;Ge<yt.length;Ge+=3){let wt=Math.hypot(yt[Ge],yt[Ge+1],yt[Ge+2])||1;yt[Ge]/=wt,yt[Ge+1]/=wt,yt[Ge+2]/=wt}rn.setAttribute(Et,new Mn(yt,gt))}let Pt=ze.length/3,qt=pn.concat(ot);rn.setIndex(new Mn(Pt>65535?new Uint32Array(qt):new Uint16Array(qt),1)),rn.userData=_e.userData,V.geometry=rn,ee.add(rn)}}let Ue=xe.length/6,Ke=new Uint16Array(Ue*3),qe=new Uint16Array(Ue*3);for(let et=0;et<Ue;et++)for(let Ct=0;Ct<3;Ct++)Ke[3*et+Ct]=Wt(Math.min(xe[6*et+Ct],6e4)),qe[3*et+Ct]=Wt(Math.min(xe[6*et+3+Ct],6e4));let _t=V.geometry;_t.setAttribute("bakeF",new to(Ke,3)),_t.setAttribute("bakeB",new to(qe,3)),_t.computeBoundingBox(),_t.computeBoundingSphere(),de+=Ue,ue+=(_t.index?_t.index.count:Ue)/3;for(let et of me)et.isMeshStandardMaterial&&Fn(et)}let Le=[];P.traverse(V=>{V!==P&&Le.push(V)});for(let V of Le)V.removeFromParent();console.log("BAKE",O.length,"lights,",de,"vertices,",ue,"triangles,",fe,"added vertices,",Math.round(performance.now()-E),"ms")},ut=function(_,P,E){_.updateMatrixWorld(!0);let O=new Yt().copy(_.matrixWorld).invert(),W={},pe=new Set,G=new A,Z=new A,Te=new A,K=new A,Pe=new A,it=new A,$e=[];_.traverse(Nt=>{Nt.isMesh&&!Nt.isInstancedMesh&&!Nt.userData.skp&&$e.push(Nt)});for(let Nt of $e){let De=Nt.geometry,Ze=De.attributes.position,kt=De.index,oe=[].concat(Nt.material),re=Nt.matrixWorld,L=De.groups.length?De.groups:[{start:0,count:kt?kt.count:Ze.count,materialIndex:0}],$=!1;for(let ee of L){let de=(oe[ee.materialIndex]||oe[0]).name;if(P.rules.some(ue=>ue.mats.includes(de)))for(let ue=ee.start;ue<ee.start+ee.count;ue+=3){let fe=kt?kt.getX(ue):ue,Le=kt?kt.getX(ue+1):ue+1,V=kt?kt.getX(ue+2):ue+2;G.fromBufferAttribute(Ze,fe).applyMatrix4(re),Z.fromBufferAttribute(Ze,Le).applyMatrix4(re),Te.fromBufferAttribute(Ze,V).applyMatrix4(re),Pe.subVectors(Z,G),it.subVectors(Te,G),K.crossVectors(Pe,it);let me=K.length();if(me<1e-9)continue;K.divideScalar(me);let _e=Math.abs(K.y),Qe=_e>.9?"H":Math.abs(K.x)>.9||Math.abs(K.z)>.9?"V":"O",Ce=(G.x+Z.x+Te.x)/3,Ye=(G.y+Z.y+Te.y)/3,ze=(G.z+Z.z+Te.z)/3,ve=Math.max(G.y,Z.y,Te.y)-Math.min(G.y,Z.y,Te.y);for(let xe of P.rules){let Ue=xe.box;if(xe.ori!=="any"&&xe.ori!==Qe||Ce<Ue[0]||Ce>Ue[1]||Ye<Ue[2]||Ye>Ue[3]||ze<Ue[4]||ze>Ue[5]||!xe.mats.includes(de)||xe.maxH&&ve>xe.maxH)continue;let Ke=xe.tex+"|"+Math.round(Ce*500)+","+Math.round(Ye*500)+","+Math.round(ze*500)+","+Math.round(me*1e4);if(!pe.has(Ke)){pe.add(Ke);let qe=W[xe.tex]=W[xe.tex]||[];Qe==="H"&&K.y<0?qe.push(G.x,G.y,G.z,Te.x,Te.y,Te.z,Z.x,Z.y,Z.z):qe.push(G.x,G.y,G.z,Z.x,Z.y,Z.z,Te.x,Te.y,Te.z)}kt?(kt.setX(ue+1,fe),kt.setX(ue+2,fe)):(Ze.setXYZ(ue+1,Ze.getX(ue),Ze.getY(ue),Ze.getZ(ue)),Ze.setXYZ(ue+2,Ze.getX(ue),Ze.getY(ue),Ze.getZ(ue))),$=!0;break}}}$&&(kt?kt.needsUpdate=!0:Ze.needsUpdate=!0,De.computeBoundingSphere())}let Ve=new A;for(let[Nt,De]of Object.entries(W)){let Ze=P.tex[Nt];if(!E[Nt]||!Ze)continue;let kt=new Float32Array(De.length),oe=new Float32Array(De.length/3*2);for(let de=0;de<De.length;de+=9){G.set(De[de],De[de+1],De[de+2]),Z.set(De[de+3],De[de+4],De[de+5]),Te.set(De[de+6],De[de+7],De[de+8]),K.crossVectors(Pe.subVectors(Z,G),it.subVectors(Te,G)).normalize();let ue=Math.abs(K.x),fe=Math.abs(K.y),Le=Math.abs(K.z),V=Ze.xo?(Ze.xo.find(me=>(G.x+Z.x+Te.x)/3>=me[0]&&(G.x+Z.x+Te.x)/3<=me[1])||[0])[0]:0;[G,Z,Te].forEach((me,_e)=>{let Qe=fe>=ue&&fe>=Le?[me.x-V,me.z]:Le>=ue?[me.x-V,me.y]:[me.z,me.y];oe[(de/3+_e)*2]=Qe[0]/Ze.w,oe[(de/3+_e)*2+1]=Qe[1]/Ze.h,Ve.copy(me).applyMatrix4(O),kt[de+_e*3]=Ve.x,kt[de+_e*3+1]=Ve.y,kt[de+_e*3+2]=Ve.z})}let re=new vn;re.setAttribute("position",new Mn(kt,3)),re.setAttribute("uv",new Mn(oe,2)),re.computeVertexNormals();let L=new Rr().load(E[Nt],()=>{try{y()}catch{}});L.colorSpace=Zn,L.wrapS=L.wrapT=ds,L.anisotropy=8;let $=new qn({map:L,roughness:Ze.rough,metalness:0,side:ei});$.name="Floor | "+Nt,$.clippingPlanes=ye,$.clipShadows=!0;let ee=new Ht(re,$);ee.castShadow=ee.receiveShadow=!0,_.add(ee)}let Ie=P.nosing,Be=W.stair;if(!Ie||!Be)return;let Xe=[];for(let Nt of Ie.flights){let De=[];for(let Ze=0;Ze<Be.length;Ze+=9){let kt=[Be[Ze+1],Be[Ze+4],Be[Ze+7]];if(Math.max(...kt)-Math.min(...kt)>.005)continue;let oe=[Be[Ze],Be[Ze+3],Be[Ze+6]],re=[Be[Ze+2],Be[Ze+5],Be[Ze+8]],L=(oe[0]+oe[1]+oe[2])/3,$=(re[0]+re[1]+re[2])/3;if(L<Nt.x[0]||L>Nt.x[1]||$<Nt.z[0]||$>Nt.z[1])continue;let ee=De.find(de=>Math.abs(de.y-kt[0])<.045);ee||(ee={y:kt[0],x0:1e9,x1:-1e9,z0:1e9,z1:-1e9},De.push(ee)),ee.y=Math.max(ee.y,kt[0]),ee.x0=Math.min(ee.x0,...oe),ee.x1=Math.max(ee.x1,...oe),ee.z0=Math.min(ee.z0,...re),ee.z1=Math.max(ee.z1,...re)}for(let Ze of De){let kt=Ze.z1-Ze.z0;if(kt<.2||kt>.45)continue;let oe=Nt.dir>0?Ze.z0:Ze.z1;for(let re of Ie.at){let L=oe+Nt.dir*re,$=L+Nt.dir*Ie.w;Xe.push([Ze.x0+.005,Ze.x1-.005,Ze.y+.0015,Math.min(L,$),Math.max(L,$)])}}}if(!Xe.length)return;let he=new Float32Array(Xe.length*18),Ne=0;for(let[Nt,De,Ze,kt,oe]of Xe)for(let[re,L]of[[Nt,kt],[Nt,oe],[De,oe],[Nt,kt],[De,oe],[De,kt]])Ve.set(re,Ze,L).applyMatrix4(O),he[Ne++]=Ve.x,he[Ne++]=Ve.y,he[Ne++]=Ve.z;let at=new vn;at.setAttribute("position",new Mn(he,3)),at.computeVertexNormals();let mt=new qn({color:Ie.col,roughness:.35,metalness:.15,side:ei});mt.name="Floor | nosing inlay",mt.clippingPlanes=ye;let Wt=new Ht(at,mt);Wt.receiveShadow=!0,_.add(Wt),console.log("FLOORS",Object.entries(W).map(([Nt,De])=>Nt+":"+De.length/9).join(" "),"nosing strips",Xe.length)},le=function(_,P){let E=X=>new Ot(X),O=A,W={};_.traverse(X=>{if(X.isMesh)for(let Se of[].concat(X.material))W[Se.name]=Se});let pe=1,G=(X,Se=pe)=>(X.userData.paint=Se,X.userData.warm=1,X.clippingPlanes=ye,X.clipShadows=!0,X),Z=(X,Se,Qt={},zt=pe)=>G(new qn(Object.assign({color:E(X),roughness:Se,metalness:0},Qt)),zt),Te=X=>Object.values(W).find(Se=>X.test(Se.name)),K=(X,Se,Qt=pe,zt={})=>{for(let Tt of Object.values(W))X.test(Tt.name)&&(Tt.color.set(Se),Object.assign(Tt,zt),G(Tt,Qt))};K(/^cream glazed/,"#f2d2bb"),K(/^pink terrazzo/,"#b9aaa2",pe,{roughness:.22}),K(/^dark walnut reeds/,"#6f4634",1.2),K(/^dark reeded walnut/,"#ffffff",1.2),K(/^dark oak herringbone/,"#7b5a48",1.1,{roughness:.8}),K(/^natural mid oak/,"#b98658");for(let X of Object.values(W))/^pink terrazzo/.test(X.name)&&(X.userData.mute=.75);K(/^pink polished/,"#eec0a4"),K(/^dark walnut skirting/,"#6a4a38"),K(/^orange-painted/,"#d8b9a2",.9);for(let X of Object.values(W))/^orange-painted/.test(X.name)&&(X.userData.mute=.72);K(/^stainless/,"#8d8f90",1.1);let Pe=(X,Se,Qt)=>{let zt=document.createElement("canvas");zt.width=X,zt.height=Se,Qt(zt.getContext("2d"));let Tt=new Sa(zt);return Tt.wrapS=Tt.wrapT=ds,Tt.anisotropy=4,Tt},it=7,$e=()=>(it=(it*9301+49297)%233280)/233280,Ve=(X,Se,Qt)=>Pe(512,512,zt=>{zt.fillStyle=Se,zt.fillRect(0,0,512,512);for(let Tt=0;Tt<12;Tt++)for(let un=-1;un<5;un++){let xn=1-Qt/2+$e()*Qt,Bn=E(X).convertLinearToSRGB();zt.fillStyle=`rgb(${[Bn.r,Bn.g,Bn.b].map(Dn=>Math.min(255,Dn*255*xn)|0)})`,zt.fillRect(un*114+Tt%2*57+3,Tt*42.67+3,108,37)}}),Ie=Ve("#bbbbbb","#707070",.25),Be=Pe(64,8,X=>{let Se=X.createLinearGradient(0,0,64,0);Se.addColorStop(0,"#333"),Se.addColorStop(.5,"#ddd"),Se.addColorStop(1,"#333"),X.fillStyle=Se,X.fillRect(0,0,64,8)}),Xe=Ve("#c9b48f","#9d9483",.3);Xe.colorSpace=Zn;let he=Z("#c58d6d",.72,{bumpMap:Ie,bumpScale:6}),Ne=Z("#c08f6c",.6,{bumpMap:Be,bumpScale:5}),at=Z("#66503f",.7,{bumpMap:Be,bumpScale:5}),mt=Z("#ffffff",.9,{map:Xe},.55),Wt=Z("#6f6a63",.95,{},.5),Nt=Te(/^limewashed brick/);Nt&&(Nt.map=null,Nt.normalMap=null,Nt.color.set("#c58d6d"),G(Nt));for(let X of[he,Ne,at,mt,Wt])X.side=ei;let De=(X,Se,Qt=0,zt=0,Tt=0,un=1)=>{let xn=new Ht(X,Se);return xn.position.set(Qt,zt,Tt),xn.castShadow=xn.receiveShadow=!0,xn.userData.skp=!0,un&&(xn.userData.noPoche=!0),_.add(xn),xn},Ze=(X,Se,Qt,zt,Tt,un,xn,Bn=1)=>De(new Ai(Se-X,zt-Qt,un-Tt),xn,(X+Se)/2,(Qt+zt)/2,(Tt+un)/2,Bn),kt=(X,Se,Qt)=>{let zt=X.length,Tt=X[0].length,un=[],xn=[],Bn=[];X.forEach((Qn,jn)=>Qn.forEach((Ws,sl)=>{if(un.push(...Ws),xn.push(...Se(jn,sl)),jn<zt-1&&sl<Tt-1){let Br=jn*Tt+sl;Bn.push(Br,Br+Tt,Br+1,Br+1,Br+Tt,Br+Tt+1)}}));let Dn=new vn;return Dn.setAttribute("position",new dn(un,3)),Dn.setAttribute("uv",new dn(xn,2)),Dn.setIndex(Bn),Dn.computeVertexNormals(),De(Dn,Qt,0,0,0,0)},oe=1.04,re=6.98,L=.03,$=.26,ee=[[5.21,.24],[5.21,1.2],[5.21,2],[5.1,2.58],[4.9,3.12],[4.62,3.62],[4.28,4.05],[3.88,4.43],[3.43,4.75],[2.96,5],[2.48,5.18],[1.97,5.28],[1.45,5.32],[.93,5.29],[.41,5.19],[-.09,5.03],[-.58,4.79],[-1.02,4.47],[-1.42,4.08],[-1.76,3.64],[-2.03,3.13],[-2.22,2.58],[-2.33,2],[-2.33,1.2],[-2.33,.24]],de=X=>ee.map(([Se,Qt],zt)=>{let Tt=ee[Math.max(0,zt-1)],un=ee[Math.min(ee.length-1,zt+1)],xn=un[0]-Tt[0],Bn=un[1]-Tt[1],Dn=Math.hypot(xn,Bn);return[Se+Bn/Dn*X,Qt-xn/Dn*X]}),ue=de(L),fe=de(L+$),Le=[0];ue.forEach((X,Se)=>{Se&&Le.push(Le[Se-1]+Math.hypot(X[0]-ue[Se-1][0],X[1]-ue[Se-1][1]))});let V=Array.from({length:9},(X,Se)=>oe+(re-oe)*Se/8),me=12;kt(ue.slice(0,me+1).map(X=>V.map(Se=>[X[0],X[1],Se])),(X,Se)=>[V[Se]/.09,Le[X]],Ne),kt(ue.slice(me).map(X=>V.map(Se=>[X[0],X[1],Se])),(X,Se)=>[V[Se]/1,Le[X+me]/.9],he),kt(fe.map(X=>V.map(Se=>[X[0],X[1],Se])),(X,Se)=>[V[Se],Le[X]],Wt),kt([ue,fe].map(X=>X.map(Se=>[Se[0],Se[1],oe])),()=>[0,0],Wt),kt([ue,fe].map(X=>X.map(Se=>[Se[0],Se[1],re])),()=>[0,0],Wt);let _e=X=>{let Se=new tr;return X.forEach((Qt,zt)=>zt?Se.lineTo(Qt[0],Qt[1]):Se.moveTo(Qt[0],Qt[1])),Se.closePath(),Se},Qe=(X,Se,Qt,zt)=>{let Tt=_e(ue);for(let[xn,Bn,Dn,Qn]of zt){let jn=new Ea;jn.moveTo(xn,Dn),jn.lineTo(Bn,Dn),jn.lineTo(Bn,Qn),jn.lineTo(xn,Qn),jn.closePath(),Tt.holes.push(jn)}return De(new wa(Tt,{depth:Se,bevelEnabled:!1}),Qt,0,0,X,0)},Ce=(X,Se,Qt)=>{let zt=X.geometry.attributes.uv;for(let Tt=0;Tt<zt.count;Tt++)zt.setXY(Tt,zt.getX(Tt)*Se,zt.getY(Tt)*Qt);return X};Ce(Qe(6.98,.16,at,[]),1/.09,1);let Ye=[[-.75,.15,.24,3.5],[.78,2.2,.24,3.5],[2.68,3.78,.24,3.5]],ze=Z("#cf9d80",.8);Qe(.82,.22,ze,Ye),Ce(Qe(.6,.22,mt,Ye),1,.95);let ve=Z("#3d4b55",.5,{},.8),xe=(X,Se)=>{let Qt=new qn({color:E(X),emissive:E(X),emissiveIntensity:Se,roughness:.4});return Qt.clippingPlanes=ye,Qt};for(let[X,Se,Qt,zt]of Ye)Ze(X,X+.07,Qt,zt,.72,.86,ve),Ze(Se-.07,Se,Qt,zt,.72,.86,ve),Ze(X,Se,zt-.07,zt,.72,.86,ve),Ze(X,Se,2.95,3.02,.72,.86,ve),Se-X<1.2&&(Ze(X,Se,Qt,.8,.72,.86,ve),Ze((X+Se)/2-.02,(X+Se)/2+.02,.8,2.95,.76,.82,ve));let Ue=Z("#c4743f",.9);Ue.side=ei;for(let[X,Se]of[[.5,.82],[2.16,2.48]]){let Qt=[];for(let zt=0;zt<=28;zt++){let Tt=zt/28;Qt.push([[X+(Se-X)*Tt,.26,1.12+.035*Math.sin(Tt*38)],[X+(Se-X)*Tt,3.45,1.12+.03*Math.sin(Tt*38)]])}kt(Qt,()=>[0,0],Ue).userData.noPoche=!0}_.traverse(X=>{X.isMesh&&/^mirror glass/.test([].concat(X.material)[0].name)&&(X.visible=!1)}),P([new Nn(new O(2.4,2.605,1.85),new O(3.8,3,6.46))],/^natural mid oak/),P([new Nn(new O(2,.2,2),new O(2.6,.3,6.4))],/^pink polished/);let Ke=(X,Se,Qt)=>{let zt=new Sr(X,Se,Qt.length),Tt=new Wn;return Qt.forEach((un,xn)=>{Tt.position.set(un[0],un[1],un[2]),Tt.rotation.set(un[4]||0,un[3]||0,un[5]||0),Tt.scale.setScalar(un[6]||1),Tt.updateMatrix(),zt.setMatrixAt(xn,Tt.matrix)}),zt.castShadow=zt.receiveShadow=!0,zt.userData.skp=zt.userData.noPoche=!0,_.add(zt),zt},qe=Z("#1c1a19",.45,{},.8),_t=Z("#4a2527",.38,{},1.1),et=Te(/^brushed brass/),Ct=Te(/^pink terrazzo/),Kt=Te(/^natural mid oak/),Ft=[];for(let X=0;X<6;X++)Ft.push([2.12,0,2.65+X*.58]);for(let X of[3,3.62,4.24])Ft.push([-.62,0,X],[1.42,0,X]);Ft.push([.44,0,2.2],[.44,0,5.25]);let pn=[1.95,3.45,4.95];for(let X of pn)Ft.push([-1.32,0,X-.05],[-1.85,0,X+.66]);let ot=new lo([[0,.99],[.14,.99],[.168,.975],[.178,.95],[.168,.925],[.15,.915],[0,.915]].map(X=>new Re(...X)).reverse(),28),ge=new lo([[0,.235],[.17,.235],[.17,.25],[.028,.262],[.028,.915],[0,.915]].map(X=>new Re(...X)),20);Ke(ot,_t,Ft),Ke(ge,qe,Ft),Ke(new ci(.009,.009,.34,8),qe,Ft.map(X=>[X[0],.5,X[2],0,0,Math.PI/2]));let Zt=new tr([[0,-.4],[.62,-.4],[.8,-.24],[.8,.24],[.62,.4],[0,.4]].map(X=>new Re(...X))),vt=Z("#a39387",.3,{},.9),Xt=new qn({color:E("#1c1a19"),roughness:.45,side:ei});Xt.clippingPlanes=ye;let In=xe("#ffc98a",2.2);for(let X of pn){let Se=De(new wa(Zt,{depth:.035,bevelEnabled:!1}),Ct,-2.32,1.335,X);Se.rotation.x=-Math.PI/2,Se.position.y=1.3,De(new ci(.035,.035,1.06,16),qe,-1.85,.77,X),De(new ci(.2,.2,.015,24),qe,-1.85,.245,X);let Qt=(xn,Bn,Dn)=>new tr([[-xn,0],[xn,0],[xn,Bn-Dn],[xn-Dn*.75,Bn],[-xn+Dn*.75,Bn],[-xn,Bn-Dn]].map(Qn=>new Re(...Qn))),zt=De(new wa(Qt(.29,.99,.3),{depth:.03,bevelEnabled:!1}),Kt,-2.32,1.36,X);zt.rotation.y=Math.PI/2;let Tt=De(new Cc(Qt(.262,.935,.29)),vt,-2.285,1.387,X);Tt.rotation.y=Math.PI/2,Ze(-2.32,-2.28,2.36,2.62,X-.44,X-.39,qe);let un=De(new mo(new wr(new O(-2.29,2.5,X-.415),new O(-2.2,2.68,X-.38),new O(-1.82,2.66,X)),16,.009,8),qe);De(new ci(.035,.17,.13,28,1,!0),Xt,-1.82,2.6,X),De(new ci(.09,.03,.13,28,1,!0),Xt,-1.82,2.73,X),De(new po(.045,14,10),In,-1.82,2.565,X)}let rn=[],Pt=.44,qt=3.1;[[.43,3.9],[.43,3.68],[.37,3.46],[.31,3.24],[.23,3.03],[.14,2.83]].forEach(([X,Se],Qt)=>{let zt=Math.round(X*2*Math.PI/.062);for(let Tt=0;Tt<zt;Tt++){let un=(Tt+Qt%2/2)/zt*Math.PI*2;rn.push([Pt+X*Math.cos(un),Se,qt+X*Math.sin(un),0])}});let Et=xe("#d08a42",.75);Ke(new ci(.025,.025,.27,9),Et,rn);let gt=xe("#ffcf8c",1.7);for(let[X,Se]of[[.3,3.8],[.24,3.45],[.14,3.1]])De(new ci(X*.8,X*.6,.28,20),gt,Pt,Se,qt);De(new ci(.44,.44,.03,28),et,Pt,4.05,qt),De(new ci(.012,.012,1.15,8),et,Pt,4.62,qt);let Bt=xe("#ffc070",2.4);for(let X of[1.86,2.31,2.75,3.19,3.63])Ze(.68,1.56,X,X+.012,6.4,6.415,Bt);let yt=De(new Ta(.92,.018,8,40,Math.PI),Bt,1.12,3.5,6.42),Ge=De(new ci(.016,.016,2.3,10),et,1.12,3.42,6.02);Ge.rotation.z=Math.PI/2;let wt=new fi,Dt=Z("#6b3f25",.5);for(let X of[-.2,.2]){let Se=new Ht(new Ai(.03,3.25,.07),Dt);Se.position.set(X,1.6,0),wt.add(Se)}for(let X=0;X<10;X++){let Se=new Ht(new Ai(.38,.025,.08),Dt);Se.position.set(0,.28+X*.31,0),wt.add(Se)}wt.traverse(X=>{X.isMesh&&(X.castShadow=X.receiveShadow=!0,X.userData.skp=X.userData.noPoche=!0)}),wt.position.set(1.45,.24,5.42),wt.rotation.x=.17,_.add(wt),Ze(-2.36,5.2,.13,.226,.6,7,Z("#4d382c",.6),0);let It=Z("#a39c92",.35,{metalness:.1},1);Ze(5.1,5.15,1.1,2.3,2.1,6.3,It),Ze(4.5,5.15,1.08,1.13,2.1,6.3,It),Ze(4.55,5.15,.3,1.08,2.1,6.3,Z("#5d5d5c",.4,{metalness:.3},.8));for(let X of[1.55,1.9])Ze(4.82,5.12,X,X+.025,2.2,6.2,It);Ze(4.35,5.12,2.3,2.75,2.3,5.9,It);let en=[];for(let X=0;X<16;X++)en.push([4.95,1.575+.35*(X%2)+.07,2.4+X*.24,$e()*6,0,0,.75+$e()*.5]);Ke(new ci(.09,.085,.14,18),It,en),Ze(-5.4,6.5,.02,.125,-6.1,.6,Z("#5c5852",.95,{},.7),0);let mn=[],Xn=new O;if(_.traverse(X=>{if(!X.isMesh||!/^orange-painted/.test([].concat(X.material)[0].name))return;let Se=X.geometry,Qt=Se.attributes.position,zt=Se.index;for(let Tt=0;Tt<zt.count;Tt+=3){let un=[0,1,2].map(Dn=>Xn.fromBufferAttribute(Qt,zt.getX(Tt+Dn)).applyMatrix4(X.matrixWorld).clone());if(Math.min(un[0].y,un[1].y,un[2].y)<.76)continue;let Bn=un[1].clone().sub(un[0]).cross(un[2].clone().sub(un[0])).length()/2*34;for(let Dn=0;Dn<Bn&&!(Bn<1&&$e()>Bn);Dn++){let Qn=$e(),jn=$e();Qn+jn>1&&(Qn=1-Qn,jn=1-jn);let Ws=un[0].clone().addScaledVector(un[1].clone().sub(un[0]),Qn).addScaledVector(un[2].clone().sub(un[0]),jn);mn.push([Ws.x,Ws.y,Ws.z,$e()*6,0,0,.7+$e()*.8])}}}),mn.length){let X=[],Se=[];for(let Tt=0;Tt<14;Tt++){let un=Tt*2.4,xn=.12+.1*(Tt*7%5)/5,Bn=.3+.18*(Tt*3%4)/4,Dn=Math.cos(un),Qn=Math.sin(un),jn=.008;X.push(-Qn*jn,0,Dn*jn,Qn*jn,0,-Dn*jn,Dn*xn*.45,Bn*.65,Qn*xn*.45,Dn*xn*.45-Qn*jn,Bn*.65,Qn*xn*.45+Dn*jn,Dn*xn*.45+Qn*jn,Bn*.65,Qn*xn*.45-Dn*jn,Dn*xn,Bn*(.75+.25*(Tt%2)),Qn*xn);for(let Ws=0;Ws<6;Ws++)Se.push(Dn*.3,.9,Qn*.3)}let Qt=new vn;Qt.setAttribute("position",new dn(X,3)),Qt.setAttribute("normal",new dn(Se,3));let zt=Z("#5f7a3a",.8,{side:ei},1.1);Ke(Qt,zt,mn.slice(0,900))}let Hi=Z("#8f4a34",.85,{side:ei},.9);for(let[X,Se]of[[-.9,-2.6],[4.3,-2.6]]){let Qt=De(new Rc(1.75,.55,4,1,!0),Hi,X,2.78,Se);Qt.rotation.y=Math.PI/4,De(new ci(.03,.03,2.9,10),qe,X,1.55,Se)}},Ae=function(_){_.updateMatrixWorld(!0);let P=new Yt().copy(_.matrixWorld).invert(),E="Upstairs WCs | leopard and palm wallpaper over painted dado",O="Restaurant_Wall",W=[{from:E,to:O,b:[6.86,7,3.6,6.2,1.4,3.9],ax:"x",q:[]},{from:O,to:E,b:[.85,5.35,3.6,6.2,1.43,1.51],ax:"z",q:[]},{from:O,to:E,b:[-2.7,.86,3.6,6.2,-3.1,-3.03],ax:"z",q:[]}],pe={},G=[0,1,2].map(()=>new A),Z=new A,Te=new A,K=[];_.traverse(Pe=>{Pe.isMesh&&!Pe.isInstancedMesh&&!Array.isArray(Pe.material)&&(Pe.material.name===E||Pe.material.name===O)&&(pe[Pe.material.name]=Pe.material,K.push(Pe))});for(let Pe of K){let it=Pe.geometry,$e=it.attributes.position,Ve=it.index;if(!Ve)continue;let Ie=0;for(let Be=0;Be<Ve.count;Be+=3){for(let he=0;he<3;he++)G[he].fromBufferAttribute($e,Ve.getX(Be+he)).applyMatrix4(Pe.matrixWorld);if(Z.subVectors(G[1],G[0]).cross(Te.subVectors(G[2],G[0])),Z.length()<1e-9)continue;Z.normalize();let Xe=[0,1,2].map(he=>(G[0].getComponent(he)+G[1].getComponent(he)+G[2].getComponent(he))/3);for(let he of W){let Ne=he.b;if(Pe.material.name!==he.from||Math.abs(Z[he.ax])<.9||Xe[0]<Ne[0]||Xe[0]>Ne[1]||Xe[1]<Ne[2]||Xe[1]>Ne[3]||Xe[2]<Ne[4]||Xe[2]>Ne[5])continue;for(let mt of G)he.q.push(mt.x,mt.y,mt.z);let at=Ve.getX(Be);Ve.setX(Be+1,at),Ve.setX(Be+2,at),Ie=1;break}}Ie&&(Ve.needsUpdate=!0)}for(let Pe of W){if(!Pe.q.length||!pe[Pe.to])continue;let it=Pe.q,$e=new Float32Array(it.length),Ve=new Float32Array(it.length/3*2),Ie=new A;for(let he=0;he<it.length;he+=3)Ve[he/3*2]=(Pe.ax==="x"?it[he+2]:it[he])/1.0667,Ve[he/3*2+1]=(6.123-it[he+1])/2.4,Ie.set(it[he],it[he+1],it[he+2]).applyMatrix4(P),Ie.toArray($e,he);let Be=new vn;Be.setAttribute("position",new Mn($e,3)),Be.setAttribute("uv",new Mn(Ve,2)),Be.computeVertexNormals();let Xe=new Ht(Be,pe[Pe.to]);Xe.castShadow=Xe.receiveShadow=!0,_.add(Xe)}console.log("SWAP",W.map(Pe=>Pe.q.length/9).join(" "))},lt=function(_,P=1){let E=i.restaurant.paint;return _.map=null,_.normalMap=null,_.roughnessMap=null,_.metalness=0,_.roughness=E.rough,_.color.set(E.col).multiplyScalar(P),_.userData.paint=1,_},fn=function(_,P){let E=_*9301+49297,O=()=>(E=(E*9301+49297)%233280)/233280,W=A,pe=new fi,G=P*.7,Z=.08+O()*.08,Te=new ci(.05,.075,G,14,48,!0),K=Te.attributes.position,Pe=[];for(let Ne=0;Ne<K.count;Ne++){let at=K.getY(Ne)+G/2,mt=1+.13*Math.pow(Math.abs(Math.sin(at*Math.PI/.075)),3);K.setX(Ne,K.getX(Ne)*mt+Z*Math.pow(at/G,2)),K.setZ(Ne,K.getZ(Ne)*mt),K.setY(Ne,at);let Wt=.75+.25*Math.abs(Math.sin(at*Math.PI/.075));Pe.push(.24*Wt,.18*Wt,.12*Wt)}Te.setAttribute("color",new dn(Pe,3)),Te.computeVertexNormals(),pe.add(new Ht(Te,new qn({vertexColors:!0,roughness:.95})));let it=new W(Z,G,0),$e=[],Ve=[],Ie=(Ne,at,mt,Wt)=>{$e.push(Ne.x,Ne.y,Ne.z,at.x,at.y,at.z,mt.x,mt.y,mt.z);for(let Nt=0;Nt<3;Nt++)Ve.push(...Wt)},Be=new qn({color:6978108,roughness:.7}),Xe=13+Math.floor(O()*4);for(let Ne=0;Ne<Xe;Ne++){let at=Ne/Xe*Math.PI*2+O()*.4,mt=Ne%4===0?.9:.35+O()*.35,Wt=P*(.42+O()*.12),Nt=new W(Math.cos(at),0,Math.sin(at)),De=it.clone(),Ze=De.clone().addScaledVector(Nt,Wt*.45).add(new W(0,Wt*mt*.6,0)),kt=De.clone().addScaledVector(Nt,Wt*(mt>.8?.55:.95)).add(new W(0,Wt*(mt>.8?.55:-.25+mt*.3),0)),oe=new wr(De,Ze,kt);pe.add(new Ht(new mo(oe,14,.009,5,!1),Be));let re=new W().crossVectors(Nt,new W(0,1,0)).normalize();for(let L=0;L<40;L++){let $=.12+L/40*.88,ee=oe.getPoint($),de=oe.getTangent($),ue=Wt*.34*Math.sin(Math.PI*Math.min(1,.15+$*.85))*(.85+.3*O());for(let fe of[-1,1]){let Le=re.clone().multiplyScalar(fe).addScaledVector(de,.45).add(new W(0,-.35-.35*$,0)).normalize(),V=new W().crossVectors(Le,de).normalize().multiplyScalar(.018),me=ee.clone().addScaledVector(Le,ue),_e=ee.clone().addScaledVector(Le,ue*.4).add(new W(0,.02,0)),Qe=.6+.35*O(),Ce=[.17*Qe,.38*Qe,.11*Qe];Ie(ee,_e.clone().add(V),me,Ce),Ie(ee,me,_e.clone().sub(V),[Ce[0]*.8,Ce[1]*.8,Ce[2]*.8])}}}let he=new vn;return he.setAttribute("position",new dn($e,3)),he.setAttribute("color",new dn(Ve,3)),he.computeVertexNormals(),pe.add(new Ht(he,new qn({vertexColors:!0,side:ei,roughness:.55}))),pe.traverse(Ne=>{Ne.isMesh&&(Ne.castShadow=Ne.receiveShadow=!0,Ne.material.clippingPlanes=ye,Ne.material.clipShadows=!0)}),pe},Jt=function(){if(!z)return;let{p:_,S:P}=z,E=z.cloud.hdr,[O,W]=Ut(),pe=Y.at>=0,G=w/100,Z=pe?Math.max(O,Y.list[Y.at].p[1]-2):0,Te=pe?G>=1?99:Z+(W-Z)*G*G:_i?W+.2:O+(W-O)*Math.max(.02,G);q.uLo.value=O,nt=Te,q.uTop.value=Math.min(W,O+4);{let Wt=_.scanOnly?O:O+(_.key==="kudu"?.2:.55);q.uZr.value.set(Wt,_.scanOnly?W-2:_.key==="kudu"?Wt+5.5:6.5)}S.constant=Te,U.value=Te,N.constant=-O;let K=_.axis,Pe=E.min[K]-.3,it=E.max[K]+.3,$e=_.scanOnly?-1e3:Pe+(it-Pe)*Q,Ve=[0,0,0];Ve[K]=1,q.uAxis.value.fromArray(Ve),q.uWipe.value=$e,q.uKeep.value=_.keep,T.normal.set(-Ve[0],-Ve[1],-Ve[2]),T.constant=$e;let Ie=te*Math.PI/180,Be=Math.cos(Ie),Xe=Math.sin(Ie),he=1e9,Ne=-1e9;for(let Wt of[E.min[0],E.max[0]])for(let Nt of[E.min[2],E.max[2]]){let De=Wt*Be+Nt*Xe;he=Math.min(he,De),Ne=Math.max(Ne,De)}let at=H>=100,mt=at?1e4:he+(Ne-he)*(.01+.99*H/100);q.uAxis2.value.set(Be,0,Xe),q.uSide.value=mt,ae.normal.set(-Be,0,-Xe),ae.constant=mt,e("cutV").textContent=pe&&G>=1?"All":(Te-(pe?Z:P.floor??0)).toFixed(1)+" m",e("sideV").textContent=at?"Off":(Ne-mt).toFixed(1)+" m",je=_.scanOnly||Q<.999||_.keep<20,Je.visible=je||jt<1,z.model&&(z.model.visible=Q>.001&&Y.at<0,z.model.visible&&z.secAt!==Te&&(z.secAt=Te,Un()),Cn(at||pe?null:mt,Be,Xe)),x=!0,Vs(),y()},Cn=function(_,P,E){let O=z;if(Lt++,_===null){O.sideG&&(O.sideG.visible=!1);return}let W=P+","+E+","+_;if(O.sideAt===W){O.sideG.visible=!0;return}let pe=Lt;g(()=>{if(z!==O||pe!==Lt)return;O.sideAt=W;let G=E,Z=-P,Te=Z*P-G*E,K=O.sideC;if(!K||K.dir!==P+","+E){let it=dt(O),$e=new Float32Array(it.length),Ve=new Nn,Ie=[1e9,1e9,1e9],Be=[-1e9,-1e9,-1e9];for(let Xe=0;Xe<it.length;Xe+=3){let he=it[Xe],Ne=it[Xe+1],at=it[Xe+2],mt=[he*G+at*Z,he*P+at*E,Ne*Te];for(let Wt=0;Wt<3;Wt++)$e[Xe+Wt]=mt[Wt],mt[Wt]<Ie[Wt]&&(Ie[Wt]=mt[Wt]),mt[Wt]>Be[Wt]&&(Be[Wt]=mt[Wt])}Ve.min.set(...Ie),Ve.max.set(...Be),K=O.sideC={dir:P+","+E,secT:$e,secB:Ve,secMesh:K&&K.secMesh,secCv:K&&K.secCv}}O.sideG||(O.sideG=new fi,O.sideG.matrixAutoUpdate=!1,O.model.add(O.sideG)),K.secMesh&&K.fresh!==!1&&K.secMesh.material.alphaMap&&K.secMesh.material.alphaMap.dispose(),K.fresh=!1;let{mesh:Pe}=At(K,_);Pe.material.clippingPlanes=[T,S,N,ie,J,se,Ee],Pe.visible=!0,Pe.parent!==O.sideG&&O.sideG.add(Pe),O.sideG.matrix.makeBasis(new A(G,0,Z),new A(P,0,E),new A(0,Te,0)),O.sideG.matrixWorldNeedsUpdate=!0,O.sideG.visible=!0,y()})},hi=function(){if(!z)return;let _=z.cloud,P=Pn(),E=Math.max(0,xi()-P);_.g.setDrawRange(0,P),_.g2.setDrawRange(0,Math.ceil(Math.min(P,_.real,16e5)/11));for(let O of ft.children){let W=Math.min(E,O.userData.n);O.geometry.setDrawRange(0,W),O.visible=W>0,E-=W}Jn()},Jn=function(){let _=innerWidth,P=innerHeight,E=Math.min(devicePixelRatio||1,t?2:1.75,t?Math.sqrt((tt.level>1?57e5:3e6)/(_*P)):9);(_!==An.w||P!==An.h||E!==An.d)&&(An={w:_,h:P,d:E},u.setPixelRatio(E),u.setSize(_,P,!1));let O=document.body.classList.contains("photo")?0:Math.min(.13,e("dock").offsetHeight/P*.5);if(I.aspect=_/P,I.setViewOffset(_,P,0,P*O,_,P),I.updateProjectionMatrix(),q.uAspect.value=_/P,q.uDpr.value=E,z){let W=z.cloud,pe=Pn();q.uPx.value=Yi*(Y.x>0?1.25:1)*z.S.size*l(Math.sqrt(W.real*(z.S.fill||1)*Ki/(pe+Vt())),.36,2)*P*E/(2*Math.tan(I.fov*Math.PI/360))}q.uGain.value=l(Math.pow(Yi,-.55),1,1.6),q.uAng.value=Yi*1.75*(6.2832/cr)*Math.min(1.6,1/Math.sqrt(Ki))*P*E/(2*Math.tan(I.fov*Math.PI/360)),rt.visible&&(rt.geometry.setDrawRange(0,rt.userData.n*Ki|0),D.geometry.setDrawRange(0,rt.userData.n*Ki/30|0));{let W=z?Math.min(Pn(),Bi)*z.share:Bi,pe=q.uR.value,G=pe/.42*(innerWidth<innerHeight?1.75:1.15),Z=P*E/(2*Math.tan(I.fov*Math.PI/360)),Te=_*E/2|0,K=P*E/2|0,Pe=Math.max(2.6,E*2.3);M.setSize(Te,K),j.material.uniforms.px.value.set(1/Te,1/K),q.uSoft.value=Pe,q.uAmp.value=8*Math.PI*(pe*.7/G*Z/2)**2/(W*Pe*Pe)}y()},Pi=function(_){let P=new Uint16Array(Bi*3),E=new Uint8Array(Bi*4).fill(200);for(let Z=0;Z<P.length;Z++)P[Z]=Math.random()*65535;let O=()=>new vn().setAttribute("position",new Mn(P,3,!0)).setAttribute("rgbl",new Mn(E,4,!0));Oe.geometry=O(),D.geometry=O(),D.geometry.setDrawRange(0,Bi/11|0),q.uSize.value.set(1,1,1),q.uLo.value=-9,q.uHi.value=nt=9,q.uSide.value=1e4,q.uWipe.value=-1e3;let W=_.mid||[0,0,0],pe=_.dist||20;q.uMid.value.fromArray(W),q.uR.value=pe*.42;let G=os({mid:W,dist:pe});C.target.copy(G.tgt),I.position.copy(G.pos).sub(G.tgt).multiplyScalar(1.12).add(G.tgt),C.maxDistance=pe*3,Je.visible=!0,Nr=Rn,Jn()},os=function(_){let P=_||z.S,E=new A(...P.mid),O=P.dist*(innerWidth<innerHeight?1.75:1.15),W=P.az??.7,pe=P.el??.72;return{pos:E.clone().add(new A(Math.sin(W)*Math.cos(pe),Math.sin(pe),Math.cos(W)*Math.cos(pe)).multiplyScalar(O)),tgt:E}},Vn=function(){let _=z.S,P=new A(..._.eye),E=new A(..._.look);return{pos:P,tgt:P.clone().add(E.sub(P).normalize().multiplyScalar(.6))}},vi=function(_,P){n&&(P=.01),On={p0:I.position.clone(),t0:C.target.clone(),p1:_.pos,t1:_.tgt,a:0,secs:P},C.enabled=!1},xs=function(_){_i=_,e("inside").setAttribute("aria-pressed",_),e("inside").textContent=_?z&&z.S.walk?"Fly high":"Go outside":z&&z.S.walk||"Go inside"},ui=function(_){C.autoRotate=_,e("spin").setAttribute("aria-pressed",_)},zi=function(_){Q=_,e("wipe").value=_*1e3,Jt()},Ji=function(_){let P=i[_];if(!P||_===ce)return;ce=_,(Ii()||Y.out)&&Jc(!0);for(let O of e("projects").children)O.setAttribute("aria-pressed",O.dataset.k===_);e("name").textContent=P.name,e("load").textContent="Loading "+P.name,e("load").classList.remove("off"),ti=0,bs=0,z&&z.model&&v.remove(z.model),z&&(k=null,zi(0),_i&&(xs(!1),vi(os(),1.4)));for(let O in Rt)delete Rt[O];let E=be[_]??={key:_,p:P,S:r[_]};E.ready??=gn(P.cloud,"cloud",O=>{ce===_&&(e("load").textContent=`Loading ${P.name}, ${(O/1e6).toFixed(1)} MB`)}).then(async O=>{E.cloud=await We(O,!0),E.S.fill&&nn(E.cloud,E.S.fill),an(E.cloud,E.S)}),E.ready.then(()=>{ce===_&&(bi=E)}).catch(O=>{console.error(O),delete be[_],ce===_&&(ce="",e("load").textContent=`${P.name} did not load. Tap its name to try again.`)})},Eo=function(_){let P=I.position.clone().sub(C.target),E=q.uR.value;bp(),z&&z!==_&&(z.cloud.g.dispose(),z.cloud.g2.dispose()),z=_;let{cloud:O,p:W,S:pe}=_,G=O.hdr;Oe.geometry=O.g,D.geometry=O.g2,q.uMin.value.fromArray(G.min),q.uSize.value.fromArray(G.max.map((Te,K)=>Te-G.min[K])),q.uMid.value.fromArray(pe.mid),q.uBig.value=pe.big||0,q.uR.value=pe.dist*.42,q.uWind.value.fromArray(pe.wind);{let Te=W.key==="kudu"?.35:500;ie.constant=-(G.min[0]-Te),J.constant=G.max[0]+Te,se.constant=-(G.min[2]-Te),Ee.constant=G.max[2]+Te}w=W.scanOnly?W.cut:30+.7*W.cut,H=100,te=W.axis===2?0:90,e("cut").value=w,e("side").value=100,e("wipeRow").hidden=!!W.scanOnly,xs(!1);for(let Te of q.uRip.value)Te.w=99;k=null,zi(0),q.uHi.value=nt;{let Te=_.cloud.P,[K,Pe]=Ut(),it=Math.min(O.n,2e4),$e=0;for(let Ve=0;Ve<it;Ve++){let Ie=G.min[1]+Te[Ve*3+1]/65535*(G.max[1]-G.min[1]);Ie>=K&&Ie<=nt&&$e++}_.share=Math.max(.1,$e/it)}let Z=os();tl(),C.target.copy(Z.tgt),I.position.copy(n?Z.pos:P.multiplyScalar(q.uR.value/E).add(Z.tgt)),Ci=Math.min(Ci,Tn[0]),hi(),n?(jt=1,ti=1):bs=Math.max(.6,3.8-(Rn-Nr)),Ur=Rn+6,e("load").classList.add("off"),Or(),yp(_),W.scanOnly||(e("wipe").disabled=!_.model,_.model?Qu(_):gp(_))},gp=function(_){_.modelP??=pt(_.key,_.cloud.hdr),_.modelP.then(P=>{Object.assign(_,P),z===_&&ce===_.key&&Qu(_)}).catch(P=>{console.error(P),_.modelP=null,z===_&&(e("la").textContent="Model did not load")})},Qu=function(_){v.add(_.model);let P=b.shadow.camera,{r:E,c:O}=_.box;P.left=P.bottom=-E,P.right=P.top=E,P.near=.5,P.far=E*3,P.updateProjectionMatrix(),b.target.position.copy(O),b.position.copy(O).add(new A(9,11,5).setLength(E*1.4)),e("la").textContent="3D design",e("wipe").disabled=!1,k=.5,Jt()},bp=function(){for(let _ of[...ft.children])_.geometry.dispose(),ft.remove(_);tt={level:0}},Or=function(){e("hdRow").hidden=!z.S.hd;for(let _ of e("detail").children)_.setAttribute("aria-pressed",+_.dataset.l===(tt.level||0));e("hdV").textContent=tt.msg||xp(Math.min(jc(),Tn[tt.level||0])*Ki)},Yc=function(_){!z||!z.S.hd||!tt.auto||(tt.level=_,tt.msg="",Ci=Tn[_],Zi=0,hi(),Or(),ed(_||!ft.children.length?Tn[_]:0))},Vs=function(){if(!Y.list)return;let _=Qi.geometry.attributes.vis,P=Y.to>=0?Y.to:Y.at,E=q.uAxis2.value;Y.list.forEach((O,W)=>{_.array[W]=P>=0?+(W!==P&&Y.list[P].near.includes(W)):+(Y.show&&O.p[1]<nt+.3&&O.p[0]*E.x+O.p[2]*E.z<q.uSide.value)}),_.needsUpdate=!0,y()},Mp=function(_,P){if(!Y.list||!Qi.visible)return-1;let E=1e9,O=-1,W=new A,pe=innerHeight/(2*Math.tan(I.fov*Math.PI/360));return Y.list.forEach((G,Z)=>{if(Qi.geometry.attributes.vis.array[Z]<.5)return;W.set(...G.p).applyMatrix4(I.matrixWorldInverse);let Te=-W.z;if(Te<.05)return;W.applyMatrix4(I.projectionMatrix);let K=Math.hypot((W.x+1)/2*innerWidth-_,(1-W.y)/2*innerHeight-P);K<Math.max(t?26:18,Math.min(48,.21*pe/Te)+6)&&K+Te*.15<E&&(E=K+Te*.15,O=Z)}),O},sd=function(){let _=z,P=Y.at,E=!!_&&!!_.S.deep&&P>=0&&Y.x>0;E&&(!Y.deep||Y.deep.i!==P)&&Y.deepAt!==P&&(Y.deepAt=P,Sp(_,P).then(W=>{if(z!==_||Y.at!==P){W.g.dispose(),W.g2.dispose(),Y.deepAt===P&&(Y.deepAt=-1);return}Y.deep&&(Y.deep.g.dispose(),Y.deep.g2.dispose()),Y.deep=W,rt.geometry=W.g,rt.userData.n=W.n,Y.deepAt=-1,y()}).catch(W=>{console.error(W),Y.deepAt===P&&(Y.deepAt=-2)}));let O=E&&!!Y.deep&&Y.deep.i===P;return(O!==rt.visible||O&&D.geometry!==Y.deep.g2)&&(rt.visible=O,q.uBack.value=O?1.05:1,D.geometry=O?Y.deep.g2:_?_.cloud.g2:D.geometry,Jn()),Oe.visible=ft.visible=!O||+e("cut").value<100||+e("side").value<100,!Ii()&&!Y.out&&Y.deep&&(Y.deep.g.dispose(),Y.deep.g2.dispose(),Y.deep=null,Y.deepAt=-1),E&&!O&&Y.deepAt===P},Zc=function(_){let P=Y.list[_],E=z.S.pano+P.f,O=Y.tex.get(E);if(O)return Y.tex.delete(E),Y.tex.set(E,O),O;for(O={t:null},Y.tex.set(E,O),nd(E).then(W=>{O.t=W,Y.tex.has(E)||W.dispose(),y()}).catch(W=>{console.error(W),Y.tex.delete(E),O.bad=!0});Y.tex.size>4;){let[W,pe]=Y.tex.entries().next().value;if(pe.t&&(pe.t===Yn.t0.value||pe.t===Yn.t1.value))break;Y.tex.delete(W),pe.t?.dispose()}return O},Ep=function(_){if(Y.to>=0||Y.out||_===Y.at)return;ui(!1),Y.at<0&&(Y.back={pos:I.position.clone(),tgt:C.target.clone()},document.body.classList.add("photo"),e("panoBar").hidden=!1,Jn()),Y.to=_,Y.m=0,Y.img=Zc(_),Yn.m.value=0;let P=wo(_),E=new A().subVectors(P,I.position);if(Y.at>=0)E.subVectors(C.target,I.position);else{let O=Y.list[_].l;E.set(Math.sin(O),-.06,-Math.cos(O))}E.normalize(),vi({pos:P,tgt:P.clone().addScaledVector(E,Gs)},Y.at>=0?.9:1.5),Vs(),y()},Jc=function(_){if(!(!Ii()||Y.out)){if(Y.at<0||_){Y.to=Y.at=-1,Y.m=0,$c(!1),Qc(_);return}Y.to=-1,Y.out=!0,Y.m=1,ui(!1),Yn.t1.value=Yn.t0.value,Yn.d1.value.copy(Yn.d0.value),Yn.on.value=0,Yn.m.value=1,Y.at=-1,$c(!1),el(),z&&Jt(),Vs(),y()}},Qc=function(_){Y.out=!1,ad(0),Yn.on.value=Yn.m.value=0,Hs.visible=!1,document.body.classList.remove("photo"),e("panoBar").hidden=!0,e("panoL").textContent="",I.fov=50,Jn(),z&&Jt(),Vs(),!_&&Y.back&&vi({pos:Y.back.pos,tgt:Y.back.tgt},1.3),Y.back=null},wp=function(){let _=Y.at>=0&&Y.x>0;if(Yn.k.value=Y.at>=0?1-Y.x:1,_){q.uWipe.value=-1e3,q.uHi.value=nt,q.uSweep.value=-999,q.uIn.value=0,q.uBig.value=6,Y.ovF!==I.fov&&(Y.ovF=I.fov,Jn());let P=sd(),E=Y.to>=0?null:P||tt.level&&tt.msg?"Adding points":"";E!==null&&e("panoL").textContent!==E&&(e("panoL").textContent=E)}else(rt.visible||Y.deep)&&sd(),Y.ov&&(q.uHi.value=nt,q.uBig.value=z.S.big||0,Y.ovF=0,Jt());Y.ov=_},$c=function(_){if(_&&!Y.kept)Y.kept=rd.map(P=>e(P).value),kr("cut",100),kr("side",100),kr("drift",0),kr("wind",0),kr("grain",Y.grain),q.uBlow.value=0;else if(!_&&Y.kept){let P=Y.kept;Y.kept=null,Y.grain=e("grain").value,rd.forEach((E,O)=>kr(E,P[O]))}},el=function(){let _=document.body.classList,P=Y.x>0&&Y.at+Y.to>-2&&!Y.out;_.toggle("ctl",P&&Y.ctl),e("ctlBtn").hidden=!P,e("ctlBtn").textContent=Y.ctl?"Hide controls":"Controls",e("ctlBtn").setAttribute("aria-expanded",Y.ctl)},ad=function(_){Y.x=_,e("fade").value=_*1e3,y(),el(),_>0&&!z.S.deep&&!Y.hd&&tt.auto&&!tt.level?(Y.hd=!0,Yc(1)):!_&&Y.hd&&Y.at<0&&(Y.hd===!0&&tt.level===1&&Yc(0),Y.hd=!1)},Tp=function(_){_s.res.value=u.domElement.height/(2*Math.tan(I.fov*Math.PI/360)),_s.dp.value=u.getPixelRatio(),_s.lo.value=innerWidth<700&&!Ii()?27:36;let P=jt>=1&&Y.list?1:0;if(_s.a.value!==P&&(_s.a.value=l(_s.a.value+(P?_:-_*4)*1.5),y()),Qi.visible=_s.a.value>0&&!!Y.list,Y.to>=0&&Y.at<0&&On){let E=I.aspect<1?76:62;I.fov=50+(E-50)*On.a*On.a,I.updateProjectionMatrix()}if(Y.to>=0){let E=Y.img;if(E.bad){e("panoL").textContent="That photo did not load",Y.at<0?(Y.to=-1,Qc()):Y.to=-1,Vs();return}if(e("panoL").textContent=E.t?"":"Loading photo",e("fadeRow").hidden=Y.at<0,E.t&&(!On||On.a>.45)&&(Yn.t1.value=E.t,Yn.d1.value.copy(vp(Y.to)),Y.m=Math.min(1,Y.m+_/.75),y(),Y.m>=1&&!On)){Yn.t0.value=E.t,Yn.d0.value.copy(Yn.d1.value),Yn.on.value=1,Y.at=Y.to,Y.to=-1,Y.m=0,$c(!0),Jt(),e("fadeRow").hidden=!1,Vs();for(let O of Y.list[Y.at].near.slice(0,2))Zc(O)}}else if(Y.out&&(Y.m=Math.max(0,Y.m-_/.55),y(),Y.m<=0)){Qc();return}if(Yn.m.value=Y.m,Hs.visible=Ii()||Y.out,Hs.visible)if(I.updateMatrixWorld(),Yn.iv.value.copy(I.matrixWorld).multiply(I.projectionMatrixInverse),Yn.asp.value=I.aspect,Y.to>=0){let E=wo(Y.to).project(I),O=I.position.distanceTo(wo(Y.to))<.7;Yn.c.value.set(O||E.z>1?0:l(E.x,-1,1),O||E.z>1?0:l(E.y,-1,1))}else Yn.c.value.set(0,0)},tl=function(){let _=_i||Ii();On=null,C.enabled=!0,C.minDistance=_?.02:.3,C.maxDistance=_?2.5:(z?z.S.dist:20)*3,C.minPolarAngle=Ii()?.7:0,C.maxPolarAngle=Ii()?3.1:_i?2.6:1.62,C.enablePan=!Ii(),_&&cd()},cd=function(){let _=C.target.clone().sub(I.position),P=_.length();if(!(P<1e-4)){if(_.divideScalar(P),Ii())Math.abs(P-Gs)>1e-4&&(I.fov=l(I.fov*P/Gs,26,85),I.updateProjectionMatrix(),I.position.copy(C.target).addScaledVector(_,-Gs));else if(Math.abs(P-Gs)>1e-4){let E=new A(_.x,0,_.z);(!On&&Ua.size>1||ld>Rn-.3)&&I.position.addScaledVector(E,(Gs-P)*4+(P-Gs))}Ii()&&Y.at>=0&&!On&&I.position.copy(wo(Y.at)),C.target.copy(I.position).addScaledVector(_,Gs)}},Ap=function(_,P){if(!z||jt<.6)return;let E=new Yt().multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse).elements,O=q.uMin.value.toArray(),W=q.uSize.value.toArray(),pe=z.cloud.P,G=_/innerWidth*2-1,Z=1-P/innerHeight*2,Te=I.aspect,K=Math.max(1,Math.floor(z.cloud.n/9e4)),Pe=1e9,it=null;for(let $e=0;$e<z.cloud.n;$e+=K){let Ve=O[0]+pe[$e*3]/65535*W[0],Ie=O[1]+pe[$e*3+1]/65535*W[1],Be=O[2]+pe[$e*3+2]/65535*W[2];if(Ie<q.uLo.value||Ie>q.uHi.value||on(Ve,Ie,Be))continue;let Xe=E[3]*Ve+E[7]*Ie+E[11]*Be+E[15];if(Xe<.1)continue;let he=((E[0]*Ve+E[4]*Ie+E[8]*Be+E[12])/Xe-G)*Te,Ne=(E[1]*Ve+E[5]*Ie+E[9]*Be+E[13])/Xe-Z,at=Math.hypot(he,Ne);if(at>.12)continue;let mt=Xe+at*z.S.dist*4;mt<Pe&&(Pe=mt,it=[Ve,Ie,Be])}it&&(q.uRip.value[il].set(...it,0),il=(il+1)%c)},hd=function(_){requestAnimationFrame(hd);let P=(_-si)/1e3,E=l(P,0,.05);if(si=_,document.hidden)return;Rn+=n?E*.25:E,q.uT.value=Rn,P<.5&&(jt>=1||!z)&&(Bs+=(P-Bs)*.1),z&&jt>=1&&!tt.level&&Bs>.037?++Zi>14&&Ci>3e5&&(Ci=Math.max(3e5,Math.min(Ci,z.cloud.n)*.7),Zi=0,hi()):Zi=Math.max(0,Zi-1),tt.level&&jt>=1&&!zs&&Bs>.11&&Ci>Tn[1]&&++Zi>12&&(Ci=Math.max(Tn[1],Ci*.8),Zi=0,hi());{let W=t&&Ua.size>0&&(Bs>.022||zs);W!==zs&&(zs=W,hi())}if(x&&_-m>(t?140:40)&&(x=!1,m=_,u.shadowMap.needsUpdate=!0),bi&&(!z||jt<=.02)){let W=bi;bi=null,jt=0,Eo(W)}if($t.depthWrite=jt>.55,ti>jt?jt=Math.min(1,jt+E/4):ti<jt?jt=Math.max(0,jt-E/(n?.2:1.5)):ti===0&&jt<=0&&!bi&&z&&ce===z.key&&bs>0&&(bs-=E,bs<=0&&(ti=1,!_i&&!On&&od<Nr&&vi(os(),4))),Je.visible=Y.at>=0?Y.x>0:je||jt<1,z&&z.model&&Y.at>=0&&(z.model.visible=!1),jt>=1&&z&&z.S.hd&&!tt.auto&&ce===z.key&&(tt.auto=!0,ed(Tn[0])),jt>=1&&Fr!==null&&(k=Fr,Fr=null),k!==null&&jt>=1){let W=k-Q;zi(n||Math.abs(W)<.004?k:Q+Math.sign(W)*Math.min(Math.abs(W),E*.22)),Q===k&&(k=null)}if(j.visible=jt<1&&Y.at<0,Oe.visible=ft.visible=jt>0,D.visible=!0,q.uG.value=jt,q.uMix.value=Math.min(1,q.uMix.value+E*1.6),q.uBlow.value+=((n?0:La)-q.uBlow.value)*Math.min(1,E*2),q.uIn.value+=((_i?1:0)-q.uIn.value)*Math.min(1,E*1.5),q.uHi.value+=(nt-q.uHi.value)*Math.min(1,E*4),z){let W=q.uSize.value.x,pe=q.uMin.value.x;if(!n){let G=(Rn-Ur)/4;q.uSweep.value=G>0?pe-1+(W+2)*G:-999,G>1&&(Ur=Rn+7)}}let O=0;if(q.uRip.value.forEach((W,pe)=>{W.w=Math.min(99,W.w+E),W.w<7&&(O=pe+1)}),q.uNR.value=O,On){On.a=Math.min(1,On.a+E/On.secs);let W=h(On.a);I.position.lerpVectors(On.p0,On.p1,W),C.target.lerpVectors(On.t0,On.t1,W),I.lookAt(C.target),y(),On.a>=1&&tl()}else C.dampingFactor=1-Math.exp(-E*(t?26:18)),C.panSpeed=_i?5:1,C.rotateSpeed=Ii()?-.24*I.fov/50:t?1:.7,C.update(E)&&y(),(_i||Ii())&&cd();if(Tp(E),wp(),!(!Je.visible&&f<=0)){if(f--,j.visible){let W=bt.geometry=Oe.geometry,pe=W.drawRange.count;W.setDrawRange(0,Math.min(pe,Bi)),u.setRenderTarget(M),u.setClearColor(0,0),u.clear(),u.render(R,I),u.setRenderTarget(null),u.setClearColor(329484),W.setDrawRange(0,pe)}u.render(v,I)}},s="scans/",e=_=>document.getElementById(_),t=matchMedia("(pointer:coarse)").matches||navigator.maxTouchPoints>1&&/Mac|iPad/.test(navigator.userAgent),n=matchMedia("(prefers-reduced-motion:reduce)").matches,i={restaurant:{key:"restaurant",paint:{col:"#626b61",rough:.5,fill:"0.86,0.8,0.7"},seats2:[{y:[.352,.69],c:"#c98a8f",s:"#ffd3d6",r:[[6.303,6.952,-.78,.41],[6.303,6.952,.41,1.6],[6.303,6.952,1.6,2.79],[6.303,6.952,2.79,3.98]]}],banq:{nook:{hideX:[-4.62,-.05,-4.3,-3.8,1.06,-1.185],fl:.15,pt:.25,st:.61,top:1.02,D:.63,base:.46,lean:.1,runs:[{ax:"z",w:-4.56,s:1,a:-4.2,b:-1.22,ca:1,cb:0},{ax:"x",w:-4.2,s:1,a:-4.56,b:-1.07,ca:1,cb:1},{ax:"z",w:-1.07,s:-1,a:-4.2,b:-2.22,ca:1,cb:0}]},booth:{fl:.19,pt:.3,st:.635,top:1.05,D:.62,base:.5,lean:.1,runs:[{ax:"x",w:-4.15,s:1,a:1.59,b:6.97,ca:1,cb:1},{ax:"z",w:1.59,s:1,a:-4.15,b:-2.14,ca:1,cb:0},{ax:"z",w:6.97,s:-1,a:-4.15,b:-1.4,ca:1,cb:0}]},rear:{hideX:[3.2,-.05,8.9,7,.9,13.65],fl:0,pt:.12,st:.44,top:.85,D:.68,base:.45,lean:.12,panel:.7,runs:[{ax:"x",w:9.124,s:1,a:4.3,b:6.8,ca:0,cb:1,D:.656,Db:.68},{ax:"z",w:6.8,s:-1,a:9.124,b:13.42,ca:1,cb:1,D:.68,Da:.656,Db:.74},{ax:"x",w:13.42,s:-1,a:3.463,b:6.8,ca:1,cb:1,D:.74,Da:.637,Db:.68},{ax:"z",w:3.463,s:1,a:12.08,b:13.42,ca:0,cb:1,D:.637,Db:.74}]}},booth:{seats:[],backs:[],seatY:[.38,.65],backY:[.65,1.03]},corr:{zone:[-5.3,-1,8.6,.5,3,11.3],floorY:.045,ceilY:2.535,hide:[[-4.72,0,9.335,-.07,3,10.6],[-3.72,0,8.85,-2.82,3,9.6],[-3.68,0,10.3,-2.82,3,10.95],[-.98,0,10.3,-.24,3,10.62],[-.36,0,9.52,-.09,3,10.42]],top:2.58,wall:"#56604a",trim:"#47513f",runs:[{ax:"x",a:-4.67,b:-.15,w0:9.32,w1:9.47,face:9.47,n:1,ops:[[-3.66,-2.88,1.95],[-1.93,-1.38,1.98],[-1.3,-.32,2.45]]},{ax:"x",a:-4.67,b:-.15,w0:10.45,w1:10.65,face:10.45,n:-1,back:1,ops:[[-3.62,-2.88,1.95,"swing"],[-.92,-.3,2,"door"]]},{ax:"z",a:9.3,b:10.65,w0:-.27,w1:-.15,face:-.27,n:-1,ops:[[9.58,10.35,2.02,"port"]]},{ax:"z",a:9.3,b:10.65,w0:-4.67,w1:-4.55,face:-4.55,n:1,ops:[]}],worktop:[-4.55,-3.95,.95,.99,9.47,10.45]},fx:{frameCol:"#d8cdb6",walls:[[-.99,-.94,0,2.6,10.575,11]],doors:[],wallLights:[[6.96,2.01,9.46,-1,0],[6.96,2.01,10.82,-1,0],[6.96,2.02,12.19,-1,0],[5.88,2.02,13.58,0,-1],[4.34,2,13.58,0,-1],[4.7,2.01,8.96,0,1],[6,2,8.96,0,1],[4.28,2.13,8.14,-1,0],[4.29,2.13,5.12,-1,0],[6.94,2.13,3.72,-1,0],[6.94,2.14,1.57,-1,0],[6.94,2.15,-.56,-1,0]],uplights:[[5.62,.84,9.04,0,1],[6.4,.84,9.05,0,1],[6.88,.88,9.57,-1,0],[6.88,.88,10.06,-1,0],[6.88,.88,11.19,-1,0],[6.88,.88,11.88,-1,0],[6.88,.88,12.55,-1,0],[6.88,.88,13.23,-1,0],[6.39,.88,13.51,0,-1],[5.73,.88,13.51,0,-1],[4.93,.88,13.5,0,-1],[4.18,.88,13.49,0,-1],[3.34,.84,13.32,1,0],[3.35,.84,12.63,1,0]],upPoints:[[5.9,1,9.3,1.4],[6.6,1,10.8,1.4],[6.6,1,12.6,1.4],[4.6,1,13.2,1.4]],downSpots:[[.02,2.33,11.74,5,.8],[.02,2.33,12.72,5,.8],[-3.64,1.95,-3.4,5,.75],[-2.79,1.95,-3.34,5,.75],[-1.9,1.95,-3.36,5,.75],[2.85,1.95,-3.23,5,.75],[3.64,1.95,-3.23,5,.75],[4.35,1.95,-3.23,5,.75],[5.04,1.95,-3.24,5,.75],[5.73,1.95,-3.24,5,.75]],glowPoints:[[-1.13,5.85,-1.66,5,4.5],[-1.12,2.12,-4.5,2.5,2.5],[1.2,2.12,-4.5,2.5,2.5]]},lights:{spots:[[-3.35,2.5,9.95,1],[-1.65,2.5,9.95,1],[-1.22,2.72,-.04,4],[4.14,2.74,.09,4],[4.55,2.74,.31,1],[-1.31,2.7,4.34,5],[5.09,2.56,10.63,4],[5.51,2.57,10.85,1],[5.79,2.77,-1.98,1],[5.77,2.76,1.47,1],[4.89,2.75,2.67,1],[3.12,2.72,7.36,1],[5.12,2.59,9.6,1],[5.17,2.59,11.81,1],[-.03,2.35,12.06,2],[-.25,2.36,12.74,2],[3.53,6.47,5.31,1],[1.81,6.47,5.33,1],[3.53,6.47,7.2,1],[1.85,6.47,7.19,1],[1.25,5.78,2.02,1]],up:[[3.77,2.9],[6.4,.3],[6.4,4.05],[6.31,2.18],[5.25,2.92],[2.55,-.91],[2.55,.28],[3.66,-.9],[3.55,.33],[4.77,-.84],[4.72,.37],[.46,2.55],[.46,1.71],[.12,-.6],[.1,.47],[.07,-1.7],[-1.27,-.58],[-1.85,-2.81],[-1.85,-1.65],[.05,-2.8]],pend:[[-3.64,2.07,-3.4],[-2.79,2.08,-3.34],[-1.9,2.07,-3.36],[2.85,2.09,-3.23],[3.64,2.09,-3.23],[4.35,2.1,-3.23],[5.04,2.12,-3.24],[5.73,2.12,-3.24]],wall:[[-1.12,2.24,-4.45],[1.2,2.24,-4.46]]},cushions:"restaurant.cushions.webp",floorTex:"restaurant.floors.b64.txt",floorFix:{tex:{oak:{w:4,h:2,rough:.55},stair:{w:2,h:1,rough:.5,xo:[[4.44,5.76],[5.74,6.92]]},gents:{w:1.2,h:1.2,rough:.6},ladies:{w:1.36,h:1.36,rough:.35},cloak:{w:.6,h:.6,rough:.75}},rules:[{box:[4.44,6.92,1.1,1.3,7.55,8.96],mats:["Stairwell | actual surveyed oak","Restaurant_Wall","Main floor | weathered pale oak boards"],ori:"H",tex:"oak"},{box:[4.44,5.76,-.05,.1,4.25,6.25],mats:["Stairwell | actual surveyed oak","Restaurant_Wall","Main floor | weathered pale oak boards"],ori:"H",tex:"oak"},{box:[4.44,5.76,.1,1.1,6.1,7.66],mats:["Stairwell | actual surveyed oak","Restaurant_Wall"],ori:"H",tex:"stair"},{box:[4.44,5.76,-.05,1.3,6.1,7.66],mats:["Stairwell | actual surveyed oak","Restaurant_Wall"],ori:"V",maxH:.3,tex:"stair"},{box:[5.74,6.92,1.1,3.7,3.7,7.76],mats:["Stairwell | actual surveyed oak"],ori:"any",tex:"stair"},{box:[-2.7,.85,3.55,3.9,-3.3,1.33],mats:["Restaurant_Wall","FF survey EXIST | FF floor surfaces (190, 182, 165)","Stairwell | actual surveyed oak"],ori:"H",tex:"gents"},{box:[.85,7.15,3.55,3.9,-3.3,1.3],mats:["Restaurant_Wall","Stairwell | actual surveyed oak","FF survey EXIST | FF floor surfaces (190, 182, 165)"],ori:"H",tex:"ladies"},{box:[.9,4.25,3.55,3.9,4.28,7.8],mats:["Cloakroom | actual surveyed carpet"],ori:"H",tex:"cloak"},{box:[-1.2,7.15,3.55,3.9,1,4.7],mats:["Restaurant_Wall","Stairwell | actual surveyed oak","FF survey EXIST | FF floor surfaces (190, 182, 165)"],ori:"H",tex:"oak"}],nosing:{col:"#efe6cf",at:[.015,.04],w:.008,flights:[{x:[4.44,5.76],z:[4.25,7.62],dir:1},{x:[5.74,6.92],z:[3.7,7.76],dir:-1}]}},palms:[[2.54,.52,1.02,.07],[1.11,.64,6.16,.07]],name:"Restaurant survey",sub:"Two floors, scanned and drawn by us. Slide from the LiDAR scan to the design.",cloud:"restaurant.p94.txt",glb:"restaurant.glb.webp",axis:2,floors:{g:[-.6,2.95],u:[3.05,6.6],all:[-.6,6.6]},start:"g",center:[1.2,0,3],dist:20,looseMax:99,keep:99,cut:78},paddington:{key:"paddington",name:"Paddington Square",sub:"LiDAR point cloud, about 52 by 54 m. Scan only.",cloud:"paddington.p94.txt",scanOnly:!0,axis:0,floors:{all:[-3.4,22]},start:"all",center:[0,0,0],dist:60,looseMax:99,keep:99,cut:100},kudu:{key:"kudu",name:"Little Kudu",sub:"Railway arch, Peckham. Slide from the LiDAR scan to our build model.",cloud:"kudu.p94.txt",glb:"kudu.glb.webp",axis:0,floors:{all:[-.2,6.6]},start:"all",center:[1.5,0,3.5],dist:19,looseMax:99,keep:99,cut:46,lights:{spots:[[3.2,2.15,2.7,1],[3.2,2.15,3.9,1],[3.2,2.15,5.1,1],[1.1,4.7,5.3,1],[.1,4.6,4.6,1],[4.6,2.25,3.2,1],[4.6,2.25,4.9,1]],pend:[[.44,3.75,3.1],[.44,3.2,3.1],[.44,2.75,3.1],[1.12,4.1,6.1],[1.12,2.9,6],[1.12,2.2,6]],wall:[[-1.82,2.5,1.95],[-1.82,2.5,3.45],[-1.82,2.5,4.95],[.4,2.1,1.25],[2.42,2.1,1.25]]}}},r={restaurant:{pano:s+"pano-restaurant/",deep:s+"depth-restaurant/",mid:[1.2,2,3.2],dist:25,eye:[1.6,1.6,7.2],look:[1.2,1.35,0],size:.017,fill:3,hd:[1,2,3,4,5,6,7].map(_=>`restaurant.d${_}.webp`),wind:[.93,.1,.35]},kudu:{mid:[.6,1,.8],dist:17,eye:[.1,1.7,1.5],look:[1.6,1.4,6.2],size:.017,fill:5,hd:[1,2,3,4,5,6].map(_=>`kudu.d${_}.webp`),wind:[.76,.1,-.64]},paddington:{pano:s+"pano-paddington/",deep:s+"depth-paddington/",size:.045,wind:[.76,.1,-.64],lo:-3.4,hi:22,cut:22},venue:{mid:[-1,2,1],dist:64,big:5,az:.64,el:.5,eye:[-2,1.6,12.4],look:[-12.8,2.8,-11.6],size:.062,hd:["venue.d1.webp"],wind:[.76,.1,-.64]},bedford:{mid:[-4,4,2],dist:128,big:5,walk:"Fly low",az:-2.79,el:.6,eye:[-14,12,-62],look:[-4,11.5,-20],size:.19,fill:2,wind:[.76,.1,-.64]}};Object.assign(i,{venue:{key:"venue",name:"Venue",sub:"LiDAR point cloud. Scan only.",cloud:"venue.webp",floors:{all:[-1.1,10.3]}},bedford:{key:"bedford",name:"Bedford Square",sub:"Drone photogrammetry point cloud. Scan only.",cloud:"bedford.webp",floors:{all:[-3.2,22]}}});for(let _ of["venue","bedford"])Object.assign(i[_],{scanOnly:!0,axis:0,start:"all",looseMax:99,keep:99,cut:100});let o={"restaurant-survey":"restaurant","little-kudu":"kudu","paddington-square":"paddington","venue":"venue","bedford-square":"bedford"};document.documentElement.classList.toggle("touch",t);let c=3,l=(_,P=0,E=1)=>Math.min(E,Math.max(P,_)),h=_=>_*_*(3-2*_);e("hint").textContent=t?"Drag to turn, pinch to zoom, tap a glass ball to step into a 360 photo.":"Drag to turn, scroll to zoom, click a glass ball to step into a 360 photo.";let u=new gc({canvas:e("c"),antialias:!t,powerPreference:"high-performance"});u.setClearColor(329484),u.localClippingEnabled=!0,u.shadowMap.enabled=!0,u.shadowMap.type=t?Nc:su,u.toneMapping=au,u.toneMappingExposure=1.1,u.shadowMap.autoUpdate=!1;let d=()=>{let _=0,P=0,E=0;return O=>{clearTimeout(E);let W=()=>{let G=performance.now();O(),_=performance.now(),P=_-G},pe=_+Math.max(40,P*4)-performance.now();pe<=0?W():E=setTimeout(W,pe)}},p=d(),g=d(),x=!1,m=0,f=4,y=()=>{f=Math.max(f,3)},v=new yr;v.environment=new va(u).fromScene(new qc,.04).texture,v.environmentIntensity=.16;let b=new Ra(16769728,.55);b.position.set(9,11,5),b.castShadow=!0,b.shadow.mapSize.set(t?1024:2048,t?1024:2048),b.shadow.bias=-4e-4,b.shadow.normalBias=.03,v.add(b,b.target),v.add(new Dc(16771538,1314314,.12));let I=new ri(50,1,.08,900),C=new Gc(I,u.domElement);Object.assign(C,{enableDamping:!0,dampingFactor:.3,autoRotate:!n,autoRotateSpeed:.45,rotateSpeed:t?1:.7,minDistance:.3,maxPolarAngle:1.62});let U={value:99},T=new ii(new A(-1,0,0),0),S=new ii(new A(0,-1,0),3),N=new ii(new A(0,1,0),1),ie=new ii(new A(1,0,0),0),J=new ii(new A(-1,0,0),0),se=new ii(new A(0,0,1),0),Ee=new ii(new A(0,0,-1),0),ae=new ii(new A(-1,0,0),1e4),ye=[T,S,N,ie,J,se,Ee,ae],ne={r:.012,join:.03,wallMin:.3,wallMax:.45,step:.03,line:.035,lineMin:1},st=new Ti({color:723723,alphaTest:.5,clippingPlanes:[T,ie,J,se,Ee,ae],polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),ln=0,Me=(_,P)=>Array.from({length:_},()=>new P),He=(..._)=>({value:new A(..._)}),Fe=_=>({value:_}),q={uMin:He(),uSize:He(),uMid:He(),uAxis:He(1,0,0),uAxis2:He(0,0,1),uWind:He(1,0,0),uZr:{value:new Re(0,3)},uR:Fe(8),uT:Fe(0),uG:Fe(0),uPx:Fe(1),uDpr:Fe(1),uLo:Fe(0),uHi:Fe(3),uTop:Fe(3),uCol:Fe(0),uPrev:Fe(0),uMix:Fe(1),uAmp:Fe(.2),uSoft:Fe(2),uSpark:Fe(.4),uDrift:Fe(.6),uBig:Fe(0),uAng:Fe(0),uGain:Fe(1),uBack:Fe(1),uAspect:Fe(1),uSweep:Fe(-99),uIn:Fe(0),uBlow:Fe(0),uWipe:Fe(-99),uKeep:Fe(99),uSide:Fe(999),uNR:Fe(0),uRip:{value:Me(c,Ln).map(_=>_.set(0,0,0,99))}},Gt=`
uniform vec3 uMin,uSize,uMid;uniform float uR,uT,uG,uPx,uDpr,uLo,uHi,uTop,uCol,uPrev,uMix,uSpark,uDrift,uAspect,uReach,uSweep,uIn,uBlow,uWipe,uKeep,uSide;uniform vec3 uAxis,uAxis2,uWind;uniform vec2 uZr;uniform int uNR;uniform float uAmp,uSoft,uBig,uAng,uBack,uGain;
uniform vec4 uRip[${c}];
attribute vec4 rgbl;varying vec4 vC;varying float vF;
vec3 hash3(vec3 p){p=fract(p*vec3(443.897,441.423,437.195));p+=dot(p,p.yzx+19.19);return fract((p.xxy+p.yzz)*p.zyx);}
vec3 rainbow(float t){t=clamp(t,0.,0.9999)*12.;vec3 c[13];c[0]=vec3(1.,.08,.16);c[1]=vec3(1.,.3,.08);c[2]=vec3(1.,.52,.05);c[3]=vec3(1.,.76,.06);c[4]=vec3(1.,.95,.1);c[5]=vec3(.78,1.,.12);c[6]=vec3(.42,1.,.2);c[7]=vec3(.12,1.,.5);c[8]=vec3(.05,1.,.85);c[9]=vec3(.1,.75,1.);c[10]=vec3(.3,.42,1.);c[11]=vec3(.68,.24,1.);c[12]=vec3(1.,.12,.72);
 int k=int(floor(t));float f=smoothstep(0.,1.,t-float(k));vec3 a=c[0],b=c[1];for(int n=0;n<12;n++){if(n==k){a=c[n];b=c[n+1];}}return mix(a,b,f);}
vec3 pal(float k,vec3 c,float t){
  if(k<.5)return pow(c,vec3(.85))*1.05;
  if(k<1.5)return rainbow(t);
  float l=dot(c,vec3(.3,.6,.1));if(k>2.5)return vec3(1.,.95,.86)*(.12+1.15*pow(l,.8));
  return mix(vec3(.04,.2,.75),vec3(.6,.9,1.),clamp(l*.9+t*.25,0.,1.))*(.45+l);
}
/* opening shape: a round mass of silk that spirals in on itself. Nested round sheets of fibre spin, each about its own leaning axis,
   and sink steadily from the skin to the light in the middle, where they fade and start again outside; the whole ball tumbles.
   The sheets are thick and dark in places and torn open in others: veil() says how open one is in a direction. */
mat3 tumble(){float a=uT*.62+.9,b=uT*.47+.4;float c=cos(a),s=sin(a),e=cos(b),f=sin(b);return mat3(1.,0.,0.,0.,c,s,0.,-s,c)*mat3(e,f,0.,-f,e,0.,0.,0.,1.);}
float veil(vec3 d,float j,float o){float a=atan(d.z,d.x)+uT*(1.7-o)+d.y*(1.6+o);
  vec3 e=vec3(cos(a)*length(d.xz),d.y,sin(a)*length(d.xz))*1.9+o*7.;e+=.7*sin(e.zxy*1.7+uT*.6);
  float v=sin(e.x*1.6+1.)*sin(e.y*1.9)+sin(e.y*1.3+2.)*sin(e.z*1.7)+.45*sin(e.x*4.1+e.y*3.)*sin(e.z*3.7)+.35*sin(a*3.+d.y*9.);
  return smoothstep(-.5,.22,v+j*.3);}
void silk(vec3 h,out vec3 pos,out float lum){
  float id=float(gl_VertexID),st=floor(id/96.),w=(mod(id,96.)+h.x)/96.;
  vec3 q=hash3(vec3(st*.0137,st*.00171,st*.0731)+.31),q2=hash3(q.yzx*9.1+.17);
  float core=step(q2.y,.09),spray=step(.95,q2.y);
  float n=floor(q.z*3.),f=fract((n+uT*.42)/3.),s=1.-.74*f,age=smoothstep(0.,.13,f)*smoothstep(1.,.8,f);   /* the sheet's way in */
  float len=.9+1.9*q2.z,g=n*2.4+floor((n+uT*.42)/3.)*1.7,y0=(q.x*2.-1.)*.985,y=y0+(w-.5)*len*.22*(1.-y0*y0),r=sqrt(max(1.-y*y,0.));
  float a=q.y*6.2832-uT*(2.1+1.3/(s+.12))+w*len+y*1.3;                  /* wound tighter and faster further in */
  vec3 p=vec3(r*cos(a),y,r*sin(a));float lx=.75*sin(g+uT*.23),lz=.75*cos(g*1.3+uT*.19);
  p.yz=mat2(cos(lx),sin(lx),-sin(lx),cos(lx))*p.yz;p.xy=mat2(cos(lz),sin(lz),-sin(lz),cos(lz))*p.xy;
  vec3 d=p;p*=s+(q2.x*q2.x-.4)*.1+(h.y-.5)*.03;
  p*=1.+.14*sin(d.x*2.3+uT*.9+sin(d.y*2.+uT*.7))+.1*sin(d.z*3.1-d.y*2.2+uT*1.3);p.y*=.92;
  p+=spray*w*w*(normalize(vec3(-d.z,.3*(q.z-.5),d.x)+1e-4)*.8+d*.3)*(.4+q2.x)*s;
  vec3 cd=normalize(q-.5+1e-3);float ca=w*3.2-uT*(4.+3.*q.z);
  p=mix(p,vec3(cd.x*cos(ca)-cd.z*sin(ca),cd.y,cd.x*sin(ca)+cd.z*cos(ca))*.42*pow(q2.z,1.3),core);
  mat3 M=tumble();float K=uR*1.04;pos=uMid+M*p*K-vec3(0.,uR*.1,0.);lum=0.;
#if defined(SILK)||defined(STAR)
  vec3 v=normalize((cameraPosition-uMid)*M/K-p);
  float beat=.8+.26*sin(uT*2.1)+.16*sin(uT*4.7+1.),l2=dot(p,p),j=q2.x-.5;
  float open=veil(d,j,n*.23);
  float own=mix(.05,1.,open)*(.55+.9*q2.z*q2.z)*mix(1.,.6,spray)*age;
  /* the sheets that stand between this fibre and the eye */
  float B=dot(p,v),D=B*B-l2,hide=1.;
  for(float m=0.;m<3.;m++){float fm=fract((m+uT*.42)/3.),R=(1.-.74*fm)*1.01,am=smoothstep(0.,.13,fm)*smoothstep(1.,.8,fm),t=D+R*R;
    if(m==n||t<=0.)continue;t=sqrt(t);if(l2>R*R&&B>0.)continue;                                  /* outside it, looking away */
    if(l2<R*R)hide*=mix(1.,mix(.12,1.,veil(normalize(p+v*(t-B)),j*.6,m*.23)),am);
    else hide*=mix(1.,mix(.12,1.,veil(normalize(p+v*(-t-B)),j*.6,m*.23)*veil(normalize(p+v*(t-B)),j*.6,m*.23)),am);}
  if(B<0.&&D+s*s>0.)hide*=mix(1.,mix(.12,1.,veil(normalize(p+v*(sqrt(D+s*s)-B)),j*.6,n*.23)),age);   /* its own near side */
  lum=mix(beat*(.02+.95/(.14+2.7*l2))*own,beat*3.4*(.3+q2.x)*exp(-14.*l2),core)*hide;
#endif
}
void main(){
  vec3 home=uMin+position*uSize,h=hash3(position*7.31+.137),h2=hash3(h.zxy+position.yzx*3.7);
  gl_Position=vec4(2.,2.,2.,1.);gl_PointSize=0.;vC=vec4(0.);vF=0.;
  if(home.y<uLo||home.y>uHi||dot(home,uAxis2)>uSide)return;
  /* scan / design sweep: one clean plane. Scan higher than uKeep has no model behind it, so it stays, dimmed */
  float ahead=dot(home,uAxis)-uWipe,shade=1.;if(ahead<0.){if(home.y<uKeep)return;shade=.55;}
  float line=ahead<0.||home.y>uKeep?0.:exp(-ahead*ahead/.0008),spray=ahead<0.||home.y>uKeep?0.:exp(-ahead*2.8);

  /* each point sets off at its own moment, the lowest first, and spirals into place */
  float k=clamp(uG*1.9-(.55*h2.y+.35*clamp((home.y-uLo)/(uTop-uLo),0.,1.)),0.,1.);k=k*k*(3.-2.*k);
  vec3 s=home;float lum=0.;if(k<1.)silk(h,s,lum);
  vec3 p=mix(s,home,k);float mid=4.*k*(1.-k);
  p+=mid*uR*.09*vec3(sin(p.y*1.3+uT+h.x*3.),cos(p.x*1.1+uT*.8),cos(p.z*1.2-uT));

  /* shimmer in place, plus a few motes that lift off and float up */
  p+=uDrift*.012*sin(uT*(.6+h*1.4)+h2*6.2832);
  float mote=step(.985,h2.z)*k*min(uDrift,1.5),life=fract(uT*(.04+.05*h.y)+h.z);
  p+=mote*life*vec3(sin(uT*.5+h.x*9.)*.35,1.1,cos(uT*.4+h.y*9.)*.35);

  /* wind: the far side of the scan wears away and streams off like sand */
  vec3 wind=uWind;float side=dot(home-uMid,wind)/uR+(h2.x-.5)*.35+sin(home.y*2.+home.z*.9)*.06;
  float wear=smoothstep(.75-uBlow*1.05,1.35-uBlow*.7,side)*min(uBlow*1.6,1.)*(1.-uIn)*k,gone=0.;
  if(h.y<wear){gone=fract(uT*(.035+.05*h2.y)+h.z);float go=gone*gone*uR*(.5+1.9*h2.y);
    p+=wind*go+vec3(sin(go*.8+h.x*6.+uT*.4),sin(go*.6+uT*.5+h.z*6.)*.8,cos(go*.7+h.y*6.))*go*.13;}

  /* tapped pulses: a shell of light that travels through the room */
  float glow=0.;
  for(int i=0;i<uNR;i++){vec3 d=p-uRip[i].xyz;float l=length(d),q=(l-uRip[i].w*uR*.5)/(uR*.07),b=exp(-q*q)*exp(-uRip[i].w*.7);p+=(d/max(l,.01)+vec3(0.,.8,0.))*b*uR*.045*(.4+h.x);glow+=b*1.5;}
  /* the scanner's line passing over now and then */
  float sw=(p.x-uSweep)/(uR*.02);glow+=.75*exp(-sw*sw)*k;

  vec4 mv=modelViewMatrix*vec4(p,1.);
#if !defined(STAR)&&!defined(NEAR)
  mv.xyz*=uBack;
#endif
vec4 clip=projectionMatrix*mv;
  if(clip.w<.05)return;
  clip=projectionMatrix*mv;if(-mv.z<.06)return;

  float t=clamp((home.y-uZr.x)/(uZr.y-uZr.x),0.,1.);
  vec3 c=mix(pal(uPrev,rgbl.rgb,t),pal(uCol,rgbl.rgb,t),uMix);
  float near=smoothstep(.1,.7,-mv.z);
  float far=mix(1.,mix(1.25,.3,smoothstep(1.,uR*1.5,-mv.z)),uIn);
  float px=uPx/-mv.z*(.75+.5*h.z);
#ifdef NEAR
  c*=uGain;px=uAng*(.8+.4*h.z)*pow(length(mv.xyz)/-mv.z,1.5);
#endif

  float tw=pow(.5+.5*sin(uT*(.7+2.6*h.y)+h2.x*6.2832),18.);
#ifdef STAR
  float e=uSpark*(tw*(.4+1.3*h.z*h.z*h.z)+min(glow,1.)*.42*(.3+h.x)+mid*.22+spray*.5*step(.6,h.x)*(.4+.6*sin(uT*3.+h2.y*6.28)));
  e=mix(uSpark*tw*lum*.8,e,k);if(e<.02)return;
  vF=smoothstep(.35,1.,e);
  gl_PointSize=clamp(px*3.+uDpr*8.,uDpr*6.,uDpr*22.)*(.4+.9*min(e,1.3));
  vC=vec4(mix(c,vec3(1.),.35)+vec3(.1,.16,.26)*min(glow,1.),min(e,1.)*near);
#else
  gl_PointSize=clamp(px,max(1.,uDpr*.55),uDpr*(mix(4.5,3.2,uIn)+uBig))*(1.-.3*gone);
  if(gone>.55+.45*h2.x)return;
  c=mix(c,vec3(.35,.75,1.)*1.5,line)*shade;
  float solid=smoothstep(.45,.9,k);
  vC=vec4(c*far*(1.-.55*gone)*(.72+.28*k)*(uBig>0.?.95:.7+.35*h2.x)+(c*.6+vec3(.08,.18,.34))*min(glow,1.2)*.75,1.);
  /* silk is light added up fibre by fibre in a separate soft picture (SILK); points turn solid as they land */
#ifdef SILK
  if(solid>=1.){gl_Position=vec4(2.,2.,2.,1.);return;}gl_PointSize=uSoft;vC=vec4(mix(vec3(.93,.96,1.)*lum,c*.55,smoothstep(.1,.8,k))*uAmp*(1.+glow)*(1.-solid),0.);
#else
  if(solid<=0.){gl_Position=vec4(2.,2.,2.,1.);return;}vC*=solid;
#endif
  if(near<h.x)return;
#endif
  gl_Position=clip;
}`,sn=`varying vec4 vC;varying float vF;
void main(){vec2 d=gl_PointCoord-.5;float r=length(d);
#ifdef STAR
  float core=exp(-r*r*70.),halo=.28*exp(-r*r*18.),x=abs(d.x),y=abs(d.y);
  float flare=(exp(-y*46.-x*7.)+exp(-x*46.-y*7.))*.65*vF;
  float v=(core+halo+flare)*smoothstep(.5,.3,r);gl_FragColor=vec4(vC.rgb*v*vC.a,1.);
#else
  if(r>.5)discard;gl_FragColor=vec4(vC.rgb*mix(1.6-3.2*r,1.,vC.a),vC.a);
#endif
}`,$t=new mi({uniforms:q,vertexShader:Gt,fragmentShader:sn,transparent:!0,blending:Ca,blendSrc:Ir,blendDst:la}),wn=new mi({uniforms:q,vertexShader:Gt,fragmentShader:sn,defines:{STAR:1},blending:ca,transparent:!0,depthWrite:!1}),we=(_,P)=>{let E=new Er(_,P);return E.frustumCulled=!1,E},Oe=we(new vn,$t),D=we(new vn,wn),ft=new fi,ke=new mi({uniforms:q,vertexShader:Gt,fragmentShader:sn,defines:{NEAR:1},transparent:!0,blending:Ca,blendSrc:Ir,blendDst:la}),rt=we(new vn,ke);rt.visible=!1,D.renderOrder=9;let Je=new fi;Je.visible=!1,Je.add(Oe,ft,rt,D),v.add(Je);let tn=new mi({uniforms:q,vertexShader:Gt,fragmentShader:sn,defines:{SILK:1},transparent:!0,depthTest:!1,depthWrite:!1,blending:Ca,blendSrc:Ir,blendDst:Ir}),bt=we(Oe.geometry,tn),R=new yr;R.add(bt);let M=new fs(4,4,{type:Dr,depthBuffer:!1,generateMipmaps:!0,minFilter:es}),j=new Ht(new Ls(2,2),new mi({uniforms:{t:{value:M.texture},px:{value:new Re}},depthTest:!1,depthWrite:!1,transparent:!0,blending:Ca,blendSrc:Ir,blendDst:ru,vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 u;uniform sampler2D t;uniform vec2 px;
vec3 at(vec2 o,float l){return textureLod(t,u+o*px,l).rgb;}
vec3 wide(float l){float s=exp2(l);return (at(vec2(s,s),l)+at(vec2(-s,s),l)+at(vec2(s,-s),l)+at(vec2(-s,-s),l))*.25;}
void main(){vec3 c=at(vec2(0.),0.)*.4+(at(vec2(1.,0.),0.)+at(vec2(-1.,0.),0.)+at(vec2(0.,1.),0.)+at(vec2(0.,-1.),0.))*.15;
  c=c*.8+wide(2.)*.12+wide(4.)*.07+wide(5.)*.06+wide(6.)*.05;
  c=max(c-.004,0.);gl_FragColor=vec4(pow(c/(c+.6),vec3(1.35))*1.08,1.);}`}));j.frustumCulled=!1,j.renderOrder=8,j.visible=!1,v.add(j);let ce="",z=null,be={},Rt={},xt=_=>_[0]===31&&_[1]===139?new Response(new Blob([_]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer():_.buffer;async function gn(_,P,E){let O=await fetch(s+_);if(!O.ok&&_.endsWith(".webp"))return gn(_.slice(0,-5)+".p94.txt",P,E);if(!O.ok)throw new Error(_+" "+O.status);let W=O.body.getReader(),pe=[],G=0;for(;;){let{done:Ve,value:Ie}=await W.read();if(Ve)break;pe.push(Ie),G+=Ie.length,E&&E(G),P==="model"&&(Rt[_]=G,ct())}if(_.endsWith(".webp")){let Ve=await createImageBitmap(new Blob(pe,{type:"image/webp"}),{colorSpaceConversion:"none",premultiplyAlpha:"none"}),Ie=Kc(Ve,Ve.width,Ve.height);Ve.close();let Be=Ie[0]|Ie[1]<<8|Ie[2]<<16|Ie[4]<<24,Xe=new Uint8Array(Be);id.c.width=1;for(let he=0,Ne=8;he<Be;Ne+=4)Xe[he++]=Ie[Ne],Xe[he++]=Ie[Ne+1],Xe[he++]=Ie[Ne+2];return xt(Xe)}let Z=new Uint8Array(G),Te=0;for(let Ve of pe)Z.set(Ve,Te),Te+=Ve.length;let K=0,Pe=0;for(;Z[K]!==10;)Pe=Pe*10+Z[K++]-48;K++;let it=Math.ceil(Pe/9),$e=new Uint8Array(it*9);for(let Ve=0,Ie=0;Ve<it;Ve++){let Be=0,Xe=0,he=0;for(let Ne=0;Ne<11;Ne++)he=he*94+Z[K++]-33,Xe=Xe*94+(he>>>24),he&=16777215,Be=Be*94+(Xe>>>24),Xe&=16777215;$e[Ie++]=Be>>16,$e[Ie++]=Be>>8,$e[Ie++]=Be,$e[Ie++]=Xe>>16,$e[Ie++]=Xe>>8,$e[Ie++]=Xe,$e[Ie++]=he>>16,$e[Ie++]=he>>8,$e[Ie++]=he}return xt($e.slice(0,Pe))}async function We(_,P){let E=new DataView(_).getUint32(0,!0),O=JSON.parse(new TextDecoder().decode(new Uint8Array(_,4,E))),W=O.n,pe=4+E;if(O.box)return $u(_,{n:W,min:O.box[0],max:O.box[1]});let G=new Uint16Array(_,pe,W*3),Z=new Uint8Array(_,pe+W*6,W*4);if(P){let Te=1234567;for(let K=W-1;K>0;K--){Te=Math.imul(Te,1664525)+1013904223>>>0;let Pe=Math.floor(Te/4294967296*(K+1));for(let it=0;it<3;it++){let $e=G[K*3+it];G[K*3+it]=G[Pe*3+it],G[Pe*3+it]=$e}for(let it=0;it<4;it++){let $e=Z[K*4+it];Z[K*4+it]=Z[Pe*4+it],Z[Pe*4+it]=$e}}}return Mt(G,Z,W,O)}let St=.1,yn=1.2,hn=67108864;async function pt(_,P){let E=i[_],O=gn(E.glb,"model"),W=E.cushions?gn(E.cushions,"model"):null,pe=E.floorTex?fetch(s+E.floorTex).then(oe=>oe.ok?oe.json():null).catch(()=>null):null;W&&W.catch(()=>{});let G=await O,Z=new Wc;Z.setMeshoptDecoder(mp);let K=(await new Promise((oe,re)=>Z.parse(G,"",oe,re))).scene,Pe=[],it=new Yt,$e=new A,Ve=new Nn;K.updateMatrixWorld(!0),K.traverse(oe=>{if(oe.isMesh){oe.castShadow=oe.receiveShadow=!0;for(let re of[].concat(oe.material))if(re.transparent||(re.side=ei),/wallpaper|mural|skirting|tile|Tile|photo|sign|plate|faceplate|switch|Decor|dado|baffle|recess|trim|grille/i.test(re.name)&&(re.polygonOffset=!0,re.polygonOffsetFactor=-1,re.polygonOffsetUnits=-2),re.clippingPlanes=ye,re.clipShadows=!0,re.map&&(re.map.anisotropy=4),/pendant|downlight|lamp|light recess|chandelier|sconce|bulb|lens/i.test(re.name)&&!/oak|cabinet/i.test(re.name)){re.emissive=new Ot(16757596),re.emissiveIntensity=.6,oe.geometry.computeBoundingBox(),Ve.copy(oe.geometry.boundingBox);let L=oe.isInstancedMesh?oe.count:1;for(let $=0;$<L;$++)Ve.getCenter($e),oe.isInstancedMesh&&(oe.getMatrixAt($,it),$e.applyMatrix4(it)),$e.applyMatrix4(oe.matrixWorld),Pe.push($e.clone())}}});let Ie=[];for(let oe of Pe)Ie.some(re=>re.distanceTo(oe)<1.2)||Ie.push(oe);for(let oe of E.lamps||[])Ie.push(new A(...oe));let Be=new fi;if(E.lights){let L=0;for(let[$,ee,de,ue]of E.lights.spots){if(L++>=99)break;let fe=new rr(16761470,6+3*Math.min(ue||1,5),7,.72,.85,1.6);fe.position.set($,ee-.05,de),fe.target.position.set($,ee-3,de),Be.add(fe,fe.target)}for(let[$,ee]of E.lights.up||[]){let de=new rr(16765600,5,3.6,1.15,.9,1.4);de.position.set($,5.98,ee),de.target.position.set($,3,ee),Be.add(de,de.target)}for(let[$,ee,de]of E.lights.pend){if(L++>=99)break;let ue=new ji(16757866,4.5,4.5,1.7);ue.position.set($,ee-.15,de),Be.add(ue)}for(let[$,ee,de]of E.lights.wall){if(L++>=99)break;let ue=new ji(16757866,2.6,3.2,1.8);ue.position.set($,ee,de),Be.add(ue)}K.traverse($=>{if($.isMesh)for(let ee of[].concat($.material))/Fixture_Ivory|Pendant_Wicker|recessed baffle|light recess|Cabinet10_Light/.test(ee.name)&&(ee.emissive=new Ot(16762506),ee.emissiveIntensity=/Wicker/.test(ee.name)?.9:1.6)})}else for(let oe of Ie.slice(0,14)){let re=new ji(16758896,7,6,1.6);re.position.copy(oe).add(new A(0,-.3,0)),Be.add(re)}if(K.add(Be),E.key==="restaurant"&&K.traverse(oe=>{if(oe.isMesh)for(let re of[].concat(oe.material))/^(Restaurant_Wall|Cabinet10_Green|Cupboard \| |Facade024 \| deep green paint|FF survey SURVEY \| FF unverified \((75, 68, 64|83, 74, 68|94, 84, 78)\)|FF survey EXIST \| FF doors and architraves)/.test(re.name)&&lt(re),/unverified \((83, 74, 68|94, 84, 78)\)/.test(re.name)&&re.color.set("#6b615b"),/^Upstairs WCs \| leopard/.test(re.name)&&(re.userData.paint=.8,re.userData.mute=.42),/^Cloakroom \| off-white plaster/.test(re.name)&&(re.map=null,re.normalMap=null,re.color.set("#a9a496"),re.userData.paint=.8),/^WC \| (ceiling white|warm ceiling paint)/.test(re.name)&&(re.map=null,re.color.set("#b9ac9b"),re.userData.paint=1.6),re.name==="Central island | existing peach velvet"&&re.color.setRGB(1,.4,.185),re.name==="Central island | peach tuft button"&&re.color.setRGB(.65,.205,.087)}),E.key==="restaurant"&&Ae(K),E.cushions){let oe=await W,re=new DataView(oe).getUint32(0,!0),L=JSON.parse(new TextDecoder().decode(new Uint8Array(oe,4,re))),$=4+re,ee=$+L.nv*6+(L.nv*6%4?2:0),de=new Uint16Array(oe,$,L.nv*3),ue=new Uint16Array(oe,ee,L.nf*3),fe=L.min,Le=L.max.map((ve,xe)=>ve-fe[xe]),V=new gi({color:new Ot("#c48f77"),roughness:.82,sheen:1,sheenRoughness:.45,sheenColor:new Ot("#ffd0b8")}),me=V.clone();me.color.set("#a5a383"),me.sheenColor.set("#dfe2b8"),me.clippingPlanes=ye,me.clipShadows=!0,V.clippingPlanes=ye,V.clipShadows=!0;let _e=0,Qe=0;for(let[ve,xe]of L.parts){let Ue=new Float32Array(ve*3);for(let _t=0;_t<ve*3;_t++)Ue[_t]=fe[_t%3]+de[_e*3+_t]/65535*Le[_t%3];let Ke=new vn;Ke.setAttribute("position",new Mn(Ue,3)),Ke.setIndex(new Mn(ue.slice(Qe*3,(Qe+xe)*3),1)),Ke.computeVertexNormals(),Ke.computeBoundingBox();let qe=new Ht(Ke,(Ke.boundingBox.min.z+Ke.boundingBox.max.z)/2<3.6?me:V);qe.castShadow=qe.receiveShadow=!0,K.add(qe),_e+=ve,Qe+=xe}let Ce=new gi({color:16777215,roughness:.7,sheen:1,sheenColor:new Ot("#d8cbb0")});Ce.clippingPlanes=ye;let Ye=new Sr(new po(.011,10,6),Ce,L.buttons.length),ze=new Wn;L.buttons.forEach((ve,xe)=>{let Ue=new A(...L.bn[xe]);ze.position.set(...ve).addScaledVector(Ue,.003),ze.quaternion.setFromUnitVectors(new A(0,1,0),Ue),ze.scale.set(1,.45,1),ze.updateMatrix(),Ye.setMatrixAt(xe,ze.matrix),Ye.setColorAt(xe,new Ot(ve[2]<3.6?"#7d7b60":"#9a6552"))}),Ye.castShadow=!0,K.add(Ye),K.traverse(ve=>{ve.isMesh&&/^Central island \| (existing peach velvet|peach tuft button)$/.test([].concat(ve.material)[0].name)&&(ve.visible=!1)})}let Xe=(oe,re,L)=>{let $=new A;K.traverse(ee=>{if(!ee.isMesh||ee.isInstancedMesh||re&&!re.test([].concat(ee.material)[0].name))return;let de=ee.geometry;de.computeBoundingBox();let ue=de.boundingBox.clone().applyMatrix4(ee.matrixWorld);if(!oe.some(Ce=>Ce.intersectsBox(ue)))return;let fe=de.attributes.position,Le=de.index,V=Le?Le.count/3:fe.count/3,me=-1e9,_e=Ce=>($.fromBufferAttribute(fe,Ce).applyMatrix4(ee.matrixWorld),me=Math.max(me,$.y),oe.some(Ye=>Ye.containsPoint($))),Qe=(Ce,Ye,ze)=>(me=-1e9,_e(Ce)&&_e(Ye)&&_e(ze)&&!(L&&me<L));if(Le){for(let Ce=0;Ce<V;Ce++){let Ye=Le.getX(3*Ce),ze=Le.getX(3*Ce+1),ve=Le.getX(3*Ce+2);Qe(Ye,ze,ve)&&Le.setXYZ(3*Ce,Ye,Ye,Ye)}Le.needsUpdate=!0}else{for(let Ce=0;Ce<V;Ce++)if(Qe(3*Ce,3*Ce+1,3*Ce+2))for(let Ye=0;Ye<3;Ye++)fe.setXYZ(3*Ce+Ye,0,-50,0);fe.needsUpdate=!0}})};if(E.booth){let oe=E.booth,re=.012,L=[],$=(fe,Le)=>{let V=new gi({color:new Ot(fe),roughness:.85,sheen:1,sheenRoughness:.5,sheenColor:new Ot(Le)});return V.clippingPlanes=ye,V.clipShadows=!0,V},ee=$("#3e4c55","#8fa3ae"),de=$("#cdbfae","#fff1e0"),ue=(fe,[Le,V],me)=>{for(let[_e,Qe,Ce,Ye]of fe){L.push(new Nn(new A(_e-re,Le-re,Ce-re),new A(Qe+re,V+re,Ye+re)));let ze=Qe-_e-.006,ve=V-Le-.004,xe=Ye-Ce-.006,Ue=Math.min(.045,Math.min(ze,ve,xe)/2.2),Ke=new Mo(ze,ve,xe,4,Ue),qe=new Ht(Ke,me);qe.position.set((_e+Qe)/2,(Le+V)/2,(Ce+Ye)/2),qe.castShadow=qe.receiveShadow=!0,K.add(qe)}};ue(oe.seats,oe.seatY,ee),ue(oe.backs,oe.backY,de);for(let fe of E.seats2||[])ue(fe.r.map(([Le,V,me,_e])=>[Le,V,me,_e]),fe.y,$(fe.c,fe.s));for(let fe of E.rakes||[]){let Le=$(fe.c,fe.s),[V,me]=fe.y;for(let[_e,Qe,Ce,Ye,ze]of fe.r){if(fe.up){let vt=fe.up;ue([ze==="z-"?[_e,Qe,Ce,Ce+vt]:ze==="z+"?[_e,Qe,Ye-vt,Ye]:ze==="x-"?[_e,_e+vt,Ce,Ye]:[Qe-vt,Qe,Ce,Ye]],fe.y,Le);continue}L.push(new Nn(new A(_e-re,V-re,Ce-re),new A(Qe+re,me+re,Ye+re)));let ve=ze[0]==="z",xe=(ve?Qe-_e:Ye-Ce)-.01,Ue=.11,Ke=me-V,qe=fe.D,_t=ze==="z-"?Ce:ze==="z+"?Ye:ze==="x-"?_e:Qe,et=ze[1]==="-"?1:-1,Ct=_t+et*qe,Kt=_t+et*(Ue*.6),Ft=Math.atan2(Math.abs(Ct-Kt),Ke),pn=Ke/Math.cos(Ft),ot=new Mo(ve?xe:Ue,pn,ve?Ue:xe,4,.045),ge=new Ht(ot,Le);ge.castShadow=ge.receiveShadow=!0;let Zt=(Ct+Kt)/2;ve?(ge.position.set((_e+Qe)/2,(V+me)/2,Zt),ge.rotation.x=ze==="z-"?-Ft:Ft):(ge.position.set(Zt,(V+me)/2,(Ce+Ye)/2),ge.rotation.z=ze==="x-"?Ft:-Ft),K.add(ge)}}Xe(L);for(let fe of E.hideMat||[]){let Le=new RegExp(fe.m),V=fe.b;Xe([new Nn(new A(V[0],V[1],V[2]),new A(V[3],V[4],V[5]))],Le,fe.keepFloor)}}if(E.banq){let oe=(fe,Le)=>{let V=new gi({color:new Ot(fe),roughness:.85,sheen:1,sheenRoughness:.5,sheenColor:new Ot(Le)});return V.clippingPlanes=ye,V.clipShadows=!0,V},re=oe("#3e4c55","#8fa3ae"),L=oe("#cdbfae","#fff1e0"),$=null;K.traverse(fe=>{if(fe.isMesh&&!$){let Le=[].concat(fe.material)[0];/Right booth natural oak base/.test(Le.name)&&($=Le.clone(),$.name="banq oak",$.color.setRGB(.62,.44,.29),$.clippingPlanes=ye)}}),$||($=new qn({color:10119742,roughness:.6}),$.clippingPlanes=ye);let ee=(fe,Le,V,me,_e,Qe)=>{let Ce=[];for(let Ye=0;Ye<=Qe;Ye++){let ze=me+(_e-me)*Ye/Qe;Ce.push([fe+V*Math.cos(ze),Le+V*Math.sin(ze)])}return Ce},de=(fe,Le,V,me,_e)=>{let Qe=fe.length,Ce=0,Ye=0;for(let[ot,ge]of fe)Ce+=ot,Ye+=ge;Ce/=Qe,Ye/=Qe;let ze=ot=>fe.map(([ge,Zt])=>{let vt=Ce-ge,Xt=Ye-Zt,In=Math.hypot(vt,Xt)||1;return[ge+vt/In*ot,Zt+Xt/In*ot]}),ve=[],xe=_e.a,Ue=_e.b;xe>0&&ve.push(ze(xe).map(([ot,ge])=>[Le(ot),ot,ge])),ve.push(fe.map(([ot,ge])=>[Le(ot)+xe,ot,ge])),ve.push(fe.map(([ot,ge])=>[V(ot)-Ue,ot,ge])),Ue>0&&ve.push(ze(Ue).map(([ot,ge])=>[V(ot),ot,ge]));let Ke=[],qe=[],_t=ot=>{let ge=Ke.length/3;for(let[Zt,vt,Xt]of ot){let In=me(Zt,vt);Ke.push(In[0],Xt,In[1])}return ge},et=ve.map(_t);for(let ot=0;ot<ve.length-1;ot++)for(let ge=0;ge<Qe;ge++){let Zt=et[ot]+ge,vt=et[ot]+(ge+1)%Qe,Xt=et[ot+1]+(ge+1)%Qe,In=et[ot+1]+ge;qe.push(Zt,vt,Xt,Zt,Xt,In)}let Ct=ms.triangulateShape(fe.map(([ot,ge])=>new Re(ot,ge)),[]),Kt=_t(ve[0]),Ft=_t(ve[ve.length-1]);for(let[ot,ge,Zt]of Ct)qe.push(Kt+ot,Kt+Zt,Kt+ge),qe.push(Ft+ot,Ft+ge,Ft+Zt);let pn=new vn;return pn.setAttribute("position",new dn(Ke,3)),pn.setIndex(qe),pn.computeVertexNormals(),pn},ue=fe=>{fe.computeBoundingBox();let Le=fe.attributes.position,V=fe.index,me=0,_e=new A,Qe=new A,Ce=new A;for(let Ye=0;Ye<V.count;Ye+=3)_e.fromBufferAttribute(Le,V.getX(Ye)),Qe.fromBufferAttribute(Le,V.getX(Ye+1)),Ce.fromBufferAttribute(Le,V.getX(Ye+2)),me+=_e.dot(Qe.cross(Ce));if(me<0){for(let Ye=0;Ye<V.count;Ye+=3){let ze=V.getX(Ye+1);V.setX(Ye+1,V.getX(Ye+2)),V.setX(Ye+2,ze)}fe.computeVertexNormals()}return fe};for(let fe of Object.values(E.banq)){let Le=[],{fl:V,pt:me,st:_e,top:Qe,base:Ce,lean:Ye}=fe,ze=null;K.traverse(ve=>{if(ve.isMesh&&!ze){let xe=[].concat(ve.material)[0];/Rear room \| timber ledge/.test(xe.name)&&(ze=xe.clone(),ze.clippingPlanes=ye,ze.name="banq panel")}});for(let ve of fe.runs){let xe=ve.D||fe.D,Ue=xe-Ce,Ke=ve.Da||xe,qe=ve.Db||xe,_t=[[0,V-.01],[xe-.012,V-.01],[xe-.012,me+.01],[0,me+.01]],et=[[0,me],[xe-.02,me],...ee(xe-.02,me+.02,.02,-Math.PI/2,0,3),...ee(xe-.045,_e-.045,.045,0,Math.PI/2,5),[0,_e]],Ct=Ue-Ye,Kt=[[0,_e-.03],[Ue,_e-.03],[Ue,_e+.02],...ee(Ct-.06,Qe-.06,.06,0,Math.PI/2,7),[0,Qe-.02]],Ft=ve.ax==="x"?(gt,Bt)=>[gt,ve.w+ve.s*Bt]:(gt,Bt)=>[ve.w+ve.s*Bt,gt],pn=ve.ca?(gt=>ve.a+gt*Ke/xe):(gt=>ve.a),ot=ve.cb?(gt=>ve.b-gt*qe/xe):(gt=>ve.b),ge=ve.ca?.09:.02,Zt=ve.cb?.09:.02,vt=Ft(ve.a-ge,-.09),Xt=Ft(ve.b+Zt,xe+.09);Le.push(new Nn(new A(Math.min(vt[0],Xt[0]),-.12,Math.min(vt[1],Xt[1])),new A(Math.max(vt[0],Xt[0]),Qe+.15,Math.max(vt[1],Xt[1]))));let In=(gt,Bt)=>{let yt=new Ht(ue(gt),Bt);yt.castShadow=yt.receiveShadow=!0,yt.userData.noPoche=!0,yt.userData.skp=!0,K.add(yt)};In(de(_t,pn,ot,Ft,{a:0,b:0}),$),fe.panel&&ze&&In(de([[-.3,V-.01],[0,V-.01],[0,fe.panel],[-.3,fe.panel]],pn,ot,Ft,{a:0,b:0}),ze);let rn=ve.ca?ve.a+Ke:ve.a,Pt=ve.cb?ve.b-qe:ve.b,qt=Pt-rn,Et=Math.max(1,Math.round(qt/.95));for(let gt=0;gt<Et;gt++){let Bt=rn+qt*gt/Et,yt=rn+qt*(gt+1)/Et,Ge=gt===0,wt=gt===Et-1,Dt=Ge?pn:(Xn=>Bt+.002),It=wt?ot:(Xn=>yt-.002),en=Ge&&ve.ca?.006:.02,mn=wt&&ve.cb?.006:.02;In(de(et,Dt,It,Ft,{a:en,b:mn}),re),In(de(Kt,Dt,It,Ft,{a:en,b:mn}),L)}}{let ve=new Nn;for(let xe of Le)ve.union(xe);Le.push(ve),fe.hideX&&Le.push(new Nn(new A(...fe.hideX.slice(0,3)),new A(...fe.hideX.slice(3))))}Xe(Le,/^(Default \(no material\)|Main floor \| weathered pale oak boards|Right booth natural oak base)/,V+.06)}}if(E.key==="kudu"&&le(K,Xe),E.palms){let oe=E.palms.map(([L,$,ee,de])=>new Nn(new A(L-de,$-.05,ee-de),new A(L+de,$+1.45,ee+de))),re=new A;K.traverse(L=>{if(!L.isMesh||L.isInstancedMesh)return;let $=L.geometry;$.computeBoundingBox();let ee=$.boundingBox.clone().applyMatrix4(L.matrixWorld);if(!oe.some(me=>me.intersectsBox(ee)))return;let de=$.attributes.position,ue=$.index,fe=ue?ue.count/3:de.count/3,Le=0,V=me=>(re.fromBufferAttribute(de,me).applyMatrix4(L.matrixWorld),oe.some(_e=>_e.containsPoint(re)));if(ue){for(let me=0;me<fe;me++){let _e=ue.getX(3*me),Qe=ue.getX(3*me+1),Ce=ue.getX(3*me+2);V(_e)&&V(Qe)&&V(Ce)&&(ue.setXYZ(3*me,_e,_e,_e),Le++)}ue.needsUpdate=!0}else{for(let me=0;me<fe;me++)if(V(3*me)&&V(3*me+1)&&V(3*me+2)){for(let _e=0;_e<3;_e++)de.setXYZ(3*me+_e,0,-50,0);Le++}de.needsUpdate=!0}}),E.palms.forEach(([L,$,ee],de)=>{let ue=fn(de*7+3,2.8-$);ue.position.set(L,$,ee),ue.rotation.y=de*1.3,K.add(ue)})}{let oe=new Nn,re=ee=>ee.max.x<P.min[0]-.5||ee.min.x>P.max[0]+.5||ee.max.z<P.min[2]-.5||ee.min.z>P.max[2]+.5,L=new Yt().makeScale(0,0,0),$=new Yt;K.traverse(ee=>{if(ee.isMesh)if(ee.isInstancedMesh){ee.geometry.computeBoundingBox();let de=!1;for(let ue=0;ue<ee.count;ue++)ee.getMatrixAt(ue,$),oe.copy(ee.geometry.boundingBox).applyMatrix4($).applyMatrix4(ee.matrixWorld),re(oe)&&(ee.setMatrixAt(ue,L),de=!0);de&&(ee.instanceMatrix.needsUpdate=!0,ee.computeBoundingSphere(),ee.computeBoundingBox())}else oe.setFromObject(ee),re(oe)&&(ee.visible=!1)})}if(E.fx){let oe=E.fx,re=(()=>{let xe=null;K.traverse(Ke=>{if(Ke.isMesh&&!xe){let qe=[].concat(Ke.material)[0];qe.name==="Restaurant_Wall"&&(xe=qe)}});let Ue=xe?xe.clone():new qn({color:922890});return Ue.clippingPlanes=ye,Ue.side=ns,Ue})(),L=(xe,Ue,Ke,qe,_t,et,Ct)=>{let Kt=new Ht(new Ai(Ue-xe,qe-Ke,et-_t),Ct);return Kt.position.set((xe+Ue)/2,(Ke+qe)/2,(_t+et)/2),Kt.castShadow=Kt.receiveShadow=!0,Kt.userData.skp=!0,K.add(Kt),Kt};for(let xe of oe.walls)L(...xe,re);let $=new qn({color:oe.frameCol,roughness:.6});$.clippingPlanes=ye;let ee=re.clone();ee.clippingPlanes=ye;let de=new qn({color:13149274,metalness:.8,roughness:.35});if(de.clippingPlanes=ye,E.corr){let xe=E.corr;{let ge=gt=>new Nn(new A(gt[0],gt[1],gt[2]),new A(gt[3],gt[4],gt[5])),Zt=xe.hide.map(ge),vt=xe.hide.slice(1).map(ge),Xt=ge(xe.zone),In=new Nn,rn=new A,Pt=new A,qt=new A,Et=new A;K.traverse(gt=>{if(!gt.isMesh||gt.isInstancedMesh||gt.userData.skp)return;let Bt=gt.geometry,yt=Bt.attributes.position,Ge=Bt.index,wt=Ge?Ge.count/3:yt.count/3,Dt=!1;for(let It=0;It<wt;It++){let en=Ge?Ge.getX(3*It):3*It,mn=Ge?Ge.getX(3*It+1):3*It+1,Xn=Ge?Ge.getX(3*It+2):3*It+2;rn.fromBufferAttribute(yt,en).applyMatrix4(gt.matrixWorld),Pt.fromBufferAttribute(yt,mn).applyMatrix4(gt.matrixWorld),qt.fromBufferAttribute(yt,Xn).applyMatrix4(gt.matrixWorld);let Hi=Math.min(rn.y,Pt.y,qt.y);if(!(Math.max(rn.y,Pt.y,qt.y)<.06||Hi>xe.ceilY-.01)&&(Et.copy(rn).add(Pt).add(qt).multiplyScalar(1/3),In.makeEmpty().expandByPoint(rn).expandByPoint(Pt).expandByPoint(qt),!(!Zt.some(Se=>Se.containsPoint(Et))&&!(Xt.containsBox(In)&&vt.some(Se=>Se.intersectsBox(In)))))){if(Ge)Ge.setXYZ(3*It,en,en,en);else for(let Se=0;Se<3;Se++)yt.setXYZ(3*It+Se,0,-50,0);Dt=!0}}Dt&&(Ge?Ge.needsUpdate=!0:yt.needsUpdate=!0)})}let Ue=(ge,Zt)=>{let vt=new qn({color:new Ot(ge),roughness:Zt});return vt.clippingPlanes=ye,vt.userData.noPoche=1,vt},Ke=null;K.traverse(ge=>{ge.isMesh&&!Ke&&/warm off-white plaster/.test([].concat(ge.material)[0].name)&&(Ke=[].concat(ge.material)[0].clone(),Ke.clippingPlanes=ye)}),Ke=Ke||Ue("#e9e4da",.9);let qe=lt(Ue(xe.wall,.85)),_t=lt(Ue(xe.trim,.5)),et=lt(Ue(xe.trim,.45)),Ct=new qn({color:1712680,roughness:.1,metalness:.6});Ct.clippingPlanes=ye;let Kt=(ge,Zt,vt,Xt,In,rn,Pt,qt)=>ge.ax==="x"?L(Zt,vt,Xt,In,rn,Pt,qt):L(rn,Pt,Xt,In,Zt,vt,qt);for(let ge of xe.runs){let Zt=ge.ops.slice().sort((qt,Et)=>qt[0]-Et[0]),vt=ge.a,Xt=ge.back?ge.ax==="x"?[qe,qe,qe,qe,ge.n<0?Ke:qe,ge.n<0?qe:Ke]:[ge.n<0?Ke:qe,ge.n<0?qe:Ke,qe,qe,qe,qe]:qe;for(let qt of Zt)qt[0]>vt&&Kt(ge,vt,qt[0],.03,xe.top,ge.w0,ge.w1,Xt),Kt(ge,qt[0],qt[1],qt[2],xe.top,ge.w0,ge.w1,Xt),vt=qt[1];ge.b>vt&&Kt(ge,vt,ge.b,.03,xe.top,ge.w0,ge.w1,Xt);let In=ge.n>0?ge.face:ge.face-.02,rn=ge.n>0?ge.face+.02:ge.face,Pt=.09;for(let qt of Zt){let[Et,gt,Bt,yt]=qt;if(Kt(ge,Et-Pt,Et,.03,Bt+Pt,In,rn,_t),Kt(ge,gt,gt+Pt,.03,Bt+Pt,In,rn,_t),Kt(ge,Et-Pt,gt+Pt,Bt,Bt+Pt,In,rn,_t),yt==="swing"){let Ge=new fi;Ge.position.set(gt-.02,0,ge.w1-.03),Ge.rotation.y=1.2,K.add(Ge);let wt=gt-Et-.03,Dt=new Ht(new Ai(wt,Bt-.03,.045),et);Dt.position.set(-wt/2,.035+(Bt-.03)/2,0),Dt.castShadow=Dt.receiveShadow=!0,Ge.add(Dt);for(let en of[-1,1]){let mn=new Ht(new Ta(.13,.022,10,32),_t);mn.position.set(-wt/2,1.45,en*.024),mn.scale.z=.6;let Xn=new Ht(new Tr(.13,32),Ct);Xn.position.set(-wt/2,1.45,en*.026),en<0&&(Xn.rotation.y=Math.PI),Ge.add(mn,Xn)}let It=new Ht(new Ai(wt-.06,.25,.05),de);It.position.set(-wt/2,.16,0),Ge.add(It)}else if(yt){let Ge=(ge.w0+ge.w1)/2;Kt(ge,Et+.005,gt-.005,.035,Bt-.005,Ge-.022,Ge+.022,et);let wt=yt==="door"?gt-.09:Et+.11;if(Kt(ge,wt-.06,wt+.01,1,1.025,Ge-.06,Ge+.06,de),yt==="port"){let Dt=(Et+gt)/2;for(let It of[-1,1]){let en=new Ht(new Ta(.15,.024,10,32),_t),mn=new Ht(new Tr(.15,32),Ct),Xn=It*.024;en.position.set(ge.ax==="x"?Dt:Ge+Xn,1.5,ge.ax==="x"?Ge+Xn:Dt),mn.position.copy(en.position),mn.position[ge.ax==="x"?"z":"x"]+=It*.002;let Hi=ge.ax==="x"?It>0?0:Math.PI:It>0?Math.PI/2:-Math.PI/2;en.rotation.y=mn.rotation.y=Hi,en.scale.z=.6,K.add(en,mn)}Kt(ge,Et+.06,Et+.16,.9,1.3,Ge-.026,Ge+.026,de)}}}}L(-4.55,-.27,.03,.052,9.47,10.45,Ue("#a8a399",.8));let Ft=xe.worktop,pn=Ue("#26282a",.35),ot=Ue("#1d2023",.6);L(Ft[0],Ft[1],Ft[2],Ft[3],Ft[4],Ft[5],pn),L(Ft[0],Ft[1]-.05,.04,Ft[2],Ft[4]+.01,Ft[5]-.01,ot),L(-.15,.97,0,2.61,9.355,9.49,qe);{let ge=null;K.traverse(Pt=>{Pt.isMesh&&!ge&&/^Restaurant_Wall/.test([].concat(Pt.material)[0].name)&&(ge=[].concat(Pt.material)[0].clone(),ge.clippingPlanes=ye)}),ge=ge||qe,L(4.5,5.95,1.12,3.25,8.57,8.94,ge);let Zt=lt(Ue("#3f4c3c",.55)),vt=1.14,Xt=vt+.95,In=(Pt,qt,Et,gt)=>{L(Pt,qt,vt,vt+.15,Et-gt*.02,Et,Zt),L(Pt,qt,Xt,Xt+.06,Et-gt*.03,Et,Zt);let Bt=Math.max(1,Math.round((qt-Pt)/.75)),yt=(qt-Pt)/Bt;for(let Ge=0;Ge<Bt;Ge++){let wt=Pt+Ge*yt+.09,Dt=Pt+(Ge+1)*yt-.09,It=vt+.25,en=Xt-.1,mn=.03,Xn=Et-gt*.015;L(wt,Dt,It,It+mn,Xn,Et,Zt),L(wt,Dt,en-mn,en,Xn,Et,Zt),L(wt,wt+mn,It,en,Xn,Et,Zt),L(Dt-mn,Dt,It,en,Xn,Et,Zt)}},rn=(Pt,qt,Et,gt)=>{L(Et,Et+gt*.02,vt,vt+.15,Pt,qt,Zt),L(Et,Et+gt*.03,Xt,Xt+.06,Pt,qt,Zt);let Bt=Pt+.09,yt=qt-.09,Ge=vt+.25,wt=Xt-.1,Dt=.03,It=Et+gt*.015;yt-Bt>.12&&(L(Et,It,Ge,Ge+Dt,Bt,yt,Zt),L(Et,It,wt-Dt,wt,Bt,yt,Zt),L(Et,It,Ge,wt,Bt,Bt+Dt,Zt),L(Et,It,Ge,wt,yt-Dt,yt,Zt))};In(4.5,5.95,8.57,1),rn(8.57,8.94,5.95,1),L(6.902,6.93,4.74,6.12,1.46,3.44,ge),L(4.305,4.435,0,3.25,4.32,8.94,ge),L(6.895,7.03,0,3.42,4.34,8.94,ge),L(5.705,5.795,0,3.25,5.03,7.7,ge),L(4.305,4.62,0,3,4.325,4.405,ge),L(5.35,5.69,0,3,4.325,4.405,ge),L(4.62,5.35,2.11,3,4.325,4.405,ge)}{let ge=null;K.traverse(Zt=>{if(Zt.isMesh&&!ge){let vt=[].concat(Zt.material)[0];/Ceiling54_Warm_Taupe/.test(vt.name)&&(ge=vt.clone(),ge.clippingPlanes=ye)}}),L(-4.67,1.56,2.55,2.735,9.3,9.4,ge||Ue("#cbb89c",.9))}}for(let xe of oe.doors){let[Ue,Ke,qe,_t,et]=xe;L(Ue+.04,Ke-.04,.01,qe-.04,_t+.01,et-.01,ee),L(Ue,Ue+.04,0,qe,_t-.005,et+.005,$),L(Ke-.04,Ke,0,qe,_t-.005,et+.005,$),L(Ue,Ke,qe-.04,qe,_t-.005,et+.005,$),L(Ue+.04,Ke-.04,.85,.87,_t,et,$),L(Ke-.13,Ke-.07,1,1.03,_t-.03,et+.03,de)}let ue=document.createElement("canvas");ue.width=64,ue.height=256;let fe=ue.getContext("2d"),Le=fe.createRadialGradient(32,256,2,32,256,250);Le.addColorStop(0,"rgba(255,214,160,1)"),Le.addColorStop(.35,"rgba(255,190,120,0.45)"),Le.addColorStop(1,"rgba(255,170,90,0)"),fe.fillStyle=Le,fe.beginPath(),fe.moveTo(26,256),fe.lineTo(0,0),fe.lineTo(64,0),fe.lineTo(38,256),fe.closePath(),fe.fill();let V=new Sa(ue);V.colorSpace=Zn;let me=new Ti({map:V,transparent:!0,blending:ca,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4});me.clippingPlanes=ye;let _e=new Ti({color:16769712});_e.clippingPlanes=ye;let Qe=new qn({color:1381653,roughness:.5,metalness:.3});Qe.clippingPlanes=ye;let Ce=(xe,Ue,Ke,qe,_t,et,Ct,Kt,Ft)=>{let pn=new Ls(Ct,et),ot=new Ht(pn,me.clone());ot.material.opacity=Ft,ot.position.set(xe+qe*.006,Ue+(Kt?et/2:-et/2),Ke+_t*.006),ot.lookAt(xe+qe,Ue+(Kt?et/2:-et/2),Ke+_t),Kt||ot.rotateZ(Math.PI),ot.renderOrder=5,K.add(ot)},Ye=16757866,ze=0,ve=99;for(let[xe,Ue,Ke,qe,_t]of oe.wallLights){let et=new Ht(new ci(.045,.05,.07,20),de);et.position.set(xe+qe*.035,Ue,Ke+_t*.035),et.rotation.set(_t?Math.PI/2:0,0,qe?Math.PI/2:0),K.add(et);let Ct=new Ht(new ci(.035,.035,.072,16),_e);if(Ct.position.copy(et.position),Ct.rotation.copy(et.rotation),K.add(Ct),Ce(xe,Ue+.02,Ke,qe,_t,.75,.42,!0,.9),Ce(xe,Ue-.02,Ke,qe,_t,.55,.34,!1,.7),ze++<ve){let Kt=new ji(Ye,1.6,2.6,1.8);Kt.position.set(xe+qe*.25,Ue,Ke+_t*.25),Be.add(Kt)}}for(let[xe,Ue,Ke,qe,_t]of oe.uplights){let et=new Ht(new Tr(.028,16),_e);et.position.set(xe,Ue+.058,Ke),et.rotation.x=-Math.PI/2,K.add(et),Ce(xe-qe*.04,Ue+.05,Ke-_t*.04,qe,_t,1.1,.5,!0,.85)}for(let[xe,Ue,Ke,qe]of oe.upPoints)if(ze++<ve){let _t=new ji(Ye,qe,3,1.8);_t.position.set(xe,Ue,Ke),Be.add(_t)}for(let[xe,Ue,Ke,qe,_t]of oe.downSpots){if(ze++<ve+6){let Ct=new rr(16761470,qe,5,_t||.7,.8,1.6);Ct.position.set(xe,Ue,Ke),Ct.target.position.set(xe,Ue-3,Ke),Be.add(Ct,Ct.target)}let et=new Ht(new Tr(.035,16),_e);et.position.set(xe,Ue-.012,Ke),et.rotation.x=Math.PI/2,K.add(et)}for(let[xe,Ue,Ke,qe,_t]of oe.glowPoints)if(ze++<ve+8){let et=new ji(Ye,qe,_t,1.7);et.position.set(xe,Ue,Ke),Be.add(et)}}if(E.floorFix){let oe=await pe;oe&&ut(K,E.floorFix,oe)}let he={model:K};dt(he),B(K,Be);let Ne=new Nn().setFromObject(K),at=b.shadow.camera,mt=Ne.getSize(new A).length()/2,Wt=Ne.getCenter(new A),Nt=Math.max(Ne.min.x,P.min[0]),De=Math.min(Ne.max.x,P.max[0]),Ze=Math.max(Ne.min.z,P.min[2]),kt=Math.min(Ne.max.z,P.max[2]);return{model:K,box:{r:mt,c:Wt},secT:he.secT,secB:he.secB}}let Rn=0,si=0,jt=0,ti=0,bi=null,bs=0,Ci=t?15e5:26e5,Yi=1,Ki=1,_i=!1,La=.4,On=null,Ur=5,Zi=0,Bs=.016,zs=!1,So=!1,Nr=0,Fr=null,w=78,H=100,te=0,Q=0,k=null,je=!0,nt=3,tt={},Ut=()=>z.p.floors.all,on=(_,P,E)=>{let O=q.uAxis.value,W=q.uAxis2.value;return _*O.x+E*O.z<q.uWipe.value&&P<q.uKeep.value||_*W.x+E*W.z>q.uSide.value},Lt=0,Tn=t?[15e5,35e5,Math.min(innerWidth,innerHeight)<600?6e6:8e6]:[26e5,6e6,14e6],kn=()=>Math.min(Ci,ft.children.length?jc():z.cloud.n),xi=()=>(zs?Math.min(Ci*.5,25e5,kn()*Ki):kn()*Ki)|0,Pn=()=>Math.min(ft.children.length?z.cloud.real:z.cloud.n,xi()),Vt=()=>ft.children.reduce((_,P)=>_+P.geometry.drawRange.count,0),An={};addEventListener("resize",Jn);let Bi=t?4e5:6e5;async function $u(_,P){let E=new DataView(_).getUint32(0,!0),O=JSON.parse(new TextDecoder().decode(new Uint8Array(_,4,E))),W=O.n,pe=new Uint8Array(await new Response(new Blob([new Uint8Array(_,4+E)]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()),G=new Uint16Array(W*3),Z=new Uint8Array(W*4),Te=new Uint32Array(W),K=7;for(let he=0;he<W;he++){K=Math.imul(K,1664525)+1013904223>>>0;let Ne=Math.floor(K/4294967296*(he+1));Te[he]=Te[Ne],Te[Ne]=he}for(let he=0;he<3;he++){let Ne=pe.subarray(2*he*W),at=pe.subarray((2*he+1)*W),mt=65535/(P.max[he]-P.min[he]),Wt=(O.min[he]-P.min[he])*mt+.5,Nt=O.step*mt,De=O.first[he];for(let Ze=0;Ze<W;Ze++){let kt=Ne[Ze]|at[Ze]<<8;De+=kt>>1^-(kt&1);let oe=De*Nt+Wt;G[Te[Ze]*3+he]=oe<0?0:oe>65535?65535:oe}}let Pe=255/((1<<O.cb)-1),it=pe.subarray(6*W),$e=pe.subarray(7*W),Ve=pe.subarray(8*W),Ie=0,Be=0,Xe=0;for(let he=0;he<W;he++){Ie+=it[he]>>1^-(it[he]&1),Be+=$e[he]>>1^-($e[he]&1),Xe+=Ve[he]>>1^-(Ve[he]&1);let Ne=Te[he]*4;Z[Ne]=(Ie+Be)*Pe,Z[Ne+1]=Ie*Pe,Z[Ne+2]=(Ie+Xe)*Pe,O.a&&(Z[Ne+3]=pe[9*W+he])}return Mt(G,Z,W,P)}let jc=()=>z.cloud.real+ft.children.reduce((_,P)=>_+P.userData.n,0),xp=_=>(_/1e6).toFixed(1)+" M";async function ed(_){let P=z,E=tt,O=P.S.hd;if(E.want=_,!E.busy){E.busy=!0;try{for(;tt===E&&jc()<E.want&&ft.children.length<O.length;){let W=await gn(O[ft.children.length],"hd",Z=>{tt===E&&E.level&&(E.msg=`+${(Z/1e6).toFixed(0)} MB`,Or())});if(tt!==E||z!==P)return;let pe=await $u(W,P.cloud.hdr);if(tt!==E||z!==P)return;let G=we(pe.g,$t);G.userData.n=pe.n,ft.add(G),E.msg="",hi(),Or()}}catch(W){console.error(W),tt===E&&(E.msg=E.level?"Try again":"",E.level=0,Ci=Tn[0],hi(),Or())}finally{E.busy=!1}}}let td="vec2 eq(vec3 d){return vec2(.5+atan(d.x,-d.z)/6.2831853,.5+asin(clamp(d.y,-1.,1.))/3.14159265);}",Y={grain:50,deep:null,deepAt:-1,ctl:innerWidth>=700,kept:null,x:0,ov:!1,at:-1,to:-1,m:0,out:!1,back:null,list:null,show:!0,tex:new Map,t0:0},Ii=()=>Y.at>=0||Y.to>=0,Qi=new Er(new vn,new mi({uniforms:{t:{value:null},grid:{value:new Re(1,1)},res:Fe(800),dp:Fe(1),lo:Fe(36),a:Fe(0)},transparent:!0,depthTest:!1,depthWrite:!1,vertexShader:`attribute float idx,vis;attribute vec3 r0,r1,r2;uniform float res,dp,lo;varying float I,V;varying vec3 A,B,C;varying float S;
void main(){vec4 p=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*p;float s=.42*res/max(-p.z,.1);S=clamp(s,dp*lo,dp*110.);gl_PointSize=S;I=idx;V=vis;
  mat3 W=transpose(mat3(viewMatrix)),D=mat3(vec3(r0.x,r1.x,r2.x),vec3(r0.y,r1.y,r2.y),vec3(r0.z,r1.z,r2.z))*W;A=D[0];B=D[1];C=D[2];if(vis<.01)gl_Position=vec4(2.,2.,2.,1.);}`,fragmentShader:`uniform sampler2D t;uniform vec2 grid;uniform float a;varying float I,V,S;varying vec3 A,B,C;${td}
void main(){vec2 q=gl_PointCoord*2.-1.;q.y=-q.y;float r=length(q);if(r>1.)discard;float b=r/.86,edge=smoothstep(1.,1.-3./S,b);
  vec3 d=normalize(mat3(A,B,C)*vec3(q*1.5/.86,-1.+.45*b*b));vec2 u=eq(d);u.x=clamp(u.x,.004,.996);u.y=clamp(u.y,.01,.99);
  vec2 cell=vec2(mod(I,grid.x),grid.y-1.-floor(I/grid.x));vec3 c=texture2D(t,(cell+u)/grid).rgb*(1.35-.4*b*b)+.04;
  float rim=smoothstep(.72,1.,b)*edge;c=mix(c,vec3(.86,.94,1.),rim*.85)+pow(max(0.,1.-length(q-vec2(-.36,.42))*2.6),3.)*.7;
  float glow=(1.-edge)*smoothstep(1.,.86,r)*.75;gl_FragColor=vec4(mix(vec3(.55,.78,1.),c,edge),max(edge*.97,glow)*V*a);}`}));Qi.frustumCulled=!1,Qi.renderOrder=21,Qi.visible=!1,v.add(Qi);let Hs=new Ht(new Ls(2,2),new mi({uniforms:{t0:{value:null},t1:{value:null},d0:{value:new cn},d1:{value:new cn},iv:{value:new Yt},c:{value:new Re},asp:Fe(1),on:Fe(0),m:Fe(0),k:Fe(1)},transparent:!0,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 u;void main(){u=position.xy;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 u;uniform sampler2D t0,t1;uniform mat3 d0,d1;uniform mat4 iv;uniform vec2 c;uniform float asp,on,m,k;${td}
void main(){vec4 a=iv*vec4(u,1.,1.),b=iv*vec4(u,-1.,1.);vec3 d=normalize(a.xyz/a.w-b.xyz/b.w);vec2 q=(u-c)*vec2(asp,1.);float r=length(q),R=m*m*(2.3+asp*2.);
  float in1=m<=0.?0.:m>=1.?1.:smoothstep(R,R-.06-.25*m,r),ring=m>0.&&m<1.?exp(-abs(r-R)*9.)*(1.-m)*1.2:0.;
  vec3 c0=on>0.?texture2D(t0,eq(d0*d)).rgb:vec3(0.),c1=in1>0.?texture2D(t1,eq(d1*d)).rgb:vec3(0.);
  float al=max(on,in1);c0*=smoothstep(-.985,-.9,d.y);c1*=smoothstep(-.985,-.9,d.y);gl_FragColor=vec4(mix(c0,c1,on>0.?in1:1.)+vec3(.6,.82,1.)*ring,max(al*k,min(ring,1.)));}`}));Hs.frustumCulled=!1,Hs.renderOrder=20,Hs.visible=!1,v.add(Hs);let Yn=Hs.material.uniforms,_s=Qi.material.uniforms,_p=new Rr,nd=(_,P)=>_p.loadAsync(_).then(E=>(E.generateMipmaps=!1,E.minFilter=Si,E.wrapS=ds,E.colorSpace=us,E)),wo=_=>new A(...Y.list[_].p),vp=_=>new cn().set(...Y.list[_].d);async function yp(_){Y.list=null,Qi.visible=!1;let P=_.S.pano;if(e("balls").hidden=!P,e("hint").textContent=e("hint").textContent.replace(/(tap|click) .*$/,(E,O)=>O+(P?" a glass ball to step into a 360 photo.":" for a pulse.")),!!P)try{let E=_.pano??=await fetch(P+"stations.txt").then(Z=>{if(!Z.ok)throw new Error("photos "+Z.status);return Z.json()}),O=_.panoT??=await nd(P+"balls.jpg");if(z!==_)return;let W=new vn,pe=E.s.length,G=(Z,Te)=>W.setAttribute(Z,new Mn(new Float32Array(Te),Te.length/pe));G("position",E.s.flatMap(Z=>Z.p)),G("idx",E.s.map((Z,Te)=>Te)),G("vis",E.s.map(()=>1));for(let Z=0;Z<3;Z++)G("r"+Z,E.s.flatMap(Te=>Te.d.slice(Z*3,Z*3+3)));Qi.geometry.dispose(),Qi.geometry=W,_s.t.value=O,_s.grid.value.set(E.cols,E.rows),Y.list=E.s,Vs()}catch(E){console.error(E)}}let cr=t?1536:2048,id={c:document.createElement("canvas")},Kc=(_,P,E)=>{let O=id.c;O.width=P,O.height=E;let W=O.getContext("2d",{willReadFrequently:!0});return W.drawImage(_,0,0,P,E),W.getImageData(0,0,P,E).data};async function Sp(_,P){let E=_.pano.s[P],O=Zc(P),W=await fetch(_.S.deep+E.f).then(L=>{if(!L.ok)throw new Error("depth "+L.status);return L.blob()}),pe=await createImageBitmap(W,{colorSpaceConversion:"none",premultiplyAlpha:"none"});for(let L=0;L<80&&!O.t&&!O.bad;L++)await new Promise($=>setTimeout($,100));if(!O.t)throw new Error("no photo");let G=pe.width,Z=pe.height,Te=Kc(pe,G,Z),K=new Uint16Array(G*Z),Pe=cr/2,it=Kc(O.t.image,cr,Pe);pe.close();for(let L=0;L<G*Z;L++)K[L]=Te[L*4]<<8|Te[L*4+1];let $e=0,Ve=[];for(let L=0;L<Pe;L++){let $=Math.max(8,Math.round(cr*Math.sin((L+.5)/Pe*Math.PI)));Ve.push($),$e+=$}let Ie=new Float32Array($e*3),Be=new Uint8Array($e*4),{min:Xe,max:he}=_.cloud.hdr,Ne=E.d,at=new Uint32Array($e),mt=7,Wt=0,Nt=0,De=()=>(mt=Math.imul(mt,1664525)+1013904223>>>0)/4294967296;for(let L=0;L<$e;L++){let $=De()*(L+1)|0;at[L]=at[$],at[$]=L}let Ze=new Uint8Array(256).map((L,$)=>Math.round(255*Math.min(1,Math.pow($/255/.9975,1/.85))));for(let L=0;L<Pe;L++)for(let $=0,ee=Ve[L];$<ee;$++){let de=at[Nt++],ue=($+.5+(De()-.5)*.6)/ee,fe=Math.min(.9999,(L+.5+(De()-.5)*.6)/Pe),Le=ue*G-.5,V=l(fe*Z-.5,0,Z-1),me=Math.floor(Le),_e=Math.min(Z-2,Math.floor(V)),Qe=Le-me,Ce=V-_e,Ye=(me+G)%G,ze=(me+1)%G,ve=K[_e*G+Ye],xe=K[_e*G+ze],Ue=K[_e*G+G+Ye],Ke=K[_e*G+G+ze],qe=Math.min(ve,xe,Ue,Ke),_t=Math.max(ve,xe,Ue,Ke),et=qe&&_t-qe<22?(ve+(xe-ve)*Qe)*(1-Ce)+(Ue+(Ke-Ue)*Qe)*Ce:Ce<.5?Qe<.5?ve:xe:Qe<.5?Ue:Ke;if(!et||fe>.945){Ie[de*3]=Ie[de*3+1]=Ie[de*3+2]=1e4;continue}let Ct=.29*Math.exp(et/250),Kt=(.5-fe)*Math.PI,Ft=(ue-.5)*2*Math.PI,pn=Math.cos(Kt),ot=Math.sin(Ft)*pn*Ct,ge=Math.sin(Kt)*Ct,Zt=-Math.cos(Ft)*pn*Ct;Wt++;for(let Xt=0;Xt<3;Xt++)Ie[de*3+Xt]=(E.p[Xt]+Ne[Xt]*ot+Ne[3+Xt]*ge+Ne[6+Xt]*Zt-Xe[Xt])/(he[Xt]-Xe[Xt]);let vt=((fe*Pe|0)*cr+Math.min(cr-1,ue*cr|0))*4;Be[de*4]=Ze[it[vt]],Be[de*4+1]=Ze[it[vt+1]],Be[de*4+2]=Ze[it[vt+2]],Be[de*4+3]=255}let kt=new Mn(Ie,3),oe=new Mn(Be,4,!0),re=()=>new vn().setAttribute("position",kt).setAttribute("rgbl",oe);return{i:P,n:$e,g:re(),g2:re()}}let rd=["cut","side","drift","wind","grain","dens"],kr=(_,P)=>{let E=e(_);E.value=P,E.dispatchEvent(new Event("input"))};new ResizeObserver(()=>document.body.style.setProperty("--dk",e("dock").offsetHeight+"px")).observe(e("dock"));let Ua=new Set,od=-9,Gs=.6,ld=-9;addEventListener("wheel",()=>ld=Rn,{capture:!0,passive:!0}),addEventListener("pointerdown",_=>{_.target===u.domElement&&(Ua.add(_.pointerId),od=Rn,!(Y.to>=0)&&On&&(_i&&(I.position.copy(On.p1),C.target.copy(On.t1)),tl()))},!0);for(let _ of["pointerup","pointercancel"])addEventListener(_,P=>Ua.delete(P.pointerId),!0);addEventListener("blur",()=>Ua.clear());for(let _ of["gesturestart","gesturechange"])document.addEventListener(_,P=>P.preventDefault(),{passive:!1});u.domElement.addEventListener("touchmove",_=>_.preventDefault(),{passive:!1});let lr=null,nl=u.domElement;nl.addEventListener("pointerdown",()=>{So||(So=!0,setTimeout(()=>{e("hint").style.transition="opacity 1.5s",e("hint").style.opacity=0},7e3))}),nl.addEventListener("pointerdown",_=>{_.isPrimary?lr={x:_.clientX,y:_.clientY,t:performance.now()}:lr=null,ui(!1)}),nl.addEventListener("pointerup",_=>{if(lr&&Math.hypot(_.clientX-lr.x,_.clientY-lr.y)<8&&performance.now()-lr.t<450){let P=Mp(_.clientX,_.clientY);P>=0?Ep(P):Ii()||Ap(_.clientX,_.clientY)}lr=null});let il=0;for(let _ of document.querySelectorAll(".sl")){let P=_.querySelector("input"),E=null,O=pe=>{let G=P.getBoundingClientRect(),Z=+P.min,Te=+P.max,K=+P.step||1,Pe=Z+Math.round(l((pe-G.left-13)/(G.width-26))*(Te-Z)/K)*K;+P.value!==Pe&&(P.value=Pe,P.dispatchEvent(new Event("input",{bubbles:!0})))},W=pe=>[...pe.changedTouches].find(G=>G.identifier===E);_.addEventListener("touchstart",pe=>{if(P.disabled||(pe.preventDefault(),E!==null))return;let G=pe.changedTouches[0];E=G.identifier,_.classList.add("held"),O(G.clientX)},{passive:!1}),_.addEventListener("touchmove",pe=>{let G=W(pe);G&&(pe.preventDefault(),O(G.clientX))},{passive:!1});for(let pe of["touchend","touchcancel"])_.addEventListener(pe,G=>{W(G)&&(E=null,_.classList.remove("held"))})}for(let _ in o){let P=o[_],E=document.createElement("button");E.textContent=i[P].name,E.dataset.k=P,E.setAttribute("aria-pressed","false"),E.onclick=()=>{Ji(P),E.scrollIntoView({inline:"center",block:"nearest"});try{history.replaceState(null,"","#"+_)}catch{}},e("projects").append(E)}e("scatter").onclick=()=>{!z||bi||ti===0||(!z.p.scanOnly&&z.model&&(Fr=k??Q,k=null,zi(0)),ti=0,bs=3,Nr=Rn)},e("inside").onclick=()=>{!z||bi||(xs(!_i),ui(!n&&!_i),vi(_i?Vn():os(),3.2),Jt())},e("wipe").oninput=_=>{k=null,Q=_.target.value/1e3,Jt()},e("cut").oninput=_=>{w=+_.target.value,Jt(),q.uHi.value=nt},e("side").oninput=_=>{H=+_.target.value,Jt()};for(let _ of e("detail").children)_.onclick=()=>{Ii()&&(Y.hd="chosen"),Yc(+_.dataset.l)};e("spin").onclick=()=>ui(!C.autoRotate),e("spin").setAttribute("aria-pressed",!n);for(let _ of document.querySelectorAll(".sw"))_.onclick=()=>{for(let P of document.querySelectorAll(".sw"))P.setAttribute("aria-pressed",P===_);+_.dataset.col!==q.uCol.value&&(q.uPrev.value=q.uCol.value,q.uCol.value=+_.dataset.col,q.uMix.value=0)};e("panoX").onclick=()=>Jc(),e("ctlBtn").onclick=()=>{Y.ctl=!Y.ctl,el()},e("fade").oninput=_=>ad(_.target.value/1e3),addEventListener("keydown",_=>{_.key==="Escape"&&Jc()}),e("balls").onclick=()=>{Y.show=!Y.show,e("ballsT").textContent=Y.show?"Hide 360s":"Show 360s",Vs()},e("tuneBtn").onclick=()=>{let _=e("tune");_.hidden=!_.hidden,e("tuneBtn").setAttribute("aria-expanded",!_.hidden)},e("sparkle").oninput=_=>{q.uSpark.value=_.target.value/50,e("sparkleV").textContent=Math.round(_.target.value)+"%"},e("wind").oninput=_=>La=+_.target.value,e("grain").oninput=_=>{Yi=_.target.value/100,e("grainV").textContent=_.target.value+"%",Jn()},e("dens").oninput=_=>{Ki=_.target.value/100,e("densV").textContent=_.target.value+"%",hi(),Or()},e("drift").oninput=_=>q.uDrift.value=+_.target.value,n&&(e("drift").value=0,q.uDrift.value=0),addEventListener("hashchange",()=>Ji(o[location.hash.slice(1)]));for(let _ of["pointerdown","pointermove","pointerup","wheel","input","click","keydown"])addEventListener(_,y,{passive:!0,capture:!0});C.addEventListener("change",y);{let _=o[location.hash.slice(1)]||"restaurant";n?Jn():Pi(r[_]),Ji(_)}requestAnimationFrame(hd)}
