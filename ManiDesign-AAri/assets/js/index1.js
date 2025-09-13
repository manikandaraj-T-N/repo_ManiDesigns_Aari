const hamburger = document.getElementById("hamburger");
  const menu = document.getElementById("menu");

  // Toggle menu on hamburger click
  hamburger.addEventListener("click", (e) => {
    e.stopPropagation();
    menu.classList.toggle("active");
  });

  // Close menu if clicking outside
  document.addEventListener("click", (e) => {
    if (!menu.contains(e.target) && !hamburger.contains(e.target)) {
      menu.classList.remove("active");
    }
  });

  // Close menu on link click (mobile UX)
  document.querySelectorAll("#menu a").forEach(link => {
    link.addEventListener("click", () => menu.classList.remove("active"));
  });