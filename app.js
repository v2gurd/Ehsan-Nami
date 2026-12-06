(()=>{
const $=s=>document.querySelector(s), catalog=window.EHN_CATALOG||[], styles=window.EHN_STYLES||[];
let filtered=catalog.slice(), shown=16, selectedJob=null, selectedStyle=null, slideIndex=0, dragState=null;
const slides=[
 {title:'فضا برای یک ایده تازه',image:'https://assets.awwwards.com/awards/submissions/2024/02/65d78a9963b2e031508096.jpg',alt:'طراحی وب روی لپ‌تاپ در فضای استودیویی'},
 {title:'معماری یک تجربه دیجیتال',image:'https://coohom-biz-sg-s3.coohom.com/ins/static/case/interior-design-expert-university-coruna-1774946336403778100.jpg',alt:'فضای کاری معماری و طراحی داخلی'},
 {title:'جزئیاتی که تفاوت می‌سازند',image:'https://images.squarespace-cdn.com/content/v1/568bea5540667a54498bf784/1718031763413-OUI8Y56JI5Z5JOHXGGEF/LuxStudioLondon_111SKIN-product-photography-MASTER_SERIES-ROSE_GOLD%2BKIT-RGB.jpg',alt:'عکاسی محصول و چیدمان تجاری'},
 {title:'تجربه‌ای برای ماندن',image:'https://images.squarespace-cdn.com/content/v1/554ae4a9e4b0d222db2afb69/1717445186638-L9MAA7IMQS87OO041RWH/Lala-PaolaQuevedo-25.jpg?format=2500w',alt:'فضای داخلی رستوران مدرن'}
];
const results=$('#jobResults'), domain=$('#domainFilter'), search=$('#jobSearch');
$('#year').textContent=new Date().getFullYear();
const domains=[...new Set(catalog.map(x=>x.domain))];
domains.forEach(d=>{const o=document.createElement('option');o.value=d;o.textContent=d;domain.append(o)});
$('#catalogCount').textContent=`${catalog.length.toLocaleString('fa-IR')} زمینه فعالیت`;
function render(){
 results.innerHTML='';
 filtered.slice(0,shown).forEach(job=>{
  const card=document.createElement('button');card.className='job-card';
  card.innerHTML=`<small>${job.domain}</small><b>${job.name}</b><span>مشاهده سبک‌های طراحی <b aria-hidden="true">↗</b></span>`;
  card.addEventListener('click',()=>openJob(job));results.append(card);
 });
 $('#loadMore').style.display=shown>=filtered.length?'none':'inline-flex';
 if(!filtered.length)results.innerHTML='<p class="empty">موردی پیدا نشد. عبارت دیگری جست‌وجو کنید.</p>';
}
function filter(){const q=search.value.trim().toLocaleLowerCase('fa');filtered=catalog.filter(j=>(!domain.value||j.domain===domain.value)&&(!q||(j.name+' '+j.domain+' '+j.description).toLocaleLowerCase('fa').includes(q)));shown=16;render()}
search.addEventListener('input',filter);domain.addEventListener('change',filter);
$('#loadMore').addEventListener('click',()=>{shown+=16;render()});
function openJob(job){
 selectedJob=job;selectedStyle=null;
 $('#demoContent').innerHTML=`<h3>${job.name}</h3><p>${job.description}. برای این زمینه ده جهت‌گیری بصری قابل انتخاب تعریف شده است. جزئیات صفحات، تصاویر و محتوای نهایی در مرحله طراحی اختصاصی پروژه تکمیل می‌شود.</p><div class="style-list">${styles.map(s=>`<button class="style-option" data-style="${s.id}"><b>${s.name}</b><small>${s.description}</small></button>`).join('')}</div><p class="selection-hint">یک سبک را برای درخواست مشاوره انتخاب کنید.</p>`;
 $('#demoContent').querySelectorAll('[data-style]').forEach(btn=>btn.addEventListener('click',()=>{selectedStyle=styles.find(s=>s.id===btn.dataset.style);$('#demoContent').querySelectorAll('[data-style]').forEach(b=>b.classList.remove('selected'));btn.classList.add('selected');$('.selection-hint').textContent=`سبک انتخاب‌شده: ${selectedStyle.name}`}));
 $('#demoModal').classList.add('open');$('#demoModal').setAttribute('aria-hidden','false');
}
function closeModal(){$('#demoModal').classList.remove('open');$('#demoModal').setAttribute('aria-hidden','true')}
document.querySelectorAll('[data-close]').forEach(x=>x.addEventListener('click',closeModal));
$('#chooseDemo').addEventListener('click',()=>{if(!selectedJob||!selectedStyle){$('.selection-hint').textContent='لطفاً ابتدا یک سبک را انتخاب کنید.';return}$('#formBusiness').value=selectedJob.name;$('#formDemo').value=`${selectedJob.name} — ${selectedStyle.name}`;closeModal();$('#contact').scrollIntoView({behavior:'smooth'})});
$('#consultForm').addEventListener('submit',e=>{e.preventDefault();const data=Object.fromEntries(new FormData(e.currentTarget).entries());const key='ehn_consult_requests';let saved=[];try{saved=JSON.parse(localStorage.getItem(key)||'[]')}catch{}saved.push({...data,createdAt:new Date().toISOString(),status:'pending'});localStorage.setItem(key,JSON.stringify(saved));$('#formStatus').textContent='درخواست در این مرورگر ذخیره شد. برای دریافت مرکزی درخواست‌ها، اتصال امن Supabase باید پیکربندی شود.';e.currentTarget.reset()});
$('#themeToggle').addEventListener('click',()=>{document.body.classList.toggle('light');localStorage.setItem('ehn_theme',document.body.classList.contains('light')?'light':'dark')});if(localStorage.getItem('ehn_theme')==='light')document.body.classList.add('light');
$('#menuToggle').addEventListener('click',()=>$('.topbar').classList.toggle('menu-open'));
function setSlide(i){slideIndex=(i+slides.length)%slides.length;const s=slides[slideIndex];const img=$('#heroShowcaseImage');img.style.opacity='.25';setTimeout(()=>{img.src=s.image;img.alt=s.alt;$('#heroShowcaseTitle').textContent=s.title;img.style.opacity='1'},140);document.querySelectorAll('[data-slide]').forEach((b,n)=>b.classList.toggle('selected',n===slideIndex));$('#showcaseMain').style.transform=`rotateY(${(slideIndex-1.5)*5}deg) rotateZ(${(slideIndex-1.5)*1.3}deg)`}
$('#prevVisual').addEventListener('click',()=>setSlide(slideIndex-1));$('#nextVisual').addEventListener('click',()=>setSlide(slideIndex+1));document.querySelectorAll('[data-slide]').forEach(b=>b.addEventListener('click',()=>setSlide(Number(b.dataset.slide))));
const orbit=$('#visualOrbit');orbit.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'){e.preventDefault();setSlide(slideIndex+1)}if(e.key==='ArrowRight'){e.preventDefault();setSlide(slideIndex-1)}});
// Floating glass cards can be picked up and tossed; they spring back with a damped return.
document.querySelectorAll('.draggable').forEach(panel=>{
 let startX=0,startY=0,dx=0,dy=0,raf=0;
 panel.addEventListener('pointerdown',e=>{if(e.target.closest('a,button,input'))return;panel.setPointerCapture(e.pointerId);startX=e.clientX-dx;startY=e.clientY-dy;panel.style.transition='none';panel.style.cursor='grabbing';});
 panel.addEventListener('pointermove',e=>{if(!panel.hasPointerCapture(e.pointerId))return;dx=e.clientX-startX;dy=e.clientY-startY;panel.style.translate=`${dx}px ${dy}px`;panel.style.rotate=`${dx*.025}deg`;});
 const release=e=>{if(!panel.hasPointerCapture(e.pointerId))return;panel.releasePointerCapture(e.pointerId);panel.style.cursor='';panel.style.transition='translate .65s cubic-bezier(.2,.8,.2,1), rotate .65s cubic-bezier(.2,.8,.2,1)';panel.style.translate='0 0';panel.style.rotate='0deg';dx=dy=0};
 panel.addEventListener('pointerup',release);panel.addEventListener('pointercancel',release);
});
// Cursor depth parallax is intentionally subtle and disabled for reduced-motion preferences.
if(!matchMedia('(prefers-reduced-motion: reduce)').matches && matchMedia('(pointer:fine)').matches){let tx=0,ty=0,cx=0,cy=0;window.addEventListener('pointermove',e=>{tx=(e.clientX/innerWidth-.5)*12;ty=(e.clientY/innerHeight-.5)*10});const tick=()=>{cx+=(tx-cx)*.045;cy+=(ty-cy)*.045;document.querySelectorAll('.floating-tag').forEach((el,i)=>{const d=Number(el.dataset.depth||1);el.style.margin=`${cy*d*.12}px ${cx*d*.12}px`});requestAnimationFrame(tick)};requestAnimationFrame(tick)}
render();
})();
