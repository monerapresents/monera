try{history.scrollRestoration='manual'}catch(e){}
addEventListener('pageshow',e=>{if(e.persisted)location.reload()});
{
const TG = 'monerapresents';
/* ── Наборы: названия, тексты и цены правятся здесь ─────────────── */
const SETS = [
  {id:'drummer', name:'Рождественский Щелкунчик', price:6900, verb:'Барабанная дробь',
   text:'Щелкунчик — заводная музыкальная фигурка, хранящая магию рождественской сказки. Дополнена декоративным венком и представлена в прозрачной подарочной упаковке с красным бархатным бантом.',
   spots:[[478,700,2.3,'корона и лицо'],[470,965,2.1,'подставка с ромбами'],[470,560,2.1,'бархатный бант']]},
  {id:'rider', name:'Легенда о Щелкунчике', price:6900, verb:'Покачать коня',
   text:'Щелкунчик на лошадке — очаровательная фигурка на декоративной качающейся лошадке, дополненная праздничным декором. Представлена в прозрачной упаковке с изумрудной бархатной лентой.',
   spots:[[520,690,2.3,'всадник'],[430,770,2.2,'лошадка'],[470,975,2.1,'бархатный шар и хвоя']]},
  {id:'carousel', name:'Время чудес', price:5700, verb:'Повернуть композицию', verb2:'Повернуть композицию',
   text:'Атмосфера Рождества в каждой детали: сказочная карусель, праздничная кружка, хвойные акценты и сладкие угощения. Подарок, который создаёт настроение.',
   spots:[[570,900,2.2,'карусель'],[375,950,2.2,'кружка'],[440,690,2.1,'ягоды на крышке']],
   backSpots:[[320,1020,2.2,'сладости'],[540,960,2,'хвойная композиция'],[400,860,2.2,'карусель']]},
  {id:'magic', name:'Волшебная карусель', price:5200, verb:'Покрутить карусель',
   text:'Немного рождественской магии в прозрачной упаковке: карусель с лошадками, праздничная кружка, изящный декор, сладкие комплименты и уютное настроение праздника.',
   spots:[[570,880,2.2,'карусель',1],[385,900,2.2,'кружка'],[420,1040,2.2,'лента']]},
  {id:'basket', name:'Сладкое Рождество', price:9900, verb:'Зажечь свечу',
   text:'Всё, чтобы создать маленькое рождественское чудо: сказочный Щелкунчик, хвойное оформление со свечой, сладкие комплименты и игристое (не входит в стоимость композиции). Всё бережно собрано в плетёную корзину, готовую стать особенным подарком.',
   spots:[[515,630,2.2,'щелкунчик'],[690,880,2,'Lindor'],[495,880,2.2,'сладости']]},
  {id:'piano', name:'Красный бархат', price:5900, verb:'Зажечь свечи', flip:1,
   text:'Рождественская композиция из декоративной хвои, ягод и свечей в красном бархатном кашпо. Дополнена праздничной лентой и изящной фигуркой оленя.',
   spots:[[520,845,2.2,'олень'],[470,1050,2,'бархатное кашпо'],[590,770,2.2,'ягоды и шары']]},
];
let avg=.016,wait=0,Q=1;
const SRC = {drummer:'drummer.jpg?v=23',rider:'rider.jpg?v=23',carousel:'carousel.jpg?v=23',carouselBack:'carousel-back.jpg?v=23',magic:'magic.jpg?v=23',hero:'hero.jpg?v=23',basket:'basket.jpg?v=23',piano:'piano.jpg?v=23',paper:'paper.jpg?v=23'};

/* вид сцены: фон, центр предмета (u,v), масштаб на компьютере (к высоте) и телефоне (к ширине) */
const VIEW = {
  drummer:{tex:'drummer',bg:[204,193,180],c:[.5,.48],d:2.05,m:2.05,ink:'dark',warp:[.51,.46,.1,.12]},
  rider:{tex:'rider',bg:[204,196,186],c:[.5,.5],d:2.15,m:2.15,ink:'dark',warp:[.53,.48,.12,.11]},
  carousel:{tex:'carousel',bg:[206,194,180],c:[.5,.53],d:2.3,m:1.95,ink:'dark'},
  carouselBack:{tex:'carouselBack',bg:[206,194,180],c:[.5,.53],d:2.3,m:1.95,ink:'dark'},
  magic:{tex:'magic',bg:[206,194,180],c:[.51,.53],d:2.4,m:2.05,ink:'dark',spin:[.6036,.5323,.0914,.0598]},
  basket:{tex:'basket',bg:[208,197,184],c:[.5,.47],d:1.7,m:1.0,ink:'dark',fl:[[.4575,.2415]]},
  piano:{tex:'piano',bg:[214,203,190],c:[.5,.51],d:1.95,m:1.3,mcy:.3,fs:.019,ink:'dark',flip:1,fl:[[.4277,.3618],[.4904,.3947]]},
  paper:{tex:'paper',bg:[230,222,209],c:[.5,.5],d:1,m:1,ink:'dark',paper:1},
};
VIEW.hero = {mcy:.4,tex:'hero',bg:[88,16,24],c:[.5,.5],d:1.18,m:1.3,ink:'light',hero:1};

const $ = s => document.querySelector(s), clamp = (x,a=0,b=1) => Math.min(b,Math.max(a,x)), lerp=(a,b,t)=>a+(b-a)*t;
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const rub = n => n.toLocaleString('ru-RU')+' ₽';
const tgLink = s => `https://t.me/${TG}?text=${encodeURIComponent(`Здравствуйте! Хочу узнать подробности о наборе «${s.name}».`)}`;
const el = (h)=>{const t=document.createElement('template');t.innerHTML=h.trim();return t.content.firstChild};

/* ── Разметка сцен ── */
for (const s of SETS) {
  const spots = (list,cls)=>list.map((p,i)=>`<button class="spot ${cls}" data-i="${i}" aria-label="Рассмотреть: ${p[3]}"></button>`).join('');
  $('#main').append(el(`<section class="scene ${s.flip?'flip':''} ${VIEW[s.id].ink}ink" id="${s.id}" data-scene="${s.id}"><div class="stick">
    <div class="spots">${spots(s.spots,'front')}${s.backSpots?spots(s.backSpots,'rear'):''}</div>
    <div class="copy"><h2>${s.name}</h2><p class="desc">${s.text}</p><p class="price">${rub(s.price)}</p>
    <div class="acts"><a class="btn" href="${tgLink(s)}" target="_blank" rel="noopener">Узнать подробности</a>${s.verb?`<button class="verb">${s.verb}</button>`:''}</div></div>
    <button class="look">Назад</button></div></section>`));
  $('#shelf').append(el(`<a class="item" href="${tgLink(s)}" target="_blank" rel="noopener"><img alt="" src="" data-src="${s.id}"><b>${s.name}</b><span>${rub(s.price)}</span></a>`));
}
document.querySelectorAll('img[data-src]').forEach(i=>i.src=SRC[i.dataset.src]);
const secs=[...document.querySelectorAll('[data-scene]')];
const copies=secs.map(x=>x.querySelector('.copy'));
const st={}; for(const k in VIEW) st[k]={z:1,tz:1,f:[.5,.5],lit:0,tlit:0,rot:0,dy:0,kick:-99,back:false,flip:1};

/* ── WebGL ── */
const cv=$('#gl'), gl=cv.getContext('webgl2',{antialias:false,alpha:false});
const VS=`#version 300 es
in vec2 p;void main(){gl_Position=vec4(p,0.,1.);}`;
const FS=`#version 300 es
precision highp float;
uniform vec2 R;uniform float T,P,tip,torn,dpr,mob;uniform vec2 M;
uniform sampler2D tA,tB,tP;uniform vec4 rA,rB,wA,wB,pr;uniform vec3 bA,bB;
uniform vec4 xA,xB; /* rot, dy, lit, side: -1 текст справа, 1 слева */
uniform vec4 fA,fB,sA,sB; uniform vec2 spA,spB; uniform vec2 kind; /* 1 = бумага */
out vec4 o;
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*n(p);p=mat2(1.6,1.2,-1.2,1.6)*p;a*=.5;}return s;}
float ice(vec2 p){float a=.55,s=0.;for(int i=0;i<4;i++){s+=a*(1.-abs(2.*n(p)-1.));p=mat2(1.1,1.7,-1.7,1.1)*p;a*=.5;}return s;}
float gLB=0.,gFS=.034; vec4 gSpin=vec4(0);
float lum(vec3 c){return dot(c,vec3(.3,.6,.1));}
vec3 paper(vec2 px,float logo){
  vec2 uv=(px-pr.xy)/pr.zw;
  vec2 q=1.-abs(mod(uv,2.)-1.),pl=vec2(q.x,abs(mod(uv.y,.6)-.3)+.02);
  float in_=logo*smoothstep(.0,.05,uv.x)*smoothstep(1.,.95,uv.x)*smoothstep(.30,.36,uv.y)*smoothstep(.64,.58,uv.y);
  vec3 a=texture(tP,pl).rgb/textureLod(tP,pl,5.).rgb;
  vec3 b=texture(tP,uv).rgb/textureLod(tP,uv,5.).rgb;
  vec3 r=mix(a,b,in_);
  vec2 e=vec2(2./960.,0.);
  vec2 g=vec2(lum(texture(tP,uv+e.xy).rgb)-lum(texture(tP,uv-e.xy).rgb),lum(texture(tP,uv+e.yx).rgb)-lum(texture(tP,uv-e.yx).rgb))*in_;
  vec2 L=M-px;float d=length(L)/R.y;
  float pool=exp(-d*d*3.);
  vec3 c=vec3(.925,.885,.825)*mix(vec3(1.),r,1.2);
  c+=dot(g,L/(length(L)+60.*dpr))*1.1*pool;
  c*=.9+.16*pool; c*=1.-.1*length(px/R-.5);
  return c;
}
vec3 scene(sampler2D t,vec4 r,vec3 bg,vec4 w,vec4 x,vec4 fl,float kd,vec2 px,vec4 sp,float ang){
  if(kd>.5)return paper(px,0.);
  vec2 uv=(px-r.xy)/r.zw; float ar=r.z/r.w; gSpin=vec4(0);
  /*SPIN*/if(sp.z>0.&&abs(ang)>.0001){float dx=(uv.x-sp.x)/sp.z,dy=abs(uv.y-sp.y)/sp.w;
    if(abs(dx)<1.&&dy<1.){
      /* карусель как цилиндр: передняя дуга ±1 рад повторяется по кругу, стыки мягко смешаны */
      const float A=.66,F=.13; float u=mod(asin(dx)+ang+A,2.*A)-A; float u2=u-sign(u)*2.*A; float wb=.5*smoothstep(A-F,A,abs(u));
      vec2 tx=vec2(textureSize(t,0)); float xp=uv.x*tx.x, cp=sp.x*tx.x;
      float mk=smoothstep(1.,.86,dy)*smoothstep(1.,.9,abs(dx))*smoothstep(5.,10.,abs(xp-cp))*smoothstep(4.,9.,abs(xp-508.)); float pm=mod(ang,2.*A); mk*=smoothstep(0.,.1,min(pm,2.*A-pm));
      float x1=sp.x+sp.z*sin(u),x2=sp.x+sp.z*sin(u2);
      float L=max(0.,log2(tx.x/r.z))+gLB; vec3 c1=textureLod(t,vec2(x1,uv.y),L).rgb,c2=textureLod(t,vec2(x2,uv.y),L).rgb;
      gSpin=vec4(mix(c1,c2,wb),mk);}}/*END*/
  vec2 wd=(uv-w.xy)/max(w.zw,vec2(.001));
  float m=smoothstep(1.,.62,length(wd)); m*=step(.01,w.z);
  vec2 pv=vec2(w.x,w.y+w.w); vec2 q=(uv-pv)*vec2(ar,1.);
  float a=x.x*m; q=mat2(cos(a),-sin(a),sin(a),cos(a))*q; uv=q/vec2(ar,1.)+pv; uv.y+=x.y*m;
  vec2 ov=max(max(.006-uv,uv-.994),0.); float d=length(ov*vec2(ar,1.));
  vec3 c;
  if(d<=0.){float L0=max(0.,log2(float(textureSize(t,0).x)/r.z));c=textureLod(t,uv,L0+gLB).rgb;
    /* мягкая резкость: фото меньше экрана, поэтому подчёркиваем мелкие детали; в переходах (gLB>0) не трогаем */
    vec3 bl=textureLod(t,uv,L0+gLB+1.7).rgb; c=clamp(c+(c-bl)*.42*(1.-clamp(gLB,0.,1.)),0.,1.);
    c=mix(c,gSpin.rgb,gSpin.w);}
  else{c=vec3(0);float rot=h(px)*6.28;for(int i=0;i<8;i++){float an=rot+float(i)*.785;vec2 u=uv+vec2(cos(an),sin(an))*d*.16*(.4+.6*h(px+float(i)));u=clamp(u,.006,.994);u.y+=(h(px+float(i)*3.)-.5)*min(d,.25)*.5;u.y=clamp(u.y,.006,.994);c+=textureLod(t,u,min(d*30.,6.)).rgb;}c/=8.;c=mix(c,bg,smoothstep(0.,.42,d));}
  if(mob<.5)c=mix(c,bg,smoothstep(.84,1.16,abs(uv.x-.5)*2.));
  /* спокойное поле под текст */
  vec2 s=px/R; float sh=mob>.5?smoothstep(.46,.64,s.y):(x.w>0.?smoothstep(.62,.27,s.x):smoothstep(.38,.73,s.x))*.96;
  c=mix(c,bg,sh*step(.01,abs(x.w))*min(abs(x.w),1.));
  /* свечи */
  if(x.z>.002){
    vec3 base=c; c*=mix(vec3(1.),vec3(.34,.28,.26),x.z);
    for(int i=0;i<2;i++){vec2 f=i==0?fl.xy:fl.zw;if(f.x<.001)continue;
      vec2 tp=r.xy+f*r.zw; vec2 v=(px-tp)/r.w; float fk=.9+.1*n(vec2(T*5.,float(i)*9.))+.06*sin(T*11.+float(i));
      float dd=length(v*vec2(1.,.9)); c+=base*vec3(1.5,.92,.5)*exp(-dd*3.2*.034/gFS)*x.z*fk*.5; c+=vec3(1.,.5,.16)*exp(-dd*16.)*.3*x.z*fk;
      vec2 p=v/gFS; p.y=-p.y+.15; p.x+=(n(vec2(T*2.2+float(i)*7.,p.y*.8))-.5)*.5*max(p.y,0.);
      float y=p.y/2.4; float wd2=.46*sqrt(max(y,0.))*pow(max(1.-y,0.),.75)*1.7;
      float fm=smoothstep(wd2+.14,wd2-.1,abs(p.x))*step(0.,y)*step(y,1.);
      vec3 fc=mix(vec3(1.,.72,.25),vec3(1.,.98,.88),smoothstep(wd2,wd2*.3,abs(p.x))); fc=mix(vec3(1.,.55,.2),fc,smoothstep(0.,.25,y));
      c=mix(c,fc,fm*x.z);
    }
  }
  float l=length(px-M)/R.y; c*=mix(.93,1.16,exp(-l*l*7.));
  return c;
}
void main(){
  vec2 px=vec2(gl_FragCoord.x,R.y-gl_FragCoord.y); vec3 c;
  bool inPaper=torn<.5; float gap=-1.,s=0.,jag;
  if(inPaper){
    float y=px.y/R.y; jag=(fbm(vec2(px.y/dpr*.012,3.))-.5)*70.+(n(vec2(px.y/dpr*.25,1.))-.5)*7.;
    s=px.x-R.x*.5-jag*dpr; float a=tip-y; gap=a>0.?pow(a,1.15)*R.x*.34:-1.;
  }
  if(inPaper&&abs(s)>=gap){
    float g=max(gap,0.); vec2 q=px; q.x-=sign(s)*g; c=paper(q,1.);
    if(gap>0.){float e=(abs(s)-gap)/dpr; float w=4.+9.*fbm(vec2(px.y/dpr*.05,sign(s)*5.))*min(gap/20.,1.);
      c*=1.+.07*exp(-e/50.)-.16*exp(-pow((e-w-7.)/7.,2.)); if(e<w)c=vec3(.975,.965,.945)*(.94+.06*n(px/dpr*.7));}
    o=vec4(c,1.);return;
  }
  /* мягкий переход: шёлковая волна снизу вверх, расфокус и тёплый отблеск. scene() встраивается только дважды — так шейдер собирается и на телефонах */
  float m=P>=.999?1.:0.,band=0.;
  if(P>.001&&P<.999){vec2 sv=px/R; vec2 q=px/R.y;
    float f=(1.-sv.y)*.62+fbm(q*1.3+vec2(0.,T*.03))*.38;
    float th=P*1.5-.25; m=smoothstep(th+.2,th-.2,f);
    band=exp(-pow((f-th)/.16,2.))*sin(P*3.1416);}
  bool tr=P>.001&&P<.999; vec3 A=vec3(0),B=vec3(0);
  if(m<.999){gLB=tr?2.2*smoothstep(0.,.85,P):0.; gFS=spA.y>0.?spA.y:.034; A=scene(tA,rA,bA,wA,xA,fA,kind.x,px,sA,spA.x);}
  if(m>.001){gLB=tr?2.2*(1.-smoothstep(.15,1.,P)):0.; gFS=spB.y>0.?spB.y:.034; B=scene(tB,rB,bB,wB,xB,fB,kind.y,px,sB,spB.x);}
  gLB=0.; c=mix(A,B,m); c+=vec3(1.,.86,.66)*band*.07; c=mix(c,c*vec3(1.04,1.,.96),band*.5);
  if(inPaper)c*=1.-.6*exp(-(gap-abs(s))/(26.*dpr));
  c+=(h(px+fract(T))-.5)*.014; o=vec4(c,1.);
}`;
let U={},tex={},dim={},pg,ok=!!gl,W=1,H=1,D=1;
if(ok){
  /* если телефон не собрал полный шейдер — пробуем облегчённый (без вращения карусели), а не выключаем всю анимацию */
  const sh=(t,src)=>{const x=gl.createShader(t);gl.shaderSource(x,src);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS)){console.warn(gl.getShaderInfoLog(x));return null}return x};
  const build=fs=>{const v=sh(gl.VERTEX_SHADER,VS),f=sh(gl.FRAGMENT_SHADER,fs);if(!v||!f)return null;const g=gl.createProgram();gl.attachShader(g,v);gl.attachShader(g,f);gl.linkProgram(g);return gl.getProgramParameter(g,gl.LINK_STATUS)?g:null};
  pg=build(FS)||build(FS.replace(/\/\*SPIN\*\/[\s\S]*?\/\*END\*\//,''));ok=!!pg;
}
if(ok){gl.useProgram(pg);
  gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
  const l=gl.getAttribLocation(pg,'p');gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,2,gl.FLOAT,false,0,0);
  for(const u of ['R','T','P','tip','torn','dpr','mob','M','tA','tB','tP','rA','rB','wA','wB','pr','bA','bB','xA','xB','fA','fB','sA','sB','spA','spB','kind'])U[u]=gl.getUniformLocation(pg,u);
  ['tA','tB','tP'].forEach((u,i)=>gl.uniform1i(U[u],i));
}
/* картинка не загрузилась (плохая сеть) — пробуем ещё до 4 раз, прежде чем сдаться */
const load=(k,n=0)=>new Promise(res=>{const im=new Image();im.onload=()=>{try{
  dim[k]=[im.naturalWidth,im.naturalHeight];
  const t=tex[k]=gl.createTexture();gl.activeTexture(gl.TEXTURE3);gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,im);
  gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.MIRRORED_REPEAT);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.MIRRORED_REPEAT);
  }catch(e){delete tex[k]}res(im)};im.onerror=()=>{if(n<4)setTimeout(()=>load(k,n+1).then(res),600*(n+1));else res(null)};im.src=SRC[k]+(n?(SRC[k].includes('?')?'&':'?')+'r='+n:'')});
