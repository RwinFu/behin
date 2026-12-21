document.addEventListener('DOMContentLoaded', () => {
  const section = document.querySelector('#applications');
  const get = selector => section.querySelector(selector);
  const t = (fa,en) => document.documentElement.lang === 'fa' ? fa : en;
  const items = [
    {
      id:'TI-FORG-002', tab:t('کمپرسور','Compressor'),
      title:t('روتور کمپرسور','Compressor rotor'),
      link:t('مشخصات دیسک فورج','Forged disc details'),
      order:t('گرید آلیاژ، قطر و ضخامت دیسک، تلرانس و مقدار اضافه‌تراش','Alloy grade, disc diameter and thickness, tolerances and machining allowance'),
      pins:[[56,49],[29,20],[79,72]],
      parts:[
        [t('دیسک','Disc'),t('دیسک، گشتاور محور را به پره‌ها منتقل می‌کند. در طبقات خنک‌تر کمپرسور، نسبت بالای استحکام به وزن تیتانیوم به کاهش جرم روتور کمک می‌کند.',
          'The disc transfers loads between the blades and shaft. In cooler compressor stages, titanium’s strength-to-weight ratio helps reduce rotor mass.')],
        [t('پره‌ها','Blades'),t('پره‌های متحرک به هوا انرژی می‌دهند. سبک‌تر شدن پره در سرعت و شعاع یکسان، بار گریز از مرکز وارد بر محل اتصال به دیسک را کم می‌کند.',
          'Rotating blades add energy to the air. At the same speed and radius, a lighter blade reduces the centrifugal load at its attachment to the disc.')],
        [t('مخروط','Nose cone'),t('مخروط جلوی محور، هوا را به سمت پره‌ها هدایت می‌کند. در نمای بسته می‌توانید مسیر ورود هوا در اطراف مرکز روتور را ببینید.',
          'The nose cone guides incoming air around the shaft and toward the blades. Assemble the rotor to see how its profile meets the centre of the disc.')]
      ]
    },
    {
      id:'TI-POW-001', tab:t('پزشکی','Medical'),
      title:t('مفصل مصنوعی لگن','Hip replacement'),
      link:t('مشخصات پودر تیتانیوم','Titanium powder details'),
      order:t('گرید پودر، بازهٔ اندازهٔ ذرات، روش چاپ و الزامات ردیابی بچ تولید','Powder grade, particle size range, printing process and lot traceability requirements'),
      pins:[[20,17],[48,68],[75,60]],
      parts:[
        [t('کاسه','Shell'),t('در این مدل، پوستهٔ بیرونی از آلیاژ تیتانیوم است. با چاپ سه‌بعدی پودر می‌توان سطحی متخلخل ساخت که به رشد استخوان در منافذ کمک کند.',
          'The outer shell in this model is titanium alloy. A powder-based printing process can create a porous surface that supports bone ingrowth.')],
        [t('آستر','Liner'),t('آستر داخل کاسهٔ تیتانیومی می‌نشیند و سطح تماس با سر مفصل را می‌سازد. در این نمونه، آستر از پلی‌اتیلن است.',
          'The liner fits inside the titanium shell and forms the bearing surface for the head. This example uses a polyethylene liner.')],
        [t('سر مفصل','Head'),t('سر سرامیکی داخل آستر حرکت می‌کند. سوراخ روی سر مفصل محل اتصال به ساقهٔ ران است که برای وضوح بیشتر در مدل دیده نمی‌شود.',
          'The ceramic head moves against the liner. Its tapered opening connects to a femoral stem, omitted here for clarity.')]
      ]
    },
    {
      id:'TI-FAST-001', tab:t('خودرو','Automotive'),
      title:t('اتصال کمک‌فنر','Shock absorber joint'),
      link:t('مشخصات پیچ تیتانیومی','Titanium bolt details'),
      order:t('قطر و گام رزوه، طول پیچ، نوع سر، گرید و الزامات آزمون مکانیکی','Thread diameter and pitch, length, head style, grade and mechanical test requirements'),
      pins:[[78,86],[43,45],[14,63]],
      parts:[
        [t('پیچ','Bolt'),t('پیچ از بوش کمک‌فنر عبور می‌کند. در تعلیق خودروهای مسابقه‌ای، استفاده از پیچ تیتانیومی می‌تواند وزن اتصال را کم کند. بار و عمر خستگی باید جداگانه بررسی شوند.',
          'The bolt passes through the shock bushing. Titanium can reduce joint mass in racing suspensions. Load and fatigue life require separate checks.')],
        [t('کمک‌فنر','Damper'),t('فنر وزن خودرو را تحمل می‌کند و کمک‌فنر نوسان را میرا می‌کند. در پایین مجموعه، بوش بین بدنه و پیچ قرار دارد. برای وضوح، پایهٔ شاسی حذف شده است.',
          'The spring supports the load and the damper controls oscillation. The lower bushing sits around the bolt. The chassis bracket is omitted for clarity.')],
        [t('مهره','Nut'),t('مهره اتصال را محکم نگه می‌دارد. برای رزوه‌های تیتانیومی، سازگاری جنس مهره و پیچ و روش جلوگیری از گیرپاژ رزوه را بررسی کنید.',
          'The nut clamps the joint. For titanium threads, check the material pairing and the specified method for preventing thread galling.'),{
            id:'TI-FAST-002', link:t('مشخصات مهره تیتانیومی','Titanium nut details'),
            order:t('قطر و گام رزوه، عرض آچارخور، ارتفاع، گرید و پرداخت سطح','Thread diameter and pitch, width across flats, height, grade and finish')
          }]
      ]
    }
  ];
  const image=get('img'),canvas=get('canvas'),range=get('input');
  const pins=get('.app-pins'), reset=get('.app-reset'), toggle=get('.app-toggle');
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const clamp=(n,min,max)=>Math.max(min,Math.min(max,n));
  let index=0, selected=-1, progress=1, yaw=0, tilt=0;
  let draw, frame, drag, visible=false, touched=false, started=false;
  get('h2').textContent=t('تیتانیوم در عمل','Titanium in action');
  get('.app-order strong').textContent=t('برای استعلام آماده کنید','What to include in a quote request');
  range.setAttribute('aria-label',t('فاصلهٔ بین قطعات','Separation between parts'));
  reset.title=t('بازنشانی زاویهٔ دید','Reset viewing angle');
  reset.setAttribute('aria-label',reset.title);

  function button(parent,label,click){
    const b=document.createElement('button');
    b.type='button';
    b.textContent=label;
    b.onclick=click;
    get(parent).append(b);
    return b;
  }
  const tabs=items.map((item,i)=>button('.app-options',item.tab,()=>select(i)));
  const parts=items[0].parts.map((_,i)=>{
    const choose=()=>focusPart(i);
    const pin=button('.app-pins','',choose);
    const part=button('.app-parts','',choose);
    const name=document.createElement('span');
    const number=String(i+1);
    pin.innerHTML='<span>'+number+'</span>';
    part.innerHTML='<b>'+number+'</b>';
    part.append(name);
    return {pin,part,name};
  });

  function animateText(el){
    if(reduced.matches) return;
    el.getAnimations().forEach(a=>a.cancel());
    el.animate([{opacity:.25,transform:'translateY(8px)'},{opacity:1,transform:'none'}],
      {duration:320,easing:'ease-out'});
  }
  function showPart(i,inspect=false){
    selected=inspect?i:-1;
    const item=items[index];
    const product=item.parts[i][2] || item;
    get('small').textContent='0'+(index+1)+' / 03    ·    '+product.id;
    get('.app-order div').textContent=product.order;
    get('.app-info a').href='product.html?id='+product.id;
    get('.app-info a span').textContent=product.link;
    parts.forEach(({pin,part,name},k)=>{
      name.textContent=item.parts[k][0];
      pin.setAttribute('aria-label',name.textContent);
      for(const b of [pin,part]) b.setAttribute('aria-pressed',String(i===k));
    });
    get('.app-info p').textContent=item.parts[i][1];
    animateText(get('.app-info p'));
  }

  function paint(){
    let points=items[index].pins;
    if(draw){
      points=draw.render(index,progress,yaw,tilt,selected);
    }else{
      const src='images/action-'+index+'-'+Math.round(progress)+'.webp';
      if(image.getAttribute('src')!==src) image.src=src;
    }
    pins.hidden=progress<.8;
    if(!pins.hidden) points.forEach(([x,y],i)=>{
      parts[i].pin.style.left=clamp(x,7,93)+'%';
      parts[i].pin.style.top=clamp(y,11,89)+'%';
    });
    range.value=Math.round(progress*100);
    const label=progress>=.5?t('مونتاژ','Assemble'):t('تفکیک','Separate');
    if(toggle.lastElementChild.textContent!==label) toggle.lastElementChild.textContent=label;
  }
  function stop(){
    cancelAnimationFrame(frame);
    frame=0;
  }
  function move(to, angle, elevation, duration){
    stop();
    const from=progress, a=yaw, b=tilt;
    let start;
    function tick(now){
      start??=now;
      const u=reduced.matches || !draw || !visible ? 1 : Math.min(1,(now-start)/duration);
      const f=u*u*(3-2*u);
      progress=from+(to-from)*f;
      yaw=a+(angle-a)*f;
      tilt=b+(elevation-b)*f;
      paint();
      frame=u<1?requestAnimationFrame(tick):0;
    }
    tick(performance.now());
  }
  function openScene(){
    progress=0;
    yaw=.26;tilt=.08;
    move(1,0,0,2550);
  }
  function focusPart(i){
    touched=true;
    showPart(i,true);
    move(1,[0,-.17,.19][i],[.045,-.065,.07][i],progress<.8?1150:520);
  }
  function select(i,initial=false){
    if(!initial&&i===index) return;
    stop();
    index=i;
    const item=items[i];
    tabs.forEach((tab,k)=>tab.setAttribute('aria-pressed',String(k===i)));
    get('h3').textContent=image.alt=item.title;
    showPart(0);
    if(!initial){
      touched=true;
      animateText(get('.app-info'));
    }
    if(draw && visible && !initial) openScene();
    else {progress=1;yaw=tilt=0;paint();}
  }
  toggle.onclick=()=>{
    touched=true;
    selected=-1;
    move(progress>=.5?0:1,0,0,1450);
  };
  reset.onclick=()=>{touched=true;selected=-1;move(progress,0,0,460)};
  range.oninput=()=>{
    touched=true;stop();
    selected=-1;
    progress=Number(range.value)/100;
    paint();
  };
  canvas.onpointerdown=e=>{
    if(!e.isPrimary) return;
    drag=[e.clientX,e.clientY,yaw,tilt];
    canvas.setPointerCapture(e.pointerId);
  };
  canvas.onlostpointercapture=()=>{drag=null};
  canvas.onpointerup=e=>{
    if(!draw || !drag || !e.isPrimary || Math.hypot(e.clientX-drag[0],e.clientY-drag[1])>5) return;
    const hit=draw.pick(index,e.offsetX/canvas.clientWidth,e.offsetY/canvas.clientHeight);
    if(hit!==undefined) focusPart(hit);
  };
  canvas.onpointermove=e=>{
    if(!drag||!e.isPrimary) return;
    if(!drag[4]){
      const dx=Math.abs(e.clientX-drag[0]),dy=Math.abs(e.clientY-drag[1]);
      if(Math.max(dx,dy)<5 || (e.pointerType==='touch' && dy>dx)) return;
      drag[4]=true;
      touched=true;stop();
    }
    yaw=clamp(drag[2]-(e.clientX-drag[0])*.009,-.86,.74);
    tilt=clamp(drag[3]+(e.clientY-drag[1])*.006,-.28,.28);
    if(!frame) frame=requestAnimationFrame(()=>{frame=0;paint()});
  };

  function mode(renderer){
    draw=renderer;
    canvas.hidden=range.hidden=reset.hidden=!draw;
    image.hidden=!!draw;
    get('.app-tip').textContent=draw
      ? t('برای چرخاندن مدل بکشید. برای بررسی هر قطعه روی آن بزنید.','Drag to rotate. Select a part to inspect it.')
      : t('برای شناخت قطعات روی شماره‌ها بزنید.','Select a number to explore each part.');
  }
  function intro(){
    if(!visible || !draw || started || touched || reduced.matches) return;
    started=true;
    openScene();
  }
  function fallback(){
    stop();mode(null);
    progress=1;paint();
  }
  async function load(){
    const context=canvas.getContext('webgl2',{alpha:true,antialias:true});
    if(!context) return;
    const {createActionStudio}=await import('./action-studio.js?v=explore1');
    mode(createActionStudio(canvas,context));
    paint();intro();
  }
  canvas.addEventListener('webglcontextlost',fallback);
  section.hidden=false;
  mode(null);
  select(0,true);
  new ResizeObserver(()=>{if(visible) paint()}).observe(get('.app-stage'));
  new IntersectionObserver(([entry],observer)=>{
    if(!entry.isIntersecting) return;
    observer.disconnect();
    load().catch(fallback);
  },{rootMargin:'320px'}).observe(section);
  new IntersectionObserver(([entry])=>{
    visible=entry.isIntersecting && entry.intersectionRatio>=.48;
    section.classList.toggle('in-view',visible);
    if(visible){paint();intro()}
  },{threshold:.48}).observe(get('.app-stage'));
});
