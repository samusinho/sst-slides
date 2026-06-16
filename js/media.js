window.SlideMedia = {
  getVideoSources(slide, subStepIndex = 0) {
    const step = slide.steps?.[subStepIndex];
    const value = step?.video ?? slide.video;
    if (!value) return [];
    return (Array.isArray(value) ? value : [value]).filter(Boolean);
  },

  renderVideo(slide, subStepIndex = 0) {
    const sources = this.getVideoSources(slide, subStepIndex);
    if (!sources.length) return "";

    const label = `Demostraci\u00f3n de ${slide.title}`;

    if (sources.length === 1) {
      return `
        <video
          class="slide-video"
          src="${sources[0]}"
          autoplay
          loop
          muted
          playsinline
          preload="auto"
          aria-label="${label}"
        ></video>`;
    }

    return `
      <div class="video-playlist" data-playlist='${JSON.stringify(sources)}'>
        <video
          class="slide-video is-active"
          src="${sources[0]}"
          autoplay
          muted
          playsinline
          preload="auto"
          aria-label="${label}"
        ></video>
        <video
          class="slide-video"
          muted
          playsinline
          preload="auto"
          aria-hidden="true"
        ></video>
      </div>`;
  },

  initPlaylist(container) {
    let sources = [];
    try {
      sources = JSON.parse(container.dataset.playlist || "[]");
    } catch {
      sources = [];
    }
    if (sources.length <= 1) return;

    const videos = [...container.querySelectorAll(".slide-video")];
    const [first, second] = videos;
    if (!first || !second) return;

    let index = 0;

    const preload = (video, src) => {
      if (!src || video.dataset.src === src) return;
      video.dataset.src = src;
      video.src = src;
      video.load();
    };

    preload(second, sources[1]);

    const handleEnded = (event) => {
      const current = event.currentTarget;
      if (!current.classList.contains("is-active")) return;

      const next = current === first ? second : first;
      index = (index + 1) % sources.length;

      next.currentTime = 0;
      next.classList.add("is-active");
      next.removeAttribute("aria-hidden");
      current.classList.remove("is-active");
      current.setAttribute("aria-hidden", "true");

      next.play?.().catch(() => {});
      preload(current, sources[(index + 1) % sources.length]);
    };

    videos.forEach((video) => video.addEventListener("ended", handleEnded));
    first.play?.().catch(() => {});
  },

  initVideos(root = document) {
    root.querySelectorAll(".video-playlist").forEach((container) => {
      this.initPlaylist(container);
    });

    root.querySelectorAll(".slide-video").forEach((video) => {
      if (video.closest(".video-playlist")) return;
      video.play?.().catch(() => {});
    });
  },

  renderActivityCard(slide) {
    return `
      <div class="activity-card-frame" role="img" aria-label="Cuadro de ${slide.title}">
        <img src="${slide.image}" alt="${slide.title}" class="activity-card-img" />
      </div>`;
  },

  renderVisualColumn(slide, subStepIndex = 0) {
    return `
      <div class="visual-column">
        <div class="media-stage">
          <p class="media-stage-label">Demostraci\u00f3n</p>
          ${this.renderVideo(slide, subStepIndex)}
        </div>
        ${this.renderActivityCard(slide)}
      </div>`;
  },
};