const isMob=()=>W<=760||W/H<.9;
function size(){if(W===innerWidth&&H===cv.clientHeight)return;W=innerWidth;H=cv.clientHeight||innerHeight;D=Math.min(devicePixelRatio||1,2.5,Math.sqrt(5e6/(W*H)))*Q;cv.width=W*D;cv.height=H*D;snowSize()}

/* ── Камера ── */
const mouse={x:innerWidth*.5,y:innerHeight*.38,sx:innerWidth*.5,sy:innerHeight*.38};
addEventListener('pointermove',e=>{mouse.x=e.clientX;mouse.y=e.clientY;const b=e.target.closest?.('.btn');if(b){const r=b.getBoundingClientRect();b.style.setProperty('--x',e.clientX-r.left+'px');b.style.setProperty('--y',e.clientY-r.top+'px')}},{passive:true});
function rect(k,drift=0,s=st[k]){
  const v=VIEW[k],[iw,ih]=dim[v.tex]||[3,4],ar=iw/ih,mob=isMob(),vh=innerHeight;
  let w,h,x,y,cx,cy;
  if(mob){w=Math.max(W*v.m,W);if(v.hero)w=Math.min(Math.max(w,vh*.36),vh*.62);h=w/ar;cx=W/2;cy=vh*(v.mcy||.35)}
  else{h=H*v.d;w=h*ar;cx=W*(v.flip?.335:.665);cy=H*.52}
  x=cx-w*v.c[0];y=cy-h*v.c[1];
  if(!mob){y=clamp(y,H-h,0);if(v.flip)x=Math.min(x,0)}else y=Math.min(y,0);
  if(v.hero&&drift<1&&k==='hero'){const z=lerp(mob?1.18:1.1,1.02,drift),u=[.52,.42];const ax=x+w*u[0],ay=lerp(mob?vh*.32:H*.5,y+h*u[1],drift);x=ax-w*z*u[0];y=ay-h*z*u[1];w*=z;h*=z}
  const z=s.z; if(z!==1){const t=clamp((z-1)/(s.full-1||1)),px=x+w*s.f[0],py=y+h*s.f[1];const ax=lerp(px,W/2,t),ay=lerp(py,vh*.45,t);w*=z;h*=z;x=ax-w*s.f[0];y=ay-h*s.f[1]}
  if(!calm){x+=(W/2-mouse.sx)/W*18;y+=(innerHeight/2-mouse.sy)/innerHeight*10*(mob?0:1)}
  return [x,y,w,h];
}
const texKey=k=>k==='carousel'&&st.carousel.back?'carouselBack':k;
function side(k){const v=VIEW[k];if(v.paper)return 0;const s=st[k==='carouselBack'?'carousel':k];return (v.flip?-1:1)*(1-clamp((s.z-1)*2))}

