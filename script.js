const plane = document.querySelector(".plane");
const box = document.querySelector(".box");
const start = document.querySelector(".start");

let stepPlane = 0;
let windowWidth = window.innerWidth;
let isRight = true;
let stepBox = 150;
let isStarted = false;
let timerPlane = null;
let timerBox = null;

start.addEventListener('click', ()=>{
    if (!isStarted) {
      movePlane();
      start.textContent = 'Stop';
      isStarted = true;
    }else {
      start.textContent = 'Start';
      isStarted = false;
      clearInterval(timerPlane);
      clearInterval(timerBox);
      stepPlane = 0;
      stepBox = 150;
      box.classList.remove('box--active');
      plane.style.transform = 'scaleX(-1)';
      isRight = true;
    }
    
});



function movePlane() {
  timerPlane =  setInterval(() => {
    if (isRight) {
      plane.style.transform = "scaleX(-1)";
      stepPlane++;
      plane.style.left = stepPlane + "px";

      if (stepPlane + 400 === windowWidth / 2) {
        console.log("пролетели середину");
        moveBox();
      }

      if (stepPlane + 400 === windowWidth) {
        isRight = false;
      }
    } else {
      plane.style.transform = "scaleX(1)";
      stepPlane--;
      plane.style.left = stepPlane + "px";

      if (stepPlane === 0) {
        isRight = true;
        box.classList.remove("box--active");
        stepBox = 150;
      }
    }
  }, 1);
}

function moveBox() {
  timerBox = setInterval(() => {
    stepBox++;
    box.style.top = stepBox + "px";
    box.classList.add("box--active");
    if (stepBox === 700) {
      clearInterval(timerBox);
    }
  }, 1);
}


