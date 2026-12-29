(function(){
window.motionReady=true;
var root=document.documentElement,menu=document.querySelector('.menu');
var links=[].slice.call(menu.querySelectorAll('a[href^="#"]')).slice(1);
var ink=document.createElement('span');ink.className='ink';ink.setAttribute('aria-hidden','true');menu.appendChild(ink);
var bar=document.createElement('div');bar.className='progress';bar.setAttribute('aria-hidden','true');document.body.appendChild(bar);
function mark(){
  var max=root.scrollHeight-innerHeight,current=null;
  bar.style.transform='scaleX('+(max>0?Math.min(1,scrollY/max):0)+')';
  links.forEach(function(a){var s=document.getElementById(a.hash.slice(1));if(s.getBoundingClientRect().top<innerHeight*.45)current=a});
  if(max-scrollY<4)current=links[links.length-1];
  links.forEach(function(a){a===current?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current')});
  ink.style.opacity=current?1:0;
  if(current){ink.style.width=current.offsetWidth+'px';ink.style.transform='translateX('+current.offsetLeft+'px)'}
}
addEventListener('scroll',mark,{passive:true});addEventListener('resize',mark);mark();
if(root.className!=='anim')return;
var items=document.querySelectorAll('.label,.say,.deep,.clip,.case,.demo,.card,.role,.skills>div,.address,#contact .actions');
var seen=new IntersectionObserver(function(entries){
  var n=0;entries.forEach(function(e){if(!e.isIntersecting)return;e.target.style.setProperty('--d',Math.min(n++,5));e.target.classList.add('in');seen.unobserve(e.target)});
},{threshold:.15});
items.forEach(function(el){if(el.closest('details'))return;el.classList.add('reveal');seen.observe(el)});
})();
