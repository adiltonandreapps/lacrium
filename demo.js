/* Gerado por demonstracao/montar.js. Não editar. Desenvolvido por Adilton Andre. (c) 2026 Todos os direitos reservados. */
/* Peças prontas (buffer, @noble/hashes, licença MIT) para a demonstração rodar no navegador. Não editar. */
(()=>{var t0=Object.create;var v=Object.defineProperty;var e0=Object.getOwnPropertyDescriptor;var r0=Object.getOwnPropertyNames;var n0=Object.getPrototypeOf,i0=Object.prototype.hasOwnProperty;var o0=(r,t,e)=>t in r?v(r,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):r[t]=e;var W=(r,t)=>()=>{try{return t||r((t={exports:{}}).exports,t),t.exports}catch(e){throw t=0,e}};var c0=(r,t,e,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let i of r0(t))!i0.call(r,i)&&i!==e&&v(r,i,{get:()=>t[i],enumerable:!(n=e0(t,i))||n.enumerable});return r};var s0=(r,t,e)=>(e=r!=null?t0(n0(r)):{},c0(t||!r||!r.__esModule?v(e,"default",{value:r,enumerable:!0}):e,r));var p=(r,t,e)=>o0(r,typeof t!="symbol"?t+"":t,e);var Bt=W(Y=>{"use strict";Y.byteLength=u0;Y.toByteArray=h0;Y.fromByteArray=p0;var m=[],g=[],f0=typeof Uint8Array<"u"?Uint8Array:Array,tt="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";for(L=0,bt=tt.length;L<bt;++L)m[L]=tt[L],g[tt.charCodeAt(L)]=L;var L,bt;g[45]=62;g[95]=63;function gt(r){var t=r.length;if(t%4>0)throw new Error("Invalid string. Length must be a multiple of 4");var e=r.indexOf("=");e===-1&&(e=t);var n=e===t?0:4-e%4;return[e,n]}function u0(r){var t=gt(r),e=t[0],n=t[1];return(e+n)*3/4-n}function a0(r,t,e){return(t+e)*3/4-e}function h0(r){var t,e=gt(r),n=e[0],i=e[1],o=new f0(a0(r,n,i)),c=0,s=i>0?n-4:n,u;for(u=0;u<s;u+=4)t=g[r.charCodeAt(u)]<<18|g[r.charCodeAt(u+1)]<<12|g[r.charCodeAt(u+2)]<<6|g[r.charCodeAt(u+3)],o[c++]=t>>16&255,o[c++]=t>>8&255,o[c++]=t&255;return i===2&&(t=g[r.charCodeAt(u)]<<2|g[r.charCodeAt(u+1)]>>4,o[c++]=t&255),i===1&&(t=g[r.charCodeAt(u)]<<10|g[r.charCodeAt(u+1)]<<4|g[r.charCodeAt(u+2)]>>2,o[c++]=t>>8&255,o[c++]=t&255),o}function x0(r){return m[r>>18&63]+m[r>>12&63]+m[r>>6&63]+m[r&63]}function l0(r,t,e){for(var n,i=[],o=t;o<e;o+=3)n=(r[o]<<16&16711680)+(r[o+1]<<8&65280)+(r[o+2]&255),i.push(x0(n));return i.join("")}function p0(r){for(var t,e=r.length,n=e%3,i=[],o=16383,c=0,s=e-n;c<s;c+=o)i.push(l0(r,c,c+o>s?s:c+o));return n===1?(t=r[e-1],i.push(m[t>>2]+m[t<<4&63]+"==")):n===2&&(t=(r[e-2]<<8)+r[e-1],i.push(m[t>>10]+m[t>>4&63]+m[t<<2&63]+"=")),i.join("")}});var Et=W(et=>{et.read=function(r,t,e,n,i){var o,c,s=i*8-n-1,u=(1<<s)-1,h=u>>1,x=-7,f=e?i-1:0,d=e?-1:1,y=r[t+f];for(f+=d,o=y&(1<<-x)-1,y>>=-x,x+=s;x>0;o=o*256+r[t+f],f+=d,x-=8);for(c=o&(1<<-x)-1,o>>=-x,x+=n;x>0;c=c*256+r[t+f],f+=d,x-=8);if(o===0)o=1-h;else{if(o===u)return c?NaN:(y?-1:1)*(1/0);c=c+Math.pow(2,n),o=o-h}return(y?-1:1)*c*Math.pow(2,o-n)};et.write=function(r,t,e,n,i,o){var c,s,u,h=o*8-i-1,x=(1<<h)-1,f=x>>1,d=i===23?Math.pow(2,-24)-Math.pow(2,-77):0,y=n?0:o-1,U=n?1:-1,T=t<0||t===0&&1/t<0?1:0;for(t=Math.abs(t),isNaN(t)||t===1/0?(s=isNaN(t)?1:0,c=x):(c=Math.floor(Math.log(t)/Math.LN2),t*(u=Math.pow(2,-c))<1&&(c--,u*=2),c+f>=1?t+=d/u:t+=d*Math.pow(2,1-f),t*u>=2&&(c++,u/=2),c+f>=x?(s=0,c=x):c+f>=1?(s=(t*u-1)*Math.pow(2,i),c=c+f):(s=t*Math.pow(2,f-1)*Math.pow(2,i),c=0));i>=8;r[e+y]=s&255,y+=U,s/=256,i-=8);for(c=c<<i|s,h+=i;h>0;r[e+y]=c&255,y+=U,c/=256,h-=8);r[e+y-U]|=T*128}});var Pt=W(D=>{"use strict";var rt=Bt(),M=Et(),mt=typeof Symbol=="function"&&typeof Symbol.for=="function"?Symbol.for("nodejs.util.inspect.custom"):null;D.Buffer=a;D.SlowBuffer=B0;D.INSPECT_MAX_BYTES=50;var X=2147483647;D.kMaxLength=X;a.TYPED_ARRAY_SUPPORT=d0();!a.TYPED_ARRAY_SUPPORT&&typeof console<"u"&&typeof console.error=="function"&&console.error("This browser lacks typed array (Uint8Array) support which is required by `buffer` v5.x. Use `buffer` v4.x if you require old browser support.");function d0(){try{let r=new Uint8Array(1),t={foo:function(){return 42}};return Object.setPrototypeOf(t,Uint8Array.prototype),Object.setPrototypeOf(r,t),r.foo()===42}catch{return!1}}Object.defineProperty(a.prototype,"parent",{enumerable:!0,get:function(){if(a.isBuffer(this))return this.buffer}});Object.defineProperty(a.prototype,"offset",{enumerable:!0,get:function(){if(a.isBuffer(this))return this.byteOffset}});function A(r){if(r>X)throw new RangeError('The value "'+r+'" is invalid for option "size"');let t=new Uint8Array(r);return Object.setPrototypeOf(t,a.prototype),t}function a(r,t,e){if(typeof r=="number"){if(typeof t=="string")throw new TypeError('The "string" argument must be of type string. Received type number');return ct(r)}return Ft(r,t,e)}a.poolSize=8192;function Ft(r,t,e){if(typeof r=="string")return w0(r,t);if(ArrayBuffer.isView(r))return b0(r);if(r==null)throw new TypeError("The first argument must be one of type string, Buffer, ArrayBuffer, Array, or Array-like Object. Received type "+typeof r);if(I(r,ArrayBuffer)||r&&I(r.buffer,ArrayBuffer)||typeof SharedArrayBuffer<"u"&&(I(r,SharedArrayBuffer)||r&&I(r.buffer,SharedArrayBuffer)))return it(r,t,e);if(typeof r=="number")throw new TypeError('The "value" argument must not be of type number. Received type number');let n=r.valueOf&&r.valueOf();if(n!=null&&n!==r)return a.from(n,t,e);let i=g0(r);if(i)return i;if(typeof Symbol<"u"&&Symbol.toPrimitive!=null&&typeof r[Symbol.toPrimitive]=="function")return a.from(r[Symbol.toPrimitive]("string"),t,e);throw new TypeError("The first argument must be one of type string, Buffer, ArrayBuffer, Array, or Array-like Object. Received type "+typeof r)}a.from=function(r,t,e){return Ft(r,t,e)};Object.setPrototypeOf(a.prototype,Uint8Array.prototype);Object.setPrototypeOf(a,Uint8Array);function _t(r){if(typeof r!="number")throw new TypeError('"size" argument must be of type number');if(r<0)throw new RangeError('The value "'+r+'" is invalid for option "size"')}function y0(r,t,e){return _t(r),r<=0?A(r):t!==void 0?typeof e=="string"?A(r).fill(t,e):A(r).fill(t):A(r)}a.alloc=function(r,t,e){return y0(r,t,e)};function ct(r){return _t(r),A(r<0?0:st(r)|0)}a.allocUnsafe=function(r){return ct(r)};a.allocUnsafeSlow=function(r){return ct(r)};function w0(r,t){if((typeof t!="string"||t==="")&&(t="utf8"),!a.isEncoding(t))throw new TypeError("Unknown encoding: "+t);let e=Tt(r,t)|0,n=A(e),i=n.write(r,t);return i!==e&&(n=n.slice(0,i)),n}function nt(r){let t=r.length<0?0:st(r.length)|0,e=A(t);for(let n=0;n<t;n+=1)e[n]=r[n]&255;return e}function b0(r){if(I(r,Uint8Array)){let t=new Uint8Array(r);return it(t.buffer,t.byteOffset,t.byteLength)}return nt(r)}function it(r,t,e){if(t<0||r.byteLength<t)throw new RangeError('"offset" is outside of buffer bounds');if(r.byteLength<t+(e||0))throw new RangeError('"length" is outside of buffer bounds');let n;return t===void 0&&e===void 0?n=new Uint8Array(r):e===void 0?n=new Uint8Array(r,t):n=new Uint8Array(r,t,e),Object.setPrototypeOf(n,a.prototype),n}function g0(r){if(a.isBuffer(r)){let t=st(r.length)|0,e=A(t);return e.length===0||r.copy(e,0,0,t),e}if(r.length!==void 0)return typeof r.length!="number"||ut(r.length)?A(0):nt(r);if(r.type==="Buffer"&&Array.isArray(r.data))return nt(r.data)}function st(r){if(r>=X)throw new RangeError("Attempt to allocate Buffer larger than maximum size: 0x"+X.toString(16)+" bytes");return r|0}function B0(r){return+r!=r&&(r=0),a.alloc(+r)}a.isBuffer=function(t){return t!=null&&t._isBuffer===!0&&t!==a.prototype};a.compare=function(t,e){if(I(t,Uint8Array)&&(t=a.from(t,t.offset,t.byteLength)),I(e,Uint8Array)&&(e=a.from(e,e.offset,e.byteLength)),!a.isBuffer(t)||!a.isBuffer(e))throw new TypeError('The "buf1", "buf2" arguments must be one of type Buffer or Uint8Array');if(t===e)return 0;let n=t.length,i=e.length;for(let o=0,c=Math.min(n,i);o<c;++o)if(t[o]!==e[o]){n=t[o],i=e[o];break}return n<i?-1:i<n?1:0};a.isEncoding=function(t){switch(String(t).toLowerCase()){case"hex":case"utf8":case"utf-8":case"ascii":case"latin1":case"binary":case"base64":case"ucs2":case"ucs-2":case"utf16le":case"utf-16le":return!0;default:return!1}};a.concat=function(t,e){if(!Array.isArray(t))throw new TypeError('"list" argument must be an Array of Buffers');if(t.length===0)return a.alloc(0);let n;if(e===void 0)for(e=0,n=0;n<t.length;++n)e+=t[n].length;let i=a.allocUnsafe(e),o=0;for(n=0;n<t.length;++n){let c=t[n];if(I(c,Uint8Array))o+c.length>i.length?(a.isBuffer(c)||(c=a.from(c)),c.copy(i,o)):Uint8Array.prototype.set.call(i,c,o);else if(a.isBuffer(c))c.copy(i,o);else throw new TypeError('"list" argument must be an Array of Buffers');o+=c.length}return i};function Tt(r,t){if(a.isBuffer(r))return r.length;if(ArrayBuffer.isView(r)||I(r,ArrayBuffer))return r.byteLength;if(typeof r!="string")throw new TypeError('The "string" argument must be one of type string, Buffer, or ArrayBuffer. Received type '+typeof r);let e=r.length,n=arguments.length>2&&arguments[2]===!0;if(!n&&e===0)return 0;let i=!1;for(;;)switch(t){case"ascii":case"latin1":case"binary":return e;case"utf8":case"utf-8":return ot(r).length;case"ucs2":case"ucs-2":case"utf16le":case"utf-16le":return e*2;case"hex":return e>>>1;case"base64":return Nt(r).length;default:if(i)return n?-1:ot(r).length;t=(""+t).toLowerCase(),i=!0}}a.byteLength=Tt;function E0(r,t,e){let n=!1;if((t===void 0||t<0)&&(t=0),t>this.length||((e===void 0||e>this.length)&&(e=this.length),e<=0)||(e>>>=0,t>>>=0,e<=t))return"";for(r||(r="utf8");;)switch(r){case"hex":return R0(this,t,e);case"utf8":case"utf-8":return Ot(this,t,e);case"ascii":return L0(this,t,e);case"latin1":case"binary":return O0(this,t,e);case"base64":return _0(this,t,e);case"ucs2":case"ucs-2":case"utf16le":case"utf-16le":return C0(this,t,e);default:if(n)throw new TypeError("Unknown encoding: "+r);r=(r+"").toLowerCase(),n=!0}}a.prototype._isBuffer=!0;function O(r,t,e){let n=r[t];r[t]=r[e],r[e]=n}a.prototype.swap16=function(){let t=this.length;if(t%2!==0)throw new RangeError("Buffer size must be a multiple of 16-bits");for(let e=0;e<t;e+=2)O(this,e,e+1);return this};a.prototype.swap32=function(){let t=this.length;if(t%4!==0)throw new RangeError("Buffer size must be a multiple of 32-bits");for(let e=0;e<t;e+=4)O(this,e,e+3),O(this,e+1,e+2);return this};a.prototype.swap64=function(){let t=this.length;if(t%8!==0)throw new RangeError("Buffer size must be a multiple of 64-bits");for(let e=0;e<t;e+=8)O(this,e,e+7),O(this,e+1,e+6),O(this,e+2,e+5),O(this,e+3,e+4);return this};a.prototype.toString=function(){let t=this.length;return t===0?"":arguments.length===0?Ot(this,0,t):E0.apply(this,arguments)};a.prototype.toLocaleString=a.prototype.toString;a.prototype.equals=function(t){if(!a.isBuffer(t))throw new TypeError("Argument must be a Buffer");return this===t?!0:a.compare(this,t)===0};a.prototype.inspect=function(){let t="",e=D.INSPECT_MAX_BYTES;return t=this.toString("hex",0,e).replace(/(.{2})/g,"$1 ").trim(),this.length>e&&(t+=" ... "),"<Buffer "+t+">"};mt&&(a.prototype[mt]=a.prototype.inspect);a.prototype.compare=function(t,e,n,i,o){if(I(t,Uint8Array)&&(t=a.from(t,t.offset,t.byteLength)),!a.isBuffer(t))throw new TypeError('The "target" argument must be one of type Buffer or Uint8Array. Received type '+typeof t);if(e===void 0&&(e=0),n===void 0&&(n=t?t.length:0),i===void 0&&(i=0),o===void 0&&(o=this.length),e<0||n>t.length||i<0||o>this.length)throw new RangeError("out of range index");if(i>=o&&e>=n)return 0;if(i>=o)return-1;if(e>=n)return 1;if(e>>>=0,n>>>=0,i>>>=0,o>>>=0,this===t)return 0;let c=o-i,s=n-e,u=Math.min(c,s),h=this.slice(i,o),x=t.slice(e,n);for(let f=0;f<u;++f)if(h[f]!==x[f]){c=h[f],s=x[f];break}return c<s?-1:s<c?1:0};function Lt(r,t,e,n,i){if(r.length===0)return-1;if(typeof e=="string"?(n=e,e=0):e>2147483647?e=2147483647:e<-2147483648&&(e=-2147483648),e=+e,ut(e)&&(e=i?0:r.length-1),e<0&&(e=r.length+e),e>=r.length){if(i)return-1;e=r.length-1}else if(e<0)if(i)e=0;else return-1;if(typeof t=="string"&&(t=a.from(t,n)),a.isBuffer(t))return t.length===0?-1:It(r,t,e,n,i);if(typeof t=="number")return t=t&255,typeof Uint8Array.prototype.indexOf=="function"?i?Uint8Array.prototype.indexOf.call(r,t,e):Uint8Array.prototype.lastIndexOf.call(r,t,e):It(r,[t],e,n,i);throw new TypeError("val must be string, number or Buffer")}function It(r,t,e,n,i){let o=1,c=r.length,s=t.length;if(n!==void 0&&(n=String(n).toLowerCase(),n==="ucs2"||n==="ucs-2"||n==="utf16le"||n==="utf-16le")){if(r.length<2||t.length<2)return-1;o=2,c/=2,s/=2,e/=2}function u(x,f){return o===1?x[f]:x.readUInt16BE(f*o)}let h;if(i){let x=-1;for(h=e;h<c;h++)if(u(r,h)===u(t,x===-1?0:h-x)){if(x===-1&&(x=h),h-x+1===s)return x*o}else x!==-1&&(h-=h-x),x=-1}else for(e+s>c&&(e=c-s),h=e;h>=0;h--){let x=!0;for(let f=0;f<s;f++)if(u(r,h+f)!==u(t,f)){x=!1;break}if(x)return h}return-1}a.prototype.includes=function(t,e,n){return this.indexOf(t,e,n)!==-1};a.prototype.indexOf=function(t,e,n){return Lt(this,t,e,n,!0)};a.prototype.lastIndexOf=function(t,e,n){return Lt(this,t,e,n,!1)};function m0(r,t,e,n){e=Number(e)||0;let i=r.length-e;n?(n=Number(n),n>i&&(n=i)):n=i;let o=t.length;n>o/2&&(n=o/2);let c;for(c=0;c<n;++c){let s=parseInt(t.substr(c*2,2),16);if(ut(s))return c;r[e+c]=s}return c}function I0(r,t,e,n){return q(ot(t,r.length-e),r,e,n)}function A0(r,t,e,n){return q(D0(t),r,e,n)}function U0(r,t,e,n){return q(Nt(t),r,e,n)}function F0(r,t,e,n){return q(N0(t,r.length-e),r,e,n)}a.prototype.write=function(t,e,n,i){if(e===void 0)i="utf8",n=this.length,e=0;else if(n===void 0&&typeof e=="string")i=e,n=this.length,e=0;else if(isFinite(e))e=e>>>0,isFinite(n)?(n=n>>>0,i===void 0&&(i="utf8")):(i=n,n=void 0);else throw new Error("Buffer.write(string, encoding, offset[, length]) is no longer supported");let o=this.length-e;if((n===void 0||n>o)&&(n=o),t.length>0&&(n<0||e<0)||e>this.length)throw new RangeError("Attempt to write outside buffer bounds");i||(i="utf8");let c=!1;for(;;)switch(i){case"hex":return m0(this,t,e,n);case"utf8":case"utf-8":return I0(this,t,e,n);case"ascii":case"latin1":case"binary":return A0(this,t,e,n);case"base64":return U0(this,t,e,n);case"ucs2":case"ucs-2":case"utf16le":case"utf-16le":return F0(this,t,e,n);default:if(c)throw new TypeError("Unknown encoding: "+i);i=(""+i).toLowerCase(),c=!0}};a.prototype.toJSON=function(){return{type:"Buffer",data:Array.prototype.slice.call(this._arr||this,0)}};function _0(r,t,e){return t===0&&e===r.length?rt.fromByteArray(r):rt.fromByteArray(r.slice(t,e))}function Ot(r,t,e){e=Math.min(r.length,e);let n=[],i=t;for(;i<e;){let o=r[i],c=null,s=o>239?4:o>223?3:o>191?2:1;if(i+s<=e){let u,h,x,f;switch(s){case 1:o<128&&(c=o);break;case 2:u=r[i+1],(u&192)===128&&(f=(o&31)<<6|u&63,f>127&&(c=f));break;case 3:u=r[i+1],h=r[i+2],(u&192)===128&&(h&192)===128&&(f=(o&15)<<12|(u&63)<<6|h&63,f>2047&&(f<55296||f>57343)&&(c=f));break;case 4:u=r[i+1],h=r[i+2],x=r[i+3],(u&192)===128&&(h&192)===128&&(x&192)===128&&(f=(o&15)<<18|(u&63)<<12|(h&63)<<6|x&63,f>65535&&f<1114112&&(c=f))}}c===null?(c=65533,s=1):c>65535&&(c-=65536,n.push(c>>>10&1023|55296),c=56320|c&1023),n.push(c),i+=s}return T0(n)}var At=4096;function T0(r){let t=r.length;if(t<=At)return String.fromCharCode.apply(String,r);let e="",n=0;for(;n<t;)e+=String.fromCharCode.apply(String,r.slice(n,n+=At));return e}function L0(r,t,e){let n="";e=Math.min(r.length,e);for(let i=t;i<e;++i)n+=String.fromCharCode(r[i]&127);return n}function O0(r,t,e){let n="";e=Math.min(r.length,e);for(let i=t;i<e;++i)n+=String.fromCharCode(r[i]);return n}function R0(r,t,e){let n=r.length;(!t||t<0)&&(t=0),(!e||e<0||e>n)&&(e=n);let i="";for(let o=t;o<e;++o)i+=P0[r[o]];return i}function C0(r,t,e){let n=r.slice(t,e),i="";for(let o=0;o<n.length-1;o+=2)i+=String.fromCharCode(n[o]+n[o+1]*256);return i}a.prototype.slice=function(t,e){let n=this.length;t=~~t,e=e===void 0?n:~~e,t<0?(t+=n,t<0&&(t=0)):t>n&&(t=n),e<0?(e+=n,e<0&&(e=0)):e>n&&(e=n),e<t&&(e=t);let i=this.subarray(t,e);return Object.setPrototypeOf(i,a.prototype),i};function w(r,t,e){if(r%1!==0||r<0)throw new RangeError("offset is not uint");if(r+t>e)throw new RangeError("Trying to access beyond buffer length")}a.prototype.readUintLE=a.prototype.readUIntLE=function(t,e,n){t=t>>>0,e=e>>>0,n||w(t,e,this.length);let i=this[t],o=1,c=0;for(;++c<e&&(o*=256);)i+=this[t+c]*o;return i};a.prototype.readUintBE=a.prototype.readUIntBE=function(t,e,n){t=t>>>0,e=e>>>0,n||w(t,e,this.length);let i=this[t+--e],o=1;for(;e>0&&(o*=256);)i+=this[t+--e]*o;return i};a.prototype.readUint8=a.prototype.readUInt8=function(t,e){return t=t>>>0,e||w(t,1,this.length),this[t]};a.prototype.readUint16LE=a.prototype.readUInt16LE=function(t,e){return t=t>>>0,e||w(t,2,this.length),this[t]|this[t+1]<<8};a.prototype.readUint16BE=a.prototype.readUInt16BE=function(t,e){return t=t>>>0,e||w(t,2,this.length),this[t]<<8|this[t+1]};a.prototype.readUint32LE=a.prototype.readUInt32LE=function(t,e){return t=t>>>0,e||w(t,4,this.length),(this[t]|this[t+1]<<8|this[t+2]<<16)+this[t+3]*16777216};a.prototype.readUint32BE=a.prototype.readUInt32BE=function(t,e){return t=t>>>0,e||w(t,4,this.length),this[t]*16777216+(this[t+1]<<16|this[t+2]<<8|this[t+3])};a.prototype.readBigUInt64LE=F(function(t){t=t>>>0,k(t,"offset");let e=this[t],n=this[t+7];(e===void 0||n===void 0)&&P(t,this.length-8);let i=e+this[++t]*2**8+this[++t]*2**16+this[++t]*2**24,o=this[++t]+this[++t]*2**8+this[++t]*2**16+n*2**24;return BigInt(i)+(BigInt(o)<<BigInt(32))});a.prototype.readBigUInt64BE=F(function(t){t=t>>>0,k(t,"offset");let e=this[t],n=this[t+7];(e===void 0||n===void 0)&&P(t,this.length-8);let i=e*2**24+this[++t]*2**16+this[++t]*2**8+this[++t],o=this[++t]*2**24+this[++t]*2**16+this[++t]*2**8+n;return(BigInt(i)<<BigInt(32))+BigInt(o)});a.prototype.readIntLE=function(t,e,n){t=t>>>0,e=e>>>0,n||w(t,e,this.length);let i=this[t],o=1,c=0;for(;++c<e&&(o*=256);)i+=this[t+c]*o;return o*=128,i>=o&&(i-=Math.pow(2,8*e)),i};a.prototype.readIntBE=function(t,e,n){t=t>>>0,e=e>>>0,n||w(t,e,this.length);let i=e,o=1,c=this[t+--i];for(;i>0&&(o*=256);)c+=this[t+--i]*o;return o*=128,c>=o&&(c-=Math.pow(2,8*e)),c};a.prototype.readInt8=function(t,e){return t=t>>>0,e||w(t,1,this.length),this[t]&128?(255-this[t]+1)*-1:this[t]};a.prototype.readInt16LE=function(t,e){t=t>>>0,e||w(t,2,this.length);let n=this[t]|this[t+1]<<8;return n&32768?n|4294901760:n};a.prototype.readInt16BE=function(t,e){t=t>>>0,e||w(t,2,this.length);let n=this[t+1]|this[t]<<8;return n&32768?n|4294901760:n};a.prototype.readInt32LE=function(t,e){return t=t>>>0,e||w(t,4,this.length),this[t]|this[t+1]<<8|this[t+2]<<16|this[t+3]<<24};a.prototype.readInt32BE=function(t,e){return t=t>>>0,e||w(t,4,this.length),this[t]<<24|this[t+1]<<16|this[t+2]<<8|this[t+3]};a.prototype.readBigInt64LE=F(function(t){t=t>>>0,k(t,"offset");let e=this[t],n=this[t+7];(e===void 0||n===void 0)&&P(t,this.length-8);let i=this[t+4]+this[t+5]*2**8+this[t+6]*2**16+(n<<24);return(BigInt(i)<<BigInt(32))+BigInt(e+this[++t]*2**8+this[++t]*2**16+this[++t]*2**24)});a.prototype.readBigInt64BE=F(function(t){t=t>>>0,k(t,"offset");let e=this[t],n=this[t+7];(e===void 0||n===void 0)&&P(t,this.length-8);let i=(e<<24)+this[++t]*2**16+this[++t]*2**8+this[++t];return(BigInt(i)<<BigInt(32))+BigInt(this[++t]*2**24+this[++t]*2**16+this[++t]*2**8+n)});a.prototype.readFloatLE=function(t,e){return t=t>>>0,e||w(t,4,this.length),M.read(this,t,!0,23,4)};a.prototype.readFloatBE=function(t,e){return t=t>>>0,e||w(t,4,this.length),M.read(this,t,!1,23,4)};a.prototype.readDoubleLE=function(t,e){return t=t>>>0,e||w(t,8,this.length),M.read(this,t,!0,52,8)};a.prototype.readDoubleBE=function(t,e){return t=t>>>0,e||w(t,8,this.length),M.read(this,t,!1,52,8)};function b(r,t,e,n,i,o){if(!a.isBuffer(r))throw new TypeError('"buffer" argument must be a Buffer instance');if(t>i||t<o)throw new RangeError('"value" argument is out of bounds');if(e+n>r.length)throw new RangeError("Index out of range")}a.prototype.writeUintLE=a.prototype.writeUIntLE=function(t,e,n,i){if(t=+t,e=e>>>0,n=n>>>0,!i){let s=Math.pow(2,8*n)-1;b(this,t,e,n,s,0)}let o=1,c=0;for(this[e]=t&255;++c<n&&(o*=256);)this[e+c]=t/o&255;return e+n};a.prototype.writeUintBE=a.prototype.writeUIntBE=function(t,e,n,i){if(t=+t,e=e>>>0,n=n>>>0,!i){let s=Math.pow(2,8*n)-1;b(this,t,e,n,s,0)}let o=n-1,c=1;for(this[e+o]=t&255;--o>=0&&(c*=256);)this[e+o]=t/c&255;return e+n};a.prototype.writeUint8=a.prototype.writeUInt8=function(t,e,n){return t=+t,e=e>>>0,n||b(this,t,e,1,255,0),this[e]=t&255,e+1};a.prototype.writeUint16LE=a.prototype.writeUInt16LE=function(t,e,n){return t=+t,e=e>>>0,n||b(this,t,e,2,65535,0),this[e]=t&255,this[e+1]=t>>>8,e+2};a.prototype.writeUint16BE=a.prototype.writeUInt16BE=function(t,e,n){return t=+t,e=e>>>0,n||b(this,t,e,2,65535,0),this[e]=t>>>8,this[e+1]=t&255,e+2};a.prototype.writeUint32LE=a.prototype.writeUInt32LE=function(t,e,n){return t=+t,e=e>>>0,n||b(this,t,e,4,4294967295,0),this[e+3]=t>>>24,this[e+2]=t>>>16,this[e+1]=t>>>8,this[e]=t&255,e+4};a.prototype.writeUint32BE=a.prototype.writeUInt32BE=function(t,e,n){return t=+t,e=e>>>0,n||b(this,t,e,4,4294967295,0),this[e]=t>>>24,this[e+1]=t>>>16,this[e+2]=t>>>8,this[e+3]=t&255,e+4};function Rt(r,t,e,n,i){Dt(t,n,i,r,e,7);let o=Number(t&BigInt(4294967295));r[e++]=o,o=o>>8,r[e++]=o,o=o>>8,r[e++]=o,o=o>>8,r[e++]=o;let c=Number(t>>BigInt(32)&BigInt(4294967295));return r[e++]=c,c=c>>8,r[e++]=c,c=c>>8,r[e++]=c,c=c>>8,r[e++]=c,e}function Ct(r,t,e,n,i){Dt(t,n,i,r,e,7);let o=Number(t&BigInt(4294967295));r[e+7]=o,o=o>>8,r[e+6]=o,o=o>>8,r[e+5]=o,o=o>>8,r[e+4]=o;let c=Number(t>>BigInt(32)&BigInt(4294967295));return r[e+3]=c,c=c>>8,r[e+2]=c,c=c>>8,r[e+1]=c,c=c>>8,r[e]=c,e+8}a.prototype.writeBigUInt64LE=F(function(t,e=0){return Rt(this,t,e,BigInt(0),BigInt("0xffffffffffffffff"))});a.prototype.writeBigUInt64BE=F(function(t,e=0){return Ct(this,t,e,BigInt(0),BigInt("0xffffffffffffffff"))});a.prototype.writeIntLE=function(t,e,n,i){if(t=+t,e=e>>>0,!i){let u=Math.pow(2,8*n-1);b(this,t,e,n,u-1,-u)}let o=0,c=1,s=0;for(this[e]=t&255;++o<n&&(c*=256);)t<0&&s===0&&this[e+o-1]!==0&&(s=1),this[e+o]=(t/c>>0)-s&255;return e+n};a.prototype.writeIntBE=function(t,e,n,i){if(t=+t,e=e>>>0,!i){let u=Math.pow(2,8*n-1);b(this,t,e,n,u-1,-u)}let o=n-1,c=1,s=0;for(this[e+o]=t&255;--o>=0&&(c*=256);)t<0&&s===0&&this[e+o+1]!==0&&(s=1),this[e+o]=(t/c>>0)-s&255;return e+n};a.prototype.writeInt8=function(t,e,n){return t=+t,e=e>>>0,n||b(this,t,e,1,127,-128),t<0&&(t=255+t+1),this[e]=t&255,e+1};a.prototype.writeInt16LE=function(t,e,n){return t=+t,e=e>>>0,n||b(this,t,e,2,32767,-32768),this[e]=t&255,this[e+1]=t>>>8,e+2};a.prototype.writeInt16BE=function(t,e,n){return t=+t,e=e>>>0,n||b(this,t,e,2,32767,-32768),this[e]=t>>>8,this[e+1]=t&255,e+2};a.prototype.writeInt32LE=function(t,e,n){return t=+t,e=e>>>0,n||b(this,t,e,4,2147483647,-2147483648),this[e]=t&255,this[e+1]=t>>>8,this[e+2]=t>>>16,this[e+3]=t>>>24,e+4};a.prototype.writeInt32BE=function(t,e,n){return t=+t,e=e>>>0,n||b(this,t,e,4,2147483647,-2147483648),t<0&&(t=4294967295+t+1),this[e]=t>>>24,this[e+1]=t>>>16,this[e+2]=t>>>8,this[e+3]=t&255,e+4};a.prototype.writeBigInt64LE=F(function(t,e=0){return Rt(this,t,e,-BigInt("0x8000000000000000"),BigInt("0x7fffffffffffffff"))});a.prototype.writeBigInt64BE=F(function(t,e=0){return Ct(this,t,e,-BigInt("0x8000000000000000"),BigInt("0x7fffffffffffffff"))});function Ht(r,t,e,n,i,o){if(e+n>r.length)throw new RangeError("Index out of range");if(e<0)throw new RangeError("Index out of range")}function Mt(r,t,e,n,i){return t=+t,e=e>>>0,i||Ht(r,t,e,4,34028234663852886e22,-34028234663852886e22),M.write(r,t,e,n,23,4),e+4}a.prototype.writeFloatLE=function(t,e,n){return Mt(this,t,e,!0,n)};a.prototype.writeFloatBE=function(t,e,n){return Mt(this,t,e,!1,n)};function kt(r,t,e,n,i){return t=+t,e=e>>>0,i||Ht(r,t,e,8,17976931348623157e292,-17976931348623157e292),M.write(r,t,e,n,52,8),e+8}a.prototype.writeDoubleLE=function(t,e,n){return kt(this,t,e,!0,n)};a.prototype.writeDoubleBE=function(t,e,n){return kt(this,t,e,!1,n)};a.prototype.copy=function(t,e,n,i){if(!a.isBuffer(t))throw new TypeError("argument should be a Buffer");if(n||(n=0),!i&&i!==0&&(i=this.length),e>=t.length&&(e=t.length),e||(e=0),i>0&&i<n&&(i=n),i===n||t.length===0||this.length===0)return 0;if(e<0)throw new RangeError("targetStart out of bounds");if(n<0||n>=this.length)throw new RangeError("Index out of range");if(i<0)throw new RangeError("sourceEnd out of bounds");i>this.length&&(i=this.length),t.length-e<i-n&&(i=t.length-e+n);let o=i-n;return this===t&&typeof Uint8Array.prototype.copyWithin=="function"?this.copyWithin(e,n,i):Uint8Array.prototype.set.call(t,this.subarray(n,i),e),o};a.prototype.fill=function(t,e,n,i){if(typeof t=="string"){if(typeof e=="string"?(i=e,e=0,n=this.length):typeof n=="string"&&(i=n,n=this.length),i!==void 0&&typeof i!="string")throw new TypeError("encoding must be a string");if(typeof i=="string"&&!a.isEncoding(i))throw new TypeError("Unknown encoding: "+i);if(t.length===1){let c=t.charCodeAt(0);(i==="utf8"&&c<128||i==="latin1")&&(t=c)}}else typeof t=="number"?t=t&255:typeof t=="boolean"&&(t=Number(t));if(e<0||this.length<e||this.length<n)throw new RangeError("Out of range index");if(n<=e)return this;e=e>>>0,n=n===void 0?this.length:n>>>0,t||(t=0);let o;if(typeof t=="number")for(o=e;o<n;++o)this[o]=t;else{let c=a.isBuffer(t)?t:a.from(t,i),s=c.length;if(s===0)throw new TypeError('The value "'+t+'" is invalid for argument "value"');for(o=0;o<n-e;++o)this[o+e]=c[o%s]}return this};var H={};function ft(r,t,e){H[r]=class extends e{constructor(){super(),Object.defineProperty(this,"message",{value:t.apply(this,arguments),writable:!0,configurable:!0}),this.name=`${this.name} [${r}]`,this.stack,delete this.name}get code(){return r}set code(i){Object.defineProperty(this,"code",{configurable:!0,enumerable:!0,value:i,writable:!0})}toString(){return`${this.name} [${r}]: ${this.message}`}}}ft("ERR_BUFFER_OUT_OF_BOUNDS",function(r){return r?`${r} is outside of buffer bounds`:"Attempt to access memory outside buffer bounds"},RangeError);ft("ERR_INVALID_ARG_TYPE",function(r,t){return`The "${r}" argument must be of type number. Received type ${typeof t}`},TypeError);ft("ERR_OUT_OF_RANGE",function(r,t,e){let n=`The value of "${r}" is out of range.`,i=e;return Number.isInteger(e)&&Math.abs(e)>2**32?i=Ut(String(e)):typeof e=="bigint"&&(i=String(e),(e>BigInt(2)**BigInt(32)||e<-(BigInt(2)**BigInt(32)))&&(i=Ut(i)),i+="n"),n+=` It must be ${t}. Received ${i}`,n},RangeError);function Ut(r){let t="",e=r.length,n=r[0]==="-"?1:0;for(;e>=n+4;e-=3)t=`_${r.slice(e-3,e)}${t}`;return`${r.slice(0,e)}${t}`}function H0(r,t,e){k(t,"offset"),(r[t]===void 0||r[t+e]===void 0)&&P(t,r.length-(e+1))}function Dt(r,t,e,n,i,o){if(r>e||r<t){let c=typeof t=="bigint"?"n":"",s;throw o>3?t===0||t===BigInt(0)?s=`>= 0${c} and < 2${c} ** ${(o+1)*8}${c}`:s=`>= -(2${c} ** ${(o+1)*8-1}${c}) and < 2 ** ${(o+1)*8-1}${c}`:s=`>= ${t}${c} and <= ${e}${c}`,new H.ERR_OUT_OF_RANGE("value",s,r)}H0(n,i,o)}function k(r,t){if(typeof r!="number")throw new H.ERR_INVALID_ARG_TYPE(t,"number",r)}function P(r,t,e){throw Math.floor(r)!==r?(k(r,e),new H.ERR_OUT_OF_RANGE(e||"offset","an integer",r)):t<0?new H.ERR_BUFFER_OUT_OF_BOUNDS:new H.ERR_OUT_OF_RANGE(e||"offset",`>= ${e?1:0} and <= ${t}`,r)}var M0=/[^+/0-9A-Za-z-_]/g;function k0(r){if(r=r.split("=")[0],r=r.trim().replace(M0,""),r.length<2)return"";for(;r.length%4!==0;)r=r+"=";return r}function ot(r,t){t=t||1/0;let e,n=r.length,i=null,o=[];for(let c=0;c<n;++c){if(e=r.charCodeAt(c),e>55295&&e<57344){if(!i){if(e>56319){(t-=3)>-1&&o.push(239,191,189);continue}else if(c+1===n){(t-=3)>-1&&o.push(239,191,189);continue}i=e;continue}if(e<56320){(t-=3)>-1&&o.push(239,191,189),i=e;continue}e=(i-55296<<10|e-56320)+65536}else i&&(t-=3)>-1&&o.push(239,191,189);if(i=null,e<128){if((t-=1)<0)break;o.push(e)}else if(e<2048){if((t-=2)<0)break;o.push(e>>6|192,e&63|128)}else if(e<65536){if((t-=3)<0)break;o.push(e>>12|224,e>>6&63|128,e&63|128)}else if(e<1114112){if((t-=4)<0)break;o.push(e>>18|240,e>>12&63|128,e>>6&63|128,e&63|128)}else throw new Error("Invalid code point")}return o}function D0(r){let t=[];for(let e=0;e<r.length;++e)t.push(r.charCodeAt(e)&255);return t}function N0(r,t){let e,n,i,o=[];for(let c=0;c<r.length&&!((t-=2)<0);++c)e=r.charCodeAt(c),n=e>>8,i=e%256,o.push(i),o.push(n);return o}function Nt(r){return rt.toByteArray(k0(r))}function q(r,t,e,n){let i;for(i=0;i<n&&!(i+e>=t.length||i>=r.length);++i)t[i+e]=r[i];return i}function I(r,t){return r instanceof t||r!=null&&r.constructor!=null&&r.constructor.name!=null&&r.constructor.name===t.name}function ut(r){return r!==r}var P0=(function(){let r="0123456789abcdef",t=new Array(256);for(let e=0;e<16;++e){let n=e*16;for(let i=0;i<16;++i)t[n+i]=r[e]+r[i]}return t})();function F(r){return typeof BigInt>"u"?$0:r}function $0(){throw new Error("BigInt not supported")}});var C=s0(Pt());var j0=r=>r/2**32|0,S0=r=>r>>>0;function $t(r,t,e,n){let i=j0(e),o=S0(e);r.setUint32(t,n?o:i,n),r.setUint32(t+4,n?i:o,n)}function jt(r){return r instanceof Uint8Array||ArrayBuffer.isView(r)&&r.constructor.name==="Uint8Array"&&"BYTES_PER_ELEMENT"in r&&r.BYTES_PER_ELEMENT===1}var $=r=>r?`"${r}" `:"";function _(r,t=""){if(typeof r!="number")throw new TypeError($(t)+"expected number, got "+typeof r);if(!Number.isSafeInteger(r)||r<0)throw new RangeError($(t)+"expected integer >= 0, got "+r);return r}function K(r,t="outputLen"){if(_(r,t),r>=2**29)throw new RangeError($(t)+"expected fewer than 2^29 bytes");return r}function St(r,t=""){if(typeof r!="boolean")throw new TypeError($(t)+"expected boolean, got type="+typeof r);return r}function j(r,t,e=""){if(jt(r)&&(t===void 0||r.length===t))return r;t!==void 0&&_(t,"length");let n=jt(r),i=t!==void 0?` of length ${t}`:"",o=n?`length=${r.length}`:`type=${typeof r}`,c=$(e)+"expected Uint8Array"+i+", got "+o;throw n?new RangeError(c):new TypeError(c)}function Vt(r){if(typeof r!="function"||typeof r.create!="function")throw new TypeError("expected hash wrapped by utils.createHasher");if(Object.prototype.hasOwnProperty.call(r,"tupleMode")&&r.tupleMode)throw new TypeError("expected a byte-stream hash");if(_(r.outputLen),_(r.blockLen),r.outputLen<1||r.blockLen<1)throw new Error("hash blockLen / outputLen must be >= 1")}function R(r,t=!0){if(t!==!0&&t!==!1)throw new TypeError('"checkFinished" expected boolean, got type='+typeof t);if(r.destroyed)throw new Error("hash was destroyed");if(t&&r.finished)throw new Error("digest() was already called")}function z(r,t){j(r,void 0,"output");let e=t.outputLen;if(!(r.length>=e))throw new RangeError('"output" expected length >= '+e)}function S(...r){for(let t=0;t<r.length;t++)r[t].fill(0)}function at(r){return new DataView(r.buffer,r.byteOffset,r.byteLength)}function Gt(r,t){try{return K(r.outputLen),r.update(t).digest()}catch(e){throw r.destroy(),e}}function Yt(r){let t;try{return t=new Uint8Array(K(r.outputLen)),r.digestInto(t),t}catch(e){throw t&&S(t),r.destroy(),e}}function ht(r,t,e,n=!1){let i=Uint8Array.prototype,o=Object.getPrototypeOf,c=ArrayBuffer.isView,s=Object.prototype.hasOwnProperty,u=Object.getOwnPropertyDescriptor(o(i),Symbol.toStringTag).get;return Object.freeze(Object.assign((x,f)=>n&&f!==void 0||!c(x)||o(x)!==i||u.call(x)!=="Uint8Array"||s.call(x,"length")||s.call(x,"buffer")||s.call(x,"byteOffset")||s.call(x,"byteLength")||x.length>t?r(x,f):e(x,x.length),r))}function V0(r,t,e){let n=t(void 0);return r.outputLen=n.outputLen,r.blockLen=n.blockLen,r.canXOF=n.canXOF,r.create=i=>t(i),e&&Object.assign(r,e),Object.freeze(r)}function J(r,t){return V0((n,i)=>{let o=r(i);try{return o.update(n).digest()}catch(c){throw o.destroy(),c}},r,t)}var Xt=r=>({oid:Uint8Array.from([6,9,96,134,72,1,101,3,4,2,r])});var N=class{constructor(t,e,n,i){p(this,"blockLen");p(this,"outputLen");p(this,"canXOF",!1);p(this,"padOffset");p(this,"isLE");p(this,"buffer");p(this,"view");p(this,"finished",!1);p(this,"length",0);p(this,"pos",0);p(this,"destroyed",!1);_(t,"blockLen"),_(e,"outputLen"),_(n,"padOffset"),St(i,"isLE"),this.blockLen=t,this.outputLen=e,this.padOffset=n,this.isLE=i,this.buffer=new Uint8Array(t),this.view=at(this.buffer)}update(t){R(this),j(t);let{view:e,buffer:n,blockLen:i}=this,o=t.length,c=!1;for(let s=0;s<o;){let u=Math.min(i-this.pos,o-s);if(u===i){if(o-s<2*i&&t.byteLength-s>=i){n.set(o===i?t:t.subarray(s,s+i)),this.process(e,0),n.fill(0),s+=i,c=!0;continue}let h=at(t);for(;i<=o-s;s+=i)this.process(h,s);c=!0;continue}n.set(s===0&&u===o?t:t.subarray(s,s+u),this.pos),this.pos+=u,s+=u,this.pos===i&&(this.process(e,0),this.pos=0,c=!0)}return this.length+=t.length,c&&this.roundClean(),this}digestInto(t){R(this),z(t,this),this.finished=!0;let{buffer:e,view:n,blockLen:i,isLE:o}=this,{pos:c}=this;e[c++]=128,e.fill(0,c),this.padOffset>i-c&&(this.process(n,0),e.fill(0)),$t(n,i-8,this.length*8,o),this.process(n,0),this.roundClean();let s=this.outputLen,u=s/4,h=this.get();if(s%4||u>h.length)throw new Error("invalid outputLen");for(let x=0,f=0;x<u;x++,f+=4){let d=h[x];o?(t[f]=d,t[f+1]=d>>>8,t[f+2]=d>>>16,t[f+3]=d>>>24):(t[f]=d>>>24,t[f+1]=d>>>16,t[f+2]=d>>>8,t[f+3]=d)}}digest(){let{buffer:t,outputLen:e}=this;this.digestInto(t);let n=t.slice(0,e);return this.destroy(),n}_cloneIntoMeta(t){let{buffer:e,length:n,finished:i,destroyed:o,pos:c}=this;return t.destroyed=o,t.finished=i,t.length=n,t.pos=c,c&&t.buffer.set(e),t}clone(){return this._cloneInto()}};function xt(r,t,e){let n=0;for(let i=2,o=0;o<r.length;i++){let c=2;for(;i%c;)c++;if(c===i){let s=t(i)%1*4294967296|0;r[o++]=s,n=(n<<5)-n+s|0}}if(n!==e)throw new Error("invalid SHA2 constants");return r}var lt=xt(new Uint32Array(8),Math.sqrt,-1516613119);var qt=xt(new Int32Array(64),Math.cbrt,-366505483),Z=new Int32Array(new ArrayBuffer(64)),pt=!1;function G0(r,t,e){r[t]=e>>>24,r[t+1]=e>>>16,r[t+2]=e>>>8,r[t+3]=e}var Y0=new Int32Array(8);function Kt(r,t){let e=r[0],n=r[1],i=r[2],o=r[3],c=r[4],s=r[5],u=r[6],h=r[7],x=0,f=0;for(let d=0;d<64;d+=2){let y=d&15,U=t[y];if(d>=16){let B=t[y+1&15],E=t[y+14&15];U=(U+((B>>>7|B<<25)^(B>>>18|B<<14)^B>>>3)|0)+(t[y+9&15]+((E>>>17|E<<15)^(E>>>19|E<<13)^E>>>10)|0)|0,t[y]=U}x=((h+qt[d]|0)+U|0)+(u^c&(s^u))|0,x=x+((c>>>6|c<<26)^(c>>>11|c<<21)^(c>>>25|c<<7))|0,f=((e>>>2|e<<30)^(e>>>13|e<<19)^(e>>>22|e<<10))+(e&n^i&(e^n))|0,h=u,u=s,s=c,c=o+x|0,o=i,i=n,n=e,e=x+f|0;let T=d+1&15,G=t[T];if(d>=16){let B=t[T+1&15],E=t[T+14&15];G=(G+((B>>>7|B<<25)^(B>>>18|B<<14)^B>>>3)|0)+(t[T+9&15]+((E>>>17|E<<15)^(E>>>19|E<<13)^E>>>10)|0)|0,t[T]=G}x=((h+qt[d+1]|0)+G|0)+(u^c&(s^u))|0,x=x+((c>>>6|c<<26)^(c>>>11|c<<21)^(c>>>25|c<<7))|0,f=((e>>>2|e<<30)^(e>>>13|e<<19)^(e>>>22|e<<10))+(e&n^i&(e^n))|0,h=u,u=s,s=c,c=o+x|0,o=i,i=n,n=e,e=x+f|0}r[0]=e+r[0]|0,r[1]=n+r[1]|0,r[2]=i+r[2]|0,r[3]=o+r[3]|0,r[4]=c+r[4]|0,r[5]=s+r[5]|0,r[6]=u+r[6]|0,r[7]=h+r[7]|0}function X0(r,t,e,n,i,o){o.set(e);for(let s=0;;s+=64){let u=Math.min(64,Math.max(0,t-s)),h=0;for(;h+4<=u;h+=4){let y=s+h;i[h>>>2]=r[y]<<24|r[y+1]<<16|r[y+2]<<8|r[y+3]}for(let y=h>>>2;y<16;y++)i[y]=0;let x=0,f=24;for(;h<u;h++,f-=8)x|=r[s+h]<<f;t>=s&&u<64&&(i[h>>>2]=x|128<<f);let d=t-s<56;if(d&&(i[15]=t*8),Kt(o,i),d)break}let c=new Uint8Array(n);for(let s=0;s<n;s+=4)G0(c,s,o[s>>>2]);return c}function q0(r,t,e,n){let i=!pt,o=i?Z:new Int32Array(16),c=i?Y0:new Int32Array(8);i&&(pt=!0);try{return X0(r,t,e,n,o,c)}finally{for(let s=0;s<16;s++)o[s]=0;for(let s=0;s<8;s++)c[s]=0;i&&(pt=!1)}}function K0(r,t){let e=r.outputLen;return ht(r,119,(n,i)=>q0(n,i,t,e))}var dt=class extends N{constructor(e,n){super(64,e,8,!1);p(this,"S");let i=new Int32Array(8);i.set(n),this.S=i}get(){return this.S}_cloneInto(e){return(e||(e=new this.constructor)).S.set(this.S),this._cloneIntoMeta(e)}process(e,n){for(let i=0;i<16;i++,n+=4)Z[i]=e.getInt32(n,!1);Kt(this.S,Z)}roundClean(){for(let e=0;e<16;e++)Z[e]=0}destroy(){this.destroyed=!0,this.buffer.fill(0);for(let e=0;e<8;e++)this.S[e]=0}},yt=class extends dt{constructor(){super(32,lt)}};var zt=K0(J(()=>new yt,Xt(1)),lt);var V=Uint32Array.from([1732584193,4023233417,2562383102,271733878,3285377520]),l=new Int32Array(new ArrayBuffer(64)),wt=class extends N{constructor(){super(64,20,8,!1);p(this,"A",V[0]|0);p(this,"B",V[1]|0);p(this,"C",V[2]|0);p(this,"D",V[3]|0);p(this,"E",V[4]|0)}get(){let{A:e,B:n,C:i,D:o,E:c}=this;return[e,n,i,o,c]}set(e,n,i,o,c){this.A=e|0,this.B=n|0,this.C=i|0,this.D=o|0,this.E=c|0}_cloneInto(e){return(e||(e=new this.constructor)).set(...this.get()),this._cloneIntoMeta(e)}process(e,n){for(let f=0;f<16;f++,n+=4)l[f]=e.getInt32(n,!1);let{A:i,B:o,C:c,D:s,E:u}=this,h,x;for(let f=0;f<15;f+=5)u=(((u+1518500249|0)+l[f]|0)+(s^o&(c^s))|0)+(i<<5|i>>>27)|0,o=o<<30|o>>>2,s=(((s+1518500249|0)+l[f+1]|0)+(c^i&(o^c))|0)+(u<<5|u>>>27)|0,i=i<<30|i>>>2,c=(((c+1518500249|0)+l[f+2]|0)+(o^u&(i^o))|0)+(s<<5|s>>>27)|0,u=u<<30|u>>>2,o=(((o+1518500249|0)+l[f+3]|0)+(i^s&(u^i))|0)+(c<<5|c>>>27)|0,s=s<<30|s>>>2,i=(((i+1518500249|0)+l[f+4]|0)+(u^c&(s^u))|0)+(o<<5|o>>>27)|0,c=c<<30|c>>>2;u=(((u+1518500249|0)+l[15]|0)+(s^o&(c^s))|0)+(i<<5|i>>>27)|0,o=o<<30|o>>>2,h=l[13]^l[8]^l[2]^l[0],x=l[0]=h<<1|h>>>31,s=(((s+1518500249|0)+x|0)+(c^i&(o^c))|0)+(u<<5|u>>>27)|0,i=i<<30|i>>>2,h=l[14]^l[9]^l[3]^l[1],x=l[1]=h<<1|h>>>31,c=(((c+1518500249|0)+x|0)+(o^u&(i^o))|0)+(s<<5|s>>>27)|0,u=u<<30|u>>>2,h=l[15]^l[10]^l[4]^l[2],x=l[2]=h<<1|h>>>31,o=(((o+1518500249|0)+x|0)+(i^s&(u^i))|0)+(c<<5|c>>>27)|0,s=s<<30|s>>>2,h=l[0]^l[11]^l[5]^l[3],x=l[3]=h<<1|h>>>31,i=(((i+1518500249|0)+x|0)+(u^c&(s^u))|0)+(o<<5|o>>>27)|0,c=c<<30|c>>>2;for(let f=20;f<40;f+=5)h=l[f+13&15]^l[f+8&15]^l[f+2&15]^l[f&15],x=l[f&15]=h<<1|h>>>31,u=(((u+1859775393|0)+x|0)+(o^(c^s))|0)+(i<<5|i>>>27)|0,o=o<<30|o>>>2,h=l[f+14&15]^l[f+9&15]^l[f+3&15]^l[f+1&15],x=l[f+1&15]=h<<1|h>>>31,s=(((s+1859775393|0)+x|0)+(i^(o^c))|0)+(u<<5|u>>>27)|0,i=i<<30|i>>>2,h=l[f+15&15]^l[f+10&15]^l[f+4&15]^l[f+2&15],x=l[f+2&15]=h<<1|h>>>31,c=(((c+1859775393|0)+x|0)+(u^(i^o))|0)+(s<<5|s>>>27)|0,u=u<<30|u>>>2,h=l[f&15]^l[f+11&15]^l[f+5&15]^l[f+3&15],x=l[f+3&15]=h<<1|h>>>31,o=(((o+1859775393|0)+x|0)+(s^(u^i))|0)+(c<<5|c>>>27)|0,s=s<<30|s>>>2,h=l[f+1&15]^l[f+12&15]^l[f+6&15]^l[f+4&15],x=l[f+4&15]=h<<1|h>>>31,i=(((i+1859775393|0)+x|0)+(c^(s^u))|0)+(o<<5|o>>>27)|0,c=c<<30|c>>>2;for(let f=40;f<60;f+=5)h=l[f+13&15]^l[f+8&15]^l[f+2&15]^l[f&15],x=l[f&15]=h<<1|h>>>31,u=(((u+-1894007588|0)+x|0)+(o&c|s&(o|c))|0)+(i<<5|i>>>27)|0,o=o<<30|o>>>2,h=l[f+14&15]^l[f+9&15]^l[f+3&15]^l[f+1&15],x=l[f+1&15]=h<<1|h>>>31,s=(((s+-1894007588|0)+x|0)+(i&o|c&(i|o))|0)+(u<<5|u>>>27)|0,i=i<<30|i>>>2,h=l[f+15&15]^l[f+10&15]^l[f+4&15]^l[f+2&15],x=l[f+2&15]=h<<1|h>>>31,c=(((c+-1894007588|0)+x|0)+(u&i|o&(u|i))|0)+(s<<5|s>>>27)|0,u=u<<30|u>>>2,h=l[f&15]^l[f+11&15]^l[f+5&15]^l[f+3&15],x=l[f+3&15]=h<<1|h>>>31,o=(((o+-1894007588|0)+x|0)+(s&u|i&(s|u))|0)+(c<<5|c>>>27)|0,s=s<<30|s>>>2,h=l[f+1&15]^l[f+12&15]^l[f+6&15]^l[f+4&15],x=l[f+4&15]=h<<1|h>>>31,i=(((i+-1894007588|0)+x|0)+(c&s|u&(c|s))|0)+(o<<5|o>>>27)|0,c=c<<30|c>>>2;for(let f=60;f<80;f+=5)h=l[f+13&15]^l[f+8&15]^l[f+2&15]^l[f&15],x=l[f&15]=h<<1|h>>>31,u=(((u+-899497514|0)+x|0)+(o^(c^s))|0)+(i<<5|i>>>27)|0,o=o<<30|o>>>2,h=l[f+14&15]^l[f+9&15]^l[f+3&15]^l[f+1&15],x=l[f+1&15]=h<<1|h>>>31,s=(((s+-899497514|0)+x|0)+(i^(o^c))|0)+(u<<5|u>>>27)|0,i=i<<30|i>>>2,h=l[f+15&15]^l[f+10&15]^l[f+4&15]^l[f+2&15],x=l[f+2&15]=h<<1|h>>>31,c=(((c+-899497514|0)+x|0)+(u^(i^o))|0)+(s<<5|s>>>27)|0,u=u<<30|u>>>2,h=l[f&15]^l[f+11&15]^l[f+5&15]^l[f+3&15],x=l[f+3&15]=h<<1|h>>>31,o=(((o+-899497514|0)+x|0)+(s^(u^i))|0)+(c<<5|c>>>27)|0,s=s<<30|s>>>2,h=l[f+1&15]^l[f+12&15]^l[f+6&15]^l[f+4&15],x=l[f+4&15]=h<<1|h>>>31,i=(((i+-899497514|0)+x|0)+(c^(s^u))|0)+(o<<5|o>>>27)|0,c=c<<30|c>>>2;this.set(i+this.A|0,o+this.B|0,c+this.C|0,s+this.D|0,u+this.E|0)}roundClean(){for(let e=0;e<16;e++)l[e]=0}destroy(){this.destroyed=!0,this.set(0,0,0,0,0),this.buffer.fill(0)}},Jt=J(()=>new wt);var Q=class{constructor(t,e){p(this,"oHash");p(this,"iHash");p(this,"blockLen");p(this,"outputLen");p(this,"canXOF",!1);p(this,"finished",!1);p(this,"destroyed",!1);if(Vt(t),j(e,void 0,"key"),this.iHash=t.create(),typeof this.iHash.update!="function")throw new Error("expected Hash instance");this.blockLen=this.iHash.blockLen,this.outputLen=this.iHash.outputLen;let n=this.blockLen,i=new Uint8Array(n),o,c;try{if(e.length>n){let s=t.create();try{o=new Uint8Array(K(s.outputLen)),s.update(e).digestInto(o)}finally{s.destroy()}}i.set(o??e);for(let s=0;s<i.length;s++)i[s]^=54;this.iHash.update(i),this.oHash=c=t.create();for(let s=0;s<i.length;s++)i[s]^=106;c.update(i)}catch(s){throw this.iHash.destroy(),c?.destroy(),s}finally{S(i),o&&S(o)}}update(t){return R(this),this.iHash.update(t),this}digestInto(t){R(this),z(t,this),this.finished=!0;let e=t.subarray(0,this.outputLen);this.iHash.digestInto(e),this.oHash.update(e),this.oHash.digestInto(e),this.destroy()}digest(){return R(this),Yt(this)}_cloneInto(t){let e=t;t||(t=Object.create(Object.getPrototypeOf(this),{}));let{oHash:n,iHash:i,finished:o,destroyed:c,blockLen:s,outputLen:u,canXOF:h}=this;return t=t,t.finished=o,t.destroyed=c,t.blockLen=s,t.outputLen=u,t.canXOF=h,t.oHash=n._cloneInto(e?.oHash),t.iHash=i._cloneInto(e?.iHash),t}clone(){return this._cloneInto()}destroy(){this.destroyed=!0,this.oHash.destroy(),this.iHash.destroy()}},Zt=(()=>{let r=((t,e,n)=>Gt(new Q(t,e),n));return r.create=(t,e)=>new Q(t,e),r})();var Wt=r=>typeof r=="string"?new TextEncoder().encode(r):new Uint8Array(r),Qt=r=>r==="sha1"?Jt:zt,vt=r=>{let t=[],e={update(n){return t.push(C.Buffer.from(Wt(n))),e},digest(n){let i=C.Buffer.from(r(new Uint8Array(C.Buffer.concat(t))));return n?i.toString(n):i}};return e};globalThis.LacriumNavegador={Buffer:C.Buffer,crypto:{createHash:r=>vt(t=>Qt(r)(t)),createHmac:(r,t)=>vt(e=>Zt(Qt(r),Wt(t),e)),randomBytes:r=>C.Buffer.from(globalThis.crypto.getRandomValues(new Uint8Array(r))),randomUUID:()=>{let r=globalThis.crypto.getRandomValues(new Uint8Array(16));r[6]=r[6]&15|64,r[8]=r[8]&63|128;let t=C.Buffer.from(r).toString("hex");return[t.slice(0,8),t.slice(8,12),t.slice(12,16),t.slice(16,20),t.slice(20)].join("-")}}};})();
/*! Bundled license information:

ieee754/index.js:
  (*! ieee754. BSD-3-Clause License. Feross Aboukhadijeh <https://feross.org/opensource> *)

buffer/index.js:
  (*!
   * The buffer module from node.js, for the browser.
   *
   * @author   Feross Aboukhadijeh <https://feross.org>
   * @license  MIT
   *)
*/

