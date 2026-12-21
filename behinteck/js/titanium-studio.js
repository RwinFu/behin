import * as T from './vendor/three.module.js';

const tau = Math.PI * 2;
const smooth = (v, a, b) => T.MathUtils.smoothstep(v, a, b);

function stamp() {
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 256;
  const ctx = c.getContext('2d');
  ctx.fillStyle = 'white';
  ctx.font = 'bold 97px Arial';
  ctx.fillText('B E H I N T E C H', 26, 118);
  ctx.font = '52px monospace';
  ctx.fillText('Ti   /   TITANIUM', 32, 205);
  return new T.CanvasTexture(c);
}

// Each material samples the same virtual studio. The grain follows the
// machining direction and the dark bands reflect the gaps between lights.
export function titanium(mark, finish) {
  return new T.ShaderMaterial({
    side: T.DoubleSide,
    uniforms: {
      mark: {value: mark}, finish: {value: finish},
      split: {value: 4}, direction: {value: 1}, lamp: {value: 0}
    },
    vertexShader: `
      varying vec3 normalView, local, eye;
      varying vec3 localNormal;
      void main(){
        local = position;
        localNormal = normal;
        normalView = normalMatrix * normal;
        eye = (modelViewMatrix * vec4(position,1.)).xyz;
        gl_Position = projectionMatrix * vec4(eye,1.);
      }`,
    fragmentShader: `
      varying vec3 normalView, local, eye, localNormal;
      uniform float split, direction, lamp, finish;
      uniform sampler2D mark;
      float hash(vec2 p) {
        vec3 q=fract(p.xyx*vec3(.1031,.1030,.0973));
        q+=dot(q,q.yzx+33.33);
        return fract((q.x+q.y)*q.z);
      }
      float strip(float v,float w){return exp(-v*v/(w*w));}
      void main(){
        float edge=(split-eye.x+.14*eye.y)*direction;
        if(edge<0.) discard;
        vec3 n=normalize(normalView)*(gl_FrontFacing?1.:-1.);
        vec3 v=normalize(-eye);
        vec3 r=reflect(-v,n);
        float u=r.x+.24*eye.x+.25*r.z+lamp;
        float h=r.y+.14*eye.y;
        float light=.25+.45*smoothstep(-.55,.65,h);
        light+=.38*strip(h+.54,.135)+.26*strip(h-.43,.22);
        light+=.38*strip(u+.76,.26)+.29*strip(u-.62,.16);
        light-=.24*strip(u-.16,.19)+.17*strip(h+.15,.09);
        light+=.16*pow(1.-abs(dot(n,v)),3.);
        vec2 uv=local.xy;
        if(finish==1.) uv=vec2(local.y,atan(local.z,local.x));
        if(finish==2.) uv=local.xz;
        if(finish==3.){
          // Brushed stock: grain along the extrusion and across the cut face.
          uv=abs(localNormal.x)>.95 ? local.zy :
             (abs(localNormal.y)>.7 ? local.xz : local.xy);
        }
        float grain=hash(floor(uv*vec2(12.,660.)))-.5;
        float speck=hash(floor(gl_FragCoord.xy))-.5;
        light+=.085*grain+.045*speck;
        if(finish==0.){
          light+=.07*speck+.045*(hash(floor(uv*140.))-.5);
          vec2 pos=(local.xy-vec2(-.33,.01))/vec2(2.98,.745)+.5;
          if(localNormal.z>.95 && all(greaterThan(pos,vec2(0.))) && all(lessThan(pos,vec2(1.))))
            light*=1.-.73*texture2D(mark,pos).a;
        }
        if(finish==1.){
          if(abs(localNormal.y)>.97){
            float a=atan(local.z,local.x);
            light=.63+.20*cos(2.*a+lamp)+.13*sin(4.*a)+.055*speck;
          } else if(dot(localNormal.xz,local.xz)<0.) light*=.43;
        }
        vec3 color=vec3(.955,.985,1.035)*light+vec3(.007,.018,.034);
        color+=vec3(.3,.54,.75)*strip(edge,.042);
        gl_FragColor=vec4(color,1.);
      }`
  });
}

function group(parent) {
  const g = new T.Group();
  parent.add(g);
  return g;
}
function mesh(parent, geometry, material) {
  const part = new T.Mesh(geometry,material);
  parent.add(part);
  return part;
}
export function turned(points) {
  const geo=new T.LatheGeometry(points.map(pair=>new T.Vector2(...pair)),112).toNonIndexed();
  // Keep the end faces flat at the transition into the turned bevel.
  const {position,normal}=geo.attributes;
  for(let i=0;i<position.count;i+=3){
    const y=position.getY(i);
    if(position.getY(i+1)!==y || position.getY(i+2)!==y) continue;
    for(let n=i;n<i+3;n++) normal.setXYZ(n,0,Math.sign(y),0);
  }
  return geo;
}
export function slab(w,h,d,b) {
  const shape = new T.Shape();
  shape.moveTo(-w,-h);
  shape.lineTo(w,-h);
  shape.lineTo(w,h);
  shape.lineTo(-w,h);
  shape.closePath();
  const geo = new T.ExtrudeGeometry(shape,{
    depth:d*2, bevelSize:b, bevelThickness:b, bevelSegments:5
  });
  geo.translate(0,0,-d);
  return geo;
}

