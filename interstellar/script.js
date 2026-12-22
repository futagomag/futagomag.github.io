{const $=i=>document.getElementById(i),cv=$('buco'),fermo=matchMedia('(prefers-reduced-motion:reduce)').matches,lim=(a,b,c)=>Math.max(b,Math.min(c,a)),ls=(a,b,x)=>{x=lim((x-a)/(b-a),0,1);return x*x*(3-2*x)};
// Buco nero di Schwarzschild: ogni pixel segue il suo raggio di luce, a = -3/2 h² r / r⁵ (raggio dell'orizzonte = 1)
const FS=`precision highp float;uniform vec2 R;uniform float T,E,D,A,G,Z;uniform vec2 O;
float h(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float n(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x),mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x),f.y),mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x),mix(h(i+vec3(0,1,1)),h(i+vec3(1,1,1)),f.x),f.y),f.z);}
float gas(float r,float a,float t){float w=a+t*2.6*pow(r,-1.5);vec3 q=vec3(cos(w),sin(w),0.)*2.2;return .5*n(vec3(q.xy*1.4,r*4.5))+.32*n(vec3(q.xy*2.6,r*11.))+.18*n(vec3(q.xy*4.,r*27.));}
vec4 disco(vec3 p){float r=length(p.xz);if(r<2.7||r>9.5)return vec4(0);float a=atan(p.z,p.x),f=fract(T/40.),k=gas(r,a,f*40.),k2=gas(r,a,(fract(f+.5))*40.+7.);k=mix(k,k2,abs(2.*f-1.));
float b=smoothstep(2.7,3.1,r)*smoothstep(9.5,5.5,r),v=pow(3.1/r,1.7);k=smoothstep(.22,.82,k);vec3 c=mix(vec3(1.,.42,.13),vec3(1.,.86,.66),clamp(v*1.25,0.,1.));return vec4(c*(k*1.5+.16)*v*3.1*b,clamp(b*(k*1.25+.12),0.,.94));}
vec3 stelle(vec3 d){vec3 s=vec3(0);for(int j=0;j<2;j++){float m=j==0?70.:150.;vec3 q=d*m,i=floor(q);float k=h(i+float(j)*31.);if(k>.985){vec3 o=fract(q)-.5;s+=mix(vec3(.75,.85,1.),vec3(1.,.85,.7),fract(k*771.))*smoothstep(.32,0.,length(o))*fract(k*917.)*1.1;}}return s;}
void main(){vec2 u=(gl_FragCoord.xy-.5*R)/min(R.x,R.y)-O;float ce=cos(E),se=sin(E);vec3 C=vec3(D*ce*sin(A),D*se,D*ce*cos(A)),f=normalize(-C),x=normalize(cross(f,vec3(0,1,0))),y=cross(x,f);
vec3 v=normalize(f*Z+x*u.x+y*u.y),p=C,col=vec3(0);float tr=1.;vec3 H=cross(p,v);float h2=dot(H,H);bool nero=false;float mr=99.;
p+=v*max(0.,D-13.);
for(int i=0;i<230;i++){float r2=dot(p,p),r=sqrt(r2);mr=min(mr,r);if(r<1.){nero=true;break;}if(r>14.&&dot(p,v)>0.)break;float dt=clamp((r-.95)*.1,.018,.6);v-=1.5*G*h2*p/(r2*r2*r)*dt;vec3 q=p+v*dt;
if(p.y*q.y<0.){vec4 c=disco(mix(p,q,p.y/(p.y-q.y)));col+=tr*c.rgb;tr*=1.-c.a;if(tr<.03)break;}p=q;}
if(!nero)col+=tr*stelle(normalize(v));if(!nero)col+=tr*vec3(1.,.55,.25)*.05*G/(.12+abs(mr-1.5));
col=1.-exp(-col*1.05);col=pow(col,vec3(.86));col+=(h(vec3(gl_FragCoord.xy,T))-.5)/200.;gl_FragColor=vec4(col+vec3(.02,.016,.027)*(nero?0.:1.),1);}`;
const gl=cv.getContext('webgl',{antialias:false,powerPreference:'high-performance'});let U={},ok=false,q=.8,vis=false,raf=0,ult=0,len=0,tt=0,G=1,mx=0,mxs=0;
if(gl){const S=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))console.error(gl.getShaderInfoLog(o));return o};const p=gl.createProgram();gl.attachShader(p,S(gl.VERTEX_SHADER,'attribute vec2 a;void main(){gl_Position=vec4(a,0,1);}'));gl.attachShader(p,S(gl.FRAGMENT_SHADER,FS));gl.linkProgram(p);ok=gl.getProgramParameter(p,gl.LINK_STATUS);if(ok){gl.useProgram(p);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.bindAttribLocation(p,0,'a');gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);for(const k of'RTEDAGZO')U[k]=gl.getUniformLocation(p,k)}}
if(!ok)cv.style.background='radial-gradient(circle at 50% 38%,#000 0 14%,#ffc98a 15% 16%,#7a3511 22%,#050407 48%)';
const testa=document.querySelector('.gar header'),gar=$('gar'),passi=[...document.querySelectorAll('.gar-passi>*')];
const dim=()=>{const w=cv.clientWidth,h=cv.clientHeight,k=Math.min(devicePixelRatio||1,1.5)*q;const a=Math.round(w*k),b=Math.round(h*k);if(cv.width!==a||cv.height!==b){cv.width=a;cv.height=b}};
function via(){if(!raf&&vis&&ok)raf=requestAnimationFrame(d)}
function d(o){raf=0;if(!vis||!cv.clientWidth)return;const dt=o-ult;ult=o;if(dt<200){tt+=dt/1000;len=len*.9+dt*.1;if(len>34&&q>.34){q*=.86;len=20}}dim();
 const H=innerHeight,g=gar.getBoundingClientRect(),s=-g.top,stretto=innerWidth<800,c=passi.map((e,i)=>{const r=e.getBoundingClientRect();if(stretto&&i<2)e.style.opacity=ls(H*.42,H*.56,r.top);return 1-(r.top+r.height/2-H*(stretto?.72:.5))/H});
 const alto=ls(.1,.95,c[0]),giu=ls(.25,.95,c[1]),dx=.27*alto*(1-ls(.1,.8,c[1]))-.34*ls(.1,.8,c[1])*(1-ls(.1,.8,c[2]))+.37*ls(.1,.8,c[2]);mxs+=(mx-mxs)*.05;
 const E=(.2+(.95-.2)*alto)*(1-giu)+.075*giu,D=(stretto?27:17)+(stretto?5:4)*alto*(1-giu);
 const k=ls(0.,.7,s/H);testa.style.opacity=1-k*1.3;testa.style.visibility=k>.8?'hidden':'';
 const O=stretto?[0,.4-.1*k]:[.36*(1-k)+dx,.14*(1-k)];
 gl.viewport(0,0,cv.width,cv.height);gl.uniform2f(U.R,cv.width,cv.height);gl.uniform1f(U.T,fermo?12:tt+12);gl.uniform1f(U.E,E);gl.uniform1f(U.D,D);gl.uniform1f(U.A,mxs*.35);gl.uniform1f(U.G,G);gl.uniform1f(U.Z,1.15);gl.uniform2f(U.O,O[0],O[1]);gl.drawArrays(gl.TRIANGLES,0,3);cv.dataset.q=q.toFixed(2);
 if(!fermo)via()}