/* ── Цикл ── */
let gS=0,tip=0,tipT=0,torn=false,auto=false,drag=null,last=0,cur='hero',lastY=0;
/* послайдовая прокрутка: если остановились посреди перехода — мягко доезжаем до ближайшего подарка по направлению движения */
let snapT=0,snapA=null,touching=false,lastSY=scrollY,dir=1;
const ease=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
function snapTo(y){const y0=scrollY,d=y-y0;if(Math.abs(d)<2)return;const dur=Math.min(900,420+Math.abs(d)*.35),t0=performance.now();
  document.documentElement.style.scrollBehavior='auto';
  const step=now=>{if(!snapA)return;const k=clamp((now-t0)/dur);scrollTo(0,y0+d*ease(k));if(k<1)snapA=requestAnimationFrame(step);else{snapA=null;document.documentElement.style.scrollBehavior=''}};snapA=requestAnimationFrame(step)}
function trySnap(){if(touching||snapA||!torn||document.querySelector('.zoomed'))return;const vh=innerHeight;
  for(let j=1;j<secs.length;j++){const r=secs[j].getBoundingClientRect(),p=(vh-r.top)/vh;if(p>.004&&p<.996){
    const fwd=dir>0?p>.12:p>.88;snapTo(r.top+scrollY-(fwd?0:vh));return}}}
