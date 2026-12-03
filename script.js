// ----- Mobile menu -----
const menuBtn = document.getElementById("menuBtn");
const navMenu = document.getElementById("navMenu");

menuBtn.addEventListener("click", function () {
    const isOpen = navMenu.classList.toggle("active");
    menuBtn.setAttribute("aria-expanded", isOpen);
});

// Close the menu after clicking a link
document.querySelectorAll("#navMenu a").forEach(function (link) {
    link.addEventListener("click", function () {
        navMenu.classList.remove("active");
        menuBtn.setAttribute("aria-expanded", "false");
    });
});


// ----- Contact form -----
const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

function showStatus(text, type) {
    formStatus.textContent = text;
    formStatus.className = type;
}

contactForm.addEventListener("submit", async function (event) {
    event.preventDefault(); // stop page reload

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    if (name === "" || email === "" || message === "") {
        showStatus("Please fill in all fields.", "error");
        return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
        showStatus("Please enter a valid email address.", "error");
        return;
    }

    showStatus("Sending...", "");

    try {
        // Sends the form to Formspree (set the action URL in index.html)
        const response = await fetch(contactForm.action, {
            method: "POST",
            body: new FormData(contactForm),
            headers: { Accept: "application/json" }
        });

        if (response.ok) {
            showStatus("Thank you, " + name + "! Your message was sent.", "success");
            contactForm.reset();
        } else {
            showStatus("Something went wrong. Please email me directly.", "error");
        }
    } catch (error) {
        showStatus("Network error. Please try again later.", "error");
    }
});


// ----- Footer year -----
document.getElementById("year").textContent = new Date().getFullYear();