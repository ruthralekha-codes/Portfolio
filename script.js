const glow=document.querySelector('.cursor-glow');
const hero=document.querySelector('.hero-visual');
const character=document.querySelector('#character-wrap');
const poses={left:document.querySelector('.pose-left'),center:document.querySelector('.pose-center'),right:document.querySelector('.pose-right')};
const copy=document.querySelector('#reaction-copy');
const label=document.querySelector('#pointer-label');
let lastZone='center';

window.addEventListener('pointermove',(event)=>{
  glow.style.left=`${event.clientX}px`; glow.style.top=`${event.clientY}px`;
  if(!hero) return;
  const r=hero.getBoundingClientRect();
  const inside=event.clientX>=r.left&&event.clientX<=r.right&&event.clientY>=r.top&&event.clientY<=r.bottom;
  if(!inside){character.style.transform='translate(0,0)';label.style.opacity=0;setPose('center');return;}
  const x=(event.clientX-r.left)/r.width-.5;
  const y=(event.clientY-r.top)/r.height-.5;
  character.style.transform=`translate(${x*5}px,${y*3}px)`;
  label.style.opacity=1;label.style.left=`${event.clientX-r.left}px`;label.style.top=`${event.clientY-r.top}px`;
  const zone=x<-.12?'left':x>.12?'right':'center';
  if(zone!==lastZone){
    copy.textContent=zone==='left'?'You found my React side.':zone==='right'?'That way leads to the backend.':'Right here is where ideas connect.';
    label.textContent=zone==='left'?'frontend':zone==='right'?'backend':'full stack';
    setPose(zone);
    lastZone=zone;
  }
});

function setPose(zone){
  Object.entries(poses).forEach(([name,image])=>image?.classList.toggle('is-active',name===zone));
  lastZone=zone;
}

document.querySelectorAll('a,button').forEach(el=>{el.addEventListener('mouseenter',()=>{glow.style.width='34px';glow.style.height='34px'});el.addEventListener('mouseleave',()=>{glow.style.width='18px';glow.style.height='18px'})});

const observed=document.querySelectorAll('.section h2,.timeline article,.project-card,.skill-groups article,.certs article');
observed.forEach(el=>el.classList.add('reveal'));
const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target)}}),{threshold:.13});
observed.forEach(el=>observer.observe(el));
