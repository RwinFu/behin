import * as T from './vendor/three.module.js';

const pi=Math.PI, tau=2*pi;
function ease(p,a,b){
  const u=T.MathUtils.clamp((p-a)/(b-a),0,1);
  return u*u*(3-2*u);
}
function mesh(parent,geometry,material,x=0,y=0,z=0){
  const m=new T.Mesh(geometry,material);
  m.position.set(x,y,z);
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

function boneMaterial(){
  const c=document.createElement('canvas');
  c.width=1024;c.height=512;
  const ctx=c.getContext('2d');
  ctx.fillStyle='#ffdeae';ctx.fillRect(0,0,1024,512);
  let seed=365;
  const rand=()=> (seed=seed*16807%2147483647)/2147483647;
  for(let i=0;i<6200;i++){
    const x=rand()*1024,y=rand()*512,r=rand()*7+1;
    const gradient=ctx.createRadialGradient(x,y,0,x,y,r);
    gradient.addColorStop(0,'#975339');
    gradient.addColorStop(.64,'#c38b63');
    gradient.addColorStop(1,'#ffedcb');
    ctx.fillStyle=gradient;
    ctx.beginPath();ctx.arc(x,y,r,0,tau);ctx.fill();
  }
  const map=new T.CanvasTexture(c);
  map.colorSpace=T.SRGBColorSpace;
  map.wrapS=map.wrapT=T.RepeatWrapping;
  map.repeat.set(.11,.22);
  return new T.MeshStandardMaterial({map,bumpMap:map,bumpScale:.075,roughness:.85});
}

function dental(root,ti,dark){
  const enamel=surface(0xfff6df,.23), gum=surface(0xdd7280,.43), bone=boneMaterial();
  // Rounded premolar contours with cusps and a recessed occlusal groove.
  function tooth(parent){
    const m=turned(parent,enamel,[[0,.46],[.42,.46],[.52,.52],[.55,.65],[.66,.86],[.74,1.21],[.75,1.44],[.71,1.59],[.62,1.7],[.49,1.75],[.37,1.74],[.25,1.69],[.12,1.62],[0,1.6]]);
    const pos=m.geometry.attributes.position;
    for(let i=0;i<pos.count;i++){
      const x=pos.getX(i),z=pos.getZ(i),y=pos.getY(i);
      const a=Math.atan2(z,x);
      const f=1-.065*Math.cos(4*a)*ease(y,.5,1.4);
      const cusp=.105*Math.cos(4*a+.6)*ease(y,1.4,1.7)*ease(Math.hypot(x,z),0,.41);
      pos.setXYZ(i,x*f,y+cusp,z*f*.95);
    }
    m.geometry.computeVertexNormals();
    return m;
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
    const tissue=new T.Shape();
    tissue.moveTo(.45,.04);tissue.lineTo(5,.04);tissue.lineTo(5,.62);
    for(let i=3;i>0;i--){
      const center=i*1.59;
      tissue.quadraticCurveTo(center,.33,center-.79,.68);
    }
    tissue.quadraticCurveTo(.38,.57,.45,.04);
    mesh(side,new T.ExtrudeGeometry(tissue,{depth:1.62,bevelSize:.08,bevelThickness:.12,bevelSegments:6}),gum,0,0,-1.55);
    for(let i=1;i<=3;i++){
      const neighbor=group(side,1.59*i,0,-.06*i*i);
      neighbor.rotation.z=-.035*i;
      tooth(neighbor);
      turned(neighbor,surface(0xf5dfb9,.54),[[0,-2.4],[.15,-2.3],[.29,-1.5],[.42,-.45],[.49,.51],[0,.51]]);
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
    return [6.9-2.65*close+.8*rise+.55*end,1.06-2.08*close+1.79*rise-.99*end,.16-.13*close+.12*rise,-.22+.33*seat-.22*end];
  };
}

function exchanger(root,ti,dark){
  const tubes=group(root), flow=group(root);
  const cyan=new T.MeshBasicMaterial({color:0x52eaff});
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
  const bead=new T.SphereGeometry(.041,8,6);
  for(const [x,y] of centers){
    for(let i=0;i<10;i++){
      const particle=mesh(flow,bead,cyan,x+.16*Math.cos(i*4),y+.16*Math.sin(i*4));
      particle.scale.z=3;
    }
  }
  return p=>{
    tubes.position.z=3.55*(1-ease(p,0,.42));
    flow.visible=p>.42;
    flow.children.forEach((b,i)=>b.position.z=3.6-((i%10)*.72+(p-.42)*28)%7.2);
    return [8.9-3.1*ease(p,0,.5)-2*ease(p,.64,1),0,.19-.12*p,1.05-.85*ease(p,.2,.79)+.23*ease(p,.8,1)];
  };
}

function lathe(root,ti,dark){
  const chuck=group(root);
  chuck.rotation.z=-pi/2;
  cylinder(chuck,dark,1.63,.93,-2.76);
  cylinder(chuck,ti,1.51,.13,-2.23);
  for(let i=0;i<3;i++){
    const jaw=group(chuck);
    jaw.rotation.y=i*tau/3;
    mesh(jaw,new T.BoxGeometry(.52,.65,.59),dark,0,-1.89,1.16);
  }
  const blank=cylinder(chuck,ti,.865,1,0);
  const shaft=cylinder(chuck,ti,.51,1,0);
  const tool=group(root);
  mesh(tool,new T.BoxGeometry(.48,.48,1.6),dark,.12,0,.95);
  mesh(tool,new T.CylinderGeometry(.31,.31,.095,3),surface(0xffbf55,.24,.52),0,.24,.06).rotation.y=pi;
  const chip=mesh(tool,new T.TorusKnotGeometry(.12,.023,72,8,2,3),ti,0,.43,-.1);
  return p=>{
    const cut=ease(p,.23,.79), release=ease(p,.8,.99);
    const x=2.38-cut*2.88;
    blank.scale.y=x+2.17;
    blank.position.y=(x-2.17)/2;
    shaft.scale.y=Math.max(.001,2.38-x);
    shaft.position.y=(2.38+x)/2;
    chuck.rotation.y=44*ease(p,.02,.94);
    tool.position.set(x,0,1.63-.85*ease(p,0,.23)+1.5*release);
    chip.visible=cut>0 && cut<1;
    chip.rotation.x=p*85;
    return [5.4-1.6*ease(p,0,.4)+.95*release,0,.55,-.56-.21*cut+.35*release];
  };
}

function facade(root,ti,dark){
  const panels=[], glass=surface(0x235679,.19,.3);
  const gold=ti.clone();gold.color.setHex(0xc5ac85);
  mesh(root,new T.BoxGeometry(6.7,5.25,1.8),dark,0,0,-1.19);
  for(let i=-2;i<=2;i++){
    const x=i*1.28;
    mesh(root,new T.BoxGeometry(.085,5.25,.25),ti,x-.62,0,-.16);
    for(let j=-2;j<=2;j++){
      const y=j*1.02;
      if(j===-1 || (j===1 && i<0)){
        mesh(root,new T.BoxGeometry(1.22,.96,.08),glass,x,y,-.09);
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
    });
    return [8.4-3.4*ease(p,.06,.47)+2.6*ease(p,.71,1),0,-.18,.88-.63*ease(p,.2,1)];
  };
}

export function createViewer(canvas,context){
  const renderer=new T.WebGLRenderer({canvas,context,alpha:true,antialias:true});
  const scene=new T.Scene(), camera=new T.PerspectiveCamera(29,1,.1,80);
  scene.add(new T.HemisphereLight(0xfffaff,0x8294ba,1.58));
  for(const [x,y,z,power,color] of [[4,7,5,2.1,0xfff3e5],[-5,2,3,1.1,0xc3e6ff],[-1,4,-4,3,0xa9dfff]]){
    const light=new T.DirectionalLight(color,power);
    light.position.set(x,y,z);
    scene.add(light);
  }
  // Long softboxes give the machined surfaces moving highlights.
  const studio=document.createElement('canvas');
  studio.width=512;studio.height=256;
  const ctx=studio.getContext('2d');
  ctx.fillStyle='#19273c';ctx.fillRect(0,0,512,256);
  for(const x of [18,116,194,336,451]){
    ctx.fillStyle='#f1f8ff';ctx.fillRect(x,26,34,168);
    ctx.fillStyle='#8cabc9';ctx.fillRect(x+38,18,8,186);
  }
  const env=new T.CanvasTexture(studio);
  env.mapping=T.EquirectangularReflectionMapping;
  const ti=surface(0xd3dfed,.235,.83), dark=surface(0x405372,.36,.64);
  ti.envMap=dark.envMap=env;
  const models=[];
  return (index,p,angle,tilt)=>{
    if(!models[index]){
      const root=group(scene);
      models[index]={root,pose:[dental,exchanger,lathe,facade][index](root,ti,dark)};
    }
    models.forEach(({root},i)=>root.visible=i===index);
    const [height,y,pitch,yaw]=models[index].pose(p);
    const w=canvas.clientWidth,h=canvas.clientHeight;
    if(!w||!h) return;
    const ratio=Math.min(devicePixelRatio,1.6,1280/w);
    if(canvas.width!==Math.floor(w*ratio)||canvas.height!==Math.floor(h*ratio)) renderer.setSize(w*ratio,h*ratio,false);
    camera.aspect=w/h;
    camera.updateProjectionMatrix();
    const r=height*Math.max(1,1.32/camera.aspect)/(2*Math.tan(camera.fov*pi/360));
    camera.position.setFromSphericalCoords(r,pi/2-pitch-tilt,yaw+angle);
    camera.position.y+=y;
    camera.lookAt(0,y,0);
    renderer.render(scene,camera);
  };
}
