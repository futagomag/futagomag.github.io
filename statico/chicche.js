// Motore delle chicche: un disegno piccolo per articolo, fermo quando non si vede.
{let ac;const T=Math.PI*2;
const suono=()=>{ac=ac||new(window.AudioContext||window.webkitAudioContext)();ac.resume();return ac};
window.D={T,lim:(v,a,b)=>Math.max(a,Math.min(b,v)),mix:(a,b,t)=>a+(b-a)*t,n:v=>Math.round(v).toLocaleString('it-IT',{useGrouping:'always'}),
caso:i=>{const v=Math.sin(i*127.1+311.7)*43758.5453;return v-Math.floor(v)},
rr(x,a,b,w,h,r,c){x.fillStyle=c;x.beginPath();x.roundRect(a,b,Math.max(0,w),Math.max(0,h),r);x.fill()},
ci(x,a,b,r,c){x.fillStyle=c;x.beginPath();x.arc(a,b,Math.max(0,r),0,T);x.fill()},
li(x,p,w,c,f){x.beginPath();p.forEach((q,i)=>i?x.lineTo(q[0],q[1]):x.moveTo(q[0],q[1]));x.lineCap=x.lineJoin='round';if(f){x.closePath();x.fillStyle=f;x.fill()}if(w){x.strokeStyle=c;x.lineWidth=w;x.stroke()}},
tx(x,s,a,b,z,c,al='center',pe=900){x.fillStyle=c;x.font=`${pe} ${z}px Titillium,Arial`;x.textAlign=al;x.textBaseline='middle';x.fillText(s,a,b)},
gr(x,h,...c){const g=x.createLinearGradient(0,0,0,h);c.forEach((k,i)=>g.addColorStop(i/(c.length-1),k));return g},
nota(f,d=.4,tipo='triangle',vol=.18,rit=0){const a=suono(),t=a.currentTime+rit,o=a.createOscillator(),g=a.createGain();o.type=tipo;o.frequency.value=f;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+.012);g.gain.exponentialRampToValueAtTime(.0008,t+d);o.connect(g);g.connect(a.destination);o.start(t);o.stop(t+d+.05);return o},
colpo(d=.08,fr=6000,vol=.2,rit=0){const a=suono(),t=a.currentTime+rit,n=a.sampleRate*d|0,b=a.createBuffer(1,n,a.sampleRate),c=b.getChannelData(0);for(let i=0;i<n;i++)c[i]=(Math.random()*2-1)*(1-i/n)**2;const s=a.createBufferSource(),f=a.createBiquadFilter(),g=a.createGain();f.type='bandpass';f.frequency.value=fr;f.Q.value=.7;g.gain.value=vol;s.buffer=b;s.connect(f);f.connect(g);g.connect(a.destination);s.start(t)},
motore(){const a=suono(),g=a.createGain(),f=a.createBiquadFilter(),o=[1,.5,2.01].map((k,i)=>{const q=a.createOscillator();q.type='sawtooth';const h=a.createGain();h.gain.value=[.5,.5,.2][i];q.connect(h);h.connect(f);q.start();return[q,k]});f.type='lowpass';f.frequency.value=900;g.gain.value=0;f.connect(g);g.connect(a.destination);return(hz,v)=>{o.forEach(([q,k])=>q.frequency.setTargetAtTime(hz*k,a.currentTime,.03));f.frequency.setTargetAtTime(500+hz*7,a.currentTime,.05);g.gain.setTargetAtTime(v,a.currentTime,.06)}}};
window.chicca=(d,o)=>{const S=document.currentScript.parentElement,c=S.querySelector('canvas'),x=c.getContext('2d'),q=S.querySelector('input'),b=S.querySelector('button'),r=S.querySelector('output'),lento=matchMedia('(prefers-reduced-motion:reduce)').matches;
const s={v:q?+q.value:0,V:q?+q.value:0,su:0,k:0,n:0,tt:9,t:0,dt:.016,mx:-1,my:-1,giu:0,o:{},c};let W=0,H=0,K=0,vis=false,raf=0,u=0,fino=0,detto='';
const f=z=>{raf=0;if(!vis)return;const w=c.clientWidth,h=c.clientHeight,k=Math.min(2,devicePixelRatio||1);if(w!==W||h!==H||k!==K){W=w;H=h;K=k;c.width=w*k;c.height=h*k;s.nuovo=true}s.dt=Math.min(.05,(z-u)/1000||.016);u=z;s.t+=s.dt;s.tt+=s.dt;s.v+=(s.V-s.v)*Math.min(1,s.dt*10);s.k+=(s.su-s.k)*Math.min(1,s.dt*7);
x.setTransform(K,0,0,K,0,0);if(!s.tieni)x.clearRect(0,0,W,H);x.save();d(x,W,H,s);x.restore();s.nuovo=false;if(o&&r){const m=o(s);if(m!==detto)r.textContent=detto=m}if(!lento||z<fino)via()};
const via=()=>{if(!raf&&vis)raf=requestAnimationFrame(f)},tocca=()=>{fino=performance.now()+1500;via()};
if(q)q.oninput=()=>{s.V=+q.value;tocca()};
if(b){const giu=()=>{s.su=1;s.n++;s.tt=0;tocca()},su=()=>{s.su=0;tocca()};b.onpointerdown=e=>{b.setPointerCapture(e.pointerId);giu()};b.onpointerup=b.onpointercancel=b.onblur=su;b.oncontextmenu=e=>e.preventDefault();b.onkeydown=e=>{if((e.key===' '||e.key==='Enter')&&!e.repeat){e.preventDefault();giu()}};b.onkeyup=su}
const p=e=>{const R=c.getBoundingClientRect();s.mx=e.clientX-R.left;s.my=e.clientY-R.top;tocca()};c.onpointermove=p;c.onpointerdown=e=>{p(e);s.giu=1;s.pn=(s.pn||0)+1;if(c.dataset.dis)c.setPointerCapture(e.pointerId)};c.onpointerup=c.onpointercancel=()=>{s.giu=0;tocca()};c.onpointerleave=()=>{s.giu=0;if(!c.dataset.dis)s.mx=s.my=-1};
new IntersectionObserver(e=>{vis=e[e.length-1].isIntersecting;u=performance.now();fino=u+600;if(!vis&&s.o.zitto)s.o.zitto();via()}).observe(c);document.fonts&&document.fonts.ready.then(tocca)}}
