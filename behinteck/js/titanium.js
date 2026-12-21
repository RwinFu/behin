const stage = document.querySelector('.ti-stage');
const pin = stage.querySelector('.ti-pin');
const host = stage.querySelector('.ti-object');
const poster = host.querySelector('img');
const caption = stage.querySelector('.ti-caption');
const nav = stage.querySelector('.ti-nav');
const steps = stage.querySelector('.ti-steps');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const products = [
  ['شمش','Ingot','M2 9l5-4 13 2 2 8-5 4-15-3z M2 9l14 3 4-5 M16 12l1 7',
    [['INGOT-001','شمش تیتانیوم','Titanium ingot']]],
  ['میلگرد','Bars','M4 13l10-9c4-3 9 2 6 6L10 20 M4 13a4.6 4.6 0 1 0 6 7 4.6 4.6 0 1 0-6-7',
    [['BAR-001','میلگرد صیقلی','Polished bars']]],
  ['ورق','Sheet','M2 8l12-5 8 4-12 6z M2 12l8 5 12-6 M2 16l8 5 12-6',
    [['SHEET-001','ورق','Sheet'],['PLATE-001','پلیت','Plate']]],
  ['لوله','Tube','M4 13l10-9c4-3 9 2 6 6L10 20 M4 13a4.6 4.6 0 1 0 6 7 4.6 4.6 0 1 0-6-7 M5 16a2 2 0 1 0 4 0 2 2 0 1 0-4 0',
    [['PIPE-001','لوله','Pipe'],['TUBE-001','تیوب','Tube']]],
  ['سیم','Wire','M5 6a7 2.5 0 1 0 14 0 7 2.5 0 1 0-14 0 M7 8v9 M17 8v9 M7 11q5 2 10 0 M7 14q5 2 10 0 M5 18q7 5 14 0',
    [['WIRE-001','سیم تیتانیومی','Titanium wire']]],
  ['فورج','Forged','M2 10a10 5 0 1 0 20 0 10 5 0 1 0-20 0 M2 10v5a10 5 0 0 0 20 0v-5 M7 10a5 2 0 1 0 10 0 5 2 0 1 0-10 0',
    [['FORG-001','رینگ','Ring'],['FORG-002','دیسک فورج','Forged disc']]]
];
const last = products.length - 1;
const clamp = (x, max) => Math.min(max, Math.max(0,x));
let draw, selected = -1, progress = 0, target = 0, visible = true;
let frame = 0, start = 0, distance = 0, yaw = 0, pitch = 0, light = 0;
let drag = null, turn = 0, settleTimer, previousFrame, introEnd = 0;

function show(index){
  if(index === selected) return;
  selected = index;
  const lang = document.documentElement.lang === 'fa' ? 1 : 2;
  const names = products[index][3];
  poster.alt = names.map(item=>item[lang]).join(' / ');
  if(!draw) poster.src = index ? 'images/ti-form-'+index+'.webp' : 'images/ti-render.png?v=journey1';
  caption.replaceChildren();
  const counter = document.createElement('span');
  counter.dir = 'ltr';
  counter.textContent = '0'+(index+1)+' / 06';
  caption.append(counter);
  for(const item of names){
    const link = document.createElement('a');
    link.href = 'product.html?id=TI-'+item[0];
    link.textContent = item[lang];
    caption.append(link);
  }
  Array.from(steps.children).forEach((el,i)=>el.setAttribute('aria-pressed',String(i===index)));
}

function update(time){
  frame=0;
  if(!visible) return;
  const diff=target-progress;
  const dt=previousFrame ? Math.min(time-previousFrame,80) : 16;
  previousFrame=time;
  progress=Math.abs(diff)<.002 || reduced.matches ? target : progress+diff*(1-Math.exp(-dt/92));
  show(Math.round(progress));
  const intro=reduced.matches ? 0 : clamp((introEnd-time)/1150,1)**2;
  if(draw){
    draw(progress,turn+yaw+.32*intro,pitch+.09*intro,light-.55*intro);
    poster.hidden=true;
  }
  if(progress!==target || intro) request();
  else previousFrame=0;
}
function request(){
  if(!frame && visible) frame=requestAnimationFrame(update);
}
function scroll(){
  if(!distance || !visible) return;
  const next=clamp((scrollY-start)/distance*last,last);
  if(next===target) return;
  target=next;
  // Finish the reveal without taking control of the visitor's scroll position.
  clearTimeout(settleTimer);
  settleTimer=setTimeout(()=>{
    target=Math.round(target);
    request();
  },160);
  request();
}
function measure(){
  if(reduced.matches){
    clearTimeout(settleTimer);
    target=Math.round(target);
  }
  nav.querySelector('.ti-foot span').hidden=reduced.matches;
  const top=Math.min(stage.offsetTop,innerHeight-pin.offsetHeight);
  pin.style.setProperty('--pin',top+'px');
  start=stage.getBoundingClientRect().top+scrollY-top;
  distance=reduced.matches ? 0 : stage.clientHeight-pin.offsetHeight;
  scroll();
  request();
}
function choose(i){
  if(!distance){
    target=i;
    request();
    return;
  }
  const y=start+distance*i/last;
  if(window.BEHINTECK_LENIS) window.BEHINTECK_LENIS.scrollTo(y,{duration:.72});
  else window.scrollTo({top:y,behavior:'smooth'});
}

function init(){
  const fa=document.documentElement.lang==='fa';
  for(const [i,product] of products.entries()){
    const button=document.createElement('button');
    button.type='button';
    button.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" aria-hidden="true"><path d="'+product[2]+'"/></svg>';
    button.append(product[fa?0:1]);
    button.onclick=()=>choose(i);
    steps.append(button);
  }
  nav.hidden=false;
  stage.classList.add('is-ready');
  show(0);
  measure();
  const size=new ResizeObserver(measure);
  size.observe(pin);
  size.observe(stage);
  new IntersectionObserver(([entry])=>{
    visible=entry.isIntersecting;
    stage.classList.toggle('in-frame',visible);
    if(visible){scroll();request();}
  }).observe(pin);
  addEventListener('scroll',scroll,{passive:true});
  addEventListener('resize',measure);
  reduced.addEventListener('change',measure);
  loadModel().catch(()=>{draw=null;poster.hidden=false;});
}

async function loadModel(){
  const canvas=document.createElement('canvas');
  const context=canvas.getContext('webgl2',{alpha:true,antialias:true});
  if(!context) return;
  const {studio}=await import('./titanium-studio.js?v=journey1');
  draw=studio(canvas,context);
  canvas.setAttribute('aria-hidden','true');
  canvas.addEventListener('webglcontextlost',()=>{
    draw=null;
    canvas.remove();
    poster.hidden=false;
    selected=-1;
    show(Math.round(progress));
  });
  canvas.onpointerdown=e=>{
    drag=[e.clientX,turn];
    canvas.setPointerCapture(e.pointerId);
  };
  canvas.onlostpointercapture=()=>{drag=null};
  canvas.onpointermove=e=>{
    if(drag) turn=drag[1]+(e.clientX-drag[0])*.009;
    if(!reduced.matches && e.pointerType==='mouse'){
      light=(e.offsetX/canvas.clientWidth-.5)*.8;
      yaw=light*.34;
      pitch=(e.offsetY/canvas.clientHeight-.5)*.34;
    }
    request();
  };
  canvas.onpointerleave=()=>{yaw=pitch=light=0;request()};
  host.append(canvas);
  if(!reduced.matches && visible && !progress) introEnd=performance.now()+1150;
  request();
}
document.addEventListener('DOMContentLoaded',init,{once:true});