function build(index,model,mat){
  if(index===0){
    const ingot=slab(2.08,.64,.65,.085);
    const vertices=ingot.attributes.position;
    for(let i=0;i<vertices.count;i++){
      const taper=vertices.getY(i)+.72;
      vertices.setX(i,vertices.getX(i)*(1-.046*taper));
      vertices.setZ(i,vertices.getZ(i)*(1-.14*taper));
    }
    ingot.computeVertexNormals();
    mesh(model,ingot,mat);
    return (enter,leave)=>{
      model.rotation.set(.45+.28*leave,-.52+.42*enter,.23+.24*enter);
      model.scale.set(1+.12*leave,1-.42*leave,1-.34*leave);
    };
  }
  if(index===1 || index===3){
    const hollow=index===3;
    const r=hollow ? .47 : .36;
    const profile=[[r-.03,-2.05],[r,-2.02],[r,2.02],[r-.03,2.05]];
    if(hollow) profile.push([r-.106,2.05],[r-.12,2.035],[r-.12,-2.035],[r-.106,-2.05]);
    else profile.push([0,2.05],[0,-2.05]);
    profile.push(profile[0]);
    const geometry=turned(profile);
    const bundle=group(model);
    bundle.rotation.z=-Math.PI/2;
    const rods=[];
    for(let i=0;i<7;i++){
      const part=mesh(bundle,geometry,mat);
      const a=i*tau/6;
      const distance=i===0?0:2*r+.012;
      rods.push((enter,leave)=>{
        const offset=distance*(1+.29*enter+.18*leave);
        const slide=hollow ? Math.sin(a)*enter*1.35 : (i%2?1:-1)*enter*1.25;
        part.position.set(offset*Math.cos(a),slide+.09*Math.sin(i*3),offset*Math.sin(a));
      });
    }
    return (enter,leave)=>{
      model.rotation.set(.31,-(hollow?1.02:.76)+enter*.42-leave*.13,.13);
      bundle.rotation.y=(hollow?-.65:.85)*enter+.18*leave;
      rods.forEach(pose=>pose(enter,leave));
    };
  }
  if(index===2){
    const plate=slab(1.93,.085,1.24,.025);
    const layers=Array.from({length:5},()=>mesh(model,plate,mat));
    return (enter,leave)=>{
      model.rotation.set(.46+leave*.3,-.48,.06);
      layers.forEach((part,i)=>{
        part.position.y=(i-2)*(.25+.32*enter+.15*leave);
        part.rotation.y=(i-2)*(.035+.26*enter);
        part.position.x=(i-2)*.17*leave;
      });
    };
  }
  if(index===4){
    const spool=group(model);
    mesh(spool,turned([[.33,-1.23],[1.29,-1.23],[1.33,-1.19],[1.33,-1.1],
      [1.29,-1.07],[.94,-1.07],[.94,1.07],[1.29,1.07],[1.33,1.1],
      [1.33,1.19],[1.29,1.23],[.33,1.23],[.33,-1.23]]),mat);
    class Winding extends T.Curve {
      getPoint(t){
        const a=t*tau*27;
        return new T.Vector3(.982*Math.cos(a),2.06*t-1.03,.982*Math.sin(a));
      }
    }
    const wire=new T.TubeGeometry(new Winding(),1296,.038,8,false);
    mesh(spool,wire,mat);
    return (enter,leave)=>{
      model.rotation.set(.44,-.16,-.21+.53*enter+.36*leave);
      spool.rotation.y=enter*3.2;
      wire.setDrawRange(0,Math.floor(1296*(1-enter*.94))*48);
    };
  }
  const ring=turned([[1.03,-.31],[1.63,-.31],[1.7,-.24],[1.7,.24],
    [1.63,.31],[1.03,.31],[.97,.25],[.97,-.25],[1.03,-.31]]);
  const disc=turned([[0,-.31],[1.63,-.31],[1.7,-.24],[1.7,.24],[1.63,.31],[0,.31]]);
  const forgings=[mesh(model,disc,mat),mesh(model,ring,mat)];
  return enter=>{
    model.rotation.set(.66+.51*enter,.18,-.34);
    forgings.forEach((part,i)=>{
      part.position.y=(i?1:-1)*(.41+.58*enter);
      part.rotation.x=(i?1:-1)*.52*enter;
    });
  };
}

export function studio(canvas,context){
  const renderer=new T.WebGLRenderer({canvas,context,alpha:true,antialias:true});
  const scene=new T.Scene();
  const camera=new T.PerspectiveCamera(28,1,.1,50);
  const mark=stamp();
  const models=[];
  return function draw(value,yaw,pitch,lamp){
    const w=canvas.clientWidth,h=canvas.clientHeight;
    if(!w || !h) return;
    const ratio=Math.min(2,devicePixelRatio,1440/w);
    if(canvas.width!==Math.floor(w*ratio)||canvas.height!==Math.floor(h*ratio))
      renderer.setSize(w*ratio,h*ratio,false);
    camera.aspect=w/h;
    camera.position.z=Math.max(9.4,11.3/camera.aspect);
    camera.updateProjectionMatrix();
    const first=Math.floor(value), fraction=value-first;
    const wipe=smooth(fraction,.24,.68);
    scene.rotation.set(pitch,yaw,0);
    models.forEach(({model})=>model.visible=false);
    for(const i of [first,first+1]){
      if(i>5 || (i===first && wipe===1) || (i!==first && wipe===0)) continue;
      if(!models[i]){
        const model=group(scene);
        const mat=titanium(mark,[0,1,2,1,1,1][i]);
        models[i]={model,mat,pose:build(i,model,mat)};
      }
      const {model,mat,pose}=models[i];
      model.visible=true;
      const incoming=i!==first;
      const enter=incoming ? 1-smooth(fraction,.31,.98) : 0;
      const leave=incoming ? 0 : smooth(fraction,.12,.8);
      pose(enter,leave);
      mat.uniforms.direction.value=incoming?1:-1;
      mat.uniforms.split.value=wipe*6-3;
      mat.uniforms.lamp.value=lamp+.18*Math.sin(value*tau);
    }
    renderer.render(scene,camera);
  };
}
