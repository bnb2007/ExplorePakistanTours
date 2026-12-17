// Shared JavaScript for the student starter project.
document.addEventListener("DOMContentLoaded", function () {
  // Show the current year in the footer.
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  // Dark/light theme toggle.
  const themeButton = document.getElementById("themeToggle");
  if (themeButton) {
    themeButton.addEventListener("click", function () {
      document.body.classList.toggle("dark-mode");
    });
  }

  // Search/filter tour cards on the Tours page.
  const search = document.getElementById("tourSearch");
  const clear = document.getElementById("clearSearch");
  const noResults = document.getElementById("noResults");
  if (search) {
    function filterTours() {
      const term = search.value.toLowerCase().trim();
      const cards = document.querySelectorAll(".tour-item");
      let visible = 0;
      cards.forEach(function (card) {
        const match = card.textContent.toLowerCase().includes(term);
        card.hidden = !match;
        if (match) visible++;
      });
      if (noResults) noResults.hidden = visible !== 0;
    }
    search.addEventListener("input", filterTours);
    if (clear) clear.addEventListener("click", function () {
      search.value = "";
      filterTours();
      search.focus();
    });
  }

  // Contact form validation. This demo does not send data to a server.
  const form = document.getElementById("contactForm");
  if (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      const name = document.getElementById("name").value.trim();
      const email = document.getElementById("email").value.trim();
      const message = document.getElementById("message").value.trim();
      const feedback = document.getElementById("formFeedback");
      const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

      if (!name) {
        feedback.className = "mt-3 text-danger";
        feedback.textContent = "Please enter your name.";
      } else if (!validEmail) {
        feedback.className = "mt-3 text-danger";
        feedback.textContent = "Please enter a valid email address.";
      } else if (message.length < 10) {
        feedback.className = "mt-3 text-danger";
        feedback.textContent = "Please write a message of at least 10 characters.";
      } else {
        feedback.className = "mt-3 text-success";
        feedback.textContent = "Your enquiry looks good. This demonstration form does not send or store it.";
        form.reset();
      }
    });
  }
});
