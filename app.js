const inputEl = document.getElementById("input");
const originalEl = document.getElementById("original-text");
const decodedEl = document.getElementById("decoded-text");
const scoreFill = document.getElementById("score-fill");
const scoreValue = document.getElementById("score-value");
const scoreLabel = document.getElementById("score-label");
const resultsEl = document.getElementById("results");
const emptyState = document.getElementById("empty-state");
const matchCount = document.getElementById("match-count");
const examplesBar = document.getElementById("examples");
const decodeBtn = document.getElementById("decode-btn");
const clearBtn = document.getElementById("clear-btn");

let currentTimeout = null;

EXAMPLES.forEach((ex) => {
  const btn = document.createElement("button");
  btn.className = "example-btn";
  btn.textContent = ex.label;
  btn.addEventListener("click", () => {
    inputEl.value = ex.text;
    runAnalysis();
  });
  examplesBar.appendChild(btn);
});

decodeBtn.addEventListener("click", runAnalysis);
clearBtn.addEventListener("click", () => {
  inputEl.value = "";
  hideResults();
});

inputEl.addEventListener("input", () => {
  clearTimeout(currentTimeout);
  if (!inputEl.value.trim()) {
    hideResults();
    return;
  }
  currentTimeout = setTimeout(runAnalysis, 600);
});

function runAnalysis() {
  const text = inputEl.value.trim();
  if (!text) {
    hideResults();
    return;
  }

  const result = analyze(text);

  if (result.matches.length === 0) {
    originalEl.innerHTML = escapeHtml(text);
    decodedEl.innerHTML = `<span class="no-matches">No corporate BS detected. Either this is genuine, or it's too advanced for us.</span>`;
    animateScore(0);
    matchCount.textContent = "0 patterns found";
    showResults();
    return;
  }

  originalEl.innerHTML = result.originalHtml;
  decodedEl.innerHTML = result.decodedHtml;

  matchCount.textContent = `${result.matches.length} pattern${result.matches.length === 1 ? "" : "s"} found`;

  animateScore(result.score);
  showResults();

  decodedEl.querySelectorAll(".highlight").forEach((el, i) => {
    el.style.animationDelay = `${i * 0.08}s`;
    el.classList.add("reveal");
  });
}

function animateScore(target) {
  const duration = 800;
  const start = parseFloat(scoreFill.style.width) || 0;
  const startTime = performance.now();

  function tick(now) {
    const elapsed = now - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = start + (target - start) * eased;

    scoreFill.style.width = `${current}%`;
    scoreValue.textContent = Math.round(current);

    if (current < 25) scoreLabel.textContent = "Mostly Honest";
    else if (current < 50) scoreLabel.textContent = "Spin Detected";
    else if (current < 75) scoreLabel.textContent = "Corporate Fog";
    else scoreLabel.textContent = "Pure BS";

    scoreFill.className = "score-fill";
    if (current >= 75) scoreFill.classList.add("critical");
    else if (current >= 50) scoreFill.classList.add("high");
    else if (current >= 25) scoreFill.classList.add("medium");
    else scoreFill.classList.add("low");

    if (progress < 1) requestAnimationFrame(tick);
  }

  requestAnimationFrame(tick);
}

function showResults() {
  emptyState.hidden = true;
  resultsEl.hidden = false;
  resultsEl.classList.add("visible");
}

function hideResults() {
  emptyState.hidden = false;
  resultsEl.hidden = true;
  resultsEl.classList.remove("visible");
  scoreFill.style.width = "0%";
  scoreValue.textContent = "0";
  scoreLabel.textContent = "";
  matchCount.textContent = "";
}
