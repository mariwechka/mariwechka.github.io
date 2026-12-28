import {geometry} from './geometry.js';
import {vertex,fragment,screenVertex,atmosphere} from './shaders.js';
export function mount(el, config){
 const canvas=el.querySelector('canvas');
 let gl;
 try{gl=canvas.getContext('webgl',{alpha:true,antialias:false});}catch{}
 if(!gl){canvas.hidden=true;return ()=>{};}
 gl.getExtension('OES_standard_derivatives');
 const shaders=[],programs=[],buffers=[];
 function program(v,f){
  const p=gl.createProgram();programs.push(p);
  for(const [kind,src] of [[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]]){
   const sh=gl.createShader(kind);shaders.push(sh);gl.shaderSource(sh,src);gl.compileShader(sh);
   if(!gl.getShaderParameter(sh,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(sh));
   gl.attachShader(p,sh);
  }
  gl.linkProgram(p);
  if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(p));
  return p;
 }
 const clear=()=>{buffers.forEach(b=>gl.deleteBuffer(b));programs.forEach(p=>gl.deleteProgram(p));shaders.forEach(s=>gl.deleteShader(s));};
 let mesh,screen;
 try{mesh=program(vertex,fragment);screen=program(screenVertex,atmosphere);}catch(e){console.warn(e);clear();canvas.hidden=true;return ()=>{};}
 function buffer(data){const b=gl.createBuffer();buffers.push(b);gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(data),gl.STATIC_DRAW);return b;}
 const kind=el.dataset.scene,isTerrain=kind==='terrain',isFabric=kind==='fabric';
 const data=geometry(kind,innerWidth<750?.64:1),world=buffer(data),quad=buffer([-1,-1,1,-1,-1,1,1,1]);
 let angle=isTerrain?-.51:.13, tilt=isTerrain?.72:.04, zoom=isTerrain?1.14:isFabric?2.7:2.8, offset=0;
 const pointers=new Map();
 let frame=0,visible=false,lost=false,morph=config.intro?0:1,explode=0,zone=3;
 const locations=new Map(),start=performance.now();
 let lastVisual="";
 const stop=new AbortController(),signal=stop.signal;
 function distance(){
  const [a,b]=pointers.values();return Math.hypot(a[0]-b[0],a[1]-b[1]);
 }
 const down=e=>{pointers.set(e.pointerId,[e.clientX,e.clientY]);canvas.setPointerCapture(e.pointerId);};
 const move=e=>{
  const before=pointers.get(e.pointerId);
  if(!before)return;
  const oldDistance=pointers.size===2?distance():0;
  pointers.set(e.pointerId,[e.clientX,e.clientY]);
  if(oldDistance>0){zoom=Math.max(.65,Math.min(9,zoom*distance()/oldDistance));return;}
  angle+=(e.clientX-before[0])*.012;
  tilt=Math.min(1.43,Math.max(-1.4,tilt+(e.clientY-before[1])*.008));
 };
 canvas.addEventListener('pointerdown',down,{signal});canvas.addEventListener('pointermove',move,{signal});
 for(const key of ['pointerup','pointercancel','lostpointercapture'])canvas.addEventListener(key,e=>pointers.delete(e.pointerId),{signal});
 canvas.addEventListener('wheel',e=>{if(e.shiftKey){e.preventDefault();zoom=Math.min(9,Math.max(.65,zoom*Math.exp(-e.deltaY*.002)));}},{passive:false,signal});
 canvas.addEventListener('keydown',e=>{
  const delta={ArrowLeft:-.12,ArrowRight:.12,ArrowUp:-.1,ArrowDown:.1,'+':.25,'=':.25,'-':-.25};
  if(!(e.key in delta))return;
  e.preventDefault();
  if(['ArrowLeft','ArrowRight'].includes(e.key))angle+=delta[e.key];
  else if(['ArrowUp','ArrowDown'].includes(e.key))tilt+=delta[e.key];
  else zoom=Math.max(.65,Math.min(9,zoom+delta[e.key]));
 },{signal});
 function attrs(p,names,stride){
  for(const [name,count,offset] of names){
   const i=gl.getAttribLocation(p,name);
   if(i<0)continue;
   gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,count,gl.FLOAT,false,stride*4,offset*4);
  }
 }
 function uniforms(p,values){
  if(!locations.has(p))locations.set(p,new Map());
  const cache=locations.get(p);
  for(const [key,value] of Object.entries(values)){
   if(!cache.has(key))cache.set(key,gl.getUniformLocation(p,key));
   const loc=cache.get(key);
   if(loc)Array.isArray(value)?gl.uniform3fv(loc,value):gl.uniform1f(loc,value);
  }
 }
 function draw(now){
  frame=0;
  if(lost||!visible||document.hidden)return;
  const dpr=Math.min(devicePixelRatio,1.35), w=Math.round(canvas.clientWidth*dpr),h=Math.round(canvas.clientHeight*dpr);
  if(!w||!h){frame=requestAnimationFrame(draw);return;}
  if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h;}
  const t=config.reduced?0:(now-start)/1000;
  morph=config.intro?Math.min(1,t*.7):config.progress==null?1:Math.max(.1,(1-config.progress)*1.34);
  explode+=(config.explode-explode)*.095||0; zone+=(config.zone-zone)*.07||0;offset+=((config.pan||0)-offset)*.12;
  const c=config.color||'#ff591f';
  const tint=[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)/255);
  const values={time:t,mode:(config.intro&&t<.8)||config.progress>.62?1:config.mode??3,zone,morph,angle:angle+(config.autoplay?t*.125:0),tilt,zoom:config.progress?zoom+config.progress*.9:isFabric?zoom+(config.scale||0)/38:zoom,aspect:w/h,terrain:+isTerrain,isFabric:+isFabric,pan:offset,explode,light:(config.light??72)/100,fog:(config.fog??25)/100,rain:(config.rain||0)/100,snow:(config.snow||0)/100,sand:(config.sand||0)/100,wind:(config.wind||0)/100,direction:(config.direction||0)*Math.PI/180,temperature:(config.temperature||0)/40,finish:config.finish||0,tint,hotspot:config.hotspot||0};
  if(config.reduced){
   const snapshot=JSON.stringify([w,h,values]);
   if(snapshot===lastVisual){frame=requestAnimationFrame(draw);return;}
   lastVisual=snapshot;
  }
  gl.viewport(0,0,w,h);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
  gl.disable(gl.DEPTH_TEST);gl.disable(gl.BLEND);gl.useProgram(screen);gl.bindBuffer(gl.ARRAY_BUFFER,quad);attrs(screen,[['xy',2,0]],2);uniforms(screen,{...values,layer:0});gl.drawArrays(gl.TRIANGLE_STRIP,0,4);
  gl.enable(gl.DEPTH_TEST);gl.useProgram(mesh);gl.bindBuffer(gl.ARRAY_BUFFER,world);attrs(mesh,[['position',3,0],['normal',3,3],['component',1,6]],7);uniforms(mesh,values);gl.drawArrays(gl.TRIANGLES,0,data.length/7);
  gl.disable(gl.DEPTH_TEST);gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);gl.useProgram(screen);gl.bindBuffer(gl.ARRAY_BUFFER,quad);attrs(screen,[['xy',2,0]],2);uniforms(screen,{...values,layer:1});gl.drawArrays(gl.TRIANGLE_STRIP,0,4);
  frame=requestAnimationFrame(draw);
 }
 function wake(){if(visible&&!frame&&!lost&&!document.hidden)frame=requestAnimationFrame(draw);}
 const observer=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;wake();});
 observer.observe(el);document.addEventListener('visibilitychange',wake,{signal});
 canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();lost=true;canvas.style.visibility='hidden';},{signal});
 let restore=()=>{};
 canvas.addEventListener('webglcontextrestored',()=>{cleanup();canvas.style.visibility='';restore=mount(el,config);});
 function cleanup(){cancelAnimationFrame(frame);observer.disconnect();stop.abort();clear();}
 return ()=>{cleanup();restore();};
}
