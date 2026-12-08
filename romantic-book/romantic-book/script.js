(()=>{
const pages=[...document.querySelectorAll('.page')],$=id=>document.getElementById(id);
let cur=-1;
function go(n,back){
 if(n<0||n>=pages.length||n===cur)return;
 const old=pages[cur];
 if(old){old.classList.remove('on');old.querySelectorAll('video').forEach(v=>v.pause());
  if(!back){old.classList.add('out');setTimeout(()=>old.classList.remove('out'),800)}}
 const p=pages[n];p.classList.toggle('back',!!back);p.classList.add('on');p.scrollTop=0;cur=n;
 $('bar').style.width=((n+1)/pages.length*100)+'%';$('ttl').textContent=p.dataset.t;
 $('prev').disabled=n===0;$('next').disabled=n===pages.length-1;
 if(location.hash!=='#'+(n+1))history.replaceState(null,'','#'+(n+1));
}
$('next').onclick=()=>go(cur+1);$('prev').onclick=()=>go(cur-1,true);
addEventListener('keydown',e=>{if(e.key==='ArrowRight')go(cur+1);if(e.key==='ArrowLeft')go(cur-1,true)});
let sx=null;addEventListener('touchstart',e=>sx=e.touches[0].clientX,{passive:true});
addEventListener('touchend',e=>{if(sx===null)return;const d=e.changedTouches[0].clientX-sx;sx=null;
 if(Math.abs(d)>70){d<0?go(cur+1):go(cur-1,true)}},{passive:true});
go(Math.max(0,Math.min(pages.length-1,(parseInt(location.hash.slice(1))||1)-1)));
// lightbox
const lb=$('lb');document.querySelectorAll('.g').forEach(i=>{if(i.tagName==='IMG')i.onclick=()=>{lb.querySelector('img').src=i.src;lb.classList.add('on')}});
lb.onclick=()=>lb.classList.remove('on');
// petals, stars, hearts
const c=$('fx'),x=c.getContext('2d');let W,H;
function rs(){W=c.width=innerWidth;H=c.height=innerHeight}rs();addEventListener('resize',rs);
const stars=Array.from({length:70},()=>({x:Math.random(),y:Math.random(),r:Math.random()*1.5+.3,t:Math.random()*6}));
const mk=()=>({x:Math.random()*W,y:-20,s:Math.random()*9+6,vy:Math.random()*.8+.4,vx:Math.random()-.5,a:Math.random()*6,va:(Math.random()-.5)*.04,h:Math.random()<.2});
let pet=Array.from({length:22},()=>{const p=mk();p.y=Math.random()*H;return p}),bursts=[];
function petal(p){x.save();x.translate(p.x,p.y);x.rotate(p.a);
 if(p.h){x.fillStyle='#e0587e';x.font=p.s*2+'px serif';x.fillText('♥',0,0)}
 else{x.fillStyle='rgba(244,184,200,.7)';x.beginPath();x.ellipse(0,0,p.s,p.s/2,0,0,7);x.fill()}x.restore()}
function loop(t){x.clearRect(0,0,W,H);
 stars.forEach(s=>{x.globalAlpha=.3+.5*Math.sin(t/900+s.t);x.fillStyle='#fff';x.beginPath();x.arc(s.x*W,s.y*H,s.r,0,7);x.fill()});x.globalAlpha=1;
 pet.forEach((p,i)=>{p.y+=p.vy;p.x+=p.vx+Math.sin(p.y/40)*.4;p.a+=p.va;petal(p);if(p.y>H+20)pet[i]=mk()});
 bursts=bursts.filter(b=>b.l>0);bursts.forEach(b=>{b.x+=b.vx;b.y+=b.vy;b.vy+=.05;b.l--;x.globalAlpha=Math.max(b.l/100,0);petal(b)});x.globalAlpha=1;
 requestAnimationFrame(loop)}
requestAnimationFrame(loop);
// final surprise
function burst(){for(let i=0;i<120;i++){const p=mk();p.x=W/2;p.y=H/2;p.vx=(Math.random()-.5)*12;p.vy=-Math.random()*9;p.h=Math.random()<.6;p.l=100+Math.random()*60;bursts.push(p)}}
$('yes').onclick=()=>{$('after').classList.add('show');burst();setTimeout(burst,600);setTimeout(burst,1200);$('maybe').style.display='none'};
const mb=$('maybe');let tries=0;
function dodge(){tries++;if(tries>4){mb.textContent='Okay, yes ♥';mb.onclick=()=>$('yes').click();mb.style.position='static';mb.style.transform='';return}
 mb.style.position='relative';mb.style.transform=`translate(${(Math.random()-.5)*120}px,${(Math.random()-.5)*50}px)`}
mb.onmouseenter=dodge;mb.onclick=dodge;
// gentle ambient music (generated, no files, starts only on click)
let ac,on=false,gain;
function start(){ac=ac||new (window.AudioContext||window.webkitAudioContext)();gain=ac.createGain();gain.gain.value=0;gain.connect(ac.destination);
 gain.gain.linearRampToValueAtTime(.07,ac.currentTime+3);
 const ch=[[220,277.2,329.6],[196,246.9,293.7],[174.6,220,261.6],[196,246.9,329.6]];let i=0;
 (function play(){if(!on)return;ch[i++%4].forEach(f=>{const o=ac.createOscillator(),g=ac.createGain();o.type='sine';o.frequency.value=f;
  g.gain.setValueAtTime(0,ac.currentTime);g.gain.linearRampToValueAtTime(.5,ac.currentTime+1.5);g.gain.linearRampToValueAtTime(0,ac.currentTime+4.5);
  o.connect(g);g.connect(gain);o.start();o.stop(ac.currentTime+4.6)});setTimeout(play,4000)})()}
$('music').onclick=()=>{on=!on;$('music').textContent=on?'♪ Music on':'♪ Music off';
 if(on){start()}else if(gain){gain.gain.value=0}};
})();
