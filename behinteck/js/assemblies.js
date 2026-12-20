import * as T from './vendor/three.module.js';

const pi=Math.PI, tau=2*pi;
function ease(p,a,b){
  const u=T.MathUtils.clamp((p-a)/(b-a),0,1);
  return u*u*(3-2*u);
}
function mesh(parent,geometry,material,x=0,y=0,z=0){
  const m=new T.Mesh(geometry,material);
  m.position.set(x,y,z);
  m.castShadow=m.receiveShadow=!material.isMeshBasicMaterial;
  parent.add(m);
  return m;
}
function group(parent,x=0,y=0,z=0){
  const g=new T.Group();
  parent.add(g);
  g.position.set(x,y,z);
  return g;
}
function surface(color,roughness=.4,metalness=0){
  return new T.MeshStandardMaterial({color,roughness,metalness,side:T.DoubleSide});
}
function turned(parent,mat,profile){
  return mesh(parent,new T.LatheGeometry(profile.map(([r,y])=>new T.Vector2(r,y)),72),mat);
}
function cylinder(parent,mat,r,h,y,sides=64){
  return mesh(parent,new T.CylinderGeometry(r,r,h,sides),mat,0,y);
}

// A continuous helix with a triangular thread profile.
function thread(parent,mat,base,pitch,turns,radius,height){
  const points=[], indices=[];
  for(let i=0;i<=turns*48;i++){
    const u=i/48, a=u*tau, y=base+u*pitch;
    for(const k of [-1,0,1]){
      const r=radius(u/turns)+(k ? -.012 : height*Math.min(1,u*2,(turns-u)*2));
      points.push(r*Math.cos(a),y+k*pitch*.41,-r*Math.sin(a));
    }
    const j=i*3;
    if(i) indices.push(j-3,j,j-2,j-2,j,j+1,j-2,j+1,j-1,j-1,j+1,j+2);
  }
  const geo=new T.BufferGeometry();
  geo.setAttribute('position',new T.Float32BufferAttribute(points,3));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  mesh(parent,geo,mat);
}

// Layered spatial noise for trabecular bone, enamel and brushed titanium.
function grain(kind){
  const c=document.createElement('canvas');
  c.width=768;c.height=384;
  const ctx=c.getContext('2d'), pixels=ctx.createImageData(c.width,c.height);
  let seed=4067;
  const rand=()=> (seed=seed*16807%2147483647)/2147483647;
  const field=Float32Array.from({length:65536},rand);
  function noise(x,y){
    const u=Math.floor(x),v=Math.floor(y);
    const fx=ease(x-u,0,1),fy=ease(y-v,0,1);
    const at=(i,j)=>field[((u+i)&255)+256*((v+j)&255)];
    return (at(0,0)*(1-fx)+at(1,0)*fx)*(1-fy)+(at(0,1)*(1-fx)+at(1,1)*fx)*fy;
  }
  for(let y=0;y<c.height;y++){
    const line=rand();
    for(let x=0;x<c.width;x++){
      const n=rand()-.5;
      let rgb;
      if(kind==='bone'){
        const u=x/9+noise(x/14,y/16),v=y/12+noise(y/12,x/13);
        const f=.5*noise(u,v)+.3*noise(u*2,v*2)+.2*noise(u*4,v*4)+n*.06;
        const t=ease(f,.23,.62), grain=n*18;
        rgb=[156+t*95+grain,94+t*130+grain,64+t*124+grain];
      }else if(kind==='gum'){
        const m=noise(x/24,y/39)*32+n*12;
        rgb=[191+m,76+m,91+m];
      }else{
        const v=210+line*28+n*24;
        rgb=[v,v,v];
      }
      const offset=(y*c.width+x)*4;
      pixels.data[offset]=rgb[0];
      pixels.data[offset+1]=rgb[1];
      pixels.data[offset+2]=rgb[2];
      pixels.data[offset+3]=255;
    }
  }
  ctx.putImageData(pixels,0,0);
  const map=new T.CanvasTexture(c);
  map.colorSpace=T.SRGBColorSpace;
  map.wrapS=map.wrapT=T.RepeatWrapping;
  return map;
}

