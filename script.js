// LEVELS AND MULTIPLIERS
const LEVELS = ["FÁCIL", "MÉDIO", "DIFÍCIL", "VOID"];
const Multipliers = {
  "FÁCIL": 0.5,
  "MÉDIO": 1.0,
  "DIFÍCIL": 2.0,
  "VOID": 4.0
};

// WEEKLY PLAN DATA
const weeklyPlan = [
  {
    id: "mon",
    day: "Segunda",
    title: "Peito + Cardio",
    muscleGroup: "Superiores & Cardiovascular",
    circuit: {
      baseSets: 4,
      exercises: [
        { name: "Flexões", baseReps: 20 },
        { name: "Burpees", baseReps: 15 },
        { name: "Abdominais", baseReps: 20 },
        { name: "Prancha (segundos)", baseReps: 30, isTime: true },
      ],
    },
    cardio: {
      desc: "30s corrida parada MUITO rápida, 1 min leve (repetir várias vezes)",
      baseTime: 25,
    },
  },
  {
    id: "tue",
    day: "Terça",
    title: "Perna + Queima",
    muscleGroup: "Inferiores & Queima",
    circuit: {
      baseSets: 4,
      exercises: [
        { name: "Agachamentos", baseReps: 25 },
        { name: "Afundos (cada perna)", baseReps: 20 },
        { name: "Saltos Explosivos", baseReps: 15 },
        { name: "Panturrilhas", baseReps: 25 },
      ],
    },
    cardio: {
      desc: "Caminhada rápida + corrida leve contínua",
      baseTime: 25,
    },
  },
  {
    id: "wed",
    day: "Quarta",
    title: "Full Body Insano",
    muscleGroup: "Corpo Inteiro",
    circuit: {
      baseSets: 5,
      exercises: [
        { name: "Burpees", baseReps: 15 },
        { name: "Flexões", baseReps: 20 },
        { name: "Agachamentos", baseReps: 30 },
        { name: "Abdominal Bicicleta", baseReps: 20 },
      ],
    },
    cardio: {
      desc: "HIIT Forte (Corridas intervaladas)",
      baseTime: 20,
    },
  },
  {
    id: "thu",
    day: "Quinta",
    title: "Core + Cardio",
    muscleGroup: "Abdômen & Resistência",
    circuit: {
      baseSets: 4,
      exercises: [
        { name: "Abdominais", baseReps: 25 },
        { name: "Abdominal Infra", baseReps: 20 },
        { name: "Mountain Climbers", baseReps: 40 },
        { name: "Prancha (segundos)", baseReps: 60, isTime: true },
      ],
    },
    cardio: {
      desc: "Corrida contínua leve/moderada",
      baseTime: 25,
    },
  },
  {
    id: "fri",
    day: "Sexta",
    title: "Força + Resistência",
    muscleGroup: "Mistos",
    circuit: {
      baseSets: 4,
      exercises: [
        { name: "Flexões Lentas", baseReps: 20 },
        { name: "Agachamentos", baseReps: 30 },
        { name: "Burpees", baseReps: 15 },
        { name: "Prancha (segundos)", baseReps: 40, isTime: true },
      ],
    },
    cardio: {
      desc: "HIIT Forte",
      baseTime: 20,
    },
  },
  {
    id: "sat",
    day: "Sábado",
    title: "Destruição Total",
    muscleGroup: "Desafio 100",
    circuit: {
      baseSets: 1, 
      exercises: [
        { name: "Flexões", baseReps: 100 },
        { name: "Agachamentos", baseReps: 100 },
        { name: "Abdominais", baseReps: 100 },
        { name: "Burpees", baseReps: 50 },
      ],
    },
    cardio: {
      desc: "Corrida no lugar SEM PARAR",
      baseTime: 20,
    },
  },
  {
    id: "sun",
    day: "Domingo",
    title: "Descanso",
    muscleGroup: "Recuperação",
    restDay: true,
  },
];