const stopSnap=()=>{if(snapA){cancelAnimationFrame(snapA);snapA=null;document.documentElement.style.scrollBehavior=''}};
addEventListener('wheel',stopSnap,{passive:true});
addEventListener('touchstart',()=>{touching=true;stopSnap()},{passive:true});
addEventListener('touchend',()=>{touching=false;clearTimeout(snapT);snapT=setTimeout(trySnap,180)},{passive:true});
addEventListener('scroll',()=>{if(snapA)return;const y=scrollY;if(y!==lastSY)dir=y>lastSY?1:-1;lastSY=y;clearTimeout(snapT);snapT=setTimeout(trySnap,170)},{passive:true});
function where(){
  const vh=innerHeight;let i=0;
  for(let j=1;j<secs.length;j++){const t=secs[j].getBoundingClientRect().top;if(t<vh*.999)i=j}
  if(i===0)return [0,0,0];
  const t=secs[i].getBoundingClientRect().top,p=clamp((vh-t)/vh);return [p>=1?i:i-1,p>=1?i:i,p>=1?0:p];
}
function setScene(p,k,s,r){
  const v=VIEW[k],f=v.fl||[],w=v.warp||[0,0,0,0];
  gl.activeTexture(p==='A'?gl.TEXTURE0:gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,tex[v.tex]||tex.paper);
  gl.uniform4f(U['r'+p],...r.map(n=>n*D));gl.uniform3f(U['b'+p],...v.bg.map(n=>n/255));gl.uniform4f(U['w'+p],...w);
  gl.uniform4f(U['x'+p],s.rot,s.dy,s.lit,side(k));gl.uniform4f(U['f'+p],...(f[0]||[0,0]),...(f[1]||[0,0]));gl.uniform4f(U['s'+p],...(v.spin||[0,0,0,0]));gl.uniform2f(U['sp'+p],s.ang||0,v.fs||0);
}
/* качество снижаем только при долгих реальных тормозах и не ниже 80%, а когда снова плавно — возвращаем */
function tune(dt){if(dt>.1||document.hidden)return;avg=lerp(avg,dt,.04);++wait;
  if(wait>120&&avg>.034&&Q>.8){Q=.8;wait=0;avg=.016;W=0;size()}
  else if(wait>240&&avg<.019&&Q<1){Q=1;wait=0;W=0;size()}}
