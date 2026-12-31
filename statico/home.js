{const $=i=>document.getElementById(i),D=JSON.parse($('dati').textContent),fermo=matchMedia('(prefers-reduced-motion:reduce)').matches,lim=(a,b,c)=>Math.max(b,Math.min(c,a));
// l'elenco: filtri, e la copertina che segue il mouse
const b=[...document.querySelectorAll('.filtri button')],v=[...$('elenco').children],len=$('lente');
b.forEach(x=>x.onclick=()=>{b.forEach(y=>y.setAttribute('aria-pressed',y===x));v.forEach(c=>c.hidden=x.dataset.r&&c.dataset.r!==x.dataset.r)});
$('elenco').onpointermove=e=>{const a=e.target.closest('a');if(!a||e.pointerType!=='mouse')return;const i=+a.dataset.i;len.style.backgroundPosition=`${i%8/7*100}% ${(i>>3)/(Math.ceil(D.length/8)-1)*100}%`;len.style.transform=`translate(${Math.min(innerWidth-290,Math.max(innerWidth*.5,e.clientX+40))}px,${lim(e.clientY-135,90,innerHeight-290)}px) rotate(${lim(e.movementX,-8,8)*.6}deg)`;len.classList.add('si')};
$('elenco').onpointerleave=()=>len.classList.remove('si');addEventListener('scroll',()=>len.classList.remove('si'),{passive:true});
// in evidenza: gli articoli si alternano da soli, si cambiano con le tacche o trascinando
const interruttore=(q,f)=>q.onclick=()=>{const s=q.getAttribute('aria-pressed')!=='true';q.setAttribute('aria-pressed',s);q.setAttribute('aria-label',s?'Fai ripartire il movimento':'Ferma il movimento');f(s)};
{const V=$('vetrina'),S=[...V.querySelectorAll('.lago')],T=[...V.querySelectorAll('.tacca')],pausa=V.querySelector('.ferma'),DURA=6500;let n=0,t=0,u=0,vis=false,stop=fermo,sopra=false,x0=null,tr=false,rf=0;
const vai=(k,v)=>{k=(k+S.length)%S.length;t=0;if(k===n)return;V.style.setProperty('--v',v||(k>n?1:-1));S.forEach((e,i)=>{e.classList.toggle('via',i===n);e.classList.toggle('si',i===k);e.inert=i!==k});T.forEach((e,i)=>{e.toggleAttribute('aria-current',i===k);if(i===k)e.setAttribute('aria-current','true');e.firstChild.style.transform=''});n=k};
S.forEach((e,i)=>e.inert=i!==0);T.forEach((e,i)=>e.onclick=()=>vai(i));if(fermo)pausa.hidden=true;interruttore(pausa,s=>{stop=s});
const giro=o=>{rf=0;const dt=Math.min(100,o-u);u=o;if(!stop&&!sopra&&!V.querySelector(':focus-visible')){t+=dt;if(t>DURA)vai(n+1,1)}T[n].firstChild.style.transform=`scaleX(${stop?1:t/DURA})`;if(vis)rf=requestAnimationFrame(giro)};
new IntersectionObserver(e=>{vis=e[e.length-1].isIntersecting;if(vis&&!rf){u=performance.now();rf=requestAnimationFrame(giro)}},{threshold:.25}).observe(V);
V.onpointerenter=e=>{if(e.pointerType==='mouse')sopra=true};V.onpointerleave=()=>{sopra=false};
V.onpointerdown=e=>{x0=e.clientX;tr=false};V.onpointermove=e=>{if(x0!==null&&Math.abs(e.clientX-x0)>45){vai(n+(e.clientX<x0?1:-1),e.clientX<x0?1:-1);x0=null;tr=true}};V.onpointerup=V.onpointercancel=()=>{x0=null};
V.addEventListener('click',e=>{if(tr&&e.target.closest('.lago'))e.preventDefault();tr=false},true);V.ondragstart=e=>e.preventDefault()}
// i film scorrono piano e ricominciano; se li sposti tu si fermano un momento
{const s=$('sala'),A=[...s.children],pausa=document.querySelector('.sala .ferma');let pos=0,u=0,vis=false,stop=fermo,sopra=false,attesa=0,rf=0;
if(fermo){pausa.hidden=true;const o=new IntersectionObserver(e=>{if(e[0].isIntersecting){s.scrollLeft=A[0].offsetWidth*2;o.disconnect()}});o.observe(s)}else{
A.forEach(a=>{const c=a.cloneNode(true);c.tabIndex=-1;c.setAttribute('aria-hidden','true');s.append(c)});s.classList.add('gira');interruttore(pausa,v=>{stop=v});
const passo=o=>{rf=0;const dt=Math.min(60,o-u);u=o;const x=s.scrollLeft;if(Math.abs(x-pos)>3){pos=x;attesa=o+1800}
if(!stop&&!sopra&&o>attesa&&!s.querySelector(':focus-visible')){const P=s.children[A.length].offsetLeft-A[0].offsetLeft;pos+=dt*.042;if(pos>=P)pos-=P;s.scrollLeft=pos}if(vis)rf=requestAnimationFrame(passo)};
// la luce dietro prende il colore della locandina al centro
const Z=s.closest('.sala');let acc='';setInterval(()=>{if(!vis)return;const m=s.getBoundingClientRect(),c=m.left+m.width/2;const a=[...s.children].find(e=>{const b=e.getBoundingClientRect();return b.left<=c&&b.right>c});if(a&&a.dataset.luce!==acc){acc=a.dataset.luce;Z.style.setProperty('--luce-film',acc)}},250);
let prima=true;new IntersectionObserver(e=>{vis=e[e.length-1].isIntersecting;if(vis&&!rf){if(prima){prima=false;pos=A[0].offsetWidth;s.scrollLeft=pos}u=performance.now();rf=requestAnimationFrame(passo)}}).observe(s);
s.onpointerenter=e=>{if(e.pointerType==='mouse')sopra=true};s.onpointerleave=()=>{sopra=false};s.addEventListener('touchstart',()=>{sopra=true},{passive:true});s.addEventListener('touchend',()=>{sopra=false;attesa=performance.now()+1800},{passive:true});s.addEventListener('touchcancel',()=>{sopra=false},{passive:true})}}
}