// STICK FIGURE JOINT COORDINATES
const frames = {
  STAND: {
    head: [50, 15],
    spine: [50, 22, 50, 52],
    arm1: [50, 28, 42, 40, 46, 50],
    arm2: [50, 28, 56, 40, 52, 50],
    leg1: [50, 52, 46, 68, 46, 84],
    leg2: [50, 52, 54, 68, 54, 84]
  },
  SQUAT_DOWN: {
    head: [50, 35],
    spine: [50, 42, 38, 62],
    arm1: [50, 42, 64, 42, 76, 42],
    arm2: [50, 42, 66, 44, 78, 44],
    leg1: [38, 62, 52, 68, 42, 84],
    leg2: [38, 62, 55, 69, 45, 84]
  },
  PLANK: {
    head: [22, 50],
    spine: [28, 55, 64, 58],
    arm1: [30, 55, 30, 70, 30, 84],
    arm2: [30, 55, 32, 70, 32, 84],
    leg1: [64, 58, 76, 71, 86, 84],
    leg2: [64, 58, 78, 71, 88, 84]
  },
  PUSHUP_DOWN: {
    head: [22, 70],
    spine: [28, 73, 64, 75],
    arm1: [30, 73, 20, 78, 30, 84],
    arm2: [30, 73, 22, 80, 32, 84],
    leg1: [64, 75, 76, 79, 86, 84],
    leg2: [64, 75, 78, 79, 88, 84]
  },
  CRUNCH_DOWN: {
    head: [75, 80],
    spine: [68, 80, 36, 80],
    arm1: [64, 80, 72, 74, 75, 80],
    arm2: [64, 80, 70, 76, 75, 80],
    leg1: [36, 80, 26, 62, 18, 84],
    leg2: [36, 80, 28, 64, 20, 84]
  },
  CRUNCH_UP: {
    head: [52, 54],
    spine: [48, 60, 36, 80],
    arm1: [48, 62, 36, 58, 26, 62],
    arm2: [48, 62, 38, 60, 28, 64],
    leg1: [36, 80, 26, 62, 18, 84],
    leg2: [36, 80, 28, 64, 20, 84]
  },
  LUNGE_UP: {
    head: [50, 15],
    spine: [50, 22, 50, 52],
    arm1: [50, 28, 44, 42, 50, 50],
    arm2: [50, 28, 56, 42, 50, 50],
    leg1: [50, 52, 40, 68, 36, 84],
    leg2: [50, 52, 58, 68, 62, 84]
  },
  LUNGE_DOWN: {
    head: [50, 32],
    spine: [50, 39, 50, 64],
    arm1: [50, 45, 44, 56, 50, 62],
    arm2: [50, 45, 56, 56, 50, 62],
    leg1: [50, 64, 38, 64, 34, 84],
    leg2: [50, 64, 56, 74, 56, 84]
  },
  JUMP: {
    head: [50, 10],
    spine: [50, 17, 50, 47],
    arm1: [50, 23, 42, 10, 46, 2],
    arm2: [50, 23, 58, 10, 54, 2],
    leg1: [50, 47, 46, 62, 46, 75],
    leg2: [50, 47, 54, 62, 54, 75]
  },
  MOUNTAIN_1: {
    head: [22, 50],
    spine: [28, 55, 64, 58],
    arm1: [30, 55, 30, 70, 30, 84],
    arm2: [30, 55, 32, 70, 32, 84],
    leg1: [64, 58, 48, 68, 52, 74],
    leg2: [64, 58, 78, 71, 88, 84]
  },
  MOUNTAIN_2: {
    head: [22, 50],
    spine: [28, 55, 64, 58],
    arm1: [30, 55, 30, 70, 30, 84],
    arm2: [30, 55, 32, 70, 32, 84],
    leg1: [64, 58, 76, 71, 86, 84],
    leg2: [64, 58, 50, 68, 54, 74]
  }
};

const Animations = {
  PUSHUP: [frames.PLANK, frames.PUSHUP_DOWN, frames.PLANK],
  SQUAT: [frames.STAND, frames.SQUAT_DOWN, frames.STAND],
  CRUNCH: [frames.CRUNCH_DOWN, frames.CRUNCH_UP, frames.CRUNCH_DOWN],
  LUNGE: [frames.LUNGE_UP, frames.LUNGE_DOWN, frames.LUNGE_UP],
  BURPEE: [frames.STAND, frames.SQUAT_DOWN, frames.PLANK, frames.PUSHUP_DOWN, frames.PLANK, frames.SQUAT_DOWN, frames.JUMP, frames.STAND],
  JUMP: [frames.STAND, frames.SQUAT_DOWN, frames.JUMP, frames.STAND],
  MOUNTAIN: [frames.MOUNTAIN_1, frames.PLANK, frames.MOUNTAIN_2, frames.PLANK],
  PLANK: [frames.PLANK, { ...frames.PLANK, head: [22, 52] }, frames.PLANK]
};

