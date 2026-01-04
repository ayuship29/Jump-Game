 score=0;
let cross=true;
let gameEnded=false;
document.onkeydown=function(e){
    console.log(e.keyCode);
    if(e.keyCode==38){
        player=document.querySelector('.player');
        player.classList.add('animatePlayer');
        setTimeout(()=>{
     player.classList.remove('animatePlayer');
        },700)
    }
    if(e.keyCode==39){
        player=document.querySelector('.player');
        playerX=parseInt(window.getComputedStyle(player,null).getPropertyValue('left'));
        player.style.left=playerX+113+"px";
    }
    if(e.keyCode==37){
        player=document.querySelector('.player');
        playerX=parseInt(window.getComputedStyle(player,null).getPropertyValue('left'));
        player.style.left=playerX-113+"px";
    }
};

setInterval(()=>{
   player=document.querySelector('.player');
   gameOver=document.querySelector('.gameOver');
   obstacle= document.querySelector('.obstacle');

   dx=parseInt(window.getComputedStyle(player,null).getPropertyValue('left'));
   dy=parseInt(window.getComputedStyle(player,null).getPropertyValue('top'));
   ox=parseInt(window.getComputedStyle(obstacle,null).getPropertyValue('left'));
   oy=parseInt(window.getComputedStyle(obstacle,null).getPropertyValue('top'));

   offsetX=Math.abs(dx-ox);
   offsetY=Math.abs(dy-oy);
  console.log(offsetX);
   if(offsetX<70 && offsetY<101)
   {
    gameOver.style.visibility ='visible';
    obstacle.classList.remove('obstacleplayer');
   gameEned=true;
     
   }
else if (offsetX < 100 && cross && !gameEnded) {
    score += 1;
    updateScore(score);
    cross = false;
    setTimeout(() => {
        cross = true
    }, 1000)

    setTimeout(() => {
        let aniDur = parseFloat(window.getComputedStyle(obstacle).getPropertyValue('animation-duration'))
        let newDur = aniDur - 0.1
        if (newDur >= 0.5)
            obstacle.style.animationDuration = newDur + 's'
    }, 500)
}


},10);

function updateScore(score){
    scoreCount.innerHTML="Your Score: "+score;
}