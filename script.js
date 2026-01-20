/* ===== ELEMENTOS ===== */
const beep = document.getElementById("beep");
const statusEl = document.getElementById("status");
const timerEl = document.getElementById("timer");
const weekSelect = document.getElementById("weekSelect");
const progressEl = document.getElementById("progress");
const completedScreen = document.getElementById("completedScreen");
const completedOk = document.getElementById("completedOk");
const toggle = document.getElementById("themeToggle");
const icon = document.getElementById("themeIcon");

/* ===== STATUS VISUAL ===== */
function updateStatus(text) {
  statusEl.textContent = text;
  statusEl.className = "";

  if (text === "Correndo") {
    statusEl.classList.add("status-run");
  } else if (text === "Andando") {
    statusEl.classList.add("status-walk");
  } else {
    statusEl.classList.add("status-neutral");
  }
}

/* ===== DADOS DOS TREINOS ===== */
const workouts = {
  "SEMANA TESTE": [
    [
      { t: "Aquecimento", s: 5 },
      { t: "Correndo", s: 5 },
      { t: "Andando", s: 5 },
      { t: "Correndo", s: 5 },
      { t: "Andando", s: 5 },
      { t: "Resfriamento", s: 5 }
    ],
    [
      { t: "Aquecimento", s: 5 },
      { t: "Correndo", s: 5 },
      { t: "Andando", s: 5 },
      { t: "Resfriamento", s: 5 }
    ],
    [
      { t: "Aquecimento", s: 5 },
      { t: "Correndo", s: 5 },
      { t: "Resfriamento", s: 5 }
    ]
  ],

  "Semana 1": Array(3).fill([
    { t: "Aquecimento", s: 300 },
    ...Array(8).fill([
      { t: "Correndo", s: 60 },
      { t: "Andando", s: 90 }
    ]).flat(),
    { t: "Resfriamento", s: 300 }
  ]),

  "Semana 2": Array(3).fill([
    { t: "Aquecimento", s: 300 },
    ...Array(6).fill([
      { t: "Correndo", s: 90 },
      { t: "Andando", s: 120 }
    ]).flat(),
    { t: "Resfriamento", s: 300 }
  ]),

  "Semana 3": Array(3).fill([
    { t: "Aquecimento", s: 300 },
    ...Array(2).fill([
      { t: "Correndo", s: 90 },
      { t: "Andando", s: 90 },
      { t: "Correndo", s: 180 },
      { t: "Andando", s: 180 }
    ]).flat(),
    { t: "Resfriamento", s: 300 }
  ]),

  "Semana 4": Array(3).fill([
    { t: "Aquecimento", s: 300 },
    ...Array(2).fill([
      { t: "Correndo", s: 180 },
      { t: "Andando", s: 90 },
      { t: "Correndo", s: 300 },
      { t: "Andando", s: 150 }
    ]).flat(),
    { t: "Resfriamento", s: 300 }
  ]),

  "Semana 5": [
    [
      { t: "Correndo", s: 300 },
      { t: "Andando", s: 180 },
      { t: "Resfriamento", s: 300 }
    ],
    [
      { t: "Correndo", s: 480 },
      { t: "Andando", s: 300 },
      { t: "Resfriamento", s: 300 }
    ],
    [
      { t: "Correndo", s: 1200 },
      { t: "Resfriamento", s: 300 }
    ]
  ],

  "Semana 6": [
    [
      { t: "Correndo", s: 300 },
      { t: "Andando", s: 180 },
      { t: "Correndo", s: 300 },
      { t: "Andando", s: 180 },
      { t: "Correndo", s: 480 },
      { t: "Resfriamento", s: 300 }
    ],
    [
      { t: "Correndo", s: 600 },
      { t: "Andando", s: 180 },
      { t: "Resfriamento", s: 300 }
    ],
    [
      { t: "Correndo", s: 1500 },
      { t: "Resfriamento", s: 300 }
    ]
  ],

  "Semana 7": Array(3).fill([
    { t: "Correndo", s: 1500 },
    { t: "Resfriamento", s: 300 }
  ]),

  "Semana 8": Array(3).fill([
    { t: "Correndo", s: 1680 },
    { t: "Resfriamento", s: 300 }
  ]),

  "Semana 9": Array(3).fill([
    { t: "Correndo", s: 1800 },
    { t: "Resfriamento", s: 300 }
  ])
};

/* ===== POPULA SELECT ===== */
weekSelect.innerHTML = "";
Object.keys(workouts).forEach(week => {
  weekSelect.add(new Option(week, week));
});

/* ===== CONTROLE DO TIMER ===== */
let sequence = [];
let step = 0;
let time = 0;
let interval = null;
let currentKey = "";

