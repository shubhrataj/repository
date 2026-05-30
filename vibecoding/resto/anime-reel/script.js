const heroScenes = [
  {
    img: "https://wallpapercave.com/wp/wp1917154.jpg",
    text: "Protect"
  },
  {
    img: "https://wallpapercave.com/wp/wp11357373.jpg",
    text: "Train"
  },
  {
    img: "https://wallpapercave.com/wp/wp11357417.jpg",
    text: "Never Give Up"
  }
];

const villainScenes = [
  {
    img: "https://wallpapercave.com/wp/wp1872640.jpg",
    text: "Power"
  },
  {
    img: "https://wallpapercave.com/wp/wp1872668.jpg",
    text: "Chaos"
  },
  {
    img: "https://wallpapercave.com/wp/wp1872655.jpg",
    text: "Control"
  }
];
function playSequence(scenes, music) {
  const visual = document.getElementById("sequenceVisual");
  const textContainer = document.getElementById("sequenceTextContainer");
  const sequenceScreen = document.getElementById("sequenceScreen");

  // show sequence screen
  document.getElementById("selectionScreen").classList.remove("active");
  sequenceScreen.classList.add("active");

  let i = 0;

  music.currentTime = 0;
  music.play();

  function nextScene() {
    if (i >= scenes.length) return;

    visual.style.backgroundImage = `url(${scenes[i].img})`;
    visual.style.backgroundSize = "cover";
    visual.style.backgroundPosition = "center";

    textContainer.innerHTML = `<h1 class="display-2 glow-text">${scenes[i].text}</h1>`;

    i++;
    setTimeout(nextScene, 2000);
  }

  nextScene();
}

