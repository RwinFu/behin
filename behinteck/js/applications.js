document.addEventListener('DOMContentLoaded', () => {
  const section = document.querySelector('#applications');
  const get = selector => section.querySelector(selector);
  const fa = document.documentElement.lang === 'fa';
  const t = (persian, english) => fa ? persian : english;
  const items = [
    {
      photo: 'hero-turbine', product: 'TI-FORG-002', focus: '78%',
      industry: t('کمپرسور','Compressors'),
      title: t('دیسک کمپرسور','Compressor disc'),
      text: t('دیسک کمپرسور هنگام چرخش، نیروی پره‌ها را تحمل می‌کند. در مراحل خنک‌تر موتور، استحکام بالا و وزن کم آلیاژهای تیتانیوم به کاهش بار گریز از مرکز کمک می‌کند.',
        'The disc carries the load of the spinning blades. In cooler engine stages, high-strength titanium alloys keep the disc light and reduce centrifugal loads.'),
      link: t('دیسک فورج تیتانیوم','Forged titanium disc')
    },
    {
      photo: 'lab-medical', product: 'TI-POW-001', focus: '30%',
      industry: t('پزشکی','Medical'),
      title: t('ایمپلنت متخلخل','Porous implants'),
      text: t('در چاپ سه‌بعدی، لیزر پودر آلیاژ تیتانیوم را لایه‌به‌لایه ذوب می‌کند. با این روش می‌توان روی سطح ایمپلنت شبکه‌ای از منافذ ساخت تا استخوان در آن رشد کند.',
        'A laser melts titanium alloy powder layer by layer. This lets designers build a porous implant surface that bone can grow into.'),
      link: t('پودر کروی آلیاژ تیتانیوم','Titanium alloy powder')
    },
    {
      photo: 'ind-automotive', product: 'TI-FAST-001', focus: '50%',
      industry: t('خودرو','Automotive'),
      title: t('اتصالات سیستم تعلیق','Suspension fasteners'),
      text: t('در خودروهای مسابقه‌ای، پیچ‌های تیتانیومی می‌توانند وزن قطعات متحرک تعلیق را کم کنند. انتخاب گرید و ابعاد پیچ به بار اتصال و عمر خستگی مورد نیاز بستگی دارد.',
        'Titanium fasteners can reduce moving mass in racing suspensions. Joint loads and fatigue life determine the required bolt size and grade.'),
      link: t('پیچ تیتانیومی','Titanium bolts')
    }
  ];
  const photo = get('.app-photo');
  const image = get('img');
  const canvas = get('canvas');
  const range = get('input');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  get('h2').textContent = t('تیتانیوم در عمل','Titanium in action');
  get('.app-tip').textContent = t('خط را روی تصویر بکشید تا جزئیات قطعه را ببینید.', 'Drag the divider to trace the contours of each part.');
  range.setAttribute('aria-label', t('درصد نمایش خطوط تصویر','Contour overlay percentage'));
  function reveal() {
    photo.style.setProperty('--split',range.value + '%');
  }
  range.oninput = reveal;

  // Trace the photograph once per selection. Dragging only changes the clipping mask.
  function trace() {
    canvas.width = image.naturalWidth;
    canvas.height = image.naturalHeight;
    const ctx = canvas.getContext('2d');
    const w = canvas.width, h = canvas.height;
    ctx.drawImage(image,0,0);
    const pixels = ctx.getImageData(0,0,w,h);
    const data = pixels.data;
    const gray = new Float32Array(w*h);
    for(let i=0;i<gray.length;i++){
      gray[i] = Math.sqrt((data[i*4]+data[i*4+1]+data[i*4+2])/765)*255;
    }
    for(let i=0;i<gray.length;i++){
      const x=i%w, y=Math.floor(i/w);
      const dx = x && x<w-1 ? gray[i+1]-gray[i-1] : 0;
      const dy = y && y<h-1 ? gray[i+w]-gray[i-w] : 0;
      const grid = x%40===0 || y%40===0 ? 20 : 0;
      const light = Math.min(228, (Math.abs(dx)+Math.abs(dy))*2.2 + gray[i]*.15 + grid);
      data[4*i]=4+light*.68;
      data[4*i+1]=30+light;
      data[4*i+2]=69+light*1.35;
    }
    ctx.putImageData(pixels,0,0);
    photo.classList.add('ready');
  }
  image.onload = trace;
  const buttons = items.map((item,index)=>{
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = item.industry;
    button.onclick = ()=>select(index);
    get('.app-options').append(button);
    return button;
  });
  function select(index){
    if(buttons[index].getAttribute('aria-pressed')==='true') return;
    const item = items[index];
    buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===index)));
    photo.classList.remove('ready');
    photo.style.setProperty('--focus',item.focus);
    image.alt = item.industry + ' — ' + item.title;
    image.src = 'images/'+item.photo+'.jpg';
    get('small').textContent = '0'+(index+1)+' / 03　 ·　 '+item.product;
    get('h3').textContent = item.title;
    get('p').textContent = item.text;
    get('a').href = 'product.html?id='+item.product;
    get('a').textContent = item.link + t('　←','　→');
    if(!reduced.matches) get('.app-info').animate(
      [{opacity:.2,transform:'translateY(14px)'},{opacity:1,transform:'none'}],{duration:420,easing:'ease-out'});
  }
  section.hidden = false;
  new IntersectionObserver(([entry])=>{
    section.classList.toggle("in-view",entry.isIntersecting);
  },{rootMargin:"-12% 0px -15%"}).observe(section);
  select(0);
  reveal();
  // One introductory sweep, cancelled immediately on user input.
  let touched = false;
  for(const event of ['pointerdown','keydown','input']) range.addEventListener(event,()=>touched=true);
  const observer = new IntersectionObserver(([entry])=>{
    if(!entry.isIntersecting || !photo.classList.contains('ready')) return;
    observer.disconnect();
    const start = performance.now();
    function sweep(now){
      if(touched || reduced.matches) return;
      const progress = Math.min(1,(now-start)/1550);
      range.value = 61 - 40*Math.sin(Math.PI*progress)**2;
      reveal();
      if(progress<1) requestAnimationFrame(sweep);
    }
    requestAnimationFrame(sweep);
  },{threshold:.35});
  image.addEventListener('load',()=>observer.observe(photo),{once:true});
});
