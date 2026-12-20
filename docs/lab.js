'use strict';
const $ = s => document.querySelector(s);
const pages = ['motion','frames','quote','identity'];
const repos = ['duora-studio','pooya-sanat-maham','pooya-felez-omid','psm-brand-identity'];
let fa = navigator.language.startsWith('fa');
const tr = (en, persian) => fa ? persian : en;
const cart = new Map();
const use = $('#use'), width = $('#width'), finish = $('#finish');
function frame() {
  const scale = Number(width.value) / 100;
  $('#drawing').setAttribute('transform','translate(220 0) scale('+scale+' 1) translate(-220 0)');
  $('#drawing').setAttribute('stroke', finish.value === 'raw' ? 'url(#steel)' : '#bd7668');
  $('#dimension').textContent = width.value + ' cm';
}
use.onchange = () => {
  width.replaceChildren(...widths[use.value].map(w=>new Option(w,w)));
  frame();
};
width.onchange = finish.onchange = frame;
use.onchange();
function list() {
  $('#lines').replaceChildren();
  for (const [key,x] of cart) {
    const row = document.createElement('li');
    const remove = document.createElement('button');
    row.textContent = [use.querySelector('[value="'+x.use+'"]').textContent, x.width+' × 220', finish.querySelector('[value="'+x.finish+'"]').textContent, tr('Qty ','تعداد ')+x.quantity].join(' · ');
    remove.textContent = tr('Remove','حذف');
    remove.setAttribute('aria-label',remove.textContent+' '+row.textContent);
    remove.onclick = () => {cart.delete(key);list();$('#order button').focus()};
    row.append(remove);
    $('#lines').append(row);
  }
}
$('#order').onsubmit = event => {
  event.preventDefault();
  add(cart,{use:use.value,width:Number(width.value),finish:finish.value,quantity:$('#count').valueAsNumber});
  list();
};
const texts = {
 en:['Quote preview','Language','Pipe','Quantity','Preview','Pieces','Enter a quantity'],
 fa:['پیش‌نمایش استعلام','زبان','لوله','تعداد','پیش‌نمایش','شاخه','تعداد را وارد کنید'],
 ar:['معاينة طلب السعر','اللغة','أنبوب','الكمية','معاينة','قطعة','أدخل الكمية'],
 ckb:['پێشبینینی داواکاریی نرخ','زمان','بۆری','ژمارە','پێشبینین','دانە','ژمارە بنووسە']
};
let quote = null;
function localize() {
  const locale = $('#locale').value;
  const dir = locale === 'en' ? 'ltr' : 'rtl';
  const t = texts[locale];
  for (const e of [$('#rfq'),$('#result')]) { e.lang=locale;e.dir=dir; }
  ['#rfq h1','#language','#pipe','#amount','#request button'].forEach((s,i)=>$(s).textContent=t[i]);
  $('#result').textContent = quote === null ? t[6] : new Intl.NumberFormat(locale).format(quote)+' '+t[5];
}
$('#locale').onchange=localize;
$('#qty').oninput=()=>{quote=null;localize()};
$('#request').onsubmit=e=>{e.preventDefault();quote=$('#qty').valueAsNumber;localize()};
function reveal() {$('#solid').style.clipPath='inset(0 '+(100-$('#reveal').value)+'% 0 0)'}
$('#reveal').oninput=reveal;
$('#outline').onclick=()=>{$('#reveal').value=0;reveal()};
$('#final').onclick=()=>{$('#reveal').value=100;reveal()};
const canvas=$('canvas'), ctx=canvas.getContext('2d');
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
let paused=reduce.matches, time=0, last=0, raf;
function draw() {
  const w=canvas.width, h=canvas.height, size=Math.min(w,h);
  if (!size) return;
  ctx.clearRect(0,0,w,h);
  ctx.lineWidth=size*.0015;
  const twist=Number($('#twist').value)/100;
  for(let i=0;i<90;i++) {
    const a=2*Math.PI*i/90;
    const x=w/2+size*(.26*Math.cos(a)+.045*Math.cos(time+a*2));
    const y=h/2+size*(.13*Math.sin(a)-.09*Math.sin(time+a*2));
    ctx.beginPath();
    ctx.ellipse(x,y,size*(.15+.035*Math.cos(time+a)),size*.067,Math.sin(time+a)*twist*3+a,0,2*Math.PI);
    ctx.strokeStyle='hsla('+(265+20*Math.sin(a))+',95%,'+(80+12*Math.cos(time+a))+'%,'+(.55+.35*Math.cos(a))+')';
    ctx.stroke();
  }
}
function tick(now) {
  time+=Math.min(60,now-last)*Number($('#speed').value)*.00013;
  last=now;draw();raf=requestAnimationFrame(tick);
}
function refresh() {
  cancelAnimationFrame(raf);
  $('#pause').textContent=paused?tr('Play','پخش'):tr('Pause','توقف');
  if ($('#motion').hidden || document.hidden) return;
  const dpr=Math.min(devicePixelRatio,2);
  canvas.width=canvas.clientWidth*dpr;canvas.height=canvas.clientHeight*dpr;
  draw();last=performance.now();if(!paused)raf=requestAnimationFrame(tick);
}
$('#pause').onclick=()=>{paused=!paused;refresh()};
$('#twist').oninput=draw;
$('#reset').onclick=()=>{$('#twist').value=58;$('#speed').value=4;time=0;refresh()};
reduce.onchange=()=>{paused=reduce.matches;refresh()};
window.addEventListener('resize',refresh);
document.addEventListener('visibilitychange',refresh);
function route() {
  const page=pages.includes(location.hash.slice(1)) ? location.hash.slice(1) : 'motion';
  pages.forEach(id=>{
    $('#'+id).hidden=id!==page;
    const a=$('nav a[href="#'+id+'"]');
    if(id===page)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');
  });
  $('#source').href='https://github.com/Diyanjrvs/'+repos[pages.indexOf(page)];
  document.title=$('#'+page+' h1').textContent+' · DUORA Lab';
  window.scrollTo(0,0);refresh();
}
function language() {
  document.documentElement.lang=fa?'fa':'en';
  document.documentElement.dir=fa?'rtl':'ltr';
  document.querySelectorAll('[data-fa]').forEach(e=>{
    e.dataset.en ||= e.textContent;
    e.textContent=tr(e.dataset.en,e.dataset.fa);
  });
  $('#lang').textContent=tr('فارسی','EN');
  $('#lang').lang=tr('fa','en');
  $('#locale').value=fa?'fa':'en';localize();list();route();
}
$('#lang').onclick=()=>{fa=!fa;language()};
window.onhashchange=route;
language();
window.addEventListener('load',route);
