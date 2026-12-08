/* Oceanac — interaction layer. No dependencies. */
(() => {
  "use strict";

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- sticky nav ---------- */
  const nav = document.getElementById("nav");
  const onScroll = () => nav.classList.toggle("is-scrolled", window.scrollY > 12);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* ---------- mobile menu ---------- */
  const toggle = document.getElementById("navToggle");
  const links = document.getElementById("navLinks");

  const closeMenu = () => {
    toggle.setAttribute("aria-expanded", "false");
    links.classList.remove("is-open");
  };

  toggle.addEventListener("click", () => {
    const open = toggle.getAttribute("aria-expanded") === "true";
    toggle.setAttribute("aria-expanded", String(!open));
    links.classList.toggle("is-open", !open);
  });

  links.addEventListener("click", (e) => {
    if (e.target.closest("a")) closeMenu();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeMenu();
  });

  /* ---------- reveal on scroll ---------- */
  const revealables = document.querySelectorAll(".reveal");

  if (reduceMotion || !("IntersectionObserver" in window)) {
    revealables.forEach((el) => el.classList.add("is-in"));
  } else {
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("is-in");
          io.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );
    revealables.forEach((el, i) => {
      el.style.transitionDelay = Math.min(i % 4, 3) * 70 + "ms";
      io.observe(el);
    });
  }

  /* ---------- pricing toggle ---------- */
  const btnMonthly = document.getElementById("btnMonthly");
  const btnYearly = document.getElementById("btnYearly");
  const amounts = document.querySelectorAll(".amount[data-monthly]");

  const setBilling = (yearly) => {
    btnMonthly.classList.toggle("is-active", !yearly);
    btnYearly.classList.toggle("is-active", yearly);
    btnMonthly.setAttribute("aria-pressed", String(!yearly));
    btnYearly.setAttribute("aria-pressed", String(yearly));
    amounts.forEach((el) => {
      el.textContent = yearly ? el.dataset.yearly : el.dataset.monthly;
    });
  };

  btnMonthly.addEventListener("click", () => setBilling(false));
  btnYearly.addEventListener("click", () => setBilling(true));

  /* ---------- signup form (demo) ---------- */
  const form = document.getElementById("signup");
  const msg = document.getElementById("formMsg");
  const email = document.getElementById("email");

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const value = email.value.trim();

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)) {
      msg.textContent = "That address doesn't look right — try again.";
      msg.classList.add("error");
      email.focus();
      return;
    }

    msg.classList.remove("error");
    msg.textContent = "You're on the list. Check your inbox for the invite.";
    form.reset();
  });

  /* ---------- hero tilt (pointer only, subtle) ---------- */
  const tilt = document.getElementById("tilt");
  const hero = document.querySelector(".hero");

  if (tilt && hero && !reduceMotion && window.matchMedia("(pointer: fine)").matches) {
    let raf = 0;
    let tx = 0;
    let ty = 0;

    const render = () => {
      raf = 0;
      tilt.style.transform = `rotateX(${ty.toFixed(2)}deg) rotateY(${tx.toFixed(2)}deg)`;
    };

    hero.addEventListener("pointermove", (e) => {
      const rect = hero.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width - 0.5;
      const py = (e.clientY - rect.top) / rect.height - 0.5;
      tx = px * 5;
      ty = -py * 5;
      if (!raf) raf = requestAnimationFrame(render);
    });

    hero.addEventListener("pointerleave", () => {
      tx = 0;
      ty = 0;
      if (!raf) raf = requestAnimationFrame(render);
    });
  }

  /* ---------- footer year ---------- */
  document.getElementById("year").textContent = String(new Date().getFullYear());
})();
