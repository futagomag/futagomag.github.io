// L'apertura: un disco di luce si divide nei due gemelli del timbro, che si moltiplicano fino a diventare tutti gli articoli.
{const $=i=>document.getElementById(i),D=JSON.parse($('dati').textContent),P=$('porta'),cv=$('muro'),nota=$('nota'),buco=$('buco'),gem=[...document.querySelectorAll('.gemello')],fermo=matchMedia('(prefers-reduced-motion:reduce)').matches;
const N=D.length,RIGHE=Math.ceil(N/8),PASSO=[11,13,7].find(p=>N%p)||5,lim=(a,b,c)=>Math.max(b,Math.min(c,a)),mix=(a,b,t)=>a+(b-a)*t,fase=(q,a,b)=>{const t=lim((q-a)/(b-a),0,1);return t*t*(3-2*t)};
const gl=cv.getContext('webgl2',{antialias:false,alpha:false,powerPreference:'high-performance'});
const FRAG=`#version 300 es
precision highp float;uniform vec2 R,O,M;uniform float T,Z,S,C,H,A,F,SEL,DIM,N,RG,PS,CR;uniform vec3 K;uniform sampler2D muro,segno,tinte;out vec4 o;
const float RA=.42;
float h1(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float smin(float a,float b,float k){if(k<.001)return min(a,b);float h=max(k-abs(a-b),0.)/k;return min(a,b)-h*h*k*.25;}
float glifo(vec2 p,float k,int c){vec2 u=p/k/1200.+.5;float l=F*6.;float s=0.;float e=.018*F;for(int i=0;i<5;i++){float a=float(i)*1.2566;s+=textureLod(segno,u+vec2(cos(a),sin(a))*e,l)[c];}return s/5.;}
vec3 luce(vec3 c,vec2 f,float r){vec2 g=f/r-M*.28;float a=dot(g,g);return c*(1.28-.62*a)+vec3(.95,.72,.55)*.30*exp(-5.*dot(g-vec2(-.28,-.38),g-vec2(-.28,-.38)));}
void main(){vec2 px=vec2(gl_FragCoord.x,R.y-gl_FragCoord.y),v=px-R*vec2(.5,.5)-vec2(0.,C);float r=length(v);
vec3 nero=vec3(.040,.036,.047),col=nero;
float r3=r*r*r-H*H*H,rr=r3>0.?pow(r3,1./3.):0.;vec2 w=v*(rr/max(r,.001))/Z+O;
vec2 id=vec2(floor(w.x),floor(w.y+.5)),f=w-id-vec2(.5,0.);
float d=length(f)-RA,aa=length(vec2(dFdx(d),dFdy(d)));aa=min(aa,.2);
bool cen=id.y==0.&&(id.x==0.||id.x==-1.);
float idx=mod(mod(id.x+id.y*PS,N)+N,N);
float orlo=H>1.?smoothstep(H*1.015,H*1.10,r):1.;
vec3 tinta=texelFetch(tinte,ivec2(int(idx+.5),0),0).rgb;tinta=tinta*1.25+.05;
vec2 dx=dFdx(w)/(2.*RA)/vec2(8.,RG),dy=dFdy(w)/(2.*RA)/vec2(8.,RG);
vec2 u=clamp(f/(2.*RA)+.5,.004,.996);vec3 cop=textureGrad(muro,(vec2(mod(idx+.5,8.)-.5,floor((idx+.5)/8.))+u)/vec2(8.,RG),dx,dy).rgb;
float acceso=mix(1.,abs(idx-SEL)<.5?1.15:.58,DIM);
float ombra=smoothstep(R.y*.62,R.y*.1,abs(v.y))*.55+.45;
// tutti gli altri dischi
if(H<1.||rr>0.){float mor=mix(.055,aa,smoothstep(.35,1.,A));float a=smoothstep(mor,-mor,d)*smoothstep(0.,.45,A);
vec3 c=mix(luce(tinta,f,RA)*.8,cop,smoothstep(.45,1.,A))*acceso*ombra;a*=orlo;if(!cen)col=mix(col,c,a);}
// i due gemelli
vec2 c0=vec2(-.5*S,0.),c1=vec2(.5*S,0.);float d0=length(w-c0),d1=length(w-c1),dm=smin(d0,d1,.30*(1.-smoothstep(.6,1.,S)))-RA*(1.-.25*F);
float bordo=mix(mix(.085,.05,S),aa,smoothstep(.35,1.,A))+.12*F;float am=smoothstep(bordo,-bordo,dm);
if(H<1.||rr>0.){vec3 rosso=vec3(.84,.085,.075);float la=mix(.42,.004,smoothstep(.2,.95,S));vec3 c=mix(luce(rosso,w-c0,RA),luce(rosso,w-c1,RA),smoothstep(-la,la,w.x));
c+=vec3(.5,.12,.05)*smoothstep(-.10,.0,dm)*.4;
float k=.00054*mix(1.,1.22,S);vec2 q0=w-mix(vec2(-235.*k,0.),c0,S)-M*.012,q1=w-mix(vec2(159.*k,0.),c1,S)-M*.012;
float g=max(glifo(q0,k,0),glifo(q1,k,1));c=mix(c,vec3(1.,.95,.86),clamp(g*1.05,0.,1.)*(1.-smoothstep(.25,.6,A)));
c=mix(c,cop*acceso,smoothstep(.45,1.,A));c*=mix(1.,ombra,A);
am*=orlo;col=mix(col,c,am);col+=vec3(.42,.05,.04)*exp(-max(dm,0.)*7.)*(1.-am)*(1.-A)*.55;}
// il disco nel vuoto al centro
if(H>1.){float t=r/H;float a=smoothstep(.96,.62,t)*CR;vec3 c=K*(1.35-.55*t*t)+vec3(.9,.8,.7)*.12*exp(-6.*dot(v/H-vec2(-.25,-.4),v/H-vec2(-.25,-.4)));col=mix(col,c,a);}
float gr=h1(px+floor(T*12.)*vec2(17.3,9.1))-.5;float lum=dot(col,vec3(.3,.59,.11));col+=gr*(.030+.17*lum*(1.-smoothstep(.5,1.,A)*.75));
o=vec4(col,1.);}`;
let U,ok=false,W=0,HH=0,k=1,q=0,raf=0,vis=true,ult=0,t0=0,tt=0,drift=0,mx=0,my=0,smx=0,smy=0,px=-1,py=-1,sel=0,mostra=-1,cambio=0,scelto=false,col=[.7,.1,.1],dim=0,len=0,qual=1,st={};
if(gl)try{const mk=(t,s)=>{const x=gl.createShader(t);gl.shaderSource(x,s);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(x));return x},p=gl.createProgram();
gl.attachShader(p,mk(gl.VERTEX_SHADER,'#version 300 es\nvoid main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(p*2.-1.,0,1);}'));gl.attachShader(p,mk(gl.FRAGMENT_SHADER,FRAG));gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(p));gl.useProgram(p);
U=new Proxy({},{get:(o,n)=>o[n]??=gl.getUniformLocation(p,n)});gl.bindVertexArray(gl.createVertexArray());
const tex=(n,src,mip,w,h)=>{gl.activeTexture(gl.TEXTURE0+n);const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);w?gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA8,w,h,0,gl.RGBA,gl.UNSIGNED_BYTE,src):gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,src);
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);if(mip){gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR)}else gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,w?gl.NEAREST:gl.LINEAR)};
// i due gemelli del timbro, uno nel rosso e uno nel verde
const G=[['M90 617Q185 557 258 491Q332 425 385 355Q438 285 470 212Q491 162 488 123Q486 84 468 60Q451 35 426 30Q402 25 378 42Q353 60 336 106Q326 156 304 220Q283 284 250 354Q218 423 174 490Q131 556 78 609ZM302 745 373 822 499 710Q494 700 486 696Q477 692 458 689Q445 580 420 470Q394 361 346 258Q299 154 222 64Q144 -25 27 -94L17 -86Q91 -9 144 88Q197 186 232 295Q266 404 286 518Q306 633 315 745ZM371 745V717H53L44 745Z',263,'#f00'],['M570 743Q595 567 652 432Q708 298 794 200Q879 102 989 34L986 21Q936 12 902 -20Q868 -51 859 -95Q714 39 642 246Q570 452 551 738ZM761 745 837 826 969 707Q964 697 954 693Q945 689 925 686Q912 587 888 492Q865 397 826 310Q786 223 724 148Q661 72 570 10Q479 -51 353 -95L345 -86Q454 -19 530 72Q607 162 657 270Q707 378 735 498Q763 618 775 745ZM831 745V717H494L485 745Z',657,'#0f0']];
const s=document.createElement('canvas');s.width=s.height=1024;const g=s.getContext('2d');g.fillStyle='#000';g.fillRect(0,0,1024,1024);g.globalCompositeOperation='lighter';for(const [d,x,c] of G){g.setTransform(1024/1200,0,0,-1024/1200,512-x*1024/1200,512+364*1024/1200);g.fillStyle=c;g.fill(new Path2D(d))}
tex(1,s,true);const ti=new Uint8Array(N*4);D.forEach((a,i)=>{const c=parseInt(a.c.slice(1),16);ti.set([c>>16,c>>8&255,c&255,255],i*4)});tex(2,ti,false,N,1);tex(0,new Uint8Array([90,60,60,255]),false,1,1);gl.uniform1i(U.muro,0);gl.uniform1i(U.segno,1);gl.uniform1i(U.tinte,2);
const im=new Image();im.onload=()=>{tex(0,im,true);via()};im.src=cv.dataset.muro;ok=true}catch(e){console.warn(e)}
if(!ok||fermo)P.classList.add('ferma-porta');if(!ok)P.classList.add('senza');
const rgb=c=>{const n=parseInt(c.slice(1),16);return[(n>>16)/255,(n>>8&255)/255,(n&255)/255]};
const scrivi=i=>{if(i===mostra)return;mostra=i;const a=D[i];buco.href=a.h;buco.innerHTML='';const s=document.createElement('span'),b=document.createElement('b'),e=document.createElement('i');s.textContent=a.r+', '+a.d;b.textContent=a.t;b.style.fontSize=`calc(var(--rb)*${a.t.length>38?.205:a.t.length>26?.235:.28})`;e.textContent='Leggi';buco.append(s,b,e);adatta();buco.classList.remove('nuovo');void buco.offsetWidth;buco.classList.add('nuovo')};
// il titolo si rimpicciolisce finche' sta tutto dentro il disco
const adatta=()=>{const c=buco.getBoundingClientRect(),R=c.width/2,b=buco.querySelector('b');if(!R)return;for(let n=0;n<9;n++){let m=0;for(const e of buco.children){const g=document.createRange();g.selectNodeContents(e);for(const q of g.getClientRects())for(const x of[q.left,q.right])for(const y of[q.top,q.bottom])m=Math.max(m,Math.hypot(x-c.left-R,y-c.top-R))}if(m<=R*1.08)break;b.style.fontSize=parseFloat(getComputedStyle(b).fontSize)*.93+'px'}};
const misura=()=>{k=Math.min(devicePixelRatio||1,W<700?2:1.5)*qual;W=cv.clientWidth;HH=cv.clientHeight;cv.width=W*k;cv.height=HH*k;mostra=-1};
const cella=(x,y)=>{// quale articolo c'e' sotto un punto: la stessa deformazione dello shader
 const vx=x-W/2,vy=y-HH/2-st.C,r=Math.hypot(vx,vy),r3=r**3-st.H**3;if(r3<=0)return -1;const s=Math.cbrt(r3)/r/st.Z,wx=vx*s+st.O,wy=vy*s,a=Math.floor(wx),b=Math.floor(wy+.5);if(Math.hypot(wx-a-.5,wy-b)>.44)return -1;return(((a+b*PASSO)%N)+N)%N};
