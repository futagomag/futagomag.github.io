{const $=i=>document.getElementById(i),D=JSON.parse($('dati').textContent),cv=$('muro'),cx=cv.getContext('2d'),P=$('porta'),nota=$('nota'),tit=$('tit'),fermo=matchMedia('(prefers-reduced-motion:reduce)').matches;
// i due gemelli del timbro: tracciato, centro del tratto piu' largo, inizio a sinistra
const G=[{p:new Path2D('M90 617Q185 557 258 491Q332 425 385 355Q438 285 470 212Q491 162 488 123Q486 84 468 60Q451 35 426 30Q402 25 378 42Q353 60 336 106Q326 156 304 220Q283 284 250 354Q218 423 174 490Q131 556 78 609ZM302 745 373 822 499 710Q494 700 486 696Q477 692 458 689Q445 580 420 470Q394 361 346 258Q299 154 222 64Q144 -25 27 -94L17 -86Q91 -9 144 88Q197 186 232 295Q266 404 286 518Q306 633 315 745ZM371 745V717H53L44 745Z'),x:324,y:283},{p:new Path2D('M570 743Q595 567 652 432Q708 298 794 200Q879 102 989 34L986 21Q936 12 902 -20Q868 -51 859 -95Q714 39 642 246Q570 452 551 738ZM761 745 837 826 969 707Q964 697 954 693Q945 689 925 686Q912 587 888 492Q865 397 826 310Q786 223 724 148Q661 72 570 10Q479 -51 353 -95L345 -86Q454 -19 530 72Q607 162 657 270Q707 378 735 498Q763 618 775 745ZM831 745V717H494L485 745Z'),x:845,y:39}];
const im=new Image();im.src=cv.dataset.muro;let W=0,H=0,dpr=1,vis=true,raf=0,sp=0,vel=0,mx=-1,my=-1,sotto=-1,tasti=[],down=null,ultimo=0,t0=0;
const mix=(a,b,t)=>a+(b-a)*t,eas=t=>t*t*(3-2*t),lim=(a,b,c)=>Math.max(b,Math.min(c,a));
const misura=()=>{dpr=Math.min(devicePixelRatio||1,2);W=cv.clientWidth;H=cv.clientHeight;cv.width=W*dpr;cv.height=H*dpr};
function colonne(x0,x1,verso,z){// colonne di copertine che scorrono in verso opposto nei due gemelli
 const n=W<700?2:Math.max(3,Math.round((x1-x0)/250)),l=(x1-x0)/n,s=l;
 for(let c=0;c<n;c++){const off=sp*verso*(1+.22*((c*7)%3))+c*137,k0=Math.floor(-off/s)-1,k1=k0+Math.ceil(H/s)+2;
  for(let k=k0;k<=k1;k++){const m=Math.floor(D.length/(2*n)),i=((k%m)+m)%m*2*n+(verso>0?0:n)+c,y=k*s+off;if(y>H||y+s<0)continue;const X=x0+c*l;
   const v=W<700?3:6;if(piastre)cx.drawImage(piastre,i%8*240,(i>>3)*240,240,240,X+v,y+v,l-2*v,s-2*v);else{cx.fillStyle=D[i].c;cx.fillRect(X,y,l+.6,s+.6)}
   if(z)tasti.push([X,y,l,s,i])}}}
function disegna(ora){raf=0;if(!vis||!W){return}
 const dt=Math.min(50,ora-ultimo||16);ultimo=ora;if(!fermo){sp+=dt*.028+vel*dt*.06;vel*=.94}
 const r=P.getBoundingClientRect(),q=fermo?0:lim((-r.top)/(P.offsetHeight-H-H*.35),0,1),t=eas(q);tasti=[];
 cx.setTransform(dpr,0,0,dpr,0,0);cx.fillStyle='#B91C1C';cx.fillRect(0,0,W,H);
 const lato=Math.min(W*(W<700?.92:.8),(H-(W<700?170:215))*1.02),s0=lato/985,ox=(W-lato)/2-10*s0,oy=(H-(W<700?90:34))/2+lato*.37+ (W<700?0:14),aperto=q>=.985;
 const s1=Math.hypot(W/2,H)/2/78,s=s0*Math.pow(s1/s0,t);
 for(let g=0;g<2;g++){const u=G[g],x0=g?W/2:0,x1=g?W:W/2,cxs=mix(ox+u.x*s0,(x0+x1)/2,t),cys=mix(oy-u.y*s0,H/2,t);
  cx.save();const bordo=g?mix(0,W/2,eas(lim(q*1.6,0,1))):mix(W,W/2,eas(lim(q*1.6,0,1)));cx.beginPath();g?cx.rect(bordo,0,W-bordo,H):cx.rect(0,0,bordo,H);cx.clip();
  if(!aperto){cx.translate(cxs,cys);cx.scale(s,-s);cx.translate(-u.x,-u.y);cx.clip(u.p);cx.setTransform(dpr,0,0,dpr,0,0)}
  // prima dell'apertura il muro copre tutto lo schermo, poi ogni gemello tiene la sua meta'
  if(aperto){cx.fillStyle='#141012';cx.fillRect(x0,0,x1-x0,H);colonne(x0,x1,g?-1:1,true)}else{cx.fillStyle='#141012';cx.fillRect(0,0,W,H);colonne(g?mix(0,W/2,t):0,g?W:mix(W,W/2,t),g?-1:1,q>.6)}
  cx.restore()}
 nota.style.opacity=1-lim(q*5,0,1);
 let i=-1;if(mx>=0&&q>.6)for(const b of tasti)if(mx>=b[0]&&mx<b[0]+b[2]&&my>=b[1]&&my<b[1]+b[3]&&(b[0]>=W/2-1)===(mx>=W/2)){i=b[4];cx.strokeStyle='#fff';cx.lineWidth=6;cx.beginPath();cx.roundRect(b[0]+6,b[1]+6,b[2]-12,b[3]-12,b[2]/8);cx.stroke();break}
 if(i!==sotto){sotto=i;tit.classList.toggle('si',i>=0);if(i>=0)tit.textContent=D[i].t;cv.style.cursor=i>=0?'pointer':''}
 if(!fermo)raf=requestAnimationFrame(disegna)}
const via=()=>{if(!raf&&vis)raf=requestAnimationFrame(disegna)};
const ro=new ResizeObserver(()=>{misura();via()});ro.observe(cv);const io=new IntersectionObserver(e=>{vis=e[0].isIntersecting;via()});io.observe(P);let piastre=null;im.onload=()=>{// ogni copertina diventa una piastrella con gli angoli tondi
 const n=Math.ceil(D.length/8),c=document.createElement('canvas'),k=c.getContext('2d');c.width=1920;c.height=n*240;k.beginPath();for(let i=0;i<D.length;i++)k.roundRect(i%8*240,(i>>3)*240,240,240,30);k.clip();k.drawImage(im,0,0);piastre=c;via()};
cv.onpointermove=e=>{const b=cv.getBoundingClientRect();if(e.pointerType==='mouse'||down){mx=e.clientX-b.left;my=e.clientY-b.top}if(down)vel=lim(vel+(e.movementX||0)*.12,-60,60)};
cv.onpointerdown=e=>{const b=cv.getBoundingClientRect();down=[e.clientX,e.clientY];mx=e.clientX-b.left;my=e.clientY-b.top};
cv.onpointerup=e=>{if(down&&Math.hypot(e.clientX-down[0],e.clientY-down[1])<8){const b=cv.getBoundingClientRect(),x=e.clientX-b.left,y=e.clientY-b.top;const k=tasti.find(b=>x>=b[0]&&x<b[0]+b[2]&&y>=b[1]&&y<b[1]+b[3]&&(b[0]>=W/2-1)===(x>=W/2));if(k)$('elenco').querySelector(`[data-i="${k[4]}"]`).click()}down=null;if(e.pointerType!=='mouse')mx=-1};
cv.onpointerleave=cv.onpointercancel=()=>{mx=-1;down=null};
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
let prima=true;new IntersectionObserver(e=>{vis=e[e.length-1].isIntersecting;if(vis&&!rf){if(prima){prima=false;pos=A[0].offsetWidth;s.scrollLeft=pos}u=performance.now();rf=requestAnimationFrame(passo)}}).observe(s);
s.onpointerenter=e=>{if(e.pointerType==='mouse')sopra=true};s.onpointerleave=()=>{sopra=false};s.addEventListener('touchstart',()=>{sopra=true},{passive:true});s.addEventListener('touchend',()=>{sopra=false;attesa=performance.now()+1800},{passive:true});s.addEventListener('touchcancel',()=>{sopra=false},{passive:true})}}
}
