const thoughts = [
    "What if I fail?",
    "Did I say something wrong?",
    "They hate me",
    "I should have done better",
    "Why am I like this?",
    "It's all my fault",
    "I'm running out of time",
    "They're judging me",
    "I'm not enough",
    "I can't breathe",
    "Make it stop",
    "Am I pretending?",
    "I don't belong here",
    "Everyone knows",
    "Don't mess up",
    "It's going to happen again",
    "I'm a burden",
    "Why can't I be normal?",
    "They are laughing at me",
    "I'll never succeed"
];

// Elements
const startScreen = document.getElementById('start-screen');
const expScreen = document.getElementById('experience-screen');
const endScreen = document.getElementById('end-screen');
const thoughtsContainer = document.getElementById('thoughts-container');
const vignette = document.getElementById('vignette');

// State
let audioCtx;
let isPlaying = false;
let startTime;
let spawnInterval;
let timeElapsed = 0;
let baseSpawnTime = 1200; // ms between spawns
let timerId;
let globalShakeTimer;

// Audio Nodes
let masterGain;
let heartbeatOsc;
let heartbeatGain;
let noiseNode;
let noiseFilter;
let noiseGain;
let chaosSweepOsc;
let chaosSweepGain;

// Audio Synthesis Setup
function initAudio() {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    audioCtx = new AudioContext();
    
    masterGain = audioCtx.createGain();
    masterGain.connect(audioCtx.destination);
    masterGain.gain.value = 0.8;

    // Heartbeat setup
    heartbeatOsc = audioCtx.createOscillator();
    heartbeatOsc.frequency.value = 40; // Deep sub bass
    heartbeatOsc.type = 'sine';
    
    heartbeatGain = audioCtx.createGain();
    heartbeatGain.gain.value = 0;
    
    heartbeatOsc.connect(heartbeatGain);
    heartbeatGain.connect(masterGain);
    heartbeatOsc.start();

    // Noise setup (anxiety drone)
    const bufferSize = audioCtx.sampleRate * 2; // 2 seconds of noise
    const buffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
        data[i] = Math.random() * 2 - 1;
    }
    
    noiseNode = audioCtx.createBufferSource();
    noiseNode.buffer = buffer;
    noiseNode.loop = true;
    
    noiseFilter = audioCtx.createBiquadFilter();
    noiseFilter.type = 'lowpass';
    noiseFilter.frequency.value = 100; // Starts very muffled
    
    noiseGain = audioCtx.createGain();
    noiseGain.gain.value = 0;
    
    noiseNode.connect(noiseFilter);
    noiseFilter.connect(noiseGain);
    noiseGain.connect(masterGain);
    noiseNode.start();
    
    // Chaos High Pitch
    chaosSweepOsc = audioCtx.createOscillator();
    chaosSweepOsc.type = 'sawtooth';
    chaosSweepOsc.frequency.value = 200;
    
    chaosSweepGain = audioCtx.createGain();
    chaosSweepGain.gain.value = 0;
    
    chaosSweepOsc.connect(chaosSweepGain);
    chaosSweepGain.connect(masterGain);
    chaosSweepOsc.start();
}

function playHeartbeat(speedMult) {
    const now = audioCtx.currentTime;
    const duration = 0.4 / speedMult;
    
    // Lub
    heartbeatGain.gain.setValueAtTime(0, now);
    heartbeatGain.gain.linearRampToValueAtTime(1, now + 0.05);
    heartbeatGain.gain.exponentialRampToValueAtTime(0.01, now + duration * 0.4);
    
    // Dub
    heartbeatGain.gain.setValueAtTime(0, now + duration * 0.5);
    heartbeatGain.gain.linearRampToValueAtTime(0.8, now + duration * 0.55);
    heartbeatGain.gain.exponentialRampToValueAtTime(0.01, now + duration);
    
    if (isPlaying) {
        setTimeout(() => playHeartbeat(speedMult), (1000 / speedMult));
    }
}

function startExperience() {
    if (isPlaying) return;
    isPlaying = true;

    initAudio();
    
    startScreen.classList.add('hidden');
    expScreen.classList.remove('hidden');
    
    startTime = Date.now();
    
    // Start Audio loops
    playHeartbeat(1);
    
    // Fade in noise
    noiseGain.gain.setTargetAtTime(0.5, audioCtx.currentTime, 5); // slow fade to 0.5
    
    scheduleNextSpawn();
    updatePhase();
}