function disegna(o){raf=0;if(!vis||!ok||!W)return;const dt=Math.min(60,o-ult||16);ult=o;if(!t0)t0=o;tt+=dt/1000;
 len=len*.95+dt*.05;if(tt>2&&len>30&&qual>.5){qual*=.8;len=16;misura()}
 const r=P.getBoundingClientRect(),z=fermo?1:lim(-r.top/(P.offsetHeight-HH),0,1);q=fermo?1:q+(z-q)*Math.min(1,dt*.011);
 const m=Math.min(W,HH),stretto=W<700,s=fase(q,.03,.30),a=fase(q,.40,.74),h=fase(q,.60,.86),Z0=m*(stretto?.98:.86),Z1=Math.min(Z0,W/(stretto?2.02:2.2)),Z2=lim(W/12.4,78,136),Z=q<.36?Z0*Math.pow(Z1/Z0,s):Z1*Math.pow(Z2/Z1,fase(q,.36,.74)),R=(stretto?W*.40:Math.min(W*.235,HH*.35));
 const attivo=h>.6;if(h>.05){if(!fermo)drift+=dt*.00013*h}else drift=0;smx+=(mx-smx)*.06;smy+=(my-smy)*.06;
 st={C:stretto?-HH*.02:0,H:R*h,Z,O:drift*h};
 if(attivo){let i=px>=0?cella(px,py):-1;if(i>=0){sel=i;scelto=true;cambio=o}else if(!fermo&&o-cambio>(scelto?5200:3400)&&!buco.matches(':hover,:focus-visible')){scelto=false;cambio=o;sel=(sel+1)%Math.min(N,12)}scrivi(sel)}
 dim+=((attivo?1:0)-dim)*Math.min(1,dt*.006);const cc=rgb(D[Math.max(0,sel)].c);for(let i=0;i<3;i++)col[i]+=(cc[i]-col[i])*Math.min(1,dt*.007);
 gl.viewport(0,0,cv.width,cv.height);gl.uniform2f(U.R,cv.width,cv.height);gl.uniform2f(U.O,st.O,0);gl.uniform2f(U.M,smx,smy);gl.uniform1f(U.T,tt);gl.uniform1f(U.Z,Z*k);gl.uniform1f(U.S,s);gl.uniform1f(U.C,st.C*k);gl.uniform1f(U.H,st.H*k);gl.uniform1f(U.A,a);gl.uniform1f(U.F,fermo?0:Math.pow(1-lim((o-t0-150)/1900,0,1),2.2));gl.uniform1f(U.SEL,sel);gl.uniform1f(U.DIM,dim);gl.uniform1f(U.N,N);gl.uniform1f(U.RG,RIGHE);gl.uniform1f(U.PS,PASSO);gl.uniform1f(U.CR,h);gl.uniform3f(U.K,...col);gl.drawArrays(gl.TRIANGLES,0,3);
 nota.style.opacity=1-lim(q*9,0,1);const g=fase(q,.20,.30)*(1-fase(q,.36,.42));gem.forEach((e,i)=>{e.style.opacity=g;e.style.pointerEvents=g>.5?'auto':'none';e.style.transform=`translate(-50%,0) translate(${W/2+(i?1:-1)*.5*Z}px,${HH/2+st.C+.42*Z+(stretto?22:26)}px)`});
 P.style.setProperty('--rb',R+'px');P.style.setProperty('--cy',st.C+'px');buco.style.opacity=fase(q,.80,.90);buco.style.visibility=h>.7?'visible':'hidden';cv.style.cursor=attivo&&px>=0&&cella(px,py)>=0?'pointer':'';
 if(!fermo)raf=requestAnimationFrame(disegna)}
