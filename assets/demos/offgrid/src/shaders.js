export const vertex=`
precision mediump float;
attribute vec3 position, normal;
attribute float component;
uniform float time, mode, zone, morph, angle, tilt, zoom, aspect, terrain, wind, direction, explode, isFabric, pan, moving;
varying vec3 n,p;
varying float part,depth;
float height(vec2 q){
 float ridges=sin(q.x*.98+cos(q.y*.67))*cos(q.y*.86);
 float mountains=max(0.,1.-length((q-vec2(-1.,-.7))*vec2(.24,.19)))*3.2;
 float noise=sin(q.x*3.5+q.y*1.37)*sin(q.y*3.75)*.2+sin(q.x*8.+q.y*5.)*.07;
 float h=mountains+ridges*.9+noise;
 float dunes=.7*cos(q.x*1.6+q.y*.35+sin(q.y*.65))+.15*sin(q.y*2.)+.2;
 return mix(h,dunes,1.-step(.4,abs(zone-1.)));
}
void main(){
 vec3 q=position, N=normal;
 if(terrain>.5){
  float h=height(q.xz), epsilon=.04;
  N=normalize(vec3((h-height(q.xz+vec2(epsilon,0.)))*morph,epsilon,(h-height(q.xz+vec2(0.,epsilon)))*morph));
  q.y=h*morph-.9;
 }else{
  q.x+=sin(time*2.8+q.y*4.+q.z*6.)*wind*.095*cos(direction)*(1.-smoothstep(-1.,.95,q.y));
  q.z+=cos(time*2.8+q.y*4.)*wind*.08*sin(direction);
  q+=vec3(mod(component,2.)-.5,component*.44-.2,component*.32)*explode;
 }
 p=q; part=component;
 mat3 turn=mat3(cos(angle),0.,sin(angle),0.,1.,0.,-sin(angle),0.,cos(angle));
 mat3 lift=mat3(1.,0.,0.,0.,cos(tilt),sin(tilt),0.,-sin(tilt),cos(tilt));
 n=lift*turn*N; q=lift*turn*q; q.x+=pan;
 float d=5.1-q.z*(terrain>.5?.34:.45); depth=d;
 gl_Position=vec4(q.x*zoom/aspect,q.y*zoom,(d-4.)*.38,d);
}`;
export const fragment=`
precision mediump float;
uniform float terrain,zone,mode,light,temperature,fog,rain,snow,finish,isFabric,hotspot;
uniform vec3 tint;
varying vec3 n,p;
varying float part,depth;
void main(){
 vec3 bg=mix(vec3(.14,.19,.23),vec3(.27,.20,.15),clamp(temperature,0.,1.));
 vec3 color=tint;
 if(terrain>.5){
  vec3 low=zone<.5?vec3(.12,.26,.17):zone<1.5?vec3(.46,.24,.12):vec3(.12,.20,.25);
  vec3 high=zone<.5?vec3(.46,.55,.30):zone<1.5?vec3(.9,.63,.35):vec3(.78,.88,.91);
  color=mix(low,high,smoothstep(-.65,1.65,p.y));
  float contour=1.-smoothstep(.02,.09,abs(fract(p.y*4.5)-.5));
  if(mode>.5&&mode<1.5)color=mix(vec3(.085,.18,.15),vec3(.86,.59,.31),contour);
  if(mode>1.5&&mode<2.5){float x=abs(fract(p.x*6.1)-.5),z=abs(fract(p.z*6.1)-.5);color=mix(vec3(.04,.09,.09),vec3(.41,.82,.68),1.-smoothstep(.04,.16,min(x,z)));}
  if(mode>3.5)color=mix(vec3(.08,.25,.47),vec3(.94,.57,.22),smoothstep(-1.,1.6,p.y));
 } else {
  if(part>.5&&part<1.5)color=vec3(.09,.105,.107);
  if(part>1.5&&part<2.5)color=tint*.54+vec3(.15);
  if(part>2.5)color=tint*.3+vec3(.15,.16,.16);
  color*=.91+.1*sin(p.x*123.)*sin(p.y*125.);
  color=mix(color,vec3(.72,.81,.86),clamp(.28-p.y,0.,1.)*snow*.34);
  color*=1.-rain*.22;
  if(hotspot>.5&&abs(part-(hotspot-1.))<.2)color=mix(color,vec3(.99,.72,.31),.45);
 }
 vec3 N=normalize(n);
 vec3 L=normalize(vec3(mix(-.8,.8,light),.85,.7));
 float diffuse=.4+.6*max(0.,dot(N,L));
 float gloss=pow(max(0.,dot(N,normalize(L+vec3(0.,0.,1.)))),22.);
 color=color*diffuse*(.47+light*.8)+gloss*(.13+rain*.27+finish*.14);
 color=mix(color,bg,clamp((depth-4.4)*fog*.29,0.,.76));
 gl_FragColor=vec4(color,1.);
}`;
export const screenVertex=`precision mediump float;attribute vec2 xy;varying vec2 uv;void main(){uv=xy*.5+.5;gl_Position=vec4(xy,0.,1.);}`;
export const atmosphere=`
precision mediump float;
varying vec2 uv;
uniform float time,rain,snow,wind,direction,fog,light,temperature,layer,sand,moving,zone,terrain;
float hash(vec2 a){return fract(sin(dot(a,vec2(93.1,37.2)))*4375.1);}
float noise(vec2 a){vec2 i=floor(a),f=fract(a);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}
float particles(float cell,float speed,float lengthY,float intensity,float offset){
 vec2 q=uv*vec2(cell,cell*.72)+vec2(-time*wind*cos(direction)*12.+offset,time*speed-time*wind*sin(direction)*2.);
 vec2 id=floor(q), f=fract(q)-.5;
 f-=vec2(hash(id)-.5,hash(id+2.)-.5)*.58;
 f.x+=f.y*wind*.65;
 return (1.-smoothstep(.012,.087,abs(f.x)))*(1.-smoothstep(.015,lengthY,abs(f.y)))*step(hash(id+7.),intensity);
}
void main(){
 vec3 cool=vec3(.22,.33,.40), warm=vec3(.51,.33,.21);
 float clouds=noise(uv*vec2(4.,9.)+vec2(time*.16,0.))*.7+noise(uv*vec2(10.,17.)-vec2(time*.09,0.))*.3;
 vec3 sky=mix(cool,warm,clamp(.34+temperature*.46,0.,1.))*(.37+light*.87);
 sky=mix(sky,vec3(.79,.81,.79),clouds*fog*.51+pow(max(0.,1.-abs(uv.y-.43)),8.)*.19);
 if(layer<.5){gl_FragColor=vec4(sky,1.);return;}
 float r=particles(42.,19.,.49,rain,1.);
 float s=particles(29.,4.,.14,snow,6.);
 float d=particles(33.,1.6,.12,sand,13.);
 float haze=pow(1.-abs(uv.y-.44),9.)*clouds*fog*.49;
 float droplets=particles(28.,2.1,.16,rain*.6,11.)*exp(-13.*pow(uv.x-.5,2.))*smoothstep(.18,.4,uv.y)*(1.-smoothstep(.57,.84,uv.y))*(1.-terrain);
 gl_FragColor=vec4(mix(vec3(.83,.93,1.),vec3(.81,.64,.36),d),clamp(r*.52+s*.94+d*.77+haze+droplets*.8,0.,.95));
}`;
