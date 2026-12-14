/* =========================
   1. MOBILE NAVIGATION
========================= */

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", function () {
    navLinks.classList.toggle("active");

    const isOpen = navLinks.classList.contains("active");

    menuToggle.setAttribute("aria-expanded", isOpen);
    menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close navigation" : "Open navigation"
    );
});


/* =========================
   2. CLOSE NAVIGATION ON LINK CLICK
========================= */

const navItems = document.querySelectorAll(".nav-links a");

navItems.forEach(function (item) {
    item.addEventListener("click", function () {
        navLinks.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation");
    });
});


/* =========================
   3. AUTOMATIC COPYRIGHT YEAR
========================= */

const year = document.getElementById("year");
year.textContent = new Date().getFullYear();


/* =========================
   4. BOOKING FORM (WHATSAPP)
========================= */

const bookingForm = document.getElementById("bookingForm");

bookingForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.getElementById("customerName").value.trim();
    const phone = document.getElementById("customerPhone").value.trim();
    const packageName = document.getElementById("packageChoice").value;
    const details = document.getElementById("eventDetails").value.trim();

    const message =
`Hello Bonbon's!

I would like to inquire about an event.

Name: ${name}
Contact: ${phone}
Package: ${packageName}
Details: ${details}`;

    // Replace with the actual business WhatsApp number (country code, no + or spaces)
    const businessNumber = "639XXXXXXXXX";

    const whatsappURL =
        "https://wa.me/" + businessNumber +
        "?text=" + encodeURIComponent(message);

    window.open(whatsappURL, "_blank");
});

/* =========================
   5. MENU POPUPS
========================= */

const menuCards = document.querySelectorAll(".menu-card");

menuCards.forEach(function (card) {
    card.addEventListener("click", function () {
        const modal = document.getElementById(card.dataset.modal);
        if (modal) {
            modal.showModal();
        }
    });
});

const menuModals = document.querySelectorAll(".menu-modal");

menuModals.forEach(function (modal) {

    // Close button
    modal.querySelector(".modal-close").addEventListener("click", function () {
        modal.close();
    });

    // Click outside the box to close
    modal.addEventListener("click", function (event) {
        if (event.target === modal) {
            modal.close();
        }
    });

});