// HELPERS FOR INTERPOLATION
function getAnimationConfig(name) {
  const lower = name.toLowerCase();
  if (lower.includes("flex")) return { sequence: Animations.PUSHUP, duration: 1.5 };
  if (lower.includes("burpee")) return { sequence: Animations.BURPEE, duration: 3.5 };
  if (lower.includes("abdominal")) return { sequence: Animations.CRUNCH, duration: 1.5 };
  if (lower.includes("mountain")) return { sequence: Animations.MOUNTAIN, duration: 1.2 };
  if (lower.includes("salto")) return { sequence: Animations.JUMP, duration: 1.5 };
  if (lower.includes("afundo")) return { sequence: Animations.LUNGE, duration: 2.5 };
  if (lower.includes("prancha")) return { sequence: Animations.PLANK, duration: 3.0 };
  return { sequence: Animations.SQUAT, duration: 2.0 };
}

function interpolateValue(valA, valB, t) {
  if (Array.isArray(valA)) {
    return valA.map((v, i) => v + (valB[i] - v) * t);
  }
  return valA + (valB - valA) * t;
}

// APP STATE
let currentLevel = localStorage.getItem("treino_plus_level") || "MÉDIO";
let currentDayIndex = parseInt(localStorage.getItem("treino_plus_day") || "0", 10);

// GLITCH TYPING EFFECT
const GLITCH_CHARS = "!<>-_\\/[]{}—=+*^?#_@&";
function animateGlitchText(element, targetText) {
  element.setAttribute("data-text", targetText);
  let iteration = 0;
  clearInterval(element.glitchInterval);
  
  element.glitchInterval = setInterval(() => {
    const glitched = targetText
      .split("")
      .map((char, index) => {
        if (index < iteration) return targetText[index];
        return GLITCH_CHARS[Math.floor(Math.random() * GLITCH_CHARS.length)];
      })
      .join("");
      
    element.textContent = glitched;
    
    if (iteration >= targetText.length) {
      clearInterval(element.glitchInterval);
    }
    iteration += 1 / 3;
  }, 40);
}

// COMPASS STICK JOINT LOOPS
function updateSprites(timestamp) {
  const spriteElements = document.querySelectorAll(".exercise-sprite");
  spriteElements.forEach(sprite => {
    const animationName = sprite.getAttribute("data-animation");
    const config = getAnimationConfig(animationName);
    if (!config || !config.sequence) return;
    
    const seq = config.sequence;
    const durationMs = config.duration * 1000;
    const progress = (timestamp % durationMs) / durationMs;
    const segmentProgress = progress * (seq.length - 1);
    const idx = Math.floor(segmentProgress);
    const nextIdx = (idx + 1) % seq.length;
    const segmentT = segmentProgress - idx;
    
    // Smooth interpolations
    const head = interpolateValue(seq[idx].head, seq[nextIdx].head, segmentT);
    const spine = interpolateValue(seq[idx].spine, seq[nextIdx].spine, segmentT);
    const arm1 = interpolateValue(seq[idx].arm1, seq[nextIdx].arm1, segmentT);
    const arm2 = interpolateValue(seq[idx].arm2, seq[nextIdx].arm2, segmentT);
    const leg1 = interpolateValue(seq[idx].leg1, seq[nextIdx].leg1, segmentT);
    const leg2 = interpolateValue(seq[idx].leg2, seq[nextIdx].leg2, segmentT);
    
    // Write SVG properties
    const headEl = sprite.querySelector(".sprite-head");
    const spineEl = sprite.querySelector(".sprite-spine");
    const arm1El = sprite.querySelector(".sprite-arm1");
    const arm2El = sprite.querySelector(".sprite-arm2");
    const leg1El = sprite.querySelector(".sprite-leg1");
    const leg2El = sprite.querySelector(".sprite-leg2");
    
    if (headEl) {
      headEl.setAttribute("cx", head[0]);
      headEl.setAttribute("cy", head[1]);
    }
    if (spineEl) spineEl.setAttribute("d", `M ${spine[0]} ${spine[1]} L ${spine[2]} ${spine[3]}`);
    if (arm1El) arm1El.setAttribute("d", `M ${arm1[0]} ${arm1[1]} L ${arm1[2]} ${arm1[3]} L ${arm1[4]} ${arm1[5]}`);
    if (arm2El) arm2El.setAttribute("d", `M ${arm2[0]} ${arm2[1]} L ${arm2[2]} ${arm2[3]} L ${arm2[4]} ${arm2[5]}`);
    if (leg1El) leg1El.setAttribute("d", `M ${leg1[0]} ${leg1[1]} L ${leg1[2]} ${leg1[3]} L ${leg1[4]} ${leg1[5]}`);
    if (leg2El) leg2El.setAttribute("d", `M ${leg2[0]} ${leg2[1]} L ${leg2[2]} ${leg2[3]} L ${leg2[4]} ${leg2[5]}`);
  });
  
  requestAnimationFrame(updateSprites);
}

