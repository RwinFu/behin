document.addEventListener('DOMContentLoaded',()=>{
  const fa=document.documentElement.lang==='fa';
  const t=(a,b)=>fa?a:b;
  const scenes={
    'IND-006':[0,t('ایمپلنت دندان','Dental implant'),[
      [0,t('پایه','Fixture'),t('پایهٔ رزوه‌دار تیتانیومی در حفرهٔ آماده‌شده در استخوان فک قرار می‌گیرد. این مدل شماتیک است و زمان ترمیم را نشان نمی‌دهد.','The threaded titanium fixture seats in a prepared socket in the jaw. This schematic omits the healing period.')],
      [.49,t('رابط','Abutment'),t('پس از جوش‌خوردن استخوان به سطح ایمپلنت، رابط روی پایه قرار می‌گیرد و تکیه‌گاه روکش را می‌سازد.','After integration with the bone, the abutment connects the implant to the crown.')],
      [.71,t('روکش','Crown'),t('روکش روی رابط می‌نشیند. در این برش، مسیر انتقال نیروی جویدن از روکش به پایه و استخوان دیده می‌شود.','The crown seats on the abutment. Chewing loads pass through the fixture into the surrounding bone.')]
    ]],
    'IND-013':[1,t('مبدل حرارتی آب‌شیرین‌کن','Desalination heat exchanger'),[
      [0,t('لوله‌ها','Tubes'),t('در آب‌شیرین‌کن حرارتی، لوله‌های تیتانیومی از سوراخ‌های صفحات نگهدارنده عبور می‌کنند. تیتانیوم در برابر خوردگی آب دریا مقاوم است.','Titanium tubes slide into the tube sheets of a thermal desalination unit. Titanium resists seawater corrosion.')],
      [.42,t('جریان آب','Flow'),t('ذرات آبی مسیر آب دریا را داخل لوله‌ها نشان می‌دهند. سیال سمت بیرونی لوله‌ها در این برش حذف شده است.','Blue particles trace seawater inside the tubes. The fluid outside the tubes is omitted for clarity.')],
      [.69,t('انتقال گرما','Heat'),t('گرما از دیوارهٔ نازک لوله عبور می‌کند و دو سیال از هم جدا می‌مانند. در نمای نزدیک، بخشی از دیوارهٔ لولهٔ مرکزی برداشته شده است.','Heat crosses the thin wall while the fluids remain separate. The central tube is cut away to reveal the flow.')]
    ]],
    'IND-008':[2,t('تراش محور تیتانیومی','Turning a titanium shaft'),[
      [0,t('مهار قطعه','Clamping'),t('سه‌نظام، میلگرد تیتانیومی را نگه می‌دارد و می‌چرخاند. نوک ابزار به سطح قطعه نزدیک می‌شود.','The chuck grips and rotates the titanium bar as the cutting insert approaches.')],
      [.23,t('براده‌برداری','Turning'),t('لبهٔ ابزار در امتداد محور پیش می‌رود. با جدا شدن براده، قطر بخش تراش‌خورده کمتر می‌شود.','The tool feeds along the axis, removing material and reducing the diameter.')],
      [.79,t('محور نهایی','Shaft'),t('با عقب رفتن ابزار، پلهٔ روی محور نمایان می‌شود. این سطح می‌تواند محل قرارگیری یک یاتاقان باشد.','The tool retracts, revealing a stepped shaft with a possible bearing seat.')]
    ]],
    'IND-019':[3,t('نمای تیتانیومی ساختمان','Titanium façade'),[
      [0,t('زیرسازی','Frame'),t('ریل‌های عمودی محل تکیه‌گاه پنل‌ها را مشخص می‌کنند. پنل‌ها از سازه فاصله دارند تا شکل اتصال دیده شود.','Vertical rails support the cladding. The panels start away from the structure to reveal their edges.')],
      [.29,t('نصب پنل','Fitting'),t('پنل‌های سبک تیتانیومی با لبه‌های برگشته روی ریل‌ها می‌نشینند. درز بین پنل‌ها برای حرکت حرارتی فضا می‌گذارد.','Lightweight folded titanium panels seat on the rails. Joints allow room for thermal movement.')],
      [.8,t('نمای نهایی','Finish'),t('مدل را بچرخانید تا تغییر بازتاب نور روی پنل‌ها را ببینید. مقاومت به خوردگی از دلایل انتخاب تیتانیوم برای نمای بیرونی است.','Drag to see light move across the panels. Corrosion resistance makes titanium useful for exterior cladding.')]
    ]]
  };
  if(!window.HTMLDialogElement) return;
  const dialog=document.createElement('dialog');
  dialog.id='industry-player';
  dialog.setAttribute('aria-labelledby','ip-name');
  dialog.setAttribute('data-lenis-prevent','');
  dialog.innerHTML=`
    <div class="ip-top"><h2 id="ip-name"></h2><button aria-label="${t('بستن','Close')}">✕</button></div>
    <div class="ip-layout">
      <div>
        <div class="ip-scene"><canvas></canvas><span></span>
          <div class="ip-zoom" dir="ltr">
            <button type="button" aria-label="${t('کوچک‌نمایی','Zoom out')}">−</button>
            <button type="button" aria-label="${t('بازنشانی زاویه و اندازه','Reset view')}">1×</button>
            <button type="button" aria-label="${t('بزرگ‌نمایی','Zoom in')}">+</button>
          </div></div>
        <div class="ip-controls"><button></button>
          <input type="range" min="0" max="1000" value="0" aria-label="${t('زمان نمایش','Timeline')}"/>
          <output></output>
        </div>
      </div>
      <div class="ip-copy"><div class="ip-steps"></div><p aria-live="polite"></p><a></a></div>
    </div>`;
  document.body.append(dialog);
  const get=sel=>dialog.querySelector(sel);
  const canvas=get('canvas'), play=get('.ip-controls button'), slider=get('input');
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const still=document.createElement('img');
  let draw,loading,scene,p=0,yaw=0,tilt=0,drag,frame,last,playing=false,step=-1;
  const duration=12000;
  let zoom=1;
  const [out,reset,into]=dialog.querySelectorAll('.ip-zoom button');
  function changeZoom(value){
    zoom=Math.max(1,Math.min(2,value));
    out.disabled=zoom===1;
    into.disabled=zoom===2;
    reset.textContent=zoom+'×';
    still.style.transform='scale('+zoom+')';
    paint();
  }
  out.onclick=()=>changeZoom(zoom-.25);
  into.onclick=()=>changeZoom(zoom+.25);
  reset.onclick=()=>{yaw=tilt=0;changeZoom(1)};
  canvas.addEventListener('wheel',e=>{
    if(!e.deltaY||e.ctrlKey) return;
    e.preventDefault();
    changeZoom(zoom-.25*Math.sign(e.deltaY));
  },{passive:false});
  function paint(){
    if(!dialog.open || !draw) return;
    draw(scene[0],p,yaw,tilt,zoom);
    const current=p>=scene[2][2][0]?2:p>=scene[2][1][0]?1:0;
    if(step!==current){
      step=current;
      get('p').textContent=scene[2][step][2];
      [...get('.ip-steps').children].forEach((el,i)=>el.setAttribute('aria-pressed',String(i===step)));
    }
    slider.value=Math.round(p*1000);
    get('output').textContent=Math.round(p*100)+'%';
  }
  function tick(now){
    if(!playing || !dialog.open) return;
    p=Math.min(1,p+Math.min(500,now-last)/duration);
    last=now;
    paint();
    if(p===1) setPlay(false);
    else frame=requestAnimationFrame(tick);
  }
  function setPlay(active){
    cancelAnimationFrame(frame);
    playing=active;
    play.textContent=active?'Ⅱ':p===1?'↻':'▶';
    play.setAttribute('aria-label',active?t('مکث','Pause'):p===1?t('پخش مجدد','Replay'):t('پخش','Play'));
    if(active){
      if(p===1) p=0;
      last=performance.now();
      frame=requestAnimationFrame(tick);
    }
  }
  function frameURL(id,n){
    return 'images/assembly/'+id+'-'+n+'.webp?v='+(id===2?'lathe5':'2');
  }
  function fallback(){
    useFrames=true;
    canvas.replaceWith(still);
    get('.ip-scene span').textContent=t('نمای مرحله‌ای','Step view');
    draw=(id,progress)=>{
      const n=Math.round(progress*12);
      const path=frameURL(id,n);
      if(still.getAttribute('src')!==path) still.src=path;
      still.alt=scene[1];
    };
  }
  async function init(){
    const context=canvas.getContext('webgl2',{alpha:true,antialias:true});
    if(!context) return fallback();
    try{
      get('.ip-scene span').textContent=t('در حال آماده‌سازی مدل…','Preparing model…');
      const {createViewer}=await import('./assemblies.js?v=lathe5');
      draw=createViewer(canvas,context);
      get('.ip-scene span').textContent=t('برای چرخاندن مدل بکشید','Drag to rotate');
    }catch{fallback()}
  }
  canvas.addEventListener('webglcontextlost',()=>{fallback();paint()});
  canvas.onpointerdown=e=>{
    drag=[e.clientX,e.clientY,yaw,tilt];
    canvas.setPointerCapture(e.pointerId);
  };
  canvas.onlostpointercapture=()=>drag=null;
  canvas.onpointermove=e=>{
    if(!drag) return;
    const limit=[.52,1.55,.76,.62][scene[0]];
    yaw=Math.max(-limit,Math.min(limit,drag[2]+(drag[0]-e.clientX)*.009));
    tilt=Math.max(-.34,Math.min(.34,drag[3]+(e.clientY-drag[1])*.006));
    paint();
  };
  play.onclick=()=>setPlay(!playing);
  slider.oninput=()=>{p=+slider.value/1000;setPlay(false);paint()};
  get('.ip-top button').onclick=()=>dialog.close();
  dialog.onclick=e=>{if(e.target===dialog) dialog.close()};
  dialog.onclose=()=>{setPlay(false);drag=null;syncPreviews()};
  document.addEventListener('visibilitychange',()=>{if(document.hidden) setPlay(false)});
  new ResizeObserver(paint).observe(get('.ip-scene'));
  // Share the viewer with the cards, drawing at most one small preview per frame.
  const previews=[];
  let useFrames=false, paused=reduced.matches, raf=0, cursor=0, slowFrames=0;
  const toggle=document.createElement('button');
  toggle.className='ip-toggle';
  toggle.type='button';
  document.querySelector('#industriesHome .fam-grid').after(toggle);
  function syncPreviews(){
    cancelAnimationFrame(raf);
    toggle.textContent=paused?t('پخش پیش‌نمایش‌ها','Play previews'):t('مکث پیش‌نمایش‌ها','Pause previews');
    previews.forEach(entry=>entry.last=0);
    if(paused || document.hidden || dialog.open || !previews.some(entry=>entry.visible)) return;
    loading??=init();
    raf=requestAnimationFrame(advance);
  }
  function advance(now){
    if(paused || document.hidden || dialog.open) return;
    raf=requestAnimationFrame(advance);
    if(!draw) return;
    for(let i=0;i<previews.length;i++){
      const entry=previews[cursor++ % previews.length];
      if(!entry.visible || now-entry.last<45) continue;
      if(entry.last) entry.time=(entry.time+Math.min(now-entry.last,350))%10500;
      entry.last=now;
      const progress=Math.min(1,entry.time/9200);
      const {id,ctx,holder}=entry;
      if(useFrames){
        const n=Math.round(progress*12);
        const img=entry.frames[n]??=new Image();
        if(!img.src) img.src=frameURL(id,n);
        if(!img.complete || !img.naturalWidth) continue;
        ctx.clearRect(0,0,400,300);
        ctx.drawImage(img,-55,0,510,300);
      }else{
        const before=performance.now();
        draw(id,progress,0,0,1,true);
        ctx.clearRect(0,0,400,300);
        ctx.drawImage(canvas,0,0,400,300);
        // Keep scrolling responsive on software renderers. The dialog stays interactive.
        if(performance.now()-before>110 && ++slowFrames>=2) useFrames=true;
      }
      holder.classList.add('ready');
      holder.style.setProperty('--elapsed',progress);
      break;
    }
  }
  toggle.onclick=()=>{paused=!paused;syncPreviews()};
  reduced.addEventListener('change',()=>{paused=reduced.matches;syncPreviews()});
  document.addEventListener('visibilitychange',syncPreviews);
  const observer=new IntersectionObserver(entries=>{
    for(const entry of entries){
      const preview=previews.find(v=>v.holder===entry.target);
      preview.visible=entry.intersectionRatio>=.3;
    }
    syncPreviews();
  },{threshold:[0,.3]});
  for(const card of document.querySelectorAll('#industriesHome .fam-card')){
    const item=scenes[new URL(card.href).searchParams.get('id')];
    if(!item) continue;
    const badge=document.createElement('span');
    badge.className='scene-badge';
    badge.textContent=t('نمای بزرگ ↗','Expand ↗');
    const photo=card.querySelector('img');
    const holder=document.createElement('span');
    holder.className='ip-thumb';
    const thumb=document.createElement('canvas');
    thumb.width=400;
    thumb.height=300;
    thumb.setAttribute('aria-hidden','true');
    photo.before(holder);
    holder.append(photo,thumb);
    previews.push({holder,id:item[0],ctx:thumb.getContext('2d'),frames:[],time:0,last:0,visible:false});
    observer.observe(holder);
    card.append(badge);
    card.setAttribute('aria-haspopup','dialog');
    card.addEventListener('click',async e=>{
      if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey) return;
      e.preventDefault();
      scene=item;
      p=yaw=tilt=0;step=-1;
      get('h2').textContent=item[1];
      canvas.setAttribute('aria-label',item[1]);
      get('a').href=card.href;
      get('a').textContent=t('مشاهدهٔ صفحهٔ صنعت ←','Industry details →');
      get('.ip-steps').replaceChildren(...item[2].map(([start,label],i)=>{
        const btn=document.createElement('button');
        btn.innerHTML='<b>0'+(i+1)+'</b>'+label;
        btn.onclick=()=>{
          p=reduced.matches?(item[2][i+1]?.[0]??1)-.001:start;
          setPlay(!reduced.matches);
          paint();
        };
        return btn;
      }));
      get('p').textContent=item[2][0][2];
      changeZoom(1);
      dialog.dataset.industry=String(item[0]);
      dialog.showModal();
      syncPreviews();
      loading??=init();
      await loading;
      if(!dialog.open || scene!==item) return;
      paint();setPlay(!reduced.matches);
    });
  }
});