var criarGoogleFalso = (function () {
/* Imita o Google inteiro (login, Planilhas, Drive, Apps Script) para testar o servidor sem conta.
   A demonstração do app usa este mesmo arquivo, dentro do navegador. Desenvolvido por Adilton Andre */
const { crypto, Buffer } = LacriumNavegador;
return function criar(ligar) {
  const props = {}, cache = {}, central = {}, emails = [], painel = {}, refresh = {}, acesso = {}, codigos = {}, arq = {}, plan = {}, envios = {}, chamadas = { n: 0 }, gatilhos = [];
  let ativo = 'dono@x.com', travada = false, seq = 0;
  const G = { falha: null, ocr: null };
  const uid = p => p + String(++seq).padStart(12, '0');
  const sb = b => Array.from(b, x => x > 127 ? x - 256 : x), ub = b => Buffer.from(b.map(x => x & 255));
  const sha = b => crypto.createHash('sha256').update(b).digest('hex');
  const resp = (c, t, h) => ({ getResponseCode: () => c, getContentText: () => Buffer.isBuffer(t) ? t.toString() : typeof t === 'string' ? t : JSON.stringify(t), getHeaders: () => h || {}, getBlob: () => ({ getBytes: () => sb(t) }) });
  const col = s => s.split('').reduce((n, c) => n * 26 + c.charCodeAt(0) - 64, 0);
  /* "Aba!A2:C5", "Aba!B2:B", "Aba!A7" */
  const faixa = s => { const m = decodeURIComponent(s).match(/^(\w+)!([A-Z]+)(\d+)(?::([A-Z]+)(\d+)?)?$/); if (!m) throw Error('faixa ' + s); return { aba: m[1], c1: col(m[2]) - 1, l1: +m[3], c2: m[4] ? col(m[4]) : 0, l2: m[5] ? +m[5] : 0 }; };
  const ler = (P, s) => {
    const f = faixa(s); if (!P[f.aba]) throw Error('sem aba ' + f.aba);
    const v = P[f.aba].d.slice(f.l1 - 1, f.l2 || undefined).map(z => { z = z.slice(f.c1, f.c2 || undefined); while (z.length && (z[z.length - 1] === '' || z[z.length - 1] == null)) z.pop(); return z; });
    while (v.length && !v[v.length - 1].length) v.pop();
    return v.length ? { values: v } : {};
  };
  function fetch(url, o) {
    chamadas.n++;
    const m = (o.method || 'get').toLowerCase(), U = new URL(url), q = U.searchParams, h = o.headers || {};
    if (U.host === 'oauth2.googleapis.com') {
      const p = o.payload;
      if (U.pathname === '/tokeninfo') { const a = painel[p.access_token]; return a ? resp(200, { aud: a.aud || S.ctx.CONFIG.PAINEL_CLIENT_ID, email: a.email, email_verified: a.verificado === false ? 'false' : 'true', expires_in: '3000' }) : resp(400, { error: 'invalid_token' }); }
      if (p.client_secret !== 'S'.repeat(24)) return resp(401, { error: 'invalid_client' });
      if (p.grant_type === 'authorization_code') {
        const c = codigos[p.code]; delete codigos[p.code];
        if (!c || crypto.createHash('sha256').update(p.code_verifier).digest('base64').replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '') !== c.desafio) return resp(400, { error: 'invalid_grant' });
        const at = uid('at'), rt = uid('rt'); acesso[at] = c.sub; refresh[rt] = c.sub;
        return resp(200, { access_token: at, refresh_token: rt, scope: c.escopo, id_token: 'x.' + Buffer.from(JSON.stringify({ aud: p.client_id, sub: c.sub, email: c.email, name: c.nome, email_verified: true })).toString('base64') + '.y' });
      }
      const s = refresh[p.refresh_token]; if (!s) return resp(400, { error: 'invalid_grant' });
      const at = uid('at'); acesso[at] = s; return resp(200, { access_token: at });
    }
    if (envios[url]) {
      const e = envios[url], b = ub(o.payload), r = h['Content-Range'].match(/bytes (\d+)-(\d+)\/(\d+)/).map(Number);
      if (r[1] !== e.b.length || r[2] - r[1] + 1 !== b.length) throw Error('range');
      if (r[2] + 1 < r[3] && b.length % 262144) throw Error('parte precisa ser multipla de 256KB');
      e.b = Buffer.concat([e.b, b]);
      if (e.b.length < r[3]) { if (o.followRedirects !== false) throw Error('308'); return resp(308, ''); }
      const id = uid('arquivo'); arq[id] = { dono: e.dono, name: e.meta.name, parents: e.meta.parents, b: e.b }; return resp(200, { id });
    }
    const quem = acesso[(h.Authorization || '').slice(7)]; if (!quem) return resp(401, { error: 'x' });
    if (G.falha) { const f = G.falha(m, url); if (f) return resp(f, { error: 'forcado' }); }
    const corpo = o.payload ? JSON.parse(o.payload) : null; let r;
    if (U.host === 'sheets.googleapis.com') {
      if (U.pathname === '/v4/spreadsheets') { const id = uid('planilha'); plan[id] = {}; corpo.sheets.forEach(s => plan[id][s.properties.title] = { id: s.properties.sheetId, d: [] }); arq[id] = { dono: quem, name: corpo.properties.title, parents: ['root' + quem] }; return resp(200, { spreadsheetId: id }); }
      r = U.pathname.match(/^\/v4\/spreadsheets\/(\w+)(.*)$/); const P = plan[r[1]], resto = decodeURIComponent(r[2]);
      if (!P || arq[r[1]].dono !== quem || arq[r[1]].trashed) return resp(404, {});
      const cel = v => { if (typeof v === 'string' && v.length > 50000) throw Error('celula'); return v; };
      if (resto === '/values:batchGet') { if (url.length > 8000) throw Error('endereco longo demais'); return resp(200, { valueRanges: q.getAll('ranges').map(x => ler(P, x)) }); }
      if (resto === '/values:batchUpdate') { corpo.data.forEach(d => { const f = faixa(d.range); d.values.forEach((v, i) => P[f.aba].d[f.l1 - 1 + i] = v.slice()); }); return resp(200, {}); }
      if (resto === ':batchUpdate') { corpo.requests.forEach(x => { const g = x.deleteDimension.range, t = Object.values(P).find(z => z.id === g.sheetId); t.d.splice(g.startIndex, 1); }); return resp(200, {}); }
      if (q.get('valueInputOption') !== 'RAW') throw Error('RAW');
      if (resto.endsWith(':append')) { P[faixa(resto.slice(8, -7)).aba].d.push(...corpo.values.map(l => l.map(cel))); return resp(200, {}); }
      const f = faixa(resto.slice(8)); P[f.aba].d[f.l1 - 1] = corpo.values[0].map(cel); return resp(200, {});
    }
    if (U.pathname.startsWith('/upload')) { const u = 'https://up/' + uid('e'); envios[u] = { dono: quem, meta: corpo, b: Buffer.alloc(0) }; return resp(200, '', { Location: u }); }
    if (U.pathname === '/drive/v3/files' && m === 'post') { const id = uid('pasta_'); arq[id] = { dono: quem, name: corpo.name, parents: corpo.parents || ['root' + quem] }; return resp(200, { id }); }
    if (U.pathname === '/drive/v3/files') { const nm = q.get('q').match(/name = '(.*?)'/)[1]; return resp(200, { files: Object.keys(arq).filter(k => arq[k].dono === quem && arq[k].name === nm).map(k => ({ id: k })) }); }
    const [, , , , qual, sub] = U.pathname.split('/'); r = arq[qual]; if (!r || r.dono !== quem) return resp(404, {});
    if (sub === 'copy') { if (q.get('ocrLanguage') !== 'pt' || !corpo.parents[0]) throw Error('ocr'); const id = uid('copia'); arq[id] = { dono: quem, name: corpo.name, parents: corpo.parents, tipo: corpo.mimeType, texto: G.ocr ? G.ocr(r) : 'Magazine Luíza S/A\r\nCNPJ 47.960.950/0001-21\nGeladeira' }; return resp(200, { id }); }
    if (sub === 'export') { if (!r.tipo) throw Error('export'); return resp(200, '\ufeff' + r.texto); }
    if (m === 'delete') { delete arq[qual]; return resp(204, ''); }
    if (m === 'patch') { Object.assign(r, corpo); if (q.get('addParents')) r.parents = [q.get('addParents')]; return resp(200, { id: qual, sha256Checksum: r.b ? sha(r.b) : undefined }); }
    if (q.get('alt') === 'media') { const g = h.Range.match(/(\d+)-(\d+)/); return resp(206, Buffer.from(r.b.subarray(+g[1], +g[2] + 1))); }
    return resp(200, { trashed: !!r.trashed, parents: r.parents, sha256Checksum: r.b ? sha(r.b) : undefined });
  }
  class Aba {
    constructor() { this.d = []; } getLastRow() { return this.d.length; } getMaxRows() { return 1000; } setFrozenRows() {} deleteRow(n) { this.d.splice(n - 1, 1); }
    getRange(r, c, nr, nc) {
      const s = this;
      return { getValues: () => Array.from({ length: nr }, (_, i) => Array.from({ length: nc }, (_, j) => (s.d[r - 1 + i] || [])[j] ?? '')),
        setValues(v) { v.forEach((l, i) => s.d[r - 1 + i] = l.map(x => { if (typeof x === 'string' && x && x[0] !== "'" && r > 1) throw Error('texto sem apostrofo ' + x); return r > 1 && typeof x === 'string' ? x.slice(1) : x; })); return this; }, setFontWeight() {} };
    }
  }
  const ss = { getId: () => 'CENTRAL', insertSheet: n => central[n] = new Aba(), getSheetByName: n => central[n] };
  const S = { ctx: null };
  const servicos = {
    console: { log() {}, info() {}, warn(...e) { G.aviso = e.join(" "); }, error(...e) { G.erro = e.join(' '); } }, Logger: { log: t => S.log = t },
    UrlFetchApp: { fetch, fetchAll: l => l.map(x => fetch(x.url, x)) }, SpreadsheetApp: { create: () => ss, openById: () => ss, flush() {} },
    PropertiesService: { getScriptProperties: () => ({ getProperty: k => props[k] ?? null, setProperty: (k, v) => { props[k] = String(v); }, setProperties: o => Object.assign(props, o), deleteProperty: k => { delete props[k]; } }) },
    CacheService: { getScriptCache: () => ({ get: k => cache[k] ?? null, put: (k, v) => { if (k.length > 250) throw Error('chave'); cache[k] = String(v); }, remove: k => { delete cache[k]; } }) },
    LockService: { getScriptLock: () => ({ tryLock() { if (travada) return false; return travada = true; }, releaseLock() { travada = false; } }) },
    Session: { getScriptTimeZone: () => 'x', getActiveUser: () => ({ getEmail: () => ativo }), getEffectiveUser: () => ({ getEmail: () => 'dono@x.com' }) },
    ContentService: { MimeType: { JSON: 1 }, createTextOutput: t => ({ t, setMimeType() { return this; } }) }, MailApp: { sendEmail: (...a) => emails.push(a), getRemainingDailyQuota: () => G.cota ?? 100 },
    ScriptApp: { getProjectTriggers: () => gatilhos.map(n => ({ getHandlerFunction: () => n })), newTrigger: n => ({ timeBased: () => ({ everyDays: () => ({ atHour: () => ({ create: () => gatilhos.push(n) }) }) }) }) },
    Utilities: {
      getUuid: () => crypto.randomUUID(), DigestAlgorithm: { SHA_256: 1 }, MacAlgorithm: { HMAC_SHA_1: 1 }, Charset: { UTF_8: 1 }, sleep() {}, formatDate: d => new Date(d - 4 * 36e5).toISOString().slice(0, 10),
      computeDigest: (a, t) => sb(crypto.createHash('sha256').update(t).digest()), computeHmacSha256Signature: (v, k) => sb(crypto.createHmac('sha256', k).update(v).digest()),
      computeHmacSignature: (a, v, k) => sb(crypto.createHmac('sha1', ub(k)).update(ub(v)).digest()),
      base64Decode: s => sb(Buffer.from(s, 'base64')), base64Encode: b => ub(b).toString('base64'),
      base64EncodeWebSafe: s => Buffer.from(s).toString('base64').replace(/\+/g, '-').replace(/\//g, '_'), base64DecodeWebSafe: s => sb(Buffer.from(s.replace(/-/g, '+').replace(/_/g, '/'), 'base64')),
      newBlob: b => ({ getDataAsString: c => ub(b).toString(c === 'ISO-8859-1' ? 'latin1' : 'utf8') })
    }
  };
  S.ctx = ligar(servicos);
  const post = t => S.ctx.doPost({ postData: { contents: t } }).t;
  const api = (acao, token, dados) => JSON.parse(post(JSON.stringify({ acao, token: token || '', dados })));
  const google = (sub, email, nome, o = {}) => {
    const v = crypto.randomBytes(32).toString('hex'), c = uid('cod');
    codigos[c] = { sub, email, nome, desafio: crypto.createHash('sha256').update(v).digest('base64').replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''), escopo: o.escopo || 'openid https://www.googleapis.com/auth/drive.file' };
    return api('entrarGoogle', '', { codigo: c, verificador: o.verificador || v });
  };
  return Object.assign(S, { gatilhos, painel, props, cache, central, emails, arq, plan, refresh, acesso, chamadas, G, api, post, google, setAtivo: e => ativo = e,
    configurar() { S.ctx.instalar(); const cod = S.log.match(/CONFIGURAÇÃO: (\w+)/)[1]; return api('configurar', '', { codigo: cod, clientId: '123-abc.apps.googleusercontent.com', segredo: 'S'.repeat(24), chaveApi: 'K'.repeat(39) }); } });
};

})();
function ligarServidor(servicos) {
var { console, Logger, UrlFetchApp, SpreadsheetApp, PropertiesService, CacheService, LockService, Session, ContentService, MailApp, ScriptApp, Utilities } = servicos;
/**
 * LACRIUM - servidor único, na conta do desenvolvedor.
 * Atende todas as empresas pelo mesmo endereço. Os documentos ficam no Google
 * Drive de cada empresa: passam por aqui para conferir a permissão, mas não são
 * guardados aqui. O painel do desenvolvedor não tem nenhuma função que os abra.
 *
 * Desenvolvido por Adilton Andre - adiltonandre@gmail.com
 * (c) 2026 Todos os direitos reservados.
 */

var CONFIG = {
  VERSAO: '1.1',           // mudou? escreva o que mudou em Novidades.gs
  TEXTO_MAX: 12000,          // letras guardadas por documento para a busca (uma célula aceita 50 mil)
  LEITURAS_SEGUIDAS: 100,
  TAMANHO_MAX_MB: 20,
  PARTE_MB: 3,               // tamanho de cada pedaço no envio e na leitura de arquivos
  DIAS_CONECTADO: 30,
  HORAS_SESSAO: 12,
  TENTATIVAS_LOGIN: 5,
  MINUTOS_BLOQUEIO: 15,
  MINUTOS_PIN: 30,
  TENTATIVAS_PIN: 5,
  ITERACOES_SENHA: 20000,
  LINHAS_BLOCO: 400,         // linhas lidas por vez nas abas grandes
  LINHAS_HISTORICO: 200,     // registros por página do histórico
  DIAS_TESTE: 15,
  DIAS_PAINEL: 7,            // o painel do desenvolvedor pede o Google de novo depois disso
  PAINEL_CLIENT_ID: '403416463249-312j9inhrnhr4e1kr0s74krpck0v1joi.apps.googleusercontent.com',   // login do painel único (público)
  PEDIDOS_POR_HORA: 30,
  MAX_PEDIDOS: 200
};

var CONTATO = { nome: 'Adilton Andre', email: 'adiltonandre@gmail.com', whatsapp: '5569999772514' };

var CORES = ['#1f3f77', '#b45309', '#0f766e', '#7e22ce', '#a16207', '#be185d', '#0369a1', '#475569'];

/* Tipos aceitos: a extensão decide o tipo, nunca o que o navegador informa. */
var TIPOS = {
  pdf: 'application/pdf', jpg: 'image/jpeg', jpeg: 'image/jpeg', png: 'image/png', webp: 'image/webp',
  xml: 'text/xml', txt: 'text/plain', csv: 'text/csv', zip: 'application/zip',
  doc: 'application/msword', docx: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  xls: 'application/vnd.ms-excel', xlsx: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  ppt: 'application/vnd.ms-powerpoint', pptx: 'application/vnd.openxmlformats-officedocument.presentationml.presentation',
  odt: 'application/vnd.oasis.opendocument.text', ods: 'application/vnd.oasis.opendocument.spreadsheet'
};

/* meses: dá para escolher de 1 a 24 */
var PLANOS = { teste: 'Teste grátis', meses: 'Por mês', data: 'Até uma data', vitalicio: 'Sem vencimento' };

/* ===================== Instalação (uma vez, no editor) ===================== */

function instalar() {
  var eu = Session.getEffectiveUser().getEmail(), ativo = Session.getActiveUser().getEmail();
  if (!ativo || ativo !== eu) throw new Error('Somente o dono pode executar isto.');
  var p = PropertiesService.getScriptProperties();
  if (!p.getProperty('PLANILHA')) {
    var ss = SpreadsheetApp.create('Lacrium - Clientes (painel do desenvolvedor)');
    Object.keys(CENTRAL).forEach(function (n) {
      var aba = ss.insertSheet(n);
      aba.getRange(1, 1, 1, CENTRAL[n].length).setValues([CENTRAL[n]]).setFontWeight('bold');
      aba.setFrozenRows(1);
    });
    p.setProperty('PLANILHA', ss.getId());
  }
  if (!p.getProperty('PIMENTA')) p.setProperty('PIMENTA', aleatorio_(40));
  if (!p.getProperty('ASSINATURA')) p.setProperty('ASSINATURA', aleatorio_(48));
  p.setProperty('DONO', eu.toLowerCase());
  p.setProperty('CODIGO', aleatorio_(8));
  ligarAvisos_();
  Logger.log('Tudo pronto! CÓDIGO DE CONFIGURAÇÃO: ' + p.getProperty('CODIGO') + '\n\nAbra o link do Lacrium e use este código para ligar o login do Google.');
}

/* ===================== Entrada dos pedidos ===================== */

function doGet() { return ContentService.createTextOutput('Servidor do Lacrium no ar.'); }

function doPost(e) {
  BASE = null; JUNTAS = BASICAS; APARELHO = '';
  LIDAS = {};
  var r;
  try {
    var d;
    try { d = JSON.parse(e.postData.contents); } catch (x) { falha_('Pedido inválido.'); }
    r = api_(String(d.acao || ''), String(d.token || ''), d.dados && typeof d.dados === 'object' ? d.dados : {});
  } catch (x) {
    if (!x.amigavel) console.error(x && x.stack || x);
    r = JSON.stringify({ ok: false, erro: x.amigavel ? x.message : 'Algo deu errado no servidor. Tente de novo.', codigo: x.codigo || '' });
  }
  return ContentService.createTextOutput(r).setMimeType(ContentService.MimeType.JSON);
}

/* As listas ficam dentro de funções porque o Apps Script lê os arquivos um por um: aqui em cima,
   as funções dos outros arquivos ainda não existem. */
function acoes_publicas_() {
  return { estado: estado_, configurar: configurar_, entrarGoogle: entrarGoogle_, entrar: entrar_, verLink: verLink_, fachada: fachada_, fundoEntrada: fundoEntrada_ };
}
/* A conta Google só registra a empresa e recupera o administrador. Ela não abre documentos. */
function acoes_conta_() {
  return { situacao: situacaoConta_, pedir: pedir_, seletor: seletor_, registrarEmpresa: registrarEmpresa_, recuperarAdmin: recuperarAdmin_ };
}
function acoes_painel_() {
  return {
    painel: painel_, convidar: convidar_, salvarCliente: salvarCliente_, liberar: liberar_, renovar: renovar_,
    suspender: suspender_, reativar: reativar_, excluir: excluir_, salvarAjustes: salvarAjustes_
  };
}
/* nivel mínimo de cada ação é conferido dentro dela, documento por documento. docs: lê a lista de documentos junto. */
function acoes_() {
  return {
    inicio: { f: inicio_, docs: true },
    novidadesVistas: { f: novidadesVistas_ },
    sair: { f: sair_, senhaPendente: true, semPin: true, semDuas: true },
    desbloquear: { f: desbloquear_, semPin: true, semDuas: true },
    definirPin: { f: definirPin_ },
    aparelhos: { f: aparelhos_ },
    desconectarAparelho: { f: desconectarAparelho_ },
    trocarSenha: { f: trocarSenha_, senhaPendente: true, semDuas: true },
    iniciarDuas: { f: iniciarDuas_, semDuas: true },
    confirmarDuas: { f: confirmarDuas_, semDuas: true },
    desligarDuas: { f: desligarDuas_ },
    enviarParte: { f: enviarParte_, licenca: true, docs: true },
    salvarDocumento: { f: salvarDocumento_, licenca: true, docs: true },
    novaVersao: { f: novaVersao_, doc: 'editar', licenca: true, docs: true },
    editarDocumento: { f: editarDocumento_, doc: 'editar', docs: true },
    detalhes: { f: detalhes_, docs: true },
    conferirArquivo: { f: conferirArquivo_, docs: true },
    abrirArquivo: { f: abrirArquivo_, docs: true },
    registrarDownload: { f: registrarDownload_, doc: 'baixar', docs: true },
    miniaturas: { f: miniaturas_, docs: true },
    lerAntes: { f: lerAntes_, licenca: true, docs: true },
    descartarEnvio: { f: descartarEnvio_, docs: true },
    lerTexto: { f: lerTexto_, licenca: true, docs: true },
    buscarTexto: { f: buscarTexto_, docs: true },
    favoritar: { f: favoritar_, docs: true },
    apagarDocumento: { f: apagarDocumento_, doc: 'apagar', docs: true },
    restaurarDocumento: { f: restaurarDocumento_, doc: 'apagar', docs: true },
    eliminarDocumento: { f: eliminarDocumento_, pode: 'eliminar', docs: true, unico: true },
    criarLink: { f: criarLink_, doc: 'link', licenca: true, docs: true, unico: true },
    cancelarLink: { f: cancelarLink_, doc: 'link', docs: true },
    encaminhar: { f: encaminhar_, doc: 'encaminhar', licenca: true, docs: true },
    responderTarefa: { f: responderTarefa_, docs: true, unico: true },
    cancelarTarefa: { f: cancelarTarefa_ },
    salvarSetor: { f: salvarSetor_, pode: 'setores', unico: true },
    excluirSetor: { f: excluirSetor_, pode: 'setores', docs: true },
    salvarUsuario: { f: salvarUsuario_, pode: 'usuarios', unico: true },
    salvarTipo: { f: salvarTipo_, pode: 'setores', unico: true },
    excluirTipo: { f: excluirTipo_, pode: 'setores', docs: true },
    salvarEmpresa: { f: salvarEmpresa_, admin: true },
    historico: { f: historico_, pode: 'historico' },
    conferirLicenca: { f: conferirLicenca_, admin: true },
    assinar: { f: assinar_, admin: true }
  };
}

function tem_(o, k) { return Object.prototype.hasOwnProperty.call(o, k); }

function api_(acao, token, d) {
  if (tem_(acoes_publicas_(), acao)) return resposta_(acoes_publicas_()[acao](d));
  if (tem_(acoes_conta_(), acao)) return resposta_(acoes_conta_()[acao](d, abrirToken_(token, 'conta')));
  if (tem_(acoes_painel_(), acao)) {
    var dev = /^ya29\./.test(token) ? donoPeloGoogle_(token) : abrirToken_(token, 'painel');
    if (!ehDono_(dev.email)) falha_('Só o desenvolvedor abre o painel.', 'PAINEL');
    return resposta_(acoes_painel_()[acao](d));
  }
  if (!tem_(acoes_(), acao)) falha_('Ação desconhecida.');
  var regra = acoes_()[acao];
  JUNTAS = regra.docs ? BASICAS.concat('Documentos', acao === 'inicio' ? 'Tarefas' : []) : BASICAS;
  usarBase_(token.split('.')[0]);
  var u = usuarioDaSessao_(token);
  if (u.trocarSenha && !regra.senhaPendente) falha_('Crie sua nova senha para continuar.', 'TROCAR_SENHA');
  if (u.pin && !regra.semPin) exigirPin_(token, acao === 'inicio' && d.abertura);
  if (!regra.semDuas && faltaDuas_(u)) falha_('Ligue a verificação em duas etapas para continuar.', 'LIGAR_DUAS');
  if (regra.admin && u.perfil !== 'admin') falha_('Só o administrador pode fazer isso.');
  if (regra.pode && !pode_(u, regra.pode)) falha_(regra.pode === 'historico' ? 'Só o administrador, o auditor e quem o administrador autorizar veem o histórico.' : 'Só o administrador, ou quem ele autorizar, pode fazer isso.');
  /* Só o "não" explícito é barrado aqui; o resto (setor, confidencial) cada ação confere, sem contar o que existe. */
  if (regra.doc && u.perfil === 'usuario' && !pode_(u, regra.doc)) falha_('O administrador não liberou isso para o seu usuário.');
  if (regra.licenca) exigirLicenca_();
  /* A resposta se perdeu no caminho e o aparelho mandou o mesmo pedido outra vez: devolve a resposta pronta, sem fazer de novo. */
  var k = regra.unico && /^[\w-]{20,50}$/.test(String(d.pedido || '')) ? 'ped_' + BASE.id + '_' + u.id + '_' + d.pedido : '', cache = CacheService.getScriptCache(), pronta = k && cache.get(k);
  if (pronta) return pronta;
  var r = resposta_(regra.f(d, u, token));
  if (k && r.length < 90000) cache.put(k, r, 900);
  return r;
}

/* ===================== Login com o Google ===================== */

/* Painel único: o Google confirma de quem é o acesso e que ele foi dado ao painel, não a outro app. */
function donoPeloGoogle_(token) {
  if (!/^[\w.\-\/]{20,4000}$/.test(token)) falha_('Entre com a conta Google para continuar.', 'PAINEL');
  var cache = CacheService.getScriptCache(), k = 'pn_' + sha_(token), email = cache.get(k);
  if (email) return { email: email };
  var r = UrlFetchApp.fetch('https://oauth2.googleapis.com/tokeninfo', { method: 'post', payload: { access_token: token }, muteHttpExceptions: true }), j = {};
  if (r.getResponseCode() >= 500) falha_('O Google não respondeu. Tente de novo em instantes.');
  try { j = JSON.parse(r.getContentText() || '{}'); } catch (x) { console.warn('Resposta estranha do Google', r.getResponseCode()); }
  if (j.aud !== CONFIG.PAINEL_CLIENT_ID || !j.email || String(j.email_verified) !== 'true') falha_('Entre de novo com a conta Google.', 'PAINEL');
  email = String(j.email).toLowerCase();
  cache.put(k, email, Math.max(30, Math.min(600, Number(j.expires_in) || 30)));
  return { email: email };
}

function ehDono_(email) { return !!email && email === PropertiesService.getScriptProperties().getProperty('DONO'); }

function estado_() {
  var p = PropertiesService.getScriptProperties();
  if (!p.getProperty('PLANILHA')) return { instalado: false };
  var a = ajustes_();
  return { instalado: true, configurado: !!p.getProperty('CLIENT_ID'), clientId: p.getProperty('CLIENT_ID') || '', chaveApi: p.getProperty('CHAVE_API') || '', teste: a.teste ? CONFIG.DIAS_TESTE : 0, contato: contatoDev_(a) };
}

function contatoDev_(a) { return { nome: CONTATO.nome, email: CONTATO.email, whatsapp: a.whatsapp }; }

function configurar_(d) {
  limitar_('configurar', 10);
  var p = PropertiesService.getScriptProperties(), codigo = p.getProperty('CODIGO');
  if (!codigo || String(d.codigo || '').trim().toUpperCase() !== codigo) falha_('Código de configuração incorreto. Execute a função instalar para gerar outro.');
  var id = String(d.clientId || '').trim(), segredo = String(d.segredo || '').trim(), chave = String(d.chaveApi || '').trim();
  if (!/^\d+-[a-z0-9]+\.apps\.googleusercontent\.com$/.test(id)) falha_('O ID do cliente termina em .apps.googleusercontent.com. Confira se copiou inteiro.');
  if (segredo.length < 20 || /\s/.test(segredo)) falha_('A chave secreta do cliente parece incompleta.');
  if (!/^[\w-]{30,60}$/.test(chave)) falha_('A chave de API parece incompleta.');
  p.setProperties({ CLIENT_ID: id, CLIENT_SECRET: segredo, CHAVE_API: chave });
  p.deleteProperty('CODIGO');
}

/* O navegador traz um código que só serve uma vez; a troca pela autorização é feita aqui, com PKCE. */
function entrarGoogle_(d) {
  var p = PropertiesService.getScriptProperties();
  var r = UrlFetchApp.fetch('https://oauth2.googleapis.com/token', { method: 'post', muteHttpExceptions: true, payload: {
    code: String(d.codigo || ''), client_id: p.getProperty('CLIENT_ID'), client_secret: p.getProperty('CLIENT_SECRET'),
    redirect_uri: String(d.retorno || ''), code_verifier: String(d.verificador || ''), grant_type: 'authorization_code' } });
  var j = JSON.parse(r.getContentText() || '{}');
  if (!j.id_token) {
    console.warn('Login recusado', r.getResponseCode(), j.error, j.error_description);
    falha_('O Google não confirmou o login. Tente de novo.');
  }
  var q = JSON.parse(Utilities.newBlob(Utilities.base64DecodeWebSafe(j.id_token.split('.')[1])).getDataAsString());
  if (q.aud !== p.getProperty('CLIENT_ID') || !q.sub || !q.email || q.email_verified === false) falha_('Não consegui confirmar sua conta Google.');
  if (String(j.scope).indexOf('/auth/drive.file') < 0) falha_('Falta uma permissão. Entre de novo e deixe marcada a opção de arquivos do Google Drive: é lá que os documentos da empresa ficam.');
  if (!j.refresh_token) falha_('O Google não enviou a autorização completa. Entre de novo.');
  var email = String(q.email).toLowerCase(), nome = texto_(q.name || email.split('@')[0], 60, 'x');
  var saida = { painel: ehDono_(email) ? criarToken_('painel', q.sub, email, nome, CONFIG.DIAS_PAINEL) : '' };
  var c = clienteGoogle_(q.sub), g = c && PropertiesService.getScriptProperties().getProperty('G_' + c.id);
  if (g) {
    /* Empresa já registrada: renova a autorização do Drive. Não abre sessão: documentos, só com usuário e senha. */
    g = JSON.parse(g);
    g.chave = j.refresh_token;
    guardarBase_(c.id, g);
    CacheService.getScriptCache().put('at_' + c.id, j.access_token, 3000);
  } else CacheService.getScriptCache().put('rt_' + sha_(q.sub), j.refresh_token, 21600);
  saida.conta = criarToken_('conta', q.sub, email, nome, 1);
  saida.situacao = situacaoConta_({}, { sub: q.sub, email: email, nome: nome });
  return saida;
}

/* Token assinado: guarda quem é e até quando vale, e não dá para falsificar sem a chave do servidor. */
function criarToken_(tipo, sub, email, nome, dias) {
  var corpo = Utilities.base64EncodeWebSafe(JSON.stringify({ t: tipo, sub: sub, email: email, nome: nome, exp: Date.now() + dias * 864e5 }), Utilities.Charset.UTF_8);
  return corpo + '.' + assinarTexto_(corpo);
}
function assinarTexto_(t) { return hex_(Utilities.computeHmacSha256Signature(t, PropertiesService.getScriptProperties().getProperty('ASSINATURA'))); }
function abrirToken_(token, tipo) {
  var p = token.split('.'), codigo = tipo === 'painel' ? 'PAINEL' : 'SESSAO';
  if (p.length !== 2 || !p[0] || sha_(assinarTexto_(p[0])) !== sha_(p[1])) falha_('Entre com a conta Google para continuar.', codigo);
  var d = JSON.parse(Utilities.newBlob(Utilities.base64DecodeWebSafe(p[0])).getDataAsString());
  if (d.t !== tipo || d.exp < Date.now()) falha_('Entre de novo com a conta Google.', codigo);
  return d;
}

function clienteGoogle_(sub) { return ler_('Clientes').filter(function (c) { return c.google === String(sub); })[0]; }

/* ===================== Pedido, teste e registro da empresa ===================== */

function situacaoConta_(d, q) {
  var c = clienteGoogle_(q.sub), a = ajustes_();
  var s = c ? (c.status === 'ativo' ? (vencida_(c) ? 'vencida' : 'liberado') : c.status) : ehDono_(q.email) ? 'liberado' : 'novo';
  var r = { nome: q.nome, email: q.email, situacao: s, teste: a.teste ? CONFIG.DIAS_TESTE : 0, contato: contatoDev_(a) };
  if (c && PropertiesService.getScriptProperties().getProperty('G_' + c.id)) {
    usarBase_(c.id);
    r.licenca = { situacao: s === 'liberado' ? 'ativa' : s, validade: c.validade, teste: c.plano === 'teste' };
    r.situacao = 'registrada';
    r.empresa = { nome: config_('nome'), codigo: c.empresa, admins: ler_('Usuarios').filter(function (u) { return u.perfil === 'admin'; }).map(function (u) { return { id: u.id, nome: u.nome, usuario: u.usuario }; }) };
  }
  return r;
}

function pedir_(d, q) {
  var fone = fone_(d.whatsapp), codigo = String(d.codigo || '').trim().toUpperCase(), teste = d.modo === 'teste', novo = false;
  var c = comTrava_(function () {
    var atual = clienteGoogle_(q.sub), convite = null;
    if (atual && atual.status !== 'pendente') return atual;
    if (codigo) {
      convite = ler_('Clientes').filter(function (x) { return x.status === 'convite' && x.codigo === codigo; })[0];
      if (!convite) falha_('Código de ativação inválido ou já usado.');
    } else {
      if (teste && !ajustes_().teste) falha_('O teste grátis não está disponível agora. Escolha assinar.');
      if (!atual) {
        limitarHora_();
        if (ler_('Clientes').filter(function (x) { return x.status === 'pendente'; }).length >= CONFIG.MAX_PEDIDOS) falha_('Muitos pedidos no momento. Tente mais tarde.');
      }
    }
    var x = convite || atual || { id: novoId_(), empresa: empresaNova_(), plano: '', validade: '', limiteUsuarios: 0, valor: '', obs: '', codigo: '', criadoEm: agora_() };
    x.google = String(q.sub);
    x.email = q.email;
    x.whatsapp = fone;
    if (!convite) x.nome = q.nome;
    x.ultimoContato = agora_();
    if (convite) { x.status = 'ativo'; x.validade = x.validade || validadeDoConvite_(x); x.codigo = ''; }
    else if (teste) { x.status = 'ativo'; x.plano = 'teste'; x.validade = somarDias_(hoje_(), CONFIG.DIAS_TESTE); }
    else { x.status = 'pendente'; x.obs = x.obs || interesse_(d.interesse); }
    if (x._linha) gravar_('Clientes', x); else inserir_('Clientes', x);
    if (convite && atual) remover_('Clientes', achar_('Clientes', atual.id));
    novo = true;
    return x;
  });
  if (novo) avisarDono_(c, c.status === 'pendente' ? 'quer assinar e espera sua liberação' : c.plano === 'teste' ? 'começou o teste grátis' : 'ativou o convite');
  return situacaoConta_({}, q);
}

/* O pedido do cliente fica no começo das anotações; sai quando você atende. */
function semPedido_(obs) { return String(obs || '').replace(/^(Interesse: \d+ m\S+|Quer assinar)( \| )?/, ''); }
function interesse_(v) { v = Number(v); return v >= 1 && v <= 24 ? 'Interesse: ' + v + (v === 1 ? ' mês' : ' meses') : ''; }

function empresaNova_() {
  var usados = ler_('Clientes').map(function (c) { return c.empresa; }), f;
  do { f = aleatorio_(6); } while (usados.indexOf(f) >= 0);
  return f;
}

function chavePendente_(q) {
  var k = CacheService.getScriptCache().get('rt_' + sha_(q.sub));
  if (!k) falha_('Entre de novo com a conta Google para continuar.', 'SESSAO');
  return k;
}

/* Autorização curta, só para o próprio dono abrir o seletor de pastas do Google no celular dele. */
function seletor_(d, q) {
  BASE = { id: 'c' + sha_(q.sub).slice(0, 20), chave: chavePendente_(q) };
  return { acesso: tokenGoogle_() };
}

/* ===================== Licença ===================== */

function vencida_(c) { return !!c.validade && c.validade < hoje_(); }

function cliente_atual_() { return achar_('Clientes', BASE.id); }

/* Guardada por 10 minutos; toda mudança no painel apaga a cópia, então vale na hora. */
function licenca_(agora) {
  var cache = CacheService.getScriptCache(), k = 'lic_' + BASE.id, l = !agora && JSON.parse(cache.get(k) || 'null');
  if (!l) {
    var c = ler_('Clientes').filter(function (x) { return x.id === BASE.id; })[0];
    l = c ? { status: c.status, validade: c.validade, plano: PLANOS[c.plano] || '', teste: c.plano === 'teste', limiteUsuarios: Number(c.limiteUsuarios) || 0, contato: contatoDev_(ajustes_()) } : { status: 'bloqueado', contato: contatoDev_(ajustes_()) };
    cache.put(k, JSON.stringify(l), 600);
    if (c && String(c.ultimoContato).slice(0, 10) !== agora_().slice(0, 10)) {
      comTrava_(function () { var x = achar_('Clientes', c.id); x.ultimoContato = agora_(); gravar_('Clientes', x); });
    }
  }
  l.situacao = l.status !== 'ativo' ? 'bloqueado' : vencida_(l) ? 'vencida' : 'ativa';
  l.pode = l.situacao === 'ativa';
  return l;
}

function exigirLicenca_() {
  var l = licenca_();
  if (l.pode) return;
  falha_((l.situacao === 'bloqueado' ? 'A assinatura da empresa está suspensa.' : l.teste ? 'O teste grátis terminou.' : 'A assinatura da empresa venceu.') + ' Vocês continuam vendo e baixando tudo; para guardar novos documentos, renovem.');
}

function licencaVisivel_(u) {
  var l = licenca_();
  return u.perfil === 'admin' ? l : { situacao: l.situacao, pode: l.pode, teste: l.teste };
}

function conferirLicenca_() { return licenca_(true); }

/* O cliente toca em "Quero assinar" dentro do app. */
function assinar_(d, u) {
  limitar_('assinar_' + BASE.id, 5);
  var quer = interesse_(d.interesse);
  var c = comTrava_(function () {
    var x = cliente_atual_();
    x.obs = [quer || 'Quer assinar', semPedido_(x.obs)].filter(Boolean).join(' | ').slice(0, 1000);
    gravar_('Clientes', x);
    return x;
  });
  avisarDono_(c, 'quer assinar ou renovar');
  registrar_(u, 'Pediu a assinatura', quer);
}

function limitarHora_() {
  var cache = CacheService.getScriptCache(), n = Number(cache.get('pedidos') || 0);
  if (n >= CONFIG.PEDIDOS_POR_HORA) falha_('Muitos pedidos no momento. Tente mais tarde.');
  cache.put('pedidos', String(n + 1), 3600);
}

function email_(para, assunto, texto) {
  try { MailApp.sendEmail(para, assunto, texto + '\n\n--\nLacrium, desenvolvido por ' + CONTATO.nome, { name: 'Lacrium', replyTo: CONTATO.email }); }
  catch (e) { console.warn('E-mail não enviado', e); }
}

function avisarDono_(c, oque) {
  email_(PropertiesService.getScriptProperties().getProperty('DONO'), 'Lacrium: ' + c.nome + ' ' + oque,
    c.nome + ' ' + oque + '.\n\nWhatsApp: ' + (c.whatsapp || '-') + '\nE-mail: ' + c.email + (c.obs ? '\n' + c.obs : '') + '\n\nAbra o painel do desenvolvedor no Lacrium para ver.');
}

/* ===================== Painel do desenvolvedor =====================
   Nenhuma função daqui abre os documentos de uma empresa. */

function painel_() {
  return {
    hoje: hoje_(), ajustes: ajustes_(), planos: Object.keys(PLANOS).map(function (k) { return { id: k, nome: PLANOS[k] }; }),
    clientes: ler_('Clientes').map(cliente_),
    pagamentos: ler_('Pagamentos').map(function (p) { return { id: p.id, clienteId: p.clienteId, cliente: p.cliente, data: p.data, valor: Number(p.valor) || 0, plano: PLANOS[p.plano] || '', validade: p.validade }; }).reverse()
  };
}

function cliente_(c) {
  return {
    id: c.id, nome: c.nome, whatsapp: String(c.whatsapp), email: c.email, status: c.status, plano: c.plano, validade: c.validade, limiteUsuarios: Number(c.limiteUsuarios) || 0,
    valor: c.valor === '' ? null : Number(c.valor), obs: c.obs, codigo: c.status === 'convite' ? c.codigo : '', criadoEm: c.criadoEm, ultimoContato: c.ultimoContato
  };
}

function campos_(d, c) {
  c.nome = texto_(d.nome, 60, 'Informe o nome.');
  c.whatsapp = d.whatsapp ? fone_(d.whatsapp) : '';
  c.valor = valor_(d.valor);
  c.limiteUsuarios = limite_(d.limiteUsuarios);
  c.obs = String(d.obs || '').trim().slice(0, 1000);
  return c;
}
function limite_(v) { return Math.max(0, Math.min(999, Math.floor(Number(v) || 0))); }

/* prazo: { plano, meses, ate }. Meses somam ao que falta: quem paga adiantado não perde dias. */
function prazo_(d, atual) {
  if (!tem_(PLANOS, d.plano)) falha_('Escolha o prazo.');
  if (d.plano === 'vitalicio') return '';
  if (d.plano === 'teste') return somarDias_(hoje_(), CONFIG.DIAS_TESTE);
  if (d.plano === 'data') {
    var ate = data_(d.ate);
    if (!ate || ate < hoje_()) falha_('Escolha uma data de hoje em diante.');
    return ate;
  }
  return somarMeses_(atual && atual > hoje_() ? atual : hoje_(), meses_(d.meses));
}
function meses_(v) {
  v = Number(v);
  if (!(v >= 1 && v <= 24 && v === Math.floor(v))) falha_('Escolha de 1 a 24 meses.');
  return v;
}
function somarDias_(ymd, n) { var b = ymd.split('-').map(Number); return new Date(Date.UTC(b[0], b[1] - 1, b[2] + n)).toISOString().slice(0, 10); }
/* 31/01 + 1 mês = último dia de fevereiro */
function somarMeses_(ymd, n) {
  var b = ymd.split('-').map(Number), ultimo = new Date(Date.UTC(b[0], b[1] + n, 0)).getUTCDate();
  return new Date(Date.UTC(b[0], b[1] - 1 + n, Math.min(b[2], ultimo))).toISOString().slice(0, 10);
}

/* No convite o prazo só começa quando a pessoa ativa: os meses ficam no próprio código. */
function convidar_(d) {
  return comTrava_(function () {
    var c = campos_(d, { id: novoId_(), google: '', empresa: empresaNova_(), email: '', status: 'convite', plano: d.plano, validade: '', criadoEm: agora_(), ultimoContato: '' });
    var ate = prazo_(d, '');
    if (d.plano === 'data') c.validade = ate;
    c.codigo = aleatorio_(8) + (d.plano === 'meses' ? '-' + meses_(d.meses) : '');
    inserir_('Clientes', c);
    return cliente_(c);
  });
}
function validadeDoConvite_(c) {
  return prazo_({ plano: c.plano, meses: c.plano === 'meses' ? Number(String(c.codigo).split('-')[1]) : 0, ate: c.validade }, '');
}

function mudar_(id, f) {
  var c = comTrava_(function () {
    var x = achar_('Clientes', id);
    f(x);
    gravar_('Clientes', x);
    return x;
  });
  CacheService.getScriptCache().remove('lic_' + id);
  return cliente_(c);
}

function salvarCliente_(d) {
  return mudar_(d.id, function (c) {
    campos_(d, c);
    if (c.status === 'ativo' || c.status === 'bloqueado') {
      var v = data_(d.validade);
      if (v !== c.validade) { c.validade = v; c.plano = v ? 'data' : 'vitalicio'; }
    }
  });
}

function liberar_(d) {
  var c = mudar_(d.id, function (x) {
    if (x.status !== 'pendente') falha_('Este cliente já foi liberado. Atualize a lista.');
    x.validade = prazo_(d, '');
    x.plano = d.plano;
    x.status = 'ativo';
    x.obs = semPedido_(x.obs);
    x.limiteUsuarios = limite_(d.limiteUsuarios);
  });
  if (c.email) email_(c.email, 'Seu Lacrium foi liberado', 'Olá, ' + c.nome + '!\n\nSeu acesso ao Lacrium foi liberado' + (c.validade ? ' até ' + c.validade.split('-').reverse().join('/') : '') + '. Abra o app e entre com esta conta Google para registrar a sua empresa.' + (ajustes_().link ? '\n\n' + ajustes_().link : ''));
  return c;
}

function renovar_(d) {
  var valor = valor_(d.valor), data = data_(d.data) || hoje_();
  if (valor === '') falha_('Informe o valor recebido. Use 0 para cortesia.');
  if (!/^[a-zA-Z0-9-]{20,50}$/.test(String(d.pagamentoId || ''))) falha_('Atualize a página.');
  var r = comTrava_(function () {
    var c = achar_('Clientes', d.id);
    /* Toque duplo ou reenvio pela internet ruim não renova duas vezes. */
    if (ler_('Pagamentos').some(function (p) { return p.id === d.pagamentoId; })) return c;
    if (c.status === 'convite' || c.status === 'pendente') falha_('Libere o cliente antes de registrar pagamento.');
    c.validade = prazo_(d, c.validade);
    c.plano = d.plano;
    c.status = 'ativo';
    c.obs = semPedido_(c.obs);
    gravar_('Clientes', c);
    inserir_('Pagamentos', { id: d.pagamentoId, clienteId: c.id, cliente: c.nome, data: data, valor: valor, plano: d.plano, validade: c.validade });
    return c;
  });
  CacheService.getScriptCache().remove('lic_' + d.id);
  return cliente_(r);
}

function suspender_(d) { return mudar_(d.id, function (c) { if (c.status !== 'ativo') falha_('Só dá para suspender um cliente ativo.'); c.status = 'bloqueado'; }); }
function reativar_(d) { return mudar_(d.id, function (c) { if (c.status !== 'bloqueado') falha_('Este cliente não está suspenso.'); c.status = 'ativo'; }); }

/* Só pedidos e convites. Quem já registrou a empresa é suspenso, para não perder o acesso aos próprios documentos. */
function excluir_(d) {
  comTrava_(function () {
    var c = achar_('Clientes', d.id);
    if (PropertiesService.getScriptProperties().getProperty('G_' + c.id)) falha_('Esta empresa já tem documentos guardados. Use Suspender.');
    remover_('Clientes', c);
  });
}

function ajustes_() {
  var a = { whatsapp: CONTATO.whatsapp, teste: 'sim', link: '' };
  ler_('Ajustes').forEach(function (l) { if (tem_(a, l.chave)) a[l.chave] = String(l.valor); });
  a.teste = a.teste === 'sim';
  return a;
}

function salvarAjustes_(d) {
  var link = String(d.link || '').trim();
  if (link && !/^https?:\/\/[\w.:/-]+$/.test(link)) falha_('Link do app inválido.');
  var novo = { whatsapp: fone_(d.whatsapp), teste: d.teste ? 'sim' : 'nao', link: link };
  comTrava_(function () {
    Object.keys(novo).forEach(function (k) {
      var l = ler_('Ajustes').filter(function (x) { return x.chave === k; })[0];
      if (l) { l.valor = novo[k]; gravar_('Ajustes', l); } else inserir_('Ajustes', { chave: k, valor: novo[k] });
    });
  });
  return ajustes_();
}

function valor_(v) {
  if (v === null || v === undefined || v === '') return '';
  var n = Number(v);
  if (!isFinite(n) || n < 0 || n > 1e7) falha_('Valor inválido.');
  return n;
}

/* Guarda sempre com 55 na frente, do jeito que o link do WhatsApp precisa. */
function fone_(v) {
  var f = String(v || '').replace(/\D/g, '');
  if (f.length === 10 || f.length === 11) f = '55' + f;
  if (f.length < 12 || f.length > 13) falha_('Informe o WhatsApp com DDD.');
  return f;
}

/**
 * LACRIUM - a empresa: registro, entrada dos usuários, setores e administração.
 * Desenvolvido por Adilton Andre
 */

/* Ponto de partida de cada tipo de organização. O administrador muda tudo depois. */
var MODELOS = {
  empresa: {
    setores: [['Administrativo', 'ADM'], ['Financeiro', 'FIN'], ['Recursos Humanos', 'RH'], ['Fiscal e Contábil', 'FISC'], ['Jurídico', 'JUR'], ['Comercial', 'COM']],
    tipos: ['Contrato', 'Nota fiscal', 'Recibo', 'Comprovante de pagamento', 'Boleto', 'Proposta', 'Documento de funcionário', 'Folha de pagamento', 'Guia de imposto', 'Certidão', 'Alvará ou licença', 'Procuração', 'Ata', 'Contrato social', 'Laudo', 'Outros']
  },
  publico: {
    setores: [['Gabinete', 'GAB'], ['Secretaria', 'SEC'], ['Recursos Humanos', 'RH'], ['Contabilidade e Finanças', 'CONT'], ['Compras e Licitações', 'LIC'], ['Jurídico', 'JUR'], ['Controle Interno', 'CI'], ['Protocolo e Arquivo', 'ARQ']],
    tipos: ['Ofício', 'Memorando', 'Portaria', 'Decreto', 'Lei', 'Projeto de lei', 'Resolução', 'Ata', 'Processo administrativo', 'Processo de licitação', 'Contrato', 'Convênio', 'Empenho', 'Nota fiscal', 'Folha de pagamento', 'Documento de servidor', 'Parecer', 'Requerimento', 'Relatório', 'Certidão', 'Outros']
  },
  outra: {
    setores: [['Diretoria', 'DIR'], ['Secretaria', 'SEC'], ['Financeiro', 'FIN'], ['Projetos', 'PROJ']],
    tipos: ['Ata', 'Estatuto', 'Contrato', 'Convênio', 'Nota fiscal', 'Recibo', 'Comprovante de pagamento', 'Prestação de contas', 'Certidão', 'Ofício', 'Relatório', 'Ficha de associado', 'Outros']
  }
};

/* Regras da empresa e o que vale quando nada foi escolhido. */
var REGRAS = { nome: '', razao: '', cnpj: '', tipo: 'empresa', logo: '', cor: '', fundo: '', forca: '35', sistema: 'Lacrium', recado: '', minSenha: '8', manter: 'sim', links: 'sim', baixar: 'sim', voz: 'sim', avisos: 'sim', duas: 'nao' };

function config_(k) {
  var l = ler_('Config').filter(function (x) { return x.chave === k; })[0];
  return l ? String(l.valor) : REGRAS[k] || '';
}
function gravarConfig_(k, v) {
  var l = ler_('Config').filter(function (x) { return x.chave === k; })[0];
  if (l) { l.valor = v; gravar_('Config', l); } else inserir_('Config', { chave: k, valor: v });
}

/* ===================== Registro, com a conta Google da empresa ===================== */

function dadosEmpresa_(d) {
  return {
    nome: texto_(d.nome, 60, 'Informe o nome da empresa.'), razao: String(d.razao || '').replace(/\s+/g, ' ').trim().slice(0, 120),
    cnpj: cpfCnpj_(d.cnpj, 'cnpj'), tipo: tem_(MODELOS, d.tipo) ? d.tipo : 'empresa'
  };
}

function registrarEmpresa_(d, q) {
  var chave = chavePendente_(q), props = PropertiesService.getScriptProperties();
  var pai = String(d.pasta || '');
  if (pai && !/^[\w-]{10,100}$/.test(pai)) falha_('Pasta inválida. Escolha de novo.');
  var empresa = dadosEmpresa_(d), a = d.admin && typeof d.admin === 'object' ? d.admin : {};
  var nomeAdmin = texto_(a.nome, 60, 'Informe o nome do administrador.'), login = login_(a.usuario);
  var dona = empresa.cnpj && props.getProperty('CNPJ_' + empresa.cnpj);
  if (dona && !d.mesmoAssim && props.getProperty('G_' + dona)) falha_('Este CNPJ já está em outro registro do Lacrium. Se a empresa já usa o app, não registre de novo: peça o código da empresa e um usuário ao administrador dela.', 'PARECIDO');
  LIDAS.Config = [];                 // empresa nova: ainda não há regras próprias
  validarSenha_(a.senha, login);
  var senha = gerarSenha_(a.senha), cache = CacheService.getScriptCache(), marca = 'criando_' + sha_(q.sub);
  /* Reserva dentro da trava: dois toques no botão não registram duas vezes. */
  var c = comTrava_(function () {
    var x = clienteGoogle_(q.sub);
    if (!x && ehDono_(q.email)) {
      x = { id: novoId_(), google: String(q.sub), empresa: empresaNova_(), nome: q.nome, whatsapp: '', email: q.email, status: 'ativo', plano: 'vitalicio', validade: '', limiteUsuarios: 0, valor: '', obs: 'Uso próprio', codigo: '', criadoEm: agora_(), ultimoContato: agora_() };
      inserir_('Clientes', x);
    }
    if (!x || x.status !== 'ativo') falha_('Sua conta ainda não foi liberada.');
    if (vencida_(x)) falha_('O prazo terminou. Fale com o desenvolvedor para continuar.');
    if (props.getProperty('G_' + x.id)) falha_('Esta conta Google já registrou uma empresa.');
    if (cache.get(marca)) falha_('O registro já está em andamento. Espere alguns segundos.');
    cache.put(marca, '1', 120);
    return x;
  });
  var admin = { id: novoId_(), nome: nomeAdmin, usuario: login, senha: senha, perfil: 'admin', acessos: '', cargo: String(a.cargo || '').trim().slice(0, 60), ativo: true, trocarSenha: false, criadoEm: agora_(), ultimoAcesso: '', pin: '', duas: '', novidades: CONFIG.VERSAO, email: emailDe_('', login) };
  try {
    BASE = { id: c.id, chave: chave };
    criarBase_(pai, empresa.nome, empresa, MODELOS[empresa.tipo].setores, MODELOS[empresa.tipo].tipos);
    LIDAS = {};
    inserir_('Usuarios', admin);
    guardarBase_(c.id, BASE);
    if (empresa.cnpj && !dona) props.setProperty('CNPJ_' + empresa.cnpj, c.id);
  } catch (e) {
    /* Deu errado no meio: tira o que ficou pela metade para a pessoa poder tentar de novo. */
    if (BASE.pasta) { try { lixeiraDrive_(BASE.pasta); } catch (x) { console.warn('Sobrou pasta', x); } }
    cache.remove(marca);
    throw e;
  }
  /* No painel do desenvolvedor aparece o nome da empresa, com o da pessoa nas anotações. */
  comTrava_(function () {
    var x = achar_('Clientes', c.id);
    if (x.nome !== empresa.nome) x.obs = [x.obs, 'Responsável: ' + q.nome].filter(Boolean).join(' | ').slice(0, 1000);
    x.nome = empresa.nome;
    gravar_('Clientes', x);
  });
  registrar_(admin, 'Registrou a empresa', empresa.nome);
  cache.remove('rt_' + sha_(q.sub));
  return situacaoConta_({}, q);
}

/* A conta Google da empresa devolve o acesso quando nenhum administrador consegue entrar. */
function recuperarAdmin_(d, q) {
  var c = clienteGoogle_(q.sub);
  if (!c) falha_('Esta conta Google não registrou nenhuma empresa.');
  limitar_('recuperar_' + c.id, 5);
  usarBase_(c.id);
  validarSenha_(d.senha);
  var hash = gerarSenha_(d.senha);
  var u = comTrava_(function () {
    var x = achar_('Usuarios', d.id);
    if (x.perfil !== 'admin') falha_('Aqui só dá para recuperar um administrador.');
    x.senha = hash; x.trocarSenha = true; x.pin = ''; x.duas = ''; x.ativo = true;
    gravar_('Usuarios', x);
    encerrarSessoes_(x.id);
    return x;
  });
  CacheService.getScriptCache().remove('falhas_' + c.empresa + '_' + u.usuario);
  registrar_(u, 'Teve a senha recuperada pela conta Google da empresa', q.email);
  return { usuario: u.usuario };
}

/* ===================== Entrada dos usuários ===================== */

/* O que a tela de entrada mostra antes da senha: só a aparência que a empresa escolheu. Nada de usuários nem documentos. */
function aparencia_() { return { nome: config_('nome'), logo: config_('logo'), cor: config_('cor'), fundo: config_('fundo'), forca: config_('forca'), sistema: config_('sistema'), recado: config_('recado') }; }
function fachada_(d) {
  var codigo = String(d.empresa || '').trim().toUpperCase(), cache = CacheService.getScriptCache();
  if (!/^[A-Z0-9]{4,12}$/.test(codigo)) return null;
  var k = 'fachada_' + codigo, pronta = cache.get(k);
  if (pronta) return JSON.parse(pronta);
  limitar_('fachada', 300);          // segura quem tentar adivinhar códigos em série
  var c = ler_('Clientes').filter(function (x) { return x.empresa === codigo; })[0];
  if (!c || !PropertiesService.getScriptProperties().getProperty('G_' + c.id)) return null;
  usarBase_(c.id);
  var r = aparencia_();
  cache.put(k, JSON.stringify(r), 3600);
  return r;
}

/* A imagem de fundo da entrada é grande para uma célula: fica em pedaços na aba Miniaturas, e na configuração vai só o número da versão. */
function fundoEntrada_(d) {
  var f = fachada_(d);
  if (!f || !f.fundo) return null;
  limitar_('fundo', 200);
  var c = ler_('Clientes').filter(function (x) { return x.empresa === String(d.empresa).trim().toUpperCase(); })[0];
  usarBase_(c.id);
  var p = {};
  buscarLinhas_('Miniaturas', 'id', FUNDOS).forEach(function (l) { p[l.id] = l.img; });
  return { v: f.fundo, img: FUNDOS.map(function (k) { return p[k] || ''; }).join('') };
}
var FUNDOS = ['fundo-1', 'fundo-2', 'fundo-3'];
function gravarFundo_(img) {
  removerVarios_('Miniaturas', buscarLinhas_('Miniaturas', 'id', FUNDOS));
  FUNDOS.forEach(function (k, i) { var p = img.substr(i * 45000, 45000); if (p) inserir_('Miniaturas', { id: k, img: p }); });
}

function entrar_(d) {
  var empresa = String(d.empresa || '').trim().toUpperCase().slice(0, 12);
  var c = empresa && ler_('Clientes').filter(function (x) { return x.empresa === empresa; })[0];
  if (c && PropertiesService.getScriptProperties().getProperty('G_' + c.id)) usarBase_(c.id); else c = null;
  var login = String(d.usuario || '').trim().toLowerCase().slice(0, 60);
  var cache = CacheService.getScriptCache();
  var chave = 'falhas_' + empresa + '_' + sha_(login).slice(0, 32);
  var falhas = Number(cache.get(chave) || 0);
  if (falhas >= CONFIG.TENTATIVAS_LOGIN) falha_('Muitas tentativas. Espere ' + CONFIG.MINUTOS_BLOQUEIO + ' minutos e tente de novo.');
  var u = c && ler_('Usuarios').filter(function (x) { return x.usuario === login; })[0];
  function errou(msg, codigo) {
    cache.put(chave, String(falhas + 1), CONFIG.MINUTOS_BLOQUEIO * 60);
    if (u && falhas + 1 === CONFIG.TENTATIVAS_LOGIN) registrar_(u, 'Teve o acesso bloqueado por tentativas erradas', CONFIG.MINUTOS_BLOQUEIO + ' minutos');
    falha_(msg, codigo);
  }
  /* Confere uma senha falsa quando o usuário não existe, para o tempo de resposta não revelar isso. */
  var certa = conferirSenha_(String(d.senha || '').slice(0, 200), u ? u.senha : '');
  if (!u || !certa || !u.ativo) errou('Código da empresa, usuário ou senha incorretos.');
  if (u.duas) {
    if (!d.codigo) falha_('Digite o código do seu aplicativo autenticador.', 'DUAS');
    if (!conferirDuas_(u, u.duas, d.codigo)) errou('Código incorreto ou já usado. Espere o próximo e tente de novo.', 'DUAS');
  }
  cache.remove(chave);
  if (config_('manter') !== 'sim') d.manter = false;
  return abrirSessao_(u, d);
}

function abrirSessao_(u, d) {
  var token = BASE.id + '.' + aleatorio_(48), aparelho = String(d.aparelho || 'Aparelho').slice(0, 60);
  var prazo = d.manter ? CONFIG.DIAS_CONECTADO * 864e5 : CONFIG.HORAS_SESSAO * 36e5;
  comTrava_(function () {
    removerVarios_('Sessoes', ler_('Sessoes').filter(function (s) { return s.expira < Date.now(); }));
    inserir_('Sessoes', { hash: sha_(token), usuarioId: u.id, expira: Date.now() + prazo, aparelho: aparelho, criadaEm: agora_() });
    var atual = achar_('Usuarios', u.id);
    atual.ultimoAcesso = agora_();
    gravar_('Usuarios', atual);
  });
  CacheService.getScriptCache().put('aberta_' + sha_(token), '1', CONFIG.MINUTOS_PIN * 60);
  APARELHO = aparelho;
  registrar_(u, 'Entrou', '');
  return { token: token, trocarSenha: !!u.trocarSenha, nome: u.nome, empresa: config_('nome') };
}

function usuarioDaSessao_(token) {
  var h = sha_(token);
  var s = ler_('Sessoes').filter(function (x) { return x.hash === h && x.expira > Date.now(); })[0];
  var u = s && ler_('Usuarios').filter(function (x) { return x.id === s.usuarioId && x.ativo; })[0];
  if (!u) falha_('Sua sessão terminou. Entre de novo.', 'SESSAO');
  APARELHO = s.aparelho;
  return u;
}

function encerrarSessoes_(usuarioId, menosHash) {
  removerVarios_('Sessoes', ler_('Sessoes').filter(function (s) { return s.usuarioId === usuarioId && s.hash !== menosHash; }));
}

function sair_(d, u, token) {
  var h = sha_(token);
  comTrava_(function () { removerVarios_('Sessoes', ler_('Sessoes').filter(function (s) { return s.hash === h; })); });
  registrar_(u, 'Saiu', '');
}

function mudarUsuario_(id, f) {
  return comTrava_(function () { var x = achar_('Usuarios', id); f(x); gravar_('Usuarios', x); return x; });
}
function pedirSenha_(d, u) {
  limitar_('troca_' + u.id, 10);
  if (!conferirSenha_(String(d.senha || '').slice(0, 200), u.senha)) falha_('A senha não confere.');
}

function trocarSenha_(d, u, token) {
  limitar_('troca_' + u.id, 10);
  if (!conferirSenha_(String(d.atual || '').slice(0, 200), u.senha)) falha_('A senha atual não confere.');
  validarSenha_(d.nova, u.usuario);
  if (d.nova === d.atual) falha_('Escolha uma senha diferente da atual.');
  var hash = gerarSenha_(d.nova);
  comTrava_(function () {
    mudarUsuario_(u.id, function (x) { x.senha = hash; x.trocarSenha = false; });
    encerrarSessoes_(u.id, sha_(token));
  });
  registrar_(u, 'Trocou a senha', '');
}

/* PIN: atalho de 6 números para abrir o app sem digitar a senha. Quem confere é o servidor. */
function exigirPin_(token, abrindo) {
  var cache = CacheService.getScriptCache(), chave = 'aberta_' + sha_(token);
  if (abrindo) cache.remove(chave);
  if (!cache.get(chave)) falha_('Digite seu PIN.', 'PIN');
  cache.put(chave, '1', CONFIG.MINUTOS_PIN * 60);
}

function desbloquear_(d, u, token) {
  if (!u.pin) return;
  var cache = CacheService.getScriptCache(), h = sha_(token), chave = 'pin_' + h;
  var falhas = Number(cache.get(chave) || 0);
  if (falhas < CONFIG.TENTATIVAS_PIN && conferirSenha_(String(d.pin || '').slice(0, 20), u.pin)) {
    cache.remove(chave);
    cache.put('aberta_' + h, '1', CONFIG.MINUTOS_PIN * 60);
    return;
  }
  falhas++;
  cache.put(chave, String(falhas), 21600);
  if (falhas >= CONFIG.TENTATIVAS_PIN) {
    sair_(d, u, token);
    registrar_(u, 'Errou o PIN ' + falhas + ' vezes e foi desconectado', '');
    falha_('PIN errado ' + falhas + ' vezes. Entre com sua senha.', 'SESSAO');
  }
  falha_('PIN incorreto. Restam ' + (CONFIG.TENTATIVAS_PIN - falhas) + ' tentativas.');
}

function definirPin_(d, u) {
  pedirSenha_(d, u);
  var pin = String(d.pin || ''), hash = '';
  if (pin) {
    if (!/^\d{6}$/.test(pin)) falha_('O PIN precisa ter 6 números.');
    if (/^(\d)\1+$/.test(pin) || '01234567890'.indexOf(pin) >= 0 || '09876543210'.indexOf(pin) >= 0) falha_('Esse PIN é fácil demais de adivinhar. Escolha outro.');
    hash = gerarSenha_(pin);
  }
  mudarUsuario_(u.id, function (x) { x.pin = hash; });
  registrar_(u, pin ? 'Definiu o PIN' : 'Desligou o PIN', '');
}

/* Duas etapas: a empresa pode exigir de todos ou só dos administradores. */
function faltaDuas_(u) { var r = config_('duas'); return !u.duas && (r === 'todos' || r === 'admin' && u.perfil === 'admin'); }

function iniciarDuas_(d, u) {
  pedirSenha_(d, u);
  if (u.duas) falha_('A verificação em duas etapas já está ligada.');
  var semente = aleatorio_(32), segredo = base32_(chaveDuas_(u, semente));
  CacheService.getScriptCache().put('nova2_' + u.id, semente, 900);
  return { segredo: segredo, link: 'otpauth://totp/' + encodeURIComponent('Lacrium:' + u.usuario + ' (' + config_('nome') + ')') + '?secret=' + segredo + '&issuer=Lacrium' };
}
function confirmarDuas_(d, u) {
  limitar_('duas_' + u.id, 10);
  var cache = CacheService.getScriptCache(), semente = cache.get('nova2_' + u.id);
  if (!semente) falha_('O tempo acabou. Comece de novo.');
  if (!conferirDuas_(u, semente, d.codigo)) falha_('Código incorreto. Confira se a hora do celular está automática.');
  mudarUsuario_(u.id, function (x) { x.duas = semente; });
  cache.remove('nova2_' + u.id);
  registrar_(u, 'Ligou a verificação em duas etapas', '');
}
function desligarDuas_(d, u) {
  pedirSenha_(d, u);
  var r = config_('duas');
  if (r === 'todos' || r === 'admin' && u.perfil === 'admin') falha_('A empresa exige a verificação em duas etapas para o seu acesso.');
  mudarUsuario_(u.id, function (x) { x.duas = ''; });
  registrar_(u, 'Desligou a verificação em duas etapas', '');
}

function aparelhos_(d, u, token) {
  var h = sha_(token);
  return ler_('Sessoes').filter(function (s) { return s.usuarioId === u.id && s.expira > Date.now(); }).reverse().map(function (s) {
    return { id: s.hash.slice(0, 16), aparelho: s.aparelho || 'Aparelho', criadaEm: s.criadaEm, atual: s.hash === h };
  });
}

function desconectarAparelho_(d, u) {
  comTrava_(function () {
    removerVarios_('Sessoes', ler_('Sessoes').filter(function (s) { return s.usuarioId === u.id && s.hash.slice(0, 16) === d.id; }));
  });
  registrar_(u, 'Desconectou um aparelho', '');
}

/* ===================== Permissões =====================
   Administrador: tudo. Auditor: vê tudo e o histórico, não muda nada.
   Usuário: em cada setor, 1 vê, 2 vê e guarda, 3 cuida (também apaga e vê os confidenciais). */

var NIVEIS = { ver: 1, guardar: 2, cuidar: 3 };

function acessos_(u) {
  var r = {};
  lista_(u.acessos).forEach(function (p) { p = p.split(':'); if (tem_(NIVEIS, p[1])) r[p[0]] = p[1]; });
  return r;
}
function nivel_(u, setorId) {
  if (u.perfil === 'admin') return 3;
  if (u.perfil === 'auditor') return 1;
  var a = acessos_(u);
  return tem_(a, setorId) ? NIVEIS[a[setorId]] : 0;
}

/* Privilégios de cada usuário, além do acesso por setor. O valor é o de quem ainda não foi mexido.
   Ficam na coluna "acessos", junto dos setores, como nao:link ou sim:usuarios: só o que foge do padrão. */
var PRIVILEGIOS = { baixar: true, editar: true, encaminhar: true, link: true, apagar: true, historico: false, usuarios: false, setores: false, eliminar: false };
function pode_(u, k) {
  if (u.perfil === 'admin') return true;
  if (u.perfil === 'auditor') return k === 'historico' || k === 'baixar';
  var l = lista_(u.acessos);
  return PRIVILEGIOS[k] ? l.indexOf('nao:' + k) < 0 : l.indexOf('sim:' + k) >= 0;
}
function privilegios_(u) { var r = {}; Object.keys(PRIVILEGIOS).forEach(function (k) { r[k] = pode_(u, k); }); return r; }

/* Quem recebeu o privilégio "usuarios" só mexe em quem tem, no máximo, os mesmos acessos que ele.
   Sem isso, bastaria trocar a senha de alguém com mais acesso para entrar no lugar dele. */
function cuidaDe_(u, y) {
  if (u.perfil === 'admin') return true;
  if (y.perfil !== 'usuario' || y.id === u.id || pode_(y, 'usuarios')) return false;
  var a = acessos_(y);
  return Object.keys(a).every(function (s) { return nivel_(u, s) >= NIVEIS[a[s]]; }) && Object.keys(PRIVILEGIOS).every(function (k) { return !pode_(y, k) || pode_(u, k); });
}

/* ===================== Administração ===================== */

function inicio_(d, u) {
  var usuarios = ler_('Usuarios'), nomes = {}, admin = u.perfil === 'admin';
  usuarios.forEach(function (x) { nomes[x.id] = x.nome; });
  var docs = ler_('Documentos').filter(function (x) { return podeVer_(u, x); }), visiveis = {};
  docs.forEach(function (x) { if (!x.apagadoEm) visiveis[x.id] = true; });
  return {
    maxMB: CONFIG.TAMANHO_MAX_MB, parteMB: CONFIG.PARTE_MB, cores: CORES, tipos: Object.keys(TIPOS), versao: CONFIG.VERSAO,
    novidades: novidadesPara_(u), licenca: licencaVisivel_(u), empresa: Object.assign(empresaVisivel_(admin), pode_(u, 'usuarios') ? { codigo: cliente_atual_().empresa } : {}),
    eu: { id: u.id, nome: u.nome, usuario: u.usuario, cargo: u.cargo, perfil: u.perfil, pode: privilegios_(u), temPin: !!u.pin, temDuas: !!u.duas },
    setores: ler_('Setores').filter(function (s) { return nivel_(u, s.id); }).map(function (s) { return setorPublico_(s, u); }),
    todosSetores: !admin && pode_(u, 'setores') ? ler_('Setores').map(function (s) { return setorPublico_(s, u); }) : null,
    tiposDoc: ler_('Tipos').map(tipoPublico_),
    tarefas: minhasTarefas_(u, visiveis),
    documentos: docs.map(function (x) { return publico_(x, u, nomes); }),
    usuarios: pode_(u, 'usuarios') ? usuarios.filter(function (y) { return cuidaDe_(u, y); }).map(usuarioPublico_) : []
  };
}

function empresaVisivel_(admin) {
  var r = {};
  ['nome', 'razao', 'cnpj', 'tipo', 'logo', 'cor', 'fundo', 'forca', 'sistema', 'recado', 'links', 'baixar', 'voz', 'minSenha'].concat(admin ? ['manter', 'avisos', 'duas'] : []).forEach(function (k) { r[k] = config_(k); });
  if (admin) r.codigo = cliente_atual_().empresa;
  return r;
}
function setorPublico_(s, u) { return { id: s.id, nome: s.nome, sigla: s.sigla, cor: s.cor, nivel: nivel_(u, s.id) }; }
function tipoPublico_(t) { return { id: t.id, nome: t.nome, classe: String(t.classe), guardaAnos: Number(t.guardaAnos) || 0, destino: t.destino }; }
function usuarioPublico_(x) {
  return { id: x.id, nome: x.nome, usuario: x.usuario, cargo: x.cargo, email: x.email, perfil: x.perfil, acessos: acessos_(x), pode: privilegios_(x), ativo: !!x.ativo, temDuas: !!x.duas, ultimoAcesso: x.ultimoAcesso };
}

function salvarEmpresa_(d, u) {
  var n = dadosEmpresa_(d), logo = String(d.logo || '');
  if (logo && !(/^data:image\/(png|jpeg);base64,[A-Za-z0-9+\/=]+$/.test(logo) && logo.length < 45000)) falha_('Logotipo inválido. Escolha uma imagem PNG ou JPG.');
  n.logo = logo;
  n.cor = String(d.cor || '').toLowerCase();
  if (n.cor && !/^#[0-9a-f]{6}$/.test(n.cor)) falha_('Cor inválida.');
  var fundo = d.fundo === undefined || d.fundo === null ? null : String(d.fundo);       // nada: continua como está; vazio: volta para o do app
  if (fundo && !(/^data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+\/=]+$/.test(fundo) && fundo.length <= 135000)) falha_('Imagem de fundo inválida. Escolha uma imagem PNG ou JPG.');
  if (fundo !== null) n.fundo = fundo ? String(Date.now()) : '';
  n.forca = String(Math.max(10, Math.min(70, Math.round(Number(d.forca) || 35))));
  n.sistema = String(d.sistema || '').replace(/\s+/g, ' ').trim().slice(0, 30) || REGRAS.sistema;
  n.recado = String(d.recado || '').replace(/\s+/g, ' ').trim().slice(0, 160);
  n.minSenha = String(Math.max(8, Math.min(16, Math.floor(Number(d.minSenha) || 8))));
  ['manter', 'links', 'baixar', 'voz', 'avisos'].forEach(function (k) { n[k] = d[k] ? 'sim' : 'nao'; });
  n.duas = ['nao', 'admin', 'todos'].indexOf(d.duas) >= 0 ? d.duas : 'nao';
  var mudou = [];
  comTrava_(function () {
    if (fundo !== null) gravarFundo_(fundo);
    Object.keys(n).forEach(function (k) { if (config_(k) !== n[k]) { mudou.push(k); gravarConfig_(k, n[k]); } });
    if (mudou.indexOf('nome') >= 0) { var c = cliente_atual_(); c.nome = n.nome; gravar_('Clientes', c); }
  });
  CacheService.getScriptCache().remove('fachada_' + cliente_atual_().empresa);
  if (n.cnpj) PropertiesService.getScriptProperties().setProperty('CNPJ_' + n.cnpj, cliente_atual_().id);
  if (mudou.length) registrar_(u, 'Mudou os dados ou as regras da empresa', mudou.join(', '));
  return empresaVisivel_(true);
}

/* Para comparar nomes: sem acento, maiúscula, pontuação nem plural. "Notas Fiscais" e "nota fiscal" contam como iguais. */
function igualavel_(v) { return semAcento_(String(v || '')).replace(/[^a-z0-9]+/g, ' ').trim().split(' ').map(function (p) { return p.replace(/oes$/, 'ao').replace(/([aeo])is$/, '$1l').replace(/([a-z]{2})s$/, '$1'); }).join(' '); }
function semRepetir_(nomeAba, id, nome, msg) {
  var k = igualavel_(nome);
  if (ler_(nomeAba).some(function (x) { return x.id !== id && igualavel_(x.nome) === k; })) falha_(msg);
}

function salvarSetor_(d, u) {
  var nome = texto_(d.nome, 60, 'Informe o nome do setor.'), sigla = String(d.sigla || '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 6);
  var cor = CORES.indexOf(d.cor) >= 0 ? d.cor : CORES[0], renomeou = false;
  var s = comTrava_(function () {
    semRepetir_('Setores', d.id, nome, 'Já existe um setor com esse nome.');
    var x = d.id ? achar_('Setores', d.id) : { id: novoId_(), criadoEm: agora_(), pastaId: '' };
    renomeou = !!d.id && x.nome !== nome;
    x.nome = nome; x.sigla = sigla; x.cor = cor;
    if (d.id) gravar_('Setores', x); else inserir_('Setores', x);
    return x;
  });
  if (renomeou && s.pastaId) google_('patch', DRIVE + '/' + s.pastaId + '?supportsAllDrives=true&fields=id', { name: nome });
  registrar_(u, d.id ? 'Editou o setor' : 'Criou o setor', nome);
  return setorPublico_(s, u);
}

function excluirSetor_(d, u) {
  var s = comTrava_(function () {
    var x = achar_('Setores', d.id);
    if (ler_('Documentos').some(function (y) { return y.setorId === x.id; })) falha_('Este setor ainda tem documentos (veja também a lixeira). Mude-os de setor antes.');
    if (ler_('Setores').length < 2) falha_('Deixe pelo menos um setor.');
    ler_('Usuarios').forEach(function (z) {
      var l = lista_(z.acessos), n = l.filter(function (p) { return p.split(':')[0] !== x.id; });
      if (n.length !== l.length) { z.acessos = n.join(','); gravar_('Usuarios', z); }
    });
    remover_('Setores', x);
    return x;
  });
  registrar_(u, 'Excluiu o setor', s.nome);
}

/* Tipo de documento, com o prazo de guarda da tabela de temporalidade da empresa. */
function salvarTipo_(d, u) {
  var nome = texto_(d.nome, 60, 'Informe o nome do tipo.'), anos = Math.floor(Number(d.guardaAnos) || 0);
  if (anos < 0 || anos > 100) falha_('O prazo de guarda vai de 0 a 100 anos.');
  var destino = ['eliminar', 'permanente'].indexOf(d.destino) >= 0 ? d.destino : '';
  var t = comTrava_(function () {
    semRepetir_('Tipos', d.id, nome, 'Esse tipo já existe.');
    var x = d.id ? achar_('Tipos', d.id) : { id: novoId_() };
    x.nome = nome; x.classe = String(d.classe || '').trim().slice(0, 30); x.guardaAnos = destino === 'permanente' ? 0 : anos; x.destino = destino;
    if (d.id) gravar_('Tipos', x); else inserir_('Tipos', x);
    return x;
  });
  registrar_(u, d.id ? 'Editou o tipo de documento' : 'Criou o tipo de documento', nome + (t.destino === 'permanente' ? ', guarda permanente' : anos ? ', guarda de ' + anos + ' anos' : ''));
  return tipoPublico_(t);
}

function excluirTipo_(d, u) {
  var t = comTrava_(function () {
    var x = achar_('Tipos', d.id);
    if (ler_('Documentos').some(function (y) { return y.tipoId === x.id; })) falha_('Há documentos deste tipo (veja também a lixeira). Mude-os antes.');
    if (ler_('Tipos').length < 2) falha_('Deixe pelo menos um tipo.');
    remover_('Tipos', x);
    return x;
  });
  registrar_(u, 'Excluiu o tipo de documento', t.nome);
}

/* E-mail só para receber os avisos. Quem usa o e-mail como usuário não precisa digitar de novo. */
function emailDe_(v, login) {
  var e = String(v || '').trim().toLowerCase().slice(0, 100);
  if (e && !/^[^\s@,;<>"]+@[^\s@,;<>"]+\.[a-z]{2,}$/.test(e)) falha_('E-mail para avisos inválido.');
  return e || (/^[^@]+@[^@]+\.[a-z]{2,}$/.test(login) ? login : '');
}

function salvarUsuario_(d, u) {
  var chefe = u.perfil === 'admin';
  var nome = texto_(d.nome, 60, 'Informe o nome.'), login = login_(d.usuario), ativo = d.ativo !== false;
  var perfil = ['admin', 'auditor', 'usuario'].indexOf(d.perfil) >= 0 ? d.perfil : 'usuario';
  var email = emailDe_(d.email, login);
  if (!d.id || d.senha) validarSenha_(d.senha, login);
  if (!chefe && perfil !== 'usuario') falha_('Só o administrador cria outro administrador ou auditor.');
  if (!chefe && d.id === u.id) falha_('Você não pode mudar os seus próprios acessos. Peça ao administrador.');
  if (d.id === u.id && (perfil !== 'admin' || !ativo)) falha_('Você não pode tirar o seu próprio acesso de administrador.');
  if (d.id === u.id && d.senha) falha_('Para mudar a sua senha, use a tela Conta.');
  var hash = d.senha ? gerarSenha_(d.senha) : '', limite = licenca_().limiteUsuarios || 0, antigo = '';
  var x = comTrava_(function () {
    var todos = ler_('Usuarios');
    if (limite && ativo && todos.filter(function (y) { return y.ativo && y.id !== d.id; }).length + 1 > limite) falha_('O plano da empresa permite ' + limite + ' usuários ativos.');
    var igual = todos.filter(function (y) { return y.usuario === login && y.id !== d.id; })[0];
    if (igual) falha_('Esse usuário já existe' + (igual.ativo ? '' : ', com o acesso bloqueado') + ': ' + igual.nome + '. ' + (igual.ativo ? 'Escolha outro.' : 'Em vez de criar outro, abra o cadastro dessa pessoa e libere o acesso.'));
    var eu = todos.filter(function (y) { return y.id === d.id; })[0], k = igualavel_(nome);
    var gemeo = todos.filter(function (y) { return y.id !== d.id && ((!eu || igualavel_(eu.nome) !== k) && igualavel_(y.nome) === k || email && (!eu || eu.email !== email) && y.email === email); })[0];
    if (gemeo && !d.mesmoAssim) falha_('Já existe um cadastro parecido: ' + gemeo.nome + ', que entra com ' + gemeo.usuario + (gemeo.ativo ? '' : ' (acesso bloqueado)') + '. Se for a mesma pessoa, cancele e use o cadastro que já existe.', 'PARECIDO');
    var pedido = d.acessos && typeof d.acessos === 'object' ? d.acessos : {};
    var acessos = perfil !== 'usuario' ? [] : ler_('Setores').filter(function (s) { return tem_(pedido, s.id) && tem_(NIVEIS, pedido[s.id]); }).map(function (s) { return s.id + ':' + pedido[s.id]; });
    if (perfil === 'usuario' && !acessos.length) falha_('Escolha o acesso em pelo menos um setor.');
    if (!chefe && acessos.some(function (a) { a = a.split(':'); return nivel_(u, a[0]) < NIVEIS[a[1]]; })) falha_('Você só pode dar o acesso que você mesmo tem no setor.');
    if (!chefe && eu && !cuidaDe_(u, eu)) falha_('Só o administrador muda o cadastro desta pessoa.');
    /* Privilégios: o administrador escolhe. Outra pessoa não dá nem tira; em cadastro novo, quem cria não passa o que não tem. */
    if (perfil === 'usuario') Object.keys(PRIVILEGIOS).forEach(function (k) {
      var padrao = PRIVILEGIOS[k], quer = chefe && d.pode && typeof d.pode === 'object' && tem_(d.pode, k) ? d.pode[k] === true : eu && eu.perfil === 'usuario' ? pode_(eu, k) : chefe ? padrao : padrao && pode_(u, k);
      if (quer !== padrao) acessos.push((quer ? 'sim:' : 'nao:') + k);
    });
    var y = d.id ? achar_('Usuarios', d.id) : { id: novoId_(), criadoEm: agora_(), ultimoAcesso: '', pin: '', duas: '', novidades: CONFIG.VERSAO };
    antigo = d.id ? y.perfil + '|' + y.acessos + '|' + !!y.ativo : '';
    y.nome = nome; y.usuario = login; y.cargo = String(d.cargo || '').trim().slice(0, 60); y.email = email; y.perfil = perfil; y.acessos = acessos.join(','); y.ativo = ativo;
    if (hash) { y.senha = hash; y.trocarSenha = true; y.pin = ''; }
    if (d.zerarDuas && d.id !== u.id) y.duas = '';
    if (d.id) gravar_('Usuarios', y); else inserir_('Usuarios', y);
    if (d.id && d.id !== u.id && (hash || !ativo || d.zerarDuas)) encerrarSessoes_(y.id);
    return y;
  });
  if (hash) CacheService.getScriptCache().remove('falhas_' + cliente_atual_().empresa + '_' + sha_(login).slice(0, 32));
  registrar_(u, d.id ? 'Editou o usuário' : 'Criou o usuário', nome + (hash && d.id ? ' (senha nova)' : '') + (d.id && antigo !== x.perfil + '|' + x.acessos + '|' + !!x.ativo ? ' (acessos mudaram)' : ''));
  return usuarioPublico_(x);
}

/* ===================== Histórico ===================== */

/* Do mais novo para o mais antigo, uma página por vez. "antes" é a linha onde a página anterior parou. */
function historico_(d) {
  var ate = Math.floor(Number(d.antes) || 0) || contarLinhas_('Historico') + 2, de = Math.max(2, ate - CONFIG.LINHAS_HISTORICO);
  if (ate <= 2) return { itens: [], antes: 0 };
  return { itens: linhas_('Historico', de, valoresDe_(['Historico!A' + de + ':F' + (ate - 1)])[0]).reverse().map(registro_), antes: de > 2 ? de : 0 };
}
function registro_(h) { return { quando: h.quando, usuario: h.usuario, acao: h.acao, detalhe: String(h.detalhe), aparelho: h.aparelho }; }

var APARELHO = '';
/* O histórico não é cortado. Se falhar a gravação, a pessoa segue usando e o aviso fica no registro do servidor. */
function registrar_(u, acao, detalhe, docId) {
  try { inserir_('Historico', { quando: agora_(), usuario: u.nome, acao: acao, detalhe: detalhe, docId: docId || '', aparelho: APARELHO }); }
  catch (e) { console.error('Histórico não gravado', acao, e && e.message); }
}

/**
 * LACRIUM - documentos: guardar, ver, versões, prazos, eliminação e links externos.
 * Desenvolvido por Adilton Andre
 */

/* Confidencial: só quem cuida do setor, o administrador, o auditor e quem guardou. */
function podeVer_(u, x) {
  var n = nivel_(u, x.setorId);
  return n >= 1 && (x.sigilo !== 'confidencial' || n >= 3 || u.perfil === 'auditor' || x.criadoPor === u.id);
}

/* Mesmo erro para "não existe" e "não é seu", para não confirmar nada a quem não tem acesso. */
function docDoUsuario_(id, u, nivel) {
  var x = ler_('Documentos').filter(function (y) { return y.id === id; })[0];
  if (!x || !podeVer_(u, x)) falha_('Documento não encontrado.');
  if (nivel && nivel_(u, x.setorId) < nivel) falha_(nivel === 3 ? 'Só quem cuida do setor ou o administrador pode fazer isso.' : 'Neste setor, seu acesso é só para ver.');
  return x;
}

function publico_(x, u, nomes) {
  return {
    id: x.id, protocolo: x.protocolo, titulo: x.titulo, setorId: x.setorId, tipoId: x.tipoId, numero: String(x.numero), interessado: x.interessado, cpfCnpj: String(x.cpfCnpj),
    data: x.data, validade: x.validade, valor: x.valor === '' ? null : Number(x.valor), obs: x.obs, sigilo: x.sigilo || 'normal', pessoais: !!x.pessoais, origem: x.origem, local: x.local,
    nomeArquivo: x.nomeArquivo, mime: x.mime, tamanho: Number(x.tamanho) || 0, paginas: Number(x.paginas) || 0, hash: x.hash, versao: Number(x.versao) || 1,
    favorito: lista_(x.favoritoDe).indexOf(u.id) >= 0, lido: /^(sim|vazio|falhou)$/.test(x.lido) ? x.lido : '',
    criadoPor: nomes ? nomes[x.criadoPor] || '' : x.criadoPor === u.id ? u.nome : '', criadoEm: x.criadoEm, alteradoEm: x.alteradoEm, apagadoEm: x.apagadoEm
  };
}

function idNovo_(v) { if (!/^[a-zA-Z0-9-]{20,50}$/.test(String(v || ''))) falha_('Identificação inválida. Atualize a página.'); return v; }
function linhaTexto_(v, max) { return String(v || '').replace(/\s+/g, ' ').trim().slice(0, max); }

function camposDoc_(d, u) {
  var setor = ler_('Setores').filter(function (s) { return s.id === d.setorId; })[0];
  if (!setor || !nivel_(u, setor.id)) falha_('Escolha o setor.');
  if (nivel_(u, setor.id) < 2) falha_('Neste setor, seu acesso é só para ver.');
  var tipo = ler_('Tipos').filter(function (t) { return t.id === d.tipoId; })[0];
  if (!tipo) falha_('Escolha o tipo do documento.');
  var valor = valor_(d.valor);
  return {
    titulo: texto_(d.titulo, 160, 'Dê um nome ao documento.'), setorId: setor.id, tipoId: tipo.id, numero: linhaTexto_(d.numero, 60), interessado: linhaTexto_(d.interessado, 120), cpfCnpj: cpfCnpj_(d.cpfCnpj),
    data: data_(d.data), validade: data_(d.validade), valor: valor, obs: String(d.obs || '').trim().slice(0, 2000),
    sigilo: d.sigilo === 'confidencial' ? 'confidencial' : 'normal', pessoais: !!d.pessoais, origem: d.origem === 'digitalizado' ? 'digitalizado' : 'digital', local: linhaTexto_(d.local, 120)
  };
}

/* Número de protocolo do ano. Fica guardado à parte: eliminar um documento nunca libera o número dele. */
function proximoProtocolo_() {
  var ano = hoje_().slice(0, 4), n = (Number(config_('protocolo_' + ano)) || 0) + 1;
  gravarConfig_('protocolo_' + ano, n);
  return ano + '/' + ('00000' + n).slice(-6);
}

function envioPronto_(id, u) {
  var chave = 'env_' + BASE.id + '_' + id, envio = JSON.parse(CacheService.getScriptCache().get(chave) || 'null');
  if (!envio || !envio.arquivoId || envio.usuarioId !== u.id) falha_('O arquivo não chegou inteiro. Toque em Guardar de novo.', 'REENVIAR');
  envio.cache = chave;
  return envio;
}

/* Dá o nome final, põe na pasta do setor e devolve a impressão digital (SHA-256) que o próprio Google calcula. */
function arrumarDrive_(id, nome, pastaNova) {
  var url = DRIVE + '/' + id + '?supportsAllDrives=true&fields=id,sha256Checksum';
  if (pastaNova) {
    var pais = json_(google_('get', DRIVE + '/' + id + '?supportsAllDrives=true&fields=parents')).parents || [];
    if (pais.indexOf(pastaNova) < 0) url += '&addParents=' + pastaNova + (pais.length ? '&removeParents=' + pais.join(',') : '');
  }
  return json_(google_('patch', url, { name: nome })).sha256Checksum || '';
}
/* O aparelho manda a impressão do arquivo original. Diferente da que chegou ao Drive: o arquivo se estragou no caminho. */
function conferirChegada_(d, hash, envio) {
  if (!d.hash || !hash || d.hash === hash) return;
  CacheService.getScriptCache().remove(envio.cache);
  lixeiraDrive_(envio.arquivoId);
  falha_('O arquivo chegou diferente do original. Toque em Guardar de novo.', 'REENVIAR');
}

function guardarMini_(id, img) {
  if (/^data:image\/jpeg;base64,[A-Za-z0-9+\/=]+$/.test(img || '') && img.length < 45000) inserir_('Miniaturas', { id: id, img: img });
}

/* Não deixa o mesmo arquivo entrar duas vezes e avisa quando a ficha é igual à de outro documento.
   Quem cuida do setor (ou o administrador) pode confirmar uma segunda cópia; o histórico registra. */
function semRepetirDoc_(doc, d, u) {
  var vivos = ler_('Documentos').filter(function (x) { return !x.apagadoEm && x.id !== doc.id; }), nome = function (x) { return x.protocolo + ' ' + x.titulo; };
  var arq = doc.hash && vivos.filter(function (x) { return x.hash === doc.hash; }).sort(function (a, b) { return podeVer_(u, b) - podeVer_(u, a); })[0];
  if (arq) {
    var pode = nivel_(u, doc.setorId) >= 3, ve = podeVer_(u, arq);
    if (!pode) falha_('Este arquivo já está guardado' + (ve ? ': ' + nome(arq) + '.' : ', em um lugar que você não acessa. Fale com o administrador.'), 'REPETIDO');
    if (!d.mesmoAssim) falha_('Este arquivo já está guardado' + (ve ? ': ' + nome(arq) + '.' : ', em um lugar que você não acessa.'), 'PARECIDO');
    return arq;
  }
  var n = igualavel_(doc.numero), i = igualavel_(doc.interessado), ano = String(doc.data).slice(0, 4);
  if (!n) return null;
  var par = vivos.filter(function (x) {
    if (x.tipoId !== doc.tipoId || igualavel_(x.numero) !== n || !podeVer_(u, x)) return false;
    if (ano && x.data && String(x.data).slice(0, 4) !== ano) return false;                    // ofício 12 de 2025 não é o 12 de 2026
    return doc.cpfCnpj && x.cpfCnpj ? String(x.cpfCnpj) === doc.cpfCnpj : igualavel_(x.interessado) === i;
  })[0];
  if (par && !d.mesmoAssim) falha_('Já existe um documento com o mesmo tipo e número, da mesma pessoa ou empresa: ' + nome(par) + '.', 'PARECIDO');
  return par || null;
}

function salvarDocumento_(d, u) {
  idNovo_(d.id);
  /* Se a internet caiu e o aparelho reenviou, devolve o que já foi salvo em vez de duplicar. */
  var repetido = ler_('Documentos').filter(function (x) { return x.id === d.id; })[0];
  if (repetido) {
    if (repetido.criadoPor !== u.id) falha_('Identificação inválida. Atualize a página.');
    return publico_(repetido, u);
  }
  var doc = camposDoc_(d, u), envio = envioPronto_(d.id, u), agora = agora_();
  Object.assign(doc, {
    id: d.id, arquivoId: envio.arquivoId, nomeArquivo: nomeArquivo_('', doc, envio.ext, 1), mime: TIPOS[envio.ext], tamanho: envio.total,
    paginas: Math.max(0, Math.min(9999, Number(d.paginas) || 0)), versao: 1, favoritoDe: '', criadoPor: u.id, criadoEm: agora, alteradoEm: '', apagadoEm: '', apagadoPor: '', lido: ''
  });
  var lido = CacheService.getScriptCache().get('txt_' + envio.cache);      // já foi lido para preencher a ficha: não lê de novo
  if (lido !== null) doc.lido = lido ? 'sim' : 'vazio';
  doc.hash = arrumarDrive_(doc.arquivoId, doc.nomeArquivo, doc.setorId === envio.setorId ? '' : pastaDoSetor_(doc.setorId));
  conferirChegada_(d, doc.hash, envio);
  var copia = null;
  try {
    comTrava_(function () {
      if (ler_('Documentos').some(function (x) { return x.id === doc.id; })) falha_('Este documento já foi salvo. Atualize a lista.');
      if (!ler_('Setores').some(function (x) { return x.id === doc.setorId; }) || !ler_('Tipos').some(function (x) { return x.id === doc.tipoId; })) falha_('O setor ou o tipo acabou de ser excluído. Escolha outro.');
      copia = semRepetirDoc_(doc, d, u);
      doc.protocolo = proximoProtocolo_();
      doc.nomeArquivo = nomeArquivo_(doc.protocolo, doc, envio.ext, 1);
      inserir_('Documentos', doc);
      if (lido) inserir_('Textos', { id: doc.id, texto: lido });
      CacheService.getScriptCache().remove(envio.cache);
      guardarMini_(doc.id, d.miniatura);
    });
  } catch (e) {
    if (e.codigo === 'PARECIDO' || e.codigo === 'REPETIDO') throw e;      // o arquivo espera a pessoa decidir
    LIDAS = {};
    if (!ler_('Documentos').some(function (x) { return x.id === doc.id; })) { CacheService.getScriptCache().remove(envio.cache); lixeiraDrive_(doc.arquivoId); }
    throw e;
  }
  /* O número só existe agora. Se o nome no Drive falhar, o documento já está guardado e vale o que está na planilha. */
  try { arrumarDrive_(doc.arquivoId, doc.nomeArquivo, ''); } catch (e) { console.warn('Nome no Drive ficou sem o protocolo', e.message); }
  registrar_(u, 'Guardou', doc.protocolo + ' ' + doc.titulo + (copia ? ' (confirmou mesmo parecendo repetido)' : ''), doc.id);
  return publico_(doc, u);
}

function editarDocumento_(d, u) {
  docDoUsuario_(d.id, u, 2);
  var campos = camposDoc_(d, u), antigo, mudou = [];
  var x = comTrava_(function () {
    var atual = docDoUsuario_(d.id, u, 2);
    if (atual.apagadoEm) falha_('Este documento está na lixeira. Restaure antes de editar.');
    antigo = atual.setorId;
    Object.keys(campos).forEach(function (k) { if (String(atual[k]) !== String(campos[k])) mudou.push(k); atual[k] = campos[k]; });
    if (!mudou.length) return atual;
    atual.nomeArquivo = nomeArquivo_(atual.protocolo, campos, atual.nomeArquivo.split('.').pop(), atual.versao);
    atual.alteradoEm = agora_();
    gravar_('Documentos', atual);
    return atual;
  });
  if (mudou.length) {
    arrumarDrive_(x.arquivoId, x.nomeArquivo, antigo !== x.setorId ? pastaDoSetor_(x.setorId) : '');
    if (antigo !== x.setorId) buscarLinhas_('Versoes', 'docId', [x.id]).forEach(function (v) { arrumarDrive_(v.arquivoId, v.nomeArquivo, pastaDoSetor_(x.setorId)); });
    registrar_(u, 'Editou', x.protocolo + ' ' + x.titulo + ' (' + mudou.map(function (k) { return ROTULOS[k] || k; }).join(', ') + ')', x.id);
  }
  return publico_(x, u);
}
var ROTULOS = { titulo: 'nome', setorId: 'setor', tipoId: 'tipo', numero: 'número', interessado: 'interessado', cpfCnpj: 'CPF/CNPJ', obs: 'observação', pessoais: 'dados pessoais', local: 'local do papel' };

/* A versão atual vai para a lista de versões e continua no Drive; o arquivo novo toma o lugar dela. d.envio é o id do envio. */
function novaVersao_(d, u) {
  idNovo_(d.envio);
  var x = docDoUsuario_(d.id, u, 2);
  if (buscarLinhas_('Versoes', 'id', [d.envio]).length) return publico_(x, u);      // reenvio por internet ruim
  var motivo = texto_(d.motivo, 200, 'Escreva o que mudou.'), envio = envioPronto_(d.envio, u);
  if (envio.setorId !== x.setorId) falha_('O documento mudou de setor. Tente de novo.', 'REENVIAR');
  var hash = arrumarDrive_(envio.arquivoId, 'Nova versão.' + envio.ext, '');
  conferirChegada_(d, hash, envio);
  if (hash && hash === x.hash) { CacheService.getScriptCache().remove(envio.cache); lixeiraDrive_(envio.arquivoId); falha_('Este arquivo é igual ao que já está guardado.'); }
  x = comTrava_(function () {
    var y = docDoUsuario_(d.id, u, 2);
    if (y.apagadoEm) falha_('Este documento está na lixeira. Restaure antes.');
    inserir_('Versoes', { id: d.envio, docId: y.id, versao: y.versao, arquivoId: y.arquivoId, nomeArquivo: y.nomeArquivo, mime: y.mime, tamanho: y.tamanho, paginas: y.paginas, hash: y.hash, motivo: motivo, criadoPor: u.nome, criadoEm: agora_() });
    y.versao = Number(y.versao) + 1;
    y.arquivoId = envio.arquivoId; y.mime = TIPOS[envio.ext]; y.tamanho = envio.total; y.hash = hash; y.lido = ''; y.alteradoEm = agora_();
    y.paginas = Math.max(0, Math.min(9999, Number(d.paginas) || 0));
    y.nomeArquivo = nomeArquivo_(y.protocolo, y, envio.ext, y.versao);
    gravar_('Documentos', y);
    CacheService.getScriptCache().remove(envio.cache);
    removerVarios_('Textos', buscarLinhas_('Textos', 'id', [y.id]));
    removerVarios_('Miniaturas', buscarLinhas_('Miniaturas', 'id', [y.id]));
    guardarMini_(y.id, d.miniatura);
    return y;
  });
  try { arrumarDrive_(x.arquivoId, x.nomeArquivo, ''); } catch (e) { console.warn('Nome da versão no Drive', e.message); }
  registrar_(u, 'Trocou por nova versão', x.protocolo + ' ' + x.titulo + ' (versão ' + x.versao + ': ' + motivo + ')', x.id);
  return publico_(x, u);
}

/* O arquivo vem em partes. A primeira abre o envio no Drive da empresa; a última o conclui. */
function enviarParte_(d, u) {
  idNovo_(d.id);
  var cache = CacheService.getScriptCache(), chave = 'env_' + BASE.id + '_' + d.id;
  var de = Number(d.de), total = Number(d.total), envio;
  if (!(total > 0) || total !== Math.floor(total) || !(de >= 0) || de >= total) falha_('O arquivo chegou vazio. Tente de novo.');
  if (total > CONFIG.TAMANHO_MAX_MB * 1048576) falha_('Arquivo maior que ' + CONFIG.TAMANHO_MAX_MB + ' MB.');
  if (de === 0) {
    if (ler_('Documentos').some(function (x) { return x.id === d.id; })) return { pronto: true };
    var ext = String(d.nomeArquivo || '').toLowerCase().split('.').pop();
    if (!tem_(TIPOS, ext)) falha_('Este tipo de arquivo não é aceito.');
    if (nivel_(u, d.setorId) < 2) falha_('Escolha um setor em que você pode guardar.');
    envio = { ext: ext, total: total, usuarioId: u.id, setorId: d.setorId, feito: 0 };
    envio.url = abrirEnvio_(pastaDoSetor_(d.setorId), 'Enviando.' + ext, TIPOS[ext], total);
  } else {
    envio = JSON.parse(cache.get(chave) || 'null');
    if (!envio || envio.usuarioId !== u.id || envio.total !== total || envio.feito !== de) falha_('O envio foi interrompido. Toque em Guardar de novo.', 'REENVIAR');
  }
  var bytes = Utilities.base64Decode(String(d.base64 || ''));
  if (!bytes.length || bytes.length > CONFIG.PARTE_MB * 1048576 || de + bytes.length > total) falha_('Uma parte do arquivo chegou errada. Tente de novo.');
  envio.arquivoId = enviarParteDrive_(envio.url, bytes, de, total, TIPOS[envio.ext]);
  envio.feito = de + bytes.length;
  cache.put(chave, JSON.stringify(envio), 21600);
  return { pronto: !!envio.arquivoId };
}

function parteDoArquivo_(x, d) {
  var de = Math.max(0, Math.floor(Number(d.de) || 0)), total = Number(x.tamanho);
  if (de >= total) falha_('Pedido inválido.');
  var bytes = baixarParte_(x.arquivoId, de, Math.min(total, de + CONFIG.PARTE_MB * 1048576) - 1);
  if (!bytes.length) falha_('O arquivo veio vazio do Google Drive.');
  return { base64: Utilities.base64Encode(bytes), mime: x.mime, nome: x.nomeArquivo, total: total, proxima: de + bytes.length };
}

function abrirArquivo_(d, u) {
  var x = docDoUsuario_(d.id, u), v = x;
  if (d.versaoId) {
    v = buscarLinhas_('Versoes', 'id', [String(d.versaoId)])[0];
    if (!v || v.docId !== x.id) falha_('Versão não encontrada.');
  }
  var r = parteDoArquivo_(v, d);
  if (!(Number(d.de) > 0)) registrar_(u, 'Abriu', x.protocolo + ' ' + x.titulo + (d.versaoId ? ' (versão ' + v.versao + ')' : ''), x.id);
  return r;
}

function registrarDownload_(d, u) {
  var x = docDoUsuario_(d.id, u);
  registrar_(u, d.compartilhou ? 'Enviou para outro aplicativo' : 'Baixou', x.protocolo + ' ' + x.titulo, x.id);
}

/* Versões, links e histórico do documento, para a ficha. O histórico é de quem cuida do setor, do administrador e do auditor. */
function detalhes_(d, u) {
  var x = docDoUsuario_(d.id, u), n = nivel_(u, x.setorId), agora = agora_();
  return {
    versoes: Number(x.versao) > 1 ? buscarLinhas_('Versoes', 'docId', [x.id]).reverse().map(function (v) { return { id: v.id, versao: v.versao, motivo: v.motivo, criadoPor: v.criadoPor, criadoEm: v.criadoEm, nomeArquivo: v.nomeArquivo, tamanho: v.tamanho }; }) : [],
    tarefas: buscarLinhas_('Tarefas', 'docId', [x.id], 50).reverse().map(function (t) { return tarefaPublica_(t, u); }),
    pessoas: n >= 2 ? quemPodeVer_(x, u.id).map(function (y) { return { id: y.id, nome: y.nome, cargo: y.cargo, auditor: y.perfil === 'auditor' }; }) : [],
    links: n >= 2 ? buscarLinhas_('Links', 'docId', [x.id]).filter(function (l) { return !l.cancelado && l.expira > agora; }).map(linkPublico_) : [],
    historico: n >= 3 || u.perfil === 'auditor' ? buscarLinhas_('Historico', 'docId', [x.id], 100).reverse().map(registro_) : null
  };
}

/* Compara a impressão digital de hoje, calculada pelo Google, com a que foi anotada quando o arquivo entrou. */
function conferirArquivo_(d, u) {
  var x = docDoUsuario_(d.id, u);
  if (!x.hash) falha_('Este documento foi guardado sem impressão digital.');
  var h = json_(google_('get', DRIVE + '/' + x.arquivoId + '?supportsAllDrives=true&fields=sha256Checksum,trashed')), igual = h.sha256Checksum === x.hash;
  registrar_(u, igual ? 'Conferiu: arquivo íntegro' : 'Conferiu: ARQUIVO ALTERADO', x.protocolo + ' ' + x.titulo, x.id);
  return { igual: igual, naLixeira: !!h.trashed, hash: x.hash };
}

function miniaturas_(d, u) {
  var pedidos = (Array.isArray(d.ids) ? d.ids : []).slice(0, 40).map(String), podem = {}, saida = {};
  ler_('Documentos').forEach(function (x) { if (podeVer_(u, x)) podem[x.id] = true; });
  buscarLinhas_('Miniaturas', 'id', pedidos.filter(function (id) { return tem_(podem, id); })).forEach(function (m) { saida[m.id] = m.img; });
  return saida;
}

function favoritar_(d, u) {
  comTrava_(function () {
    var x = docDoUsuario_(d.id, u), l = lista_(x.favoritoDe).filter(function (i) { return i !== u.id; });
    if (d.favorito) l.push(u.id);
    x.favoritoDe = l.join(',');
    gravar_('Documentos', x);
  });
}

/* ===================== Lixeira e eliminação ===================== */

function apagarDocumento_(d, u) {
  var x = comTrava_(function () {
    var y = docDoUsuario_(d.id, u, 3);
    y.apagadoEm = agora_(); y.apagadoPor = u.id;
    gravar_('Documentos', y);
    return y;
  });
  registrar_(u, 'Mandou para a lixeira', x.protocolo + ' ' + x.titulo, x.id);
}

function restaurarDocumento_(d, u) {
  var x = comTrava_(function () {
    var y = docDoUsuario_(d.id, u, 3);
    y.apagadoEm = y.apagadoPor = '';
    gravar_('Documentos', y);
    return y;
  });
  registrar_(u, 'Restaurou', x.protocolo + ' ' + x.titulo, x.id);
}

/* Fim do prazo de guarda, contado da data do documento (ou de quando foi guardado, se não tiver data). */
function guardaAte_(x) {
  var t = ler_('Tipos').filter(function (y) { return y.id === x.tipoId; })[0];
  if (!t) return '';
  if (t.destino === 'permanente') return 'permanente';
  return Number(t.guardaAnos) ? somarMeses_(x.data || String(x.criadoEm).slice(0, 10), Number(t.guardaAnos) * 12) : '';
}

/* Só o administrador ou quem ele autorizou (e que cuida do setor), só o que já está na lixeira, sempre com o motivo. O registro fica no histórico. */
function eliminarDocumento_(d, u) {
  var motivo = texto_(d.motivo, 200, 'Escreva o motivo da eliminação.'), versoes = [];
  if (motivo.length < 5) falha_('Explique um pouco melhor o motivo da eliminação.');
  /* Órgão público: Lei 8.159/1991, art. 9º. O app não confere a autorização, só exige que ela seja informada e registra. */
  var autorizacao = config_('tipo') === 'publico' ? texto_(d.autorizacao, 100, 'Informe a autorização: o número do edital ou do termo de eliminação.') : '';
  var x = comTrava_(function () {
    var y = docDoUsuario_(d.id, u, 3), ate = guardaAte_(y);
    if (!y.apagadoEm) falha_('Mande o documento para a lixeira primeiro.');
    if (ate === 'permanente') falha_('Este tipo de documento é de guarda permanente e não pode ser eliminado.');
    if (ate && ate >= hoje_()) falha_('O prazo de guarda vai até ' + ate.split('-').reverse().join('/') + '. Antes disso, o documento não pode ser eliminado.');
    versoes = Number(y.versao) > 1 ? buscarLinhas_('Versoes', 'docId', [y.id]) : [];
    versoes.forEach(function (v) { lixeiraDrive_(v.arquivoId); });
    lixeiraDrive_(y.arquivoId);
    removerVarios_('Versoes', versoes);
    removerVarios_('Links', buscarLinhas_('Links', 'docId', [y.id]));
    removerVarios_('Tarefas', buscarLinhas_('Tarefas', 'docId', [y.id]));
    removerVarios_('Miniaturas', buscarLinhas_('Miniaturas', 'id', [y.id]));
    removerVarios_('Textos', buscarLinhas_('Textos', 'id', [y.id]));
    remover_('Documentos', y);
    return y;
  });
  registrar_(u, 'Eliminou', x.protocolo + ' ' + x.titulo + ' (motivo: ' + motivo + (autorizacao ? '; autorização: ' + autorizacao : '') + ')', x.id);
}

function nomeArquivo_(protocolo, c, ext, versao) {
  var t = c.titulo.replace(/[\\\/:*?"<>|\x00-\x1f]/g, '-');
  return (protocolo ? protocolo.replace('/', '-') + ' ' : '') + t + (Number(versao) > 1 ? ' v' + versao : '') + '.' + ext;
}

/* ===================== Link externo com prazo ===================== */

function linkPublico_(l) { return { id: l.id.slice(0, 16), criadoEm: l.criadoEm, expira: l.expira, acessos: Number(l.acessos) || 0 }; }

function criarLink_(d, u) {
  var x = docDoUsuario_(d.id, u, 2), dias = Number(d.dias);
  if (config_('links') !== 'sim') falha_('A empresa desligou os links externos.');
  if (x.sigilo === 'confidencial') falha_('Documento confidencial não pode ter link externo.');
  if (x.apagadoEm) falha_('Este documento está na lixeira.');
  if ([1, 7, 30].indexOf(dias) < 0) falha_('Escolha o prazo do link.');
  var segredo = BASE.id + '.' + aleatorio_(40), l = { id: sha_(segredo), docId: x.id, criadoPor: u.id, criadoEm: agora_(), expira: new Date(Date.now() + dias * 864e5).toISOString(), acessos: 0, cancelado: '' };
  inserir_('Links', l);
  registrar_(u, 'Criou link externo', x.protocolo + ' ' + x.titulo + ' (vale ' + dias + (dias === 1 ? ' dia)' : ' dias)'), x.id);
  return Object.assign(linkPublico_(l), { link: segredo });
}

function cancelarLink_(d, u) {
  var x = docDoUsuario_(d.id, u, 2);
  comTrava_(function () {
    var l = buscarLinhas_('Links', 'docId', [x.id]).filter(function (y) { return y.id.slice(0, 16) === d.linkId; })[0];
    if (!l) falha_('Link não encontrado.');
    l.cancelado = true;
    gravar_('Links', l);
  });
  registrar_(u, 'Cancelou link externo', x.protocolo + ' ' + x.titulo, x.id);
}

/* Aberto por quem recebeu o link, sem usuário. Mostra só este documento, na versão atual. */
function verLink_(d) {
  var s = String(d.link || ''), p = s.split('.'), x = null, l = null;
  if (p.length === 2 && /^[A-Z2-9]{40}$/.test(p[1]) && /^[a-f0-9-]{36}$/.test(p[0]) && PropertiesService.getScriptProperties().getProperty('G_' + p[0])) {
    usarBase_(p[0]);
    l = config_('links') === 'sim' && buscarLinhas_('Links', 'id', [sha_(s)])[0];
    if (l && !l.cancelado && l.expira > agora_()) x = ler_('Documentos').filter(function (y) { return y.id === l.docId; })[0];
  }
  if (!x || x.apagadoEm || x.sigilo === 'confidencial') falha_('Este link venceu ou foi cancelado. Peça um novo a quem enviou.', 'LINK');
  var r = parteDoArquivo_(x, d);
  r.titulo = x.titulo; r.empresa = config_('nome'); r.casa = aparencia_(); r.expira = l.expira;
  if (!(Number(d.de) > 0)) {
    comTrava_(function () { var y = buscarLinhas_('Links', 'id', [l.id])[0]; if (y) { y.acessos = (Number(y.acessos) || 0) + 1; gravar_('Links', y); } });
    registrar_({ nome: 'Pessoa de fora' }, 'Abriu por link externo', x.protocolo + ' ' + x.titulo, x.id);
  }
  return r;
}

/**
 * LACRIUM - encaminhar documentos: para ciência, providência ou aprovação. Desenvolvido por Adilton Andre
 *
 * Só recebe quem já pode ver o documento: encaminhar nunca abre acesso.
 */
var PEDIDOS = { ciencia: 'ciência', providencia: 'providência', aprovacao: 'aprovação' };

function tarefaPublica_(t, u) {
  return { id: t.id, docId: t.docId, tipo: t.tipo, de: t.de, para: t.para, minha: t.paraId === u.id, enviada: t.deId === u.id, mensagem: t.mensagem, prazo: t.prazo, situacao: t.situacao, resposta: t.resposta, criadoEm: t.criadoEm, respondidoEm: t.respondidoEm };
}

/* Abertas para mim, e as que enviei: abertas ou respondidas nos últimos 30 dias. */
function minhasTarefas_(u, visiveis) {
  var corte = new Date(Date.now() - 30 * 864e5).toISOString();
  return ler_('Tarefas').filter(function (t) {
    return tem_(visiveis, t.docId) && (t.paraId === u.id && t.situacao === 'aberta' || t.deId === u.id && (t.situacao === 'aberta' || t.respondidoEm > corte));
  }).map(function (t) { return tarefaPublica_(t, u); });
}

function quemPodeVer_(x, menos) {
  return ler_('Usuarios').filter(function (y) { return y.ativo && y.id !== menos && podeVer_(y, x); });
}

function encaminhar_(d, u) {
  idNovo_(d.id);
  var x = docDoUsuario_(d.docId, u, 2), tipo = tem_(PEDIDOS, d.tipo) ? d.tipo : 'ciencia';
  if (x.apagadoEm) falha_('Este documento está na lixeira.');
  var para = quemPodeVer_(x, u.id).filter(function (y) { return y.id === d.paraId; })[0];
  if (!para) falha_('Escolha alguém que possa ver este documento.');
  if (tipo === 'aprovacao' && para.perfil === 'auditor') falha_('O auditor só acompanha. Escolha outra pessoa para aprovar.');
  if (ler_('Tarefas').some(function (y) { return y.id !== d.id && y.situacao === 'aberta' && y.docId === x.id && y.paraId === para.id && y.tipo === tipo && y.deId === u.id; })) falha_('Você já mandou este pedido para ' + para.nome + ', e ele ainda está aberto.');
  var t = { id: d.id, docId: x.id, tipo: tipo, deId: u.id, de: u.nome, paraId: para.id, para: para.nome, mensagem: String(d.mensagem || '').trim().slice(0, 500), prazo: data_(d.prazo), situacao: 'aberta', resposta: '', criadoEm: agora_(), respondidoEm: '', versao: x.versao };
  comTrava_(function () { if (!ler_('Tarefas').some(function (y) { return y.id === t.id; })) inserir_('Tarefas', t); });
  registrar_(u, 'Encaminhou para ' + PEDIDOS[tipo], x.protocolo + ' ' + x.titulo + ' (para ' + para.nome + ')', x.id);
  return tarefaPublica_(t, u);
}

/* resultado: feita, aprovada ou recusada. Recusar exige explicação. */
function responderTarefa_(d, u) {
  var x, t = comTrava_(function () {
    var y = achar_('Tarefas', d.id);
    if (y.paraId !== u.id) falha_('Registro não encontrado. Atualize a página.');
    if (y.situacao !== 'aberta') falha_('Este pedido já foi respondido ou cancelado.');
    x = docDoUsuario_(y.docId, u);
    var r = y.tipo === 'aprovacao' ? (['aprovada', 'recusada'].indexOf(d.resultado) >= 0 ? d.resultado : falha_('Escolha aprovar ou recusar.')) : 'feita';
    if (r === 'aprovada' && Number(y.versao) !== Number(x.versao)) falha_('O arquivo mudou depois do pedido. Peça para encaminharem de novo com a versão atual.');
    y.resposta = r === 'recusada' ? texto_(d.resposta, 500, 'Explique por que recusou.') : String(d.resposta || '').trim().slice(0, 500);
    y.situacao = r; y.respondidoEm = agora_();
    gravar_('Tarefas', y);
    return y;
  });
  registrar_(u, { feita: 'Respondeu o encaminhamento', aprovada: 'APROVOU', recusada: 'RECUSOU' }[t.situacao], x.protocolo + ' ' + x.titulo + ' (versão ' + x.versao + (t.resposta ? ': ' + t.resposta : '') + ')', x.id);
  return tarefaPublica_(t, u);
}

function cancelarTarefa_(d, u) {
  var t = comTrava_(function () {
    var y = achar_('Tarefas', d.id);
    if (y.deId !== u.id || y.situacao !== 'aberta') falha_('Só quem enviou pode cancelar, e só enquanto não houver resposta.');
    y.situacao = 'cancelada'; y.respondidoEm = agora_();
    gravar_('Tarefas', y);
    return y;
  });
  registrar_(u, 'Cancelou o encaminhamento', 'para ' + t.para, t.docId);
}

/**
 * LACRIUM - aviso por e-mail, uma vez por dia. Desenvolvido por Adilton Andre
 *
 * Cada pessoa recebe um resumo só do que ela já pode ver: documentos que vencem em 30, 7 e 1 dia ou hoje,
 * e pedidos esperando resposta. Sem novidade, sem e-mail. Documento confidencial aparece sem o nome.
 */

/* Gatilho diário. O nome da função fica gravado no Google: não mude. */
function ligarAvisos_() {
  if (ScriptApp.getProjectTriggers().some(function (g) { return g.getHandlerFunction() === 'avisosDoDia'; })) return;
  ScriptApp.newTrigger('avisosDoDia').timeBased().everyDays(1).atHour(6).create();
}

function avisosDoDia() {
  var inicio = Date.now(), props = PropertiesService.getScriptProperties(), dia = hoje_(), enviados = 0;
  LIDAS = {}; BASE = null;
  var clientes = ler_('Clientes').filter(function (c) { return c.status === 'ativo' && !vencida_(c) && props.getProperty('G_' + c.id); }), link = ajustes_().link;
  /* Se faltar tempo ou cota, a próxima rodada começa por outra empresa: nenhuma fica sempre de fora. */
  var de = clientes.length ? Math.floor(Date.parse(dia) / 864e5) % clientes.length : 0;
  clientes = clientes.slice(de).concat(clientes.slice(0, de));
  for (var i = 0; i < clientes.length; i++) {
    if (Date.now() - inicio > 270000 || MailApp.getRemainingDailyQuota() < 5) { console.warn('Avisos: parou em', i, 'de', clientes.length); break; }
    try {
      JUNTAS = BASICAS.concat('Documentos', 'Tarefas');
      usarBase_(clientes[i].id);
      if (config_('avisos') === 'sim') enviados += avisarEmpresa_(dia, link);
    } catch (e) { console.warn('Avisos: empresa pulada', e && e.message); }
  }
  return enviados;
}

function diasEntre_(de, ate) { return Math.round((Date.parse(ate + 'T12:00:00Z') - Date.parse(de + 'T12:00:00Z')) / 864e5); }

function avisarEmpresa_(dia, link) {
  var n = 0, docs = ler_('Documentos').filter(function (x) { return !x.apagadoEm; }), porId = {}, ontem = new Date(Date.now() - 864e5).toISOString();
  docs.forEach(function (x) { porId[x.id] = x; });
  var vencendo = docs.filter(function (x) { return x.validade && [30, 7, 1, 0].indexOf(diasEntre_(dia, x.validade)) >= 0; });
  var tarefas = ler_('Tarefas').filter(function (t) { return t.situacao === 'aberta' && porId[t.docId] && (t.criadoEm > ontem || t.prazo && [1, 0].indexOf(diasEntre_(dia, t.prazo)) >= 0); });
  if (!vencendo.length && !tarefas.length) return 0;
  function nome(x) { return x.protocolo + (x.sigilo === 'confidencial' ? ' (documento confidencial)' : ' ' + x.titulo); }
  ler_('Usuarios').filter(function (u) { return u.ativo && u.email; }).forEach(function (u) {
    if (MailApp.getRemainingDailyQuota() < 5) return;
    var v = vencendo.filter(function (x) { return podeVer_(u, x); }), t = tarefas.filter(function (y) { return y.paraId === u.id && podeVer_(u, porId[y.docId]); });
    if (!v.length && !t.length) return;
    var corpo = 'Olá, ' + u.nome.split(' ')[0] + '!\n';
    if (t.length) corpo += '\nEsperando você:\n' + t.slice(0, 20).map(function (y) { return '- ' + nome(porId[y.docId]) + ', para ' + PEDIDOS[y.tipo] + ', de ' + y.de + (y.prazo ? ', até ' + y.prazo.split('-').reverse().join('/') : ''); }).join('\n') + '\n';
    if (v.length) corpo += '\nPrazos:\n' + v.slice(0, 20).map(function (x) { var k = diasEntre_(dia, x.validade); return '- ' + nome(x) + (k ? ' vence em ' + k + (k === 1 ? ' dia' : ' dias') : ' vence hoje'); }).join('\n') + '\n';
    corpo += (link ? '\nAbra: ' + link + '\n' : '') + '\nPara não receber, peça ao administrador para tirar o seu e-mail do cadastro.';
    var assunto = config_('sistema') + ' ' + config_('nome') + ': ' + [t.length ? t.length + (t.length === 1 ? ' pedido para você' : ' pedidos para você') : '', v.length ? v.length + (v.length === 1 ? ' prazo' : ' prazos') : ''].filter(Boolean).join(' e ');
    email_(u.email, assunto, corpo); n++;
  });
  return n;
}

/**
 * LACRIUM - onde os dados ficam. Desenvolvido por Adilton Andre
 *
 * Central (Clientes, Pagamentos, Ajustes): planilha do desenvolvedor.
 * Lacrium de cada empresa: planilha e pasta no Google Drive DA EMPRESA, acessadas
 * com a autorização dela, que só alcança os arquivos criados por este app (drive.file).
 */

var CENTRAL = {
  Clientes: ['id', 'google', 'empresa', 'nome', 'whatsapp', 'email', 'status', 'plano', 'validade', 'limiteUsuarios',
    'valor', 'obs', 'codigo', 'criadoEm', 'ultimoContato'],
  Pagamentos: ['id', 'clienteId', 'cliente', 'data', 'valor', 'plano', 'validade'],
  Ajustes: ['chave', 'valor']
};

var TABELAS = {
  Usuarios: ['id', 'nome', 'usuario', 'senha', 'perfil', 'acessos', 'cargo', 'ativo', 'trocarSenha', 'criadoEm', 'ultimoAcesso', 'pin', 'duas', 'novidades', 'email'],
  Setores: ['id', 'nome', 'sigla', 'cor', 'criadoEm', 'pastaId'],
  Tipos: ['id', 'nome', 'classe', 'guardaAnos', 'destino'],
  Sessoes: ['hash', 'usuarioId', 'expira', 'aparelho', 'criadaEm'],
  Config: ['chave', 'valor'],
  Documentos: ['id', 'protocolo', 'titulo', 'setorId', 'tipoId', 'numero', 'interessado', 'cpfCnpj', 'data', 'validade', 'valor', 'obs', 'sigilo', 'pessoais',
    'origem', 'local', 'arquivoId', 'nomeArquivo', 'mime', 'tamanho', 'paginas', 'hash', 'versao', 'favoritoDe', 'criadoPor', 'criadoEm', 'alteradoEm', 'apagadoEm', 'apagadoPor', 'lido'],
  Miniaturas: ['id', 'img'],
  Textos: ['id', 'texto'],
  Versoes: ['id', 'docId', 'versao', 'arquivoId', 'nomeArquivo', 'mime', 'tamanho', 'paginas', 'hash', 'motivo', 'criadoPor', 'criadoEm'],
  Links: ['id', 'docId', 'criadoPor', 'criadoEm', 'expira', 'acessos', 'cancelado'],
  Tarefas: ['id', 'docId', 'tipo', 'deId', 'de', 'paraId', 'para', 'mensagem', 'prazo', 'situacao', 'resposta', 'criadoEm', 'respondidoEm', 'versao'],
  /* Aba nova sempre no fim: o número de cada aba vem da posição dela nesta lista. Coluna nova também. */
  Historico: ['quando', 'usuario', 'acao', 'detalhe', 'docId', 'aparelho']
};
/* Pequenas e usadas em todo pedido: vêm em uma chamada só. As que crescem muito (Miniaturas, Textos, Historico) só vêm em pedaços. */
var BASICAS = ['Usuarios', 'Setores', 'Tipos', 'Sessoes', 'Config'];
var JUNTAS = BASICAS;

/* Estado de UM pedido. O doPost zera tudo no começo: nada passa de uma empresa para outra. */
var BASE = null;
var LIDAS = {};

function usarBase_(clienteId) {
  var g = /^[a-f0-9-]{36}$/.test(String(clienteId)) && PropertiesService.getScriptProperties().getProperty('G_' + clienteId);
  if (!g) falha_('Entre para continuar.', 'SESSAO');
  BASE = JSON.parse(g);
  BASE.id = clienteId;
  LIDAS = {};
}

function guardarBase_(id, g) {
  PropertiesService.getScriptProperties().setProperty('G_' + id, JSON.stringify({ chave: g.chave, planilha: g.planilha, pasta: g.pasta }));
}

/* ---------- acesso ao Google do cliente ---------- */

function tokenGoogle_(renovar) {
  var cache = CacheService.getScriptCache(), k = 'at_' + BASE.id, t = !renovar && cache.get(k);
  if (t) return t;
  var p = PropertiesService.getScriptProperties();
  var r = UrlFetchApp.fetch('https://oauth2.googleapis.com/token', { method: 'post', muteHttpExceptions: true, payload: {
    client_id: p.getProperty('CLIENT_ID'), client_secret: p.getProperty('CLIENT_SECRET'), refresh_token: BASE.chave, grant_type: 'refresh_token' } });
  var j = JSON.parse(r.getContentText() || '{}');
  if (!j.access_token) {
    console.warn('Autorização recusada', r.getResponseCode(), j.error);
    if (j.error === 'invalid_grant') falha_('A autorização do Google terminou. O responsável precisa abrir Registro da empresa e entrar de novo com a conta Google.', 'GOOGLE');
    falha_('O Google não respondeu. Tente de novo em instantes.');
  }
  cache.put(k, j.access_token, 3000);
  return j.access_token;
}

function google_(metodo, url, corpo, extra) {
  var op = { method: metodo, muteHttpExceptions: true, headers: {} }, k;
  if (corpo !== undefined && corpo !== null) { op.contentType = 'application/json'; op.payload = JSON.stringify(corpo); }
  for (k in extra || {}) op[k] = extra[k];
  for (var vez = 0; vez < 4; vez++) {
    op.headers.Authorization = 'Bearer ' + tokenGoogle_(vez > 0 && r && r.getResponseCode() === 401);
    var r = UrlFetchApp.fetch(url, op), c = r.getResponseCode();
    if (c < 400) return r;
    /* Repetir gravação depois de erro 5xx poderia duplicar; só leituras repetem nesse caso. */
    if (c === 401 && vez === 0) continue;
    if ((c === 429 || c >= 500 && metodo === 'get') && vez < 3) { Utilities.sleep(700 * Math.pow(2, vez)); continue; }
    break;
  }
  console.warn('Google', metodo, c, String(r.getContentText()).slice(0, 300));
  if (c === 404) falha_('Não achei o arquivo no Google Drive. Veja se ele não foi para a lixeira do Drive.', 'SUMIU');
  if (c === 403 && /storageQuota/i.test(r.getContentText())) falha_('O Google Drive da empresa está sem espaço.');
  falha_('O Google recusou a operação (' + c + '). Tente de novo em instantes.');
}

function json_(r) { return JSON.parse(r.getContentText() || '{}'); }

/* ---------- planilha ---------- */

var SHEETS = 'https://sheets.googleapis.com/v4/spreadsheets';

function ehCentral_(nome) { return Object.prototype.hasOwnProperty.call(CENTRAL, nome); }

function objetos_(nome, cols, linhas) {
  return linhas.map(function (l, i) {
    var o = { _linha: i + 2 };
    cols.forEach(function (c, j) { o[c] = l[j] === undefined || l[j] === null ? '' : l[j]; });
    return o;
  }).filter(function (o) { return o[cols[0]] !== ''; });
}

function ler_(nome) {
  if (!LIDAS[nome]) {
    if (ehCentral_(nome)) {
      var aba = abaCentral_(nome), n = aba.getLastRow() - 1;
      LIDAS[nome] = n < 1 ? [] : objetos_(nome, CENTRAL[nome], aba.getRange(2, 1, n, CENTRAL[nome].length).getValues().map(function (l) { return l.map(limpo_); }));
    } else {
      var quais = JUNTAS.indexOf(nome) >= 0 ? JUNTAS.filter(function (q) { return !LIDAS[q]; }) : [nome];
      var r = json_(google_('get', SHEETS + '/' + BASE.planilha + '/values:batchGet?valueRenderOption=UNFORMATTED_VALUE&' +
        quais.map(function (q) { return 'ranges=' + encodeURIComponent(q + '!A2:AZ'); }).join('&')));
      quais.forEach(function (q, i) { if (!LIDAS[q]) LIDAS[q] = objetos_(q, TABELAS[q], r.valueRanges[i].values || []); });
    }
  }
  return LIDAS[nome].slice();
}

function valores_(cols, o) { return cols.map(function (c) { return o[c] === undefined || o[c] === null ? '' : o[c]; }); }

function inserir_(nome, o) {
  if (ehCentral_(nome)) {
    var aba = abaCentral_(nome), linha = aba.getLastRow() + 1;
    if (linha > aba.getMaxRows()) aba.insertRowsAfter(aba.getMaxRows(), 200);
    aba.getRange(linha, 1, 1, CENTRAL[nome].length).setValues([valores_(CENTRAL[nome], o).map(texto1_)]);
  } else {
    /* RAW: o texto entra como texto, nunca vira fórmula nem data. */
    google_('post', SHEETS + '/' + BASE.planilha + '/values/' + nome + '!A1:append?valueInputOption=RAW&insertDataOption=INSERT_ROWS', { values: [valores_(TABELAS[nome], o)] });
  }
  delete LIDAS[nome];
}

function gravar_(nome, o) {
  if (ehCentral_(nome)) abaCentral_(nome).getRange(o._linha, 1, 1, CENTRAL[nome].length).setValues([valores_(CENTRAL[nome], o).map(texto1_)]);
  else google_('put', SHEETS + '/' + BASE.planilha + '/values/' + nome + '!A' + o._linha + '?valueInputOption=RAW', { values: [valores_(TABELAS[nome], o)] });
  delete LIDAS[nome];
}

function remover_(nome, o) { removerVarios_(nome, [o]); }

/* De baixo para cima, para uma remoção não mudar o número das outras linhas. */
function removerVarios_(nome, lista) {
  if (!lista.length) return;
  var linhas = lista.map(function (o) { return o._linha; }).sort(function (a, b) { return b - a; });
  if (ehCentral_(nome)) linhas.forEach(function (l) { abaCentral_(nome).deleteRow(l); });
  else google_('post', SHEETS + '/' + BASE.planilha + ':batchUpdate', { requests: linhas.map(function (l) {
    return { deleteDimension: { range: { sheetId: idAba_(nome), dimension: 'ROWS', startIndex: l - 1, endIndex: l } } };
  }) });
  delete LIDAS[nome];
}

function idAba_(nome) { return Object.keys(TABELAS).indexOf(nome) + 1; }

/* Na planilha da Central, o apóstrofo impede que texto vire fórmula ou data. */
function texto1_(v) { return typeof v === 'string' && v !== '' ? "'" + v : v; }
function limpo_(v) { return typeof v === 'string' && v.charAt(0) === "'" ? v.slice(1) : v; }

function abaCentral_(nome) {
  if (!abaCentral_.ss) abaCentral_.ss = SpreadsheetApp.openById(PropertiesService.getScriptProperties().getProperty('PLANILHA'));
  return abaCentral_.ss.getSheetByName(nome);
}

function achar_(nome, id) {
  var x = ler_(nome).filter(function (o) { return o.id === id; })[0];
  if (!x) falha_('Registro não encontrado. Atualize a página.');
  return x;
}

/* Uma gravação por vez. Dentro da trava, tudo é lido de novo. */
function comTrava_(f) {
  if (comTrava_.ativa) return f();
  var trava = LockService.getScriptLock();
  if (!trava.tryLock(25000)) falha_('O app está ocupado. Tente de novo em instantes.');
  comTrava_.ativa = true;
  LIDAS = {};
  try {
    var r = f();
    SpreadsheetApp.flush();
    return r;
  } finally {
    comTrava_.ativa = false;
    trava.releaseLock();
  }
}

/* ---------- criação automática no Drive do cliente ---------- */

var DRIVE = 'https://www.googleapis.com/drive/v3/files';
var PASTA_MIME = 'application/vnd.google-apps.folder';

function criarPasta_(nome, pai) {
  return json_(google_('post', DRIVE + '?supportsAllDrives=true&fields=id', { name: nome, mimeType: PASTA_MIME, parents: pai ? [pai] : undefined })).id;
}

/* config: { chave: valor }; setores: [[nome, sigla]]; tipos: [nome] */
function criarBase_(paiId, nomeEmpresa, config, setores, tipos) {
  BASE.pasta = criarPasta_('Lacrium - ' + nomeEmpresa.replace(/[\\\/:*?"<>|]/g, '-'), paiId);
  var nomes = Object.keys(TABELAS), agora = agora_();
  BASE.planilha = json_(google_('post', SHEETS + '?fields=spreadsheetId', {
    properties: { title: 'Dados do Lacrium (não apagar nem editar)', locale: 'pt_BR' },
    sheets: nomes.map(function (n) {
      return {
        properties: { sheetId: idAba_(n), title: n, gridProperties: { rowCount: 200, columnCount: TABELAS[n].length + 6, frozenRowCount: 1 } },
        protectedRanges: [{ range: { sheetId: idAba_(n) }, warningOnly: true, description: 'Use o app para mudar os dados' }]
      };
    })
  })).spreadsheetId;
  google_('patch', DRIVE + '/' + BASE.planilha + '?supportsAllDrives=true&addParents=' + BASE.pasta + '&removeParents=root&fields=id', {});
  google_('post', SHEETS + '/' + BASE.planilha + '/values:batchUpdate', { valueInputOption: 'RAW', data: nomes.map(function (n) { return { range: n + '!A1', values: [TABELAS[n]] }; }).concat([
    { range: 'Config!A2', values: Object.keys(config).map(function (k) { return [k, config[k]]; }) },
    { range: 'Setores!A2', values: setores.map(function (x, i) { return [novoId_(), x[0], x[1], CORES[i % CORES.length], agora, '']; }) },
    { range: 'Tipos!A2', values: tipos.map(function (t) { return [novoId_(), t, '', '', '']; }) }
  ]) });
}

function pastaDoSetor_(setorId) {
  var p = achar_('Setores', setorId);
  if (p.pastaId) {
    try { if (!json_(google_('get', DRIVE + '/' + p.pastaId + '?supportsAllDrives=true&fields=trashed')).trashed) return p.pastaId; }
    catch (e) { if (e.codigo !== 'SUMIU') throw e; }
  }
  return comTrava_(function () {
    var x = achar_('Setores', setorId);
    if (x.pastaId && x.pastaId !== p.pastaId) return x.pastaId;
    x.pastaId = criarPasta_(x.nome, BASE.pasta);
    gravar_('Setores', x);
    return x.pastaId;
  });
}

/* ---------- abas grandes: só as linhas necessárias ---------- */

function valoresDe_(faixas) {
  return json_(google_('get', SHEETS + '/' + BASE.planilha + '/values:batchGet?valueRenderOption=UNFORMATTED_VALUE&' +
    faixas.map(function (f) { return 'ranges=' + encodeURIComponent(f); }).join('&'))).valueRanges.map(function (v) { return v.values || []; });
}
function linhas_(nome, de, valores) {
  return objetos_(nome, TABELAS[nome], valores).map(function (o) { o._linha += de - 2; return o; });
}
/* Linhas em que a coluna tem um destes valores. Lê só a coluna e depois só as linhas achadas. */
function buscarLinhas_(nome, coluna, valores, max) {
  if (!valores.length) return [];
  var l = String.fromCharCode(65 + TABELAS[nome].indexOf(coluna)), quais = {}, achou = [];
  valores.forEach(function (v) { quais[v] = true; });
  valoresDe_([nome + '!' + l + '2:' + l])[0].forEach(function (x, i) { if (x.length && x[0] !== '' && tem_(quais, String(x[0]))) achou.push(i + 2); });
  if (max) achou = achou.slice(-max);
  if (!achou.length) return [];
  var fim = String.fromCharCode(64 + TABELAS[nome].length), saida = [];
  for (var i = 0; i < achou.length; i += 100) {
    var parte = achou.slice(i, i + 100);
    valoresDe_(parte.map(function (n) { return nome + '!A' + n + ':' + fim + n; })).forEach(function (v, k) { saida = saida.concat(linhas_(nome, parte[k], v)); });
  }
  return saida;
}
function contarLinhas_(nome) { return valoresDe_([nome + '!A2:A'])[0].length; }
/* Percorre a aba inteira em blocos, vários de uma vez, sem carregar tudo na memória. */
function porBlocos_(nome, f) {
  var total = contarLinhas_(nome), fim = String.fromCharCode(64 + TABELAS[nome].length), faixas = [];
  for (var de = 2; de < total + 2; de += CONFIG.LINHAS_BLOCO) faixas.push([de, nome + '!A' + de + ':' + fim + (de + CONFIG.LINHAS_BLOCO - 1)]);
  for (var i = 0; i < faixas.length; i += 5) {
    var grupo = faixas.slice(i, i + 5), url = SHEETS + '/' + BASE.planilha + '/values:batchGet?valueRenderOption=UNFORMATTED_VALUE&ranges=';
    var rs = grupo.length < 2 ? [null] : UrlFetchApp.fetchAll(grupo.map(function (g) { return { url: url + encodeURIComponent(g[1]), method: 'get', muteHttpExceptions: true, headers: { Authorization: 'Bearer ' + tokenGoogle_() } }; }));
    grupo.forEach(function (g, k) {
      var v = rs[k] && rs[k].getResponseCode() === 200 ? json_(rs[k]).valueRanges[0].values || [] : valoresDe_([g[1]])[0];
      linhas_(nome, g[0], v).forEach(f);
    });
  }
}

function lixeiraDrive_(id) {
  try { google_('patch', DRIVE + '/' + id + '?supportsAllDrives=true&fields=id', { trashed: true }); }
  catch (e) { if (e.codigo !== 'SUMIU') throw e; }
}

/* ---------- arquivos em partes: aguenta internet ruim e mostra o andamento ---------- */

function abrirEnvio_(pastaId, nome, mime, total) {
  var r = google_('post', 'https://www.googleapis.com/upload/drive/v3/files?uploadType=resumable&supportsAllDrives=true&fields=id', { name: nome, parents: [pastaId] },
    { headers: { 'X-Upload-Content-Type': mime, 'X-Upload-Content-Length': String(total) } });
  var h = r.getHeaders();
  return h.Location || h.location;
}

/* Devolve o id do arquivo quando a última parte chega; antes disso, vazio. */
function enviarParteDrive_(url, bytes, de, total, mime) {
  var r = UrlFetchApp.fetch(url, { method: 'put', muteHttpExceptions: true, followRedirects: false, contentType: mime, payload: bytes,
    headers: { 'Content-Range': 'bytes ' + de + '-' + (de + bytes.length - 1) + '/' + total } });
  var c = r.getResponseCode();
  if (c === 308) return '';
  if (c !== 200 && c !== 201) { console.warn('Envio', c, String(r.getContentText()).slice(0, 200)); falha_('O envio foi interrompido. Tente de novo.'); }
  return json_(r).id;
}

function baixarParte_(id, de, ate) {
  return google_('get', DRIVE + '/' + id + '?alt=media&supportsAllDrives=true', null, { headers: { Range: 'bytes=' + de + '-' + ate } }).getBlob().getBytes();
}

/**
 * LACRIUM - textos, datas e senhas. Desenvolvido por Adilton Andre
 */

function resposta_(d) { return JSON.stringify({ ok: true, dados: d === undefined ? null : d }); }

function falha_(msg, codigo) {
  var e = new Error(msg);
  e.amigavel = true;
  e.codigo = codigo;
  throw e;
}

function hoje_() { return Utilities.formatDate(new Date(), Session.getScriptTimeZone(), 'yyyy-MM-dd'); }
function agora_() { return new Date().toISOString(); }
function novoId_() { return Utilities.getUuid(); }
function lista_(s) { return s ? String(s).split(',') : []; }

function texto_(v, max, erro) {
  var t = String(v || '').replace(/\s+/g, ' ').trim().slice(0, max);
  if (!t) falha_(erro);
  return t;
}

function data_(v) {
  if (!v) return '';
  if (!/^\d{4}-\d{2}-\d{2}$/.test(v) || isNaN(new Date(v + 'T12:00:00Z').getTime())) falha_('Data inválida.');
  return v;
}

function login_(v) {
  var l = String(v || '').trim().toLowerCase();
  if (!/^[a-z0-9._@-]{3,60}$/.test(l)) falha_('O usuário deve ter pelo menos 3 letras ou números, sem espaço nem acento.');
  return l;
}

function validarSenha_(s, login) {
  var min = Number(config_('minSenha')) || 8;
  if (typeof s !== 'string' || s.length < min) falha_('A senha precisa ter pelo menos ' + min + ' caracteres.');
  if (/^(.)\1+$/.test(s) || /^(12345678|87654321|senha|password|qwerty|lacrium)/i.test(s) || login && s.toLowerCase() === login) falha_('Essa senha é fácil demais de adivinhar. Escolha outra.');
  if (s.length > 200) falha_('Senha longa demais.');
}

function limitar_(nome, max) {
  var cache = CacheService.getScriptCache();
  var n = Number(cache.get('lim_' + nome) || 0);
  if (n >= max) falha_('Muitas tentativas. Espere alguns minutos.');
  cache.put('lim_' + nome, String(n + 1), 900);
}

/* Sorteio a partir de UUIDs, que o Google gera com gerador seguro. Sem 0/O/1/I, fáceis de confundir. */
function aleatorio_(n) {
  var letras = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  var s = '';
  while (s.length < n) {
    var b = Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, Utilities.getUuid() + Utilities.getUuid());
    for (var i = 0; i < b.length && s.length < n; i++) s += letras.charAt(b[i] & 31);
  }
  return s;
}

function hex_(bytes) {
  return bytes.map(function (b) { return ('0' + (b & 255).toString(16)).slice(-2); }).join('');
}

function sha_(t) { return hex_(Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, t, Utilities.Charset.UTF_8)); }

/* Senha: PBKDF2-HMAC-SHA256, com sal por usuário e "pimenta" guardada fora da planilha. */
function gerarSenha_(senha) {
  var sal = sha_(Utilities.getUuid() + Utilities.getUuid()).slice(0, 32);
  return CONFIG.ITERACOES_SENHA + '$' + sal + '$' + derivar_(senha, sal, CONFIG.ITERACOES_SENHA);
}

function conferirSenha_(senha, guardada) {
  /* Conta sem senha (entra pelo Google) ou inexistente: calcula à toa, para levar o mesmo tempo, e recusa. */
  var p = String(guardada || CONFIG.ITERACOES_SENHA + '$00$00').split('$');
  var h = derivar_(senha, p[1], Number(p[0]));
  var dif = h.length ^ p[2].length;
  for (var i = 0; i < h.length; i++) dif |= h.charCodeAt(i) ^ (p[2].charCodeAt(i) || 0);
  return dif === 0;
}

function derivar_(senha, sal, iteracoes) {
  var pimenta = PropertiesService.getScriptProperties().getProperty('PIMENTA');
  var chave = Utilities.computeHmacSha256Signature(senha, pimenta, Utilities.Charset.UTF_8).map(function (b) { return b & 255; });
  return pbkdf2_(chave, sal, iteracoes);
}

var K256_ = [
  0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5, 0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
  0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da, 0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
  0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85, 0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
  0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3, 0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2];

function bloco256_(h, w) {
  for (var i = 16; i < 64; i++) {
    var x = w[i - 15], y = w[i - 2];
    w[i] = (w[i - 16] + ((x >>> 7 | x << 25) ^ (x >>> 18 | x << 14) ^ x >>> 3) + w[i - 7] +
      ((y >>> 17 | y << 15) ^ (y >>> 19 | y << 13) ^ y >>> 10)) | 0;
  }
  var a = h[0], b = h[1], c = h[2], d = h[3], e = h[4], f = h[5], g = h[6], k = h[7];
  for (i = 0; i < 64; i++) {
    var t1 = (k + ((e >>> 6 | e << 26) ^ (e >>> 11 | e << 21) ^ (e >>> 25 | e << 7)) + (e & f ^ ~e & g) + K256_[i] + w[i]) | 0;
    var t2 = (((a >>> 2 | a << 30) ^ (a >>> 13 | a << 19) ^ (a >>> 22 | a << 10)) + (a & b ^ a & c ^ b & c)) | 0;
    k = g; g = f; f = e; e = (d + t1) | 0; d = c; c = b; b = a; a = (t1 + t2) | 0;
  }
  return [(h[0] + a) | 0, (h[1] + b) | 0, (h[2] + c) | 0, (h[3] + d) | 0, (h[4] + e) | 0, (h[5] + f) | 0, (h[6] + g) | 0, (h[7] + k) | 0];
}

/* Chave de até 64 bytes, sal de até 50 caracteres simples, saída de 32 bytes. */
function pbkdf2_(chave, sal, n) {
  var INI = [0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a, 0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19];
  function palavras(bytes) {
    var w = new Int32Array(64);
    for (var i = 0; i < 64; i++) w[i >> 2] |= (bytes[i] || 0) << (24 - (i & 3) * 8);
    return w;
  }
  var dentro = [], fora = [], i, j;
  for (i = 0; i < 64; i++) { dentro.push((chave[i] || 0) ^ 0x36); fora.push((chave[i] || 0) ^ 0x5c); }
  var hi = bloco256_(INI, palavras(dentro)), ho = bloco256_(INI, palavras(fora));
  var msg = [];
  for (i = 0; i < sal.length; i++) msg.push(sal.charCodeAt(i) & 255);
  msg.push(0, 0, 0, 1);
  var tam = msg.length;
  msg.push(0x80);
  var w = palavras(msg);
  w[15] = (64 + tam) * 8;
  function finalizar(h) {
    var v = new Int32Array(64);
    for (var q = 0; q < 8; q++) v[q] = h[q];
    v[8] = 0x80000000 | 0;
    v[15] = 768;
    return v;
  }
  var u = bloco256_(ho, finalizar(bloco256_(hi, w)));
  var t = u.slice();
  for (i = 1; i < n; i++) {
    u = bloco256_(ho, finalizar(bloco256_(hi, finalizar(u))));
    for (j = 0; j < 8; j++) t[j] ^= u[j];
  }
  return t.map(function (x) { return ('0000000' + (x >>> 0).toString(16)).slice(-8); }).join('');
}


/* CPF com 11 números ou CNPJ com 14 posições. Desde julho de 2026 o CNPJ novo pode ter letras nas 12 primeiras. */
function cpfCnpj_(v, so) {
  var t = String(v || '').toUpperCase().replace(/[.\-\/\s]/g, '');
  if (!t) return '';
  function digito(base, pesos) { var s = 0; pesos.forEach(function (p, i) { s += p * (base.charCodeAt(i) - 48); }); s = s % 11; return s < 2 ? 0 : 11 - s; }
  var ok = false, a, b, p = [6, 5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2];
  if (so !== 'cnpj' && /^\d{11}$/.test(t) && !/^(\d)\1+$/.test(t)) {
    a = digito(t, [10, 9, 8, 7, 6, 5, 4, 3, 2]); b = digito(t, [11, 10, 9, 8, 7, 6, 5, 4, 3, 2]);
    ok = t.slice(9) === '' + a + b;
  } else if (/^[0-9A-Z]{12}\d{2}$/.test(t) && !/^(.)\1+$/.test(t)) {
    a = digito(t, p.slice(1)); b = digito(t, p);
    ok = t.slice(12) === '' + a + b;
  }
  if (!ok) falha_((so === 'cnpj' ? 'CNPJ' : 'CPF ou CNPJ') + ' inválido. Confira os números.');
  return t;
}

/* Verificação em duas etapas (TOTP, RFC 6238). A planilha guarda só um sorteio: sem a pimenta do servidor, ele não serve para gerar códigos. */
function chaveDuas_(u, semente) {
  return Utilities.computeHmacSha256Signature('duas|' + u.id + '|' + semente, PropertiesService.getScriptProperties().getProperty('PIMENTA')).slice(0, 20);
}
function base32_(bytes) {
  var letras = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567', bits = '', s = '';
  bytes.forEach(function (b) { bits += ('0000000' + (b & 255).toString(2)).slice(-8); });
  for (var i = 0; i < bits.length; i += 5) s += letras.charAt(parseInt((bits.slice(i, i + 5) + '0000').slice(0, 5), 2));
  return s;
}
function codigoDuas_(chave, passo) {
  var m = [], i;
  for (i = 7; i >= 0; i--) { m[i] = passo % 256; passo = Math.floor(passo / 256); }
  var h = Utilities.computeHmacSignature(Utilities.MacAlgorithm.HMAC_SHA_1, m.map(function (b) { return b > 127 ? b - 256 : b; }), chave).map(function (b) { return b & 255; });
  var o = h[19] & 15, n = (h[o] & 127) * 16777216 + h[o + 1] * 65536 + h[o + 2] * 256 + h[o + 3];
  return ('00000' + n % 1000000).slice(-6);
}
/* Aceita 30 segundos para mais ou para menos. Cada código serve uma vez. */
function conferirDuas_(u, semente, codigo) {
  codigo = String(codigo || '').replace(/\D/g, '');
  if (codigo.length !== 6) return false;
  var cache = CacheService.getScriptCache(), agora = Math.floor(Date.now() / 30000), chave = chaveDuas_(u, semente), k = 'duas_' + u.id + '_' + codigo;
  if (cache.get(k)) return false;
  for (var i = -1; i <= 1; i++) if (codigoDuas_(chave, agora + i) === codigo) { cache.put(k, '1', 120); return true; }
  return false;
}

/**
 * LACRIUM - busca dentro dos documentos. Desenvolvido por Adilton Andre
 *
 * O Google lê uma cópia temporária no Drive da própria empresa (com OCR) e o texto
 * fica na aba Textos da planilha dela. Não usa permissão nova.
 */

/* Como o Google abre cada tipo. PDF e imagem viram documento, com leitura das letras. */
var LEITURA = {
  pdf: 'document', jpg: 'document', jpeg: 'document', png: 'document', webp: 'document', doc: 'document', docx: 'document', odt: 'document',
  xls: 'spreadsheet', xlsx: 'spreadsheet', ods: 'spreadsheet', ppt: 'presentation', pptx: 'presentation', xml: 'direto', txt: 'direto', csv: 'direto'
};

function textoDoArquivo_(x) { return textoLimpo_(textoBruto_(x)); }
function textoLimpo_(t) { return t.replace(/[\s\ufeff\u0000-\u001f_]+/g, ' ').trim().normalize('NFC').slice(0, CONFIG.TEXTO_MAX); }
/* Com as quebras de linha, que ajudam a achar os dados. */
function textoBruto_(x) {
  var tipo = LEITURA[x.nomeArquivo.toLowerCase().split('.').pop()], t;
  if (!tipo) return '';
  if (tipo === 'direto') {
    var b = Utilities.newBlob(baixarParte_(x.arquivoId, 0, Math.min(Number(x.tamanho), 1048576) - 1));
    t = b.getDataAsString('UTF-8');
    if (t.indexOf('\ufffd') >= 0) t = b.getDataAsString('ISO-8859-1');
    if (/\.xml$/i.test(x.nomeArquivo)) {
      t = t.replace(/<(\w+:)?Signature[\s\S]*?<\/(\w+:)?Signature>/g, ' ').replace(/<[^>]*>/g, ' ')
        .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'").replace(/&amp;/g, '&');
    }
  } else {
    var nome = 'Lacrium lendo ' + x.id, copia = '';
    try {
      copia = json_(google_('post', DRIVE + '/' + x.arquivoId + '/copy?supportsAllDrives=true&fields=id&ocrLanguage=pt',
        { name: nome, mimeType: 'application/vnd.google-apps.' + tipo, parents: [BASE.pasta] })).id;
      t = google_('get', DRIVE + '/' + copia + '/export?mimeType=' + encodeURIComponent(tipo === 'spreadsheet' ? 'text/csv' : 'text/plain')).getContentText('UTF-8');
    } finally { apagarCopias_(nome, copia); }
  }
  return t;
}

/* Se o Google demorou e não disse qual é a cópia, procura pelo nome, que é único por documento. */
function apagarCopias_(nome, id) {
  try {
    var ids = id ? [id] : (json_(google_('get', DRIVE + '?fields=files(id)&supportsAllDrives=true&includeItemsFromAllDrives=true&q=' +
      encodeURIComponent("name = '" + nome + "' and trashed = false"))).files || []).map(function (f) { return f.id; });
    ids.forEach(function (i) { google_('delete', DRIVE + '/' + i + '?supportsAllDrives=true'); });
  } catch (e) { console.warn('Cópia temporária não apagada', e.message); }
}

/* Lê um documento por vez, depois de guardado. Coluna "lido": sim, vazio (sem letras), falhou, ou 1 e 2 (tentativas). */
function lerTexto_(d, u) {
  var x = docDoUsuario_(d.id, u, 2);
  if (x.lido === 'sim' || /^(vazio|falhou)$/.test(x.lido) && !d.denovo) return { lido: x.lido };
  limitar_('ler_' + BASE.id, CONFIG.LEITURAS_SEGUIDAS);
  var t = '', erro = false;
  try { t = textoDoArquivo_(x); }
  catch (e) {
    if (e.codigo === 'GOOGLE') throw e;
    erro = true;
    console.warn('Não leu o documento', e.message);
  }
  return comTrava_(function () {
    var y = docDoUsuario_(d.id, u);
    if (y.lido === 'sim') return { lido: 'sim' };
    if (y.arquivoId !== x.arquivoId) return { lido: '' };      // trocaram a versão enquanto lia
    var n = Number(y.lido) || 0;
    y.lido = !erro ? (t ? 'sim' : 'vazio') : n >= 2 || d.denovo ? 'falhou' : n + 1;
    if (t) inserir_('Textos', { id: y.id, texto: t });
    gravar_('Documentos', y);
    return { lido: typeof y.lido === 'number' ? '' : y.lido };
  });
}

/* Mantém o tamanho do texto, para o trecho mostrado sair do lugar certo. */
function semAcento_(s) {
  return String(s).normalize('NFC').split('').map(function (c) {
    return (c < '\u0080' ? c : c.normalize('NFD').charAt(0)).toLowerCase().charAt(0);
  }).join('');
}

/* Número (CPF, CNPJ, nota) é achado com ou sem ponto, traço e barra. */
function padrao_(termo) {
  var n = termo.replace(/[.\-\/]/g, '');
  if (/^\d{4,}$/.test(n)) return new RegExp(n.split('').join('[.\\-\\/ ]?'));
  return new RegExp(termo.replace(/[.*+?^${}()|[\]\\\/-]/g, '\\$&'));
}

/* Diz quais palavras aparecem dentro de cada documento que a pessoa pode ver, com um trecho. */
function buscarTexto_(d, u) {
  var termos = semAcento_(String(d.texto || '').slice(0, 100)).split(/\s+/).filter(Boolean).slice(0, 8), podem = {}, saida = {}, algum = false;
  ler_('Documentos').forEach(function (x) { if (x.lido === 'sim' && !x.apagadoEm && podeVer_(u, x)) algum = podem[x.id] = true; });
  if (!termos.length || !algum) return saida;
  var padroes = termos.map(padrao_);
  porBlocos_('Textos', function (l) {
    if (!tem_(podem, l.id)) return;
    var original = String(l.texto), t = semAcento_(original), primeiro = null;
    var tem = padroes.map(function (r) { var m = r.exec(t); if (m && !primeiro) primeiro = m; return !!m; });
    if (!primeiro) return;
    var de = Math.max(0, primeiro.index - 28), fim = primeiro.index + primeiro[0].length;
    saida[l.id] = {
      tem: tem, antes: (de ? '…' : '') + original.slice(de, primeiro.index), achado: original.slice(primeiro.index, fim),
      depois: original.slice(fim, fim + 45) + (fim + 45 < original.length ? '…' : '')
    };
  });
  return saida;
}

/* ===================== Preencher a ficha sozinho =====================
   O arquivo sobe antes de a pessoa terminar a ficha; o Google lê o texto e o app sugere os dados. Quem confirma é a pessoa. */

function lerAntes_(d, u) {
  idNovo_(d.id);
  var envio = envioPronto_(d.id, u);
  limitar_('ler_' + BASE.id, CONFIG.LEITURAS_SEGUIDAS);
  var bruto;
  try { bruto = textoBruto_({ id: d.id, arquivoId: envio.arquivoId, nomeArquivo: 'x.' + envio.ext, tamanho: envio.total }); }
  catch (e) { if (e.codigo === 'GOOGLE') throw e; console.warn('Não leu antes', e.message); return null; }
  CacheService.getScriptCache().put('txt_' + envio.cache, textoLimpo_(bruto), 21600);
  return extrair_(bruto, ler_('Tipos'), config_('cnpj'));
}

/* Desistiu da ficha: o arquivo que já subiu vai para a lixeira do Drive. Documento guardado nunca é tocado aqui. */
function descartarEnvio_(d, u) {
  idNovo_(d.id);
  var cache = CacheService.getScriptCache(), chave = 'env_' + BASE.id + '_' + d.id, envio = JSON.parse(cache.get(chave) || 'null');
  if (!envio || envio.usuarioId !== u.id || ler_('Documentos').some(function (x) { return x.id === d.id || x.arquivoId === envio.arquivoId; })) return;
  cache.remove(chave); cache.remove('txt_' + chave);
  if (envio.arquivoId) lixeiraDrive_(envio.arquivoId);
}

var MESES_TXT = ['janeiro', 'fevereiro', 'marco', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];
var DATA_TXT = '(\\d{1,2}[\\/.\\-]\\d{1,2}[\\/.\\-]\\d{4}|\\d{1,2}(?:o|º)? de (?:' + MESES_TXT.join('|') + ') de \\d{4})';
function dataTxt_(s) {
  var m = s.match(/(\d{1,2})[\/.\-](\d{1,2})[\/.\-](\d{4})/), a;
  if (m) a = [m[3], m[2], m[1]]; else { m = s.match(/(\d{1,2})(?:o|º)? de (\w+) de (\d{4})/); if (!m) return ''; a = [m[3], MESES_TXT.indexOf(m[2]) + 1, m[1]]; }
  var x = new Date(Date.UTC(Number(a[0]), Number(a[1]) - 1, Number(a[2]))), ok = Number(a[0]) >= 1950 && Number(a[0]) <= 2100 && x.getUTCMonth() === Number(a[1]) - 1 && x.getUTCDate() === Number(a[2]);
  return ok ? x.toISOString().slice(0, 10) : '';
}
function dinheiroTxt_(s) { return Math.round(Number(s.replace(/\./g, '').replace(',', '.')) * 100) / 100; }

/* Só devolve o que achou com um rótulo claro. Na dúvida, deixa em branco. */
function extrair_(bruto, tipos, cnpjProprio) {
  var texto = String(bruto || '').replace(/\ufeff/g, '').replace(/\r/g, '\n').slice(0, 20000).normalize('NFC'), t = semAcento_(texto), r = {}, m, re;
  if (!t.trim()) return r;
  re = /\d{2}\.?\d{3}\.?\d{3}\/?\d{4}-?\d{2}|\d{3}\.\d{3}\.\d{3}-\d{2}/g;
  while ((m = re.exec(t)) && !r.cpfCnpj) { try { var c = cpfCnpj_(m[0]); if (c !== cnpjProprio) { r.cpfCnpj = c; r._em = m.index; } } catch (e) { /* número parecido, mas não é CPF nem CNPJ */ } }
  m = t.match(new RegExp('(?:vencimento|validade|valid[oa] ate|vence em|vigencia ate)[^\\d]{0,25}' + DATA_TXT)); if (m) r.validade = dataTxt_(m[1]);
  m = t.match(new RegExp('(?:emissao|emitid[oa] em|data do documento|data)[^\\d]{0,25}' + DATA_TXT)) || t.match(new RegExp(DATA_TXT)); if (m) r.data = dataTxt_(m[1]);
  if (r.data && r.data === r.validade) delete r.data;
  var din = '(?:r\\$)?\\s*(\\d{1,3}(?:\\.\\d{3})*,\\d{2}|\\d+,\\d{2})(?!\\d)';
  m = t.match(new RegExp('(?:valor total|total da nota|total a pagar|valor a pagar|valor cobrado|valor do documento|valor liquido|total geral)[^\\d\\n]{0,20}\\n?\\s*' + din)) || t.match(new RegExp('\\b(?:total|valor)[^\\d\\n]{0,15}\\n?\\s*' + din)) || t.match(/r\$\s*(\d{1,3}(?:\.\d{3})*,\d{2}|\d+,\d{2})(?!\d)/); if (m) r.valor = dinheiroTxt_(m[1]);
  /* Tipo da empresa citado mais cedo no papel; empate fica com o nome mais comprido. */
  var melhor = null, topo = t.slice(0, 1200).replace(/\s+/g, ' ');
  tipos.forEach(function (x) {
    var n = semAcento_(x.nome); if (n === 'outros' || n.length < 3) return;
    n.split(' ou ').forEach(function (p) { var i = (' ' + topo + ' ').search(new RegExp('[^a-z]' + p.replace(/[.*+?^${}()|[\]\\\/]/g, '\\$&') + '[^a-z]')); if (i >= 0 && (!melhor || i < melhor.i || i === melhor.i && p.length > melhor.n)) melhor = { i: i, n: p.length, id: x.id }; });
  });
  if (melhor) r.tipoId = melhor.id;
  m = t.slice(0, 1500).match(/(?:nota fiscal|contrato|oficio|portaria|decreto|processo|proposta|recibo|empenho|alvara|certidao|convenio|parecer|requerimento|fatura|boleto|memorando)[a-z ,\-]{0,45}?(?:n[º°o]?\.?|numero)\s*[:.]?\s*(\d[\d.\/\-]{0,18}\d|\d)/); if (m) r.numero = m[1];
  m = texto.match(/(?:raz[ãa]o social|favorecid[oa]|benefici[áa]ri[oa]|fornecedor|contratad[oa]|locador|cedente|emitente|interessad[oa]|requerente)\s*[:\-]\s*([^\n:]{3,80})/i);
  if (m) r.interessado = m[1].replace(/\s*(?:cnpj|cpf|endere[çc]o|inscri).*$/i, '').replace(/[\s.,;\-]+$/, '').replace(/\s+/g, ' ').trim();
  delete r._em;
  Object.keys(r).forEach(function (k) { if (r[k] === '' || r[k] === undefined) delete r[k]; });
  return r;
}

/**
 * LACRIUM - o que mudou em cada versão. Desenvolvido por Adilton Andre
 *
 * A cada atualização: mude VERSAO no Codigo.gs e escreva aqui, em cima, o que mudou, em palavras simples.
 * Cada pessoa vê uma vez, ao abrir o app. perfis: quem vê (sem a linha, todos).
 * Se faltar o texto da versão, o teste falha e o PUBLICAR não segue.
 */
var NOVIDADES = [
  { versao: '1.1', data: '2026-12-31', itens: [
    { t: 'Privilégios de cada usuário', d: 'Em Usuários, clique em Privilégios para liberar ou tirar o que a pessoa pode fazer: baixar, editar, apagar, criar link, ver o histórico, cadastrar usuários e mais.', perfis: ['admin'] },
    { t: 'Administrador de reserva', d: 'Se a empresa tiver um administrador só, o app lembra de criar outro.', perfis: ['admin'] }
  ] },
  { versao: '1.0', data: '2026-12-31', itens: [
    { t: 'Bem-vindo ao Lacrium', d: 'Os documentos da empresa em um lugar só, com protocolo, setores e controle de quem vê o quê.' },
    { t: 'Preenche sozinho', d: 'Envie o arquivo: o app lê e sugere os dados da ficha. Confira antes de guardar.' },
    { t: 'Peça falando', d: 'Clique em Falar e peça do seu jeito, como: cadê o contrato do aluguel?' },
    { t: 'Internet caiu? Nada se perde', d: 'O que você digitou fica neste computador, e o documento vai sozinho quando a internet voltar.' },
    { t: 'Sem repetidos', d: 'O app avisa quando o arquivo ou o documento já foi guardado, e quando o usuário já existe.' },
    { t: 'Dúvidas e leis', d: 'O que saber antes de apagar um documento ou jogar o papel fora.' },
    { t: 'Com a cara da empresa', d: 'Em Empresa, escolha a logomarca, a cor, a imagem de fundo, o nome do sistema e um recado para a tela de entrada.', perfis: ['admin'] }
  ] }
];

function numeroVersao_(v) { var p = String(v || '0').split('.'); return Number(p[0]) * 1000 + Number(p[1] || 0); }

function novidadesPara_(u) {
  var vista = numeroVersao_(u.novidades);
  var l = NOVIDADES.map(function (v) {
    return { versao: v.versao, data: v.data, nova: numeroVersao_(v.versao) > vista,
      itens: v.itens.filter(function (i) { return !i.perfis || i.perfis.indexOf(u.perfil) >= 0; }).map(function (i) { return { t: i.t, d: i.d }; }) };
  }).filter(function (v) { return v.itens.length; });
  return { mostrar: l.some(function (v) { return v.nova; }), lista: l };
}

function novidadesVistas_(d, u) {
  comTrava_(function () {
    var x = achar_('Usuarios', u.id);
    x.novidades = CONFIG.VERSAO;
    gravar_('Usuarios', x);
  });
}

return { doPost, instalar, CONFIG, NOVIDADES };
}
/* Demonstração do Lacrium - desenvolvida por Adilton Andre. (c) 2026 Todos os direitos reservados.
   Roda o servidor de verdade dentro do navegador, com um Google simulado e uma empresa inventada. Nada é enviado nem guardado. */
(function () {
'use strict';
var S = criarGoogleFalso(ligarServidor), textos = {}, contas = {}, guardado = {};
Memoria.ler = function (k) { return guardado[k] || ''; };
Memoria.gravar = function (k, v) { if (v) guardado[k] = v; else delete guardado[k]; };
window.servidor = function (acao, token, dados) {
  return new Promise(function (ok, no) {
    if (window.LACRIUM.DEMO.semInternet) return setTimeout(function () { var x = new Error('Sem internet no momento. Tente de novo daqui a pouco.'); x.codigo = 'REDE'; no(x); }, 60);
    setTimeout(function () {
      var r = S.api(acao, token, JSON.parse(JSON.stringify(dados || {})));
      if (r.ok) return ok(r.dados);
      var e = new Error(r.erro); e.codigo = r.codigo; no(e);
    }, 60);
  });
};
window.LACRIUM = { SERVIDOR: '', DEMO: { google: function (volta) {
  var f = abrir(cab('Login do Google, simulado') + '<p class="sub" style="margin-bottom:14px">No app de verdade, aqui abre a tela do Google. Na demonstração, escolha uma conta inventada.</p><div class="pilha"><button class="bt google t" data-g="nova">' + ic('google') + 'minhaempresa@gmail.com, empresa nova</button><button class="bt google t" data-g="modelo">' + ic('google') + 'comercialmodelo@gmail.com, já registrada</button></div>');
  f.onclick = function (e) { var b = e.target.closest('[data-g]'); if (!b) return; fechar(f); var n = b.dataset.g === 'nova'; volta(S.google(b.dataset.g, n ? 'minhaempresa@gmail.com' : 'comercialmodelo@gmail.com', n ? 'Responsável' : 'Ana Ribeiro').dados); };
}, exemplo: async function () {
  var x = await folha('PAPELARIA ATACADO SUL LTDA', 'NOTA FISCAL Nº 2045', ['CNPJ 47.960.950/0001-21', 'Data de emissão: ' + dataBr(dia(-1)), 'Destinatário: Comercial Modelo Ltda. CNPJ 11.222.333/0001-81', 'Vencimento: ' + dataBr(dia(20))], [['Produto', 'Valor'], ['Papel sulfite A4, 20 caixas', 'R$ 3.100,00'], ['Canetas e marcadores', 'R$ 412,60']], null);
  textos[chaveTexto(x.b)] += '\nFornecedor: Papelaria Atacado Sul\nVALOR TOTAL DA NOTA R$ 3.512,60';
  return new File([x.b], 'scan_0001.pdf', { type: 'application/pdf' });
} } };
function chaveTexto(u) { return u.length + '_' + u[u.length >> 1] + '_' + u[u.length - 900]; }
function faz(acao, token, d) { var r = S.api(acao, token, d); if (!r.ok) throw new Error(acao + ': ' + r.erro + ' ' + (S.G.erro || '')); return r.dados; }
function dia(n) { return new Date(Date.now() - 4 * 36e5 + n * 864e5).toISOString().slice(0, 10); }
S.G.ocr = function (a) { return textos[a.b.length + '_' + a.b[a.b.length >> 1] + '_' + a.b[a.b.length - 900]] || ''; };

/* Desenha uma folha com cara de documento e faz o PDF dela. */
async function folha(cabeca, tituloDoc, linhas, tabela, assina) {
  var c = document.createElement('canvas'), g = c.getContext('2d'); c.width = 1000; c.height = 1414;
  g.fillStyle = '#fff'; g.fillRect(0, 0, 1000, 1414); g.fillStyle = '#1c2333';
  g.font = '700 30px Arial'; g.fillText(cabeca, 90, 120); g.fillStyle = '#5a6478'; g.font = '20px Arial'; g.fillText('DOCUMENTO INVENTADO PARA DEMONSTRAÇÃO', 90, 152); g.fillStyle = '#1c2333'; g.fillRect(90, 176, 820, 3);
  g.font = '700 34px Arial'; g.fillText(tituloDoc, 90, 250); g.font = '23px Arial'; var y = 312;
  linhas.forEach(function (t) { var l = ''; t.split(' ').forEach(function (p) { if (g.measureText(l + p).width > 810) { g.fillText(l, 90, y); y += 35; l = ''; } l += p + ' '; }); g.fillText(l, 90, y); y += 50; });
  if (tabela) { g.strokeStyle = '#9aa3b5'; g.lineWidth = 1.5; tabela.forEach(function (r, i) { if (!i) { g.fillStyle = '#e6eaf2'; g.fillRect(90, y, 820, 46); g.fillStyle = '#1c2333'; } g.strokeRect(90, y, 820, 46); g.font = (i ? '' : '700 ') + '21px Arial'; g.fillText(r[0], 106, y + 31); g.fillText(r[1], 720, y + 31); y += 46; }); y += 40; }
  if (assina) { y = Math.max(y + 90, 1130); g.fillRect(300, y, 400, 2); g.font = '20px Arial'; g.textAlign = 'center'; g.fillText(assina, 500, y + 30); }
  var b = await new Promise(function (ok) { c.toBlob(ok, 'image/jpeg', .72); });
  var p = await Imagem.pdf([{ blob: b, w: 1000, h: 1414 }]), u = new Uint8Array(await p.arrayBuffer());
  textos[u.length + '_' + u[u.length >> 1] + '_' + u[u.length - 900]] = [cabeca, tituloDoc].concat(linhas, (tabela || []).map(function (r) { return r.join(' '); }), assina || '').join('\n');
  return { b: u, mini: Imagem.miniatura(c) };
}
function b64(u) { var s = ''; for (var i = 0; i < u.length; i += 32768) s += String.fromCharCode.apply(null, u.subarray(i, i + 32768)); return btoa(s); }

async function semear() {
  S.configurar();
  var conta = S.google('modelo', 'comercialmodelo@gmail.com', 'Ana Ribeiro').dados.conta;
  faz('pedir', conta, { modo: 'teste', whatsapp: '6900000000' });
  faz('registrarEmpresa', conta, { nome: 'Comercial Modelo', cnpj: '11222333000181', tipo: 'empresa', admin: { nome: 'Ana Ribeiro', usuario: 'ana', senha: 'demo#2026', cargo: 'Diretora' } });
  S.central.Clientes.d[1][2] = 'MODELO';
  function entra(u, s) { return faz('entrar', '', { empresa: 'MODELO', usuario: u, senha: s, manter: true, aparelho: 'Computador da ' + (u === 'bruno' ? 'loja' : 'sede') }).token; }
  var ana = entra('ana', 'demo#2026'), i = faz('inicio', ana), st = {}, tp = {};
  i.setores.forEach(function (s) { st[s.sigla] = s.id; }); i.tiposDoc.forEach(function (t) { tp[t.nome] = t.id; });
  faz('salvarTipo', ana, { id: tp['Nota fiscal'], nome: 'Nota fiscal', guardaAnos: 5, destino: 'eliminar' }); faz('salvarTipo', ana, { id: tp['Contrato social'], nome: 'Contrato social', destino: 'permanente' });
  function usuario(nome, u, cargo, perfil, ac) { var a = {}; Object.keys(ac || {}).forEach(function (k) { a[st[k]] = ac[k]; }); faz('salvarUsuario', ana, { nome: nome, usuario: u, cargo: cargo, senha: 'provisoria#1', perfil: perfil, acessos: a }); var t = entra(u, 'provisoria#1'); faz('trocarSenha', t, { atual: 'provisoria#1', nova: 'demo#2026' }); return t; }
  var bruno = usuario('Bruno Teixeira', 'bruno', 'Financeiro', 'usuario', { FIN: 'cuidar', FISC: 'guardar', COM: 'ver' }), clara = usuario('Clara Nunes', 'clara', 'Contadora externa', 'auditor'), davi = usuario('Davi Souza', 'davi', 'Vendas', 'usuario', { COM: 'guardar' });
  var hist = [];
  async function doc(t, dias, setor, tipo, o, f) {
    var x = await folha.apply(null, f), id = LacriumNavegador.crypto.randomUUID(), g = Object.assign({ id: id, setorId: st[setor], tipoId: tp[tipo], valor: null, origem: 'digitalizado', paginas: 1, miniatura: x.mini }, o);
    faz('enviarParte', t, { id: id, de: 0, total: x.b.length, nomeArquivo: 'a.pdf', setorId: g.setorId, base64: b64(x.b) }); faz('salvarDocumento', t, g);
    hist.push([id, dias]); return id;
  }
  await doc(ana, -160, 'ADM', 'Contrato social', { titulo: 'Contrato social consolidado', data: '2019-03-12', local: 'Cofre, pasta 1' }, ['COMERCIAL MODELO LTDA', 'CONTRATO SOCIAL', ['Pelo presente instrumento, os sócios resolvem consolidar o contrato social da sociedade empresária limitada.', 'Cláusula primeira. A sociedade tem por objeto o comércio varejista de materiais de escritório e papelaria.', 'Cláusula segunda. O capital social é de R$ 80.000,00, totalmente integralizado.'], null, 'Ana Ribeiro, sócia administradora']);
  var aluguel = await doc(ana, -95, 'ADM', 'Contrato', { titulo: 'Contrato 07 - Aluguel da loja', numero: '07', interessado: 'Imobiliária Horizonte', data: dia(-340), validade: dia(25), valor: 3200, local: 'Sala da direção, armário 2' }, ['IMOBILIÁRIA HORIZONTE', 'CONTRATO DE LOCAÇÃO COMERCIAL', ['Locatário: Comercial Modelo Ltda. Imóvel situado na Avenida Central, 500, com 180 m².', 'O aluguel mensal é de R$ 3.200,00, com vencimento no dia 10 de cada mês.', 'Prazo de 12 meses, renovável por acordo entre as partes.'], null, 'Imobiliária Horizonte']);
  await doc(ana, -80, 'ADM', 'Alvará ou licença', { titulo: 'Alvará de funcionamento', numero: '2217', interessado: 'Prefeitura', data: dia(-372), validade: dia(-7) }, ['PREFEITURA MUNICIPAL', 'ALVARÁ DE FUNCIONAMENTO', ['Concede licença para localização e funcionamento ao estabelecimento Comercial Modelo Ltda.', 'Atividade: comércio varejista de papelaria. Horário: 8h às 18h.'], null, 'Setor de Tributos']);
  await doc(ana, -60, 'JUR', 'Certidão', { titulo: 'Certidão negativa de débitos', interessado: 'Receita Federal', data: dia(-60), validade: dia(120), origem: 'digital' }, ['MINISTÉRIO DA FAZENDA', 'CERTIDÃO NEGATIVA', ['Certifica-se que não constam pendências em nome de Comercial Modelo Ltda até a presente data.'], null, null]);
  await doc(ana, -40, 'RH', 'Documento de funcionário', { titulo: 'Ficha de registro - Davi Souza', interessado: 'Davi Souza', data: dia(-400), sigilo: 'confidencial', pessoais: true }, ['COMERCIAL MODELO LTDA', 'FICHA DE REGISTRO DE EMPREGADO', ['Nome: Davi Souza. Função: vendedor. Admissão conforme contrato.'], null, 'Recursos Humanos']);
  var nf = [['1842', 'Papelaria Atacado Sul', 1284.9, -22], ['1907', 'Papelaria Atacado Sul', 742.5, -12], ['558', 'TecnoPrint Impressoras', 2399, -9], ['3301', 'Limpeza Total Produtos', 316.4, -3]], ids = [];
  for (var k = 0; k < nf.length; k++) ids.push(await doc(bruno, nf[k][3], 'FISC', 'Nota fiscal', { titulo: 'Nota fiscal ' + nf[k][0] + ' - ' + nf[k][1], numero: nf[k][0], interessado: nf[k][1], data: dia(nf[k][3] - 1), valor: nf[k][2] }, [nf[k][1].toUpperCase(), 'NOTA FISCAL Nº ' + nf[k][0], ['Destinatário: Comercial Modelo Ltda. Data de emissão: ' + dataBr(dia(nf[k][3] - 1)) + '.'], [['Produto', 'Valor'], [['Papel sulfite A4, caixa', 'Pastas suspensas, caixa', 'Impressora multifuncional', 'Kit de limpeza mensal'][k], dinheiro(nf[k][2])], ['Total da nota', dinheiro(nf[k][2])]], null]));
  await doc(bruno, -2, 'FIN', 'Comprovante de pagamento', { titulo: 'Comprovante - Aluguel do mês', interessado: 'Imobiliária Horizonte', data: dia(-2), valor: 3200, origem: 'digital' }, ['BANCO MODELO', 'COMPROVANTE DE TRANSFERÊNCIA', ['Favorecido: Imobiliária Horizonte. Referente ao aluguel da loja.'], [['Operação', 'Valor'], ['Pix', 'R$ 3.200,00']], null]);
  var prop = await doc(davi, -1, 'COM', 'Proposta', { titulo: 'Proposta 31 - Escola Aurora', numero: '31', interessado: 'Escola Aurora', data: dia(-1), validade: dia(14), valor: 8450 }, ['COMERCIAL MODELO LTDA', 'PROPOSTA COMERCIAL 31', ['À Escola Aurora. Apresentamos proposta para fornecimento de material escolar para o ano letivo.', 'Condições: entrega em 10 dias, pagamento em 3 parcelas.'], [['Item', 'Valor'], ['Kit escolar, 130 unidades', 'R$ 8.450,00']], 'Davi Souza']);
  /* Espalha as datas, para parecer uso de verdade. */
  var P = Object.values(S.plan)[0], cb = P.Documentos.d[0].indexOf('criadoEm');
  hist.forEach(function (h) { P.Documentos.d.forEach(function (l) { if (l[0] === h[0]) l[cb] = new Date(Date.now() + h[1] * 864e5).toISOString(); }); });
  faz('encaminhar', davi, { id: LacriumNavegador.crypto.randomUUID(), docId: prop, paraId: i.eu.id, tipo: 'aprovacao', mensagem: 'Posso mandar com 5% de desconto?', prazo: dia(2) });
  faz('encaminhar', bruno, { id: LacriumNavegador.crypto.randomUUID(), docId: ids[2], paraId: i.eu.id, tipo: 'ciencia', mensagem: 'Chegou a impressora nova.' });
  faz('favoritar', ana, { id: aluguel, favorito: true });
  P.Documentos.d.slice(1).forEach(function (l) { faz('lerTexto', ana, { id: l[0] }); });
  contas = { ana: ana, bruno: bruno, clara: clara };
}
function faixa() {
  var f = document.createElement('div'); f.className = 'faixa';
  f.innerHTML = '<span><b>Demonstração</b>, com dados inventados</span><label>Ver como <select aria-label="Ver como"><option value="ana">Ana, administradora</option><option value="bruno">Bruno, financeiro</option><option value="clara">Clara, auditora</option><option value="">Tela de entrada</option></select></label><button type="button" class="bt peq" data-queda>Desligar a internet</button>';
  document.body.prepend(f);
  var s = f.querySelector('select'), q = f.querySelector('[data-queda]');
  q.onclick = function () { var c = window.LACRIUM.DEMO.semInternet = !window.LACRIUM.DEMO.semInternet; q.textContent = c ? 'Ligar a internet' : 'Desligar a internet'; window.dispatchEvent(new Event(c ? 'offline' : 'online')); };
  s.onchange = function () { fecharTudo(); guardado = { empresa: 'MODELO' }; if (contas[s.value]) guardado.token = contas[s.value]; window.LACRIUM_INICIAR(); if (!s.value) avisar('Usuário ana, bruno ou clara. Senha demo#2026'); };
}
window.LACRIUM_DEMO = async function () {
  await semear(); faixa();
  guardado = { empresa: 'MODELO', token: contas.ana };
  await window.LACRIUM_INICIAR();
};
})();
