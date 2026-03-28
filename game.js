const canvas=document.getElementById("game");
const ctx=canvas.getContext("2d");

let player={x:160,y:460,w:40,h:40};
let bullets=[], enemies=[];
let score=0, coins=0;

function shoot(){ bullets.push({x:player.x+18,y:player.y}); }

function spawnEnemy(){
 enemies.push({x:Math.random()*320,y:-40,w:40,h:40,speed:2});
}

function hit(a,b){
 return a.x<b.x+b.w && a.x+a.w>b.x && a.y<b.y+b.h && a.y+a.h>b.y;
}

function update(){
 ctx.clearRect(0,0,canvas.width,canvas.height);

 ctx.fillStyle="blue";
 ctx.fillRect(player.x,player.y,player.w,player.h);

 bullets.forEach((b,i)=>{
  ctx.fillStyle="yellow";
  ctx.fillRect(b.x,b.y,4,10);
  b.y-=5;

  enemies.forEach((e,j)=>{
   if(hit({x:b.x,y:b.y,w:4,h:10},e)){
    enemies.splice(j,1);
    bullets.splice(i,1);
    score++; coins+=2;
    document.getElementById("score").textContent="Score: "+score;
    document.getElementById("coins").textContent="Coins: "+coins;
   }
  });
 });

 enemies.forEach((e,i)=>{
  ctx.fillStyle="red";
  ctx.fillRect(e.x,e.y,e.w,e.h);
  e.y+=e.speed;
  if(hit(player,e)){ endGame(); }
 });

 requestAnimationFrame(update);
}

function endGame(){
 alert("Game Over");
 saveScore(score);
 loadLeaderboard();
 score=0; coins=0;
 enemies=[]; bullets=[];
}

setInterval(spawnEnemy,1200);
document.addEventListener("keydown",e=>{
 if(e.key==="ArrowLeft") player.x-=10;
 if(e.key==="ArrowRight") player.x+=10;
 if(e.key===" ") shoot();
});

update();
