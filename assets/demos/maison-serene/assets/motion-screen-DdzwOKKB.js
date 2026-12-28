import{O as e,g as t,k as n}from"./index-D5PJt5sU.js";import{C as r,D as i,E as a,O as o,a as s,h as c,j as l,k as u,m as d,n as f,p,x as m}from"./three.module-CslsnVNv.js";var h=n(e(),1),g=t(),_=`
 varying vec2 screenUV;
 void main() {
  screenUV = uv;
  gl_Position = vec4(position.xy,0.,1.);
 }
`,v=`
 varying vec2 screenUV;
 uniform float time;
 uniform float progress;
 uniform vec2 cursor;
 uniform vec2 size;
 uniform sampler2D source;
 uniform float sourceRatio;

 float hash(vec2 p) {
  vec3 q = fract(vec3(p.xyx) * .1031);
  q += dot(q, q.yzx + 33.33);
  return fract((q.x + q.y) * q.z);
 }
 float grain(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);
 }
 vec2 cover(vec2 p,float ratio) {
  float aspect=size.x/size.y;
  return (p-.5)*min(vec2(aspect/ratio,ratio/aspect),vec2(1.))+.5;
 }
 vec3 sampleSource(vec2 p) {
  return texture2D(source,clamp(cover(p,sourceRatio),.002,.998)).rgb;
 }

 uniform float materialType;
 uniform vec3 paper;

 void main() {
  vec2 uv = screenUV;
  float p = smoothstep(.13,.89,progress);
  vec2 q = uv;
  float flip = mod(materialType,2.)<.5?1.:-1.;
  float x = flip > 0. ? uv.x : 1.-uv.x;
  float field=grain(vec2(x*5.7+materialType,uv.y*2.6)+time*.13);
  float ripple = sin(uv.y*12.+x*6.-time*1.7+field*2.);
  float lift=sin(p*3.14159);
  float edge=x*.69 + (1.-uv.y)*.31 + ripple*.066*lift + field*.067*lift;
  float frontier=p*1.29-.097;
  float revealed=1.-smoothstep(frontier-.032,frontier+.021,edge);
  float ridge=exp(-abs(edge-frontier)*27.)*lift;
  float folds=sin(uv.y*35.+x*12.+ripple*2.+time*.67);
  vec2 twist=vec2(flip*(ridge*.082+lift*folds*.014),-ridge*.067+lift*ripple*.034);
  q = .5 + (q-.5)*(1.07-.075*p) + twist + cursor*.027*lift;
  vec3 photo = sampleSource(q);
  float sheen = pow(max(0.,folds*.5+.5),4.);
  vec3 veil=mix(paper,paper*.44+.08, ridge*.58);
  veil+=vec3(.21,.13,.07)*sheen*(.31+ridge*.5)*lift;
  photo*=1.-ridge*.21;
  vec3 color=mix(veil,photo,revealed);
  color+=vec3(.24,.16,.085)*(ridge*.44+sheen*.03)*lift;
  gl_FragColor=vec4(color,smoothstep(.05,.16,progress)*(1.-smoothstep(.87,.995,progress)));
  #include <colorspace_fragment>
 }
`;function y({src:e,materialType:t}){let n=(0,h.useRef)(null);return(0,h.useEffect)(()=>{let h=n.current,g=h?.parentElement;if(!h||!g)return;let y=!1,b=!1,x=!1,S=0,C,w,T=new l;function E(e){let t=g.getBoundingClientRect();T.set((e.clientX-t.left)/t.width-.5,.5-(e.clientY-t.top)/t.height)}function D(){T.set(0,0)}function O(){cancelAnimationFrame(S),S=0,h.style.visibility=`hidden`}h.addEventListener(`webglcontextlost`,O),g.addEventListener(`pointermove`,E,{passive:!0}),g.addEventListener(`pointerleave`,D);let k=new IntersectionObserver(([e])=>{y=e.isIntersecting,y||cancelAnimationFrame(S),y&&!x&&(x=!0,j()),y&&A&&!S&&(S=requestAnimationFrame(A)),y||(S=0)},{rootMargin:`12% 0px`});k.observe(g);let A;async function j(){try{C=new f({canvas:h,alpha:!0,antialias:!1,powerPreference:`low-power`,premultipliedAlpha:!1})}catch{return}let n=C,x;try{x=await new u().loadAsync(e)}catch{O();return}if(b){x.dispose();return}x.colorSpace=a,x.minFilter=p,x.generateMipmaps=!1;let E=matchMedia(`(max-width: 660px)`).matches,D=x.image,k={time:{value:0},progress:{value:0},cursor:{value:new l},size:{value:new l(1,1)},source:{value:x},sourceRatio:{value:D.naturalWidth/D.naturalHeight},paper:{value:new s(`#f5f1e9`)},materialType:{value:t}},j=new o({uniforms:k,vertexShader:_,fragmentShader:v,transparent:!0,depthTest:!1,depthWrite:!1}),M=new r(2,2),N=new i;N.add(new c(M,j));let P=new m(-1,1,1,-1,0,1),F=new ResizeObserver(()=>{let e=g.clientWidth,t=g.clientHeight;e&&t&&(n.setPixelRatio(Math.min(devicePixelRatio,E?1:1.25,1450/e)),n.setSize(e,t,!1),k.size.value.set(e,t))});F.observe(g),w=()=>{F.disconnect(),j.dispose(),M.dispose(),x.dispose()};let I=0,L=0,R=0;A=e=>{if(S=0,!y||b||n.getContext().isContextLost())return;S=requestAnimationFrame(A);let t=Math.min(40,e-(L||e));if(L=e,document.hidden)return;let r=g.getBoundingClientRect(),i=d.clamp((innerHeight*.94-r.top)/(innerHeight*.52+r.height*.37),0,1);i>.07&&(R=Math.min(1,R+t/1550));let a=Math.min(i,.09+.91*R),o=a>.065&&a<.994;h.style.opacity=o?`1`:`0`,o&&(I+=t/1e3,k.time.value=I,k.progress.value=a,k.cursor.value.lerp(T,Math.min(1,t*.008)),n.render(N,P))},y&&(S=requestAnimationFrame(A))}return()=>{b=!0,cancelAnimationFrame(S),k.disconnect(),g.removeEventListener(`pointermove`,E),g.removeEventListener(`pointerleave`,D),h.removeEventListener(`webglcontextlost`,O),w?.(),C?.dispose(),C?.forceContextLoss()}},[e,t]),(0,g.jsx)(`canvas`,{ref:n,className:`motion-screen motion-fold`,"aria-hidden":`true`})}export{y as default};