// ==========================
// 1. PARALLAX SCROLL EVENT
// ==========================
window.addEventListener("scroll", () => {
    const scrollY = window.scrollY;
    document.querySelector(".parallax").style.transform =
      `translateY(${scrollY * 0.5}px)`;
  });
  
  // ==========================
  // 2. SIDEBAR TOGGLE (CLICK)
  // ==========================
  const hamburger = document.querySelector(".hamburger");
  const sidebar = document.querySelector(".sidebar");
  
  hamburger.addEventListener("click", () => {
    sidebar.classList.toggle("active");
  });
  
  // Close on outside click
  document.addEventListener("click", (e) => {
    if (!sidebar.contains(e.target) && !hamburger.contains(e.target)) {
      sidebar.classList.remove("active");
    }
  });
  
  // Close with ESC key
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      sidebar.classList.remove("active");
    }
  });
  
  // ==========================
  // 3. INTERSECTION OBSERVER
  // ==========================
  const video = document.getElementById("featuredVideo");
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        video.play();
      } else {
        video.pause();
      }
    });
  }, { threshold: 0.5 });
  
  observer.observe(video);
  
  // ==========================
  // 4. KEYBOARD NAVIGATION
  // ==========================
  const sections = document.querySelectorAll("section");
  let currentSection = 0;
  
  document.addEventListener("keydown", (e) => {
    if (e.key === "ArrowDown") {
      currentSection = Math.min(currentSection + 1, sections.length - 1);
      sections[currentSection].scrollIntoView({ behavior: "smooth" });
    }
  
    if (e.key === "ArrowUp") {
      currentSection = Math.max(currentSection - 1, 0);
      sections[currentSection].scrollIntoView({ behavior: "smooth" });
    }
  });
  
  // ==========================
  // 5. RESIZE EVENT
  // ==========================
  window.addEventListener("resize", () => {
    if (window.innerWidth > 768) {
      sidebar.classList.remove("active");
    }
  });
  