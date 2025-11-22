const board = document.querySelector(".board");
const startBtn = document.querySelector(".btn-start");
const restartBtn = document.querySelector(".btn-restart");
const modal = document.querySelector(".modal");

const startGame = document.querySelector(".start-game");
const restartGame = document.querySelector(".restart-game");

let highScoreElement = document.querySelector("#high-score");
let scoreElement = document.querySelector("#score");
let timeElement = document.querySelector("#time");

const blockHeight = 30;
const blockWidth = 30;

let score = 0;
let highScore = localStorage.getItem("highScore") || 0;
let time = `00:00`

highScoreElement.innerText = highScore;



const rows = Math.floor(board.clientHeight / blockHeight);
const cols = Math.floor(board.clientWidth / blockWidth);

let blocks = [];
let food = {
  x: Math.floor(Math.random() * rows),
  y: Math.floor(Math.random() * cols),
};
let snake = [{ x: 1, y: 3 }];

let direction = "down";

for (let row = 0; row < rows; row++) {
  for (let col = 0; col < cols; col++) {
    let block = document.createElement("div");
    block.classList.add("block");
    board.appendChild(block);
    blocks[`${row}-${col}`] = block;
  }
}

function render() {
  let head = null;

  blocks[`${food.x}-${food.y}`].classList.add("food");

  if (direction == "left") {
    head = { x: snake[0].x, y: snake[0].y - 1 };
  } else if (direction == "right") {
    head = { x: snake[0].x, y: snake[0].y + 1 };
  } else if (direction == "up") {
    head = { x: snake[0].x - 1, y: snake[0].y };
  } else if (direction == "down") {
    head = { x: snake[0].x + 1, y: snake[0].y };
  }

  if (head.x == food.x && head.y == food.y) {
    blocks[`${food.x}-${food.y}`].classList.remove("food");
    food = {
      x: Math.floor(Math.random() * rows),
      y: Math.floor(Math.random() * cols),
    };
    blocks[`${food.x}-${food.y}`].classList.add("food");
    snake.unshift(head);

    score += 10;
    scoreElement.innerText = score;
    if (score > highScore) {
    highScore=score
    localStorage.setItem("highScore",highScore.toString());
    }
  }

  if (head.x < 0 || head.x >= rows || head.y < 0 || head.y >= cols) {
    modal.style.display = "flex";
    restartGame.style.display = "flex";
    startGame.style.display = "none";
    clearInterval(IntervalId);
    return;
  }
  snake.forEach((segment) => {
    blocks[`${segment.x}-${segment.y}`].classList.remove("fill");
  });
  snake.unshift(head);
  snake.pop();
  snake.forEach((segment) => {
    blocks[`${segment.x}-${segment.y}`].classList.add("fill");
  });
}

let IntervalId;
let timerIntevalId;

startBtn.addEventListener("click", () => {
  modal.style.display = "none";
  IntervalId = setInterval(() => {
      render();
    }, 300);
    timerIntevalId = setInterval(() => {
      let [min,sec] = time.split(":").map(Number)
      if(sec==59){
          min+=1
          sec=0
      }else{
          sec+=1;
      }
      time = `${min} : ${sec}`
      timeElement.innerText = time;
    },1000 );
});
restartBtn.addEventListener("click", resetGame);

function resetGame() {
  clearInterval(IntervalId);
  blocks[`${food.x}-${food.y}`].classList.remove("food");
  snake.forEach((segment) => {
    blocks[`${segment.x}-${segment.y}`].classList.remove("fill");
  });
  modal.style.display = "none";
  snake = [{ x: 1, y: 3 }];
  direction = "down";
  food = {
    x: Math.floor(Math.random() * rows),
    y: Math.floor(Math.random() * cols),
  };

  //   blocks[`${food.x}-${food.y}`].classList.add("food");
  //   snake.forEach((segment) => {
  //     blocks[`${segment.x}-${segment.y}`].classList.add("fill");
  //   });
  score =0;
  time=`00:00`
  highScoreElement.innerText = highScore;
  scoreElement.innerText='0';
  IntervalId = setInterval(() => {
    render();
  }, 300);
}

addEventListener("keydown", (event) => {
  if (event.key == "ArrowUp") {
    direction = "up";
  } else if (event.key == "ArrowDown") {
    direction = "down";
  } else if (event.key == "ArrowLeft") {
    direction = "left";
  } else if (event.key == "ArrowRight") {
    direction = "right";
  }
});
