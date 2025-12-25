// Floating Shapes all directions
const shapesArr = ['🎈','⭐','❤️'];
const shapes = [];
for(let i=0;i<50;i++){
  let s = document.createElement('div');
  s.className = 'shape';
  s.style.left = Math.random()*100+'vw';
  s.style.top = Math.random()*100+'vh';
  s.style.fontSize = (15+Math.random()*25)+'px';
  s.style.opacity = 0.8;
  s.innerText = shapesArr[Math.floor(Math.random()*shapesArr.length)];
  document.body.appendChild(s);
  shapes.push({
    el: s,
    x: parseFloat(s.style.left),
    y: parseFloat(s.style.top),
    dx: (Math.random()-0.5)*0.5, // horizontal speed
    dy: (Math.random()-0.5)*0.5  // vertical speed
  });
}

// Animate shapes in all directions
function animateShapes(){
  shapes.forEach(obj=>{
    obj.x += obj.dx;
    obj.y += obj.dy;

    if(obj.x < 0 || obj.x > 100) obj.dx *= -1;
    if(obj.y < 0 || obj.y > 100) obj.dy *= -1;

    obj.el.style.left = obj.x + 'vw';
    obj.el.style.top = obj.y + 'vh';
  });
  requestAnimationFrame(animateShapes);
}
animateShapes();

// Shapes slightly follow mouse
document.addEventListener('mousemove', e=>{
  shapes.forEach((s,i)=>{
    s.el.style.left = `calc(${s.x}vw + ${(e.clientX-500)/200}px)`;
    s.el.style.top = `calc(${s.y}vh + ${(e.clientY-300)/200}px)`;
  });
});

// Countdown Timer
const ny = new Date("January 1, 2026 00:00:00").getTime();
setInterval(()=>{
  let now=new Date().getTime();
  let gap=ny-now;
  document.getElementById('d').innerText = Math.floor(gap/(1000*60*60*24));
  document.getElementById('h').innerText = Math.floor((gap/(1000*60*60))%24);
  document.getElementById('m').innerText = Math.floor((gap/(1000*60))%60);
  document.getElementById('s').innerText = Math.floor((gap/1000)%60);
},1000);

// Personalized Greeting
function wish(){
  let n=document.getElementById("name").value;
  let msg=document.getElementById("msg");
  if(n===""){
    msg.innerHTML="✨ Please enter your name ✨";
  }else{
    msg.innerHTML=`🎉 Dear <b>${n}</b>,<br>
    May 2026 bring <b>success, health & happiness</b> 🌟<br>
    Keep growing, keep shining 🚀`;
  }
}

// Fireworks on click
function fire(x,y){
  for(let i=0;i<30;i++){
    let s=document.createElement('div');
    s.className='spark';
    s.style.left=x+'px';
    s.style.top=y+'px';
    s.style.background=`hsl(${Math.random()*360},100%,50%)`;
    let dx=(Math.random()-0.5)*200;
    let dy=(Math.random()-0.5)*200;
    s.animate([{transform:`translate(0,0)`},{transform:`translate(${dx}px,${dy}px)`}], {duration:1000, easing:'ease-out'});
    document.body.appendChild(s);
    setTimeout(()=>s.remove(),1000);
  }
}

document.addEventListener('click', e=>fire(e.clientX,e.clientY));