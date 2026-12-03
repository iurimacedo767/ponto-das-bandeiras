import './style.css';

const WA='https://wa.me/5511949412958?text=',IC='<svg viewBox="0 0 24 24"><use href="#wa"/></svg>';
const money=n=>'R$'+n.toFixed(2).replace('.',',');
const msg=(n,v)=>WA+encodeURIComponent('Olá! Gostaria de pedir: '+n+' ('+money(v)+')');
document.querySelectorAll('[data-o]').forEach(a=>{const[n,v]=a.dataset.o.split('|');a.href=msg(n,+v)});
const MENU=[
{t:'Prato feito',h:'Prato <em>feito</em>',note:'Todos acompanham arroz, feijão e salada.',items:[['Frango assado','Coxa ou sobrecoxa',18],['Calabresa','',18],['Linguiça toscana','',18],['Filé de frango','',18],['Bisteca suína','',18]]},
{t:'À la carte',h:'À la <em>carte</em>',note:'Pratos servidos no almoço e no jantar.',items:[['Contra filé','Arroz, feijão, salada e farofa',23],['Contra filé à cavalo','Arroz, feijão, salada, fritas e farofa',30],['Filé de peixe','Arroz, feijão e salada',23],['Picanha','Arroz, feijão, vinagrete e fritas',35],['Parmegiana de frango','Arroz e fritas',26],['Parmegiana de carne','Arroz e fritas',30],['Omelete de presunto e queijo','Arroz, feijão e salada',23],['Omelete vegetariana','Arroz, feijão e salada',23]]},
{t:'Feijoada',h:'<em>Feijoada</em>',dia:'Quarta e sábado',days:[3,6],note:'Acompanha arroz, bisteca, farofa, couve, torresmo e banana.',items:[['Feijoada P','Serve 1 pessoa',35],['Feijoada M','Serve 2 pessoas',40],['Feijoada G','Serve 3 pessoas',50]]},
{t:'Moqueca de peixe',h:'Moqueca <em>de peixe</em>',dia:'Quinta-feira',days:[4],note:'Acompanha arroz e banana assada.',items:[['Moqueca P','Serve 1 pessoa',35],['Moqueca G','Serve 3 pessoas',70]]},
{t:'Baião de dois',h:'Baião <em>de dois</em>',dia:'Domingo',days:[0],items:[['Baião de dois P','Serve 1 pessoa',30],['Baião de dois M','Serve 2 pessoas',40],['Baião de dois G','Serve 3 pessoas',30]]}
];
const today=new Date().getDay(),tabs=document.getElementById('tabs'),panels=document.getElementById('panels');
MENU.forEach((c,i)=>{
 const b=document.createElement('button');b.className='tab';b.role='tab';b.id='t'+i;b.setAttribute('aria-controls','p'+i);
 b.innerHTML=c.t+(c.days&&c.days.includes(today)?'<span class="hj">hoje</span>':'');
 b.onclick=()=>show(i);
 b.onkeydown=e=>{if(e.key==='ArrowRight')show((i+1)%MENU.length,1);if(e.key==='ArrowLeft')show((i+MENU.length-1)%MENU.length,1)};
 tabs.appendChild(b);
 const p=document.createElement('div');p.className='panel';p.id='p'+i;p.setAttribute('role','tabpanel');p.setAttribute('aria-labelledby','t'+i);p.hidden=true;
 p.innerHTML='<div class="ch"><div><h3>'+c.h+'</h3>'+(c.note?'<p>'+c.note+'</p>':'')+'</div>'+(c.dia?'<span class="dia">'+c.dia+'</span>':'')+'</div><ul class="items">'+
  c.items.map(([n,d,v])=>'<li class="it"><div><b>'+n+'</b>'+(d?'<span>'+d+'</span>':'')+'</div><div class="pr"><strong>'+money(v)+'</strong><a class="ped" href="'+msg(n,v)+'" target="_blank" rel="noopener" aria-label="Pedir '+n+' pelo WhatsApp">'+IC+'Pedir</a></div></li>').join('')+'</ul>';
 panels.appendChild(p);
});
function show(i,f){MENU.forEach((c,j)=>{const on=i===j,t=tabs.children[j];t.setAttribute('aria-selected',on);t.tabIndex=on?0:-1;document.getElementById('p'+j).hidden=!on;
 if(on){if(f)t.focus();tabs.scrollTo({left:t.offsetLeft-20,behavior:'smooth'})}})}
show(0);
document.querySelectorAll('[data-go]').forEach(a=>a.addEventListener('click',()=>show(+a.dataset.go)));
document.querySelectorAll('.wk div').forEach(d=>{if(+d.dataset.d===today)d.classList.add('hoje')});
document.getElementById('mq').innerHTML=(()=>{const s=['Prato feito','Contra filé','Picanha','Parmegiana','Feijoada','Moqueca de peixe','Baião de dois','Omelete'].map(x=>'<span>'+x+'</span>').join('');return s+s+s+s})();
const hd=document.getElementById('hd'),par=document.getElementById('par'),rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
let tk=false;addEventListener('scroll',()=>{if(tk)return;tk=true;requestAnimationFrame(()=>{const y=scrollY;hd.classList.toggle('sc',y>30);if(!rm&&y<900)par.style.transform='translateY('+(-y*.06)+'px)';tk=false})},{passive:true});
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('v');io.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll('.rv').forEach((e,i)=>{e.style.transitionDelay=(i%3)*90+'ms';io.observe(e)});
const links=[...document.querySelectorAll('nav a:not(.btn)')],so=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)links.forEach(l=>l.classList.toggle('on',l.getAttribute('href')==='#'+e.target.id))}),{rootMargin:'-45% 0px -50% 0px'});
document.querySelectorAll('main section').forEach(s=>so.observe(s));