function frame(ms){
  requestAnimationFrame(frame);const t=ms/1000,real=t-last,dt=Math.min(.1,real);last=t;tune(real);
  mouse.sx=lerp(mouse.sx,mouse.x,1-Math.exp(-dt*6));mouse.sy=lerp(mouse.sy,mouse.y,1-Math.exp(-dt*6));
  if(!torn){
    if(auto){tip+=dt*(.4+tip*1.05);if(tip>2.2)finish()}else tip=lerp(tip,tipT,1-Math.exp(-dt*18));
    rib.style.transform=`translateY(${tip*innerHeight}px)`;
  }
  for(const k in st){const s=st[k];s.lit=lerp(s.lit,s.tlit,1-Math.exp(-dt*3));s.z=lerp(s.z,s.tz,calm?1:1-Math.exp(-dt*4.5));if(Math.abs(s.z-1)<.0008&&s.tz===1)s.z=1;
    const a=t-s.kick;s.rot=0;s.dy=0;
    if(k==='rider'&&a<5)s.rot=Math.sin(a*4.4)*.075*Math.exp(-a*.6)*(1-clamp(a-4));
    if(k==='drummer'&&a<1.9)s.dy=Math.abs(Math.sin(a*19))*.007*(1-a/1.9),s.rot=Math.sin(a*19)*.012*(1-a/1.9);
    s.flip=Math.min(1,s.flip+dt/1.3);
    if(k==='magic'){const on=s.spinning||(s.tz>1&&s.spinZoom);s.vel=lerp(s.vel||0,on?1:0,1-Math.exp(-dt*(on?1.5:.9)));if(s.spinning&&t-s.kick>8)s.spinning=false;s.ph=s.ph||0;if(on||s.vel>.35)s.ph+=dt*.8*s.vel;else{const P2=1.32,tg=Math.ceil(s.ph/P2-1e-4)*P2;s.ph=Math.min(tg,s.ph+Math.max(.02,(tg-s.ph)*2.2)*dt)}s.ph%=1.32;if(!on&&s.ph<.001)s.ph=0;s.ang=s.ph}}
  let [ri,rj,rp]=where();const gt=ri+rp;gS=Math.abs(gS-gt)>2.5||calm?gt:lerp(gS,gt,1-Math.exp(-dt*7));if(Math.abs(gS-gt)<.0005)gS=gt;
  let i=Math.min(Math.floor(gS),secs.length-1),p=gS-i,j=p>.0005?Math.min(i+1,secs.length-1):i;if(j===i)p=0;hdr.classList.toggle('off',secs.at(-1).getBoundingClientRect().top<40);const ka=secs[i].dataset.scene,kb=secs[j].dataset.scene;
  const now=p>.5?kb:ka;if(now!==cur){cur=now;document.querySelectorAll('.zoomed').forEach(x=>unzoom(x));}
  const ink=VIEW[cur].ink==='dark'&&st[cur].tlit<.5?'#2a1d16':'#fbf6ee';if(hdr.dataset.c!==ink){hdr.style.color=hdr.dataset.c=ink;hdr.classList.toggle('onlight',ink==='#2a1d16')}
  const ez=x=>x*x*(3-2*x);copies.forEach((c,q)=>{if(!c)return;const o=p>0?(q===i?ez(1-clamp(p*2.6)):q===j?ez(clamp((p-.55)*2.6)):0):1;if(c._o!==o){c._o=o;c.style.opacity=o>=1?'':o}});
  for(const x of secs)x.classList.toggle('active',torn&&x.dataset.scene===ka&&p<.12&&x.id!=='hero'&&x.getBoundingClientRect().top<=2);
  if(ok){
    const hs=secs[0].getBoundingClientRect(),heroD=clamp(-hs.top/(hs.height*.85)),e=heroD*heroD*(3-2*heroD);
    let A=texKey(ka),B=texKey(kb),P=p*p*(3-2*p),sA=st[ka],sB=st[kb];
    
    if(P===0&&ka==='carousel'&&sA.flip<1){A=sA.back?'carousel':'carouselBack';B=texKey('carousel');sB=sA;P=sA.flip}
    gl.viewport(0,0,cv.width,cv.height);
    const zr=(r,z)=>{const cx=W/2,cy=innerHeight/2;return [cx+(r[0]-cx)*z,cy+(r[1]-cy)*z,r[2]*z,r[3]*z]};
    setScene('A',A,sA,zr(rect(A,e,sA),1+.045*P));setScene('B',B,sB,zr(rect(B,e,sB),1.045-.045*P));
    gl.uniform2f(U.kind,VIEW[A].paper?1:0,VIEW[B].paper?1:0);
    gl.activeTexture(gl.TEXTURE2);gl.bindTexture(gl.TEXTURE_2D,tex.paper);
    const lw=Math.min(W*.88,H*.95,760),pw=lw/.84,ph=pw*4/3;
    gl.uniform4f(U.pr,(W/2-pw*.5)*D,(innerHeight*.49-ph*.468)*D,pw*D,ph*D);
    gl.uniform2f(U.R,cv.width,cv.height);gl.uniform1f(U.T,calm?1:t%1000);gl.uniform1f(U.P,P);gl.uniform1f(U.tip,tip);gl.uniform1f(U.torn,torn?1:0);gl.uniform1f(U.dpr,D);gl.uniform1f(U.mob,isMob()?1:0);gl.uniform2f(U.M,mouse.sx*D,mouse.sy*D);
    gl.drawArrays(gl.TRIANGLES,0,3);
    const sec=secs[i];if(sec.classList.contains('active'))placeSpots(sec,rect(A,e,sA),A);
  }
  if(!calm)snow(dt,t);
}
function placeSpots(sec,r,A){
  const set=SETS.find(s=>s.id===sec.id);if(!set)return;const back=st[set.id].back,[iw,ih]=dim[VIEW[A].tex];
  sec.querySelectorAll('.spot').forEach(b=>{const rear=b.classList.contains('rear');b.hidden=rear!==back&&!!set.backSpots;if(b.hidden)return;
    const q=(rear?set.backSpots:set.spots)[b.dataset.i];const x=r[0]+q[0]/iw*r[2],y=r[1]+q[1]/ih*r[3];b.style.transform=`translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`;
    });
}
/* ── Рассмотреть ближе, действия ── */
function unzoom(sec){sec.classList.remove('zoomed');st[sec.id].tz=1}
document.addEventListener('click',e=>{
  const sec=e.target.closest('.scene'),set=sec&&SETS.find(s=>s.id===sec.id);if(!set)return;const s=st[set.id],now=performance.now()/1000;
  const sp=e.target.closest('.spot');
  if(sp){const q=(sp.classList.contains('rear')?set.backSpots:set.spots)[sp.dataset.i],[iw,ih]=dim[VIEW[texKey(set.id)].tex];
    s.f=[q[0]/iw,q[1]/ih];s.tz=s.full=q[2];s.spinZoom=!!q[4];sec.classList.add('zoomed');sec.querySelector('.look').focus({preventScroll:true});return}
  if(sec.classList.contains('zoomed')){unzoom(sec);return}
  const vb=e.target.closest('.verb');
  if(vb){
    if(set.id==='drummer'){s.kick=now;gust=1;drumroll()}
    if(set.id==='rider')s.kick=now;
    if(set.id==='magic'){s.spinning=true;s.kick=now}
    if(set.id==='carousel'&&s.flip>=1){s.back=!s.back;s.flip=0;vb.textContent=s.back?set.verb2:set.verb}
    if(VIEW[set.id].fl){s.tlit=s.tlit?0:1;vb.textContent=s.tlit?(set.id==='piano'?'Погасить свечи':'Погасить свечу'):set.verb;sec.classList.toggle('lightink',!!s.tlit);sec.classList.toggle('darkink',!s.tlit)}
  }
});
addEventListener('keydown',e=>{if(e.key==='Escape')document.querySelectorAll('.zoomed').forEach(unzoom)});

