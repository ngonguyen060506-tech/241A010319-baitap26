const btnChangeBg = document.getElementById('btnChangeBg'); 
const btnPlayer = document.getElementById('btnPlayer');     
const btnStart = document.getElementById('btnStart');       
const timeSelect = document.getElementById('timeSelect');  
const timeLeftDisplay = document.getElementById('timeLeft');
const scoreDisplay = document.getElementById('score');     
const gameArea = document.getElementById('gameArea');       
const target = document.getElementById('target');        
let score = 0;              
let timeLeft = 10;         
let timerInterval = null;   
let isPlaying = false;     
btnChangeBg.addEventListener('click', function() {
    const r = Math.floor(Math.random() * 256);
    const g = Math.floor(Math.random() * 256);
    const b = Math.floor(Math.random() * 256);
    document.body.style.backgroundColor = `rgb(${r}, ${g}, ${b})`;
});
btnPlayer.addEventListener('click', function() {
    alert('Mã số sinh viên của bạn là: 241A010319'); 
});
function moveTarget() {
    const maxX = gameArea.clientWidth - target.offsetWidth;
    const maxY = gameArea.clientHeight - target.offsetHeight;
    const randomX = Math.floor(Math.random() * maxX);
    const randomY = Math.floor(Math.random() * maxY);
    target.style.left = randomX + 'px';
    target.style.top = randomY + 'px';
}
target.addEventListener('click', function() {
    if (!isPlaying) return;
    score++; 
    scoreDisplay.textContent = score; 
    moveTarget(); 
});
btnStart.addEventListener('click', function() {
    score = 0;
    scoreDisplay.textContent = score;
    isPlaying = true; 
    timeLeft = parseInt(timeSelect.value);
    timeLeftDisplay.textContent = timeLeft;
    btnStart.disabled = true;
    timeSelect.disabled = true;
    target.style.display = 'block';
    moveTarget();
    timerInterval = setInterval(function() {
        timeLeft--; 
        timeLeftDisplay.textContent = timeLeft; 
        if (timeLeft <= 0) {
            clearInterval(timerInterval); 
            isPlaying = false;            
            target.style.display = 'none';
            btnStart.disabled = false;
            timeSelect.disabled = false;
            alert('Hết giờ! Tổng số điểm bạn đạt được là: ' + score);
        }
    }, 1000);
});