function dental(root,ti,dark){
  const pores=grain('bone'), tissue=grain('gum');
  pores.repeat.set(.176,.43);
  const bone=new T.MeshStandardMaterial({map:pores,bumpMap:pores,bumpScale:.042,roughness:.88});
  const gum=new T.MeshPhysicalMaterial({map:tissue,bumpMap:tissue,bumpScale:.012,roughness:.42,clearcoat:.17,clearcoatRoughness:.35});
  const enamel=new T.MeshPhysicalMaterial({vertexColors:true,roughness:.31,clearcoat:.38,clearcoatRoughness:.22});
  function tooth(parent,variation=0){
    const profile=new T.SplineCurve([[0,.39],[.37,.41],[.51,.56],[.58,.78],[.72,1.18],[.743,1.44],[.64,1.67],[.49,1.73],[.27,1.67],[0,1.55]].map(a=>new T.Vector2(...a)));
    const geo=new T.LatheGeometry(profile.getPoints(48),72);
    const pos=geo.attributes.position,colors=[];
    for(let i=0;i<pos.count;i++){
      const x=pos.getX(i),z=pos.getZ(i),y=pos.getY(i);
      const a=Math.atan2(z,x);
      const f=1+(.026*Math.sin(3*a+variation)-.078*Math.cos(4*a))*ease(y,.5,1.4);
      const cusp=.093*Math.cos(4*a+.6+variation*.3)*ease(y,1.3,1.7)*ease(Math.hypot(x,z),0,.41);
      pos.setXYZ(i,x*f+.04*Math.sin(y*3+variation),y+cusp,z*f*.97);
      const color=new T.Color(0xc69e77).lerp(new T.Color(0xfff9ed),ease(y,.32,1.47));
      colors.push(color.r,color.g,color.b);
    }
    geo.setAttribute('color',new T.Float32BufferAttribute(colors,3));
    geo.computeVertexNormals();
    return mesh(parent,geo,enamel);
  }
  // Sectioned jaw with a prepared central socket.
  const shape=new T.Shape();
  shape.moveTo(-5,0);shape.lineTo(-.39,0);
  shape.lineTo(-.26,-2.14);shape.quadraticCurveTo(0,-2.62,.26,-2.14);
  shape.lineTo(.39,0);shape.lineTo(5,0);shape.lineTo(5,-3.6);
  shape.lineTo(-5,-3.6);shape.closePath();
  mesh(root,new T.ExtrudeGeometry(shape,{depth:1.55,bevelSize:.055,bevelThickness:.05,bevelSegments:4}),bone,0,0,-1.55);
  mesh(root,new T.BoxGeometry(10,3.55,.12),surface(0x9e664a),0,-1.78,-1.61);
  for(const sign of [-1,1]){
    const side=group(root);
    side.scale.x=sign;
    // Sculpt a continuous scalloped gingival margin around the neck of each tooth.
    const soft=new T.PlaneGeometry(1,1,160,52);
    const pos=soft.attributes.position;
    for(let j=0;j<pos.count;j++){
      const v=pos.getY(j)+.5;
      const x=.385+4.62*(pos.getX(j)+.5);
      const arch=Math.cos(x*tau/1.59);
      const lip=.85-.115*arch+.035*Math.sin(x*5);
      const z=.44+.19*arch+.09*Math.sin(v*pi)-.012*x*x;
      pos.setXYZ(j,x,-.095+lip*v+.055*Math.sin(x*6),z-.18*ease(v,.77,1)-.32*(1-ease(x,.385,.74)));
    }
    soft.computeVertexNormals();
    gum.side=T.DoubleSide;
    mesh(side,soft,gum);
    const bed=mesh(side,new T.BoxGeometry(4.62,.55,1.38),gum,2.71,.19,-.84);
    bed.rotation.y=.035;
    for(let i=1;i<=3;i++){
      const neighbor=group(side,1.59*i,0,-.055*i*i);
      neighbor.rotation.z=-.048*i;
      const crown=tooth(neighbor,i*sign);
      crown.scale.y=1+.034*Math.sin(i*sign*2);
      crown.rotation.y=.09*i*sign;
      const profile=new T.SplineCurve([[0,-2.36],[.12,-2.29],[.29,-1.47],[.42,-.45],[.5,.51],[0,.51]].map(a=>new T.Vector2(...a)));
      const rootGeo=new T.LatheGeometry(profile.getPoints(32),48);
      const rp=rootGeo.attributes.position;
      for(let j=0;j<rp.count;j++){
        const d=Math.max(0,-rp.getY(j));
        rp.setX(j,rp.getX(j)+.049*d*d);
      }
      rootGeo.computeVertexNormals();
      mesh(neighbor,rootGeo,surface(0xe9cc9e,.56));
    }
  }
  const screw=group(root);
  turned(screw,ti,[[0,-2.32],[.16,-2.29],[.21,-2.18],[.328,-.16],[.37,-.08],[.37,.085],[.34,.12],[.2,.12],[.19,-.3],[0,-.3]]);
  thread(screw,ti,-2.16,.16,12,u=>.21+.115*u,.09);
  for(let i=0;i<3;i++) cylinder(screw,dark,.372,.014,.028-i*.044);
  const post=group(root);
  turned(post,ti,[[0,-.24],[.175,-.24],[.175,.12],[.32,.12],[.42,.46],[.43,.54],[.305,.57],[.21,1.08],[0,1.08]]);
  cylinder(post,dark,.112,.018,1.08,6);
  const crown=tooth(root);
  return p=>{
    const seat=ease(p,.025,.5), connect=ease(p,.49,.695), cap=ease(p,.71,.925);
    screw.position.y=3.12*(1-seat);
    screw.rotation.y=screw.position.y*tau/.16;
    post.position.y=3.6*(1-connect);
    crown.position.y=3.5*(1-cap);
    post.visible=p>.48;crown.visible=p>.7;
    const close=ease(p,.03,.35), rise=ease(p,.43,.65), end=ease(p,.82,1);
    return [6.65-2.16*close+.95*rise-.39*end,1.06-2.08*close+1.79*rise-.99*end,.16-.13*close+.12*rise,-.29+.47*seat-.39*end];
  };
}