/* ── Обложка: лента рвёт бумагу ── */
const rib=$('#ribbon'),cover=$('#cover'),hdr=$('.top');
function open_(){if(auto||torn)return;if(calm||!ok){finish();return}auto=true;$('#hint').style.opacity=0}
function finish(){torn=true;cover.classList.add('done');document.body.classList.remove('locked');$('.ribbon').tabIndex=-1;gust=.6}
let moved=0;
cover.addEventListener('pointerdown',e=>{if(auto)return;drag=e.clientY;moved=0;cover.setPointerCapture(e.pointerId)});
cover.addEventListener('pointermove',e=>{rib.style.setProperty('--s',(30+40*e.clientX/innerWidth).toFixed(1)+'%');if(drag===null)return;moved=e.clientY-drag;tipT=clamp(moved/innerHeight,0,1);$('#hint').style.opacity=1-clamp(tipT*5);if(tipT>.36){drag=null;open_()}});
const up=()=>{if(drag===null)return;drag=null;if(Math.abs(moved)<8||tipT>.2)open_();else{tipT=0;$('#hint').style.opacity=1}};
cover.addEventListener('pointerup',up);cover.addEventListener('pointercancel',up);
rib.addEventListener('click',e=>{if(e.detail===0)open_()});
addEventListener('wheel',e=>{if(!torn&&e.deltaY>4)open_()},{passive:true});
/* при каждом открытии и обновлении — снова бумага с лентой: метку из адреса убираем, внутренние ссылки адрес не меняют */
if(location.hash)try{history.replaceState(null,'',location.pathname+location.search)}catch(e){}
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(!a)return;e.preventDefault();document.getElementById(a.getAttribute('href').slice(1))?.scrollIntoView({behavior:'smooth'})});