// BACKGROUND SYSTEM SPECIFICS
function setupLevelBackgrounds() {
  const backgrounds = ["bg-sun", "bg-water", "bg-fire", "bg-void"];
  backgrounds.forEach(bg => {
    const el = document.getElementById(bg);
    if (el) el.classList.add("hidden");
  });
  
  // Show active BG
  let activeId = "bg-water";
  if (currentLevel === "FÁCIL") activeId = "bg-sun";
  if (currentLevel === "DIFÍCIL") activeId = "bg-fire";
  if (currentLevel === "VOID") activeId = "bg-void";
  
  const activeEl = document.getElementById(activeId);
  if (activeEl) {
    activeEl.classList.remove("hidden");
    activeEl.style.opacity = 0;
    setTimeout(() => {
      activeEl.style.transition = "opacity 1000ms ease-on-off";
      activeEl.style.opacity = 1;
    }, 10);
  }
}

// DYNAMIC PARTICLE SPAWNING (FIBERS)
function generateAmbientEmberParticles() {
  // Bubbles Generator for water
  const waterContainer = document.getElementById("water-bubbles");
  if (waterContainer) {
    waterContainer.innerHTML = "";
    for (let i = 0; i < 15; i++) {
      const bubble = document.createElement("div");
      bubble.className = "absolute bottom-0 rounded-full border border-cyan-300/30 bg-cyan-300/10 pointer-events-none";
      bubble.style.width = bubble.style.height = `${Math.random() * 8 + 4}px`;
      bubble.style.left = `${Math.random() * 100}%`;
      
      const duration = 8 + Math.random() * 10;
      const delay = Math.random() * 15;
      
      bubble.animate([
        { transform: "translateY(110vh)", opacity: 0 },
        { opacity: 0.5, offset: 0.2 },
        { transform: "translateY(-10vh)", opacity: 0 }
      ], {
        duration: duration * 1000,
        delay: delay * 1000,
        iterations: Infinity,
        easing: "linear"
      });
      waterContainer.appendChild(bubble);
    }
  }

  // Flame generator for fire
  const fireContainer = document.getElementById("fire-embers");
  if (fireContainer) {
    fireContainer.innerHTML = "";
    for (let i = 0; i < 15; i++) {
      const ember = document.createElement("div");
      ember.className = "absolute bottom-0 rounded-full pointer-events-none";
      const size = 30 + Math.random() * 60;
      ember.style.width = `${size}px`;
      ember.style.height = `${size * 1.5}px`;
      ember.style.left = `${Math.random() * 100}%`;
      ember.style.background = "radial-gradient(circle, rgba(255, 165, 0, 0.7) 0%, rgba(255, 50, 0, 0.3) 40%, transparent 70%)";
      ember.style.filter = "blur(8px)";
      
      const duration = 2 + Math.random() * 3;
      const delay = Math.random() * 3;
      const wobble = (Math.random() - 0.5) * 120;
      
      ember.animate([
        { transform: `translate(-50%, 110vh) scale(1)`, opacity: 0 },
        { opacity: 0.8, offset: 0.2 },
        { opacity: 0.4, offset: 0.7 },
        { transform: `translate(calc(-50% + ${wobble}px), -20vh) scale(0.2)`, opacity: 0 }
      ], {
        duration: duration * 1000,
        delay: delay * 1000,
        iterations: Infinity,
        easing: "ease-in"
      });
      fireContainer.appendChild(ember);
    }
  }

  // Dust Generator for void
  const voidContainer = document.getElementById("void-dust");
  if (voidContainer) {
    voidContainer.innerHTML = "";
    for (let i = 0; i < 10; i++) {
      const dust = document.createElement("div");
      dust.className = "absolute bottom-0 rounded-full pointer-events-none";
      const size = 200 + Math.random() * 300;
      dust.style.width = `${size}px`;
      dust.style.height = `${size}px`;
      dust.style.left = `${Math.random() * 100}%`;
      dust.style.background = "radial-gradient(circle, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.4) 50%, transparent 70%)";
      
      const duration = 15 + Math.random() * 15;
      const delay = Math.random() * 12;
      const startX = Math.random() * 200 - 100;
      const endX = startX + (Math.random() * 300 - 150);
      const rotation = Math.random() * 360;
      
      dust.animate([
        { transform: `translate(${startX}px, 120vh) scale(0.5) rotate(0deg)`, opacity: 0 },
        { opacity: 0.6, offset: 0.2 },
        { opacity: 0.8, offset: 0.7 },
        { transform: `translate(${endX}px, -50vh) scale(2.5) rotate(${rotation}deg)`, opacity: 0 }
      ], {
        duration: duration * 1000,
        delay: delay * 1000,
        iterations: Infinity,
        easing: "linear"
      });
      voidContainer.appendChild(dust);
    }
  }
}

