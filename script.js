
/* =====================================
   SNEHA YADAV — PORTFOLIO INTERACTIONS
===================================== */

// Update copyright year automatically
const copyright = document.querySelector(".copyright");

if (copyright) {
  copyright.textContent =
    `© ${new Date().getFullYear()} Sneha Yadav. All rights reserved.`;
}


// Smooth reveal animation while scrolling
const revealElements = document.querySelectorAll(
  ".section-heading, .research-card, .project-card, .case-item, .experience-card, .vision, .contact"
);

revealElements.forEach((element) => {
  element.style.opacity = "0";
  element.style.transform = "translateY(25px)";
  element.style.transition =
    "opacity 0.8s ease, transform 0.8s ease";
});

if ("IntersectionObserver" in window) {

  const observer = new IntersectionObserver(
    (entries, observerInstance) => {

      entries.forEach((entry) => {

        if (entry.isIntersecting) {

          entry.target.style.opacity = "1";
          entry.target.style.transform = "translateY(0)";

          observerInstance.unobserve(entry.target);
        }

      });

    },
    {
      threshold: 0.12
    }
  );

  revealElements.forEach((element) => {
    observer.observe(element);
  });

} else {

  revealElements.forEach((element) => {
    element.style.opacity = "1";
    element.style.transform = "translateY(0)";
  });

}


// Respect reduced-motion accessibility settings
if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {

  revealElements.forEach((element) => {
    element.style.transition = "none";
    element.style.opacity = "1";
    element.style.transform = "none";
  });

}

console.log("Sneha Yadav Portfolio loaded successfully.");