/* ── Снег ── */
const sc=$('#snow'),sx=sc.getContext('2d');let fl=[],gust=0;
function snowSize(){const d=Math.min(devicePixelRatio||1,2);sc.width=W*d;sc.height=H*d;sx.setTransform(d,0,0,d,0,0);
  fl=Array.from({length:Math.min(70,W*H/16000|0)},()=>{const z=Math.random();return{x:Math.random()*W,y:Math.random()*H,z,r:.6+z*z*1.9,a:.18+z*.4,s:Math.random()*9,vx:0}})}
let snowA=0;
function snow(dt,t){
  const sy=scrollY,dv=sy-lastY;lastY=sy;gust*=Math.exp(-dt*1.2);
  snowA=lerp(snowA,torn||auto?1:0,1-Math.exp(-dt*1.5));sx.clearRect(0,0,W,H);if(snowA<.02)return;sx.fillStyle='#fff';
  for(const f of fl){
    const dx=f.x-mouse.sx,dy=f.y-mouse.sy,q=dx*dx+dy*dy;if(q<16000)f.vx+=dx/Math.sqrt(q+1)*dt*160;f.vx*=Math.exp(-dt*1.5);
    f.x+=(f.vx+Math.sin(t*.6+f.s)*14)*dt;f.y+=(18+f.z*42-gust*420*f.z*Math.sin(t*9+f.s))*dt-dv*(.1+f.z*.3);
    f.x=(f.x+W+10)%(W+10);f.y=((f.y%(H+10))+H+10)%(H+10);
    sx.globalAlpha=f.a*snowA;sx.beginPath();sx.arc(f.x,f.y,f.r,0,7);sx.fill();
  }
}