// GENERAL THEME AND LAYOUT RESTRUCTURE
function applyStylesByLevel() {
  const rootBody = document.getElementById("root-body");
  const isVoid = currentLevel === "VOID";
  const isHard = currentLevel === "DIFÍCIL";
  const isEasy = currentLevel === "FÁCIL";
  
  // Set Body Core Colors
  if (isEasy) {
    rootBody.className = "min-h-screen text-slate-900 transition-colors duration-1000 bg-sky-50 relative overflow-x-hidden selection:bg-blue-100";
  } else if (isHard) {
    rootBody.className = "min-h-screen text-red-100 transition-colors duration-500 bg-red-950 relative overflow-x-hidden selection:bg-red-800/30";
  } else if (isVoid) {
    rootBody.className = "min-h-screen text-white transition-colors duration-1000 bg-lava relative overflow-x-hidden selection:bg-white/20";
  } else {
    // MÉDIO
    rootBody.className = "min-h-screen text-slate-100 transition-colors duration-700 bg-slate-900 relative overflow-x-hidden selection:bg-green-500/30";
  }
  
  // Render App Logo Title
  const logoEl = document.getElementById("app-logo");
  if (logoEl) {
    if (isVoid) {
      logoEl.innerHTML = `<span class="glitch-text block text-6xl sm:text-8xl tracking-tighter uppercase select-none font-glitch" id="app-logo-text"></span>`;
      animateGlitchText(document.getElementById("app-logo-text"), "?#@&");
    } else {
      const levelSpanColor = 
        isEasy ? "text-blue-500 drop-shadow-[0_0_15px_rgba(59,130,246,0.5)]" :
        isHard ? "text-red-600 drop-shadow-[0_0_15px_rgba(220,38,38,0.5)]" :
        "text-green-500 drop-shadow-[0_0_15px_rgba(34,197,94,0.5)]";
      logoEl.innerHTML = `
        <h1 class="text-5xl sm:text-7xl font-extrabold tracking-tighter uppercase drop-shadow-xl">
          Treino <span class="${levelSpanColor}">${currentLevel}</span>
        </h1>`;
    }
  }
  
  // Adjust subtitle opacity
  const subtitle = document.getElementById("app-subtitle");
  if (subtitle) {
    subtitle.className = `text-lg sm:text-xl max-w-2xl mx-auto tab-transition ${isVoid ? "opacity-70" : "opacity-60"}`;
  }
}

// SYNC LEVEL SWITCH SELECTION
function renderLevelPill() {
  const container = document.getElementById("level-nav-container");
  if (!container) return;
  
  container.innerHTML = "";
  
  LEVELS.forEach(levelName => {
    const isActive = currentLevel === levelName;
    const isVoid = currentLevel === "VOID";
    
    // Classes setup for levels
    let btnStyle = "relative px-6 py-3 rounded-full font-bold uppercase tracking-wider text-sm sm:text-base tab-transition ";
    
    const sliderClass = isVoid 
      ? "absolute inset-0 rounded-full bg-white shadow-[0_0_20px_rgba(255,255,255,0.6)]" 
      : currentLevel === "FÁCIL" ? "absolute inset-0 rounded-full bg-blue-500 shadow-lg shadow-blue-500/30"
      : currentLevel === "MÉDIO" ? "absolute inset-0 rounded-full bg-green-500 shadow-lg shadow-green-500/30"
      : "absolute inset-0 rounded-full bg-red-600 shadow-lg shadow-red-600/30";
      
    if (isActive) {
      btnStyle += isVoid ? "text-black" : "text-white";
    } else {
      btnStyle += isVoid 
        ? "bg-transparent border border-white/10 text-white/50 hover:text-white hover:border-white"
        : currentLevel === "FÁCIL"
          ? "bg-white border-2 border-slate-200 text-slate-500 hover:bg-slate-100"
          : "bg-black/10 border border-white/5 hover:bg-black/30 text-current opacity-70 hover:opacity-100";
    }
    
    const btn = document.createElement("button");
    btn.className = btnStyle;
    
    let btnInner = `<span class="relative z-10 block">`;
    if (levelName === "VOID" && isVoid) {
      btnInner += `<span class="glitch-text font-glitch" id="btn-glitch-lbl">?#@&</span>`;
    } else {
      btnInner += levelName;
    }
    btnInner += `</span>`;
    
    if (isActive) {
      btnInner = `<span class="${sliderClass}"></span>` + btnInner;
    }
    
    btn.innerHTML = btnInner;
    btn.onclick = () => {
      currentLevel = levelName;
      localStorage.setItem("treino_plus_level", levelName);
      
      // Update with layout animation triggers
      const activeCard = document.getElementById("workout-card-container");
      if (activeCard) {
        activeCard.classList.add("scale-95", "opacity-0");
        setTimeout(() => {
          renderAll();
          activeCard.classList.remove("scale-95", "opacity-0");
        }, 150);
      } else {
        renderAll();
      }
    };
    
    container.appendChild(btn);
    
    if (levelName === "VOID" && isVoid) {
      const lbl = document.getElementById("btn-glitch-lbl");
      if (lbl) animateGlitchText(lbl, "?#@&");
    }
  });
}

