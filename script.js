const dino=document.querySelector('#dino');
const game=document.querySelector("#game");
const dinoRect = dino.getBoundingClientRect();
const gameOverText = document.querySelector("#game-over");
const restart_button=document.querySelector("#restart-button");
const score=document.querySelector("#current-score");
const hiscore=document.querySelector("#highest-score");
hiscore.textContent=sessionStorage.getItem("highScore")|| 0;

let dino_height=2;
let dino_vertical_velocity=0;
let gravity=1;
let isjumping=false;
let gameRunning=true;
let cactus_speed=7;
let cactuses=[];
let curr_score=0;

document.addEventListener("keydown",function(event){
    if (event.code=="Space" && !isjumping){
        isjumping=true;
        jumpDino();
    }
});

restart_button.addEventListener("click", ()=>{
    location.reload();
});

function createCactus() {
    const cactus = document.createElement("div");
    cactus.classList.add("cactus");
    cactus.style.right = "10px";
    game.appendChild(cactus);
    cactuses.push(cactus);
    return cactus;
}

function updateCactus(){
    cactuses.forEach(cactus=>{
          console.log("update running");
          console.log(cactus.style.right);

        cactus_position=parseInt(cactus.style.right);
        cactus_position+=cactus_speed;
        console.log(cactus_position);
        cactus.style.right=cactus_position+'px';
    });
}

function jumpphysics(){
    dino_vertical_velocity-=gravity;
    dino_height+=dino_vertical_velocity;
    if (dino_height<=2){
        dino_height=2;
        dino_vertical_velocity=0;
        isjumping=false;
    }
    dino.style.bottom=dino_height+"px";
}
function jumpDino(){
    dino_vertical_velocity=17;
}

function checkCollision() {
    const dinoRect = dino.getBoundingClientRect();

    cactuses.forEach(cactus=>{
        const cactusRect = cactus.getBoundingClientRect();
        if (
            dinoRect.left < cactusRect.right &&
            dinoRect.right > cactusRect.left &&
            dinoRect.top < cactusRect.bottom &&
            dinoRect.bottom > cactusRect.top
        ) {
            gameOver();
        }
    });
}

function gameOver() {
    gameOverText.style.display = "block";
    clearInterval(dinointerval);
    clearInterval(moveinterval);
    clearInterval(scoreinterval);
    gameRunning=false;
    let hi_score = parseInt(sessionStorage.getItem("highScore")) || 0;
    if (curr_score>hi_score){
        hiscore.textContent=curr_score;
        sessionStorage.setItem("highScore", curr_score);
    }
}

const dinointerval=setInterval(jumpphysics, 20);
function spawnCactus() {
    if (gameRunning){
        createCactus();
        const delay = Math.random() * 2000 + 1000;
        setTimeout(spawnCactus, delay);
    }
}
spawnCactus();
const moveinterval=setInterval(()=>{
    updateCactus();
    checkCollision();
},20);
const scoreinterval=setInterval(()=>{
    curr_score+=1;
    score.textContent=curr_score;
},20);
setInterval(()=>{
    cactus_speed+=2;
},20000);