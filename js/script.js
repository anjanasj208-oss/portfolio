// Anjana SJ portfolio — simple vanilla JavaScript interactions

// Mobile navigation
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", isOpen);
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
});

document.querySelectorAll(".nav-link").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

// Light and dark theme toggle. Dark is the default.
const themeToggle = document.getElementById("themeToggle");
themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("light-theme");
  const lightMode = document.body.classList.contains("light-theme");
  themeToggle.textContent = lightMode ? "☾" : "☼";
  themeToggle.setAttribute("aria-label", lightMode ? "Switch to dark theme" : "Switch to light theme");
});

// Typing effect for the hero section
const typedText = document.getElementById("typedText");
const topics = ["Python", "web development", "problem-solving", "databases"];
let topicIndex = 0;
let letterIndex = 0;
let deleting = false;

function typeWords() {
  const currentTopic = topics[topicIndex];
  typedText.textContent = currentTopic.substring(0, letterIndex);

  if (!deleting && letterIndex < currentTopic.length) {
    letterIndex++;
    setTimeout(typeWords, 95);
  } else if (deleting && letterIndex > 0) {
    letterIndex--;
    setTimeout(typeWords, 45);
  } else {
    deleting = !deleting;
    if (!deleting) topicIndex = (topicIndex + 1) % topics.length;
    setTimeout(typeWords, 750);
  }
}
typeWords();

// Reveal sections as they enter the screen.
const revealItems = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealItems.forEach((item) => revealObserver.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("is-visible"));
}

// Highlight the navigation link for the section currently in view.
const sections = document.querySelectorAll("main section[id]");
const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      document.querySelectorAll(".nav-link").forEach((link) => {
        link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
      });
    }
  });
}, { rootMargin: "-35% 0px -55% 0px" });
sections.forEach((section) => sectionObserver.observe(section));

// Back-to-top button
const backToTop = document.getElementById("backToTop");
window.addEventListener("scroll", () => {
  backToTop.classList.toggle("visible", window.scrollY > 500);
});
backToTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// Certificate preview: opens a simple dialog for placeholder cards.
// Replace placeholder links with real certificate URLs when available.
const certificateDialog = document.getElementById("certificateDialog");
document.querySelectorAll(".placeholder-link").forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    certificateDialog.showModal();
  });
});
document.getElementById("dialogClose").addEventListener("click", () => {
  certificateDialog.close();
});
certificateDialog.addEventListener("click", (event) => {
  if (event.target === certificateDialog) certificateDialog.close();
});

// Front-end-only contact form validation. No message is sent to a server.
const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const subject = document.getElementById("subject").value.trim();
  const message = document.getElementById("message").value.trim();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!name || !email || !subject || !message) {
    formStatus.textContent = "Please complete all four fields before continuing.";
    formStatus.className = "form-status error";
    return;
  }

  if (!emailPattern.test(email)) {
    formStatus.textContent = "Please enter a valid email address.";
    formStatus.className = "form-status error";
    return;
  }

  formStatus.textContent = "Looks good! This demo does not send messages. Add a backend or form service to receive submissions.";
  formStatus.className = "form-status success";
});

// Current year in the footer
document.getElementById("year").textContent = new Date().getFullYear();