function exchanger(root,ti,dark){
  const tubes=group(root), flow=group(root);
  const cyan=new T.MeshBasicMaterial({color:0x8beafa,transparent:true,opacity:.63,depthWrite:false});
  const water=new T.MeshPhysicalMaterial({color:0x0998bf,roughness:.16,metalness:.2,transparent:true,opacity:.38,depthWrite:false});
  const pipe=new T.LatheGeometry([[.284,-2.45],[.33,-2.45],[.33,2.45],[.284,2.45],[.284,-2.45]].map(a=>new T.Vector2(...a)),48);
  const centers=[];
  for(let row=-2;row<=2;row++){
    for(let i=0;i<5-Math.abs(row);i++){
      const x=(i-2+Math.abs(row)/2)*.79,y=row*.69;
      centers.push([x,y]);
      const tube=mesh(tubes,pipe,ti,x,y);
      tube.rotation.x=pi/2;
      if(row===0 && x===0) tube.geometry=new T.LatheGeometry(
        [[.284,-2.45],[.33,-2.45],[.33,2.45],[.284,2.45],[.284,-2.45]].map(a=>new T.Vector2(...a)),48,0,pi);
    }
  }
  const plate=new T.Shape();
  plate.absarc(0,0,2.22,0,tau,false);
  for(const [x,y] of centers){
    const hole=new T.Path();
    hole.absarc(x,y,.345,0,tau,true);plate.holes.push(hole);
  }
  const sheet=new T.ExtrudeGeometry(plate,{depth:.17,bevelThickness:.014,bevelSize:.012,bevelSegments:2,curveSegments:18});
  for(const z of [-2.32,2.15]){
    mesh(root,sheet,dark,0,0,z);
    mesh(root,new T.TorusGeometry(2.16,.038,12,96),ti,0,0,z+.18);
  }
  // Raised flange lips, retaining bolts and a cutaway shell.
  for(const z of [-2.32,2.15]){
    const flange=turned(root,ti,[[2.2,-.12],[2.5,-.12],[2.54,-.08],[2.54,.18],[2.5,.22],[2.2,.22],[2.2,-.12]]);
    flange.rotation.x=pi/2;
    flange.position.z=z;
    for(let i=0;i<20;i++){
      const a=i*tau/20;
      const bolt=mesh(root,new T.CylinderGeometry(.098,.098,.43,6),dark,2.37*Math.cos(a),2.37*Math.sin(a),z+.06);
      bolt.rotation.x=pi/2;
    }
  }
  const casing=mesh(root,new T.CylinderGeometry(2.22,2.22,4.35,80,1,true,pi*.55,pi*1.1),ti);
  casing.rotation.x=pi/2;
  for(const z of [-1.6,1.6]){
    mesh(root,new T.TorusGeometry(2.225,.044,10,80,pi*1.1),dark,0,0,z).rotation.z=pi*.95;
  }
  const fluid=group(root);
  for(const [x,y] of centers){
    mesh(fluid,new T.CylinderGeometry(.28,.28,4.89,32),water,x,y).rotation.x=pi/2;
  }
  const bead=new T.SphereGeometry(.018,8,6);
  for(const [x,y] of centers){
    for(let i=0;i<10;i++){
      const particle=mesh(flow,bead,cyan,x+.16*Math.cos(i*4),y+.16*Math.sin(i*4));
      particle.scale.z=6+i%4;
    }
  }
  return p=>{
    tubes.position.z=3.55*(1-ease(p,0,.42));
    fluid.visible=flow.visible=p>.42;
    flow.children.forEach((b,i)=>b.position.z=2.62-((i%10)*.53+i*.036+(p-.42)*(16+i%5))%5.24);
    return [9.1-2.67*ease(p,0,.5)-3.36*ease(p,.64,1),0,.19-.12*p,1.05-.85*ease(p,.2,.79)+.23*ease(p,.8,1)];
  };
}