/* ── Звук: музыкальная шкатулка (Чайковский, «Танец феи Драже») и барабан ── */
let ac,music=null;const AC=()=>{ac=ac||new (window.AudioContext||window.webkitAudioContext)();ac.resume();return ac};
let bus;
function note(m,t,v,len=1.6){const f=440*2**((m-69)/12);[[1,1],[3.01,.18],[5.4,.06]].forEach(([k,a])=>{const o=ac.createOscillator(),g=ac.createGain();o.frequency.value=f*k;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v*a,t+.004);g.gain.exponentialRampToValueAtTime(.0001,t+len/k**.6);o.connect(g).connect(bus);o.start(t);o.stop(t+len)})}
const E=.36,TUNE=[[2,91,1],[3,88,1],[4,91,2],[6,90,2],[8,87,2],[10,88,2],[12,86,1],[13,86,1],[14,86,2],[16,85,1],[17,85,1],[18,85,2],[20,84,1],[21,84,1],[22,84,2],[24,83,1],[25,88,1],[26,84,1],[27,88,1],[28,83,2]];
function loopMusic(t0){if(!music)return;const bars=[[52,[59,67]],[52,[59,67]],[52,[58,67]],[52,[59,67]]];
  for(let r=0;r<2;r++)bars.forEach(([b,c],i)=>[0,2].forEach(q=>{const t=t0+(r*16+i*4+q)*E/1;note(b,t,.07,.5);c.forEach(m=>note(m,t+E,.035,.45))}));
  TUNE.forEach(([s,m])=>{note(m,t0+16*E+s*E/2,.11)});
  music=setTimeout(()=>loopMusic(t0+32*E),Math.max(0,(t0+32*E-ac.currentTime-.4)*1000))}
$('#music').addEventListener('click',e=>{const b=e.currentTarget;if(music){clearTimeout(music);music=null;bus.gain.linearRampToValueAtTime(0,ac.currentTime+.4)}else{AC();bus=ac.createGain();bus.gain.value=.8;bus.connect(ac.destination);music=1;loopMusic(ac.currentTime+.1)}
  b.setAttribute('aria-pressed',!!music);b.setAttribute('aria-label',music?'Выключить музыку':'Включить музыку');b.title=b.getAttribute('aria-label')});
function drumroll(){AC();const t0=ac.currentTime+.02,len=ac.sampleRate*.14,buf=ac.createBuffer(1,len,ac.sampleRate),d=buf.getChannelData(0);for(let i=0;i<len;i++)d[i]=(Math.random()*2-1)*Math.exp(-i/len*7);
  const hit=(t,v)=>{const s=ac.createBufferSource(),g=ac.createGain(),f=ac.createBiquadFilter();s.buffer=buf;f.type='bandpass';f.frequency.value=1700;f.Q.value=.5;g.gain.value=v;s.connect(f).connect(g).connect(ac.destination);s.start(t);const o=ac.createOscillator(),og=ac.createGain();o.frequency.setValueAtTime(210,t);o.frequency.exponentialRampToValueAtTime(120,t+.1);og.gain.setValueAtTime(v*.5,t);og.gain.exponentialRampToValueAtTime(.001,t+.13);o.connect(og).connect(ac.destination);o.start(t);o.stop(t+.14)};
  for(let i=0;i<22;i++)hit(t0+i*.062,.07+i*.011);hit(t0+1.52,.5)}

/* ── Логотип в шапке: контур тиснения с бумаги ── */
function logoMask(im){try{const c=document.createElement('canvas'),w=c.width=840,h=c.height=206;const x=c.getContext('2d');x.drawImage(im,60,472,840,206,0,0,w,h);const d=x.getImageData(0,0,w,h),a=d.data;let m=0;for(let i=0;i<a.length;i+=4)m+=a[i];m/=a.length/4;
  for(let i=0;i<a.length;i+=4){const v=clamp((m-a[i]-5)/16);a[i+3]=v*255}x.putImageData(d,0,0);const b=$('.logo');b.style.setProperty('--m',`url(${c.toDataURL()})`);b.classList.add('mask')}catch(e){}}

(async()=>{
  scrollTo(0,0);addEventListener('load',()=>scrollTo(0,0));addEventListener('pageshow',()=>{if(!torn)scrollTo(0,0)});
  {const b=$('.logo');b.style.setProperty('--m','url(logo.png?v=23)');b.classList.add('mask')}
  size();addEventListener('resize',size);new ResizeObserver(size).observe(cv);
  if(ok){const [pim]=await Promise.all([load('paper'),load('hero')]);if(!tex.paper||!tex.hero)ok=false}
  if(!ok){document.body.classList.add('nogl');secs.forEach(s=>{const v=VIEW[s.dataset.scene];if(!v.paper)s.style.setProperty('--pic',`url(${SRC[v.tex]})`)});finish()}
  requestAnimationFrame(frame);
  if(ok)for(const k of ['drummer','rider','carousel','carouselBack','magic','basket','piano'])await load(k);
})();
}
