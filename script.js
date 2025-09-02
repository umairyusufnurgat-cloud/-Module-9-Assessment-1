let countdownInterval;
let totalSeconds = 0;
let originalTotalSeconds = 0;
let isPaused = false;

function startTimer() {
    const hours = parseInt(document.getElementById('hours').value) || 0;
    const minutes = parseInt(document.getElementById('minutes').value) || 0;
    const seconds = parseInt(document.getElementById('seconds').value) || 0;
    
    totalSeconds = hours * 3600 + minutes * 60 + seconds;
    originalTotalSeconds = totalSeconds;
    
    if (totalSeconds <= 0) {
        alert('Please set a valid time!');
        return;
    }
    
    document.getElementById('setup').style.display = 'none';
    document.getElementById('display').style.display = 'block';
    document.getElementById('completion').style.display = 'none';
    
    updateDisplay();
    updateProgress();
    
    countdownInterval = setInterval(() => {
        if (!isPaused) {
            totalSeconds--;
            updateDisplay();
            updateProgress();
            
            if (totalSeconds <= 0) {
                clearInterval(countdownInterval);
                showCompletion();
            }
        }
    }, 1000);
}

function updateDisplay() {
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;
    
    document.getElementById('displayHours').textContent = hours.toString().padStart(2, '0');
    document.getElementById('displayMinutes').textContent = minutes.toString().padStart(2, '0');
    document.getElementById('displaySeconds').textContent = seconds.toString().padStart(2, '0');
    
    // Add urgency effects when time is low
    const timeCircle = document.querySelector('.time-circle');
    if (totalSeconds <= 10 && totalSeconds > 0) {
        timeCircle.style.animation = 'pulse 0.5s infinite';
        timeCircle.style.borderColor = '#ff0080';
    } else {
        timeCircle.style.animation = 'none';
        timeCircle.style.borderColor = 'rgba(0, 212, 255, 0.3)';
    }
}

function updateProgress() {
    const progressCircle = document.getElementById('progressCircle');
    const circumference = 2 * Math.PI * 140;
    const progress = (originalTotalSeconds - totalSeconds) / originalTotalSeconds;
    const offset = circumference - (progress * circumference);
    
    progressCircle.style.strokeDashoffset = offset;
    
    // Change color based on progress
    if (progress < 0.5) {
        progressCircle.style.stroke = '#00d4ff';
    } else if (progress < 0.8) {
        progressCircle.style.stroke = '#ffff00';
    } else {
        progressCircle.style.stroke = '#ff0080';
    }
}

function pauseTimer() {
    isPaused = !isPaused;
    const pauseBtn = document.getElementById('pauseBtn');
    
    if (isPaused) {
        pauseBtn.textContent = 'RESUME';
        pauseBtn.style.borderColor = '#ffff00';
    } else {
        pauseBtn.textContent = 'PAUSE';
        pauseBtn.style.borderColor = '#00d4ff';
    }
}

function resetTimer() {
    clearInterval(countdownInterval);
    isPaused = false;
    totalSeconds = 0;
    originalTotalSeconds = 0;
    
    document.getElementById('setup').style.display = 'block';
    document.getElementById('display').style.display = 'none';
    document.getElementById('completion').style.display = 'none';
    
    // Reset form values
    document.getElementById('hours').value = 0;
    document.getElementById('minutes').value = 5;
    document.getElementById('seconds').value = 0;
    
    // Reset pause button
    document.getElementById('pauseBtn').textContent = 'PAUSE';
    document.getElementById('pauseBtn').style.borderColor = '#00d4ff';
}

function showCompletion() {
    document.getElementById('display').style.display = 'none';
    document.getElementById('completion').style.display = 'block';
    
    // Play completion sound
    playCompletionSound();
    
    // Play completion animation
    const explosion = document.querySelector('.explosion');
    explosion.style.animation = 'none';
    setTimeout(() => {
        explosion.style.animation = 'explode 0.8s ease';
    }, 10);
    
    // Add screen flash effect
    document.body.style.animation = 'flash 0.5s ease';
    setTimeout(() => {
        document.body.style.animation = 'none';
    }, 500);
}

function playCompletionSound() {
    // Create audio context for Web Audio API
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    
    // Create a sequence of beeps
    const frequencies = [800, 1000, 1200];
    
    frequencies.forEach((freq, index) => {
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        oscillator.frequency.setValueAtTime(freq, audioContext.currentTime);
        oscillator.type = 'sine';
        
        gainNode.gain.setValueAtTime(0, audioContext.currentTime + index * 0.3);
        gainNode.gain.linearRampToValueAtTime(0.3, audioContext.currentTime + index * 0.3 + 0.1);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + index * 0.3 + 0.5);
        
        oscillator.start(audioContext.currentTime + index * 0.3);
        oscillator.stop(audioContext.currentTime + index * 0.3 + 0.5);
    });
}

// Add CSS for pulse and flash animations
const style = document.createElement('style');
style.textContent = `
    @keyframes pulse {
        0% { transform: scale(1); }
        50% { transform: scale(1.05); }
        100% { transform: scale(1); }
    }
    
    @keyframes flash {
        0% { background-color: rgba(255, 255, 255, 0); }
        50% { background-color: rgba(255, 255, 255, 0.1); }
        100% { background-color: rgba(255, 255, 255, 0); }
    }
`;
document.head.appendChild(style);