function spawnThought(intensity) {
    const text = thoughts[Math.floor(Math.random() * thoughts.length)];
    const el = document.createElement('div');
    el.className = 'thought';
    el.innerText = text;
    
    // Random position
    const x = 10 + Math.random() * 80; // 10% to 90%
    const y = 10 + Math.random() * 80;
    
    // Size and opacity based on intensity (0 to 1)
    const baseSize = 1 + Math.random() * 2; // 1rem to 3rem
    const sizeMultiplier = 1 + intensity * 2;
    el.style.fontSize = `${baseSize * sizeMultiplier}rem`;
    
    // Blur and coloring
    if (intensity > 0.5) {
        if (Math.random() > 0.7) el.style.color = '#ff6b6b'; // red flash
        if (Math.random() > 0.5) el.style.filter = `blur(${Math.random() * 3}px)`;
        el.style.zIndex = Math.floor(intensity * 100);
    }
    
    el.style.left = `${x}%`;
    el.style.top = `${y}%`;
    
    // Classes for extreme jitter
    if (intensity > 0.8) {
        el.classList.add('shake-extreme');
    } else if (intensity > 0.4) {
        el.classList.add('shake-minor');
    }

    thoughtsContainer.appendChild(el);
    
    // JS Animation for fading in and out
    const fadeInTime = Math.max(100, 2000 - intensity * 1800);
    const holdTime = Math.max(100, 3000 - intensity * 2500);
    const fadeOutTime = Math.max(100, 1000 - intensity * 800);
    
    // Animate opacity manually via JS timings to avoid GSAP dependency
    el.animate([
        { opacity: 0, transform: `translate(-50%, -50%) scale(0.9)` },
        { opacity: 0.8 + Math.random() * 0.2, transform: `translate(-50%, -50%) scale(1.1)` }
    ], {
        duration: fadeInTime,
        fill: 'forwards',
        easing: 'ease-out'
    });
    
    setTimeout(() => {
        if (!isPlaying) return; // if stopped
        const fadeAnim = el.animate([
            { opacity: el.style.opacity },
            { opacity: 0, transform: `translate(-50%, -50%) scale(1.2)` }
        ], {
            duration: fadeOutTime,
            fill: 'forwards',
            easing: 'ease-in'
        });
        fadeAnim.onfinish = () => el.remove();
    }, fadeInTime + holdTime);
}

function scheduleNextSpawn() {
    if (!isPlaying) return;
    
    const intensity = Math.min(1, timeElapsed / 20); // 0 to 1 over 20 seconds
    const currentSpawnTime = Math.max(30, baseSpawnTime - (baseSpawnTime - 30) * Math.pow(intensity, 2));
    
    // Spawn multiple at high intensities
    if (intensity > 0.7) spawnThought(intensity);
    if (intensity > 0.9) spawnThought(intensity);
    spawnThought(intensity);
    
    spawnInterval = setTimeout(scheduleNextSpawn, currentSpawnTime + Math.random() * 50);
}

function updatePhase() {
    if (!isPlaying) return;
    
    timeElapsed = (Date.now() - startTime) / 1000;
    const intensity = Math.min(1, timeElapsed / 20); // Climaxes at 20 seconds
    
    // Update Audio
    noiseFilter.frequency.setTargetAtTime(100 + intensity * 3000, audioCtx.currentTime, 0.1);
    
    if (timeElapsed > 10) {
        const chaosIntensity = (timeElapsed - 10) / 10; // 0 to 1 over last 10s
        chaosSweepGain.gain.setTargetAtTime(chaosIntensity * 0.3, audioCtx.currentTime, 0.1);
        chaosSweepOsc.frequency.setTargetAtTime(200 + chaosIntensity * 2000, audioCtx.currentTime, 0.1);
        vignette.classList.add('panic-vignette');
    }
    
    // Update visuals
    if (intensity > 0.6) {
        document.body.classList.add('viewport-shake');
    }
    
    if (timeElapsed >= 20) {
        triggerClimax();
    } else {
        timerId = setTimeout(updatePhase, 100);
    }
}

function triggerClimax() {
    isPlaying = false;
    clearTimeout(spawnInterval);
    clearTimeout(timerId);
    
    // Stop all chaotic audio instantly
    const now = audioCtx.currentTime;
    
    // A sudden drop into silence gives a "stopping" sensation
    masterGain.gain.setValueAtTime(masterGain.gain.value, now);
    masterGain.gain.exponentialRampToValueAtTime(0.001, now + 0.1);
    
    setTimeout(() => {
        heartbeatOsc.stop();
        noiseNode.stop();
        chaosSweepOsc.stop();
        
        // Setup calm synth
        const calmOsc = audioCtx.createOscillator();
        const calmGain = audioCtx.createGain();
        calmOsc.type = 'sine';
        calmOsc.frequency.value = 432; // Calming frequency
        
        calmGain.connect(audioCtx.destination);
        calmOsc.connect(calmGain);
        
        calmGain.gain.setValueAtTime(0, audioCtx.currentTime);
        calmGain.gain.linearRampToValueAtTime(0.3, audioCtx.currentTime + 2); // Slow fade in
        calmGain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 10);
        
        calmOsc.start();
        calmOsc.stop(audioCtx.currentTime + 10);
        
    }, 150);

    // Visual climax resolution
    document.body.classList.remove('viewport-shake');
    vignette.classList.remove('panic-vignette');
    expScreen.classList.add('hidden'); // Fades out via css transition
    
    // Add intense flash bang before calm
    const flash = document.createElement('div');
    flash.style.position = 'absolute';
    flash.style.top = '0';
    flash.style.left = '0';
    flash.style.width = '100%';
    flash.style.height = '100%';
    flash.style.backgroundColor = '#fff';
    flash.style.zIndex = '999';
    flash.style.pointerEvents = 'none';
    flash.style.opacity = '1';
    flash.style.transition = 'opacity 3s ease-out';
    document.body.appendChild(flash);
    
    // Trigger fade
    requestAnimationFrame(() => {
        requestAnimationFrame(() => {
            flash.style.opacity = '0';
        });
    });

    // Show end screen after a short delay
    setTimeout(() => {
        endScreen.classList.remove('hidden');
        setTimeout(() => flash.remove(), 3000);
    }, 1000);
}

startScreen.addEventListener('click', () => {
    // Requires user interaction to start AudioContext safely
    startExperience();
});
