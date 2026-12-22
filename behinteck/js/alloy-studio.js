import * as T from "./vendor/three.module.js";

// A 50 × 100 mm swatch. Scale only its depth when the thickness changes.
const width = 1.68,
  height = width * 2;
const spacing = 2.02,
  frame = spacing * 4 + 1.94;
function blank() {
  const shape = new T.Shape();
  const x = width / 2 - 0.025,
    y = height / 2 - 0.025,
    r = 0.105;
  shape.moveTo(-x + r, -y);
  shape.lineTo(x - r, -y);
  shape.quadraticCurveTo(x, -y, x, -y + r);
  shape.lineTo(x, y - r);
  shape.quadraticCurveTo(x, y, x - r, y);
  shape.lineTo(-x + r, y);
  shape.quadraticCurveTo(-x, y, -x, y - r);
  shape.lineTo(-x, -y + r);
  shape.quadraticCurveTo(-x, -y, -x + r, -y);
  const solid = new T.ExtrudeGeometry(shape, {
    depth: 0.26,
    bevelThickness: 0.025,
    bevelSize: 0.025,
    bevelSegments: 5,
    curveSegments: 12,
  });
  return solid.translate(0, 0, -0.13);
}

// A mask for the laser engraving, sampled on the front face only.
function engraving({ symbol, title }, index) {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 1024;
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = ctx.strokeStyle = "#fff";
  ctx.save();
  ctx.translate(50, 56);
  ctx.scale(1.48, 1.48);
  ctx.lineWidth = 2;
  ctx.stroke(new Path2D("M24 2 45 14v24L24 50 3 38V14Z"));
  ctx.fill(
    new Path2D(
      "M13 14h15c9 0 11 8 5 12 7 3 4 12-5 12H13l2-5h12c4 0 4-5 0-5h-8l2-4h6c4 0 4-5 0-5H11ZM12 22h6l-4 9H8Z",
    ),
  );
  ctx.restore();
  ctx.font = "bold 34px monospace";
  ctx.textAlign = "right";
  ctx.fillText("0" + (index + 1), 452, 108);
  ctx.textAlign = "center";
  ctx.font = "bold 246px Arial, sans-serif";
  ctx.fillText(symbol, 256, 545);
  ctx.font = "bold 34px Arial, sans-serif";
  ctx.letterSpacing = "5px";
  ctx.fillText(title, 258, 622, 425);
  const tex = new T.CanvasTexture(canvas);
  tex.anisotropy = 4;
  return tex;
}

const vertexShader = `
  varying vec3 p, normalEye;
  void main(){
    p=position;
    normalEye=normalMatrix*normal;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
  }`;

function finish(plate, index) {
  return new T.ShaderMaterial({
    uniforms: {
      mark: { value: engraving(plate, index) },
      metal: { value: new T.Vector3(...plate.tint) },
      polish: { value: [0.36, 0.18, 0.39, 0.98][index] },
      lamp: { value: 0 },
      lift: { value: 0 },
      sweep: { value: 0 },
    },
    vertexShader,
    fragmentShader: `
      uniform sampler2D mark;
      uniform vec3 metal;
      uniform float polish, lamp, lift, sweep;
      varying vec3 p, normalEye;
      float rnd(vec2 s){
        vec3 q=fract(vec3(s.xyx)*vec3(.1031,.1030,.0973));
        q+=dot(q,q.yzx+33.33);
        return fract((q.x+q.y)*q.z);
      }
      float softbox(float x,float w){return exp(-x*x/(w*w));}
      void main(){
        vec3 n=normalize(normalEye);
        vec2 uv=p.xy/vec2(1.68,3.36)+.5;
        float face=step(.1549,p.z);
        vec2 brush = mix(vec2(p.x+p.y,p.z*1.1),p.xy,face);
        float grain=rnd(floor(brush*vec2(2.,790.)))-.5;
        float streak=rnd(floor(brush*vec2(8.,390.)+vec2(2.,14.)))-.5;
        float speck=rnd(floor(brush*460.))-.5;
        vec3 r=reflect(vec3(0.,0.,-1.),n);
        // Long, diffused strip lights in a virtual photography tent.
        float v=.56*p.y-.37*p.x + .67*(r.y-.8)+.57*(r.x+.43)+lamp;
        float light=.76+.091*v;
        light+=.26*softbox(v-.45,.43)+.19*softbox(v+.92,.19);
        light-=.21*softbox(v+.38,.38);
        light+=polish*(.29*softbox(v-.16,.16)-.46*softbox(v+.69,.21)
                      +.36*softbox(v+.23,.12)-.19*softbox(v-.88,.22));
        light+=.52*softbox(v-sweep,.165);
        float edge=.26+.5*abs(r.y)+.08*r.x+.08*cos(4.*p.y+2.*p.x);
        edge+=.81*softbox(r.x-.51*p.y+.23*p.x+lamp,.26)
              +.65*softbox(r.y-.84-.43*p.x,.24);
        edge-=.26*softbox(r.x+.25,.32);
        float side=step(.1299,abs(p.z));
        light=mix(edge*(.69+.66*side),light,face);
        light+=.093*grain+.054*streak+.046*speck;
        if(light>.92 && face>.5) light=.92+.13*(1.-exp(-7.*(light-.92)));
        vec3 color=metal*light+vec3(.005,.012,.023);
        // Satin-cut parallel flutes with a polished chamfer along the foot.
        float detail=1.-smoothstep(.26,.64,100.*fwidth(uv.y));
        if(face>.5 && uv.y>.065 && uv.y<.205) {
          float line=(uv.y-.065)*100.;
          float bands=sin(line*6.28318);
          color*=.81+detail*(.21*bands+.06*cos(12.56636*line));
        }
        if(face>.5){
          float ink=texture2D(mark,uv).a;
          float rim=texture2D(mark,uv+vec2(-.0018,.0026)).a;
          color+=.42*(rim-ink);
          color=mix(color,vec3(.053,.081,.121)+light*.092+.036*grain,ink*.97);
          float seam=1.-smoothstep(.0002,.0027,abs(uv.y-.225));
          color=mix(color,mix(color*.51,vec3(.05,.34,.86),lift),seam);
        }
        gl_FragColor=vec4(color,1.);
      }`,
  });
}

