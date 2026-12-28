function grid(columns,rows,surface,part=0){
 const out=[];
 for(let y=0;y<rows;y++)for(let x=0;x<columns;x++){
  const a=surface(x/columns,y/rows),b=surface((x+1)/columns,y/rows),c=surface(x/columns,(y+1)/rows),d=surface((x+1)/columns,(y+1)/rows);
  for(const triangle of [[a,c,b],[b,c,d]]){
   const [p,q,r]=triangle,u=q.map((v,i)=>v-p[i]),v=r.map((n,i)=>n-p[i]);
   const normal=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]];
   const len=Math.hypot(...normal)||1;
   for(const point of triangle)out.push(...point,...normal.map(n=>n/len),part);
  }
 }
 return out;
}
export function geometry(kind,detail=1){
 if(kind==='terrain')return grid(Math.round(62*detail),Math.round(62*detail),(u,v)=>[(u-.5)*10,0,(v-.5)*10]);
 const mesh=[];
 const oval=(x,y,z,a,b,c,id,tilt=0,square=1)=>mesh.push(...grid(26,23,(u,v)=>{
  const theta=u*Math.PI*2,phi=v*Math.PI, s=n=>Math.sign(n)*Math.pow(Math.abs(n),square);
  const dx=a*s(Math.sin(phi)*Math.cos(theta)),dy=b*s(Math.cos(phi)),dz=c*s(Math.sin(phi)*Math.sin(theta));
  return [x+dx*Math.cos(tilt)-dy*Math.sin(tilt),y+dy*Math.cos(tilt)+dx*Math.sin(tilt),z+dz];
 },id));
 if(kind==='jacket'){
  oval(0,-.1,0,.66,1.04,.36,0,0,.55);
  oval(-.76,-.16,0,.25,.85,.25,0,-.27,.77);
  oval(.76,-.16,0,.25,.85,.25,0,.27,.77);
  oval(0,1,0,.38,.47,.37,0,0,.75);
  oval(0,1.04,.246,.28,.34,.14,1);
  oval(0,-.12,.345,.024,.89,.042,1);
  oval(-.32,-.3,.306,.029,.22,.022,1,-.34);
  oval(.32,-.3,.306,.029,.22,.022,1,.34);
  oval(0,-.12,-.03,.59,.89,.28,2,0,.62);
  oval(0,-.12,-.03,.52,.82,.23,3,0,.65);
 }
 if(kind==='pack'){
  oval(0,0,0,.63,1,.43,0,0,.47);
  oval(0,.82,.08,.65,.26,.46,1,0,.56);
  oval(0,-.35,.39,.49,.55,.16,0,0,.58);
  for(const x of [-.31,.31]){
   oval(x,0,.49,.056,.83,.052,1,0,.58);
   oval(x,0,-.4,.11,.78,.15,2,0,.7);
  }
  oval(0,-.95,-.13,.93,.16,.36,3,0,.53);
 }
 if(kind==='tent'){
  mesh.push(...grid(32,24,(u,v)=>{const a=u*Math.PI;return [Math.cos(a)*1.45,Math.sin(a)*1.2-.63,(v-.5)*(1.2+.9*Math.sin(a))];},0));
  oval(0,-.56,0,1.42,.095,.95,3,0,.52);
  oval(0,-.12,1.04,.55,.51,.09,1,0,.67);
  oval(0,-.15,0,1.05,.49,.76,2,0,.72);
 }
 if(kind==='fabric'){
  for(let i=-9;i<=9;i++){
   oval(i*.21,0,0,.11,.065,2,0);
   mesh.push(...grid(30,6,(u,v)=>{const a=v*Math.PI*2;let x=(u-.5)*4;return [x,Math.sin(x*15+i*Math.PI)*.07+.065*Math.cos(a),i*.21+.085*Math.sin(a)];},2));
  }
 }
 return mesh;
}
