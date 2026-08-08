const dino=document.querySelector('#dino');
const cactus=document.querySelector("#cactus");
const dinoRect = dino.getBoundingClientRect();
const cactusRect = cactus.getBoundingClientRect();
const gameOverText = document.querySelector("#game-over");
const restart_button=document.querySelector("#restart-button");

let dino_height=2;
let dino_vertical_velocity=0;
let gravity=0.5;
let isjumping=false;
let cactus_position=20;
let cactus_speed=5;
let gameRunning=true;

document.addEventListener("keydown",function(event){
    if (event.code=="Space" && !isjumping){
        isjumping=true;
        jumpDino();
    }
});

restart_button.addEventListener("click", ()=>{
    location.reload();
});

function moveCactus(cactus){
    cactus_position+=cactus_speed;
    cactus.style.right=cactus_position+'px';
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
    dino_vertical_velocity=12;
}

function checkCollision() {
    const dinoRect = dino.getBoundingClientRect();
    const cactusRect = cactus.getBoundingClientRect();

    if (
        dinoRect.left < cactusRect.right &&
        dinoRect.right > cactusRect.left &&
        dinoRect.top < cactusRect.bottom &&
        dinoRect.bottom > cactusRect.top
    ) {
        gameOver();
    }
}

function gameOver() {
    gameOverText.style.display = "block";
    clearInterval(dinointerval);
    clearInterval(cactusinterval);
    clearInterval(collisioninterval);
    gameRunning=false;
}

const dinointerval=setInterval(jumpphysics, 20);
const cactusinterval=setInterval(() => {
    moveCactus(cactus);
}, 20);
const collisioninterval=setInterval(checkCollision, 20);