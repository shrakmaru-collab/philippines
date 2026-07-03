document.addEventListener("DOMContentLoaded", () => {

  const slides = document.querySelectorAll(".slide");
  const dotsContainer = document.getElementById("dots");

  if (!slides.length || !dotsContainer) return;

  let index = 0;
  let timer;

  // 创建 dots
  slides.forEach((_, i) => {
    const dot = document.createElement("div");
    dot.classList.add("dot");
    if (i === 0) dot.classList.add("active");

    dot.addEventListener("click", () => {
      go(i);
      reset();
    });

    dotsContainer.appendChild(dot);
  });

  const dots = document.querySelectorAll(".dot");

  function go(i) {
    slides.forEach(s => s.classList.remove("active"));
    dots.forEach(d => d.classList.remove("active"));

    slides[i].classList.add("active");
    dots[i].classList.add("active");

    index = i;
  }

  function next() {
    index = (index + 1) % slides.length;
    go(index);
  }

  function start() {
    timer = setInterval(next, 4000);
  }

  function reset() {
    clearInterval(timer);
    start();
  }

  start();
});