export function lathe(root,ti,dark){
  // Align the spindle once. Only the child spins about its own longitudinal axis.
  const spindle=group(root);
  spindle.rotation.z=-pi/2;
  const chuck=group(spindle);
  chuck.name='chuck';
  cylinder(spindle,dark,1.26,2,-4.23);
  cylinder(chuck,dark,1.63,.93,-2.76);
  cylinder(chuck,ti,1.51,.13,-2.23);
  for(let i=0;i<3;i++){
    const jaw=group(chuck);
    jaw.rotation.y=i*tau/3;
    mesh(jaw,new T.BoxGeometry(.52,.65,.59),dark,0,-1.89,1.16);
  }
  const recess=surface(0x121921,.67,.24);
  for(const radius of [1.01,1.12,1.23,1.34,1.45]){
    mesh(chuck,new T.TorusGeometry(radius,.012,8,80),recess,0,-2.16).rotation.x=pi/2;
  }
  for(let i=0;i<6;i++){
    const a=pi/6+i*pi/3;
    const mount=group(chuck,1.31*Math.sin(a),-2.14,1.31*Math.cos(a));
    cylinder(mount,recess,.119,.047,0);
    cylinder(mount,ti,.092,.05,.024,6);
    cylinder(mount,recess,.053,.012,.05,6);
  }
  for(let i=0;i<3;i++){
    const guide=group(chuck);
    guide.rotation.y=i*tau/3;
    for(let j=0;j<6;j++){
      mesh(guide,new T.BoxGeometry(.535,.052,.11),ti,0,-2.095+j*.092,1.436);
    }
    const fastener=cylinder(guide,recess,.112,.035,-1.55,6);
    fastener.position.z=1.19;
  }
  // Stationary machine ways and ribbed rear enclosure.
  mesh(root,new T.BoxGeometry(15,9,.24),dark,0,0,-3.6);
  for(let i=-16;i<=16;i++) mesh(root,new T.BoxGeometry(.29,8,.16),dark,i*.38,0,-3.47);
  for(const z of [-1.35,1.52]){
    mesh(root,new T.BoxGeometry(13,.55,.88),dark,0,-2.2,z);
    mesh(root,new T.BoxGeometry(13,.08,.72),ti,0,-1.91,z);
  }
  const stockStart=-2.17, end=2.38, shoulder=-.5, radius=.51;
  const blank=cylinder(chuck,ti,.865,1,0,96);
  const shaft=cylinder(chuck,ti,radius,1,0,96);
  blank.name='stock';
  shaft.name='turned';
  const carriage=group(root);
  mesh(carriage,new T.BoxGeometry(1.33,.36,5.25),dark,.22,-1.69,.75);
  mesh(carriage,new T.BoxGeometry(1.08,.12,3.8),ti,.22,-1.45,1.48);
  const tool=group(root);
  tool.name='tool';
  // The left edge runs from the finished radius to the outside of the stock.
  // Keep the entire holder behind that edge, with the cutting face at Y=0.
  const outline=new T.Shape();
  outline.moveTo(0,0);
  outline.lineTo(.43,.34);
  outline.lineTo(0,.46);
  outline.closePath();
  const insert=mesh(tool,new T.ExtrudeGeometry(outline,{depth:.085,bevelEnabled:false}),
    surface(0xffbf55,.24,.52));
  insert.rotation.x=pi/2;
  mesh(tool,new T.BoxGeometry(.44,.42,1.67),dark,.235,-.295,1.01);
  mesh(tool,new T.BoxGeometry(.92,.76,1.05),dark,.23,-.33,1.74);
  mesh(tool,new T.BoxGeometry(1.12,.7,1.28),ti,.23,-1.04,1.76);
  for(const z of [.65,1.04,1.52,1.96]){
    mesh(tool,new T.CylinderGeometry(.09,.09,.1,6),ti,.23,z>1.3 ? .09 : -.044,z);
  }
  mesh(tool,new T.CylinderGeometry(.055,.055,.018,6),recess,.14,.006,.27);
  const coil=Array.from({length:64},(_,i)=>new T.Vector3(
    .092*(1-Math.cos(i*.36)),i*.009,.09*Math.sin(i*.36)+i*i*.000085));
  const chip=mesh(tool,new T.TubeGeometry(new T.CatmullRomCurve3(coil),80,.019,6,false),ti,.016,0,.175);
  chip.name='chip';
  return p=>{
    const cut=T.MathUtils.clamp((p-.23)/.56,0,1);
    const x=T.MathUtils.lerp(end,shoulder,cut);
    blank.scale.y=x-stockStart;
    blank.position.y=(x+stockStart)/2;
    shaft.visible=cut>0;
    shaft.scale.y=shaft.visible ? end-x : 1;
    shaft.position.y=(end+x)/2;
    // Integrate a linear speed ramp, constant cutting speed and coast-down.
    const ramp=.14, brake=Math.max(0,p-.86);
    const travel=p<ramp ? p*p/(2*ramp) : p-ramp/2-brake*brake/(2*ramp);
    chuck.rotation.y=tau*1.85*travel;
    // Approach beyond the free end. Retract radially before returning along X.
    const retract=ease(p,.79,.87);
    const toolX=x+.33*(1-ease(p,.14,.23))+2.15*ease(p,.87,.995);
    carriage.position.x=toolX;
    tool.position.set(toolX,0,radius+.73*(1-ease(p,0,.14))+.73*retract);
    chip.visible=cut>0 && cut<1;
    chip.scale.y=(.84+.16*Math.sin(p*71))*ease(cut,0,.04)*(1-ease(cut,.96,1));
    const close=ease(p,.05,.33)-ease(p,.78,.99);
    return [5.65-1.68*close,0,.52+.16*close,.44-.2*close,close*(x-.35)];
  };
}

