/* The tracing pad: shows how a letter is written, then checks each stroke.
   Needs $, cur(), play(), at and traced() from index.html. */
/* tracing pad: compares the child's strokes with the printed letter */
const cv=$('cv'),cx=cv.getContext('2d'),mask=document.createElement('canvas'),mx=mask.getContext('2d',{willReadFrequently:true});
let G=null,W=0,H=0,last=null,done=false,dirty=false;
const col=n=>{const p=document.createElement('i');p.style.color=`var(${n})`;cv.after(p);const c=getComputedStyle(p).color;p.remove();return c};
function drawPad(){
 cx.clearRect(0,0,W,H);
 if(G)drawGuided()}
function resetPad(){
 const was=G&&G.play&&G.ch;stopDemo();G=null;
 const r=cv.clientWidth;if(!r)return;
 W=Math.round(r*1.5);H=Math.round(W/1.25);
 for(const c of[cv,mask]){c.width=W;c.height=H}
 const ch=cur()[0];let f=H*.8;
 const font=()=>mx.font=`600 ${f}px Mukta,"Noto Sans Devanagari","Kohinoor Devanagari","Nirmala UI",sans-serif`;font();
 let m=mx.measureText(ch);
 const k=Math.min(1.25,W*.84/(m.actualBoundingBoxLeft+m.actualBoundingBoxRight),H*.8/(m.actualBoundingBoxAscent+m.actualBoundingBoxDescent));
 f*=k;font();m=mx.measureText(ch);
 mx.fillText(ch,(W-m.actualBoundingBoxRight+m.actualBoundingBoxLeft)/2,(H+m.actualBoundingBoxAscent-m.actualBoundingBoxDescent)/2);
 done=dirty=false;last=null;$('fill').style.width=0;
 startGuided(ch,was===ch)}
const spot=e=>{const r=cv.getBoundingClientRect();return[(e.clientX-r.left)*W/r.width,(e.clientY-r.top)*H/r.height]};
function letterDone(){done=true;$('tmsg').textContent='Well done! शाबाश! (shaa-baash)';play('l');traced()}
/* Stroke by stroke: used for the letters in strokes.js. The pad is 1000 units wide there.
   G.s is the stroke being written, G.p how far along it the child has got (one step is 10 units). */
const NEAR=95,AHEAD=13;
const pts={},path=d=>pts[d]||(pts[d]=(()=>{const e=document.createElementNS('http://www.w3.org/2000/svg','path');e.setAttribute('d',d);
 const n=Math.round(e.getTotalLength()/10);return Array.from({length:n+1},(_,i)=>{const q=e.getPointAtLength(e.getTotalLength()*i/n);return[q.x,q.y]})})());
const calm=matchMedia('(prefers-reduced-motion:reduce)'),shown={};
let demo=0;
/* does this font file cover अ (U+0905)? */
const hasA=u=>!u||u.split(',').some(x=>{const m=/U[+]([0-9a-f]+)(?:-([0-9a-f]+))?/i.exec(x);return m&&parseInt(m[1],16)<=0x905&&parseInt(m[2]||m[1],16)>=0x905});
let gotMukta=false,fontsDone=!document.fonts;
const mukta=()=>gotMukta||[...document.fonts||[]].some(f=>/Mukta/.test(f.family)&&f.status==='loaded'&&hasA(f.unicodeRange));
function startGuided(ch,again){
 G={ch,all:STROKES[ch].map(path),s:0,p:0,line:[],pen:false,play:null};
 if(!mukta()){ /* another font has other shapes, so draw the letter from the strokes */
  mx.clearRect(0,0,W,H);for(const a of G.all)trail(mx,a,a.length-1,W*.075,'#000')}
 say();drawPad();
 if((again||!calm.matches&&!shown[ch])&&(mukta()||fontsDone)&&at.v==='trace'){shown[ch]=1;runDemo()}
 $('watch').textContent=shown[ch]?'Watch again':'Watch'}
const isDot=()=>G.all[G.s].length<5;
const say=t=>$('tmsg').textContent=t||`Stroke ${G.s+1} of ${G.all.length}. ${isDot()?`Tap the dot with the ${G.s+1} on it.`:'Start at the dot and follow the arrows.'}`;
function trail(c,a,to,w,colour){const k=W/1000;c.strokeStyle=colour;c.lineWidth=w;c.lineCap=c.lineJoin='round';c.beginPath();
 for(let i=0;i<=to;i++)c.lineTo(a[i][0]*k,a[i][1]*k);if(!to)c.lineTo(a[0][0]*k+.1,a[0][1]*k);c.stroke()}
