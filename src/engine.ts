export function mount(c:HTMLCanvasElement){
 const g=c.getContext('2d')!
 let angle=.62,tilt=.55,spread=1,target=1,x=0,y=0,drag=false,frame=0
 const reduce=matchMedia('(prefers-reduced-motion: reduce)')
 function draw(){
 const size=Math.min(1600,Math.round(c.clientWidth*Math.min(devicePixelRatio,2)))
 if(size!==c.width)c.width=c.height=size
 const k=size/600
 g.setTransform(k,0,0,k,300*k,303*k)
 g.clearRect(-310,-310,620,620)
 const a=Math.cos(angle),b=Math.sin(angle),h=Math.sin(tilt),v=Math.cos(tilt)
 function plane(z:number){
 g.setTransform(k*a,k*h*b,-k*b,k*h*a,k*300,k*(303-z*v))
 }
 function gradient(colors:string[],w=211){
 const gr=g.createLinearGradient(-w,0,w,0)
 colors.forEach((col,i)=>gr.addColorStop(i/(colors.length-1),col))
 return gr
 }
 function shape(z:number,w=162,r=37){
 plane(z)
 g.beginPath();g.roundRect(-w,-w,w*2,w*2,r)
 g.setTransform(k,0,0,k,k*300,k*303)
 }
 const steel=gradient(['#111','#898988','#414143','#272729','#151516','#101010','#555557','#202022','#101011','#363638'])
 const fire=gradient(['#ff4200','#ff9a35','#ff5a00','#ff3900','#ffb23a','#ff4b00'])
 const face=gradient(['#646467','#353538','#242426','#19191b'])
 const halo=g.createRadialGradient(0,12,50,0,12,276)
 halo.addColorStop(0,'#ff520067');halo.addColorStop(1,'#ff440000')
 g.fillStyle=halo;g.fillRect(-300,-300,600,600)
 for(let i=-2;i<=2;i++){
 const z=i*(29+spread*22),hot=i===0
 g.fillStyle=hot?fire:steel
 for(let j=-14;j<13;j+=1.25){shape(z+j);g.fill()}
 shape(z+13);g.fillStyle=hot?'#ff8830':i===-1?'#aa3108':face
 if(hot){g.shadowColor='#ff4300';g.shadowBlur=33*k}
 g.fill();g.shadowBlur=0;g.lineWidth=1.3;g.strokeStyle=hot?'#ffd497':'#ffffff6b';g.stroke()
 if(i===1){shape(z-13);g.strokeStyle='#ff5500';g.stroke()}
 if(i!==2)continue
 shape(z+13,152,30);g.strokeStyle='#ffffff23';g.stroke()
 plane(z+13)
 for(let m of [-129,129])for(let n of [-129,129]){
 g.fillStyle='#101012';g.beginPath();g.arc(m,n,6,0,7);g.fill();g.stroke()
 g.fillStyle='#737375';g.fillRect(m-3,n-1,6,2)
 }
 g.rotate(-.25)
 g.scale(1.1,1.1)
 function poly(points:number[][],color:string){
 g.fillStyle=color;g.beginPath();points.forEach(([u,w])=>g.lineTo(u,w));g.closePath();g.fill()
 }
 poly([[-78,6],[6,-78],[58,-78],[-52,32]],'#fff')
 poly([[-44,40],[6,-10],[58,-10],[-18,66]],'#eee')
 poly([[-18,14],[46,78],[-6,78],[-44,40]],'#bbb')
 poly([[-18,14],[8,40],[-18,66],[-44,40]],'#fff')
 g.rotate(.25);g.fillStyle='#ff5d21'
 for(let j=0;j<8;j++)g.fillRect(57+j*6,113,3,10)
 }
 }
 function animate(){
 frame=0;spread+=(target-spread)*.16;draw()
 if(Math.abs(target-spread)>.005)frame=requestAnimationFrame(animate)
 }
 function schedule(){if(!frame)frame=requestAnimationFrame(animate)}
 function toggle(){target=target?0:1;if(reduce.matches)spread=target;schedule()}
 c.onpointerdown=e=>{drag=true;x=e.clientX;y=e.clientY;c.setPointerCapture(e.pointerId)}
 c.onpointermove=e=>{if(!drag)return;angle+=(e.clientX-x)*.012;tilt=Math.max(.27,Math.min(.88,tilt+(e.clientY-y)*.005));x=e.clientX;y=e.clientY;schedule()}
 c.onlostpointercapture=c.onpointerup=c.onpointercancel=()=>{drag=false}
 c.onkeydown=e=>{if(e.key.startsWith('Arrow')){e.preventDefault();angle+=['ArrowLeft','ArrowUp'].includes(e.key)?-.18:.18;schedule()}}
 const observer=new ResizeObserver(schedule);observer.observe(c);draw()
 return {toggle,dispose(){observer.disconnect();cancelAnimationFrame(frame);c.onpointerdown=c.onpointermove=c.onpointerup=c.onlostpointercapture=c.onpointercancel=c.onkeydown=null}}
}