function start() {
    if (interval) return; // já está rodando

    const week = weekSelect.value;

    // Se estava pausado E a semana não mudou, continua o treino
    if (
        sequence.length &&
        time > 0 &&
        currentKey.startsWith(week)
    ) {
        interval = setInterval(tick, 1000);
        return;
    }

    // Iniciar novo treino da semana selecionada
    const treinoIndex = [0, 1, 2].find(i => !localStorage[week + i]);

    if (treinoIndex === undefined) {
        alert("Todos os treinos desta semana foram concluídos.");
        return;
    }

    currentKey = week + treinoIndex;
    sequence = workouts[week][treinoIndex];
    step = 0;
    time = sequence[0].s;

    // ==== CONTAGEM REGRESSIVA ====
    startCountdown(() => {
        updateStatus(sequence[0].t); // barra/status atualiza
        timerEl.textContent =
            String(Math.floor(time / 60)).padStart(2, "0") + ":" +
            String(time % 60).padStart(2, "0");
        interval = setInterval(tick, 1000);
    });
}

/* ===== CONTAGEM REGRESSIVA VISUAL ===== */
function startCountdown(callback) {
    const messages = ["Prepare-se", "3", "2", "1", "VAI!"];
    let index = 0;

    timerEl.textContent = messages[index];

    const countdownInterval = setInterval(() => {
        index++;
        if (index < messages.length) {
            timerEl.textContent = messages[index];
        } else {
            clearInterval(countdownInterval);
            setTimeout(callback, 100); // pequena pausa antes de iniciar
        }
    }, 1000);
}



function tick() {
  if (time <= 0) {
    beep.play();
    step++;

    if (step >= sequence.length) {
      finishWorkout();
      return;
    }

    time = sequence[step].s;
    updateStatus(sequence[step].t);
  }

  timerEl.textContent =
    String(Math.floor(time / 60)).padStart(2, "0") + ":" +
    String(time % 60).padStart(2, "0");

  time--;
}

function pause() {
  clearInterval(interval);
  interval = null;
}

function reset() {
    pause();

    sequence = [];
    step = 0;
    time = 0;
    currentKey = "";

    timerEl.textContent = "00:00";
    updateStatus("Pronto");
}


/* ===== PROGRESSO ===== */
function renderProgress() {
  const week = weekSelect.value;
  progressEl.innerHTML = "";

  const box = document.createElement("div");
  box.className = "week";
  box.innerHTML = `<div class="week-title">${week}</div>`;

  [0, 1, 2].forEach(i => {
    const checked = localStorage.getItem(week + i) ? "checked" : "";
    box.innerHTML += `
      <label>
        <input type="checkbox" ${checked}
        onchange="this.checked ? localStorage.setItem('${week + i}', 1) : localStorage.removeItem('${week + i}')">
        Treino ${i + 1}
      </label>
    `;
  });

  progressEl.appendChild(box);
}

/* ===== LIMPAR ===== */
function clearProgress() {
  if (!confirm("Deseja apagar todo o progresso?")) return;

  Object.keys(localStorage)
    .forEach(k => localStorage.removeItem(k));

  renderProgress();
  reset();
}

/* ===== CONCLUSÃO ===== */
function showCompletedScreen() {
  completedScreen.classList.remove("hidden");
}

function hideCompletedScreen() {
  completedScreen.classList.add("hidden");
}

completedOk.addEventListener("click", () => {
  hideCompletedScreen();
  reset();
  renderProgress();
});

function finishWorkout() {
  pause();
  localStorage.setItem(currentKey, 1);
  renderProgress();
  showCompletedScreen();
}

/* ===== EVENTOS ===== */
weekSelect.addEventListener("change", () => {
  hideCompletedScreen();
  reset();
  renderProgress();
});

/* ===== INICIALIZA ===== */
completedScreen.classList.add("hidden");
renderProgress();
updateStatus("Pronto");

// inicia service worker

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js') // Certifique-se que o nome do arquivo está correto
      .then(reg => console.log('SW registrado com sucesso!', reg))
      .catch(err => console.error('Erro ao registrar SW:', err));
  });
}
//Switch modo escuro

function setTheme(theme) {
  if (theme === "dark") {
    document.body.classList.add("dark");
    icon.textContent = "🌙";
    localStorage.theme = "dark";
  } else {
    document.body.classList.remove("dark");
    icon.textContent = "☀️";
    localStorage.theme = "light";
  }
}

// carregar tema salvo
setTheme(localStorage.theme === "dark" ? "dark" : "light");

// alternar ao clicar no ícone
icon.addEventListener("click", () => {
  const isDark = document.body.classList.contains("dark");
  setTheme(isDark ? "light" : "dark");
});

