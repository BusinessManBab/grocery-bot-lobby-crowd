(()=>{var Jd=Object.defineProperty;var lr=(n,t,e)=>()=>{if(e)throw e[0];try{return n&&(t=n(n=0)),t}catch(i){throw e=[i],i}};var Kd=(n,t)=>{for(var e in t)Jd(n,e,{get:t[e],enumerable:!0})};var wn,cv,Xn,Ei,nl,il,hv,fr=lr(()=>{wn={red:"#c8102e",ink:"#2b2522",leaf:"#3f8f4f",milk:"#3b77b8",carrot:"#e8772e",plum:"#7a4a93",lemon:"#f1c232",oat:"#e9dfcc"},cv=Object.keys(wn),Xn="#2b2522",Ei="#f6f2ee",nl="#e1dcd8",il="#f1c232",hv=`<path d="M-72 20V-45Q-72 -52 -65 -52H7Q14 -52 14 -45V20Z" fill="${Ei}" stroke="${nl}" stroke-width="1.2"/>`});function Qs(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Je[n&255]+Je[n>>8&255]+Je[n>>16&255]+Je[n>>24&255]+"-"+Je[t&255]+Je[t>>8&255]+"-"+Je[t>>16&15|64]+Je[t>>24&255]+"-"+Je[e&63|128]+Je[e>>8&255]+"-"+Je[e>>16&255]+Je[e>>24&255]+Je[i&255]+Je[i>>8&255]+Je[i>>16&255]+Je[i>>24&255]).toLowerCase()}function Ye(n,t,e){return Math.max(t,Math.min(e,n))}function lm(n,t){return(n%t+t)%t}function cl(n,t,e){return(1-e)*n+e*t}function gr(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function fn(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}function td(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Go(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function cm(){let n=Go("canvas");return n.style.display="block",n}function Mr(n){n in Gu||(Gu[n]=!0,console.warn(n))}function hm(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function um(n){let t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function fm(n){let t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}function gi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Vs(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}function ul(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Ac.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}function dl(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Zi.fromArray(n,r);let a=s.x*Math.abs(Zi.x)+s.y*Math.abs(Zi.y)+s.z*Math.abs(Zi.z),l=t.dot(Zi),c=e.dot(Zi),h=i.dot(Zi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}function El(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}function wm(n,t,e,i,s,r,o,a){let l;if(t.side===dn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===Fi,a),l===null)return null;Eo.copy(a),Eo.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Eo);return c<e.near||c>e.far?null:{distance:c,point:Eo.clone(),object:n}}function Ao(n,t,e,i,s,r,o,a,l,c){n.getVertexPosition(a,So),n.getVertexPosition(l,bo),n.getVertexPosition(c,wo);let h=wm(n,t,e,i,So,bo,wo,af);if(h){let u=new H;ns.getBarycoord(af,So,bo,wo,u),s&&(h.uv=ns.getInterpolatedAttribute(s,a,l,c,u,new Et)),r&&(h.uv1=ns.getInterpolatedAttribute(r,a,l,c,u,new Et)),o&&(h.normal=ns.getInterpolatedAttribute(o,a,l,c,u,new H),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new H,materialIndex:0};ns.getNormal(So,bo,wo,f.normal),h.face=f,h.barycoord=u}return h}function $s(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function nn(n){let t={};for(let e=0;e<n.length;e++){let i=$s(n[e]);for(let s in i)t[s]=i[s]}return t}function Tm(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function nd(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:we.workingColorSpace}function id(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Pm(n){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,u=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=n.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=n.SHORT;else if(c instanceof Uint32Array)d=n.UNSIGNED_INT;else if(c instanceof Int32Array)d=n.INT;else if(c instanceof Int8Array)d=n.BYTE;else if(c instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,l,c){let h=l.array,u=l.updateRanges;if(n.bindBuffer(c,a),u.length===0)n.bufferSubData(c,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){let g=u[f],_=u[d];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++f,u[f]=_)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){let _=u[d];n.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}function f_(n,t,e,i,s,r,o){let a=new ge(0),l=r===!0?0:1,c,h,u=null,f=0,d=null;function g(w){let y=w.isScene===!0?w.background:null;return y&&y.isTexture&&(y=(w.backgroundBlurriness>0?e:t).get(y)),y}function _(w){let y=!1,x=g(w);x===null?p(a,l):x&&x.isColor&&(p(x,1),y=!0);let F=n.xr.getEnvironmentBlendMode();F==="additive"?i.buffers.color.setClear(0,0,0,1,o):F==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(w,y){let x=g(y);x&&(x.isCubeTexture||x.mapping===_a)?(h===void 0&&(h=new $e(new kn(1,1,1),new Jn({name:"BackgroundCubeMaterial",uniforms:$s(qn.backgroundCube.uniforms),vertexShader:qn.backgroundCube.vertexShader,fragmentShader:qn.backgroundCube.fragmentShader,side:dn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(F,C,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Qi.copy(y.backgroundRotation),Qi.x*=-1,Qi.y*=-1,Qi.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Qi.y*=-1,Qi.z*=-1),h.material.uniforms.envMap.value=x,h.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(u_.makeRotationFromEuler(Qi)),h.material.toneMapped=we.getTransfer(x.colorSpace)!==Ce,(u!==x||f!==x.version||d!==n.toneMapping)&&(h.material.needsUpdate=!0,u=x,f=x.version,d=n.toneMapping),h.layers.enableAll(),w.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new $e(new Ko(2,2),new Jn({name:"BackgroundMaterial",uniforms:$s(qn.background.uniforms),vertexShader:qn.background.vertexShader,fragmentShader:qn.background.fragmentShader,side:Fi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=we.getTransfer(x.colorSpace)!==Ce,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||f!==x.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,u=x,f=x.version,d=n.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null))}function p(w,y){w.getRGB(Ro,nd(n)),i.buffers.color.setClear(Ro.r,Ro.g,Ro.b,y,o)}return{getClearColor:function(){return a},setClearColor:function(w,y=1){a.set(w),l=y,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(w){l=w,p(a,l)},render:_,addToRenderList:m}}function d_(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,o=!1;function a(S,U,J,q,K){let Z=!1,V=u(q,J,U);r!==V&&(r=V,c(r.object)),Z=d(S,q,J,K),Z&&g(S,q,J,K),K!==null&&t.update(K,n.ELEMENT_ARRAY_BUFFER),(Z||o)&&(o=!1,x(S,U,J,q),K!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(K).buffer))}function l(){return n.createVertexArray()}function c(S){return n.bindVertexArray(S)}function h(S){return n.deleteVertexArray(S)}function u(S,U,J){let q=J.wireframe===!0,K=i[S.id];K===void 0&&(K={},i[S.id]=K);let Z=K[U.id];Z===void 0&&(Z={},K[U.id]=Z);let V=Z[q];return V===void 0&&(V=f(l()),Z[q]=V),V}function f(S){let U=[],J=[],q=[];for(let K=0;K<e;K++)U[K]=0,J[K]=0,q[K]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:J,attributeDivisors:q,object:S,attributes:{},index:null}}function d(S,U,J,q){let K=r.attributes,Z=U.attributes,V=0,P=J.getAttributes();for(let N in P)if(P[N].location>=0){let ot=K[N],ut=Z[N];if(ut===void 0&&(N==="instanceMatrix"&&S.instanceMatrix&&(ut=S.instanceMatrix),N==="instanceColor"&&S.instanceColor&&(ut=S.instanceColor)),ot===void 0||ot.attribute!==ut||ut&&ot.data!==ut.data)return!0;V++}return r.attributesNum!==V||r.index!==q}function g(S,U,J,q){let K={},Z=U.attributes,V=0,P=J.getAttributes();for(let N in P)if(P[N].location>=0){let ot=Z[N];ot===void 0&&(N==="instanceMatrix"&&S.instanceMatrix&&(ot=S.instanceMatrix),N==="instanceColor"&&S.instanceColor&&(ot=S.instanceColor));let ut={};ut.attribute=ot,ot&&ot.data&&(ut.data=ot.data),K[N]=ut,V++}r.attributes=K,r.attributesNum=V,r.index=q}function _(){let S=r.newAttributes;for(let U=0,J=S.length;U<J;U++)S[U]=0}function m(S){p(S,0)}function p(S,U){let J=r.newAttributes,q=r.enabledAttributes,K=r.attributeDivisors;J[S]=1,q[S]===0&&(n.enableVertexAttribArray(S),q[S]=1),K[S]!==U&&(n.vertexAttribDivisor(S,U),K[S]=U)}function w(){let S=r.newAttributes,U=r.enabledAttributes;for(let J=0,q=U.length;J<q;J++)U[J]!==S[J]&&(n.disableVertexAttribArray(J),U[J]=0)}function y(S,U,J,q,K,Z,V){V===!0?n.vertexAttribIPointer(S,U,J,K,Z):n.vertexAttribPointer(S,U,J,q,K,Z)}function x(S,U,J,q){_();let K=q.attributes,Z=J.getAttributes(),V=U.defaultAttributeValues;for(let P in Z){let N=Z[P];if(N.location>=0){let et=K[P];if(et===void 0&&(P==="instanceMatrix"&&S.instanceMatrix&&(et=S.instanceMatrix),P==="instanceColor"&&S.instanceColor&&(et=S.instanceColor)),et!==void 0){let ot=et.normalized,ut=et.itemSize,bt=t.get(et);if(bt===void 0)continue;let qt=bt.buffer,tt=bt.type,dt=bt.bytesPerElement,Nt=tt===n.INT||tt===n.UNSIGNED_INT||et.gpuType===ch;if(et.isInterleavedBufferAttribute){let gt=et.data,kt=gt.stride,ne=et.offset;if(gt.isInstancedInterleavedBuffer){for(let ee=0;ee<N.locationSize;ee++)p(N.location+ee,gt.meshPerAttribute);S.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=gt.meshPerAttribute*gt.count)}else for(let ee=0;ee<N.locationSize;ee++)m(N.location+ee);n.bindBuffer(n.ARRAY_BUFFER,qt);for(let ee=0;ee<N.locationSize;ee++)y(N.location+ee,ut/N.locationSize,tt,ot,kt*dt,(ne+ut/N.locationSize*ee)*dt,Nt)}else{if(et.isInstancedBufferAttribute){for(let gt=0;gt<N.locationSize;gt++)p(N.location+gt,et.meshPerAttribute);S.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let gt=0;gt<N.locationSize;gt++)m(N.location+gt);n.bindBuffer(n.ARRAY_BUFFER,qt);for(let gt=0;gt<N.locationSize;gt++)y(N.location+gt,ut/N.locationSize,tt,ot,ut*dt,ut/N.locationSize*gt*dt,Nt)}}else if(V!==void 0){let ot=V[P];if(ot!==void 0)switch(ot.length){case 2:n.vertexAttrib2fv(N.location,ot);break;case 3:n.vertexAttrib3fv(N.location,ot);break;case 4:n.vertexAttrib4fv(N.location,ot);break;default:n.vertexAttrib1fv(N.location,ot)}}}}w()}function F(){D();for(let S in i){let U=i[S];for(let J in U){let q=U[J];for(let K in q)h(q[K].object),delete q[K];delete U[J]}delete i[S]}}function C(S){if(i[S.id]===void 0)return;let U=i[S.id];for(let J in U){let q=U[J];for(let K in q)h(q[K].object),delete q[K];delete U[J]}delete i[S.id]}function I(S){for(let U in i){let J=i[U];if(J[S.id]===void 0)continue;let q=J[S.id];for(let K in q)h(q[K].object),delete q[K];delete J[S.id]}}function D(){E(),o=!0,r!==s&&(r=s,c(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:D,resetDefaultState:E,dispose:F,releaseStatesOfGeometry:C,releaseStatesOfProgram:I,initAttributes:_,enableAttribute:m,disableUnusedAttributes:w}}function p_(n,t,e){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),e.update(h,i,1)}function o(c,h,u){u!==0&&(n.drawArraysInstanced(i,c,h,u),e.update(h,i,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];e.update(d,i,1)}function l(c,h,u,f){if(u===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)o(c[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(i,c,0,h,0,f,0,u);let g=0;for(let _=0;_<u;_++)g+=h[_]*f[_];e.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function m_(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let I=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(I){return!(I!==On&&i.convert(I)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(I){let D=I===Br&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(I!==_i&&i.convert(I)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==di&&!D)}function l(I){if(I==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),w=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),x=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),F=g>0,C=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:w,maxVaryings:y,maxFragmentUniforms:x,vertexTextures:F,maxSamples:C}}function g_(n){let t=this,e=null,i=0,s=!1,r=!1,o=new fi,a=new fe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||i!==0||s;return s=f,i=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,p=n.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let w=r?0:i,y=w*4,x=p.clippingState||null;l.value=x,x=h(g,f,y,d);for(let F=0;F!==y;++F)x[F]=e[F];p.clippingState=x,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,f,d,g){let _=u!==null?u.length:0,m=null;if(_!==0){if(m=l.value,g!==!0||m===null){let p=d+_*4,w=f.matrixWorldInverse;a.getNormalMatrix(w),(m===null||m.length<p)&&(m=new Float32Array(p));for(let y=0,x=d;y!==_;++y,x+=4)o.copy(u[y]).applyMatrix4(w,a),o.normal.toArray(m,x),m[x+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function __(n){let t=new WeakMap;function e(o,a){return a===Zl?o.mapping=Ws:a===Jl&&(o.mapping=Xs),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Zl||a===Jl)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Lc(l.height);return c.fromEquirectangularTexture(n,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}function x_(n){let t=[],e=[],i=[],s=n,r=n-Os+1+hf.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>n-Os?l=hf[o-n+Os-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,_=3,m=2,p=1,w=new Float32Array(_*g*d),y=new Float32Array(m*g*d),x=new Float32Array(p*g*d);for(let C=0;C<d;C++){let I=C%3*2/3-1,D=C>2?0:-1,E=[I,D,0,I+2/3,D,0,I+2/3,D+1,0,I,D,0,I+2/3,D+1,0,I,D+1,0];w.set(E,_*g*C),y.set(f,m*g*C);let S=[C,C,C,C,C,C];x.set(S,p*g*C)}let F=new rn;F.setAttribute("position",new An(w,_)),F.setAttribute("uv",new An(y,m)),F.setAttribute("faceIndex",new An(x,p)),t.push(F),s>Os&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function df(n,t,e){let i=new xi(n,t,e);return i.texture.mapping=_a,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Io(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function y_(n,t,e){let i=new Float32Array(is),s=new H(0,1,0);return new Jn({name:"SphericalGaussianBlur",defines:{n:is,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:mh(),fragmentShader:`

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
		`,blending:Ui,depthTest:!1,depthWrite:!1})}function pf(){return new Jn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:mh(),fragmentShader:`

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
		`,blending:Ui,depthTest:!1,depthWrite:!1})}function mf(){return new Jn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:mh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ui,depthTest:!1,depthWrite:!1})}function mh(){return`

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
	`}function v_(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===Zl||l===Jl,h=l===Ws||l===Xs;if(c||h){let u=t.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new Qo(n)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return c&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new Qo(n)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function M_(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Mr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function S_(n,t,e,i){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let g in f.attributes)t.remove(f.attributes[g]);for(let g in f.morphAttributes){let _=f.morphAttributes[g];for(let m=0,p=_.length;m<p;m++)t.remove(_[m])}f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(t.remove(d),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function l(u){let f=u.attributes;for(let g in f)t.update(f[g],n.ARRAY_BUFFER);let d=u.morphAttributes;for(let g in d){let _=d[g];for(let m=0,p=_.length;m<p;m++)t.update(_[m],n.ARRAY_BUFFER)}}function c(u){let f=[],d=u.index,g=u.attributes.position,_=0;if(d!==null){let w=d.array;_=d.version;for(let y=0,x=w.length;y<x;y+=3){let F=w[y+0],C=w[y+1],I=w[y+2];f.push(F,C,C,I,I,F)}}else if(g!==void 0){let w=g.array;_=g.version;for(let y=0,x=w.length/3-1;y<x;y+=3){let F=y+0,C=y+1,I=y+2;f.push(F,C,C,I,I,F)}}else return;let m=new(td(f)?$o:Yo)(f,1);m.version=_;let p=r.get(u);p&&t.remove(p),r.set(u,m)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function b_(n,t,e){let i;function s(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,d){n.drawElements(i,d,r,f*o),e.update(d,i,1)}function c(f,d,g){g!==0&&(n.drawElementsInstanced(i,d,r,f*o,g),e.update(d,i,g))}function h(f,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];e.update(m,i,1)}function u(f,d,g,_){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)c(f[p]/o,d[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(i,d,0,r,f,0,_,0,g);let p=0;for(let w=0;w<g;w++)p+=d[w]*_[w];e.update(p,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function w_(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function T_(n,t,e){let i=new WeakMap,s=new Oe;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=i.get(a);if(f===void 0||f.count!==u){let E=function(){I.dispose(),i.delete(a),a.removeEventListener("dispose",E)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],w=a.morphAttributes.color||[],y=0;d===!0&&(y=1),g===!0&&(y=2),_===!0&&(y=3);let x=a.attributes.position.count*y,F=1;x>t.maxTextureSize&&(F=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);let C=new Float32Array(x*F*4*u),I=new Xo(C,x,F,u);I.type=di,I.needsUpdate=!0;let D=y*4;for(let S=0;S<u;S++){let U=m[S],J=p[S],q=w[S],K=x*F*4*S;for(let Z=0;Z<U.count;Z++){let V=Z*D;d===!0&&(s.fromBufferAttribute(U,Z),C[K+V+0]=s.x,C[K+V+1]=s.y,C[K+V+2]=s.z,C[K+V+3]=0),g===!0&&(s.fromBufferAttribute(J,Z),C[K+V+4]=s.x,C[K+V+5]=s.y,C[K+V+6]=s.z,C[K+V+7]=0),_===!0&&(s.fromBufferAttribute(q,Z),C[K+V+8]=s.x,C[K+V+9]=s.y,C[K+V+10]=s.z,C[K+V+11]=q.itemSize===4?s.w:1)}}f={count:u,texture:I,size:new Et(x,F)},i.set(a,f),a.addEventListener("dispose",E)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let d=0;for(let _=0;_<c.length;_++)d+=c[_];let g=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function E_(n,t,e,i){let s=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}function js(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=_f[s];if(r===void 0&&(r=new Float32Array(s),_f[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function ze(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Ve(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function ya(n,t){let e=xf[t];e===void 0&&(e=new Int32Array(t),xf[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function A_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function C_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;n.uniform2fv(this.addr,t),Ve(e,t)}}function R_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ze(e,t))return;n.uniform3fv(this.addr,t),Ve(e,t)}}function I_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;n.uniform4fv(this.addr,t),Ve(e,t)}}function P_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(ze(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Ve(e,t)}else{if(ze(e,i))return;Mf.set(i),n.uniformMatrix2fv(this.addr,!1,Mf),Ve(e,i)}}function L_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(ze(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Ve(e,t)}else{if(ze(e,i))return;vf.set(i),n.uniformMatrix3fv(this.addr,!1,vf),Ve(e,i)}}function D_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(ze(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Ve(e,t)}else{if(ze(e,i))return;yf.set(i),n.uniformMatrix4fv(this.addr,!1,yf),Ve(e,i)}}function U_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function N_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;n.uniform2iv(this.addr,t),Ve(e,t)}}function F_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ze(e,t))return;n.uniform3iv(this.addr,t),Ve(e,t)}}function O_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;n.uniform4iv(this.addr,t),Ve(e,t)}}function B_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function k_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;n.uniform2uiv(this.addr,t),Ve(e,t)}}function z_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ze(e,t))return;n.uniform3uiv(this.addr,t),Ve(e,t)}}function V_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;n.uniform4uiv(this.addr,t),Ve(e,t)}}function H_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(gf.compareFunction=jf,r=gf):r=sd,e.setTexture2D(t||r,s)}function G_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||od,s)}function W_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||ad,s)}function X_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||rd,s)}function q_(n){switch(n){case 5126:return A_;case 35664:return C_;case 35665:return R_;case 35666:return I_;case 35674:return P_;case 35675:return L_;case 35676:return D_;case 5124:case 35670:return U_;case 35667:case 35671:return N_;case 35668:case 35672:return F_;case 35669:case 35673:return O_;case 5125:return B_;case 36294:return k_;case 36295:return z_;case 36296:return V_;case 35678:case 36198:case 36298:case 36306:case 35682:return H_;case 35679:case 36299:case 36307:return G_;case 35680:case 36300:case 36308:case 36293:return W_;case 36289:case 36303:case 36311:case 36292:return X_}}function Y_(n,t){n.uniform1fv(this.addr,t)}function $_(n,t){let e=js(t,this.size,2);n.uniform2fv(this.addr,e)}function Z_(n,t){let e=js(t,this.size,3);n.uniform3fv(this.addr,e)}function J_(n,t){let e=js(t,this.size,4);n.uniform4fv(this.addr,e)}function K_(n,t){let e=js(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Q_(n,t){let e=js(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function j_(n,t){let e=js(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function tx(n,t){n.uniform1iv(this.addr,t)}function ex(n,t){n.uniform2iv(this.addr,t)}function nx(n,t){n.uniform3iv(this.addr,t)}function ix(n,t){n.uniform4iv(this.addr,t)}function sx(n,t){n.uniform1uiv(this.addr,t)}function rx(n,t){n.uniform2uiv(this.addr,t)}function ox(n,t){n.uniform3uiv(this.addr,t)}function ax(n,t){n.uniform4uiv(this.addr,t)}function lx(n,t,e){let i=this.cache,s=t.length,r=ya(e,s);ze(i,r)||(n.uniform1iv(this.addr,r),Ve(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||sd,r[o])}function cx(n,t,e){let i=this.cache,s=t.length,r=ya(e,s);ze(i,r)||(n.uniform1iv(this.addr,r),Ve(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||od,r[o])}function hx(n,t,e){let i=this.cache,s=t.length,r=ya(e,s);ze(i,r)||(n.uniform1iv(this.addr,r),Ve(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||ad,r[o])}function ux(n,t,e){let i=this.cache,s=t.length,r=ya(e,s);ze(i,r)||(n.uniform1iv(this.addr,r),Ve(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||rd,r[o])}function fx(n){switch(n){case 5126:return Y_;case 35664:return $_;case 35665:return Z_;case 35666:return J_;case 35674:return K_;case 35675:return Q_;case 35676:return j_;case 5124:case 35670:return tx;case 35667:case 35671:return ex;case 35668:case 35672:return nx;case 35669:case 35673:return ix;case 5125:return sx;case 36294:return rx;case 36295:return ox;case 36296:return ax;case 35678:case 36198:case 36298:case 36306:case 35682:return lx;case 35679:case 36299:case 36307:return cx;case 35680:case 36300:case 36308:case 36293:return hx;case 36289:case 36303:case 36311:case 36292:return ux}}function Sf(n,t){n.seq.push(t),n.map[t.id]=t}function dx(n,t,e){let i=n.name,s=i.length;for(Nl.lastIndex=0;;){let r=Nl.exec(i),o=Nl.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Sf(e,c===void 0?new Dc(a,n,t):new Uc(a,n,t));break}else{let u=e.map[a];u===void 0&&(u=new Nc(a),Sf(e,u)),e=u}}}function bf(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}function gx(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}function _x(n){we._getMatrix(wf,we.workingColorSpace,n);let t=`mat3( ${wf.elements.map(e=>e.toFixed(4))} )`;switch(we.getTransfer(n)){case xa:return[t,"LinearTransferOETF"];case Ce:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Tf(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+gx(n.getShaderSource(t),o)}else return s}function xx(n,t){let e=_x(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function yx(n,t){let e;switch(t){case Wp:e="Linear";break;case Xp:e="Reinhard";break;case qp:e="Cineon";break;case Yp:e="ACESFilmic";break;case Zp:e="AgX";break;case Jp:e="Neutral";break;case $p:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function vx(){we.getLuminanceCoefficients(Po);let n=Po.x.toFixed(4),t=Po.y.toFixed(4),e=Po.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Mx(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Sr).join(`
`)}function Sx(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function bx(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function Sr(n){return n!==""}function Ef(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Af(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}function Fc(n){return n.replace(wx,Ex)}function Ex(n,t){let e=de[t];if(e===void 0){let i=Tx.get(t);if(i!==void 0)e=de[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Fc(e)}function Cf(n){return n.replace(Ax,Cx)}function Cx(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Rf(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function Rx(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===zf?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===bp?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===ui&&(t="SHADOWMAP_TYPE_VSM"),t}function Ix(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Ws:case Xs:t="ENVMAP_TYPE_CUBE";break;case _a:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Px(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Xs&&(t="ENVMAP_MODE_REFRACTION"),t}function Lx(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case lh:t="ENVMAP_BLENDING_MULTIPLY";break;case Hp:t="ENVMAP_BLENDING_MIX";break;case Gp:t="ENVMAP_BLENDING_ADD";break}return t}function Dx(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function Ux(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=Rx(e),c=Ix(e),h=Px(e),u=Lx(e),f=Dx(e),d=Mx(e),g=Sx(r),_=s.createProgram(),m,p,w=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Sr).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Sr).join(`
`),p.length>0&&(p+=`
`)):(m=[Rf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Sr).join(`
`),p=[Rf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ni?"#define TONE_MAPPING":"",e.toneMapping!==Ni?de.tonemapping_pars_fragment:"",e.toneMapping!==Ni?yx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",de.colorspace_pars_fragment,xx("linearToOutputTexel",e.outputColorSpace),vx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Sr).join(`
`)),o=Fc(o),o=Ef(o,e),o=Af(o,e),a=Fc(a),a=Ef(a,e),a=Af(a,e),o=Cf(o),a=Cf(a),e.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Hu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Hu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=w+m+o,x=w+p+a,F=bf(s,s.VERTEX_SHADER,y),C=bf(s,s.FRAGMENT_SHADER,x);s.attachShader(_,F),s.attachShader(_,C),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function I(U){if(n.debug.checkShaderErrors){let J=s.getProgramInfoLog(_).trim(),q=s.getShaderInfoLog(F).trim(),K=s.getShaderInfoLog(C).trim(),Z=!0,V=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(Z=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,_,F,C);else{let P=Tf(s,F,"vertex"),N=Tf(s,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+U.name+`
Material Type: `+U.type+`

Program Info Log: `+J+`
`+P+`
`+N)}else J!==""?console.warn("THREE.WebGLProgram: Program Info Log:",J):(q===""||K==="")&&(V=!1);V&&(U.diagnostics={runnable:Z,programLog:J,vertexShader:{log:q,prefix:m},fragmentShader:{log:K,prefix:p}})}s.deleteShader(F),s.deleteShader(C),D=new Hs(s,_),E=bx(s,_)}let D;this.getUniforms=function(){return D===void 0&&I(this),D};let E;this.getAttributes=function(){return E===void 0&&I(this),E};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(_,px)),S},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=mx++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=F,this.fragmentShader=C,this}function Fx(n,t,e,i,s,r,o){let a=new qo,l=new Oc,c=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(E){return c.add(E),E===0?"uv":`uv${E}`}function m(E,S,U,J,q){let K=J.fog,Z=q.geometry,V=E.isMeshStandardMaterial?J.environment:null,P=(E.isMeshStandardMaterial?e:t).get(E.envMap||V),N=P&&P.mapping===_a?P.image.height:null,et=g[E.type];E.precision!==null&&(d=s.getMaxPrecision(E.precision),d!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",d,"instead."));let ot=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,ut=ot!==void 0?ot.length:0,bt=0;Z.morphAttributes.position!==void 0&&(bt=1),Z.morphAttributes.normal!==void 0&&(bt=2),Z.morphAttributes.color!==void 0&&(bt=3);let qt,tt,dt,Nt;if(et){let Te=qn[et];qt=Te.vertexShader,tt=Te.fragmentShader}else qt=E.vertexShader,tt=E.fragmentShader,l.update(E),dt=l.getVertexShaderID(E),Nt=l.getFragmentShaderID(E);let gt=n.getRenderTarget(),kt=n.state.buffers.depth.getReversed(),ne=q.isInstancedMesh===!0,ee=q.isBatchedMesh===!0,ue=!!E.map,ft=!!E.matcap,St=!!P,R=!!E.aoMap,Qt=!!E.lightMap,mt=!!E.bumpMap,zt=!!E.normalMap,at=!!E.displacementMap,Ft=!!E.emissiveMap,ct=!!E.metalnessMap,A=!!E.roughnessMap,v=E.anisotropy>0,Y=E.clearcoat>0,st=E.dispersion>0,lt=E.iridescence>0,rt=E.sheen>0,Vt=E.transmission>0,Pt=v&&!!E.anisotropyMap,Ot=Y&&!!E.clearcoatMap,he=Y&&!!E.clearcoatNormalMap,yt=Y&&!!E.clearcoatRoughnessMap,nt=lt&&!!E.iridescenceMap,wt=lt&&!!E.iridescenceThicknessMap,se=rt&&!!E.sheenColorMap,Gt=rt&&!!E.sheenRoughnessMap,me=!!E.specularMap,oe=!!E.specularColorMap,Se=!!E.specularIntensityMap,z=Vt&&!!E.transmissionMap,Tt=Vt&&!!E.thicknessMap,it=!!E.gradientMap,ht=!!E.alphaMap,At=E.alphaTest>0,Dt=!!E.alphaHash,re=!!E.extensions,Pe=Ni;E.toneMapped&&(gt===null||gt.isXRRenderTarget===!0)&&(Pe=n.toneMapping);let He={shaderID:et,shaderType:E.type,shaderName:E.name,vertexShader:qt,fragmentShader:tt,defines:E.defines,customVertexShaderID:dt,customFragmentShaderID:Nt,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:d,batching:ee,batchingColor:ee&&q._colorsTexture!==null,instancing:ne,instancingColor:ne&&q.instanceColor!==null,instancingMorph:ne&&q.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:gt===null?n.outputColorSpace:gt.isXRRenderTarget===!0?gt.texture.colorSpace:Ks,alphaToCoverage:!!E.alphaToCoverage,map:ue,matcap:ft,envMap:St,envMapMode:St&&P.mapping,envMapCubeUVHeight:N,aoMap:R,lightMap:Qt,bumpMap:mt,normalMap:zt,displacementMap:f&&at,emissiveMap:Ft,normalMapObjectSpace:zt&&E.normalMapType===tm,normalMapTangentSpace:zt&&E.normalMapType===Qf,metalnessMap:ct,roughnessMap:A,anisotropy:v,anisotropyMap:Pt,clearcoat:Y,clearcoatMap:Ot,clearcoatNormalMap:he,clearcoatRoughnessMap:yt,dispersion:st,iridescence:lt,iridescenceMap:nt,iridescenceThicknessMap:wt,sheen:rt,sheenColorMap:se,sheenRoughnessMap:Gt,specularMap:me,specularColorMap:oe,specularIntensityMap:Se,transmission:Vt,transmissionMap:z,thicknessMap:Tt,gradientMap:it,opaque:E.transparent===!1&&E.blending===ks&&E.alphaToCoverage===!1,alphaMap:ht,alphaTest:At,alphaHash:Dt,combine:E.combine,mapUv:ue&&_(E.map.channel),aoMapUv:R&&_(E.aoMap.channel),lightMapUv:Qt&&_(E.lightMap.channel),bumpMapUv:mt&&_(E.bumpMap.channel),normalMapUv:zt&&_(E.normalMap.channel),displacementMapUv:at&&_(E.displacementMap.channel),emissiveMapUv:Ft&&_(E.emissiveMap.channel),metalnessMapUv:ct&&_(E.metalnessMap.channel),roughnessMapUv:A&&_(E.roughnessMap.channel),anisotropyMapUv:Pt&&_(E.anisotropyMap.channel),clearcoatMapUv:Ot&&_(E.clearcoatMap.channel),clearcoatNormalMapUv:he&&_(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:yt&&_(E.clearcoatRoughnessMap.channel),iridescenceMapUv:nt&&_(E.iridescenceMap.channel),iridescenceThicknessMapUv:wt&&_(E.iridescenceThicknessMap.channel),sheenColorMapUv:se&&_(E.sheenColorMap.channel),sheenRoughnessMapUv:Gt&&_(E.sheenRoughnessMap.channel),specularMapUv:me&&_(E.specularMap.channel),specularColorMapUv:oe&&_(E.specularColorMap.channel),specularIntensityMapUv:Se&&_(E.specularIntensityMap.channel),transmissionMapUv:z&&_(E.transmissionMap.channel),thicknessMapUv:Tt&&_(E.thicknessMap.channel),alphaMapUv:ht&&_(E.alphaMap.channel),vertexTangents:!!Z.attributes.tangent&&(zt||v),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,pointsUvs:q.isPoints===!0&&!!Z.attributes.uv&&(ue||ht),fog:!!K,useFog:E.fog===!0,fogExp2:!!K&&K.isFogExp2,flatShading:E.flatShading===!0,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:kt,skinning:q.isSkinnedMesh===!0,morphTargets:Z.morphAttributes.position!==void 0,morphNormals:Z.morphAttributes.normal!==void 0,morphColors:Z.morphAttributes.color!==void 0,morphTargetsCount:ut,morphTextureStride:bt,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:E.dithering,shadowMapEnabled:n.shadowMap.enabled&&U.length>0,shadowMapType:n.shadowMap.type,toneMapping:Pe,decodeVideoTexture:ue&&E.map.isVideoTexture===!0&&we.getTransfer(E.map.colorSpace)===Ce,decodeVideoTextureEmissive:Ft&&E.emissiveMap.isVideoTexture===!0&&we.getTransfer(E.emissiveMap.colorSpace)===Ce,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===Fn,flipSided:E.side===dn,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:re&&E.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(re&&E.extensions.multiDraw===!0||ee)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return He.vertexUv1s=c.has(1),He.vertexUv2s=c.has(2),He.vertexUv3s=c.has(3),c.clear(),He}function p(E){let S=[];if(E.shaderID?S.push(E.shaderID):(S.push(E.customVertexShaderID),S.push(E.customFragmentShaderID)),E.defines!==void 0)for(let U in E.defines)S.push(U),S.push(E.defines[U]);return E.isRawShaderMaterial===!1&&(w(S,E),y(S,E),S.push(n.outputColorSpace)),S.push(E.customProgramCacheKey),S.join()}function w(E,S){E.push(S.precision),E.push(S.outputColorSpace),E.push(S.envMapMode),E.push(S.envMapCubeUVHeight),E.push(S.mapUv),E.push(S.alphaMapUv),E.push(S.lightMapUv),E.push(S.aoMapUv),E.push(S.bumpMapUv),E.push(S.normalMapUv),E.push(S.displacementMapUv),E.push(S.emissiveMapUv),E.push(S.metalnessMapUv),E.push(S.roughnessMapUv),E.push(S.anisotropyMapUv),E.push(S.clearcoatMapUv),E.push(S.clearcoatNormalMapUv),E.push(S.clearcoatRoughnessMapUv),E.push(S.iridescenceMapUv),E.push(S.iridescenceThicknessMapUv),E.push(S.sheenColorMapUv),E.push(S.sheenRoughnessMapUv),E.push(S.specularMapUv),E.push(S.specularColorMapUv),E.push(S.specularIntensityMapUv),E.push(S.transmissionMapUv),E.push(S.thicknessMapUv),E.push(S.combine),E.push(S.fogExp2),E.push(S.sizeAttenuation),E.push(S.morphTargetsCount),E.push(S.morphAttributeCount),E.push(S.numDirLights),E.push(S.numPointLights),E.push(S.numSpotLights),E.push(S.numSpotLightMaps),E.push(S.numHemiLights),E.push(S.numRectAreaLights),E.push(S.numDirLightShadows),E.push(S.numPointLightShadows),E.push(S.numSpotLightShadows),E.push(S.numSpotLightShadowsWithMaps),E.push(S.numLightProbes),E.push(S.shadowMapType),E.push(S.toneMapping),E.push(S.numClippingPlanes),E.push(S.numClipIntersection),E.push(S.depthPacking)}function y(E,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),E.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reverseDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),E.push(a.mask)}function x(E){let S=g[E.type],U;if(S){let J=qn[S];U=Em.clone(J.uniforms)}else U=E.uniforms;return U}function F(E,S){let U;for(let J=0,q=h.length;J<q;J++){let K=h[J];if(K.cacheKey===S){U=K,++U.usedTimes;break}}return U===void 0&&(U=new Ux(n,S,E,r),h.push(U)),U}function C(E){if(--E.usedTimes===0){let S=h.indexOf(E);h[S]=h[h.length-1],h.pop(),E.destroy()}}function I(E){l.remove(E)}function D(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:x,acquireProgram:F,releaseProgram:C,releaseShaderCache:I,programs:h,dispose:D}}function Ox(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function Bx(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function If(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Pf(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(u,f,d,g,_,m){let p=n[t];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:_,group:m},n[t]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=_,p.group=m),t++,p}function a(u,f,d,g,_,m){let p=o(u,f,d,g,_,m);d.transmission>0?i.push(p):d.transparent===!0?s.push(p):e.push(p)}function l(u,f,d,g,_,m){let p=o(u,f,d,g,_,m);d.transmission>0?i.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function c(u,f){e.length>1&&e.sort(u||Bx),i.length>1&&i.sort(f||If),s.length>1&&s.sort(f||If)}function h(){for(let u=t,f=n.length;u<f;u++){let d=n[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function kx(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new Pf,n.set(i,[o])):s>=r.length?(o=new Pf,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function zx(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new H,color:new ge};break;case"SpotLight":e={position:new H,direction:new H,color:new ge,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new H,color:new ge,distance:0,decay:0};break;case"HemisphereLight":e={direction:new H,skyColor:new ge,groundColor:new ge};break;case"RectAreaLight":e={color:new ge,position:new H,halfWidth:new H,halfHeight:new H};break}return n[t.id]=e,e}}}function Vx(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}function Gx(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Wx(n){let t=new zx,e=Vx(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new H);let s=new H,r=new Be,o=new Be;function a(c){let h=0,u=0,f=0;for(let E=0;E<9;E++)i.probe[E].set(0,0,0);let d=0,g=0,_=0,m=0,p=0,w=0,y=0,x=0,F=0,C=0,I=0;c.sort(Gx);for(let E=0,S=c.length;E<S;E++){let U=c[E],J=U.color,q=U.intensity,K=U.distance,Z=U.shadow&&U.shadow.map?U.shadow.map.texture:null;if(U.isAmbientLight)h+=J.r*q,u+=J.g*q,f+=J.b*q;else if(U.isLightProbe){for(let V=0;V<9;V++)i.probe[V].addScaledVector(U.sh.coefficients[V],q);I++}else if(U.isDirectionalLight){let V=t.get(U);if(V.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let P=U.shadow,N=e.get(U);N.shadowIntensity=P.intensity,N.shadowBias=P.bias,N.shadowNormalBias=P.normalBias,N.shadowRadius=P.radius,N.shadowMapSize=P.mapSize,i.directionalShadow[d]=N,i.directionalShadowMap[d]=Z,i.directionalShadowMatrix[d]=U.shadow.matrix,w++}i.directional[d]=V,d++}else if(U.isSpotLight){let V=t.get(U);V.position.setFromMatrixPosition(U.matrixWorld),V.color.copy(J).multiplyScalar(q),V.distance=K,V.coneCos=Math.cos(U.angle),V.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),V.decay=U.decay,i.spot[_]=V;let P=U.shadow;if(U.map&&(i.spotLightMap[F]=U.map,F++,P.updateMatrices(U),U.castShadow&&C++),i.spotLightMatrix[_]=P.matrix,U.castShadow){let N=e.get(U);N.shadowIntensity=P.intensity,N.shadowBias=P.bias,N.shadowNormalBias=P.normalBias,N.shadowRadius=P.radius,N.shadowMapSize=P.mapSize,i.spotShadow[_]=N,i.spotShadowMap[_]=Z,x++}_++}else if(U.isRectAreaLight){let V=t.get(U);V.color.copy(J).multiplyScalar(q),V.halfWidth.set(U.width*.5,0,0),V.halfHeight.set(0,U.height*.5,0),i.rectArea[m]=V,m++}else if(U.isPointLight){let V=t.get(U);if(V.color.copy(U.color).multiplyScalar(U.intensity),V.distance=U.distance,V.decay=U.decay,U.castShadow){let P=U.shadow,N=e.get(U);N.shadowIntensity=P.intensity,N.shadowBias=P.bias,N.shadowNormalBias=P.normalBias,N.shadowRadius=P.radius,N.shadowMapSize=P.mapSize,N.shadowCameraNear=P.camera.near,N.shadowCameraFar=P.camera.far,i.pointShadow[g]=N,i.pointShadowMap[g]=Z,i.pointShadowMatrix[g]=U.shadow.matrix,y++}i.point[g]=V,g++}else if(U.isHemisphereLight){let V=t.get(U);V.skyColor.copy(U.color).multiplyScalar(q),V.groundColor.copy(U.groundColor).multiplyScalar(q),i.hemi[p]=V,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Lt.LTC_FLOAT_1,i.rectAreaLTC2=Lt.LTC_FLOAT_2):(i.rectAreaLTC1=Lt.LTC_HALF_1,i.rectAreaLTC2=Lt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;let D=i.hash;(D.directionalLength!==d||D.pointLength!==g||D.spotLength!==_||D.rectAreaLength!==m||D.hemiLength!==p||D.numDirectionalShadows!==w||D.numPointShadows!==y||D.numSpotShadows!==x||D.numSpotMaps!==F||D.numLightProbes!==I)&&(i.directional.length=d,i.spot.length=_,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.pointShadow.length=y,i.pointShadowMap.length=y,i.spotShadow.length=x,i.spotShadowMap.length=x,i.directionalShadowMatrix.length=w,i.pointShadowMatrix.length=y,i.spotLightMatrix.length=x+F-C,i.spotLightMap.length=F,i.numSpotLightShadowsWithMaps=C,i.numLightProbes=I,D.directionalLength=d,D.pointLength=g,D.spotLength=_,D.rectAreaLength=m,D.hemiLength=p,D.numDirectionalShadows=w,D.numPointShadows=y,D.numSpotShadows=x,D.numSpotMaps=F,D.numLightProbes=I,i.version=Hx++)}function l(c,h){let u=0,f=0,d=0,g=0,_=0,m=h.matrixWorldInverse;for(let p=0,w=c.length;p<w;p++){let y=c[p];if(y.isDirectionalLight){let x=i.directional[u];x.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),u++}else if(y.isSpotLight){let x=i.spot[d];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),d++}else if(y.isRectAreaLight){let x=i.rectArea[g];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(m),o.identity(),r.copy(y.matrixWorld),r.premultiply(m),o.extractRotation(r),x.halfWidth.set(y.width*.5,0,0),x.halfHeight.set(0,y.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),g++}else if(y.isPointLight){let x=i.point[f];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(m),f++}else if(y.isHemisphereLight){let x=i.hemi[_];x.direction.setFromMatrixPosition(y.matrixWorld),x.direction.transformDirection(m),_++}}}return{setup:a,setupView:l,state:i}}function Lf(n){let t=new Wx(n),e=[],i=[];function s(h){c.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function o(h){i.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function Xx(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Lf(n),t.set(s,[a])):r>=o.length?(a=new Lf(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}function $x(n,t,e){let i=new Rr,s=new Et,r=new Et,o=new Oe,a=new kc({depthPacking:jp}),l=new zc,c={},h=e.maxTextureSize,u={[Fi]:dn,[dn]:Fi,[Fn]:Fn},f=new Jn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Et},radius:{value:4}},vertexShader:qx,fragmentShader:Yx}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new rn;g.setAttribute("position",new An(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new $e(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=zf;let p=this.type;this.render=function(C,I,D){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||C.length===0)return;let E=n.getRenderTarget(),S=n.getActiveCubeFace(),U=n.getActiveMipmapLevel(),J=n.state;J.setBlending(Ui),J.buffers.color.setClear(1,1,1,1),J.buffers.depth.setTest(!0),J.setScissorTest(!1);let q=p!==ui&&this.type===ui,K=p===ui&&this.type!==ui;for(let Z=0,V=C.length;Z<V;Z++){let P=C[Z],N=P.shadow;if(N===void 0){console.warn("THREE.WebGLShadowMap:",P,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;s.copy(N.mapSize);let et=N.getFrameExtents();if(s.multiply(et),r.copy(N.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/et.x),s.x=r.x*et.x,N.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/et.y),s.y=r.y*et.y,N.mapSize.y=r.y)),N.map===null||q===!0||K===!0){let ut=this.type!==ui?{minFilter:Bn,magFilter:Bn}:{};N.map!==null&&N.map.dispose(),N.map=new xi(s.x,s.y,ut),N.map.texture.name=P.name+".shadowMap",N.camera.updateProjectionMatrix()}n.setRenderTarget(N.map),n.clear();let ot=N.getViewportCount();for(let ut=0;ut<ot;ut++){let bt=N.getViewport(ut);o.set(r.x*bt.x,r.y*bt.y,r.x*bt.z,r.y*bt.w),J.viewport(o),N.updateMatrices(P,ut),i=N.getFrustum(),x(I,D,N.camera,P,this.type)}N.isPointLightShadow!==!0&&this.type===ui&&w(N,D),N.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(E,S,U)};function w(C,I){let D=t.update(_);f.defines.VSM_SAMPLES!==C.blurSamples&&(f.defines.VSM_SAMPLES=C.blurSamples,d.defines.VSM_SAMPLES=C.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new xi(s.x,s.y)),f.uniforms.shadow_pass.value=C.map.texture,f.uniforms.resolution.value=C.mapSize,f.uniforms.radius.value=C.radius,n.setRenderTarget(C.mapPass),n.clear(),n.renderBufferDirect(I,null,D,f,_,null),d.uniforms.shadow_pass.value=C.mapPass.texture,d.uniforms.resolution.value=C.mapSize,d.uniforms.radius.value=C.radius,n.setRenderTarget(C.map),n.clear(),n.renderBufferDirect(I,null,D,d,_,null)}function y(C,I,D,E){let S=null,U=D.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(U!==void 0)S=U;else if(S=D.isPointLight===!0?l:a,n.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0){let J=S.uuid,q=I.uuid,K=c[J];K===void 0&&(K={},c[J]=K);let Z=K[q];Z===void 0&&(Z=S.clone(),K[q]=Z,I.addEventListener("dispose",F)),S=Z}if(S.visible=I.visible,S.wireframe=I.wireframe,E===ui?S.side=I.shadowSide!==null?I.shadowSide:I.side:S.side=I.shadowSide!==null?I.shadowSide:u[I.side],S.alphaMap=I.alphaMap,S.alphaTest=I.alphaTest,S.map=I.map,S.clipShadows=I.clipShadows,S.clippingPlanes=I.clippingPlanes,S.clipIntersection=I.clipIntersection,S.displacementMap=I.displacementMap,S.displacementScale=I.displacementScale,S.displacementBias=I.displacementBias,S.wireframeLinewidth=I.wireframeLinewidth,S.linewidth=I.linewidth,D.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let J=n.properties.get(S);J.light=D}return S}function x(C,I,D,E,S){if(C.visible===!1)return;if(C.layers.test(I.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&S===ui)&&(!C.frustumCulled||i.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,C.matrixWorld);let q=t.update(C),K=C.material;if(Array.isArray(K)){let Z=q.groups;for(let V=0,P=Z.length;V<P;V++){let N=Z[V],et=K[N.materialIndex];if(et&&et.visible){let ot=y(C,et,E,S);C.onBeforeShadow(n,C,I,D,q,ot,N),n.renderBufferDirect(D,null,q,ot,C,N),C.onAfterShadow(n,C,I,D,q,ot,N)}}}else if(K.visible){let Z=y(C,K,E,S);C.onBeforeShadow(n,C,I,D,q,Z,null),n.renderBufferDirect(D,null,q,Z,C,null),C.onAfterShadow(n,C,I,D,q,Z,null)}}let J=C.children;for(let q=0,K=J.length;q<K;q++)x(J[q],I,D,E,S)}function F(C){C.target.removeEventListener("dispose",F);for(let D in c){let E=c[D],S=C.target.uuid;S in E&&(E[S].dispose(),delete E[S])}}}function Jx(n,t){function e(){let z=!1,Tt=new Oe,it=null,ht=new Oe(0,0,0,0);return{setMask:function(At){it!==At&&!z&&(n.colorMask(At,At,At,At),it=At)},setLocked:function(At){z=At},setClear:function(At,Dt,re,Pe,He){He===!0&&(At*=Pe,Dt*=Pe,re*=Pe),Tt.set(At,Dt,re,Pe),ht.equals(Tt)===!1&&(n.clearColor(At,Dt,re,Pe),ht.copy(Tt))},reset:function(){z=!1,it=null,ht.set(-1,0,0,0)}}}function i(){let z=!1,Tt=!1,it=null,ht=null,At=null;return{setReversed:function(Dt){if(Tt!==Dt){let re=t.get("EXT_clip_control");Tt?re.clipControlEXT(re.LOWER_LEFT_EXT,re.ZERO_TO_ONE_EXT):re.clipControlEXT(re.LOWER_LEFT_EXT,re.NEGATIVE_ONE_TO_ONE_EXT);let Pe=At;At=null,this.setClear(Pe)}Tt=Dt},getReversed:function(){return Tt},setTest:function(Dt){Dt?gt(n.DEPTH_TEST):kt(n.DEPTH_TEST)},setMask:function(Dt){it!==Dt&&!z&&(n.depthMask(Dt),it=Dt)},setFunc:function(Dt){if(Tt&&(Dt=Zx[Dt]),ht!==Dt){switch(Dt){case Hl:n.depthFunc(n.NEVER);break;case Gl:n.depthFunc(n.ALWAYS);break;case Wl:n.depthFunc(n.LESS);break;case Gs:n.depthFunc(n.LEQUAL);break;case Xl:n.depthFunc(n.EQUAL);break;case ql:n.depthFunc(n.GEQUAL);break;case Yl:n.depthFunc(n.GREATER);break;case $l:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ht=Dt}},setLocked:function(Dt){z=Dt},setClear:function(Dt){At!==Dt&&(Tt&&(Dt=1-Dt),n.clearDepth(Dt),At=Dt)},reset:function(){z=!1,it=null,ht=null,At=null,Tt=!1}}}function s(){let z=!1,Tt=null,it=null,ht=null,At=null,Dt=null,re=null,Pe=null,He=null;return{setTest:function(Te){z||(Te?gt(n.STENCIL_TEST):kt(n.STENCIL_TEST))},setMask:function(Te){Tt!==Te&&!z&&(n.stencilMask(Te),Tt=Te)},setFunc:function(Te,Qe,pn){(it!==Te||ht!==Qe||At!==pn)&&(n.stencilFunc(Te,Qe,pn),it=Te,ht=Qe,At=pn)},setOp:function(Te,Qe,pn){(Dt!==Te||re!==Qe||Pe!==pn)&&(n.stencilOp(Te,Qe,pn),Dt=Te,re=Qe,Pe=pn)},setLocked:function(Te){z=Te},setClear:function(Te){He!==Te&&(n.clearStencil(Te),He=Te)},reset:function(){z=!1,Tt=null,it=null,ht=null,At=null,Dt=null,re=null,Pe=null,He=null}}}let r=new e,o=new i,a=new s,l=new WeakMap,c=new WeakMap,h={},u={},f=new WeakMap,d=[],g=null,_=!1,m=null,p=null,w=null,y=null,x=null,F=null,C=null,I=new ge(0,0,0),D=0,E=!1,S=null,U=null,J=null,q=null,K=null,Z=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,P=0,N=n.getParameter(n.VERSION);N.indexOf("WebGL")!==-1?(P=parseFloat(/^WebGL (\d)/.exec(N)[1]),V=P>=1):N.indexOf("OpenGL ES")!==-1&&(P=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),V=P>=2);let et=null,ot={},ut=n.getParameter(n.SCISSOR_BOX),bt=n.getParameter(n.VIEWPORT),qt=new Oe().fromArray(ut),tt=new Oe().fromArray(bt);function dt(z,Tt,it,ht){let At=new Uint8Array(4),Dt=n.createTexture();n.bindTexture(z,Dt),n.texParameteri(z,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(z,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let re=0;re<it;re++)z===n.TEXTURE_3D||z===n.TEXTURE_2D_ARRAY?n.texImage3D(Tt,0,n.RGBA,1,1,ht,0,n.RGBA,n.UNSIGNED_BYTE,At):n.texImage2D(Tt+re,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,At);return Dt}let Nt={};Nt[n.TEXTURE_2D]=dt(n.TEXTURE_2D,n.TEXTURE_2D,1),Nt[n.TEXTURE_CUBE_MAP]=dt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Nt[n.TEXTURE_2D_ARRAY]=dt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Nt[n.TEXTURE_3D]=dt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),gt(n.DEPTH_TEST),o.setFunc(Gs),mt(!1),zt(Du),gt(n.CULL_FACE),R(Ui);function gt(z){h[z]!==!0&&(n.enable(z),h[z]=!0)}function kt(z){h[z]!==!1&&(n.disable(z),h[z]=!1)}function ne(z,Tt){return u[z]!==Tt?(n.bindFramebuffer(z,Tt),u[z]=Tt,z===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=Tt),z===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=Tt),!0):!1}function ee(z,Tt){let it=d,ht=!1;if(z){it=f.get(Tt),it===void 0&&(it=[],f.set(Tt,it));let At=z.textures;if(it.length!==At.length||it[0]!==n.COLOR_ATTACHMENT0){for(let Dt=0,re=At.length;Dt<re;Dt++)it[Dt]=n.COLOR_ATTACHMENT0+Dt;it.length=At.length,ht=!0}}else it[0]!==n.BACK&&(it[0]=n.BACK,ht=!0);ht&&n.drawBuffers(it)}function ue(z){return g!==z?(n.useProgram(z),g=z,!0):!1}let ft={[es]:n.FUNC_ADD,[Tp]:n.FUNC_SUBTRACT,[Ep]:n.FUNC_REVERSE_SUBTRACT};ft[Ap]=n.MIN,ft[Cp]=n.MAX;let St={[Rp]:n.ZERO,[Ip]:n.ONE,[Pp]:n.SRC_COLOR,[zl]:n.SRC_ALPHA,[Op]:n.SRC_ALPHA_SATURATE,[Np]:n.DST_COLOR,[Dp]:n.DST_ALPHA,[Lp]:n.ONE_MINUS_SRC_COLOR,[Vl]:n.ONE_MINUS_SRC_ALPHA,[Fp]:n.ONE_MINUS_DST_COLOR,[Up]:n.ONE_MINUS_DST_ALPHA,[Bp]:n.CONSTANT_COLOR,[kp]:n.ONE_MINUS_CONSTANT_COLOR,[zp]:n.CONSTANT_ALPHA,[Vp]:n.ONE_MINUS_CONSTANT_ALPHA};function R(z,Tt,it,ht,At,Dt,re,Pe,He,Te){if(z===Ui){_===!0&&(kt(n.BLEND),_=!1);return}if(_===!1&&(gt(n.BLEND),_=!0),z!==wp){if(z!==m||Te!==E){if((p!==es||x!==es)&&(n.blendEquation(n.FUNC_ADD),p=es,x=es),Te)switch(z){case ks:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Uu:n.blendFunc(n.ONE,n.ONE);break;case Nu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Fu:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case ks:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Uu:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Nu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Fu:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}w=null,y=null,F=null,C=null,I.set(0,0,0),D=0,m=z,E=Te}return}At=At||Tt,Dt=Dt||it,re=re||ht,(Tt!==p||At!==x)&&(n.blendEquationSeparate(ft[Tt],ft[At]),p=Tt,x=At),(it!==w||ht!==y||Dt!==F||re!==C)&&(n.blendFuncSeparate(St[it],St[ht],St[Dt],St[re]),w=it,y=ht,F=Dt,C=re),(Pe.equals(I)===!1||He!==D)&&(n.blendColor(Pe.r,Pe.g,Pe.b,He),I.copy(Pe),D=He),m=z,E=!1}function Qt(z,Tt){z.side===Fn?kt(n.CULL_FACE):gt(n.CULL_FACE);let it=z.side===dn;Tt&&(it=!it),mt(it),z.blending===ks&&z.transparent===!1?R(Ui):R(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),o.setFunc(z.depthFunc),o.setTest(z.depthTest),o.setMask(z.depthWrite),r.setMask(z.colorWrite);let ht=z.stencilWrite;a.setTest(ht),ht&&(a.setMask(z.stencilWriteMask),a.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),a.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),Ft(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?gt(n.SAMPLE_ALPHA_TO_COVERAGE):kt(n.SAMPLE_ALPHA_TO_COVERAGE)}function mt(z){S!==z&&(z?n.frontFace(n.CW):n.frontFace(n.CCW),S=z)}function zt(z){z!==Mp?(gt(n.CULL_FACE),z!==U&&(z===Du?n.cullFace(n.BACK):z===Sp?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):kt(n.CULL_FACE),U=z}function at(z){z!==J&&(V&&n.lineWidth(z),J=z)}function Ft(z,Tt,it){z?(gt(n.POLYGON_OFFSET_FILL),(q!==Tt||K!==it)&&(n.polygonOffset(Tt,it),q=Tt,K=it)):kt(n.POLYGON_OFFSET_FILL)}function ct(z){z?gt(n.SCISSOR_TEST):kt(n.SCISSOR_TEST)}function A(z){z===void 0&&(z=n.TEXTURE0+Z-1),et!==z&&(n.activeTexture(z),et=z)}function v(z,Tt,it){it===void 0&&(et===null?it=n.TEXTURE0+Z-1:it=et);let ht=ot[it];ht===void 0&&(ht={type:void 0,texture:void 0},ot[it]=ht),(ht.type!==z||ht.texture!==Tt)&&(et!==it&&(n.activeTexture(it),et=it),n.bindTexture(z,Tt||Nt[z]),ht.type=z,ht.texture=Tt)}function Y(){let z=ot[et];z!==void 0&&z.type!==void 0&&(n.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function st(){try{n.compressedTexImage2D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function lt(){try{n.compressedTexImage3D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function rt(){try{n.texSubImage2D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Vt(){try{n.texSubImage3D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Pt(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ot(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function he(){try{n.texStorage2D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function yt(){try{n.texStorage3D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function nt(){try{n.texImage2D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function wt(){try{n.texImage3D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function se(z){qt.equals(z)===!1&&(n.scissor(z.x,z.y,z.z,z.w),qt.copy(z))}function Gt(z){tt.equals(z)===!1&&(n.viewport(z.x,z.y,z.z,z.w),tt.copy(z))}function me(z,Tt){let it=c.get(Tt);it===void 0&&(it=new WeakMap,c.set(Tt,it));let ht=it.get(z);ht===void 0&&(ht=n.getUniformBlockIndex(Tt,z.name),it.set(z,ht))}function oe(z,Tt){let ht=c.get(Tt).get(z);l.get(Tt)!==ht&&(n.uniformBlockBinding(Tt,ht,z.__bindingPointIndex),l.set(Tt,ht))}function Se(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},et=null,ot={},u={},f=new WeakMap,d=[],g=null,_=!1,m=null,p=null,w=null,y=null,x=null,F=null,C=null,I=new ge(0,0,0),D=0,E=!1,S=null,U=null,J=null,q=null,K=null,qt.set(0,0,n.canvas.width,n.canvas.height),tt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:gt,disable:kt,bindFramebuffer:ne,drawBuffers:ee,useProgram:ue,setBlending:R,setMaterial:Qt,setFlipSided:mt,setCullFace:zt,setLineWidth:at,setPolygonOffset:Ft,setScissorTest:ct,activeTexture:A,bindTexture:v,unbindTexture:Y,compressedTexImage2D:st,compressedTexImage3D:lt,texImage2D:nt,texImage3D:wt,updateUBOMapping:me,uniformBlockBinding:oe,texStorage2D:he,texStorage3D:yt,texSubImage2D:rt,texSubImage3D:Vt,compressedTexSubImage2D:Pt,compressedTexSubImage3D:Ot,scissor:se,viewport:Gt,reset:Se}}function Df(n,t,e,i){let s=Kx(i);switch(e){case Xf:return n*t;case Yf:return n*t;case $f:return n*t*2;case Zf:return n*t/s.components*s.byteLength;case fh:return n*t/s.components*s.byteLength;case Jf:return n*t*2/s.components*s.byteLength;case dh:return n*t*2/s.components*s.byteLength;case qf:return n*t*3/s.components*s.byteLength;case On:return n*t*4/s.components*s.byteLength;case ph:return n*t*4/s.components*s.byteLength;case Fo:case Oo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Bo:case ko:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case tc:case nc:return Math.max(n,16)*Math.max(t,8)/4;case jl:case ec:return Math.max(n,8)*Math.max(t,8)/2;case ic:case sc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case rc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case oc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case ac:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case lc:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case cc:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case hc:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case uc:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case fc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case dc:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case pc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case mc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case gc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case _c:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case xc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case yc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case zo:case vc:case Mc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Kf:case Sc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case bc:case wc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Kx(n){switch(n){case _i:case Hf:return{byteLength:1,components:1};case Ar:case Gf:case Br:return{byteLength:2,components:1};case hh:case uh:return{byteLength:2,components:4};case os:case ch:case di:return{byteLength:4,components:1};case Wf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function Qx(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Et,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,v){return d?new OffscreenCanvas(A,v):Go("canvas")}function _(A,v,Y){let st=1,lt=ct(A);if((lt.width>Y||lt.height>Y)&&(st=Y/Math.max(lt.width,lt.height)),st<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let rt=Math.floor(st*lt.width),Vt=Math.floor(st*lt.height);u===void 0&&(u=g(rt,Vt));let Pt=v?g(rt,Vt):u;return Pt.width=rt,Pt.height=Vt,Pt.getContext("2d").drawImage(A,0,0,rt,Vt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+lt.width+"x"+lt.height+") to ("+rt+"x"+Vt+")."),Pt}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+lt.width+"x"+lt.height+")."),A;return A}function m(A){return A.generateMipmaps}function p(A){n.generateMipmap(A)}function w(A){return A.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?n.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(A,v,Y,st,lt=!1){if(A!==null){if(n[A]!==void 0)return n[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let rt=v;if(v===n.RED&&(Y===n.FLOAT&&(rt=n.R32F),Y===n.HALF_FLOAT&&(rt=n.R16F),Y===n.UNSIGNED_BYTE&&(rt=n.R8)),v===n.RED_INTEGER&&(Y===n.UNSIGNED_BYTE&&(rt=n.R8UI),Y===n.UNSIGNED_SHORT&&(rt=n.R16UI),Y===n.UNSIGNED_INT&&(rt=n.R32UI),Y===n.BYTE&&(rt=n.R8I),Y===n.SHORT&&(rt=n.R16I),Y===n.INT&&(rt=n.R32I)),v===n.RG&&(Y===n.FLOAT&&(rt=n.RG32F),Y===n.HALF_FLOAT&&(rt=n.RG16F),Y===n.UNSIGNED_BYTE&&(rt=n.RG8)),v===n.RG_INTEGER&&(Y===n.UNSIGNED_BYTE&&(rt=n.RG8UI),Y===n.UNSIGNED_SHORT&&(rt=n.RG16UI),Y===n.UNSIGNED_INT&&(rt=n.RG32UI),Y===n.BYTE&&(rt=n.RG8I),Y===n.SHORT&&(rt=n.RG16I),Y===n.INT&&(rt=n.RG32I)),v===n.RGB_INTEGER&&(Y===n.UNSIGNED_BYTE&&(rt=n.RGB8UI),Y===n.UNSIGNED_SHORT&&(rt=n.RGB16UI),Y===n.UNSIGNED_INT&&(rt=n.RGB32UI),Y===n.BYTE&&(rt=n.RGB8I),Y===n.SHORT&&(rt=n.RGB16I),Y===n.INT&&(rt=n.RGB32I)),v===n.RGBA_INTEGER&&(Y===n.UNSIGNED_BYTE&&(rt=n.RGBA8UI),Y===n.UNSIGNED_SHORT&&(rt=n.RGBA16UI),Y===n.UNSIGNED_INT&&(rt=n.RGBA32UI),Y===n.BYTE&&(rt=n.RGBA8I),Y===n.SHORT&&(rt=n.RGBA16I),Y===n.INT&&(rt=n.RGBA32I)),v===n.RGB&&Y===n.UNSIGNED_INT_5_9_9_9_REV&&(rt=n.RGB9_E5),v===n.RGBA){let Vt=lt?xa:we.getTransfer(st);Y===n.FLOAT&&(rt=n.RGBA32F),Y===n.HALF_FLOAT&&(rt=n.RGBA16F),Y===n.UNSIGNED_BYTE&&(rt=Vt===Ce?n.SRGB8_ALPHA8:n.RGBA8),Y===n.UNSIGNED_SHORT_4_4_4_4&&(rt=n.RGBA4),Y===n.UNSIGNED_SHORT_5_5_5_1&&(rt=n.RGB5_A1)}return(rt===n.R16F||rt===n.R32F||rt===n.RG16F||rt===n.RG32F||rt===n.RGBA16F||rt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),rt}function x(A,v){let Y;return A?v===null||v===os||v===qs?Y=n.DEPTH24_STENCIL8:v===di?Y=n.DEPTH32F_STENCIL8:v===Ar&&(Y=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===os||v===qs?Y=n.DEPTH_COMPONENT24:v===di?Y=n.DEPTH_COMPONENT32F:v===Ar&&(Y=n.DEPTH_COMPONENT16),Y}function F(A,v){return m(A)===!0||A.isFramebufferTexture&&A.minFilter!==Bn&&A.minFilter!==Yn?Math.log2(Math.max(v.width,v.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?v.mipmaps.length:1}function C(A){let v=A.target;v.removeEventListener("dispose",C),D(v),v.isVideoTexture&&h.delete(v)}function I(A){let v=A.target;v.removeEventListener("dispose",I),S(v)}function D(A){let v=i.get(A);if(v.__webglInit===void 0)return;let Y=A.source,st=f.get(Y);if(st){let lt=st[v.__cacheKey];lt.usedTimes--,lt.usedTimes===0&&E(A),Object.keys(st).length===0&&f.delete(Y)}i.remove(A)}function E(A){let v=i.get(A);n.deleteTexture(v.__webglTexture);let Y=A.source,st=f.get(Y);delete st[v.__cacheKey],o.memory.textures--}function S(A){let v=i.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),i.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let st=0;st<6;st++){if(Array.isArray(v.__webglFramebuffer[st]))for(let lt=0;lt<v.__webglFramebuffer[st].length;lt++)n.deleteFramebuffer(v.__webglFramebuffer[st][lt]);else n.deleteFramebuffer(v.__webglFramebuffer[st]);v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer[st])}else{if(Array.isArray(v.__webglFramebuffer))for(let st=0;st<v.__webglFramebuffer.length;st++)n.deleteFramebuffer(v.__webglFramebuffer[st]);else n.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&n.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let st=0;st<v.__webglColorRenderbuffer.length;st++)v.__webglColorRenderbuffer[st]&&n.deleteRenderbuffer(v.__webglColorRenderbuffer[st]);v.__webglDepthRenderbuffer&&n.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let Y=A.textures;for(let st=0,lt=Y.length;st<lt;st++){let rt=i.get(Y[st]);rt.__webglTexture&&(n.deleteTexture(rt.__webglTexture),o.memory.textures--),i.remove(Y[st])}i.remove(A)}let U=0;function J(){U=0}function q(){let A=U;return A>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+s.maxTextures),U+=1,A}function K(A){let v=[];return v.push(A.wrapS),v.push(A.wrapT),v.push(A.wrapR||0),v.push(A.magFilter),v.push(A.minFilter),v.push(A.anisotropy),v.push(A.internalFormat),v.push(A.format),v.push(A.type),v.push(A.generateMipmaps),v.push(A.premultiplyAlpha),v.push(A.flipY),v.push(A.unpackAlignment),v.push(A.colorSpace),v.join()}function Z(A,v){let Y=i.get(A);if(A.isVideoTexture&&at(A),A.isRenderTargetTexture===!1&&A.version>0&&Y.__version!==A.version){let st=A.image;if(st===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(st.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{tt(Y,A,v);return}}e.bindTexture(n.TEXTURE_2D,Y.__webglTexture,n.TEXTURE0+v)}function V(A,v){let Y=i.get(A);if(A.version>0&&Y.__version!==A.version){tt(Y,A,v);return}e.bindTexture(n.TEXTURE_2D_ARRAY,Y.__webglTexture,n.TEXTURE0+v)}function P(A,v){let Y=i.get(A);if(A.version>0&&Y.__version!==A.version){tt(Y,A,v);return}e.bindTexture(n.TEXTURE_3D,Y.__webglTexture,n.TEXTURE0+v)}function N(A,v){let Y=i.get(A);if(A.version>0&&Y.__version!==A.version){dt(Y,A,v);return}e.bindTexture(n.TEXTURE_CUBE_MAP,Y.__webglTexture,n.TEXTURE0+v)}let et={[Kl]:n.REPEAT,[ss]:n.CLAMP_TO_EDGE,[Ql]:n.MIRRORED_REPEAT},ot={[Bn]:n.NEAREST,[Kp]:n.NEAREST_MIPMAP_NEAREST,[ho]:n.NEAREST_MIPMAP_LINEAR,[Yn]:n.LINEAR,[ol]:n.LINEAR_MIPMAP_NEAREST,[rs]:n.LINEAR_MIPMAP_LINEAR},ut={[em]:n.NEVER,[am]:n.ALWAYS,[nm]:n.LESS,[jf]:n.LEQUAL,[im]:n.EQUAL,[om]:n.GEQUAL,[sm]:n.GREATER,[rm]:n.NOTEQUAL};function bt(A,v){if(v.type===di&&t.has("OES_texture_float_linear")===!1&&(v.magFilter===Yn||v.magFilter===ol||v.magFilter===ho||v.magFilter===rs||v.minFilter===Yn||v.minFilter===ol||v.minFilter===ho||v.minFilter===rs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(A,n.TEXTURE_WRAP_S,et[v.wrapS]),n.texParameteri(A,n.TEXTURE_WRAP_T,et[v.wrapT]),(A===n.TEXTURE_3D||A===n.TEXTURE_2D_ARRAY)&&n.texParameteri(A,n.TEXTURE_WRAP_R,et[v.wrapR]),n.texParameteri(A,n.TEXTURE_MAG_FILTER,ot[v.magFilter]),n.texParameteri(A,n.TEXTURE_MIN_FILTER,ot[v.minFilter]),v.compareFunction&&(n.texParameteri(A,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(A,n.TEXTURE_COMPARE_FUNC,ut[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===Bn||v.minFilter!==ho&&v.minFilter!==rs||v.type===di&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||i.get(v).__currentAnisotropy){let Y=t.get("EXT_texture_filter_anisotropic");n.texParameterf(A,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),i.get(v).__currentAnisotropy=v.anisotropy}}}function qt(A,v){let Y=!1;A.__webglInit===void 0&&(A.__webglInit=!0,v.addEventListener("dispose",C));let st=v.source,lt=f.get(st);lt===void 0&&(lt={},f.set(st,lt));let rt=K(v);if(rt!==A.__cacheKey){lt[rt]===void 0&&(lt[rt]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,Y=!0),lt[rt].usedTimes++;let Vt=lt[A.__cacheKey];Vt!==void 0&&(lt[A.__cacheKey].usedTimes--,Vt.usedTimes===0&&E(v)),A.__cacheKey=rt,A.__webglTexture=lt[rt].texture}return Y}function tt(A,v,Y){let st=n.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(st=n.TEXTURE_2D_ARRAY),v.isData3DTexture&&(st=n.TEXTURE_3D);let lt=qt(A,v),rt=v.source;e.bindTexture(st,A.__webglTexture,n.TEXTURE0+Y);let Vt=i.get(rt);if(rt.version!==Vt.__version||lt===!0){e.activeTexture(n.TEXTURE0+Y);let Pt=we.getPrimaries(we.workingColorSpace),Ot=v.colorSpace===Di?null:we.getPrimaries(v.colorSpace),he=v.colorSpace===Di||Pt===Ot?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,he);let yt=_(v.image,!1,s.maxTextureSize);yt=Ft(v,yt);let nt=r.convert(v.format,v.colorSpace),wt=r.convert(v.type),se=y(v.internalFormat,nt,wt,v.colorSpace,v.isVideoTexture);bt(st,v);let Gt,me=v.mipmaps,oe=v.isVideoTexture!==!0,Se=Vt.__version===void 0||lt===!0,z=rt.dataReady,Tt=F(v,yt);if(v.isDepthTexture)se=x(v.format===Ys,v.type),Se&&(oe?e.texStorage2D(n.TEXTURE_2D,1,se,yt.width,yt.height):e.texImage2D(n.TEXTURE_2D,0,se,yt.width,yt.height,0,nt,wt,null));else if(v.isDataTexture)if(me.length>0){oe&&Se&&e.texStorage2D(n.TEXTURE_2D,Tt,se,me[0].width,me[0].height);for(let it=0,ht=me.length;it<ht;it++)Gt=me[it],oe?z&&e.texSubImage2D(n.TEXTURE_2D,it,0,0,Gt.width,Gt.height,nt,wt,Gt.data):e.texImage2D(n.TEXTURE_2D,it,se,Gt.width,Gt.height,0,nt,wt,Gt.data);v.generateMipmaps=!1}else oe?(Se&&e.texStorage2D(n.TEXTURE_2D,Tt,se,yt.width,yt.height),z&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,yt.width,yt.height,nt,wt,yt.data)):e.texImage2D(n.TEXTURE_2D,0,se,yt.width,yt.height,0,nt,wt,yt.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){oe&&Se&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Tt,se,me[0].width,me[0].height,yt.depth);for(let it=0,ht=me.length;it<ht;it++)if(Gt=me[it],v.format!==On)if(nt!==null)if(oe){if(z)if(v.layerUpdates.size>0){let At=Df(Gt.width,Gt.height,v.format,v.type);for(let Dt of v.layerUpdates){let re=Gt.data.subarray(Dt*At/Gt.data.BYTES_PER_ELEMENT,(Dt+1)*At/Gt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,it,0,0,Dt,Gt.width,Gt.height,1,nt,re)}v.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,it,0,0,0,Gt.width,Gt.height,yt.depth,nt,Gt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,it,se,Gt.width,Gt.height,yt.depth,0,Gt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else oe?z&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,it,0,0,0,Gt.width,Gt.height,yt.depth,nt,wt,Gt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,it,se,Gt.width,Gt.height,yt.depth,0,nt,wt,Gt.data)}else{oe&&Se&&e.texStorage2D(n.TEXTURE_2D,Tt,se,me[0].width,me[0].height);for(let it=0,ht=me.length;it<ht;it++)Gt=me[it],v.format!==On?nt!==null?oe?z&&e.compressedTexSubImage2D(n.TEXTURE_2D,it,0,0,Gt.width,Gt.height,nt,Gt.data):e.compressedTexImage2D(n.TEXTURE_2D,it,se,Gt.width,Gt.height,0,Gt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):oe?z&&e.texSubImage2D(n.TEXTURE_2D,it,0,0,Gt.width,Gt.height,nt,wt,Gt.data):e.texImage2D(n.TEXTURE_2D,it,se,Gt.width,Gt.height,0,nt,wt,Gt.data)}else if(v.isDataArrayTexture)if(oe){if(Se&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Tt,se,yt.width,yt.height,yt.depth),z)if(v.layerUpdates.size>0){let it=Df(yt.width,yt.height,v.format,v.type);for(let ht of v.layerUpdates){let At=yt.data.subarray(ht*it/yt.data.BYTES_PER_ELEMENT,(ht+1)*it/yt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ht,yt.width,yt.height,1,nt,wt,At)}v.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,yt.width,yt.height,yt.depth,nt,wt,yt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,se,yt.width,yt.height,yt.depth,0,nt,wt,yt.data);else if(v.isData3DTexture)oe?(Se&&e.texStorage3D(n.TEXTURE_3D,Tt,se,yt.width,yt.height,yt.depth),z&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,yt.width,yt.height,yt.depth,nt,wt,yt.data)):e.texImage3D(n.TEXTURE_3D,0,se,yt.width,yt.height,yt.depth,0,nt,wt,yt.data);else if(v.isFramebufferTexture){if(Se)if(oe)e.texStorage2D(n.TEXTURE_2D,Tt,se,yt.width,yt.height);else{let it=yt.width,ht=yt.height;for(let At=0;At<Tt;At++)e.texImage2D(n.TEXTURE_2D,At,se,it,ht,0,nt,wt,null),it>>=1,ht>>=1}}else if(me.length>0){if(oe&&Se){let it=ct(me[0]);e.texStorage2D(n.TEXTURE_2D,Tt,se,it.width,it.height)}for(let it=0,ht=me.length;it<ht;it++)Gt=me[it],oe?z&&e.texSubImage2D(n.TEXTURE_2D,it,0,0,nt,wt,Gt):e.texImage2D(n.TEXTURE_2D,it,se,nt,wt,Gt);v.generateMipmaps=!1}else if(oe){if(Se){let it=ct(yt);e.texStorage2D(n.TEXTURE_2D,Tt,se,it.width,it.height)}z&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,nt,wt,yt)}else e.texImage2D(n.TEXTURE_2D,0,se,nt,wt,yt);m(v)&&p(st),Vt.__version=rt.version,v.onUpdate&&v.onUpdate(v)}A.__version=v.version}function dt(A,v,Y){if(v.image.length!==6)return;let st=qt(A,v),lt=v.source;e.bindTexture(n.TEXTURE_CUBE_MAP,A.__webglTexture,n.TEXTURE0+Y);let rt=i.get(lt);if(lt.version!==rt.__version||st===!0){e.activeTexture(n.TEXTURE0+Y);let Vt=we.getPrimaries(we.workingColorSpace),Pt=v.colorSpace===Di?null:we.getPrimaries(v.colorSpace),Ot=v.colorSpace===Di||Vt===Pt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ot);let he=v.isCompressedTexture||v.image[0].isCompressedTexture,yt=v.image[0]&&v.image[0].isDataTexture,nt=[];for(let ht=0;ht<6;ht++)!he&&!yt?nt[ht]=_(v.image[ht],!0,s.maxCubemapSize):nt[ht]=yt?v.image[ht].image:v.image[ht],nt[ht]=Ft(v,nt[ht]);let wt=nt[0],se=r.convert(v.format,v.colorSpace),Gt=r.convert(v.type),me=y(v.internalFormat,se,Gt,v.colorSpace),oe=v.isVideoTexture!==!0,Se=rt.__version===void 0||st===!0,z=lt.dataReady,Tt=F(v,wt);bt(n.TEXTURE_CUBE_MAP,v);let it;if(he){oe&&Se&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Tt,me,wt.width,wt.height);for(let ht=0;ht<6;ht++){it=nt[ht].mipmaps;for(let At=0;At<it.length;At++){let Dt=it[At];v.format!==On?se!==null?oe?z&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,At,0,0,Dt.width,Dt.height,se,Dt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,At,me,Dt.width,Dt.height,0,Dt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):oe?z&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,At,0,0,Dt.width,Dt.height,se,Gt,Dt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,At,me,Dt.width,Dt.height,0,se,Gt,Dt.data)}}}else{if(it=v.mipmaps,oe&&Se){it.length>0&&Tt++;let ht=ct(nt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Tt,me,ht.width,ht.height)}for(let ht=0;ht<6;ht++)if(yt){oe?z&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,0,0,nt[ht].width,nt[ht].height,se,Gt,nt[ht].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,me,nt[ht].width,nt[ht].height,0,se,Gt,nt[ht].data);for(let At=0;At<it.length;At++){let re=it[At].image[ht].image;oe?z&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,At+1,0,0,re.width,re.height,se,Gt,re.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,At+1,me,re.width,re.height,0,se,Gt,re.data)}}else{oe?z&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,0,0,se,Gt,nt[ht]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,me,se,Gt,nt[ht]);for(let At=0;At<it.length;At++){let Dt=it[At];oe?z&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,At+1,0,0,se,Gt,Dt.image[ht]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,At+1,me,se,Gt,Dt.image[ht])}}}m(v)&&p(n.TEXTURE_CUBE_MAP),rt.__version=lt.version,v.onUpdate&&v.onUpdate(v)}A.__version=v.version}function Nt(A,v,Y,st,lt,rt){let Vt=r.convert(Y.format,Y.colorSpace),Pt=r.convert(Y.type),Ot=y(Y.internalFormat,Vt,Pt,Y.colorSpace),he=i.get(v),yt=i.get(Y);if(yt.__renderTarget=v,!he.__hasExternalTextures){let nt=Math.max(1,v.width>>rt),wt=Math.max(1,v.height>>rt);lt===n.TEXTURE_3D||lt===n.TEXTURE_2D_ARRAY?e.texImage3D(lt,rt,Ot,nt,wt,v.depth,0,Vt,Pt,null):e.texImage2D(lt,rt,Ot,nt,wt,0,Vt,Pt,null)}e.bindFramebuffer(n.FRAMEBUFFER,A),zt(v)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,st,lt,yt.__webglTexture,0,mt(v)):(lt===n.TEXTURE_2D||lt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&lt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,st,lt,yt.__webglTexture,rt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function gt(A,v,Y){if(n.bindRenderbuffer(n.RENDERBUFFER,A),v.depthBuffer){let st=v.depthTexture,lt=st&&st.isDepthTexture?st.type:null,rt=x(v.stencilBuffer,lt),Vt=v.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Pt=mt(v);zt(v)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Pt,rt,v.width,v.height):Y?n.renderbufferStorageMultisample(n.RENDERBUFFER,Pt,rt,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,rt,v.width,v.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Vt,n.RENDERBUFFER,A)}else{let st=v.textures;for(let lt=0;lt<st.length;lt++){let rt=st[lt],Vt=r.convert(rt.format,rt.colorSpace),Pt=r.convert(rt.type),Ot=y(rt.internalFormat,Vt,Pt,rt.colorSpace),he=mt(v);Y&&zt(v)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,he,Ot,v.width,v.height):zt(v)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,he,Ot,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,Ot,v.width,v.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function kt(A,v){if(v&&v.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,A),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let st=i.get(v.depthTexture);st.__renderTarget=v,(!st.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),Z(v.depthTexture,0);let lt=st.__webglTexture,rt=mt(v);if(v.depthTexture.format===zs)zt(v)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,lt,0,rt):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,lt,0);else if(v.depthTexture.format===Ys)zt(v)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,lt,0,rt):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,lt,0);else throw new Error("Unknown depthTexture format")}function ne(A){let v=i.get(A),Y=A.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==A.depthTexture){let st=A.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),st){let lt=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,st.removeEventListener("dispose",lt)};st.addEventListener("dispose",lt),v.__depthDisposeCallback=lt}v.__boundDepthTexture=st}if(A.depthTexture&&!v.__autoAllocateDepthBuffer){if(Y)throw new Error("target.depthTexture not supported in Cube render targets");kt(v.__webglFramebuffer,A)}else if(Y){v.__webglDepthbuffer=[];for(let st=0;st<6;st++)if(e.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[st]),v.__webglDepthbuffer[st]===void 0)v.__webglDepthbuffer[st]=n.createRenderbuffer(),gt(v.__webglDepthbuffer[st],A,!1);else{let lt=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,rt=v.__webglDepthbuffer[st];n.bindRenderbuffer(n.RENDERBUFFER,rt),n.framebufferRenderbuffer(n.FRAMEBUFFER,lt,n.RENDERBUFFER,rt)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=n.createRenderbuffer(),gt(v.__webglDepthbuffer,A,!1);else{let st=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,lt=v.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,lt),n.framebufferRenderbuffer(n.FRAMEBUFFER,st,n.RENDERBUFFER,lt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function ee(A,v,Y){let st=i.get(A);v!==void 0&&Nt(st.__webglFramebuffer,A,A.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Y!==void 0&&ne(A)}function ue(A){let v=A.texture,Y=i.get(A),st=i.get(v);A.addEventListener("dispose",I);let lt=A.textures,rt=A.isWebGLCubeRenderTarget===!0,Vt=lt.length>1;if(Vt||(st.__webglTexture===void 0&&(st.__webglTexture=n.createTexture()),st.__version=v.version,o.memory.textures++),rt){Y.__webglFramebuffer=[];for(let Pt=0;Pt<6;Pt++)if(v.mipmaps&&v.mipmaps.length>0){Y.__webglFramebuffer[Pt]=[];for(let Ot=0;Ot<v.mipmaps.length;Ot++)Y.__webglFramebuffer[Pt][Ot]=n.createFramebuffer()}else Y.__webglFramebuffer[Pt]=n.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){Y.__webglFramebuffer=[];for(let Pt=0;Pt<v.mipmaps.length;Pt++)Y.__webglFramebuffer[Pt]=n.createFramebuffer()}else Y.__webglFramebuffer=n.createFramebuffer();if(Vt)for(let Pt=0,Ot=lt.length;Pt<Ot;Pt++){let he=i.get(lt[Pt]);he.__webglTexture===void 0&&(he.__webglTexture=n.createTexture(),o.memory.textures++)}if(A.samples>0&&zt(A)===!1){Y.__webglMultisampledFramebuffer=n.createFramebuffer(),Y.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let Pt=0;Pt<lt.length;Pt++){let Ot=lt[Pt];Y.__webglColorRenderbuffer[Pt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Y.__webglColorRenderbuffer[Pt]);let he=r.convert(Ot.format,Ot.colorSpace),yt=r.convert(Ot.type),nt=y(Ot.internalFormat,he,yt,Ot.colorSpace,A.isXRRenderTarget===!0),wt=mt(A);n.renderbufferStorageMultisample(n.RENDERBUFFER,wt,nt,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pt,n.RENDERBUFFER,Y.__webglColorRenderbuffer[Pt])}n.bindRenderbuffer(n.RENDERBUFFER,null),A.depthBuffer&&(Y.__webglDepthRenderbuffer=n.createRenderbuffer(),gt(Y.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(rt){e.bindTexture(n.TEXTURE_CUBE_MAP,st.__webglTexture),bt(n.TEXTURE_CUBE_MAP,v);for(let Pt=0;Pt<6;Pt++)if(v.mipmaps&&v.mipmaps.length>0)for(let Ot=0;Ot<v.mipmaps.length;Ot++)Nt(Y.__webglFramebuffer[Pt][Ot],A,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,Ot);else Nt(Y.__webglFramebuffer[Pt],A,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0);m(v)&&p(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Vt){for(let Pt=0,Ot=lt.length;Pt<Ot;Pt++){let he=lt[Pt],yt=i.get(he);e.bindTexture(n.TEXTURE_2D,yt.__webglTexture),bt(n.TEXTURE_2D,he),Nt(Y.__webglFramebuffer,A,he,n.COLOR_ATTACHMENT0+Pt,n.TEXTURE_2D,0),m(he)&&p(n.TEXTURE_2D)}e.unbindTexture()}else{let Pt=n.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(Pt=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Pt,st.__webglTexture),bt(Pt,v),v.mipmaps&&v.mipmaps.length>0)for(let Ot=0;Ot<v.mipmaps.length;Ot++)Nt(Y.__webglFramebuffer[Ot],A,v,n.COLOR_ATTACHMENT0,Pt,Ot);else Nt(Y.__webglFramebuffer,A,v,n.COLOR_ATTACHMENT0,Pt,0);m(v)&&p(Pt),e.unbindTexture()}A.depthBuffer&&ne(A)}function ft(A){let v=A.textures;for(let Y=0,st=v.length;Y<st;Y++){let lt=v[Y];if(m(lt)){let rt=w(A),Vt=i.get(lt).__webglTexture;e.bindTexture(rt,Vt),p(rt),e.unbindTexture()}}}let St=[],R=[];function Qt(A){if(A.samples>0){if(zt(A)===!1){let v=A.textures,Y=A.width,st=A.height,lt=n.COLOR_BUFFER_BIT,rt=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Vt=i.get(A),Pt=v.length>1;if(Pt)for(let Ot=0;Ot<v.length;Ot++)e.bindFramebuffer(n.FRAMEBUFFER,Vt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ot,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Vt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ot,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Vt.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Vt.__webglFramebuffer);for(let Ot=0;Ot<v.length;Ot++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(lt|=n.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(lt|=n.STENCIL_BUFFER_BIT)),Pt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Vt.__webglColorRenderbuffer[Ot]);let he=i.get(v[Ot]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,he,0)}n.blitFramebuffer(0,0,Y,st,0,0,Y,st,lt,n.NEAREST),l===!0&&(St.length=0,R.length=0,St.push(n.COLOR_ATTACHMENT0+Ot),A.depthBuffer&&A.resolveDepthBuffer===!1&&(St.push(rt),R.push(rt),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,R)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,St))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Pt)for(let Ot=0;Ot<v.length;Ot++){e.bindFramebuffer(n.FRAMEBUFFER,Vt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ot,n.RENDERBUFFER,Vt.__webglColorRenderbuffer[Ot]);let he=i.get(v[Ot]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Vt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ot,n.TEXTURE_2D,he,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Vt.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&l){let v=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[v])}}}function mt(A){return Math.min(s.maxSamples,A.samples)}function zt(A){let v=i.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function at(A){let v=o.render.frame;h.get(A)!==v&&(h.set(A,v),A.update())}function Ft(A,v){let Y=A.colorSpace,st=A.format,lt=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||Y!==Ks&&Y!==Di&&(we.getTransfer(Y)===Ce?(st!==On||lt!==_i)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Y)),v}function ct(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=q,this.resetTextureUnits=J,this.setTexture2D=Z,this.setTexture2DArray=V,this.setTexture3D=P,this.setTextureCube=N,this.rebindTextures=ee,this.setupRenderTarget=ue,this.updateRenderTargetMipmap=ft,this.updateMultisampleRenderTarget=Qt,this.setupDepthRenderbuffer=ne,this.setupFrameBufferTexture=Nt,this.useMultisampledRTT=zt}function jx(n,t){function e(i,s=Di){let r,o=we.getTransfer(s);if(i===_i)return n.UNSIGNED_BYTE;if(i===hh)return n.UNSIGNED_SHORT_4_4_4_4;if(i===uh)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Wf)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Hf)return n.BYTE;if(i===Gf)return n.SHORT;if(i===Ar)return n.UNSIGNED_SHORT;if(i===ch)return n.INT;if(i===os)return n.UNSIGNED_INT;if(i===di)return n.FLOAT;if(i===Br)return n.HALF_FLOAT;if(i===Xf)return n.ALPHA;if(i===qf)return n.RGB;if(i===On)return n.RGBA;if(i===Yf)return n.LUMINANCE;if(i===$f)return n.LUMINANCE_ALPHA;if(i===zs)return n.DEPTH_COMPONENT;if(i===Ys)return n.DEPTH_STENCIL;if(i===Zf)return n.RED;if(i===fh)return n.RED_INTEGER;if(i===Jf)return n.RG;if(i===dh)return n.RG_INTEGER;if(i===ph)return n.RGBA_INTEGER;if(i===Fo||i===Oo||i===Bo||i===ko)if(o===Ce)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Fo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Oo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Bo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ko)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Fo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Oo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Bo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ko)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===jl||i===tc||i===ec||i===nc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===jl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===tc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ec)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===nc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ic||i===sc||i===rc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===ic||i===sc)return o===Ce?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===rc)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===oc||i===ac||i===lc||i===cc||i===hc||i===uc||i===fc||i===dc||i===pc||i===mc||i===gc||i===_c||i===xc||i===yc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===oc)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ac)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===lc)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===cc)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===hc)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===uc)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===fc)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===dc)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===pc)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===mc)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===gc)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===_c)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===xc)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===yc)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===zo||i===vc||i===Mc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===zo)return o===Ce?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===vc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Mc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Kf||i===Sc||i===bc||i===wc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===zo)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Sc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===bc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===wc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===qs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}function sy(n,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,nd(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,w,y,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,x)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,w,y):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===dn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===dn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let w=t.get(p),y=w.envMap,x=w.envMapRotation;y&&(m.envMap.value=y,ji.copy(x),ji.x*=-1,ji.y*=-1,ji.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(ji.y*=-1,ji.z*=-1),m.envMapRotation.value.setFromMatrix4(iy.makeRotationFromEuler(ji)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,w,y){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*w,m.scale.value=y*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,w){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===dn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=w.texture,m.transmissionSamplerSize.value.set(w.width,w.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){let w=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(w.matrixWorld),m.nearDistance.value=w.shadow.camera.near,m.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function ry(n,t,e,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(w,y){let x=y.program;i.uniformBlockBinding(w,x)}function c(w,y){let x=s[w.id];x===void 0&&(g(w),x=h(w),s[w.id]=x,w.addEventListener("dispose",m));let F=y.program;i.updateUBOMapping(w,F);let C=t.render.frame;r[w.id]!==C&&(f(w),r[w.id]=C)}function h(w){let y=u();w.__bindingPointIndex=y;let x=n.createBuffer(),F=w.__size,C=w.usage;return n.bindBuffer(n.UNIFORM_BUFFER,x),n.bufferData(n.UNIFORM_BUFFER,F,C),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,y,x),x}function u(){for(let w=0;w<a;w++)if(o.indexOf(w)===-1)return o.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(w){let y=s[w.id],x=w.uniforms,F=w.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let C=0,I=x.length;C<I;C++){let D=Array.isArray(x[C])?x[C]:[x[C]];for(let E=0,S=D.length;E<S;E++){let U=D[E];if(d(U,C,E,F)===!0){let J=U.__offset,q=Array.isArray(U.value)?U.value:[U.value],K=0;for(let Z=0;Z<q.length;Z++){let V=q[Z],P=_(V);typeof V=="number"||typeof V=="boolean"?(U.__data[0]=V,n.bufferSubData(n.UNIFORM_BUFFER,J+K,U.__data)):V.isMatrix3?(U.__data[0]=V.elements[0],U.__data[1]=V.elements[1],U.__data[2]=V.elements[2],U.__data[3]=0,U.__data[4]=V.elements[3],U.__data[5]=V.elements[4],U.__data[6]=V.elements[5],U.__data[7]=0,U.__data[8]=V.elements[6],U.__data[9]=V.elements[7],U.__data[10]=V.elements[8],U.__data[11]=0):(V.toArray(U.__data,K),K+=P.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,J,U.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(w,y,x,F){let C=w.value,I=y+"_"+x;if(F[I]===void 0)return typeof C=="number"||typeof C=="boolean"?F[I]=C:F[I]=C.clone(),!0;{let D=F[I];if(typeof C=="number"||typeof C=="boolean"){if(D!==C)return F[I]=C,!0}else if(D.equals(C)===!1)return D.copy(C),!0}return!1}function g(w){let y=w.uniforms,x=0,F=16;for(let I=0,D=y.length;I<D;I++){let E=Array.isArray(y[I])?y[I]:[y[I]];for(let S=0,U=E.length;S<U;S++){let J=E[S],q=Array.isArray(J.value)?J.value:[J.value];for(let K=0,Z=q.length;K<Z;K++){let V=q[K],P=_(V),N=x%F,et=N%P.boundary,ot=N+et;x+=et,ot!==0&&F-ot<P.storage&&(x+=F-ot),J.__data=new Float32Array(P.storage/Float32Array.BYTES_PER_ELEMENT),J.__offset=x,x+=P.storage}}}let C=x%F;return C>0&&(x+=F-C),w.__size=x,w.__cache={},this}function _(w){let y={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(y.boundary=4,y.storage=4):w.isVector2?(y.boundary=8,y.storage=8):w.isVector3||w.isColor?(y.boundary=16,y.storage=12):w.isVector4?(y.boundary=16,y.storage=16):w.isMatrix3?(y.boundary=48,y.storage=48):w.isMatrix4?(y.boundary=64,y.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),y}function m(w){let y=w.target;y.removeEventListener("dispose",m);let x=o.indexOf(y.__bindingPointIndex);o.splice(x,1),n.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function p(){for(let w in s)n.deleteBuffer(s[w]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}function gh(){let n=0,t=0,e=0,i=0;function s(r,o,a,l){n=r,t=a,e=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}function Uf(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,l=n*a;return(2*e-2*i+r+o)*l+(-3*e+3*i-2*r-o)*a+r*n+e}function oy(n,t){let e=1-n;return e*e*t}function ay(n,t){return 2*(1-n)*n*t}function ly(n,t){return n*n*t}function wr(n,t,e,i){return oy(n,t)+ay(n,e)+ly(n,i)}function cy(n,t){let e=1-n;return e*e*e*t}function hy(n,t){let e=1-n;return 3*e*e*n*t}function uy(n,t){return 3*(1-n)*n*n*t}function fy(n,t){return n*n*n*t}function Tr(n,t,e,i,s){return cy(n,t)+hy(n,e)+uy(n,i)+fy(n,s)}function ld(n,t,e,i,s){let r,o;if(s===Ry(n,t,e,i)>0)for(r=t;r<e;r+=i)o=Nf(r,n[r],n[r+1],o);else for(r=e-i;r>=t;r-=i)o=Nf(r,n[r],n[r+1],o);return o&&va(o,o.next)&&(Nr(o),o=o.next),o}function hs(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(va(e,e.next)||Fe(e.prev,e,e.next)===0)){if(Nr(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Dr(n,t,e,i,s,r,o){if(!n)return;!o&&r&&by(n,i,s,r);let a=n,l,c;for(;n.prev!==n.next;){if(l=n.prev,c=n.next,r?my(n,i,s,r):py(n)){t.push(l.i/e|0),t.push(n.i/e|0),t.push(c.i/e|0),Nr(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=gy(hs(n),t,e),Dr(n,t,e,i,s,r,2)):o===2&&_y(n,t,e,i,s,r):Dr(hs(n),t,e,i,s,r,1);break}}}function py(n){let t=n.prev,e=n,i=n.next;if(Fe(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,a=t.y,l=e.y,c=i.y,h=s<r?s<o?s:o:r<o?r:o,u=a<l?a<c?a:c:l<c?l:c,f=s>r?s>o?s:o:r>o?r:o,d=a>l?a>c?a:c:l>c?l:c,g=i.next;for(;g!==t;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=d&&Bs(s,a,r,l,o,c,g.x,g.y)&&Fe(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function my(n,t,e,i){let s=n.prev,r=n,o=n.next;if(Fe(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,f=o.y,d=a<l?a<c?a:c:l<c?l:c,g=h<u?h<f?h:f:u<f?u:f,_=a>l?a>c?a:c:l>c?l:c,m=h>u?h>f?h:f:u>f?u:f,p=$c(d,g,t,e,i),w=$c(_,m,t,e,i),y=n.prevZ,x=n.nextZ;for(;y&&y.z>=p&&x&&x.z<=w;){if(y.x>=d&&y.x<=_&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&Bs(a,h,l,u,c,f,y.x,y.y)&&Fe(y.prev,y,y.next)>=0||(y=y.prevZ,x.x>=d&&x.x<=_&&x.y>=g&&x.y<=m&&x!==s&&x!==o&&Bs(a,h,l,u,c,f,x.x,x.y)&&Fe(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;y&&y.z>=p;){if(y.x>=d&&y.x<=_&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&Bs(a,h,l,u,c,f,y.x,y.y)&&Fe(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;x&&x.z<=w;){if(x.x>=d&&x.x<=_&&x.y>=g&&x.y<=m&&x!==s&&x!==o&&Bs(a,h,l,u,c,f,x.x,x.y)&&Fe(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function gy(n,t,e){let i=n;do{let s=i.prev,r=i.next.next;!va(s,r)&&cd(s,i,i.next,r)&&Ur(s,r)&&Ur(r,s)&&(t.push(s.i/e|0),t.push(i.i/e|0),t.push(r.i/e|0),Nr(i),Nr(i.next),i=n=r),i=i.next}while(i!==n);return hs(i)}function _y(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Ey(o,a)){let l=hd(o,a);o=hs(o,o.next),l=hs(l,l.next),Dr(o,t,e,i,s,r,0),Dr(l,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function xy(n,t,e,i){let s=[],r,o,a,l,c;for(r=0,o=t.length;r<o;r++)a=t[r]*i,l=r<o-1?t[r+1]*i:n.length,c=ld(n,a,l,i,!1),c===c.next&&(c.steiner=!0),s.push(Ty(c));for(s.sort(yy),r=0;r<s.length;r++)e=vy(s[r],e);return e}function yy(n,t){return n.x-t.x}function vy(n,t){let e=My(n,t);if(!e)return t;let i=hd(e,n);return hs(i,i.next),hs(e,e.next)}function My(n,t){let e=t,i=-1/0,s,r=n.x,o=n.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let f=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=r&&f>i&&(i=f,s=e.x<e.next.x?e:e.next,f===r))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,l=s.x,c=s.y,h=1/0,u;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&Bs(o<c?r:i,o,l,c,o<c?i:r,o,e.x,e.y)&&(u=Math.abs(o-e.y)/(r-e.x),Ur(e,n)&&(u<h||u===h&&(e.x>s.x||e.x===s.x&&Sy(s,e)))&&(s=e,h=u)),e=e.next;while(e!==a);return s}function Sy(n,t){return Fe(n.prev,n,t.prev)<0&&Fe(t.next,n,n.next)<0}function by(n,t,e,i){let s=n;do s.z===0&&(s.z=$c(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,wy(s)}function wy(n){let t,e,i,s,r,o,a,l,c=1;do{for(e=n,n=null,r=null,o=0;e;){for(o++,i=e,a=0,t=0;t<c&&(a++,i=i.nextZ,!!i);t++);for(l=c;a>0||l>0&&i;)a!==0&&(l===0||!i||e.z<=i.z)?(s=e,e=e.nextZ,a--):(s=i,i=i.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;e=i}r.nextZ=null,c*=2}while(o>1);return n}function $c(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function Ty(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Bs(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function Ey(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!Ay(n,t)&&(Ur(n,t)&&Ur(t,n)&&Cy(n,t)&&(Fe(n.prev,n,t.prev)||Fe(n,t.prev,t))||va(n,t)&&Fe(n.prev,n,n.next)>0&&Fe(t.prev,t,t.next)>0)}function Fe(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function va(n,t){return n.x===t.x&&n.y===t.y}function cd(n,t,e,i){let s=Uo(Fe(n,t,e)),r=Uo(Fe(n,t,i)),o=Uo(Fe(e,i,n)),a=Uo(Fe(e,i,t));return!!(s!==r&&o!==a||s===0&&Do(n,e,t)||r===0&&Do(n,i,t)||o===0&&Do(e,n,i)||a===0&&Do(e,t,i))}function Do(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Uo(n){return n>0?1:n<0?-1:0}function Ay(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&cd(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Ur(n,t){return Fe(n.prev,n,n.next)<0?Fe(n,t,n.next)>=0&&Fe(n,n.prev,t)>=0:Fe(n,t,n.prev)<0||Fe(n,n.next,t)<0}function Cy(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function hd(n,t){let e=new Zc(n.i,n.x,n.y),i=new Zc(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function Nf(n,t,e,i){let s=new Zc(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Nr(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Zc(n,t,e){this.i=n,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Ry(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}function Ff(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Of(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}function Py(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}function No(n,t,e){return!n||!e&&n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Ly(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Mp,Du,Sp,zf,bp,ui,Fi,dn,Fn,Ui,ks,Uu,Nu,Fu,wp,es,Tp,Ep,Ap,Cp,Rp,Ip,Pp,Lp,zl,Vl,Dp,Up,Np,Fp,Op,Bp,kp,zp,Vp,Hl,Gl,Wl,Gs,Xl,ql,Yl,$l,lh,Hp,Gp,Ni,Wp,Xp,qp,Yp,$p,Zp,Jp,Vf,Ws,Xs,Zl,Jl,_a,Kl,ss,Ql,Bn,Kp,ho,Yn,ol,rs,_i,Hf,Gf,Ar,ch,os,di,Br,hh,uh,qs,Wf,Xf,qf,On,Yf,$f,zs,Ys,Zf,fh,Jf,dh,ph,Fo,Oo,Bo,ko,jl,tc,ec,nc,ic,sc,rc,oc,ac,lc,cc,hc,uc,fc,dc,pc,mc,gc,_c,xc,yc,zo,vc,Mc,Kf,Sc,bc,wc,Vo,Tc,al,Ou,Bu,ku,Qp,jp,Qf,tm,Di,En,Ks,xa,Ce,bs,zu,em,nm,im,jf,sm,rm,om,am,Vu,Hu,pi,Ho,Oi,Je,ll,Ec,Et,fe,hl,Gu,we,Wu,Xu,qu,Yu,$u,ws,Ac,dm,Wo,pm,Cn,Oe,Cc,xi,Xo,Rc,$n,H,fl,Zu,as,oi,Dn,uo,Ts,Es,As,Ai,Ci,$i,_r,fo,po,Zi,mm,xr,pl,Cr,ai,ml,mo,Ri,gl,go,_l,Ic,Be,Cs,Un,gm,_m,Ii,_o,yn,Ju,Ku,Zn,qo,xm,Qu,Rs,li,xo,yr,ym,vm,ju,tf,ef,nf,Mm,Is,xl,sn,Nn,ci,yl,hi,Ps,Ls,sf,vl,Ml,Sl,bl,wl,Tl,ns,ed,Pi,yo,ge,Ke,Sm,ls,cs,ke,vo,An,Yo,$o,Ee,bm,Tn,Al,Ds,vn,vr,Xe,rn,rf,Ji,Mo,of,So,bo,wo,Cl,To,af,Eo,$e,kn,Em,Am,Cm,Jn,Zo,Li,lf,cf,Mn,Us,Ns,Pc,Jo,Lc,Rl,Rm,Im,fi,Ki,Co,Rr,Ko,Lm,Dm,Um,Nm,Fm,Om,Bm,km,zm,Vm,Hm,Gm,Wm,Xm,qm,Ym,$m,Zm,Jm,Km,Qm,jm,tg,eg,ng,ig,sg,rg,og,ag,lg,cg,hg,ug,fg,dg,pg,mg,gg,_g,xg,yg,vg,Mg,Sg,bg,wg,Tg,Eg,Ag,Cg,Rg,Ig,Pg,Lg,Dg,Ug,Ng,Fg,Og,Bg,kg,zg,Vg,Hg,Gg,Wg,Xg,qg,Yg,$g,Zg,Jg,Kg,Qg,jg,t0,e0,n0,i0,s0,r0,o0,a0,l0,c0,h0,u0,f0,d0,p0,m0,g0,_0,x0,y0,v0,M0,S0,b0,w0,T0,E0,A0,C0,R0,I0,P0,L0,D0,U0,N0,F0,O0,B0,k0,z0,V0,H0,G0,W0,X0,q0,Y0,$0,Z0,J0,K0,Q0,j0,t_,e_,n_,i_,s_,r_,o_,a_,l_,c_,h_,de,Lt,qn,Ro,Qi,u_,Zs,Os,hf,is,Il,uf,Pl,Ll,Dl,Ul,ts,Fs,ff,Qo,jo,sd,gf,rd,od,ad,_f,xf,yf,vf,Mf,Dc,Uc,Nc,Nl,Hs,px,mx,wf,Po,wx,Tx,Ax,Nx,Oc,Bc,Hx,kc,zc,qx,Yx,Zx,Vc,mi,ty,br,ey,ny,Hc,Gc,ji,iy,ta,ea,Rn,Ir,Wc,Lo,Fl,Ol,Bl,Pr,na,Xc,ia,qc,sa,ra,oa,aa,Yc,la,ca,ha,Bi,Lr,dy,Er,ua,Iy,fa,da,Fr,Js,Jc,Kc,Qc,zn,us,jc,th,eh,pa,fs,nh,ih,Dy,sh,ma,ga,kl,Bf,kf,rh,oh,Or,_h,Uy,xh,Ny,Fy,Oy,By,ky,zy,Vy,ah,Ne,Sv,Ma=lr(()=>{Mp=0,Du=1,Sp=2,zf=1,bp=2,ui=3,Fi=0,dn=1,Fn=2,Ui=0,ks=1,Uu=2,Nu=3,Fu=4,wp=5,es=100,Tp=101,Ep=102,Ap=103,Cp=104,Rp=200,Ip=201,Pp=202,Lp=203,zl=204,Vl=205,Dp=206,Up=207,Np=208,Fp=209,Op=210,Bp=211,kp=212,zp=213,Vp=214,Hl=0,Gl=1,Wl=2,Gs=3,Xl=4,ql=5,Yl=6,$l=7,lh=0,Hp=1,Gp=2,Ni=0,Wp=1,Xp=2,qp=3,Yp=4,$p=5,Zp=6,Jp=7,Vf=300,Ws=301,Xs=302,Zl=303,Jl=304,_a=306,Kl=1e3,ss=1001,Ql=1002,Bn=1003,Kp=1004,ho=1005,Yn=1006,ol=1007,rs=1008,_i=1009,Hf=1010,Gf=1011,Ar=1012,ch=1013,os=1014,di=1015,Br=1016,hh=1017,uh=1018,qs=1020,Wf=35902,Xf=1021,qf=1022,On=1023,Yf=1024,$f=1025,zs=1026,Ys=1027,Zf=1028,fh=1029,Jf=1030,dh=1031,ph=1033,Fo=33776,Oo=33777,Bo=33778,ko=33779,jl=35840,tc=35841,ec=35842,nc=35843,ic=36196,sc=37492,rc=37496,oc=37808,ac=37809,lc=37810,cc=37811,hc=37812,uc=37813,fc=37814,dc=37815,pc=37816,mc=37817,gc=37818,_c=37819,xc=37820,yc=37821,zo=36492,vc=36494,Mc=36495,Kf=36283,Sc=36284,bc=36285,wc=36286,Vo=2300,Tc=2301,al=2302,Ou=2400,Bu=2401,ku=2402,Qp=3200,jp=3201,Qf=0,tm=1,Di="",En="srgb",Ks="srgb-linear",xa="linear",Ce="srgb",bs=7680,zu=519,em=512,nm=513,im=514,jf=515,sm=516,rm=517,om=518,am=519,Vu=35044,Hu="300 es",pi=2e3,Ho=2001,Oi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Je=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ll=Math.PI/180,Ec=180/Math.PI;Et=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ye(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},fe=class n{constructor(t,e,i,s,r,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],f=i[2],d=i[5],g=i[8],_=s[0],m=s[3],p=s[6],w=s[1],y=s[4],x=s[7],F=s[2],C=s[5],I=s[8];return r[0]=o*_+a*w+l*F,r[3]=o*m+a*y+l*C,r[6]=o*p+a*x+l*I,r[1]=c*_+h*w+u*F,r[4]=c*m+h*y+u*C,r[7]=c*p+h*x+u*I,r[2]=f*_+d*w+g*F,r[5]=f*m+d*y+g*C,r[8]=f*p+d*x+g*I,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,f=a*l-h*r,d=c*r-o*l,g=e*u+i*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return t[0]=u*_,t[1]=(s*c-h*i)*_,t[2]=(a*i-s*o)*_,t[3]=f*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-a*e)*_,t[6]=d*_,t[7]=(i*l-c*e)*_,t[8]=(o*e-i*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(hl.makeScale(t,e)),this}rotate(t){return this.premultiply(hl.makeRotation(-t)),this}translate(t,e){return this.premultiply(hl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},hl=new fe;Gu={};we={enabled:!0,workingColorSpace:Ks,spaces:{},convert:function(n,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===Ce&&(n.r=gi(n.r),n.g=gi(n.g),n.b=gi(n.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(n.applyMatrix3(this.spaces[t].toXYZ),n.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===Ce&&(n.r=Vs(n.r),n.g=Vs(n.g),n.b=Vs(n.b))),n},fromWorkingColorSpace:function(n,t){return this.convert(n,this.workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Di?xa:this.spaces[n].transfer},getLuminanceCoefficients:function(n,t=this.workingColorSpace){return n.fromArray(this.spaces[t].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,t,e){return n.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};Wu=[.64,.33,.3,.6,.15,.06],Xu=[.2126,.7152,.0722],qu=[.3127,.329],Yu=new fe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),$u=new fe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);we.define({[Ks]:{primaries:Wu,whitePoint:qu,transfer:xa,toXYZ:Yu,fromXYZ:$u,luminanceCoefficients:Xu,workingColorSpaceConfig:{unpackColorSpace:En},outputColorSpaceConfig:{drawingBufferColorSpace:En}},[En]:{primaries:Wu,whitePoint:qu,transfer:Ce,toXYZ:Yu,fromXYZ:$u,luminanceCoefficients:Xu,outputColorSpaceConfig:{drawingBufferColorSpace:En}}});Ac=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{ws===void 0&&(ws=Go("canvas")),ws.width=t.width,ws.height=t.height;let i=ws.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=ws}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Go("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=gi(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(gi(e[i]/255)*255):e[i]=gi(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},dm=0,Wo=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:dm++}),this.uuid=Qs(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(ul(s[o].image)):r.push(ul(s[o]))}else r=ul(s);i.url=r}return e||(t.images[this.uuid]=i),i}};pm=0,Cn=class n extends Oi{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=ss,s=ss,r=Yn,o=rs,a=On,l=_i,c=n.DEFAULT_ANISOTROPY,h=Di){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:pm++}),this.uuid=Qs(),this.name="",this.source=new Wo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Et(0,0),this.repeat=new Et(1,1),this.center=new Et(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new fe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Vf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Kl:t.x=t.x-Math.floor(t.x);break;case ss:t.x=t.x<0?0:1;break;case Ql:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Kl:t.y=t.y-Math.floor(t.y);break;case ss:t.y=t.y<0?0:1;break;case Ql:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Cn.DEFAULT_IMAGE=null;Cn.DEFAULT_MAPPING=Vf;Cn.DEFAULT_ANISOTROPY=1;Oe=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],g=l[9],_=l[2],m=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(c+1)/2,x=(d+1)/2,F=(p+1)/2,C=(h+f)/4,I=(u+_)/4,D=(g+m)/4;return y>x&&y>F?y<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(y),s=C/i,r=I/i):x>F?x<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),i=C/s,r=D/s):F<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(F),i=I/r,s=D/r),this.set(i,s,r,e),this}let w=Math.sqrt((m-g)*(m-g)+(u-_)*(u-_)+(f-h)*(f-h));return Math.abs(w)<.001&&(w=1),this.x=(m-g)/w,this.y=(u-_)/w,this.z=(f-h)/w,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Cc=class extends Oi{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Oe(0,0,t,e),this.scissorTest=!1,this.viewport=new Oe(0,0,t,e);let s={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Yn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new Cn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Wo(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},xi=class extends Cc{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Xo=class extends Cn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Bn,this.minFilter=Bn,this.wrapR=ss,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},Rc=class extends Cn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Bn,this.minFilter=Bn,this.wrapR=ss,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},$n=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],f=r[o+0],d=r[o+1],g=r[o+2],_=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=g,t[e+3]=_;return}if(u!==_||l!==f||c!==d||h!==g){let m=1-a,p=l*f+c*d+h*g+u*_,w=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){let F=Math.sqrt(y),C=Math.atan2(F,p*w);m=Math.sin(m*C)/F,a=Math.sin(a*C)/F}let x=a*w;if(l=l*m+f*x,c=c*m+d*x,h=h*m+g*x,u=u*m+_*x,m===1-a){let F=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=F,c*=F,h*=F,u*=F}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return t[e]=a*g+h*u+l*d-c*f,t[e+1]=l*g+h*f+c*u-a*d,t[e+2]=c*g+h*d+a*f-l*u,t[e+3]=h*g-a*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),u=a(r/2),f=l(i/2),d=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"YZX":this._x=f*h*u+c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u-f*d*g;break;case"XZY":this._x=f*h*u-c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=i+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(i>a&&i>u){let d=2*Math.sqrt(1+i-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-i-u);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-i-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ye(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*i+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=o*u+this._w*f,this._x=i*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Zu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Zu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),h=2*(a*e-r*s),u=2*(r*i-o*e);return this.x=e+l*c+o*u-a*h,this.y=i+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return fl.copy(this).projectOnVector(t),this.sub(fl)}reflect(t){return this.sub(fl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ye(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},fl=new H,Zu=new $n,as=class{constructor(t=new H(1/0,1/0,1/0),e=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Dn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Dn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Dn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Dn):Dn.fromBufferAttribute(r,o),Dn.applyMatrix4(t.matrixWorld),this.expandByPoint(Dn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),uo.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),uo.copy(i.boundingBox)),uo.applyMatrix4(t.matrixWorld),this.union(uo)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Dn),Dn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(_r),fo.subVectors(this.max,_r),Ts.subVectors(t.a,_r),Es.subVectors(t.b,_r),As.subVectors(t.c,_r),Ai.subVectors(Es,Ts),Ci.subVectors(As,Es),$i.subVectors(Ts,As);let e=[0,-Ai.z,Ai.y,0,-Ci.z,Ci.y,0,-$i.z,$i.y,Ai.z,0,-Ai.x,Ci.z,0,-Ci.x,$i.z,0,-$i.x,-Ai.y,Ai.x,0,-Ci.y,Ci.x,0,-$i.y,$i.x,0];return!dl(e,Ts,Es,As,fo)||(e=[1,0,0,0,1,0,0,0,1],!dl(e,Ts,Es,As,fo))?!1:(po.crossVectors(Ai,Ci),e=[po.x,po.y,po.z],dl(e,Ts,Es,As,fo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Dn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Dn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(oi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),oi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),oi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),oi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),oi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),oi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),oi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),oi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(oi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},oi=[new H,new H,new H,new H,new H,new H,new H,new H],Dn=new H,uo=new as,Ts=new H,Es=new H,As=new H,Ai=new H,Ci=new H,$i=new H,_r=new H,fo=new H,po=new H,Zi=new H;mm=new as,xr=new H,pl=new H,Cr=class{constructor(t=new H,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):mm.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;xr.subVectors(t,this.center);let e=xr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(xr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(pl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(xr.copy(t.center).add(pl)),this.expandByPoint(xr.copy(t.center).sub(pl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},ai=new H,ml=new H,mo=new H,Ri=new H,gl=new H,go=new H,_l=new H,Ic=class{constructor(t=new H,e=new H(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ai)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ai.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ai.copy(this.origin).addScaledVector(this.direction,e),ai.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){ml.copy(t).add(e).multiplyScalar(.5),mo.copy(e).sub(t).normalize(),Ri.copy(this.origin).sub(ml);let r=t.distanceTo(e)*.5,o=-this.direction.dot(mo),a=Ri.dot(this.direction),l=-Ri.dot(mo),c=Ri.lengthSq(),h=Math.abs(1-o*o),u,f,d,g;if(h>0)if(u=o*l-a,f=o*a-l,g=r*h,u>=0)if(f>=-g)if(f<=g){let _=1/h;u*=_,f*=_,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(ml).addScaledVector(mo,f),d}intersectSphere(t,e){ai.subVectors(t.center,this.origin);let i=ai.dot(this.direction),s=ai.dot(ai)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(i=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(i=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,ai)!==null}intersectTriangle(t,e,i,s,r){gl.subVectors(e,t),go.subVectors(i,t),_l.crossVectors(gl,go);let o=this.direction.dot(_l),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ri.subVectors(this.origin,t);let l=a*this.direction.dot(go.crossVectors(Ri,go));if(l<0)return null;let c=a*this.direction.dot(gl.cross(Ri));if(c<0||l+c>o)return null;let h=-a*Ri.dot(_l);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Be=class n{constructor(t,e,i,s,r,o,a,l,c,h,u,f,d,g,_,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,h,u,f,d,g,_,m)}set(t,e,i,s,r,o,a,l,c,h,u,f,d,g,_,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/Cs.setFromMatrixColumn(t,0).length(),r=1/Cs.setFromMatrixColumn(t,1).length(),o=1/Cs.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,d=o*u,g=a*h,_=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+g*c,e[5]=f-_*c,e[9]=-a*l,e[2]=_-f*c,e[6]=g+d*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*h,d=l*u,g=c*h,_=c*u;e[0]=f+_*a,e[4]=g*a-d,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-g,e[6]=_+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*h,d=l*u,g=c*h,_=c*u;e[0]=f-_*a,e[4]=-o*u,e[8]=g+d*a,e[1]=d+g*a,e[5]=o*h,e[9]=_-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*h,d=o*u,g=a*h,_=a*u;e[0]=l*h,e[4]=g*c-d,e[8]=f*c+_,e[1]=l*u,e[5]=_*c+f,e[9]=d*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,d=o*c,g=a*l,_=a*c;e[0]=l*h,e[4]=_-f*u,e[8]=g*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*u+g,e[10]=f-_*u}else if(t.order==="XZY"){let f=o*l,d=o*c,g=a*l,_=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+_,e[5]=o*h,e[9]=d*u-g,e[2]=g*u-d,e[6]=a*h,e[10]=_*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(gm,t,_m)}lookAt(t,e,i){let s=this.elements;return yn.subVectors(t,e),yn.lengthSq()===0&&(yn.z=1),yn.normalize(),Ii.crossVectors(i,yn),Ii.lengthSq()===0&&(Math.abs(i.z)===1?yn.x+=1e-4:yn.z+=1e-4,yn.normalize(),Ii.crossVectors(i,yn)),Ii.normalize(),_o.crossVectors(yn,Ii),s[0]=Ii.x,s[4]=_o.x,s[8]=yn.x,s[1]=Ii.y,s[5]=_o.y,s[9]=yn.y,s[2]=Ii.z,s[6]=_o.z,s[10]=yn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],f=i[9],d=i[13],g=i[2],_=i[6],m=i[10],p=i[14],w=i[3],y=i[7],x=i[11],F=i[15],C=s[0],I=s[4],D=s[8],E=s[12],S=s[1],U=s[5],J=s[9],q=s[13],K=s[2],Z=s[6],V=s[10],P=s[14],N=s[3],et=s[7],ot=s[11],ut=s[15];return r[0]=o*C+a*S+l*K+c*N,r[4]=o*I+a*U+l*Z+c*et,r[8]=o*D+a*J+l*V+c*ot,r[12]=o*E+a*q+l*P+c*ut,r[1]=h*C+u*S+f*K+d*N,r[5]=h*I+u*U+f*Z+d*et,r[9]=h*D+u*J+f*V+d*ot,r[13]=h*E+u*q+f*P+d*ut,r[2]=g*C+_*S+m*K+p*N,r[6]=g*I+_*U+m*Z+p*et,r[10]=g*D+_*J+m*V+p*ot,r[14]=g*E+_*q+m*P+p*ut,r[3]=w*C+y*S+x*K+F*N,r[7]=w*I+y*U+x*Z+F*et,r[11]=w*D+y*J+x*V+F*ot,r[15]=w*E+y*q+x*P+F*ut,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],g=t[3],_=t[7],m=t[11],p=t[15];return g*(+r*l*u-s*c*u-r*a*f+i*c*f+s*a*d-i*l*d)+_*(+e*l*d-e*c*f+r*o*f-s*o*d+s*c*h-r*l*h)+m*(+e*c*u-e*a*d-r*o*u+i*o*d+r*a*h-i*c*h)+p*(-s*a*h-e*l*u+e*a*f+s*o*u-i*o*f+i*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],g=t[12],_=t[13],m=t[14],p=t[15],w=u*m*c-_*f*c+_*l*d-a*m*d-u*l*p+a*f*p,y=g*f*c-h*m*c-g*l*d+o*m*d+h*l*p-o*f*p,x=h*_*c-g*u*c+g*a*d-o*_*d-h*a*p+o*u*p,F=g*u*l-h*_*l-g*a*f+o*_*f+h*a*m-o*u*m,C=e*w+i*y+s*x+r*F;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/C;return t[0]=w*I,t[1]=(_*f*r-u*m*r-_*s*d+i*m*d+u*s*p-i*f*p)*I,t[2]=(a*m*r-_*l*r+_*s*c-i*m*c-a*s*p+i*l*p)*I,t[3]=(u*l*r-a*f*r-u*s*c+i*f*c+a*s*d-i*l*d)*I,t[4]=y*I,t[5]=(h*m*r-g*f*r+g*s*d-e*m*d-h*s*p+e*f*p)*I,t[6]=(g*l*r-o*m*r-g*s*c+e*m*c+o*s*p-e*l*p)*I,t[7]=(o*f*r-h*l*r+h*s*c-e*f*c-o*s*d+e*l*d)*I,t[8]=x*I,t[9]=(g*u*r-h*_*r-g*i*d+e*_*d+h*i*p-e*u*p)*I,t[10]=(o*_*r-g*a*r+g*i*c-e*_*c-o*i*p+e*a*p)*I,t[11]=(h*a*r-o*u*r-h*i*c+e*u*c+o*i*d-e*a*d)*I,t[12]=F*I,t[13]=(h*_*s-g*u*s+g*i*f-e*_*f-h*i*m+e*u*m)*I,t[14]=(g*a*s-o*_*s-g*i*l+e*_*l+o*i*m-e*a*m)*I,t[15]=(o*u*s-h*a*s+h*i*l-e*u*l-o*i*f+e*a*f)*I,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,f=r*c,d=r*h,g=r*u,_=o*h,m=o*u,p=a*u,w=l*c,y=l*h,x=l*u,F=i.x,C=i.y,I=i.z;return s[0]=(1-(_+p))*F,s[1]=(d+x)*F,s[2]=(g-y)*F,s[3]=0,s[4]=(d-x)*C,s[5]=(1-(f+p))*C,s[6]=(m+w)*C,s[7]=0,s[8]=(g+y)*I,s[9]=(m-w)*I,s[10]=(1-(f+_))*I,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=Cs.set(s[0],s[1],s[2]).length(),o=Cs.set(s[4],s[5],s[6]).length(),a=Cs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Un.copy(this);let c=1/r,h=1/o,u=1/a;return Un.elements[0]*=c,Un.elements[1]*=c,Un.elements[2]*=c,Un.elements[4]*=h,Un.elements[5]*=h,Un.elements[6]*=h,Un.elements[8]*=u,Un.elements[9]*=u,Un.elements[10]*=u,e.setFromRotationMatrix(Un),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=pi){let l=this.elements,c=2*r/(e-t),h=2*r/(i-s),u=(e+t)/(e-t),f=(i+s)/(i-s),d,g;if(a===pi)d=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Ho)d=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=pi){let l=this.elements,c=1/(e-t),h=1/(i-s),u=1/(o-r),f=(e+t)*c,d=(i+s)*h,g,_;if(a===pi)g=(o+r)*u,_=-2*u;else if(a===Ho)g=r*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=_,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Cs=new H,Un=new Be,gm=new H(0,0,0),_m=new H(1,1,1),Ii=new H,_o=new H,yn=new H,Ju=new Be,Ku=new $n,Zn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Ye(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ye(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ye(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ye(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ye(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Ye(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Ju.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ju,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ku.setFromEuler(this),this.setFromQuaternion(Ku,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Zn.DEFAULT_ORDER="XYZ";qo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},xm=0,Qu=new H,Rs=new $n,li=new Be,xo=new H,yr=new H,ym=new H,vm=new $n,ju=new H(1,0,0),tf=new H(0,1,0),ef=new H(0,0,1),nf={type:"added"},Mm={type:"removed"},Is={type:"childadded",child:null},xl={type:"childremoved",child:null},sn=class n extends Oi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:xm++}),this.uuid=Qs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new H,e=new Zn,i=new $n,s=new H(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Be},normalMatrix:{value:new fe}}),this.matrix=new Be,this.matrixWorld=new Be,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new qo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Rs.setFromAxisAngle(t,e),this.quaternion.multiply(Rs),this}rotateOnWorldAxis(t,e){return Rs.setFromAxisAngle(t,e),this.quaternion.premultiply(Rs),this}rotateX(t){return this.rotateOnAxis(ju,t)}rotateY(t){return this.rotateOnAxis(tf,t)}rotateZ(t){return this.rotateOnAxis(ef,t)}translateOnAxis(t,e){return Qu.copy(t).applyQuaternion(this.quaternion),this.position.add(Qu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ju,t)}translateY(t){return this.translateOnAxis(tf,t)}translateZ(t){return this.translateOnAxis(ef,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(li.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?xo.copy(t):xo.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),yr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?li.lookAt(yr,xo,this.up):li.lookAt(xo,yr,this.up),this.quaternion.setFromRotationMatrix(li),s&&(li.extractRotation(s.matrixWorld),Rs.setFromRotationMatrix(li),this.quaternion.premultiply(Rs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(nf),Is.child=t,this.dispatchEvent(Is),Is.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Mm),xl.child=t,this.dispatchEvent(xl),xl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),li.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),li.multiply(t.parent.matrixWorld)),t.applyMatrix4(li),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(nf),Is.child=t,this.dispatchEvent(Is),Is.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(yr,t,ym),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(yr,vm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),g=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};sn.DEFAULT_UP=new H(0,1,0);sn.DEFAULT_MATRIX_AUTO_UPDATE=!0;sn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;Nn=new H,ci=new H,yl=new H,hi=new H,Ps=new H,Ls=new H,sf=new H,vl=new H,Ml=new H,Sl=new H,bl=new Oe,wl=new Oe,Tl=new Oe,ns=class n{constructor(t=new H,e=new H,i=new H){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Nn.subVectors(t,e),s.cross(Nn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Nn.subVectors(s,e),ci.subVectors(i,e),yl.subVectors(t,e);let o=Nn.dot(Nn),a=Nn.dot(ci),l=Nn.dot(yl),c=ci.dot(ci),h=ci.dot(yl),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-a*h)*f,g=(o*h-a*l)*f;return r.set(1-d-g,g,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,hi)===null?!1:hi.x>=0&&hi.y>=0&&hi.x+hi.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,hi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,hi.x),l.addScaledVector(o,hi.y),l.addScaledVector(a,hi.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return bl.setScalar(0),wl.setScalar(0),Tl.setScalar(0),bl.fromBufferAttribute(t,e),wl.fromBufferAttribute(t,i),Tl.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(bl,r.x),o.addScaledVector(wl,r.y),o.addScaledVector(Tl,r.z),o}static isFrontFacing(t,e,i,s){return Nn.subVectors(i,e),ci.subVectors(t,e),Nn.cross(ci).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Nn.subVectors(this.c,this.b),ci.subVectors(this.a,this.b),Nn.cross(ci).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;Ps.subVectors(s,i),Ls.subVectors(r,i),vl.subVectors(t,i);let l=Ps.dot(vl),c=Ls.dot(vl);if(l<=0&&c<=0)return e.copy(i);Ml.subVectors(t,s);let h=Ps.dot(Ml),u=Ls.dot(Ml);if(h>=0&&u<=h)return e.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(i).addScaledVector(Ps,o);Sl.subVectors(t,r);let d=Ps.dot(Sl),g=Ls.dot(Sl);if(g>=0&&d<=g)return e.copy(r);let _=d*c-l*g;if(_<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(i).addScaledVector(Ls,a);let m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return sf.subVectors(r,s),a=(u-h)/(u-h+(d-g)),e.copy(s).addScaledVector(sf,a);let p=1/(m+_+f);return o=_*p,a=f*p,e.copy(i).addScaledVector(Ps,o).addScaledVector(Ls,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ed={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Pi={h:0,s:0,l:0},yo={h:0,s:0,l:0};ge=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=En){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,we.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=we.workingColorSpace){return this.r=t,this.g=e,this.b=i,we.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=we.workingColorSpace){if(t=lm(t,1),e=Ye(e,0,1),i=Ye(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=El(o,r,t+1/3),this.g=El(o,r,t),this.b=El(o,r,t-1/3)}return we.toWorkingColorSpace(this,s),this}setStyle(t,e=En){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=En){let i=ed[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=gi(t.r),this.g=gi(t.g),this.b=gi(t.b),this}copyLinearToSRGB(t){return this.r=Vs(t.r),this.g=Vs(t.g),this.b=Vs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=En){return we.fromWorkingColorSpace(Ke.copy(this),t),Math.round(Ye(Ke.r*255,0,255))*65536+Math.round(Ye(Ke.g*255,0,255))*256+Math.round(Ye(Ke.b*255,0,255))}getHexString(t=En){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=we.workingColorSpace){we.fromWorkingColorSpace(Ke.copy(this),e);let i=Ke.r,s=Ke.g,r=Ke.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=we.workingColorSpace){return we.fromWorkingColorSpace(Ke.copy(this),e),t.r=Ke.r,t.g=Ke.g,t.b=Ke.b,t}getStyle(t=En){we.fromWorkingColorSpace(Ke.copy(this),t);let e=Ke.r,i=Ke.g,s=Ke.b;return t!==En?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Pi),this.setHSL(Pi.h+t,Pi.s+e,Pi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Pi),t.getHSL(yo);let i=cl(Pi.h,yo.h,e),s=cl(Pi.s,yo.s,e),r=cl(Pi.l,yo.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ke=new ge;ge.NAMES=ed;Sm=0,ls=class extends Oi{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Sm++}),this.uuid=Qs(),this.name="",this.blending=ks,this.side=Fi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=zl,this.blendDst=Vl,this.blendEquation=es,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ge(0,0,0),this.blendAlpha=0,this.depthFunc=Gs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=zu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=bs,this.stencilZFail=bs,this.stencilZPass=bs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==ks&&(i.blending=this.blending),this.side!==Fi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==zl&&(i.blendSrc=this.blendSrc),this.blendDst!==Vl&&(i.blendDst=this.blendDst),this.blendEquation!==es&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Gs&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==zu&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==bs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==bs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==bs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},cs=class extends ls{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zn,this.combine=lh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},ke=new H,vo=new Et,An=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Vu,this.updateRanges=[],this.gpuType=di,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)vo.fromBufferAttribute(this,e),vo.applyMatrix3(t),this.setXY(e,vo.x,vo.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)ke.fromBufferAttribute(this,e),ke.applyMatrix3(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)ke.fromBufferAttribute(this,e),ke.applyMatrix4(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)ke.fromBufferAttribute(this,e),ke.applyNormalMatrix(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)ke.fromBufferAttribute(this,e),ke.transformDirection(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=gr(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=fn(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=gr(e,this.array)),e}setX(t,e){return this.normalized&&(e=fn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=gr(e,this.array)),e}setY(t,e){return this.normalized&&(e=fn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=gr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=fn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=gr(e,this.array)),e}setW(t,e){return this.normalized&&(e=fn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=fn(e,this.array),i=fn(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=fn(e,this.array),i=fn(i,this.array),s=fn(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=fn(e,this.array),i=fn(i,this.array),s=fn(s,this.array),r=fn(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Vu&&(t.usage=this.usage),t}},Yo=class extends An{constructor(t,e,i){super(new Uint16Array(t),e,i)}},$o=class extends An{constructor(t,e,i){super(new Uint32Array(t),e,i)}},Ee=class extends An{constructor(t,e,i){super(new Float32Array(t),e,i)}},bm=0,Tn=new Be,Al=new sn,Ds=new H,vn=new as,vr=new as,Xe=new H,rn=class n extends Oi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:bm++}),this.uuid=Qs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(td(t)?$o:Yo)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new fe().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Tn.makeRotationFromQuaternion(t),this.applyMatrix4(Tn),this}rotateX(t){return Tn.makeRotationX(t),this.applyMatrix4(Tn),this}rotateY(t){return Tn.makeRotationY(t),this.applyMatrix4(Tn),this}rotateZ(t){return Tn.makeRotationZ(t),this.applyMatrix4(Tn),this}translate(t,e,i){return Tn.makeTranslation(t,e,i),this.applyMatrix4(Tn),this}scale(t,e,i){return Tn.makeScale(t,e,i),this.applyMatrix4(Tn),this}lookAt(t){return Al.lookAt(t),Al.updateMatrix(),this.applyMatrix4(Al.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ds).negate(),this.translate(Ds.x,Ds.y,Ds.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ee(i,3))}else{for(let i=0,s=e.count;i<s;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new as);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];vn.setFromBufferAttribute(r),this.morphTargetsRelative?(Xe.addVectors(this.boundingBox.min,vn.min),this.boundingBox.expandByPoint(Xe),Xe.addVectors(this.boundingBox.max,vn.max),this.boundingBox.expandByPoint(Xe)):(this.boundingBox.expandByPoint(vn.min),this.boundingBox.expandByPoint(vn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Cr);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(t){let i=this.boundingSphere.center;if(vn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];vr.setFromBufferAttribute(a),this.morphTargetsRelative?(Xe.addVectors(vn.min,vr.min),vn.expandByPoint(Xe),Xe.addVectors(vn.max,vr.max),vn.expandByPoint(Xe)):(vn.expandByPoint(vr.min),vn.expandByPoint(vr.max))}vn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)Xe.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Xe));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Xe.fromBufferAttribute(a,c),l&&(Ds.fromBufferAttribute(t,c),Xe.add(Ds)),s=Math.max(s,i.distanceToSquared(Xe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new An(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let D=0;D<i.count;D++)a[D]=new H,l[D]=new H;let c=new H,h=new H,u=new H,f=new Et,d=new Et,g=new Et,_=new H,m=new H;function p(D,E,S){c.fromBufferAttribute(i,D),h.fromBufferAttribute(i,E),u.fromBufferAttribute(i,S),f.fromBufferAttribute(r,D),d.fromBufferAttribute(r,E),g.fromBufferAttribute(r,S),h.sub(c),u.sub(c),d.sub(f),g.sub(f);let U=1/(d.x*g.y-g.x*d.y);isFinite(U)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(U),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(U),a[D].add(_),a[E].add(_),a[S].add(_),l[D].add(m),l[E].add(m),l[S].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let D=0,E=w.length;D<E;++D){let S=w[D],U=S.start,J=S.count;for(let q=U,K=U+J;q<K;q+=3)p(t.getX(q+0),t.getX(q+1),t.getX(q+2))}let y=new H,x=new H,F=new H,C=new H;function I(D){F.fromBufferAttribute(s,D),C.copy(F);let E=a[D];y.copy(E),y.sub(F.multiplyScalar(F.dot(E))).normalize(),x.crossVectors(C,E);let U=x.dot(l[D])<0?-1:1;o.setXYZW(D,y.x,y.y,y.z,U)}for(let D=0,E=w.length;D<E;++D){let S=w[D],U=S.start,J=S.count;for(let q=U,K=U+J;q<K;q+=3)I(t.getX(q+0)),I(t.getX(q+1)),I(t.getX(q+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new An(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let s=new H,r=new H,o=new H,a=new H,l=new H,c=new H,h=new H,u=new H;if(t)for(let f=0,d=t.count;f<d;f+=3){let g=t.getX(f+0),_=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,m),a.add(h),l.add(h),c.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Xe.fromBufferAttribute(t,e),Xe.normalize(),t.setXYZ(e,Xe.x,Xe.y,Xe.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),d=0,g=0;for(let _=0,m=l.length;_<m;_++){a.isInterleavedBufferAttribute?d=l[_]*a.data.stride+a.offset:d=l[_]*h;for(let p=0;p<h;p++)f[g++]=c[d++]}return new An(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=t(f,i);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},rf=new Be,Ji=new Ic,Mo=new Cr,of=new H,So=new H,bo=new H,wo=new H,Cl=new H,To=new H,af=new H,Eo=new H,$e=class extends sn{constructor(t=new rn,e=new cs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){To.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(Cl.fromBufferAttribute(u,t),o?To.addScaledVector(Cl,h):To.addScaledVector(Cl.sub(e),h))}e.add(To)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Mo.copy(i.boundingSphere),Mo.applyMatrix4(r),Ji.copy(t.ray).recast(t.near),!(Mo.containsPoint(Ji.origin)===!1&&(Ji.intersectSphere(Mo,of)===null||Ji.origin.distanceToSquared(of)>(t.far-t.near)**2))&&(rf.copy(r).invert(),Ji.copy(t.ray).applyMatrix4(rf),!(i.boundingBox!==null&&Ji.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Ji)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=f.length;g<_;g++){let m=f[g],p=o[m.materialIndex],w=Math.max(m.start,d.start),y=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let x=w,F=y;x<F;x+=3){let C=a.getX(x),I=a.getX(x+1),D=a.getX(x+2);s=Ao(this,p,t,i,c,h,u,C,I,D),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let m=g,p=_;m<p;m+=3){let w=a.getX(m),y=a.getX(m+1),x=a.getX(m+2);s=Ao(this,o,t,i,c,h,u,w,y,x),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,_=f.length;g<_;g++){let m=f[g],p=o[m.materialIndex],w=Math.max(m.start,d.start),y=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let x=w,F=y;x<F;x+=3){let C=x,I=x+1,D=x+2;s=Ao(this,p,t,i,c,h,u,C,I,D),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),_=Math.min(l.count,d.start+d.count);for(let m=g,p=_;m<p;m+=3){let w=m,y=m+1,x=m+2;s=Ao(this,o,t,i,c,h,u,w,y,x),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};kn=class n extends rn{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,d=0;g("z","y","x",-1,-1,i,e,t,o,r,0),g("z","y","x",1,-1,i,e,-t,o,r,1),g("x","z","y",1,1,t,i,e,s,o,2),g("x","z","y",1,-1,t,i,-e,s,o,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Ee(c,3)),this.setAttribute("normal",new Ee(h,3)),this.setAttribute("uv",new Ee(u,2));function g(_,m,p,w,y,x,F,C,I,D,E){let S=x/I,U=F/D,J=x/2,q=F/2,K=C/2,Z=I+1,V=D+1,P=0,N=0,et=new H;for(let ot=0;ot<V;ot++){let ut=ot*U-q;for(let bt=0;bt<Z;bt++){let qt=bt*S-J;et[_]=qt*w,et[m]=ut*y,et[p]=K,c.push(et.x,et.y,et.z),et[_]=0,et[m]=0,et[p]=C>0?1:-1,h.push(et.x,et.y,et.z),u.push(bt/I),u.push(1-ot/D),P+=1}}for(let ot=0;ot<D;ot++)for(let ut=0;ut<I;ut++){let bt=f+ut+Z*ot,qt=f+ut+Z*(ot+1),tt=f+(ut+1)+Z*(ot+1),dt=f+(ut+1)+Z*ot;l.push(bt,qt,dt),l.push(qt,tt,dt),N+=6}a.addGroup(d,N,E),d+=N,f+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};Em={clone:$s,merge:nn},Am=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Cm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Jn=class extends ls{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Am,this.fragmentShader=Cm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=$s(t.uniforms),this.uniformsGroups=Tm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},Zo=class extends sn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Be,this.projectionMatrix=new Be,this.projectionMatrixInverse=new Be,this.coordinateSystem=pi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Li=new H,lf=new Et,cf=new Et,Mn=class extends Zo{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ec*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ll*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ec*2*Math.atan(Math.tan(ll*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Li.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Li.x,Li.y).multiplyScalar(-t/Li.z),Li.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Li.x,Li.y).multiplyScalar(-t/Li.z)}getViewSize(t,e){return this.getViewBounds(t,lf,cf),e.subVectors(cf,lf)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ll*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Us=-90,Ns=1,Pc=class extends sn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Mn(Us,Ns,t,e);s.layers=this.layers,this.add(s);let r=new Mn(Us,Ns,t,e);r.layers=this.layers,this.add(r);let o=new Mn(Us,Ns,t,e);o.layers=this.layers,this.add(o);let a=new Mn(Us,Ns,t,e);a.layers=this.layers,this.add(a);let l=new Mn(Us,Ns,t,e);l.layers=this.layers,this.add(l);let c=new Mn(Us,Ns,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===pi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ho)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=_,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Jo=class extends Cn{constructor(t,e,i,s,r,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Ws,super(t,e,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Lc=class extends xi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Jo(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Yn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new kn(5,5,5),r=new Jn({name:"CubemapFromEquirect",uniforms:$s(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:dn,blending:Ui});r.uniforms.tEquirect.value=e;let o=new $e(s,r),a=e.minFilter;return e.minFilter===rs&&(e.minFilter=Yn),new Pc(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,i,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},Rl=new H,Rm=new H,Im=new fe,fi=class{constructor(t=new H(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Rl.subVectors(i,e).cross(Rm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(Rl),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Im.getNormalMatrix(t),s=this.coplanarPoint(Rl).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ki=new Cr,Co=new H,Rr=class{constructor(t=new fi,e=new fi,i=new fi,s=new fi,r=new fi,o=new fi){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=pi){let i=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],u=s[6],f=s[7],d=s[8],g=s[9],_=s[10],m=s[11],p=s[12],w=s[13],y=s[14],x=s[15];if(i[0].setComponents(l-r,f-c,m-d,x-p).normalize(),i[1].setComponents(l+r,f+c,m+d,x+p).normalize(),i[2].setComponents(l+o,f+h,m+g,x+w).normalize(),i[3].setComponents(l-o,f-h,m-g,x-w).normalize(),i[4].setComponents(l-a,f-u,m-_,x-y).normalize(),e===pi)i[5].setComponents(l+a,f+u,m+_,x+y).normalize();else if(e===Ho)i[5].setComponents(a,u,_,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ki.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ki.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ki)}intersectsSprite(t){return Ki.center.set(0,0,0),Ki.radius=.7071067811865476,Ki.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ki)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Co.x=s.normal.x>0?t.max.x:t.min.x,Co.y=s.normal.y>0?t.max.y:t.min.y,Co.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Co)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};Ko=class n extends rn{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,u=t/a,f=e/l,d=[],g=[],_=[],m=[];for(let p=0;p<h;p++){let w=p*f-o;for(let y=0;y<c;y++){let x=y*u-r;g.push(x,-w,0),_.push(0,0,1),m.push(y/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let w=0;w<a;w++){let y=w+c*p,x=w+c*(p+1),F=w+1+c*(p+1),C=w+1+c*p;d.push(y,x,C),d.push(x,F,C)}this.setIndex(d),this.setAttribute("position",new Ee(g,3)),this.setAttribute("normal",new Ee(_,3)),this.setAttribute("uv",new Ee(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},Lm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Dm=`#ifdef USE_ALPHAHASH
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
#endif`,Um=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Nm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Fm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Om=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Bm=`#ifdef USE_AOMAP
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
#endif`,km=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,zm=`#ifdef USE_BATCHING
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
#endif`,Vm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Hm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Gm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Wm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Xm=`#ifdef USE_IRIDESCENCE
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
#endif`,qm=`#ifdef USE_BUMPMAP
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
#endif`,Ym=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,$m=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Zm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Jm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Km=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Qm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,jm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,tg=`#if defined( USE_COLOR_ALPHA )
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
#endif`,eg=`#define PI 3.141592653589793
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
} // validated`,ng=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,ig=`vec3 transformedNormal = objectNormal;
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
#endif`,sg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,rg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,og=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ag=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,lg="gl_FragColor = linearToOutputTexel( gl_FragColor );",cg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,hg=`#ifdef USE_ENVMAP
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
#endif`,ug=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif

#endif`,fg=`#ifdef USE_ENVMAP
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
#endif`,dg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS

		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,pg=`#ifdef USE_ENVMAP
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
#endif`,mg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,gg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,_g=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,xg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,yg=`#ifdef USE_GRADIENTMAP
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
}`,vg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Mg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Sg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,bg=`uniform bool receiveShadow;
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
#endif`,wg=`#ifdef USE_ENVMAP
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
#endif`,Tg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Eg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ag=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Cg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Rg=`PhysicalMaterial material;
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
#endif`,Ig=`struct PhysicalMaterial {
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
}`,Pg=`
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
#endif`,Lg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Dg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ug=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ng=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Fg=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Og=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Bg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,kg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,zg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Vg=`#if defined( USE_POINTS_UV )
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
#endif`,Hg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Gg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Wg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Xg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,qg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Yg=`#ifdef USE_MORPHTARGETS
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
#endif`,$g=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Zg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Jg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Kg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,t0=`#ifdef USE_NORMALMAP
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
#endif`,e0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,n0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,i0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,s0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,r0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,o0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,a0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,l0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,c0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,h0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,u0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,f0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,d0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,p0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,m0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,g0=`float getShadowMask() {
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
}`,_0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,x0=`#ifdef USE_SKINNING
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
#endif`,y0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,v0=`#ifdef USE_SKINNING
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
#endif`,M0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,S0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,b0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,w0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,T0=`#ifdef USE_TRANSMISSION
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
#endif`,E0=`#ifdef USE_TRANSMISSION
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
#endif`,A0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,C0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,R0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,I0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,P0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,L0=`uniform sampler2D t2D;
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
}`,D0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,U0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,N0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,F0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,O0=`#include <common>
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
}`,B0=`#if DEPTH_PACKING == 3200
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
}`,k0=`#define DISTANCE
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
}`,z0=`#define DISTANCE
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
}`,V0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,H0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,G0=`uniform float scale;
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
}`,W0=`uniform vec3 diffuse;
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
}`,X0=`#include <common>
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
}`,q0=`uniform vec3 diffuse;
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
}`,Y0=`#define LAMBERT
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
}`,$0=`#define LAMBERT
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
}`,Z0=`#define MATCAP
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
}`,J0=`#define MATCAP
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
}`,K0=`#define NORMAL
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
}`,Q0=`#define NORMAL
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
}`,j0=`#define PHONG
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
}`,t_=`#define PHONG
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
}`,e_=`#define STANDARD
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
}`,n_=`#define STANDARD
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
}`,i_=`#define TOON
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
}`,s_=`#define TOON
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
}`,r_=`uniform float size;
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
}`,o_=`uniform vec3 diffuse;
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
}`,a_=`#include <common>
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
}`,l_=`uniform vec3 color;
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
}`,c_=`uniform float rotation;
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
}`,h_=`uniform vec3 diffuse;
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
}`,de={alphahash_fragment:Lm,alphahash_pars_fragment:Dm,alphamap_fragment:Um,alphamap_pars_fragment:Nm,alphatest_fragment:Fm,alphatest_pars_fragment:Om,aomap_fragment:Bm,aomap_pars_fragment:km,batching_pars_vertex:zm,batching_vertex:Vm,begin_vertex:Hm,beginnormal_vertex:Gm,bsdfs:Wm,iridescence_fragment:Xm,bumpmap_pars_fragment:qm,clipping_planes_fragment:Ym,clipping_planes_pars_fragment:$m,clipping_planes_pars_vertex:Zm,clipping_planes_vertex:Jm,color_fragment:Km,color_pars_fragment:Qm,color_pars_vertex:jm,color_vertex:tg,common:eg,cube_uv_reflection_fragment:ng,defaultnormal_vertex:ig,displacementmap_pars_vertex:sg,displacementmap_vertex:rg,emissivemap_fragment:og,emissivemap_pars_fragment:ag,colorspace_fragment:lg,colorspace_pars_fragment:cg,envmap_fragment:hg,envmap_common_pars_fragment:ug,envmap_pars_fragment:fg,envmap_pars_vertex:dg,envmap_physical_pars_fragment:wg,envmap_vertex:pg,fog_vertex:mg,fog_pars_vertex:gg,fog_fragment:_g,fog_pars_fragment:xg,gradientmap_pars_fragment:yg,lightmap_pars_fragment:vg,lights_lambert_fragment:Mg,lights_lambert_pars_fragment:Sg,lights_pars_begin:bg,lights_toon_fragment:Tg,lights_toon_pars_fragment:Eg,lights_phong_fragment:Ag,lights_phong_pars_fragment:Cg,lights_physical_fragment:Rg,lights_physical_pars_fragment:Ig,lights_fragment_begin:Pg,lights_fragment_maps:Lg,lights_fragment_end:Dg,logdepthbuf_fragment:Ug,logdepthbuf_pars_fragment:Ng,logdepthbuf_pars_vertex:Fg,logdepthbuf_vertex:Og,map_fragment:Bg,map_pars_fragment:kg,map_particle_fragment:zg,map_particle_pars_fragment:Vg,metalnessmap_fragment:Hg,metalnessmap_pars_fragment:Gg,morphinstance_vertex:Wg,morphcolor_vertex:Xg,morphnormal_vertex:qg,morphtarget_pars_vertex:Yg,morphtarget_vertex:$g,normal_fragment_begin:Zg,normal_fragment_maps:Jg,normal_pars_fragment:Kg,normal_pars_vertex:Qg,normal_vertex:jg,normalmap_pars_fragment:t0,clearcoat_normal_fragment_begin:e0,clearcoat_normal_fragment_maps:n0,clearcoat_pars_fragment:i0,iridescence_pars_fragment:s0,opaque_fragment:r0,packing:o0,premultiplied_alpha_fragment:a0,project_vertex:l0,dithering_fragment:c0,dithering_pars_fragment:h0,roughnessmap_fragment:u0,roughnessmap_pars_fragment:f0,shadowmap_pars_fragment:d0,shadowmap_pars_vertex:p0,shadowmap_vertex:m0,shadowmask_pars_fragment:g0,skinbase_vertex:_0,skinning_pars_vertex:x0,skinning_vertex:y0,skinnormal_vertex:v0,specularmap_fragment:M0,specularmap_pars_fragment:S0,tonemapping_fragment:b0,tonemapping_pars_fragment:w0,transmission_fragment:T0,transmission_pars_fragment:E0,uv_pars_fragment:A0,uv_pars_vertex:C0,uv_vertex:R0,worldpos_vertex:I0,background_vert:P0,background_frag:L0,backgroundCube_vert:D0,backgroundCube_frag:U0,cube_vert:N0,cube_frag:F0,depth_vert:O0,depth_frag:B0,distanceRGBA_vert:k0,distanceRGBA_frag:z0,equirect_vert:V0,equirect_frag:H0,linedashed_vert:G0,linedashed_frag:W0,meshbasic_vert:X0,meshbasic_frag:q0,meshlambert_vert:Y0,meshlambert_frag:$0,meshmatcap_vert:Z0,meshmatcap_frag:J0,meshnormal_vert:K0,meshnormal_frag:Q0,meshphong_vert:j0,meshphong_frag:t_,meshphysical_vert:e_,meshphysical_frag:n_,meshtoon_vert:i_,meshtoon_frag:s_,points_vert:r_,points_frag:o_,shadow_vert:a_,shadow_frag:l_,sprite_vert:c_,sprite_frag:h_},Lt={common:{diffuse:{value:new ge(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new fe},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new fe}},envmap:{envMap:{value:null},envMapRotation:{value:new fe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new fe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new fe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new fe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new fe},normalScale:{value:new Et(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new fe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new fe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new fe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new fe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ge(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ge(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0},uvTransform:{value:new fe}},sprite:{diffuse:{value:new ge(16777215)},opacity:{value:1},center:{value:new Et(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new fe},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0}}},qn={basic:{uniforms:nn([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.fog]),vertexShader:de.meshbasic_vert,fragmentShader:de.meshbasic_frag},lambert:{uniforms:nn([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,Lt.lights,{emissive:{value:new ge(0)}}]),vertexShader:de.meshlambert_vert,fragmentShader:de.meshlambert_frag},phong:{uniforms:nn([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,Lt.lights,{emissive:{value:new ge(0)},specular:{value:new ge(1118481)},shininess:{value:30}}]),vertexShader:de.meshphong_vert,fragmentShader:de.meshphong_frag},standard:{uniforms:nn([Lt.common,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.roughnessmap,Lt.metalnessmap,Lt.fog,Lt.lights,{emissive:{value:new ge(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:de.meshphysical_vert,fragmentShader:de.meshphysical_frag},toon:{uniforms:nn([Lt.common,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.gradientmap,Lt.fog,Lt.lights,{emissive:{value:new ge(0)}}]),vertexShader:de.meshtoon_vert,fragmentShader:de.meshtoon_frag},matcap:{uniforms:nn([Lt.common,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,{matcap:{value:null}}]),vertexShader:de.meshmatcap_vert,fragmentShader:de.meshmatcap_frag},points:{uniforms:nn([Lt.points,Lt.fog]),vertexShader:de.points_vert,fragmentShader:de.points_frag},dashed:{uniforms:nn([Lt.common,Lt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:de.linedashed_vert,fragmentShader:de.linedashed_frag},depth:{uniforms:nn([Lt.common,Lt.displacementmap]),vertexShader:de.depth_vert,fragmentShader:de.depth_frag},normal:{uniforms:nn([Lt.common,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,{opacity:{value:1}}]),vertexShader:de.meshnormal_vert,fragmentShader:de.meshnormal_frag},sprite:{uniforms:nn([Lt.sprite,Lt.fog]),vertexShader:de.sprite_vert,fragmentShader:de.sprite_frag},background:{uniforms:{uvTransform:{value:new fe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:de.background_vert,fragmentShader:de.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new fe}},vertexShader:de.backgroundCube_vert,fragmentShader:de.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:de.cube_vert,fragmentShader:de.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:de.equirect_vert,fragmentShader:de.equirect_frag},distanceRGBA:{uniforms:nn([Lt.common,Lt.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:de.distanceRGBA_vert,fragmentShader:de.distanceRGBA_frag},shadow:{uniforms:nn([Lt.lights,Lt.fog,{color:{value:new ge(0)},opacity:{value:1}}]),vertexShader:de.shadow_vert,fragmentShader:de.shadow_frag}};qn.physical={uniforms:nn([qn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new fe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new fe},clearcoatNormalScale:{value:new Et(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new fe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new fe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new fe},sheen:{value:0},sheenColor:{value:new ge(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new fe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new fe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new fe},transmissionSamplerSize:{value:new Et},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new fe},attenuationDistance:{value:0},attenuationColor:{value:new ge(0)},specularColor:{value:new ge(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new fe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new fe},anisotropyVector:{value:new Et},anisotropyMap:{value:null},anisotropyMapTransform:{value:new fe}}]),vertexShader:de.meshphysical_vert,fragmentShader:de.meshphysical_frag};Ro={r:0,b:0,g:0},Qi=new Zn,u_=new Be;Zs=class extends Zo{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Os=4,hf=[.125,.215,.35,.446,.526,.582],is=20,Il=new Zs,uf=new ge,Pl=null,Ll=0,Dl=0,Ul=!1,ts=(1+Math.sqrt(5))/2,Fs=1/ts,ff=[new H(-ts,Fs,0),new H(ts,Fs,0),new H(-Fs,0,ts),new H(Fs,0,ts),new H(0,ts,-Fs),new H(0,ts,Fs),new H(-1,1,-1),new H(1,1,-1),new H(-1,1,1),new H(1,1,1)],Qo=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){Pl=this._renderer.getRenderTarget(),Ll=this._renderer.getActiveCubeFace(),Dl=this._renderer.getActiveMipmapLevel(),Ul=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=mf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=pf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Pl,Ll,Dl),this._renderer.xr.enabled=Ul,t.scissorTest=!1,Io(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ws||t.mapping===Xs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Pl=this._renderer.getRenderTarget(),Ll=this._renderer.getActiveCubeFace(),Dl=this._renderer.getActiveMipmapLevel(),Ul=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Yn,minFilter:Yn,generateMipmaps:!1,type:Br,format:On,colorSpace:Ks,depthBuffer:!1},s=df(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=df(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=x_(r)),this._blurMaterial=y_(r,t,e)}return s}_compileMaterial(t){let e=new $e(this._lodPlanes[0],t);this._renderer.compile(e,Il)}_sceneToCubeUV(t,e,i,s){let a=new Mn(90,1,e,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(uf),h.toneMapping=Ni,h.autoClear=!1;let d=new cs({name:"PMREM.Background",side:dn,depthWrite:!1,depthTest:!1}),g=new $e(new kn,d),_=!1,m=t.background;m?m.isColor&&(d.color.copy(m),t.background=null,_=!0):(d.color.copy(uf),_=!0);for(let p=0;p<6;p++){let w=p%3;w===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):w===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));let y=this._cubeSize;Io(s,w*y,p>2?y:0,y,y),h.setRenderTarget(s),_&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===Ws||t.mapping===Xs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=mf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=pf());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new $e(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;Io(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,Il)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=ff[(s-r-1)%ff.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new $e(this._lodPlanes[s],c),f=c.uniforms,d=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*is-1),_=r/g,m=isFinite(r)?1+Math.floor(h*_):is;m>is&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${is}`);let p=[],w=0;for(let I=0;I<is;++I){let D=I/_,E=Math.exp(-D*D/2);p.push(E),I===0?w+=E:I<m&&(w+=2*E)}for(let I=0;I<p.length;I++)p[I]=p[I]/w;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:y}=this;f.dTheta.value=g,f.mipInt.value=y-i;let x=this._sizeLods[s],F=3*x*(s>y-Os?s-y+Os:0),C=4*(this._cubeSize-x);Io(e,F,C,3*x,2*x),l.setRenderTarget(e),l.render(u,Il)}};jo=class extends Cn{constructor(t,e,i,s,r,o,a,l,c,h=zs){if(h!==zs&&h!==Ys)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===zs&&(i=os),i===void 0&&h===Ys&&(i=qs),super(null,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Bn,this.minFilter=l!==void 0?l:Bn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},sd=new Cn,gf=new jo(1,1),rd=new Xo,od=new Rc,ad=new Jo,_f=[],xf=[],yf=new Float32Array(16),vf=new Float32Array(9),Mf=new Float32Array(4);Dc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=q_(e.type)}},Uc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=fx(e.type)}},Nc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},Nl=/(\w+)(\])?(\[|\.)?/g;Hs=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);dx(r,o,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};px=37297,mx=0;wf=new fe;Po=new H;wx=/^[ \t]*#include +<([\w\d./]+)>/gm;Tx=new Map;Ax=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;Nx=0,Oc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Bc(t),e.set(t,i)),i}},Bc=class{constructor(t){this.id=Nx++,this.code=t,this.usedTimes=0}};Hx=0;kc=class extends ls{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Qp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},zc=class extends ls{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},qx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Yx=`uniform sampler2D shadow_pass;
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
}`;Zx={[Hl]:Gl,[Wl]:Yl,[Xl]:$l,[Gs]:ql,[Gl]:Hl,[Yl]:Wl,[$l]:Xl,[ql]:Gs};Vc=class extends Mn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},mi=class extends sn{constructor(){super(),this.isGroup=!0,this.type="Group"}},ty={type:"move"},br=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new mi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new mi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new mi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let _ of t.hand.values()){let m=e.getJointPose(_,i),p=this._getHandJoint(c,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(ty)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new mi;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},ey=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ny=`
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

}`,Hc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){let s=new Cn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Jn({vertexShader:ey,fragmentShader:ny,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new $e(new Ko(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Gc=class extends Oi{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,g=null,_=new Hc,m=e.getContextAttributes(),p=null,w=null,y=[],x=[],F=new Et,C=null,I=new Mn;I.viewport=new Oe;let D=new Mn;D.viewport=new Oe;let E=[I,D],S=new Vc,U=null,J=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(tt){let dt=y[tt];return dt===void 0&&(dt=new br,y[tt]=dt),dt.getTargetRaySpace()},this.getControllerGrip=function(tt){let dt=y[tt];return dt===void 0&&(dt=new br,y[tt]=dt),dt.getGripSpace()},this.getHand=function(tt){let dt=y[tt];return dt===void 0&&(dt=new br,y[tt]=dt),dt.getHandSpace()};function q(tt){let dt=x.indexOf(tt.inputSource);if(dt===-1)return;let Nt=y[dt];Nt!==void 0&&(Nt.update(tt.inputSource,tt.frame,c||o),Nt.dispatchEvent({type:tt.type,data:tt.inputSource}))}function K(){s.removeEventListener("select",q),s.removeEventListener("selectstart",q),s.removeEventListener("selectend",q),s.removeEventListener("squeeze",q),s.removeEventListener("squeezestart",q),s.removeEventListener("squeezeend",q),s.removeEventListener("end",K),s.removeEventListener("inputsourceschange",Z);for(let tt=0;tt<y.length;tt++){let dt=x[tt];dt!==null&&(x[tt]=null,y[tt].disconnect(dt))}U=null,J=null,_.reset(),t.setRenderTarget(p),d=null,f=null,u=null,s=null,w=null,qt.stop(),i.isPresenting=!1,t.setPixelRatio(C),t.setSize(F.width,F.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(tt){r=tt,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(tt){a=tt,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(tt){c=tt},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(tt){if(s=tt,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",q),s.addEventListener("selectstart",q),s.addEventListener("selectend",q),s.addEventListener("squeeze",q),s.addEventListener("squeezestart",q),s.addEventListener("squeezeend",q),s.addEventListener("end",K),s.addEventListener("inputsourceschange",Z),m.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(F),s.renderState.layers===void 0){let dt={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,dt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),w=new xi(d.framebufferWidth,d.framebufferHeight,{format:On,type:_i,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let dt=null,Nt=null,gt=null;m.depth&&(gt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,dt=m.stencil?Ys:zs,Nt=m.stencil?qs:os);let kt={colorFormat:e.RGBA8,depthFormat:gt,scaleFactor:r};u=new XRWebGLBinding(s,e),f=u.createProjectionLayer(kt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),w=new xi(f.textureWidth,f.textureHeight,{format:On,type:_i,depthTexture:new jo(f.textureWidth,f.textureHeight,Nt,void 0,void 0,void 0,void 0,void 0,void 0,dt),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),qt.setContext(s),qt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function Z(tt){for(let dt=0;dt<tt.removed.length;dt++){let Nt=tt.removed[dt],gt=x.indexOf(Nt);gt>=0&&(x[gt]=null,y[gt].disconnect(Nt))}for(let dt=0;dt<tt.added.length;dt++){let Nt=tt.added[dt],gt=x.indexOf(Nt);if(gt===-1){for(let ne=0;ne<y.length;ne++)if(ne>=x.length){x.push(Nt),gt=ne;break}else if(x[ne]===null){x[ne]=Nt,gt=ne;break}if(gt===-1)break}let kt=y[gt];kt&&kt.connect(Nt)}}let V=new H,P=new H;function N(tt,dt,Nt){V.setFromMatrixPosition(dt.matrixWorld),P.setFromMatrixPosition(Nt.matrixWorld);let gt=V.distanceTo(P),kt=dt.projectionMatrix.elements,ne=Nt.projectionMatrix.elements,ee=kt[14]/(kt[10]-1),ue=kt[14]/(kt[10]+1),ft=(kt[9]+1)/kt[5],St=(kt[9]-1)/kt[5],R=(kt[8]-1)/kt[0],Qt=(ne[8]+1)/ne[0],mt=ee*R,zt=ee*Qt,at=gt/(-R+Qt),Ft=at*-R;if(dt.matrixWorld.decompose(tt.position,tt.quaternion,tt.scale),tt.translateX(Ft),tt.translateZ(at),tt.matrixWorld.compose(tt.position,tt.quaternion,tt.scale),tt.matrixWorldInverse.copy(tt.matrixWorld).invert(),kt[10]===-1)tt.projectionMatrix.copy(dt.projectionMatrix),tt.projectionMatrixInverse.copy(dt.projectionMatrixInverse);else{let ct=ee+at,A=ue+at,v=mt-Ft,Y=zt+(gt-Ft),st=ft*ue/A*ct,lt=St*ue/A*ct;tt.projectionMatrix.makePerspective(v,Y,st,lt,ct,A),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert()}}function et(tt,dt){dt===null?tt.matrixWorld.copy(tt.matrix):tt.matrixWorld.multiplyMatrices(dt.matrixWorld,tt.matrix),tt.matrixWorldInverse.copy(tt.matrixWorld).invert()}this.updateCamera=function(tt){if(s===null)return;let dt=tt.near,Nt=tt.far;_.texture!==null&&(_.depthNear>0&&(dt=_.depthNear),_.depthFar>0&&(Nt=_.depthFar)),S.near=D.near=I.near=dt,S.far=D.far=I.far=Nt,(U!==S.near||J!==S.far)&&(s.updateRenderState({depthNear:S.near,depthFar:S.far}),U=S.near,J=S.far),I.layers.mask=tt.layers.mask|2,D.layers.mask=tt.layers.mask|4,S.layers.mask=I.layers.mask|D.layers.mask;let gt=tt.parent,kt=S.cameras;et(S,gt);for(let ne=0;ne<kt.length;ne++)et(kt[ne],gt);kt.length===2?N(S,I,D):S.projectionMatrix.copy(I.projectionMatrix),ot(tt,S,gt)};function ot(tt,dt,Nt){Nt===null?tt.matrix.copy(dt.matrixWorld):(tt.matrix.copy(Nt.matrixWorld),tt.matrix.invert(),tt.matrix.multiply(dt.matrixWorld)),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.updateMatrixWorld(!0),tt.projectionMatrix.copy(dt.projectionMatrix),tt.projectionMatrixInverse.copy(dt.projectionMatrixInverse),tt.isPerspectiveCamera&&(tt.fov=Ec*2*Math.atan(1/tt.projectionMatrix.elements[5]),tt.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(tt){l=tt,f!==null&&(f.fixedFoveation=tt),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=tt)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(S)};let ut=null;function bt(tt,dt){if(h=dt.getViewerPose(c||o),g=dt,h!==null){let Nt=h.views;d!==null&&(t.setRenderTargetFramebuffer(w,d.framebuffer),t.setRenderTarget(w));let gt=!1;Nt.length!==S.cameras.length&&(S.cameras.length=0,gt=!0);for(let ne=0;ne<Nt.length;ne++){let ee=Nt[ne],ue=null;if(d!==null)ue=d.getViewport(ee);else{let St=u.getViewSubImage(f,ee);ue=St.viewport,ne===0&&(t.setRenderTargetTextures(w,St.colorTexture,f.ignoreDepthValues?void 0:St.depthStencilTexture),t.setRenderTarget(w))}let ft=E[ne];ft===void 0&&(ft=new Mn,ft.layers.enable(ne),ft.viewport=new Oe,E[ne]=ft),ft.matrix.fromArray(ee.transform.matrix),ft.matrix.decompose(ft.position,ft.quaternion,ft.scale),ft.projectionMatrix.fromArray(ee.projectionMatrix),ft.projectionMatrixInverse.copy(ft.projectionMatrix).invert(),ft.viewport.set(ue.x,ue.y,ue.width,ue.height),ne===0&&(S.matrix.copy(ft.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),gt===!0&&S.cameras.push(ft)}let kt=s.enabledFeatures;if(kt&&kt.includes("depth-sensing")){let ne=u.getDepthInformation(Nt[0]);ne&&ne.isValid&&ne.texture&&_.init(t,ne,s.renderState)}}for(let Nt=0;Nt<y.length;Nt++){let gt=x[Nt],kt=y[Nt];gt!==null&&kt!==void 0&&kt.update(gt,dt,c||o)}ut&&ut(tt,dt),dt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:dt}),g=null}let qt=new id;qt.setAnimationLoop(bt),this.setAnimationLoop=function(tt){ut=tt},this.dispose=function(){}}},ji=new Zn,iy=new Be;ta=class{constructor(t={}){let{canvas:e=cm(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;let g=new Uint32Array(4),_=new Int32Array(4),m=null,p=null,w=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=En,this.toneMapping=Ni,this.toneMappingExposure=1;let x=this,F=!1,C=0,I=0,D=null,E=-1,S=null,U=new Oe,J=new Oe,q=null,K=new ge(0),Z=0,V=e.width,P=e.height,N=1,et=null,ot=null,ut=new Oe(0,0,V,P),bt=new Oe(0,0,V,P),qt=!1,tt=new Rr,dt=!1,Nt=!1,gt=new Be,kt=new Be,ne=new H,ee=new Oe,ue={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ft=!1;function St(){return D===null?N:1}let R=i;function Qt(b,W){return e.getContext(b,W)}try{let b={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",ht,!1),e.addEventListener("webglcontextrestored",At,!1),e.addEventListener("webglcontextcreationerror",Dt,!1),R===null){let W="webgl2";if(R=Qt(W,b),R===null)throw Qt(W)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let mt,zt,at,Ft,ct,A,v,Y,st,lt,rt,Vt,Pt,Ot,he,yt,nt,wt,se,Gt,me,oe,Se,z;function Tt(){mt=new M_(R),mt.init(),oe=new jx(R,mt),zt=new m_(R,mt,t,oe),at=new Jx(R,mt),zt.reverseDepthBuffer&&f&&at.buffers.depth.setReversed(!0),Ft=new w_(R),ct=new Ox,A=new Qx(R,mt,at,ct,zt,oe,Ft),v=new __(x),Y=new v_(x),st=new Pm(R),Se=new d_(R,st),lt=new S_(R,st,Ft,Se),rt=new E_(R,lt,st,Ft),se=new T_(R,zt,A),yt=new g_(ct),Vt=new Fx(x,v,Y,mt,zt,Se,yt),Pt=new sy(x,ct),Ot=new kx,he=new Xx(mt),wt=new f_(x,v,Y,at,rt,d,l),nt=new $x(x,rt,zt),z=new ry(R,Ft,zt,at),Gt=new p_(R,mt,Ft),me=new b_(R,mt,Ft),Ft.programs=Vt.programs,x.capabilities=zt,x.extensions=mt,x.properties=ct,x.renderLists=Ot,x.shadowMap=nt,x.state=at,x.info=Ft}Tt();let it=new Gc(x,R);this.xr=it,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let b=mt.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=mt.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return N},this.setPixelRatio=function(b){b!==void 0&&(N=b,this.setSize(V,P,!1))},this.getSize=function(b){return b.set(V,P)},this.setSize=function(b,W,Q=!0){if(it.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}V=b,P=W,e.width=Math.floor(b*N),e.height=Math.floor(W*N),Q===!0&&(e.style.width=b+"px",e.style.height=W+"px"),this.setViewport(0,0,b,W)},this.getDrawingBufferSize=function(b){return b.set(V*N,P*N).floor()},this.setDrawingBufferSize=function(b,W,Q){V=b,P=W,N=Q,e.width=Math.floor(b*Q),e.height=Math.floor(W*Q),this.setViewport(0,0,b,W)},this.getCurrentViewport=function(b){return b.copy(U)},this.getViewport=function(b){return b.copy(ut)},this.setViewport=function(b,W,Q,j){b.isVector4?ut.set(b.x,b.y,b.z,b.w):ut.set(b,W,Q,j),at.viewport(U.copy(ut).multiplyScalar(N).round())},this.getScissor=function(b){return b.copy(bt)},this.setScissor=function(b,W,Q,j){b.isVector4?bt.set(b.x,b.y,b.z,b.w):bt.set(b,W,Q,j),at.scissor(J.copy(bt).multiplyScalar(N).round())},this.getScissorTest=function(){return qt},this.setScissorTest=function(b){at.setScissorTest(qt=b)},this.setOpaqueSort=function(b){et=b},this.setTransparentSort=function(b){ot=b},this.getClearColor=function(b){return b.copy(wt.getClearColor())},this.setClearColor=function(){wt.setClearColor.apply(wt,arguments)},this.getClearAlpha=function(){return wt.getClearAlpha()},this.setClearAlpha=function(){wt.setClearAlpha.apply(wt,arguments)},this.clear=function(b=!0,W=!0,Q=!0){let j=0;if(b){let X=!1;if(D!==null){let vt=D.texture.format;X=vt===ph||vt===dh||vt===fh}if(X){let vt=D.texture.type,Ut=vt===_i||vt===os||vt===Ar||vt===qs||vt===hh||vt===uh,Zt=wt.getClearColor(),jt=wt.getClearAlpha(),ae=Zt.r,ie=Zt.g,Yt=Zt.b;Ut?(g[0]=ae,g[1]=ie,g[2]=Yt,g[3]=jt,R.clearBufferuiv(R.COLOR,0,g)):(_[0]=ae,_[1]=ie,_[2]=Yt,_[3]=jt,R.clearBufferiv(R.COLOR,0,_))}else j|=R.COLOR_BUFFER_BIT}W&&(j|=R.DEPTH_BUFFER_BIT),Q&&(j|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),R.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ht,!1),e.removeEventListener("webglcontextrestored",At,!1),e.removeEventListener("webglcontextcreationerror",Dt,!1),Ot.dispose(),he.dispose(),ct.dispose(),v.dispose(),Y.dispose(),rt.dispose(),Se.dispose(),z.dispose(),Vt.dispose(),it.dispose(),it.removeEventListener("sessionstart",Ge),it.removeEventListener("sessionend",Vi),Sn.stop()};function ht(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),F=!0}function At(){console.log("THREE.WebGLRenderer: Context Restored."),F=!1;let b=Ft.autoReset,W=nt.enabled,Q=nt.autoUpdate,j=nt.needsUpdate,X=nt.type;Tt(),Ft.autoReset=b,nt.enabled=W,nt.autoUpdate=Q,nt.needsUpdate=j,nt.type=X}function Dt(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function re(b){let W=b.target;W.removeEventListener("dispose",re),Pe(W)}function Pe(b){He(b),ct.remove(b)}function He(b){let W=ct.get(b).programs;W!==void 0&&(W.forEach(function(Q){Vt.releaseProgram(Q)}),b.isShaderMaterial&&Vt.releaseShaderCache(b))}this.renderBufferDirect=function(b,W,Q,j,X,vt){W===null&&(W=ue);let Ut=X.isMesh&&X.matrixWorld.determinant()<0,Zt=gs(b,W,Q,j,X);at.setMaterial(j,Ut);let jt=Q.index,ae=1;if(j.wireframe===!0){if(jt=lt.getWireframeAttribute(Q),jt===void 0)return;ae=2}let ie=Q.drawRange,Yt=Q.attributes.position,xe=ie.start*ae,Ae=(ie.start+ie.count)*ae;vt!==null&&(xe=Math.max(xe,vt.start*ae),Ae=Math.min(Ae,(vt.start+vt.count)*ae)),jt!==null?(xe=Math.max(xe,0),Ae=Math.min(Ae,jt.count)):Yt!=null&&(xe=Math.max(xe,0),Ae=Math.min(Ae,Yt.count));let Ie=Ae-xe;if(Ie<0||Ie===1/0)return;Se.setup(X,j,Zt,Q,jt);let qe,ye=Gt;if(jt!==null&&(qe=st.get(jt),ye=me,ye.setIndex(qe)),X.isMesh)j.wireframe===!0?(at.setLineWidth(j.wireframeLinewidth*St()),ye.setMode(R.LINES)):ye.setMode(R.TRIANGLES);else if(X.isLine){let te=j.linewidth;te===void 0&&(te=1),at.setLineWidth(te*St()),X.isLineSegments?ye.setMode(R.LINES):X.isLineLoop?ye.setMode(R.LINE_LOOP):ye.setMode(R.LINE_STRIP)}else X.isPoints?ye.setMode(R.POINTS):X.isSprite&&ye.setMode(R.TRIANGLES);if(X.isBatchedMesh)if(X._multiDrawInstances!==null)ye.renderMultiDrawInstances(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount,X._multiDrawInstances);else if(mt.get("WEBGL_multi_draw"))ye.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let te=X._multiDrawStarts,je=X._multiDrawCounts,ve=X._multiDrawCount,gn=jt?st.get(jt).bytesPerElement:1,Si=ct.get(j).currentProgram.getUniforms();for(let tn=0;tn<ve;tn++)Si.setValue(R,"_gl_DrawID",tn),ye.render(te[tn]/gn,je[tn])}else if(X.isInstancedMesh)ye.renderInstances(xe,Ie,X.count);else if(Q.isInstancedBufferGeometry){let te=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,je=Math.min(Q.instanceCount,te);ye.renderInstances(xe,Ie,je)}else ye.render(xe,Ie)};function Te(b,W,Q){b.transparent===!0&&b.side===Fn&&b.forceSinglePass===!1?(b.side=dn,b.needsUpdate=!0,Hi(b,W,Q),b.side=Fi,b.needsUpdate=!0,Hi(b,W,Q),b.side=Fn):Hi(b,W,Q)}this.compile=function(b,W,Q=null){Q===null&&(Q=b),p=he.get(Q),p.init(W),y.push(p),Q.traverseVisible(function(X){X.isLight&&X.layers.test(W.layers)&&(p.pushLight(X),X.castShadow&&p.pushShadow(X))}),b!==Q&&b.traverseVisible(function(X){X.isLight&&X.layers.test(W.layers)&&(p.pushLight(X),X.castShadow&&p.pushShadow(X))}),p.setupLights();let j=new Set;return b.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let vt=X.material;if(vt)if(Array.isArray(vt))for(let Ut=0;Ut<vt.length;Ut++){let Zt=vt[Ut];Te(Zt,Q,X),j.add(Zt)}else Te(vt,Q,X),j.add(vt)}),y.pop(),p=null,j},this.compileAsync=function(b,W,Q=null){let j=this.compile(b,W,Q);return new Promise(X=>{function vt(){if(j.forEach(function(Ut){ct.get(Ut).currentProgram.isReady()&&j.delete(Ut)}),j.size===0){X(b);return}setTimeout(vt,10)}mt.get("KHR_parallel_shader_compile")!==null?vt():setTimeout(vt,10)})};let Qe=null;function pn(b){Qe&&Qe(b)}function Ge(){Sn.stop()}function Vi(){Sn.start()}let Sn=new id;Sn.setAnimationLoop(pn),typeof self<"u"&&Sn.setContext(self),this.setAnimationLoop=function(b){Qe=b,it.setAnimationLoop(b),b===null?Sn.stop():Sn.start()},it.addEventListener("sessionstart",Ge),it.addEventListener("sessionend",Vi),this.render=function(b,W){if(W!==void 0&&W.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),it.enabled===!0&&it.isPresenting===!0&&(it.cameraAutoUpdate===!0&&it.updateCamera(W),W=it.getCamera()),b.isScene===!0&&b.onBeforeRender(x,b,W,D),p=he.get(b,y.length),p.init(W),y.push(p),kt.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),tt.setFromProjectionMatrix(kt),Nt=this.localClippingEnabled,dt=yt.init(this.clippingPlanes,Nt),m=Ot.get(b,w.length),m.init(),w.push(m),it.enabled===!0&&it.isPresenting===!0){let vt=x.xr.getDepthSensingMesh();vt!==null&&vi(vt,W,-1/0,x.sortObjects)}vi(b,W,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(et,ot),ft=it.enabled===!1||it.isPresenting===!1||it.hasDepthSensing()===!1,ft&&wt.addToRenderList(m,b),this.info.render.frame++,dt===!0&&yt.beginShadows();let Q=p.state.shadowsArray;nt.render(Q,b,W),dt===!0&&yt.endShadows(),this.info.autoReset===!0&&this.info.reset();let j=m.opaque,X=m.transmissive;if(p.setupLights(),W.isArrayCamera){let vt=W.cameras;if(X.length>0)for(let Ut=0,Zt=vt.length;Ut<Zt;Ut++){let jt=vt[Ut];Qn(j,X,b,jt)}ft&&wt.render(b);for(let Ut=0,Zt=vt.length;Ut<Zt;Ut++){let jt=vt[Ut];sr(m,b,jt,jt.viewport)}}else X.length>0&&Qn(j,X,b,W),ft&&wt.render(b),sr(m,b,W);D!==null&&(A.updateMultisampleRenderTarget(D),A.updateRenderTargetMipmap(D)),b.isScene===!0&&b.onAfterRender(x,b,W),Se.resetDefaultState(),E=-1,S=null,y.pop(),y.length>0?(p=y[y.length-1],dt===!0&&yt.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,w.pop(),w.length>0?m=w[w.length-1]:m=null};function vi(b,W,Q,j){if(b.visible===!1)return;if(b.layers.test(W.layers)){if(b.isGroup)Q=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(W);else if(b.isLight)p.pushLight(b),b.castShadow&&p.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||tt.intersectsSprite(b)){j&&ee.setFromMatrixPosition(b.matrixWorld).applyMatrix4(kt);let Ut=rt.update(b),Zt=b.material;Zt.visible&&m.push(b,Ut,Zt,Q,ee.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||tt.intersectsObject(b))){let Ut=rt.update(b),Zt=b.material;if(j&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),ee.copy(b.boundingSphere.center)):(Ut.boundingSphere===null&&Ut.computeBoundingSphere(),ee.copy(Ut.boundingSphere.center)),ee.applyMatrix4(b.matrixWorld).applyMatrix4(kt)),Array.isArray(Zt)){let jt=Ut.groups;for(let ae=0,ie=jt.length;ae<ie;ae++){let Yt=jt[ae],xe=Zt[Yt.materialIndex];xe&&xe.visible&&m.push(b,Ut,xe,Q,ee.z,Yt)}}else Zt.visible&&m.push(b,Ut,Zt,Q,ee.z,null)}}let vt=b.children;for(let Ut=0,Zt=vt.length;Ut<Zt;Ut++)vi(vt[Ut],W,Q,j)}function sr(b,W,Q,j){let X=b.opaque,vt=b.transmissive,Ut=b.transparent;p.setupLightsView(Q),dt===!0&&yt.setGlobalState(x.clippingPlanes,Q),j&&at.viewport(U.copy(j)),X.length>0&&Mi(X,W,Q),vt.length>0&&Mi(vt,W,Q),Ut.length>0&&Mi(Ut,W,Q),at.buffers.depth.setTest(!0),at.buffers.depth.setMask(!0),at.buffers.color.setMask(!0),at.setPolygonOffset(!1)}function Qn(b,W,Q,j){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[j.id]===void 0&&(p.state.transmissionRenderTarget[j.id]=new xi(1,1,{generateMipmaps:!0,type:mt.has("EXT_color_buffer_half_float")||mt.has("EXT_color_buffer_float")?Br:_i,minFilter:rs,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:we.workingColorSpace}));let vt=p.state.transmissionRenderTarget[j.id],Ut=j.viewport||U;vt.setSize(Ut.z,Ut.w);let Zt=x.getRenderTarget();x.setRenderTarget(vt),x.getClearColor(K),Z=x.getClearAlpha(),Z<1&&x.setClearColor(16777215,.5),x.clear(),ft&&wt.render(Q);let jt=x.toneMapping;x.toneMapping=Ni;let ae=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),p.setupLightsView(j),dt===!0&&yt.setGlobalState(x.clippingPlanes,j),Mi(b,Q,j),A.updateMultisampleRenderTarget(vt),A.updateRenderTargetMipmap(vt),mt.has("WEBGL_multisampled_render_to_texture")===!1){let ie=!1;for(let Yt=0,xe=W.length;Yt<xe;Yt++){let Ae=W[Yt],Ie=Ae.object,qe=Ae.geometry,ye=Ae.material,te=Ae.group;if(ye.side===Fn&&Ie.layers.test(j.layers)){let je=ye.side;ye.side=dn,ye.needsUpdate=!0,mn(Ie,Q,j,qe,ye,te),ye.side=je,ye.needsUpdate=!0,ie=!0}}ie===!0&&(A.updateMultisampleRenderTarget(vt),A.updateRenderTargetMipmap(vt))}x.setRenderTarget(Zt),x.setClearColor(K,Z),ae!==void 0&&(j.viewport=ae),x.toneMapping=jt}function Mi(b,W,Q){let j=W.isScene===!0?W.overrideMaterial:null;for(let X=0,vt=b.length;X<vt;X++){let Ut=b[X],Zt=Ut.object,jt=Ut.geometry,ae=j===null?Ut.material:j,ie=Ut.group;Zt.layers.test(Q.layers)&&mn(Zt,W,Q,jt,ae,ie)}}function mn(b,W,Q,j,X,vt){b.onBeforeRender(x,W,Q,j,X,vt),b.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),X.onBeforeRender(x,W,Q,j,b,vt),X.transparent===!0&&X.side===Fn&&X.forceSinglePass===!1?(X.side=dn,X.needsUpdate=!0,x.renderBufferDirect(Q,W,j,X,b,vt),X.side=Fi,X.needsUpdate=!0,x.renderBufferDirect(Q,W,j,X,b,vt),X.side=Fn):x.renderBufferDirect(Q,W,j,X,b,vt),b.onAfterRender(x,W,Q,j,X,vt)}function Hi(b,W,Q){W.isScene!==!0&&(W=ue);let j=ct.get(b),X=p.state.lights,vt=p.state.shadowsArray,Ut=X.state.version,Zt=Vt.getParameters(b,X.state,vt,W,Q),jt=Vt.getProgramCacheKey(Zt),ae=j.programs;j.environment=b.isMeshStandardMaterial?W.environment:null,j.fog=W.fog,j.envMap=(b.isMeshStandardMaterial?Y:v).get(b.envMap||j.environment),j.envMapRotation=j.environment!==null&&b.envMap===null?W.environmentRotation:b.envMapRotation,ae===void 0&&(b.addEventListener("dispose",re),ae=new Map,j.programs=ae);let ie=ae.get(jt);if(ie!==void 0){if(j.currentProgram===ie&&j.lightsStateVersion===Ut)return on(b,Zt),ie}else Zt.uniforms=Vt.getUniforms(b),b.onBeforeCompile(Zt,x),ie=Vt.acquireProgram(Zt,jt),ae.set(jt,ie),j.uniforms=Zt.uniforms;let Yt=j.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Yt.clippingPlanes=yt.uniform),on(b,Zt),j.needsLights=Ln(b),j.lightsStateVersion=Ut,j.needsLights&&(Yt.ambientLightColor.value=X.state.ambient,Yt.lightProbe.value=X.state.probe,Yt.directionalLights.value=X.state.directional,Yt.directionalLightShadows.value=X.state.directionalShadow,Yt.spotLights.value=X.state.spot,Yt.spotLightShadows.value=X.state.spotShadow,Yt.rectAreaLights.value=X.state.rectArea,Yt.ltc_1.value=X.state.rectAreaLTC1,Yt.ltc_2.value=X.state.rectAreaLTC2,Yt.pointLights.value=X.state.point,Yt.pointLightShadows.value=X.state.pointShadow,Yt.hemisphereLights.value=X.state.hemi,Yt.directionalShadowMap.value=X.state.directionalShadowMap,Yt.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Yt.spotShadowMap.value=X.state.spotShadowMap,Yt.spotLightMatrix.value=X.state.spotLightMatrix,Yt.spotLightMap.value=X.state.spotLightMap,Yt.pointShadowMap.value=X.state.pointShadowMap,Yt.pointShadowMatrix.value=X.state.pointShadowMatrix),j.currentProgram=ie,j.uniformsList=null,ie}function ms(b){if(b.uniformsList===null){let W=b.currentProgram.getUniforms();b.uniformsList=Hs.seqWithValue(W.seq,b.uniforms)}return b.uniformsList}function on(b,W){let Q=ct.get(b);Q.outputColorSpace=W.outputColorSpace,Q.batching=W.batching,Q.batchingColor=W.batchingColor,Q.instancing=W.instancing,Q.instancingColor=W.instancingColor,Q.instancingMorph=W.instancingMorph,Q.skinning=W.skinning,Q.morphTargets=W.morphTargets,Q.morphNormals=W.morphNormals,Q.morphColors=W.morphColors,Q.morphTargetsCount=W.morphTargetsCount,Q.numClippingPlanes=W.numClippingPlanes,Q.numIntersection=W.numClipIntersection,Q.vertexAlphas=W.vertexAlphas,Q.vertexTangents=W.vertexTangents,Q.toneMapping=W.toneMapping}function gs(b,W,Q,j,X){W.isScene!==!0&&(W=ue),A.resetTextureUnits();let vt=W.fog,Ut=j.isMeshStandardMaterial?W.environment:null,Zt=D===null?x.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:Ks,jt=(j.isMeshStandardMaterial?Y:v).get(j.envMap||Ut),ae=j.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,ie=!!Q.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),Yt=!!Q.morphAttributes.position,xe=!!Q.morphAttributes.normal,Ae=!!Q.morphAttributes.color,Ie=Ni;j.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(Ie=x.toneMapping);let qe=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,ye=qe!==void 0?qe.length:0,te=ct.get(j),je=p.state.lights;if(dt===!0&&(Nt===!0||b!==S)){let be=b===S&&j.id===E;yt.setState(j,b,be)}let ve=!1;j.version===te.__version?(te.needsLights&&te.lightsStateVersion!==je.state.version||te.outputColorSpace!==Zt||X.isBatchedMesh&&te.batching===!1||!X.isBatchedMesh&&te.batching===!0||X.isBatchedMesh&&te.batchingColor===!0&&X.colorTexture===null||X.isBatchedMesh&&te.batchingColor===!1&&X.colorTexture!==null||X.isInstancedMesh&&te.instancing===!1||!X.isInstancedMesh&&te.instancing===!0||X.isSkinnedMesh&&te.skinning===!1||!X.isSkinnedMesh&&te.skinning===!0||X.isInstancedMesh&&te.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&te.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&te.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&te.instancingMorph===!1&&X.morphTexture!==null||te.envMap!==jt||j.fog===!0&&te.fog!==vt||te.numClippingPlanes!==void 0&&(te.numClippingPlanes!==yt.numPlanes||te.numIntersection!==yt.numIntersection)||te.vertexAlphas!==ae||te.vertexTangents!==ie||te.morphTargets!==Yt||te.morphNormals!==xe||te.morphColors!==Ae||te.toneMapping!==Ie||te.morphTargetsCount!==ye)&&(ve=!0):(ve=!0,te.__version=j.version);let gn=te.currentProgram;ve===!0&&(gn=Hi(j,W,X));let Si=!1,tn=!1,Gi=!1,pe=gn.getUniforms(),_n=te.uniforms;if(at.useProgram(gn.program)&&(Si=!0,tn=!0,Gi=!0),j.id!==E&&(E=j.id,tn=!0),Si||S!==b){at.buffers.depth.getReversed()?(gt.copy(b.projectionMatrix),um(gt),fm(gt),pe.setValue(R,"projectionMatrix",gt)):pe.setValue(R,"projectionMatrix",b.projectionMatrix),pe.setValue(R,"viewMatrix",b.matrixWorldInverse);let en=pe.map.cameraPosition;en!==void 0&&en.setValue(R,ne.setFromMatrixPosition(b.matrixWorld)),zt.logarithmicDepthBuffer&&pe.setValue(R,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&pe.setValue(R,"isOrthographic",b.isOrthographicCamera===!0),S!==b&&(S=b,tn=!0,Gi=!0)}if(X.isSkinnedMesh){pe.setOptional(R,X,"bindMatrix"),pe.setOptional(R,X,"bindMatrixInverse");let be=X.skeleton;be&&(be.boneTexture===null&&be.computeBoneTexture(),pe.setValue(R,"boneTexture",be.boneTexture,A))}X.isBatchedMesh&&(pe.setOptional(R,X,"batchingTexture"),pe.setValue(R,"batchingTexture",X._matricesTexture,A),pe.setOptional(R,X,"batchingIdTexture"),pe.setValue(R,"batchingIdTexture",X._indirectTexture,A),pe.setOptional(R,X,"batchingColorTexture"),X._colorsTexture!==null&&pe.setValue(R,"batchingColorTexture",X._colorsTexture,A));let Wi=Q.morphAttributes;if((Wi.position!==void 0||Wi.normal!==void 0||Wi.color!==void 0)&&se.update(X,Q,gn),(tn||te.receiveShadow!==X.receiveShadow)&&(te.receiveShadow=X.receiveShadow,pe.setValue(R,"receiveShadow",X.receiveShadow)),j.isMeshGouraudMaterial&&j.envMap!==null&&(_n.envMap.value=jt,_n.flipEnvMap.value=jt.isCubeTexture&&jt.isRenderTargetTexture===!1?-1:1),j.isMeshStandardMaterial&&j.envMap===null&&W.environment!==null&&(_n.envMapIntensity.value=W.environmentIntensity),tn&&(pe.setValue(R,"toneMappingExposure",x.toneMappingExposure),te.needsLights&&jn(_n,Gi),vt&&j.fog===!0&&Pt.refreshFogUniforms(_n,vt),Pt.refreshMaterialUniforms(_n,j,N,P,p.state.transmissionRenderTarget[b.id]),Hs.upload(R,ms(te),_n,A)),j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(Hs.upload(R,ms(te),_n,A),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&pe.setValue(R,"center",X.center),pe.setValue(R,"modelViewMatrix",X.modelViewMatrix),pe.setValue(R,"normalMatrix",X.normalMatrix),pe.setValue(R,"modelMatrix",X.matrixWorld),j.isShaderMaterial||j.isRawShaderMaterial){let be=j.uniformsGroups;for(let en=0,an=be.length;en<an;en++){let qr=be[en];z.update(qr,gn),z.bind(qr,gn)}}return gn}function jn(b,W){b.ambientLightColor.needsUpdate=W,b.lightProbe.needsUpdate=W,b.directionalLights.needsUpdate=W,b.directionalLightShadows.needsUpdate=W,b.pointLights.needsUpdate=W,b.pointLightShadows.needsUpdate=W,b.spotLights.needsUpdate=W,b.spotLightShadows.needsUpdate=W,b.rectAreaLights.needsUpdate=W,b.hemisphereLights.needsUpdate=W}function Ln(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(b,W,Q){ct.get(b.texture).__webglTexture=W,ct.get(b.depthTexture).__webglTexture=Q;let j=ct.get(b);j.__hasExternalTextures=!0,j.__autoAllocateDepthBuffer=Q===void 0,j.__autoAllocateDepthBuffer||mt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),j.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(b,W){let Q=ct.get(b);Q.__webglFramebuffer=W,Q.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(b,W=0,Q=0){D=b,C=W,I=Q;let j=!0,X=null,vt=!1,Ut=!1;if(b){let jt=ct.get(b);if(jt.__useDefaultFramebuffer!==void 0)at.bindFramebuffer(R.FRAMEBUFFER,null),j=!1;else if(jt.__webglFramebuffer===void 0)A.setupRenderTarget(b);else if(jt.__hasExternalTextures)A.rebindTextures(b,ct.get(b.texture).__webglTexture,ct.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let Yt=b.depthTexture;if(jt.__boundDepthTexture!==Yt){if(Yt!==null&&ct.has(Yt)&&(b.width!==Yt.image.width||b.height!==Yt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");A.setupDepthRenderbuffer(b)}}let ae=b.texture;(ae.isData3DTexture||ae.isDataArrayTexture||ae.isCompressedArrayTexture)&&(Ut=!0);let ie=ct.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(ie[W])?X=ie[W][Q]:X=ie[W],vt=!0):b.samples>0&&A.useMultisampledRTT(b)===!1?X=ct.get(b).__webglMultisampledFramebuffer:Array.isArray(ie)?X=ie[Q]:X=ie,U.copy(b.viewport),J.copy(b.scissor),q=b.scissorTest}else U.copy(ut).multiplyScalar(N).floor(),J.copy(bt).multiplyScalar(N).floor(),q=qt;if(at.bindFramebuffer(R.FRAMEBUFFER,X)&&j&&at.drawBuffers(b,X),at.viewport(U),at.scissor(J),at.setScissorTest(q),vt){let jt=ct.get(b.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+W,jt.__webglTexture,Q)}else if(Ut){let jt=ct.get(b.texture),ae=W||0;R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,jt.__webglTexture,Q||0,ae)}E=-1},this.readRenderTargetPixels=function(b,W,Q,j,X,vt,Ut){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Zt=ct.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Ut!==void 0&&(Zt=Zt[Ut]),Zt){at.bindFramebuffer(R.FRAMEBUFFER,Zt);try{let jt=b.texture,ae=jt.format,ie=jt.type;if(!zt.textureFormatReadable(ae)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!zt.textureTypeReadable(ie)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=b.width-j&&Q>=0&&Q<=b.height-X&&R.readPixels(W,Q,j,X,oe.convert(ae),oe.convert(ie),vt)}finally{let jt=D!==null?ct.get(D).__webglFramebuffer:null;at.bindFramebuffer(R.FRAMEBUFFER,jt)}}},this.readRenderTargetPixelsAsync=async function(b,W,Q,j,X,vt,Ut){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Zt=ct.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Ut!==void 0&&(Zt=Zt[Ut]),Zt){let jt=b.texture,ae=jt.format,ie=jt.type;if(!zt.textureFormatReadable(ae))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!zt.textureTypeReadable(ie))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(W>=0&&W<=b.width-j&&Q>=0&&Q<=b.height-X){at.bindFramebuffer(R.FRAMEBUFFER,Zt);let Yt=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,Yt),R.bufferData(R.PIXEL_PACK_BUFFER,vt.byteLength,R.STREAM_READ),R.readPixels(W,Q,j,X,oe.convert(ae),oe.convert(ie),0);let xe=D!==null?ct.get(D).__webglFramebuffer:null;at.bindFramebuffer(R.FRAMEBUFFER,xe);let Ae=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await hm(R,Ae,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,Yt),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,vt),R.deleteBuffer(Yt),R.deleteSync(Ae),vt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(b,W=null,Q=0){b.isTexture!==!0&&(Mr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),W=arguments[0]||null,b=arguments[1]);let j=Math.pow(2,-Q),X=Math.floor(b.image.width*j),vt=Math.floor(b.image.height*j),Ut=W!==null?W.x:0,Zt=W!==null?W.y:0;A.setTexture2D(b,0),R.copyTexSubImage2D(R.TEXTURE_2D,Q,0,0,Ut,Zt,X,vt),at.unbindTexture()},this.copyTextureToTexture=function(b,W,Q=null,j=null,X=0){b.isTexture!==!0&&(Mr("WebGLRenderer: copyTextureToTexture function signature has changed."),j=arguments[0]||null,b=arguments[1],W=arguments[2],X=arguments[3]||0,Q=null);let vt,Ut,Zt,jt,ae,ie,Yt,xe,Ae,Ie=b.isCompressedTexture?b.mipmaps[X]:b.image;Q!==null?(vt=Q.max.x-Q.min.x,Ut=Q.max.y-Q.min.y,Zt=Q.isBox3?Q.max.z-Q.min.z:1,jt=Q.min.x,ae=Q.min.y,ie=Q.isBox3?Q.min.z:0):(vt=Ie.width,Ut=Ie.height,Zt=Ie.depth||1,jt=0,ae=0,ie=0),j!==null?(Yt=j.x,xe=j.y,Ae=j.z):(Yt=0,xe=0,Ae=0);let qe=oe.convert(W.format),ye=oe.convert(W.type),te;W.isData3DTexture?(A.setTexture3D(W,0),te=R.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(A.setTexture2DArray(W,0),te=R.TEXTURE_2D_ARRAY):(A.setTexture2D(W,0),te=R.TEXTURE_2D),R.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,W.flipY),R.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),R.pixelStorei(R.UNPACK_ALIGNMENT,W.unpackAlignment);let je=R.getParameter(R.UNPACK_ROW_LENGTH),ve=R.getParameter(R.UNPACK_IMAGE_HEIGHT),gn=R.getParameter(R.UNPACK_SKIP_PIXELS),Si=R.getParameter(R.UNPACK_SKIP_ROWS),tn=R.getParameter(R.UNPACK_SKIP_IMAGES);R.pixelStorei(R.UNPACK_ROW_LENGTH,Ie.width),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,Ie.height),R.pixelStorei(R.UNPACK_SKIP_PIXELS,jt),R.pixelStorei(R.UNPACK_SKIP_ROWS,ae),R.pixelStorei(R.UNPACK_SKIP_IMAGES,ie);let Gi=b.isDataArrayTexture||b.isData3DTexture,pe=W.isDataArrayTexture||W.isData3DTexture;if(b.isRenderTargetTexture||b.isDepthTexture){let _n=ct.get(b),Wi=ct.get(W),be=ct.get(_n.__renderTarget),en=ct.get(Wi.__renderTarget);at.bindFramebuffer(R.READ_FRAMEBUFFER,be.__webglFramebuffer),at.bindFramebuffer(R.DRAW_FRAMEBUFFER,en.__webglFramebuffer);for(let an=0;an<Zt;an++)Gi&&R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,ct.get(b).__webglTexture,X,ie+an),b.isDepthTexture?(pe&&R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,ct.get(W).__webglTexture,X,Ae+an),R.blitFramebuffer(jt,ae,vt,Ut,Yt,xe,vt,Ut,R.DEPTH_BUFFER_BIT,R.NEAREST)):pe?R.copyTexSubImage3D(te,X,Yt,xe,Ae+an,jt,ae,vt,Ut):R.copyTexSubImage2D(te,X,Yt,xe,Ae+an,jt,ae,vt,Ut);at.bindFramebuffer(R.READ_FRAMEBUFFER,null),at.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else pe?b.isDataTexture||b.isData3DTexture?R.texSubImage3D(te,X,Yt,xe,Ae,vt,Ut,Zt,qe,ye,Ie.data):W.isCompressedArrayTexture?R.compressedTexSubImage3D(te,X,Yt,xe,Ae,vt,Ut,Zt,qe,Ie.data):R.texSubImage3D(te,X,Yt,xe,Ae,vt,Ut,Zt,qe,ye,Ie):b.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,X,Yt,xe,vt,Ut,qe,ye,Ie.data):b.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,X,Yt,xe,Ie.width,Ie.height,qe,Ie.data):R.texSubImage2D(R.TEXTURE_2D,X,Yt,xe,vt,Ut,qe,ye,Ie);R.pixelStorei(R.UNPACK_ROW_LENGTH,je),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,ve),R.pixelStorei(R.UNPACK_SKIP_PIXELS,gn),R.pixelStorei(R.UNPACK_SKIP_ROWS,Si),R.pixelStorei(R.UNPACK_SKIP_IMAGES,tn),X===0&&W.generateMipmaps&&R.generateMipmap(te),at.unbindTexture()},this.copyTextureToTexture3D=function(b,W,Q=null,j=null,X=0){return b.isTexture!==!0&&(Mr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Q=arguments[0]||null,j=arguments[1]||null,b=arguments[2],W=arguments[3],X=arguments[4]||0),Mr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(b,W,Q,j,X)},this.initRenderTarget=function(b){ct.get(b).__webglFramebuffer===void 0&&A.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?A.setTextureCube(b,0):b.isData3DTexture?A.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?A.setTexture2DArray(b,0):A.setTexture2D(b,0),at.unbindTexture()},this.resetState=function(){C=0,I=0,D=null,at.reset(),Se.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return pi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=we._getDrawingBufferColorSpace(t),e.unpackColorSpace=we._getUnpackColorSpace()}},ea=class extends sn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Zn,this.environmentIntensity=1,this.environmentRotation=new Zn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Rn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let h=i[s],f=i[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new Et:new H);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){let i=new H,s=[],r=[],o=[],a=new H,l=new Be;for(let d=0;d<=t;d++){let g=d/t;s[d]=this.getTangentAt(g,new H)}r[0]=new H,o[0]=new H;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),f<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Ye(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(Ye(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Ir=class extends Rn{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new Et){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Wc=class extends Ir{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};Lo=new H,Fl=new gh,Ol=new gh,Bl=new gh,Pr=class extends Rn{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new H){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Lo.subVectors(s[0],s[1]).add(s[0]),c=Lo);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Lo.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Lo),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),d),_=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),Fl.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,g,_,m),Ol.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,g,_,m),Bl.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,g,_,m)}else this.curveType==="catmullrom"&&(Fl.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),Ol.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),Bl.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return i.set(Fl.calc(l),Ol.calc(l),Bl.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new H().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};na=class extends Rn{constructor(t=new Et,e=new Et,i=new Et,s=new Et){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new Et){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Tr(t,s.x,r.x,o.x,a.x),Tr(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Xc=class extends Rn{constructor(t=new H,e=new H,i=new H,s=new H){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new H){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Tr(t,s.x,r.x,o.x,a.x),Tr(t,s.y,r.y,o.y,a.y),Tr(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ia=class extends Rn{constructor(t=new Et,e=new Et){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Et){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Et){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},qc=class extends Rn{constructor(t=new H,e=new H){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new H){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new H){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},sa=class extends Rn{constructor(t=new Et,e=new Et,i=new Et){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new Et){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(wr(t,s.x,r.x,o.x),wr(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ra=class extends Rn{constructor(t=new H,e=new H,i=new H){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new H){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(wr(t,s.x,r.x,o.x),wr(t,s.y,r.y,o.y),wr(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},oa=class extends Rn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Et){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return i.set(Uf(a,l.x,c.x,h.x,u.x),Uf(a,l.y,c.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new Et().fromArray(s))}return this}},aa=Object.freeze({__proto__:null,ArcCurve:Wc,CatmullRomCurve3:Pr,CubicBezierCurve:na,CubicBezierCurve3:Xc,EllipseCurve:Ir,LineCurve:ia,LineCurve3:qc,QuadraticBezierCurve:sa,QuadraticBezierCurve3:ra,SplineCurve:oa}),Yc=class extends Rn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new aa[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new aa[s.type]().fromJSON(s))}return this}},la=class extends Yc{constructor(t){super(),this.type="Path",this.currentPoint=new Et,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new ia(this.currentPoint.clone(),new Et(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new sa(this.currentPoint.clone(),new Et(t,e),new Et(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){let a=new na(this.currentPoint.clone(),new Et(t,e),new Et(i,s),new Et(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new oa(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,s,r,o,a,l),this}absellipse(t,e,i,s,r,o,a,l){let c=new Ir(t,e,i,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},ca=class n extends rn{constructor(t=[new Et(0,-.5),new Et(.5,0),new Et(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=Ye(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,u=new H,f=new Et,d=new H,g=new H,_=new H,m=0,p=0;for(let w=0;w<=t.length-1;w++)switch(w){case 0:m=t[w+1].x-t[w].x,p=t[w+1].y-t[w].y,d.x=p*1,d.y=-m,d.z=p*0,_.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:l.push(_.x,_.y,_.z);break;default:m=t[w+1].x-t[w].x,p=t[w+1].y-t[w].y,d.x=p*1,d.y=-m,d.z=p*0,g.copy(d),d.x+=_.x,d.y+=_.y,d.z+=_.z,d.normalize(),l.push(d.x,d.y,d.z),_.copy(g)}for(let w=0;w<=e;w++){let y=i+w*h*s,x=Math.sin(y),F=Math.cos(y);for(let C=0;C<=t.length-1;C++){u.x=t[C].x*x,u.y=t[C].y,u.z=t[C].x*F,o.push(u.x,u.y,u.z),f.x=w/e,f.y=C/(t.length-1),a.push(f.x,f.y);let I=l[3*C+0]*x,D=l[3*C+1],E=l[3*C+0]*F;c.push(I,D,E)}}for(let w=0;w<e;w++)for(let y=0;y<t.length-1;y++){let x=y+w*t.length,F=x,C=x+t.length,I=x+t.length+1,D=x+1;r.push(F,C,D),r.push(I,D,C)}this.setIndex(r),this.setAttribute("position",new Ee(o,3)),this.setAttribute("uv",new Ee(a,2)),this.setAttribute("normal",new Ee(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}},ha=class n extends rn{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new H,h=new Et;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let d=i+u/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Ee(o,3)),this.setAttribute("normal",new Ee(a,3)),this.setAttribute("uv",new Ee(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Bi=class n extends rn{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],g=0,_=[],m=i/2,p=0;w(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new Ee(u,3)),this.setAttribute("normal",new Ee(f,3)),this.setAttribute("uv",new Ee(d,2));function w(){let x=new H,F=new H,C=0,I=(e-t)/i;for(let D=0;D<=r;D++){let E=[],S=D/r,U=S*(e-t)+t;for(let J=0;J<=s;J++){let q=J/s,K=q*l+a,Z=Math.sin(K),V=Math.cos(K);F.x=U*Z,F.y=-S*i+m,F.z=U*V,u.push(F.x,F.y,F.z),x.set(Z,I,V).normalize(),f.push(x.x,x.y,x.z),d.push(q,1-S),E.push(g++)}_.push(E)}for(let D=0;D<s;D++)for(let E=0;E<r;E++){let S=_[E][D],U=_[E+1][D],J=_[E+1][D+1],q=_[E][D+1];(t>0||E!==0)&&(h.push(S,U,q),C+=3),(e>0||E!==r-1)&&(h.push(U,J,q),C+=3)}c.addGroup(p,C,0),p+=C}function y(x){let F=g,C=new Et,I=new H,D=0,E=x===!0?t:e,S=x===!0?1:-1;for(let J=1;J<=s;J++)u.push(0,m*S,0),f.push(0,S,0),d.push(.5,.5),g++;let U=g;for(let J=0;J<=s;J++){let K=J/s*l+a,Z=Math.cos(K),V=Math.sin(K);I.x=E*V,I.y=m*S,I.z=E*Z,u.push(I.x,I.y,I.z),f.push(0,S,0),C.x=Z*.5+.5,C.y=V*.5*S+.5,d.push(C.x,C.y),g++}for(let J=0;J<s;J++){let q=F+J,K=U+J;x===!0?h.push(K,K+1,q):h.push(K+1,K,q),D+=3}c.addGroup(p,D,x===!0?1:2),p+=D}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Lr=class extends la{constructor(t){super(t),this.uuid=Qs(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new la().fromJSON(s))}return this}},dy={triangulate:function(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=ld(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c,h,u,f,d;if(i&&(r=xy(n,t,r,e)),n.length>80*e){a=c=n[0],l=h=n[1];for(let g=e;g<s;g+=e)u=n[g],f=n[g+1],u<a&&(a=u),f<l&&(l=f),u>c&&(c=u),f>h&&(h=f);d=Math.max(c-a,h-l),d=d!==0?32767/d:0}return Dr(r,o,e,a,l,d,0),o}};Er=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];Ff(t),Of(i,t);let o=t.length;e.forEach(Ff);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Of(i,e[l]);let a=dy.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};ua=class n extends rn{constructor(t=new Lr([new Et(.5,.5),new Et(-.5,.5),new Et(-.5,-.5),new Et(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new Ee(s,3)),this.setAttribute("uv",new Ee(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:d-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,w=e.UVGenerator!==void 0?e.UVGenerator:Iy,y,x=!1,F,C,I,D;p&&(y=p.getSpacedPoints(h),x=!0,f=!1,F=p.computeFrenetFrames(h,!1),C=new H,I=new H,D=new H),f||(m=0,d=0,g=0,_=0);let E=a.extractPoints(c),S=E.shape,U=E.holes;if(!Er.isClockWise(S)){S=S.reverse();for(let ft=0,St=U.length;ft<St;ft++){let R=U[ft];Er.isClockWise(R)&&(U[ft]=R.reverse())}}let q=Er.triangulateShape(S,U),K=S;for(let ft=0,St=U.length;ft<St;ft++){let R=U[ft];S=S.concat(R)}function Z(ft,St,R){return St||console.error("THREE.ExtrudeGeometry: vec does not exist"),ft.clone().addScaledVector(St,R)}let V=S.length,P=q.length;function N(ft,St,R){let Qt,mt,zt,at=ft.x-St.x,Ft=ft.y-St.y,ct=R.x-ft.x,A=R.y-ft.y,v=at*at+Ft*Ft,Y=at*A-Ft*ct;if(Math.abs(Y)>Number.EPSILON){let st=Math.sqrt(v),lt=Math.sqrt(ct*ct+A*A),rt=St.x-Ft/st,Vt=St.y+at/st,Pt=R.x-A/lt,Ot=R.y+ct/lt,he=((Pt-rt)*A-(Ot-Vt)*ct)/(at*A-Ft*ct);Qt=rt+at*he-ft.x,mt=Vt+Ft*he-ft.y;let yt=Qt*Qt+mt*mt;if(yt<=2)return new Et(Qt,mt);zt=Math.sqrt(yt/2)}else{let st=!1;at>Number.EPSILON?ct>Number.EPSILON&&(st=!0):at<-Number.EPSILON?ct<-Number.EPSILON&&(st=!0):Math.sign(Ft)===Math.sign(A)&&(st=!0),st?(Qt=-Ft,mt=at,zt=Math.sqrt(v)):(Qt=at,mt=Ft,zt=Math.sqrt(v/2))}return new Et(Qt/zt,mt/zt)}let et=[];for(let ft=0,St=K.length,R=St-1,Qt=ft+1;ft<St;ft++,R++,Qt++)R===St&&(R=0),Qt===St&&(Qt=0),et[ft]=N(K[ft],K[R],K[Qt]);let ot=[],ut,bt=et.concat();for(let ft=0,St=U.length;ft<St;ft++){let R=U[ft];ut=[];for(let Qt=0,mt=R.length,zt=mt-1,at=Qt+1;Qt<mt;Qt++,zt++,at++)zt===mt&&(zt=0),at===mt&&(at=0),ut[Qt]=N(R[Qt],R[zt],R[at]);ot.push(ut),bt=bt.concat(ut)}for(let ft=0;ft<m;ft++){let St=ft/m,R=d*Math.cos(St*Math.PI/2),Qt=g*Math.sin(St*Math.PI/2)+_;for(let mt=0,zt=K.length;mt<zt;mt++){let at=Z(K[mt],et[mt],Qt);gt(at.x,at.y,-R)}for(let mt=0,zt=U.length;mt<zt;mt++){let at=U[mt];ut=ot[mt];for(let Ft=0,ct=at.length;Ft<ct;Ft++){let A=Z(at[Ft],ut[Ft],Qt);gt(A.x,A.y,-R)}}}let qt=g+_;for(let ft=0;ft<V;ft++){let St=f?Z(S[ft],bt[ft],qt):S[ft];x?(I.copy(F.normals[0]).multiplyScalar(St.x),C.copy(F.binormals[0]).multiplyScalar(St.y),D.copy(y[0]).add(I).add(C),gt(D.x,D.y,D.z)):gt(St.x,St.y,0)}for(let ft=1;ft<=h;ft++)for(let St=0;St<V;St++){let R=f?Z(S[St],bt[St],qt):S[St];x?(I.copy(F.normals[ft]).multiplyScalar(R.x),C.copy(F.binormals[ft]).multiplyScalar(R.y),D.copy(y[ft]).add(I).add(C),gt(D.x,D.y,D.z)):gt(R.x,R.y,u/h*ft)}for(let ft=m-1;ft>=0;ft--){let St=ft/m,R=d*Math.cos(St*Math.PI/2),Qt=g*Math.sin(St*Math.PI/2)+_;for(let mt=0,zt=K.length;mt<zt;mt++){let at=Z(K[mt],et[mt],Qt);gt(at.x,at.y,u+R)}for(let mt=0,zt=U.length;mt<zt;mt++){let at=U[mt];ut=ot[mt];for(let Ft=0,ct=at.length;Ft<ct;Ft++){let A=Z(at[Ft],ut[Ft],Qt);x?gt(A.x,A.y+y[h-1].y,y[h-1].x+R):gt(A.x,A.y,u+R)}}}tt(),dt();function tt(){let ft=s.length/3;if(f){let St=0,R=V*St;for(let Qt=0;Qt<P;Qt++){let mt=q[Qt];kt(mt[2]+R,mt[1]+R,mt[0]+R)}St=h+m*2,R=V*St;for(let Qt=0;Qt<P;Qt++){let mt=q[Qt];kt(mt[0]+R,mt[1]+R,mt[2]+R)}}else{for(let St=0;St<P;St++){let R=q[St];kt(R[2],R[1],R[0])}for(let St=0;St<P;St++){let R=q[St];kt(R[0]+V*h,R[1]+V*h,R[2]+V*h)}}i.addGroup(ft,s.length/3-ft,0)}function dt(){let ft=s.length/3,St=0;Nt(K,St),St+=K.length;for(let R=0,Qt=U.length;R<Qt;R++){let mt=U[R];Nt(mt,St),St+=mt.length}i.addGroup(ft,s.length/3-ft,1)}function Nt(ft,St){let R=ft.length;for(;--R>=0;){let Qt=R,mt=R-1;mt<0&&(mt=ft.length-1);for(let zt=0,at=h+m*2;zt<at;zt++){let Ft=V*zt,ct=V*(zt+1),A=St+Qt+Ft,v=St+mt+Ft,Y=St+mt+ct,st=St+Qt+ct;ne(A,v,Y,st)}}}function gt(ft,St,R){l.push(ft),l.push(St),l.push(R)}function kt(ft,St,R){ee(ft),ee(St),ee(R);let Qt=s.length/3,mt=w.generateTopUV(i,s,Qt-3,Qt-2,Qt-1);ue(mt[0]),ue(mt[1]),ue(mt[2])}function ne(ft,St,R,Qt){ee(ft),ee(St),ee(Qt),ee(St),ee(R),ee(Qt);let mt=s.length/3,zt=w.generateSideWallUV(i,s,mt-6,mt-3,mt-2,mt-1);ue(zt[0]),ue(zt[1]),ue(zt[3]),ue(zt[1]),ue(zt[2]),ue(zt[3])}function ee(ft){s.push(l[ft*3+0]),s.push(l[ft*3+1]),s.push(l[ft*3+2])}function ue(ft){r.push(ft.x),r.push(ft.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return Py(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];i.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new aa[s.type]().fromJSON(s)),new n(i,t.options)}},Iy={generateTopUV:function(n,t,e,i,s){let r=t[e*3],o=t[e*3+1],a=t[i*3],l=t[i*3+1],c=t[s*3],h=t[s*3+1];return[new Et(r,o),new Et(a,l),new Et(c,h)]},generateSideWallUV:function(n,t,e,i,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],u=t[i*3+2],f=t[s*3],d=t[s*3+1],g=t[s*3+2],_=t[r*3],m=t[r*3+1],p=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new Et(o,1-l),new Et(c,1-u),new Et(f,1-g),new Et(_,1-p)]:[new Et(a,1-l),new Et(h,1-u),new Et(d,1-g),new Et(m,1-p)]}};fa=class n extends rn{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new H,f=new H,d=[],g=[],_=[],m=[];for(let p=0;p<=i;p++){let w=[],y=p/i,x=0;p===0&&o===0?x=.5/e:p===i&&l===Math.PI&&(x=-.5/e);for(let F=0;F<=e;F++){let C=F/e;u.x=-t*Math.cos(s+C*r)*Math.sin(o+y*a),u.y=t*Math.cos(o+y*a),u.z=t*Math.sin(s+C*r)*Math.sin(o+y*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),_.push(f.x,f.y,f.z),m.push(C+x,1-y),w.push(c++)}h.push(w)}for(let p=0;p<i;p++)for(let w=0;w<e;w++){let y=h[p][w+1],x=h[p][w],F=h[p+1][w],C=h[p+1][w+1];(p!==0||o>0)&&d.push(y,x,C),(p!==i-1||l<Math.PI)&&d.push(x,F,C)}this.setIndex(d),this.setAttribute("position",new Ee(g,3)),this.setAttribute("normal",new Ee(_,3)),this.setAttribute("uv",new Ee(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},da=class n extends rn{constructor(t=new ra(new H(-1,-1,0),new H(-1,1,0),new H(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new H,l=new H,c=new Et,h=new H,u=[],f=[],d=[],g=[];_(),this.setIndex(g),this.setAttribute("position",new Ee(u,3)),this.setAttribute("normal",new Ee(f,3)),this.setAttribute("uv",new Ee(d,2));function _(){for(let y=0;y<e;y++)m(y);m(r===!1?e:0),w(),p()}function m(y){h=t.getPointAt(y/e,h);let x=o.normals[y],F=o.binormals[y];for(let C=0;C<=s;C++){let I=C/s*Math.PI*2,D=Math.sin(I),E=-Math.cos(I);l.x=E*x.x+D*F.x,l.y=E*x.y+D*F.y,l.z=E*x.z+D*F.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=h.x+i*l.x,a.y=h.y+i*l.y,a.z=h.z+i*l.z,u.push(a.x,a.y,a.z)}}function p(){for(let y=1;y<=e;y++)for(let x=1;x<=s;x++){let F=(s+1)*(y-1)+(x-1),C=(s+1)*y+(x-1),I=(s+1)*y+x,D=(s+1)*(y-1)+x;g.push(F,C,D),g.push(C,I,D)}}function w(){for(let y=0;y<=e;y++)for(let x=0;x<=s;x++)c.x=y/e,c.y=x/s,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new n(new aa[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}},Fr=class extends ls{static get type(){return"MeshPhongMaterial"}constructor(t){super(),this.isMeshPhongMaterial=!0,this.color=new ge(16777215),this.specular=new ge(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Qf,this.normalScale=new Et(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zn,this.combine=lh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};Js=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Jc=class extends Js{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ou,endingEnd:Ou}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Bu:r=t,a=2*e-i;break;case ku:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Bu:o=t,l=2*i-e;break;case ku:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(i-e)/(s-e),_=g*g,m=_*g,p=-f*m+2*f*_-f*g,w=(1+f)*m+(-1.5-2*f)*_+(-.5+f)*g+1,y=(-1-d)*m+(1.5+d)*_+.5*g,x=d*m-d*_;for(let F=0;F!==a;++F)r[F]=p*o[h+F]+w*o[c+F]+y*o[l+F]+x*o[u+F];return r}},Kc=class extends Js{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-e)/(s-e),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},Qc=class extends Js{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},zn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=No(e,this.TimeBufferType),this.values=No(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:No(t.times,Array),values:No(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Qc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Kc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Jc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Vo:e=this.InterpolantFactoryMethodDiscrete;break;case Tc:e=this.InterpolantFactoryMethodLinear;break;case al:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Vo;case this.InterpolantFactoryMethodLinear:return Tc;case this.InterpolantFactoryMethodSmooth:return al}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Ly(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===al,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let u=a*i,f=u-i,d=u+i;for(let g=0;g!==i;++g){let _=e[u+g];if(_!==e[f+g]||_!==e[d+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*i,f=o*i;for(let d=0;d!==i;++d)e[f+d]=e[u+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};zn.prototype.TimeBufferType=Float32Array;zn.prototype.ValueBufferType=Float32Array;zn.prototype.DefaultInterpolation=Tc;us=class extends zn{constructor(t,e,i){super(t,e,i)}};us.prototype.ValueTypeName="bool";us.prototype.ValueBufferType=Array;us.prototype.DefaultInterpolation=Vo;us.prototype.InterpolantFactoryMethodLinear=void 0;us.prototype.InterpolantFactoryMethodSmooth=void 0;jc=class extends zn{};jc.prototype.ValueTypeName="color";th=class extends zn{};th.prototype.ValueTypeName="number";eh=class extends Js{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)$n.slerpFlat(r,0,o,c-a,o,c,l);return r}},pa=class extends zn{InterpolantFactoryMethodLinear(t){return new eh(this.times,this.values,this.getValueSize(),t)}};pa.prototype.ValueTypeName="quaternion";pa.prototype.InterpolantFactoryMethodSmooth=void 0;fs=class extends zn{constructor(t,e,i){super(t,e,i)}};fs.prototype.ValueTypeName="string";fs.prototype.ValueBufferType=Array;fs.prototype.DefaultInterpolation=Vo;fs.prototype.InterpolantFactoryMethodLinear=void 0;fs.prototype.InterpolantFactoryMethodSmooth=void 0;nh=class extends zn{};nh.prototype.ValueTypeName="vector";ih=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],g=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null}}},Dy=new ih,sh=class{constructor(t){this.manager=t!==void 0?t:Dy,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};sh.DEFAULT_MATERIAL_NAME="__DEFAULT";ma=class extends sn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ge(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},ga=class extends ma{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(sn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ge(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},kl=new Be,Bf=new H,kf=new H,rh=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Et(512,512),this.map=null,this.mapPass=null,this.matrix=new Be,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Rr,this._frameExtents=new Et(1,1),this._viewportCount=1,this._viewports=[new Oe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;Bf.setFromMatrixPosition(t.matrixWorld),e.position.copy(Bf),kf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(kf),e.updateMatrixWorld(),kl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(kl),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(kl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},oh=class extends rh{constructor(){super(new Zs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Or=class extends ma{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(sn.DEFAULT_UP),this.updateMatrix(),this.target=new sn,this.shadow=new oh}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},_h="\\[\\]\\.:\\/",Uy=new RegExp("["+_h+"]","g"),xh="[^"+_h+"]",Ny="[^"+_h.replace("\\.","")+"]",Fy=/((?:WC+[\/:])*)/.source.replace("WC",xh),Oy=/(WCOD+)?/.source.replace("WCOD",Ny),By=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",xh),ky=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",xh),zy=new RegExp("^"+Fy+Oy+By+ky+"$"),Vy=["material","materials","bones","map"],ah=class{constructor(t,e,i){let s=i||Ne.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Ne=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Uy,"")}static parseTrackName(t){let e=zy.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Vy.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ne.Composite=ah;Ne.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ne.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ne.prototype.GetterByBindingType=[Ne.prototype._getValue_direct,Ne.prototype._getValue_array,Ne.prototype._getValue_arrayElement,Ne.prototype._getValue_toArray];Ne.prototype.SetterByBindingTypeAndVersioning=[[Ne.prototype._setValue_direct,Ne.prototype._setValue_direct_setNeedsUpdate,Ne.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_array,Ne.prototype._setValue_array_setNeedsUpdate,Ne.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_arrayElement,Ne.prototype._setValue_arrayElement_setNeedsUpdate,Ne.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_fromArray,Ne.prototype._setValue_fromArray_setNeedsUpdate,Ne.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];Sv=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170")});function In(n,t,e,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;kr.copy(t),kr[i]=0,kr.normalize();let c=.5*o/(o+a),h=1-kr.angleTo(n)/l;return Math.sign(kr[e])===1?h*c:a/(o+a)+c+c*(1-h)}var kr,Sa,fd=lr(()=>{Ma();kr=new H;Sa=class extends kn{constructor(t=1,e=1,i=1,s=2,r=.1){if(s=s*2+1,r=Math.min(t/2,e/2,i/2,r),super(1,1,1,s,s,s),s===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new H,l=new H,c=new H(t,e,i).divideScalar(2).subScalar(r),h=this.attributes.position.array,u=this.attributes.normal.array,f=this.attributes.uv.array,d=h.length/6,g=new H,_=.5/s;for(let m=0,p=0;m<h.length;m+=3,p+=2)switch(a.fromArray(h,m),l.copy(a),l.x-=Math.sign(l.x)*_,l.y-=Math.sign(l.y)*_,l.z-=Math.sign(l.z)*_,l.normalize(),h[m+0]=c.x*Math.sign(a.x)+l.x*r,h[m+1]=c.y*Math.sign(a.y)+l.y*r,h[m+2]=c.z*Math.sign(a.z)+l.z*r,u[m+0]=l.x,u[m+1]=l.y,u[m+2]=l.z,Math.floor(m/d)){case 0:g.set(1,0,0),f[p+0]=In(g,l,"z","y",r,i),f[p+1]=1-In(g,l,"y","z",r,e);break;case 1:g.set(-1,0,0),f[p+0]=1-In(g,l,"z","y",r,i),f[p+1]=1-In(g,l,"y","z",r,e);break;case 2:g.set(0,1,0),f[p+0]=1-In(g,l,"x","z",r,t),f[p+1]=In(g,l,"z","x",r,i);break;case 3:g.set(0,-1,0),f[p+0]=1-In(g,l,"x","z",r,t),f[p+1]=1-In(g,l,"z","x",r,i);break;case 4:g.set(0,0,1),f[p+0]=1-In(g,l,"x","y",r,t),f[p+1]=1-In(g,l,"y","x",r,e);break;case 5:g.set(0,0,-1),f[p+0]=In(g,l,"x","y",r,t),f[p+1]=1-In(g,l,"y","x",r,e);break}}}});function yh(n,t){let e=new mi,i=n(),s=[],r=(m,p,w,y,x,F,C=0,I=0)=>i.box(x,38-F,C,m,p,w,y,I),o=(m,p,w,y=Xn)=>i.rod([m[0],38-m[1],m[2]],[p[0],38-p[1],p[2]],w,y),a=3,l=18+10*a,c=Math.max(26,l*.78),h=42+4*a,u=15+2*a;r(50,30,40,t,0,-8,0,10),r(46,8,39,Ei,-2,3,0,3.8),r(34,5,30,Xn,0,6,0,2);for(let m of[-1,1])r(24,9,4,Ei,-5,-8,m*19,2),r(15,4.5,2,Xn,-7,-8,m*20.5,1),r(3,3,1,il,3,-8,m*21,.45),r(4,3.4,5,il,23.5,1,m*10,1),i.orb(25.25,47,m*6.72,1.4,5.6,3.76,"#fffdf4");r(10,6,10,Xn,0,-26,0,2);let f=new kn(u*1.8,.9,3.4),d=new ha(u,20).rotateX(-Math.PI/2),g=new cs({color:Xn}),_=new cs({color:Xn,transparent:!0,opacity:.14,depthWrite:!1,side:Fn});for(let m of[-1,1])for(let p of[-1,1]){let w=m*h*.8,y=p*h*.62;o([0,-26,0],[w,-28,y],2.6),o([0,-26,0],[w*.64,-27.28,y*.64],3.5,Ei);for(let[F,C,I,D]of[[5.3,7,69.5,Xn],[5.7,4,68.9,t],[2.3,2.2,76.1,t]])i.mesh(new Bi(F,F,C,10),D,w,I,y);let x=new mi;x.add(new $e(f,g),new $e(d,_)),x.position.set(w,74.5,y),e.add(x),s.push(x)}r(l,20,c,Ei,0,22,0,4),r(l+2,4,c+2,nl,0,13,0,1.8);for(let m of[-1,1]){r(9,5,2,Xn,0,14,m*(c/2+.6),.9),r(l,3,.8,t,0,25.9,m*(c/2+.4));let p=m*(l/2-6);o([p,5,0],[p,13,0],1.2);let w=m*(c/2+5);o([-l/2-12,35,w],[l/2+12,35,w],2.2);for(let y of[-1,1]){let x=l/2+2,F=c/2+2;o([y*15,3,m*10],[y*x,3,m*F],1.6),o([y*x,3,m*F],[y*(x+5),34,w],1.6),i.orb(y*x,35,m*F,2.1,2.1,2.1,Xn)}}return e.add(i.finish()),{unit:e,spin(m){s.forEach((p,w)=>{p.rotation.y=m*38*(w%2?-1:1)+w})}}}var dd=lr(()=>{Ma();fr()});var pd={};Kd(pd,{createSleigh:()=>Xy});function Mh(){let n=[],t=[],e=[],i=[];function s(h,u,f,d,g){let{position:_,normal:m}=h.attributes,p=n.length/3,w=new ge(u);for(let x=0;x<_.count;x++)n.push(_.getX(x)+f,_.getY(x)+d,_.getZ(x)+g),t.push(m.getX(x),m.getY(x),m.getZ(x)),e.push(w.r,w.g,w.b);let y=h.index;for(let x=0;x<(y?.count??_.count);x++)i.push(p+(y?y.getX(x):x));h.dispose()}function r(h,u,f,d,g,_,m){s(new fa(1,12,8).scale(d,g,_),m,h,u,f)}function o(h,u,f,d,g,_,m,p=0){s(p?new Sa(d,g,_,1,p):new kn(d,g,_),m,h,u,f)}function a(h,u,f,d){let g=yi(...u).sub(yi(...h)),_=new Bi(f,f,g.length(),8);_.applyQuaternion(new $n().setFromUnitVectors(yi(0,1,0),g.normalize())),s(_,d,...yi(...h).lerp(yi(...u),.5).toArray())}function l(h,u,f){let d=new Pr(h.map(g=>yi(...g)));s(new da(d,h.length*3,u,6,!1),f,0,0,0)}function c(){let h=new rn;return h.setAttribute("position",new Ee(n,3)),h.setAttribute("normal",new Ee(t,3)),h.setAttribute("color",new Ee(e,3)),h.setIndex(i),new $e(h,new Fr({vertexColors:!0,shininess:38,specular:4273991}))}return{mesh:s,orb:r,box:o,rod:a,curve:l,finish:c}}function Gy(n){let t=[[0,0],[.86,0],[.948,.014],[.985,.06],[1,.2],[.992,.34],[.957,.5],[.9,.665],[.862,.746],[.802,.827],[.695,.909],[.56,.975],[.34,.998],[0,1]],e=.82;n.mesh(new ca(t.map(([i,s])=>new Et(i,1.45*s)),28),wn.red,0,e,0);for(let i of[-1,1])n.orb(.88,e+1.45*.59,i*.325,.105,.325,.202,"#fffdf7");n.mesh(new Bi(.74,.58,.5,8).rotateY(Math.PI/8),Ei,0,2.45,0);for(let i of[-1,1])for(let s of[-1,0,1])n.orb(s*.26,2.47,i*.61,.046,.137,.046,"#bcb2af");n.orb(0,2.72,0,.88,.153,.84,tr),n.orb(-.12,2.97,0,.81,.46,.77,"#da1534"),n.orb(-.47,3.19,0,.74,.4,.54,vh),n.orb(-1,3.05,0,.42,.36,.33,vh),n.orb(-1.36,2.85,0,.29,.29,.29,tr),n.orb(1,1.06,0,.46,.44,.75,"#f1e6dd");for(let i of[-1,1]){for(let s=0;s<5;s++){let r=s/4;n.orb(1.22-.73*r*r,.81+r*.6,i*.78*r,.285,.29,.24,tr)}n.orb(1.24,1.29,i*.33,.27,.155,.395,"#fffdf3")}n.orb(1.32,1.43,0,.19,.145,.19,"#f48b75")}function Wy(){let n=Mh();n.box(-.25,.615,0,4.55,.36,1.94,Hy,.16);for(let t of[-1,1]){let e=t*.79;n.rod([-1.53,.1,e],[-1.21,.57,e],.086,zr),n.rod([1.36,.1,e],[1.04,.57,e],.086,zr),n.curve([[-2.58,.17,e],[-1.75,.09,e],[1.73,.09,e],[2.52,.22,e],[2.85,.71,e],[2.58,1.04,e],[2.31,.87,e]],.08,zr);let i=[[-2.68,1.68],[-2.38,1.62],[-1.5,.98],[-.35,.87],[1.53,.9],[2.28,1.27]],s=new Lr;s.moveTo(...i[0]);for(let r of i.slice(1))s.lineTo(...r);s.quadraticCurveTo(1.94,.45,1.52,.45),s.lineTo(-1.86,.45),s.quadraticCurveTo(-2.44,.46,...i[0]),n.mesh(new ua(s,{depth:.11,bevelThickness:.03,bevelSize:.04,bevelSegments:2,curveSegments:6}),vh,0,0,t*1.006-.055),n.curve(i.map(([r,o])=>[r,o,t*1.006]),.062,zr);for(let r=0;r<4;r++)n.orb(-1.68+r*.97,.68,t*1.094,.074,.074,.054,tr)}for(let[t,e,i,s,r]of[[-1.83,0,1.52,wn.leaf,zr],[-1.43,-.62,.98,wn.milk,tr],[-1.43,.62,1.02,"#e76230",tr]]){n.box(t,.8+i/2,e,.88,i,.84,s,.06),n.box(t,.8+i/2,e,.16,i+.015,.864,r),n.box(t,.8+i,e,.9,.105,.86,r);for(let o of[-1,1])n.orb(t+o*.129,.9+i,e,.16,.13,.084,r)}return Gy(n),n.finish()}function Xy(n){let t=document.createElement("canvas");t.className="lobby-sleigh",t.hidden=!0,t.setAttribute("aria-hidden","true");let e=t.getContext("webgl2",{alpha:!0,antialias:!0,powerPreference:"low-power"});if(!e)return null;let i=new ta({canvas:t,context:e,alpha:!0,antialias:!0}),s=new ea,r=new Zs(-6.875,6.875,2.75,-2.75,.1,90),o=Wy(),a=[yh(Mh,wn.leaf),yh(Mh,wn.red)],l=new Bi(.036,.036,1,6),c=new Fr({color:15377203,emissive:6501126}),h=a.map(({unit:y})=>{y.scale.setScalar(.0195),y.rotation.order="YZX";let x=new $e(l,c);return s.add(y,x),x}),u=new Or("#fff3e4",2.04),f=new Or("#ffcc8b",2.54),d=new ga("#fffafd","#b6abd8",1.86);s.add(o,u,f,d),n.append(t);let g=-1/0,_=0,m=yi(0,1,0),p=yi(0,0,0),w=yi(0,0,0);return{hide(){t.hidden||(t.hidden=!0)},draw({x:y,y:x,height:F,direction:C,progress:I},D){t.hidden&&(t.hidden=!1);let E=Math.ceil(Math.min(264,F*2));if(E!==_&&(_=E,i.setSize(Math.ceil(2.5*_),_,!1),t.style.width=F*2.5+"px",t.style.height=F+"px",g=-1/0),t.style.transform=`translate3d(${y-1.25*F}px, ${x-.5*F}px, 0)`,D>=g&&D-g<.031)return;g=D;let S=I*Math.PI*2,U=.425+.123*Math.sin(S-.65),J=.1*Math.sin(S*2);r.position.set(2.85+28*Math.sin(U),6.65+.8*Math.sin(S),C*28*Math.cos(U)),r.lookAt(2.85,1.94,0),u.position.set(4,8,C*6),f.position.set(-2,5,-C*5),o.position.y=.094*Math.sin(D*2.1),o.rotation.set(C*J,.055*Math.sin(S),J*.53);for(let[q,{unit:K,spin:Z}]of a.entries()){let V=C*(1-2*q);K.position.set(5.02+q*2.67,1.42+q*.56+.15*Math.sin(D*2.6+q),V*(.57+.12*Math.sin(S+q))),K.rotation.set(J+V*.06,V*.09,-.086+.038*Math.cos(D*2+q)),Z(D+q),o.localToWorld(p.set(2.23,1.22,V*1.006)),K.localToWorld(w.set(-23,40,0));let P=h[q];P.position.lerpVectors(p,w,.5),P.scale.y=p.distanceTo(w),P.quaternion.setFromUnitVectors(m,w.sub(p).normalize())}i.render(s,r)},dispose(){let y=new Set;s.traverse(x=>{x.isMesh&&(y.add(x.geometry),y.add(x.material))});for(let x of y)x.dispose();i.dispose(),i.forceContextLoss(),t.remove()}}}var yi,tr,zr,vh,Hy,md=lr(()=>{Ma();fd();fr();dd();yi=(n,t,e)=>new H(n,t,e),tr="#fff5e4",zr="#ffbb42",vh="#ce0b2e",Hy="#7b132a"});var Wa=["jump","happy","love"],Qd={jump:`<path d="M4 30q14 6 28 0M4 21v4m28-5v5" fill="none" stroke="#8fe4ff" stroke-width="2.2"/>
    <path d="M13 7a5 5 0 0 1 10 0" fill="none" stroke="#fff" stroke-width="2.3"/>
    <path d="M9 7h18l-2 5H11z" fill="#ffece3" stroke="#fff" stroke-width="1.5"/>
    <path d="M6 23q0-11 11-11h2q11 0 11 11 0 5-6 5H12q-6 0-6-5" fill="#ed2846" stroke="#fff" stroke-width="1.6"/>
    <path d="M14 19v3m8-3v3" stroke="white" stroke-width="3.4"/>`,happy:`<path d="M7 25q0-14 11-14t11 14q0 6-6 6H13q-6 0-6-6" stroke="#fff0bc" fill="#ffca42" stroke-width="1.6"/>
    <path d="M13 7a5 5 0 0 1 10 0M10 7h16l-1.5 4h-13z" fill="none" stroke="#fff8dc" stroke-width="2.1"/>
    <path d="M11 22q2.8-5 5.4 0m3.2 0q2.6-5 5.4 0" fill="none" stroke="#571f25" stroke-width="2.8"/>
    <path d="M11 26h2m10 0h2" stroke="#f78642" stroke-width="2.4"/>
    <path d="M4 10v5m-2.5-2.5h5M31 5v6m-3-3h6" stroke="#fff499" stroke-width="1.9"/>`,love:`<path d="M18 31C14 28 3 20 3 13 3 5 13 2 18 10 23 2 33 5 33 13 33 20 22 28 18 31Z" fill="#ff597d" stroke="#ffd6e1" stroke-width="2"/>
    <path d="M7 14q.2-4 4-4" fill="none" stroke="#fffbf6" stroke-width="2.8"/>
    <path d="M29 23v7m-3.5-3.5h7" stroke="#fff4d8" stroke-width="2"/>`};function Bh(n,t){let e=document.createElement("div");e.className="lobby-emotes",e.setAttribute("role","group"),e.setAttribute("aria-label","Emotes visible to everyone in this lobby"),e.hidden=!0;let i=document.createElement("span");i.className="lobby-emote-status",i.setAttribute("role","status");let s,r,o=Wa.map(a=>{let l=document.createElement("button");l.type="button",l.dataset.emote=a,l.title="Show everyone in this lobby";let c=a[0].toUpperCase()+a.slice(1);return l.innerHTML=`<svg width="32" height="32" viewBox="0 0 36 36" aria-hidden="true" stroke-linecap="round" stroke-linejoin="round">${Qd[a]}</svg><span>${c}</span>`,l.addEventListener("click",()=>{if(!(e.hidden||s||l.disabled||!t(a))){l.classList.add("is-sent");for(let h of o)h.setAttribute("aria-disabled","true");s=setTimeout(()=>{for(let h of o)h.removeAttribute("aria-disabled");l.classList.remove("is-sent"),s=null},1100)}}),l});return e.append(...o,i),n.append(e),{show(a,l=!0){e.hidden=!a;for(let c of o)c.disabled=!l;!a||!l?i.textContent=a?"Connecting\u2026":"":i.textContent==="Connecting\u2026"&&(i.textContent="")},notice(a){clearTimeout(r),i.textContent=a,r=setTimeout(()=>{i.textContent=""},1800)}}}var bn=(n,t,e)=>{let i=document.createElement(n);return t&&(i.className=t),e&&(i.textContent=e),i};function kh(n,{reduced:t=!1,art:e=()=>null,start:i=null,go:s=()=>{}}={}){let r=bn("nav","lobby-stands-nav");r.setAttribute("aria-label","Games in this round"),r.hidden=!0;let o=bn("button","lobby-stands-arrow"),a=bn("button","lobby-stands-arrow");o.type=a.type="button",o.setAttribute("aria-label","Previous game"),a.setAttribute("aria-label","Next game");let l=bn("div","lobby-stands-label"),c=bn("strong"),h=bn("small");l.setAttribute("aria-live","polite"),l.append(c,h),r.append(o,l,a);let u=bn("div","lobby-screens");u.hidden=!0;let f=bn("small","lobby-screen-credit","\xA9 OpenStreetMap contributors");f.hidden=!0,n.append(u,r,f);let d=[],g=null,_=-1,m=0,p=new Map;function w(P){let{game:N,live:et,drawn:ot}=P,ut=N.status==="finished";P.node.classList.toggle("is-finished",ut);let bt=ot?ut?"Replay":"Live":N.status==="queued"?"Waiting":"Practice match",qt=ot?P.picture.dataset.clock:"",tt=qt?`${bt} \xB7 ${qt}`:bt;et.textContent!==tt&&(et.textContent=tt)}function y(P,N,et){let ot=P.base?N.width/P.base:0;(!P.base||et||ot<.7||ot>1.4)&&(!P.base||Math.abs(N.width-P.base)>.5||Math.abs(N.height-P.baseH)>.5)&&(P.node.classList.toggle("is-portrait",N.width<N.height*1.12),P.base=N.width,P.baseH=N.height,Object.assign(P.node.style,{width:`${N.width.toFixed(1)}px`,height:`${N.height.toFixed(1)}px`}),P.node.style.setProperty("--sw",`${N.width.toFixed(0)}px`));let ut=N.width/P.base,bt=Math.abs(ut-1)<.002?`translate(${Math.round(N.left)}px, ${Math.round(N.top)}px)`:`translate(${N.left.toFixed(1)}px, ${N.top.toFixed(1)}px) scale(${ut.toFixed(4)})`;P.move!==bt&&(P.move=bt,P.node.style.transform=bt)}function x(P){let N=p.get(P.code);if(!N){let qt=bn("article","lobby-screen");qt.hidden=!0;let tt=bn("canvas","lobby-screen-picture");tt.setAttribute("aria-hidden","true");let dt=bn("span","lobby-screen-live","Live"),Nt=bn("a","lobby-screen-watch");qt.append(tt,dt,Nt),u.append(qt),N={node:qt,picture:tt,live:dt,action:Nt},p.set(P.code,N)}let et=P.map||`Lobby ${P.code}`;N.node.setAttribute("aria-label",`${et}, game ${P.code}`);let ot=P.status==="finished",ut=P.status!=="cancelled"&&P.status!=="queued",bt=ot?"Watch replay":ut?"Watch game":P.status==="queued"?"Starting soon":"No contest";if(N.action.textContent!==bt&&(N.action.textContent=bt),ut?N.action.setAttribute("href",P.href):N.action.removeAttribute("href"),N.action.setAttribute("aria-label",`${bt}: ${et}, game ${P.code}`),N.node.classList.toggle("is-mine",P.code===g),N.game?.status!==P.status&&!ut&&(N.drawn=!1,N.render=null,N.node.classList.remove("has-start")),N.game=P,!N.town||N.town!==P.town){N.drawn=!1,N.render=null,N.town=P.town,N.node.classList.remove("has-start");let qt=e(P.town);N.node.style.setProperty("--art",qt?`url("${qt}")`:"none");let tt=P.town&&e(`${P.town}-portrait`);tt?N.node.style.setProperty("--portrait-art",`url("${tt}")`):N.node.style.removeProperty("--portrait-art")}return w(N),N}let F=[],C=!1;function I(P){!i||P.queued||!P.game?.town||P.game.status==="queued"||P.game.status==="cancelled"||(P.queued=!0,F.push(P),D())}function D(){if(C||!F.length)return;let P=F.shift(),N=P.town;if(!P.node.isConnected){P.queued=!1,D();return}C=!0;let et=P.game.status,ot=()=>{P.queued=!1,P.node.isConnected&&et!==P.game.status&&I(P),C=!1,setTimeout(D,120)};i(P.game).then(ut=>{ut&&P.town===N&&P.node.isConnected&&et===P.game.status&&(ut(P.picture,P.rect),P.render=ut,P.ratio=P.rect&&P.rect.width/P.rect.height,P.drawn=!0,P.node.classList.add("has-start"),w(P))}).catch(ut=>{console.warn("Could not draw the match on the stand",ut)}).finally(ot)}setInterval(()=>{if(!(u.hidden||document.hidden))for(let P of p.values())!P.node.hidden&&P.game?.status==="running"&&I(P)},5e3);function S(){let P=d[_];if(!P)return;let N=d.length,et=P.code===g;c.textContent=P.map||`Lobby ${P.code}`,h.textContent=`${et?"Your game":`Game ${_+1} of ${N}`} \xB7 ${P.code}`,r.classList.toggle("is-mine",et),o.disabled=a.disabled=N<2}let U=0,J=-1e9,q=-1e9,K=null,Z=()=>!r.hidden&&d.length>1;n.addEventListener("wheel",P=>{if(!Z())return;P.preventDefault();let N=performance.now(),ot=(Math.abs(P.deltaX)>Math.abs(P.deltaY)?P.deltaX:P.deltaY)*(P.deltaMode===1?16:P.deltaMode===2?400:1);if(N<q&&N-J<650){q=N+220;return}U+=ot,Math.abs(U)>=80&&(s(Math.sign(U)),U=0,J=N,q=N+220)},{passive:!1}),n.addEventListener("pointerdown",P=>{Z()&&P.pointerType!=="mouse"&&(K={x:P.clientX,id:P.pointerId})}),n.addEventListener("pointerup",P=>{if(!K||P.pointerId!==K.id)return;let N=P.clientX-K.x;K=null,Math.abs(N)>50&&s(N<0?1:-1)}),n.addEventListener("pointercancel",()=>{K=null});let V=P=>{Z()&&(P.key==="ArrowLeft"&&(P.preventDefault(),s(-1)),P.key==="ArrowRight"&&(P.preventDefault(),s(1)),P.key==="Home"&&(P.preventDefault(),s(0,!0)))};return r.addEventListener("keydown",V),u.addEventListener("keydown",V),o.addEventListener("click",()=>s(-1)),a.addEventListener("click",()=>s(1)),{set(P,N){d=P,g=N;let et=new Set(P.map(bt=>bt.code));for(let[bt,qt]of p)et.has(bt)||(qt.node.remove(),p.delete(bt));let ot=p.size===0;for(let bt of P)if(p.has(bt.code)||ot&&bt.code===N){let qt=p.get(bt.code)?.game?.status,tt=x(bt);qt&&qt!==bt.status&&I(tt)}let ut=p.get(N);ut&&!ut.drawn&&I(ut),S()},place(P){if(P.length){let{top:et,width:ot,height:ut}=P[0].rect;r.style.setProperty("--tv-half",`${Math.round(ot/2)}px`),r.style.setProperty("--tv-middle",`${Math.round(et+ut/2)}px`)}let N=new Set;for(let{index:et,rect:ot}of P){let ut=d[et];if(!ut)continue;let bt=x(ut);N.add(ut.code),y(bt,ot,!1),bt.rect=ot,bt.node.hidden=!1,bt.drawn||I(bt)}for(let[et,ot]of p)N.has(et)||(ot.node.remove(),p.delete(et));clearTimeout(m),m=setTimeout(()=>{for(let et of p.values())if(et.rect){y(et,et.rect,!0);let ot=et.rect.width/et.rect.height;et.render&&(!et.ratio||Math.abs(et.ratio-ot)>.02)&&(et.render(et.picture,et.rect),et.ratio=ot)}},160)},current(P){_=P,S()},show(P){r.hidden=u.hidden=f.hidden=!P}}}var Ti={h:1,me:1.12},ni={unit:1/31,view:[-14,-38,28,40],handle:11.9,gap:4.2,eye:[4.7,7],basket:8.2},jd={bean:{w:23,top:-19,eyes:-9},round:{w:21,top:-20.5,eyes:-10},box:{w:22,top:-18,eyes:-9},tall:{w:17,top:-24,eyes:-12.5},dome:{w:25,top:-16,eyes:-8}},rv=Object.keys(jd);var cn={half:6.4,row:1.5,space:1.5,max:6,phases:2,jitter:[.12,.16]},qa={height:2.75,dist:6,lead:.27,feet:.945},tp={height:1.1,dist:2.5,lead:.42,feet:.955};var Ya=.9,so=4.2,$a=3.3,Xa=(n,t)=>n.map((e,i)=>e-t[i]),no=(n,t)=>n[0]*t[0]+n[1]*t[1]+n[2]*t[2],zh=(n,t)=>[n[1]*t[2]-n[2]*t[1],n[2]*t[0]-n[0]*t[2],n[0]*t[1]-n[1]*t[0]],Vh=n=>{let t=Math.hypot(...n);return n.map(e=>e/t)},Me=(n,t,e)=>Math.min(e,Math.max(t,n)),We=(n,t,e)=>n+(t-n)*e,hn=n=>n*n*n*(n*(n*6-15)+10);function _e(n,t){let e=Math.imul(n+1,2654435761)^Math.imul(t+7,2246822507);return e=Math.imul(e^e>>>15,739982445),e=Math.imul(e^e>>>12,695872825),((e^e>>>15)>>>0)/4294967296}function Za({loc:n,target:t,f:e,cx:i,cy:s}){let r=Vh(Xa(t,n)),o=Vh(zh(r,[0,0,1])),a=zh(o,r);return{loc:n,target:t,f:e,cx:i,cy:s,forward:r,right:o,up:a,depth:l=>no(Xa(l,n),r),project(l){let c=Xa(l,n),h=Math.max(.05,no(c,r));return{x:i+e*no(c,o)/h,y:s-e*no(c,a)/h,depth:h}}}}function xs({yaw:n,dist:t,height:e,f:i,cx:s,cy:r}){let o=Math.sin(n),a=Math.cos(n),l=[t*o,-t*a,e];return{...Za({loc:l,target:[l[0]-o*1e3,l[1]+a*1e3,e],f:i,cx:s,cy:r}),view:{yaw:n,dist:t,height:e,f:i,cx:s,cy:r}}}var ep=(n,t,e)=>Object.fromEntries(Object.keys(n).map(i=>[i,i==="f"?Math.exp(We(Math.log(n.f),Math.log(t.f),e)):We(n[i],t[i],e)]));function Xh(n,{height:t,dist:e,lead:i,feet:s},r,o=.5){let a=n.height,l=Ti.h*Ti.me,c=i*a*e/l;return{yaw:r,dist:e,height:t,f:c,cx:n.left+n.width*o,cy:n.top+a*(s-i*t/l)}}function hr(n){let t=n.focus??.5,e=Math.min(1-t,t-(t>.5?.33:0)),i=n.width*(1-t)-.11*Math.min(n.width,n.height),s=n.dock&&i<(n.width<=1032?235:280)?62:0,r=Math.max(96,n.height-s),o=Math.min(r,n.width*e/.54),a=n.top+(r-o)*.52;return Xh({...n,top:a,height:o},qa,0,t)}function ro(n){let t=Math.min(n.height,n.width*.96),e=n.top+(n.height-t)*.55;return Xh({...n,height:t,top:e},tp,Math.PI)}var Ja=n=>n===0?1:Math.min(cn.max,n+1);function np(n){let t=cn.space,e=(Ja(n)-1)/2%1*t,s=n%cn.phases/cn.phases*t-e;for(;s>t/2;)s-=t;for(;s<=-t/2;)s+=t;return s}var cr=[{k:0,row:0,x:0,y:0}];function qh(n){for(let t=cr.at(-1).row+1;cr.length<=n;t++){let e=Ja(t),i=[],s=np(t);for(let r=0;r<e;r++)i.push((r-(e-1)/2)*cn.space+s);i.sort((r,o)=>Math.abs(r)-Math.abs(o)||r-o);for(let r of i){let o=cr.length;cr.push({k:o,row:t,x:r+(_e(o,1)-.5)*2*cn.jitter[0],y:t*cn.row+(_e(o,2)-.5)*2*cn.jitter[1]})}}return cr[n]}var io={slope:.09,rise:1.35,length:32},ur=n=>n.cy-Math.max(0,n.forward[1])*n.f*io.slope,un=n=>n>0?io.slope*n+io.rise*(1-Math.exp(-n/io.length)):0,Yh=n=>[n.x,n.y,un(n.y)];var ip=3,sp=()=>Array.from({length:ip},(n,t)=>Ja(t+1)).reduce((n,t)=>n+t,0);function $h(n,t,e=[]){let i=Math.min(sp(),t.length),s=h=>typeof e[h]=="number"&&Number.isFinite(e[h])?e[h]:-1/0,r=t.map((h,u)=>u).sort((h,u)=>s(u)-s(h)||h-u).slice(0,i),o=new Map,a=new Set;r.forEach((h,u)=>{o.set(t[h],u+1),a.add(u+1)});for(let h of t){if(o.has(h))continue;let u=n.get(h);u!==void 0&&u>i&&!a.has(u)&&(o.set(h,u),a.add(u))}let l=i+1;for(let h of t)if(!(o.has(h)||!n.has(h))){for(;a.has(l);)l++;o.set(h,l),a.add(l)}let c=Math.max(i,...a);for(let h of t)o.has(h)||(o.set(h,++c),a.add(c));return o}function Zh(n){let t=n.map(()=>0);return n.map((e,i)=>[e,i]).filter(([e])=>typeof e=="number"&&Number.isFinite(e)).sort((e,i)=>i[0]-e[0]||e[1]-i[1]).slice(0,3).forEach(([,e],i)=>{t[e]=i+1}),t}var rp=[60,30,20,15];function Jh({share:n=.75,steps:t=rp,settle:e=2e3,hold:i=4e3,window:s=12}={}){let r=0,o=0,a=-1,l=-1,c=t.map(()=>i),h=t.map(()=>-1/0),u=[],f=[],d=[],g=p=>1e3/t[p],_=p=>[...p].sort((w,y)=>w-y)[p.length>>1],m=()=>{u=[],f=[],d=[],a=l=-1};return{get fps(){return t[r]},get interval(){return g(r)},room(p){return r===0&&u.length>0&&o<n*p},frame(p,w,y,x=p){if(u.push(p),f.push(x),d.push(w>g(r)+12?1:0),u.length>s&&(u.shift(),f.shift(),d.shift()),o=_(u),u.length<s)return!1;let F=d.reduce((I,D)=>I+D,0)/d.length,C=o>n*g(r);if((C||F>.5)&&r<t.length-1)return C||(h[r]=y+c[r],c[r]=Math.min(c[r]*2,6e4)),r++,m(),!1;if(r>0&&y>h[r-1]&&o<n*.85*g(r-1)&&F<.2){if(a<0)a=y;else if(y-a>e)return r--,m(),!1}else a=-1;if(r===t.length-1&&(F>.5&&!C||C&&o>3*_(f))){if(l<0)l=y;else if(y-l>e)return m(),!0}else l=-1;return!1}}}var Ka=.52;function Kh(n,t=0){let e=(n/Ka+t)*Math.PI;return{bounce:Math.abs(Math.sin(e)),sway:Math.sin(e),squash:1-.05*Math.abs(Math.cos(e))}}function Qh(n,t=so){let e=Me(n/Ya,0,1),i=hn(Me((e-.15)/.6,0,1));return{rift:e<.2?hn(e/.2):e>.75?1-hn((e-.75)/.25):1,beam:Math.sin(Me(e/.85,0,1)*Math.PI),lift:i*t,alpha:1-Me((e-.55)/.2,0,1),done:e>=1}}var _s=[[0,2.4],[1.4,2.7],[2.8,3]],Hh=[[0,2],[-2.77,2],[2.77,2],[-1.7,1],[1.7,1],[-1.2,0],[1.2,0],[-3.2,1],[3.2,1],[-3,0],[3,0]],Kt={gap:40,seats:Hh.map(([n,t])=>[n,_s[t][0],_s[t][1]]),seatRow:Hh.map(([,n])=>n),rows:_s,bench:1.4,wall:7.6,parapet:.2,width:8.4,screen:{y:-2.65,w:12.8,h:5.6,z:2.18},cam:{back:6.55,height:4.72,feet:.888,top:.12},far:26.8,final:12.2},Qa=n=>[_s[n][0]-Kt.bench/2,n===_s.length-1?Kt.wall:_s[n][0]+Kt.bench/2],Gh=[[-1.3,-.6],[1.3,-.6],[-2.4,-1.4],[2.4,-1.4],[-1.2,-2.4],[1.2,-2.4],[-2.6,-3],[2.6,-3],[-1.8,-4],[1.8,-4]],jh=(n,t=Kt.final)=>[-n*Kt.gap,-t,0],oo=(n,t,e=Kt.final,i=Kt.seats)=>{let[s,r,o]=i[Math.min(t,i.length-1)],a=jh(n,e);return[a[0]+s,a[1]+r,a[2]+o]},op=[0,-1.45,1.45,-1.04,1.04,-.83,.83,-2.28,2.28,-2.52,2.52];function tu(n){let{back:t,feet:e,top:i}=Kt.cam,s=Kt.screen,r=n.width/n.height,o=hn(Me((1.42-r)/.9,0,1)),a=Math.min((.525+.35*o)*n.width,1.045*n.height),l=Kt.cam.height+2.25*o,c=o?Kt.seats.map(([p,w,y],x)=>[We(p,op[x],o),w,y]):Kt.seats,h=n.top+e*n.height-a*(l-c[0][2])/(t-c[0][1]),u=t-s.y,f=Me(.99-.13*r,.685,.92),d=Math.min(.28*n.height,Math.max(52,70-n.top,(i-.022*o)*n.height)),g=Math.min(32,f*n.width*u/a),_=We(s.z,1.18,o),m=l-_+(h-n.top-d)*u/a;return{back:t,height:l,f:a,cy:h,seats:c,screen:{y:s.y,w:g,h:m,z:_}}}var eu=n=>tu(n).screen;function ys(n,t=0){let{back:e,height:i,f:s,cy:r,seats:o,screen:a}=tu(n),l=[-t*Kt.gap,-Kt.final+e,i];return{...Za({loc:l,target:[l[0],l[1]-1e3,i],f:s,cx:n.left+n.width/2,cy:r}),seats:o,screen:a}}function ap(n,t,e,i=0){return{...Za({loc:n.loc.map((s,r)=>We(s,t.loc[r],e)+(r===2?i:0)),target:n.target.map((s,r)=>We(s,t.target[r],e)+(r===2?i:0)),f:Math.exp(We(Math.log(n.f),Math.log(t.f),e)),cx:We(n.cx,t.cx,e),cy:We(n.cy,t.cy,e)}),screen:t.screen,seats:t.seats}}function ja(n,t,e=Kt.final){let i=n.screen??Kt.screen,s=jh(t,e),r=n.project([s[0]-i.w/2,s[1]+i.y,i.z+i.h]),o=n.project([s[0]+i.w/2,s[1]+i.y,i.z]);return{left:Math.min(r.x,o.x),top:Math.min(r.y,o.y),width:Math.abs(o.x-r.x),height:Math.abs(o.y-r.y),depth:r.depth}}function tl(n,t,e){if(e<5)return n-t;let i=(n-t)%e;return i>e/2&&(i-=e),i<=-e/2&&(i+=e),i+0}var qi={swing:1.34,sprint:1.6,jump:1.04,crane:1.24},nu=1.08,iu=nu+qi.sprint,su=(Kt.far-Kt.final)/qi.sprint/.92,Yi=iu+qi.crane+.1,ru=.32,el=n=>1.09+Math.floor(n/2)*.072+n%2*.032,ao=n=>n===0?[0,0]:Gh[(n-1)%Gh.length],lp=n=>ao(n)[1]/su,Xi=n=>Me(n,0,1),Wh=n=>n*n*(3-2*n);function ou(n){let t=Xi((n-nu)/qi.sprint),e=(t<.16?t*t/.32:t-.08)/.92,i=n-iu,s=Xi(i/qi.crane);return{t:n,since:i,swing:Wh(Xi((n-.08)/qi.swing)),dist:We(Kt.far,Kt.final,e),speed:su*Xi(t/.16),walking:t>0&&t<1,crane:Wh(s),lift:4*s*(1-s)**2*(3.75+4.85*s),screens:hn(Xi((i-.49)/.58)),done:n>=Yi}}function au(n,t){let e=ep(hr(n),ro(n),t.swing),i=Math.sin(Math.PI*t.swing),s=hn(Xi((t.since+.69)/.65));e.dist+=.6*i+.47*s,e.height+=.28*i+.1*s;let r=xs(e),o=ys(n);return t.crane?ap(r,o,t.crane,t.lift):{...r,screen:o.screen,seats:o.seats}}function lu(n,t,e=Kt.seats){let i=(t.since-lp(n))/qi.jump,[s,r]=ao(n);if(i<=0)return{phase:i,point:[s,r,0]};let[o,a,l]=e[n],c=Xi(i),h=4*c*(1-c),u=[We(s,o,hn(c)),We(Kt.final,a,c)-t.dist,l*c+h*(n?3.26:3.46)];return{phase:i,point:u}}var Wn=Math.PI*2,ii=n=>Me(n,0,1),lo=1.34;function cu(n,t,e,i,s){let r=i?.45:ii(e/lo),o=i?1:hn(ii(r*7))*hn(ii((1-r)*5)),a=n.K*s,l=ii((50-a)/32),c=i?0:o*l,h=a+Math.max(0,Math.min(45,(n.y-22)*.4)-a)*c,u=ii((r-.08)/.55),f=4*u*(1-u),d=Math.sin(Math.PI*ii(r/.09))+Math.sin(Math.PI*ii((r-.61)/.13)),g=1,_=0,m=0;i||(t==="jump"?(m=.74*f,g+=.07*f-.19*d,_=-8*Math.sin(Wn*u)):t==="happy"?(_=11*o*Math.sin(r*Wn*2.6),g+=.06*o*Math.cos(r*Wn*4)):(_=-8*o,g+=.06*o*Math.sin(r*Wn*2.4)));let p=Math.min(Math.max(0,n.y-h*g-28),h*(m+.74*c));return{...n,K:h/s,lift:p,sy:g,sx:1/Math.sqrt(g),tilt:_,alpha:n.alpha+(1-n.alpha)*o,t:r,h,strength:o,kind:t,still:i}}function hu(n,t,e,i){n.beginPath(),n.moveTo(t,e-i),n.quadraticCurveTo(t+.13*i,e-.12*i,t+i*.73,e),n.quadraticCurveTo(t+.11*i,e+.12*i,t,e+i),n.quadraticCurveTo(t-.11*i,e+.12*i,t-i*.73,e),n.quadraticCurveTo(t-.13*i,e-.12*i,t,e-i),n.fill()}function cp(n,t,e,i){n.save(),n.translate(t,e),n.scale(i,i),n.beginPath(),n.moveTo(0,.95),n.bezierCurveTo(-2,-.42,-.55,-1.42,0,-.64),n.bezierCurveTo(.55,-1.42,2,-.42,0,.95),n.strokeStyle="#fff2ef",n.lineWidth=.16,n.stroke(),n.fillStyle="#fa385c",n.fill(),n.fillStyle="#ffb4bd",n.beginPath(),n.ellipse(-.43,-.44,.14,.23,.7,0,Wn),n.fill(),n.restore()}function uu(n,{x:t,y:e,h:i,t:s,strength:r,kind:o,lift:a,still:l}){let c=Me(i*.095,5,17);if(n.save(),n.globalAlpha=r,n.lineCap=n.lineJoin="round",n.translate(t,e-a-.38*i),o==="love")for(let h=0;h<5;h++){let u=ii((s-h*.075)*1.55),d=(h%2?-1:1)*(i*(.39+h*.033)+c*Math.sin(u*Math.PI));u>0&&u<1&&cp(n,d,-.55*i*u-c*2*u,c*(1.3-.11*h)*Math.sin(Math.PI*u))}else if(o==="happy")for(let h of[-1,1]){n.fillStyle="#ff9391",n.beginPath(),n.ellipse(h*.255*i,.188*i,.054*i,.027*i,0,0,Wn),n.fill();for(let u=0;u<3;u++){n.fillStyle=u===1?"#fffcee":"#ffda52";let f=Math.sin(s*Wn*2+u*2);hu(n,h*(.48+.105*(u%2))*i,(.11-.24*u+.046*f)*i,c*(1+.41*f))}}else{n.lineWidth=Math.max(2,c*.22);for(let h of[-1,1]){n.strokeStyle="#b9f6ff";let u=h*.48*i;n.beginPath(),n.moveTo(u-c*.48,c*1.1),n.lineTo(u,c*.54),n.lineTo(u+c*.48,c*1.1),n.moveTo(u,c*.54),n.lineTo(u,c*1.7+i*.15),n.stroke()}if(!l){let h=ii((s-.61)*3);n.globalAlpha*=1-h,n.strokeStyle="#fff1b6",n.beginPath(),n.ellipse(0,.38*i+a,(.32+.5*h)*i,(.08+.07*h)*i,0,0,Wn),n.stroke()}}n.restore()}function fu(n,{width:t,height:e},i){let s=n-3;if(s<0)return null;let r=Math.floor(s/36),o=s%36;if(o>9.2)return null;let a=o/9.2,l=r%2?1:-1,c=ur(i),h=Math.min(178,c*1.1,e*.235,t*.25),u=(t+h*2.6)*(l>0?a:1-a)-h*1.3,f=c*.46-.12*h*Math.cos(Wn*a)+.045*h*Math.sin(Wn*a*3);return{progress:a,direction:l,x:u,y:f,height:h}}function du(n,t,e){let{x:i,y:s,height:r,direction:o}=t;n.save(),n.translate(i,s),n.scale(o*r,r);for(let a=0;a<26;a++){let l=(_e(a,55)+e*.79)%1;n.globalAlpha=(1-l)*.95,n.fillStyle=a%3?"#ffdf8b":"#fffefa",hu(n,-.84-l*1.48,.31+l*.2*Math.cos(a*52+l*2),.013+.018*_e(a,11))}n.restore()}fr();var dr="#ffcc65",vs="#fff7e4",pu=[dr,vs,"#ec2442","#ff9042","#ffeb9a","#fa5672"],hp=[-1,1];function co(n,t,e,i){if(!(e>0&&e<1))return;let s=t.K*(i?32:24),r=1-(1-e)**2;n.save(),n.translate(t.x,t.y),n.scale(s,s),n.globalAlpha=.84*(1-e),n.strokeStyle=vs,n.lineWidth=.018+.03*(1-e),n.beginPath(),n.ellipse(0,0,.33+r*.56,.055+r*.108,0,0,Math.PI*2),n.stroke();for(let o of hp)for(let a=0;a<(i?7:4);a++){let l=o*(.24+r*(.35+.48*_e(a,23))),c=.064-e*(.45+_e(a,14)*1.06)+.88*e*e;n.fillStyle=a%2?vs:dr,n.beginPath(),n.ellipse(l,c,.014,.027+(1-e)*.03,o*.65,0,Math.PI*2),n.fill()}n.restore()}function mu(n,t,e,i){let s=t.phase/.65,r=Math.sin(Math.PI*s),o=t.K*31;n.save(),n.translate(t.x,t.y-t.lift),n.scale(o,o),n.globalAlpha=r*.94,n.save(),n.scale(1,.55);let a=n.createRadialGradient(0,0,.03,0,0,.55);a.addColorStop(0,vs),a.addColorStop(.38,dr),a.addColorStop(.7,(wn[i]||dr)+"6b"),a.addColorStop(1,"#ffb14200"),n.fillStyle=a,n.fillRect(-.55,-.55,1.1,1.1),n.restore();for(let l=0;l<(e?14:7);l++){let c=(1.18*s+_e(l,81))%1,h=(_e(l,49)-.5)*(.58+.38*c),u=.04+c*(.32+.45*_e(l,57)),f=.047*(1-.8*c);n.globalAlpha=r*(1-c*.73),n.fillStyle=l%3?dr:vs,n.beginPath(),n.moveTo(h,u-1.8*f),n.lineTo(h+f,u),n.lineTo(h,u+1.8*f),n.lineTo(h-f,u),n.fill()}n.restore()}function gu(n,{width:t,height:e},i,s){let r=Me((s.t-1.28)*3,0,1)*Me((.3-s.since)*2,0,1);if(r){n.save(),n.globalAlpha=.4*r,n.fillStyle=vs,n.beginPath();for(let o=0;o<32;o++){let a=o%2?-1:1,l=(s.t*(1.35+_e(o,15))+_e(o,16))%1,c=.64+.5*l,h=.048+l*.16,u=a*t*.5,f=e*(_e(o,27)*1.4-.7),d=i.cx+c*u,g=i.cy+c*f;n.moveTo(d,g),n.lineTo(d+u*h,g+f*h-1.8*l),n.lineTo(d+u*h,g+f*h+1.8*l)}n.fill(),n.restore()}}function _u(n,{width:t,height:e},i){if(i<-.72||i>1.2)return;let s=Math.min(t,e*2),r=Me(e*.009,3,8),o=t<640?46:84;n.save();for(let a=0;a<o;a++){let l=i+.72-_e(a,77)*.32;if(l<=0||l>=1.6)continue;let c=a%2?-1:1,h=(l*8+_e(a,37)*4)*c,u=t*(.5+.422*c)-c*s*(_e(a,87)-.31)*.51*l/(1+l),f=e*(.72-(1.4+_e(a,32)*1.36)*l+1.69*l*l);u<-10||u>t+10||f>e+10||f<-10||(n.globalAlpha=.97*Me((1.6-l)*2.2,0,1),n.fillStyle=pu[a%pu.length],n.save(),n.translate(u,f),n.rotate(h),n.fillRect(-r,-.45*r,2*r,r*(.12+.86*Math.abs(Math.cos(1.73*h)))),n.restore())}n.restore()}function xu(n,{winter:t,newYear:e}){let i=n.createLinearGradient(0,0,0,320);i.addColorStop(0,"#8e0f32"),i.addColorStop(.4,"#de173f"),i.addColorStop(1,"#7b0929"),n.fillStyle=i,n.fillRect(0,0,840,320);for(let s=0;s<840;s+=40)for(let r=0;r<320;r+=40)(s+r)%80||(n.fillStyle="rgba(255, 212, 155, .065)",n.fillRect(s,r,40,40));n.fillStyle="#560d29",n.fillRect(0,5,840,34),n.fillRect(0,279,840,35),n.fillStyle=e?"#ffc552":"#ff8193";for(let s of[5,37,279,311])n.fillRect(0,s,840,3);for(let s of[22,297])for(let r=20;r<840;r+=32){let o=n.createRadialGradient(r,s,3,r,s,21);o.addColorStop(0,"#ffca54"),o.addColorStop(1,"rgba(255,112,39,0)"),n.fillStyle=o,n.fillRect(r-21,s-21,42,42),n.fillStyle="#ffffdf",n.beginPath(),n.arc(r,s,5,0,Math.PI*2),n.fill()}n.save(),n.translate(420,242),n.scale(5.3,5.3),n.fillStyle=n.strokeStyle="#fff",n.beginPath(),n.moveTo(-11.5,-6),n.bezierCurveTo(-11.5,-15,-6.8,-19.5,0,-19.5),n.bezierCurveTo(6.8,-19.5,11.5,-15,11.5,-6),n.bezierCurveTo(11.5,-2,9.4,0,5.2,0),n.lineTo(-5.2,0),n.bezierCurveTo(-9.4,0,-11.5,-2,-11.5,-6),n.fill(),n.beginPath(),n.moveTo(-5.6,-26),n.bezierCurveTo(-5.6,-33,5.6,-33,5.6,-26),n.lineWidth=1.8,n.stroke(),n.beginPath(),n.moveTo(-8.4,-26.6),n.lineTo(8.4,-26.6),n.lineTo(6.8,-21),n.lineTo(-6.8,-21),n.fill(),n.fillStyle="#c8102e";for(let s of[-4.2,4.2])n.beginPath(),n.ellipse(s,-9,2.5,3.5,0,0,Math.PI*2),n.fill();n.restore();for(let s of[-1,1]){n.save(),n.translate(420,158),n.scale(s,1),n.lineWidth=15,n.lineJoin=n.lineCap="round";for(let r=0;r<3;r++){let o=156+r*65;n.strokeStyle=e?"#ffc965":["#fff4db","#ffc3ad","#f88077"][r],n.beginPath(),n.moveTo(o+33,-46),n.lineTo(o,0),n.lineTo(o+33,46),n.stroke()}n.restore()}if(t){n.fillStyle="#f8f8ff",n.fillRect(0,0,840,6);for(let s=0;s<=840;s+=60)n.beginPath(),n.ellipse(s,4,33,5+Math.cos(s)*2,0,0,Math.PI*2),n.fill()}}function sl(n,t,e,i,s){let r=n.createLinearGradient(0,t,0,e);return r.addColorStop(0,i),r.addColorStop(1,s),r}function si(n,t,e,i,s,r,o="transparent"){n.save(),n.translate(t,e),n.scale(i,s);let a=n.createRadialGradient(0,0,0,0,0,1);a.addColorStop(0,r),a.addColorStop(1,o),n.fillStyle=a,n.fillRect(-1,-1,2,2),n.restore()}function yu(n,t,e,i,s,r){n.fillStyle=r,n.beginPath(),n.ellipse(t,e,i,s,0,0,Math.PI*2),n.fill()}function up(n,t,e,i,s,r=!0,o){n.save(),n.translate(t,e);let a=.83+.17*Math.sin(s*7);if(n.scale(i/200*a,i/200),si(n,5,-2,83,15,r?"#28347699":"#2f363779"),o?.naturalWidth){n.transform(1,0,.024*Math.cos(s*9),1,0,0);let h=o.naturalWidth/4;n.drawImage(o,s%3?h:0,0,h,o.naturalHeight,-69,-204,138,209),n.restore();return}n.fillStyle=r?"#272958":"#634137",n.fillRect(-6,-44,12,43);let l=s%2?4:5,c=Math.cos(s*9)*7;for(let h=0;h<l;h++){let u=h/(l-1),f=(68-43*u)*(1+.065*Math.cos(h*7+s)),d=c*u,g=-22-125*u,_=-100-99*u,m=Math.sin(s+h*15)*5;if(n.beginPath(),n.moveTo(d,_),n.quadraticCurveTo(d-f*.42,g-26,d-f,g+m),n.quadraticCurveTo(d,g+19,d+f,g-m),n.quadraticCurveTo(d+f*.49,g-23,d,_),n.fillStyle=r?sl(n,_,g,"#566abe","#171f4e"):sl(n,_,g,"#45856d","#184254"),n.fill(),n.beginPath(),n.moveTo(d,_),n.quadraticCurveTo(d-f*.42,g-26,d-f,g+m),n.quadraticCurveTo(d-f*.38,g+7,d-f*.09,g+9),n.closePath(),n.fillStyle=r?"#415998":"#318469",n.fill(),r){let p=g-10-s%4*1.6;n.beginPath(),n.moveTo(d,_-1),n.quadraticCurveTo(d-f*.47,g-29,d-f*.89,p+m+4),n.quadraticCurveTo(d-f*.58,p+8,d-f*.27,p-2),n.quadraticCurveTo(d-f*.18,p+9,d+f*.11,p+5),n.quadraticCurveTo(d+f*.29,p-1,d+f*.89,p-m+3),n.quadraticCurveTo(d+f*.32,p-18,d,_-1),n.fillStyle=sl(n,_,p+10,"#ecedff","#839de3"),n.fill(),n.beginPath(),n.moveTo(d,_),n.quadraticCurveTo(d-f*.47,g-29,d-f*.89,p+m+4),n.lineTo(d-f*.28,p-6),n.fillStyle=h===l-1?"#ffe4d9":"#d2dcff",n.fill()}}r&&yu(n,0,-1,14,3,"#899ee13b"),n.restore()}function fp(n,t){si(n,90,161,89,14,"#313564c9");let e=t.naturalWidth/4;n.drawImage(t,2*e,t.naturalHeight-e,e,e,9,9,162,162)}function dp(n,t){n.fillStyle="#5a3b2d",n.fillRect(0,0,80,60),n.fillStyle="#d1b8a2",n.fillRect(3,6,74,50),t&&(n.fillStyle="#bf1637",n.fillRect(0,0,80,6));for(let e of[12,46])n.fillStyle="#5a3b2d",n.fillRect(e,16,22,27),n.fillStyle="#ffd59e",n.fillRect(e+2,18,18,23)}function pp(n,t,e){if(e){si(n,82,240,38,7,"#44385198");let i=e.naturalWidth/4;n.drawImage(e,3*i,0,i,e.naturalHeight,0,2,160,243),si(n,80,50,65,66,"#ffb4535e"),si(n,80,50,29,34,"#fff9b68c");return}n.fillStyle="#292144",n.fillRect(76,65,8,172),n.fillRect(72,211,16,27),n.fillRect(65,235,30,4),n.beginPath(),n.moveTo(56,43),n.lineTo(80,22),n.lineTo(104,43),n.lineTo(96,83),n.lineTo(64,83),n.fill(),n.fillStyle="#ffe5a1",n.fillRect(63,45,34,32),n.fillStyle="#764034",n.fillRect(72,45,3,32),t&&(n.fillStyle="#edf0ff",n.beginPath(),n.moveTo(52,42),n.quadraticCurveTo(78,2,108,42),n.fill(),yu(n,80,239,27,5,"#d6e0ff")),si(n,80,61,80,80,t?"#ffb34fd9":"#ffe4ad8a"),si(n,80,61,34,34,"#fffaba")}function vu(n,t,e){let i=new Map;function s(c,h,u,f){if(!i.has(c)){let d=t(h,u,1);f(d.getContext("2d")),i.set(c,e(d))}return i.get(c)}let r=[],o,a;function l(){for(let c of r)c?.image.close?.();r.length=0}return{clearStreet:l,distant(c,h,u,f,d){let g=(h%12+12)%12,_=f/u.depth,m=r[g];if(!m||m.id!==h||m.f!==f||Math.abs(u.depth-m.depth)>u.depth*u.depth/2400){let p=Math.min(20,Math.ceil(_*1.05)),w=t(10,8,p),y=w.getContext("2d");y.setTransform(p/_,0,0,p/_,5*p-u.x*p/_,6.6*p-u.y*p/_),d(y),m?.image.close?.(),m=r[g]={id:h,depth:u.depth,f,image:e(w)}}c.drawImage(m.image,u.x-5*_,u.y-6.6*_,10*_,8*_)},dispose(){l();for(let c of i.values())c.close?.();i.clear(),o=a=null},setWalls(c){if(o||!c?.naturalWidth)return;let h=c.naturalWidth/4,u=c.naturalHeight/2;o=Array.from({length:8},(f,d)=>({sheet:c,x:d%4*h+1,y:(d>>2)*u+1,width:h-2,height:u-2})),l()},setDetails(c){if(!(a||!c?.naturalWidth)){a=c;for(let[h,u]of i)(h==="lamp"||h.startsWith("pine"))&&(u.close?.(),i.delete(h))}},wall:c=>o?.[c]??s("wall"+c,80,60,h=>dp(h,c===0||c===4||c===5||c===7)),pine(c){let h=a?c%4:c;return s("pine"+h,154,216,u=>up(u,77,203,199,h,n,a))},lamp:()=>s("lamp",160,248,c=>pp(c,n,a)),bot:()=>a&&s("bot",180,180,c=>fp(c,a)),light:()=>s("light",128,64,c=>si(c,64,32,64,32,"#ffbd757a")),shade:()=>s("shade",128,64,c=>si(c,64,32,64,32,n?"#28326dad":"#163c44a1"))}}var mp=[["#ffd070","#fff9dc","rgba(255, 173, 70, .24)"],["#ff789f","#ffe3e3","rgba(255, 94, 128, .25)"],["#77ebff","#e8ffff","rgba(85, 209, 255, .22)"]],Mu=Array.from({length:32},(n,t)=>{let e=(t+.18*Math.cos(7*t))*Math.PI/16,i=(t%2?.65:1)+.095*Math.sin(5*t);return[Math.cos(e)*i,Math.sin(e)*i]});function ri(n,t,e,i,s,r){if(t<-.56||t>1.8||s<4)return;let[o,a,l]=mp[r];if(n.save(),n.translate(e,i),n.scale(s,s),n.lineCap="round",t<0){let c=-t/.56;n.globalAlpha*=1-c*c,n.strokeStyle=o,n.lineWidth=.017,n.beginPath(),n.moveTo(.17*c,2.1*c*c),n.lineTo(.17*c+.04,2.1*c*c+.5*c+.06),n.stroke(),n.fillStyle=a,n.beginPath(),n.arc(.17*c,2.1*c*c,.029,0,Math.PI*2),n.fill()}else{let c=n.globalAlpha*Math.min(1,(1.8-t)*1.18),h=1-Math.exp(-3.6*t),u=n.createRadialGradient(0,0,0,0,0,1);u.addColorStop(0,l),u.addColorStop(1,"rgba(255,230,180,0)"),n.globalAlpha=c,n.fillStyle=u,n.fillRect(-1,-1,2,2);for(let f=-1;f<2;f++){n.globalAlpha=f<0?c*.17:c,n.strokeStyle=f>0?a:o,n.lineWidth=(f<0?.087:f?.04:.026)*(1-.3*t),n.beginPath();let d=f>0?.026:.1+.54*(1-h);for(let g=0;g<Mu.length;g++){if(f>0&&t>.44&&Math.sin(g*29+t*16)<-.24)continue;let[_,m]=Mu[g],p=t*t*(.14+.025*(g%4));n.moveTo(_*h*(1-d),m*h*(1-d)+p*.84),n.lineTo(_*h,m*h+p)}n.stroke()}}n.restore()}var Su=9.6,rl=cn.half-.2,pr=[-1,1],Tu=74,Eu=160,Ms=0,Ss=1,gp=2,Au=3;function _p(n,t,e){let i=t===null?-3:-t+Kt.wall-.5;for(let s of pr){let r=n+(s>0?3.7:.5);for(let o=Math.floor((i-r)/Su)-1;;o++){let a=2*o+(s>0?1:0),l=r+Su*o,c=_e(a,2)-.5;if(l>Tu){if(l>=Eu)break;e(Ss,a,s*(8.6+2*_e(a,6)),l+4.9,3.4+2.1*_e(a,4));continue}if(l+c>=i){let h=Math.floor(6*_e(a,31));e(Ms,a,s*(10.65+1.45*_e(a,15)),l+c,h,1)}l+4.9>=i&&(e(Ss,a,s*(9.6+_e(a,6)),l+4.9,2.8+2.6*_e(a,4)),_e(a,97)<.68&&e(Ss,a+2,s*8.45,l+5.6,1.7+1.3*_e(a,38))),l+1.8>=i&&e(gp,a,s*7.1,l+1.8,2.52),l+7>=i&&l<37&&(o+(s>0?0:2))%5===0&&e(Au,a,s*7.6,l+7,1.24)}}}function xp(n,t,e){let i=Math.round(n.loc[0]/Kt.gap);for(let s=i-1;s<=i+1;s++){let r=s*Kt.gap;for(let o of pr){let a=s*19+(o>0?11:0),l=(h,u,f,d)=>e(Ss,a+d,r+h*o,-t-u,f),c=(h,u,f,d)=>e(Ms,a+f,r+h*o,-t-u,f,d);o<0?(c(18.6,15.8,1,.89),c(14.95,14.4,5,.76),l(11.5,10.6,4.65,2),l(10.4,10.9,3.05,7),l(14.28,11.34,2.54,3),l(8.54,4.6,4.37,4),l(7.15,4.35,2.45,5),l(13.8,4.65,5.2,6),l(12.63,4.4,3.3,9),l(14.82,4.05,2.56,2)):(c(15.55,17.9,0,.88),c(11.8,16.3,4,.71),l(15.85,5.96,4.42,10),l(12.5,6.2,2.6,3),l(13.6,10.7,4.3,7),l(10.2,8.1,3.4,1),l(8.3,5.8,2.6,4),l(10.3,6.4,5.1,9))}}}function Ze(n,t,...e){n.beginPath(),n.moveTo(e[0].x,e[0].y);for(let i=1;i<e.length;i++)n.lineTo(e[i].x,e[i].y);n.closePath(),n.fillStyle=t,n.fill()}function mr(n,t,e,i,s,r,o){if(i.x<e.x)return mr(n,t,i,e,r,s,o);let a=i.x-e.x,l=r-s;if(a<.65)return;let{width:c,height:h,sheet:u=t,x:f=0,y:d=0}=t,g=Math.max(1,Math.min(32,Math.floor(a*.5),Math.ceil(Math.abs(l)/3.5))),_=a/g;n.save(),g>1&&(n.beginPath(),n.moveTo(e.x,e.y+.35),n.lineTo(i.x+.45,i.y+.35),n.lineTo(i.x+.45,i.y-r-.35),n.lineTo(e.x,e.y-s-.35),n.closePath(),n.clip()),n.transform(1,(i.y-e.y-l*.5)/a,0,1,e.x,e.y-s*.5);let m=0;for(let p=0;p<g;p++){let w=(p+1)/g,y=c*w*r/(s+l*w),x=s+l*(p+.5)/g;n.drawImage(u,f+m,d,y-m,h,p*_,-.5*x-.7,_+.52,x+1.5),m=y}n.restore(),o&&Ze(n,"#1416484c",e,i,{x:i.x,y:i.y-r},{x:e.x,y:e.y-s})}function bu(n,t,e,{id:i,x:s,y:r,p:o,value:a,scale:l}){let c=a===0||a===4||a===5,h=a===0||a===5,u=c||_e(i,62)>.47,f=l*((c?2.13:1.75)+_e(i,70)*.56),d=l*(1.76+_e(i,73)*.54),g=l*((c?2.73:a%2?3.19:2.46)+_e(i,4)*.32),_=l*(.94+_e(i,3)*.53),m=u?d:f,p=u?f:d,w=un(r+p*.9)+.015,y=t.f/o.depth,x=u?t.loc[1]-r:t.loc[0]-s,F=u?t.loc[0]-s:t.loc[1]-r,C=Math.sign(x)||1,I=Math.sign(F)||1,D=(Z,V,P)=>t.project([s+(u?V:Z),r+(u?Z:V),w+P]),E=(Z,V)=>{let N=D(Z,V,un(r+(u?Z:V))-w-.018);return{...D(Z,V,0),foot:N}};if(y*l>12){let Z=(V,P)=>t.project([s+V,r+P,un(r+P)]);Ze(n,"#4653994f",Z(-m,p),Z(m,p),Z(m+1.42,p-.8),Z(m+1.42,-p-.8),Z(-m+1.42,-p-.8),Z(-m,-p))}o.depth<42&&n.drawImage(e.shade(),o.x-3.6*y*l,o.y-y,y*l*7.6,2.1*y);let S=e.wall(a);t.loc[2]<w+g&&Ze(n,"#392735",D(-f-.23,-d-.18,g),D(f+.23,-d-.18,g),D(f+.23,d+.18,g),D(-f-.23,d+.18,g));let U=(Z,V,P,N=S)=>{if(Z.foot.y-Z.y>1||V.foot.y-V.y>1){let et=n.createLinearGradient(0,Math.min(Z.y,V.y),0,Math.max(Z.foot.y,V.foot.y));if(et.addColorStop(0,P?"#383044":"#554449"),et.addColorStop(1,"#9a9ec7"),Ze(n,et,Z,V,V.foot,Z.foot),y>10){let ot=y*l;n.beginPath(),n.moveTo(Z.foot.x,Z.foot.y),n.quadraticCurveTo((Z.foot.x+V.foot.x)/2,(Z.foot.y+V.foot.y)/2-.23*ot,V.foot.x,V.foot.y),n.lineTo(V.foot.x,V.foot.y+.035*ot),n.lineTo(Z.foot.x,Z.foot.y+.035*ot),n.fillStyle=P?"#96a2cb":"#b6c5eb",n.fill()}}mr(n,N,Z,V,g*t.f/Z.depth,g*t.f/V.depth,P)};if(Math.abs(x)>f&&U(E(C*f,-d),E(C*f,d),C>0,e.wall(c?7:6)),Math.abs(F)>d){let Z=E(-f,I*d),V=E(f,I*d);if(U(Z,V,I<0),Math.abs(Z.x-V.x)>32&&a!==5){let P=(V.x>Z.x?f:-f)*[.59,.41,-.53,-.41,0][a],N=.327*f,et=w-un(r+(u?P:I*d)),ot=Me(Math.ceil(et/.19),1,4),ut=(qt,tt,dt)=>D(P+qt*N,I*(d+tt),dt),bt=Math.max(.07,et/ot);for(let qt=0;qt<ot;qt++){let tt=.03-qt*bt,dt=.16*(qt+1),Nt=ut(-1,dt,tt),gt=ut(1,dt,tt);Ze(n,"#57454c",Nt,gt,ut(1,dt,tt-bt),ut(-1,dt,tt-bt)),Ze(n,"#dfdfeb",Nt,gt,ut(1,dt-.16,tt),ut(-1,dt-.16,tt));let kt=C>0?gt:Nt;Ze(n,"#443740",kt,ut(C,dt-.16,tt),ut(C,dt-.16,tt-bt),ut(C,dt,tt-bt))}}}if(h){let Z=f+.19,V=d+.19,P=(ot,ut,bt)=>D(C*ot*Z,I*ut*V,g+bt),N=(ot,ut,bt,qt)=>{let tt=P(-1,1,ot),dt=P(1,1,ot),Nt=P(1,-1,ot),gt=P(-1,1,ut),kt=P(1,1,ut),ne=P(1,-1,ut);Ze(n,bt,tt,dt,kt,gt),Ze(n,qt,dt,Nt,ne,kt)};N(-.035,.075,"#52302d","#392431"),N(.072,.219,"#efedff","#abb9e1");let et=.219;t.loc[2]-w>g+et&&Ze(n,"#fff5f7",P(-1,-1,et),P(1,-1,et),P(1,1,et),P(-1,1,et));return}if(Math.abs(F)>d){let Z=D(0,I*d,g+_),V=D(-f,I*d,g-.05),P=D(f,I*d,g-.05),N=n.createLinearGradient(0,Z.y,0,Math.max(V.y,P.y));if(N.addColorStop(0,"#452535"),N.addColorStop(.96,a===2?"#9d3843":a===3?"#c48454":a===4?"#a01834":"#d1b09b"),Ze(n,N,V,P,Z),y*l>8){let et=D(0,I*d,g+.34*_),ot=.16*l*y;n.beginPath(),n.arc(et.x,et.y,ot*1.33,0,Math.PI*2),n.fillStyle="#412635",n.fill(),n.beginPath(),n.arc(et.x,et.y,ot,0,Math.PI*2),n.fillStyle=a===1?"#5c6079":"#ffdca3",n.fill()}}let J=d+.19,q=g+_+.1,K=.145;for(let Z of[-C,C]){let V=Z*(f+.24),P=D(V,-J,g),N=D(V,J,g),et=D(V,-J,g+K),ot=D(V,J,g+K),ut=D(0,J,q+K),bt=D(0,-J,q+K);if(Z===C&&Ze(n,"#818abc",P,N,ot,et),Ze(n,"#55363d",D(Z*f,I*d,g-.06),D(V,I*J,g),D(0,I*J,q+.01),D(0,I*d,g+_-.06)),I>0?Ze(n,"#d5dcff",N,ot,ut,D(0,J,q)):Ze(n,"#d5dcff",P,et,bt,D(0,-J,q)),Z===C||t.loc[2]-w>q+Math.abs(x)*_/f){let qt=n.createLinearGradient(0,bt.y,0,et.y);qt.addColorStop(0,"#fff5ff"),qt.addColorStop(1,Z<0?"#eadff6":"#a8b8e0"),Ze(n,qt,et,ot,ut,bt)}}if(y>12&&!c){let Z=D(.68*C*l,-.38*d,q),V=.32*y*l;n.fillStyle="#533353",n.fillRect(Z.x-V/2,Z.y-V,V,2.6*V),n.fillStyle="#e9eaff",n.fillRect(Z.x-.69*V,Z.y-1.2*V,V*1.38,.56*V)}}function Cu(n,t,e,{width:i,height:s}){let r=Me(-e.forward[1],0,1),o=Math.max(0,e.forward[1]),a=ur(e)+r*Math.min(s*.175,e.f*e.loc[2]/26),l=Math.max(a+2,e.f*(.24-o*.088)),c=Math.max(2.72*l,i*(1.03-o*.56));if(t?.naturalWidth){let u=Math.atan2(-e.forward[0],e.forward[1]),d=e.cx+u/Math.PI*c*2+e.loc[0]*e.f/750-c/2;for(let g=Math.floor(-d/c);d+g*c<i;g++){let _=Math.floor(d+g*c),m=Math.ceil(c)+1;n.save(),g%2&&(n.translate(2*_+m,0),n.scale(-1,1));let p=1-.153*o;n.drawImage(t,0,0,t.naturalWidth,t.naturalHeight*p,_,a-l,m,l+1),n.restore()}}else{let u=n.createLinearGradient(0,0,0,a);u.addColorStop(0,"#3448ac"),u.addColorStop(1,"#ffb891"),n.fillStyle=u,n.fillRect(0,0,i,a+1)}let h=n.createLinearGradient(0,a,0,s);if(h.addColorStop(0,"#7b8ace"),h.addColorStop(.32,"#adbdf3"),h.addColorStop(1,"#c5d3ff"),n.fillStyle=h,n.fillRect(0,a,i,s-a),r>0){n.save(),n.globalAlpha=r;for(let[u,f,d,g]of[[0,"#d2d5ff","#6c82d5",27],[.064,"#b4c4ff","#768cdb",19],[.18,"#e5e6ff","#a4b8ee",11]]){let _=Math.min(.23*s,e.f*.25),m=a+u*s-.027*s,p=n.createLinearGradient(0,m-_*.12,0,m+_);p.addColorStop(0,f),p.addColorStop(1,d),n.fillStyle=p,n.beginPath(),n.moveTo(-1,s);for(let w=-2;w<i+32;w+=30){let y=(w-e.cx)/e.f*g-e.loc[0];n.lineTo(w,m+_*(.096*Math.cos(.41*y)+.047*Math.sin(.84*y+5)))}n.lineTo(i+1,s),n.fill()}n.restore()}}function yp(n,t,e,i,s,r){let o=s===null,a=o?-2:-s+Kt.wall,l=t.forward[1]>0?90:34;function c(h,u,f,d,g,_){n.beginPath();let m=(i+g)%d;for(let p=Math.floor((a-m)/d)*d+m;p<l;p+=d){let w=p+f;if(w<=a)continue;if(!o){for(let I of pr)r(n,I*h-u/2,I*h+u/2,p,w,null,.025);continue}let y=t.f/(p-t.loc[1]),x=t.f/(w-t.loc[1]);if(y<0||x<0)continue;let F=t.cy+(t.loc[2]-un(p)-.025)*y,C=t.cy+(t.loc[2]-un(w)-.025)*x;if(!(C>e.height||F<0))for(let I of pr){let D=I*h-u/2,E=D+u;t.cx+E*x<0||t.cx+D*x>e.width||(n.moveTo(t.cx+D*y,F),n.lineTo(t.cx+E*y,F),n.lineTo(t.cx+E*x,C),n.lineTo(t.cx+D*x,C),n.closePath())}}n.fillStyle=_,n.fill()}c(3.05,.115,1.55,4,0,"rgba(255,249,211,.6)"),c(rl,.36,1.18,2.4,0,"#d02e4e"),c(rl+1.35,2.3,.044,2.4,0,"rgba(37,37,94,.24)"),c(rl-.48,.12,.12,2.4,.56,"#ffdc85")}function Ru(n,t,e,i,s,r,o){if(yp(n,t,e,i,s,r),t.forward[1]>.8){let c=ur(t),h=t.f,u="#adb6ed",f=n.createLinearGradient(0,c-.018*h,0,c+.06*h);f.addColorStop(0,u+"00"),f.addColorStop(.24,u),f.addColorStop(.4,u),f.addColorStop(.6,u+"87"),f.addColorStop(1,u+"00"),n.save(),n.globalAlpha=(t.forward[1]-.8)*5,n.fillStyle=f,n.fillRect(0,c-.018*h,e.width,.078*h),n.restore()}let a=[];function l(c,h,u,f,d,g=1){let _=c===Ss?Eu:Tu,m=t.project([u,f,un(f)]);if(m.depth<(c===Ms?4.8:1)||m.depth>=_)return;let p=t.f/m.depth,w=c===Ms?4*p*g:d*p*.48,y=c===Ms?6.5*g*p:d*p;m.x+w<0||m.x-w>e.width||m.y-y>e.height||m.y+w*.2<0||a.push({type:c,id:h,x:u,y:f,value:d,scale:g,p:m,h:y,far:_})}_p(i,s,l),s!==null&&xp(t,s,l),a.sort((c,h)=>h.p.depth-c.p.depth),n.save();for(let c of a){let{type:h,id:u,p:f,h:d}=c;if(n.globalAlpha=Me((c.far-f.depth)/(c.far-47),0,1),h===Ms)s===null&&f.depth>=32&&t.f/f.depth<=32&&o.distant?o.distant(n,u,f,t.f,g=>bu(g,t,o,c)):bu(n,t,o,c);else if(h===Ss)n.drawImage(o.pine(u&7),f.x-.385*d,f.y-1.015*d,.77*d,1.08*d);else if(h===Au){let g=o.bot();g&&n.drawImage(g,f.x-.58*d,f.y-1.03*d,d*1.16,d*1.16)}else n.drawImage(o.light(),f.x-.83*d,f.y-.17*d,1.66*d,.34*d),n.drawImage(o.lamp(),f.x-d/3,f.y-d,d*2/3,d*248/240)}n.restore()}var wu=Array.from({length:88},(n,t)=>[_e(t,8),_e(t,9),_e(t,12)]);function Iu(n,{width:t,height:e},i){let s=Me(Math.round(t*e/14e3),20,wu.length);n.save(),n.fillStyle="#fff";for(let r=0;r<2;r++){n.globalAlpha=r?.78:.49,n.beginPath();for(let o=r;o<s;o+=2){let[a,l,c]=wu[o],h=.65+r+c*.8,u=a*t+Math.sin(i*.62+o)*12*c,f=(l*e+i*(14+18*c+9*r))%(e+10)-5;n.moveTo(u+h,f),n.arc(u,f,h,0,Math.PI*2)}n.fill()}n.restore()}function Pu(n,t,{width:e,height:i},s,r,o){if(r===null){let c=s%12,h=Math.min(e*.08,t.cy*.33);ri(n,c-.8,t.cx-h*1.7,t.cy*.32,h,0),ri(n,c-1.47,t.cx+h*1.4,t.cy*.24,h*.76,1),ri(n,c-6.8,t.cx+h*.65,t.cy*.29,h*.92,2),ri(n,c-7.2,t.cx-h*1.15,t.cy*.19,h*.65,0);return}let a=s-r,l=Math.min(e*.115,i*.157);for(let c of pr)ri(n,a-1.3-c*.16,e*(.5+c*.257),i*.205,l,c<0?0:2),ri(n,a-2.09-c*.13,e*(.5+c*.125),i*.128,l*.66,1),ri(n,a-o+.26-c*.19,e*(.5+c*.36),i*.18,l,c<0?1:0),ri(n,a-o-.38-c*.11,e*(.5+c*.395),i*.28,l*.75,2)}fr();var vp=[1.5,1.25,1];function Lu(n){return vp.find(t=>t<n-.01)??null}var Sh="#171412",Hr={w:4.7,h:7},bh=.32,ds=Math.PI*2,gd=new Map;function wh(n){let t=gd.get(n);if(t!==void 0)return t;let e=wn[n]||n,i=typeof e=="string"&&/^#[0-9a-f]{6}$/i.test(e)?parseInt(e.slice(1),16):-1;return t=i>=0&&(.299*(i>>16)+.587*(i>>8&255)+.114*(i&255))/255>.62,gd.set(n,t),t}var _d=(()=>{try{return typeof OffscreenCanvas=="function"&&!!new OffscreenCanvas(1,1).getContext("2d")}catch{return!1}})(),Vr=typeof requestIdleCallback=="function"?(n,t)=>requestIdleCallback(n,t):null;function qy(n,t){let e={x:0,y:0,w:Hr.w,h:Hr.h,arc:0,top:0,size:1},i=[{...e},{...e}],s=o=>i.forEach(a=>Object.assign(a,o));n==="happy"&&s({arc:1,y:-.4}),n==="sleepy"&&s({top:.74,y:.4}),n==="wink"&&Object.assign(i[1],{arc:1,y:-.4}),t==="happy"&&s({arc:1,y:-.7}),t==="wink"&&(Object.assign(i[1],{arc:1,y:-.5}),i[0].size=1.06),n==="visor"&&i.forEach((o,a)=>{o.w=a?.01:15.5,o.h=Math.min(o.h,5.2)*(o.arc?.8:1),o.size=a?0:o.size,o.arc=0});let r=t==="blink"?1:0;return i.forEach(o=>{o.top=Math.min(.9,o.top+r*(1-o.top)*.95),o.lid=r}),i}function xd(n,{meta:t,sprite:e,reduced:i=!1,newYear:s=!1,scenery:r=(o,a="webp")=>`/static/hero/${o}.${a}`}){let o=M=>{let T=document.createElement("canvas");return T.className=M,T.setAttribute("aria-hidden","true"),T.hidden=!0,T},a=o("lobby-march lobby-march-bg"),l=o("lobby-march lobby-march-fg"),c=document.createElement("div");c.className="lobby-march-tags",c.setAttribute("aria-hidden","true"),c.hidden=!0,n.append(a,l,c);let h=a.getContext("2d"),u=l.getContext("2d"),f=l,d=t.bot,g=d.crop,_=g[2]-g[0],m=g[3]-g[1],p=[d.base[0]-g[0],d.base[1]-g[1]],w=(d.base[1]-d.head[1])/31,x=Math.hypot(d.eyes[0].top[0]-d.eyes[0].bottom[0],d.eyes[0].top[1]-d.eyes[0].bottom[1])/Hr.h*.88,F={eyes:(d.base[1]-(d.eyes[0].c[1]+d.eyes[1].c[1])/2)/w,mid:((d.eyes[0].c[0]+d.eyes[1].c[0])/2-d.base[0])/w,gap:Math.hypot(d.eyes[1].c[0]-d.eyes[0].c[0],d.eyes[1].c[1]-d.eyes[0].c[1])/2/x,eye:x/w},C={name:"hero",w:(d.baseRight[0]-d.baseLeft[0])/w,h:31,eyes:F.eyes},[I,D,E,S]=ni.view,U=new Map;function J(M){let T=U.get(M);if(!T){let k=new Image;k.decoding="async",T={img:k,ready:!1},k.onload=()=>{T.ready=!0,Le()},k.src=M,U.set(M,T)}return T.ready?T.img:null}for(let M of Object.keys(wn))J(e("body",M));J(e("basket"));let q=r("winter-fjord"),K=r("bay-walls"),Z=r("winter-grove");J(q),J(K),J(Z);let V=r("market-trophy"),P=[.75,1.1,1.6,2.3,3.3,4.7,6.7,9.5,13.5,16],N=M=>{let T=0;for(;T<P.length-1&&P[T]<M;)T++;return T},et=-1,ot=null,ut=()=>{let M=mn();return(ot?.region!==Ft||ot.d!==M)&&(ot={region:Ft,d:M,level:N((Ft?xs(hr(Ft)).f*ni.unit*Ti.me/qa.dist:8)*M)}),ot.level};function bt(M,T,k,L){if(M.me&&ct==="start"&&et>=0)return et;let B=Math.min(N(T.K*k*Math.max(T.sx,T.sy)),M.me?P.length-1:ut()),O=Nt(M)[L?1:0];for(let $=B;$<=Math.min(P.length-1,B+(ct==="start"?99:3));$++)if(O[$])return $;if(!M.me&&ct==="start"&&M.stand===void 0){for(let $=P.length-1;$>=0;$--)if(O[$])return $}return B}let qt=new Map,tt=new Map,dt=(M,T)=>{let k=T?`${M}|1`:`${M}|0`,L=qt.get(k);return L||qt.set(k,L=[]),L},Nt=M=>{let T=M.entry.look.color;return M.baked?.colour!==T&&(M.baked={colour:T,0:dt(T,!1),1:dt(T,!0)}),M.baked};function gt(M,T,k){let L=Math.max(1,Math.ceil(M*k)),B=Math.max(1,Math.ceil(T*k));if(_d)return new OffscreenCanvas(L,B);let O=document.createElement("canvas");return O.width=L,O.height=B,O}let kt=M=>M.transferToImageBitmap?M.transferToImageBitmap():M,ne=vu(!0,gt,kt);function ee(M,T,k){let L=dt(M,T),B=L[k];if(B)return B;let O=P[k];if(T){let Mt=ee(M,!1,k);if(!Mt)return null;B=gt(E,S,O);let _t=B.getContext("2d");_t.translate(B.width,0),_t.scale(-1,1),_t.drawImage(Mt,0,0,B.width,B.height),_t.setTransform(1,0,0,1,0,0),_t.globalCompositeOperation="source-atop";let xt=_t.createLinearGradient(0,0,0,B.height);return xt.addColorStop(0,"rgba(20, 12, 8, 0)"),xt.addColorStop(.55,"rgba(20, 12, 8, .1)"),xt.addColorStop(1,"rgba(20, 12, 8, .32)"),_t.fillStyle=xt,_t.fillRect(0,0,B.width,B.height),L[k]=kt(B)}let $=J(e("body",M)),G=J(e("basket"));if(!$||!G)return null;B=gt(E,S,O);let pt=B.getContext("2d");return pt.imageSmoothingQuality="high",pt.setTransform(O/w,0,0,O/w,(-I-p[0]/w)*O,(-D-p[1]/w)*O),pt.drawImage($,0,0,_,m),pt.drawImage(G,0,0,_,m),L[k]=kt(B)}let ue=null,ft=!1;function St(M){if(i||!globalThis.WebGL2RenderingContext||(ft||(ft=!0,Promise.resolve().then(()=>(md(),pd)).then(({createSleigh:k})=>{!re&&ct==="march"&&(ue=k(n),Le())}).catch(()=>{})),!ue))return;let T=fu(M,at,nt);if(!T){ue.hide();return}ue.draw(T,M),du(u,T,M)}let R={x:-10,y:-6,w:20,h:12};function Qt(M,T,k,L){let B=`${L}|${M}|${T}|${k}`,O=tt.get(B);if(O)return O;let $=P[L]*F.eye;O=gt(R.w,R.h,$);let G=O.getContext("2d");return G.scale($,$),G.translate(-R.x,-R.y),G.shadowColor="rgba(42, 0, 8, .35)",G.shadowOffsetY=.35*$,G.shadowBlur=.9*$,qy(M,k).forEach((pt,Mt)=>{if(!pt.size)return;let _t=Mt?1:-1;G.save(),G.translate(M==="visor"?pt.x:_t*F.gap+pt.x,pt.y),G.scale(pt.size,pt.size);let{w:xt,h:Ht}=pt,Wt=-Ht/2+pt.top*Ht,Ct=Ht/2,$t=1-pt.arc;if($t>0){G.save(),G.beginPath(),G.rect(-xt,Wt,2*xt,Ct-Wt),G.clip();let Rt=G.createLinearGradient(0,-Ht/2,0,Ht/2);T?(Rt.addColorStop(0,"#3a3330"),Rt.addColorStop(1,Sh)):(Rt.addColorStop(0,"#ffffff"),Rt.addColorStop(.62,"#f7f3ee"),Rt.addColorStop(1,"#e2dbd3")),G.globalAlpha=$t,G.fillStyle=Rt,G.beginPath(),G.roundRect(-xt/2,-Ht/2,xt,Ht,Math.min(xt,Ht)/2),G.fill();let Xt=Ct-Wt;$t>.5&&Xt>2&&(G.shadowColor="transparent",G.globalAlpha=T?.35:.75,G.fillStyle="#fff",G.beginPath(),G.ellipse(-xt*.18,Wt+Xt*.26,xt*.13,Math.max(.01,Xt*.16-.2),0,0,Math.PI*2),G.fill()),G.restore()}if(pt.arc>0){let Xt=3.6*(1-pt.lid*.6);G.globalAlpha=pt.arc,G.strokeStyle=T?Sh:"#fffdf9",G.lineWidth=1.9,G.lineCap="round",G.beginPath(),G.moveTo(-2.3,1.2),G.quadraticCurveTo(0,1.2-Xt,2.3,1.2),G.stroke()}G.restore()}),O=kt(O),tt.set(B,O),O}let mt=null;function zt(){if(mt)return mt;let M=gt(96,32,1),T=M.getContext("2d");T.translate(48,16),T.scale(1,1/3);let k=T.createRadialGradient(0,0,0,0,0,46);return k.addColorStop(0,"rgba(10, 4, 14, .7)"),k.addColorStop(1,"rgba(10, 4, 14, 0)"),T.fillStyle=k,T.beginPath(),T.arc(0,0,46,0,ds),T.fill(),mt=kt(M),mt}let at=null,Ft=null,ct="march",A=0,v=[],Y=0,st=0,lt=0,rt=Kt.far,Vt=!1,Pt=()=>{},Ot=()=>{},he=-1,yt=0,nt=null,wt=new Map,se=[],Gt=null,me=0,oe=null,Se=null,z=null,Tt=null,it=0,ht=0,At=0,Dt=!0,re=!1,Pe=!1,He=0,Te="",Qe=0,pn=0,Ge=null,Vi=Jh(),Sn=1e3/60,vi=0,sr=1/0,Qn=typeof MessageChannel=="function"?new MessageChannel:null,Mi=null;Qn&&(Qn.port1.onmessage=()=>{let M=Mi;Mi=null,M&&!re&&Vi.frame(performance.now()-M.started,M.gap,M.stamp,M.script)&&j()},Qn.port1.unref?.());let mn=()=>Math.min(at?.dpr||1,sr,Hi),Hi=1/0,ms=performance.now(),on=!1,gs=0,jn=()=>((on?gs:performance.now())-ms)/1e3,Ln=0,b="";function W(M){at=M,Hi=Math.sqrt(21e5/(M.width*M.height)),Q(),Ft||(Ft={left:0,top:0,width:M.width,height:M.height}),Le()}function Q(){for(let M of[a,l]){let T=M===a?Math.min(1,mn()):mn(),k=Math.max(1,Math.round(at.width*T)),L=Math.max(1,Math.round(at.height*T));(M.width!==k||M.height!==L)&&(M.width=k,M.height=L)}}function j(){let M=Lu(mn());!M||!at||ct==="start"||(sr=M,Q())}function X(M){Ft=M,Le()}let vt=0,Ut="";function Zt(M,T=!1){if(!at||!Ft)return;let k=mn(),L=xs(ro(Ft)),B=ys(Ft,0),O=[L.f*ni.unit*Ti.me/L.project([0,0,0]).depth,B.f*ni.unit*Ti.me/B.project(oo(0,0)).depth].map(Mt=>N(Mt*k*1.06)),$=`${M.entry.look.color}|${M.entry.look.eyes}|${O}`;if(et=Math.max(...O),$===Ut&&!T)return;Ut=$;let G=[];for(let Mt of new Set(O)){G.push(()=>ee(M.entry.look.color,!0,Mt),()=>ee(M.entry.look.color,!1,Mt));for(let _t of["open","blink","happy"])G.push(()=>Qt(M.entry.look.eyes,wh(M.entry.look.color),_t,Mt))}if(clearTimeout(vt),T){for(let Mt of G)Mt();return}let pt=()=>{let Mt=G.shift();!Mt||re||(Mt(),vt=setTimeout(()=>Vr?Vr(pt,{timeout:1e3}):pt(),60))};vt=setTimeout(pt,800)}function jt(M){let T=jn(),k=new Set(M.map(G=>G.key)),L=[...wt.values()].some(G=>!G.leaveT&&G.stand===void 0&&k.has(G.key)),B=0;(De||$r)&&(M.length!==wt.size||M.some(G=>{let pt=wt.get(G.key);return!pt||pt.place!==G.place||pt.rank!==(G.rank||0)||pt.entry.look.color!==G.look.color||pt.entry.look.eyes!==G.look.eyes}))&&(jr(),Yr="");let O=[];for(let G of wt.values())!k.has(G.key)&&!G.leaveT&&(G.leaveT=(T||Number.EPSILON)+Math.min(.6,B++*.04));for(let G of M){let pt=wt.get(G.key);pt?.leaveT&&(pt.leaveT=0,pt.fade=!1),pt?pt.place!==G.place&&!i&&ct==="march"&&O.push(pt):(pt={key:G.key,phase:Math.random()*2,blinkAt:T+1+Math.random()*4,state:"open",stateUntil:0,tilt:(Math.random()-.5)*6,spawnT:null,leaveT:0},!i&&ct==="march"&&O.push(pt),wt.set(G.key,pt)),pt.place!==G.place&&(pt.camVersion=-1),pt.place=G.place,pt.entry=G,pt.shape=C,pt.me=!!G.me,pt.rank=G.rank||0}if(L&&O.length<=12)for(let G of O)G.spawnT=T,G.soft=!0;let $=[...wt.values()].find(G=>G.me&&!G.leaveT);$&&ct==="march"&&Zt($),Le()}function ae({direct:M=!1}={}){if(ct!=="march")return;let T=jn();if(_n(),ue?.dispose(),ue=null,ft=!1,Vt=M||i,De&&!Vt&&wt.size>Lh&&De.d===mn()){let L=hr(Ft);if(nt.cx===L.cx&&nt.cy===L.cy&&nt.f===L.f){let B=se.filter(([O])=>!O.me&&!De.positions.has(O));Hn=Ba(B,T,De.d,De),Fa=T}}jr(),ne.clearStreet(),ct="start",A=Vt?T-Yi:T,rt=Kt.far,st=lt=0;let k=[...wt.values()].find(L=>L.me);k&&Zt(k,!0),pn=T;for(let L of wt.values())if(!(L.me||L.leaveT||L.stand!==void 0)){if(Hn||Vt||L.spawnT!==null&&T<L.spawnT){L.tag?.remove(),wt.delete(L.key);continue}L.leaveT=T||Number.EPSILON,L.fade=!0}if(ye(Y),ie.length=0,Ft&&at){let L=xs(ro(Ft)),B=ys(Ft,0);for(let O of wt.values()){if(O.stand!==Y)continue;let $=O.seat,G=[...ao($),0];for(let pt of[L.f/L.project(G).depth,B.f/B.project(oo(0,$)).depth]){let Mt=N(pt*ni.unit*mn()*1.06);ie.push(()=>ee(O.entry.look.color,!1,Mt),()=>ee(O.entry.look.color,!0,Mt))}}}xe(),Le()}let ie=[],Yt=!1;function xe(){!Vr||Yt||!ie.length||(Yt=!0,Vr(M=>{if(Yt=!1,!re){do ie.shift()?.();while(ie.length&&M.timeRemaining()>6);xe()}},{timeout:250}))}function Ae(){ct="march",Qe=0,n.classList.remove("is-arrived"),Oa(),ie.length=0;for(let M of[...wt.values()])M.stand!==void 0&&(M.tag?.remove(),wt.delete(M.key));Pt([]),he=-1,Le()}function Ie(M,T){v=M,Y=Math.max(0,Math.min(M.length-1,T));let k=M[T]?.players.find(L=>L.me);k&&![...wt.values()].some(L=>L.me&&!L.leaveT)&&qe("me",{key:"me",look:k.look,me:!0,place:0,rank:0,rating:null,label:()=>({name:k.name,owner:"You"})}),ct!=="march"&&ye(Y),he=-1,Le()}function qe(M,T){let k=jn(),L={key:M,phase:Math.random()*2,blinkAt:k+1+Math.random()*4,state:"open",stateUntil:0,tilt:(Math.random()-.5)*6,spawnT:null,leaveT:0,entry:T,me:!!T.me,rank:0,shape:C,place:T.place??-1};return wt.set(M,L),L}function ye(M){let T=v[M];if(!T)return;let k=1;T.players.forEach(L=>{if(L.me)return;let B=`s:${T.code}:${L.key}`,O=k++;if(wt.has(B)||O>=Kt.seats.length)return;let $=qe(B,{key:B,look:L.look,me:!1,label:()=>({name:L.name,owner:""})});$.stand=M,$.seat=O,M===Y&&ct==="start"&&!Vt&&($.spawnT=A+el(O-1))})}function te(M,T=!1){let k=v.length;if(ct!=="stands"||k<2)return;T?lt=k<5?0:Math.round(lt)+tl(0,Math.round(lt),k):k<5?lt=((Math.round(lt)+M)%k+k)%k:lt=Math.round(lt)+M,i&&(st=lt);let L=ve();if(ye(L),Ft&&at){let B=ys(Ft,0);for(let O of wt.values()){if(O.stand!==L)continue;let $=N(B.f*ni.unit/B.project(oo(0,O.seat)).depth*mn());ee(O.entry.look.color,!0,$)}}Le()}let je=M=>{let T=Math.max(1,v.length),k=((M-Y)%T+T)%T;return-(T<5?k:st+tl(k,st,T))*Kt.gap},ve=(M=lt)=>v.length?((Math.round(M)+Y)%v.length+v.length)%v.length:-1,gn=M=>M===0?[0,0,0]:Yh(qh(M));function Si(M){let T=M.me?Y:M.stand,[k,L,B]=nt.seats[M.me?0:M.seat];return[(v.length?je(T):0)+k,-Kt.final+L,B]}function tn(M,T){let k=ct!=="march"&&(M.me||M.stand!==void 0),L=M.me?0:M.seat,B=k&&Ge?lu(L,Ge,nt.seats):null,O=B?B.point:k?Si(M):gn(M.place),$=B?.phase,G=0,pt=1,Mt=1,_t=null,xt=1;if(M.spawnT!==null&&(M.stand!==void 0||M.soft)){let Bt=Me((T-M.spawnT)/ru,0,1);pt=hn(Bt),M.stand!==void 0&&(_t={rift:0,beam:0,ring:Bt<1?Bt:null,lift:0}),Bt>=1&&(M.spawnT=null)}if(M.leaveT&&T>=M.leaveT){let Bt=Qh(T-M.leaveT,M.me?$a:so);M.fade?(xt=1-hn(Me((T-M.leaveT)/bh,0,1)),pt*=xt):(_t={...Bt,ring:null,leaving:!0},G=Bt.lift,pt*=Bt.alpha)}let Ht=M.me?Ti.me:1,Wt;G||k&&ct==="start"?Wt=nt.project([O[0],O[1],O[2]+G]):(M.camVersion!==Ln&&(M.q=nt.project(O),M.camVersion=Ln),Wt=M.q);let Ct=nt.f*ni.unit*Ht/Wt.depth,$t=M.shape.h*Ct;pt*=1-Me((Wt.depth-40)/150,0,.82);let Rt=Wt.depth;if(B&&$>0&&$<.96)Rt=nt.depth([0,-Ge.dist+Kt.wall,0])-.01+1e-4*Wt.depth;else if(k&&(!B||$>=.96)){let Bt=Kt.seatRow[Math.min(M.me?0:M.seat,Kt.seatRow.length-1)];nt.loc[2]>Kt.rows[Bt][1]&&(Rt=nt.depth([O[0],-Kt.final+Qa(Bt)[1],Kt.rows[Bt][1]])-.001)}let Xt=k?M.tilt:0,le=Mt,ce=0;if(!i&&k){if($<0&&G===0){let Bt=Kh(k?pn:T,M.phase);Xt+=4.5*Bt.sway,ce=Bt.bounce*.05*$t,le*=Bt.squash}else le*=1+.018*Math.sin(T*ds/3.4+M.phase*3);if(B){if(M.me&&Ge.t<.66){let Bt=Me((Ge.t-.12)/.54,0,1);ce+=4*Bt*(1-Bt)*.46*$t,le*=1+.085*Math.sin(Math.PI*Bt)-.155*Math.sin(Math.PI*Math.min(1,Ge.t/.12)),Xt+=9*Math.sin(2*Math.PI*Bt)}if($>-.11&&$<0&&(le*=1+.16*Math.sin(Math.PI*$/.11)),$>=0&&$<1){let Bt=Math.sin(Math.PI*$);Xt+=(M.me?-1:Math.sign(O[0]))*11*Bt,le*=1+.095*Math.sin(2*Math.PI*$)}else if($>=1&&$<1.25){let Bt=($-1)*4;le*=1-.23*Math.sin(2*Math.PI*Bt)*(1-Bt)}}}let It=k?yt:0,Jt=O;if($>0&&$<1){let Bt=O[1]+Ge.dist<Kt.wall?nt.seats[L][2]:0;Jt=[O[0],O[1],Bt],G=Math.max(0,O[2]-Bt)}return{x:Wt.x,y:Wt.y,depth:Wt.depth,key:Rt,K:Ct,phase:$,lift:ce,alpha:pt,tilt:Xt,sy:le,sx:1/Math.sqrt(Math.max(.6,le)),world:Jt,air:G,port:_t,portAlpha:xt,turned:It}}function Gi(M,T){if(M.stateUntil&&T>M.stateUntil&&(M.state="open",M.stateUntil=0),M===z||M===Tt)return M.state==="wink"?"wink":"happy";if(i)return"open";if(T>=M.blinkAt){if(T-M.blinkAt<.16)return"blink";M.blinkAt=T+1.8+Math.random()*4.5}return M.state}let pe=new Map;function _n(){for(let M of pe.values())clearTimeout(M.timer);pe.clear()}function Wi(M,T){let k=wt.get(M);if(ct!=="march"||!k||k.leaveT||!Wa.includes(T))return!1;clearTimeout(pe.get(k)?.timer);let L={kind:T,at:jn(),still:i||on};return L.timer=setTimeout(()=>{pe.delete(k),Le()},lo*1e3),pe.set(k,L),Le(),!0}let be=M=>nt.project(M),en=(M,T)=>nt.f*M/Math.max(.05,be(T).depth);function an(M,T){M.beginPath(),T.forEach((k,L)=>L?M.lineTo(k.x,k.y):M.moveTo(k.x,k.y)),M.closePath()}let qr=(M,T,k,L,B=24)=>Array.from({length:B},(O,$)=>[M+L*Math.cos($/B*ds),T+L*Math.sin($/B*ds),k]),Ih=(M,T,k,L,B=24)=>{let O=qr(M,T,k,L,B);return O.every($=>nt.depth($)>La)?O.map(be):null},La=.5,bi=64;function Da(M){let{loc:T,forward:k,right:L,up:B,f:O,cx:$,cy:G}=nt,pt=at.width,Mt=at.height,_t=new Array(M.length),xt=!0,Ht=31;for(let Ct=0;Ct<M.length;Ct++){let $t=M[Ct],Rt=$t[0]-T[0],Xt=$t[1]-T[1],le=$t[2]-T[2],ce=Rt*L[0]+Xt*L[1]+le*L[2],It=Rt*B[0]+Xt*B[1]+le*B[2],Jt=Rt*k[0]+Xt*k[1]+le*k[2];_t[Ct]=[ce,It,Jt];let Bt=(Jt-La<0?1:0)|(O*ce+($+bi)*Jt<0?2:0)|((pt+bi-$)*Jt-O*ce<0?4:0)|((G+bi)*Jt-O*It<0?8:0)|(O*It+(Mt+bi-G)*Jt<0?16:0);Bt&&(xt=!1),Ht&=Bt}if(Ht||_t.length<3)return[];if(xt)return _t.map(([Ct,$t,Rt])=>({x:$+O*Ct/Rt,y:G-O*$t/Rt,depth:Rt}));let Wt=[([,,Ct])=>Ct-La,([Ct,,$t])=>O*Ct+($+bi)*$t,([Ct,,$t])=>(pt+bi-$)*$t-O*Ct,([,Ct,$t])=>(G+bi)*$t-O*Ct,([,Ct,$t])=>O*Ct+(Mt+bi-G)*$t];for(let Ct of Wt){let $t=[];for(let Rt=0;Rt<_t.length;Rt++){let Xt=_t[Rt],le=_t[(Rt+1)%_t.length],ce=Ct(Xt),It=Ct(le);if(ce>=0&&$t.push(Xt),ce>=0!=It>=0){let Jt=ce/(ce-It);$t.push([We(Xt[0],le[0],Jt),We(Xt[1],le[1],Jt),We(Xt[2],le[2],Jt)])}}if(_t=$t,_t.length<3)return[]}return _t.map(([Ct,$t,Rt])=>({x:$+O*Ct/Rt,y:G-O*$t/Rt,depth:Rt}))}function Vn(M,T,k,L){let B=M.createLinearGradient(0,T,0,k===T?T+1:k);return L.forEach(([O,$])=>B.addColorStop(O,$)),B}function Ph(M,T){M.save(),M.globalCompositeOperation="lighter",T(),M.restore()}function rr(M,T,k,L,B,O,$=0){O&&M.beginPath();for(let G=L;G<B;){let pt=G<0?Math.min(0,B):Math.min(B,G+Me(Math.abs(G-nt.loc[1])*.06,.5,24)),Mt=Da([[T,G,un(G)+$],[k,G,un(G)+$],[k,pt,un(pt)+$],[T,pt,un(pt)+$]]);Mt.length>=3&&(Mt.forEach((_t,xt)=>xt?M.lineTo(_t.x,_t.y):M.moveTo(_t.x,_t.y)),M.closePath()),G=pt}O&&Ld(M,O)}function Ld(M,T){M.fillStyle=T,M.strokeStyle=T,M.lineWidth=.75,M.fill(),M.stroke()}let Yr="",or=null,$r=!1;a.addEventListener("contextrestored",()=>{Yr="",Le()}),l.addEventListener("contextrestored",Le);let Dd=()=>Math.max(nt.loc[1]-140,-Kt.far-40);function Ud(M,T){let k=J(q),L=J(K),B=J(Z);B&&ne.setDetails(B),L&&ne.setWalls(L);let O=M===null?null:J(V),$=+!!k+2*+!!O+4*+!!L+8*+!!B,G=`${Ln}|${a.width}x${a.height}|${M}|${v.length}|${Y}|${$}|${T}`;if(Yr===G)return;Yr=G,$r=!1;let pt=at.width,Mt=at.height;h.setTransform(a.width/pt,0,0,a.height/Mt,0,0),Cu(h,k,nt,at);let _t=Dd(),xt=340,Ht=Vn(h,nt.cy-Mt*.1,Mt,[[0,"#a4b2ec"],[.21,"#e9efff"],[1,"#abc7ed"]]);rr(h,-90,90,0,xt,Ht);let Wt=Vn(h,nt.cy-Mt*.09,Mt,[[0,"#9994b9"],[.23,"#70698c"],[.6,"#514b68"],[1,"#39344b"]]),Ct=Vn(h,nt.cy-Mt*.06,Mt,[[0,"#c4cded"],[.24,"#f4f4ff"],[1,"#bac9ef"]]);rr(h,-cn.half,cn.half,_t,xt,Wt,.01);for(let $t of[-1,1]){let Rt=$t*(cn.half-.2);rr(h,Rt+$t*.15,Rt+$t*2.55,_t,xt,Ct,.015),rr(h,Rt-.18,Rt+.18,_t,xt,"#fff6f0",.02)}Ru(h,nt,at,Qe,M,rr,ne),M!==null&&Od(M,O)}function Nd(){if(or)return or;let M=gt(64,64,1),T=M.getContext("2d"),k=T.createRadialGradient(32,32,0,32,32,32);return k.addColorStop(0,"rgba(255, 226, 160, .55)"),k.addColorStop(1,"rgba(255, 226, 160, 0)"),T.fillStyle=k,T.fillRect(0,0,64,64),or=kt(M),or}let Zr=null;function Fd(M,T,k,L){if(Math.min(T.depth,k.depth)<1||Math.max(T.x,k.x)<0||Math.min(T.x,k.x)>at.width)return;let B=L*nt.f/T.depth,O=L*nt.f/k.depth;if(!(Math.min(T.y-B,k.y-O)>at.height||Math.max(T.y,k.y)<0)){if(!Zr){let $=gt(840,320,1);xu($.getContext("2d"),{winter:!0,newYear:s}),Zr=kt($)}mr(M,Zr,T,k,B,O,!1)}}function Od(M,T){let k=nt.screen||eu(Ft),L=nt.loc[0];for(let B=0;B<v.length;B++){let O=je(B),$=-M+k.y;if(ct==="start"&&B!==Y||Math.abs(O-L)>Kt.gap*1.2)continue;let G=(Bt,Ue)=>[O+Bt,$,Ue],pt=be(G(0,k.z+k.h*.5)),Mt=k.w/2,_t=k.z+k.h,xt=(Bt,Ue,xn,Gn,wi)=>{let ti=Da([G(Bt,xn),G(Ue,xn),G(Ue,Gn),G(Bt,Gn)]);ti.length<3||(h.fillStyle=wi,an(h,ti),h.fill())};if(nt.forward[1]>-.995){if(xt(-Mt,Mt,0,k.z,"#361326"),xt(-Mt-.2,Mt+.2,k.z-.2,_t+.2,"#ae142d"),xt(-Mt,Mt,k.z,_t,"#242039"),xt(-Mt-.2,Mt+.2,_t+.12,_t+.23,"#fcf4ff"),T?.naturalWidth&&pt.depth>6&&pt.x>-at.width&&pt.x<2*at.width){let Bt=Math.min(Mt,k.h/2)*.66,Ue=be(G(-Bt,k.z+k.h/2-Bt)),xn=be(G(Bt,k.z+k.h/2-Bt));mr(h,T,Ue,xn,2*Bt*nt.f/Ue.depth,2*Bt*nt.f/xn.depth,!1)}continue}let Ht=nt.f/pt.depth,Wt=k.w*Ht,Ct=k.h*Ht,$t=pt.x-Wt/2,Rt=$t+Wt,Xt=pt.y-Ct/2,le=Xt+Ct;if(pt.x-Kt.gap*Ht/2>at.width||pt.x+Kt.gap*Ht/2<0)continue;let ce=Me(Ht*.2,4,18),It=(Bt,Ue,xn,Gn,wi,ti)=>{h.fillStyle=ti,h.beginPath(),h.roundRect(Bt,Ue,xn,Gn,wi),h.fill()};for(let Bt of[-1,1]){let Ue=Bt>0?Rt:$t,xn=Xt+.21*Ct,Gn=Bt*Ht*(Kt.gap/2-Mt),wi=Math.min(2.25*Ht,.39*Ct);h.beginPath(),h.moveTo(Ue,xn),h.quadraticCurveTo(Ue+.5*Gn,xn+wi*1.75,Ue+Gn,xn+1.75*wi),h.strokeStyle="#28234e",h.lineWidth=Math.max(.9,.029*Ht),h.stroke();let ti=Ue+Gn,Va=xn+1.75*wi;if(ti>-8&&ti<at.width+8){let ln=Math.max(1.5,Ht*.095);h.fillStyle="#33283b",h.fillRect(ti-ln/2,Va-2*ln,ln,le+k.z*Ht-Va+2*ln),It(ti-ln,Va-2.5*ln,2*ln,ln,ln*.5,"#f7f1fa")}let Oh=Math.ceil(Math.abs(Gn)/(.56*Ht));for(let ln=1;ln<=Oh;ln++){let Ha=ln/Oh,ar=Ue+Gn*Ha,Ga=xn+1.75*Ha*(2-Ha)*wi,ei=Math.max(1,Ht*.057);if(ar<-10&&Bt<0||ar>at.width+10&&Bt>0)break;h.fillStyle="#29203c",h.fillRect(ar-ei*.4,Ga,.8*ei,1.25*ei),h.drawImage(Nd(),ar-ei*5,Ga-3*ei,10*ei,10*ei),h.fillStyle=ln%3===0?"#ffc789":"#fff2c9",h.beginPath(),h.arc(ar,Ga+ei*1.65,ei,0,ds),h.fill()}xt(Bt*Mt*.84-.17,Bt*Mt*.84+.17,0,k.z,"#24203a")}xt(-Mt,Mt,0,k.z,Vn(h,le,le+2*Ht,[[0,"#511329"],[1,"#17162a"]])),It($t-ce,Xt-ce,Wt+ce*2,Ct+ce*2.24,1.43*ce,Vn(h,Xt,le,[[0,"#fa5860"],[.04,"#af102b"],[.68,"#830f2b"],[1,"#530e29"]])),It($t-ce*.58,Xt-ce*.61,Wt+1.16*ce,Ct+1.32*ce,1.16*ce,"#17142e"),It($t,Xt,Wt,Ct,ce*.62,Vn(h,Xt,le,[[0,"#322344"],[1,"#181329"]])),It($t-1.08*ce,Xt-1.29*ce,Wt+2.16*ce,ce*.61,ce*.36,"#b0bbeb"),It($t-1.08*ce,Xt-1.4*ce,Wt+2.16*ce,ce*.54,ce*.3,"#fcf4ff");let Jt=Math.max(1,ce*.15);if(It($t,le+.76*ce,Wt,Jt,Jt/2,"#ffad7d"),T?.naturalWidth){let Bt=Math.min(Wt,Ct)*.66;h.drawImage(T,pt.x-Bt/2,pt.y-Bt/2,Bt,Bt)}}}let Jr=null;function Bd(M){let T=nt.f/M.depth;if(!(M.depth<.5||M.x+T<0||M.x-T>at.width)){if(!Jr){let k=gt(260,128,1),L=k.getContext("2d");L.fillStyle="#21142a",L.fillRect(26,80,208,42),L.fillStyle="#120e21",L.fillRect(22,116,216,10);for(let[B,O]of[[12,[[0,"#7d122c"],[1,"#160f22"]]],[5,[[0,"#ff9382"],[.09,"#ed394d"],[.4,"#95132e"],[1,"#421329"]]],[17,[[0,"#7d1830"],[.12,"#b3213b"],[1,"#57122c"]]]]){L.fillStyle=Vn(L,B,123,O),L.beginPath();let $=B===17?20:9;L.moveTo($,100),L.lineTo($-4,B+34),L.quadraticCurveTo($-4,B,$+26,B),L.lineTo(234-$,B),L.quadraticCurveTo(264-$,B,264-$,B+34),L.lineTo(260-$,100),L.quadraticCurveTo(260-$,121-$/2,242-$,121-$/2),L.lineTo(18+$,121-$/2),L.quadraticCurveTo($,121-$/2,$,100),L.fill()}Jr=kt(k)}u.drawImage(ne.shade(),M.x-.9*T,M.y+.18*T,1.8*T,.36*T),u.drawImage(Jr,M.x-.595*T,M.y-.23*T,1.19*T,.586*T)}}function kd(M){let T=[],k=nt.loc[0],L=Kt.width/2,B=Kt.rows.length-1,O=Kt.rows[B][1],$=O+Kt.parapet,G=Kt.wall;for(let pt=0;pt<v.length;pt++){let Mt=je(pt),_t=-M;if(ct==="start"&&pt!==Y||Math.abs(Mt-k)>Kt.gap*1.2)continue;let xt=(Wt,Ct)=>{let $t=Da(Wt.map(([Rt,Xt,le])=>[Mt+Rt,_t+Xt,le]));$t.length<3||(u.fillStyle=Ct,an(u,$t),u.fill())},Ht=(Wt,Ct,$t,Rt,Xt)=>{for(let le of[-1,1])(k-Mt)*le>L&&xt([[le*L,Wt,$t],[le*L,Ct,$t],[le*L,Ct,Rt],[le*L,Wt,Rt]],Xt)};Kt.rows.forEach(([Wt,Ct],$t)=>{let[Rt,Xt]=Qa($t);T.push({key:nt.depth([Mt,_t+Xt,Ct]),draw(){if(Ht(Rt,Xt,0,Ct,"#171412"),nt.loc[2]<=Ct)return;let le=be([Mt,Math.min(_t+Xt,nt.loc[1]-1),Ct]).y,ce=be([Mt,_t+Rt,Ct]).y;xt([[-L,Rt,Ct],[L,Rt,Ct],[L,Xt,Ct],[-L,Xt,Ct]],Vn(u,ce,Math.max(ce+1,le),[[0,"#50445e"],[.38,"#302840"],[1,"#141225"]])),xt([[-L,Rt,Ct],[L,Rt,Ct],[L,Rt+.028,Ct],[-L,Rt+.028,Ct]],"#f4ba8d")}}),nt.loc[2]>Ct&&T.push({key:nt.depth([Mt,_t+Xt,Ct])-.0015,draw(){(nt.seats||Kt.seats).forEach(([le],ce)=>{Kt.seatRow[ce]===$t&&Bd(be([Mt+le,_t+Wt,Ct]))})}})}),T.push({key:nt.depth([Mt,_t+G,O])-.002,draw(){if(Ht(G-.25,G,O,$,"#171412"),nt.loc[1]>_t+G){let Wt=be([Mt,_t+G,0]).y,Ct=be([Mt,_t+G,$]).y;xt([[-L,G,0],[L,G,0],[L,G,$],[-L,G,$]],Vn(u,Ct,Math.max(Ct+1,Wt),[[0,"#d6123f"],[1,"#7c0e2e"]]));for(let Rt=0;Rt<=6;Rt++){let Xt=-L+.1+(Kt.width-.2)*Rt/6;xt([[Xt-.1,G+.01,0],[Xt+.1,G+.01,0],[Xt+.1,G+.01,O],[Xt-.1,G+.01,O]],"rgba(255, 240, 225, .05)")}for(let[,Rt]of Kt.rows)xt([[-L,G+.01,Rt-.14],[L,G+.01,Rt-.14],[L,G+.01,Rt-.06],[-L,G+.01,Rt-.06]],"rgba(255, 240, 225, .05)");Fd(u,be([Mt-L,_t+G,0]),be([Mt+L,_t+G,0]),$);let $t=Me((nt.depth([Mt,_t+G,$])-2)/4,0,1);$t>0&&Ph(u,()=>{u.globalAlpha=$t,xt([[-L,G+.02,$-.9],[L,G+.02,$-.9],[L,G+.02,$-.07],[-L,G+.02,$-.07]],Vn(u,be([Mt,_t+G,$-.07]).y,be([Mt,_t+G,$-.9]).y,[[0,"rgba(255, 60, 85, .22)"],[1,"rgba(255, 60, 85, 0)"]])),xt([[-L,G+.02,$-.16],[L,G+.02,$-.16],[L,G+.02,$-.07],[-L,G+.02,$-.07]],"rgba(255, 216, 134, .72)")})}nt.loc[2]>$&&xt([[-L,G-.25,$],[L,G-.25,$],[L,G,$],[-L,G,$]],"#f8faff")}})}return T}function zd(M,T,k,L){let[B,O,$]=M.world,G=$+(k?$a:so),pt=k?1.35:1.05;if(en(pt,[B,O,G])<1.5)return;Ph(u,()=>{let _t=T.ring!==null&&T.ring!==void 0&&T.ring<1?Ih(B,O,$+.02,.35+1.6*T.ring):null;if(_t&&(u.strokeStyle=`rgba(140, 225, 255, ${(.85*(1-T.ring)).toFixed(3)})`,u.lineWidth=Math.max(1,en(.09,[B,O,$])),an(u,_t),u.stroke()),T.beam>0){let xt=.5*T.beam,Ht=be([B-xt,O,$]),Wt=be([B+xt,O,$]),Ct=be([B+xt*.6,O,G]),$t=be([B-xt*.6,O,G]),Rt=u.createLinearGradient(0,$t.y,0,Ht.y);Rt.addColorStop(0,`rgba(130, 220, 255, ${(.15*T.beam).toFixed(3)})`),Rt.addColorStop(1,`rgba(170, 240, 255, ${(.6*T.beam).toFixed(3)})`),u.fillStyle=Rt,an(u,[Ht,Wt,Ct,$t]),u.fill()}if(T.rift>0){let xt=be([B,O,G]),Ht=pt*T.rift,Wt=en(Ht*1.7,[B,O,G]),Ct=u.createRadialGradient(xt.x,xt.y,0,xt.x,xt.y,Math.max(1,Wt));Ct.addColorStop(0,"rgba(120, 230, 255, .42)"),Ct.addColorStop(1,"rgba(110, 220, 255, 0)"),u.fillStyle=Ct,u.fillRect(xt.x-Wt,xt.y-Wt,2*Wt,2*Wt)}});let Mt=T.rift>0?Ih(B,O,G,pt*T.rift):null;if(Mt){let _t=pt*T.rift,xt=be([B,O,G]),Ht=en(_t,[B,O,G]),Wt=u.createRadialGradient(xt.x,xt.y,0,xt.x,xt.y,Math.max(1,Ht));Wt.addColorStop(0,"#04141a"),Wt.addColorStop(.6,"#0e5a66"),Wt.addColorStop(1,"#5fe0f0"),u.fillStyle=Wt,an(u,Mt),u.fill(),u.strokeStyle="#9ff0ff",u.lineWidth=Math.max(1,en(.08,[B,O,G])),u.stroke(),u.strokeStyle="rgba(200, 245, 255, .7)",u.lineWidth=Math.max(.75,en(.05,[B,O,G]));for(let Ct=0;Ct<3;Ct++){u.beginPath();for(let $t=0;$t<=10;$t++){let Rt=L*3.2+Ct*ds/3+$t*.22,Xt=_t*(.25+$t*.065),le=be([B+Xt*Math.cos(Rt),O+Xt*Math.sin(Rt),G]);$t?u.lineTo(le.x,le.y):u.moveTo(le.x,le.y)}u.stroke()}}}function Ua(M,T){let k=M.tilt*Math.PI/180,L=Math.cos(k),B=Math.sin(k),O=M.K*M.sx,$=M.K*M.sy;u.setTransform(L*O*T,B*O*T,-B*$*T,L*$*T,M.x*T,(M.y-M.lift)*T)}function Kr(M,T,k,L,B){let O=M.entry.look,$=bt(M,T,B,!1),G=ee(O.color,!1,$);if(!G)return!1;if(u.globalAlpha=k,Ua(T,B),u.drawImage(G,I,D,E,S),M.shape.h*T.K<14||!M.me&&!M.fade&&ct!=="march")return!0;let pt=Qt(T.kind?"happy":O.eyes,wh(O.color),T.kind?"happy":Gi(M,L),$),Mt=0,_t=0;Se?(Mt=Me((Se[0]-T.x)/380,-1,1),_t=Me((Se[1]-(T.y-T.lift-M.shape.eyes*T.K))/300,-1,1)):i||(Mt=.55*Math.sin(L*.37+M.phase*5),_t=.3*Math.sin(L*.23+M.phase*3)-.1);let xt=F.eye;return u.drawImage(pt,F.mid+(R.x+Mt*1.05)*xt,-F.eyes+(R.y+_t*.9)*xt,R.w*xt,R.h*xt),!0}function Vd(M,T,k,L){let B=ee(M.entry.look.color,!0,bt(M,T,L,!0));return B?(u.globalAlpha=k,Ua(T,L),u.drawImage(B,I,D,E,S),!0):!1}function ev(M,T,k,L){let B=Math.abs(me);if(B<=.06)return;let O=Math.sign(me),$=Hr.w*F.eye*(.25+.35*B),G=Hr.h*F.eye;Ua(T,L),u.globalAlpha=k*Me((B-.06)/.15,0,1),u.fillStyle=wh(M.entry.look.color)?Sh:"#fbf8f3",u.beginPath(),u.ellipse(O*(M.shape.w/2-$*.55-.4),-M.shape.eyes,$/2,G/2,0,0,ds),u.fill()}function Qr(M,T,k=u){if(T.alpha<=.01||M.shape.w*T.K<10)return;let L=T.air?nt.project(T.world):T,B=T.air?nt.f*ni.unit*(M.me?Ti.me:1)/L.depth:T.K,O=M.shape.w*1.25*B;k.globalAlpha=.55*T.alpha*(1-Me(T.air/3,0,.8)),k.drawImage(zt(),L.x-O/2,L.y-O/6,O,O/3)}function Na(M,T,k,L,B=!1){if(T.port&&!T.port.leaving&&Ge?(u.setTransform(L,0,0,L,0,0),co(u,T,T.port.ring,!1)):T.port&&(u.setTransform(L,0,0,L,0,0),u.globalAlpha=T.portAlpha,zd(T,T.port,M.me,k)),T.alpha<=.01)return!0;B||(u.setTransform(L,0,0,L,0,0),Qr(M,T)),Ge&&T.phase!==void 0&&(u.setTransform(L,0,0,L,0,0),M.me&&Ge.t<.57&&co(u,T,(Ge.t-.11)/.46,!0),T.phase>0&&T.phase<.65&&mu(u,T,M.me,M.entry.look.color),T.phase>=1&&T.phase<1.25&&co(u,T,(T.phase-1)*4,M.me));let O=!0;return T.turned>0&&(O=Vd(M,T,T.alpha,L)),T.turned<1&&(O=Kr(M,T,T.alpha*(1-T.turned),k,L)&&O),O}let Lh=120,Hn=null,Fa=0;function Oa(){Hn?.image.close?.(),Hn=null}function Ba(M,T,k,L=null){let B=0,O=0,$=l.width,G=l.height;if(ct==="march"){B=L?.x??l.width,O=L?.y??l.height,$=L?.right??0,G=L?.bottom??0;for(let[_t,xt]of M){let Ht=_t.shape.h*xt.K;B=Math.min(B,(xt.x-Ht)*k),O=Math.min(O,(xt.y-xt.lift-1.5*Ht)*k),$=Math.max($,(xt.x+Ht)*k),G=Math.max(G,(xt.y+.4*Ht)*k)}B=Math.floor(B),O=Math.floor(O)}let pt=gt($-B,G-O,1),Mt=u;u=pt.getContext("2d");try{if(L)for(let _t of L.parts)u.drawImage(_t.image,_t.x-B,_t.y-O);for(let[_t,xt]of M){let Ht=B||O?{...xt,x:xt.x-B/k,y:xt.y-O/k}:xt;L||ct!=="march"?Na(_t,Ht,T,k):Kr(_t,Ht,xt.alpha,T,k)}return{image:kt(pt),x:B,y:O}}finally{u=Mt}}let Hd=30,De=null;function jr(){if(De)for(let M of De.parts)M.image.close();De=null}function Gd(M,T,k){if(!_d||!OffscreenCanvas.prototype.transferToImageBitmap||M.length<72)return;let L=0;for(let[_t,xt]of M){if(_t.shape.h*xt.K>=Hd||_t.me||_t.rank)break;L++}if(L<20)return;let B=M.slice(0,L),O=[],$=l.width,G=l.height,pt=0,Mt=0;for(let _t=0;_t<L;_t+=48){let xt=B.slice(_t,_t+48),Ht={...Ba(xt,T,k),group:xt};$=Math.min($,Ht.x),G=Math.min(G,Ht.y),pt=Math.max(pt,Ht.x+Ht.image.width),Mt=Math.max(Mt,Ht.y+Ht.image.height);for(let[,Wt]of xt)Wt.part=Ht;O.push(Ht)}De={parts:O,x:$,y:G,right:pt,bottom:Mt,rows:B,positions:new Map(B),near:M.slice(L).map(([_t])=>_t),camVersion:Ln,d:k}}function Wd(M,T){let k=new Set;for(let L of pe.keys()){let B=De.positions.get(L);B&&k.add(B.part)}for(let L of De.parts)if(k.has(L))for(let[B,O]of L.group)pe.has(B)||Kr(B,O,O.alpha,M,T);else u.setTransform(1,0,0,1,0,0),u.globalAlpha=1,u.drawImage(L.image,L.x,L.y);u.setTransform(T,0,0,T,0,0),u.globalAlpha=1}function Xd(M,T,k){if(!pe.size)return;let L=new Map(M);for(let[B,O]of pe){let $=De?.positions.get(B)||L.get(B);if(!$)continue;let G=cu($,O.kind,T-O.at,O.still,B.shape.h);O.pose=G,Kr(B,G,G.alpha,T,k),u.setTransform(k,0,0,k,0,0),uu(u,G)}}function qd(){for(let M of wt.values())if(M.spawnT!==null||M.leaveT)return!0;return!1}function Yd(M){if(ht=0,re||!at||!Ft)return;on&&(M=gs);let T=(M-ms)/1e3;for(let[It,Jt]of pe)(It.leaveT||!wt.has(It.key)||T-Jt.at>=lo)&&(clearTimeout(Jt.timer),pe.delete(It));let L=ct==="start"||ct==="stands"&&st!==lt||!De&&qd();vi&&M>vi&&(Sn+=(Math.min(100,M-vi)-Sn)*.1),vi=M;let B=L&&Vi.room(Sn)?0:Vi.interval;if(!i&&!on&&At&&M-At<B-Math.min(Sn,B)/2){Le();return}let O=At&&M-At<400?M-At:0,$=At?Math.min(.1,(M-At)/1e3):0;At=M;let G=performance.now(),pt=null,Mt=0;if(Ge=null,ct==="march")nt=xs(hr(Ft));else if(ct==="start"){let It=ou(T-A);nt=au(Ft,It),It.done||(Ge=It),pt=It.dist,Qe+=rt-It.dist,rt=It.dist,pn+=$*Math.max(1,Ka*It.speed/1.9),Mt=It.screens;for(let Jt=0;ie.length&&(!Vr&&Jt<2||T-A>el(0)-.2);Jt++)ie.shift()();It.done&&(ct="stands",n.classList.add("is-arrived"))}else st+=(lt-st)*(1-Math.exp(-$*7)),Math.abs(lt-st)<.002&&(st=lt),nt=ys(Ft,st),pt=Kt.final,Mt=1;let _t=nt.target[1]-nt.loc[1],xt=Math.hypot(nt.target[0]-nt.loc[0],_t)||1;yt=Me((.25-_t/xt)/.5,0,1);let Ht=`${at.width}x${at.height}|${[...nt.loc,...nt.target,nt.f,nt.cx,nt.cy].map(It=>It.toFixed(3)).join()}`;Ht!==b&&(b=Ht,Ln++);let Wt=Mt.toFixed(2);if(Wt!==Te&&(Te=Wt,n.style.setProperty("--hq-screens",Wt)),ct!=="march"&&v.length&&(he!==Ln||ct==="start")){for(let Jt of wt.values())Jt.stand===void 0||Jt.stand===Y||Math.abs(je(Jt.stand)-nt.loc[0])>Kt.gap*1.2&&(Jt.tag?.remove(),wt.delete(Jt.key));let It=[];for(let Jt=0;Jt<v.length;Jt++){let Bt=je(Jt);if(Math.abs(Bt-nt.loc[0])>Kt.gap*1.2)continue;ct==="stands"&&Math.abs(Bt-nt.loc[0])<Kt.gap*.8&&ye(Jt);let Ue=ja(nt,-Bt/Kt.gap,pt);Ue.depth>1&&Ue.left<1.12*at.width&&Ue.left+Ue.width>-.12*at.width&&It.push({index:Jt,mine:Jt===Y,rect:Ue})}Mt>0&&Ln!==he&&(he=Ln,Pt(It),Ot(ve(st)))}if(De&&(Ln!==De.camVersion||mn()!==De.d)&&jr(),L)for(let It of wt.values())It.leaveT&&T>=It.leaveT&&(i||T-It.leaveT>(It.fade?bh:Ya))&&(It.tag?.remove(),wt.delete(It.key),z===It&&(z=null));let Ct=ct==="march"&&!L;Ud(pt,Ct);let $t=De?.near??[...wt.values()];me=0,Se=oe?Se?[We(Se[0],oe[0],.25),We(Se[1],oe[1],.25)]:[...oe]:null;let Rt=mn();if(u.setTransform(1,0,0,1,0,0),u.clearRect(0,0,l.width,l.height),u.setTransform(Rt,0,0,Rt,0,0),s&&!i&&(ct==="march"||!Vt&&T-A<Yi+2.5)){if(u.save(),Mt>0){let It=ja(nt,0,pt);u.beginPath(),u.rect(0,0,at.width,at.height),u.rect(It.left,It.top,It.width,It.height),u.clip("evenodd")}Pu(u,nt,at,T,ct==="march"?null:A,Yi),u.restore()}ct==="march"&&wt.size?St(T):ue?.hide(),Ge&&gu(u,at,nt,Ge),ct!=="march"&&!Vt&&!i&&T-A<Yi+1.2&&_u(u,at,T-A-Yi);let Xt=[];for(let It of $t){if(It.spawnT!==null&&T<It.spawnT)continue;let Jt=tn(It,T);Jt.depth<(It.me||ct==="march"||It.stand!==void 0?.3:3.5)||Xt.push([It,Jt])}if((ct==="march"||ct==="start")&&Xt.sort((It,Jt)=>Jt[1].key-It[1].key),ct==="start"&&!Hn){let It=Xt.filter(([Jt])=>Jt.fade);if(It.length>Lh){Hn=Ba(It,T,Rt),Fa=It[0][0].leaveT;for(let[Jt]of It)Jt.tag?.remove(),wt.delete(Jt.key);Xt.splice(0,Xt.length,...Xt.filter(([Jt])=>!Jt.fade))}}if(se=Xt,Hn){let It=ct==="start"?1-hn(Me((T-Fa)/bh,0,1)):0;It<=0?Oa():(u.setTransform(1,0,0,1,0,0),u.globalAlpha=It,u.drawImage(Hn.image,Hn.x,Hn.y))}let le=!1;if(ct==="march"){if(De&&Wd(T,Rt),Ct){if(!$r){if(h.save(),De)for(let[It,Jt]of De.rows)Qr(It,Jt,h);for(let[It,Jt]of Xt)Qr(It,Jt,h);h.restore(),$r=!0}}else for(let[It,Jt]of Xt)Qr(It,Jt);for(let[It,Jt]of Xt)!pe.has(It)&&!Na(It,Jt,T,Rt,!0)&&(le=!0);Xd(Xt,T,Rt),!De&&!L&&!le&&!i&&!on&&Gd(Xt,T,Rt)}else{let It=Xt.map(([Jt,Bt])=>({key:Bt.key,bot:Jt,p:Bt}));It.push(...kd(pt)),It.sort((Jt,Bt)=>Bt.key-Jt.key);for(let{bot:Jt,p:Bt,draw:Ue}of It)Ue?(u.setTransform(Rt,0,0,Rt,0,0),u.globalAlpha=1,Ue()):Na(Jt,Bt,T,Rt)||(le=!0)}u.globalAlpha=1,u.setTransform(1,0,0,1,0,0),!i&&wt.size&&(u.setTransform(Rt,0,0,Rt,0,0),Iu(u,at,T),u.setTransform(1,0,0,1,0,0)),Zd(Xt);let ce=performance.now()-G;!i&&!on&&(Qn?(Mi={started:G,gap:O,stamp:M,script:ce},Qn.port2.postMessage(0)):Vi.frame(ce,O,M,ce)&&j()),!on&&(L||!i&&wt.size)&&Le()}function Le(){ht||re||!Dt||document.hidden||!Pe||(ht=requestAnimationFrame(Yd))}let to=new Map;function $d(M,T,k){let L=to.get(M.key);if(!L){L=document.createElement("div"),L.className="lobby-march-tag";let Ht=document.createElement("i");Ht.className="lobby-march-medal";let Wt=document.createElement("strong"),Ct=document.createElement("small");Wt.append(Ht,document.createElement("span")),L.append(Wt,Ct),c.append(L),to.set(M.key,L),L.parts={medal:Ht,name:Wt.lastChild,line:Ct},M.tag=L}if(L.kind===T&&k-L.read<.5&&k>=L.read)return L;L.kind=T,L.read=k;let B=M.entry.label(),O=M.rank<=3?M.rank:0;L.classList.toggle("is-me",M.me),L.classList.toggle("is-peek",T==="peek"||T==="reacting"),L.classList.toggle("is-seat",T==="seat"),L.classList.toggle("is-star",!!O),L.dataset.rank=String(O||"");let{medal:$,name:G,line:pt}=L.parts;$.hidden=!O,$.textContent!==String(O||"")&&($.textContent=O?String(O):"");let Mt=T==="seat"?"You":B.name;G.textContent!==Mt&&(G.textContent=Mt);let _t=Number.isFinite(M.entry.rating)&&(O||T==="peek"||M.rank)?`${M.entry.rating} rating`:"",xt=T==="reacting"?"":[B.owner,_t].filter(Boolean).join(" \xB7 ");return pt.textContent!==xt&&(pt.textContent=xt),pt.hidden=!xt,L}function Zd(M){let T=jn();Tt&&T>it&&(Tt=null);let k=new Map;if(ct==="march"){for(let[B,O]of M)O.alpha>.5&&!B.leaveT&&(B.me||B.rank&&B.rank<=3)&&k.set(B,[B.me?"me":"star",O]);let L=0;for(let[B,O]of pe)O.pose&&(B.me?k.set(B,["me",O.pose]):L++<3&&k.set(B,["reacting",O.pose]));for(let B of[Tt,z]){if(!B||wt.get(B.key)!==B||B.leaveT)continue;let O=k.get(B)?.[1]||De?.positions.get(B)||M.find(([$])=>$===B)?.[1];O&&k.set(B,["peek",O])}}else if(ct==="stands"){let L=ve();for(let[B,O]of M)O.alpha<=.5||B.stand!==L&&!(B.me&&L===Y)||(B===Tt||B===z?k.set(B,["peek",O]):B.me&&k.set(B,["seat",O]))}for(let[L,B]of to){let O=wt.get(L);(!O||!k.has(O))&&(B.remove(),to.delete(L),O&&(O.tag=null))}for(let[L,[B,O]]of k){let $=$d(L,B,T),G=B==="peek",pt=Math.min(94,at.width/2),Mt=G||B==="reacting"?Me(O.x,pt,at.width-pt):O.x,_t=B==="seat"?Math.min(at.height-2,O.y+1.5*O.K+10):Math.max(G?48:B==="reacting"?30:0,O.y-O.lift-L.shape.h*O.K*O.sy),xt=`translate(${Mt.toFixed(1)}px, ${_t.toFixed(1)}px) translate(-50%, -100%)`,Ht=B==="peek"?"3":B==="me"?"2":"1",Wt=O.alpha<1?O.alpha.toFixed(2):"";$.move!==xt&&($.move=xt,$.style.transform=xt),$.z!==Ht&&($.z=Ht,$.style.zIndex=Ht),$.fade!==Wt&&($.fade=Wt,$.style.opacity=Wt)}}function ka(M,T){return!nt||ct==="start"?null:Dh(se,M,T)||De&&Dh(De.rows,M,T)}function Dh(M,T,k){for(let L=M.length-1;L>=0;L--){let[B,O]=M[L];if(B.spawnT!==null||B.leaveT||wt.get(B.key)!==B)continue;let $=O.y-O.lift-B.shape.h*O.K;if(!(k<$||k>O.y-O.lift+2)&&Math.abs(T-O.x)<=B.shape.w/2*O.K)return B}return null}function za(M){let T=f.getBoundingClientRect();return[M.clientX-T.left,M.clientY-T.top]}f.addEventListener("pointermove",M=>{if(M.pointerType==="touch")return;let T=ka(...za(M));T!==z&&(z=T,f.classList.toggle("is-hover",!!T),Le())}),f.addEventListener("pointerleave",()=>{z=null,f.classList.remove("is-hover"),Le()}),f.addEventListener("click",M=>{let T=ka(...za(M));if(!T)return;let k=jn();Tt=T,it=k+2.5,T.state="wink",T.stateUntil=k+.65,Le()});function eo(M){if(ct!=="stands"||M.type==="pointermove"&&M.pointerType==="touch")return;let T=M.target.closest?.("a,button,nav")?null:ka(...za(M));M.type==="click"?(Tt=T,it=jn()+2.5):z=T,Le()}let Uh=()=>{ct==="stands"&&(z=null,Le())};n.addEventListener("pointermove",eo),n.addEventListener("click",eo),n.addEventListener("pointerleave",Uh);let Nh=new IntersectionObserver(([M])=>{Dt=M.isIntersecting,Le()});Nh.observe(n);let Fh=()=>Le();return document.addEventListener("visibilitychange",Fh),{update:jt,react:Wi,setSize:W,setRegion:X,start:ae,march:Ae,get mode(){return ct},setGaze(M){Gt=M,Le()},setStands:Ie,go:te,get stand(){return ve()},onScreens(M){Pt=M,he=-1,Le()},onStand(M){Ot=M,he=-1},setPaused(M){M!==on&&(M?(gs=performance.now(),on=!0):(ms+=performance.now()-gs,on=!1,At=0),Le())},get paused(){return on},show(M){if(M!==Pe){Pe=M,clearTimeout(He);for(let T of[a,l,c])T.hidden=!M;M?Le():(ue?.hide(),cancelAnimationFrame(ht),ht=0)}},lookAt(M,T){let k=f.getBoundingClientRect();oe=[M-k.left,T-k.top]},release(){oe=null},destroy(){re=!0,clearTimeout(vt),_n(),ue?.dispose(),jr(),Oa();for(let M of qt.values())for(let T of M)T?.close?.();for(let M of tt.values())M.close?.();mt?.close?.(),or?.close?.(),ne.dispose();for(let{img:M}of U.values())M.onload=null;U.clear(),Jr?.close?.(),Zr?.close?.(),cancelAnimationFrame(ht),Nh.disconnect(),n.removeEventListener?.("pointermove",eo),n.removeEventListener?.("click",eo),n.removeEventListener?.("pointerleave",Uh),document.removeEventListener("visibilitychange",Fh),Qn?.port1.close();for(let M of[a,l,c])M.remove()}}}var yd={size:[2400,1350],phone:{x:850,y:140,w:1e3,h:1020},bot:{base:[1381.06,939.65],baseLeft:[1274.41,941.11],baseRight:[1486.99,938.2],seat:[1380.49,792.51],head:[1380.1,690.93],eyes:[{c:[1345.06,860.44],top:[1344.91,824.49],bottom:[1345.22,896.35]},{c:[1416.36,859.64],top:[1416.24,823.77],bottom:[1416.48,895.47]}],eyeWidth:48.36,crop:[1269,678,1492.5,958.5],shadow:[1083,792,1679,1057]},lobby:{phone:{x:690,y:300,w:1500,h:950},slots:[{base:[1124.2,853.4],scale:.8016},{base:[1309.9,858.4],scale:.8131},{base:[1502.9,863.6],scale:.825},{base:[1701.7,869],scale:.8373},{base:[1904.4,874.4],scale:.8499},{base:[907.9,900.3],scale:.9095},{base:[1137.2,907.4],scale:.9259},{base:[1377.2,914.9],scale:.943},{base:[1626.3,922.6],scale:.9608},{base:[1882.5,930.6],scale:.9791}]},truck:{scale:1.25,layers:{gear:[1092.8,737.6,1634.4,897.6],"carriage-box":[1085.6,479.2,1477.6,808],"decal-box-stripe":[1084,668,1479.2,752.8],"decal-box-band":[1083.2,563.2,1479.2,691.2],"decal-box-dots":[1110.4,580,1448.8,671.2],"carriage-cooler":[1085.6,442.4,1477.6,808],"decal-cooler-stripe":[1084,668,1479.2,752.8],"decal-cooler-band":[1083.2,563.2,1479.2,691.2],"decal-cooler-dots":[1110.4,580,1448.8,671.2],"carriage-canvas":[1087.2,702.4,1477.6,807.2],"decal-canvas-stripe":[1092,659.2,1471.2,724],"decal-canvas-band":[1092,598.4,1470.4,688],"decal-canvas-dots":[1114.4,596,1445.6,688.8],"carriage-flatbed":[1087.2,527.2,1477.6,807.2],"decal-flatbed-stripe":[1084.8,736,1480,796],"decal-flatbed-band":[1084.8,712.8,1480,782.4],"decal-flatbed-dots":[1118.4,707.2,1441.6,787.2],"cloth-canvas":[1096,480,1467.2,756],"cab-flat-red":[1323.2,538.4,1656,833.6],"cab-flat-ink":[1323.2,538.4,1656,833.6],"cab-flat-leaf":[1323.2,538.4,1656,833.6],"cab-flat-milk":[1323.2,538.4,1656,833.6],"cab-flat-carrot":[1323.2,538.4,1656,833.6],"cab-flat-plum":[1323.2,538.4,1656,833.6],"cab-flat-lemon":[1323.2,538.4,1656,833.6],"cab-flat-oat":[1323.2,538.4,1656,833.6],"visor-flat-shade":[1468,608,1663.2,645.6],"visor-flat-lights":[1393.6,511.2,1545.6,560],"visor-flat-tint":[1484.8,619.2,1628.8,745.6],"cab-high-red":[1323.2,487.2,1656,833.6],"cab-high-ink":[1323.2,487.2,1656,833.6],"cab-high-leaf":[1323.2,487.2,1656,833.6],"cab-high-milk":[1323.2,487.2,1656,833.6],"cab-high-carrot":[1323.2,487.2,1656,833.6],"cab-high-plum":[1323.2,487.2,1656,833.6],"cab-high-lemon":[1323.2,487.2,1656,833.6],"cab-high-oat":[1323.2,487.2,1656,833.6],"visor-high-shade":[1468,584,1663.2,620.8],"visor-high-lights":[1390.4,459.2,1542.4,508],"visor-high-tint":[1484,595.2,1628.8,720.8],"cab-nose-red":[1323.2,538.4,1665.6,834.4],"cab-nose-ink":[1323.2,538.4,1665.6,834.4],"cab-nose-leaf":[1323.2,538.4,1665.6,834.4],"cab-nose-milk":[1323.2,538.4,1665.6,834.4],"cab-nose-carrot":[1323.2,538.4,1665.6,834.4],"cab-nose-plum":[1323.2,538.4,1665.6,834.4],"cab-nose-lemon":[1323.2,538.4,1665.6,834.4],"cab-nose-oat":[1323.2,538.4,1665.6,834.4],"visor-nose-shade":[1415.2,564,1610.4,601.6],"visor-nose-lights":[1376,511.2,1528,560],"visor-nose-tint":[1445.6,578.4,1570.4,680.8],"cab-slant-red":[1323.2,538.4,1656,833.6],"cab-slant-ink":[1323.2,538.4,1656,833.6],"cab-slant-leaf":[1323.2,538.4,1656,833.6],"cab-slant-milk":[1323.2,538.4,1656,833.6],"cab-slant-carrot":[1323.2,538.4,1656,833.6],"cab-slant-plum":[1323.2,538.4,1656,833.6],"cab-slant-lemon":[1323.2,538.4,1656,833.6],"cab-slant-oat":[1323.2,538.4,1656,833.6],"visor-slant-shade":[1416,555.2,1608,604],"visor-slant-lights":[1373.6,511.2,1524.8,560],"visor-slant-tint":[1440,579.2,1611.2,682.4],"shadow-box-flat":[1065.6,757.6,2004,930.4],"shadow-box-high":[1065.6,757.6,2074.4,930.4],"shadow-box-nose":[1065.6,757.6,1944.8,932],"shadow-box-slant":[1065.6,757.6,1936.8,930.4],"shadow-cooler-flat":[1065.6,757.6,2004,930.4],"shadow-cooler-high":[1065.6,757.6,2074.4,930.4],"shadow-cooler-nose":[1065.6,757.6,1944.8,932],"shadow-cooler-slant":[1065.6,757.6,1936.8,930.4],"shadow-canvas-flat":[1065.6,763.2,2004,930.4],"shadow-canvas-high":[1065.6,763.2,2074.4,930.4],"shadow-canvas-nose":[1065.6,763.2,1944.8,932],"shadow-canvas-slant":[1065.6,763.2,1936.8,930.4],"shadow-flatbed-flat":[1065.6,771.2,2004,930.4],"shadow-flatbed-high":[1065.6,771.2,2074.4,930.4],"shadow-flatbed-nose":[1065.6,771.2,1944.8,932],"shadow-flatbed-slant":[1065.6,771.2,1936.8,930.4]},faces:{flat:{o:[1557.92,681.3],ex:[6.4982,-.3832],ey:[.0144,9.1693],gap:5.062},high:{o:[1557.88,656.98],ex:[6.5004,-.3301],ey:[.0144,9.175],gap:5.062},nose:{o:[1508.85,629.09],ex:[4.819,-.1962],ey:[.5586,6.6666],gap:5.062},slant:{o:[1526.53,629.9],ex:[5.9874,-.2468],ey:[3.3597,7.0044],gap:5.062}},crop:[1065.6,442.4,2074.4,932]}};var Kn=document.querySelector(".lobby-scene"),Ta=matchMedia("(prefers-reduced-motion: reduce)").matches,Gr=document.querySelector(".lobby-motion"),bd=[...document.querySelectorAll("[data-count]")],Ah=window.lobbyArt||{},$y=(n,t)=>{let e=n==="body"?"bot-body-"+t:"bot-basket";return Ah[e]||"../static/hero/"+e+".webp"},Zy=document.querySelector(".match-lobby"),wd=document.querySelector("#round"),Ia=document.querySelector("#theme"),Jy=(n,t="webp")=>Ah[n]||n+"."+t,vd=["Oslo","Bergen","Trondheim","Bod\xF8","Grimstad","Molde","Troms\xF8","Kongsberg"],Ky=n=>n.toLowerCase().replaceAll("\xF8","o"),Ea=kh(Kn,{go:(n,t)=>Re.go(n,t),art:n=>Ah[n]||"matches/"+n+".webp?v=aerial5"}),Th=matchMedia("(max-width: 720px)"),Md=367201,Td=()=>(Md=Math.imul(Md,1664525)+1013904223>>>0)/4294967296,ba=n=>n[Math.floor(Td()*n.length)],Qy=["Fjord","Aisle","Rocket","Oat","Brunost","Cloud","Lemon","Shelf","Pesto","Nord","Basket","Turbo","Cart","Fresh","Plum","Kiwi"],jy=["Runner","Courier","Pilot","Express","Sprinter","Scout","Dash","Buddy","Swift","Sprint"],er=Array.from({length:1e3},(n,t)=>({key:t,me:t===0,rating:t?Math.round(900+Td()*800):1270,name:t?ba(Qy)+" "+ba(jy)+" "+t:"Your bot",look:{color:t?ba(["milk","carrot","red","plum","leaf","lemon","oat","ink"]):"red",eyes:t?ba(["dots","dots","happy","wink","visor","sleepy"]):"happy",shape:"bean"}})),Aa=Math.max(0,Math.min(999,Math.trunc(Number(new URLSearchParams(location.search).get("player"))||1)-1)),Ca;try{typeof BroadcastChannel=="function"&&(Ca=new BroadcastChannel("grocerybot-lobby-preview"))}catch{}var Ra=new Map,nr=0,Re,Pn,Sd,Xr=0,ki=!1,wa=!1,Wr=!1,tv=Bh(Kn,n=>Re.react(nr,n)?(Ca?.postMessage({players:Pn,sender:nr,kind:n}),!0):!1);Ca&&(Ca.onmessage=({data:n})=>{ki||n?.players!==Pn||!Number.isInteger(n.sender)||n.sender<0||n.sender>=Pn||(document.hidden?Ra.set(n.sender,{kind:n.kind,at:Date.now()}):Re.react(n.sender,n.kind))});function zi(n=0){clearTimeout(Sd),Xr=n,n&&!document.hidden&&document.readyState==="complete"&&(Sd=setTimeout(Rh,n))}window.addEventListener("load",()=>zi(Xr),{once:!0});document.addEventListener("visibilitychange",()=>{if(document.hidden?(wa=!Re.paused,wa&&Re.setPaused(!0)):wa&&(Re.setPaused(!1),wa=!1),!document.hidden){if(!ki)for(let[n,t]of Ra)Date.now()-t.at<5e3&&Re.react(n,t.kind);Ra.clear()}zi(Xr)});function Pa(){let{width:n,height:t}=Kn.getBoundingClientRect();if(!n||!t||!Re)return;let e=Th.matches?10:24,i=Math.max(160,n-2*e);Re.setSize({width:n,height:t,dpr:Math.min(2,devicePixelRatio||1)}),Re.setRegion({left:e,top:e,width:i,height:Math.max(120,t-2*e),dock:!0,focus:Th.matches?.5:Math.max(.64,Math.min(.7,.82-i/7200))})}function Ch(){let n=Ta||Re.paused;Gr.dataset.state=n?"paused":"playing",Gr.hidden=!1,Gr.setAttribute("aria-label",n?"Play animation":"Pause animation"),Gr.setAttribute("aria-pressed",String(n))}function Eh(n,t=!1){return"?players="+n+"&theme="+Ia.value+(Aa?"&player="+(Aa+1):"")+(t?"&start=1":"")}function ps(n=!1){for(let t of bd)t.setAttribute("aria-current",Number(t.dataset.count)===Pn?"true":"false"),t.setAttribute("href",Eh(t.dataset.count));try{location.protocol.startsWith("http")&&window===window.top&&history[n?"pushState":"replaceState"](null,"",Eh(Pn,!Wr&&(ki||Xr>0))+(Wr?"&view=screen":""))}catch{}}function Ed(n){Ra.clear(),ki=n,tv.show(!n),n||(Wr=!1),wd.textContent=n?"Back to lobby":"Start round",Zy.classList.toggle("is-hq",n),Kn.classList.toggle("is-hq",n),Kn.classList.remove("is-arrived"),Kn.style.setProperty("--hq-screens","0"),Ea.show(n)}function ir(n,t=!1){zi(),[50,100,200,1e3].includes(n)||(n=50),Pn=n,Re?.destroy(),Ed(!1);let e=Ia.value==="newyear";document.documentElement.dataset.theme="winter",document.documentElement.dataset.newYear=String(e),Re=xd(Kn,{meta:yd,sprite:$y,reduced:Ta,newYear:e,scenery:Jy}),Re.onScreens(a=>{Ea.place(a);for(let l of Kn.querySelectorAll(".lobby-screen-watch"))l.textContent="Replay start",l.setAttribute("aria-label","Replay the round start")}),Re.onStand(a=>Ea.current(a)),Pa(),nr=Aa<n?Aa:0,er.forEach((a,l)=>{a.me=l===nr}),er[0].name=nr===0?"Your bot":"Nord Express",er[0].rating=1790,er[1].rating=1780;let i=er.slice(0,n),s=i.filter(a=>!a.me),r=Zh(i.map(a=>a.rating)),o=$h(new Map,s.map(a=>a.key),s.map(a=>a.rating));Re.update(i.map((a,l)=>({...a,rank:r[l],place:a.me?0:o.get(a.key),label:()=>({name:a.me?"Your bot":a.name,owner:a.me?"You":""})}))),t&&Re.setPaused(!0),Re.show(!0),Ch(),document.getElementById("match-count").textContent=n.toLocaleString("en-US")+" bots checked in",document.title="Grocery Bot \xB7 "+n.toLocaleString("en-US")+" players"}function Rh(n=!1){if(zi(),ki)return;Re.setPaused(!1);let t=Array.from({length:Math.ceil(Pn/10)},(i,s)=>{let r=vd[s%vd.length];return{code:"GB"+(100+s),map:r,town:Ky(r),players:er.slice(s*10,s*10+10),status:"finished",href:Eh(Pn,!0)}});Ed(!0),Pa();let e=Math.floor(nr/10);Re.setStands(t,e),Wr=n===!0,Re.start({direct:Wr}),Ea.set(t,t[e].code),Ch(),ps()}function Ad(){ir(Pn),zi(700),ps()}Kn.addEventListener("click",n=>{!n.target.closest(".lobby-screen-watch")||n.ctrlKey||n.metaKey||(n.preventDefault(),Ad())});wd.addEventListener("click",()=>{ki?(ir(Pn),ps()):Rh()});Ia.addEventListener("change",()=>{let n=ki||Xr>0;ir(Pn,Re.paused),n&&!Re.paused&&zi(950),ps()});for(let n of bd)n.addEventListener("click",t=>{t.ctrlKey||t.metaKey||t.shiftKey||t.altKey||(t.preventDefault(),ir(Number(n.dataset.count),Re.paused),ps(!0))});function Cd(){let n=new URLSearchParams(location.search);Ia.value=["winter","newyear"].includes(n.get("theme"))?n.get("theme"):"winter",ir(Number(n.get("players"))),n.get("view")==="screen"?Rh(!0):n.get("start")==="1"&&zi(1150),ps()}window.addEventListener("popstate",Cd);Gr.addEventListener("click",()=>{zi(),Ta?(Ta=!1,ki?Ad():ir(Pn)):Re.setPaused(!Re.paused),Ch(),ps()});window.addEventListener("pointermove",n=>{n.pointerType!=="touch"&&Re.lookAt(n.clientX,n.clientY)},{passive:!0});document.documentElement.addEventListener("mouseleave",()=>Re.release());new ResizeObserver(Pa).observe(Kn);Th.addEventListener("change",Pa);var Rd=document.querySelector(".lobby-chat"),Id=document.querySelector(".lobby-chat-toggle");function Pd(n){Rd.classList.toggle("is-collapsed",n),Id.setAttribute("aria-expanded",String(!n)),document.querySelector(".lobby-chat-body").hidden=n}Id.addEventListener("click",()=>Pd(!Rd.classList.contains("is-collapsed")));Pd(!0);Cd();})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
