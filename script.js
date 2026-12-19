
const PHONE_NUMBER = "254711680891";

// Mobile navigation
const menuToggle = document.getElementById("menuToggle");
const navigation = document.getElementById("navigation");

menuToggle.addEventListener("click", () => {
  navigation.classList.toggle("active");
  menuToggle.textContent =
    navigation.classList.contains("active") ? "✕" : "☰";
});

// Close mobile menu after selecting a link
document.querySelectorAll(".navigation a").forEach(link => {
  link.addEventListener("click", () => {
    navigation.classList.remove("active");
    menuToggle.textContent = "☰";
  });
});

// Current year
document.getElementById("year").textContent =
  new Date().getFullYear();

// WhatsApp enquiry form
const orderForm = document.getElementById("orderForm");

orderForm.addEventListener("submit", function(event) {
  event.preventDefault();

  const name = document.getElementById("customerName").value.trim();
  const cake = document.getElementById("cakeType").value;
  const date = document.getElementById("cakeDate").value;
  const message = document.getElementById("cakeMessage").value.trim();

  if (!name || !cake) {
    alert("Please enter your name and choose what you are interested in.");
    return;
  }

  const whatsappMessage =
    "Hello Sweetbee Bakehouse!\n\n" +
    "My name is: " + name + "\n" +
    "I'm interested in: " + cake + "\n" +
    "Date needed: " + (date || "Not specified") + "\n" +
    "More details: " + (message || "I would like to enquire about availability and prices.") +
    "\n\nThank you!";

  const whatsappURL =
    "https://wa.me/" + PHONE_NUMBER +
    "?text=" + encodeURIComponent(whatsappMessage);

  window.open(whatsappURL, "_blank");
});

// Gentle reveal animation
const revealElements = document.querySelectorAll(
  ".about-content, .about-image, .cake-card, .gallery-item, .contact-card"
);

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealElements.forEach(element => {
    element.classList.add("reveal");
    observer.observe(element);
  });
}