// SYNC DAYS SELECTOR CARDS
function renderDaysPill() {
  const container = document.getElementById("days-nav-container");
  if (!container) return;
  
  container.innerHTML = "";
  
  weeklyPlan.forEach((dayData, idx) => {
    const isActive = currentDayIndex === idx;
    const isVoid = currentLevel === "VOID";
    
    let dayBtnStyles = "relative flex-shrink-0 px-5 py-3 rounded-2xl font-bold tab-transition whitespace-nowrap text-sm tracking-wide duration-300 ";
    const sliderClass = isVoid 
      ? "absolute inset-0 rounded-2xl bg-white shadow-[0_0_15px_rgba(255,255,255,0.5)]" 
      : currentLevel === "FÁCIL" ? "absolute inset-0 rounded-2xl bg-blue-500 shadow-lg shadow-blue-500/30"
      : currentLevel === "DIFÍCIL" ? "absolute inset-0 rounded-2xl bg-red-600 shadow-lg shadow-red-600/30"
      : "absolute inset-0 rounded-2xl bg-green-500 shadow-lg shadow-green-500/30";
      
    if (isActive) {
      dayBtnStyles += isVoid ? "text-black scale-105" : "text-white scale-105";
    } else {
      dayBtnStyles += isVoid
        ? "bg-black/30 border border-white/10 text-white/50 hover:bg-white/10"
        : currentLevel === "FÁCIL" ? "bg-blue-50/50 border border-blue-200 text-blue-800 hover:bg-blue-100"
        : "bg-black/20 text-current opacity-60 hover:opacity-100 hover:bg-black/40 border border-transparent";
    }
    
    const dBtn = document.createElement("button");
    dBtn.className = dayBtnStyles;
    
    let dLabel = `<span class="relative z-10 block hover:scale-105 transition-transform">`;
    if (isVoid) {
      dLabel += `<span class="glitch-text font-glitch" id="day-${dayData.id}-lbl">${dayData.day}</span>`;
    } else {
      dLabel += dayData.day;
    }
    dLabel += `</span>`;
    
    if (isActive) {
      dLabel = `<span class="${sliderClass}"></span>` + dLabel;
    }
    
    dBtn.innerHTML = dLabel;
    dBtn.onclick = () => {
      currentDayIndex = idx;
      localStorage.setItem("treino_plus_day", idx);
      
      const activeCard = document.getElementById("workout-card-container");
      if (activeCard) {
        activeCard.classList.add("scale-95", "opacity-0");
        setTimeout(() => {
          renderAll();
          activeCard.classList.remove("scale-95", "opacity-0");
        }, 150);
      } else {
        renderAll();
      }
    };
    
    container.appendChild(dBtn);
    
    if (isVoid) {
      const lbl = document.getElementById(`day-${dayData.id}-lbl`);
      if (lbl) animateGlitchText(lbl, dayData.day);
    }
  });
}

