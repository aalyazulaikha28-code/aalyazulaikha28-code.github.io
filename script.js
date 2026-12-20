const toggle=document.querySelector('.menu-toggle'), nav=document.getElementById('nav');
toggle.addEventListener('click',()=>{const open=toggle.getAttribute('aria-expanded')==='true';toggle.setAttribute('aria-expanded',String(!open));nav.classList.toggle('open',!open)});
const links=[...nav.querySelectorAll('a')]; links.forEach(link=>{link.addEventListener('click',()=>{nav.classList.remove('open');toggle.setAttribute('aria-expanded','false')})});
const sections=[...document.querySelectorAll('main section[id]')];
function current(){const top=window.scrollY+Math.min(170,innerHeight/3);let id=sections[0].id;for(const s of sections){if(s.offsetTop<=top)id=s.id}links.forEach(a=>{const yes=a.hash==='#'+id;a.classList.toggle('active',yes);if(yes)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')})} window.addEventListener('scroll',current,{passive:true});window.addEventListener('resize',current);current();
document.getElementById('print').addEventListener('click',()=>window.print());
// Preserve expanded evidence cards in printed copies, then restore browser state.
let printCards=[];
window.addEventListener('beforeprint',()=>{printCards=[...document.querySelectorAll('details.project')].map(d=>[d,d.open]);printCards.forEach(([d])=>d.open=true)});
window.addEventListener('afterprint',()=>{printCards.forEach(([d,open])=>d.open=open);printCards=[]});