// Rounded rectangular penumbra matched to the pose of each hovering plate.
function shadow() {
  return new T.Mesh(
    new T.PlaneGeometry(4.4, 6),
    new T.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      uniforms: { lift: { value: 0 } },
      vertexShader,
      fragmentShader: `
      varying vec3 p;
      uniform float lift;
      void main(){
        vec2 q=abs(p.xy)-vec2(.685,1.54);
        float d=max(length(max(q,0.))-.13,0.);
        float core=exp(-d*d/(.032+.22*lift));
        float haze=exp(-d*d/(.16+.32*lift));
        gl_FragColor=vec4(mix(vec3(.026,.075,.15),vec3(.06,.21,.46),lift),
          (.34-.245*lift)*core+(.15-.028*lift)*haze);
      }`,
    }),
  );
}

export function createAlloyStudio(canvas, context, samples, rtl) {
  const renderer = new T.WebGLRenderer({
    canvas,
    context,
    alpha: true,
    antialias: true,
  });
  const scene = new T.Scene();
  const camera = new T.OrthographicCamera(
    -frame / 2,
    frame / 2,
    2.7,
    -2.7,
    0.1,
    45,
  );
  camera.position.z = 12;
  const mesh = blank();
  const plates = samples.map((sample, i) => {
    const part = new T.Mesh(mesh, finish(sample, i));
    const shade = shadow();
    scene.add(shade, part);
    return { part, shade };
  });
  function resize() {
    const w = canvas.clientWidth,
      h = canvas.clientHeight;
    if (!w || !h) return;
    camera.top = (frame * h) / w / 2;
    camera.bottom = -camera.top;
    camera.updateProjectionMatrix();
    renderer.setPixelRatio(
      Math.min(2, Math.max(1.35, devicePixelRatio), 1550 / w),
    );
    renderer.setSize(w, h, false);
  }
  // Use the two corners of the visible edge in screen space, independent
  // of pixel ratio, current inclination or the size of the viewport.
  function gauge(index) {
    const matrix = plates[index].part.matrixWorld;
    const corner = (z) =>
      new T.Vector3(width / 2 - 0.025, height / 2 - 0.11, z)
        .applyMatrix4(matrix)
        .project(camera);
    const a = corner(0.155),
      b = corner(-0.155);
    return {
      left: (1 + Math.min(a.x, b.x)) * 50,
      top: (1 - Math.max(a.y, b.y)) * 50,
      width: Math.abs(a.x - b.x) * 50,
    };
  }
  function draw(state) {
    plates.forEach(({ part, shade }, i) => {
      const { lift, hover, arrival, sweep } = state.items[i];
      const index = (rtl ? 1 : -1) * (1.5 - i);
      const x = index * spacing;
      const y = -0.26 + 0.56 * lift + 0.115 * hover;
      const z = 1.05 * lift + 0.25 * hover;
      const depth = (state.thickness * width) / 50;
      part.scale.z = depth / 0.31;
      const edge = state.edge;
      const turn = -0.18 + 0.078 * lift;
      part.rotation.set(
        (-0.51 + 0.22 * lift + state.pitch * 0.13 + state.scroll * 0.095) *
          (1 - 0.68 * edge),
        (-0.41 + 0.18 * lift + state.yaw * 0.21) * (1 - edge) -
          1.12 * edge +
          arrival * 1.19,
        turn * (1 - 0.64 * edge) - 0.34 * arrival + 0.027 * state.yaw,
        "ZYX",
      );
      part.position.set(
        x * (1 - arrival * 0.68),
        y - arrival * 0.68,
        z + 0.17 * arrival,
      );
      shade.position.set(
        part.position.x + 0.08 + 0.08 * lift,
        -0.46 - arrival * 0.68,
        -3,
      );
      shade.rotation.copy(part.rotation);
      shade.scale.set(1 - arrival * 0.45, 1 - 0.065 * lift, 1);
      const u = part.material.uniforms;
      u.lamp.value =
        state.yaw * 0.31 +
        state.pitch * 0.18 +
        state.scroll * (0.37 + 0.075 * index);
      u.sweep.value = sweep;
      shade.material.uniforms.lift.value = u.lift.value = lift;
    });
    renderer.render(scene, camera);
  }
  const ray = new T.Raycaster();
  const objects = plates.map((p) => p.part);
  function hit(x, y) {
    ray.setFromCamera({ x: 2 * x - 1, y: 1 - 2 * y }, camera);
    const [first] = ray.intersectObjects(objects, false);
    return first ? objects.indexOf(first.object) : -1;
  }
  resize();
  return { draw, resize, hit, gauge };
}
