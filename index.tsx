let c=document.getElementById('c'),t=c.getContext('2d'),M=Math,R=M.random,
s=0,p=300,b=[],e=[],r=[],k=0,h=0,f=0,
L=()=>{
f++;t.fillStyle='#111';t.fillRect(0,0,600,800);
if(s){
!(f%(M.max(15,60-k>>6)))&&e.push({x:R()*570+15,y:-20,u:R()*4-2,v:3+R()*3,w:15});
!(f%10)&&b.push({x:p,y:680,v:-15,w:4})
}
[b,e,r].map((A,i)=>{
for(let j=A.length;j--;){
let o=A[j];o.x+=(o.u||0);o.y+=o.v;o.l&&o.l--;
t.fillStyle=i==2?`rgba(255,200,0,${o.l/15})`:i?'#f33':'#3f3';
t.beginPath();t.arc(o.x,o.y,o.w,0,7);t.fill();
let z=s&&!i?e.findIndex(n=>M.hypot(n.x-o.x,n.y-o.y)<n.w+o.w):-1;
if(z>=0){
let n=e[z];e.splice(z,1);A.splice(j,1);k+=10;
for(let m=9;m--;)r.push({x:n.x,y:n.y,u:R()*24-12,v:R()*24-12,w:R()*4,l:15})
}
if(s&&i==1&&M.hypot(o.x-p,o.y-700)<o.w+10){
s=0;h=M.max(k,h);
for(let m=40;m--;)r.push({x:p,y:700,u:R()*50-25,v:R()*50-25,w:R()*8,l:50})
}
(o.y>850||o.y<-50||(o.l&&o.l<=0))&&A.splice(j,1)
}});
if(s){t.fillStyle='#0f0';t.beginPath();t.moveTo(p,680);t.lineTo(p-15,715);t.lineTo(p+15,715);t.fill()}
t.fillStyle='#fff';t.font='24px monospace';t.fillText(k,20,40);t.fillText('HI '+h,480,40);
if(!s){t.fillStyle='#0006';t.fillRect(0,0,600,800);t.textAlign='center';t.fillText(r.length?"GAME OVER":"TAP TO START",300,400);t.textAlign='left'}
requestAnimationFrame(L)};
c.onpointermove=z=>p=z.offsetX*(600/c.offsetWidth);
c.onclick=()=>{if(!s)s=1,k=0,b=[],e=[],r=[],f=0};
L()
