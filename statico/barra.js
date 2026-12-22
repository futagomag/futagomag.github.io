// La barra di vetro si scurisce quando sotto c'e' qualcosa di scuro, e torna chiara sopra le parti chiare.
{const b=document.querySelector('.testata');let in_corso=false;
const luce=c=>{const n=c.match(/[\d.]+/g).map(Number);return n.length>3&&n[3]<.5?-1:n[0]*.3+n[1]*.59+n[2]*.11};
const guarda=()=>{in_corso=false;const r=b.getBoundingClientRect();let s=false;
 for(const e of document.elementsFromPoint(innerWidth/2,r.top+r.height/2)){if(b.contains(e))continue;if(e.matches('.scena')){s=true;break}const h=e.closest('.chicca');if(h){s=!h.classList.contains('chiara');break}if(/^(IMG|CANVAS|svg)$/.test(e.tagName)&&e.clientWidth>innerWidth*.7){s=true;break}const l=luce(getComputedStyle(e).backgroundColor);if(l>=0){s=l<110;break}}
 b.classList.toggle('scura',s)};
const via=()=>{if(!in_corso){in_corso=true;requestAnimationFrame(guarda)}};addEventListener('scroll',via,{passive:true});addEventListener('resize',via);addEventListener('load',via);guarda()}
