function calcDays(){
  return Math.floor((new Date()-new Date('2025-12-01T00:00:00'))/(864e5));
}
const dc=document.getElementById('dc');
const dnEl=document.getElementById('dn');

// Show counter from sec2 onward
function updateDC(){
  const s2top=document.getElementById('s2').offsetTop;
  dc.classList.toggle('show',window.scrollY>=s2top-60);
}
window.addEventListener('scroll',updateDC,{passive:true});
updateDC();

// ── Animate day number on first show ──
let counted=false;
function countUp(){
  if(counted)return; counted=true;
  const target=calcDays();let cur=0;
  const step=Math.ceil(target/60);
  const t=setInterval(()=>{
    cur=Math.min(cur+step,target);
    dnEl.textContent=cur;
    if(cur>=target)clearInterval(t);
  },18);
}
const dcObs=new IntersectionObserver(e=>{if(e[0].isIntersecting)countUp();},{threshold:.3});
dcObs.observe(document.getElementById('s2'));

// ── Floating particles (dark hearts for s1) ──
const pbg=document.getElementById('pbg');
['♥','✦','·'].forEach((em,i)=>{
  for(let j=0;j<6;j++){
    const el=document.createElement('span');
    el.style.cssText=`position:absolute;font-size:${8+Math.random()*10}px;color:rgba(196,122,138,${.1+Math.random()*.2});left:${Math.random()*100}%;bottom:-20px;user-select:none;pointer-events:none;animation:floatUp ${8+Math.random()*10}s ease-in infinite ${Math.random()*10}s;`;
    el.textContent=em; pbg.appendChild(el);
  }
});

// ── Floating flowers for pink sections ──
const fls=['🌸','🌺','🌷','💮','🌼','🌹','💗'];
['fl2','fl3','fl4','fl5','fl6','fl7'].forEach(id=>{
  const c=document.getElementById(id);
  for(let i=0;i<18;i++){
    const el=document.createElement('span');
    el.className='fp';
    el.style.setProperty('--d',`${5+Math.random()*8}s`);
    el.style.setProperty('--dl',`${Math.random()*8}s`);
    el.style.left=Math.random()*100+'%';
    el.style.top=(10+Math.random()*80)+'%';
    el.textContent=fls[Math.floor(Math.random()*fls.length)];
    c.appendChild(el);
  }
});

// ── Navigation ──
function goTo(id){document.getElementById(id).scrollIntoView({behavior:'smooth'});}

// ── IntersectionObserver for all animated elements ──
const io=new IntersectionObserver(entries=>{
  entries.forEach(e=>{if(e.isIntersecting)e.target.classList.add('v');});
},{threshold:.12});

const animIds=[
  // sec2
  's2a','s2b','s2c','s2d','s2e','s2f',
  // sec3
  's3a','s3b','s3c','s3d',
  // sec4 titles
  'm-t','m-s',
  // cards
  'c1','c1l','c1t','c1q','c1p',
  'c2','c2l','c2t','c2q','c2p',
  'c3','c3l','c3t','c3q','c3p',
  'c4','c4l','c4t','c4q','c4p',
  'c5','c5l','c5t','c5q','c5p',
  'c6','c6l','c6t','c6q','c6p',
  'c7','c7l','c7t','c7q','c7p',
  'c8','c8l','c8t','c8q','c8p',
  'c9','c9l','c9t','c9q','c9p',
  // timeline
  'st-t','st-s','tl1','tl2','tl3',
  // why i love you
  'wl-t','wl-s','r1','r2','r3','r4','r5',
  // letter
  'lh-t','lh-s','lw','lheart',
];
animIds.forEach(id=>{
  const el=document.getElementById(id);
  if(el)io.observe(el);
});