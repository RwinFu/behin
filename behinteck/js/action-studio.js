import * as T from './vendor/three.module.js';

const pi = Math.PI, circle = pi * 2;
const ease = T.MathUtils.smoothstep;
function group(parent, x=0, y=0, z=0) {
  const part = new T.Group();
  parent.add(part);
  part.position.set(x,y,z);
  return part;
}
function mesh(parent, geometry, material, x=0, y=0, z=0) {
  const obj = new T.Mesh(geometry,material);
  obj.position.set(x,y,z);
  parent.add(obj);
  return obj;
}

// Axial sections use X as the assembly axis. Duplicated profile corners
// preserve the flat machined faces and the highlights on the chamfers.
function lathe(parent, mat, profile, sides=96) {
  const points = profile.map(([x,r])=>new T.Vector2(r,x));
  const geo = new T.LatheGeometry(points,sides).toNonIndexed();
  const {normal,position} = geo.attributes;
  for(let i=0;i<position.count;i+=3) {
    const y=position.getY(i);
    if(position.getY(i+1)!==y || position.getY(i+2)!==y) continue;
    const a=new T.Vector3().fromBufferAttribute(position,i);
    const b=new T.Vector3().fromBufferAttribute(position,i+1);
    const c=new T.Vector3().fromBufferAttribute(position,i+2);
    const sign=Math.sign(b.sub(a).cross(c.sub(a)).y);
    for(let k=i;k<i+3;k++) normal.setXYZ(k,0,sign,0);
  }
  const part=mesh(parent,geo,mat);
  part.rotation.z=-pi/2;
  return part;
}
function ring(parent,mat,x,length,outer,inner=0,bevel=.024,sides=96) {
  const a=x-length/2,b=x+length/2;
  return lathe(parent,mat,[[a,inner],[a,outer-bevel],[a+bevel,outer],
    [b-bevel,outer],[b,outer-bevel],[b,inner],[a,inner]],sides);
}

// Studio strips and fine machining grain in object space. Material 1 is the
// sintered cup surface and material 2 gives the liner and ceramic a softer finish.
function finish(color, kind=0) {
  return new T.ShaderMaterial({
    side:T.DoubleSide,
    uniforms:{tint:{value:new T.Color(color).convertLinearToSRGB()},kind:{value:kind},focus:{value:0}},
    vertexShader:`
      varying vec3 eye, norm, local;
      void main(){
        local=position;
        norm=normalMatrix*normal;
        eye=(modelViewMatrix*vec4(position,1.)).xyz;
        gl_Position=projectionMatrix*vec4(eye,1.);
      }`,
    fragmentShader:`
      varying vec3 eye, norm, local;
      uniform vec3 tint;
      uniform float kind, focus;
      float hash(vec2 p){
        vec3 q=fract(p.xyx*vec3(.1031,.103,.0973));
        q+=dot(q,q.yzx+33.33);
        return fract((q.x+q.y)*q.z);
      }
      float strip(float v,float w){return exp(-v*v/(w*w));}
      void main(){
        vec3 n=normalize(norm)*(gl_FrontFacing?1.:-1.);
        vec3 r=reflect(vec3(0.,0.,-1.),n);
        float u=r.x+.24*r.z+.15*eye.x;
        float h=r.y+.12*eye.y;
        float edge=pow(1.-clamp(abs(n.z),0.,1.),3.);
        float light=.25+.45*smoothstep(-.8,.7,h);
        light+=.61*strip(h-.47,.19)+.30*strip(h+.54,.11);
        light+=.46*strip(u+.69,.21)+.41*strip(u-.55,.16);
        light-=.21*strip(u-.1,.18)+.13*strip(h+.11,.12);
        float grain=hash(floor(vec2(local.y*520.,atan(local.z,local.x)*16.)))-.5;
        float dither=hash(floor(gl_FragCoord.xy))-.5;
        light+=.08*grain+.04*dither;
        if(kind==1.){
          vec2 uv=vec2(atan(local.z,local.x),asin(clamp(local.y/1.76,-1.,1.)))*17.;
          uv.x+=.5*mod(floor(uv.y),2.);
          float hole=length(fract(uv)-.5);
          light=light*.76+.22+.26*dither-.55*(1.-smoothstep(.24,.38,hole));
        }
        if(kind==2.) light=.65+.23*n.y+.13*n.z+.2*strip(u-.4,.22)+.04*dither;
        vec3 col=tint*max(.12,light);
        col+=vec3(.25,.57,.83)*(edge*.76+.2*strip(u-.97,.16));
        col+=vec3(.13,.15,.19)*strip(h-.55,.09);
        col*=1.+min(0.,focus)*.24;
        col+=max(0.,focus)*vec3(.02,.22,.35)*(.44+edge);
        gl_FragColor=vec4(col,1.);
      }`
  });
}

