import * as T from './vendor/three.module.js';

const host = document.querySelector('.ti-object');
const toggle = document.querySelector('.ti-view button');
const canvas = document.createElement('canvas');
const context = canvas.getContext('webgl2', {alpha:true, antialias:true});
if (context) setup();

function setup() {
  const renderer = new T.WebGLRenderer({canvas, context, alpha:true, antialias:true});
  const scene = new T.Scene();
  const camera = new T.OrthographicCamera(-3,3,3,-3,.1,30);
  camera.position.z = 10;
  const stack = new T.Group();
  scene.add(stack);

  // Studio strips reflected in the turned faces and the cylindrical walls.
  const metal = new T.ShaderMaterial({
    vertexShader:`
      varying vec3 n, p;
      void main(){
        n = normalMatrix * normal;
        p = position;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.);
      }`,
    fragmentShader:`
      uniform mat3 normalMatrix;
      varying vec3 n, p;
      void main(){
        vec3 N = normalize(n);
        float face = abs(dot(N,normalize(normalMatrix[2])));
        float a = atan(p.y,p.x);
        vec3 r = reflect(vec3(0.,0.,-1.),N);
        float u = atan(r.x,r.z)+r.y*.65;
        float wall = .46+.26*cos(3.*u)+.17*sin(6.*u)+.14*cos(11.*u);
        float angle = a + atan(normalMatrix[0].y,normalMatrix[0].x);
        float disk = .64+.23*sin(2.*angle+.7)+.09*cos(6.*angle)+.045*sin(10.*angle);
        float brush = mix(p.z,length(p.xy),step(.8,face));
        float grain = fract(sin(floor(brush*430.)*.124)*4375.);
        float v = mix(wall,disk,smoothstep(.88,.999,face))+.09*(grain-.5);
        v += .24*pow(1.-abs(N.z),4.);
        v *= .76+.24*smoothstep(.98,1.58,length(p.xy));
        gl_FragColor = vec4(vec3(.94,.99,1.06)*v+vec3(.01,.02,.05),1.);
      }`
  });
  const tau = Math.PI*2;
  function ring(radius,bore,depth,holes,offset) {
    const shape = new T.Shape();
    shape.absarc(0,0,radius,0,tau,false);
    function cut(x,y,r) {
      const path = new T.Path();
      if (x === 0 && y === 0) {
        path.absarc(x,y,r,0,tau,true);
      } else {
        // Small bolt holes need fewer segments than the central bore.
        path.moveTo(x+r,y);
        for(let i=1;i<24;i++){
          const a=-tau*i/24;
          path.lineTo(x+r*Math.cos(a),y+r*Math.sin(a));
        }
        path.closePath();
      }
      shape.holes.push(path);
    }
    cut(0,0,bore);
    for(let i=0;i<holes;i++){
      const a = i*tau/holes;
      cut(1.63*Math.cos(a),1.63*Math.sin(a),.128);
    }
    const geometry = new T.ExtrudeGeometry(shape,{
      depth,curveSegments:holes?64:100,bevelSegments:3,bevelThickness:.026,bevelSize:.026
    });
    geometry.translate(0,0,-depth/2);
    const mesh = new T.Mesh(geometry,metal);
    mesh.userData.offset = offset;
    stack.add(mesh);
  }
  ring(2,.97,.45,10,-.53);
  ring(1.45,.97,.34,0,-.07);
  ring(1.89,.97,.2,10,.27);
  ring(1.32,.97,.33,0,.61);

  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let visible=false, frame=0, turn=0, drag=null, x=0,y=0, spread=0;
  let rx=reduced.matches ? .61 : .3, ry=reduced.matches ? -.64 : -1.15, rz=0;
  function draw(){
    frame=0;
    const ease = reduced.matches ? 1 : .095;
    const open = toggle.getAttribute('aria-pressed')==='true';
    const target = open ? 1 : 0;
    const delta = [x*.48-.64-ry,y*.4+.61-rx,turn-rz,target-spread];
    ry+=delta[0]*ease;
    rx+=delta[1]*ease;
    rz+=delta[2]*ease;
    spread+=delta[3]*ease;
    stack.rotation.set(rx,ry,rz);
    stack.children.forEach(part=>{
      part.position.z=part.userData.offset*(1+spread*1.35);
    });
    renderer.render(scene,camera);
    host.querySelector('img').hidden=true;
    toggle.hidden=false;
    if(!reduced.matches && delta.some(d=>Math.abs(d)>.001)) request();
  }
  function request(){
    if(visible && !frame) frame=requestAnimationFrame(draw);
  }
  new ResizeObserver(()=>{
    const size=Math.min(1440,Math.round(host.clientWidth*Math.min(devicePixelRatio,2)));
    renderer.setSize(size,size,false);
    renderer.setViewport(0,0,size,size);
    request();
  }).observe(host);
  new IntersectionObserver(([entry])=>{
    visible=entry.isIntersecting;
    request();
  }).observe(host);
  canvas.addEventListener('pointerdown',e=>{
    drag=e.clientX;
    canvas.setPointerCapture(e.pointerId);
  });
  canvas.addEventListener('lostpointercapture',()=>drag=null);
  canvas.addEventListener('pointermove',e=>{
    if(drag!==null){
      turn+=(e.clientX-drag)*.014;
      drag=e.clientX;
    }
    if(!reduced.matches){
      x=e.offsetX/canvas.clientWidth-.5;
      y=e.offsetY/canvas.clientHeight-.5;
    }
    request();
  });
  canvas.addEventListener('pointerleave',()=>{x=y=0;request()});
  toggle.addEventListener('click',()=>{
    toggle.setAttribute('aria-pressed',String(toggle.getAttribute('aria-pressed')!=='true'));
    request();
  });
  host.append(canvas);
}
