import{O as e,g as t,k as n}from"./index-D5PJt5sU.js";import{A as r,C as i,D as a,E as o,M as s,N as c,O as l,S as u,T as d,_ as f,a as p,b as m,c as h,d as g,f as _,g as v,h as y,i as b,j as x,l as S,m as C,n as ee,o as w,p as T,r as E,s as te,t as ne,u as re,v as ie,w as ae,x as D,y as O}from"./three.module-CslsnVNv.js";var k=n(e(),1),A=new s;function j(e,t,n,r,i,a){let o=2*Math.PI*i/4,s=Math.max(a-2*i,0),c=Math.PI/4;A.copy(t),A[r]=0,A.normalize();let l=.5*o/(o+s),u=1-A.angleTo(e)/c;return Math.sign(A[n])===1?u*l:s/(o+s)+l+l*(1-u)}var oe=class e extends E{constructor(e=1,t=1,n=1,r=2,i=.1){let a=r*2+1;if(i=Math.min(e/2,t/2,n/2,i),super(1,1,1,a,a,a),this.type=`RoundedBoxGeometry`,this.parameters={width:e,height:t,depth:n,segments:r,radius:i},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let c=new s,l=new s,u=new s(e,t,n).divideScalar(2).subScalar(i),d=this.attributes.position.array,f=this.attributes.normal.array,p=this.attributes.uv.array,m=d.length/6,h=new s,g=.5/a;for(let r=0,a=0;r<d.length;r+=3,a+=2)switch(c.fromArray(d,r),l.copy(c),l.x-=Math.sign(l.x)*g,l.y-=Math.sign(l.y)*g,l.z-=Math.sign(l.z)*g,l.normalize(),d[r+0]=u.x*Math.sign(c.x)+l.x*i,d[r+1]=u.y*Math.sign(c.y)+l.y*i,d[r+2]=u.z*Math.sign(c.z)+l.z*i,f[r+0]=l.x,f[r+1]=l.y,f[r+2]=l.z,Math.floor(r/m)){case 0:h.set(1,0,0),p[a+0]=j(h,l,`z`,`y`,i,n),p[a+1]=1-j(h,l,`y`,`z`,i,t);break;case 1:h.set(-1,0,0),p[a+0]=1-j(h,l,`z`,`y`,i,n),p[a+1]=1-j(h,l,`y`,`z`,i,t);break;case 2:h.set(0,1,0),p[a+0]=1-j(h,l,`x`,`z`,i,e),p[a+1]=j(h,l,`z`,`x`,i,n);break;case 3:h.set(0,-1,0),p[a+0]=1-j(h,l,`x`,`z`,i,e),p[a+1]=1-j(h,l,`z`,`x`,i,n);break;case 4:h.set(0,0,1),p[a+0]=1-j(h,l,`x`,`y`,i,e),p[a+1]=1-j(h,l,`y`,`x`,i,t);break;case 5:h.set(0,0,-1),p[a+0]=j(h,l,`x`,`y`,i,e),p[a+1]=1-j(h,l,`y`,`x`,i,t)}}static fromJSON(t){return new e(t.width,t.height,t.depth,t.segments,t.radius)}},se=class extends a{constructor(){super(),this.name=`RoomEnvironment`,this.position.y=-3.5;let e=new E;e.deleteAttribute(`uv`);let t=new O({side:1}),n=new O,r=new ae(0xffffff,900,28,2);r.position.set(.418,16.199,.3),this.add(r);let i=new y(e,t);i.position.set(-.757,13.219,.717),i.scale.set(31.713,28.305,28.591),this.add(i);let a=new _(e,n,6),o=new m;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let s=new y(e,M(50));s.position.set(-16.116,14.37,8.208),s.scale.set(.1,2.428,2.739),this.add(s);let c=new y(e,M(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let l=new y(e,M(17));l.position.set(14.904,12.198,-1.832),l.scale.set(.15,4.265,6.331),this.add(l);let u=new y(e,M(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let d=new y(e,M(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let f=new y(e,M(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function M(e){return new f({color:0,emissive:0xffffff,emissiveIntensity:e})}var N=41,P=27,F=6.4,I=4.15,L=1/120;function ce(){let e=new i(F,I,40,26),t=e.attributes.position;t.setUsage(S);let n=t.array,r=new Float32Array(n.length),a=[],o=new Float32Array(n.length);for(let e=0;e<P;e++)for(let t=0;t<N;t++){let r=(e*N+t)*3;n[r]-=.42,n[r+1]+=.66,n[r+2]=.72+.2*Math.cos(t/40*Math.PI*8)+.13*Math.sin(e*.44+t*.27)}o.set(n),r.set(n);function s(e,t,n){let r=Math.hypot(o[e]-o[t],o[e+1]-o[t+1],o[e+2]-o[t+2]);a.push({a:e,b:t,length:r,stiffness:n})}for(let e=0;e<P;e++)for(let t=0;t<N;t++){let n=(e*N+t)*3;t+1<N&&s(n,n+3,.88),e+1<P&&s(n,n+123,.88),t+1<N&&e+1<P&&(s(n,n+126,.4),s(n+3,n+123,.4)),t+2<N&&s(n,n+6,.19),e+2<P&&s(n,n+246,.19)}let c=0,l=0,u=e=>e<123;function d(e,t){let i=l,s=C.smootherstep(i,.5,2.34),c=Math.sin(Math.PI*s)*26,d=L*L;for(let a=0;a<n.length;a+=3){let l=n[a],f=n[a+1],p=n[a+2];if(u(a)){let e=a/120;n[a]=o[a]+s*(6.25-.88*e),n[a+1]=o[a+1]+s*(1.05*e+.84),n[a+2]=o[a+2]-s*.57+Math.sin(i*3.7+e*12)*.09}else{let o=(l-e*4.8)**2+(f+t*3.4)**2,s=Math.exp(-o*.7),u=Math.sin(l*2.8+i*7.2+f*1.9)+.46*Math.cos(f*5.1-i*9.1);n[a]+=(l-r[a])*.981+(c+s*e*19)*d,n[a+1]+=(f-r[a+1])*.981+(-8.5+u*2+s*t*-12)*d,n[a+2]+=(p-r[a+2])*.981+(u*20+s*15-c*.39)*d}r[a]=l,r[a+1]=f,r[a+2]=p}for(let e=0;e<4;e++){for(let{a:e,b:t,length:r,stiffness:i}of a){let a=+!u(e),o=+!u(t);if(!a&&!o)continue;let s=n[t]-n[e],c=n[t+1]-n[e+1],l=n[t+2]-n[e+2],d=i*(1-r/Math.max(1e-4,Math.sqrt(s*s+c*c+l*l)))/(a+o);n[e]+=s*d*a,n[e+1]+=c*d*a,n[e+2]+=l*d*a,n[t]-=s*d*o,n[t+1]-=c*d*o,n[t+2]-=l*d*o}for(let e=123;e<n.length;e+=3){let t=Math.abs(n[e]),r=n[e+1],i=t<.91&&r>-.98&&r<.57,a=t<.43&&r>=.57&&r<1.16;i&&(n[e+2]=Math.max(n[e+2],.43-.12*(t/.91)**6)),a&&(n[e+2]=Math.max(n[e+2],Math.sqrt(Math.max(0,.43**2-t**2)))),t<1.48&&n[e+2]>-.9&&n[e+2]<1.15&&r<-.91&&(n[e+1]=Math.max(r,-.91))}}}return{geometry:e,update(n,r,i){for(c=Math.min(c+n,L*5);c>=L;)d(r,i),c-=L,l+=L;t.needsUpdate=!0,e.computeVertexNormals()}}}var le=`
uniform sampler2D previousField;
uniform vec2 cursor;
uniform vec2 impulse;
uniform vec2 inlet;
uniform vec2 secondInlet;
uniform vec3 pigment;
uniform vec3 secondPigment;
uniform float dose;
uniform float secondDose;
uniform float delta;
uniform float clock;
varying vec2 fieldUV;

vec2 perpendicular(vec2 v) { return vec2(-v.y, v.x); }
vec2 vortex(vec2 offset, float width) {
 return perpendicular(offset) * exp(-dot(offset,offset)/width);
}
float jet(vec2 d) {
 d *= vec2(1.32,.85);
 return exp(-dot(d,d)*85.);
}

void main() {
 vec2 p = fieldUV;
 vec2 local = p - cursor;
 vec2 velocity = vec2(
  .035 * sin(p.y * 11. - clock * .8),
  .042 + .022 * cos(p.x * 9. + clock * .7)
 );
 velocity += 2.8 * vortex(p - vec2(.37, .52 + .11 * sin(clock * .51)), .083);
 velocity -= 2.2 * vortex(p - vec2(.68, .31 + .1 * cos(clock * .37)), .075);
 velocity += 3. * vortex(local, .044) * min(length(impulse) * 2.4, 1.);
 velocity += impulse * exp(-dot(local,local) * 19.);
 // Slow the flow near the walls to retain the pigment in the vessel.
 velocity *= smoothstep(0., .12, min(min(p.x, 1.-p.x), min(p.y, 1.-p.y)));
 vec2 origin = clamp(p - velocity * delta, vec2(.006), vec2(.994));
 vec4 field = texture2D(previousField, origin) * exp(-vec4(.38,.38,.38,.43)*delta);
 float stream = jet(p - inlet) * dose;
 float secondStream = jet(p - secondInlet) * secondDose;
 float trace = min(length(impulse),.8) * exp(-dot(local,local) * 120.);
 float load = stream + secondStream + trace*.4;
 vec3 colors = (pigment*(stream+trace*.4) + secondPigment*secondStream) / max(load,.001);
 float opacity = min(load * 3.6 * delta, .3);
 field.rgb = mix(field.rgb, colors, opacity);
 field.a = min(1.,field.a + opacity * .92);
 gl_FragColor = field;
}
`;function ue(e,t){let n=()=>new c(t,t,{type:r,format:d,minFilter:T,magFilter:T,depthBuffer:!1,stencilBuffer:!1,generateMipmaps:!1}),o=[n(),n()],s=new te(new Uint8Array(4),1,1);s.needsUpdate=!0;let u={previousField:{value:s},clock:{value:0},delta:{value:0},dose:{value:1},secondDose:{value:0},pigment:{value:new p(`#ce974c`)},secondPigment:{value:new p(`#d5a856`)},cursor:{value:new x(.5,.5)},impulse:{value:new x},inlet:{value:new x(.52,.31)},secondInlet:{value:new x(.68,.46)}},f=new l({uniforms:u,depthTest:!1,depthWrite:!1,vertexShader:`
   varying vec2 fieldUV;
   void main(){fieldUV=uv;gl_Position=vec4(position.xy,0.,1.);}
  `,fragmentShader:le}),m=new i(2,2),h=new a;h.add(new y(m,f));let g=new D(-1,1,1,-1,0,1),_=0,v=1,b=0,S=0,C=0;function ee(e){S++,S%2?(b=1.4,u.secondPigment.value.set(e),u.secondInlet.value.set(.66,.32+S%3*.07)):(v=1.4,u.pigment.value.set(e),u.inlet.value.set(.33,.32+S%3*.07))}return{inject:ee,step(t,n,r,i,a){C+=t;let s=Math.exp(-t*1.14);v*=s,b*=s,u.dose.value=.09+v,u.secondDose.value=b,u.clock.value=C,u.delta.value=t,u.cursor.value.set(n,r),u.impulse.value.set(i,a);let c=o[_],l=e.getRenderTarget();return e.setRenderTarget(c),e.render(h,g),e.setRenderTarget(l),u.previousField.value=c.texture,_=1-_,c.texture},dispose(){m.dispose(),f.dispose(),s.dispose();for(let e of o)e.dispose()}}}var R=t(),de=`
uniform float clock;
uniform vec2 cursor;
varying vec2 tex;
varying vec3 pos;
void main(){
 tex=uv;pos=position;
 vec3 p=position;
 p.y+=smoothstep(.25,.84,uv.y)*(.022*sin(p.x*8.-clock*1.8)+.029*cos(p.z*12.+clock)+.043*cursor.x*sin(p.x*6.))*smoothstep(.1,.8,p.y+.4);
 gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
}`,fe=`
uniform vec3 dye;
uniform vec3 accent;
uniform float clock;
uniform vec2 cursor;
uniform sampler2D flowMap;
varying vec3 pos;
varying vec2 tex;
void main(){
 vec2 p=pos.xy+vec2(pos.z*.39,0.);
 p+=cursor*.13;
 float wave=sin(p.x*10.+sin(p.y*15.+clock)*1.7-clock*1.3);
 float ribbon=sin(p.y*8.+wave+sin(p.x*5.+clock*.6)*2.2);
 float spin=sin(atan(p.y,p.x)*4.-length(p)*13.+clock);
 float stripe=smoothstep(.36,.99,ribbon*.65+spin*.35);
 vec3 col=mix(dye*.65,dye*1.3,smoothstep(-.5,.6,p.y));
 vec2 fieldUV=clamp(vec2(.5)+p*vec2(.61,.83),vec2(.005),vec2(.995));
 vec4 flow=texture2D(flowMap,fieldUV);
 float slope=texture2D(flowMap,fieldUV+vec2(.014,.008)).a-flow.a;
 vec3 plume=flow.rgb/max(.08,flow.a);
 col=mix(col,accent,stripe*.23);
 col=mix(col,plume,smoothstep(.005,.37,flow.a)*.86);
 float light=pow(.5+.5*sin(p.x*46.+ribbon*2.+flow.a*13.),15.)*.12;
 gl_FragColor=vec4(col+light+max(0.,slope)*1.45,.81);
 #include <colorspace_fragment>
}`;function pe(e,t){let n=e.image.getContext(`2d`);n.fillStyle=t.label||`#eee2cd`,n.fillRect(0,0,640,416),n.strokeStyle=`#795742`,n.lineWidth=2,n.strokeRect(13,13,614,390),n.fillStyle=`#372b23`,n.textAlign=`center`,n.font=`32px Georgia`,n.fillText(`M A I S O N   S É R È N E`,320,110),n.font=`62px Georgia`,n.fillText(t.name.trim()||`ATELIER`,320,222,555),n.font=`28px Georgia`,n.fillText(t.inscription||`E A U   D E   P A R F U M`,320,329,550),e.needsUpdate=!0}function z(e){let t=(0,k.useRef)(null),n=(0,k.useRef)(e);return n.current=e,(0,k.useEffect)(()=>{let e=t.current;if(!e)return;let r;try{r=new ee({antialias:!0,powerPreference:`low-power`,alpha:!1})}catch{n.current.onUnavailable?.();return}let s=new a;s.background=new p(`#dcceb5`);let c=new u(31,1,.1,50);c.position.set(.25,.52,6.75);let d=new se,f=new ne(r),S=f.fromScene(d,.07);s.environment=S.texture,d.dispose(),f.dispose(),r.setPixelRatio(Math.min(devicePixelRatio,innerWidth<700?1.25:1.65)),r.toneMapping=4,r.toneMappingExposure=1.1,e.appendChild(r.domElement);let T=new h(`#ffe5bb`,2.9);T.position.set(-3,5,4),s.add(T,new g(`#fff7e6`,`#917354`,1.65));let E=new ae(`#ffffff`,15);E.position.set(3,1.5,-1.7),s.add(E);let D=new re;s.add(D);function k(e,t,n,r,i){let a=new y(e,t);return a.position.set(n,r,i),D.add(a),a}let A=new re;D.add(A);let j=new ie({color:`#fbf2df`,roughness:.11,transmission:1,thickness:.2,ior:1.49,metalness:0,envMapIntensity:1.35,clearcoat:1,clearcoatRoughness:.08}),M=k(new oe(1.69,1.45,.67,5,.12),j,0,-.17,0);A.add(M);let N=new p(n.current.color),P=new p(n.current.mix?.[0]||`#e8ba76`),F=new te(new Uint8Array(4),1,1);F.needsUpdate=!0;let I={clock:{value:0},cursor:{value:new x},dye:{value:N},accent:{value:P},flowMap:{value:F}},L=new l({uniforms:I,vertexShader:de,fragmentShader:fe,side:0}),le=k(new oe(1.45,1.12,.48,10,.075),L,0,-.245,0);A.add(le);let R=document.createElement(`canvas`);R.width=640,R.height=416;let z=new b(R);z.colorSpace=o,z.anisotropy=4,pe(z,n.current);let me=k(new i(.9,.6),new v({map:z,transparent:!0,toneMapped:!1}),0,-.205,.347);A.add(me);let he=new O({color:`#302722`,metalness:.34,roughness:.38});k(new w(.36,.36,.53,64),he,0,.845,0);let ge=new w(.012,.012,.48,7),_e=new _(ge,he,64),ve=new m;for(let e=0;e<64;e++){let t=2*Math.PI*e/64;ve.position.set(Math.sin(t)*.361,.845,Math.cos(t)*.361),ve.updateMatrix(),_e.setMatrixAt(e,ve.matrix)}D.add(_e),k(new w(.28,.28,.115,48),new O({color:`#b18b57`,roughness:.25,metalness:.77}),0,.545,0);let B=document.createElement(`canvas`);B.width=256,B.height=256;let V=B.getContext(`2d`);V.fillStyle=`#c9b79b`,V.fillRect(0,0,256,256);for(let e=0;e<4e3;e++){let t=Math.sin(e*17.72)*46273.79%1;V.fillStyle=e%4==0?`#66513945`:`#efd9b778`,V.beginPath(),V.ellipse(e*43.71%256,e*79.19%256,.3+Math.abs(t)*2.4,.42+Math.abs(t)*.9,t*3,0,Math.PI*2),V.fill()}let H=new b(B);H.colorSpace=o;let ye=new y(new w(1.34,1.51,.23,72),new O({map:H,bumpMap:H,bumpScale:.025,roughness:.95,color:`#b3a58a`}));ye.position.y=-1.03,s.add(ye);let U=document.createElement(`canvas`);U.width=128,U.height=128;let be=U.getContext(`2d`),W=be.createRadialGradient(64,64,5,64,64,64);W.addColorStop(0,`#2e1c128a`),W.addColorStop(.48,`#45312362`),W.addColorStop(1,`#45312300`),be.fillStyle=W,be.fillRect(0,0,128,128);let xe=new b(U),Se=new y(new i(2.14,1.25),new v({map:xe,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1}));Se.rotation.x=-Math.PI/2,Se.position.set(.08,-.91,-.09),s.add(Se);let G=n.current.silk?ce():void 0;if(G){let e=new y(G.geometry,new ie({color:`#ead2a9`,transparent:!0,opacity:.72,transmission:.28,roughness:.44,sheen:1,sheenColor:new p(`#fff0d2`),side:2,depthWrite:!1}));e.frustumCulled=!1,s.add(e)}let K,Ce=!1,we=!0,Te=0,q=0,J=0,Ee=0,De=!1,Oe=0,Y=0,ke=0,Ae=``,X=``,Z=0,je=[],Q=new x,Me=new p,Ne=new p,Pe=()=>{let t=e.clientWidth,n=e.clientHeight;t&&n&&(r.setSize(t,n,!1),c.aspect=t/n,c.updateProjectionMatrix())},Fe=new ResizeObserver(Pe);Fe.observe(e),Pe();let Ie=new IntersectionObserver(([e])=>{we=e.isIntersecting},{rootMargin:`35px`});Ie.observe(e);function Le(t){let n=e.getBoundingClientRect(),r=(t.clientX-n.left)/n.width-.5,i=(t.clientY-n.top)/n.height-.5;Q.set((r-q)*13,(J-i)*13).clampScalar(-1.2,1.2),q=r,J=i,De&&(Ee+=(t.clientX-Oe)*.012,Oe=t.clientX)}function Re(e){Oe=e.clientX,De=!0}function $(){De=!1}let ze=n.current.silk?window:e;ze.addEventListener(`pointermove`,Le),e.addEventListener(`pointerdown`,Re),window.addEventListener(`pointerup`,$),window.addEventListener(`pointercancel`,$);function Be(e){Te=requestAnimationFrame(Be);let t=Math.min(42,e-(ke||e));if(ke=e,!we||document.hidden)return;let i=n.current,a=i.effects,o=a?Math.min(.26,t/170):1;a&&(Y+=t/1e3);let l=(i.angle||0)*Math.PI/180+Ee+(a?q*.45:0);D.rotation.y+=(l-D.rotation.y)*o,D.rotation.x+=((a?-J*.13:0)-D.rotation.x)*o;let u=[1,.89,1.08][i.shape]||1,d=[1,1.06,.94][i.shape]||1;A.scale.set(u,d,[1,.94,1.05][i.shape]||1),D.scale.setScalar(i.size||1),c.position.z+=(6.75-(i.zoom||0)-c.position.z)*o,c.lookAt(0,.08,0),T.position.x=-2.7+(a?q*3.5:0),T.position.y=4-(a?J*2:0),T.intensity=(i.lighting||1)*3.3,I.clock.value=Y,I.cursor.value.set(a?q:0,a?J:0),Me.set(i.color),N.lerp(Me,o*.42);let f=i.mix||[],p=f.join(`,`);a&&!G?(K??=ue(r,innerWidth<700?96:160),p!==X&&(K.inject(f.find(e=>!je.includes(e))||f[0]||i.color),je=f.slice()),Q.multiplyScalar(Math.exp(-t*.0035)),I.flowMap.value=K.step(t/1e3,.5+q,.5-J,Q.x,Q.y)):I.flowMap.value=F,p!==X&&(X=p,Z=0),f.length&&Math.floor(Y*.52)!==Z&&(Z=Math.floor(Y*.52)),Ne.set(f.length?f[Z%f.length]:`#e8ba76`),P.lerp(Ne,o*.2),he.color.set(i.cap||`#302722`);let m=[i.name,i.label,i.inscription].join(`|`);if(m!==Ae&&(Ae=m,pe(z,i)),G){G.update(t/1e3,q,J);let e=C.smootherstep(Y,.7,2.65);c.position.set(.48*(1-e),.53-e*.27,6.9-e*1.12),c.lookAt(0,.13,0)}r.render(s,c),Ce||(Ce=!0,n.current.onReady?.())}return Te=requestAnimationFrame(Be),()=>{cancelAnimationFrame(Te),Fe.disconnect(),Ie.disconnect(),ze.removeEventListener(`pointermove`,Le),e.removeEventListener(`pointerdown`,Re),window.removeEventListener(`pointerup`,$),window.removeEventListener(`pointercancel`,$),s.traverse(e=>{e instanceof y&&(e.geometry.dispose(),e.material.dispose())}),K?.dispose(),F.dispose(),z.dispose(),H.dispose(),xe.dispose(),S.dispose(),r.dispose(),r.domElement.remove()}},[]),(0,R.jsx)(`div`,{className:`film-stage`,ref:t,"aria-hidden":`true`})}export{z as default};