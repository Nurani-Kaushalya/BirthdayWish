(() => {
  "use strict";

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let letterStarted = false;

  const letterText = `Happy Birthday, Sudu Ayya! ❤️

Today is your special day, and I just want to remind you how much you mean to me.

You are one of the most beautiful parts of my life. Thank you for every smile, every laugh, every little moment, and every memory we have created together.

I wish you endless happiness, success, good health, and all the beautiful things your heart dreams of.

No matter what happens, I hope you always keep smiling and chasing your dreams.

May this new chapter of your life bring you countless reasons to be happy.

You deserve all the love and happiness in this world.

Happy Birthday, my favourite person!

With all my love, always. ❤️`;

  function showPanel(id) {
    const current = document.querySelector(".panel.active");
    const target = document.getElementById(id);
    if (!target || current === target) return;

    if (current) {
      current.classList.add("leaving");
      current.classList.remove("active");
      setTimeout(() => current.classList.remove("leaving"), 460);
    }

    target.classList.add("active");
    window.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" });
    document.querySelectorAll(".section-dots button").forEach(button => {
      button.classList.toggle("active", button.dataset.target === id);
    });

    if (id === "letter") typeLetter();
  }

  document.querySelectorAll("[data-next]").forEach(button => {
    button.addEventListener("click", () => showPanel(button.dataset.next));
  });

  document.querySelectorAll(".section-dots button").forEach(button => {
    button.addEventListener("click", () => showPanel(button.dataset.target));
  });

  function updateCountdown() {
    // 23 Dec 2026 00:00 Asia/Colombo (UTC+05:30).
    const birthday = new Date("2026-12-22T18:30:00Z").getTime();
    const now = Date.now();
    const remaining = birthday - now;
    const note = document.getElementById("countdown-note");

    if (remaining <= 0) {
      ["days", "hours", "minutes", "seconds"].forEach(id => {
        document.getElementById(id).textContent = "0";
      });
      note.textContent = "Today is a celebration for Sudu Ayya! 🎉 · Asia/Colombo";
      return;
    }

    const totalSeconds = Math.floor(remaining / 1000);
    document.getElementById("days").textContent = Math.floor(totalSeconds / 86400);
    document.getElementById("hours").textContent = Math.floor((totalSeconds % 86400) / 3600);
    document.getElementById("minutes").textContent = Math.floor((totalSeconds % 3600) / 60);
    document.getElementById("seconds").textContent = totalSeconds % 60;
  }
  updateCountdown();
  setInterval(updateCountdown, 1000);

  const envelope = document.getElementById("envelope-button");
  envelope.addEventListener("click", () => {
    if (envelope.classList.contains("open")) return;
    envelope.classList.add("open");
    burst(window.innerWidth / 2, window.innerHeight / 2, 34);
    setTimeout(() => document.getElementById("read-letter").classList.remove("hidden"), 850);
  });

  function typeLetter() {
    if (letterStarted) return;
    letterStarted = true;
    const output = document.getElementById("typed-letter");
    if (reducedMotion) {
      output.textContent = letterText;
      return;
    }
    let index = 0;
    const timer = setInterval(() => {
      output.textContent += letterText[index];
      index += 1;
      if (index >= letterText.length) clearInterval(timer);
    }, 18);
  }

  document.querySelectorAll(".gallery img").forAll = undefined;
  document.querySelectorAll(".gallery img").forEach(img => {
    img.addEventListener("error", () => setImageFallback(img), { once: true });
    if (img.complete && img.naturalWidth === 0) setImageFallback(img);
  });

  function setImageFallback(img) {
    const label = encodeURIComponent(img.alt || "Our memory");
    img.src = `data:image/svg+xml;charset=UTF-8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='800' height='800'%3E%3Cdefs%3E%3ClinearGradient id='g' x2='1' y2='1'%3E%3Cstop stop-color='%23ffd9e8'/%3E%3Cstop offset='1' stop-color='%23c8a2ff'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='800' height='800' fill='url(%23g)'/%3E%3Ctext x='400' y='380' text-anchor='middle' font-size='56' fill='%2350304b'%3E❤️%3C/text%3E%3Ctext x='400' y='455' text-anchor='middle' font-family='sans-serif' font-size='28' fill='%2350304b'%3E${label}%3C/text%3E%3C/svg%3E`;
  }

  const lightbox = document.getElementById("lightbox");
  const lightboxImage = lightbox.querySelector("img");
  document.querySelectorAll(".gallery img").forEach(img => {
    img.addEventListener("click", () => {
      lightboxImage.src = img.src;
      lightboxImage.alt = img.alt;
      lightbox.classList.add("open");
    });
  });
  lightbox.querySelector("button").addEventListener("click", () => lightbox.classList.remove("open"));
  lightbox.addEventListener("click", event => {
    if (event.target === lightbox) lightbox.classList.remove("open");
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape") lightbox.classList.remove("open");
  });

  const cake = document.querySelector(".cake");
  document.getElementById("blow-candles").addEventListener("click", () => {
    if (cake.classList.contains("out")) return;
    cake.classList.add("out");
    document.getElementById("wish-message").classList.add("show");
    celebration();
    setTimeout(() => showPanel("final"), 3200);
  });

  document.getElementById("replay").addEventListener("click", () => {
    showPanel("welcome");
  });

  const music = document.getElementById("birthday-music");
  const musicToggle = document.getElementById("music-toggle");
  musicToggle.addEventListener("click", async () => {
    if (music.paused) {
      try {
        await music.play();
        musicToggle.classList.add("playing");
        musicToggle.setAttribute("aria-label", "Pause romantic music");
      } catch (_) {
        musicToggle.animate([{ transform: "translateX(0)" }, { transform: "translateX(-5px)" }, { transform: "translateX(5px)" }, { transform: "translateX(0)" }], { duration: 300 });
      }
    } else {
      music.pause();
      musicToggle.classList.remove("playing");
      musicToggle.setAttribute("aria-label", "Play romantic music");
    }
  });

  // Ambient canvas particles and celebration effects.
  const canvas = document.getElementById("particle-canvas");
  const ctx = canvas.getContext("2d");
  let particles = [];
  let width = 0;
  let height = 0;

  function resizeCanvas() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function makeAmbient() {
    particles = [];
    const count = reducedMotion ? 18 : Math.min(70, Math.floor(width / 18));
    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - .5) * .18,
        vy: -.12 - Math.random() * .25,
        size: 1 + Math.random() * 2.2,
        life: 1,
        type: "ambient",
        color: Math.random() > .5 ? "#FFB6D5" : "#C8A2FF"
      });
    }
  }

  function burst(x, y, count = 70) {
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 2 + Math.random() * 7;
      particles.push({
        x, y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 2,
        size: 3 + Math.random() * 5,
        life: 1,
        type: "burst",
        color: ["#FFB6D5", "#FFD700", "#C8A2FF", "#FFFFFF"][Math.floor(Math.random() * 4)]
      });
    }
  }

  function celebration() {
    burst(width / 2, height * .55, 130);
    for (let i = 0; i < 5; i++) {
      setTimeout(() => burst(width * (.15 + Math.random() * .7), height * (.2 + Math.random() * .45), 55), i * 350);
    }
  }

  function animateCanvas() {
    ctx.clearRect(0, 0, width, height);
    particles.forEach((p, index) => {
      p.x += p.vx;
      p.y += p.vy;
      if (p.type === "ambient") {
        p.vy -= .0008;
        if (p.y < -10) p.y = height + 10;
        if (p.x < -10) p.x = width + 10;
        if (p.x > width + 10) p.x = -10;
      } else {
        p.vy += .08;
        p.life -= .012;
      }
      ctx.globalAlpha = p.type === "ambient" ? .45 : Math.max(0, p.life);
      ctx.fillStyle = p.color;
      ctx.shadowBlur = p.size * 3;
      ctx.shadowColor = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fill();
      if (p.type !== "ambient" && p.life <= 0) particles.splice(index, 1);
    });
    ctx.shadowBlur = 0;
    ctx.globalAlpha = 1;
    requestAnimationFrame(animateCanvas);
  }

  window.addEventListener("resize", () => { resizeCanvas(); makeAmbient(); });
  resizeCanvas();
  makeAmbient();
  animateCanvas();

  const symbols = document.querySelector(".floating-symbols");
  ["♥","✦","♥","✦","♥","✦","✧","♥"].forEach((symbol, index) => {
    const item = document.createElement("i");
    item.textContent = symbol;
    item.style.left = `${8 + (index * 12) % 88}%`;
    item.style.top = `${12 + (index * 19) % 76}%`;
    item.style.fontSize = `${16 + (index % 4) * 9}px`;
    item.style.animationDelay = `${-index * .7}s`;
    symbols.appendChild(item);
  });
})();
