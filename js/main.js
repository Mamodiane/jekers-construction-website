
/* =========================================
   JEKERS CONSTRUCTION
   Main JavaScript
========================================= */

document.addEventListener("DOMContentLoaded", async () => {

    // Load shared website components
    async function loadComponent(selector, file) {

        const container = document.querySelector(selector);

        if (!container) {
            console.warn(`Component container not found: ${selector}`);
            return;
        }

        try {

            const response = await fetch(file);

            if (!response.ok) {
                throw new Error(`Failed to load ${file}`);
            }

            container.innerHTML = await response.text();

        } catch (error) {

            console.error("Component loading error:", error);

        }
    }

    // Load navbar and footer
    await Promise.all([
        loadComponent("#navbar-container", "components/navbar.html"),
        loadComponent("#footer-container", "components/footer.html")
    ]);

    // Set active navigation link
    const currentPage =
        window.location.pathname.split("/").pop() || "index.html";

    document.querySelectorAll(".nav-links a").forEach(link => {

        const linkPage = link.getAttribute("href");

        if (linkPage === currentPage) {

            link.classList.add("active");

            link.setAttribute("aria-current", "page");

        }

    });

    // Mobile navigation
    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");

    if (menuToggle && navLinks) {

        menuToggle.addEventListener("click", () => {

            const isOpen = navLinks.classList.toggle("active");

            menuToggle.setAttribute("aria-expanded", isOpen);

            menuToggle.setAttribute(
                "aria-label",
                isOpen ? "Close navigation menu" : "Open navigation menu"
            );

        });

        // Close menu when a navigation link is clicked
        navLinks.querySelectorAll("a").forEach(link => {

            link.addEventListener("click", () => {

                navLinks.classList.remove("active");

                menuToggle.setAttribute("aria-expanded", "false");

                menuToggle.setAttribute(
                    "aria-label",
                    "Open navigation menu"
                );

            });

        });

        // Close menu when Escape is pressed
        document.addEventListener("keydown", event => {

            if (event.key === "Escape") {

                navLinks.classList.remove("active");

                menuToggle.setAttribute("aria-expanded", "false");

                menuToggle.setAttribute(
                    "aria-label",
                    "Open navigation menu"
                );

            }

        });

    }

    // Dynamic copyright year
    const currentYear = document.getElementById("currentYear");

    if (currentYear) {

        currentYear.textContent = new Date().getFullYear();

    }



// Contact form WhatsApp submission

const contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const fullName = document.getElementById("fullName").value.trim();
        const email = document.getElementById("email").value.trim();
        const phone = document.getElementById("phone").value.trim();
        const service = document.getElementById("service").value;
        const message = document.getElementById("message").value.trim();

        // Replace with Jekers' verified WhatsApp number.
        const businessWhatsAppNumber = "27XXXXXXXXX";

        const whatsappMessage = `
New Website Enquiry

Name: ${fullName}
Email: ${email}
Phone: ${phone}
Service: ${service}

Project Details:
${message}
        `;

        const whatsappUrl =
            `https://wa.me/${businessWhatsAppNumber}?text=${encodeURIComponent(whatsappMessage)}`;

        window.open(whatsappUrl, "_blank");

    });

}


});
