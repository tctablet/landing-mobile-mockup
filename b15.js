"use strict";
const feedback = document.querySelector(".feedback");
let clearFeedback;
for (const link of document.querySelectorAll("a[data-target]")) {
  link.addEventListener("click", event => {
    event.preventDefault();
    clearTimeout(clearFeedback);
    const label = link.closest(".contact-item")?.querySelector("h2")?.textContent || link.textContent.trim();
    feedback.textContent = `Vorschau: ${label} – keine Weiterleitung.`;
    clearFeedback = setTimeout(() => { feedback.textContent = ""; }, 5000);
  });
}