const ro=new ResizeObserver(via);ro.observe(cv);const io=new IntersectionObserver(e=>{vis=e[0].isIntersecting;via()});io.observe(gar);addEventListener('scroll',via,{passive:true});addEventListener('pointermove',e=>{if(e.pointerType==='mouse')mx=e.clientX/innerWidth-.5});
$('grav').oninput=e=>{G=e.target.value/100;$('gravn').textContent=e.target.value+'%';via()};
// un'ora = sette anni
const FAT=7*365.25*24;let sec=0,ora0=performance.now();const pl=(n,a,b)=>`${n.toLocaleString('it-IT')} ${n===1?a:b}`;
setInterval(()=>{if(document.hidden||!cv.clientWidth){ora0=performance.now();return}const a=performance.now();sec+=(a-ora0)/1000;ora0=a;const s=Math.floor(sec),gg=Math.floor(sec*FAT/86400),y=Math.floor(gg/365.25),m=Math.floor((gg-y*365.25)/30.44);$('qui').textContent=s<60?pl(s,'secondo','secondi'):s<3600?pl(Math.floor(s/60),'minuto','minuti'):pl(Math.floor(s/3600),'ora','ore');$('terra').textContent=gg<60?pl(gg,'giorno','giorni'):y?pl(y,'anno','anni')+(m?` e ${pl(m,'mese','mesi')}`:''):pl(m,'mese','mesi')},250);
$('campi').innerHTML='<i></i>'.repeat(280);
// organo: ogni canna somma i suoi armonici
const N=[-24,-17,-12,-9,-5,0,3,7,10,12,15,19,22,24],NOMI=['La','Mi','La','Do','Mi','La','Do','Mi','Sol','La','Do','Mi','Sol','La'];let ac,out;const on={};
$('canne').innerHTML=N.map((s,i)=>`<button type="button" aria-label="${NOMI[i]}, canna ${i+1}" data-n="${i}" style="--h:${Math.round(100*Math.pow(2,-(s+24)/12*.42))}%"></button>`).join('');
const suona=i=>{if(on[i])return;if(!ac){ac=new(window.AudioContext||window.webkitAudioContext)();const l=ac.sampleRate*2.6,b=ac.createBuffer(2,l,ac.sampleRate);for(let c=0;c<2;c++){const x=b.getChannelData(c);for(let j=0;j<l;j++)x[j]=(Math.random()*2-1)*Math.pow(1-j/l,2.6)}const r=ac.createConvolver();r.buffer=b;out=ac.createGain();out.gain.value=.16;const w=ac.createGain();w.gain.value=.9;out.connect(ac.destination);out.connect(r);r.connect(w);w.connect(ac.destination)}ac.resume();const f=220*Math.pow(2,N[i]/12),g=ac.createGain();g.gain.setValueAtTime(0,ac.currentTime);g.gain.linearRampToValueAtTime(.5,ac.currentTime+.09);g.connect(out);const o=[[1,1],[2,.6],[3,.22],[4,.34],[6,.12],[8,.12]].map(([k,v])=>{const s=ac.createOscillator(),z=ac.createGain();s.frequency.value=f*k*(1+(Math.random()-.5)*.0012);z.gain.value=v*.4;s.connect(z);z.connect(g);s.start();return s});on[i]=[g,o];$('canne').children[i].classList.add('su')};
const zitto=i=>{const n=on[i];if(!n)return;delete on[i];const t=ac.currentTime;n[0].gain.cancelScheduledValues(t);n[0].gain.setTargetAtTime(0,t,.12);n[1].forEach(s=>s.stop(t+.9));$('canne').children[i].classList.remove('su')};
const dita={},C=$('canne'),sotto=e=>{const b=document.elementFromPoint(e.clientX,e.clientY)?.closest?.('.canne button');return b?+b.dataset.n:-1};
C.onpointerdown=e=>{const i=sotto(e);if(i<0)return;e.preventDefault();e.target.focus({preventScroll:true});dita[e.pointerId]=i;suona(i)};C.onpointermove=e=>{if(!(e.pointerId in dita))return;const i=sotto(e);if(i!==dita[e.pointerId]){zitto(dita[e.pointerId]);dita[e.pointerId]=i;if(i>=0)suona(i)}};
const su=e=>{if(e.pointerId in dita){zitto(dita[e.pointerId]);delete dita[e.pointerId]}};addEventListener('pointerup',su);addEventListener('pointercancel',su);
C.onkeydown=e=>{if((e.key===' '||e.key==='Enter')&&e.target.dataset.n){e.preventDefault();suona(+e.target.dataset.n)}};C.onkeyup=C.onfocusout=e=>{if(e.target.dataset?.n&&!Object.values(dita).includes(+e.target.dataset.n))zitto(+e.target.dataset.n)};
}
