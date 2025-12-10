const squares = document.querySelectorAll(".square");
const mole = document.querySelector(".mole");
const timeLeft = document.querySelector("#time-left");
const score = document.querySelector("#score");

let timeId = null;
let hitPosition;
let result = 0;
let currentTime = 30;

// 랜덤 배치
function randomSquare() {
    squares.forEach((square) => {
        square.classList.remove("mole");
    });
    // 제거

    let randomSquare = squares[Math.floor(Math.random()*9)];
    randomSquare.classList.add("mole");
    // 랜덤 생성
    hitPosition = randomSquare.id;
    // 위치 저장
}

// 클릭
squares.forEach((square) => {
    square.addEventListener("mousedown",() => {
        if(square.id == hitPosition) {
            // 클릭한 자리 == 위치한 자리
            result++;
            score.textContent = result;
            // 점수 추가
            hitPosition = null;
            // 정리
        }
    });
});

// 두더지 시간
function moveMole() {
    timeId = setInterval(randomSquare, 500);
}

moveMole();

// 시간 처리
function countDown() {
    currentTime--;
    timeLeft.textContent = currentTime;
    if(currentTime == 0) {
        clearInterval(countDownTimeId);
        clearInterval(timeId);
        alert("Game Over! Your Final SCORE is " + result +"!");
    }
}


let countDownTimeId = setInterval(countDown,1000);