const via=()=>{if(!raf&&vis&&ok)raf=requestAnimationFrame(disegna)};
new ResizeObserver(()=>{W=cv.clientWidth;misura();via()}).observe(cv);new IntersectionObserver(e=>{vis=e[e.length-1].isIntersecting;via()}).observe(P);
let giu=null;const punto=e=>{const b=cv.getBoundingClientRect();return[e.clientX-b.left,e.clientY-b.top]};
P.addEventListener('pointermove',e=>{const [x,y]=punto(e);if(e.pointerType==='mouse'){mx=x/W*2-1;my=y/HH*2-1;[px,py]=e.target===cv?[x,y]:[-1,-1]}});
P.addEventListener('pointerleave',()=>{px=-1;mx=my=0});
cv.onpointerdown=e=>{giu=[e.clientX,e.clientY,e.pointerType]};cv.onclick=e=>{if(giu&&Math.hypot(e.clientX-giu[0],e.clientY-giu[1])>9)return;const i=st.Z&&dim>.3?cella(...punto(e)):-1;if(i<0)return;if(giu&&giu[2]==='mouse'){scrivi(i);buco.click()}else{sel=i;scelto=true;cambio=performance.now();scrivi(i);via()}};
if(ok)scrivi(0);else{let i=0;const f=()=>{scrivi(i++%Math.min(N,12))};f();fermo||setInterval(()=>buco.matches(':hover,:focus-visible')||f(),5200)}}
