/* Progressive enhancement only: the page is complete without this file. */
(function () {
  var d = document, r = d.documentElement;
  var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var top = d.querySelector(".top");
  var timeline = d.querySelector(".work-section .timeline");

  /* scroll progress (position indicator) + timeline spine */
  var ticking = false;
  function frame() {
    ticking = false;
    var max = r.scrollHeight - innerHeight;
    r.style.setProperty("--sp", max > 0 ? Math.min(1, scrollY / max).toFixed(4) : 0);
    if (timeline && !reduce) {
      var b = timeline.getBoundingClientRect();
      var p = (innerHeight * 0.65 - b.top) / b.height;
      timeline.style.setProperty("--p", Math.max(0, Math.min(1, p)).toFixed(4));
    }
  }
  function onScroll() { if (!ticking) { ticking = true; requestAnimationFrame(frame); } }
  addEventListener("scroll", onScroll, { passive: true });
  addEventListener("resize", onScroll);
  frame();

  /* nav scroll-spy */
  if ("IntersectionObserver" in window) {
    var links = {};
    d.querySelectorAll(".top nav a").forEach(function (a) { links[a.getAttribute("href").slice(1)] = a; });
    var spy = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        Object.keys(links).forEach(function (k) { links[k].removeAttribute("aria-current"); });
        var a = links[e.target.id];
        if (a) a.setAttribute("aria-current", "true");
      });
    }, { rootMargin: "-40% 0px -55% 0px" });
    Object.keys(links).forEach(function (id) { var s = d.getElementById(id); if (s) spy.observe(s); });
  }

  /* list reveals + count-up */
  if (r.classList.contains("js")) {
    var io = new IntersectionObserver(function (es) {
      var i = 0;
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        e.target.style.setProperty("--i", Math.min(i++, 5));
        e.target.classList.add("in");
        io.unobserve(e.target);
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
    d.querySelectorAll(".rv").forEach(function (el) { io.observe(el); });

    var co = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        co.unobserve(e.target);
        count(e.target);
      });
    }, { threshold: 0.6 });
    d.querySelectorAll("[data-count]").forEach(function (el) {
      el.textContent = "0" + (el.dataset.suffix || "");
      co.observe(el);
    });
  }
  function count(el) {
    var to = +el.dataset.count, suf = el.dataset.suffix || "", t0 = performance.now(), dur = 1100;
    (function step(t) {
      var k = Math.min(1, (t - t0) / dur), e = k === 1 ? 1 : 1 - Math.pow(2, -10 * k);
      el.textContent = Math.round(to * e) + (k === 1 ? suf : "");
      if (k < 1) requestAnimationFrame(step);
    })(t0);
  }

  /* hero light follows a fine pointer (bounded to the hero) */
  var hero = d.querySelector(".hero");
  if (hero && !reduce && matchMedia("(pointer: fine)").matches) {
    var raf = 0;
    hero.addEventListener("pointermove", function (e) {
      if (raf) return;
      raf = requestAnimationFrame(function () {
        raf = 0;
        var b = hero.getBoundingClientRect();
        hero.style.setProperty("--mx", (e.clientX - b.left) + "px");
        hero.style.setProperty("--my", (e.clientY - b.top) + "px");
      });
    });
  }

  /* copy email with visible + announced feedback */
  var btn = d.querySelector("[data-copy]");
  if (btn && navigator.clipboard) {
    var status = d.querySelector(".sr-status"), label = btn.textContent, timer;
    btn.addEventListener("click", function () {
      navigator.clipboard.writeText(btn.dataset.copy).then(function () {
        btn.textContent = "Copied ✓"; btn.dataset.state = "done";
        if (status) status.textContent = "Email address copied to clipboard";
        clearTimeout(timer);
        timer = setTimeout(function () { btn.textContent = label; delete btn.dataset.state; if (status) status.textContent = ""; }, 2000);
      });
    });
  } else if (btn) { btn.hidden = true; }
})();
