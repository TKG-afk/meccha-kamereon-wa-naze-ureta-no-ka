(() => {
  const slides = [...document.querySelectorAll(".slide")];
  const prevBtn = document.getElementById("prevBtn");
  const nextBtn = document.getElementById("nextBtn");
  const fullBtn = document.getElementById("fullBtn");
  const counter = document.getElementById("counter");
  const progressBar = document.getElementById("progressBar");
  const deck = document.getElementById("deck");
  let current = 0;
  let touchStartX = null;

  function show(index, updateHash = true) {
    current = (index + slides.length) % slides.length;
    slides.forEach((slide, i) => {
      const active = i === current;
      slide.classList.toggle("active", active);
      slide.setAttribute("aria-hidden", String(!active));
    });
    counter.textContent = `${current + 1} / ${slides.length}`;
    progressBar.style.width = `${((current + 1) / slides.length) * 100}%`;
    document.title = `${current + 1}/${slides.length}｜${slides[current].dataset.title}｜めっちゃカメレオン`;
    if (updateHash) history.replaceState(null, "", `#${current + 1}`);
  }

  function next() { show(current + 1); }
  function prev() { show(current - 1); }

  prevBtn.addEventListener("click", prev);
  nextBtn.addEventListener("click", next);
  fullBtn.addEventListener("click", async () => {
    try {
      if (!document.fullscreenElement) await deck.requestFullscreen();
      else await document.exitFullscreen();
    } catch (error) {
      console.warn("Fullscreen is unavailable in this browser.", error);
    }
  });

  document.addEventListener("keydown", (event) => {
    if (["ArrowRight", "PageDown", " "].includes(event.key)) {
      event.preventDefault();
      next();
    } else if (["ArrowLeft", "PageUp"].includes(event.key)) {
      event.preventDefault();
      prev();
    } else if (event.key === "Home") {
      event.preventDefault();
      show(0);
    } else if (event.key === "End") {
      event.preventDefault();
      show(slides.length - 1);
    } else if (event.key.toLowerCase() === "f") {
      fullBtn.click();
    }
  });

  deck.addEventListener("touchstart", (event) => {
    touchStartX = event.changedTouches[0].clientX;
  }, { passive: true });
  deck.addEventListener("touchend", (event) => {
    if (touchStartX === null) return;
    const distance = event.changedTouches[0].clientX - touchStartX;
    if (Math.abs(distance) > 55) distance < 0 ? next() : prev();
    touchStartX = null;
  }, { passive: true });

  const initial = Number.parseInt(location.hash.slice(1), 10);
  show(Number.isFinite(initial) ? initial - 1 : 0, false);
})();