/* colours in the letter itself along a stroke, and nothing outside it */
const tint=document.createElement('canvas'),tx=tint.getContext('2d');
function fillAlong(parts){
 if(tint.width!==W||tint.height!==H){tint.width=W;tint.height=H}
 tx.globalCompositeOperation='source-over';tx.clearRect(0,0,W,H);
 for(const[a,to,colour]of parts)trail(tx,a,to,W*.1,colour);
 tx.globalCompositeOperation='destination-in';tx.drawImage(mask,0,0);cx.drawImage(tint,0,0)}
function dot(q,n,big){const k=W/1000,r=(big?34:22)*k;cx.beginPath();cx.arc(q[0]*k,q[1]*k,r,0,7);
 cx.fillStyle=col(big?'--pink':'--card');cx.fill();cx.lineWidth=5*k;cx.strokeStyle=col(big?'--card':'--pink');cx.stroke();
 cx.fillStyle=col(big?'--onpink':'--pink');cx.font=`700 ${(big?44:28)*k}px "Baloo 2",system-ui,sans-serif`;cx.textAlign='center';cx.textBaseline='middle';cx.fillText(n,q[0]*k,q[1]*k+3*k)}
function arrows(a,from){const k=W/1000;cx.strokeStyle=col('--pink');cx.lineCap=cx.lineJoin='round';
 cx.lineWidth=5*k;cx.setLineDash([1,16*k]);cx.beginPath();for(let i=from;i<a.length;i++)cx.lineTo(a[i][0]*k,a[i][1]*k);cx.stroke();cx.setLineDash([]);
 cx.lineWidth=9*k;for(let i=from+8;i<a.length;i+=11){const[x,y]=a[i],b=a[i-2],t=Math.atan2(y-b[1],x-b[0]);
  cx.beginPath();for(const d of[2.4,0,-2.4])cx.lineTo((x+(d?22*Math.cos(t+d):0))*k,(y+(d?22*Math.sin(t+d):0))*k);cx.stroke()}}
function drawGuided(){
 cx.save();cx.drawImage(mask,0,0);cx.globalCompositeOperation='source-in';cx.fillStyle=col('--guide');cx.fillRect(0,0,W,H);cx.restore();
 cx.save();const k=W/1000,D=G.play;
 if(D){const a=G.all[D.s];
  fillAlong(G.all.slice(0,D.s+1).map((q,i)=>[q,i<D.s?q.length-1:Math.floor(D.p),col('--pink')]));
  dot(a[0],D.s+1,true);const q=a[Math.floor(D.p)];cx.font=`${150*k}px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif`;
  cx.textAlign='center';cx.textBaseline='top';cx.fillStyle=col('--ink');cx.fillText('👆',(q[0]+14)*k,(q[1]-4)*k);cx.restore();return}
 const good=col('--good');
 fillAlong(G.all.slice(0,G.s).map(q=>[q,q.length-1,good]));
 if(!done){
  for(let i=G.all.length-1;i>G.s;i--)if(G.all[G.s].every(q=>gap(q,G.all[i][0])>45))dot(G.all[i][0],i+1,false);
  arrows(G.all[G.s],G.p);
  if(G.line.length){cx.strokeStyle=col('--pink');cx.lineWidth=H*.06;cx.lineCap=cx.lineJoin='round';
   for(const l of G.line){cx.beginPath();for(const q of l)cx.lineTo(q[0]*k,q[1]*k);if(l.length===1)cx.lineTo(l[0][0]*k+.1,l[0][1]*k);cx.stroke()}}
  if(!G.pen)dot(G.all[G.s][G.p],G.s+1,true)}
 cx.restore()}
const gap=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
function progress(){const n=G.all.reduce((t,a)=>t+a.length,0),at=G.all.slice(0,G.s).reduce((t,a)=>t+a.length,0)+G.p;$('fill').style.width=(done?100:at/n*100)+'%'}
function retry(t){G.line=[];G.p=0;G.pen=false;last=null;say(t);progress();drawPad()}
function guidedDown(q){
 if(done)return;
 if(gap(q,G.all[G.s][G.p])>NEAR){G.pen=false;last=null;say(G.p?'Keep going from the dot.':`Try from the dot with the ${G.s+1} on it.`);return}
 G.pen=true;last=q;G.line.push([q]);say();guidedStep(q);progress();drawPad()}
