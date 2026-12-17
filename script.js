// Mobile Navigation Toggle
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.textContent = isOpen ? "✕" : "☰";
  });
}

// FAQ Accordion (faq.html)
const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach((item) => {
  const button = item.querySelector(".faq-question");
  const icon = item.querySelector(".faq-icon");

  button.addEventListener("click", () => {
    const isOpen = item.classList.toggle("open");
    button.setAttribute("aria-expanded", String(isOpen));
    icon.textContent = isOpen ? "−" : "+";
  });
});

// Service Filter (services.html)
const filterButtons = document.querySelectorAll(".filter-btn");
const serviceCards = document.querySelectorAll(".service-card");

if (filterButtons.length > 0) {
  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      const category = btn.dataset.category;
      serviceCards.forEach((card) => {
        const match = category === "all" || card.dataset.category === category;
        card.style.display = match ? "flex" : "none";
      });
    });
  });
}

// Contact Form Validation & Handling (contact.html)
const contactForm = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");

if (contactForm && formStatus) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const service = document.getElementById("service").value;
    const message = document.getElementById("message").value.trim();

    if (name.length < 2) {
      showStatus("Please enter your full name.", "error");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      showStatus("Please enter a valid email address.", "error");
      return;
    }

    if (message.length < 10) {
      showStatus("Please write a message of at least 10 characters.", "error");
      return;
    }

    // Store inquiry locally for demo verification
    const inquiries = JSON.parse(
      localStorage.getItem("vanguard_inquiries") || "[]",
    );
    inquiries.unshift({
      name,
      email,
      service,
      message,
      submittedAt: new Date().toISOString(),
    });
    localStorage.setItem("vanguard_inquiries", JSON.stringify(inquiries));

    showStatus(
      `Thanks, ${name}! Your message regarding ${service} has been received. We will reply to ${email} shortly.`,
      "success",
    );
    contactForm.reset();
  });
}

function showStatus(text, type) {
  formStatus.textContent = text;
  formStatus.className = `form-status ${type}`;
}