function rotor(root,m) {
  const hub=group(root), vanes=group(root), cap=group(root);
  lathe(hub,m.ti,[[-.55,.37],[-.55,.67],[-.48,.76],[-.35,.8],[-.33,1.15],
    [-.4,1.2],[-.4,1.35],[-.34,1.41],[.34,1.41],[.4,1.35],[.4,1.22],
    [.33,1.16],[.27,1.14],[.24,.86],[.34,.83],[.38,.69],[.51,.63],[.51,.37],[-.55,.37]]);
  ring(hub,m.blue,.516,.04,.62,.48,.008);
  ring(hub,m.dark,.265,.035,1.11,.88,.008);
  ring(hub,m.ti,.292,.035,1.07,.919,.008);
  ring(vanes,m.dark,0,.68,1.51,1.42);
  ring(vanes,m.ti,.33,.06,1.53,1.42,.012);
  // Twisted blade sections at increasing radii.
  const path=[], indices=[];
  for(let i=0;i<=22;i++){
    const t=i/22, twist=.13+.87*t;
    for(let j=0;j<20;j++){
      const a=j*circle/20,x=(.37+.08*t)*Math.cos(a);
      const z=.042*Math.sin(a)+.11*Math.cos(a)**2;
      path.push(x*Math.cos(twist)-z*Math.sin(twist),1.49+.99*t,
        x*Math.sin(twist)+z*Math.cos(twist)+.21*t*t);
      if(i){
        const k=i*20+j, next=i*20+(j+1)%20;
        indices.push(k-20,k,next,next,next-20,k-20);
      }
    }
  }
  for(let j=1;j<19;j++) indices.push(440,440+j,441+j);
  const blade=new T.BufferGeometry();
  blade.setAttribute('position',new T.Float32BufferAttribute(path,3));
  blade.setIndex(indices);
  blade.computeVertexNormals();
  for(let i=0;i<30;i++){
    const mount=group(vanes);
    mount.rotation.x=i*circle/30;
    mesh(mount,blade,m.ti);
    if(i%2===0){
      const seat=group(hub);
      seat.rotation.x=mount.rotation.x;
      const hole=group(seat,0,1.29);
      ring(hole,m.dark,.404,.016,.063,0,.006,24);
      ring(hole,m.ti,.417,.027,.049,0,.006,6);
    }
  }
  lathe(cap,m.ti,[[0,0],[0,.69],[.07,.72],[.14,.69],[.24,.54],[.41,.4],
    [.62,.34],[.73,.26],[.81,.16],[.84,0]]);
  ring(cap,m.blue,.15,.035,.68,.58,.009);
  return {
    anchors:[[hub,.34,.66,.55],[vanes,.15,1.72,.85],[cap,.4,-.17,.23]],
    pose(p){
      const open=ease(p,0,1);
      vanes.position.x=-2.37*open;
      hub.position.x=.66*open;
      cap.position.x=hub.position.x+.545+1.93*ease(p,0,.84);
      vanes.rotation.x=hub.rotation.x=1.36*(1-open);
      root.rotation.set(0,-1.03+.42*open,-.17,'ZXY');
      root.position.y=-.36*open;
    }
  };
}

function hip(root,m) {
  const shell=group(root), liner=group(root), ball=group(root);
  function arc(radius,reverse=false){
    return Array.from({length:41},(_,i)=>{
      const a=pi*.5*(reverse?1-i/40:i/40);
      return [-radius*Math.cos(a),radius*Math.sin(a)];
    });
  }
  lathe(shell,m.porous,arc(1.76));
  lathe(shell,m.ti,[[0,1.76],[.04,1.71],[.04,1.51],...arc(1.5,true)]);
  ring(shell,m.ti,-.05,.13,1.776,1.74,.01);
  ring(shell,m.blue,-.14,.042,1.766,1.73,.008);
  lathe(liner,m.poly,[...arc(1.48),[.045,1.48],[.055,1.58],[.18,1.58],
    [.22,1.51],[.22,1.06],[.16,.986],...arc(.976,true)]);
  ring(liner,m.dark,.228,.015,1.36,1.32,.004);
  const head=arc(.96);
  lathe(ball,m.ceramic,[...head,...head.slice(10,-1).reverse().map(([x,r])=>[-x,r]),
    [.90,.35],[.88,.29],[.19,.25],[.18,0]]);
  return {
    anchors:[[shell,-.58,.91,1.25],[liner,.15,-.88,1.05],[ball,.25,.49,.79]],
    pose(p){
      const open=ease(p,0,1);
      shell.position.x=-2.5*open;
      liner.position.x=shell.position.x+3.09*ease(p,0,.92);
      ball.position.x=liner.position.x+2.35*ease(p,.12,1);
      root.rotation.set(0,-.8+.26*open,-.32,'ZXY');
      root.scale.setScalar(1.28-.28*open);
    }
  };
}

