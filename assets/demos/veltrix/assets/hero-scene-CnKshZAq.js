import{M as Q,P as Ue,C as ye,a as Ae,V as T,b as Me,c as Pe,W as Ie,H as ke,S as re,U as Le,A as Oe,d as Ee,e as Te,D as Se,f as Ve,g as je,h as Be,i as He,s as ze,j as De,k as ie,l as Ge,m as oe,n as qe}from"./viewer-D46Uwacj.js";import{d as Xe}from"./index-CfEN8DhR.js";class J extends Q{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this.camera=new Ue;const r=this,m=t.color!==void 0?new ye(t.color):new ye(8355711),d=t.textureWidth||512,A=t.textureHeight||512,P=t.clipBias||0,u=t.shader||J.ReflectorShader,I=t.multisample!==void 0?t.multisample:4,b=new Ae,p=new T,S=new T,H=new T,U=new Me,C=new T(0,0,-1),h=new Pe,y=new T,g=new T,_=new Pe,k=new Me,s=this.camera,i=new Ie(d,A,{samples:I,type:ke}),l=new re({name:u.name!==void 0?u.name:"unspecified",uniforms:Le.clone(u.uniforms),fragmentShader:u.fragmentShader,vertexShader:u.vertexShader});l.uniforms.tDiffuse.value=i.texture,l.uniforms.color.value=m,l.uniforms.textureMatrix.value=k,this.material=l,this.onBeforeRender=function(o,q,v){if(S.setFromMatrixPosition(r.matrixWorld),H.setFromMatrixPosition(v.matrixWorld),U.extractRotation(r.matrixWorld),p.set(0,0,1),p.applyMatrix4(U),y.subVectors(S,H),y.dot(p)>0===!0&&this.forceUpdate===!1)return;y.reflect(p).negate(),y.add(S),U.extractRotation(v.matrixWorld),C.set(0,0,-1),C.applyMatrix4(U),C.add(H),g.subVectors(S,C),g.reflect(p).negate(),g.add(S),s.position.copy(y),s.up.set(0,1,0),s.up.applyMatrix4(U),s.up.reflect(p),s.lookAt(g),s.far=v.far,s.updateMatrixWorld(),s.projectionMatrix.copy(v.projectionMatrix),k.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),k.multiply(s.projectionMatrix),k.multiply(s.matrixWorldInverse),k.multiply(r.matrixWorld),b.setFromNormalAndCoplanarPoint(p,S),b.applyMatrix4(s.matrixWorldInverse),h.set(b.normal.x,b.normal.y,b.normal.z,b.constant);const f=s.projectionMatrix;_.x=(Math.sign(h.x)+f.elements[8])/f.elements[0],_.y=(Math.sign(h.y)+f.elements[9])/f.elements[5],_.z=-1,_.w=(1+f.elements[10])/f.elements[14],h.multiplyScalar(2/h.dot(_)),f.elements[2]=h.x,f.elements[6]=h.y,f.elements[10]=h.z+1-P,f.elements[14]=h.w,r.visible=!1;const D=o.getRenderTarget(),x=o.xr.enabled,c=o.shadowMap.autoUpdate;o.xr.enabled=!1,o.shadowMap.autoUpdate=!1,o.setRenderTarget(i),o.state.buffers.depth.setMask(!0),o.autoClear===!1&&o.clear(),o.render(q,s),o.xr.enabled=x,o.shadowMap.autoUpdate=c,o.setRenderTarget(D);const L=v.viewport;L!==void 0&&o.state.viewport(L),r.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return i},this.dispose=function(){i.dispose(),r.material.dispose()}}}J.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,fragmentShader:`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};const R={orbit:{yaw:.9,height:1.82,radius:7.45,target:0},front:{yaw:.37,height:1.27,radius:4.9,target:.74},rear:{yaw:2.46,height:1.78,radius:7.15,target:-.22}},ne={yaw:-.19,height:.65,radius:4.35,target:.59},Re=2.8,N=a=>a*a*(3-2*a),W=ie.clamp,M=ie.lerp;function We(a,e,t){return{yaw:M(a.yaw,e.yaw,t),height:M(a.height,e.height,t),radius:M(a.radius,e.radius,t),target:M(a.target,e.target,t)}}function Ye(a){const e=new Q(new oe(38,38),new re({transparent:!0,depthWrite:!1,vertexShader:`varying vec2 floorPoint;
      void main() { floorPoint=position.xy; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }`,fragmentShader:`varying vec2 floorPoint;
      void main() {
        float d=length(floorPoint*vec2(.105,.074));
        float falloff=exp(-4.2*d*d);
        float rail=(1.0-smoothstep(.014,.045,abs(abs(floorPoint.x)-3.4)))*falloff;
        float grain=fract(sin(dot(floor(floorPoint*100.0),vec2(12.9898,78.233)))*43758.5453);
        vec3 base=mix(vec3(.016,.018,.023),vec3(.092,.100,.125),falloff);
        gl_FragColor=vec4(base+rail*.075+(grain-.5)*.018,falloff*.86);
      }`}));return e.rotation.x=-Math.PI/2,e.renderOrder=-5,a.add(e),e}function Ne(a){const e=new J(new oe(24,24),{clipBias:.002,textureWidth:640,textureHeight:360,multisample:0,shader:{uniforms:{tDiffuse:{value:null},color:{value:null},textureMatrix:{value:null}},vertexShader:`uniform mat4 textureMatrix; varying vec4 vUv;
        void main() { vUv=textureMatrix*vec4(position,1.0); gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }`,fragmentShader:`
      uniform sampler2D tDiffuse;
      varying vec4 vUv;
      void main() {
        vec2 uv=vUv.xy/vUv.w;
        vec3 reflected=texture2D(tDiffuse,uv).rgb*.4;
        reflected+=texture2D(tDiffuse,uv+vec2(-.003,-.010)).rgb*.15;
        reflected+=texture2D(tDiffuse,uv+vec2(.003,-.010)).rgb*.15;
        reflected+=texture2D(tDiffuse,uv+vec2(-.004,.014)).rgb*.15;
        reflected+=texture2D(tDiffuse,uv+vec2(.004,.014)).rgb*.15;
        float strength=smoothstep(.006,.14,max(reflected.r,max(reflected.g,reflected.b)));
        gl_FragColor=vec4(reflected*vec3(.75,.77,.84),strength*.33);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}});e.rotation.x=-Math.PI/2,e.position.y=.017;const t=e.material;return t.transparent=!0,t.depthWrite=!1,e.renderOrder=-3,a.add(e),e}function Qe(a){const e=new oe(4.8,2.55),t=new re({transparent:!0,depthWrite:!1,blending:qe,uniforms:{strength:{value:1}},vertexShader:`varying vec2 glowPoint;
      void main() { glowPoint=uv-.5; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }`,fragmentShader:`uniform float strength; varying vec2 glowPoint;
      void main() {
        vec2 point=glowPoint*vec2(5.1,6.5);
        float mask=exp(-dot(point,point));
        gl_FragColor=vec4(.82,.016,.05,mask*strength*.125);
      }`});for(const r of[-1,1]){const m=new Q(e,t);m.rotation.x=-Math.PI/2,m.position.set(0,.041,2.39*r),m.renderOrder=-2,a.add(m)}return t}function Je(){var t;const a=document.createElement("canvas"),e=a.getContext("webgl2",{alpha:!0,antialias:!0,failIfMajorPerformanceCaveat:!0,powerPreference:"high-performance"});if(!e)return null;try{return new Ge({canvas:a,context:e,alpha:!0,antialias:!0})}catch{return(t=e.getExtension("WEBGL_lose_context"))==null||t.loseContext(),null}}function $e(a,e){const t=Je();if(!t)return null;const r=t,m=r.domElement;r.toneMapping=Oe,r.toneMappingExposure=1.08,m.setAttribute("aria-hidden","true"),a.append(m);const d=new Ee,A=new Ue(34,1,.07,54);let P=null,u=null,I=!1,b=!1,p=0;const S=matchMedia("(max-width: 680px), (pointer: coarse)"),H=matchMedia("(max-width: 680px)"),U=new Te(15002367,2696234,1.05),C=new Se(13163007,2.6);C.position.set(-3,4,-2.6);const h=new Se(15922687,1.3);h.position.set(4,1.75,4.5);const y=new Ve(15922175,53,18,.44,.72,1.72);y.target.position.set(0,.55,0),d.add(U,C,h,y,y.target);const g=je({includeCabin:!1});g.apply({...Xe,options:2}),g.materials.paint.color.set("#626973"),g.materials.paint.roughness=.27;const _=new Be({color:"#ff2a44",toneMapped:!1});g.car.traverse(n=>{n instanceof Q&&n.material===g.materials.led&&(n.material=_)}),g.materials.led.dispose(),d.add(g.car),Ye(d);const k=Qe(d),s=He(d);s&&(s.position.y=.032,s.renderOrder=-1);let i=e.quiet,l=!1,o=!0,q=!1,v="orbit",F=0,f=0,D=0,x=e.reveal&&!i,c={...x?ne:R.orbit},L={...c},z=0,V=0,se=0,le=0,K=0,Z=0,O=0,E=0;const ce=new T;function w(){!I&&!b&&!p&&o&&!document.hidden&&(p=requestAnimationFrame(Ce))}function de(){O=Math.max(1,a.clientWidth),E=Math.max(1,a.clientHeight),r.setPixelRatio(Math.min(devicePixelRatio,S.matches?1.2:1.55)),r.setSize(O,E,!1),A.aspect=O/E,w()}function j(){x&&(x=!1,z=0,V=0,F=0,L={...R[v]},e.finish())}function ue(){b||I||(b=!0,cancelAnimationFrame(p),e.failed())}function Ce(n){if(p=0,I||b||!o||document.hidden)return;if(S.matches&&!i&&!l&&D&&n-D<29){w();return}const B=D?(n-D)/1e3:.016,$=W(B,.001,.065);if(D=n,!i&&!l&&(f+=$,F+=B),x){const ae=W(F/Re,0,1),Fe=N(W((ae-.14)/.86,0,1));c=We(ne,R.orbit,Fe),c.height+=.16*Math.sin(ae*Math.PI),ae===1&&j()}else L={...R[v],yaw:R[v].yaw+z,height:R[v].height+V},c=We(c,L,i||l?1:1-Math.exp(-$*4.7));const ve=i||l?1:1-Math.exp(-$*6);K=M(K,se,ve),Z=M(Z,le,ve);const _e=i||l||x?0:Math.sin(F*.55)*.15,ge=c.yaw+_e+K*.135,X=H.matches,ee=O/E,xe=X?Math.max(1,1.27/ee):Math.max(1,1.49/ee),we=c.radius*xe;A.position.set(Math.sin(ge)*we,c.height+Z*.25+(xe-1)*.64,Math.cos(ge)*we+c.target),ce.set(0,X?.58:.62,c.target),A.lookAt(ce),A.setViewOffset(O,E,-O*(X?0:ee<1.45?.155:.169),-E*(X?.181:.139),O,E);const te=x?W(F/Re,0,1):1,Y=N(W(te*6,0,1)),G=M(.22,1,N(W((te-.1)*2.1,0,1))),be=i||l?.68:x?M(-1.93,1.37,N(te)):.99+Math.sin(f*.43)*.93;y.position.set(Math.sin(be)*4.3,3.35,Math.cos(be)*4.4),y.intensity=G*(x?80:63),C.intensity=2.45*G,h.intensity=1.46*G,U.intensity=1.07*G,d.environmentIntensity=.81*G,d.environmentRotation.y=i||l?0:Math.sin(f*.47)*.26,_.color.setRGB(M(.028,1,Y),M(.001,.019,Y),M(.003,.049,Y)),k.uniforms.strength.value=Y;try{r.render(d,A)}catch{ue();return}q||(q=!0,e.ready(x)),(!i&&!l||Math.abs(c.yaw-L.yaw)>.003)&&w()}try{P=ze(r,!0),d.environment=P.texture,S.matches||(u=Ne(d))}catch{return P==null||P.dispose(),u==null||u.dispose(),De(d),r.dispose(),r.forceContextLoss(),m.remove(),null}const fe=new IntersectionObserver(([n])=>{o=n.isIntersecting,D=0,w()});fe.observe(a);const me=new ResizeObserver(de);me.observe(a);const pe=()=>{D=0,w()},he=n=>{n.preventDefault(),ue()};return document.addEventListener("visibilitychange",pe),m.addEventListener("webglcontextlost",he),de(),{setQuiet(n){i=n,i&&j(),w()},pause(n){l=n,l&&j(),w()},skip(){j(),c={...R[v]},w()},replay(){i||(x=!0,l=!1,v="orbit",c={...ne},F=0,z=0,V=0,D=0,w())},setShot(n){j(),v=n,F=0,z=0,V=0,c.yaw=R[n].yaw+ie.euclideanModulo(c.yaw-R[n].yaw+Math.PI,Math.PI*2)-Math.PI,w()},aim(n,B){i||l||(se=W(n,-1,1),le=W(B,-1,1),w())},rotate(n,B){j(),z-=n*.009,V=W(V+B*.008,-.61,1.45),w()},destroy(){I||(I=!0,cancelAnimationFrame(p),fe.disconnect(),me.disconnect(),m.removeEventListener("webglcontextlost",he),document.removeEventListener("visibilitychange",pe),u&&(d.remove(u),u.geometry.dispose(),u.dispose()),P==null||P.dispose(),De(d),r.dispose(),r.forceContextLoss(),m.remove())}}}export{$e as mountHeroScene};
