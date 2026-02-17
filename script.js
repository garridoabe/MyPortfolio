/* =====================================================
   WAIT UNTIL DOM IS FULLY LOADED
===================================================== */
document.addEventListener("DOMContentLoaded", function () {

  /* ================= EMAILJS INIT ================= */
  emailjs.init("bXgUgyjVPvU_1HeMx");


  /* ================= MOBILE NAV TOGGLE ================= */
  const burger = document.getElementById("burger");
  const mobileMenu = document.getElementById("mobileMenu");
  const mobileLinks = document.querySelectorAll("#mobileMenu a");

  if (burger && mobileMenu) {
    burger.addEventListener("click", () => {
      mobileMenu.classList.toggle("show-menu");
    });
  }

  /* Close menu when link clicked */
  mobileLinks.forEach(link => {
    link.addEventListener("click", () => {
      mobileMenu.classList.remove("show-menu");
    });
  });


  /* ================= SCROLL REVEAL ================= */
  const revealElements = document.querySelectorAll(".reveal");

  function revealOnScroll() {
    const windowHeight = window.innerHeight;

    revealElements.forEach(el => {
      const top = el.getBoundingClientRect().top;

      if (top < windowHeight - 80) {
        el.classList.add("active");
      }
    });
  }

  window.addEventListener("scroll", revealOnScroll);
  revealOnScroll();


  /* ================= ACTIVE NAV LINK ================= */
  const sections = document.querySelectorAll("section");
  const navLinks = document.querySelectorAll(".nav-links a");

  function highlightNav() {
    let current = "";

    sections.forEach(section => {
      const sectionTop = section.offsetTop - 140;
      const sectionHeight = section.clientHeight;

      if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
        current = section.getAttribute("id");
      }
    });

    navLinks.forEach(link => {
      link.classList.remove("active-link");
      if (link.getAttribute("href") === `#${current}`) {
        link.classList.add("active-link");
      }
    });
  }

  window.addEventListener("scroll", highlightNav);


  /* ================= CONTACT EMAILJS ================= */
  const contactForm = document.getElementById("contact-form");
  const statusText = document.getElementById("form-status");

  if (contactForm) {
    contactForm.addEventListener("submit", function (e) {
      e.preventDefault();

      statusText.textContent = "Sending message...";

      emailjs.sendForm(
        "service_pgkitci",
        "template_srzdm8f",
        this
      )
      .then(() => {
        statusText.textContent = "Message sent successfully to Greg’s Gmail.";
        contactForm.reset();
      })
      .catch(() => {
        statusText.textContent = "Failed to send message. Please try again.";
      });
    });
  }

});