// CORE CARD RENDERING ENGINE (THE WORKOUT VIEW)
function renderWorkoutCard() {
  const container = document.getElementById("workout-card-container");
  if (!container) return;
  
  const dayPlan = weeklyPlan[currentDayIndex];
  const mult = Multipliers[currentLevel];
  const isVoid = currentLevel === "VOID";
  const isHard = currentLevel === "DIFÍCIL";
  const isEasy = currentLevel === "FÁCIL";
  
  // Clean container styling
  const cardBg = isVoid 
    ? "bg-black/80 border-white/10 backdrop-blur-xl shadow-[0_0_30px_rgba(255,255,255,0.05)] text-white" 
    : isHard 
    ? "bg-red-950/80 border-red-900/50 backdrop-blur-xl text-red-50 shadow-2xl shadow-red-900/20"
    : isEasy
    ? "bg-white/90 border-blue-100/50 backdrop-blur-xl shadow-2xl shadow-blue-900/5 text-slate-800"
    : "bg-slate-900/90 border-slate-700/50 backdrop-blur-xl text-slate-100 shadow-2xl shadow-slate-900/50";
    
  container.className = `p-6 sm:p-8 rounded-2xl border space-y-8 card-transition ${cardBg}`;
  
  // Theme Overrides Icon Colors
  const iconColor = isVoid ? "text-white" : isHard ? "text-red-500" : isEasy ? "text-blue-500" : "text-green-400";
  const sectionTitleColor = isVoid ? "text-gray-300" : isHard ? "text-red-400" : isEasy ? "text-blue-600" : "text-green-300";
  
  // REST DAY CONDITION
  if (dayPlan.restDay) {
    container.innerHTML = `
      <div class="flex flex-col items-center justify-center text-center p-8 space-y-4">
        <i data-lucide="heart-pulse" class="w-16 h-16 opacity-50 ${iconColor}"></i>
        <h3 class="text-2xl font-bold" id="rest-title">Dia de Descanso</h3>
        <p class="opacity-80 max-w-sm">Nada de treino pesado hoje. Se quiser, faça apenas uma caminhada leve e beba muita água.</p>
      </div>
    `;
    
    if (isVoid) {
      animateGlitchText(document.getElementById("rest-title"), "Dia de Descanso");
    }
    lucide.createIcons();
    return;
  }
  
  // WORKOUT SET STRUCTURES
  const setsCount = Math.max(1, Math.round((dayPlan.circuit?.baseSets || 1) * (isEasy ? 0.75 : isVoid ? 1.5 : 1)));
  const cardioTime = Math.max(5, Math.round((dayPlan.cardio?.baseTime || 0) * (isEasy ? 0.6 : isVoid ? 1.5 : 1)));
  
  // Building Exercises elements
  let exercisesHtml = "";
  if (dayPlan.circuit && dayPlan.circuit.exercises) {
    dayPlan.circuit.exercises.forEach((ex, idx) => {
      const amount = Math.max(1, Math.round(ex.baseReps * mult));
      const animationType = ex.name.toLowerCase().includes("flex") ? "PUSHUP" :
                            ex.name.toLowerCase().includes("burpee") ? "BURPEE" :
                            ex.name.toLowerCase().includes("abdominal") ? "CRUNCH" :
                            ex.name.toLowerCase().includes("mountain") ? "MOUNTAIN" :
                            ex.name.toLowerCase().includes("salto") ? "JUMP" :
                            ex.name.toLowerCase().includes("afundo") ? "LUNGE" :
                            ex.name.toLowerCase().includes("prancha") ? "PLANK" : "SQUAT";
                            
      const listStyle = "flex items-center gap-4 bg-black/5 p-3 rounded-2xl border border-white/5 transition-colors hover:bg-black/10 duration-200";
      const svgColor = isVoid ? "text-white" : isHard ? "text-red-400" : isEasy ? "text-blue-500" : "text-green-500";
      
      exercisesHtml += `
        <li class="${listStyle}">
          <svg width="48" height="48" viewBox="0 0 100 100" class="exercise-sprite shrink-0 ${svgColor}" data-animation="${animationType}" style="will-change: transform">
            <circle class="sprite-head" cx="50" cy="15" r="7" fill="none" stroke="currentColor" stroke-width="4.5" stroke-linecap="round" />
            <path class="sprite-spine" d="" fill="none" stroke="currentColor" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round" />
            <path class="sprite-arm1" d="" fill="none" stroke="currentColor" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round" />
            <path class="sprite-arm2" d="" fill="none" stroke="currentColor" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round" />
            <path class="sprite-leg1" d="" fill="none" stroke="currentColor" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round" />
            <path class="sprite-leg2" d="" fill="none" stroke="currentColor" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
          <div class="flex flex-col flex-1 pl-2">
            <span class="font-semibold text-lg opacity-90 tracking-wide" id="ex-lbl-${idx}">${ex.name}</span>
            <div class="flex items-center gap-2 mt-1">
              <span class="text-base font-bold px-2 py-0.5 rounded-md ${isVoid ? 'bg-white/20' : isHard ? 'bg-red-500/20' : isEasy ? 'bg-blue-500/20' : 'bg-green-500/20'}">
                ${amount} ${ex.isTime ? 'SEGUNDOS' : 'REPS'}
              </span>
            </div>
          </div>
        </li>
      `;
    });
  }
  
  // HTML Structure of active details
  container.innerHTML = `
    <!-- Card Header -->
    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-6">
      <div>
        <h2 class="text-3xl font-bold tracking-tight uppercase flex items-center gap-2" id="card-day-title">
          ${dayPlan.day}: ${dayPlan.title}
        </h2>
        <p class="opacity-70 mt-1">${dayPlan.muscleGroup}</p>
      </div>
    </div>
    
    <!-- Workout Grid Columns -->
    <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
      <!-- Exercises Section -->
      <div class="space-y-4">
        <h3 class="text-xl font-bold flex items-center gap-2 uppercase tracking-wider ${sectionTitleColor}">
          <i data-lucide="dumbbell" class="w-5 h-5"></i> 
          💪 Treino
        </h3>
        <div class="bg-black/5 rounded-2xl p-6 border border-white/5 relative overflow-hidden group">
          <div class="flex items-center gap-3 mb-6">
            <div class="px-3 py-1 rounded-full text-xs font-bold ${isVoid ? 'bg-white text-black' : isHard ? 'bg-red-500/20 text-red-100' : isEasy ? 'bg-blue-100 text-blue-600' : 'bg-green-500/20 text-green-400'}">
              ${setsCount} SÉRIES
            </div>
            <span class="opacity-65 text-sm italic">Circuito sem descanso</span>
          </div>
          
          <ul class="space-y-4">
            ${exercisesHtml}
          </ul>
        </div>
      </div>
      
      <!-- Cardio and Motivation Section -->
      <div class="space-y-4">
        <h3 class="text-xl font-bold flex items-center gap-2 uppercase tracking-wider ${sectionTitleColor}">
          <i data-lucide="flame" class="w-5 h-5"></i> 
          🫀 Cardio (${cardioTime} min)
        </h3>
        <div class="bg-black/5 rounded-2xl p-6 border border-white/5 flex flex-col justify-between h-auto min-h-[300px] relative overflow-hidden group">
          <p class="text-lg opacity-90 leading-relaxed font-medium">
            ${dayPlan.cardio ? dayPlan.cardio.desc : ""}
          </p>
          
          ${isHard ? `
            <div class="mt-8 flex items-center gap-2 text-red-400 text-sm font-bold bg-red-950/50 p-3 rounded-lg">
              🔥 MANTENHA A INTENSIDADE ALTA!
            </div>
          ` : ""}
          
          ${isVoid ? `
            <div class="mt-8 flex items-center gap-2 text-white/50 text-sm font-bold bg-white/5 p-3 rounded-lg border border-white/10" id="void-warning-lbl">
              💀 DESISTA SE FOR FRACO...
            </div>
          ` : ""}
        </div>
      </div>
    </div>
    
    <!-- Rules / Health Tips -->
    <div class="mt-8 pt-6 border-t border-white/10 flex flex-col sm:flex-row gap-6 ${isVoid ? "opacity-50" : "opacity-80"}">
      <div class="flex-1 space-y-2">
        <h4 class="font-bold flex items-center gap-2"><i data-lucide="info" class="w-4 h-4"></i> Regras de Ouro</h4>
        <ul class="text-sm space-y-1 pl-6 list-disc">
          <li>3 Litros de água/dia</li>
          <li>Mínimo de 7h de sono</li>
          <li>Sem açúcar/refrigerante</li>
          <li>Comer limpo (ovo, frango, arroz, feijão)</li>
        </ul>
      </div>
    </div>
  `;
  
  // Re-enable Lucide icons conversion
  lucide.createIcons();
  
  // Trigger Void decodes if matching level
  if (isVoid) {
    animateGlitchText(document.getElementById("card-day-title"), `${dayPlan.day}: ${dayPlan.title}`);
    animateGlitchText(document.getElementById("void-warning-lbl"), "💀 DESISTA SE FOR FRACO...");
    if (dayPlan.circuit && dayPlan.circuit.exercises) {
      dayPlan.circuit.exercises.forEach((ex, idx) => {
        animateGlitchText(document.getElementById(`ex-lbl-${idx}`), ex.name);
      });
    }
  }
}

// TOP DISPATCHER FUNCTION
function renderAll() {
  applyStylesByLevel();
  setupLevelBackgrounds();
  renderLevelPill();
  renderDaysPill();
  renderWorkoutCard();
}

// START SERVICE IN DEV RUNTIME
window.addEventListener("DOMContentLoaded", () => {
  renderAll();
  generateAmbientEmberParticles();
  
  // Dispatch animator thread
  requestAnimationFrame(updateSprites);
});
