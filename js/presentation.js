class PausasActivasPresentation {
  constructor() {
    this.slides = window.SLIDES;
    this.currentIndex = 0;
    this.subStepIndex = 0;
    this.menuOpen = false;

    this.stage = document.getElementById("stage");
    this.progressBar = document.getElementById("progress-bar");
    this.progressText = document.getElementById("progress-text");
    this.menu = document.getElementById("slide-menu");
    this.menuList = document.getElementById("menu-list");
    this.hint = document.getElementById("keyboard-hint");

    this.timer = new ExerciseTimer(document.getElementById("exercise-timer"));
    this.breathing = new BreathingGuide(
      document.getElementById("breathing-guide")
    );

    this.bindEvents();
    this.buildMenu();
    this.render();
  }

  bindEvents() {
    document.getElementById("btn-prev")?.addEventListener("click", () =>
      this.prev()
    );
    document.getElementById("btn-next")?.addEventListener("click", () =>
      this.next()
    );
    document.getElementById("btn-fullscreen")?.addEventListener("click", () =>
      this.toggleFullscreen()
    );
    document.getElementById("menu-close")?.addEventListener("click", () =>
      this.toggleMenu(false)
    );
    document.addEventListener("keydown", (e) => this.handleKey(e));
  }

  buildMenu() {
    if (!this.menuList) return;
    this.menuList.innerHTML = this.slides
      .map(
        (slide, index) => `
      <button type="button" class="menu-item" data-index="${index}">
        <span class="menu-index">${index + 1}</span>
        <span>${this.getSlideLabel(slide)}</span>
      </button>`
      )
      .join("");

    this.menuList.querySelectorAll(".menu-item").forEach((btn) => {
      btn.addEventListener("click", () => {
        this.goTo(parseInt(btn.dataset.index, 10));
        this.toggleMenu(false);
      });
    });
  }

  getSlideLabel(slide) {
    if (slide.type === "title") return "Portada";
    if (slide.type === "frequency") return "\u00bfCada cu\u00e1nto?";
    if (slide.type === "recommendations") return "Recomendaciones";
    return `${slide.number}. ${slide.title}`;
  }

  handleKey(e) {
    if (e.key === "ArrowRight" || e.key === "PageDown" || e.key === " ") {
      e.preventDefault();
      this.next();
    } else if (e.key === "ArrowLeft" || e.key === "PageUp") {
      e.preventDefault();
      this.prev();
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      this.nextSubStep();
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      this.prevSubStep();
    } else if (e.key.toLowerCase() === "f") {
      e.preventDefault();
      this.toggleFullscreen();
    } else if (e.key.toLowerCase() === "m") {
      e.preventDefault();
      this.toggleMenu();
    } else if (e.key === "Escape" && this.menuOpen) {
      this.toggleMenu(false);
    }
  }

  getCurrentSlide() {
    return this.slides[this.currentIndex];
  }

  getSubStepCount(slide) {
    return slide.steps?.length || 1;
  }

  goTo(index, subStep = 0) {
    if (index < 0 || index >= this.slides.length) return;
    this.currentIndex = index;
    this.subStepIndex = subStep;
    this.render();
  }

  nextSubStep() {
    const slide = this.getCurrentSlide();
    if (this.subStepIndex < this.getSubStepCount(slide) - 1) {
      this.subStepIndex += 1;
      this.render();
    } else {
      this.next(true);
    }
  }

  prevSubStep() {
    if (this.subStepIndex > 0) {
      this.subStepIndex -= 1;
      this.render();
    } else {
      this.prev(true);
    }
  }

  next(fromSubStep = false) {
    const slide = this.getCurrentSlide();
    const max = this.getSubStepCount(slide);
    if (!fromSubStep && slide.steps && this.subStepIndex < max - 1) {
      this.subStepIndex += 1;
      this.render();
      return;
    }
    if (this.currentIndex < this.slides.length - 1) {
      this.currentIndex += 1;
      this.subStepIndex = 0;
      this.render();
    }
  }

  prev(fromSubStep = false) {
    if (!fromSubStep && this.subStepIndex > 0) {
      this.subStepIndex -= 1;
      this.render();
      return;
    }
    if (this.currentIndex > 0) {
      this.currentIndex -= 1;
      const prevSlide = this.getCurrentSlide();
      this.subStepIndex = Math.max(0, this.getSubStepCount(prevSlide) - 1);
      this.render();
    }
  }

  toggleMenu(force) {
    this.menuOpen = typeof force === "boolean" ? force : !this.menuOpen;
    this.menu?.classList.toggle("open", this.menuOpen);
    this.menu?.setAttribute("aria-hidden", String(!this.menuOpen));
  }

  toggleFullscreen() {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.();
    } else {
      document.exitFullscreen?.();
    }
  }

  updateProgress() {
    const total = this.slides.length;
    const pct = ((this.currentIndex + 1) / total) * 100;
    if (this.progressBar) this.progressBar.style.width = `${pct}%`;
    if (this.progressText) {
      this.progressText.textContent = `Slide ${this.currentIndex + 1} de ${total}`;
    }
  }

  resetWidgets() {
    const pool = document.getElementById("widgets-pool");
    const timerEl = document.getElementById("exercise-timer");
    const breathEl = document.getElementById("breathing-guide");
    if (pool && timerEl) pool.appendChild(timerEl);
    if (pool && breathEl) pool.appendChild(breathEl);
    this.timer.stop();
    this.breathing.stop();
    if (timerEl) timerEl.hidden = true;
    if (breathEl) breathEl.hidden = true;
  }

  mountWidgets() {
    document.getElementById("timer-mount")?.appendChild(
      document.getElementById("exercise-timer")
    );
    document.getElementById("breath-mount")?.appendChild(
      document.getElementById("breathing-guide")
    );
  }

  render() {
    const slide = this.getCurrentSlide();
    this.resetWidgets();
    this.stage.innerHTML = "";
    this.stage.className = `slide slide-${slide.type}`;

    switch (slide.type) {
      case "title":
        this.renderTitle(slide);
        break;
      case "frequency":
        this.renderFrequency(slide);
        break;
      case "exercise":
      case "relaxation":
        this.renderStepsActivity(slide);
        break;
      case "rumba":
      case "mental":
        this.renderSimpleActivity(slide);
        break;
      case "recommendations":
        this.renderRecommendations(slide);
        break;
      default:
        break;
    }

    this.updateProgress();
    this.updateSubstepIndicator(slide);
    this.configureTimer(slide);
    this.configureBreathing(slide);
    this.playVideos();
  }

  playVideos() {
    SlideMedia.initVideos(this.stage);
  }

  renderActivityHeader(slide) {
    return `
      <header class="slide-header">
        <div class="slide-badge">${slide.icon}</div>
        <div>
          <p class="activity-number">Actividad ${slide.number}</p>
          <h2>${slide.title}</h2>
          <p class="tagline">${slide.tagline}</p>
        </div>
      </header>`;
  }

  renderSubstepNav(slide) {
    const totalSteps = slide.steps.length;
    return `
      <div class="substep-nav">
        <span>Paso ${this.subStepIndex + 1} de ${totalSteps}</span>
        <div class="substep-dots">
          ${slide.steps
            .map(
              (_, i) =>
                `<span class="dot ${i === this.subStepIndex ? "active" : ""}"></span>`
            )
            .join("")}
        </div>
      </div>`;
  }

  renderStepsActivity(slide) {
    const step = slide.steps[this.subStepIndex];

    this.stage.innerHTML = `
      ${this.renderActivityHeader(slide)}
      <div class="activity-layout">
        ${SlideMedia.renderVisualColumn(slide, this.subStepIndex)}
        <div class="instruction-panel">
          ${this.renderSubstepNav(slide)}
          <h3>${step.name}</h3>
          <p class="instruction">${step.instruction}</p>
          <p class="reps"><strong>${step.reps}</strong></p>
          <div id="timer-mount"></div>
          <div id="breath-mount"></div>
        </div>
      </div>`;

    this.mountWidgets();
  }

  renderSimpleActivity(slide) {
    const extraLists =
      slide.type === "mental"
        ? `
          <h3>Din\u00e1micas sugeridas</h3>
          <ul class="activity-list">
            ${slide.activities.map((a) => `<li>${a}</li>`).join("")}
          </ul>
          <h3>Beneficios</h3>
          <ul class="benefit-list">
            ${slide.benefits.map((b) => `<li>${b}</li>`).join("")}
          </ul>`
        : `
          <ul class="benefit-list">
            ${slide.benefits.map((b) => `<li>${b}</li>`).join("")}
          </ul>
          <div id="timer-mount"></div>`;

    this.stage.innerHTML = `
      ${this.renderActivityHeader(slide)}
      <div class="activity-layout">
        ${SlideMedia.renderVisualColumn(slide)}
        <div class="instruction-panel">
          <p class="instruction">${slide.description}</p>
          ${extraLists}
        </div>
      </div>`;

    if (slide.type === "rumba") this.mountWidgets();
  }

  renderTitle(slide) {
    this.stage.innerHTML = `
      <div class="title-layout">
        <div class="title-copy">
          <p class="eyebrow">${slide.company}</p>
          <h1>${slide.title}</h1>
          <p class="subtitle">${slide.subtitle}</p>
          <p class="slogan">${slide.slogan}</p>
          <p class="start-hint">Usa Siguiente o la flecha derecha para comenzar. F: pantalla completa. M: men\u00fa.</p>
        </div>
        <div class="title-visual">
          <img src="${slide.image}" alt="Mu\u00f1eco Grafitplast" class="mascot-float" />
        </div>
      </div>`;
  }

  renderFrequency(slide) {
    this.stage.innerHTML = `
      <div class="frequency-layout">
        <div class="panel-copy">
          <h2>${slide.title}</h2>
          <ul class="frequency-list">
            ${slide.items
              .map(
                (item) => `
              <li>
                <span class="freq-icon">${item.icon}</span>
                <span>${item.text}</span>
              </li>`
              )
              .join("")}
          </ul>
        </div>
        <div class="panel-visual">
          <img src="${slide.image}" alt="Mu\u00f1eco Grafitplast" class="mascot-float mascot-small" />
          <div class="highlight-box">
            <span class="highlight-number">2 h</span>
            <span class="highlight-label">entre pausas</span>
            <span class="highlight-number">5-10 min</span>
            <span class="highlight-label">de duraci\u00f3n</span>
          </div>
        </div>
      </div>`;
  }

  renderRecommendations(slide) {
    this.stage.innerHTML = `
      <div class="recommendations-layout">
        <div class="rec-copy">
          <h2>${slide.title}</h2>
          <ul class="rec-list">
            ${slide.items.map((item) => `<li>${item}</li>`).join("")}
          </ul>
          <p class="final-slogan">${slide.slogan}</p>
        </div>
        <div class="rec-visual">
          <img src="${slide.image}" alt="Recomendaciones" class="activity-card-img" />
        </div>
      </div>
      <footer class="benefits-footer">
        ${slide.benefits
          .map(
            (b) => `
          <div class="benefit-item">
            <span>${b.icon}</span>
            <span>${b.text}</span>
          </div>`
          )
          .join("")}
      </footer>`;
  }

  updateSubstepIndicator(slide) {
    const hasSubsteps = slide.steps && slide.steps.length > 1;
    if (this.hint) {
      this.hint.textContent = hasSubsteps
        ? "Flechas izq/der: slides | Arriba/abajo: pasos | F: pantalla completa | M: men\u00fa"
        : "Flechas izq/der: navegar | F: pantalla completa | M: men\u00fa";
    }
  }

  configureTimer(slide) {
    this.timer.hide();
    this.timer.onComplete = null;

    if (slide.type === "exercise" || slide.type === "relaxation") {
      const step = slide.steps?.[this.subStepIndex];
      if (step?.timer) {
        this.timer.configure(step.timer);
        return;
      }
    }

    if (slide.type === "rumba" && slide.timer) {
      this.timer.configure(slide.timer);
    }
  }

  configureBreathing(slide) {
    this.breathing.hide();
    if (slide.type === "relaxation") {
      const step = slide.steps?.[this.subStepIndex];
      if (step?.breathing) this.breathing.show();
    }
  }
}

document.addEventListener("DOMContentLoaded", () => {
  new PausasActivasPresentation();
});
