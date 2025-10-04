let direction = {x:0,y:0};
let foodSound = new Audio('music/eating-sound-effect-36186.mp3');
let gameOverSound = new Audio('music/gameover.mp3');
let moveSound = new Audio('music/move.mp3');
let musicSound = new Audio('music/game-music-loop.mp3');
let speed = 4;
let lastPaintTime = 0;
let inputDir = {x: 0, y: 0};
let board = document.getElementById('board');
let score = 0;
let snakeArr = [
    {x: 13,y: 15}
]
food ={x: 6,y: 7};

//game functions
function main(ctime){
    window.requestAnimationFrame(main);
     //console.log(ctime)
    if((ctime - lastPaintTime)/1000 < 1/speed){
        return;
}
lastPaintTime= ctime;
gameEngine();
}
function iscollide(sarr){
   //if you bumb into yourself
   for(let i = 1; i < sarr.length; i++){
   if(sarr[i].x === sarr[0].x && sarr[i].y === sarr[0].y){
    return true;
}
   }
    // if you bumb into the wall
    if(sarr[0].x >= 18 || sarr[0].x <= 0 || sarr[0].y >= 18 || sarr[0].y <= 0)
    return true;
 return false;
   }
   

function gameEngine(){
    //part1: updating the snake array
    if(iscollide(snakeArr)){
        gameOverSound.play();
        musicSound.pause();
        inputDir={x:0,y:0};
        alert("Game Over. Press any key to play again!");
        snakeArr = [{x:13,y:15}];
        musicSound.play();
        score=0;
    }
    

    //if you have eaten the food, increment the score and regenerate the food
    if(snakeArr[0].y === food.y && snakeArr[0].x === food.x){
        foodSound.play();
        snakeArr.unshift({x: snakeArr[0].x + inputDir.x, y: snakeArr[0].y + inputDir.y});
        let a=2;
        let b=16;
        food = {x: Math.round(a + (b-a)* Math.random()), y: Math.round(a + (b-a)* Math.random())}
        score +=1;
        if(score > hiscoreval){
            hiscoreval = score;
            localStorage.setItem("hiscore", JSON.stringify(hiscoreval));
            highscoreBox.innerHTML = "High Score: " + hiscoreval;
        }
        scoreBox.innerHTML = "Score: " + score;

        //moving the snake 
        for(let i = snakeArr.length - 2; i>=0; i--){
            snakeArr[i+1] = {...snakeArr[i]};
        }
        snakeArr[0].x += inputDir.x;
        snakeArr[0].y += inputDir.y;
    }
    //if you have not eaten the food, move the snake
    else{
        for(let i = snakeArr.length - 2; i>=0; i--){
            //const element = array[i];
            snakeArr[i+1] = {...snakeArr[i]};
        }
        snakeArr[0].x += inputDir.x;
        snakeArr[0].y += inputDir.y;
    }

    //part2:display the snake and food
    //display the snake
    board.innerHTML ="";
    snakeArr.forEach((e,index)=>{
        snakeElement = document.createElement('div');
        snakeElement.style.gridRowStart=e.y;
        snakeElement.style.gridColumnStart=e.x;
        snakeElement.classList.add('snake');
        if(index === 0){
            snakeElement.classList.add('head');
        }
        board.appendChild(snakeElement);
    });
    //display the food
    foodElement = document.createElement('div');
    foodElement.style.gridRowStart=food.y;
    foodElement.style.gridColumnStart=food.x;
    foodElement.classList.add('food')
    board.appendChild(foodElement);
}

//Main logics starts here
let hiscoreval = 0;
let scoreBox = document.getElementById('scoreBox');
let highscoreBox = document.getElementById('highscoreBox');
let hiscore = localStorage.getItem("hiscore");
if(hiscore === null){
    hiscoreval = 0;
    localStorage.setItem("hiscore", JSON.stringify(hiscoreval))
}
else{
    hiscoreval = JSON.parse(hiscore);
    highscoreBox.innerHTML = "High Score: " + hiscoreval;
}
//musicSound.play();
window.requestAnimationFrame(main);
window.addEventListener('keydown',e=>{
    inputDir = {x:0,y:1}; //start the game
    moveSound.play();
    switch(e.key){
        case "ArrowUp":
            console.log("ArrowUp");
            inputDir.x=0;
            inputDir.y=-1;
            break;
        case "ArrowDown":
            console.log("ArrowDown");
            inputDir.x=0;
            inputDir.y=1;
            break;
        case "ArrowLeft":
            console.log("ArrowLeft");
            inputDir.x=-1;
            inputDir.y=0;
            break;
        case "ArrowRight":
            console.log("ArrowRight");
            inputDir.x=1;
            inputDir.y=0;
            break;
        default:
            break;        
    }
})                               