function suspension(root,m) {
  const bolt=group(root), shock=group(root), nut=group(root);
  ring(bolt,m.ti,0,2.7,.208);
  ring(bolt,m.ti,1.42,.14,.44,0,.035);
  ring(bolt,m.ti,1.67,.37,.398,0,.04,6);
  ring(bolt,m.dark,1.855,.013,.21,0,.003,6);
  const helix = (radius,pitch,turns,start) => new class extends T.Curve {
    getPoint(t){
      const a=t*turns*circle;
      return new T.Vector3(start+t*turns*pitch,radius*Math.cos(a),radius*Math.sin(a));
    }
  }();
  mesh(bolt,new T.TubeGeometry(helix(.207,.072,14,-1.33),448,.028,6),m.ti);
  ring(nut,m.ti,0,.45,.43,.239,.04,6);
  ring(nut,m.dark,.245,.09,.455,.24,.02);
  ring(shock,m.ti,0,1.19,.59,.44);
  ring(shock,m.rubber,0,1.27,.45,.31);
  ring(shock,m.ti,0,1.38,.32,.244,.017);
  for(const s of [-1,1]){
    ring(shock,m.blue,s*.76,.14,.545,.246,.024);
  }
  const strut=group(shock);
  strut.rotation.z=pi/2;
  ring(strut,m.dark,.85,.82,.34);
  ring(strut,m.ti,1.12,.32,.45);
  ring(strut,m.blue,1.3,.14,.82);
  ring(strut,m.dark,2.02,1.42,.36);
  ring(strut,m.ti,3.15,.85,.21);
  ring(strut,m.blue,3.6,.16,.82);
  ring(strut,m.ti,3.77,.2,.4);
  mesh(strut,new T.TubeGeometry(helix(.66,.32,6.25,1.44),420,.092,14),m.ti);
  return {
    anchors:[[bolt,1.42,.13,.24],[shock,0,1.62,.57],[nut,-.19,-.16,.29]],
    pose(p){
      const open=ease(p,0,1);
      nut.position.x=-1.12-1.42*ease(p,0,.59);
      nut.rotation.x=-circle*4*ease(p,0,.3);
      bolt.position.x=-.52+3.03*ease(p,.24,1);
      root.rotation.set(0,-.65+.22*open,-.21,'ZXY');
      root.position.set(-.78*open,-1.26,0);
    }
  };
}

export function createActionStudio(canvas,context){
  const renderer=new T.WebGLRenderer({canvas,context,alpha:true,antialias:true});
  const scene=new T.Scene(), camera=new T.OrthographicCamera(-1,1,1,-1,.1,80);
  const materials={
    ti:finish(0xe4edf8), dark:finish(0x536e91), blue:finish(0x278dff),
    porous:finish(0xc3cfdd,1), poly:finish(0xf1fbff,2),
    ceramic:finish(0xf9e2c7,2), rubber:finish(0x2d3b50,2)
  };
  const models=[], ray=new T.Raycaster();
  function pick(index,x,y){
    ray.setFromCamera(new T.Vector2(x*2-1,1-y*2),camera);
    const hit=ray.intersectObject(models[index].root,true)[0];
    return hit?.object.userData.part;
  }
  function render(index, progress, yaw=0, tilt=0, selected=-1){
    const w=canvas.clientWidth,h=canvas.clientHeight;
    if(!w || !h) return [];
    const scale=Math.min(devicePixelRatio,1.8,1280/w);
    if(canvas.width!==Math.floor(w*scale)||canvas.height!==Math.floor(h*scale))
      renderer.setSize(w*scale,h*scale,false);
    if(!models[index]){
      const root=group(scene);
      models[index]={root,...[rotor,hip,suspension][index](root,materials)};
      // Share finishes within each component so an inspection light can
      // isolate it without changing identical finishes on adjacent parts.
      models[index].finishes=models[index].anchors.map(([node],i)=>{
        const finishes=new Map();
        node.traverse(obj=>{
          if(!obj.isMesh) return;
          obj.userData.part=i;
          if(!finishes.has(obj.material)) finishes.set(obj.material,obj.material.clone());
          obj.material=finishes.get(obj.material);
        });
        return [...finishes.values()];
      });
    }
    models.forEach(({root},i)=>root.visible=i===index);
    const model=models[index];
    model.pose(progress);
    model.finishes.forEach((list,i)=>{
      for(const mat of list) mat.uniforms.focus.value=selected===-1?0:i===selected?1:-1;
    });
    const aspect=w/h, half=Math.max(2.94,4.52/aspect)+Math.abs(tilt)*.9+Math.abs(yaw)*.34;
    camera.top=half;camera.bottom=-half;
    camera.left=-half*aspect;camera.right=half*aspect;
    camera.position.setFromSphericalCoords(14,pi/2-.14-tilt,yaw);
    camera.lookAt(0,0,0);
    camera.updateProjectionMatrix();
    renderer.render(scene,camera);
    return model.anchors.map(([node,x,y,z])=>{
      const v=node.localToWorld(new T.Vector3(x,y,z)).project(camera);
      return [(1+v.x)*50,(1-v.y)*50];
    });
  }
  return {render,pick};
}
