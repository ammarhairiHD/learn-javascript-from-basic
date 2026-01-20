'use strict';

let luckyNumber = Math.floor(Math.random() * 21);
console.log(luckyNumber);

const messageLabel = document.querySelector('.message');
console.log(messageLabel.textContent);
const btnChecker = document.querySelector('.check');
const numberReveal = document.querySelector('.number');
const mainBody = document.querySelector('body');

let scoreElement = document.querySelector('.score');
let score = Number(scoreElement.textContent);
console.log('this is the score before check', score);

let highScoreElement = document.querySelector('.highscore');
let highScore = Number(highScoreElement.textContent);
console.log('this is the highest score before check', highScore);

const retry = document.querySelector('.again');
console.log(retry.textContent);

const checker = function checkButton(inputNumberUser) {
  if (inputNumberUser > luckyNumber) {
    messageLabel.textContent = 'Number is too high';
    score = score - 1;
    scoreElement.textContent = score;
    console.log('show current score:', score);
  } else if (inputNumberUser < luckyNumber) {
    messageLabel.textContent = 'Number is too low';
    score = score - 1;
    scoreElement.textContent = score;
    console.log('show current score:', score);
  } else {
    messageLabel.textContent = 'Correct Number!';
    mainBody.style.backgroundColor = '#000000';
    numberReveal.textContent = luckyNumber;
    if (score > highScore) {
      highScore = score;
      highScoreElement.textContent = highScore;
    }
  }

  console.log('the input number', inputNumberUser);
  console.log('the lucky number', luckyNumber);
};

btnChecker.addEventListener('click', () => {
  const inputNumber = Number(document.querySelector('.guess').value);
  checker(inputNumber);
});

retry.addEventListener('click', () => {
  score = 0;
  scoreElement.textContent = score;
  mainBody.style.backgroundColor = '#222';
  numberReveal.textContent = '?';
});