document.addEventListener("DOMContentLoaded", () => {
    // UI Elements
    const introScreen = document.getElementById("introScreen");
    const selectionScreen = document.getElementById("selectionScreen");
    const sequenceScreen = document.getElementById("sequenceScreen");
    const sequenceVisual = document.getElementById("sequenceVisual");
    const sequenceOverlay = document.getElementById("sequenceOverlay");
    const sequenceTextContainer = document.getElementById("sequenceTextContainer");

    const startBtn = document.getElementById("startBtn");
    const heroCard = document.getElementById("heroCard");
    const villainCard = document.getElementById("villainCard");

    // Audio Elements
    const selectMusic = document.getElementById("selectMusic");
    const heroMusic = document.getElementById("heroMusic");
    const villainMusic = document.getElementById("villainMusic");

    // Preload images to avoid delay in sequence
    const preloadImages = (urls) => {
        urls.forEach(url => {
            const img = new Image();
            img.src = url;
        });
    };

    // Images for sequence
    const heroImages = [
        "https://images.unsplash.com/photo-1542640244-7e672d6cb466?q=80&w=1200&auto=format&fit=crop", // abstract/silhouette hero
        "https://images.unsplash.com/photo-1517436073-3b1b11684c31?q=80&w=1200&auto=format&fit=crop", // training
        "https://images.unsplash.com/photo-1473841052210-9189b25fb493?q=80&w=1200&auto=format&fit=crop"  // standing strong/sun
    ];

    // Fallback/Placeholder links if Unsplash doesn't load quickly
    const villainImages = [
        "https://images.unsplash.com/photo-1605806616949-1e87b487cb2a?q=80&w=1200&auto=format&fit=crop", // dark neon
        "https://images.unsplash.com/photo-1509289292809-58bfe0b616ed?q=80&w=1200&auto=format&fit=crop", // shadow/darkness
        "https://images.unsplash.com/photo-1554177255-61502b352de3?q=80&w=1200&auto=format&fit=crop"  // chaos/intensity
    ];

    preloadImages([...heroImages, ...villainImages]);

    // Sequence Configuration Objects
    const heroSequence = {
        type: "hero",
        music: heroMusic,
        overlayClass: "hero-overlay",
        visualClass: "hero-visual-active",
        textClass: "hero-text",
        auraClass: "aura-hero",
        finalText: "You chose the path of a Hero.",
        timing: 3200,
        stages: [
            { text: "Protect Others", image: heroImages[0] },
            { text: "Train Hard", image: heroImages[1] },
            { text: "Never Give Up", image: heroImages[2] }
        ]
    };

    const villainSequence = {
        type: "villain",
        music: villainMusic,
        overlayClass: "villain-overlay",
        visualClass: "villain-visual-active",
        textClass: "villain-text glitch-text",
        auraClass: "aura-villain",
        finalText: "You chose the path of Power.",
        timing: 2800,
        stages: [
            { text: "Power Above All", image: villainImages[0] },
            { text: "Break the Rules", image: villainImages[1] },
            { text: "Control Everything", image: villainImages[2] }
        ]
    };

    function playAudio(audio) {
        if (audio) {
            audio.volume = 0.6;
            audio.play().catch(e => console.warn('Audio play blocked: ', e));
        }
    }

    function fadeOutAudio(audio, duration = 1500) {
        if (!audio) return;
        let step = audio.volume / (duration / 50);
        let fadeInterval = setInterval(() => {
            if (audio.volume > step) {
                audio.volume -= step;
            } else {
                audio.volume = 0;
                audio.pause();
                clearInterval(fadeInterval);
            }
        }, 50);
    }

    function createFlashEffect(color, duration, blendMode = "normal") {
        const flash = document.createElement("div");
        Object.assign(flash.style, {
            position: "absolute", top: 0, left: 0, width: "100vw", height: "100vh",
            backgroundColor: color, zIndex: 9999, opacity: 0.9,
            transition: `opacity ${duration}ms ease-out`, mixBlendMode: blendMode, pointerEvents: "none"
        });
        document.body.appendChild(flash);
        requestAnimationFrame(() => {
            flash.style.opacity = 0;
            setTimeout(() => flash.remove(), duration + 100);
        });
    }

    // Events
    startBtn.addEventListener("click", () => {
        introScreen.classList.remove("active");
        selectionScreen.classList.add("active");
        playAudio(selectMusic);
    });

    heroCard.addEventListener("click", () => {
        selectionScreen.classList.remove("active");
        fadeOutAudio(selectMusic, 500);
        createFlashEffect("white", 1200);
        startReelSequence(heroSequence);
    });

    villainCard.addEventListener("click", () => {
        selectionScreen.classList.remove("active");
        fadeOutAudio(selectMusic, 500);
        createFlashEffect("#ff004c", 800, "overlay"); // glitchesque transition
        startReelSequence(villainSequence);
    });

    function startReelSequence(config) {
        sequenceScreen.classList.add("active");
        playAudio(config.music);

        // Set base overlay and aura
        sequenceOverlay.className = `sequence-overlay ${config.overlayClass} ${config.auraClass}`;

        if (config.type === "villain") {
            sequenceScreen.classList.add("shake-intense");
        }

        let delayTracker = 500;

        config.stages.forEach((stage, index) => {
            setTimeout(() => {
                // Flash/Transition between slides
                if (index > 0) {
                    if (config.type === "villain") {
                        createFlashEffect("black", 200);
                        createFlashEffect("#ff004c", 100, "overlay");
                    } else {
                        createFlashEffect("white", 500);
                    }
                }

                // Update Background Image dynamically
                sequenceVisual.className = "sequence-visual"; // reset classes to restart scale animation
                void sequenceVisual.offsetWidth; // trigger reflow
                sequenceVisual.style.backgroundImage = `url('${stage.image}')`;
                sequenceVisual.className = `sequence-visual ${config.visualClass}`;

                // Inject Text
                sequenceTextContainer.innerHTML = "";
                const div = document.createElement("div");
                div.className = `sequence-text ${config.textClass}`;
                if (config.type === "villain") div.setAttribute("data-text", stage.text);
                div.textContent = stage.text;
                sequenceTextContainer.appendChild(div);

            }, delayTracker);

            delayTracker += config.timing;
        });

        // End Sequence
        setTimeout(() => {
            sequenceScreen.classList.remove("shake-intense");

            createFlashEffect(config.type === "hero" ? "white" : "#000", 2000);

            sequenceVisual.style.opacity = 0;
            sequenceTextContainer.innerHTML = "";

            const finalDiv = document.createElement("div");
            finalDiv.className = `final-text final-${config.type}`;
            finalDiv.textContent = config.finalText;
            sequenceTextContainer.appendChild(finalDiv);

            setTimeout(() => {
                fadeOutAudio(config.music, 4000);
            }, 2000);

        }, delayTracker);
    }
});

const heroCard = document.getElementById("heroCard");
const villainCard = document.getElementById("villainCard");

heroCard.onclick = () => {
  playSequence(heroScenes, document.getElementById("heroMusic"));
};

villainCard.onclick = () => {
  playSequence(villainScenes, document.getElementById("villainMusic"));
};