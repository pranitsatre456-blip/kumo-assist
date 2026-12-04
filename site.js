const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();

// Keep in-page navigation comfortable on mobile and keyboard-friendly.
document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", (event) => {
    const target = document.querySelector(link.getAttribute("href"));
    if (!target) return;
    event.preventDefault();
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  });
});