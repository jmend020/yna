document.addEventListener("DOMContentLoaded", () => {

  // 1. BOOKING FORM

  const bookingForm = document.getElementById("bookingForm");
  const formMessage = document.getElementById("formMessage");
  const appointmentDate = document.getElementById("appointmentDate");

  // Prevent selecting dates in the past
  const today = new Date();
  const localToday = new Date(
    today.getTime() - today.getTimezoneOffset() * 60000
  ).toISOString().split("T")[0];

  appointmentDate.min = localToday;

  bookingForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = document.getElementById("clientName").value.trim();
    const email = document.getElementById("clientEmail").value.trim();
    const phone = document.getElementById("clientPhone").value.trim();
    const service = document.getElementById("serviceSelect").value;
    const date = appointmentDate.value;

    if (!name || !email || !phone || !service || !date) {
      formMessage.textContent = "Please complete all required fields.";
      return;
    }

    const selectedDate = new Date(date + "T00:00:00");

    if (selectedDate < new Date(localToday + "T00:00:00")) {
      formMessage.textContent = "Please select a future date.";
      return;
    }

    formMessage.textContent =
      `Thank you, ${name}! Your ${service} appointment request has been received. Yeri will need to confirm your appointment.`;

    formMessage.style.color = "#ffc1d6";

    bookingForm.reset();
    appointmentDate.min = localToday;
  });


  // 2. SERVICE SELECTION

  const serviceCards = document.querySelectorAll(".service-card");
  const serviceSelect = document.getElementById("serviceSelect");

  serviceCards.forEach((card, index) => {
    card.style.cursor = "pointer";

    card.addEventListener("click", () => {
      serviceSelect.selectedIndex = index + 1;

      document.getElementById("contact").scrollIntoView({
        behavior: "smooth"
      });
    });
  });


  // 3. GALLERY LIGHTBOX

  const galleryItems = document.querySelectorAll(".gallery-item");

  galleryItems.forEach((item) => {
    item.addEventListener("click", () => {

      const image = getComputedStyle(item).backgroundImage;

      const lightbox = document.createElement("div");
      lightbox.className = "lightbox";

      lightbox.innerHTML = `
        <button class="lightbox-close" aria-label="Close gallery">×</button>
        <div class="lightbox-image"></div>
      `;

      lightbox.querySelector(".lightbox-image").style.backgroundImage = image;

      document.body.appendChild(lightbox);

      lightbox.querySelector(".lightbox-close").onclick = () => {
        lightbox.remove();
      };

      lightbox.onclick = (event) => {
        if (event.target === lightbox) {
          lightbox.remove();
        }
      };
    });
  });


  // 4. SCROLL REVEAL ANIMATIONS

  const revealElements = document.querySelectorAll(
    ".section, .service-card, .gallery-item"
  );

  revealElements.forEach(element => {
    element.classList.add("reveal");
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealElements.forEach(element => observer.observe(element));


  // 5. BACK TO TOP BUTTON

  const backToTop = document.getElementById("backToTop");

  window.addEventListener("scroll", () => {
    backToTop.style.display =
      window.scrollY > 400 ? "block" : "none";
  });

  backToTop.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  });


  // 6. AUTOMATIC CURRENT YEAR

  const footer = document.querySelector("footer");

  if (footer) {
    const copyright = footer.querySelector("p");

    if (copyright) {
      copyright.textContent =
        `© ${new Date().getFullYear()} Yeri's Nail Alchemy. All rights reserved.`;
    }
  }

});
