// Wait until the page is ready
document.addEventListener("DOMContentLoaded", function () {
    // Mobile navigation toggle
    const menuToggle = document.getElementById("menu-toggle");
    const navLinks = document.getElementById("nav-links");

    if (menuToggle && navLinks) {
        menuToggle.addEventListener("click", function () {
            navLinks.classList.toggle("open");
            menuToggle.classList.toggle("open");

            if (navLinks.classList.contains("open")) {
                menuToggle.setAttribute("aria-expanded", "true");
            } else {
                menuToggle.setAttribute("aria-expanded", "false");
            }
        });
    }

    // Reservation form: quick guest buttons and WhatsApp message builder
    const bookingForm = document.getElementById("booking-form");
    const nameInput = document.getElementById("booking-name");
    const guestsInput = document.getElementById("booking-guests");
    const dateInput = document.getElementById("booking-date");
    const timeInput = document.getElementById("booking-time");
    const waMessage = document.getElementById("wa-message");
    const guestButtons = document.querySelectorAll(".guest-btn");

    function updateGuestButtons(selectedValue) {
        for (const btn of guestButtons) {
            if (btn.getAttribute("data-guests") === selectedValue) {
                btn.classList.add("active");
            } else {
                btn.classList.remove("active");
            }
        }
    }

    function updateWhatsAppMessage() {
        if (!waMessage) {
            return;
        }
        const guestName = nameInput.value.trim();
        const guests = guestsInput.value.trim();
        const date = dateInput.value.trim();
        const time = timeInput.value.trim();

        waMessage.value = `Hello Amore, I would like to reserve a table. Name: ${guestName}, Guests: ${guests}, Date: ${date}, Time: ${time}`;
    }

    for (const btn of guestButtons) {
        btn.addEventListener("click", function () {
            const count = btn.getAttribute("data-guests");
            guestsInput.value = count;
            updateGuestButtons(count);
            updateWhatsAppMessage();
        });
    }

    if (guestsInput) {
        guestsInput.addEventListener("input", function () {
            updateGuestButtons(guestsInput.value.trim());
            updateWhatsAppMessage();
        });
    }

    if (bookingForm) {
        updateWhatsAppMessage();
        bookingForm.addEventListener("input", updateWhatsAppMessage);
        bookingForm.addEventListener("submit", updateWhatsAppMessage);
    }
});
