const c=document.getElementById('particles'),x=c.getContext('2d');
function r(){c.width=innerWidth;c.height=innerHeight}r();onresize=r;
const p=[...Array(120)].map(()=>({x:Math.random()*c.width,y:Math.random()*c.height,r:Math.random()*2+1,v:Math.random()+.3}));
function a(){x.clearRect(0,0,c.width,c.height);
for(const i of p){i.y-=i.v;if(i.y<0)i.y=c.height;
x.beginPath();x.fillStyle='rgba(255,215,0,.8)';x.arc(i.x,i.y,i.r,0,6.28);x.fill();}
requestAnimationFrame(a)}a();