function guidedStep(q){
 const a=G.all[G.s];let best=G.p,d=1e9;
 for(let i=G.p;i<=Math.min(a.length-1,G.p+AHEAD);i++){const g=gap(q,a[i]);if(g<d-.01){d=g;best=i}}
 if(d>NEAR){retry('Almost! Try from the dot, and follow the arrows.');return false}
 G.p=best;dirty=true;
 if(best<a.length-3)return true;
 strokeDone();return false}
function strokeDone(){
 G.s++;G.p=0;G.line=[];G.pen=false;last=null;
 if(G.s===G.all.length)letterDone();else say(`Good! Now stroke ${G.s+1} of ${G.all.length}${isDot()?': tap the dot':''}.`)}
function guidedMove(q){
 const f=last,n=Math.max(1,Math.ceil(gap(f,q)/10));
 for(let i=1;i<=n;i++){const m=[f[0]+(q[0]-f[0])*i/n,f[1]+(q[1]-f[1])*i/n];if(G.line.length)G.line[G.line.length-1].push(m);last=m;if(!guidedStep(m))break}
 progress();drawPad()}
function guidedUp(){if(!G.pen)return;
 if(G.p>=G.all[G.s].length*.67&&G.p>=G.all[G.s].length-8){strokeDone();progress();return drawPad()} /* stopping a little short is fine */
 G.pen=false;last=null;if(!done)say('Keep going from the dot.');drawPad()}
function stopDemo(){cancelAnimationFrame(demo);demo=0;if(G)G.play=null}
function runDemo(){
 stopDemo();const g=G;if(!g)return;Object.assign(g,{s:0,p:0,line:[],pen:false});done=dirty=false;last=null;progress();
 g.play={s:0,p:0};say('Watch how it is written.');$('watch').textContent='Watch again';shown[g.ch]=1;let t0=0,wait=500;
 const tick=t=>{if(G!==g||!g.play)return;const dt=Math.min(50,t-(t0||t));t0=t;
  if(wait>0)wait-=dt;else{const a=g.all[g.play.s];g.play.p=Math.min(a.length-1,g.play.p+dt*.045);
   if(g.play.p===a.length-1){if(g.play.s===g.all.length-1){if(g.end){g.end=0;stopDemo();say('Your turn. Start at the dot and follow the arrows.');return drawPad()}g.end=1;wait=900}else{g.play={s:g.play.s+1,p:0};wait=400}}}
  drawPad();demo=requestAnimationFrame(tick)};
 g.end=0;drawPad();demo=requestAnimationFrame(tick)}
$('watch').onclick=()=>{if(!G)return;runDemo()};

const unit=e=>spot(e).map(v=>v*1000/W);
function penDown(e){last=null;
 if(G){if(G.play){stopDemo();say();drawPad()}guidedDown(unit(e))}}
function penMove(e){if(!last)return;if(G)guidedMove(unit(e))}
function penUp(){if(G)guidedUp()}
if(window.PointerEvent){
 cv.addEventListener('pointerdown',e=>{if(!e.isPrimary)return;e.preventDefault();try{cv.setPointerCapture(e.pointerId)}catch(x){}penDown(e)});
 cv.addEventListener('pointermove',e=>{if(e.isPrimary)penMove(e)});
 for(const t of['pointerup','pointercancel'])cv.addEventListener(t,penUp);
}else{ /* Safari before 13 */
 cv.addEventListener('touchstart',e=>{e.preventDefault();if(e.touches.length===1)penDown(e.touches[0])},{passive:false});
 cv.addEventListener('touchmove',e=>{e.preventDefault();penMove(e.touches[0])},{passive:false});
 for(const t of['touchend','touchcancel'])cv.addEventListener(t,e=>{e.preventDefault();penUp()},{passive:false});
 let down=false;
 cv.addEventListener('mousedown',e=>{e.preventDefault();down=true;penDown(e)});
 addEventListener('mousemove',e=>{if(down)penMove(e)});addEventListener('mouseup',()=>{if(down){down=false;penUp()}});
}

