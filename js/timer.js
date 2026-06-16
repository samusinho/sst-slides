class ExerciseTimer {
  constructor(container) {
    this.container = container;
    this.intervalId = null;
    this.remaining = 0;
    this.total = 0;
    this.running = false;
    this.onComplete = null;

    this.display = container.querySelector(".timer-display");
    this.label = container.querySelector(".timer-label");
    this.btnStart = container.querySelector(".timer-start");
    this.btnPause = container.querySelector(".timer-pause");
    this.btnReset = container.querySelector(".timer-reset");
    this.progress = container.querySelector(".timer-progress-bar");

    this.btnStart?.addEventListener("click", () => this.start());
    this.btnPause?.addEventListener("click", () => this.pause());
    this.btnReset?.addEventListener("click", () => this.reset());
  }

  configure({ seconds, label }) {
    this.stop();
    this.total = seconds;
    this.remaining = seconds;
    this.running = false;
    if (this.label) this.label.textContent = label || "Timer";
    this.updateDisplay();
    this.updateButtons();
    this.container.hidden = false;
  }

  hide() {
    this.stop();
    this.container.hidden = true;
  }

  start() {
    if (this.remaining <= 0) this.remaining = this.total;
    if (this.running) return;
    this.running = true;
    this.updateButtons();
    this.intervalId = setInterval(() => this.tick(), 1000);
  }

  pause() {
    this.running = false;
    if (this.intervalId) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
    this.updateButtons();
  }

  stop() {
    this.pause();
  }

  reset() {
    this.stop();
    this.remaining = this.total;
    this.updateDisplay();
    this.updateButtons();
  }

  tick() {
    if (this.remaining <= 0) {
      this.pause();
      this.remaining = 0;
      this.updateDisplay();
      if (typeof this.onComplete === "function") this.onComplete();
      return;
    }
    this.remaining -= 1;
    this.updateDisplay();
  }

  updateDisplay() {
    const mins = Math.floor(this.remaining / 60);
    const secs = this.remaining % 60;
    if (this.display) {
      this.display.textContent = `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
    }
    if (this.progress && this.total > 0) {
      const pct = ((this.total - this.remaining) / this.total) * 100;
      this.progress.style.width = `${pct}%`;
    }
  }

  updateButtons() {
    if (this.btnStart) this.btnStart.disabled = this.running;
    if (this.btnPause) this.btnPause.disabled = !this.running;
    if (this.btnReset) this.btnReset.disabled = this.total === 0;
  }
}

class BreathingGuide {
  constructor(container) {
    this.container = container;
    this.circle = container.querySelector(".breath-circle");
    this.phaseLabel = container.querySelector(".breath-phase");
    this.btnStart = container.querySelector(".breath-start");
    this.btnStop = container.querySelector(".breath-stop");
    this.cycleCount = container.querySelector(".breath-cycle-count");

    this.running = false;
    this.cycles = 0;
    this.maxCycles = 5;
    this.phaseIndex = 0;
    this.phases = [
      { name: "Inhala", duration: 4, scale: 1.35 },
      { name: "Ret\u00e9n", duration: 4, scale: 1.35 },
      { name: "Exhala", duration: 4, scale: 0.85 },
    ];
    this.timeoutId = null;

    this.btnStart?.addEventListener("click", () => this.start());
    this.btnStop?.addEventListener("click", () => this.stop());
  }

  show() {
    this.container.hidden = false;
    this.reset();
  }

  hide() {
    this.stop();
    this.container.hidden = true;
  }

  reset() {
    this.cycles = 0;
    this.phaseIndex = 0;
    if (this.cycleCount) this.cycleCount.textContent = "0 / 5";
    this.setPhaseVisual(this.phases[0], 0);
  }

  start() {
    if (this.running) return;
    this.running = true;
    this.btnStart.disabled = true;
    this.btnStop.disabled = false;
    this.runPhase();
  }

  stop() {
    this.running = false;
    if (this.timeoutId) clearTimeout(this.timeoutId);
    this.btnStart.disabled = false;
    this.btnStop.disabled = true;
    this.reset();
  }

  runPhase() {
    if (!this.running) return;
    const phase = this.phases[this.phaseIndex];
    this.setPhaseVisual(phase, phase.duration);
    this.timeoutId = setTimeout(() => {
      this.phaseIndex += 1;
      if (this.phaseIndex >= this.phases.length) {
        this.phaseIndex = 0;
        this.cycles += 1;
        if (this.cycleCount) {
          this.cycleCount.textContent = `${this.cycles} / ${this.maxCycles}`;
        }
        if (this.cycles >= this.maxCycles) {
          this.stop();
          return;
        }
      }
      this.runPhase();
    }, phase.duration * 1000);
  }

  setPhaseVisual(phase, duration) {
    if (this.phaseLabel) this.phaseLabel.textContent = phase.name;
    if (this.circle) {
      this.circle.style.transitionDuration = `${duration}s`;
      this.circle.style.transform = `scale(${phase.scale})`;
    }
  }
}

window.ExerciseTimer = ExerciseTimer;
window.BreathingGuide = BreathingGuide;
