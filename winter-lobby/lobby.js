(()=>{var fp=Object.defineProperty;var fr=(n,t)=>()=>(n&&(t=n(n=0)),t);var dp=(n,t)=>{for(var e in t)fp(n,e,{get:t[e],enumerable:!0})};var Cn,Av,qn,Ri,hl,ul,Cv,gr=fr(()=>{Cn={red:"#c8102e",ink:"#2b2522",leaf:"#3f8f4f",milk:"#3b77b8",carrot:"#e8772e",plum:"#7a4a93",lemon:"#f1c232",oat:"#e9dfcc"},Av=Object.keys(Cn),qn="#2b2522",Ri="#f6f2ee",hl="#e1dcd8",ul="#f1c232",Cv=`<path d="M-72 20V-45Q-72 -52 -65 -52H7Q14 -52 14 -45V20Z" fill="${Ri}" stroke="${hl}" stroke-width="1.2"/>`});function nr(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Je[n&255]+Je[n>>8&255]+Je[n>>16&255]+Je[n>>24&255]+"-"+Je[t&255]+Je[t>>8&255]+"-"+Je[t>>16&15|64]+Je[t>>24&255]+"-"+Je[e&63|128]+Je[e>>8&255]+"-"+Je[e>>16&255]+Je[e>>24&255]+Je[i&255]+Je[i>>8&255]+Je[i>>16&255]+Je[i>>24&255]).toLowerCase()}function Ye(n,t,e){return Math.max(t,Math.min(e,n))}function wm(n,t){return(n%t+t)%t}function _l(n,t,e){return(1-e)*n+e*t}function vr(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function dn(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}function _d(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Zo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Tm(){let n=Zo("canvas");return n.style.display="block",n}function Ar(n){n in rf||(rf[n]=!0,console.warn(n))}function Em(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function Am(n){let t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Cm(n){let t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}function _i(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Xs(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}function yl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Nc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}function Ml(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Qi.fromArray(n,r);let a=s.x*Math.abs(Qi.x)+s.y*Math.abs(Qi.y)+s.z*Math.abs(Qi.z),l=t.dot(Qi),c=e.dot(Qi),h=i.dot(Qi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}function Ul(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}function zm(n,t,e,i,s,r,o,a){let l;if(t.side===pn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===zi,a),l===null)return null;Po.copy(a),Po.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Po);return c<e.near||c>e.far?null:{distance:c,point:Po.clone(),object:n}}function Lo(n,t,e,i,s,r,o,a,l,c){n.getVertexPosition(a,Ao),n.getVertexPosition(l,Co),n.getVertexPosition(c,Ro);let h=zm(n,t,e,i,Ao,Co,Ro,Sf);if(h){let u=new H;rs.getBarycoord(Sf,Ao,Co,Ro,u),s&&(h.uv=rs.getInterpolatedAttribute(s,a,l,c,u,new Ct)),r&&(h.uv1=rs.getInterpolatedAttribute(r,a,l,c,u,new Ct)),o&&(h.normal=rs.getInterpolatedAttribute(o,a,l,c,u,new H),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new H,materialIndex:0};rs.getNormal(Ao,Co,Ro,f.normal),h.face=f,h.barycoord=u}return h}function Qs(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function sn(n){let t={};for(let e=0;e<n.length;e++){let i=Qs(n[e]);for(let s in i)t[s]=i[s]}return t}function Vm(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function yd(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:we.workingColorSpace}function vd(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Ym(n){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,u=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=n.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=n.SHORT;else if(c instanceof Uint32Array)d=n.UNSIGNED_INT;else if(c instanceof Int32Array)d=n.INT;else if(c instanceof Int8Array)d=n.BYTE;else if(c instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,l,c){let h=l.array,u=l.updateRanges;if(n.bindBuffer(c,a),u.length===0)n.bufferSubData(c,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){let g=u[f],_=u[d];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++f,u[f]=_)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){let _=u[d];n.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}function C_(n,t,e,i,s,r,o){let a=new _e(0),l=r===!0?0:1,c,h,u=null,f=0,d=null;function g(E){let v=E.isScene===!0?E.background:null;return v&&v.isTexture&&(v=(E.backgroundBlurriness>0?e:t).get(v)),v}function _(E){let v=!1,x=g(E);x===null?p(a,l):x&&x.isColor&&(p(x,1),v=!0);let N=n.xr.getEnvironmentBlendMode();N==="additive"?i.buffers.color.setClear(0,0,0,1,o):N==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(E,v){let x=g(v);x&&(x.isCubeTexture||x.mapping===wa)?(h===void 0&&(h=new Qe(new Vn(1,1,1),new Qn({name:"BackgroundCubeMaterial",uniforms:Qs(Yn.backgroundCube.uniforms),vertexShader:Yn.backgroundCube.vertexShader,fragmentShader:Yn.backgroundCube.fragmentShader,side:pn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(N,C,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),es.copy(v.backgroundRotation),es.x*=-1,es.y*=-1,es.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(es.y*=-1,es.z*=-1),h.material.uniforms.envMap.value=x,h.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(A_.makeRotationFromEuler(es)),h.material.toneMapped=we.getTransfer(x.colorSpace)!==Ce,(u!==x||f!==x.version||d!==n.toneMapping)&&(h.material.needsUpdate=!0,u=x,f=x.version,d=n.toneMapping),h.layers.enableAll(),E.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new Qe(new ia(2,2),new Qn({name:"BackgroundMaterial",uniforms:Qs(Yn.background.uniforms),vertexShader:Yn.background.vertexShader,fragmentShader:Yn.background.fragmentShader,side:zi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=we.getTransfer(x.colorSpace)!==Ce,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||f!==x.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,u=x,f=x.version,d=n.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null))}function p(E,v){E.getRGB(Uo,yd(n)),i.buffers.color.setClear(Uo.r,Uo.g,Uo.b,v,o)}return{getClearColor:function(){return a},setClearColor:function(E,v=1){a.set(E),l=v,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(E){l=E,p(a,l)},render:_,addToRenderList:m}}function R_(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,o=!1;function a(S,U,J,Y,K){let $=!1,V=u(Y,J,U);r!==V&&(r=V,c(r.object)),$=d(S,Y,J,K),$&&g(S,Y,J,K),K!==null&&t.update(K,n.ELEMENT_ARRAY_BUFFER),($||o)&&(o=!1,x(S,U,J,Y),K!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(K).buffer))}function l(){return n.createVertexArray()}function c(S){return n.bindVertexArray(S)}function h(S){return n.deleteVertexArray(S)}function u(S,U,J){let Y=J.wireframe===!0,K=i[S.id];K===void 0&&(K={},i[S.id]=K);let $=K[U.id];$===void 0&&($={},K[U.id]=$);let V=$[Y];return V===void 0&&(V=f(l()),$[Y]=V),V}function f(S){let U=[],J=[],Y=[];for(let K=0;K<e;K++)U[K]=0,J[K]=0,Y[K]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:J,attributeDivisors:Y,object:S,attributes:{},index:null}}function d(S,U,J,Y){let K=r.attributes,$=U.attributes,V=0,L=J.getAttributes();for(let F in L)if(L[F].location>=0){let ot=K[F],ut=$[F];if(ut===void 0&&(F==="instanceMatrix"&&S.instanceMatrix&&(ut=S.instanceMatrix),F==="instanceColor"&&S.instanceColor&&(ut=S.instanceColor)),ot===void 0||ot.attribute!==ut||ut&&ot.data!==ut.data)return!0;V++}return r.attributesNum!==V||r.index!==Y}function g(S,U,J,Y){let K={},$=U.attributes,V=0,L=J.getAttributes();for(let F in L)if(L[F].location>=0){let ot=$[F];ot===void 0&&(F==="instanceMatrix"&&S.instanceMatrix&&(ot=S.instanceMatrix),F==="instanceColor"&&S.instanceColor&&(ot=S.instanceColor));let ut={};ut.attribute=ot,ot&&ot.data&&(ut.data=ot.data),K[F]=ut,V++}r.attributes=K,r.attributesNum=V,r.index=Y}function _(){let S=r.newAttributes;for(let U=0,J=S.length;U<J;U++)S[U]=0}function m(S){p(S,0)}function p(S,U){let J=r.newAttributes,Y=r.enabledAttributes,K=r.attributeDivisors;J[S]=1,Y[S]===0&&(n.enableVertexAttribArray(S),Y[S]=1),K[S]!==U&&(n.vertexAttribDivisor(S,U),K[S]=U)}function E(){let S=r.newAttributes,U=r.enabledAttributes;for(let J=0,Y=U.length;J<Y;J++)U[J]!==S[J]&&(n.disableVertexAttribArray(J),U[J]=0)}function v(S,U,J,Y,K,$,V){V===!0?n.vertexAttribIPointer(S,U,J,K,$):n.vertexAttribPointer(S,U,J,Y,K,$)}function x(S,U,J,Y){_();let K=Y.attributes,$=J.getAttributes(),V=U.defaultAttributeValues;for(let L in $){let F=$[L];if(F.location>=0){let Q=K[L];if(Q===void 0&&(L==="instanceMatrix"&&S.instanceMatrix&&(Q=S.instanceMatrix),L==="instanceColor"&&S.instanceColor&&(Q=S.instanceColor)),Q!==void 0){let ot=Q.normalized,ut=Q.itemSize,bt=t.get(Q);if(bt===void 0)continue;let $t=bt.buffer,et=bt.type,mt=bt.bytesPerElement,Ft=et===n.INT||et===n.UNSIGNED_INT||Q.gpuType===xh;if(Q.isInterleavedBufferAttribute){let yt=Q.data,zt=yt.stride,ne=Q.offset;if(yt.isInstancedInterleavedBuffer){for(let ee=0;ee<F.locationSize;ee++)p(F.location+ee,yt.meshPerAttribute);S.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=yt.meshPerAttribute*yt.count)}else for(let ee=0;ee<F.locationSize;ee++)m(F.location+ee);n.bindBuffer(n.ARRAY_BUFFER,$t);for(let ee=0;ee<F.locationSize;ee++)v(F.location+ee,ut/F.locationSize,et,ot,zt*mt,(ne+ut/F.locationSize*ee)*mt,Ft)}else{if(Q.isInstancedBufferAttribute){for(let yt=0;yt<F.locationSize;yt++)p(F.location+yt,Q.meshPerAttribute);S.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let yt=0;yt<F.locationSize;yt++)m(F.location+yt);n.bindBuffer(n.ARRAY_BUFFER,$t);for(let yt=0;yt<F.locationSize;yt++)v(F.location+yt,ut/F.locationSize,et,ot,ut*mt,ut/F.locationSize*yt*mt,Ft)}}else if(V!==void 0){let ot=V[L];if(ot!==void 0)switch(ot.length){case 2:n.vertexAttrib2fv(F.location,ot);break;case 3:n.vertexAttrib3fv(F.location,ot);break;case 4:n.vertexAttrib4fv(F.location,ot);break;default:n.vertexAttrib1fv(F.location,ot)}}}}E()}function N(){P();for(let S in i){let U=i[S];for(let J in U){let Y=U[J];for(let K in Y)h(Y[K].object),delete Y[K];delete U[J]}delete i[S]}}function C(S){if(i[S.id]===void 0)return;let U=i[S.id];for(let J in U){let Y=U[J];for(let K in Y)h(Y[K].object),delete Y[K];delete U[J]}delete i[S.id]}function R(S){for(let U in i){let J=i[U];if(J[S.id]===void 0)continue;let Y=J[S.id];for(let K in Y)h(Y[K].object),delete Y[K];delete J[S.id]}}function P(){T(),o=!0,r!==s&&(r=s,c(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:T,dispose:N,releaseStatesOfGeometry:C,releaseStatesOfProgram:R,initAttributes:_,enableAttribute:m,disableUnusedAttributes:E}}function I_(n,t,e){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),e.update(h,i,1)}function o(c,h,u){u!==0&&(n.drawArraysInstanced(i,c,h,u),e.update(h,i,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];e.update(d,i,1)}function l(c,h,u,f){if(u===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)o(c[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(i,c,0,h,0,f,0,u);let g=0;for(let _=0;_<u;_++)g+=h[_]*f[_];e.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function P_(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let R=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(R){return!(R!==zn&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){let P=R===Wr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==xi&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==Zn&&!P)}function l(R){if(R==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),E=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),v=n.getParameter(n.MAX_VARYING_VECTORS),x=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),N=g>0,C=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:E,maxVaryings:v,maxFragmentUniforms:x,vertexTextures:N,maxSamples:C}}function L_(n){let t=this,e=null,i=0,s=!1,r=!1,o=new mi,a=new fe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||i!==0||s;return s=f,i=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,p=n.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let E=r?0:i,v=E*4,x=p.clippingState||null;l.value=x,x=h(g,f,v,d);for(let N=0;N!==v;++N)x[N]=e[N];p.clippingState=x,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=E}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,f,d,g){let _=u!==null?u.length:0,m=null;if(_!==0){if(m=l.value,g!==!0||m===null){let p=d+_*4,E=f.matrixWorldInverse;a.getNormalMatrix(E),(m===null||m.length<p)&&(m=new Float32Array(p));for(let v=0,x=d;v!==_;++v,x+=4)o.copy(u[v]).applyMatrix4(E,a),o.normal.toArray(m,x),m[x+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function D_(n){let t=new WeakMap;function e(o,a){return a===ic?o.mapping=$s:a===sc&&(o.mapping=Zs),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===ic||a===sc)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new zc(l.height);return c.fromEquirectangularTexture(n,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}function U_(n){let t=[],e=[],i=[],s=n,r=n-Vs+1+Tf.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>n-Vs?l=Tf[o-n+Vs-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,_=3,m=2,p=1,E=new Float32Array(_*g*d),v=new Float32Array(m*g*d),x=new Float32Array(p*g*d);for(let C=0;C<d;C++){let R=C%3*2/3-1,P=C>2?0:-1,T=[R,P,0,R+2/3,P,0,R+2/3,P+1,0,R,P,0,R+2/3,P+1,0,R,P+1,0];E.set(T,_*g*C),v.set(f,m*g*C);let S=[C,C,C,C,C,C];x.set(S,p*g*C)}let N=new on;N.setAttribute("position",new bn(E,_)),N.setAttribute("uv",new bn(v,m)),N.setAttribute("faceIndex",new bn(x,p)),t.push(N),s>Vs&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Cf(n,t,e){let i=new yi(n,t,e);return i.texture.mapping=wa,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function No(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function N_(n,t,e){let i=new Float32Array(os),s=new H(0,1,0);return new Qn({name:"SphericalGaussianBlur",defines:{n:os,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Th(),fragmentShader:`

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
		`,blending:Bi,depthTest:!1,depthWrite:!1})}function Rf(){return new Qn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Th(),fragmentShader:`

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
		`,blending:Bi,depthTest:!1,depthWrite:!1})}function If(){return new Qn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Th(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Bi,depthTest:!1,depthWrite:!1})}function Th(){return`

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
	`}function F_(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===ic||l===sc,h=l===$s||l===Zs;if(c||h){let u=t.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new sa(n)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return c&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new sa(n)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function O_(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Ar("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function B_(n,t,e,i){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let g in f.attributes)t.remove(f.attributes[g]);for(let g in f.morphAttributes){let _=f.morphAttributes[g];for(let m=0,p=_.length;m<p;m++)t.remove(_[m])}f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(t.remove(d),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function l(u){let f=u.attributes;for(let g in f)t.update(f[g],n.ARRAY_BUFFER);let d=u.morphAttributes;for(let g in d){let _=d[g];for(let m=0,p=_.length;m<p;m++)t.update(_[m],n.ARRAY_BUFFER)}}function c(u){let f=[],d=u.index,g=u.attributes.position,_=0;if(d!==null){let E=d.array;_=d.version;for(let v=0,x=E.length;v<x;v+=3){let N=E[v+0],C=E[v+1],R=E[v+2];f.push(N,C,C,R,R,N)}}else if(g!==void 0){let E=g.array;_=g.version;for(let v=0,x=E.length/3-1;v<x;v+=3){let N=v+0,C=v+1,R=v+2;f.push(N,C,C,R,R,N)}}else return;let m=new(_d(f)?ta:jo)(f,1);m.version=_;let p=r.get(u);p&&t.remove(p),r.set(u,m)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function k_(n,t,e){let i;function s(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,d){n.drawElements(i,d,r,f*o),e.update(d,i,1)}function c(f,d,g){g!==0&&(n.drawElementsInstanced(i,d,r,f*o,g),e.update(d,i,g))}function h(f,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];e.update(m,i,1)}function u(f,d,g,_){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)c(f[p]/o,d[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(i,d,0,r,f,0,_,0,g);let p=0;for(let E=0;E<g;E++)p+=d[E]*_[E];e.update(p,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function z_(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function V_(n,t,e){let i=new WeakMap,s=new Be;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=i.get(a);if(f===void 0||f.count!==u){let T=function(){R.dispose(),i.delete(a),a.removeEventListener("dispose",T)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],E=a.morphAttributes.color||[],v=0;d===!0&&(v=1),g===!0&&(v=2),_===!0&&(v=3);let x=a.attributes.position.count*v,N=1;x>t.maxTextureSize&&(N=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);let C=new Float32Array(x*N*4*u),R=new Ko(C,x,N,u);R.type=Zn,R.needsUpdate=!0;let P=v*4;for(let S=0;S<u;S++){let U=m[S],J=p[S],Y=E[S],K=x*N*4*S;for(let $=0;$<U.count;$++){let V=$*P;d===!0&&(s.fromBufferAttribute(U,$),C[K+V+0]=s.x,C[K+V+1]=s.y,C[K+V+2]=s.z,C[K+V+3]=0),g===!0&&(s.fromBufferAttribute(J,$),C[K+V+4]=s.x,C[K+V+5]=s.y,C[K+V+6]=s.z,C[K+V+7]=0),_===!0&&(s.fromBufferAttribute(Y,$),C[K+V+8]=s.x,C[K+V+9]=s.y,C[K+V+10]=s.z,C[K+V+11]=Y.itemSize===4?s.w:1)}}f={count:u,texture:R,size:new Ct(x,N)},i.set(a,f),a.addEventListener("dispose",T)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let d=0;for(let _=0;_<c.length;_++)d+=c[_];let g=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function H_(n,t,e,i){let s=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}function ir(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Lf[s];if(r===void 0&&(r=new Float32Array(s),Lf[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function Ve(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function He(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Ea(n,t){let e=Df[t];e===void 0&&(e=new Int32Array(t),Df[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function G_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function W_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;n.uniform2fv(this.addr,t),He(e,t)}}function X_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ve(e,t))return;n.uniform3fv(this.addr,t),He(e,t)}}function q_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;n.uniform4fv(this.addr,t),He(e,t)}}function Y_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ve(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),He(e,t)}else{if(Ve(e,i))return;Ff.set(i),n.uniformMatrix2fv(this.addr,!1,Ff),He(e,i)}}function $_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ve(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),He(e,t)}else{if(Ve(e,i))return;Nf.set(i),n.uniformMatrix3fv(this.addr,!1,Nf),He(e,i)}}function Z_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ve(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),He(e,t)}else{if(Ve(e,i))return;Uf.set(i),n.uniformMatrix4fv(this.addr,!1,Uf),He(e,i)}}function J_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function K_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;n.uniform2iv(this.addr,t),He(e,t)}}function Q_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ve(e,t))return;n.uniform3iv(this.addr,t),He(e,t)}}function j_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;n.uniform4iv(this.addr,t),He(e,t)}}function tx(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function ex(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;n.uniform2uiv(this.addr,t),He(e,t)}}function nx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ve(e,t))return;n.uniform3uiv(this.addr,t),He(e,t)}}function ix(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;n.uniform4uiv(this.addr,t),He(e,t)}}function sx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Pf.compareFunction=md,r=Pf):r=Md,e.setTexture2D(t||r,s)}function rx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||bd,s)}function ox(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||wd,s)}function ax(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Sd,s)}function lx(n){switch(n){case 5126:return G_;case 35664:return W_;case 35665:return X_;case 35666:return q_;case 35674:return Y_;case 35675:return $_;case 35676:return Z_;case 5124:case 35670:return J_;case 35667:case 35671:return K_;case 35668:case 35672:return Q_;case 35669:case 35673:return j_;case 5125:return tx;case 36294:return ex;case 36295:return nx;case 36296:return ix;case 35678:case 36198:case 36298:case 36306:case 35682:return sx;case 35679:case 36299:case 36307:return rx;case 35680:case 36300:case 36308:case 36293:return ox;case 36289:case 36303:case 36311:case 36292:return ax}}function cx(n,t){n.uniform1fv(this.addr,t)}function hx(n,t){let e=ir(t,this.size,2);n.uniform2fv(this.addr,e)}function ux(n,t){let e=ir(t,this.size,3);n.uniform3fv(this.addr,e)}function fx(n,t){let e=ir(t,this.size,4);n.uniform4fv(this.addr,e)}function dx(n,t){let e=ir(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function px(n,t){let e=ir(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function mx(n,t){let e=ir(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function gx(n,t){n.uniform1iv(this.addr,t)}function _x(n,t){n.uniform2iv(this.addr,t)}function xx(n,t){n.uniform3iv(this.addr,t)}function yx(n,t){n.uniform4iv(this.addr,t)}function vx(n,t){n.uniform1uiv(this.addr,t)}function Mx(n,t){n.uniform2uiv(this.addr,t)}function Sx(n,t){n.uniform3uiv(this.addr,t)}function bx(n,t){n.uniform4uiv(this.addr,t)}function wx(n,t,e){let i=this.cache,s=t.length,r=Ea(e,s);Ve(i,r)||(n.uniform1iv(this.addr,r),He(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Md,r[o])}function Tx(n,t,e){let i=this.cache,s=t.length,r=Ea(e,s);Ve(i,r)||(n.uniform1iv(this.addr,r),He(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||bd,r[o])}function Ex(n,t,e){let i=this.cache,s=t.length,r=Ea(e,s);Ve(i,r)||(n.uniform1iv(this.addr,r),He(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||wd,r[o])}function Ax(n,t,e){let i=this.cache,s=t.length,r=Ea(e,s);Ve(i,r)||(n.uniform1iv(this.addr,r),He(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Sd,r[o])}function Cx(n){switch(n){case 5126:return cx;case 35664:return hx;case 35665:return ux;case 35666:return fx;case 35674:return dx;case 35675:return px;case 35676:return mx;case 5124:case 35670:return gx;case 35667:case 35671:return _x;case 35668:case 35672:return xx;case 35669:case 35673:return yx;case 5125:return vx;case 36294:return Mx;case 36295:return Sx;case 36296:return bx;case 35678:case 36198:case 36298:case 36306:case 35682:return wx;case 35679:case 36299:case 36307:return Tx;case 35680:case 36300:case 36308:case 36293:return Ex;case 36289:case 36303:case 36311:case 36292:return Ax}}function Of(n,t){n.seq.push(t),n.map[t.id]=t}function Rx(n,t,e){let i=n.name,s=i.length;for(Gl.lastIndex=0;;){let r=Gl.exec(i),o=Gl.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Of(e,c===void 0?new Vc(a,n,t):new Hc(a,n,t));break}else{let u=e.map[a];u===void 0&&(u=new Gc(a),Of(e,u)),e=u}}}function Bf(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}function Lx(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}function Dx(n){we._getMatrix(kf,we.workingColorSpace,n);let t=`mat3( ${kf.elements.map(e=>e.toFixed(4))} )`;switch(we.getTransfer(n)){case Ta:return[t,"LinearTransferOETF"];case Ce:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function zf(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Lx(n.getShaderSource(t),o)}else return s}function Ux(n,t){let e=Dx(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Nx(n,t){let e;switch(t){case om:e="Linear";break;case am:e="Reinhard";break;case lm:e="Cineon";break;case cm:e="ACESFilmic";break;case um:e="AgX";break;case fm:e="Neutral";break;case hm:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function Fx(){we.getLuminanceCoefficients(Fo);let n=Fo.x.toFixed(4),t=Fo.y.toFixed(4),e=Fo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ox(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Cr).join(`
`)}function Bx(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function kx(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function Cr(n){return n!==""}function Vf(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Hf(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}function Wc(n){return n.replace(zx,Hx)}function Hx(n,t){let e=de[t];if(e===void 0){let i=Vx.get(t);if(i!==void 0)e=de[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Wc(e)}function Gf(n){return n.replace(Gx,Wx)}function Wx(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Wf(n){let t=`precision ${n.precision} float;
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
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Xx(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===id?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===kp?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===pi&&(t="SHADOWMAP_TYPE_VSM"),t}function qx(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case $s:case Zs:t="ENVMAP_TYPE_CUBE";break;case wa:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Yx(n){let t="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Zs:t="ENVMAP_MODE_REFRACTION";break}return t}function $x(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case _h:t="ENVMAP_BLENDING_MULTIPLY";break;case sm:t="ENVMAP_BLENDING_MIX";break;case rm:t="ENVMAP_BLENDING_ADD";break}return t}function Zx(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function Jx(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=Xx(e),c=qx(e),h=Yx(e),u=$x(e),f=Zx(e),d=Ox(e),g=Bx(r),_=s.createProgram(),m,p,E=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Cr).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Cr).join(`
`),p.length>0&&(p+=`
`)):(m=[Wf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Cr).join(`
`),p=[Wf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ki?"#define TONE_MAPPING":"",e.toneMapping!==ki?de.tonemapping_pars_fragment:"",e.toneMapping!==ki?Nx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",de.colorspace_pars_fragment,Ux("linearToOutputTexel",e.outputColorSpace),Fx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Cr).join(`
`)),o=Wc(o),o=Vf(o,e),o=Hf(o,e),a=Wc(a),a=Vf(a,e),a=Hf(a,e),o=Gf(o),a=Gf(a),e.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===sf?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===sf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=E+m+o,x=E+p+a,N=Bf(s,s.VERTEX_SHADER,v),C=Bf(s,s.FRAGMENT_SHADER,x);s.attachShader(_,N),s.attachShader(_,C),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function R(U){if(n.debug.checkShaderErrors){let J=s.getProgramInfoLog(_).trim(),Y=s.getShaderInfoLog(N).trim(),K=s.getShaderInfoLog(C).trim(),$=!0,V=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if($=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,_,N,C);else{let L=zf(s,N,"vertex"),F=zf(s,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+U.name+`
Material Type: `+U.type+`

Program Info Log: `+J+`
`+L+`
`+F)}else J!==""?console.warn("THREE.WebGLProgram: Program Info Log:",J):(Y===""||K==="")&&(V=!1);V&&(U.diagnostics={runnable:$,programLog:J,vertexShader:{log:Y,prefix:m},fragmentShader:{log:K,prefix:p}})}s.deleteShader(N),s.deleteShader(C),P=new qs(s,_),T=kx(s,_)}let P;this.getUniforms=function(){return P===void 0&&R(this),P};let T;this.getAttributes=function(){return T===void 0&&R(this),T};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(_,Ix)),S},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Px++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=N,this.fragmentShader=C,this}function Qx(n,t,e,i,s,r,o){let a=new Qo,l=new Xc,c=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(T){return c.add(T),T===0?"uv":`uv${T}`}function m(T,S,U,J,Y){let K=J.fog,$=Y.geometry,V=T.isMeshStandardMaterial?J.environment:null,L=(T.isMeshStandardMaterial?e:t).get(T.envMap||V),F=L&&L.mapping===wa?L.image.height:null,Q=g[T.type];T.precision!==null&&(d=s.getMaxPrecision(T.precision),d!==T.precision&&console.warn("THREE.WebGLProgram.getParameters:",T.precision,"not supported, using",d,"instead."));let ot=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,ut=ot!==void 0?ot.length:0,bt=0;$.morphAttributes.position!==void 0&&(bt=1),$.morphAttributes.normal!==void 0&&(bt=2),$.morphAttributes.color!==void 0&&(bt=3);let $t,et,mt,Ft;if(Q){let Te=Yn[Q];$t=Te.vertexShader,et=Te.fragmentShader}else $t=T.vertexShader,et=T.fragmentShader,l.update(T),mt=l.getVertexShaderID(T),Ft=l.getFragmentShaderID(T);let yt=n.getRenderTarget(),zt=n.state.buffers.depth.getReversed(),ne=Y.isInstancedMesh===!0,ee=Y.isBatchedMesh===!0,ue=!!T.map,pt=!!T.matcap,St=!!L,D=!!T.aoMap,Zt=!!T.lightMap,xt=!!T.bumpMap,Vt=!!T.normalMap,lt=!!T.displacementMap,Ot=!!T.emissiveMap,ht=!!T.metalnessMap,A=!!T.roughnessMap,M=T.anisotropy>0,q=T.clearcoat>0,rt=T.dispersion>0,ct=T.iridescence>0,at=T.sheen>0,Ht=T.transmission>0,Pt=M&&!!T.anisotropyMap,Bt=q&&!!T.clearcoatMap,he=q&&!!T.clearcoatNormalMap,vt=q&&!!T.clearcoatRoughnessMap,it=ct&&!!T.iridescenceMap,Tt=ct&&!!T.iridescenceThicknessMap,se=at&&!!T.sheenColorMap,Xt=at&&!!T.sheenRoughnessMap,me=!!T.specularMap,ae=!!T.specularColorMap,Se=!!T.specularIntensityMap,z=Ht&&!!T.transmissionMap,Et=Ht&&!!T.thicknessMap,st=!!T.gradientMap,ft=!!T.alphaMap,Rt=T.alphaTest>0,Ut=!!T.alphaHash,re=!!T.extensions,De=ki;T.toneMapped&&(yt===null||yt.isXRRenderTarget===!0)&&(De=n.toneMapping);let Ge={shaderID:Q,shaderType:T.type,shaderName:T.name,vertexShader:$t,fragmentShader:et,defines:T.defines,customVertexShaderID:mt,customFragmentShaderID:Ft,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:d,batching:ee,batchingColor:ee&&Y._colorsTexture!==null,instancing:ne,instancingColor:ne&&Y.instanceColor!==null,instancingMorph:ne&&Y.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:yt===null?n.outputColorSpace:yt.isXRRenderTarget===!0?yt.texture.colorSpace:er,alphaToCoverage:!!T.alphaToCoverage,map:ue,matcap:pt,envMap:St,envMapMode:St&&L.mapping,envMapCubeUVHeight:F,aoMap:D,lightMap:Zt,bumpMap:xt,normalMap:Vt,displacementMap:f&&lt,emissiveMap:Ot,normalMapObjectSpace:Vt&&T.normalMapType===gm,normalMapTangentSpace:Vt&&T.normalMapType===pd,metalnessMap:ht,roughnessMap:A,anisotropy:M,anisotropyMap:Pt,clearcoat:q,clearcoatMap:Bt,clearcoatNormalMap:he,clearcoatRoughnessMap:vt,dispersion:rt,iridescence:ct,iridescenceMap:it,iridescenceThicknessMap:Tt,sheen:at,sheenColorMap:se,sheenRoughnessMap:Xt,specularMap:me,specularColorMap:ae,specularIntensityMap:Se,transmission:Ht,transmissionMap:z,thicknessMap:Et,gradientMap:st,opaque:T.transparent===!1&&T.blending===Gs&&T.alphaToCoverage===!1,alphaMap:ft,alphaTest:Rt,alphaHash:Ut,combine:T.combine,mapUv:ue&&_(T.map.channel),aoMapUv:D&&_(T.aoMap.channel),lightMapUv:Zt&&_(T.lightMap.channel),bumpMapUv:xt&&_(T.bumpMap.channel),normalMapUv:Vt&&_(T.normalMap.channel),displacementMapUv:lt&&_(T.displacementMap.channel),emissiveMapUv:Ot&&_(T.emissiveMap.channel),metalnessMapUv:ht&&_(T.metalnessMap.channel),roughnessMapUv:A&&_(T.roughnessMap.channel),anisotropyMapUv:Pt&&_(T.anisotropyMap.channel),clearcoatMapUv:Bt&&_(T.clearcoatMap.channel),clearcoatNormalMapUv:he&&_(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:vt&&_(T.clearcoatRoughnessMap.channel),iridescenceMapUv:it&&_(T.iridescenceMap.channel),iridescenceThicknessMapUv:Tt&&_(T.iridescenceThicknessMap.channel),sheenColorMapUv:se&&_(T.sheenColorMap.channel),sheenRoughnessMapUv:Xt&&_(T.sheenRoughnessMap.channel),specularMapUv:me&&_(T.specularMap.channel),specularColorMapUv:ae&&_(T.specularColorMap.channel),specularIntensityMapUv:Se&&_(T.specularIntensityMap.channel),transmissionMapUv:z&&_(T.transmissionMap.channel),thicknessMapUv:Et&&_(T.thicknessMap.channel),alphaMapUv:ft&&_(T.alphaMap.channel),vertexTangents:!!$.attributes.tangent&&(Vt||M),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,pointsUvs:Y.isPoints===!0&&!!$.attributes.uv&&(ue||ft),fog:!!K,useFog:T.fog===!0,fogExp2:!!K&&K.isFogExp2,flatShading:T.flatShading===!0,sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:zt,skinning:Y.isSkinnedMesh===!0,morphTargets:$.morphAttributes.position!==void 0,morphNormals:$.morphAttributes.normal!==void 0,morphColors:$.morphAttributes.color!==void 0,morphTargetsCount:ut,morphTextureStride:bt,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:T.dithering,shadowMapEnabled:n.shadowMap.enabled&&U.length>0,shadowMapType:n.shadowMap.type,toneMapping:De,decodeVideoTexture:ue&&T.map.isVideoTexture===!0&&we.getTransfer(T.map.colorSpace)===Ce,decodeVideoTextureEmissive:Ot&&T.emissiveMap.isVideoTexture===!0&&we.getTransfer(T.emissiveMap.colorSpace)===Ce,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===kn,flipSided:T.side===pn,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:re&&T.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(re&&T.extensions.multiDraw===!0||ee)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return Ge.vertexUv1s=c.has(1),Ge.vertexUv2s=c.has(2),Ge.vertexUv3s=c.has(3),c.clear(),Ge}function p(T){let S=[];if(T.shaderID?S.push(T.shaderID):(S.push(T.customVertexShaderID),S.push(T.customFragmentShaderID)),T.defines!==void 0)for(let U in T.defines)S.push(U),S.push(T.defines[U]);return T.isRawShaderMaterial===!1&&(E(S,T),v(S,T),S.push(n.outputColorSpace)),S.push(T.customProgramCacheKey),S.join()}function E(T,S){T.push(S.precision),T.push(S.outputColorSpace),T.push(S.envMapMode),T.push(S.envMapCubeUVHeight),T.push(S.mapUv),T.push(S.alphaMapUv),T.push(S.lightMapUv),T.push(S.aoMapUv),T.push(S.bumpMapUv),T.push(S.normalMapUv),T.push(S.displacementMapUv),T.push(S.emissiveMapUv),T.push(S.metalnessMapUv),T.push(S.roughnessMapUv),T.push(S.anisotropyMapUv),T.push(S.clearcoatMapUv),T.push(S.clearcoatNormalMapUv),T.push(S.clearcoatRoughnessMapUv),T.push(S.iridescenceMapUv),T.push(S.iridescenceThicknessMapUv),T.push(S.sheenColorMapUv),T.push(S.sheenRoughnessMapUv),T.push(S.specularMapUv),T.push(S.specularColorMapUv),T.push(S.specularIntensityMapUv),T.push(S.transmissionMapUv),T.push(S.thicknessMapUv),T.push(S.combine),T.push(S.fogExp2),T.push(S.sizeAttenuation),T.push(S.morphTargetsCount),T.push(S.morphAttributeCount),T.push(S.numDirLights),T.push(S.numPointLights),T.push(S.numSpotLights),T.push(S.numSpotLightMaps),T.push(S.numHemiLights),T.push(S.numRectAreaLights),T.push(S.numDirLightShadows),T.push(S.numPointLightShadows),T.push(S.numSpotLightShadows),T.push(S.numSpotLightShadowsWithMaps),T.push(S.numLightProbes),T.push(S.shadowMapType),T.push(S.toneMapping),T.push(S.numClippingPlanes),T.push(S.numClipIntersection),T.push(S.depthPacking)}function v(T,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),T.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reverseDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),T.push(a.mask)}function x(T){let S=g[T.type],U;if(S){let J=Yn[S];U=Hm.clone(J.uniforms)}else U=T.uniforms;return U}function N(T,S){let U;for(let J=0,Y=h.length;J<Y;J++){let K=h[J];if(K.cacheKey===S){U=K,++U.usedTimes;break}}return U===void 0&&(U=new Jx(n,S,T,r),h.push(U)),U}function C(T){if(--T.usedTimes===0){let S=h.indexOf(T);h[S]=h[h.length-1],h.pop(),T.destroy()}}function R(T){l.remove(T)}function P(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:x,acquireProgram:N,releaseProgram:C,releaseShaderCache:R,programs:h,dispose:P}}function jx(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function ty(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function Xf(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function qf(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(u,f,d,g,_,m){let p=n[t];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:_,group:m},n[t]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=_,p.group=m),t++,p}function a(u,f,d,g,_,m){let p=o(u,f,d,g,_,m);d.transmission>0?i.push(p):d.transparent===!0?s.push(p):e.push(p)}function l(u,f,d,g,_,m){let p=o(u,f,d,g,_,m);d.transmission>0?i.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function c(u,f){e.length>1&&e.sort(u||ty),i.length>1&&i.sort(f||Xf),s.length>1&&s.sort(f||Xf)}function h(){for(let u=t,f=n.length;u<f;u++){let d=n[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function ey(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new qf,n.set(i,[o])):s>=r.length?(o=new qf,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function ny(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new H,color:new _e};break;case"SpotLight":e={position:new H,direction:new H,color:new _e,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new H,color:new _e,distance:0,decay:0};break;case"HemisphereLight":e={direction:new H,skyColor:new _e,groundColor:new _e};break;case"RectAreaLight":e={color:new _e,position:new H,halfWidth:new H,halfHeight:new H};break}return n[t.id]=e,e}}}function iy(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}function ry(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function oy(n){let t=new ny,e=iy(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new H);let s=new H,r=new Le,o=new Le;function a(c){let h=0,u=0,f=0;for(let T=0;T<9;T++)i.probe[T].set(0,0,0);let d=0,g=0,_=0,m=0,p=0,E=0,v=0,x=0,N=0,C=0,R=0;c.sort(ry);for(let T=0,S=c.length;T<S;T++){let U=c[T],J=U.color,Y=U.intensity,K=U.distance,$=U.shadow&&U.shadow.map?U.shadow.map.texture:null;if(U.isAmbientLight)h+=J.r*Y,u+=J.g*Y,f+=J.b*Y;else if(U.isLightProbe){for(let V=0;V<9;V++)i.probe[V].addScaledVector(U.sh.coefficients[V],Y);R++}else if(U.isDirectionalLight){let V=t.get(U);if(V.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let L=U.shadow,F=e.get(U);F.shadowIntensity=L.intensity,F.shadowBias=L.bias,F.shadowNormalBias=L.normalBias,F.shadowRadius=L.radius,F.shadowMapSize=L.mapSize,i.directionalShadow[d]=F,i.directionalShadowMap[d]=$,i.directionalShadowMatrix[d]=U.shadow.matrix,E++}i.directional[d]=V,d++}else if(U.isSpotLight){let V=t.get(U);V.position.setFromMatrixPosition(U.matrixWorld),V.color.copy(J).multiplyScalar(Y),V.distance=K,V.coneCos=Math.cos(U.angle),V.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),V.decay=U.decay,i.spot[_]=V;let L=U.shadow;if(U.map&&(i.spotLightMap[N]=U.map,N++,L.updateMatrices(U),U.castShadow&&C++),i.spotLightMatrix[_]=L.matrix,U.castShadow){let F=e.get(U);F.shadowIntensity=L.intensity,F.shadowBias=L.bias,F.shadowNormalBias=L.normalBias,F.shadowRadius=L.radius,F.shadowMapSize=L.mapSize,i.spotShadow[_]=F,i.spotShadowMap[_]=$,x++}_++}else if(U.isRectAreaLight){let V=t.get(U);V.color.copy(J).multiplyScalar(Y),V.halfWidth.set(U.width*.5,0,0),V.halfHeight.set(0,U.height*.5,0),i.rectArea[m]=V,m++}else if(U.isPointLight){let V=t.get(U);if(V.color.copy(U.color).multiplyScalar(U.intensity),V.distance=U.distance,V.decay=U.decay,U.castShadow){let L=U.shadow,F=e.get(U);F.shadowIntensity=L.intensity,F.shadowBias=L.bias,F.shadowNormalBias=L.normalBias,F.shadowRadius=L.radius,F.shadowMapSize=L.mapSize,F.shadowCameraNear=L.camera.near,F.shadowCameraFar=L.camera.far,i.pointShadow[g]=F,i.pointShadowMap[g]=$,i.pointShadowMatrix[g]=U.shadow.matrix,v++}i.point[g]=V,g++}else if(U.isHemisphereLight){let V=t.get(U);V.skyColor.copy(U.color).multiplyScalar(Y),V.groundColor.copy(U.groundColor).multiplyScalar(Y),i.hemi[p]=V,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Lt.LTC_FLOAT_1,i.rectAreaLTC2=Lt.LTC_FLOAT_2):(i.rectAreaLTC1=Lt.LTC_HALF_1,i.rectAreaLTC2=Lt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;let P=i.hash;(P.directionalLength!==d||P.pointLength!==g||P.spotLength!==_||P.rectAreaLength!==m||P.hemiLength!==p||P.numDirectionalShadows!==E||P.numPointShadows!==v||P.numSpotShadows!==x||P.numSpotMaps!==N||P.numLightProbes!==R)&&(i.directional.length=d,i.spot.length=_,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.pointShadow.length=v,i.pointShadowMap.length=v,i.spotShadow.length=x,i.spotShadowMap.length=x,i.directionalShadowMatrix.length=E,i.pointShadowMatrix.length=v,i.spotLightMatrix.length=x+N-C,i.spotLightMap.length=N,i.numSpotLightShadowsWithMaps=C,i.numLightProbes=R,P.directionalLength=d,P.pointLength=g,P.spotLength=_,P.rectAreaLength=m,P.hemiLength=p,P.numDirectionalShadows=E,P.numPointShadows=v,P.numSpotShadows=x,P.numSpotMaps=N,P.numLightProbes=R,i.version=sy++)}function l(c,h){let u=0,f=0,d=0,g=0,_=0,m=h.matrixWorldInverse;for(let p=0,E=c.length;p<E;p++){let v=c[p];if(v.isDirectionalLight){let x=i.directional[u];x.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),u++}else if(v.isSpotLight){let x=i.spot[d];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),d++}else if(v.isRectAreaLight){let x=i.rectArea[g];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(m),o.identity(),r.copy(v.matrixWorld),r.premultiply(m),o.extractRotation(r),x.halfWidth.set(v.width*.5,0,0),x.halfHeight.set(0,v.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),g++}else if(v.isPointLight){let x=i.point[f];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(m),f++}else if(v.isHemisphereLight){let x=i.hemi[_];x.direction.setFromMatrixPosition(v.matrixWorld),x.direction.transformDirection(m),_++}}}return{setup:a,setupView:l,state:i}}function Yf(n){let t=new oy(n),e=[],i=[];function s(h){c.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function o(h){i.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function ay(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Yf(n),t.set(s,[a])):r>=o.length?(a=new Yf(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}function hy(n,t,e){let i=new Ur,s=new Ct,r=new Ct,o=new Be,a=new Yc({depthPacking:mm}),l=new $c,c={},h=e.maxTextureSize,u={[zi]:pn,[pn]:zi,[kn]:kn},f=new Qn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ct},radius:{value:4}},vertexShader:ly,fragmentShader:cy}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new on;g.setAttribute("position",new bn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Qe(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=id;let p=this.type;this.render=function(C,R,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||C.length===0)return;let T=n.getRenderTarget(),S=n.getActiveCubeFace(),U=n.getActiveMipmapLevel(),J=n.state;J.setBlending(Bi),J.buffers.color.setClear(1,1,1,1),J.buffers.depth.setTest(!0),J.setScissorTest(!1);let Y=p!==pi&&this.type===pi,K=p===pi&&this.type!==pi;for(let $=0,V=C.length;$<V;$++){let L=C[$],F=L.shadow;if(F===void 0){console.warn("THREE.WebGLShadowMap:",L,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);let Q=F.getFrameExtents();if(s.multiply(Q),r.copy(F.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Q.x),s.x=r.x*Q.x,F.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Q.y),s.y=r.y*Q.y,F.mapSize.y=r.y)),F.map===null||Y===!0||K===!0){let ut=this.type!==pi?{minFilter:Sn,magFilter:Sn}:{};F.map!==null&&F.map.dispose(),F.map=new yi(s.x,s.y,ut),F.map.texture.name=L.name+".shadowMap",F.camera.updateProjectionMatrix()}n.setRenderTarget(F.map),n.clear();let ot=F.getViewportCount();for(let ut=0;ut<ot;ut++){let bt=F.getViewport(ut);o.set(r.x*bt.x,r.y*bt.y,r.x*bt.z,r.y*bt.w),J.viewport(o),F.updateMatrices(L,ut),i=F.getFrustum(),x(R,P,F.camera,L,this.type)}F.isPointLightShadow!==!0&&this.type===pi&&E(F,P),F.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(T,S,U)};function E(C,R){let P=t.update(_);f.defines.VSM_SAMPLES!==C.blurSamples&&(f.defines.VSM_SAMPLES=C.blurSamples,d.defines.VSM_SAMPLES=C.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new yi(s.x,s.y)),f.uniforms.shadow_pass.value=C.map.texture,f.uniforms.resolution.value=C.mapSize,f.uniforms.radius.value=C.radius,n.setRenderTarget(C.mapPass),n.clear(),n.renderBufferDirect(R,null,P,f,_,null),d.uniforms.shadow_pass.value=C.mapPass.texture,d.uniforms.resolution.value=C.mapSize,d.uniforms.radius.value=C.radius,n.setRenderTarget(C.map),n.clear(),n.renderBufferDirect(R,null,P,d,_,null)}function v(C,R,P,T){let S=null,U=P.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(U!==void 0)S=U;else if(S=P.isPointLight===!0?l:a,n.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){let J=S.uuid,Y=R.uuid,K=c[J];K===void 0&&(K={},c[J]=K);let $=K[Y];$===void 0&&($=S.clone(),K[Y]=$,R.addEventListener("dispose",N)),S=$}if(S.visible=R.visible,S.wireframe=R.wireframe,T===pi?S.side=R.shadowSide!==null?R.shadowSide:R.side:S.side=R.shadowSide!==null?R.shadowSide:u[R.side],S.alphaMap=R.alphaMap,S.alphaTest=R.alphaTest,S.map=R.map,S.clipShadows=R.clipShadows,S.clippingPlanes=R.clippingPlanes,S.clipIntersection=R.clipIntersection,S.displacementMap=R.displacementMap,S.displacementScale=R.displacementScale,S.displacementBias=R.displacementBias,S.wireframeLinewidth=R.wireframeLinewidth,S.linewidth=R.linewidth,P.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let J=n.properties.get(S);J.light=P}return S}function x(C,R,P,T,S){if(C.visible===!1)return;if(C.layers.test(R.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&S===pi)&&(!C.frustumCulled||i.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,C.matrixWorld);let Y=t.update(C),K=C.material;if(Array.isArray(K)){let $=Y.groups;for(let V=0,L=$.length;V<L;V++){let F=$[V],Q=K[F.materialIndex];if(Q&&Q.visible){let ot=v(C,Q,T,S);C.onBeforeShadow(n,C,R,P,Y,ot,F),n.renderBufferDirect(P,null,Y,ot,C,F),C.onAfterShadow(n,C,R,P,Y,ot,F)}}}else if(K.visible){let $=v(C,K,T,S);C.onBeforeShadow(n,C,R,P,Y,$,null),n.renderBufferDirect(P,null,Y,$,C,null),C.onAfterShadow(n,C,R,P,Y,$,null)}}let J=C.children;for(let Y=0,K=J.length;Y<K;Y++)x(J[Y],R,P,T,S)}function N(C){C.target.removeEventListener("dispose",N);for(let P in c){let T=c[P],S=C.target.uuid;S in T&&(T[S].dispose(),delete T[S])}}}function fy(n,t){function e(){let z=!1,Et=new Be,st=null,ft=new Be(0,0,0,0);return{setMask:function(Rt){st!==Rt&&!z&&(n.colorMask(Rt,Rt,Rt,Rt),st=Rt)},setLocked:function(Rt){z=Rt},setClear:function(Rt,Ut,re,De,Ge){Ge===!0&&(Rt*=De,Ut*=De,re*=De),Et.set(Rt,Ut,re,De),ft.equals(Et)===!1&&(n.clearColor(Rt,Ut,re,De),ft.copy(Et))},reset:function(){z=!1,st=null,ft.set(-1,0,0,0)}}}function i(){let z=!1,Et=!1,st=null,ft=null,Rt=null;return{setReversed:function(Ut){if(Et!==Ut){let re=t.get("EXT_clip_control");Et?re.clipControlEXT(re.LOWER_LEFT_EXT,re.ZERO_TO_ONE_EXT):re.clipControlEXT(re.LOWER_LEFT_EXT,re.NEGATIVE_ONE_TO_ONE_EXT);let De=Rt;Rt=null,this.setClear(De)}Et=Ut},getReversed:function(){return Et},setTest:function(Ut){Ut?yt(n.DEPTH_TEST):zt(n.DEPTH_TEST)},setMask:function(Ut){st!==Ut&&!z&&(n.depthMask(Ut),st=Ut)},setFunc:function(Ut){if(Et&&(Ut=uy[Ut]),ft!==Ut){switch(Ut){case Jl:n.depthFunc(n.NEVER);break;case Kl:n.depthFunc(n.ALWAYS);break;case Ql:n.depthFunc(n.LESS);break;case Ys:n.depthFunc(n.LEQUAL);break;case jl:n.depthFunc(n.EQUAL);break;case tc:n.depthFunc(n.GEQUAL);break;case ec:n.depthFunc(n.GREATER);break;case nc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ft=Ut}},setLocked:function(Ut){z=Ut},setClear:function(Ut){Rt!==Ut&&(Et&&(Ut=1-Ut),n.clearDepth(Ut),Rt=Ut)},reset:function(){z=!1,st=null,ft=null,Rt=null,Et=!1}}}function s(){let z=!1,Et=null,st=null,ft=null,Rt=null,Ut=null,re=null,De=null,Ge=null;return{setTest:function(Te){z||(Te?yt(n.STENCIL_TEST):zt(n.STENCIL_TEST))},setMask:function(Te){Et!==Te&&!z&&(n.stencilMask(Te),Et=Te)},setFunc:function(Te,je,mn){(st!==Te||ft!==je||Rt!==mn)&&(n.stencilFunc(Te,je,mn),st=Te,ft=je,Rt=mn)},setOp:function(Te,je,mn){(Ut!==Te||re!==je||De!==mn)&&(n.stencilOp(Te,je,mn),Ut=Te,re=je,De=mn)},setLocked:function(Te){z=Te},setClear:function(Te){Ge!==Te&&(n.clearStencil(Te),Ge=Te)},reset:function(){z=!1,Et=null,st=null,ft=null,Rt=null,Ut=null,re=null,De=null,Ge=null}}}let r=new e,o=new i,a=new s,l=new WeakMap,c=new WeakMap,h={},u={},f=new WeakMap,d=[],g=null,_=!1,m=null,p=null,E=null,v=null,x=null,N=null,C=null,R=new _e(0,0,0),P=0,T=!1,S=null,U=null,J=null,Y=null,K=null,$=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,L=0,F=n.getParameter(n.VERSION);F.indexOf("WebGL")!==-1?(L=parseFloat(/^WebGL (\d)/.exec(F)[1]),V=L>=1):F.indexOf("OpenGL ES")!==-1&&(L=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),V=L>=2);let Q=null,ot={},ut=n.getParameter(n.SCISSOR_BOX),bt=n.getParameter(n.VIEWPORT),$t=new Be().fromArray(ut),et=new Be().fromArray(bt);function mt(z,Et,st,ft){let Rt=new Uint8Array(4),Ut=n.createTexture();n.bindTexture(z,Ut),n.texParameteri(z,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(z,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let re=0;re<st;re++)z===n.TEXTURE_3D||z===n.TEXTURE_2D_ARRAY?n.texImage3D(Et,0,n.RGBA,1,1,ft,0,n.RGBA,n.UNSIGNED_BYTE,Rt):n.texImage2D(Et+re,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Rt);return Ut}let Ft={};Ft[n.TEXTURE_2D]=mt(n.TEXTURE_2D,n.TEXTURE_2D,1),Ft[n.TEXTURE_CUBE_MAP]=mt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ft[n.TEXTURE_2D_ARRAY]=mt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ft[n.TEXTURE_3D]=mt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),yt(n.DEPTH_TEST),o.setFunc(Ys),xt(!1),Vt($u),yt(n.CULL_FACE),D(Bi);function yt(z){h[z]!==!0&&(n.enable(z),h[z]=!0)}function zt(z){h[z]!==!1&&(n.disable(z),h[z]=!1)}function ne(z,Et){return u[z]!==Et?(n.bindFramebuffer(z,Et),u[z]=Et,z===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=Et),z===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=Et),!0):!1}function ee(z,Et){let st=d,ft=!1;if(z){st=f.get(Et),st===void 0&&(st=[],f.set(Et,st));let Rt=z.textures;if(st.length!==Rt.length||st[0]!==n.COLOR_ATTACHMENT0){for(let Ut=0,re=Rt.length;Ut<re;Ut++)st[Ut]=n.COLOR_ATTACHMENT0+Ut;st.length=Rt.length,ft=!0}}else st[0]!==n.BACK&&(st[0]=n.BACK,ft=!0);ft&&n.drawBuffers(st)}function ue(z){return g!==z?(n.useProgram(z),g=z,!0):!1}let pt={[ss]:n.FUNC_ADD,[Vp]:n.FUNC_SUBTRACT,[Hp]:n.FUNC_REVERSE_SUBTRACT};pt[Gp]=n.MIN,pt[Wp]=n.MAX;let St={[Xp]:n.ZERO,[qp]:n.ONE,[Yp]:n.SRC_COLOR,[$l]:n.SRC_ALPHA,[jp]:n.SRC_ALPHA_SATURATE,[Kp]:n.DST_COLOR,[Zp]:n.DST_ALPHA,[$p]:n.ONE_MINUS_SRC_COLOR,[Zl]:n.ONE_MINUS_SRC_ALPHA,[Qp]:n.ONE_MINUS_DST_COLOR,[Jp]:n.ONE_MINUS_DST_ALPHA,[tm]:n.CONSTANT_COLOR,[em]:n.ONE_MINUS_CONSTANT_COLOR,[nm]:n.CONSTANT_ALPHA,[im]:n.ONE_MINUS_CONSTANT_ALPHA};function D(z,Et,st,ft,Rt,Ut,re,De,Ge,Te){if(z===Bi){_===!0&&(zt(n.BLEND),_=!1);return}if(_===!1&&(yt(n.BLEND),_=!0),z!==zp){if(z!==m||Te!==T){if((p!==ss||x!==ss)&&(n.blendEquation(n.FUNC_ADD),p=ss,x=ss),Te)switch(z){case Gs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Zu:n.blendFunc(n.ONE,n.ONE);break;case Ju:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Ku:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case Gs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Zu:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Ju:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Ku:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}E=null,v=null,N=null,C=null,R.set(0,0,0),P=0,m=z,T=Te}return}Rt=Rt||Et,Ut=Ut||st,re=re||ft,(Et!==p||Rt!==x)&&(n.blendEquationSeparate(pt[Et],pt[Rt]),p=Et,x=Rt),(st!==E||ft!==v||Ut!==N||re!==C)&&(n.blendFuncSeparate(St[st],St[ft],St[Ut],St[re]),E=st,v=ft,N=Ut,C=re),(De.equals(R)===!1||Ge!==P)&&(n.blendColor(De.r,De.g,De.b,Ge),R.copy(De),P=Ge),m=z,T=!1}function Zt(z,Et){z.side===kn?zt(n.CULL_FACE):yt(n.CULL_FACE);let st=z.side===pn;Et&&(st=!st),xt(st),z.blending===Gs&&z.transparent===!1?D(Bi):D(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),o.setFunc(z.depthFunc),o.setTest(z.depthTest),o.setMask(z.depthWrite),r.setMask(z.colorWrite);let ft=z.stencilWrite;a.setTest(ft),ft&&(a.setMask(z.stencilWriteMask),a.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),a.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),Ot(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?yt(n.SAMPLE_ALPHA_TO_COVERAGE):zt(n.SAMPLE_ALPHA_TO_COVERAGE)}function xt(z){S!==z&&(z?n.frontFace(n.CW):n.frontFace(n.CCW),S=z)}function Vt(z){z!==Op?(yt(n.CULL_FACE),z!==U&&(z===$u?n.cullFace(n.BACK):z===Bp?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):zt(n.CULL_FACE),U=z}function lt(z){z!==J&&(V&&n.lineWidth(z),J=z)}function Ot(z,Et,st){z?(yt(n.POLYGON_OFFSET_FILL),(Y!==Et||K!==st)&&(n.polygonOffset(Et,st),Y=Et,K=st)):zt(n.POLYGON_OFFSET_FILL)}function ht(z){z?yt(n.SCISSOR_TEST):zt(n.SCISSOR_TEST)}function A(z){z===void 0&&(z=n.TEXTURE0+$-1),Q!==z&&(n.activeTexture(z),Q=z)}function M(z,Et,st){st===void 0&&(Q===null?st=n.TEXTURE0+$-1:st=Q);let ft=ot[st];ft===void 0&&(ft={type:void 0,texture:void 0},ot[st]=ft),(ft.type!==z||ft.texture!==Et)&&(Q!==st&&(n.activeTexture(st),Q=st),n.bindTexture(z,Et||Ft[z]),ft.type=z,ft.texture=Et)}function q(){let z=ot[Q];z!==void 0&&z.type!==void 0&&(n.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function rt(){try{n.compressedTexImage2D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ct(){try{n.compressedTexImage3D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function at(){try{n.texSubImage2D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ht(){try{n.texSubImage3D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Pt(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Bt(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function he(){try{n.texStorage2D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function vt(){try{n.texStorage3D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function it(){try{n.texImage2D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Tt(){try{n.texImage3D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function se(z){$t.equals(z)===!1&&(n.scissor(z.x,z.y,z.z,z.w),$t.copy(z))}function Xt(z){et.equals(z)===!1&&(n.viewport(z.x,z.y,z.z,z.w),et.copy(z))}function me(z,Et){let st=c.get(Et);st===void 0&&(st=new WeakMap,c.set(Et,st));let ft=st.get(z);ft===void 0&&(ft=n.getUniformBlockIndex(Et,z.name),st.set(z,ft))}function ae(z,Et){let ft=c.get(Et).get(z);l.get(Et)!==ft&&(n.uniformBlockBinding(Et,ft,z.__bindingPointIndex),l.set(Et,ft))}function Se(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},Q=null,ot={},u={},f=new WeakMap,d=[],g=null,_=!1,m=null,p=null,E=null,v=null,x=null,N=null,C=null,R=new _e(0,0,0),P=0,T=!1,S=null,U=null,J=null,Y=null,K=null,$t.set(0,0,n.canvas.width,n.canvas.height),et.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:yt,disable:zt,bindFramebuffer:ne,drawBuffers:ee,useProgram:ue,setBlending:D,setMaterial:Zt,setFlipSided:xt,setCullFace:Vt,setLineWidth:lt,setPolygonOffset:Ot,setScissorTest:ht,activeTexture:A,bindTexture:M,unbindTexture:q,compressedTexImage2D:rt,compressedTexImage3D:ct,texImage2D:it,texImage3D:Tt,updateUBOMapping:me,uniformBlockBinding:ae,texStorage2D:he,texStorage3D:vt,texSubImage2D:at,texSubImage3D:Ht,compressedTexSubImage2D:Pt,compressedTexSubImage3D:Bt,scissor:se,viewport:Xt,reset:Se}}function $f(n,t,e,i){let s=dy(i);switch(e){case ld:return n*t;case hd:return n*t;case ud:return n*t*2;case Mh:return n*t/s.components*s.byteLength;case Sh:return n*t/s.components*s.byteLength;case fd:return n*t*2/s.components*s.byteLength;case bh:return n*t*2/s.components*s.byteLength;case cd:return n*t*3/s.components*s.byteLength;case zn:return n*t*4/s.components*s.byteLength;case wh:return n*t*4/s.components*s.byteLength;case Ho:case Go:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Wo:case Xo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case lc:case hc:return Math.max(n,16)*Math.max(t,8)/4;case ac:case cc:return Math.max(n,8)*Math.max(t,8)/2;case uc:case fc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case dc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case pc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case mc:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case gc:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case _c:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case xc:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case yc:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case vc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Mc:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Sc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case bc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case wc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Tc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Ec:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Ac:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case qo:case Cc:case Rc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case dd:case Ic:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Pc:case Lc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function dy(n){switch(n){case xi:case rd:return{byteLength:1,components:1};case Dr:case od:case Wr:return{byteLength:2,components:1};case yh:case vh:return{byteLength:2,components:4};case cs:case xh:case Zn:return{byteLength:4,components:1};case ad:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function py(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ct,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,M){return d?new OffscreenCanvas(A,M):Zo("canvas")}function _(A,M,q){let rt=1,ct=ht(A);if((ct.width>q||ct.height>q)&&(rt=q/Math.max(ct.width,ct.height)),rt<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let at=Math.floor(rt*ct.width),Ht=Math.floor(rt*ct.height);u===void 0&&(u=g(at,Ht));let Pt=M?g(at,Ht):u;return Pt.width=at,Pt.height=Ht,Pt.getContext("2d").drawImage(A,0,0,at,Ht),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ct.width+"x"+ct.height+") to ("+at+"x"+Ht+")."),Pt}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ct.width+"x"+ct.height+")."),A;return A}function m(A){return A.generateMipmaps}function p(A){n.generateMipmap(A)}function E(A){return A.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?n.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function v(A,M,q,rt,ct=!1){if(A!==null){if(n[A]!==void 0)return n[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let at=M;if(M===n.RED&&(q===n.FLOAT&&(at=n.R32F),q===n.HALF_FLOAT&&(at=n.R16F),q===n.UNSIGNED_BYTE&&(at=n.R8)),M===n.RED_INTEGER&&(q===n.UNSIGNED_BYTE&&(at=n.R8UI),q===n.UNSIGNED_SHORT&&(at=n.R16UI),q===n.UNSIGNED_INT&&(at=n.R32UI),q===n.BYTE&&(at=n.R8I),q===n.SHORT&&(at=n.R16I),q===n.INT&&(at=n.R32I)),M===n.RG&&(q===n.FLOAT&&(at=n.RG32F),q===n.HALF_FLOAT&&(at=n.RG16F),q===n.UNSIGNED_BYTE&&(at=n.RG8)),M===n.RG_INTEGER&&(q===n.UNSIGNED_BYTE&&(at=n.RG8UI),q===n.UNSIGNED_SHORT&&(at=n.RG16UI),q===n.UNSIGNED_INT&&(at=n.RG32UI),q===n.BYTE&&(at=n.RG8I),q===n.SHORT&&(at=n.RG16I),q===n.INT&&(at=n.RG32I)),M===n.RGB_INTEGER&&(q===n.UNSIGNED_BYTE&&(at=n.RGB8UI),q===n.UNSIGNED_SHORT&&(at=n.RGB16UI),q===n.UNSIGNED_INT&&(at=n.RGB32UI),q===n.BYTE&&(at=n.RGB8I),q===n.SHORT&&(at=n.RGB16I),q===n.INT&&(at=n.RGB32I)),M===n.RGBA_INTEGER&&(q===n.UNSIGNED_BYTE&&(at=n.RGBA8UI),q===n.UNSIGNED_SHORT&&(at=n.RGBA16UI),q===n.UNSIGNED_INT&&(at=n.RGBA32UI),q===n.BYTE&&(at=n.RGBA8I),q===n.SHORT&&(at=n.RGBA16I),q===n.INT&&(at=n.RGBA32I)),M===n.RGB&&q===n.UNSIGNED_INT_5_9_9_9_REV&&(at=n.RGB9_E5),M===n.RGBA){let Ht=ct?Ta:we.getTransfer(rt);q===n.FLOAT&&(at=n.RGBA32F),q===n.HALF_FLOAT&&(at=n.RGBA16F),q===n.UNSIGNED_BYTE&&(at=Ht===Ce?n.SRGB8_ALPHA8:n.RGBA8),q===n.UNSIGNED_SHORT_4_4_4_4&&(at=n.RGBA4),q===n.UNSIGNED_SHORT_5_5_5_1&&(at=n.RGB5_A1)}return(at===n.R16F||at===n.R32F||at===n.RG16F||at===n.RG32F||at===n.RGBA16F||at===n.RGBA32F)&&t.get("EXT_color_buffer_float"),at}function x(A,M){let q;return A?M===null||M===cs||M===Js?q=n.DEPTH24_STENCIL8:M===Zn?q=n.DEPTH32F_STENCIL8:M===Dr&&(q=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===cs||M===Js?q=n.DEPTH_COMPONENT24:M===Zn?q=n.DEPTH_COMPONENT32F:M===Dr&&(q=n.DEPTH_COMPONENT16),q}function N(A,M){return m(A)===!0||A.isFramebufferTexture&&A.minFilter!==Sn&&A.minFilter!==$n?Math.log2(Math.max(M.width,M.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?M.mipmaps.length:1}function C(A){let M=A.target;M.removeEventListener("dispose",C),P(M),M.isVideoTexture&&h.delete(M)}function R(A){let M=A.target;M.removeEventListener("dispose",R),S(M)}function P(A){let M=i.get(A);if(M.__webglInit===void 0)return;let q=A.source,rt=f.get(q);if(rt){let ct=rt[M.__cacheKey];ct.usedTimes--,ct.usedTimes===0&&T(A),Object.keys(rt).length===0&&f.delete(q)}i.remove(A)}function T(A){let M=i.get(A);n.deleteTexture(M.__webglTexture);let q=A.source,rt=f.get(q);delete rt[M.__cacheKey],o.memory.textures--}function S(A){let M=i.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),i.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let rt=0;rt<6;rt++){if(Array.isArray(M.__webglFramebuffer[rt]))for(let ct=0;ct<M.__webglFramebuffer[rt].length;ct++)n.deleteFramebuffer(M.__webglFramebuffer[rt][ct]);else n.deleteFramebuffer(M.__webglFramebuffer[rt]);M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer[rt])}else{if(Array.isArray(M.__webglFramebuffer))for(let rt=0;rt<M.__webglFramebuffer.length;rt++)n.deleteFramebuffer(M.__webglFramebuffer[rt]);else n.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&n.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let rt=0;rt<M.__webglColorRenderbuffer.length;rt++)M.__webglColorRenderbuffer[rt]&&n.deleteRenderbuffer(M.__webglColorRenderbuffer[rt]);M.__webglDepthRenderbuffer&&n.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let q=A.textures;for(let rt=0,ct=q.length;rt<ct;rt++){let at=i.get(q[rt]);at.__webglTexture&&(n.deleteTexture(at.__webglTexture),o.memory.textures--),i.remove(q[rt])}i.remove(A)}let U=0;function J(){U=0}function Y(){let A=U;return A>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+s.maxTextures),U+=1,A}function K(A){let M=[];return M.push(A.wrapS),M.push(A.wrapT),M.push(A.wrapR||0),M.push(A.magFilter),M.push(A.minFilter),M.push(A.anisotropy),M.push(A.internalFormat),M.push(A.format),M.push(A.type),M.push(A.generateMipmaps),M.push(A.premultiplyAlpha),M.push(A.flipY),M.push(A.unpackAlignment),M.push(A.colorSpace),M.join()}function $(A,M){let q=i.get(A);if(A.isVideoTexture&&lt(A),A.isRenderTargetTexture===!1&&A.version>0&&q.__version!==A.version){let rt=A.image;if(rt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(rt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{et(q,A,M);return}}e.bindTexture(n.TEXTURE_2D,q.__webglTexture,n.TEXTURE0+M)}function V(A,M){let q=i.get(A);if(A.version>0&&q.__version!==A.version){et(q,A,M);return}e.bindTexture(n.TEXTURE_2D_ARRAY,q.__webglTexture,n.TEXTURE0+M)}function L(A,M){let q=i.get(A);if(A.version>0&&q.__version!==A.version){et(q,A,M);return}e.bindTexture(n.TEXTURE_3D,q.__webglTexture,n.TEXTURE0+M)}function F(A,M){let q=i.get(A);if(A.version>0&&q.__version!==A.version){mt(q,A,M);return}e.bindTexture(n.TEXTURE_CUBE_MAP,q.__webglTexture,n.TEXTURE0+M)}let Q={[rc]:n.REPEAT,[as]:n.CLAMP_TO_EDGE,[oc]:n.MIRRORED_REPEAT},ot={[Sn]:n.NEAREST,[dm]:n.NEAREST_MIPMAP_NEAREST,[go]:n.NEAREST_MIPMAP_LINEAR,[$n]:n.LINEAR,[pl]:n.LINEAR_MIPMAP_NEAREST,[ls]:n.LINEAR_MIPMAP_LINEAR},ut={[_m]:n.NEVER,[bm]:n.ALWAYS,[xm]:n.LESS,[md]:n.LEQUAL,[ym]:n.EQUAL,[Sm]:n.GEQUAL,[vm]:n.GREATER,[Mm]:n.NOTEQUAL};function bt(A,M){if(M.type===Zn&&t.has("OES_texture_float_linear")===!1&&(M.magFilter===$n||M.magFilter===pl||M.magFilter===go||M.magFilter===ls||M.minFilter===$n||M.minFilter===pl||M.minFilter===go||M.minFilter===ls)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(A,n.TEXTURE_WRAP_S,Q[M.wrapS]),n.texParameteri(A,n.TEXTURE_WRAP_T,Q[M.wrapT]),(A===n.TEXTURE_3D||A===n.TEXTURE_2D_ARRAY)&&n.texParameteri(A,n.TEXTURE_WRAP_R,Q[M.wrapR]),n.texParameteri(A,n.TEXTURE_MAG_FILTER,ot[M.magFilter]),n.texParameteri(A,n.TEXTURE_MIN_FILTER,ot[M.minFilter]),M.compareFunction&&(n.texParameteri(A,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(A,n.TEXTURE_COMPARE_FUNC,ut[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Sn||M.minFilter!==go&&M.minFilter!==ls||M.type===Zn&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){let q=t.get("EXT_texture_filter_anisotropic");n.texParameterf(A,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function $t(A,M){let q=!1;A.__webglInit===void 0&&(A.__webglInit=!0,M.addEventListener("dispose",C));let rt=M.source,ct=f.get(rt);ct===void 0&&(ct={},f.set(rt,ct));let at=K(M);if(at!==A.__cacheKey){ct[at]===void 0&&(ct[at]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,q=!0),ct[at].usedTimes++;let Ht=ct[A.__cacheKey];Ht!==void 0&&(ct[A.__cacheKey].usedTimes--,Ht.usedTimes===0&&T(M)),A.__cacheKey=at,A.__webglTexture=ct[at].texture}return q}function et(A,M,q){let rt=n.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(rt=n.TEXTURE_2D_ARRAY),M.isData3DTexture&&(rt=n.TEXTURE_3D);let ct=$t(A,M),at=M.source;e.bindTexture(rt,A.__webglTexture,n.TEXTURE0+q);let Ht=i.get(at);if(at.version!==Ht.__version||ct===!0){e.activeTexture(n.TEXTURE0+q);let Pt=we.getPrimaries(we.workingColorSpace),Bt=M.colorSpace===Fi?null:we.getPrimaries(M.colorSpace),he=M.colorSpace===Fi||Pt===Bt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,he);let vt=_(M.image,!1,s.maxTextureSize);vt=Ot(M,vt);let it=r.convert(M.format,M.colorSpace),Tt=r.convert(M.type),se=v(M.internalFormat,it,Tt,M.colorSpace,M.isVideoTexture);bt(rt,M);let Xt,me=M.mipmaps,ae=M.isVideoTexture!==!0,Se=Ht.__version===void 0||ct===!0,z=at.dataReady,Et=N(M,vt);if(M.isDepthTexture)se=x(M.format===Ks,M.type),Se&&(ae?e.texStorage2D(n.TEXTURE_2D,1,se,vt.width,vt.height):e.texImage2D(n.TEXTURE_2D,0,se,vt.width,vt.height,0,it,Tt,null));else if(M.isDataTexture)if(me.length>0){ae&&Se&&e.texStorage2D(n.TEXTURE_2D,Et,se,me[0].width,me[0].height);for(let st=0,ft=me.length;st<ft;st++)Xt=me[st],ae?z&&e.texSubImage2D(n.TEXTURE_2D,st,0,0,Xt.width,Xt.height,it,Tt,Xt.data):e.texImage2D(n.TEXTURE_2D,st,se,Xt.width,Xt.height,0,it,Tt,Xt.data);M.generateMipmaps=!1}else ae?(Se&&e.texStorage2D(n.TEXTURE_2D,Et,se,vt.width,vt.height),z&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,vt.width,vt.height,it,Tt,vt.data)):e.texImage2D(n.TEXTURE_2D,0,se,vt.width,vt.height,0,it,Tt,vt.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){ae&&Se&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Et,se,me[0].width,me[0].height,vt.depth);for(let st=0,ft=me.length;st<ft;st++)if(Xt=me[st],M.format!==zn)if(it!==null)if(ae){if(z)if(M.layerUpdates.size>0){let Rt=$f(Xt.width,Xt.height,M.format,M.type);for(let Ut of M.layerUpdates){let re=Xt.data.subarray(Ut*Rt/Xt.data.BYTES_PER_ELEMENT,(Ut+1)*Rt/Xt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,st,0,0,Ut,Xt.width,Xt.height,1,it,re)}M.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,st,0,0,0,Xt.width,Xt.height,vt.depth,it,Xt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,st,se,Xt.width,Xt.height,vt.depth,0,Xt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ae?z&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,st,0,0,0,Xt.width,Xt.height,vt.depth,it,Tt,Xt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,st,se,Xt.width,Xt.height,vt.depth,0,it,Tt,Xt.data)}else{ae&&Se&&e.texStorage2D(n.TEXTURE_2D,Et,se,me[0].width,me[0].height);for(let st=0,ft=me.length;st<ft;st++)Xt=me[st],M.format!==zn?it!==null?ae?z&&e.compressedTexSubImage2D(n.TEXTURE_2D,st,0,0,Xt.width,Xt.height,it,Xt.data):e.compressedTexImage2D(n.TEXTURE_2D,st,se,Xt.width,Xt.height,0,Xt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ae?z&&e.texSubImage2D(n.TEXTURE_2D,st,0,0,Xt.width,Xt.height,it,Tt,Xt.data):e.texImage2D(n.TEXTURE_2D,st,se,Xt.width,Xt.height,0,it,Tt,Xt.data)}else if(M.isDataArrayTexture)if(ae){if(Se&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Et,se,vt.width,vt.height,vt.depth),z)if(M.layerUpdates.size>0){let st=$f(vt.width,vt.height,M.format,M.type);for(let ft of M.layerUpdates){let Rt=vt.data.subarray(ft*st/vt.data.BYTES_PER_ELEMENT,(ft+1)*st/vt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ft,vt.width,vt.height,1,it,Tt,Rt)}M.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,vt.width,vt.height,vt.depth,it,Tt,vt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,se,vt.width,vt.height,vt.depth,0,it,Tt,vt.data);else if(M.isData3DTexture)ae?(Se&&e.texStorage3D(n.TEXTURE_3D,Et,se,vt.width,vt.height,vt.depth),z&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,vt.width,vt.height,vt.depth,it,Tt,vt.data)):e.texImage3D(n.TEXTURE_3D,0,se,vt.width,vt.height,vt.depth,0,it,Tt,vt.data);else if(M.isFramebufferTexture){if(Se)if(ae)e.texStorage2D(n.TEXTURE_2D,Et,se,vt.width,vt.height);else{let st=vt.width,ft=vt.height;for(let Rt=0;Rt<Et;Rt++)e.texImage2D(n.TEXTURE_2D,Rt,se,st,ft,0,it,Tt,null),st>>=1,ft>>=1}}else if(me.length>0){if(ae&&Se){let st=ht(me[0]);e.texStorage2D(n.TEXTURE_2D,Et,se,st.width,st.height)}for(let st=0,ft=me.length;st<ft;st++)Xt=me[st],ae?z&&e.texSubImage2D(n.TEXTURE_2D,st,0,0,it,Tt,Xt):e.texImage2D(n.TEXTURE_2D,st,se,it,Tt,Xt);M.generateMipmaps=!1}else if(ae){if(Se){let st=ht(vt);e.texStorage2D(n.TEXTURE_2D,Et,se,st.width,st.height)}z&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,it,Tt,vt)}else e.texImage2D(n.TEXTURE_2D,0,se,it,Tt,vt);m(M)&&p(rt),Ht.__version=at.version,M.onUpdate&&M.onUpdate(M)}A.__version=M.version}function mt(A,M,q){if(M.image.length!==6)return;let rt=$t(A,M),ct=M.source;e.bindTexture(n.TEXTURE_CUBE_MAP,A.__webglTexture,n.TEXTURE0+q);let at=i.get(ct);if(ct.version!==at.__version||rt===!0){e.activeTexture(n.TEXTURE0+q);let Ht=we.getPrimaries(we.workingColorSpace),Pt=M.colorSpace===Fi?null:we.getPrimaries(M.colorSpace),Bt=M.colorSpace===Fi||Ht===Pt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Bt);let he=M.isCompressedTexture||M.image[0].isCompressedTexture,vt=M.image[0]&&M.image[0].isDataTexture,it=[];for(let ft=0;ft<6;ft++)!he&&!vt?it[ft]=_(M.image[ft],!0,s.maxCubemapSize):it[ft]=vt?M.image[ft].image:M.image[ft],it[ft]=Ot(M,it[ft]);let Tt=it[0],se=r.convert(M.format,M.colorSpace),Xt=r.convert(M.type),me=v(M.internalFormat,se,Xt,M.colorSpace),ae=M.isVideoTexture!==!0,Se=at.__version===void 0||rt===!0,z=ct.dataReady,Et=N(M,Tt);bt(n.TEXTURE_CUBE_MAP,M);let st;if(he){ae&&Se&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Et,me,Tt.width,Tt.height);for(let ft=0;ft<6;ft++){st=it[ft].mipmaps;for(let Rt=0;Rt<st.length;Rt++){let Ut=st[Rt];M.format!==zn?se!==null?ae?z&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Rt,0,0,Ut.width,Ut.height,se,Ut.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Rt,me,Ut.width,Ut.height,0,Ut.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ae?z&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Rt,0,0,Ut.width,Ut.height,se,Xt,Ut.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Rt,me,Ut.width,Ut.height,0,se,Xt,Ut.data)}}}else{if(st=M.mipmaps,ae&&Se){st.length>0&&Et++;let ft=ht(it[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Et,me,ft.width,ft.height)}for(let ft=0;ft<6;ft++)if(vt){ae?z&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,0,0,it[ft].width,it[ft].height,se,Xt,it[ft].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,me,it[ft].width,it[ft].height,0,se,Xt,it[ft].data);for(let Rt=0;Rt<st.length;Rt++){let re=st[Rt].image[ft].image;ae?z&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Rt+1,0,0,re.width,re.height,se,Xt,re.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Rt+1,me,re.width,re.height,0,se,Xt,re.data)}}else{ae?z&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,0,0,se,Xt,it[ft]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,me,se,Xt,it[ft]);for(let Rt=0;Rt<st.length;Rt++){let Ut=st[Rt];ae?z&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Rt+1,0,0,se,Xt,Ut.image[ft]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Rt+1,me,se,Xt,Ut.image[ft])}}}m(M)&&p(n.TEXTURE_CUBE_MAP),at.__version=ct.version,M.onUpdate&&M.onUpdate(M)}A.__version=M.version}function Ft(A,M,q,rt,ct,at){let Ht=r.convert(q.format,q.colorSpace),Pt=r.convert(q.type),Bt=v(q.internalFormat,Ht,Pt,q.colorSpace),he=i.get(M),vt=i.get(q);if(vt.__renderTarget=M,!he.__hasExternalTextures){let it=Math.max(1,M.width>>at),Tt=Math.max(1,M.height>>at);ct===n.TEXTURE_3D||ct===n.TEXTURE_2D_ARRAY?e.texImage3D(ct,at,Bt,it,Tt,M.depth,0,Ht,Pt,null):e.texImage2D(ct,at,Bt,it,Tt,0,Ht,Pt,null)}e.bindFramebuffer(n.FRAMEBUFFER,A),Vt(M)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,rt,ct,vt.__webglTexture,0,xt(M)):(ct===n.TEXTURE_2D||ct>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ct<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,rt,ct,vt.__webglTexture,at),e.bindFramebuffer(n.FRAMEBUFFER,null)}function yt(A,M,q){if(n.bindRenderbuffer(n.RENDERBUFFER,A),M.depthBuffer){let rt=M.depthTexture,ct=rt&&rt.isDepthTexture?rt.type:null,at=x(M.stencilBuffer,ct),Ht=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Pt=xt(M);Vt(M)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Pt,at,M.width,M.height):q?n.renderbufferStorageMultisample(n.RENDERBUFFER,Pt,at,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,at,M.width,M.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ht,n.RENDERBUFFER,A)}else{let rt=M.textures;for(let ct=0;ct<rt.length;ct++){let at=rt[ct],Ht=r.convert(at.format,at.colorSpace),Pt=r.convert(at.type),Bt=v(at.internalFormat,Ht,Pt,at.colorSpace),he=xt(M);q&&Vt(M)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,he,Bt,M.width,M.height):Vt(M)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,he,Bt,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,Bt,M.width,M.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function zt(A,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,A),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let rt=i.get(M.depthTexture);rt.__renderTarget=M,(!rt.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),$(M.depthTexture,0);let ct=rt.__webglTexture,at=xt(M);if(M.depthTexture.format===Ws)Vt(M)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ct,0,at):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ct,0);else if(M.depthTexture.format===Ks)Vt(M)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ct,0,at):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ct,0);else throw new Error("Unknown depthTexture format")}function ne(A){let M=i.get(A),q=A.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==A.depthTexture){let rt=A.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),rt){let ct=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,rt.removeEventListener("dispose",ct)};rt.addEventListener("dispose",ct),M.__depthDisposeCallback=ct}M.__boundDepthTexture=rt}if(A.depthTexture&&!M.__autoAllocateDepthBuffer){if(q)throw new Error("target.depthTexture not supported in Cube render targets");zt(M.__webglFramebuffer,A)}else if(q){M.__webglDepthbuffer=[];for(let rt=0;rt<6;rt++)if(e.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[rt]),M.__webglDepthbuffer[rt]===void 0)M.__webglDepthbuffer[rt]=n.createRenderbuffer(),yt(M.__webglDepthbuffer[rt],A,!1);else{let ct=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,at=M.__webglDepthbuffer[rt];n.bindRenderbuffer(n.RENDERBUFFER,at),n.framebufferRenderbuffer(n.FRAMEBUFFER,ct,n.RENDERBUFFER,at)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=n.createRenderbuffer(),yt(M.__webglDepthbuffer,A,!1);else{let rt=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ct=M.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ct),n.framebufferRenderbuffer(n.FRAMEBUFFER,rt,n.RENDERBUFFER,ct)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function ee(A,M,q){let rt=i.get(A);M!==void 0&&Ft(rt.__webglFramebuffer,A,A.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),q!==void 0&&ne(A)}function ue(A){let M=A.texture,q=i.get(A),rt=i.get(M);A.addEventListener("dispose",R);let ct=A.textures,at=A.isWebGLCubeRenderTarget===!0,Ht=ct.length>1;if(Ht||(rt.__webglTexture===void 0&&(rt.__webglTexture=n.createTexture()),rt.__version=M.version,o.memory.textures++),at){q.__webglFramebuffer=[];for(let Pt=0;Pt<6;Pt++)if(M.mipmaps&&M.mipmaps.length>0){q.__webglFramebuffer[Pt]=[];for(let Bt=0;Bt<M.mipmaps.length;Bt++)q.__webglFramebuffer[Pt][Bt]=n.createFramebuffer()}else q.__webglFramebuffer[Pt]=n.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){q.__webglFramebuffer=[];for(let Pt=0;Pt<M.mipmaps.length;Pt++)q.__webglFramebuffer[Pt]=n.createFramebuffer()}else q.__webglFramebuffer=n.createFramebuffer();if(Ht)for(let Pt=0,Bt=ct.length;Pt<Bt;Pt++){let he=i.get(ct[Pt]);he.__webglTexture===void 0&&(he.__webglTexture=n.createTexture(),o.memory.textures++)}if(A.samples>0&&Vt(A)===!1){q.__webglMultisampledFramebuffer=n.createFramebuffer(),q.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let Pt=0;Pt<ct.length;Pt++){let Bt=ct[Pt];q.__webglColorRenderbuffer[Pt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,q.__webglColorRenderbuffer[Pt]);let he=r.convert(Bt.format,Bt.colorSpace),vt=r.convert(Bt.type),it=v(Bt.internalFormat,he,vt,Bt.colorSpace,A.isXRRenderTarget===!0),Tt=xt(A);n.renderbufferStorageMultisample(n.RENDERBUFFER,Tt,it,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pt,n.RENDERBUFFER,q.__webglColorRenderbuffer[Pt])}n.bindRenderbuffer(n.RENDERBUFFER,null),A.depthBuffer&&(q.__webglDepthRenderbuffer=n.createRenderbuffer(),yt(q.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(at){e.bindTexture(n.TEXTURE_CUBE_MAP,rt.__webglTexture),bt(n.TEXTURE_CUBE_MAP,M);for(let Pt=0;Pt<6;Pt++)if(M.mipmaps&&M.mipmaps.length>0)for(let Bt=0;Bt<M.mipmaps.length;Bt++)Ft(q.__webglFramebuffer[Pt][Bt],A,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,Bt);else Ft(q.__webglFramebuffer[Pt],A,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0);m(M)&&p(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ht){for(let Pt=0,Bt=ct.length;Pt<Bt;Pt++){let he=ct[Pt],vt=i.get(he);e.bindTexture(n.TEXTURE_2D,vt.__webglTexture),bt(n.TEXTURE_2D,he),Ft(q.__webglFramebuffer,A,he,n.COLOR_ATTACHMENT0+Pt,n.TEXTURE_2D,0),m(he)&&p(n.TEXTURE_2D)}e.unbindTexture()}else{let Pt=n.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(Pt=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Pt,rt.__webglTexture),bt(Pt,M),M.mipmaps&&M.mipmaps.length>0)for(let Bt=0;Bt<M.mipmaps.length;Bt++)Ft(q.__webglFramebuffer[Bt],A,M,n.COLOR_ATTACHMENT0,Pt,Bt);else Ft(q.__webglFramebuffer,A,M,n.COLOR_ATTACHMENT0,Pt,0);m(M)&&p(Pt),e.unbindTexture()}A.depthBuffer&&ne(A)}function pt(A){let M=A.textures;for(let q=0,rt=M.length;q<rt;q++){let ct=M[q];if(m(ct)){let at=E(A),Ht=i.get(ct).__webglTexture;e.bindTexture(at,Ht),p(at),e.unbindTexture()}}}let St=[],D=[];function Zt(A){if(A.samples>0){if(Vt(A)===!1){let M=A.textures,q=A.width,rt=A.height,ct=n.COLOR_BUFFER_BIT,at=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ht=i.get(A),Pt=M.length>1;if(Pt)for(let Bt=0;Bt<M.length;Bt++)e.bindFramebuffer(n.FRAMEBUFFER,Ht.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Bt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Ht.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Bt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Ht.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ht.__webglFramebuffer);for(let Bt=0;Bt<M.length;Bt++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(ct|=n.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(ct|=n.STENCIL_BUFFER_BIT)),Pt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ht.__webglColorRenderbuffer[Bt]);let he=i.get(M[Bt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,he,0)}n.blitFramebuffer(0,0,q,rt,0,0,q,rt,ct,n.NEAREST),l===!0&&(St.length=0,D.length=0,St.push(n.COLOR_ATTACHMENT0+Bt),A.depthBuffer&&A.resolveDepthBuffer===!1&&(St.push(at),D.push(at),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,D)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,St))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Pt)for(let Bt=0;Bt<M.length;Bt++){e.bindFramebuffer(n.FRAMEBUFFER,Ht.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Bt,n.RENDERBUFFER,Ht.__webglColorRenderbuffer[Bt]);let he=i.get(M[Bt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Ht.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Bt,n.TEXTURE_2D,he,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ht.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&l){let M=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[M])}}}function xt(A){return Math.min(s.maxSamples,A.samples)}function Vt(A){let M=i.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function lt(A){let M=o.render.frame;h.get(A)!==M&&(h.set(A,M),A.update())}function Ot(A,M){let q=A.colorSpace,rt=A.format,ct=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||q!==er&&q!==Fi&&(we.getTransfer(q)===Ce?(rt!==zn||ct!==xi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",q)),M}function ht(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=Y,this.resetTextureUnits=J,this.setTexture2D=$,this.setTexture2DArray=V,this.setTexture3D=L,this.setTextureCube=F,this.rebindTextures=ee,this.setupRenderTarget=ue,this.updateRenderTargetMipmap=pt,this.updateMultisampleRenderTarget=Zt,this.setupDepthRenderbuffer=ne,this.setupFrameBufferTexture=Ft,this.useMultisampledRTT=Vt}function my(n,t){function e(i,s=Fi){let r,o=we.getTransfer(s);if(i===xi)return n.UNSIGNED_BYTE;if(i===yh)return n.UNSIGNED_SHORT_4_4_4_4;if(i===vh)return n.UNSIGNED_SHORT_5_5_5_1;if(i===ad)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===rd)return n.BYTE;if(i===od)return n.SHORT;if(i===Dr)return n.UNSIGNED_SHORT;if(i===xh)return n.INT;if(i===cs)return n.UNSIGNED_INT;if(i===Zn)return n.FLOAT;if(i===Wr)return n.HALF_FLOAT;if(i===ld)return n.ALPHA;if(i===cd)return n.RGB;if(i===zn)return n.RGBA;if(i===hd)return n.LUMINANCE;if(i===ud)return n.LUMINANCE_ALPHA;if(i===Ws)return n.DEPTH_COMPONENT;if(i===Ks)return n.DEPTH_STENCIL;if(i===Mh)return n.RED;if(i===Sh)return n.RED_INTEGER;if(i===fd)return n.RG;if(i===bh)return n.RG_INTEGER;if(i===wh)return n.RGBA_INTEGER;if(i===Ho||i===Go||i===Wo||i===Xo)if(o===Ce)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Ho)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Go)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Wo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Xo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Ho)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Go)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Wo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Xo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ac||i===lc||i===cc||i===hc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===ac)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===lc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===cc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===hc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===uc||i===fc||i===dc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===uc||i===fc)return o===Ce?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===dc)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===pc||i===mc||i===gc||i===_c||i===xc||i===yc||i===vc||i===Mc||i===Sc||i===bc||i===wc||i===Tc||i===Ec||i===Ac)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===pc)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===mc)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===gc)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===_c)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===xc)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===yc)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===vc)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Mc)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Sc)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===bc)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===wc)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Tc)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ec)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ac)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===qo||i===Cc||i===Rc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===qo)return o===Ce?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Cc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Rc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===dd||i===Ic||i===Pc||i===Lc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===qo)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Ic)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Pc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Lc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Js?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}function vy(n,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,yd(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,E,v,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,x)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,E,v):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===pn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===pn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let E=t.get(p),v=E.envMap,x=E.envMapRotation;v&&(m.envMap.value=v,ns.copy(x),ns.x*=-1,ns.y*=-1,ns.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(ns.y*=-1,ns.z*=-1),m.envMapRotation.value.setFromMatrix4(yy.makeRotationFromEuler(ns)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,E,v){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*E,m.scale.value=v*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,E){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===pn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=E.texture,m.transmissionSamplerSize.value.set(E.width,E.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){let E=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(E.matrixWorld),m.nearDistance.value=E.shadow.camera.near,m.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function My(n,t,e,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(E,v){let x=v.program;i.uniformBlockBinding(E,x)}function c(E,v){let x=s[E.id];x===void 0&&(g(E),x=h(E),s[E.id]=x,E.addEventListener("dispose",m));let N=v.program;i.updateUBOMapping(E,N);let C=t.render.frame;r[E.id]!==C&&(f(E),r[E.id]=C)}function h(E){let v=u();E.__bindingPointIndex=v;let x=n.createBuffer(),N=E.__size,C=E.usage;return n.bindBuffer(n.UNIFORM_BUFFER,x),n.bufferData(n.UNIFORM_BUFFER,N,C),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,v,x),x}function u(){for(let E=0;E<a;E++)if(o.indexOf(E)===-1)return o.push(E),E;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(E){let v=s[E.id],x=E.uniforms,N=E.__cache;n.bindBuffer(n.UNIFORM_BUFFER,v);for(let C=0,R=x.length;C<R;C++){let P=Array.isArray(x[C])?x[C]:[x[C]];for(let T=0,S=P.length;T<S;T++){let U=P[T];if(d(U,C,T,N)===!0){let J=U.__offset,Y=Array.isArray(U.value)?U.value:[U.value],K=0;for(let $=0;$<Y.length;$++){let V=Y[$],L=_(V);typeof V=="number"||typeof V=="boolean"?(U.__data[0]=V,n.bufferSubData(n.UNIFORM_BUFFER,J+K,U.__data)):V.isMatrix3?(U.__data[0]=V.elements[0],U.__data[1]=V.elements[1],U.__data[2]=V.elements[2],U.__data[3]=0,U.__data[4]=V.elements[3],U.__data[5]=V.elements[4],U.__data[6]=V.elements[5],U.__data[7]=0,U.__data[8]=V.elements[6],U.__data[9]=V.elements[7],U.__data[10]=V.elements[8],U.__data[11]=0):(V.toArray(U.__data,K),K+=L.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,J,U.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(E,v,x,N){let C=E.value,R=v+"_"+x;if(N[R]===void 0)return typeof C=="number"||typeof C=="boolean"?N[R]=C:N[R]=C.clone(),!0;{let P=N[R];if(typeof C=="number"||typeof C=="boolean"){if(P!==C)return N[R]=C,!0}else if(P.equals(C)===!1)return P.copy(C),!0}return!1}function g(E){let v=E.uniforms,x=0,N=16;for(let R=0,P=v.length;R<P;R++){let T=Array.isArray(v[R])?v[R]:[v[R]];for(let S=0,U=T.length;S<U;S++){let J=T[S],Y=Array.isArray(J.value)?J.value:[J.value];for(let K=0,$=Y.length;K<$;K++){let V=Y[K],L=_(V),F=x%N,Q=F%L.boundary,ot=F+Q;x+=Q,ot!==0&&N-ot<L.storage&&(x+=N-ot),J.__data=new Float32Array(L.storage/Float32Array.BYTES_PER_ELEMENT),J.__offset=x,x+=L.storage}}}let C=x%N;return C>0&&(x+=N-C),E.__size=x,E.__cache={},this}function _(E){let v={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(v.boundary=4,v.storage=4):E.isVector2?(v.boundary=8,v.storage=8):E.isVector3||E.isColor?(v.boundary=16,v.storage=12):E.isVector4?(v.boundary=16,v.storage=16):E.isMatrix3?(v.boundary=48,v.storage=48):E.isMatrix4?(v.boundary=64,v.storage=64):E.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",E),v}function m(E){let v=E.target;v.removeEventListener("dispose",m);let x=o.indexOf(v.__bindingPointIndex);o.splice(x,1),n.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function p(){for(let E in s)n.deleteBuffer(s[E]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}function Eh(){let n=0,t=0,e=0,i=0;function s(r,o,a,l){n=r,t=a,e=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}function Kf(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,l=n*a;return(2*e-2*i+r+o)*l+(-3*e+3*i-2*r-o)*a+r*n+e}function by(n,t){let e=1-n;return e*e*t}function wy(n,t){return 2*(1-n)*n*t}function Ty(n,t){return n*n*t}function Ir(n,t,e,i){return by(n,t)+wy(n,e)+Ty(n,i)}function Ey(n,t){let e=1-n;return e*e*e*t}function Ay(n,t){let e=1-n;return 3*e*e*n*t}function Cy(n,t){return 3*(1-n)*n*n*t}function Ry(n,t){return n*n*n*t}function Pr(n,t,e,i,s){return Ey(n,t)+Ay(n,e)+Cy(n,i)+Ry(n,s)}function Td(n,t,e,i,s){let r,o;if(s===qy(n,t,e,i)>0)for(r=t;r<e;r+=i)o=Qf(r,n[r],n[r+1],o);else for(r=e-i;r>=t;r-=i)o=Qf(r,n[r],n[r+1],o);return o&&Aa(o,o.next)&&(Vr(o),o=o.next),o}function ds(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Aa(e,e.next)||Oe(e.prev,e,e.next)===0)){if(Vr(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function kr(n,t,e,i,s,r,o){if(!n)return;!o&&r&&zy(n,i,s,r);let a=n,l,c;for(;n.prev!==n.next;){if(l=n.prev,c=n.next,r?Ly(n,i,s,r):Py(n)){t.push(l.i/e|0),t.push(n.i/e|0),t.push(c.i/e|0),Vr(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=Dy(ds(n),t,e),kr(n,t,e,i,s,r,2)):o===2&&Uy(n,t,e,i,s,r):kr(ds(n),t,e,i,s,r,1);break}}}function Py(n){let t=n.prev,e=n,i=n.next;if(Oe(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,a=t.y,l=e.y,c=i.y,h=s<r?s<o?s:o:r<o?r:o,u=a<l?a<c?a:c:l<c?l:c,f=s>r?s>o?s:o:r>o?r:o,d=a>l?a>c?a:c:l>c?l:c,g=i.next;for(;g!==t;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=d&&Hs(s,a,r,l,o,c,g.x,g.y)&&Oe(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Ly(n,t,e,i){let s=n.prev,r=n,o=n.next;if(Oe(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,f=o.y,d=a<l?a<c?a:c:l<c?l:c,g=h<u?h<f?h:f:u<f?u:f,_=a>l?a>c?a:c:l>c?l:c,m=h>u?h>f?h:f:u>f?u:f,p=ih(d,g,t,e,i),E=ih(_,m,t,e,i),v=n.prevZ,x=n.nextZ;for(;v&&v.z>=p&&x&&x.z<=E;){if(v.x>=d&&v.x<=_&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&Hs(a,h,l,u,c,f,v.x,v.y)&&Oe(v.prev,v,v.next)>=0||(v=v.prevZ,x.x>=d&&x.x<=_&&x.y>=g&&x.y<=m&&x!==s&&x!==o&&Hs(a,h,l,u,c,f,x.x,x.y)&&Oe(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;v&&v.z>=p;){if(v.x>=d&&v.x<=_&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&Hs(a,h,l,u,c,f,v.x,v.y)&&Oe(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;x&&x.z<=E;){if(x.x>=d&&x.x<=_&&x.y>=g&&x.y<=m&&x!==s&&x!==o&&Hs(a,h,l,u,c,f,x.x,x.y)&&Oe(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function Dy(n,t,e){let i=n;do{let s=i.prev,r=i.next.next;!Aa(s,r)&&Ed(s,i,i.next,r)&&zr(s,r)&&zr(r,s)&&(t.push(s.i/e|0),t.push(i.i/e|0),t.push(r.i/e|0),Vr(i),Vr(i.next),i=n=r),i=i.next}while(i!==n);return ds(i)}function Uy(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Gy(o,a)){let l=Ad(o,a);o=ds(o,o.next),l=ds(l,l.next),kr(o,t,e,i,s,r,0),kr(l,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function Ny(n,t,e,i){let s=[],r,o,a,l,c;for(r=0,o=t.length;r<o;r++)a=t[r]*i,l=r<o-1?t[r+1]*i:n.length,c=Td(n,a,l,i,!1),c===c.next&&(c.steiner=!0),s.push(Hy(c));for(s.sort(Fy),r=0;r<s.length;r++)e=Oy(s[r],e);return e}function Fy(n,t){return n.x-t.x}function Oy(n,t){let e=By(n,t);if(!e)return t;let i=Ad(e,n);return ds(i,i.next),ds(e,e.next)}function By(n,t){let e=t,i=-1/0,s,r=n.x,o=n.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let f=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=r&&f>i&&(i=f,s=e.x<e.next.x?e:e.next,f===r))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,l=s.x,c=s.y,h=1/0,u;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&Hs(o<c?r:i,o,l,c,o<c?i:r,o,e.x,e.y)&&(u=Math.abs(o-e.y)/(r-e.x),zr(e,n)&&(u<h||u===h&&(e.x>s.x||e.x===s.x&&ky(s,e)))&&(s=e,h=u)),e=e.next;while(e!==a);return s}function ky(n,t){return Oe(n.prev,n,t.prev)<0&&Oe(t.next,n,n.next)<0}function zy(n,t,e,i){let s=n;do s.z===0&&(s.z=ih(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Vy(s)}function Vy(n){let t,e,i,s,r,o,a,l,c=1;do{for(e=n,n=null,r=null,o=0;e;){for(o++,i=e,a=0,t=0;t<c&&(a++,i=i.nextZ,!!i);t++);for(l=c;a>0||l>0&&i;)a!==0&&(l===0||!i||e.z<=i.z)?(s=e,e=e.nextZ,a--):(s=i,i=i.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;e=i}r.nextZ=null,c*=2}while(o>1);return n}function ih(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function Hy(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Hs(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function Gy(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!Wy(n,t)&&(zr(n,t)&&zr(t,n)&&Xy(n,t)&&(Oe(n.prev,n,t.prev)||Oe(n,t.prev,t))||Aa(n,t)&&Oe(n.prev,n,n.next)>0&&Oe(t.prev,t,t.next)>0)}function Oe(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Aa(n,t){return n.x===t.x&&n.y===t.y}function Ed(n,t,e,i){let s=zo(Oe(n,t,e)),r=zo(Oe(n,t,i)),o=zo(Oe(e,i,n)),a=zo(Oe(e,i,t));return!!(s!==r&&o!==a||s===0&&ko(n,e,t)||r===0&&ko(n,i,t)||o===0&&ko(e,n,i)||a===0&&ko(e,t,i))}function ko(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function zo(n){return n>0?1:n<0?-1:0}function Wy(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&Ed(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function zr(n,t){return Oe(n.prev,n,n.next)<0?Oe(n,t,n.next)>=0&&Oe(n,n.prev,t)>=0:Oe(n,t,n.prev)<0||Oe(n,n.next,t)<0}function Xy(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function Ad(n,t){let e=new sh(n.i,n.x,n.y),i=new sh(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function Qf(n,t,e,i){let s=new sh(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Vr(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function sh(n,t,e){this.i=n,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function qy(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}function jf(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function td(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}function $y(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}function Vo(n,t,e){return!n||!e&&n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Zy(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Op,$u,Bp,id,kp,pi,zi,pn,kn,Bi,Gs,Zu,Ju,Ku,zp,ss,Vp,Hp,Gp,Wp,Xp,qp,Yp,$p,$l,Zl,Zp,Jp,Kp,Qp,jp,tm,em,nm,im,Jl,Kl,Ql,Ys,jl,tc,ec,nc,_h,sm,rm,ki,om,am,lm,cm,hm,um,fm,sd,$s,Zs,ic,sc,wa,rc,as,oc,Sn,dm,go,$n,pl,ls,xi,rd,od,Dr,xh,cs,Zn,Wr,yh,vh,Js,ad,ld,cd,zn,hd,ud,Ws,Ks,Mh,Sh,fd,bh,wh,Ho,Go,Wo,Xo,ac,lc,cc,hc,uc,fc,dc,pc,mc,gc,_c,xc,yc,vc,Mc,Sc,bc,wc,Tc,Ec,Ac,qo,Cc,Rc,dd,Ic,Pc,Lc,Yo,Dc,ml,Qu,ju,tf,pm,mm,pd,gm,Fi,In,er,Ta,Ce,Es,ef,_m,xm,ym,md,vm,Mm,Sm,bm,nf,gd,sf,gi,$o,Vi,Je,gl,Uc,Ct,fe,xl,rf,we,of,af,lf,cf,hf,As,Nc,Rm,Jo,Im,wn,Be,Fc,yi,Ko,Oc,Jn,H,vl,uf,vi,ci,Fn,_o,Cs,Rs,Is,Ii,Pi,Ki,Mr,xo,yo,Qi,Pm,Sr,Sl,hs,hi,bl,vo,Li,wl,Mo,Tl,Bc,Le,Ps,On,Lm,Dm,Di,So,yn,ff,df,Kn,Qo,Um,pf,Ls,ui,bo,br,Nm,Fm,mf,gf,_f,xf,Om,Ds,El,rn,Bn,fi,Al,di,Us,Ns,yf,Cl,Rl,Il,Pl,Ll,Dl,rs,xd,Ui,wo,_e,Ke,Bm,us,fs,ke,To,bn,jo,ta,Ee,km,Rn,Nl,Fs,vn,wr,Xe,on,vf,ji,Eo,Mf,Ao,Co,Ro,Fl,Io,Sf,Po,Qe,Vn,Hm,Gm,Wm,Qn,ea,Ni,bf,wf,Mn,Os,Bs,kc,na,zc,Ol,Xm,qm,mi,ts,Do,Ur,ia,$m,Zm,Jm,Km,Qm,jm,tg,eg,ng,ig,sg,rg,og,ag,lg,cg,hg,ug,fg,dg,pg,mg,gg,_g,xg,yg,vg,Mg,Sg,bg,wg,Tg,Eg,Ag,Cg,Rg,Ig,Pg,Lg,Dg,Ug,Ng,Fg,Og,Bg,kg,zg,Vg,Hg,Gg,Wg,Xg,qg,Yg,$g,Zg,Jg,Kg,Qg,jg,t0,e0,n0,i0,s0,r0,o0,a0,l0,c0,h0,u0,f0,d0,p0,m0,g0,_0,x0,y0,v0,M0,S0,b0,w0,T0,E0,A0,C0,R0,I0,P0,L0,D0,U0,N0,F0,O0,B0,k0,z0,V0,H0,G0,W0,X0,q0,Y0,$0,Z0,J0,K0,Q0,j0,t_,e_,n_,i_,s_,r_,o_,a_,l_,c_,h_,u_,f_,d_,p_,m_,g_,__,x_,y_,v_,M_,S_,b_,w_,T_,E_,de,Lt,Yn,Uo,es,A_,js,Vs,Tf,os,Bl,Ef,kl,zl,Vl,Hl,is,ks,Af,sa,ra,Md,Pf,Sd,bd,wd,Lf,Df,Uf,Nf,Ff,Vc,Hc,Gc,Gl,qs,Ix,Px,kf,Fo,zx,Vx,Gx,Kx,Xc,qc,sy,Yc,$c,ly,cy,uy,Zc,Oi,gy,Rr,_y,xy,Jc,Kc,ns,yy,oa,aa,Qc,la,zs,Zf,Oo,Jf,Sy,Tr,Er,Nr,Pn,Fr,jc,Bo,Wl,Xl,ql,Or,ca,th,ha,eh,ua,fa,da,pa,nh,ma,ga,_a,Hi,Br,Iy,Lr,xa,Yy,ya,va,Hr,tr,rh,oh,ah,Hn,ps,lh,ch,hh,Ma,ms,uh,fh,Jy,dh,Sa,ba,Yl,ed,nd,ph,mh,Gr,Ah,Ky,Ch,Qy,jy,tv,ev,nv,iv,sv,gh,Fe,zv,Ca=fr(()=>{Op=0,$u=1,Bp=2,id=1,kp=2,pi=3,zi=0,pn=1,kn=2,Bi=0,Gs=1,Zu=2,Ju=3,Ku=4,zp=5,ss=100,Vp=101,Hp=102,Gp=103,Wp=104,Xp=200,qp=201,Yp=202,$p=203,$l=204,Zl=205,Zp=206,Jp=207,Kp=208,Qp=209,jp=210,tm=211,em=212,nm=213,im=214,Jl=0,Kl=1,Ql=2,Ys=3,jl=4,tc=5,ec=6,nc=7,_h=0,sm=1,rm=2,ki=0,om=1,am=2,lm=3,cm=4,hm=5,um=6,fm=7,sd=300,$s=301,Zs=302,ic=303,sc=304,wa=306,rc=1e3,as=1001,oc=1002,Sn=1003,dm=1004,go=1005,$n=1006,pl=1007,ls=1008,xi=1009,rd=1010,od=1011,Dr=1012,xh=1013,cs=1014,Zn=1015,Wr=1016,yh=1017,vh=1018,Js=1020,ad=35902,ld=1021,cd=1022,zn=1023,hd=1024,ud=1025,Ws=1026,Ks=1027,Mh=1028,Sh=1029,fd=1030,bh=1031,wh=1033,Ho=33776,Go=33777,Wo=33778,Xo=33779,ac=35840,lc=35841,cc=35842,hc=35843,uc=36196,fc=37492,dc=37496,pc=37808,mc=37809,gc=37810,_c=37811,xc=37812,yc=37813,vc=37814,Mc=37815,Sc=37816,bc=37817,wc=37818,Tc=37819,Ec=37820,Ac=37821,qo=36492,Cc=36494,Rc=36495,dd=36283,Ic=36284,Pc=36285,Lc=36286,Yo=2300,Dc=2301,ml=2302,Qu=2400,ju=2401,tf=2402,pm=3200,mm=3201,pd=0,gm=1,Fi="",In="srgb",er="srgb-linear",Ta="linear",Ce="srgb",Es=7680,ef=519,_m=512,xm=513,ym=514,md=515,vm=516,Mm=517,Sm=518,bm=519,nf=35044,gd=35048,sf="300 es",gi=2e3,$o=2001,Vi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Je=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],gl=Math.PI/180,Uc=180/Math.PI;Ct=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ye(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},fe=class n{constructor(t,e,i,s,r,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],f=i[2],d=i[5],g=i[8],_=s[0],m=s[3],p=s[6],E=s[1],v=s[4],x=s[7],N=s[2],C=s[5],R=s[8];return r[0]=o*_+a*E+l*N,r[3]=o*m+a*v+l*C,r[6]=o*p+a*x+l*R,r[1]=c*_+h*E+u*N,r[4]=c*m+h*v+u*C,r[7]=c*p+h*x+u*R,r[2]=f*_+d*E+g*N,r[5]=f*m+d*v+g*C,r[8]=f*p+d*x+g*R,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,f=a*l-h*r,d=c*r-o*l,g=e*u+i*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return t[0]=u*_,t[1]=(s*c-h*i)*_,t[2]=(a*i-s*o)*_,t[3]=f*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-a*e)*_,t[6]=d*_,t[7]=(i*l-c*e)*_,t[8]=(o*e-i*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(xl.makeScale(t,e)),this}rotate(t){return this.premultiply(xl.makeRotation(-t)),this}translate(t,e){return this.premultiply(xl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},xl=new fe;rf={};we={enabled:!0,workingColorSpace:er,spaces:{},convert:function(n,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===Ce&&(n.r=_i(n.r),n.g=_i(n.g),n.b=_i(n.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(n.applyMatrix3(this.spaces[t].toXYZ),n.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===Ce&&(n.r=Xs(n.r),n.g=Xs(n.g),n.b=Xs(n.b))),n},fromWorkingColorSpace:function(n,t){return this.convert(n,this.workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Fi?Ta:this.spaces[n].transfer},getLuminanceCoefficients:function(n,t=this.workingColorSpace){return n.fromArray(this.spaces[t].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,t,e){return n.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};of=[.64,.33,.3,.6,.15,.06],af=[.2126,.7152,.0722],lf=[.3127,.329],cf=new fe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),hf=new fe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);we.define({[er]:{primaries:of,whitePoint:lf,transfer:Ta,toXYZ:cf,fromXYZ:hf,luminanceCoefficients:af,workingColorSpaceConfig:{unpackColorSpace:In},outputColorSpaceConfig:{drawingBufferColorSpace:In}},[In]:{primaries:of,whitePoint:lf,transfer:Ce,toXYZ:cf,fromXYZ:hf,luminanceCoefficients:af,outputColorSpaceConfig:{drawingBufferColorSpace:In}}});Nc=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{As===void 0&&(As=Zo("canvas")),As.width=t.width,As.height=t.height;let i=As.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=As}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Zo("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=_i(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(_i(e[i]/255)*255):e[i]=_i(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Rm=0,Jo=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Rm++}),this.uuid=nr(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(yl(s[o].image)):r.push(yl(s[o]))}else r=yl(s);i.url=r}return e||(t.images[this.uuid]=i),i}};Im=0,wn=class n extends Vi{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=as,s=as,r=$n,o=ls,a=zn,l=xi,c=n.DEFAULT_ANISOTROPY,h=Fi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Im++}),this.uuid=nr(),this.name="",this.source=new Jo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ct(0,0),this.repeat=new Ct(1,1),this.center=new Ct(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new fe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==sd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case rc:t.x=t.x-Math.floor(t.x);break;case as:t.x=t.x<0?0:1;break;case oc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case rc:t.y=t.y-Math.floor(t.y);break;case as:t.y=t.y<0?0:1;break;case oc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};wn.DEFAULT_IMAGE=null;wn.DEFAULT_MAPPING=sd;wn.DEFAULT_ANISOTROPY=1;Be=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],g=l[9],_=l[2],m=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(c+1)/2,x=(d+1)/2,N=(p+1)/2,C=(h+f)/4,R=(u+_)/4,P=(g+m)/4;return v>x&&v>N?v<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(v),s=C/i,r=R/i):x>N?x<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),i=C/s,r=P/s):N<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(N),i=R/r,s=P/r),this.set(i,s,r,e),this}let E=Math.sqrt((m-g)*(m-g)+(u-_)*(u-_)+(f-h)*(f-h));return Math.abs(E)<.001&&(E=1),this.x=(m-g)/E,this.y=(u-_)/E,this.z=(f-h)/E,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Fc=class extends Vi{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Be(0,0,t,e),this.scissorTest=!1,this.viewport=new Be(0,0,t,e);let s={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:$n,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new wn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Jo(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},yi=class extends Fc{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Ko=class extends wn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Sn,this.minFilter=Sn,this.wrapR=as,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},Oc=class extends wn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Sn,this.minFilter=Sn,this.wrapR=as,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Jn=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],f=r[o+0],d=r[o+1],g=r[o+2],_=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=g,t[e+3]=_;return}if(u!==_||l!==f||c!==d||h!==g){let m=1-a,p=l*f+c*d+h*g+u*_,E=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){let N=Math.sqrt(v),C=Math.atan2(N,p*E);m=Math.sin(m*C)/N,a=Math.sin(a*C)/N}let x=a*E;if(l=l*m+f*x,c=c*m+d*x,h=h*m+g*x,u=u*m+_*x,m===1-a){let N=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=N,c*=N,h*=N,u*=N}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return t[e]=a*g+h*u+l*d-c*f,t[e+1]=l*g+h*f+c*u-a*d,t[e+2]=c*g+h*d+a*f-l*u,t[e+3]=h*g-a*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),u=a(r/2),f=l(i/2),d=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"YZX":this._x=f*h*u+c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u-f*d*g;break;case"XZY":this._x=f*h*u-c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=i+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(i>a&&i>u){let d=2*Math.sqrt(1+i-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-i-u);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-i-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ye(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*i+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=o*u+this._w*f,this._x=i*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(uf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(uf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),h=2*(a*e-r*s),u=2*(r*i-o*e);return this.x=e+l*c+o*u-a*h,this.y=i+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return vl.copy(this).projectOnVector(t),this.sub(vl)}reflect(t){return this.sub(vl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ye(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},vl=new H,uf=new Jn,vi=class{constructor(t=new H(1/0,1/0,1/0),e=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Fn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Fn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Fn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Fn):Fn.fromBufferAttribute(r,o),Fn.applyMatrix4(t.matrixWorld),this.expandByPoint(Fn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),_o.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),_o.copy(i.boundingBox)),_o.applyMatrix4(t.matrixWorld),this.union(_o)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Fn),Fn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Mr),xo.subVectors(this.max,Mr),Cs.subVectors(t.a,Mr),Rs.subVectors(t.b,Mr),Is.subVectors(t.c,Mr),Ii.subVectors(Rs,Cs),Pi.subVectors(Is,Rs),Ki.subVectors(Cs,Is);let e=[0,-Ii.z,Ii.y,0,-Pi.z,Pi.y,0,-Ki.z,Ki.y,Ii.z,0,-Ii.x,Pi.z,0,-Pi.x,Ki.z,0,-Ki.x,-Ii.y,Ii.x,0,-Pi.y,Pi.x,0,-Ki.y,Ki.x,0];return!Ml(e,Cs,Rs,Is,xo)||(e=[1,0,0,0,1,0,0,0,1],!Ml(e,Cs,Rs,Is,xo))?!1:(yo.crossVectors(Ii,Pi),e=[yo.x,yo.y,yo.z],Ml(e,Cs,Rs,Is,xo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Fn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Fn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ci[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ci[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ci[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ci[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ci[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ci[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ci[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ci[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ci),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},ci=[new H,new H,new H,new H,new H,new H,new H,new H],Fn=new H,_o=new vi,Cs=new H,Rs=new H,Is=new H,Ii=new H,Pi=new H,Ki=new H,Mr=new H,xo=new H,yo=new H,Qi=new H;Pm=new vi,Sr=new H,Sl=new H,hs=class{constructor(t=new H,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Pm.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Sr.subVectors(t,this.center);let e=Sr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Sr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Sl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Sr.copy(t.center).add(Sl)),this.expandByPoint(Sr.copy(t.center).sub(Sl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},hi=new H,bl=new H,vo=new H,Li=new H,wl=new H,Mo=new H,Tl=new H,Bc=class{constructor(t=new H,e=new H(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,hi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=hi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(hi.copy(this.origin).addScaledVector(this.direction,e),hi.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){bl.copy(t).add(e).multiplyScalar(.5),vo.copy(e).sub(t).normalize(),Li.copy(this.origin).sub(bl);let r=t.distanceTo(e)*.5,o=-this.direction.dot(vo),a=Li.dot(this.direction),l=-Li.dot(vo),c=Li.lengthSq(),h=Math.abs(1-o*o),u,f,d,g;if(h>0)if(u=o*l-a,f=o*a-l,g=r*h,u>=0)if(f>=-g)if(f<=g){let _=1/h;u*=_,f*=_,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(bl).addScaledVector(vo,f),d}intersectSphere(t,e){hi.subVectors(t.center,this.origin);let i=hi.dot(this.direction),s=hi.dot(hi)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(i=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(i=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,hi)!==null}intersectTriangle(t,e,i,s,r){wl.subVectors(e,t),Mo.subVectors(i,t),Tl.crossVectors(wl,Mo);let o=this.direction.dot(Tl),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Li.subVectors(this.origin,t);let l=a*this.direction.dot(Mo.crossVectors(Li,Mo));if(l<0)return null;let c=a*this.direction.dot(wl.cross(Li));if(c<0||l+c>o)return null;let h=-a*Li.dot(Tl);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Le=class n{constructor(t,e,i,s,r,o,a,l,c,h,u,f,d,g,_,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,h,u,f,d,g,_,m)}set(t,e,i,s,r,o,a,l,c,h,u,f,d,g,_,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/Ps.setFromMatrixColumn(t,0).length(),r=1/Ps.setFromMatrixColumn(t,1).length(),o=1/Ps.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,d=o*u,g=a*h,_=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+g*c,e[5]=f-_*c,e[9]=-a*l,e[2]=_-f*c,e[6]=g+d*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*h,d=l*u,g=c*h,_=c*u;e[0]=f+_*a,e[4]=g*a-d,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-g,e[6]=_+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*h,d=l*u,g=c*h,_=c*u;e[0]=f-_*a,e[4]=-o*u,e[8]=g+d*a,e[1]=d+g*a,e[5]=o*h,e[9]=_-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*h,d=o*u,g=a*h,_=a*u;e[0]=l*h,e[4]=g*c-d,e[8]=f*c+_,e[1]=l*u,e[5]=_*c+f,e[9]=d*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,d=o*c,g=a*l,_=a*c;e[0]=l*h,e[4]=_-f*u,e[8]=g*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*u+g,e[10]=f-_*u}else if(t.order==="XZY"){let f=o*l,d=o*c,g=a*l,_=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+_,e[5]=o*h,e[9]=d*u-g,e[2]=g*u-d,e[6]=a*h,e[10]=_*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Lm,t,Dm)}lookAt(t,e,i){let s=this.elements;return yn.subVectors(t,e),yn.lengthSq()===0&&(yn.z=1),yn.normalize(),Di.crossVectors(i,yn),Di.lengthSq()===0&&(Math.abs(i.z)===1?yn.x+=1e-4:yn.z+=1e-4,yn.normalize(),Di.crossVectors(i,yn)),Di.normalize(),So.crossVectors(yn,Di),s[0]=Di.x,s[4]=So.x,s[8]=yn.x,s[1]=Di.y,s[5]=So.y,s[9]=yn.y,s[2]=Di.z,s[6]=So.z,s[10]=yn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],f=i[9],d=i[13],g=i[2],_=i[6],m=i[10],p=i[14],E=i[3],v=i[7],x=i[11],N=i[15],C=s[0],R=s[4],P=s[8],T=s[12],S=s[1],U=s[5],J=s[9],Y=s[13],K=s[2],$=s[6],V=s[10],L=s[14],F=s[3],Q=s[7],ot=s[11],ut=s[15];return r[0]=o*C+a*S+l*K+c*F,r[4]=o*R+a*U+l*$+c*Q,r[8]=o*P+a*J+l*V+c*ot,r[12]=o*T+a*Y+l*L+c*ut,r[1]=h*C+u*S+f*K+d*F,r[5]=h*R+u*U+f*$+d*Q,r[9]=h*P+u*J+f*V+d*ot,r[13]=h*T+u*Y+f*L+d*ut,r[2]=g*C+_*S+m*K+p*F,r[6]=g*R+_*U+m*$+p*Q,r[10]=g*P+_*J+m*V+p*ot,r[14]=g*T+_*Y+m*L+p*ut,r[3]=E*C+v*S+x*K+N*F,r[7]=E*R+v*U+x*$+N*Q,r[11]=E*P+v*J+x*V+N*ot,r[15]=E*T+v*Y+x*L+N*ut,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],g=t[3],_=t[7],m=t[11],p=t[15];return g*(+r*l*u-s*c*u-r*a*f+i*c*f+s*a*d-i*l*d)+_*(+e*l*d-e*c*f+r*o*f-s*o*d+s*c*h-r*l*h)+m*(+e*c*u-e*a*d-r*o*u+i*o*d+r*a*h-i*c*h)+p*(-s*a*h-e*l*u+e*a*f+s*o*u-i*o*f+i*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],g=t[12],_=t[13],m=t[14],p=t[15],E=u*m*c-_*f*c+_*l*d-a*m*d-u*l*p+a*f*p,v=g*f*c-h*m*c-g*l*d+o*m*d+h*l*p-o*f*p,x=h*_*c-g*u*c+g*a*d-o*_*d-h*a*p+o*u*p,N=g*u*l-h*_*l-g*a*f+o*_*f+h*a*m-o*u*m,C=e*E+i*v+s*x+r*N;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/C;return t[0]=E*R,t[1]=(_*f*r-u*m*r-_*s*d+i*m*d+u*s*p-i*f*p)*R,t[2]=(a*m*r-_*l*r+_*s*c-i*m*c-a*s*p+i*l*p)*R,t[3]=(u*l*r-a*f*r-u*s*c+i*f*c+a*s*d-i*l*d)*R,t[4]=v*R,t[5]=(h*m*r-g*f*r+g*s*d-e*m*d-h*s*p+e*f*p)*R,t[6]=(g*l*r-o*m*r-g*s*c+e*m*c+o*s*p-e*l*p)*R,t[7]=(o*f*r-h*l*r+h*s*c-e*f*c-o*s*d+e*l*d)*R,t[8]=x*R,t[9]=(g*u*r-h*_*r-g*i*d+e*_*d+h*i*p-e*u*p)*R,t[10]=(o*_*r-g*a*r+g*i*c-e*_*c-o*i*p+e*a*p)*R,t[11]=(h*a*r-o*u*r-h*i*c+e*u*c+o*i*d-e*a*d)*R,t[12]=N*R,t[13]=(h*_*s-g*u*s+g*i*f-e*_*f-h*i*m+e*u*m)*R,t[14]=(g*a*s-o*_*s-g*i*l+e*_*l+o*i*m-e*a*m)*R,t[15]=(o*u*s-h*a*s+h*i*l-e*u*l-o*i*f+e*a*f)*R,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,f=r*c,d=r*h,g=r*u,_=o*h,m=o*u,p=a*u,E=l*c,v=l*h,x=l*u,N=i.x,C=i.y,R=i.z;return s[0]=(1-(_+p))*N,s[1]=(d+x)*N,s[2]=(g-v)*N,s[3]=0,s[4]=(d-x)*C,s[5]=(1-(f+p))*C,s[6]=(m+E)*C,s[7]=0,s[8]=(g+v)*R,s[9]=(m-E)*R,s[10]=(1-(f+_))*R,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=Ps.set(s[0],s[1],s[2]).length(),o=Ps.set(s[4],s[5],s[6]).length(),a=Ps.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],On.copy(this);let c=1/r,h=1/o,u=1/a;return On.elements[0]*=c,On.elements[1]*=c,On.elements[2]*=c,On.elements[4]*=h,On.elements[5]*=h,On.elements[6]*=h,On.elements[8]*=u,On.elements[9]*=u,On.elements[10]*=u,e.setFromRotationMatrix(On),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=gi){let l=this.elements,c=2*r/(e-t),h=2*r/(i-s),u=(e+t)/(e-t),f=(i+s)/(i-s),d,g;if(a===gi)d=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===$o)d=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=gi){let l=this.elements,c=1/(e-t),h=1/(i-s),u=1/(o-r),f=(e+t)*c,d=(i+s)*h,g,_;if(a===gi)g=(o+r)*u,_=-2*u;else if(a===$o)g=r*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=_,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Ps=new H,On=new Le,Lm=new H(0,0,0),Dm=new H(1,1,1),Di=new H,So=new H,yn=new H,ff=new Le,df=new Jn,Kn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Ye(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ye(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ye(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ye(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ye(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Ye(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return ff.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ff,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return df.setFromEuler(this),this.setFromQuaternion(df,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Kn.DEFAULT_ORDER="XYZ";Qo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Um=0,pf=new H,Ls=new Jn,ui=new Le,bo=new H,br=new H,Nm=new H,Fm=new Jn,mf=new H(1,0,0),gf=new H(0,1,0),_f=new H(0,0,1),xf={type:"added"},Om={type:"removed"},Ds={type:"childadded",child:null},El={type:"childremoved",child:null},rn=class n extends Vi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Um++}),this.uuid=nr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new H,e=new Kn,i=new Jn,s=new H(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Le},normalMatrix:{value:new fe}}),this.matrix=new Le,this.matrixWorld=new Le,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Qo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ls.setFromAxisAngle(t,e),this.quaternion.multiply(Ls),this}rotateOnWorldAxis(t,e){return Ls.setFromAxisAngle(t,e),this.quaternion.premultiply(Ls),this}rotateX(t){return this.rotateOnAxis(mf,t)}rotateY(t){return this.rotateOnAxis(gf,t)}rotateZ(t){return this.rotateOnAxis(_f,t)}translateOnAxis(t,e){return pf.copy(t).applyQuaternion(this.quaternion),this.position.add(pf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(mf,t)}translateY(t){return this.translateOnAxis(gf,t)}translateZ(t){return this.translateOnAxis(_f,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ui.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?bo.copy(t):bo.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),br.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ui.lookAt(br,bo,this.up):ui.lookAt(bo,br,this.up),this.quaternion.setFromRotationMatrix(ui),s&&(ui.extractRotation(s.matrixWorld),Ls.setFromRotationMatrix(ui),this.quaternion.premultiply(Ls.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(xf),Ds.child=t,this.dispatchEvent(Ds),Ds.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Om),El.child=t,this.dispatchEvent(El),El.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ui.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ui.multiply(t.parent.matrixWorld)),t.applyMatrix4(ui),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(xf),Ds.child=t,this.dispatchEvent(Ds),Ds.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(br,t,Nm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(br,Fm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),g=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};rn.DEFAULT_UP=new H(0,1,0);rn.DEFAULT_MATRIX_AUTO_UPDATE=!0;rn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;Bn=new H,fi=new H,Al=new H,di=new H,Us=new H,Ns=new H,yf=new H,Cl=new H,Rl=new H,Il=new H,Pl=new Be,Ll=new Be,Dl=new Be,rs=class n{constructor(t=new H,e=new H,i=new H){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Bn.subVectors(t,e),s.cross(Bn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Bn.subVectors(s,e),fi.subVectors(i,e),Al.subVectors(t,e);let o=Bn.dot(Bn),a=Bn.dot(fi),l=Bn.dot(Al),c=fi.dot(fi),h=fi.dot(Al),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-a*h)*f,g=(o*h-a*l)*f;return r.set(1-d-g,g,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,di)===null?!1:di.x>=0&&di.y>=0&&di.x+di.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,di)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,di.x),l.addScaledVector(o,di.y),l.addScaledVector(a,di.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return Pl.setScalar(0),Ll.setScalar(0),Dl.setScalar(0),Pl.fromBufferAttribute(t,e),Ll.fromBufferAttribute(t,i),Dl.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Pl,r.x),o.addScaledVector(Ll,r.y),o.addScaledVector(Dl,r.z),o}static isFrontFacing(t,e,i,s){return Bn.subVectors(i,e),fi.subVectors(t,e),Bn.cross(fi).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Bn.subVectors(this.c,this.b),fi.subVectors(this.a,this.b),Bn.cross(fi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;Us.subVectors(s,i),Ns.subVectors(r,i),Cl.subVectors(t,i);let l=Us.dot(Cl),c=Ns.dot(Cl);if(l<=0&&c<=0)return e.copy(i);Rl.subVectors(t,s);let h=Us.dot(Rl),u=Ns.dot(Rl);if(h>=0&&u<=h)return e.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(i).addScaledVector(Us,o);Il.subVectors(t,r);let d=Us.dot(Il),g=Ns.dot(Il);if(g>=0&&d<=g)return e.copy(r);let _=d*c-l*g;if(_<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(i).addScaledVector(Ns,a);let m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return yf.subVectors(r,s),a=(u-h)/(u-h+(d-g)),e.copy(s).addScaledVector(yf,a);let p=1/(m+_+f);return o=_*p,a=f*p,e.copy(i).addScaledVector(Us,o).addScaledVector(Ns,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},xd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ui={h:0,s:0,l:0},wo={h:0,s:0,l:0};_e=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=In){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,we.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=we.workingColorSpace){return this.r=t,this.g=e,this.b=i,we.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=we.workingColorSpace){if(t=wm(t,1),e=Ye(e,0,1),i=Ye(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=Ul(o,r,t+1/3),this.g=Ul(o,r,t),this.b=Ul(o,r,t-1/3)}return we.toWorkingColorSpace(this,s),this}setStyle(t,e=In){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=In){let i=xd[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=_i(t.r),this.g=_i(t.g),this.b=_i(t.b),this}copyLinearToSRGB(t){return this.r=Xs(t.r),this.g=Xs(t.g),this.b=Xs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=In){return we.fromWorkingColorSpace(Ke.copy(this),t),Math.round(Ye(Ke.r*255,0,255))*65536+Math.round(Ye(Ke.g*255,0,255))*256+Math.round(Ye(Ke.b*255,0,255))}getHexString(t=In){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=we.workingColorSpace){we.fromWorkingColorSpace(Ke.copy(this),e);let i=Ke.r,s=Ke.g,r=Ke.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=we.workingColorSpace){return we.fromWorkingColorSpace(Ke.copy(this),e),t.r=Ke.r,t.g=Ke.g,t.b=Ke.b,t}getStyle(t=In){we.fromWorkingColorSpace(Ke.copy(this),t);let e=Ke.r,i=Ke.g,s=Ke.b;return t!==In?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Ui),this.setHSL(Ui.h+t,Ui.s+e,Ui.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Ui),t.getHSL(wo);let i=_l(Ui.h,wo.h,e),s=_l(Ui.s,wo.s,e),r=_l(Ui.l,wo.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ke=new _e;_e.NAMES=xd;Bm=0,us=class extends Vi{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Bm++}),this.uuid=nr(),this.name="",this.blending=Gs,this.side=zi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=$l,this.blendDst=Zl,this.blendEquation=ss,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new _e(0,0,0),this.blendAlpha=0,this.depthFunc=Ys,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ef,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Es,this.stencilZFail=Es,this.stencilZPass=Es,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Gs&&(i.blending=this.blending),this.side!==zi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==$l&&(i.blendSrc=this.blendSrc),this.blendDst!==Zl&&(i.blendDst=this.blendDst),this.blendEquation!==ss&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Ys&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ef&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Es&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Es&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Es&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},fs=class extends us{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new _e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Kn,this.combine=_h,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},ke=new H,To=new Ct,bn=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=nf,this.updateRanges=[],this.gpuType=Zn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)To.fromBufferAttribute(this,e),To.applyMatrix3(t),this.setXY(e,To.x,To.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)ke.fromBufferAttribute(this,e),ke.applyMatrix3(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)ke.fromBufferAttribute(this,e),ke.applyMatrix4(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)ke.fromBufferAttribute(this,e),ke.applyNormalMatrix(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)ke.fromBufferAttribute(this,e),ke.transformDirection(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=vr(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=dn(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=vr(e,this.array)),e}setX(t,e){return this.normalized&&(e=dn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=vr(e,this.array)),e}setY(t,e){return this.normalized&&(e=dn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=vr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=dn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=vr(e,this.array)),e}setW(t,e){return this.normalized&&(e=dn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=dn(e,this.array),i=dn(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=dn(e,this.array),i=dn(i,this.array),s=dn(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=dn(e,this.array),i=dn(i,this.array),s=dn(s,this.array),r=dn(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==nf&&(t.usage=this.usage),t}},jo=class extends bn{constructor(t,e,i){super(new Uint16Array(t),e,i)}},ta=class extends bn{constructor(t,e,i){super(new Uint32Array(t),e,i)}},Ee=class extends bn{constructor(t,e,i){super(new Float32Array(t),e,i)}},km=0,Rn=new Le,Nl=new rn,Fs=new H,vn=new vi,wr=new vi,Xe=new H,on=class n extends Vi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:km++}),this.uuid=nr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(_d(t)?ta:jo)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new fe().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Rn.makeRotationFromQuaternion(t),this.applyMatrix4(Rn),this}rotateX(t){return Rn.makeRotationX(t),this.applyMatrix4(Rn),this}rotateY(t){return Rn.makeRotationY(t),this.applyMatrix4(Rn),this}rotateZ(t){return Rn.makeRotationZ(t),this.applyMatrix4(Rn),this}translate(t,e,i){return Rn.makeTranslation(t,e,i),this.applyMatrix4(Rn),this}scale(t,e,i){return Rn.makeScale(t,e,i),this.applyMatrix4(Rn),this}lookAt(t){return Nl.lookAt(t),Nl.updateMatrix(),this.applyMatrix4(Nl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Fs).negate(),this.translate(Fs.x,Fs.y,Fs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ee(i,3))}else{for(let i=0,s=e.count;i<s;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new vi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];vn.setFromBufferAttribute(r),this.morphTargetsRelative?(Xe.addVectors(this.boundingBox.min,vn.min),this.boundingBox.expandByPoint(Xe),Xe.addVectors(this.boundingBox.max,vn.max),this.boundingBox.expandByPoint(Xe)):(this.boundingBox.expandByPoint(vn.min),this.boundingBox.expandByPoint(vn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new hs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(t){let i=this.boundingSphere.center;if(vn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];wr.setFromBufferAttribute(a),this.morphTargetsRelative?(Xe.addVectors(vn.min,wr.min),vn.expandByPoint(Xe),Xe.addVectors(vn.max,wr.max),vn.expandByPoint(Xe)):(vn.expandByPoint(wr.min),vn.expandByPoint(wr.max))}vn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)Xe.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Xe));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Xe.fromBufferAttribute(a,c),l&&(Fs.fromBufferAttribute(t,c),Xe.add(Fs)),s=Math.max(s,i.distanceToSquared(Xe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new bn(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let P=0;P<i.count;P++)a[P]=new H,l[P]=new H;let c=new H,h=new H,u=new H,f=new Ct,d=new Ct,g=new Ct,_=new H,m=new H;function p(P,T,S){c.fromBufferAttribute(i,P),h.fromBufferAttribute(i,T),u.fromBufferAttribute(i,S),f.fromBufferAttribute(r,P),d.fromBufferAttribute(r,T),g.fromBufferAttribute(r,S),h.sub(c),u.sub(c),d.sub(f),g.sub(f);let U=1/(d.x*g.y-g.x*d.y);isFinite(U)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(U),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(U),a[P].add(_),a[T].add(_),a[S].add(_),l[P].add(m),l[T].add(m),l[S].add(m))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let P=0,T=E.length;P<T;++P){let S=E[P],U=S.start,J=S.count;for(let Y=U,K=U+J;Y<K;Y+=3)p(t.getX(Y+0),t.getX(Y+1),t.getX(Y+2))}let v=new H,x=new H,N=new H,C=new H;function R(P){N.fromBufferAttribute(s,P),C.copy(N);let T=a[P];v.copy(T),v.sub(N.multiplyScalar(N.dot(T))).normalize(),x.crossVectors(C,T);let U=x.dot(l[P])<0?-1:1;o.setXYZW(P,v.x,v.y,v.z,U)}for(let P=0,T=E.length;P<T;++P){let S=E[P],U=S.start,J=S.count;for(let Y=U,K=U+J;Y<K;Y+=3)R(t.getX(Y+0)),R(t.getX(Y+1)),R(t.getX(Y+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new bn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let s=new H,r=new H,o=new H,a=new H,l=new H,c=new H,h=new H,u=new H;if(t)for(let f=0,d=t.count;f<d;f+=3){let g=t.getX(f+0),_=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,m),a.add(h),l.add(h),c.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Xe.fromBufferAttribute(t,e),Xe.normalize(),t.setXYZ(e,Xe.x,Xe.y,Xe.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),d=0,g=0;for(let _=0,m=l.length;_<m;_++){a.isInterleavedBufferAttribute?d=l[_]*a.data.stride+a.offset:d=l[_]*h;for(let p=0;p<h;p++)f[g++]=c[d++]}return new bn(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=t(f,i);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},vf=new Le,ji=new Bc,Eo=new hs,Mf=new H,Ao=new H,Co=new H,Ro=new H,Fl=new H,Io=new H,Sf=new H,Po=new H,Qe=class extends rn{constructor(t=new on,e=new fs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Io.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(Fl.fromBufferAttribute(u,t),o?Io.addScaledVector(Fl,h):Io.addScaledVector(Fl.sub(e),h))}e.add(Io)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Eo.copy(i.boundingSphere),Eo.applyMatrix4(r),ji.copy(t.ray).recast(t.near),!(Eo.containsPoint(ji.origin)===!1&&(ji.intersectSphere(Eo,Mf)===null||ji.origin.distanceToSquared(Mf)>(t.far-t.near)**2))&&(vf.copy(r).invert(),ji.copy(t.ray).applyMatrix4(vf),!(i.boundingBox!==null&&ji.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,ji)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=f.length;g<_;g++){let m=f[g],p=o[m.materialIndex],E=Math.max(m.start,d.start),v=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let x=E,N=v;x<N;x+=3){let C=a.getX(x),R=a.getX(x+1),P=a.getX(x+2);s=Lo(this,p,t,i,c,h,u,C,R,P),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let m=g,p=_;m<p;m+=3){let E=a.getX(m),v=a.getX(m+1),x=a.getX(m+2);s=Lo(this,o,t,i,c,h,u,E,v,x),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,_=f.length;g<_;g++){let m=f[g],p=o[m.materialIndex],E=Math.max(m.start,d.start),v=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let x=E,N=v;x<N;x+=3){let C=x,R=x+1,P=x+2;s=Lo(this,p,t,i,c,h,u,C,R,P),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),_=Math.min(l.count,d.start+d.count);for(let m=g,p=_;m<p;m+=3){let E=m,v=m+1,x=m+2;s=Lo(this,o,t,i,c,h,u,E,v,x),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};Vn=class n extends on{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,d=0;g("z","y","x",-1,-1,i,e,t,o,r,0),g("z","y","x",1,-1,i,e,-t,o,r,1),g("x","z","y",1,1,t,i,e,s,o,2),g("x","z","y",1,-1,t,i,-e,s,o,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Ee(c,3)),this.setAttribute("normal",new Ee(h,3)),this.setAttribute("uv",new Ee(u,2));function g(_,m,p,E,v,x,N,C,R,P,T){let S=x/R,U=N/P,J=x/2,Y=N/2,K=C/2,$=R+1,V=P+1,L=0,F=0,Q=new H;for(let ot=0;ot<V;ot++){let ut=ot*U-Y;for(let bt=0;bt<$;bt++){let $t=bt*S-J;Q[_]=$t*E,Q[m]=ut*v,Q[p]=K,c.push(Q.x,Q.y,Q.z),Q[_]=0,Q[m]=0,Q[p]=C>0?1:-1,h.push(Q.x,Q.y,Q.z),u.push(bt/R),u.push(1-ot/P),L+=1}}for(let ot=0;ot<P;ot++)for(let ut=0;ut<R;ut++){let bt=f+ut+$*ot,$t=f+ut+$*(ot+1),et=f+(ut+1)+$*(ot+1),mt=f+(ut+1)+$*ot;l.push(bt,$t,mt),l.push($t,et,mt),F+=6}a.addGroup(d,F,T),d+=F,f+=L}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};Hm={clone:Qs,merge:sn},Gm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Wm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Qn=class extends us{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Gm,this.fragmentShader=Wm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Qs(t.uniforms),this.uniformsGroups=Vm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},ea=class extends rn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Le,this.projectionMatrix=new Le,this.projectionMatrixInverse=new Le,this.coordinateSystem=gi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ni=new H,bf=new Ct,wf=new Ct,Mn=class extends ea{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Uc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(gl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Uc*2*Math.atan(Math.tan(gl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Ni.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ni.x,Ni.y).multiplyScalar(-t/Ni.z),Ni.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ni.x,Ni.y).multiplyScalar(-t/Ni.z)}getViewSize(t,e){return this.getViewBounds(t,bf,wf),e.subVectors(wf,bf)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(gl*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Os=-90,Bs=1,kc=class extends rn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Mn(Os,Bs,t,e);s.layers=this.layers,this.add(s);let r=new Mn(Os,Bs,t,e);r.layers=this.layers,this.add(r);let o=new Mn(Os,Bs,t,e);o.layers=this.layers,this.add(o);let a=new Mn(Os,Bs,t,e);a.layers=this.layers,this.add(a);let l=new Mn(Os,Bs,t,e);l.layers=this.layers,this.add(l);let c=new Mn(Os,Bs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===gi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===$o)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=_,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},na=class extends wn{constructor(t,e,i,s,r,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:$s,super(t,e,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},zc=class extends yi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new na(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:$n}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Vn(5,5,5),r=new Qn({name:"CubemapFromEquirect",uniforms:Qs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:pn,blending:Bi});r.uniforms.tEquirect.value=e;let o=new Qe(s,r),a=e.minFilter;return e.minFilter===ls&&(e.minFilter=$n),new kc(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,i,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},Ol=new H,Xm=new H,qm=new fe,mi=class{constructor(t=new H(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Ol.subVectors(i,e).cross(Xm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(Ol),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||qm.getNormalMatrix(t),s=this.coplanarPoint(Ol).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},ts=new hs,Do=new H,Ur=class{constructor(t=new mi,e=new mi,i=new mi,s=new mi,r=new mi,o=new mi){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=gi){let i=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],u=s[6],f=s[7],d=s[8],g=s[9],_=s[10],m=s[11],p=s[12],E=s[13],v=s[14],x=s[15];if(i[0].setComponents(l-r,f-c,m-d,x-p).normalize(),i[1].setComponents(l+r,f+c,m+d,x+p).normalize(),i[2].setComponents(l+o,f+h,m+g,x+E).normalize(),i[3].setComponents(l-o,f-h,m-g,x-E).normalize(),i[4].setComponents(l-a,f-u,m-_,x-v).normalize(),e===gi)i[5].setComponents(l+a,f+u,m+_,x+v).normalize();else if(e===$o)i[5].setComponents(a,u,_,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ts.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ts.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ts)}intersectsSprite(t){return ts.center.set(0,0,0),ts.radius=.7071067811865476,ts.applyMatrix4(t.matrixWorld),this.intersectsSphere(ts)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Do.x=s.normal.x>0?t.max.x:t.min.x,Do.y=s.normal.y>0?t.max.y:t.min.y,Do.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Do)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};ia=class n extends on{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,u=t/a,f=e/l,d=[],g=[],_=[],m=[];for(let p=0;p<h;p++){let E=p*f-o;for(let v=0;v<c;v++){let x=v*u-r;g.push(x,-E,0),_.push(0,0,1),m.push(v/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let E=0;E<a;E++){let v=E+c*p,x=E+c*(p+1),N=E+1+c*(p+1),C=E+1+c*p;d.push(v,x,C),d.push(x,N,C)}this.setIndex(d),this.setAttribute("position",new Ee(g,3)),this.setAttribute("normal",new Ee(_,3)),this.setAttribute("uv",new Ee(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},$m=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Zm=`#ifdef USE_ALPHAHASH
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
#endif`,Jm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Km=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Qm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,jm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,tg=`#ifdef USE_AOMAP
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
#endif`,eg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ng=`#ifdef USE_BATCHING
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
#endif`,ig=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,sg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,rg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,og=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ag=`#ifdef USE_IRIDESCENCE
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
#endif`,lg=`#ifdef USE_BUMPMAP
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
#endif`,cg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,hg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ug=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,fg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,dg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,pg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,mg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,gg=`#if defined( USE_COLOR_ALPHA )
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
#endif`,_g=`#define PI 3.141592653589793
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
} // validated`,xg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,yg=`vec3 transformedNormal = objectNormal;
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
#endif`,vg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Mg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Sg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,bg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,wg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Tg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Eg=`#ifdef USE_ENVMAP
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
#endif`,Ag=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Cg=`#ifdef USE_ENVMAP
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
#endif`,Rg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ig=`#ifdef USE_ENVMAP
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
#endif`,Pg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Lg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Dg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ug=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ng=`#ifdef USE_GRADIENTMAP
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
}`,Fg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Og=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Bg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,kg=`uniform bool receiveShadow;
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
#endif`,zg=`#ifdef USE_ENVMAP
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
#endif`,Vg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Hg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Gg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Wg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Xg=`PhysicalMaterial material;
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
#endif`,qg=`struct PhysicalMaterial {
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
}`,Yg=`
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
#endif`,$g=`#if defined( RE_IndirectDiffuse )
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
#endif`,Zg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Jg=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Kg=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Qg=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jg=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,t0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,e0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,n0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,i0=`#if defined( USE_POINTS_UV )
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
#endif`,s0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,r0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,o0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,a0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,l0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,c0=`#ifdef USE_MORPHTARGETS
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
#endif`,h0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,u0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,f0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,d0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,p0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,m0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,g0=`#ifdef USE_NORMALMAP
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
#endif`,_0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,x0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,y0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,v0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,M0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,S0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,b0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,w0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,T0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,E0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,A0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,C0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,R0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,I0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,P0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,L0=`float getShadowMask() {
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
}`,D0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,U0=`#ifdef USE_SKINNING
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
#endif`,N0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,F0=`#ifdef USE_SKINNING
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
#endif`,O0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,B0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,k0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,z0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,V0=`#ifdef USE_TRANSMISSION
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
#endif`,H0=`#ifdef USE_TRANSMISSION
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
#endif`,G0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,W0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,X0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,q0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Y0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,$0=`uniform sampler2D t2D;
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
}`,Z0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,J0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,K0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Q0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,j0=`#include <common>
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
}`,t_=`#if DEPTH_PACKING == 3200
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
}`,e_=`#define DISTANCE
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
}`,n_=`#define DISTANCE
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
}`,i_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,s_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,r_=`uniform float scale;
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
}`,o_=`uniform vec3 diffuse;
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
}`,a_=`#include <common>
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
}`,l_=`uniform vec3 diffuse;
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
}`,c_=`#define LAMBERT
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
}`,h_=`#define LAMBERT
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
}`,u_=`#define MATCAP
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
}`,f_=`#define MATCAP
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
}`,d_=`#define NORMAL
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
}`,p_=`#define NORMAL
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
}`,m_=`#define PHONG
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
}`,g_=`#define PHONG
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
}`,__=`#define STANDARD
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
}`,x_=`#define STANDARD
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
}`,y_=`#define TOON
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
}`,v_=`#define TOON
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
}`,M_=`uniform float size;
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
}`,S_=`uniform vec3 diffuse;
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
}`,b_=`#include <common>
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
}`,w_=`uniform vec3 color;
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
}`,T_=`uniform float rotation;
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
}`,E_=`uniform vec3 diffuse;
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
}`,de={alphahash_fragment:$m,alphahash_pars_fragment:Zm,alphamap_fragment:Jm,alphamap_pars_fragment:Km,alphatest_fragment:Qm,alphatest_pars_fragment:jm,aomap_fragment:tg,aomap_pars_fragment:eg,batching_pars_vertex:ng,batching_vertex:ig,begin_vertex:sg,beginnormal_vertex:rg,bsdfs:og,iridescence_fragment:ag,bumpmap_pars_fragment:lg,clipping_planes_fragment:cg,clipping_planes_pars_fragment:hg,clipping_planes_pars_vertex:ug,clipping_planes_vertex:fg,color_fragment:dg,color_pars_fragment:pg,color_pars_vertex:mg,color_vertex:gg,common:_g,cube_uv_reflection_fragment:xg,defaultnormal_vertex:yg,displacementmap_pars_vertex:vg,displacementmap_vertex:Mg,emissivemap_fragment:Sg,emissivemap_pars_fragment:bg,colorspace_fragment:wg,colorspace_pars_fragment:Tg,envmap_fragment:Eg,envmap_common_pars_fragment:Ag,envmap_pars_fragment:Cg,envmap_pars_vertex:Rg,envmap_physical_pars_fragment:zg,envmap_vertex:Ig,fog_vertex:Pg,fog_pars_vertex:Lg,fog_fragment:Dg,fog_pars_fragment:Ug,gradientmap_pars_fragment:Ng,lightmap_pars_fragment:Fg,lights_lambert_fragment:Og,lights_lambert_pars_fragment:Bg,lights_pars_begin:kg,lights_toon_fragment:Vg,lights_toon_pars_fragment:Hg,lights_phong_fragment:Gg,lights_phong_pars_fragment:Wg,lights_physical_fragment:Xg,lights_physical_pars_fragment:qg,lights_fragment_begin:Yg,lights_fragment_maps:$g,lights_fragment_end:Zg,logdepthbuf_fragment:Jg,logdepthbuf_pars_fragment:Kg,logdepthbuf_pars_vertex:Qg,logdepthbuf_vertex:jg,map_fragment:t0,map_pars_fragment:e0,map_particle_fragment:n0,map_particle_pars_fragment:i0,metalnessmap_fragment:s0,metalnessmap_pars_fragment:r0,morphinstance_vertex:o0,morphcolor_vertex:a0,morphnormal_vertex:l0,morphtarget_pars_vertex:c0,morphtarget_vertex:h0,normal_fragment_begin:u0,normal_fragment_maps:f0,normal_pars_fragment:d0,normal_pars_vertex:p0,normal_vertex:m0,normalmap_pars_fragment:g0,clearcoat_normal_fragment_begin:_0,clearcoat_normal_fragment_maps:x0,clearcoat_pars_fragment:y0,iridescence_pars_fragment:v0,opaque_fragment:M0,packing:S0,premultiplied_alpha_fragment:b0,project_vertex:w0,dithering_fragment:T0,dithering_pars_fragment:E0,roughnessmap_fragment:A0,roughnessmap_pars_fragment:C0,shadowmap_pars_fragment:R0,shadowmap_pars_vertex:I0,shadowmap_vertex:P0,shadowmask_pars_fragment:L0,skinbase_vertex:D0,skinning_pars_vertex:U0,skinning_vertex:N0,skinnormal_vertex:F0,specularmap_fragment:O0,specularmap_pars_fragment:B0,tonemapping_fragment:k0,tonemapping_pars_fragment:z0,transmission_fragment:V0,transmission_pars_fragment:H0,uv_pars_fragment:G0,uv_pars_vertex:W0,uv_vertex:X0,worldpos_vertex:q0,background_vert:Y0,background_frag:$0,backgroundCube_vert:Z0,backgroundCube_frag:J0,cube_vert:K0,cube_frag:Q0,depth_vert:j0,depth_frag:t_,distanceRGBA_vert:e_,distanceRGBA_frag:n_,equirect_vert:i_,equirect_frag:s_,linedashed_vert:r_,linedashed_frag:o_,meshbasic_vert:a_,meshbasic_frag:l_,meshlambert_vert:c_,meshlambert_frag:h_,meshmatcap_vert:u_,meshmatcap_frag:f_,meshnormal_vert:d_,meshnormal_frag:p_,meshphong_vert:m_,meshphong_frag:g_,meshphysical_vert:__,meshphysical_frag:x_,meshtoon_vert:y_,meshtoon_frag:v_,points_vert:M_,points_frag:S_,shadow_vert:b_,shadow_frag:w_,sprite_vert:T_,sprite_frag:E_},Lt={common:{diffuse:{value:new _e(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new fe},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new fe}},envmap:{envMap:{value:null},envMapRotation:{value:new fe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new fe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new fe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new fe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new fe},normalScale:{value:new Ct(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new fe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new fe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new fe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new fe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new _e(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new _e(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0},uvTransform:{value:new fe}},sprite:{diffuse:{value:new _e(16777215)},opacity:{value:1},center:{value:new Ct(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new fe},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0}}},Yn={basic:{uniforms:sn([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.fog]),vertexShader:de.meshbasic_vert,fragmentShader:de.meshbasic_frag},lambert:{uniforms:sn([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,Lt.lights,{emissive:{value:new _e(0)}}]),vertexShader:de.meshlambert_vert,fragmentShader:de.meshlambert_frag},phong:{uniforms:sn([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,Lt.lights,{emissive:{value:new _e(0)},specular:{value:new _e(1118481)},shininess:{value:30}}]),vertexShader:de.meshphong_vert,fragmentShader:de.meshphong_frag},standard:{uniforms:sn([Lt.common,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.roughnessmap,Lt.metalnessmap,Lt.fog,Lt.lights,{emissive:{value:new _e(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:de.meshphysical_vert,fragmentShader:de.meshphysical_frag},toon:{uniforms:sn([Lt.common,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.gradientmap,Lt.fog,Lt.lights,{emissive:{value:new _e(0)}}]),vertexShader:de.meshtoon_vert,fragmentShader:de.meshtoon_frag},matcap:{uniforms:sn([Lt.common,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,{matcap:{value:null}}]),vertexShader:de.meshmatcap_vert,fragmentShader:de.meshmatcap_frag},points:{uniforms:sn([Lt.points,Lt.fog]),vertexShader:de.points_vert,fragmentShader:de.points_frag},dashed:{uniforms:sn([Lt.common,Lt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:de.linedashed_vert,fragmentShader:de.linedashed_frag},depth:{uniforms:sn([Lt.common,Lt.displacementmap]),vertexShader:de.depth_vert,fragmentShader:de.depth_frag},normal:{uniforms:sn([Lt.common,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,{opacity:{value:1}}]),vertexShader:de.meshnormal_vert,fragmentShader:de.meshnormal_frag},sprite:{uniforms:sn([Lt.sprite,Lt.fog]),vertexShader:de.sprite_vert,fragmentShader:de.sprite_frag},background:{uniforms:{uvTransform:{value:new fe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:de.background_vert,fragmentShader:de.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new fe}},vertexShader:de.backgroundCube_vert,fragmentShader:de.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:de.cube_vert,fragmentShader:de.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:de.equirect_vert,fragmentShader:de.equirect_frag},distanceRGBA:{uniforms:sn([Lt.common,Lt.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:de.distanceRGBA_vert,fragmentShader:de.distanceRGBA_frag},shadow:{uniforms:sn([Lt.lights,Lt.fog,{color:{value:new _e(0)},opacity:{value:1}}]),vertexShader:de.shadow_vert,fragmentShader:de.shadow_frag}};Yn.physical={uniforms:sn([Yn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new fe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new fe},clearcoatNormalScale:{value:new Ct(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new fe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new fe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new fe},sheen:{value:0},sheenColor:{value:new _e(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new fe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new fe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new fe},transmissionSamplerSize:{value:new Ct},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new fe},attenuationDistance:{value:0},attenuationColor:{value:new _e(0)},specularColor:{value:new _e(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new fe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new fe},anisotropyVector:{value:new Ct},anisotropyMap:{value:null},anisotropyMapTransform:{value:new fe}}]),vertexShader:de.meshphysical_vert,fragmentShader:de.meshphysical_frag};Uo={r:0,b:0,g:0},es=new Kn,A_=new Le;js=class extends ea{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Vs=4,Tf=[.125,.215,.35,.446,.526,.582],os=20,Bl=new js,Ef=new _e,kl=null,zl=0,Vl=0,Hl=!1,is=(1+Math.sqrt(5))/2,ks=1/is,Af=[new H(-is,ks,0),new H(is,ks,0),new H(-ks,0,is),new H(ks,0,is),new H(0,is,-ks),new H(0,is,ks),new H(-1,1,-1),new H(1,1,-1),new H(-1,1,1),new H(1,1,1)],sa=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){kl=this._renderer.getRenderTarget(),zl=this._renderer.getActiveCubeFace(),Vl=this._renderer.getActiveMipmapLevel(),Hl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=If(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Rf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(kl,zl,Vl),this._renderer.xr.enabled=Hl,t.scissorTest=!1,No(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===$s||t.mapping===Zs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),kl=this._renderer.getRenderTarget(),zl=this._renderer.getActiveCubeFace(),Vl=this._renderer.getActiveMipmapLevel(),Hl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:$n,minFilter:$n,generateMipmaps:!1,type:Wr,format:zn,colorSpace:er,depthBuffer:!1},s=Cf(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Cf(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=U_(r)),this._blurMaterial=N_(r,t,e)}return s}_compileMaterial(t){let e=new Qe(this._lodPlanes[0],t);this._renderer.compile(e,Bl)}_sceneToCubeUV(t,e,i,s){let a=new Mn(90,1,e,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(Ef),h.toneMapping=ki,h.autoClear=!1;let d=new fs({name:"PMREM.Background",side:pn,depthWrite:!1,depthTest:!1}),g=new Qe(new Vn,d),_=!1,m=t.background;m?m.isColor&&(d.color.copy(m),t.background=null,_=!0):(d.color.copy(Ef),_=!0);for(let p=0;p<6;p++){let E=p%3;E===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):E===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));let v=this._cubeSize;No(s,E*v,p>2?v:0,v,v),h.setRenderTarget(s),_&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===$s||t.mapping===Zs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=If()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Rf());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Qe(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;No(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,Bl)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Af[(s-r-1)%Af.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Qe(this._lodPlanes[s],c),f=c.uniforms,d=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*os-1),_=r/g,m=isFinite(r)?1+Math.floor(h*_):os;m>os&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${os}`);let p=[],E=0;for(let R=0;R<os;++R){let P=R/_,T=Math.exp(-P*P/2);p.push(T),R===0?E+=T:R<m&&(E+=2*T)}for(let R=0;R<p.length;R++)p[R]=p[R]/E;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:v}=this;f.dTheta.value=g,f.mipInt.value=v-i;let x=this._sizeLods[s],N=3*x*(s>v-Vs?s-v+Vs:0),C=4*(this._cubeSize-x);No(e,N,C,3*x,2*x),l.setRenderTarget(e),l.render(u,Bl)}};ra=class extends wn{constructor(t,e,i,s,r,o,a,l,c,h=Ws){if(h!==Ws&&h!==Ks)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===Ws&&(i=cs),i===void 0&&h===Ks&&(i=Js),super(null,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Sn,this.minFilter=l!==void 0?l:Sn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Md=new wn,Pf=new ra(1,1),Sd=new Ko,bd=new Oc,wd=new na,Lf=[],Df=[],Uf=new Float32Array(16),Nf=new Float32Array(9),Ff=new Float32Array(4);Vc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=lx(e.type)}},Hc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Cx(e.type)}},Gc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},Gl=/(\w+)(\])?(\[|\.)?/g;qs=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);Rx(r,o,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};Ix=37297,Px=0;kf=new fe;Fo=new H;zx=/^[ \t]*#include +<([\w\d./]+)>/gm;Vx=new Map;Gx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;Kx=0,Xc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new qc(t),e.set(t,i)),i}},qc=class{constructor(t){this.id=Kx++,this.code=t,this.usedTimes=0}};sy=0;Yc=class extends us{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=pm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},$c=class extends us{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},ly=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,cy=`uniform sampler2D shadow_pass;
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
}`;uy={[Jl]:Kl,[Ql]:ec,[jl]:nc,[Ys]:tc,[Kl]:Jl,[ec]:Ql,[nc]:jl,[tc]:Ys};Zc=class extends Mn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Oi=class extends rn{constructor(){super(),this.isGroup=!0,this.type="Group"}},gy={type:"move"},Rr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Oi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Oi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Oi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let _ of t.hand.values()){let m=e.getJointPose(_,i),p=this._getHandJoint(c,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(gy)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Oi;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},_y=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,xy=`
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

}`,Jc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){let s=new wn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Qn({vertexShader:_y,fragmentShader:xy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Qe(new ia(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Kc=class extends Vi{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,g=null,_=new Jc,m=e.getContextAttributes(),p=null,E=null,v=[],x=[],N=new Ct,C=null,R=new Mn;R.viewport=new Be;let P=new Mn;P.viewport=new Be;let T=[R,P],S=new Zc,U=null,J=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(et){let mt=v[et];return mt===void 0&&(mt=new Rr,v[et]=mt),mt.getTargetRaySpace()},this.getControllerGrip=function(et){let mt=v[et];return mt===void 0&&(mt=new Rr,v[et]=mt),mt.getGripSpace()},this.getHand=function(et){let mt=v[et];return mt===void 0&&(mt=new Rr,v[et]=mt),mt.getHandSpace()};function Y(et){let mt=x.indexOf(et.inputSource);if(mt===-1)return;let Ft=v[mt];Ft!==void 0&&(Ft.update(et.inputSource,et.frame,c||o),Ft.dispatchEvent({type:et.type,data:et.inputSource}))}function K(){s.removeEventListener("select",Y),s.removeEventListener("selectstart",Y),s.removeEventListener("selectend",Y),s.removeEventListener("squeeze",Y),s.removeEventListener("squeezestart",Y),s.removeEventListener("squeezeend",Y),s.removeEventListener("end",K),s.removeEventListener("inputsourceschange",$);for(let et=0;et<v.length;et++){let mt=x[et];mt!==null&&(x[et]=null,v[et].disconnect(mt))}U=null,J=null,_.reset(),t.setRenderTarget(p),d=null,f=null,u=null,s=null,E=null,$t.stop(),i.isPresenting=!1,t.setPixelRatio(C),t.setSize(N.width,N.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(et){r=et,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(et){a=et,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(et){c=et},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(et){if(s=et,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",Y),s.addEventListener("selectstart",Y),s.addEventListener("selectend",Y),s.addEventListener("squeeze",Y),s.addEventListener("squeezestart",Y),s.addEventListener("squeezeend",Y),s.addEventListener("end",K),s.addEventListener("inputsourceschange",$),m.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(N),s.renderState.layers===void 0){let mt={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,mt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),E=new yi(d.framebufferWidth,d.framebufferHeight,{format:zn,type:xi,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let mt=null,Ft=null,yt=null;m.depth&&(yt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,mt=m.stencil?Ks:Ws,Ft=m.stencil?Js:cs);let zt={colorFormat:e.RGBA8,depthFormat:yt,scaleFactor:r};u=new XRWebGLBinding(s,e),f=u.createProjectionLayer(zt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),E=new yi(f.textureWidth,f.textureHeight,{format:zn,type:xi,depthTexture:new ra(f.textureWidth,f.textureHeight,Ft,void 0,void 0,void 0,void 0,void 0,void 0,mt),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),$t.setContext(s),$t.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function $(et){for(let mt=0;mt<et.removed.length;mt++){let Ft=et.removed[mt],yt=x.indexOf(Ft);yt>=0&&(x[yt]=null,v[yt].disconnect(Ft))}for(let mt=0;mt<et.added.length;mt++){let Ft=et.added[mt],yt=x.indexOf(Ft);if(yt===-1){for(let ne=0;ne<v.length;ne++)if(ne>=x.length){x.push(Ft),yt=ne;break}else if(x[ne]===null){x[ne]=Ft,yt=ne;break}if(yt===-1)break}let zt=v[yt];zt&&zt.connect(Ft)}}let V=new H,L=new H;function F(et,mt,Ft){V.setFromMatrixPosition(mt.matrixWorld),L.setFromMatrixPosition(Ft.matrixWorld);let yt=V.distanceTo(L),zt=mt.projectionMatrix.elements,ne=Ft.projectionMatrix.elements,ee=zt[14]/(zt[10]-1),ue=zt[14]/(zt[10]+1),pt=(zt[9]+1)/zt[5],St=(zt[9]-1)/zt[5],D=(zt[8]-1)/zt[0],Zt=(ne[8]+1)/ne[0],xt=ee*D,Vt=ee*Zt,lt=yt/(-D+Zt),Ot=lt*-D;if(mt.matrixWorld.decompose(et.position,et.quaternion,et.scale),et.translateX(Ot),et.translateZ(lt),et.matrixWorld.compose(et.position,et.quaternion,et.scale),et.matrixWorldInverse.copy(et.matrixWorld).invert(),zt[10]===-1)et.projectionMatrix.copy(mt.projectionMatrix),et.projectionMatrixInverse.copy(mt.projectionMatrixInverse);else{let ht=ee+lt,A=ue+lt,M=xt-Ot,q=Vt+(yt-Ot),rt=pt*ue/A*ht,ct=St*ue/A*ht;et.projectionMatrix.makePerspective(M,q,rt,ct,ht,A),et.projectionMatrixInverse.copy(et.projectionMatrix).invert()}}function Q(et,mt){mt===null?et.matrixWorld.copy(et.matrix):et.matrixWorld.multiplyMatrices(mt.matrixWorld,et.matrix),et.matrixWorldInverse.copy(et.matrixWorld).invert()}this.updateCamera=function(et){if(s===null)return;let mt=et.near,Ft=et.far;_.texture!==null&&(_.depthNear>0&&(mt=_.depthNear),_.depthFar>0&&(Ft=_.depthFar)),S.near=P.near=R.near=mt,S.far=P.far=R.far=Ft,(U!==S.near||J!==S.far)&&(s.updateRenderState({depthNear:S.near,depthFar:S.far}),U=S.near,J=S.far),R.layers.mask=et.layers.mask|2,P.layers.mask=et.layers.mask|4,S.layers.mask=R.layers.mask|P.layers.mask;let yt=et.parent,zt=S.cameras;Q(S,yt);for(let ne=0;ne<zt.length;ne++)Q(zt[ne],yt);zt.length===2?F(S,R,P):S.projectionMatrix.copy(R.projectionMatrix),ot(et,S,yt)};function ot(et,mt,Ft){Ft===null?et.matrix.copy(mt.matrixWorld):(et.matrix.copy(Ft.matrixWorld),et.matrix.invert(),et.matrix.multiply(mt.matrixWorld)),et.matrix.decompose(et.position,et.quaternion,et.scale),et.updateMatrixWorld(!0),et.projectionMatrix.copy(mt.projectionMatrix),et.projectionMatrixInverse.copy(mt.projectionMatrixInverse),et.isPerspectiveCamera&&(et.fov=Uc*2*Math.atan(1/et.projectionMatrix.elements[5]),et.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(et){l=et,f!==null&&(f.fixedFoveation=et),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=et)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(S)};let ut=null;function bt(et,mt){if(h=mt.getViewerPose(c||o),g=mt,h!==null){let Ft=h.views;d!==null&&(t.setRenderTargetFramebuffer(E,d.framebuffer),t.setRenderTarget(E));let yt=!1;Ft.length!==S.cameras.length&&(S.cameras.length=0,yt=!0);for(let ne=0;ne<Ft.length;ne++){let ee=Ft[ne],ue=null;if(d!==null)ue=d.getViewport(ee);else{let St=u.getViewSubImage(f,ee);ue=St.viewport,ne===0&&(t.setRenderTargetTextures(E,St.colorTexture,f.ignoreDepthValues?void 0:St.depthStencilTexture),t.setRenderTarget(E))}let pt=T[ne];pt===void 0&&(pt=new Mn,pt.layers.enable(ne),pt.viewport=new Be,T[ne]=pt),pt.matrix.fromArray(ee.transform.matrix),pt.matrix.decompose(pt.position,pt.quaternion,pt.scale),pt.projectionMatrix.fromArray(ee.projectionMatrix),pt.projectionMatrixInverse.copy(pt.projectionMatrix).invert(),pt.viewport.set(ue.x,ue.y,ue.width,ue.height),ne===0&&(S.matrix.copy(pt.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),yt===!0&&S.cameras.push(pt)}let zt=s.enabledFeatures;if(zt&&zt.includes("depth-sensing")){let ne=u.getDepthInformation(Ft[0]);ne&&ne.isValid&&ne.texture&&_.init(t,ne,s.renderState)}}for(let Ft=0;Ft<v.length;Ft++){let yt=x[Ft],zt=v[Ft];yt!==null&&zt!==void 0&&zt.update(yt,mt,c||o)}ut&&ut(et,mt),mt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:mt}),g=null}let $t=new vd;$t.setAnimationLoop(bt),this.setAnimationLoop=function(et){ut=et},this.dispose=function(){}}},ns=new Kn,yy=new Le;oa=class{constructor(t={}){let{canvas:e=Tm(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;let g=new Uint32Array(4),_=new Int32Array(4),m=null,p=null,E=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=In,this.toneMapping=ki,this.toneMappingExposure=1;let x=this,N=!1,C=0,R=0,P=null,T=-1,S=null,U=new Be,J=new Be,Y=null,K=new _e(0),$=0,V=e.width,L=e.height,F=1,Q=null,ot=null,ut=new Be(0,0,V,L),bt=new Be(0,0,V,L),$t=!1,et=new Ur,mt=!1,Ft=!1,yt=new Le,zt=new Le,ne=new H,ee=new Be,ue={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},pt=!1;function St(){return P===null?F:1}let D=i;function Zt(b,G){return e.getContext(b,G)}try{let b={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",ft,!1),e.addEventListener("webglcontextrestored",Rt,!1),e.addEventListener("webglcontextcreationerror",Ut,!1),D===null){let G="webgl2";if(D=Zt(G,b),D===null)throw Zt(G)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let xt,Vt,lt,Ot,ht,A,M,q,rt,ct,at,Ht,Pt,Bt,he,vt,it,Tt,se,Xt,me,ae,Se,z;function Et(){xt=new O_(D),xt.init(),ae=new my(D,xt),Vt=new P_(D,xt,t,ae),lt=new fy(D,xt),Vt.reverseDepthBuffer&&f&&lt.buffers.depth.setReversed(!0),Ot=new z_(D),ht=new jx,A=new py(D,xt,lt,ht,Vt,ae,Ot),M=new D_(x),q=new F_(x),rt=new Ym(D),Se=new R_(D,rt),ct=new B_(D,rt,Ot,Se),at=new H_(D,ct,rt,Ot),se=new V_(D,Vt,A),vt=new L_(ht),Ht=new Qx(x,M,q,xt,Vt,Se,vt),Pt=new vy(x,ht),Bt=new ey,he=new ay(xt),Tt=new C_(x,M,q,lt,at,d,l),it=new hy(x,at,Vt),z=new My(D,Ot,Vt,lt),Xt=new I_(D,xt,Ot),me=new k_(D,xt,Ot),Ot.programs=Ht.programs,x.capabilities=Vt,x.extensions=xt,x.properties=ht,x.renderLists=Bt,x.shadowMap=it,x.state=lt,x.info=Ot}Et();let st=new Kc(x,D);this.xr=st,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let b=xt.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=xt.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return F},this.setPixelRatio=function(b){b!==void 0&&(F=b,this.setSize(V,L,!1))},this.getSize=function(b){return b.set(V,L)},this.setSize=function(b,G,j=!0){if(st.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}V=b,L=G,e.width=Math.floor(b*F),e.height=Math.floor(G*F),j===!0&&(e.style.width=b+"px",e.style.height=G+"px"),this.setViewport(0,0,b,G)},this.getDrawingBufferSize=function(b){return b.set(V*F,L*F).floor()},this.setDrawingBufferSize=function(b,G,j){V=b,L=G,F=j,e.width=Math.floor(b*j),e.height=Math.floor(G*j),this.setViewport(0,0,b,G)},this.getCurrentViewport=function(b){return b.copy(U)},this.getViewport=function(b){return b.copy(ut)},this.setViewport=function(b,G,j,tt){b.isVector4?ut.set(b.x,b.y,b.z,b.w):ut.set(b,G,j,tt),lt.viewport(U.copy(ut).multiplyScalar(F).round())},this.getScissor=function(b){return b.copy(bt)},this.setScissor=function(b,G,j,tt){b.isVector4?bt.set(b.x,b.y,b.z,b.w):bt.set(b,G,j,tt),lt.scissor(J.copy(bt).multiplyScalar(F).round())},this.getScissorTest=function(){return $t},this.setScissorTest=function(b){lt.setScissorTest($t=b)},this.setOpaqueSort=function(b){Q=b},this.setTransparentSort=function(b){ot=b},this.getClearColor=function(b){return b.copy(Tt.getClearColor())},this.setClearColor=function(){Tt.setClearColor.apply(Tt,arguments)},this.getClearAlpha=function(){return Tt.getClearAlpha()},this.setClearAlpha=function(){Tt.setClearAlpha.apply(Tt,arguments)},this.clear=function(b=!0,G=!0,j=!0){let tt=0;if(b){let W=!1;if(P!==null){let Mt=P.texture.format;W=Mt===wh||Mt===bh||Mt===Sh}if(W){let Mt=P.texture.type,Nt=Mt===xi||Mt===cs||Mt===Dr||Mt===Js||Mt===yh||Mt===vh,Kt=Tt.getClearColor(),jt=Tt.getClearAlpha(),ce=Kt.r,ie=Kt.g,Jt=Kt.b;Nt?(g[0]=ce,g[1]=ie,g[2]=Jt,g[3]=jt,D.clearBufferuiv(D.COLOR,0,g)):(_[0]=ce,_[1]=ie,_[2]=Jt,_[3]=jt,D.clearBufferiv(D.COLOR,0,_))}else tt|=D.COLOR_BUFFER_BIT}G&&(tt|=D.DEPTH_BUFFER_BIT),j&&(tt|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(tt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ft,!1),e.removeEventListener("webglcontextrestored",Rt,!1),e.removeEventListener("webglcontextcreationerror",Ut,!1),Bt.dispose(),he.dispose(),ht.dispose(),M.dispose(),q.dispose(),at.dispose(),Se.dispose(),z.dispose(),Ht.dispose(),st.dispose(),st.removeEventListener("sessionstart",We),st.removeEventListener("sessionend",Xi),Tn.stop()};function ft(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),N=!0}function Rt(){console.log("THREE.WebGLRenderer: Context Restored."),N=!1;let b=Ot.autoReset,G=it.enabled,j=it.autoUpdate,tt=it.needsUpdate,W=it.type;Et(),Ot.autoReset=b,it.enabled=G,it.autoUpdate=j,it.needsUpdate=tt,it.type=W}function Ut(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function re(b){let G=b.target;G.removeEventListener("dispose",re),De(G)}function De(b){Ge(b),ht.remove(b)}function Ge(b){let G=ht.get(b).programs;G!==void 0&&(G.forEach(function(j){Ht.releaseProgram(j)}),b.isShaderMaterial&&Ht.releaseShaderCache(b))}this.renderBufferDirect=function(b,G,j,tt,W,Mt){G===null&&(G=ue);let Nt=W.isMesh&&W.matrixWorld.determinant()<0,Kt=xs(b,G,j,tt,W);lt.setMaterial(tt,Nt);let jt=j.index,ce=1;if(tt.wireframe===!0){if(jt=ct.getWireframeAttribute(j),jt===void 0)return;ce=2}let ie=j.drawRange,Jt=j.attributes.position,ye=ie.start*ce,Ae=(ie.start+ie.count)*ce;Mt!==null&&(ye=Math.max(ye,Mt.start*ce),Ae=Math.min(Ae,(Mt.start+Mt.count)*ce)),jt!==null?(ye=Math.max(ye,0),Ae=Math.min(Ae,jt.count)):Jt!=null&&(ye=Math.max(ye,0),Ae=Math.min(Ae,Jt.count));let Ie=Ae-ye;if(Ie<0||Ie===1/0)return;Se.setup(W,tt,Kt,j,jt);let qe,ve=Xt;if(jt!==null&&(qe=rt.get(jt),ve=me,ve.setIndex(qe)),W.isMesh)tt.wireframe===!0?(lt.setLineWidth(tt.wireframeLinewidth*St()),ve.setMode(D.LINES)):ve.setMode(D.TRIANGLES);else if(W.isLine){let te=tt.linewidth;te===void 0&&(te=1),lt.setLineWidth(te*St()),W.isLineSegments?ve.setMode(D.LINES):W.isLineLoop?ve.setMode(D.LINE_LOOP):ve.setMode(D.LINE_STRIP)}else W.isPoints?ve.setMode(D.POINTS):W.isSprite&&ve.setMode(D.TRIANGLES);if(W.isBatchedMesh)if(W._multiDrawInstances!==null)ve.renderMultiDrawInstances(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount,W._multiDrawInstances);else if(xt.get("WEBGL_multi_draw"))ve.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let te=W._multiDrawStarts,tn=W._multiDrawCounts,Me=W._multiDrawCount,_n=jt?rt.get(jt).bytesPerElement:1,wi=ht.get(tt).currentProgram.getUniforms();for(let en=0;en<Me;en++)wi.setValue(D,"_gl_DrawID",en),ve.render(te[en]/_n,tn[en])}else if(W.isInstancedMesh)ve.renderInstances(ye,Ie,W.count);else if(j.isInstancedBufferGeometry){let te=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,tn=Math.min(j.instanceCount,te);ve.renderInstances(ye,Ie,tn)}else ve.render(ye,Ie)};function Te(b,G,j){b.transparent===!0&&b.side===kn&&b.forceSinglePass===!1?(b.side=pn,b.needsUpdate=!0,qi(b,G,j),b.side=zi,b.needsUpdate=!0,qi(b,G,j),b.side=kn):qi(b,G,j)}this.compile=function(b,G,j=null){j===null&&(j=b),p=he.get(j),p.init(G),v.push(p),j.traverseVisible(function(W){W.isLight&&W.layers.test(G.layers)&&(p.pushLight(W),W.castShadow&&p.pushShadow(W))}),b!==j&&b.traverseVisible(function(W){W.isLight&&W.layers.test(G.layers)&&(p.pushLight(W),W.castShadow&&p.pushShadow(W))}),p.setupLights();let tt=new Set;return b.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let Mt=W.material;if(Mt)if(Array.isArray(Mt))for(let Nt=0;Nt<Mt.length;Nt++){let Kt=Mt[Nt];Te(Kt,j,W),tt.add(Kt)}else Te(Mt,j,W),tt.add(Mt)}),v.pop(),p=null,tt},this.compileAsync=function(b,G,j=null){let tt=this.compile(b,G,j);return new Promise(W=>{function Mt(){if(tt.forEach(function(Nt){ht.get(Nt).currentProgram.isReady()&&tt.delete(Nt)}),tt.size===0){W(b);return}setTimeout(Mt,10)}xt.get("KHR_parallel_shader_compile")!==null?Mt():setTimeout(Mt,10)})};let je=null;function mn(b){je&&je(b)}function We(){Tn.stop()}function Xi(){Tn.start()}let Tn=new vd;Tn.setAnimationLoop(mn),typeof self<"u"&&Tn.setContext(self),this.setAnimationLoop=function(b){je=b,st.setAnimationLoop(b),b===null?Tn.stop():Tn.start()},st.addEventListener("sessionstart",We),st.addEventListener("sessionend",Xi),this.render=function(b,G){if(G!==void 0&&G.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),st.enabled===!0&&st.isPresenting===!0&&(st.cameraAutoUpdate===!0&&st.updateCamera(G),G=st.getCamera()),b.isScene===!0&&b.onBeforeRender(x,b,G,P),p=he.get(b,v.length),p.init(G),v.push(p),zt.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),et.setFromProjectionMatrix(zt),Ft=this.localClippingEnabled,mt=vt.init(this.clippingPlanes,Ft),m=Bt.get(b,E.length),m.init(),E.push(m),st.enabled===!0&&st.isPresenting===!0){let Mt=x.xr.getDepthSensingMesh();Mt!==null&&Si(Mt,G,-1/0,x.sortObjects)}Si(b,G,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(Q,ot),pt=st.enabled===!1||st.isPresenting===!1||st.hasDepthSensing()===!1,pt&&Tt.addToRenderList(m,b),this.info.render.frame++,mt===!0&&vt.beginShadows();let j=p.state.shadowsArray;it.render(j,b,G),mt===!0&&vt.endShadows(),this.info.autoReset===!0&&this.info.reset();let tt=m.opaque,W=m.transmissive;if(p.setupLights(),G.isArrayCamera){let Mt=G.cameras;if(W.length>0)for(let Nt=0,Kt=Mt.length;Nt<Kt;Nt++){let jt=Mt[Nt];ei(tt,W,b,jt)}pt&&Tt.render(b);for(let Nt=0,Kt=Mt.length;Nt<Kt;Nt++){let jt=Mt[Nt];lr(m,b,jt,jt.viewport)}}else W.length>0&&ei(tt,W,b,G),pt&&Tt.render(b),lr(m,b,G);P!==null&&(A.updateMultisampleRenderTarget(P),A.updateRenderTargetMipmap(P)),b.isScene===!0&&b.onAfterRender(x,b,G),Se.resetDefaultState(),T=-1,S=null,v.pop(),v.length>0?(p=v[v.length-1],mt===!0&&vt.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,E.pop(),E.length>0?m=E[E.length-1]:m=null};function Si(b,G,j,tt){if(b.visible===!1)return;if(b.layers.test(G.layers)){if(b.isGroup)j=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(G);else if(b.isLight)p.pushLight(b),b.castShadow&&p.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||et.intersectsSprite(b)){tt&&ee.setFromMatrixPosition(b.matrixWorld).applyMatrix4(zt);let Nt=at.update(b),Kt=b.material;Kt.visible&&m.push(b,Nt,Kt,j,ee.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||et.intersectsObject(b))){let Nt=at.update(b),Kt=b.material;if(tt&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),ee.copy(b.boundingSphere.center)):(Nt.boundingSphere===null&&Nt.computeBoundingSphere(),ee.copy(Nt.boundingSphere.center)),ee.applyMatrix4(b.matrixWorld).applyMatrix4(zt)),Array.isArray(Kt)){let jt=Nt.groups;for(let ce=0,ie=jt.length;ce<ie;ce++){let Jt=jt[ce],ye=Kt[Jt.materialIndex];ye&&ye.visible&&m.push(b,Nt,ye,j,ee.z,Jt)}}else Kt.visible&&m.push(b,Nt,Kt,j,ee.z,null)}}let Mt=b.children;for(let Nt=0,Kt=Mt.length;Nt<Kt;Nt++)Si(Mt[Nt],G,j,tt)}function lr(b,G,j,tt){let W=b.opaque,Mt=b.transmissive,Nt=b.transparent;p.setupLightsView(j),mt===!0&&vt.setGlobalState(x.clippingPlanes,j),tt&&lt.viewport(U.copy(tt)),W.length>0&&bi(W,G,j),Mt.length>0&&bi(Mt,G,j),Nt.length>0&&bi(Nt,G,j),lt.buffers.depth.setTest(!0),lt.buffers.depth.setMask(!0),lt.buffers.color.setMask(!0),lt.setPolygonOffset(!1)}function ei(b,G,j,tt){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[tt.id]===void 0&&(p.state.transmissionRenderTarget[tt.id]=new yi(1,1,{generateMipmaps:!0,type:xt.has("EXT_color_buffer_half_float")||xt.has("EXT_color_buffer_float")?Wr:xi,minFilter:ls,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:we.workingColorSpace}));let Mt=p.state.transmissionRenderTarget[tt.id],Nt=tt.viewport||U;Mt.setSize(Nt.z,Nt.w);let Kt=x.getRenderTarget();x.setRenderTarget(Mt),x.getClearColor(K),$=x.getClearAlpha(),$<1&&x.setClearColor(16777215,.5),x.clear(),pt&&Tt.render(j);let jt=x.toneMapping;x.toneMapping=ki;let ce=tt.viewport;if(tt.viewport!==void 0&&(tt.viewport=void 0),p.setupLightsView(tt),mt===!0&&vt.setGlobalState(x.clippingPlanes,tt),bi(b,j,tt),A.updateMultisampleRenderTarget(Mt),A.updateRenderTargetMipmap(Mt),xt.has("WEBGL_multisampled_render_to_texture")===!1){let ie=!1;for(let Jt=0,ye=G.length;Jt<ye;Jt++){let Ae=G[Jt],Ie=Ae.object,qe=Ae.geometry,ve=Ae.material,te=Ae.group;if(ve.side===kn&&Ie.layers.test(tt.layers)){let tn=ve.side;ve.side=pn,ve.needsUpdate=!0,gn(Ie,j,tt,qe,ve,te),ve.side=tn,ve.needsUpdate=!0,ie=!0}}ie===!0&&(A.updateMultisampleRenderTarget(Mt),A.updateRenderTargetMipmap(Mt))}x.setRenderTarget(Kt),x.setClearColor(K,$),ce!==void 0&&(tt.viewport=ce),x.toneMapping=jt}function bi(b,G,j){let tt=G.isScene===!0?G.overrideMaterial:null;for(let W=0,Mt=b.length;W<Mt;W++){let Nt=b[W],Kt=Nt.object,jt=Nt.geometry,ce=tt===null?Nt.material:tt,ie=Nt.group;Kt.layers.test(j.layers)&&gn(Kt,G,j,jt,ce,ie)}}function gn(b,G,j,tt,W,Mt){b.onBeforeRender(x,G,j,tt,W,Mt),b.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),W.onBeforeRender(x,G,j,tt,b,Mt),W.transparent===!0&&W.side===kn&&W.forceSinglePass===!1?(W.side=pn,W.needsUpdate=!0,x.renderBufferDirect(j,G,tt,W,b,Mt),W.side=zi,W.needsUpdate=!0,x.renderBufferDirect(j,G,tt,W,b,Mt),W.side=kn):x.renderBufferDirect(j,G,tt,W,b,Mt),b.onAfterRender(x,G,j,tt,W,Mt)}function qi(b,G,j){G.isScene!==!0&&(G=ue);let tt=ht.get(b),W=p.state.lights,Mt=p.state.shadowsArray,Nt=W.state.version,Kt=Ht.getParameters(b,W.state,Mt,G,j),jt=Ht.getProgramCacheKey(Kt),ce=tt.programs;tt.environment=b.isMeshStandardMaterial?G.environment:null,tt.fog=G.fog,tt.envMap=(b.isMeshStandardMaterial?q:M).get(b.envMap||tt.environment),tt.envMapRotation=tt.environment!==null&&b.envMap===null?G.environmentRotation:b.envMapRotation,ce===void 0&&(b.addEventListener("dispose",re),ce=new Map,tt.programs=ce);let ie=ce.get(jt);if(ie!==void 0){if(tt.currentProgram===ie&&tt.lightsStateVersion===Nt)return an(b,Kt),ie}else Kt.uniforms=Ht.getUniforms(b),b.onBeforeCompile(Kt,x),ie=Ht.acquireProgram(Kt,jt),ce.set(jt,ie),tt.uniforms=Kt.uniforms;let Jt=tt.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Jt.clippingPlanes=vt.uniform),an(b,Kt),tt.needsLights=Un(b),tt.lightsStateVersion=Nt,tt.needsLights&&(Jt.ambientLightColor.value=W.state.ambient,Jt.lightProbe.value=W.state.probe,Jt.directionalLights.value=W.state.directional,Jt.directionalLightShadows.value=W.state.directionalShadow,Jt.spotLights.value=W.state.spot,Jt.spotLightShadows.value=W.state.spotShadow,Jt.rectAreaLights.value=W.state.rectArea,Jt.ltc_1.value=W.state.rectAreaLTC1,Jt.ltc_2.value=W.state.rectAreaLTC2,Jt.pointLights.value=W.state.point,Jt.pointLightShadows.value=W.state.pointShadow,Jt.hemisphereLights.value=W.state.hemi,Jt.directionalShadowMap.value=W.state.directionalShadowMap,Jt.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Jt.spotShadowMap.value=W.state.spotShadowMap,Jt.spotLightMatrix.value=W.state.spotLightMatrix,Jt.spotLightMap.value=W.state.spotLightMap,Jt.pointShadowMap.value=W.state.pointShadowMap,Jt.pointShadowMatrix.value=W.state.pointShadowMatrix),tt.currentProgram=ie,tt.uniformsList=null,ie}function _s(b){if(b.uniformsList===null){let G=b.currentProgram.getUniforms();b.uniformsList=qs.seqWithValue(G.seq,b.uniforms)}return b.uniformsList}function an(b,G){let j=ht.get(b);j.outputColorSpace=G.outputColorSpace,j.batching=G.batching,j.batchingColor=G.batchingColor,j.instancing=G.instancing,j.instancingColor=G.instancingColor,j.instancingMorph=G.instancingMorph,j.skinning=G.skinning,j.morphTargets=G.morphTargets,j.morphNormals=G.morphNormals,j.morphColors=G.morphColors,j.morphTargetsCount=G.morphTargetsCount,j.numClippingPlanes=G.numClippingPlanes,j.numIntersection=G.numClipIntersection,j.vertexAlphas=G.vertexAlphas,j.vertexTangents=G.vertexTangents,j.toneMapping=G.toneMapping}function xs(b,G,j,tt,W){G.isScene!==!0&&(G=ue),A.resetTextureUnits();let Mt=G.fog,Nt=tt.isMeshStandardMaterial?G.environment:null,Kt=P===null?x.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:er,jt=(tt.isMeshStandardMaterial?q:M).get(tt.envMap||Nt),ce=tt.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,ie=!!j.attributes.tangent&&(!!tt.normalMap||tt.anisotropy>0),Jt=!!j.morphAttributes.position,ye=!!j.morphAttributes.normal,Ae=!!j.morphAttributes.color,Ie=ki;tt.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(Ie=x.toneMapping);let qe=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,ve=qe!==void 0?qe.length:0,te=ht.get(tt),tn=p.state.lights;if(mt===!0&&(Ft===!0||b!==S)){let be=b===S&&tt.id===T;vt.setState(tt,b,be)}let Me=!1;tt.version===te.__version?(te.needsLights&&te.lightsStateVersion!==tn.state.version||te.outputColorSpace!==Kt||W.isBatchedMesh&&te.batching===!1||!W.isBatchedMesh&&te.batching===!0||W.isBatchedMesh&&te.batchingColor===!0&&W.colorTexture===null||W.isBatchedMesh&&te.batchingColor===!1&&W.colorTexture!==null||W.isInstancedMesh&&te.instancing===!1||!W.isInstancedMesh&&te.instancing===!0||W.isSkinnedMesh&&te.skinning===!1||!W.isSkinnedMesh&&te.skinning===!0||W.isInstancedMesh&&te.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&te.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&te.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&te.instancingMorph===!1&&W.morphTexture!==null||te.envMap!==jt||tt.fog===!0&&te.fog!==Mt||te.numClippingPlanes!==void 0&&(te.numClippingPlanes!==vt.numPlanes||te.numIntersection!==vt.numIntersection)||te.vertexAlphas!==ce||te.vertexTangents!==ie||te.morphTargets!==Jt||te.morphNormals!==ye||te.morphColors!==Ae||te.toneMapping!==Ie||te.morphTargetsCount!==ve)&&(Me=!0):(Me=!0,te.__version=tt.version);let _n=te.currentProgram;Me===!0&&(_n=qi(tt,G,W));let wi=!1,en=!1,Yi=!1,pe=_n.getUniforms(),xn=te.uniforms;if(lt.useProgram(_n.program)&&(wi=!0,en=!0,Yi=!0),tt.id!==T&&(T=tt.id,en=!0),wi||S!==b){lt.buffers.depth.getReversed()?(yt.copy(b.projectionMatrix),Am(yt),Cm(yt),pe.setValue(D,"projectionMatrix",yt)):pe.setValue(D,"projectionMatrix",b.projectionMatrix),pe.setValue(D,"viewMatrix",b.matrixWorldInverse);let nn=pe.map.cameraPosition;nn!==void 0&&nn.setValue(D,ne.setFromMatrixPosition(b.matrixWorld)),Vt.logarithmicDepthBuffer&&pe.setValue(D,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(tt.isMeshPhongMaterial||tt.isMeshToonMaterial||tt.isMeshLambertMaterial||tt.isMeshBasicMaterial||tt.isMeshStandardMaterial||tt.isShaderMaterial)&&pe.setValue(D,"isOrthographic",b.isOrthographicCamera===!0),S!==b&&(S=b,en=!0,Yi=!0)}if(W.isSkinnedMesh){pe.setOptional(D,W,"bindMatrix"),pe.setOptional(D,W,"bindMatrixInverse");let be=W.skeleton;be&&(be.boneTexture===null&&be.computeBoneTexture(),pe.setValue(D,"boneTexture",be.boneTexture,A))}W.isBatchedMesh&&(pe.setOptional(D,W,"batchingTexture"),pe.setValue(D,"batchingTexture",W._matricesTexture,A),pe.setOptional(D,W,"batchingIdTexture"),pe.setValue(D,"batchingIdTexture",W._indirectTexture,A),pe.setOptional(D,W,"batchingColorTexture"),W._colorsTexture!==null&&pe.setValue(D,"batchingColorTexture",W._colorsTexture,A));let Ti=j.morphAttributes;if((Ti.position!==void 0||Ti.normal!==void 0||Ti.color!==void 0)&&se.update(W,j,_n),(en||te.receiveShadow!==W.receiveShadow)&&(te.receiveShadow=W.receiveShadow,pe.setValue(D,"receiveShadow",W.receiveShadow)),tt.isMeshGouraudMaterial&&tt.envMap!==null&&(xn.envMap.value=jt,xn.flipEnvMap.value=jt.isCubeTexture&&jt.isRenderTargetTexture===!1?-1:1),tt.isMeshStandardMaterial&&tt.envMap===null&&G.environment!==null&&(xn.envMapIntensity.value=G.environmentIntensity),en&&(pe.setValue(D,"toneMappingExposure",x.toneMappingExposure),te.needsLights&&ni(xn,Yi),Mt&&tt.fog===!0&&Pt.refreshFogUniforms(xn,Mt),Pt.refreshMaterialUniforms(xn,tt,F,L,p.state.transmissionRenderTarget[b.id]),qs.upload(D,_s(te),xn,A)),tt.isShaderMaterial&&tt.uniformsNeedUpdate===!0&&(qs.upload(D,_s(te),xn,A),tt.uniformsNeedUpdate=!1),tt.isSpriteMaterial&&pe.setValue(D,"center",W.center),pe.setValue(D,"modelViewMatrix",W.modelViewMatrix),pe.setValue(D,"normalMatrix",W.normalMatrix),pe.setValue(D,"modelMatrix",W.matrixWorld),tt.isShaderMaterial||tt.isRawShaderMaterial){let be=tt.uniformsGroups;for(let nn=0,ln=be.length;nn<ln;nn++){let Kr=be[nn];z.update(Kr,_n),z.bind(Kr,_n)}}return _n}function ni(b,G){b.ambientLightColor.needsUpdate=G,b.lightProbe.needsUpdate=G,b.directionalLights.needsUpdate=G,b.directionalLightShadows.needsUpdate=G,b.pointLights.needsUpdate=G,b.pointLightShadows.needsUpdate=G,b.spotLights.needsUpdate=G,b.spotLightShadows.needsUpdate=G,b.rectAreaLights.needsUpdate=G,b.hemisphereLights.needsUpdate=G}function Un(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(b,G,j){ht.get(b.texture).__webglTexture=G,ht.get(b.depthTexture).__webglTexture=j;let tt=ht.get(b);tt.__hasExternalTextures=!0,tt.__autoAllocateDepthBuffer=j===void 0,tt.__autoAllocateDepthBuffer||xt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),tt.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(b,G){let j=ht.get(b);j.__webglFramebuffer=G,j.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(b,G=0,j=0){P=b,C=G,R=j;let tt=!0,W=null,Mt=!1,Nt=!1;if(b){let jt=ht.get(b);if(jt.__useDefaultFramebuffer!==void 0)lt.bindFramebuffer(D.FRAMEBUFFER,null),tt=!1;else if(jt.__webglFramebuffer===void 0)A.setupRenderTarget(b);else if(jt.__hasExternalTextures)A.rebindTextures(b,ht.get(b.texture).__webglTexture,ht.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let Jt=b.depthTexture;if(jt.__boundDepthTexture!==Jt){if(Jt!==null&&ht.has(Jt)&&(b.width!==Jt.image.width||b.height!==Jt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");A.setupDepthRenderbuffer(b)}}let ce=b.texture;(ce.isData3DTexture||ce.isDataArrayTexture||ce.isCompressedArrayTexture)&&(Nt=!0);let ie=ht.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(ie[G])?W=ie[G][j]:W=ie[G],Mt=!0):b.samples>0&&A.useMultisampledRTT(b)===!1?W=ht.get(b).__webglMultisampledFramebuffer:Array.isArray(ie)?W=ie[j]:W=ie,U.copy(b.viewport),J.copy(b.scissor),Y=b.scissorTest}else U.copy(ut).multiplyScalar(F).floor(),J.copy(bt).multiplyScalar(F).floor(),Y=$t;if(lt.bindFramebuffer(D.FRAMEBUFFER,W)&&tt&&lt.drawBuffers(b,W),lt.viewport(U),lt.scissor(J),lt.setScissorTest(Y),Mt){let jt=ht.get(b.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+G,jt.__webglTexture,j)}else if(Nt){let jt=ht.get(b.texture),ce=G||0;D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,jt.__webglTexture,j||0,ce)}T=-1},this.readRenderTargetPixels=function(b,G,j,tt,W,Mt,Nt){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Kt=ht.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Nt!==void 0&&(Kt=Kt[Nt]),Kt){lt.bindFramebuffer(D.FRAMEBUFFER,Kt);try{let jt=b.texture,ce=jt.format,ie=jt.type;if(!Vt.textureFormatReadable(ce)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Vt.textureTypeReadable(ie)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=b.width-tt&&j>=0&&j<=b.height-W&&D.readPixels(G,j,tt,W,ae.convert(ce),ae.convert(ie),Mt)}finally{let jt=P!==null?ht.get(P).__webglFramebuffer:null;lt.bindFramebuffer(D.FRAMEBUFFER,jt)}}},this.readRenderTargetPixelsAsync=async function(b,G,j,tt,W,Mt,Nt){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Kt=ht.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Nt!==void 0&&(Kt=Kt[Nt]),Kt){let jt=b.texture,ce=jt.format,ie=jt.type;if(!Vt.textureFormatReadable(ce))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Vt.textureTypeReadable(ie))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(G>=0&&G<=b.width-tt&&j>=0&&j<=b.height-W){lt.bindFramebuffer(D.FRAMEBUFFER,Kt);let Jt=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,Jt),D.bufferData(D.PIXEL_PACK_BUFFER,Mt.byteLength,D.STREAM_READ),D.readPixels(G,j,tt,W,ae.convert(ce),ae.convert(ie),0);let ye=P!==null?ht.get(P).__webglFramebuffer:null;lt.bindFramebuffer(D.FRAMEBUFFER,ye);let Ae=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Em(D,Ae,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,Jt),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,Mt),D.deleteBuffer(Jt),D.deleteSync(Ae),Mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(b,G=null,j=0){b.isTexture!==!0&&(Ar("WebGLRenderer: copyFramebufferToTexture function signature has changed."),G=arguments[0]||null,b=arguments[1]);let tt=Math.pow(2,-j),W=Math.floor(b.image.width*tt),Mt=Math.floor(b.image.height*tt),Nt=G!==null?G.x:0,Kt=G!==null?G.y:0;A.setTexture2D(b,0),D.copyTexSubImage2D(D.TEXTURE_2D,j,0,0,Nt,Kt,W,Mt),lt.unbindTexture()},this.copyTextureToTexture=function(b,G,j=null,tt=null,W=0){b.isTexture!==!0&&(Ar("WebGLRenderer: copyTextureToTexture function signature has changed."),tt=arguments[0]||null,b=arguments[1],G=arguments[2],W=arguments[3]||0,j=null);let Mt,Nt,Kt,jt,ce,ie,Jt,ye,Ae,Ie=b.isCompressedTexture?b.mipmaps[W]:b.image;j!==null?(Mt=j.max.x-j.min.x,Nt=j.max.y-j.min.y,Kt=j.isBox3?j.max.z-j.min.z:1,jt=j.min.x,ce=j.min.y,ie=j.isBox3?j.min.z:0):(Mt=Ie.width,Nt=Ie.height,Kt=Ie.depth||1,jt=0,ce=0,ie=0),tt!==null?(Jt=tt.x,ye=tt.y,Ae=tt.z):(Jt=0,ye=0,Ae=0);let qe=ae.convert(G.format),ve=ae.convert(G.type),te;G.isData3DTexture?(A.setTexture3D(G,0),te=D.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(A.setTexture2DArray(G,0),te=D.TEXTURE_2D_ARRAY):(A.setTexture2D(G,0),te=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,G.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,G.unpackAlignment);let tn=D.getParameter(D.UNPACK_ROW_LENGTH),Me=D.getParameter(D.UNPACK_IMAGE_HEIGHT),_n=D.getParameter(D.UNPACK_SKIP_PIXELS),wi=D.getParameter(D.UNPACK_SKIP_ROWS),en=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,Ie.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Ie.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,jt),D.pixelStorei(D.UNPACK_SKIP_ROWS,ce),D.pixelStorei(D.UNPACK_SKIP_IMAGES,ie);let Yi=b.isDataArrayTexture||b.isData3DTexture,pe=G.isDataArrayTexture||G.isData3DTexture;if(b.isRenderTargetTexture||b.isDepthTexture){let xn=ht.get(b),Ti=ht.get(G),be=ht.get(xn.__renderTarget),nn=ht.get(Ti.__renderTarget);lt.bindFramebuffer(D.READ_FRAMEBUFFER,be.__webglFramebuffer),lt.bindFramebuffer(D.DRAW_FRAMEBUFFER,nn.__webglFramebuffer);for(let ln=0;ln<Kt;ln++)Yi&&D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,ht.get(b).__webglTexture,W,ie+ln),b.isDepthTexture?(pe&&D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,ht.get(G).__webglTexture,W,Ae+ln),D.blitFramebuffer(jt,ce,Mt,Nt,Jt,ye,Mt,Nt,D.DEPTH_BUFFER_BIT,D.NEAREST)):pe?D.copyTexSubImage3D(te,W,Jt,ye,Ae+ln,jt,ce,Mt,Nt):D.copyTexSubImage2D(te,W,Jt,ye,Ae+ln,jt,ce,Mt,Nt);lt.bindFramebuffer(D.READ_FRAMEBUFFER,null),lt.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else pe?b.isDataTexture||b.isData3DTexture?D.texSubImage3D(te,W,Jt,ye,Ae,Mt,Nt,Kt,qe,ve,Ie.data):G.isCompressedArrayTexture?D.compressedTexSubImage3D(te,W,Jt,ye,Ae,Mt,Nt,Kt,qe,Ie.data):D.texSubImage3D(te,W,Jt,ye,Ae,Mt,Nt,Kt,qe,ve,Ie):b.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,W,Jt,ye,Mt,Nt,qe,ve,Ie.data):b.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,W,Jt,ye,Ie.width,Ie.height,qe,Ie.data):D.texSubImage2D(D.TEXTURE_2D,W,Jt,ye,Mt,Nt,qe,ve,Ie);D.pixelStorei(D.UNPACK_ROW_LENGTH,tn),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Me),D.pixelStorei(D.UNPACK_SKIP_PIXELS,_n),D.pixelStorei(D.UNPACK_SKIP_ROWS,wi),D.pixelStorei(D.UNPACK_SKIP_IMAGES,en),W===0&&G.generateMipmaps&&D.generateMipmap(te),lt.unbindTexture()},this.copyTextureToTexture3D=function(b,G,j=null,tt=null,W=0){return b.isTexture!==!0&&(Ar("WebGLRenderer: copyTextureToTexture3D function signature has changed."),j=arguments[0]||null,tt=arguments[1]||null,b=arguments[2],G=arguments[3],W=arguments[4]||0),Ar('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(b,G,j,tt,W)},this.initRenderTarget=function(b){ht.get(b).__webglFramebuffer===void 0&&A.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?A.setTextureCube(b,0):b.isData3DTexture?A.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?A.setTexture2DArray(b,0):A.setTexture2D(b,0),lt.unbindTexture()},this.resetState=function(){C=0,R=0,P=null,lt.reset(),Se.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return gi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=we._getDrawingBufferColorSpace(t),e.unpackColorSpace=we._getUnpackColorSpace()}},aa=class extends rn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Kn,this.environmentIntensity=1,this.environmentRotation=new Kn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Qc=class extends wn{constructor(t=null,e=1,i=1,s,r,o,a,l,c=Sn,h=Sn,u,f){super(null,o,a,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},la=class extends bn{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},zs=new Le,Zf=new Le,Oo=[],Jf=new vi,Sy=new Le,Tr=new Qe,Er=new hs,Nr=class extends Qe{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new la(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Sy)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new vi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,zs),Jf.copy(t.boundingBox).applyMatrix4(zs),this.boundingBox.union(Jf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new hs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,zs),Er.copy(t.boundingSphere).applyMatrix4(zs),this.boundingSphere.union(Er)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(Tr.geometry=this.geometry,Tr.material=this.material,Tr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Er.copy(this.boundingSphere),Er.applyMatrix4(i),t.ray.intersectsSphere(Er)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,zs),Zf.multiplyMatrices(i,zs),Tr.matrixWorld=Zf,Tr.raycast(t,Oo);for(let o=0,a=Oo.length;o<a;o++){let l=Oo[o];l.instanceId=r,l.object=this,e.push(l)}Oo.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new la(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Qc(new Float32Array(s*this.count),s,this.count,Mh,Zn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}},Pn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let h=i[s],f=i[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new Ct:new H);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){let i=new H,s=[],r=[],o=[],a=new H,l=new Le;for(let d=0;d<=t;d++){let g=d/t;s[d]=this.getTangentAt(g,new H)}r[0]=new H,o[0]=new H;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),f<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Ye(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(Ye(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Fr=class extends Pn{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new Ct){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},jc=class extends Fr{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};Bo=new H,Wl=new Eh,Xl=new Eh,ql=new Eh,Or=class extends Pn{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new H){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Bo.subVectors(s[0],s[1]).add(s[0]),c=Bo);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Bo.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Bo),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),d),_=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),Wl.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,g,_,m),Xl.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,g,_,m),ql.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,g,_,m)}else this.curveType==="catmullrom"&&(Wl.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),Xl.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),ql.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return i.set(Wl.calc(l),Xl.calc(l),ql.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new H().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};ca=class extends Pn{constructor(t=new Ct,e=new Ct,i=new Ct,s=new Ct){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new Ct){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Pr(t,s.x,r.x,o.x,a.x),Pr(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},th=class extends Pn{constructor(t=new H,e=new H,i=new H,s=new H){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new H){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Pr(t,s.x,r.x,o.x,a.x),Pr(t,s.y,r.y,o.y,a.y),Pr(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ha=class extends Pn{constructor(t=new Ct,e=new Ct){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Ct){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Ct){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},eh=class extends Pn{constructor(t=new H,e=new H){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new H){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new H){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ua=class extends Pn{constructor(t=new Ct,e=new Ct,i=new Ct){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new Ct){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Ir(t,s.x,r.x,o.x),Ir(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},fa=class extends Pn{constructor(t=new H,e=new H,i=new H){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new H){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Ir(t,s.x,r.x,o.x),Ir(t,s.y,r.y,o.y),Ir(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},da=class extends Pn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Ct){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return i.set(Kf(a,l.x,c.x,h.x,u.x),Kf(a,l.y,c.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new Ct().fromArray(s))}return this}},pa=Object.freeze({__proto__:null,ArcCurve:jc,CatmullRomCurve3:Or,CubicBezierCurve:ca,CubicBezierCurve3:th,EllipseCurve:Fr,LineCurve:ha,LineCurve3:eh,QuadraticBezierCurve:ua,QuadraticBezierCurve3:fa,SplineCurve:da}),nh=class extends Pn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new pa[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new pa[s.type]().fromJSON(s))}return this}},ma=class extends nh{constructor(t){super(),this.type="Path",this.currentPoint=new Ct,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new ha(this.currentPoint.clone(),new Ct(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new ua(this.currentPoint.clone(),new Ct(t,e),new Ct(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){let a=new ca(this.currentPoint.clone(),new Ct(t,e),new Ct(i,s),new Ct(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new da(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,s,r,o,a,l),this}absellipse(t,e,i,s,r,o,a,l){let c=new Fr(t,e,i,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},ga=class n extends on{constructor(t=[new Ct(0,-.5),new Ct(.5,0),new Ct(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=Ye(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,u=new H,f=new Ct,d=new H,g=new H,_=new H,m=0,p=0;for(let E=0;E<=t.length-1;E++)switch(E){case 0:m=t[E+1].x-t[E].x,p=t[E+1].y-t[E].y,d.x=p*1,d.y=-m,d.z=p*0,_.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:l.push(_.x,_.y,_.z);break;default:m=t[E+1].x-t[E].x,p=t[E+1].y-t[E].y,d.x=p*1,d.y=-m,d.z=p*0,g.copy(d),d.x+=_.x,d.y+=_.y,d.z+=_.z,d.normalize(),l.push(d.x,d.y,d.z),_.copy(g)}for(let E=0;E<=e;E++){let v=i+E*h*s,x=Math.sin(v),N=Math.cos(v);for(let C=0;C<=t.length-1;C++){u.x=t[C].x*x,u.y=t[C].y,u.z=t[C].x*N,o.push(u.x,u.y,u.z),f.x=E/e,f.y=C/(t.length-1),a.push(f.x,f.y);let R=l[3*C+0]*x,P=l[3*C+1],T=l[3*C+0]*N;c.push(R,P,T)}}for(let E=0;E<e;E++)for(let v=0;v<t.length-1;v++){let x=v+E*t.length,N=x,C=x+t.length,R=x+t.length+1,P=x+1;r.push(N,C,P),r.push(R,P,C)}this.setIndex(r),this.setAttribute("position",new Ee(o,3)),this.setAttribute("uv",new Ee(a,2)),this.setAttribute("normal",new Ee(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}},_a=class n extends on{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new H,h=new Ct;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let d=i+u/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Ee(o,3)),this.setAttribute("normal",new Ee(a,3)),this.setAttribute("uv",new Ee(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Hi=class n extends on{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],g=0,_=[],m=i/2,p=0;E(),o===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new Ee(u,3)),this.setAttribute("normal",new Ee(f,3)),this.setAttribute("uv",new Ee(d,2));function E(){let x=new H,N=new H,C=0,R=(e-t)/i;for(let P=0;P<=r;P++){let T=[],S=P/r,U=S*(e-t)+t;for(let J=0;J<=s;J++){let Y=J/s,K=Y*l+a,$=Math.sin(K),V=Math.cos(K);N.x=U*$,N.y=-S*i+m,N.z=U*V,u.push(N.x,N.y,N.z),x.set($,R,V).normalize(),f.push(x.x,x.y,x.z),d.push(Y,1-S),T.push(g++)}_.push(T)}for(let P=0;P<s;P++)for(let T=0;T<r;T++){let S=_[T][P],U=_[T+1][P],J=_[T+1][P+1],Y=_[T][P+1];(t>0||T!==0)&&(h.push(S,U,Y),C+=3),(e>0||T!==r-1)&&(h.push(U,J,Y),C+=3)}c.addGroup(p,C,0),p+=C}function v(x){let N=g,C=new Ct,R=new H,P=0,T=x===!0?t:e,S=x===!0?1:-1;for(let J=1;J<=s;J++)u.push(0,m*S,0),f.push(0,S,0),d.push(.5,.5),g++;let U=g;for(let J=0;J<=s;J++){let K=J/s*l+a,$=Math.cos(K),V=Math.sin(K);R.x=T*V,R.y=m*S,R.z=T*$,u.push(R.x,R.y,R.z),f.push(0,S,0),C.x=$*.5+.5,C.y=V*.5*S+.5,d.push(C.x,C.y),g++}for(let J=0;J<s;J++){let Y=N+J,K=U+J;x===!0?h.push(K,K+1,Y):h.push(K+1,K,Y),P+=3}c.addGroup(p,P,x===!0?1:2),p+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Br=class extends ma{constructor(t){super(t),this.uuid=nr(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new ma().fromJSON(s))}return this}},Iy={triangulate:function(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=Td(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c,h,u,f,d;if(i&&(r=Ny(n,t,r,e)),n.length>80*e){a=c=n[0],l=h=n[1];for(let g=e;g<s;g+=e)u=n[g],f=n[g+1],u<a&&(a=u),f<l&&(l=f),u>c&&(c=u),f>h&&(h=f);d=Math.max(c-a,h-l),d=d!==0?32767/d:0}return kr(r,o,e,a,l,d,0),o}};Lr=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];jf(t),td(i,t);let o=t.length;e.forEach(jf);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,td(i,e[l]);let a=Iy.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};xa=class n extends on{constructor(t=new Br([new Ct(.5,.5),new Ct(-.5,.5),new Ct(-.5,-.5),new Ct(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new Ee(s,3)),this.setAttribute("uv",new Ee(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:d-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,E=e.UVGenerator!==void 0?e.UVGenerator:Yy,v,x=!1,N,C,R,P;p&&(v=p.getSpacedPoints(h),x=!0,f=!1,N=p.computeFrenetFrames(h,!1),C=new H,R=new H,P=new H),f||(m=0,d=0,g=0,_=0);let T=a.extractPoints(c),S=T.shape,U=T.holes;if(!Lr.isClockWise(S)){S=S.reverse();for(let pt=0,St=U.length;pt<St;pt++){let D=U[pt];Lr.isClockWise(D)&&(U[pt]=D.reverse())}}let Y=Lr.triangulateShape(S,U),K=S;for(let pt=0,St=U.length;pt<St;pt++){let D=U[pt];S=S.concat(D)}function $(pt,St,D){return St||console.error("THREE.ExtrudeGeometry: vec does not exist"),pt.clone().addScaledVector(St,D)}let V=S.length,L=Y.length;function F(pt,St,D){let Zt,xt,Vt,lt=pt.x-St.x,Ot=pt.y-St.y,ht=D.x-pt.x,A=D.y-pt.y,M=lt*lt+Ot*Ot,q=lt*A-Ot*ht;if(Math.abs(q)>Number.EPSILON){let rt=Math.sqrt(M),ct=Math.sqrt(ht*ht+A*A),at=St.x-Ot/rt,Ht=St.y+lt/rt,Pt=D.x-A/ct,Bt=D.y+ht/ct,he=((Pt-at)*A-(Bt-Ht)*ht)/(lt*A-Ot*ht);Zt=at+lt*he-pt.x,xt=Ht+Ot*he-pt.y;let vt=Zt*Zt+xt*xt;if(vt<=2)return new Ct(Zt,xt);Vt=Math.sqrt(vt/2)}else{let rt=!1;lt>Number.EPSILON?ht>Number.EPSILON&&(rt=!0):lt<-Number.EPSILON?ht<-Number.EPSILON&&(rt=!0):Math.sign(Ot)===Math.sign(A)&&(rt=!0),rt?(Zt=-Ot,xt=lt,Vt=Math.sqrt(M)):(Zt=lt,xt=Ot,Vt=Math.sqrt(M/2))}return new Ct(Zt/Vt,xt/Vt)}let Q=[];for(let pt=0,St=K.length,D=St-1,Zt=pt+1;pt<St;pt++,D++,Zt++)D===St&&(D=0),Zt===St&&(Zt=0),Q[pt]=F(K[pt],K[D],K[Zt]);let ot=[],ut,bt=Q.concat();for(let pt=0,St=U.length;pt<St;pt++){let D=U[pt];ut=[];for(let Zt=0,xt=D.length,Vt=xt-1,lt=Zt+1;Zt<xt;Zt++,Vt++,lt++)Vt===xt&&(Vt=0),lt===xt&&(lt=0),ut[Zt]=F(D[Zt],D[Vt],D[lt]);ot.push(ut),bt=bt.concat(ut)}for(let pt=0;pt<m;pt++){let St=pt/m,D=d*Math.cos(St*Math.PI/2),Zt=g*Math.sin(St*Math.PI/2)+_;for(let xt=0,Vt=K.length;xt<Vt;xt++){let lt=$(K[xt],Q[xt],Zt);yt(lt.x,lt.y,-D)}for(let xt=0,Vt=U.length;xt<Vt;xt++){let lt=U[xt];ut=ot[xt];for(let Ot=0,ht=lt.length;Ot<ht;Ot++){let A=$(lt[Ot],ut[Ot],Zt);yt(A.x,A.y,-D)}}}let $t=g+_;for(let pt=0;pt<V;pt++){let St=f?$(S[pt],bt[pt],$t):S[pt];x?(R.copy(N.normals[0]).multiplyScalar(St.x),C.copy(N.binormals[0]).multiplyScalar(St.y),P.copy(v[0]).add(R).add(C),yt(P.x,P.y,P.z)):yt(St.x,St.y,0)}for(let pt=1;pt<=h;pt++)for(let St=0;St<V;St++){let D=f?$(S[St],bt[St],$t):S[St];x?(R.copy(N.normals[pt]).multiplyScalar(D.x),C.copy(N.binormals[pt]).multiplyScalar(D.y),P.copy(v[pt]).add(R).add(C),yt(P.x,P.y,P.z)):yt(D.x,D.y,u/h*pt)}for(let pt=m-1;pt>=0;pt--){let St=pt/m,D=d*Math.cos(St*Math.PI/2),Zt=g*Math.sin(St*Math.PI/2)+_;for(let xt=0,Vt=K.length;xt<Vt;xt++){let lt=$(K[xt],Q[xt],Zt);yt(lt.x,lt.y,u+D)}for(let xt=0,Vt=U.length;xt<Vt;xt++){let lt=U[xt];ut=ot[xt];for(let Ot=0,ht=lt.length;Ot<ht;Ot++){let A=$(lt[Ot],ut[Ot],Zt);x?yt(A.x,A.y+v[h-1].y,v[h-1].x+D):yt(A.x,A.y,u+D)}}}et(),mt();function et(){let pt=s.length/3;if(f){let St=0,D=V*St;for(let Zt=0;Zt<L;Zt++){let xt=Y[Zt];zt(xt[2]+D,xt[1]+D,xt[0]+D)}St=h+m*2,D=V*St;for(let Zt=0;Zt<L;Zt++){let xt=Y[Zt];zt(xt[0]+D,xt[1]+D,xt[2]+D)}}else{for(let St=0;St<L;St++){let D=Y[St];zt(D[2],D[1],D[0])}for(let St=0;St<L;St++){let D=Y[St];zt(D[0]+V*h,D[1]+V*h,D[2]+V*h)}}i.addGroup(pt,s.length/3-pt,0)}function mt(){let pt=s.length/3,St=0;Ft(K,St),St+=K.length;for(let D=0,Zt=U.length;D<Zt;D++){let xt=U[D];Ft(xt,St),St+=xt.length}i.addGroup(pt,s.length/3-pt,1)}function Ft(pt,St){let D=pt.length;for(;--D>=0;){let Zt=D,xt=D-1;xt<0&&(xt=pt.length-1);for(let Vt=0,lt=h+m*2;Vt<lt;Vt++){let Ot=V*Vt,ht=V*(Vt+1),A=St+Zt+Ot,M=St+xt+Ot,q=St+xt+ht,rt=St+Zt+ht;ne(A,M,q,rt)}}}function yt(pt,St,D){l.push(pt),l.push(St),l.push(D)}function zt(pt,St,D){ee(pt),ee(St),ee(D);let Zt=s.length/3,xt=E.generateTopUV(i,s,Zt-3,Zt-2,Zt-1);ue(xt[0]),ue(xt[1]),ue(xt[2])}function ne(pt,St,D,Zt){ee(pt),ee(St),ee(Zt),ee(St),ee(D),ee(Zt);let xt=s.length/3,Vt=E.generateSideWallUV(i,s,xt-6,xt-3,xt-2,xt-1);ue(Vt[0]),ue(Vt[1]),ue(Vt[3]),ue(Vt[1]),ue(Vt[2]),ue(Vt[3])}function ee(pt){s.push(l[pt*3+0]),s.push(l[pt*3+1]),s.push(l[pt*3+2])}function ue(pt){r.push(pt.x),r.push(pt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return $y(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];i.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new pa[s.type]().fromJSON(s)),new n(i,t.options)}},Yy={generateTopUV:function(n,t,e,i,s){let r=t[e*3],o=t[e*3+1],a=t[i*3],l=t[i*3+1],c=t[s*3],h=t[s*3+1];return[new Ct(r,o),new Ct(a,l),new Ct(c,h)]},generateSideWallUV:function(n,t,e,i,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],u=t[i*3+2],f=t[s*3],d=t[s*3+1],g=t[s*3+2],_=t[r*3],m=t[r*3+1],p=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new Ct(o,1-l),new Ct(c,1-u),new Ct(f,1-g),new Ct(_,1-p)]:[new Ct(a,1-l),new Ct(h,1-u),new Ct(d,1-g),new Ct(m,1-p)]}};ya=class n extends on{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new H,f=new H,d=[],g=[],_=[],m=[];for(let p=0;p<=i;p++){let E=[],v=p/i,x=0;p===0&&o===0?x=.5/e:p===i&&l===Math.PI&&(x=-.5/e);for(let N=0;N<=e;N++){let C=N/e;u.x=-t*Math.cos(s+C*r)*Math.sin(o+v*a),u.y=t*Math.cos(o+v*a),u.z=t*Math.sin(s+C*r)*Math.sin(o+v*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),_.push(f.x,f.y,f.z),m.push(C+x,1-v),E.push(c++)}h.push(E)}for(let p=0;p<i;p++)for(let E=0;E<e;E++){let v=h[p][E+1],x=h[p][E],N=h[p+1][E],C=h[p+1][E+1];(p!==0||o>0)&&d.push(v,x,C),(p!==i-1||l<Math.PI)&&d.push(x,N,C)}this.setIndex(d),this.setAttribute("position",new Ee(g,3)),this.setAttribute("normal",new Ee(_,3)),this.setAttribute("uv",new Ee(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},va=class n extends on{constructor(t=new fa(new H(-1,-1,0),new H(-1,1,0),new H(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new H,l=new H,c=new Ct,h=new H,u=[],f=[],d=[],g=[];_(),this.setIndex(g),this.setAttribute("position",new Ee(u,3)),this.setAttribute("normal",new Ee(f,3)),this.setAttribute("uv",new Ee(d,2));function _(){for(let v=0;v<e;v++)m(v);m(r===!1?e:0),E(),p()}function m(v){h=t.getPointAt(v/e,h);let x=o.normals[v],N=o.binormals[v];for(let C=0;C<=s;C++){let R=C/s*Math.PI*2,P=Math.sin(R),T=-Math.cos(R);l.x=T*x.x+P*N.x,l.y=T*x.y+P*N.y,l.z=T*x.z+P*N.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=h.x+i*l.x,a.y=h.y+i*l.y,a.z=h.z+i*l.z,u.push(a.x,a.y,a.z)}}function p(){for(let v=1;v<=e;v++)for(let x=1;x<=s;x++){let N=(s+1)*(v-1)+(x-1),C=(s+1)*v+(x-1),R=(s+1)*v+x,P=(s+1)*(v-1)+x;g.push(N,C,P),g.push(C,R,P)}}function E(){for(let v=0;v<=e;v++)for(let x=0;x<=s;x++)c.x=v/e,c.y=x/s,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new n(new pa[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}},Hr=class extends us{static get type(){return"MeshPhongMaterial"}constructor(t){super(),this.isMeshPhongMaterial=!0,this.color=new _e(16777215),this.specular=new _e(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new _e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=pd,this.normalScale=new Ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Kn,this.combine=_h,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};tr=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},rh=class extends tr{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Qu,endingEnd:Qu}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case ju:r=t,a=2*e-i;break;case tf:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case ju:o=t,l=2*i-e;break;case tf:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(i-e)/(s-e),_=g*g,m=_*g,p=-f*m+2*f*_-f*g,E=(1+f)*m+(-1.5-2*f)*_+(-.5+f)*g+1,v=(-1-d)*m+(1.5+d)*_+.5*g,x=d*m-d*_;for(let N=0;N!==a;++N)r[N]=p*o[h+N]+E*o[c+N]+v*o[l+N]+x*o[u+N];return r}},oh=class extends tr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-e)/(s-e),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},ah=class extends tr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Hn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Vo(e,this.TimeBufferType),this.values=Vo(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Vo(t.times,Array),values:Vo(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new ah(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new oh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new rh(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Yo:e=this.InterpolantFactoryMethodDiscrete;break;case Dc:e=this.InterpolantFactoryMethodLinear;break;case ml:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Yo;case this.InterpolantFactoryMethodLinear:return Dc;case this.InterpolantFactoryMethodSmooth:return ml}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Zy(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===ml,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let u=a*i,f=u-i,d=u+i;for(let g=0;g!==i;++g){let _=e[u+g];if(_!==e[f+g]||_!==e[d+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*i,f=o*i;for(let d=0;d!==i;++d)e[f+d]=e[u+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Hn.prototype.TimeBufferType=Float32Array;Hn.prototype.ValueBufferType=Float32Array;Hn.prototype.DefaultInterpolation=Dc;ps=class extends Hn{constructor(t,e,i){super(t,e,i)}};ps.prototype.ValueTypeName="bool";ps.prototype.ValueBufferType=Array;ps.prototype.DefaultInterpolation=Yo;ps.prototype.InterpolantFactoryMethodLinear=void 0;ps.prototype.InterpolantFactoryMethodSmooth=void 0;lh=class extends Hn{};lh.prototype.ValueTypeName="color";ch=class extends Hn{};ch.prototype.ValueTypeName="number";hh=class extends tr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Jn.slerpFlat(r,0,o,c-a,o,c,l);return r}},Ma=class extends Hn{InterpolantFactoryMethodLinear(t){return new hh(this.times,this.values,this.getValueSize(),t)}};Ma.prototype.ValueTypeName="quaternion";Ma.prototype.InterpolantFactoryMethodSmooth=void 0;ms=class extends Hn{constructor(t,e,i){super(t,e,i)}};ms.prototype.ValueTypeName="string";ms.prototype.ValueBufferType=Array;ms.prototype.DefaultInterpolation=Yo;ms.prototype.InterpolantFactoryMethodLinear=void 0;ms.prototype.InterpolantFactoryMethodSmooth=void 0;uh=class extends Hn{};uh.prototype.ValueTypeName="vector";fh=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],g=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null}}},Jy=new fh,dh=class{constructor(t){this.manager=t!==void 0?t:Jy,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};dh.DEFAULT_MATERIAL_NAME="__DEFAULT";Sa=class extends rn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new _e(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},ba=class extends Sa{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(rn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new _e(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Yl=new Le,ed=new H,nd=new H,ph=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ct(512,512),this.map=null,this.mapPass=null,this.matrix=new Le,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ur,this._frameExtents=new Ct(1,1),this._viewportCount=1,this._viewports=[new Be(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;ed.setFromMatrixPosition(t.matrixWorld),e.position.copy(ed),nd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(nd),e.updateMatrixWorld(),Yl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Yl),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Yl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},mh=class extends ph{constructor(){super(new js(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Gr=class extends Sa{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(rn.DEFAULT_UP),this.updateMatrix(),this.target=new rn,this.shadow=new mh}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},Ah="\\[\\]\\.:\\/",Ky=new RegExp("["+Ah+"]","g"),Ch="[^"+Ah+"]",Qy="[^"+Ah.replace("\\.","")+"]",jy=/((?:WC+[\/:])*)/.source.replace("WC",Ch),tv=/(WCOD+)?/.source.replace("WCOD",Qy),ev=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ch),nv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ch),iv=new RegExp("^"+jy+tv+ev+nv+"$"),sv=["material","materials","bones","map"],gh=class{constructor(t,e,i){let s=i||Fe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Fe=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Ky,"")}static parseTrackName(t){let e=iv.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);sv.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Fe.Composite=gh;Fe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Fe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Fe.prototype.GetterByBindingType=[Fe.prototype._getValue_direct,Fe.prototype._getValue_array,Fe.prototype._getValue_arrayElement,Fe.prototype._getValue_toArray];Fe.prototype.SetterByBindingTypeAndVersioning=[[Fe.prototype._setValue_direct,Fe.prototype._setValue_direct_setNeedsUpdate,Fe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Fe.prototype._setValue_array,Fe.prototype._setValue_array_setNeedsUpdate,Fe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Fe.prototype._setValue_arrayElement,Fe.prototype._setValue_arrayElement_setNeedsUpdate,Fe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Fe.prototype._setValue_fromArray,Fe.prototype._setValue_fromArray_setNeedsUpdate,Fe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];zv=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170")});function Ln(n,t,e,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;Xr.copy(t),Xr[i]=0,Xr.normalize();let c=.5*o/(o+a),h=1-Xr.angleTo(n)/l;return Math.sign(Xr[e])===1?h*c:a/(o+a)+c+c*(1-h)}var Xr,Ra,Rd=fr(()=>{Ca();Xr=new H;Ra=class extends Vn{constructor(t=1,e=1,i=1,s=2,r=.1){if(s=s*2+1,r=Math.min(t/2,e/2,i/2,r),super(1,1,1,s,s,s),s===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new H,l=new H,c=new H(t,e,i).divideScalar(2).subScalar(r),h=this.attributes.position.array,u=this.attributes.normal.array,f=this.attributes.uv.array,d=h.length/6,g=new H,_=.5/s;for(let m=0,p=0;m<h.length;m+=3,p+=2)switch(a.fromArray(h,m),l.copy(a),l.x-=Math.sign(l.x)*_,l.y-=Math.sign(l.y)*_,l.z-=Math.sign(l.z)*_,l.normalize(),h[m+0]=c.x*Math.sign(a.x)+l.x*r,h[m+1]=c.y*Math.sign(a.y)+l.y*r,h[m+2]=c.z*Math.sign(a.z)+l.z*r,u[m+0]=l.x,u[m+1]=l.y,u[m+2]=l.z,Math.floor(m/d)){case 0:g.set(1,0,0),f[p+0]=Ln(g,l,"z","y",r,i),f[p+1]=1-Ln(g,l,"y","z",r,e);break;case 1:g.set(-1,0,0),f[p+0]=1-Ln(g,l,"z","y",r,i),f[p+1]=1-Ln(g,l,"y","z",r,e);break;case 2:g.set(0,1,0),f[p+0]=1-Ln(g,l,"x","z",r,t),f[p+1]=Ln(g,l,"z","x",r,i);break;case 3:g.set(0,-1,0),f[p+0]=1-Ln(g,l,"x","z",r,t),f[p+1]=1-Ln(g,l,"z","x",r,i);break;case 4:g.set(0,0,1),f[p+0]=1-Ln(g,l,"x","y",r,t),f[p+1]=1-Ln(g,l,"y","x",r,e);break;case 5:g.set(0,0,-1),f[p+0]=Ln(g,l,"x","y",r,t),f[p+1]=1-Ln(g,l,"y","x",r,e);break}}}});function Rh(n,t){let e=new Oi,i=n(),s=[],r=(x,N,C,R,P,T,S=0,U=0)=>i.box(P,38-T,S,x,N,C,R,U),o=(x,N,C,R=qn)=>i.rod([x[0],38-x[1],x[2]],[N[0],38-N[1],N[2]],C,R),a=3,l=18+10*a,c=Math.max(26,l*.78),h=42+4*a,u=15+2*a;r(50,30,40,t,0,-8,0,10),r(46,8,39,Ri,-2,3,0,3.8),r(34,5,30,qn,0,6,0,2);for(let x of[-1,1])r(24,9,4,Ri,-5,-8,x*19,2),r(15,4.5,2,qn,-7,-8,x*20.5,1),r(3,3,1,ul,3,-8,x*21,.45),r(4,3.4,5,ul,23.5,1,x*10,1),i.orb(25.25,47,x*6.72,1.4,5.6,3.76,"#fffdf4");r(10,6,10,qn,0,-26,0,2);let f=new Vn(u*1.8,.9,3.4),d=new _a(u,20).rotateX(-Math.PI/2),g=new fs({color:qn}),_=new fs({color:qn,transparent:!0,opacity:.14,depthWrite:!1,side:kn});_.forceSinglePass=!0;let m=new Nr(f,g,4),p=new Nr(d,_,4),E=new Le;m.instanceMatrix.setUsage(gd);for(let x of[-1,1])for(let N of[-1,1]){let C=x*h*.8,R=N*h*.62;o([0,-26,0],[C,-28,R],2.6),o([0,-26,0],[C*.64,-27.28,R*.64],3.5,Ri);for(let[P,T,S,U]of[[5.3,7,69.5,qn],[5.7,4,68.9,t],[2.3,2.2,76.1,t]])i.mesh(new Hi(P,P,T,10),U,C,S,R);p.setMatrixAt(s.length,E.makeTranslation(C,74.5,R)),s.push(new H(C,74.5,R))}r(l,20,c,Ri,0,22,0,4),r(l+2,4,c+2,hl,0,13,0,1.8);for(let x of[-1,1]){r(9,5,2,qn,0,14,x*(c/2+.6),.9),r(l,3,.8,t,0,25.9,x*(c/2+.4));let N=x*(l/2-6);o([N,5,0],[N,13,0],1.2);let C=x*(c/2+5);o([-l/2-12,35,C],[l/2+12,35,C],2.2);for(let R of[-1,1]){let P=l/2+2,T=c/2+2;o([R*15,3,x*10],[R*P,3,x*T],1.6),o([R*P,3,x*T],[R*(P+5),34,C],1.6),i.orb(R*P,35,x*T,2.1,2.1,2.1,qn)}}e.add(i.finish(),m,p);function v(x){for(let N=0;N<s.length;N++)E.makeRotationY(x*38*(N%2?-1:1)+N),m.setMatrixAt(N,E.setPosition(s[N]));m.instanceMatrix.needsUpdate=!0}return v(0),{unit:e,spin:v}}var Id=fr(()=>{Ca();gr()});var Pd={};dp(Pd,{createSleigh:()=>lv});function Ph(){let n=[],t=[],e=[],i=[];function s(h,u,f,d,g){let{position:_,normal:m}=h.attributes,p=n.length/3,E=new _e(u);for(let x=0;x<_.count;x++)n.push(_.getX(x)+f,_.getY(x)+d,_.getZ(x)+g),t.push(m.getX(x),m.getY(x),m.getZ(x)),e.push(E.r,E.g,E.b);let v=h.index;for(let x=0;x<(v?.count??_.count);x++)i.push(p+(v?v.getX(x):x));h.dispose()}function r(h,u,f,d,g,_,m){s(new ya(1,12,8).scale(d,g,_),m,h,u,f)}function o(h,u,f,d,g,_,m,p=0){s(p?new Ra(d,g,_,1,p):new Vn(d,g,_),m,h,u,f)}function a(h,u,f,d){let g=Mi(...u).sub(Mi(...h)),_=new Hi(f,f,g.length(),8);_.applyQuaternion(new Jn().setFromUnitVectors(Mi(0,1,0),g.normalize())),s(_,d,...Mi(...h).lerp(Mi(...u),.5).toArray())}function l(h,u,f){let d=new Or(h.map(g=>Mi(...g)));s(new va(d,h.length*3,u,6,!1),f,0,0,0)}function c(){let h=new on;return h.setAttribute("position",new Ee(n,3)),h.setAttribute("normal",new Ee(t,3)),h.setAttribute("color",new Ee(e,3)),h.setIndex(i),new Qe(h,new Hr({vertexColors:!0,shininess:38,specular:4273991}))}return{mesh:s,orb:r,box:o,rod:a,curve:l,finish:c}}function ov(n){let t=[[0,0],[.86,0],[.948,.014],[.985,.06],[1,.2],[.992,.34],[.957,.5],[.9,.665],[.862,.746],[.802,.827],[.695,.909],[.56,.975],[.34,.998],[0,1]],e=.82;n.mesh(new ga(t.map(([i,s])=>new Ct(i,1.45*s)),28),Cn.red,0,e,0);for(let i of[-1,1])n.orb(.88,e+1.45*.59,i*.325,.105,.325,.202,"#fffdf7");n.mesh(new Hi(.74,.58,.5,8).rotateY(Math.PI/8),Ri,0,2.45,0);for(let i of[-1,1])for(let s of[-1,0,1])n.orb(s*.26,2.47,i*.61,.046,.137,.046,"#bcb2af");n.orb(0,2.72,0,.88,.153,.84,sr),n.orb(-.12,2.97,0,.81,.46,.77,"#da1534"),n.orb(-.47,3.19,0,.74,.4,.54,Ih),n.orb(-1,3.05,0,.42,.36,.33,Ih),n.orb(-1.36,2.85,0,.29,.29,.29,sr),n.orb(1,1.06,0,.46,.44,.75,"#f1e6dd");for(let i of[-1,1]){for(let s=0;s<5;s++){let r=s/4;n.orb(1.22-.73*r*r,.81+r*.6,i*.78*r,.285,.29,.24,sr)}n.orb(1.24,1.29,i*.33,.27,.155,.395,"#fffdf3")}n.orb(1.32,1.43,0,.19,.145,.19,"#f48b75")}function av(){let n=Ph();n.box(-.25,.615,0,4.55,.36,1.94,rv,.16);for(let t of[-1,1]){let e=t*.79;n.rod([-1.53,.1,e],[-1.21,.57,e],.086,qr),n.rod([1.36,.1,e],[1.04,.57,e],.086,qr),n.curve([[-2.58,.17,e],[-1.75,.09,e],[1.73,.09,e],[2.52,.22,e],[2.85,.71,e],[2.58,1.04,e],[2.31,.87,e]],.08,qr);let i=[[-2.68,1.68],[-2.38,1.62],[-1.5,.98],[-.35,.87],[1.53,.9],[2.28,1.27]],s=new Br;s.moveTo(...i[0]);for(let r of i.slice(1))s.lineTo(...r);s.quadraticCurveTo(1.94,.45,1.52,.45),s.lineTo(-1.86,.45),s.quadraticCurveTo(-2.44,.46,...i[0]),n.mesh(new xa(s,{depth:.11,bevelThickness:.03,bevelSize:.04,bevelSegments:2,curveSegments:6}),Ih,0,0,t*1.006-.055),n.curve(i.map(([r,o])=>[r,o,t*1.006]),.062,qr);for(let r=0;r<4;r++)n.orb(-1.68+r*.97,.68,t*1.094,.074,.074,.054,sr)}for(let[t,e,i,s,r]of[[-1.83,0,1.52,Cn.leaf,qr],[-1.43,-.62,.98,Cn.milk,sr],[-1.43,.62,1.02,"#e76230",sr]]){n.box(t,.8+i/2,e,.88,i,.84,s,.06),n.box(t,.8+i/2,e,.16,i+.015,.864,r),n.box(t,.8+i,e,.9,.105,.86,r);for(let o of[-1,1])n.orb(t+o*.129,.9+i,e,.16,.13,.084,r)}return ov(n),n.finish()}function lv(n){let t=document.createElement("canvas");t.className="lobby-sleigh",t.hidden=!0,t.setAttribute("aria-hidden","true");let e=t.getContext("webgl2",{alpha:!0,antialias:!0,powerPreference:"low-power"});if(!e)return null;let i=new oa({canvas:t,context:e,alpha:!0,antialias:!0}),s=new aa,r=new js(-6.875,6.875,2.75,-2.75,.1,90),o=av(),a=[Rh(Ph,Cn.leaf),Rh(Ph,Cn.red)],l=new Hi(.036,.036,1,6),c=new Hr({color:15377203,emissive:6501126}),h=a.map(({unit:v})=>{v.scale.setScalar(.0195),v.rotation.order="YZX";let x=new Qe(l,c);return s.add(v,x),x}),u=new Gr("#fff3e4",2.04),f=new Gr("#ffcc8b",2.54),d=new ba("#fffafd","#b6abd8",1.86);s.add(o,u,f,d),n.append(t);let g=-1/0,_=0,m=Mi(0,1,0),p=Mi(0,0,0),E=Mi(0,0,0);return{hide(){t.hidden||(t.hidden=!0)},draw({x:v,y:x,height:N,direction:C,progress:R,climb:P,offset:T,depth:S},U){t.hidden&&(t.hidden=!1);let J=Math.ceil(Math.min(264,N*2));if(J!==_&&(_=J,i.setSize(Math.ceil(2.5*_),_,!1),t.style.width=N*2.5+"px",t.style.height=N+"px",g=-1/0),t.style.transform=`translate3d(${v-1.25*N}px, ${x-.5*N}px, 0)`,U>=g&&U-g<.031)return;g=U;let Y=R*Math.PI*2+T,K=.425+.15*Math.sin(Y-.65),$=.135*Math.sin(Y*2)-.18*P;r.zoom=S,r.updateProjectionMatrix(),r.position.set(2.85+28*Math.sin(K),6.65+.8*Math.sin(Y),C*28*Math.cos(K)),r.lookAt(2.85,1.94,0),u.position.set(4,8,C*6),f.position.set(-2,5,-C*5),o.position.y=.09*Math.sin(U*2.1+T)-1.24*P,o.rotation.set(C*$,.07*Math.sin(Y),$*.39+.57*P);for(let[V,{unit:L,spin:F}]of a.entries()){let Q=C*(1-2*V),ot=1.42+V*.56+(1.55+2.1*V)*P+.16*Math.sin(U*2.6+V);L.position.set(5.02+V*2.67,ot,Q*(.57+.15*Math.sin(Y+V))),L.rotation.set($+Q*.06,Q*.09,-.086+.52*P+.038*Math.cos(U*2+V)),F(U+V),o.localToWorld(p.set(2.23,1.22,Q*1.006)),L.localToWorld(E.set(-23,40,0));let ut=h[V];ut.position.lerpVectors(p,E,.5),ut.scale.y=p.distanceTo(E),ut.quaternion.setFromUnitVectors(m,E.sub(p).normalize())}i.render(s,r)},dispose(){let v=new Set;s.traverse(x=>{x.isInstancedMesh&&v.add(x),x.isMesh&&(v.add(x.geometry),v.add(x.material))});for(let x of v)x.dispose();i.dispose(),i.forceContextLoss(),t.remove()}}}var Mi,sr,qr,Ih,rv,Ld=fr(()=>{Ca();Rd();gr();Id();Mi=(n,t,e)=>new H(n,t,e),sr="#fff5e4",qr="#ffbb42",Ih="#ce0b2e",rv="#7b132a"});var Qa=["jump","happy","love"],pp={jump:`<path d="M4 30q14 6 28 0M4 21v4m28-5v5" fill="none" stroke="#8fe4ff" stroke-width="2.2"/>
    <path d="M13 7a5 5 0 0 1 10 0" fill="none" stroke="#fff" stroke-width="2.3"/>
    <path d="M9 7h18l-2 5H11z" fill="#ffece3" stroke="#fff" stroke-width="1.5"/>
    <path d="M6 23q0-11 11-11h2q11 0 11 11 0 5-6 5H12q-6 0-6-5" fill="#ed2846" stroke="#fff" stroke-width="1.6"/>
    <path d="M14 19v3m8-3v3" stroke="white" stroke-width="3.4"/>`,happy:`<path d="M7 25q0-14 11-14t11 14q0 6-6 6H13q-6 0-6-6" stroke="#fff0bc" fill="#ffca42" stroke-width="1.6"/>
    <path d="M13 7a5 5 0 0 1 10 0M10 7h16l-1.5 4h-13z" fill="none" stroke="#fff8dc" stroke-width="2.1"/>
    <path d="M11 22q2.8-5 5.4 0m3.2 0q2.6-5 5.4 0" fill="none" stroke="#571f25" stroke-width="2.8"/>
    <path d="M11 26h2m10 0h2" stroke="#f78642" stroke-width="2.4"/>
    <path d="M4 10v5m-2.5-2.5h5M31 5v6m-3-3h6" stroke="#fff499" stroke-width="1.9"/>`,love:`<path d="M18 31C14 28 3 20 3 13 3 5 13 2 18 10 23 2 33 5 33 13 33 20 22 28 18 31Z" fill="#ff597d" stroke="#ffd6e1" stroke-width="2"/>
    <path d="M7 14q.2-4 4-4" fill="none" stroke="#fffbf6" stroke-width="2.8"/>
    <path d="M29 23v7m-3.5-3.5h7" stroke="#fff4d8" stroke-width="2"/>`};function $h(n,t){let e=document.createElement("div");e.className="lobby-emotes",e.setAttribute("role","group"),e.setAttribute("aria-label","Emotes visible to everyone in this lobby"),e.hidden=!0;let i=document.createElement("span");i.className="lobby-emote-status",i.setAttribute("role","status");let s,r,o=Qa.map(a=>{let l=document.createElement("button");l.type="button",l.dataset.emote=a,l.title="Show everyone in this lobby";let c=a[0].toUpperCase()+a.slice(1);return l.innerHTML=`<svg width="32" height="32" viewBox="0 0 36 36" aria-hidden="true" stroke-linecap="round" stroke-linejoin="round">${pp[a]}</svg><span>${c}</span>`,l.addEventListener("click",()=>{if(!(e.hidden||s||l.disabled||!t(a))){l.classList.add("is-sent");for(let h of o)h.setAttribute("aria-disabled","true");s=setTimeout(()=>{for(let h of o)h.removeAttribute("aria-disabled");l.classList.remove("is-sent"),s=null},1100)}}),l});return e.append(...o,i),n.append(e),{show(a,l=!0){e.hidden=!a;for(let c of o)c.disabled=!l;!a||!l?i.textContent=a?"Connecting\u2026":"":i.textContent==="Connecting\u2026"&&(i.textContent="")},notice(a){clearTimeout(r),i.textContent=a,r=setTimeout(()=>{i.textContent=""},1800)}}}var En=(n,t,e)=>{let i=document.createElement(n);return t&&(i.className=t),e&&(i.textContent=e),i};function Zh(n,{reduced:t=!1,art:e=()=>null,start:i=null,go:s=()=>{}}={}){let r=En("nav","lobby-stands-nav");r.setAttribute("aria-label","Games in this round"),r.hidden=!0;let o=En("button","lobby-stands-arrow"),a=En("button","lobby-stands-arrow");o.type=a.type="button",o.setAttribute("aria-label","Previous game"),a.setAttribute("aria-label","Next game");let l=En("div","lobby-stands-label"),c=En("strong"),h=En("small");l.setAttribute("aria-live","polite"),l.append(c,h),r.append(o,l,a);let u=En("div","lobby-screens");u.hidden=!0;let f=En("small","lobby-screen-credit","\xA9 OpenStreetMap contributors");f.hidden=!0,n.append(u,r,f);let d=[],g=null,_=-1,m=0,p=new Map;function E(L){let{game:F,live:Q,drawn:ot}=L,ut=F.status==="finished";L.node.classList.toggle("is-finished",ut);let bt=ot?ut?"Replay":"Live":F.status==="queued"?"Waiting":"Practice match",$t=ot?L.picture.dataset.clock:"",et=$t?`${bt} \xB7 ${$t}`:bt;Q.textContent!==et&&(Q.textContent=et)}function v(L,F,Q){let ot=L.base?F.width/L.base:0;(!L.base||Q||ot<.7||ot>1.4)&&(!L.base||Math.abs(F.width-L.base)>.5||Math.abs(F.height-L.baseH)>.5)&&(L.node.classList.toggle("is-portrait",F.width<F.height*1.12),L.base=F.width,L.baseH=F.height,Object.assign(L.node.style,{width:`${F.width.toFixed(1)}px`,height:`${F.height.toFixed(1)}px`}),L.node.style.setProperty("--sw",`${F.width.toFixed(0)}px`));let ut=F.width/L.base,bt=Math.abs(ut-1)<.002?`translate(${Math.round(F.left)}px, ${Math.round(F.top)}px)`:`translate(${F.left.toFixed(1)}px, ${F.top.toFixed(1)}px) scale(${ut.toFixed(4)})`;L.move!==bt&&(L.move=bt,L.node.style.transform=bt)}function x(L){let F=p.get(L.code);if(!F){let $t=En("article","lobby-screen");$t.hidden=!0;let et=En("canvas","lobby-screen-picture");et.setAttribute("aria-hidden","true");let mt=En("span","lobby-screen-live","Live"),Ft=En("a","lobby-screen-watch");$t.append(et,mt,Ft),u.append($t),F={node:$t,picture:et,live:mt,action:Ft},p.set(L.code,F)}let Q=L.map||`Lobby ${L.code}`;F.node.setAttribute("aria-label",`${Q}, game ${L.code}`);let ot=L.status==="finished",ut=L.status!=="cancelled"&&L.status!=="queued",bt=ot?"Watch replay":ut?"Watch game":L.status==="queued"?"Starting soon":"No contest";if(F.action.textContent!==bt&&(F.action.textContent=bt),ut?F.action.setAttribute("href",L.href):F.action.removeAttribute("href"),F.action.setAttribute("aria-label",`${bt}: ${Q}, game ${L.code}`),F.node.classList.toggle("is-mine",L.code===g),F.game?.status!==L.status&&!ut&&(F.drawn=!1,F.render=null,F.node.classList.remove("has-start")),F.game=L,!F.town||F.town!==L.town){F.drawn=!1,F.render=null,F.town=L.town,F.node.classList.remove("has-start");let $t=e(L.town);F.node.style.setProperty("--art",$t?`url("${$t}")`:"none");let et=L.town&&e(`${L.town}-portrait`);et?F.node.style.setProperty("--portrait-art",`url("${et}")`):F.node.style.removeProperty("--portrait-art")}return E(F),F}let N=[],C=!1;function R(L){!i||L.queued||!L.game?.town||L.game.status==="queued"||L.game.status==="cancelled"||(L.queued=!0,N.push(L),P())}function P(){if(C||!N.length)return;let L=N.shift(),F=L.town;if(!L.node.isConnected){L.queued=!1,P();return}C=!0;let Q=L.game.status,ot=()=>{L.queued=!1,L.node.isConnected&&Q!==L.game.status&&R(L),C=!1,setTimeout(P,120)};i(L.game).then(ut=>{ut&&L.town===F&&L.node.isConnected&&Q===L.game.status&&(ut(L.picture,L.rect),L.render=ut,L.ratio=L.rect&&L.rect.width/L.rect.height,L.drawn=!0,L.node.classList.add("has-start"),E(L))}).catch(ut=>{console.warn("Could not draw the match on the stand",ut)}).finally(ot)}setInterval(()=>{if(!(u.hidden||document.hidden))for(let L of p.values())!L.node.hidden&&L.game?.status==="running"&&R(L)},5e3);function S(){let L=d[_];if(!L)return;let F=d.length,Q=L.code===g;c.textContent=L.map||`Lobby ${L.code}`,h.textContent=`${Q?"Your game":`Game ${_+1} of ${F}`} \xB7 ${L.code}`,r.classList.toggle("is-mine",Q),o.disabled=a.disabled=F<2}let U=0,J=-1e9,Y=-1e9,K=null,$=()=>!r.hidden&&d.length>1;n.addEventListener("wheel",L=>{if(!$())return;L.preventDefault();let F=performance.now(),ot=(Math.abs(L.deltaX)>Math.abs(L.deltaY)?L.deltaX:L.deltaY)*(L.deltaMode===1?16:L.deltaMode===2?400:1);if(F<Y&&F-J<650){Y=F+220;return}U+=ot,Math.abs(U)>=80&&(s(Math.sign(U)),U=0,J=F,Y=F+220)},{passive:!1}),n.addEventListener("pointerdown",L=>{$()&&L.pointerType!=="mouse"&&(K={x:L.clientX,id:L.pointerId})}),n.addEventListener("pointerup",L=>{if(!K||L.pointerId!==K.id)return;let F=L.clientX-K.x;K=null,Math.abs(F)>50&&s(F<0?1:-1)}),n.addEventListener("pointercancel",()=>{K=null});let V=L=>{$()&&(L.key==="ArrowLeft"&&(L.preventDefault(),s(-1)),L.key==="ArrowRight"&&(L.preventDefault(),s(1)),L.key==="Home"&&(L.preventDefault(),s(0,!0)))};return r.addEventListener("keydown",V),u.addEventListener("keydown",V),o.addEventListener("click",()=>s(-1)),a.addEventListener("click",()=>s(1)),{set(L,F){d=L,g=F;let Q=new Set(L.map(bt=>bt.code));for(let[bt,$t]of p)Q.has(bt)||($t.node.remove(),p.delete(bt));let ot=p.size===0;for(let bt of L)if(p.has(bt.code)||ot&&bt.code===F){let $t=p.get(bt.code)?.game?.status,et=x(bt);$t&&$t!==bt.status&&R(et)}let ut=p.get(F);ut&&!ut.drawn&&R(ut),S()},place(L){if(L.length){let{top:Q,width:ot,height:ut}=L[0].rect;r.style.setProperty("--tv-half",`${Math.round(ot/2)}px`),r.style.setProperty("--tv-middle",`${Math.round(Q+ut/2)}px`)}let F=new Set;for(let{index:Q,rect:ot}of L){let ut=d[Q];if(!ut)continue;let bt=x(ut);F.add(ut.code),v(bt,ot,!1),bt.rect=ot,bt.node.hidden=!1,bt.drawn||R(bt)}for(let[Q,ot]of p)F.has(Q)||(ot.node.remove(),p.delete(Q));clearTimeout(m),m=setTimeout(()=>{for(let Q of p.values())if(Q.rect){v(Q,Q.rect,!0);let ot=Q.rect.width/Q.rect.height;Q.render&&(!Q.ratio||Math.abs(Q.ratio-ot)>.02)&&(Q.render(Q.picture,Q.rect),Q.ratio=ot)}},160)},current(L){_=L,S()},show(L){r.hidden=u.hidden=f.hidden=!L}}}var ys={w:4.7,h:7,gap:4.2},An={half:2.3,rise:3.6,y:1.2,stroke:1.9},Kh=.17,Qh=()=>Math.random()<.2?.26:1.8+Math.random()*3.8;function jh(n){if(n<=0||n>=1)return 0;let t=Math.sin(n*Math.PI);return n<=.5?t:t*t}var Jh=n=>Math.max(0,Math.min(1,n));function tu(n,t){let e=Jh(n.arc*2),i=Jh(n.arc*2-1),s=1-e,r=n.w+(An.half*2+An.stroke-n.w)*e,o=n.h+(An.stroke-n.h)*e,a=An.y*e,l=Math.min(.9,n.top+t*(1-n.top-n.bottom)*.95)*s,c=a-o/2+l*o,h=a+o/2-Math.min(.6,n.bottom)*s*o,u=Math.tan(n.tilt*Math.PI/180)*s;return{w:r,h:o,my:a,yT:c,yB:h,tan:u,bend:i,rise:An.rise*(1-t*.6)*i}}var Ci={h:1,me:1.12},ri={unit:1/31,view:[-14,-38,28,40],handle:11.9,gap:4.2,eye:[4.7,7],basket:8.2},mp={bean:{w:23,top:-19,eyes:-9},round:{w:21,top:-20.5,eyes:-10},box:{w:22,top:-18,eyes:-9},tall:{w:17,top:-24,eyes:-12.5},dome:{w:25,top:-16,eyes:-8}},bv=Object.keys(mp);var hn={half:6.4,row:1.5,space:1.5,max:6,phases:2,jitter:[.12,.16]},tl={height:2.75,dist:6,lead:.27,feet:.945},gp={height:1.1,dist:2.5,lead:.42,feet:.955};var el=.9,co=4.2,nl=3.3,ja=(n,t)=>n.map((e,i)=>e-t[i]),ao=(n,t)=>n[0]*t[0]+n[1]*t[1]+n[2]*t[2],eu=(n,t)=>[n[1]*t[2]-n[2]*t[1],n[2]*t[0]-n[0]*t[2],n[0]*t[1]-n[1]*t[0]],nu=n=>{let t=Math.hypot(...n);return n.map(e=>e/t)},ge=(n,t,e)=>Math.min(e,Math.max(t,n)),ze=(n,t,e)=>n+(t-n)*e,un=n=>n*n*n*(n*(n*6-15)+10);function xe(n,t){let e=Math.imul(n+1,2654435761)^Math.imul(t+7,2246822507);return e=Math.imul(e^e>>>15,739982445),e=Math.imul(e^e>>>12,695872825),((e^e>>>15)>>>0)/4294967296}function il({loc:n,target:t,f:e,cx:i,cy:s}){let r=nu(ja(t,n)),o=nu(eu(r,[0,0,1])),a=eu(o,r);return{loc:n,target:t,f:e,cx:i,cy:s,forward:r,right:o,up:a,depth:l=>ao(ja(l,n),r),project(l){let c=ja(l,n),h=Math.max(.05,ao(c,r));return{x:i+e*ao(c,o)/h,y:s-e*ao(c,a)/h,depth:h}}}}function Ms({yaw:n,dist:t,height:e,f:i,cx:s,cy:r}){let o=Math.sin(n),a=Math.cos(n),l=[t*o,-t*a,e];return{...il({loc:l,target:[l[0]-o*1e3,l[1]+a*1e3,e],f:i,cx:s,cy:r}),view:{yaw:n,dist:t,height:e,f:i,cx:s,cy:r}}}var _p=(n,t,e)=>Object.fromEntries(Object.keys(n).map(i=>[i,i==="f"?Math.exp(ze(Math.log(n.f),Math.log(t.f),e)):ze(n[i],t[i],e)]));function ou(n,{height:t,dist:e,lead:i,feet:s},r,o=.5){let a=n.height,l=Ci.h*Ci.me,c=i*a*e/l;return{yaw:r,dist:e,height:t,f:c,cx:n.left+n.width*o,cy:n.top+a*(s-i*t/l)}}function pr(n){let t=n.focus??.5,e=Math.min(1-t,t-(t>.5?.33:0)),i=n.width*(1-t)-.11*Math.min(n.width,n.height),s=n.dock&&i<(n.width<=1032?235:280)?62:0,r=Math.max(96,n.height-s),o=Math.min(r,n.width*e/.54),a=n.top+(r-o)*.52;return ou({...n,top:a,height:o},tl,0,t)}function ho(n){let t=Math.min(n.height,n.width*.96),e=n.top+(n.height-t)*.55;return ou({...n,height:t,top:e},gp,Math.PI)}var sl=n=>n===0?1:Math.min(hn.max,n+1);function xp(n){let t=hn.space,e=(sl(n)-1)/2%1*t,s=n%hn.phases/hn.phases*t-e;for(;s>t/2;)s-=t;for(;s<=-t/2;)s+=t;return s}var dr=[{k:0,row:0,x:0,y:0}];function au(n){for(let t=dr.at(-1).row+1;dr.length<=n;t++){let e=sl(t),i=[],s=xp(t);for(let r=0;r<e;r++)i.push((r-(e-1)/2)*hn.space+s);i.sort((r,o)=>Math.abs(r)-Math.abs(o)||r-o);for(let r of i){let o=dr.length;dr.push({k:o,row:t,x:r+(xe(o,1)-.5)*2*hn.jitter[0],y:t*hn.row+(xe(o,2)-.5)*2*hn.jitter[1]})}}return dr[n]}var lo={slope:.09,rise:1.35,length:32},mr=n=>n.cy-Math.max(0,n.forward[1])*n.f*lo.slope,fn=n=>n>0?lo.slope*n+lo.rise*(1-Math.exp(-n/lo.length)):0,lu=n=>[n.x,n.y,fn(n.y)];var yp=3,vp=()=>Array.from({length:yp},(n,t)=>sl(t+1)).reduce((n,t)=>n+t,0);function cu(n,t,e=[]){let i=Math.min(vp(),t.length),s=h=>typeof e[h]=="number"&&Number.isFinite(e[h])?e[h]:-1/0,r=t.map((h,u)=>u).sort((h,u)=>s(u)-s(h)||h-u).slice(0,i),o=new Map,a=new Set;r.forEach((h,u)=>{o.set(t[h],u+1),a.add(u+1)});for(let h of t){if(o.has(h))continue;let u=n.get(h);u!==void 0&&u>i&&!a.has(u)&&(o.set(h,u),a.add(u))}let l=i+1;for(let h of t)if(!(o.has(h)||!n.has(h))){for(;a.has(l);)l++;o.set(h,l),a.add(l)}let c=Math.max(i,...a);for(let h of t)o.has(h)||(o.set(h,++c),a.add(c));return o}function hu(n){let t=n.map(()=>0);return n.map((e,i)=>[e,i]).filter(([e])=>typeof e=="number"&&Number.isFinite(e)).sort((e,i)=>i[0]-e[0]||e[1]-i[1]).slice(0,3).forEach(([,e],i)=>{t[e]=i+1}),t}var Mp=[60,30,20,15];function uu({share:n=.75,steps:t=Mp,settle:e=2e3,hold:i=4e3,window:s=12}={}){let r=0,o=0,a=-1,l=-1,c=t.map(()=>i),h=t.map(()=>-1/0),u=[],f=[],d=[],g=p=>1e3/t[p],_=p=>[...p].sort((E,v)=>E-v)[p.length>>1],m=()=>{u=[],f=[],d=[],a=l=-1};return{get fps(){return t[r]},get interval(){return g(r)},room(p){return r===0&&u.length>0&&o<n*p},frame(p,E,v,x=p){if(u.push(p),f.push(x),d.push(E>g(r)+12?1:0),u.length>s&&(u.shift(),f.shift(),d.shift()),o=_(u),u.length<s)return!1;let N=d.reduce((R,P)=>R+P,0)/d.length,C=o>n*g(r);if((C||N>.5)&&r<t.length-1)return C||(h[r]=v+c[r],c[r]=Math.min(c[r]*2,6e4)),r++,m(),!1;if(r>0&&v>h[r-1]&&o<n*.85*g(r-1)&&N<.2){if(a<0)a=v;else if(v-a>e)return r--,m(),!1}else a=-1;if(r===t.length-1&&(N>.5&&!C||C&&o>3*_(f))){if(l<0)l=v;else if(v-l>e)return m(),!0}else l=-1;return!1}}}var rl=.52;function fu(n,t=0){let e=(n/rl+t)*Math.PI;return{bounce:Math.abs(Math.sin(e)),sway:Math.sin(e),squash:1-.05*Math.abs(Math.cos(e))}}function du(n,t=co){let e=ge(n/el,0,1),i=un(ge((e-.15)/.6,0,1));return{rift:e<.2?un(e/.2):e>.75?1-un((e-.75)/.25):1,beam:Math.sin(ge(e/.85,0,1)*Math.PI),lift:i*t,alpha:1-ge((e-.55)/.2,0,1),done:e>=1}}var vs=[[0,2.4],[1.4,2.7],[2.8,3]],iu=[[0,2],[-2.77,2],[2.77,2],[-1.7,1],[1.7,1],[-1.2,0],[1.2,0],[-3.2,1],[3.2,1],[-3,0],[3,0]],Qt={gap:40,seats:iu.map(([n,t])=>[n,vs[t][0],vs[t][1]]),seatRow:iu.map(([,n])=>n),rows:vs,bench:1.4,wall:7.6,parapet:.2,width:8.4,screen:{y:-2.65,w:12.8,h:5.6,z:2.18},cam:{back:6.55,height:4.72,feet:.888,top:.12},far:26.8,final:12.2},ol=n=>[vs[n][0]-Qt.bench/2,n===vs.length-1?Qt.wall:vs[n][0]+Qt.bench/2],su=[[-1.3,-.6],[1.3,-.6],[-2.4,-1.4],[2.4,-1.4],[-1.2,-2.4],[1.2,-2.4],[-2.6,-3],[2.6,-3],[-1.8,-4],[1.8,-4]],pu=(n,t=Qt.final)=>[-n*Qt.gap,-t,0],uo=(n,t,e=Qt.final,i=Qt.seats)=>{let[s,r,o]=i[Math.min(t,i.length-1)],a=pu(n,e);return[a[0]+s,a[1]+r,a[2]+o]},Sp=[0,-1.45,1.45,-1.04,1.04,-.83,.83,-2.28,2.28,-2.52,2.52];function mu(n){let{back:t,feet:e,top:i}=Qt.cam,s=Qt.screen,r=n.width/n.height,o=un(ge((1.42-r)/.9,0,1)),a=Math.min((.525+.35*o)*n.width,1.045*n.height),l=Qt.cam.height+2.25*o,c=o?Qt.seats.map(([p,E,v],x)=>[ze(p,Sp[x],o),E,v]):Qt.seats,h=n.top+e*n.height-a*(l-c[0][2])/(t-c[0][1]),u=t-s.y,f=ge(.99-.13*r,.685,.92),d=Math.min(.28*n.height,Math.max(52,70-n.top,(i-.022*o)*n.height)),g=Math.min(32,f*n.width*u/a),_=ze(s.z,1.18,o),m=l-_+(h-n.top-d)*u/a;return{back:t,height:l,f:a,cy:h,seats:c,screen:{y:s.y,w:g,h:m,z:_}}}var gu=n=>mu(n).screen;function Ss(n,t=0){let{back:e,height:i,f:s,cy:r,seats:o,screen:a}=mu(n),l=[-t*Qt.gap,-Qt.final+e,i];return{...il({loc:l,target:[l[0],l[1]-1e3,i],f:s,cx:n.left+n.width/2,cy:r}),seats:o,screen:a}}function bp(n,t,e,i=0){return{...il({loc:n.loc.map((s,r)=>ze(s,t.loc[r],e)+(r===2?i:0)),target:n.target.map((s,r)=>ze(s,t.target[r],e)+(r===2?i:0)),f:Math.exp(ze(Math.log(n.f),Math.log(t.f),e)),cx:ze(n.cx,t.cx,e),cy:ze(n.cy,t.cy,e)}),screen:t.screen,seats:t.seats}}function al(n,t,e=Qt.final){let i=n.screen??Qt.screen,s=pu(t,e),r=n.project([s[0]-i.w/2,s[1]+i.y,i.z+i.h]),o=n.project([s[0]+i.w/2,s[1]+i.y,i.z]);return{left:Math.min(r.x,o.x),top:Math.min(r.y,o.y),width:Math.abs(o.x-r.x),height:Math.abs(o.y-r.y),depth:r.depth}}function ll(n,t,e){if(e<5)return n-t;let i=(n-t)%e;return i>e/2&&(i-=e),i<=-e/2&&(i+=e),i+0}var Zi={swing:1.34,sprint:1.6,jump:1.04,crane:1.24},_u=1.08,xu=_u+Zi.sprint,yu=(Qt.far-Qt.final)/Zi.sprint/.92,Ji=xu+Zi.crane+.1,vu=.32,cl=n=>1.09+Math.floor(n/2)*.072+n%2*.032,fo=n=>n===0?[0,0]:su[(n-1)%su.length],wp=n=>fo(n)[1]/yu,$i=n=>ge(n,0,1),ru=n=>n*n*(3-2*n);function Mu(n){let t=$i((n-_u)/Zi.sprint),e=(t<.16?t*t/.32:t-.08)/.92,i=n-xu,s=$i(i/Zi.crane);return{t:n,since:i,swing:ru($i((n-.08)/Zi.swing)),dist:ze(Qt.far,Qt.final,e),speed:yu*$i(t/.16),walking:t>0&&t<1,crane:ru(s),lift:4*s*(1-s)**2*(3.75+4.85*s),screens:un($i((i-.49)/.58)),done:n>=Ji}}function Su(n,t){let e=_p(pr(n),ho(n),t.swing),i=Math.sin(Math.PI*t.swing),s=un($i((t.since+.69)/.65));e.dist+=.6*i+.47*s,e.height+=.28*i+.1*s;let r=Ms(e),o=Ss(n);return t.crane?bp(r,o,t.crane,t.lift):{...r,screen:o.screen,seats:o.seats}}function bu(n,t,e=Qt.seats){let i=(t.since-wp(n))/Zi.jump,[s,r]=fo(n);if(i<=0)return{phase:i,point:[s,r,0]};let[o,a,l]=e[n],c=$i(i),h=4*c*(1-c),u=[ze(s,o,un(c)),ze(Qt.final,a,c)-t.dist,l*c+h*(n?3.26:3.46)];return{phase:i,point:u}}var Nn=Math.PI*2,oi=n=>ge(n,0,1),po=1.34;function wu(n,t,e,i,s){let r=i?.45:oi(e/po),o=i?1:un(oi(r*7))*un(oi((1-r)*5)),a=n.K*s,l=oi((50-a)/32),c=i?0:o*l,h=a+Math.max(0,Math.min(45,(n.y-22)*.4)-a)*c,u=oi((r-.08)/.55),f=4*u*(1-u),d=Math.sin(Math.PI*oi(r/.09))+Math.sin(Math.PI*oi((r-.61)/.13)),g=1,_=0,m=0;i||(t==="jump"?(m=.74*f,g+=.07*f-.19*d,_=-8*Math.sin(Nn*u)):t==="happy"?(_=11*o*Math.sin(r*Nn*2.6),g+=.06*o*Math.cos(r*Nn*4)):(_=-8*o,g+=.06*o*Math.sin(r*Nn*2.4))),_+=(1-o)*(n.tilt||0),g+=(1-o)*((n.sy||1)-1);let p=Math.min(Math.max(0,n.y-h*g-28),h*(m+.74*c));return{...n,K:h/s,lift:p,sy:g,sx:1/Math.sqrt(g),tilt:_,alpha:n.alpha+(1-n.alpha)*o,t:r,h,strength:o,kind:t,still:i}}function Tu(n,t,e,i){n.beginPath(),n.moveTo(t,e-i),n.quadraticCurveTo(t+.13*i,e-.12*i,t+i*.73,e),n.quadraticCurveTo(t+.11*i,e+.12*i,t,e+i),n.quadraticCurveTo(t-.11*i,e+.12*i,t-i*.73,e),n.quadraticCurveTo(t-.13*i,e-.12*i,t,e-i),n.fill()}function Tp(n,t,e,i){n.save(),n.translate(t,e),n.scale(i,i),n.beginPath(),n.moveTo(0,.95),n.bezierCurveTo(-2,-.42,-.55,-1.42,0,-.64),n.bezierCurveTo(.55,-1.42,2,-.42,0,.95),n.strokeStyle="#fff2ef",n.lineWidth=.16,n.stroke(),n.fillStyle="#fa385c",n.fill(),n.fillStyle="#ffb4bd",n.beginPath(),n.ellipse(-.43,-.44,.14,.23,.7,0,Nn),n.fill(),n.restore()}function Eu(n,{x:t,y:e,h:i,t:s,strength:r,kind:o,lift:a,still:l}){let c=ge(i*.095,5,17);if(n.save(),n.globalAlpha=r,n.lineCap=n.lineJoin="round",n.translate(t,e-a-.38*i),o==="love")for(let h=0;h<5;h++){let u=oi((s-h*.075)*1.55),d=(h%2?-1:1)*(i*(.39+h*.033)+c*Math.sin(u*Math.PI));u>0&&u<1&&Tp(n,d,-.55*i*u-c*2*u,c*(1.3-.11*h)*Math.sin(Math.PI*u))}else if(o==="happy")for(let h of[-1,1]){n.fillStyle="#ff9391",n.beginPath(),n.ellipse(h*.255*i,.188*i,.054*i,.027*i,0,0,Nn),n.fill();for(let u=0;u<3;u++){n.fillStyle=u===1?"#fffcee":"#ffda52";let f=Math.sin(s*Nn*2+u*2);Tu(n,h*(.48+.105*(u%2))*i,(.11-.24*u+.046*f)*i,c*(1+.41*f))}}else{n.lineWidth=Math.max(2,c*.22);for(let h of[-1,1]){n.strokeStyle="#b9f6ff";let u=h*.48*i;n.beginPath(),n.moveTo(u-c*.48,c*1.1),n.lineTo(u,c*.54),n.lineTo(u+c*.48,c*1.1),n.moveTo(u,c*.54),n.lineTo(u,c*1.7+i*.15),n.stroke()}if(!l){let h=oi((s-.61)*3);n.globalAlpha*=1-h,n.strokeStyle="#fff1b6",n.beginPath(),n.ellipse(0,.38*i+a,(.32+.5*h)*i,(.08+.07*h)*i,0,0,Nn),n.stroke()}}n.restore()}function Au(n,{width:t,height:e},i){let s=n-3;if(s<0)return null;let r=Math.floor(s/36),o=s%36;if(o>9.2)return null;let a=o/9.2,l=r%2?1:-1,c=mr(i),h=Math.min(178,c*1.1,e*.235,t*.25),u=Nn*a,f=r*2.399963,d=.041+.009*Math.cos(f),g=a+d*Math.sin(u)-.011*Math.sin(2*u),_=t+h*2.6,m=_*(l>0?g:1-g)-h*1.3,p=1.64+.25*Math.sin(f),E=u*p+f-1.28,v=3*u+f*.7-1.6,x=.425*h+2,N=Math.max(0,.88*c-x),C=x+N*(.5+.39*Math.sin(E)+.11*Math.sin(v)),R=.93-.098*Math.cos(u+f)+.026*Math.sin(E),P=_*(1+Nn*(d*Math.cos(u)-.022*Math.cos(2*u))),T=N*Nn*(.39*p*Math.cos(E)+.33*Math.cos(v)),S=.23*Math.tanh(-T/(.23*P));return{progress:a,direction:l,x:m,y:C,height:h,climb:S,offset:f,depth:R}}function Cu(n,t,e){let{x:i,y:s,height:r,direction:o,depth:a,climb:l}=t;n.save(),n.translate(i,s),n.scale(o*r*a,r*a),n.rotate(-l*.7);for(let c=0;c<26;c++){let h=(xe(c,55)+e*.79)%1;n.globalAlpha=(1-h)*.95,n.fillStyle=c%3?"#ffdf8b":"#fffefa",Tu(n,-.84-h*1.48,.31+h*.2*Math.cos(c*52+h*2),.013+.018*xe(c,11))}n.restore()}gr();var _r="#ffcc65",bs="#fff7e4",Ru=[_r,bs,"#ec2442","#ff9042","#ffeb9a","#fa5672"],Ep=[-1,1];function mo(n,t,e,i){if(!(e>0&&e<1))return;let s=t.K*(i?32:24),r=1-(1-e)**2;n.save(),n.translate(t.x,t.y),n.scale(s,s),n.globalAlpha=.84*(1-e),n.strokeStyle=bs,n.lineWidth=.018+.03*(1-e),n.beginPath(),n.ellipse(0,0,.33+r*.56,.055+r*.108,0,0,Math.PI*2),n.stroke();for(let o of Ep)for(let a=0;a<(i?7:4);a++){let l=o*(.24+r*(.35+.48*xe(a,23))),c=.064-e*(.45+xe(a,14)*1.06)+.88*e*e;n.fillStyle=a%2?bs:_r,n.beginPath(),n.ellipse(l,c,.014,.027+(1-e)*.03,o*.65,0,Math.PI*2),n.fill()}n.restore()}function Iu(n,t,e,i){let s=t.phase/.65,r=Math.sin(Math.PI*s),o=t.K*31;n.save(),n.translate(t.x,t.y-t.lift),n.scale(o,o),n.globalAlpha=r*.94,n.save(),n.scale(1,.55);let a=n.createRadialGradient(0,0,.03,0,0,.55);a.addColorStop(0,bs),a.addColorStop(.38,_r),a.addColorStop(.7,(Cn[i]||_r)+"6b"),a.addColorStop(1,"#ffb14200"),n.fillStyle=a,n.fillRect(-.55,-.55,1.1,1.1),n.restore();for(let l=0;l<(e?14:7);l++){let c=(1.18*s+xe(l,81))%1,h=(xe(l,49)-.5)*(.58+.38*c),u=.04+c*(.32+.45*xe(l,57)),f=.047*(1-.8*c);n.globalAlpha=r*(1-c*.73),n.fillStyle=l%3?_r:bs,n.beginPath(),n.moveTo(h,u-1.8*f),n.lineTo(h+f,u),n.lineTo(h,u+1.8*f),n.lineTo(h-f,u),n.fill()}n.restore()}function Pu(n,{width:t,height:e},i,s){let r=ge((s.t-1.28)*3,0,1)*ge((.3-s.since)*2,0,1);if(r){n.save(),n.globalAlpha=.4*r,n.fillStyle=bs,n.beginPath();for(let o=0;o<32;o++){let a=o%2?-1:1,l=(s.t*(1.35+xe(o,15))+xe(o,16))%1,c=.64+.5*l,h=.048+l*.16,u=a*t*.5,f=e*(xe(o,27)*1.4-.7),d=i.cx+c*u,g=i.cy+c*f;n.moveTo(d,g),n.lineTo(d+u*h,g+f*h-1.8*l),n.lineTo(d+u*h,g+f*h+1.8*l)}n.fill(),n.restore()}}function Lu(n,{width:t,height:e},i){if(i<-.72||i>1.2)return;let s=Math.min(t,e*2),r=ge(e*.009,3,8),o=t<640?46:84;n.save();for(let a=0;a<o;a++){let l=i+.72-xe(a,77)*.32;if(l<=0||l>=1.6)continue;let c=a%2?-1:1,h=(l*8+xe(a,37)*4)*c,u=t*(.5+.422*c)-c*s*(xe(a,87)-.31)*.51*l/(1+l),f=e*(.72-(1.4+xe(a,32)*1.36)*l+1.69*l*l);u<-10||u>t+10||f>e+10||f<-10||(n.globalAlpha=.97*ge((1.6-l)*2.2,0,1),n.fillStyle=Ru[a%Ru.length],n.save(),n.translate(u,f),n.rotate(h),n.fillRect(-r,-.45*r,2*r,r*(.12+.86*Math.abs(Math.cos(1.73*h)))),n.restore())}n.restore()}function Du(n,{winter:t,newYear:e}){let i=n.createLinearGradient(0,0,0,320);i.addColorStop(0,"#8e0f32"),i.addColorStop(.4,"#de173f"),i.addColorStop(1,"#7b0929"),n.fillStyle=i,n.fillRect(0,0,840,320);for(let s=0;s<840;s+=40)for(let r=0;r<320;r+=40)(s+r)%80||(n.fillStyle="rgba(255, 212, 155, .065)",n.fillRect(s,r,40,40));n.fillStyle="#560d29",n.fillRect(0,5,840,34),n.fillRect(0,279,840,35),n.fillStyle=e?"#ffc552":"#ff8193";for(let s of[5,37,279,311])n.fillRect(0,s,840,3);for(let s of[22,297])for(let r=20;r<840;r+=32){let o=n.createRadialGradient(r,s,3,r,s,21);o.addColorStop(0,"#ffca54"),o.addColorStop(1,"rgba(255,112,39,0)"),n.fillStyle=o,n.fillRect(r-21,s-21,42,42),n.fillStyle="#ffffdf",n.beginPath(),n.arc(r,s,5,0,Math.PI*2),n.fill()}n.save(),n.translate(420,242),n.scale(5.3,5.3),n.fillStyle=n.strokeStyle="#fff",n.beginPath(),n.moveTo(-11.5,-6),n.bezierCurveTo(-11.5,-15,-6.8,-19.5,0,-19.5),n.bezierCurveTo(6.8,-19.5,11.5,-15,11.5,-6),n.bezierCurveTo(11.5,-2,9.4,0,5.2,0),n.lineTo(-5.2,0),n.bezierCurveTo(-9.4,0,-11.5,-2,-11.5,-6),n.fill(),n.beginPath(),n.moveTo(-5.6,-26),n.bezierCurveTo(-5.6,-33,5.6,-33,5.6,-26),n.lineWidth=1.8,n.stroke(),n.beginPath(),n.moveTo(-8.4,-26.6),n.lineTo(8.4,-26.6),n.lineTo(6.8,-21),n.lineTo(-6.8,-21),n.fill(),n.fillStyle="#c8102e";for(let s of[-4.2,4.2])n.beginPath(),n.ellipse(s,-9,2.5,3.5,0,0,Math.PI*2),n.fill();n.restore();for(let s of[-1,1]){n.save(),n.translate(420,158),n.scale(s,1),n.lineWidth=15,n.lineJoin=n.lineCap="round";for(let r=0;r<3;r++){let o=156+r*65;n.strokeStyle=e?"#ffc965":["#fff4db","#ffc3ad","#f88077"][r],n.beginPath(),n.moveTo(o+33,-46),n.lineTo(o,0),n.lineTo(o+33,46),n.stroke()}n.restore()}if(t){n.fillStyle="#f8f8ff",n.fillRect(0,0,840,6);for(let s=0;s<=840;s+=60)n.beginPath(),n.ellipse(s,4,33,5+Math.cos(s)*2,0,0,Math.PI*2),n.fill()}}function fl(n,t,e,i,s){let r=n.createLinearGradient(0,t,0,e);return r.addColorStop(0,i),r.addColorStop(1,s),r}function ai(n,t,e,i,s,r,o="transparent"){n.save(),n.translate(t,e),n.scale(i,s);let a=n.createRadialGradient(0,0,0,0,0,1);a.addColorStop(0,r),a.addColorStop(1,o),n.fillStyle=a,n.fillRect(-1,-1,2,2),n.restore()}function Uu(n,t,e,i,s,r){n.fillStyle=r,n.beginPath(),n.ellipse(t,e,i,s,0,0,Math.PI*2),n.fill()}function Ap(n,t,e,i,s,r=!0,o){n.save(),n.translate(t,e);let a=.83+.17*Math.sin(s*7);if(n.scale(i/200*a,i/200),ai(n,5,-2,83,15,r?"#28347699":"#2f363779"),o?.naturalWidth){n.transform(1,0,.024*Math.cos(s*9),1,0,0);let h=o.naturalWidth/4;n.drawImage(o,s%3?h:0,0,h,o.naturalHeight,-69,-204,138,209),n.restore();return}n.fillStyle=r?"#272958":"#634137",n.fillRect(-6,-44,12,43);let l=s%2?4:5,c=Math.cos(s*9)*7;for(let h=0;h<l;h++){let u=h/(l-1),f=(68-43*u)*(1+.065*Math.cos(h*7+s)),d=c*u,g=-22-125*u,_=-100-99*u,m=Math.sin(s+h*15)*5;if(n.beginPath(),n.moveTo(d,_),n.quadraticCurveTo(d-f*.42,g-26,d-f,g+m),n.quadraticCurveTo(d,g+19,d+f,g-m),n.quadraticCurveTo(d+f*.49,g-23,d,_),n.fillStyle=r?fl(n,_,g,"#566abe","#171f4e"):fl(n,_,g,"#45856d","#184254"),n.fill(),n.beginPath(),n.moveTo(d,_),n.quadraticCurveTo(d-f*.42,g-26,d-f,g+m),n.quadraticCurveTo(d-f*.38,g+7,d-f*.09,g+9),n.closePath(),n.fillStyle=r?"#415998":"#318469",n.fill(),r){let p=g-10-s%4*1.6;n.beginPath(),n.moveTo(d,_-1),n.quadraticCurveTo(d-f*.47,g-29,d-f*.89,p+m+4),n.quadraticCurveTo(d-f*.58,p+8,d-f*.27,p-2),n.quadraticCurveTo(d-f*.18,p+9,d+f*.11,p+5),n.quadraticCurveTo(d+f*.29,p-1,d+f*.89,p-m+3),n.quadraticCurveTo(d+f*.32,p-18,d,_-1),n.fillStyle=fl(n,_,p+10,"#ecedff","#839de3"),n.fill(),n.beginPath(),n.moveTo(d,_),n.quadraticCurveTo(d-f*.47,g-29,d-f*.89,p+m+4),n.lineTo(d-f*.28,p-6),n.fillStyle=h===l-1?"#ffe4d9":"#d2dcff",n.fill()}}r&&Uu(n,0,-1,14,3,"#899ee13b"),n.restore()}function Cp(n,t){ai(n,90,161,89,14,"#313564c9");let e=t.naturalWidth/4;n.drawImage(t,2*e,t.naturalHeight-e,e,e,9,9,162,162)}function Rp(n,t){n.fillStyle="#5a3b2d",n.fillRect(0,0,80,60),n.fillStyle="#d1b8a2",n.fillRect(3,6,74,50),t&&(n.fillStyle="#bf1637",n.fillRect(0,0,80,6));for(let e of[12,46])n.fillStyle="#5a3b2d",n.fillRect(e,16,22,27),n.fillStyle="#ffd59e",n.fillRect(e+2,18,18,23)}function Ip(n,t,e){if(e){ai(n,82,240,38,7,"#44385198");let i=e.naturalWidth/4;n.drawImage(e,3*i,0,i,e.naturalHeight,0,2,160,243),ai(n,80,50,65,66,"#ffb4535e"),ai(n,80,50,29,34,"#fff9b68c");return}n.fillStyle="#292144",n.fillRect(76,65,8,172),n.fillRect(72,211,16,27),n.fillRect(65,235,30,4),n.beginPath(),n.moveTo(56,43),n.lineTo(80,22),n.lineTo(104,43),n.lineTo(96,83),n.lineTo(64,83),n.fill(),n.fillStyle="#ffe5a1",n.fillRect(63,45,34,32),n.fillStyle="#764034",n.fillRect(72,45,3,32),t&&(n.fillStyle="#edf0ff",n.beginPath(),n.moveTo(52,42),n.quadraticCurveTo(78,2,108,42),n.fill(),Uu(n,80,239,27,5,"#d6e0ff")),ai(n,80,61,80,80,t?"#ffb34fd9":"#ffe4ad8a"),ai(n,80,61,34,34,"#fffaba")}function Nu(n,t,e){let i=new Map;function s(c,h,u,f){if(!i.has(c)){let d=t(h,u,1);f(d.getContext("2d")),i.set(c,e(d))}return i.get(c)}let r=[],o,a;function l(){for(let c of r)c?.image.close?.();r.length=0}return{clearStreet:l,distant(c,h,u,f,d){let g=(h%12+12)%12,_=f/u.depth,m=r[g];if(!m||m.id!==h||m.f!==f||Math.abs(u.depth-m.depth)>u.depth*u.depth/2400){let p=Math.min(20,Math.ceil(_*1.05)),E=t(10,8,p),v=E.getContext("2d");v.setTransform(p/_,0,0,p/_,5*p-u.x*p/_,6.6*p-u.y*p/_),d(v),m?.image.close?.(),m=r[g]={id:h,depth:u.depth,f,image:e(E)}}c.drawImage(m.image,u.x-5*_,u.y-6.6*_,10*_,8*_)},dispose(){l();for(let c of i.values())c.close?.();i.clear(),o=a=null},setWalls(c){if(o||!c?.naturalWidth)return;let h=c.naturalWidth/4,u=c.naturalHeight/2;o=Array.from({length:8},(f,d)=>({sheet:c,x:d%4*h+1,y:(d>>2)*u+1,width:h-2,height:u-2})),l()},setDetails(c){if(!(a||!c?.naturalWidth)){a=c;for(let[h,u]of i)(h==="lamp"||h.startsWith("pine"))&&(u.close?.(),i.delete(h))}},wall:c=>o?.[c]??s("wall"+c,80,60,h=>Rp(h,c===0||c===4||c===5||c===7)),pine(c){let h=a?c%4:c;return s("pine"+h,154,216,u=>Ap(u,77,203,199,h,n,a))},lamp:()=>s("lamp",160,248,c=>Ip(c,n,a)),bot:()=>a&&s("bot",180,180,c=>Cp(c,a)),light:()=>s("light",128,64,c=>ai(c,64,32,64,32,"#ffbd757a")),shade:()=>s("shade",128,64,c=>ai(c,64,32,64,32,n?"#28326dad":"#163c44a1"))}}var Pp=[["#ffd070","#fff9dc","rgba(255, 173, 70, .24)"],["#ff789f","#ffe3e3","rgba(255, 94, 128, .25)"],["#77ebff","#e8ffff","rgba(85, 209, 255, .22)"]],Fu=Array.from({length:32},(n,t)=>{let e=(t+.18*Math.cos(7*t))*Math.PI/16,i=(t%2?.65:1)+.095*Math.sin(5*t);return[Math.cos(e)*i,Math.sin(e)*i]});function li(n,t,e,i,s,r){if(t<-.56||t>1.8||s<4)return;let[o,a,l]=Pp[r];if(n.save(),n.translate(e,i),n.scale(s,s),n.lineCap="round",t<0){let c=-t/.56;n.globalAlpha*=1-c*c,n.strokeStyle=o,n.lineWidth=.017,n.beginPath(),n.moveTo(.17*c,2.1*c*c),n.lineTo(.17*c+.04,2.1*c*c+.5*c+.06),n.stroke(),n.fillStyle=a,n.beginPath(),n.arc(.17*c,2.1*c*c,.029,0,Math.PI*2),n.fill()}else{let c=n.globalAlpha*Math.min(1,(1.8-t)*1.18),h=1-Math.exp(-3.6*t),u=n.createRadialGradient(0,0,0,0,0,1);u.addColorStop(0,l),u.addColorStop(1,"rgba(255,230,180,0)"),n.globalAlpha=c,n.fillStyle=u,n.fillRect(-1,-1,2,2);for(let f=-1;f<2;f++){n.globalAlpha=f<0?c*.17:c,n.strokeStyle=f>0?a:o,n.lineWidth=(f<0?.087:f?.04:.026)*(1-.3*t),n.beginPath();let d=f>0?.026:.1+.54*(1-h);for(let g=0;g<Fu.length;g++){if(f>0&&t>.44&&Math.sin(g*29+t*16)<-.24)continue;let[_,m]=Fu[g],p=t*t*(.14+.025*(g%4));n.moveTo(_*h*(1-d),m*h*(1-d)+p*.84),n.lineTo(_*h,m*h+p)}n.stroke()}}n.restore()}var Ou=9.6,dl=hn.half-.2,xr=[-1,1],zu=74,Vu=160,ws=0,Ts=1,Lp=2,Hu=3;function Dp(n,t,e){let i=t===null?-3:-t+Qt.wall-.5;for(let s of xr){let r=n+(s>0?3.7:.5);for(let o=Math.floor((i-r)/Ou)-1;;o++){let a=2*o+(s>0?1:0),l=r+Ou*o,c=xe(a,2)-.5;if(l>zu){if(l>=Vu)break;e(Ts,a,s*(8.6+2*xe(a,6)),l+4.9,3.4+2.1*xe(a,4));continue}if(l+c>=i){let h=Math.floor(6*xe(a,31));e(ws,a,s*(10.65+1.45*xe(a,15)),l+c,h,1)}l+4.9>=i&&(e(Ts,a,s*(9.6+xe(a,6)),l+4.9,2.8+2.6*xe(a,4)),xe(a,97)<.68&&e(Ts,a+2,s*8.45,l+5.6,1.7+1.3*xe(a,38))),l+1.8>=i&&e(Lp,a,s*7.1,l+1.8,2.52),l+7>=i&&l<37&&(o+(s>0?0:2))%5===0&&e(Hu,a,s*7.6,l+7,1.24)}}}function Up(n,t,e){let i=Math.round(n.loc[0]/Qt.gap);for(let s=i-1;s<=i+1;s++){let r=s*Qt.gap;for(let o of xr){let a=s*19+(o>0?11:0),l=(h,u,f,d)=>e(Ts,a+d,r+h*o,-t-u,f),c=(h,u,f,d)=>e(ws,a+f,r+h*o,-t-u,f,d);o<0?(c(18.6,15.8,1,.89),c(14.95,14.4,5,.76),l(11.5,10.6,4.65,2),l(10.4,10.9,3.05,7),l(14.28,11.34,2.54,3),l(8.54,4.6,4.37,4),l(7.15,4.35,2.45,5),l(13.8,4.65,5.2,6),l(12.63,4.4,3.3,9),l(14.82,4.05,2.56,2)):(c(15.55,17.9,0,.88),c(11.8,16.3,4,.71),l(15.85,5.96,4.42,10),l(12.5,6.2,2.6,3),l(13.6,10.7,4.3,7),l(10.2,8.1,3.4,1),l(8.3,5.8,2.6,4),l(10.3,6.4,5.1,9))}}}function Ze(n,t,...e){n.beginPath(),n.moveTo(e[0].x,e[0].y);for(let i=1;i<e.length;i++)n.lineTo(e[i].x,e[i].y);n.closePath(),n.fillStyle=t,n.fill()}function yr(n,t,e,i,s,r,o){if(i.x<e.x)return yr(n,t,i,e,r,s,o);let a=i.x-e.x,l=r-s;if(a<.65)return;let{width:c,height:h,sheet:u=t,x:f=0,y:d=0}=t,g=Math.max(1,Math.min(32,Math.floor(a*.5),Math.ceil(Math.abs(l)/3.5))),_=a/g;n.save(),g>1&&(n.beginPath(),n.moveTo(e.x,e.y+.35),n.lineTo(i.x+.45,i.y+.35),n.lineTo(i.x+.45,i.y-r-.35),n.lineTo(e.x,e.y-s-.35),n.closePath(),n.clip()),n.transform(1,(i.y-e.y-l*.5)/a,0,1,e.x,e.y-s*.5);let m=0;for(let p=0;p<g;p++){let E=(p+1)/g,v=c*E*r/(s+l*E),x=s+l*(p+.5)/g;n.drawImage(u,f+m,d,v-m,h,p*_,-.5*x-.7,_+.52,x+1.5),m=v}n.restore(),o&&Ze(n,"#1416484c",e,i,{x:i.x,y:i.y-r},{x:e.x,y:e.y-s})}function Bu(n,t,e,{id:i,x:s,y:r,p:o,value:a,scale:l}){let c=a===0||a===4||a===5,h=a===0||a===5,u=c||xe(i,62)>.47,f=l*((c?2.13:1.75)+xe(i,70)*.56),d=l*(1.76+xe(i,73)*.54),g=l*((c?2.73:a%2?3.19:2.46)+xe(i,4)*.32),_=l*(.94+xe(i,3)*.53),m=u?d:f,p=u?f:d,E=fn(r+p*.9)+.015,v=t.f/o.depth,x=u?t.loc[1]-r:t.loc[0]-s,N=u?t.loc[0]-s:t.loc[1]-r,C=Math.sign(x)||1,R=Math.sign(N)||1,P=($,V,L)=>t.project([s+(u?V:$),r+(u?$:V),E+L]),T=($,V)=>{let F=P($,V,fn(r+(u?$:V))-E-.018);return{...P($,V,0),foot:F}};if(v*l>12){let $=(V,L)=>t.project([s+V,r+L,fn(r+L)]);Ze(n,"#4653994f",$(-m,p),$(m,p),$(m+1.42,p-.8),$(m+1.42,-p-.8),$(-m+1.42,-p-.8),$(-m,-p))}o.depth<42&&n.drawImage(e.shade(),o.x-3.6*v*l,o.y-v,v*l*7.6,2.1*v);let S=e.wall(a);t.loc[2]<E+g&&Ze(n,"#392735",P(-f-.23,-d-.18,g),P(f+.23,-d-.18,g),P(f+.23,d+.18,g),P(-f-.23,d+.18,g));let U=($,V,L,F=S)=>{if($.foot.y-$.y>1||V.foot.y-V.y>1){let Q=n.createLinearGradient(0,Math.min($.y,V.y),0,Math.max($.foot.y,V.foot.y));if(Q.addColorStop(0,L?"#383044":"#554449"),Q.addColorStop(1,"#9a9ec7"),Ze(n,Q,$,V,V.foot,$.foot),v>10){let ot=v*l;n.beginPath(),n.moveTo($.foot.x,$.foot.y),n.quadraticCurveTo(($.foot.x+V.foot.x)/2,($.foot.y+V.foot.y)/2-.23*ot,V.foot.x,V.foot.y),n.lineTo(V.foot.x,V.foot.y+.035*ot),n.lineTo($.foot.x,$.foot.y+.035*ot),n.fillStyle=L?"#96a2cb":"#b6c5eb",n.fill()}}yr(n,F,$,V,g*t.f/$.depth,g*t.f/V.depth,L)};if(Math.abs(x)>f&&U(T(C*f,-d),T(C*f,d),C>0,e.wall(c?7:6)),Math.abs(N)>d){let $=T(-f,R*d),V=T(f,R*d);if(U($,V,R<0),Math.abs($.x-V.x)>32&&a!==5){let L=(V.x>$.x?f:-f)*[.59,.41,-.53,-.41,0][a],F=.327*f,Q=E-fn(r+(u?L:R*d)),ot=ge(Math.ceil(Q/.19),1,4),ut=($t,et,mt)=>P(L+$t*F,R*(d+et),mt),bt=Math.max(.07,Q/ot);for(let $t=0;$t<ot;$t++){let et=.03-$t*bt,mt=.16*($t+1),Ft=ut(-1,mt,et),yt=ut(1,mt,et);Ze(n,"#57454c",Ft,yt,ut(1,mt,et-bt),ut(-1,mt,et-bt)),Ze(n,"#dfdfeb",Ft,yt,ut(1,mt-.16,et),ut(-1,mt-.16,et));let zt=C>0?yt:Ft;Ze(n,"#443740",zt,ut(C,mt-.16,et),ut(C,mt-.16,et-bt),ut(C,mt,et-bt))}}}if(h){let $=f+.19,V=d+.19,L=(ot,ut,bt)=>P(C*ot*$,R*ut*V,g+bt),F=(ot,ut,bt,$t)=>{let et=L(-1,1,ot),mt=L(1,1,ot),Ft=L(1,-1,ot),yt=L(-1,1,ut),zt=L(1,1,ut),ne=L(1,-1,ut);Ze(n,bt,et,mt,zt,yt),Ze(n,$t,mt,Ft,ne,zt)};F(-.035,.075,"#52302d","#392431"),F(.072,.219,"#efedff","#abb9e1");let Q=.219;t.loc[2]-E>g+Q&&Ze(n,"#fff5f7",L(-1,-1,Q),L(1,-1,Q),L(1,1,Q),L(-1,1,Q));return}if(Math.abs(N)>d){let $=P(0,R*d,g+_),V=P(-f,R*d,g-.05),L=P(f,R*d,g-.05),F=n.createLinearGradient(0,$.y,0,Math.max(V.y,L.y));if(F.addColorStop(0,"#452535"),F.addColorStop(.96,a===2?"#9d3843":a===3?"#c48454":a===4?"#a01834":"#d1b09b"),Ze(n,F,V,L,$),v*l>8){let Q=P(0,R*d,g+.34*_),ot=.16*l*v;n.beginPath(),n.arc(Q.x,Q.y,ot*1.33,0,Math.PI*2),n.fillStyle="#412635",n.fill(),n.beginPath(),n.arc(Q.x,Q.y,ot,0,Math.PI*2),n.fillStyle=a===1?"#5c6079":"#ffdca3",n.fill()}}let J=d+.19,Y=g+_+.1,K=.145;for(let $ of[-C,C]){let V=$*(f+.24),L=P(V,-J,g),F=P(V,J,g),Q=P(V,-J,g+K),ot=P(V,J,g+K),ut=P(0,J,Y+K),bt=P(0,-J,Y+K);if($===C&&Ze(n,"#818abc",L,F,ot,Q),Ze(n,"#55363d",P($*f,R*d,g-.06),P(V,R*J,g),P(0,R*J,Y+.01),P(0,R*d,g+_-.06)),R>0?Ze(n,"#d5dcff",F,ot,ut,P(0,J,Y)):Ze(n,"#d5dcff",L,Q,bt,P(0,-J,Y)),$===C||t.loc[2]-E>Y+Math.abs(x)*_/f){let $t=n.createLinearGradient(0,bt.y,0,Q.y);$t.addColorStop(0,"#fff5ff"),$t.addColorStop(1,$<0?"#eadff6":"#a8b8e0"),Ze(n,$t,Q,ot,ut,bt)}}if(v>12&&!c){let $=P(.68*C*l,-.38*d,Y),V=.32*v*l;n.fillStyle="#533353",n.fillRect($.x-V/2,$.y-V,V,2.6*V),n.fillStyle="#e9eaff",n.fillRect($.x-.69*V,$.y-1.2*V,V*1.38,.56*V)}}function Gu(n,t,e,{width:i,height:s}){let r=ge(-e.forward[1],0,1),o=Math.max(0,e.forward[1]),a=mr(e)+r*Math.min(s*.175,e.f*e.loc[2]/26),l=Math.max(a+2,e.f*(.24-o*.088)),c=Math.max(2.72*l,i*(1.03-o*.56));if(t?.naturalWidth){let u=Math.atan2(-e.forward[0],e.forward[1]),d=e.cx+u/Math.PI*c*2+e.loc[0]*e.f/750-c/2;for(let g=Math.floor(-d/c);d+g*c<i;g++){let _=Math.floor(d+g*c),m=Math.ceil(c)+1;n.save(),g%2&&(n.translate(2*_+m,0),n.scale(-1,1));let p=1-.153*o;n.drawImage(t,0,0,t.naturalWidth,t.naturalHeight*p,_,a-l,m,l+1),n.restore()}}else{let u=n.createLinearGradient(0,0,0,a);u.addColorStop(0,"#3448ac"),u.addColorStop(1,"#ffb891"),n.fillStyle=u,n.fillRect(0,0,i,a+1)}let h=n.createLinearGradient(0,a,0,s);if(h.addColorStop(0,"#7b8ace"),h.addColorStop(.32,"#adbdf3"),h.addColorStop(1,"#c5d3ff"),n.fillStyle=h,n.fillRect(0,a,i,s-a),r>0){n.save(),n.globalAlpha=r;for(let[u,f,d,g]of[[0,"#d2d5ff","#6c82d5",27],[.064,"#b4c4ff","#768cdb",19],[.18,"#e5e6ff","#a4b8ee",11]]){let _=Math.min(.23*s,e.f*.25),m=a+u*s-.027*s,p=n.createLinearGradient(0,m-_*.12,0,m+_);p.addColorStop(0,f),p.addColorStop(1,d),n.fillStyle=p,n.beginPath(),n.moveTo(-1,s);for(let E=-2;E<i+32;E+=30){let v=(E-e.cx)/e.f*g-e.loc[0];n.lineTo(E,m+_*(.096*Math.cos(.41*v)+.047*Math.sin(.84*v+5)))}n.lineTo(i+1,s),n.fill()}n.restore()}}function Np(n,t,e,i,s,r){let o=s===null,a=o?-2:-s+Qt.wall,l=t.forward[1]>0?90:34;function c(h,u,f,d,g,_){n.beginPath();let m=(i+g)%d;for(let p=Math.floor((a-m)/d)*d+m;p<l;p+=d){let E=p+f;if(E<=a)continue;if(!o){for(let R of xr)r(n,R*h-u/2,R*h+u/2,p,E,null,.025);continue}let v=t.f/(p-t.loc[1]),x=t.f/(E-t.loc[1]);if(v<0||x<0)continue;let N=t.cy+(t.loc[2]-fn(p)-.025)*v,C=t.cy+(t.loc[2]-fn(E)-.025)*x;if(!(C>e.height||N<0))for(let R of xr){let P=R*h-u/2,T=P+u;t.cx+T*x<0||t.cx+P*x>e.width||(n.moveTo(t.cx+P*v,N),n.lineTo(t.cx+T*v,N),n.lineTo(t.cx+T*x,C),n.lineTo(t.cx+P*x,C),n.closePath())}}n.fillStyle=_,n.fill()}c(3.05,.115,1.55,4,0,"rgba(255,249,211,.6)"),c(dl,.36,1.18,2.4,0,"#d02e4e"),c(dl+1.35,2.3,.044,2.4,0,"rgba(37,37,94,.24)"),c(dl-.48,.12,.12,2.4,.56,"#ffdc85")}function Wu(n,t,e,i,s,r,o){if(Np(n,t,e,i,s,r),t.forward[1]>.8){let c=mr(t),h=t.f,u="#adb6ed",f=n.createLinearGradient(0,c-.018*h,0,c+.06*h);f.addColorStop(0,u+"00"),f.addColorStop(.24,u),f.addColorStop(.4,u),f.addColorStop(.6,u+"87"),f.addColorStop(1,u+"00"),n.save(),n.globalAlpha=(t.forward[1]-.8)*5,n.fillStyle=f,n.fillRect(0,c-.018*h,e.width,.078*h),n.restore()}let a=[];function l(c,h,u,f,d,g=1){let _=c===Ts?Vu:zu,m=t.project([u,f,fn(f)]);if(m.depth<(c===ws?4.8:1)||m.depth>=_)return;let p=t.f/m.depth,E=c===ws?4*p*g:d*p*.48,v=c===ws?6.5*g*p:d*p;m.x+E<0||m.x-E>e.width||m.y-v>e.height||m.y+E*.2<0||a.push({type:c,id:h,x:u,y:f,value:d,scale:g,p:m,h:v,far:_})}Dp(i,s,l),s!==null&&Up(t,s,l),a.sort((c,h)=>h.p.depth-c.p.depth),n.save();for(let c of a){let{type:h,id:u,p:f,h:d}=c;if(n.globalAlpha=ge((c.far-f.depth)/(c.far-47),0,1),h===ws)s===null&&f.depth>=32&&t.f/f.depth<=32&&o.distant?o.distant(n,u,f,t.f,g=>Bu(g,t,o,c)):Bu(n,t,o,c);else if(h===Ts)n.drawImage(o.pine(u&7),f.x-.385*d,f.y-1.015*d,.77*d,1.08*d);else if(h===Hu){let g=o.bot();g&&n.drawImage(g,f.x-.58*d,f.y-1.03*d,d*1.16,d*1.16)}else n.drawImage(o.light(),f.x-.83*d,f.y-.17*d,1.66*d,.34*d),n.drawImage(o.lamp(),f.x-d/3,f.y-d,d*2/3,d*248/240)}n.restore()}var ku=Array.from({length:88},(n,t)=>[xe(t,8),xe(t,9),xe(t,12)]);function Xu(n,{width:t,height:e},i){let s=ge(Math.round(t*e/14e3),20,ku.length);n.save(),n.fillStyle="#fff";for(let r=0;r<2;r++){n.globalAlpha=r?.78:.49,n.beginPath();for(let o=r;o<s;o+=2){let[a,l,c]=ku[o],h=.65+r+c*.8,u=a*t+Math.sin(i*.62+o)*12*c,f=(l*e+i*(14+18*c+9*r))%(e+10)-5;n.moveTo(u+h,f),n.arc(u,f,h,0,Math.PI*2)}n.fill()}n.restore()}function qu(n,t,{width:e,height:i},s,r,o){if(r===null){let c=s%12,h=Math.min(e*.08,t.cy*.33);li(n,c-.8,t.cx-h*1.7,t.cy*.32,h,0),li(n,c-1.47,t.cx+h*1.4,t.cy*.24,h*.76,1),li(n,c-6.8,t.cx+h*.65,t.cy*.29,h*.92,2),li(n,c-7.2,t.cx-h*1.15,t.cy*.19,h*.65,0);return}let a=s-r,l=Math.min(e*.115,i*.157);for(let c of xr)li(n,a-1.3-c*.16,e*(.5+c*.257),i*.205,l,c<0?0:2),li(n,a-2.09-c*.13,e*(.5+c*.125),i*.128,l*.66,1),li(n,a-o+.26-c*.19,e*(.5+c*.36),i*.18,l,c<0?1:0),li(n,a-o-.38-c*.11,e*(.5+c*.395),i*.28,l*.75,2)}gr();var Fp=[1.5,1.25,1];function Yu(n){return Fp.find(t=>t<n-.01)??null}var Lh="#171412",Dh=.32,jn=Math.PI*2,Dd=new Map;function Uh(n){let t=Dd.get(n);if(t!==void 0)return t;let e=Cn[n]||n,i=typeof e=="string"&&/^#[0-9a-f]{6}$/i.test(e)?parseInt(e.slice(1),16):-1;return t=i>=0&&(.299*(i>>16)+.587*(i>>8&255)+.114*(i&255))/255>.62,Dd.set(n,t),t}var Ud=(()=>{try{return typeof OffscreenCanvas=="function"&&!!new OffscreenCanvas(1,1).getContext("2d")}catch{return!1}})(),Yr=typeof requestIdleCallback=="function"?(n,t)=>requestIdleCallback(n,t):null;function cv(n,t,e){let i={y:0,w:ys.w,h:ys.h,arc:0,top:0,bottom:0,tilt:0,size:1},s=[{...i},{...i}];if(e)Object.assign(s[1],{arc:1,y:-.5}),s[0].size=1.06;else for(let[r,o]of s.entries()){let a=n==="happy"||n==="wink"&&r===1;o.arc=a?1:t,o.y=ze(a?-.4:n==="sleepy"?.4:0,-.7,t),n==="sleepy"&&(o.top=.74*(1-t))}return n==="visor"&&(Object.assign(s[0],{w:15.5,h:5.2*(1-.2*t),arc:0}),s[1].size=0),s}function Nd(n,{meta:t,sprite:e,reduced:i=!1,newYear:s=!1,scenery:r=(o,a="webp")=>`/static/hero/${o}.${a}`}){let o=y=>{let w=document.createElement("canvas");return w.className=y,w.setAttribute("aria-hidden","true"),w.hidden=!0,w},a=o("lobby-march lobby-march-bg"),l=o("lobby-march lobby-march-fg"),c=document.createElement("div");c.className="lobby-march-tags",c.setAttribute("aria-hidden","true"),c.hidden=!0,n.append(a,l,c);let h=a.getContext("2d"),u=l.getContext("2d"),f=l,d=t.bot,g=d.crop,_=g[2]-g[0],m=g[3]-g[1],p=[d.base[0]-g[0],d.base[1]-g[1]],E=(d.base[1]-d.head[1])/31,x=Math.hypot(d.eyes[0].top[0]-d.eyes[0].bottom[0],d.eyes[0].top[1]-d.eyes[0].bottom[1])/ys.h*.88,N={eyes:(d.base[1]-(d.eyes[0].c[1]+d.eyes[1].c[1])/2)/E,mid:((d.eyes[0].c[0]+d.eyes[1].c[0])/2-d.base[0])/E,gap:Math.hypot(d.eyes[1].c[0]-d.eyes[0].c[0],d.eyes[1].c[1]-d.eyes[0].c[1])/2/x,eye:x/E},C={name:"hero",w:(d.baseRight[0]-d.baseLeft[0])/E,h:31,eyes:N.eyes},[R,P,T,S]=ri.view,U=new Map;function J(y){let w=U.get(y);if(!w){let B=new Image;B.decoding="async",w={img:B,ready:!1},B.onload=()=>{w.ready=!0,Ne()},B.src=y,U.set(y,w)}return w.ready?w.img:null}for(let y of Object.keys(Cn))J(e("body",y));J(e("basket"));let Y=r("winter-fjord"),K=r("bay-walls"),$=r("winter-grove");J(Y),J(K),J($);let V=r("market-trophy"),L=[.75,1.1,1.6,2.3,3.3,4.7,6.7,9.5,13.5,16],F=y=>{let w=0;for(;w<L.length-1&&L[w]<y;)w++;return w},Q=-1,ot=null,ut=()=>{let y=gn();return(ot?.region!==Ot||ot.d!==y)&&(ot={region:Ot,d:y,level:F((Ot?Ms(pr(Ot)).f*ri.unit*Ci.me/tl.dist:8)*y)}),ot.level};function bt(y,w,B,I){if(y.me&&ht==="start"&&Q>=0)return Q;let O=Math.min(F(w.K*B*Math.max(w.sx,w.sy)),y.me?L.length-1:ut()),k=Ft(y)[I?1:0];for(let X=O;X<=Math.min(L.length-1,O+(ht==="start"?99:3));X++)if(k[X])return X;if(!y.me&&ht==="start"&&y.stand===void 0){for(let X=L.length-1;X>=0;X--)if(k[X])return X}return O}let $t=new Map,et=new Map,mt=(y,w)=>{let B=w?`${y}|1`:`${y}|0`,I=$t.get(B);return I||$t.set(B,I=[]),I},Ft=y=>{let w=y.entry.look.color;return y.baked?.colour!==w&&(y.baked={colour:w,0:mt(w,!1),1:mt(w,!0)}),y.baked};function yt(y,w,B){let I=Math.max(1,Math.ceil(y*B)),O=Math.max(1,Math.ceil(w*B));if(Ud)return new OffscreenCanvas(I,O);let k=document.createElement("canvas");return k.width=I,k.height=O,k}let zt=y=>y.transferToImageBitmap?y.transferToImageBitmap():y,ne=Nu(!0,yt,zt);function ee(y,w,B){let I=mt(y,w),O=I[B];if(O)return O;let k=L[B];if(w){let gt=ee(y,!1,B);if(!gt)return null;O=yt(T,S,k);let nt=O.getContext("2d");nt.translate(O.width,0),nt.scale(-1,1),nt.drawImage(gt,0,0,O.width,O.height),nt.setTransform(1,0,0,1,0,0),nt.globalCompositeOperation="source-atop";let _t=nt.createLinearGradient(0,0,0,O.height);return _t.addColorStop(0,"rgba(20, 12, 8, 0)"),_t.addColorStop(.55,"rgba(20, 12, 8, .1)"),_t.addColorStop(1,"rgba(20, 12, 8, .32)"),nt.fillStyle=_t,nt.fillRect(0,0,O.width,O.height),I[B]=zt(O)}let X=J(e("body",y)),Z=J(e("basket"));if(!X||!Z)return null;O=yt(T,S,k);let dt=O.getContext("2d");return dt.imageSmoothingQuality="high",dt.setTransform(k/E,0,0,k/E,(-R-p[0]/E)*k,(-P-p[1]/E)*k),dt.drawImage(X,0,0,_,m),dt.drawImage(Z,0,0,_,m),I[B]=zt(O)}let ue=null,pt=!1;function St(y){if(i||!globalThis.WebGL2RenderingContext||(pt||(pt=!0,Promise.resolve().then(()=>(Ld(),Pd)).then(({createSleigh:B})=>{!re&&ht==="march"&&(ue=B(n),Ne())}).catch(()=>{})),!ue))return;let w=Au(y,lt,it);if(!w){ue.hide();return}ue.draw(w,y),Cu(u,w,y)}let D={x:-10,y:-6,w:20,h:12};function Zt(y,w,B,I=0,O=0,k=!1){let X=I>0&&I<1||O>0&&L[B]>=1.6;X||(O=Math.round(O*8)/8);let Z=X?`moving|${B}`:`${B}|${y}|${w}|${I}|${O}|${k}`,dt=et.get(Z);if(dt&&!X)return dt;let gt=L[B]*N.eye;dt||(dt=yt(D.w,D.h,gt));let nt=dt.getContext("2d");return X&&nt.clearRect(0,0,dt.width,dt.height),nt.save(),nt.scale(gt,gt),nt.translate(-D.x,-D.y),nt.shadowColor="rgba(42, 0, 8, .35)",nt.shadowOffsetY=.35*gt,nt.shadowBlur=.9*gt,cv(y,I,k).forEach((_t,Gt)=>{if(!_t.size)return;let qt=Gt?1:-1;nt.save(),nt.translate(y==="visor"?0:qt*N.gap,_t.y),nt.scale(_t.size,_t.size);let{w:wt,h:Wt,my:Dt,yT:Yt,yB:oe,bend:le,rise:At}=tu(_t,O);if(le===0){nt.save(),nt.beginPath(),nt.rect(-wt,Yt,2*wt,oe-Yt),nt.clip();let kt=nt.createLinearGradient(0,Dt-Wt/2,0,Dt+Wt/2);w?(kt.addColorStop(0,"#3a3330"),kt.addColorStop(1,Lh)):(kt.addColorStop(0,"#ffffff"),kt.addColorStop(.62,"#f7f3ee"),kt.addColorStop(1,"#e2dbd3")),nt.fillStyle=kt,nt.beginPath(),nt.roundRect(-wt/2,Dt-Wt/2,wt,Wt,Math.min(wt,Wt)/2),nt.fill();let It=oe-Yt;It>2&&(nt.shadowColor="transparent",nt.globalAlpha=w?.35:.75,nt.fillStyle="#fff",nt.beginPath(),nt.ellipse(-wt*.18,Yt+It*.26,wt*.13,Math.max(.01,It*.16-.2),0,0,Math.PI*2),nt.fill()),nt.restore()}else nt.strokeStyle=w?Lh:"#fffdf9",nt.lineWidth=An.stroke,nt.lineCap="round",nt.beginPath(),nt.moveTo(-An.half,An.y),nt.quadraticCurveTo(0,An.y-At,An.half,An.y),nt.stroke();nt.restore()}),nt.restore(),X||(dt=zt(dt)),et.set(Z,dt),dt}let xt=null;function Vt(){if(xt)return xt;let y=yt(128,40,1),w=y.getContext("2d");w.translate(64,20),w.scale(1,20/62);let B=w.createRadialGradient(0,0,0,0,0,62);B.addColorStop(0,"rgba(8, 3, 14, .55)"),B.addColorStop(.55,"rgba(8, 3, 14, .3)"),B.addColorStop(1,"rgba(8, 3, 14, 0)"),w.fillStyle=B,w.beginPath(),w.arc(0,0,62,0,jn),w.fill();let I=w.createRadialGradient(0,0,0,0,0,40);return I.addColorStop(0,"rgba(4, 1, 8, .75)"),I.addColorStop(.7,"rgba(4, 1, 8, .45)"),I.addColorStop(1,"rgba(4, 1, 8, 0)"),w.fillStyle=I,w.beginPath(),w.arc(0,0,40,0,jn),w.fill(),xt=zt(y),xt}let lt=null,Ot=null,ht="march",A=0,M=[],q=0,rt=0,ct=0,at=Qt.far,Ht=!1,Pt=()=>{},Bt=()=>{},he=-1,vt=0,it=null,Tt=new Map,se=[],Xt=null,me=0,ae=null,Se=null,z=null,Et=null,st=0,ft=0,Rt=0,Ut=!0,re=!1,De=!1,Ge=0,Te="",je=0,mn=0,We=null,Xi=uu(),Tn=1e3/60,Si=0,lr=1/0,ei=typeof MessageChannel=="function"?new MessageChannel:null,bi=null;ei&&(ei.port1.onmessage=()=>{let y=bi;bi=null,y&&!re&&Xi.frame(performance.now()-y.started,y.gap,y.stamp,y.script)&&tt()},ei.port1.unref?.());let gn=()=>Math.min(lt?.dpr||1,lr,qi),qi=1/0,_s=performance.now(),an=!1,xs=0,ni=()=>((an?xs:performance.now())-_s)/1e3,Un=0,b="";function G(y){lt=y,qi=Math.sqrt(21e5/(y.width*y.height)),j(),Ot||(Ot={left:0,top:0,width:y.width,height:y.height}),Ne()}function j(){for(let y of[a,l]){let w=y===a?Math.min(1,gn()):gn(),B=Math.max(1,Math.round(lt.width*w)),I=Math.max(1,Math.round(lt.height*w));(y.width!==B||y.height!==I)&&(y.width=B,y.height=I)}}function tt(){let y=Yu(gn());!y||!lt||ht==="start"||(lr=y,j())}function W(y){Ot=y,Ne()}let Mt=0,Nt="";function Kt(y,w=!1){if(!lt||!Ot)return;let B=gn(),I=Ms(ho(Ot)),O=Ss(Ot,0),k=[I.f*ri.unit*Ci.me/I.project([0,0,0]).depth,O.f*ri.unit*Ci.me/O.project(uo(0,0)).depth].map(gt=>F(gt*B*1.06)),X=`${y.entry.look.color}|${y.entry.look.eyes}|${k}`;if(Q=Math.max(...k),X===Nt&&!w)return;Nt=X;let Z=[];for(let gt of new Set(k)){Z.push(()=>ee(y.entry.look.color,!0,gt),()=>ee(y.entry.look.color,!1,gt));for(let[nt,_t]of[[0,0],[0,1],[1,0]])Z.push(()=>Zt(y.entry.look.eyes,Uh(y.entry.look.color),gt,nt,_t))}if(clearTimeout(Mt),w){for(let gt of Z)gt();return}let dt=()=>{let gt=Z.shift();!gt||re||(gt(),Mt=setTimeout(()=>Yr?Yr(dt,{timeout:1e3}):dt(),60))};Mt=setTimeout(dt,800)}function jt(y){let w=ni(),B=new Set(y.map(Z=>Z.key)),I=[...Tt.values()].some(Z=>!Z.leaveT&&Z.stand===void 0&&B.has(Z.key)),O=0;(Ue||jr)&&(y.length!==Tt.size||y.some(Z=>{let dt=Tt.get(Z.key);return!dt||dt.place!==Z.place||dt.rank!==(Z.rank||0)||dt.entry.look.color!==Z.look.color||dt.entry.look.eyes!==Z.look.eyes}))&&(so(),Qr="");let k=[];for(let Z of Tt.values())!B.has(Z.key)&&!Z.leaveT&&(Z.leaveT=(w||Number.EPSILON)+Math.min(.6,O++*.04));for(let Z of y){let dt=Tt.get(Z.key);dt?.leaveT&&(dt.leaveT=0,dt.fade=!1),dt?dt.place!==Z.place&&!i&&ht==="march"&&k.push(dt):(dt={key:Z.key,phase:Math.random()*2,blinkAt:w+1+Math.random()*4,state:"open",stateUntil:0,tilt:(Math.random()-.5)*6,spawnT:null,leaveT:0},!i&&ht==="march"&&k.push(dt),Tt.set(Z.key,dt)),dt.place!==Z.place&&(dt.camVersion=-1),dt.place=Z.place,dt.entry=Z,dt.shape=C,dt.me=!!Z.me,dt.rank=Z.rank||0}if(I&&k.length<=12)for(let Z of k)Z.spawnT=w,Z.soft=!0;let X=[...Tt.values()].find(Z=>Z.me&&!Z.leaveT);X&&ht==="march"&&Kt(X),Ne()}function ce({direct:y=!1}={}){if(ht!=="march")return;let w=ni();if(xn(),ue?.dispose(),ue=null,pt=!1,Ht=y||i,Ue&&!Ht&&Tt.size>Hh&&Ue.d===gn()){let I=pr(Ot);if(it.cx===I.cx&&it.cy===I.cy&&it.f===I.f){let O=se.filter(([k])=>!k.me&&!Ue.positions.has(k));Wn=Xa(O,w,Ue.d,Ue),Ga=w}}so(),ne.clearStreet(),ht="start",A=Ht?w-Ji:w,at=Qt.far,rt=ct=0;let B=[...Tt.values()].find(I=>I.me);B&&Kt(B,!0),mn=w;for(let I of Tt.values())if(!(I.me||I.leaveT||I.stand!==void 0)){if(Wn||Ht||I.spawnT!==null&&w<I.spawnT){I.tag?.remove(),Tt.delete(I.key);continue}I.leaveT=w||Number.EPSILON,I.fade=!0}if(ve(q),ie.length=0,Ot&&lt){let I=Ms(ho(Ot)),O=Ss(Ot,0);for(let k of Tt.values()){if(k.stand!==q)continue;let X=k.seat,Z=[...fo(X),0];for(let dt of[I.f/I.project(Z).depth,O.f/O.project(uo(0,X)).depth]){let gt=F(dt*ri.unit*gn()*1.06);ie.push(()=>ee(k.entry.look.color,!1,gt),()=>ee(k.entry.look.color,!0,gt))}}}ye(),Ne()}let ie=[],Jt=!1;function ye(){!Yr||Jt||!ie.length||(Jt=!0,Yr(y=>{if(Jt=!1,!re){do ie.shift()?.();while(ie.length&&y.timeRemaining()>6);ye()}},{timeout:250}))}function Ae(){ht="march",je=0,n.classList.remove("is-arrived"),Wa(),ie.length=0;for(let y of[...Tt.values()])y.stand!==void 0&&(y.tag?.remove(),Tt.delete(y.key));Pt([]),he=-1,Ne()}function Ie(y,w){M=y,q=Math.max(0,Math.min(y.length-1,w));let B=y[w]?.players.find(I=>I.me);B&&![...Tt.values()].some(I=>I.me&&!I.leaveT)&&qe("me",{key:"me",look:B.look,me:!0,place:0,rank:0,rating:null,label:()=>({name:B.name,owner:"You"})}),ht!=="march"&&ve(q),he=-1,Ne()}function qe(y,w){let B=ni(),I={key:y,phase:Math.random()*2,blinkAt:B+1+Math.random()*4,state:"open",stateUntil:0,tilt:(Math.random()-.5)*6,spawnT:null,leaveT:0,entry:w,me:!!w.me,rank:0,shape:C,place:w.place??-1};return Tt.set(y,I),I}function ve(y){let w=M[y];if(!w)return;let B=1;w.players.forEach(I=>{if(I.me)return;let O=`s:${w.code}:${I.key}`,k=B++;if(Tt.has(O)||k>=Qt.seats.length)return;let X=qe(O,{key:O,look:I.look,me:!1,label:()=>({name:I.name,owner:""})});X.stand=y,X.seat=k,y===q&&ht==="start"&&!Ht&&(X.spawnT=A+cl(k-1))})}function te(y,w=!1){let B=M.length;if(ht!=="stands"||B<2)return;w?ct=B<5?0:Math.round(ct)+ll(0,Math.round(ct),B):B<5?ct=((Math.round(ct)+y)%B+B)%B:ct=Math.round(ct)+y,i&&(rt=ct);let I=Me();if(ve(I),Ot&&lt){let O=Ss(Ot,0);for(let k of Tt.values()){if(k.stand!==I)continue;let X=F(O.f*ri.unit/O.project(uo(0,k.seat)).depth*gn());ee(k.entry.look.color,!0,X)}}Ne()}let tn=y=>{let w=Math.max(1,M.length),B=((y-q)%w+w)%w;return-(w<5?B:rt+ll(B,rt,w))*Qt.gap},Me=(y=ct)=>M.length?((Math.round(y)+q)%M.length+M.length)%M.length:-1,_n=y=>y===0?[0,0,0]:lu(au(y));function wi(y){let w=y.me?q:y.stand,[B,I,O]=it.seats[y.me?0:y.seat];return[(M.length?tn(w):0)+B,-Qt.final+I,O]}function en(y,w){let B=ht!=="march"&&(y.me||y.stand!==void 0),I=y.me?0:y.seat,O=B&&We?bu(I,We,it.seats):null,k=O?O.point:B?wi(y):_n(y.place),X=O?.phase,Z=0,dt=1,gt=1,nt=null,_t=1;if(y.spawnT!==null&&(y.stand!==void 0||y.soft)){let It=ge((w-y.spawnT)/vu,0,1);dt=un(It),y.stand!==void 0&&(nt={rift:0,beam:0,ring:It<1?It:null,lift:0}),It>=1&&(y.spawnT=null)}if(y.leaveT&&w>=y.leaveT){let It=du(w-y.leaveT,y.me?nl:co);y.fade?(_t=1-un(ge((w-y.leaveT)/Dh,0,1)),dt*=_t):(nt={...It,ring:null,leaving:!0},Z=It.lift,dt*=It.alpha)}let Gt=y.me?Ci.me:1,qt;Z||B&&ht==="start"?qt=it.project([k[0],k[1],k[2]+Z]):(y.camVersion!==Un&&(y.q=it.project(k),y.camVersion=Un),qt=y.q);let wt=it.f*ri.unit*Gt/qt.depth,Wt=y.shape.h*wt;dt*=1-ge((qt.depth-40)/150,0,.82);let Dt=qt.depth;if(O&&X>0&&X<.96)Dt=it.depth([0,-We.dist+Qt.wall,0])-.01+1e-4*qt.depth;else if(B&&(!O||X>=.96)){let It=Qt.seatRow[Math.min(y.me?0:y.seat,Qt.seatRow.length-1)];it.loc[2]>Qt.rows[It][1]&&(Dt=it.depth([k[0],-Qt.final+ol(It)[1],Qt.rows[It][1]])-.001)}let Yt=B?y.tilt:0,oe=gt,le=0;if(!i&&ht==="march"&&Wt>=qa){let It=Math.PI*y.phase,Pe=ge((Wt-qa)/26,0,1),$e=w*jn/(2.9+.43*Math.sin(It))+It;Yt=Pe*(1.95*Math.sin($e)+.46*Math.sin(1.72*$e+It)),oe*=1+Pe*.012*Math.sin(w*jn/3.4+It*2.2)}if(!i&&B){if(X<0&&Z===0){let It=fu(B?mn:w,y.phase);Yt+=4.5*It.sway,le=It.bounce*.05*Wt,oe*=It.squash}else oe*=1+.018*Math.sin(w*jn/3.4+y.phase*3);if(O){if(y.me&&We.t<.66){let It=ge((We.t-.12)/.54,0,1);le+=4*It*(1-It)*.46*Wt,oe*=1+.085*Math.sin(Math.PI*It)-.155*Math.sin(Math.PI*Math.min(1,We.t/.12)),Yt+=9*Math.sin(2*Math.PI*It)}if(X>-.11&&X<0&&(oe*=1+.16*Math.sin(Math.PI*X/.11)),X>=0&&X<1){let It=Math.sin(Math.PI*X);Yt+=(y.me?-1:Math.sign(k[0]))*11*It,oe*=1+.095*Math.sin(2*Math.PI*X)}else if(X>=1&&X<1.25){let It=(X-1)*4;oe*=1-.23*Math.sin(2*Math.PI*It)*(1-It)}}}let At=B?vt:0,kt=k;if(X>0&&X<1){let It=k[1]+We.dist<Qt.wall?it.seats[I][2]:0;kt=[k[0],k[1],It],Z=Math.max(0,k[2]-It)}return{x:qt.x,y:qt.y,depth:qt.depth,key:Dt,K:wt,phase:X,lift:le,alpha:dt,tilt:Yt,sy:oe,sx:1/Math.sqrt(Math.max(.6,oe)),world:kt,air:Z,port:nt,portAlpha:_t,turned:At}}function Yi(y,w,B,I,O){let{color:k,eyes:X}=y.entry.look,Z=Uh(k);if(O)return Zt(X,Z,B);y.stateUntil&&w>y.stateUntil&&(y.state="open",y.stateUntil=0);let dt=y===z||y===Et||I?1:0,gt=y.smile||0;if(i||I)gt=dt,y.smileVelocity=0;else if(dt!==gt){let _t=Math.min(.068,Math.max(0,w-(y.faceTime??w-.016))),Gt=y.smileVelocity||0;for(;_t>0;){let qt=Math.min(_t,.016);Gt+=(200*(dt-gt)-26*Gt)*qt,gt+=Gt*qt,_t-=qt}Math.abs(dt-gt)<5e-4&&Math.abs(Gt)<.01&&(gt=dt,Gt=0),y.smileVelocity=Gt}if(y.faceTime=w,y.smile=gt,y.state==="wink"&&!I)return Zt(X,Z,B,0,0,!0);let nt=0;if(!i&&w>=y.blinkAt){let _t=(w-y.blinkAt)/Kh;dt||gt>0||_t>=1?(y.blinkAt+=Qh(),y.blinkAt<=w&&(y.blinkAt=w+1+Math.random()*4)):nt=jh(_t)}return Zt(X,Z,B,ge(gt,0,1),nt)}let pe=new Map;function xn(){for(let y of pe.values())clearTimeout(y.timer);pe.clear()}function Ti(y,w){let B=Tt.get(y);if(ht!=="march"||!B||B.leaveT||!Qa.includes(w))return!1;clearTimeout(pe.get(B)?.timer);let I={kind:w,at:ni(),still:i||an};return I.timer=setTimeout(()=>{pe.delete(B),Ne()},po*1e3),pe.set(B,I),Ne(),!0}let be=y=>it.project(y),nn=(y,w)=>it.f*y/Math.max(.05,be(w).depth);function ln(y,w){y.beginPath(),w.forEach((B,I)=>I?y.lineTo(B.x,B.y):y.moveTo(B.x,B.y)),y.closePath()}let Kr=(y,w,B,I,O=24)=>Array.from({length:O},(k,X)=>[y+I*Math.cos(X/O*jn),w+I*Math.sin(X/O*jn),B]),zh=(y,w,B,I,O=24)=>{let k=Kr(y,w,B,I,O);return k.every(X=>it.depth(X)>ka)?k.map(be):null},ka=.5,Ei=64;function za(y){let{loc:w,forward:B,right:I,up:O,f:k,cx:X,cy:Z}=it,dt=lt.width,gt=lt.height,nt=new Array(y.length),_t=!0,Gt=31;for(let wt=0;wt<y.length;wt++){let Wt=y[wt],Dt=Wt[0]-w[0],Yt=Wt[1]-w[1],oe=Wt[2]-w[2],le=Dt*I[0]+Yt*I[1]+oe*I[2],At=Dt*O[0]+Yt*O[1]+oe*O[2],kt=Dt*B[0]+Yt*B[1]+oe*B[2];nt[wt]=[le,At,kt];let It=(kt-ka<0?1:0)|(k*le+(X+Ei)*kt<0?2:0)|((dt+Ei-X)*kt-k*le<0?4:0)|((Z+Ei)*kt-k*At<0?8:0)|(k*At+(gt+Ei-Z)*kt<0?16:0);It&&(_t=!1),Gt&=It}if(Gt||nt.length<3)return[];if(_t)return nt.map(([wt,Wt,Dt])=>({x:X+k*wt/Dt,y:Z-k*Wt/Dt,depth:Dt}));let qt=[([,,wt])=>wt-ka,([wt,,Wt])=>k*wt+(X+Ei)*Wt,([wt,,Wt])=>(dt+Ei-X)*Wt-k*wt,([,wt,Wt])=>(Z+Ei)*Wt-k*wt,([,wt,Wt])=>k*wt+(gt+Ei-Z)*Wt];for(let wt of qt){let Wt=[];for(let Dt=0;Dt<nt.length;Dt++){let Yt=nt[Dt],oe=nt[(Dt+1)%nt.length],le=wt(Yt),At=wt(oe);if(le>=0&&Wt.push(Yt),le>=0!=At>=0){let kt=le/(le-At);Wt.push([ze(Yt[0],oe[0],kt),ze(Yt[1],oe[1],kt),ze(Yt[2],oe[2],kt)])}}if(nt=Wt,nt.length<3)return[]}return nt.map(([wt,Wt,Dt])=>({x:X+k*wt/Dt,y:Z-k*Wt/Dt,depth:Dt}))}function Gn(y,w,B,I){let O=y.createLinearGradient(0,w,0,B===w?w+1:B);return I.forEach(([k,X])=>O.addColorStop(k,X)),O}function Vh(y,w){y.save(),y.globalCompositeOperation="lighter",w(),y.restore()}function cr(y,w,B,I,O,k,X=0){k&&y.beginPath();for(let Z=I;Z<O;){let dt=Z<0?Math.min(0,O):Math.min(O,Z+ge(Math.abs(Z-it.loc[1])*.06,.5,24)),gt=za([[w,Z,fn(Z)+X],[B,Z,fn(Z)+X],[B,dt,fn(dt)+X],[w,dt,fn(dt)+X]]);gt.length>=3&&(gt.forEach((nt,_t)=>_t?y.lineTo(nt.x,nt.y):y.moveTo(nt.x,nt.y)),y.closePath()),Z=dt}k&&Zd(y,k)}function Zd(y,w){y.fillStyle=w,y.strokeStyle=w,y.lineWidth=.75,y.fill(),y.stroke()}let Qr="",hr=null,jr=!1;a.addEventListener("contextrestored",()=>{Qr="",Ne()}),l.addEventListener("contextrestored",Ne);let Jd=()=>Math.max(it.loc[1]-140,-Qt.far-40);function Kd(y,w){let B=J(Y),I=J(K),O=J($);O&&ne.setDetails(O),I&&ne.setWalls(I);let k=y===null?null:J(V),X=+!!B+2*+!!k+4*+!!I+8*+!!O,Z=`${Un}|${a.width}x${a.height}|${y}|${M.length}|${q}|${X}|${w}`;if(Qr===Z)return;Qr=Z,jr=!1;let dt=lt.width,gt=lt.height;h.setTransform(a.width/dt,0,0,a.height/gt,0,0),Gu(h,B,it,lt);let nt=Jd(),_t=340,Gt=Gn(h,it.cy-gt*.1,gt,[[0,"#a4b2ec"],[.21,"#e9efff"],[1,"#abc7ed"]]);cr(h,-90,90,0,_t,Gt);let qt=Gn(h,it.cy-gt*.09,gt,[[0,"#9994b9"],[.23,"#70698c"],[.6,"#514b68"],[1,"#39344b"]]),wt=Gn(h,it.cy-gt*.06,gt,[[0,"#c4cded"],[.24,"#f4f4ff"],[1,"#bac9ef"]]);cr(h,-hn.half,hn.half,nt,_t,qt,.01);for(let Wt of[-1,1]){let Dt=Wt*(hn.half-.2);cr(h,Dt+Wt*.15,Dt+Wt*2.55,nt,_t,wt,.015),cr(h,Dt-.18,Dt+.18,nt,_t,"#fff6f0",.02)}Wu(h,it,lt,je,y,cr,ne),y!==null&&tp(y,k)}function Qd(){if(hr)return hr;let y=yt(64,64,1),w=y.getContext("2d"),B=w.createRadialGradient(32,32,0,32,32,32);return B.addColorStop(0,"rgba(255, 226, 160, .55)"),B.addColorStop(1,"rgba(255, 226, 160, 0)"),w.fillStyle=B,w.fillRect(0,0,64,64),hr=zt(y),hr}let to=null;function jd(y,w,B,I){if(Math.min(w.depth,B.depth)<1||Math.max(w.x,B.x)<0||Math.min(w.x,B.x)>lt.width)return;let O=I*it.f/w.depth,k=I*it.f/B.depth;if(!(Math.min(w.y-O,B.y-k)>lt.height||Math.max(w.y,B.y)<0)){if(!to){let X=yt(840,320,1);Du(X.getContext("2d"),{winter:!0,newYear:s}),to=zt(X)}yr(y,to,w,B,O,k,!1)}}function tp(y,w){let B=it.screen||gu(Ot),I=it.loc[0];for(let O=0;O<M.length;O++){let k=tn(O),X=-y+B.y;if(ht==="start"&&O!==q||Math.abs(k-I)>Qt.gap*1.2)continue;let Z=(It,Pe)=>[k+It,X,Pe],dt=be(Z(0,B.z+B.h*.5)),gt=B.w/2,nt=B.z+B.h,_t=(It,Pe,$e,Xn,Ai)=>{let ii=za([Z(It,$e),Z(Pe,$e),Z(Pe,Xn),Z(It,Xn)]);ii.length<3||(h.fillStyle=Ai,ln(h,ii),h.fill())};if(it.forward[1]>-.995){if(_t(-gt,gt,0,B.z,"#361326"),_t(-gt-.2,gt+.2,B.z-.2,nt+.2,"#ae142d"),_t(-gt,gt,B.z,nt,"#242039"),_t(-gt-.2,gt+.2,nt+.12,nt+.23,"#fcf4ff"),w?.naturalWidth&&dt.depth>6&&dt.x>-lt.width&&dt.x<2*lt.width){let It=Math.min(gt,B.h/2)*.66,Pe=be(Z(-It,B.z+B.h/2-It)),$e=be(Z(It,B.z+B.h/2-It));yr(h,w,Pe,$e,2*It*it.f/Pe.depth,2*It*it.f/$e.depth,!1)}continue}let Gt=it.f/dt.depth,qt=B.w*Gt,wt=B.h*Gt,Wt=dt.x-qt/2,Dt=Wt+qt,Yt=dt.y-wt/2,oe=Yt+wt;if(dt.x-Qt.gap*Gt/2>lt.width||dt.x+Qt.gap*Gt/2<0)continue;let le=ge(Gt*.2,4,18),At=(It,Pe,$e,Xn,Ai,ii)=>{h.fillStyle=ii,h.beginPath(),h.roundRect(It,Pe,$e,Xn,Ai),h.fill()};for(let It of[-1,1]){let Pe=It>0?Dt:Wt,$e=Yt+.21*wt,Xn=It*Gt*(Qt.gap/2-gt),Ai=Math.min(2.25*Gt,.39*wt);h.beginPath(),h.moveTo(Pe,$e),h.quadraticCurveTo(Pe+.5*Xn,$e+Ai*1.75,Pe+Xn,$e+1.75*Ai),h.strokeStyle="#28234e",h.lineWidth=Math.max(.9,.029*Gt),h.stroke();let ii=Pe+Xn,Za=$e+1.75*Ai;if(ii>-8&&ii<lt.width+8){let cn=Math.max(1.5,Gt*.095);h.fillStyle="#33283b",h.fillRect(ii-cn/2,Za-2*cn,cn,oe+B.z*Gt-Za+2*cn),At(ii-cn,Za-2.5*cn,2*cn,cn,cn*.5,"#f7f1fa")}let Yh=Math.ceil(Math.abs(Xn)/(.56*Gt));for(let cn=1;cn<=Yh;cn++){let Ja=cn/Yh,ur=Pe+Xn*Ja,Ka=$e+1.75*Ja*(2-Ja)*Ai,si=Math.max(1,Gt*.057);if(ur<-10&&It<0||ur>lt.width+10&&It>0)break;h.fillStyle="#29203c",h.fillRect(ur-si*.4,Ka,.8*si,1.25*si),h.drawImage(Qd(),ur-si*5,Ka-3*si,10*si,10*si),h.fillStyle=cn%3===0?"#ffc789":"#fff2c9",h.beginPath(),h.arc(ur,Ka+si*1.65,si,0,jn),h.fill()}_t(It*gt*.84-.17,It*gt*.84+.17,0,B.z,"#24203a")}_t(-gt,gt,0,B.z,Gn(h,oe,oe+2*Gt,[[0,"#511329"],[1,"#17162a"]])),At(Wt-le,Yt-le,qt+le*2,wt+le*2.24,1.43*le,Gn(h,Yt,oe,[[0,"#fa5860"],[.04,"#af102b"],[.68,"#830f2b"],[1,"#530e29"]])),At(Wt-le*.58,Yt-le*.61,qt+1.16*le,wt+1.32*le,1.16*le,"#17142e"),At(Wt,Yt,qt,wt,le*.62,Gn(h,Yt,oe,[[0,"#322344"],[1,"#181329"]])),At(Wt-1.08*le,Yt-1.29*le,qt+2.16*le,le*.61,le*.36,"#b0bbeb"),At(Wt-1.08*le,Yt-1.4*le,qt+2.16*le,le*.54,le*.3,"#fcf4ff");let kt=Math.max(1,le*.15);if(At(Wt,oe+.76*le,qt,kt,kt/2,"#ffad7d"),w?.naturalWidth){let It=Math.min(qt,wt)*.66;h.drawImage(w,dt.x-It/2,dt.y-It/2,It,It)}}}let eo=null;function ep(y){let w=it.f/y.depth;if(!(y.depth<.5||y.x+w<0||y.x-w>lt.width)){if(!eo){let B=yt(260,128,1),I=B.getContext("2d");I.fillStyle="#21142a",I.fillRect(26,80,208,42),I.fillStyle="#120e21",I.fillRect(22,116,216,10);for(let[O,k]of[[12,[[0,"#7d122c"],[1,"#160f22"]]],[5,[[0,"#ff9382"],[.09,"#ed394d"],[.4,"#95132e"],[1,"#421329"]]],[17,[[0,"#7d1830"],[.12,"#b3213b"],[1,"#57122c"]]]]){I.fillStyle=Gn(I,O,123,k),I.beginPath();let X=O===17?20:9;I.moveTo(X,100),I.lineTo(X-4,O+34),I.quadraticCurveTo(X-4,O,X+26,O),I.lineTo(234-X,O),I.quadraticCurveTo(264-X,O,264-X,O+34),I.lineTo(260-X,100),I.quadraticCurveTo(260-X,121-X/2,242-X,121-X/2),I.lineTo(18+X,121-X/2),I.quadraticCurveTo(X,121-X/2,X,100),I.fill()}eo=zt(B)}u.drawImage(ne.shade(),y.x-.9*w,y.y+.18*w,1.8*w,.36*w),u.drawImage(eo,y.x-.595*w,y.y-.23*w,1.19*w,.586*w)}}function np(y){let w=[],B=it.loc[0],I=Qt.width/2,O=Qt.rows.length-1,k=Qt.rows[O][1],X=k+Qt.parapet,Z=Qt.wall;for(let dt=0;dt<M.length;dt++){let gt=tn(dt),nt=-y;if(ht==="start"&&dt!==q||Math.abs(gt-B)>Qt.gap*1.2)continue;let _t=(qt,wt)=>{let Wt=za(qt.map(([Dt,Yt,oe])=>[gt+Dt,nt+Yt,oe]));Wt.length<3||(u.fillStyle=wt,ln(u,Wt),u.fill())},Gt=(qt,wt,Wt,Dt,Yt)=>{for(let oe of[-1,1])(B-gt)*oe>I&&_t([[oe*I,qt,Wt],[oe*I,wt,Wt],[oe*I,wt,Dt],[oe*I,qt,Dt]],Yt)};Qt.rows.forEach(([qt,wt],Wt)=>{let[Dt,Yt]=ol(Wt);w.push({key:it.depth([gt,nt+Yt,wt]),draw(){if(Gt(Dt,Yt,0,wt,"#171412"),it.loc[2]<=wt)return;let oe=be([gt,Math.min(nt+Yt,it.loc[1]-1),wt]).y,le=be([gt,nt+Dt,wt]).y;_t([[-I,Dt,wt],[I,Dt,wt],[I,Yt,wt],[-I,Yt,wt]],Gn(u,le,Math.max(le+1,oe),[[0,"#50445e"],[.38,"#302840"],[1,"#141225"]])),_t([[-I,Dt,wt],[I,Dt,wt],[I,Dt+.028,wt],[-I,Dt+.028,wt]],"#f4ba8d")}}),it.loc[2]>wt&&w.push({key:it.depth([gt,nt+Yt,wt])-.0015,draw(){(it.seats||Qt.seats).forEach(([oe],le)=>{Qt.seatRow[le]===Wt&&ep(be([gt+oe,nt+qt,wt]))})}})}),w.push({key:it.depth([gt,nt+Z,k])-.002,draw(){if(Gt(Z-.25,Z,k,X,"#171412"),it.loc[1]>nt+Z){let qt=be([gt,nt+Z,0]).y,wt=be([gt,nt+Z,X]).y;_t([[-I,Z,0],[I,Z,0],[I,Z,X],[-I,Z,X]],Gn(u,wt,Math.max(wt+1,qt),[[0,"#d6123f"],[1,"#7c0e2e"]]));for(let Dt=0;Dt<=6;Dt++){let Yt=-I+.1+(Qt.width-.2)*Dt/6;_t([[Yt-.1,Z+.01,0],[Yt+.1,Z+.01,0],[Yt+.1,Z+.01,k],[Yt-.1,Z+.01,k]],"rgba(255, 240, 225, .05)")}for(let[,Dt]of Qt.rows)_t([[-I,Z+.01,Dt-.14],[I,Z+.01,Dt-.14],[I,Z+.01,Dt-.06],[-I,Z+.01,Dt-.06]],"rgba(255, 240, 225, .05)");jd(u,be([gt-I,nt+Z,0]),be([gt+I,nt+Z,0]),X);let Wt=ge((it.depth([gt,nt+Z,X])-2)/4,0,1);Wt>0&&Vh(u,()=>{u.globalAlpha=Wt,_t([[-I,Z+.02,X-.9],[I,Z+.02,X-.9],[I,Z+.02,X-.07],[-I,Z+.02,X-.07]],Gn(u,be([gt,nt+Z,X-.07]).y,be([gt,nt+Z,X-.9]).y,[[0,"rgba(255, 60, 85, .22)"],[1,"rgba(255, 60, 85, 0)"]])),_t([[-I,Z+.02,X-.16],[I,Z+.02,X-.16],[I,Z+.02,X-.07],[-I,Z+.02,X-.07]],"rgba(255, 216, 134, .72)")})}it.loc[2]>X&&_t([[-I,Z-.25,X],[I,Z-.25,X],[I,Z,X],[-I,Z,X]],"#f8faff")}})}return w}function ip(y,w,B,I){let[O,k,X]=y.world,Z=X+(B?nl:co),dt=B?1.35:1.05;if(nn(dt,[O,k,Z])<1.5)return;Vh(u,()=>{let nt=w.ring!==null&&w.ring!==void 0&&w.ring<1?zh(O,k,X+.02,.35+1.6*w.ring):null;if(nt&&(u.strokeStyle=`rgba(140, 225, 255, ${(.85*(1-w.ring)).toFixed(3)})`,u.lineWidth=Math.max(1,nn(.09,[O,k,X])),ln(u,nt),u.stroke()),w.beam>0){let _t=.5*w.beam,Gt=be([O-_t,k,X]),qt=be([O+_t,k,X]),wt=be([O+_t*.6,k,Z]),Wt=be([O-_t*.6,k,Z]),Dt=u.createLinearGradient(0,Wt.y,0,Gt.y);Dt.addColorStop(0,`rgba(130, 220, 255, ${(.15*w.beam).toFixed(3)})`),Dt.addColorStop(1,`rgba(170, 240, 255, ${(.6*w.beam).toFixed(3)})`),u.fillStyle=Dt,ln(u,[Gt,qt,wt,Wt]),u.fill()}if(w.rift>0){let _t=be([O,k,Z]),Gt=dt*w.rift,qt=nn(Gt*1.7,[O,k,Z]),wt=u.createRadialGradient(_t.x,_t.y,0,_t.x,_t.y,Math.max(1,qt));wt.addColorStop(0,"rgba(120, 230, 255, .42)"),wt.addColorStop(1,"rgba(110, 220, 255, 0)"),u.fillStyle=wt,u.fillRect(_t.x-qt,_t.y-qt,2*qt,2*qt)}});let gt=w.rift>0?zh(O,k,Z,dt*w.rift):null;if(gt){let nt=dt*w.rift,_t=be([O,k,Z]),Gt=nn(nt,[O,k,Z]),qt=u.createRadialGradient(_t.x,_t.y,0,_t.x,_t.y,Math.max(1,Gt));qt.addColorStop(0,"#04141a"),qt.addColorStop(.6,"#0e5a66"),qt.addColorStop(1,"#5fe0f0"),u.fillStyle=qt,ln(u,gt),u.fill(),u.strokeStyle="#9ff0ff",u.lineWidth=Math.max(1,nn(.08,[O,k,Z])),u.stroke(),u.strokeStyle="rgba(200, 245, 255, .7)",u.lineWidth=Math.max(.75,nn(.05,[O,k,Z]));for(let wt=0;wt<3;wt++){u.beginPath();for(let Wt=0;Wt<=10;Wt++){let Dt=I*3.2+wt*jn/3+Wt*.22,Yt=nt*(.25+Wt*.065),oe=be([O+Yt*Math.cos(Dt),k+Yt*Math.sin(Dt),Z]);Wt?u.lineTo(oe.x,oe.y):u.moveTo(oe.x,oe.y)}u.stroke()}}}function Va(y,w){let B=y.tilt*Math.PI/180,I=Math.cos(B),O=Math.sin(B),k=y.K*y.sx,X=y.K*y.sy;u.setTransform(I*k*w,O*k*w,-O*X*w,I*X*w,y.x*w,(y.y-y.lift)*w)}function no(y,w,B,I,O,k=!1){let X=bt(y,w,O,!1),Z=ee(y.entry.look.color,!1,X);if(!Z)return!1;if(u.globalAlpha=B,Va(w,O),u.drawImage(Z,R,P,T,S),y.shape.h*w.K<14||!y.me&&!y.fade&&ht!=="march")return!0;let dt=Yi(y,I,X,!!w.kind,k),gt=0,nt=0;Se?(gt=ge((Se[0]-w.x)/380,-1,1),nt=ge((Se[1]-(w.y-w.lift-y.shape.eyes*w.K))/300,-1,1)):i||(gt=.55*Math.sin(I*.37+y.phase*5),nt=.3*Math.sin(I*.23+y.phase*3)-.1);let _t=N.eye;return u.drawImage(dt,N.mid+(D.x+gt*1.05)*_t,-N.eyes+(D.y+nt*.9)*_t,D.w*_t,D.h*_t),!0}function sp(y,w,B,I){let O=ee(y.entry.look.color,!0,bt(y,w,I,!0));return O?(u.globalAlpha=B,Va(w,I),u.drawImage(O,R,P,T,S),!0):!1}function xv(y,w,B,I){let O=Math.abs(me);if(O<=.06)return;let k=Math.sign(me),X=ys.w*N.eye*(.25+.35*O),Z=ys.h*N.eye;Va(w,I),u.globalAlpha=B*ge((O-.06)/.15,0,1),u.fillStyle=Uh(y.entry.look.color)?Lh:"#fbf8f3",u.beginPath(),u.ellipse(k*(y.shape.w/2-X*.55-.4),-y.shape.eyes,X/2,Z/2,0,0,jn),u.fill()}function io(y,w,B=u){if(w.alpha<=.01||y.shape.w*w.K<10)return;let I=w.air?it.project(w.world):w,O=w.air?it.f*ri.unit*(y.me?Ci.me:1)/I.depth:w.K,k=y.shape.w*1.5*O,X=k*5/16;B.globalAlpha=.9*w.alpha*(1-ge(w.air/3,0,.8)),B.drawImage(Vt(),I.x-k/2,I.y-X*.38,k,X)}function Ha(y,w,B,I,O=!1){if(w.port&&!w.port.leaving&&We?(u.setTransform(I,0,0,I,0,0),mo(u,w,w.port.ring,!1)):w.port&&(u.setTransform(I,0,0,I,0,0),u.globalAlpha=w.portAlpha,ip(w,w.port,y.me,B)),w.alpha<=.01)return!0;O||(u.setTransform(I,0,0,I,0,0),io(y,w)),We&&w.phase!==void 0&&(u.setTransform(I,0,0,I,0,0),y.me&&We.t<.57&&mo(u,w,(We.t-.11)/.46,!0),w.phase>0&&w.phase<.65&&Iu(u,w,y.me,y.entry.look.color),w.phase>=1&&w.phase<1.25&&mo(u,w,(w.phase-1)*4,y.me));let k=!0;return w.turned>0&&(k=sp(y,w,w.alpha,I)),w.turned<1&&(k=no(y,w,w.alpha*(1-w.turned),B,I)&&k),k}let Hh=120,Wn=null,Ga=0;function Wa(){Wn?.image.close?.(),Wn=null}function Xa(y,w,B,I=null){let O=0,k=0,X=l.width,Z=l.height;if(ht==="march"){O=I?.x??l.width,k=I?.y??l.height,X=I?.right??0,Z=I?.bottom??0;for(let[nt,_t]of y){let Gt=nt.shape.h*_t.K;O=Math.min(O,(_t.x-Gt)*B),k=Math.min(k,(_t.y-_t.lift-1.5*Gt)*B),X=Math.max(X,(_t.x+Gt)*B),Z=Math.max(Z,(_t.y+.4*Gt)*B)}O=Math.floor(O),k=Math.floor(k)}let dt=yt(X-O,Z-k,1),gt=u;u=dt.getContext("2d");try{if(I)for(let nt of I.parts)u.drawImage(nt.image,nt.x-O,nt.y-k);for(let[nt,_t]of y){let Gt=O||k?{..._t,x:_t.x-O/B,y:_t.y-k/B}:_t;I||ht!=="march"?Ha(nt,Gt,w,B):no(nt,Gt,_t.alpha,w,B,!0)}return{image:zt(dt),x:O,y:k}}finally{u=gt}}let qa=30,Ue=null;function so(){if(Ue)for(let y of Ue.parts)y.image.close();Ue=null}function rp(y,w,B){if(!Ud||!OffscreenCanvas.prototype.transferToImageBitmap||y.length<72)return;let I=0;for(let[nt,_t]of y){if(nt.shape.h*_t.K>=qa||nt.me||nt.rank)break;I++}if(I<20)return;let O=y.slice(0,I),k=[],X=l.width,Z=l.height,dt=0,gt=0;for(let nt=0;nt<I;nt+=48){let _t=O.slice(nt,nt+48),Gt={...Xa(_t,w,B),group:_t};X=Math.min(X,Gt.x),Z=Math.min(Z,Gt.y),dt=Math.max(dt,Gt.x+Gt.image.width),gt=Math.max(gt,Gt.y+Gt.image.height);for(let[,qt]of _t)qt.part=Gt;k.push(Gt)}Ue={parts:k,x:X,y:Z,right:dt,bottom:gt,rows:O,positions:new Map(O),near:y.slice(I).map(([nt])=>nt),camVersion:Un,d:B}}function op(y,w){let B=new Set;for(let I of pe.keys()){let O=Ue.positions.get(I);O&&B.add(O.part)}for(let I of[z,Et]){let O=Ue.positions.get(I);O&&(O.part.awakeUntil=y+.6)}for(let I of Ue.parts)if(B.has(I)||I.awakeUntil>y)for(let[O,k]of I.group)pe.has(O)||no(O,k,k.alpha,y,w);else u.setTransform(1,0,0,1,0,0),u.globalAlpha=1,u.drawImage(I.image,I.x,I.y);u.setTransform(w,0,0,w,0,0),u.globalAlpha=1}function ap(y,w,B){if(!pe.size)return;let I=new Map(y);for(let[O,k]of pe){let X=Ue?.positions.get(O)||I.get(O);if(!X)continue;let Z=wu(X,k.kind,w-k.at,k.still,O.shape.h);k.pose=Z,no(O,Z,Z.alpha,w,B),u.setTransform(B,0,0,B,0,0),Eu(u,Z)}}function lp(){for(let y of Tt.values())if(y.spawnT!==null||y.leaveT)return!0;return!1}function cp(y){if(ft=0,re||!lt||!Ot)return;an&&(y=xs);let w=(y-_s)/1e3;for(let[At,kt]of pe)(At.leaveT||!Tt.has(At.key)||w-kt.at>=po)&&(clearTimeout(kt.timer),pe.delete(At));let I=ht==="start"||ht==="stands"&&rt!==ct||!Ue&&lp();Si&&y>Si&&(Tn+=(Math.min(100,y-Si)-Tn)*.1),Si=y;let O=I&&Xi.room(Tn)?0:Xi.interval;if(!i&&!an&&Rt&&y-Rt<O-Math.min(Tn,O)/2){Ne();return}let k=Rt&&y-Rt<400?y-Rt:0,X=Rt?Math.min(.1,(y-Rt)/1e3):0;Rt=y;let Z=performance.now(),dt=null,gt=0;if(We=null,ht==="march")it=Ms(pr(Ot));else if(ht==="start"){let At=Mu(w-A);it=Su(Ot,At),At.done||(We=At),dt=At.dist,je+=at-At.dist,at=At.dist,mn+=X*Math.max(1,rl*At.speed/1.9),gt=At.screens;for(let kt=0;ie.length&&(!Yr&&kt<2||w-A>cl(0)-.2);kt++)ie.shift()();At.done&&(ht="stands",n.classList.add("is-arrived"))}else rt+=(ct-rt)*(1-Math.exp(-X*7)),Math.abs(ct-rt)<.002&&(rt=ct),it=Ss(Ot,rt),dt=Qt.final,gt=1;let nt=it.target[1]-it.loc[1],_t=Math.hypot(it.target[0]-it.loc[0],nt)||1;vt=ge((.25-nt/_t)/.5,0,1);let Gt=`${lt.width}x${lt.height}|${[...it.loc,...it.target,it.f,it.cx,it.cy].map(At=>At.toFixed(3)).join()}`;Gt!==b&&(b=Gt,Un++);let qt=gt.toFixed(2);if(qt!==Te&&(Te=qt,n.style.setProperty("--hq-screens",qt)),ht!=="march"&&M.length&&(he!==Un||ht==="start")){for(let kt of Tt.values())kt.stand===void 0||kt.stand===q||Math.abs(tn(kt.stand)-it.loc[0])>Qt.gap*1.2&&(kt.tag?.remove(),Tt.delete(kt.key));let At=[];for(let kt=0;kt<M.length;kt++){let It=tn(kt);if(Math.abs(It-it.loc[0])>Qt.gap*1.2)continue;ht==="stands"&&Math.abs(It-it.loc[0])<Qt.gap*.8&&ve(kt);let Pe=al(it,-It/Qt.gap,dt);Pe.depth>1&&Pe.left<1.12*lt.width&&Pe.left+Pe.width>-.12*lt.width&&At.push({index:kt,mine:kt===q,rect:Pe})}gt>0&&Un!==he&&(he=Un,Pt(At),Bt(Me(rt)))}if(Ue&&(Un!==Ue.camVersion||gn()!==Ue.d)&&so(),I)for(let At of Tt.values())At.leaveT&&w>=At.leaveT&&(i||w-At.leaveT>(At.fade?Dh:el))&&(At.tag?.remove(),Tt.delete(At.key),z===At&&(z=null));let wt=ht==="march"&&!I;Kd(dt,wt);let Wt=Ue?.near??[...Tt.values()];me=0,Se=ae?Se?[ze(Se[0],ae[0],.25),ze(Se[1],ae[1],.25)]:[...ae]:null;let Dt=gn();if(u.setTransform(1,0,0,1,0,0),u.clearRect(0,0,l.width,l.height),u.setTransform(Dt,0,0,Dt,0,0),s&&!i&&(ht==="march"||!Ht&&w-A<Ji+2.5)){if(u.save(),gt>0){let At=al(it,0,dt);u.beginPath(),u.rect(0,0,lt.width,lt.height),u.rect(At.left,At.top,At.width,At.height),u.clip("evenodd")}qu(u,it,lt,w,ht==="march"?null:A,Ji),u.restore()}!s&&ht==="march"&&Tt.size?St(w):ue?.hide(),We&&Pu(u,lt,it,We),ht!=="march"&&!Ht&&!i&&w-A<Ji+1.2&&Lu(u,lt,w-A-Ji);let Yt=[];for(let At of Wt){if(At.spawnT!==null&&w<At.spawnT)continue;let kt=en(At,w);kt.depth<(At.me||ht==="march"||At.stand!==void 0?.3:3.5)||Yt.push([At,kt])}if((ht==="march"||ht==="start")&&Yt.sort((At,kt)=>kt[1].key-At[1].key),ht==="start"&&!Wn){let At=Yt.filter(([kt])=>kt.fade);if(At.length>Hh){Wn=Xa(At,w,Dt),Ga=At[0][0].leaveT;for(let[kt]of At)kt.tag?.remove(),Tt.delete(kt.key);Yt.splice(0,Yt.length,...Yt.filter(([kt])=>!kt.fade))}}if(se=Yt,Wn){let At=ht==="start"?1-un(ge((w-Ga)/Dh,0,1)):0;At<=0?Wa():(u.setTransform(1,0,0,1,0,0),u.globalAlpha=At,u.drawImage(Wn.image,Wn.x,Wn.y))}let oe=!1;if(ht==="march"){if(Ue&&op(w,Dt),wt){if(!jr){if(h.save(),Ue)for(let[At,kt]of Ue.rows)io(At,kt,h);for(let[At,kt]of Yt)io(At,kt,h);h.restore(),jr=!0}}else for(let[At,kt]of Yt)io(At,kt);for(let[At,kt]of Yt)!pe.has(At)&&!Ha(At,kt,w,Dt,!0)&&(oe=!0);ap(Yt,w,Dt),!Ue&&!I&&!oe&&!i&&!an&&rp(Yt,w,Dt)}else{let At=Yt.map(([kt,It])=>({key:It.key,bot:kt,p:It}));At.push(...np(dt)),At.sort((kt,It)=>It.key-kt.key);for(let{bot:kt,p:It,draw:Pe}of At)Pe?(u.setTransform(Dt,0,0,Dt,0,0),u.globalAlpha=1,Pe()):Ha(kt,It,w,Dt)||(oe=!0)}u.globalAlpha=1,u.setTransform(1,0,0,1,0,0),!i&&Tt.size&&(u.setTransform(Dt,0,0,Dt,0,0),Xu(u,lt,w),u.setTransform(1,0,0,1,0,0)),up(Yt);let le=performance.now()-Z;!i&&!an&&(ei?(bi={started:Z,gap:k,stamp:y,script:le},ei.port2.postMessage(0)):Xi.frame(le,k,y,le)&&tt()),!an&&(I||!i&&Tt.size)&&Ne()}function Ne(){ft||re||!Ut||document.hidden||!De||(ft=requestAnimationFrame(cp))}let ro=new Map;function hp(y,w,B){let I=ro.get(y.key);if(!I){I=document.createElement("div"),I.className="lobby-march-tag";let Gt=document.createElement("i");Gt.className="lobby-march-medal";let qt=document.createElement("strong"),wt=document.createElement("small");qt.append(Gt,document.createElement("span")),I.append(qt,wt),c.append(I),ro.set(y.key,I),I.parts={medal:Gt,name:qt.lastChild,line:wt},y.tag=I}if(I.kind===w&&B-I.read<.5&&B>=I.read)return I;I.kind=w,I.read=B;let O=y.entry.label(),k=y.rank<=3?y.rank:0;I.classList.toggle("is-me",y.me),I.classList.toggle("is-peek",w==="peek"||w==="reacting"),I.classList.toggle("is-seat",w==="seat"),I.classList.toggle("is-star",!!k),I.dataset.rank=String(k||"");let{medal:X,name:Z,line:dt}=I.parts;X.hidden=!k,X.textContent!==String(k||"")&&(X.textContent=k?String(k):"");let gt=w==="seat"?"You":O.name;Z.textContent!==gt&&(Z.textContent=gt);let nt=Number.isFinite(y.entry.rating)&&(k||w==="peek"||y.rank)?`${y.entry.rating} rating`:"",_t=w==="reacting"?"":[O.owner,nt].filter(Boolean).join(" \xB7 ");return dt.textContent!==_t&&(dt.textContent=_t),dt.hidden=!_t,I}function up(y){let w=ni();Et&&w>st&&(Et=null);let B=new Map;if(ht==="march"){for(let[O,k]of y)k.alpha>.5&&!O.leaveT&&(O.me||O.rank&&O.rank<=3)&&B.set(O,[O.me?"me":"star",k]);let I=0;for(let[O,k]of pe)k.pose&&(O.me?B.set(O,["me",k.pose]):I++<3&&B.set(O,["reacting",k.pose]));for(let O of[Et,z]){if(!O||Tt.get(O.key)!==O||O.leaveT)continue;let k=B.get(O)?.[1]||Ue?.positions.get(O)||y.find(([X])=>X===O)?.[1];k&&B.set(O,["peek",k])}}else if(ht==="stands"){let I=Me();for(let[O,k]of y)k.alpha<=.5||O.stand!==I&&!(O.me&&I===q)||(O===Et||O===z?B.set(O,["peek",k]):O.me&&B.set(O,["seat",k]))}for(let[I,O]of ro){let k=Tt.get(I);(!k||!B.has(k))&&(O.remove(),ro.delete(I),k&&(k.tag=null))}for(let[I,[O,k]]of B){let X=hp(I,O,w),Z=O==="peek",dt=Math.min(94,lt.width/2),gt=Z||O==="reacting"?ge(k.x,dt,lt.width-dt):k.x,nt=O==="seat"?Math.min(lt.height-2,k.y+1.5*k.K+10):Math.max(Z?48:O==="reacting"?30:0,k.y-k.lift-I.shape.h*k.K*k.sy),_t=`translate(${gt.toFixed(1)}px, ${nt.toFixed(1)}px) translate(-50%, -100%)`,Gt=O==="peek"?"3":O==="me"?"2":"1",qt=k.alpha<1?k.alpha.toFixed(2):"";X.move!==_t&&(X.move=_t,X.style.transform=_t),X.z!==Gt&&(X.z=Gt,X.style.zIndex=Gt),X.fade!==qt&&(X.fade=qt,X.style.opacity=qt)}}function Ya(y,w){return!it||ht==="start"?null:Gh(se,y,w)||Ue&&Gh(Ue.rows,y,w)}function Gh(y,w,B){for(let I=y.length-1;I>=0;I--){let[O,k]=y[I];if(O.spawnT!==null||O.leaveT||Tt.get(O.key)!==O)continue;let X=k.y-k.lift-O.shape.h*k.K;if(!(B<X||B>k.y-k.lift+2)&&Math.abs(w-k.x)<=O.shape.w/2*k.K)return O}return null}function $a(y){let w=f.getBoundingClientRect();return[y.clientX-w.left,y.clientY-w.top]}f.addEventListener("pointermove",y=>{if(y.pointerType==="touch")return;let w=Ya(...$a(y));w!==z&&(z=w,f.classList.toggle("is-hover",!!w),Ne())}),f.addEventListener("pointerleave",()=>{z=null,f.classList.remove("is-hover"),Ne()}),f.addEventListener("click",y=>{let w=Ya(...$a(y));if(!w)return;let B=ni();Et=w,st=B+2.5,w.state="wink",w.stateUntil=B+.65,Ti(w.key,"jump"),Ne()});function oo(y){if(ht!=="stands"||y.type==="pointermove"&&y.pointerType==="touch")return;let w=y.target.closest?.("a,button,nav")?null:Ya(...$a(y));y.type==="click"?(Et=w,st=ni()+2.5):z=w,Ne()}let Wh=()=>{ht==="stands"&&(z=null,Ne())};n.addEventListener("pointermove",oo),n.addEventListener("click",oo),n.addEventListener("pointerleave",Wh);let Xh=new IntersectionObserver(([y])=>{Ut=y.isIntersecting,Ne()});Xh.observe(n);let qh=()=>Ne();return document.addEventListener("visibilitychange",qh),{update:jt,react:Ti,setSize:G,setRegion:W,start:ce,march:Ae,get mode(){return ht},setGaze(y){Xt=y,Ne()},setStands:Ie,go:te,get stand(){return Me()},onScreens(y){Pt=y,he=-1,Ne()},onStand(y){Bt=y,he=-1},setPaused(y){y!==an&&(y?(xs=performance.now(),an=!0):(_s+=performance.now()-xs,an=!1,Rt=0),Ne())},get paused(){return an},show(y){if(y!==De){De=y,clearTimeout(Ge);for(let w of[a,l,c])w.hidden=!y;y?Ne():(ue?.hide(),cancelAnimationFrame(ft),ft=0)}},lookAt(y,w){let B=f.getBoundingClientRect();ae=[y-B.left,w-B.top]},release(){ae=null},destroy(){re=!0,clearTimeout(Mt),xn(),ue?.dispose(),so(),Wa();for(let y of $t.values())for(let w of y)w?.close?.();for(let y of et.values())y.close?.();xt?.close?.(),hr?.close?.(),ne.dispose();for(let{img:y}of U.values())y.onload=null;U.clear(),eo?.close?.(),to?.close?.(),cancelAnimationFrame(ft),Xh.disconnect(),n.removeEventListener?.("pointermove",oo),n.removeEventListener?.("click",oo),n.removeEventListener?.("pointerleave",Wh),document.removeEventListener("visibilitychange",qh),ei?.port1.close();for(let y of[a,l,c])y.remove()}}}var Fd={size:[2400,1350],phone:{x:850,y:140,w:1e3,h:1020},bot:{base:[1381.06,939.65],baseLeft:[1274.41,941.11],baseRight:[1486.99,938.2],seat:[1380.49,792.51],head:[1380.1,690.93],eyes:[{c:[1345.06,860.44],top:[1344.91,824.49],bottom:[1345.22,896.35]},{c:[1416.36,859.64],top:[1416.24,823.77],bottom:[1416.48,895.47]}],eyeWidth:48.36,crop:[1269,678,1492.5,958.5],shadow:[1083,792,1679,1057]},lobby:{phone:{x:690,y:300,w:1500,h:950},slots:[{base:[1124.2,853.4],scale:.8016},{base:[1309.9,858.4],scale:.8131},{base:[1502.9,863.6],scale:.825},{base:[1701.7,869],scale:.8373},{base:[1904.4,874.4],scale:.8499},{base:[907.9,900.3],scale:.9095},{base:[1137.2,907.4],scale:.9259},{base:[1377.2,914.9],scale:.943},{base:[1626.3,922.6],scale:.9608},{base:[1882.5,930.6],scale:.9791}]},truck:{scale:1.25,layers:{gear:[1092.8,737.6,1634.4,897.6],"carriage-box":[1085.6,479.2,1477.6,808],"decal-box-stripe":[1084,668,1479.2,752.8],"decal-box-band":[1083.2,563.2,1479.2,691.2],"decal-box-dots":[1110.4,580,1448.8,671.2],"carriage-cooler":[1085.6,442.4,1477.6,808],"decal-cooler-stripe":[1084,668,1479.2,752.8],"decal-cooler-band":[1083.2,563.2,1479.2,691.2],"decal-cooler-dots":[1110.4,580,1448.8,671.2],"carriage-canvas":[1087.2,702.4,1477.6,807.2],"decal-canvas-stripe":[1092,659.2,1471.2,724],"decal-canvas-band":[1092,598.4,1470.4,688],"decal-canvas-dots":[1114.4,596,1445.6,688.8],"carriage-flatbed":[1087.2,527.2,1477.6,807.2],"decal-flatbed-stripe":[1084.8,736,1480,796],"decal-flatbed-band":[1084.8,712.8,1480,782.4],"decal-flatbed-dots":[1118.4,707.2,1441.6,787.2],"cloth-canvas":[1096,480,1467.2,756],"cab-flat-red":[1323.2,538.4,1656,833.6],"cab-flat-ink":[1323.2,538.4,1656,833.6],"cab-flat-leaf":[1323.2,538.4,1656,833.6],"cab-flat-milk":[1323.2,538.4,1656,833.6],"cab-flat-carrot":[1323.2,538.4,1656,833.6],"cab-flat-plum":[1323.2,538.4,1656,833.6],"cab-flat-lemon":[1323.2,538.4,1656,833.6],"cab-flat-oat":[1323.2,538.4,1656,833.6],"visor-flat-shade":[1468,608,1663.2,645.6],"visor-flat-lights":[1393.6,511.2,1545.6,560],"visor-flat-tint":[1484.8,619.2,1628.8,745.6],"cab-high-red":[1323.2,487.2,1656,833.6],"cab-high-ink":[1323.2,487.2,1656,833.6],"cab-high-leaf":[1323.2,487.2,1656,833.6],"cab-high-milk":[1323.2,487.2,1656,833.6],"cab-high-carrot":[1323.2,487.2,1656,833.6],"cab-high-plum":[1323.2,487.2,1656,833.6],"cab-high-lemon":[1323.2,487.2,1656,833.6],"cab-high-oat":[1323.2,487.2,1656,833.6],"visor-high-shade":[1468,584,1663.2,620.8],"visor-high-lights":[1390.4,459.2,1542.4,508],"visor-high-tint":[1484,595.2,1628.8,720.8],"cab-nose-red":[1323.2,538.4,1665.6,834.4],"cab-nose-ink":[1323.2,538.4,1665.6,834.4],"cab-nose-leaf":[1323.2,538.4,1665.6,834.4],"cab-nose-milk":[1323.2,538.4,1665.6,834.4],"cab-nose-carrot":[1323.2,538.4,1665.6,834.4],"cab-nose-plum":[1323.2,538.4,1665.6,834.4],"cab-nose-lemon":[1323.2,538.4,1665.6,834.4],"cab-nose-oat":[1323.2,538.4,1665.6,834.4],"visor-nose-shade":[1415.2,564,1610.4,601.6],"visor-nose-lights":[1376,511.2,1528,560],"visor-nose-tint":[1445.6,578.4,1570.4,680.8],"cab-slant-red":[1323.2,538.4,1656,833.6],"cab-slant-ink":[1323.2,538.4,1656,833.6],"cab-slant-leaf":[1323.2,538.4,1656,833.6],"cab-slant-milk":[1323.2,538.4,1656,833.6],"cab-slant-carrot":[1323.2,538.4,1656,833.6],"cab-slant-plum":[1323.2,538.4,1656,833.6],"cab-slant-lemon":[1323.2,538.4,1656,833.6],"cab-slant-oat":[1323.2,538.4,1656,833.6],"visor-slant-shade":[1416,555.2,1608,604],"visor-slant-lights":[1373.6,511.2,1524.8,560],"visor-slant-tint":[1440,579.2,1611.2,682.4],"shadow-box-flat":[1065.6,757.6,2004,930.4],"shadow-box-high":[1065.6,757.6,2074.4,930.4],"shadow-box-nose":[1065.6,757.6,1944.8,932],"shadow-box-slant":[1065.6,757.6,1936.8,930.4],"shadow-cooler-flat":[1065.6,757.6,2004,930.4],"shadow-cooler-high":[1065.6,757.6,2074.4,930.4],"shadow-cooler-nose":[1065.6,757.6,1944.8,932],"shadow-cooler-slant":[1065.6,757.6,1936.8,930.4],"shadow-canvas-flat":[1065.6,763.2,2004,930.4],"shadow-canvas-high":[1065.6,763.2,2074.4,930.4],"shadow-canvas-nose":[1065.6,763.2,1944.8,932],"shadow-canvas-slant":[1065.6,763.2,1936.8,930.4],"shadow-flatbed-flat":[1065.6,771.2,2004,930.4],"shadow-flatbed-high":[1065.6,771.2,2074.4,930.4],"shadow-flatbed-nose":[1065.6,771.2,1944.8,932],"shadow-flatbed-slant":[1065.6,771.2,1936.8,930.4]},faces:{flat:{o:[1557.92,681.3],ex:[6.4982,-.3832],ey:[.0144,9.1693],gap:5.062},high:{o:[1557.88,656.98],ex:[6.5004,-.3301],ey:[.0144,9.175],gap:5.062},nose:{o:[1508.85,629.09],ex:[4.819,-.1962],ey:[.5586,6.6666],gap:5.062},slant:{o:[1526.53,629.9],ex:[5.9874,-.2468],ey:[3.3597,7.0044],gap:5.062}},crop:[1065.6,442.4,2074.4,932]}};var ti=document.querySelector(".lobby-scene"),La=matchMedia("(prefers-reduced-motion: reduce)").matches,$r=document.querySelector(".lobby-motion"),zd=[...document.querySelectorAll("[data-count]")],Oh=window.lobbyArt||{},uv=(n,t)=>{let e=n==="body"?"bot-body-"+t:"bot-basket";return Oh[e]||"../static/hero/"+e+".webp"},fv=document.querySelector(".match-lobby"),Vd=document.querySelector("#round"),Oa=document.querySelector("#theme"),dv=(n,t="webp")=>Oh[n]||n+"."+t,Od=["Oslo","Bergen","Trondheim","Bod\xF8","Grimstad","Molde","Troms\xF8","Kongsberg"],pv=n=>n.toLowerCase().replaceAll("\xF8","o"),Da=Zh(ti,{go:(n,t)=>Re.go(n,t),art:n=>Oh[n]||"matches/"+n+".webp?v=aerial5"}),Nh=matchMedia("(max-width: 720px)"),Bd=367201,Hd=()=>(Bd=Math.imul(Bd,1664525)+1013904223>>>0)/4294967296,Ia=n=>n[Math.floor(Hd()*n.length)],mv=["Fjord","Aisle","Rocket","Oat","Brunost","Cloud","Lemon","Shelf","Pesto","Nord","Basket","Turbo","Cart","Fresh","Plum","Kiwi"],gv=["Runner","Courier","Pilot","Express","Sprinter","Scout","Dash","Buddy","Swift","Sprint"],rr=Array.from({length:1e3},(n,t)=>({key:t,me:t===0,rating:t?Math.round(900+Hd()*800):1270,name:t?Ia(mv)+" "+Ia(gv)+" "+t:"Your bot",look:{color:t?Ia(["milk","carrot","red","plum","leaf","lemon","oat","ink"]):"red",eyes:t?Ia(["dots","dots","happy","wink","visor","sleepy"]):"dots",shape:"bean"}})),Ua=Math.max(0,Math.min(999,Math.trunc(Number(new URLSearchParams(location.search).get("player"))||1)-1)),Na;try{typeof BroadcastChannel=="function"&&(Na=new BroadcastChannel("grocerybot-lobby-preview"))}catch{}var Fa=new Map,or=0,Re,Dn,kd,Jr=0,Gi=!1,Pa=!1,Zr=!1,_v=$h(ti,n=>Re.react(or,n)?(Na?.postMessage({players:Dn,sender:or,kind:n}),!0):!1);Na&&(Na.onmessage=({data:n})=>{Gi||n?.players!==Dn||!Number.isInteger(n.sender)||n.sender<0||n.sender>=Dn||(document.hidden?Fa.set(n.sender,{kind:n.kind,at:Date.now()}):Re.react(n.sender,n.kind))});function Wi(n=0){clearTimeout(kd),Jr=n,n&&!document.hidden&&document.readyState==="complete"&&(kd=setTimeout(kh,n))}window.addEventListener("load",()=>Wi(Jr),{once:!0});document.addEventListener("visibilitychange",()=>{if(document.hidden?(Pa=!Re.paused,Pa&&Re.setPaused(!0)):Pa&&(Re.setPaused(!1),Pa=!1),!document.hidden){if(!Gi)for(let[n,t]of Fa)Date.now()-t.at<5e3&&Re.react(n,t.kind);Fa.clear()}Wi(Jr)});function Ba(){let{width:n,height:t}=ti.getBoundingClientRect();if(!n||!t||!Re)return;let e=Nh.matches?10:24,i=Math.max(160,n-2*e);Re.setSize({width:n,height:t,dpr:Math.min(2,devicePixelRatio||1)}),Re.setRegion({left:e,top:e,width:i,height:Math.max(120,t-2*e),dock:!0,focus:Nh.matches?.5:Math.max(.64,Math.min(.7,.82-i/7200))})}function Bh(){let n=La||Re.paused;$r.dataset.state=n?"paused":"playing",$r.hidden=!1,$r.setAttribute("aria-label",n?"Play animation":"Pause animation"),$r.setAttribute("aria-pressed",String(n))}function Fh(n,t=!1){return"?players="+n+"&theme="+Oa.value+(Ua?"&player="+(Ua+1):"")+(t?"&start=1":"")}function gs(n=!1){for(let t of zd)t.setAttribute("aria-current",Number(t.dataset.count)===Dn?"true":"false"),t.setAttribute("href",Fh(t.dataset.count));try{location.protocol.startsWith("http")&&window===window.top&&history[n?"pushState":"replaceState"](null,"",Fh(Dn,!Zr&&(Gi||Jr>0))+(Zr?"&view=screen":""))}catch{}}function Gd(n){Fa.clear(),Gi=n,_v.show(!n),n||(Zr=!1),Vd.textContent=n?"Back to lobby":"Start round",fv.classList.toggle("is-hq",n),ti.classList.toggle("is-hq",n),ti.classList.remove("is-arrived"),ti.style.setProperty("--hq-screens","0"),Da.show(n)}function ar(n,t=!1){Wi(),[50,100,200,1e3].includes(n)||(n=50),Dn=n,Re?.destroy(),Gd(!1);let e=Oa.value==="newyear";document.documentElement.dataset.theme="winter",document.documentElement.dataset.newYear=String(e),Re=Nd(ti,{meta:Fd,sprite:uv,reduced:La,newYear:e,scenery:dv}),Re.onScreens(a=>{Da.place(a);for(let l of ti.querySelectorAll(".lobby-screen-watch"))l.textContent="Replay start",l.setAttribute("aria-label","Replay the round start")}),Re.onStand(a=>Da.current(a)),Ba(),or=Ua<n?Ua:0,rr.forEach((a,l)=>{a.me=l===or}),rr[0].name=or===0?"Your bot":"Nord Express",rr[0].rating=1790,rr[1].rating=1780;let i=rr.slice(0,n),s=i.filter(a=>!a.me),r=hu(i.map(a=>a.rating)),o=cu(new Map,s.map(a=>a.key),s.map(a=>a.rating));Re.update(i.map((a,l)=>({...a,rank:r[l],place:a.me?0:o.get(a.key),label:()=>({name:a.me?"Your bot":a.name,owner:a.me?"You":""})}))),t&&Re.setPaused(!0),Re.show(!0),Bh(),document.getElementById("match-count").textContent=n.toLocaleString("en-US")+" bots checked in",document.title="Grocery Bot \xB7 "+n.toLocaleString("en-US")+" players"}function kh(n=!1){if(Wi(),Gi)return;Re.setPaused(!1);let t=Array.from({length:Math.ceil(Dn/10)},(i,s)=>{let r=Od[s%Od.length];return{code:"GB"+(100+s),map:r,town:pv(r),players:rr.slice(s*10,s*10+10),status:"finished",href:Fh(Dn,!0)}});Gd(!0),Ba();let e=Math.floor(or/10);Re.setStands(t,e),Zr=n===!0,Re.start({direct:Zr}),Da.set(t,t[e].code),Bh(),gs()}function Wd(){ar(Dn),Wi(700),gs()}ti.addEventListener("click",n=>{!n.target.closest(".lobby-screen-watch")||n.ctrlKey||n.metaKey||(n.preventDefault(),Wd())});Vd.addEventListener("click",()=>{Gi?(ar(Dn),gs()):kh()});Oa.addEventListener("change",()=>{let n=Gi||Jr>0;ar(Dn,Re.paused),n&&!Re.paused&&Wi(950),gs()});for(let n of zd)n.addEventListener("click",t=>{t.ctrlKey||t.metaKey||t.shiftKey||t.altKey||(t.preventDefault(),ar(Number(n.dataset.count),Re.paused),gs(!0))});function Xd(){let n=new URLSearchParams(location.search);Oa.value=["winter","newyear"].includes(n.get("theme"))?n.get("theme"):"winter",ar(Number(n.get("players"))),n.get("view")==="screen"?kh(!0):n.get("start")==="1"&&Wi(1150),gs()}window.addEventListener("popstate",Xd);$r.addEventListener("click",()=>{Wi(),La?(La=!1,Gi?Wd():ar(Dn)):Re.setPaused(!Re.paused),Bh(),gs()});window.addEventListener("pointermove",n=>{n.pointerType!=="touch"&&Re.lookAt(n.clientX,n.clientY)},{passive:!0});document.documentElement.addEventListener("mouseleave",()=>Re.release());new ResizeObserver(Ba).observe(ti);Nh.addEventListener("change",Ba);var qd=document.querySelector(".lobby-chat"),Yd=document.querySelector(".lobby-chat-toggle");function $d(n){qd.classList.toggle("is-collapsed",n),Yd.setAttribute("aria-expanded",String(!n)),document.querySelector(".lobby-chat-body").hidden=n}Yd.addEventListener("click",()=>$d(!qd.classList.contains("is-collapsed")));$d(!0);Xd();})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
