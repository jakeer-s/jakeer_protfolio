(function () {
  "use strict";

  var menuButton = document.getElementById("menu-toggle");
  var nav = document.getElementById("nav");

  function setMenuOpen(isOpen) {
    nav.classList.toggle("is-open", isOpen);
    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
  }

  menuButton.addEventListener("click", function () {
    setMenuOpen(menuButton.getAttribute("aria-expanded") !== "true");
  });

  nav.addEventListener("click", function (event) {
    if (event.target.closest("a")) {
      setMenuOpen(false);
    }
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && menuButton.getAttribute("aria-expanded") === "true") {
      setMenuOpen(false);
      menuButton.focus();
    }
  });

  document.getElementById("year").textContent = String(new Date().getFullYear());

  document.documentElement.classList.add("js");
  var revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var observer = new IntersectionObserver(function (entries, currentObserver) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          currentObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealItems.forEach(function (item) {
      observer.observe(item);
    });
  } else {
    revealItems.forEach(function (item) {
      item.classList.add("is-visible");
    });
  }

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var heroArt = document.querySelector(".hero-art");
  var projectSection = document.getElementById("projects");
  var projectViewport = document.querySelector(".project-viewport");
  var projectTrack = document.querySelector(".project-list");
  var progressFill = document.getElementById("project-progress-fill");
  var skillCloud = document.querySelector(".skill-cloud");
  var frameRequested = false;

  function clamp(value, min, max) {
    return Math.min(max, Math.max(min, value));
  }

  function updateScrollScene() {
    frameRequested = false;
    var isMobile = window.matchMedia("(max-width: 800px)").matches;

    if (reduceMotion || isMobile) {
      heroArt.style.removeProperty("--hero-scroll");
      projectTrack.style.transform = "";
      progressFill.style.width = "0";
      return;
    }

    heroArt.style.setProperty("--hero-scroll", -Math.min(window.scrollY * 0.06, 48) + "px");

    var sectionRange = projectSection.offsetHeight - window.innerHeight;
    var progress = sectionRange > 0
      ? clamp(-projectSection.getBoundingClientRect().top / sectionRange, 0, 1)
      : 0;
    var travel = Math.max(0, projectTrack.scrollWidth - projectViewport.clientWidth);

    projectTrack.style.transform = "translate3d(" + (-travel * progress) + "px, 0, 0)";
    progressFill.style.width = (progress * 100) + "%";
  }

  function requestSceneUpdate() {
    if (!frameRequested) {
      frameRequested = true;
      window.requestAnimationFrame(updateScrollScene);
    }
  }

  window.addEventListener("scroll", requestSceneUpdate, { passive: true });
  window.addEventListener("resize", requestSceneUpdate);
  window.addEventListener("load", requestSceneUpdate, { once: true });
  requestSceneUpdate();

  heroArt.addEventListener("pointermove", function (event) {
    if (reduceMotion || window.innerWidth <= 800 || event.pointerType === "touch") {
      return;
    }

    var bounds = heroArt.getBoundingClientRect();
    var x = (event.clientX - bounds.left) / bounds.width - 0.5;
    var y = (event.clientY - bounds.top) / bounds.height - 0.5;
    heroArt.style.setProperty("--hero-rotate-x", (-y * 7).toFixed(2) + "deg");
    heroArt.style.setProperty("--hero-rotate-y", (x * 9).toFixed(2) + "deg");
  });

  heroArt.addEventListener("pointerleave", function () {
    heroArt.style.setProperty("--hero-rotate-x", "0deg");
    heroArt.style.setProperty("--hero-rotate-y", "0deg");
  });

  document.querySelectorAll(".project-card").forEach(function (card) {
    card.addEventListener("pointermove", function (event) {
      if (reduceMotion || window.innerWidth <= 800 || event.pointerType === "touch") {
        return;
      }

      var bounds = card.getBoundingClientRect();
      var x = (event.clientX - bounds.left) / bounds.width - 0.5;
      var y = (event.clientY - bounds.top) / bounds.height - 0.5;
      card.style.setProperty("--card-tilt-x", (-y * 3).toFixed(2) + "deg");
      card.style.setProperty("--card-tilt-y", (x * 4).toFixed(2) + "deg");
    });

    card.addEventListener("pointerleave", function () {
      card.style.setProperty("--card-tilt-x", "0deg");
      card.style.setProperty("--card-tilt-y", "0deg");
    });
  });

  skillCloud.addEventListener("pointermove", function (event) {
    if (reduceMotion || window.innerWidth <= 800 || event.pointerType === "touch") {
      return;
    }

    var bounds = skillCloud.getBoundingClientRect();
    var x = (event.clientX - bounds.left) / bounds.width - 0.5;
    var y = (event.clientY - bounds.top) / bounds.height - 0.5;
    skillCloud.style.transform = "perspective(1200px) rotateX(" + (-y * 4).toFixed(2) + "deg) rotateY(" + (x * 5).toFixed(2) + "deg)";
  });

  skillCloud.addEventListener("pointerleave", function () {
    skillCloud.style.removeProperty("transform");
  });
})();