function facade(root,ti,dark){
  const panels=[], glass=surface(0x5781a4,.095,.64);
  glass.envMap=ti.envMap;
  const trim=surface(0x172334,.44,.54);
  mesh(root,new T.BoxGeometry(40,.12,38),surface(0xa6a7a5,.84),0,-2.73,0);
  mesh(root,new T.BoxGeometry(6.89,.12,2.32),ti,0,2.66,-.91);
  for(let i=-2;i<=2;i++){
    mesh(root,new T.BoxGeometry(.05,5.25,.04),trim,i*1.28-.62,0,-.013);
  }
  for(const sign of [-1,1]){
    for(let j=-2;j<=2;j++){
      for(let k=0;k<2;k++){
        mesh(root,new T.BoxGeometry(.09,.97,1.01),j===-1?glass:ti,sign*3.35,j*1.02,-.5-k*1.05);
      }
    }
  }
  for(let i=-5;i<=5;i++){
    const h=4+2*Math.cos(i*13.9);
    mesh(root,new T.BoxGeometry(3.12,h,4),surface(0xaab9c5,.72),i*3.55,h/2-2.72,-12);
  }
  const gold=ti.clone();gold.color.setHex(0xc8b79c);
  mesh(root,new T.BoxGeometry(6.7,5.25,1.8),dark,0,0,-1.19);
  for(let i=-2;i<=2;i++){
    const x=i*1.28;
    mesh(root,new T.BoxGeometry(.085,5.25,.25),ti,x-.62,0,-.16);
    for(let j=-2;j<=2;j++){
      const y=j*1.02;
      if(j===-1 || (j===1 && i<0)){
        mesh(root,new T.BoxGeometry(1.22,.96,.08),glass,x,y,-.09);
        mesh(root,new T.BoxGeometry(.035,.98,.11),trim,x,y,-.02);
        mesh(root,new T.BoxGeometry(1.26,.04,.2),ti,x,y-.48,.012);
        mesh(root,new T.BoxGeometry(1.26,.04,.1),trim,x,y+.24,.01);
        continue;
      }
      const panel=group(root,x,y);
      mesh(panel,new T.BoxGeometry(1.24,.975,.085),(i+j)%3===0?gold:ti);
      for(const s of [-1,1]){
        mesh(panel,new T.BoxGeometry(.04,.97,.135),dark,s*.59,0,-.1);
        const pin=cylinder(panel,dark,.034,.052,0,16);
        pin.rotation.x=pi/2;pin.position.set(s*.54,.4,.046);
      }
      panels.push(panel);
    }
  }
  return p=>{
    panels.forEach((panel,i)=>{
      const start=i*.026;
      const t=ease(p,start,start+.35);
      panel.position.z=.11+2.42*(1-t);
      panel.rotation.y=(1-t)*.38;
      panel.rotation.x=.014*Math.sin(i*17);
    });
    return [8.4-3.4*ease(p,.06,.47)+2.6*ease(p,.71,1),0,-.18,.88-.63*ease(p,.2,1)];
  };
}

