document.getElementById("year").textContent = new Date().getFullYear();

const navLinks = [...document.querySelectorAll(".main-nav a")];
const sections = [...document.querySelectorAll("main .section-block[id]")];

function updateActiveLink() {
  const scrollPosition = window.scrollY + 150;
  let current = "";

  for (const section of sections) {
    if (section.offsetTop <= scrollPosition) {
      current = section.id;
    }
  }

  navLinks.forEach((link) => {
    link.classList.toggle(
      "active",
      link.getAttribute("href") === `#${current}`
    );
  });
}

window.addEventListener("scroll", updateActiveLink, { passive: true });
updateActiveLink();