export function createViewer(canvas,context){
  const renderer=new T.WebGLRenderer({canvas,context,alpha:true,antialias:true});
  const scene=new T.Scene(), camera=new T.PerspectiveCamera(29,1,.1,80);
  renderer.shadowMap.enabled=true;
  renderer.shadowMap.type=T.PCFSoftShadowMap;
  scene.add(new T.HemisphereLight(0xfffaff,0x948677,.98));
  for(const [x,y,z,power,color] of [[4,7,5,2.15,0xfff3e5],[-5,2,3,.54,0xc3e6ff],[-1,4,-4,1.7,0xa9dfff]]){
    const light=new T.DirectionalLight(color,power);
    light.position.set(x,y,z);
    if(x===4){
      light.castShadow=true;
      light.shadow.mapSize.set(1024,1024);
      Object.assign(light.shadow.camera,{left:-5,right:5,bottom:-5,top:5,near:.3,far:23});
      light.shadow.normalBias=.012;
      light.shadow.bias=-.00015;
    }
    scene.add(light);
  }
  // Long softboxes give the machined surfaces moving highlights.
  const studio=document.createElement('canvas');
  studio.width=512;studio.height=256;
  const ctx=studio.getContext('2d');
  const sky=ctx.createLinearGradient(0,0,0,256);
  for(const [p,color] of [[0,'#506883'],[.32,'#c7daef'],[.48,'#ffffff'],[.51,'#19212b'],[.63,'#070e1c'],[1,'#84909e']]) sky.addColorStop(p,color);
  ctx.fillStyle=sky;ctx.fillRect(0,0,512,256);
  for(const x of [18,116,194,336,451]){
    ctx.fillStyle='#0f1721';ctx.fillRect(x-14,84,22,82);
    ctx.fillStyle='#ffffff';ctx.fillRect(x,42,18,126);
    ctx.fillStyle='#8cabc9';ctx.fillRect(x+38,18,8,186);
  }
  const env=new T.CanvasTexture(studio);
  env.mapping=T.EquirectangularReflectionMapping;
  const ti=surface(0xe0e0df,.26,.88), dark=surface(0x405372,.36,.64);
  ti.envMap=dark.envMap=env;
  const brush=grain('metal');
  brush.repeat.set(2,2);
  ti.map=brush;ti.bumpMap=brush;ti.bumpScale=.003;
  const skyCanvas=document.createElement('canvas');
  skyCanvas.width=4;skyCanvas.height=256;
  const skyCtx=skyCanvas.getContext('2d');
  const daylight=skyCtx.createLinearGradient(0,0,0,256);
  daylight.addColorStop(0,'#548fc8');daylight.addColorStop(.8,'#e5f1fb');
  skyCtx.fillStyle=daylight;skyCtx.fillRect(0,0,4,256);
  const backdrop=new T.CanvasTexture(skyCanvas);
  backdrop.colorSpace=T.SRGBColorSpace;
  const models=[];
  return (index,p,angle,tilt,zoom=1,preview=false)=>{
    if(!models[index]){
      const root=group(scene);
      models[index]={root,pose:[dental,exchanger,lathe,facade][index](root,ti,dark)};
    }
    scene.background=index===3?backdrop:null;
    models.forEach(({root},i)=>root.visible=i===index);
    const [height,y,pitch,yaw,targetX=0]=models[index].pose(p);
    const w=preview?400:canvas.clientWidth,h=preview?300:canvas.clientHeight;
    if(!w||!h) return;
    const ratio=preview?1:Math.min(devicePixelRatio,1.6,1280/w);
    renderer.shadowMap.enabled=!preview;
    if(canvas.width!==Math.floor(w*ratio)||canvas.height!==Math.floor(h*ratio)) renderer.setSize(w*ratio,h*ratio,false);
    camera.zoom=zoom;
    camera.aspect=w/h;
    camera.updateProjectionMatrix();
    const r=height*Math.max(1,1.32/camera.aspect)/(2*Math.tan(camera.fov*pi/360));
    camera.position.setFromSphericalCoords(r,pi/2-pitch-tilt,yaw+angle);
    camera.position.y+=y;
    camera.position.x+=targetX;
    // Keep the architectural camera above the pavement and outside the lathe housing.
    if(index===3) camera.position.y=Math.max(-2.28,camera.position.y);
    if(index===2) camera.position.z=Math.max(2.6,camera.position.z);
    camera.lookAt(targetX,y,0);
    renderer.render(scene,camera);
  };
}
