// ========== MOBILE MENU TOGGLE ==========
const mobileMenuBtn = document.getElementById("mobileMenuBtn");
const mainNav = document.getElementById("mainNav");

if (mobileMenuBtn && mainNav) {
    mobileMenuBtn.addEventListener("click", function () {
        mainNav.classList.toggle("show");
    });
}

// ========== CLOSE MOBILE MENU WHEN CLICKING A LINK ==========
const navLinks = document.querySelectorAll("nav ul li a");
navLinks.forEach((link) => {
    link.addEventListener("click", () => {
        if (mainNav.classList.contains("show")) {
            mainNav.classList.remove("show");
        }
    });
});

// ========== CONTACT FORM VALIDATION (only on contact page) ==========
const contactForm = document.getElementById("contactForm");
if (contactForm) {
    contactForm.addEventListener("submit", function (e) {
        e.preventDefault();

        let isValid = true;
        const name = document.getElementById("name");
        const email = document.getElementById("email");
        const message = document.getElementById("message");

        // Simple validation
        if (!name.value.trim()) {
            alert("Please enter your name");
            isValid = false;
            name.focus();
        } else if (!email.value.trim() || !email.value.includes("@")) {
            alert("Please enter a valid email address");
            isValid = false;
            email.focus();
        } else if (!message.value.trim()) {
            alert("Please enter your message");
            isValid = false;
            message.focus();
        }

        if (isValid) {
            alert("Thank you for your message. We will contact you soon.");
            contactForm.reset();
        }
    });
}

// ========== SET ACTIVE NAVIGATION BASED ON CURRENT PAGE ==========
const currentPage = window.location.pathname.split("/").pop() || "index.html";
const activeLink = document.querySelector(`nav ul li a[href="${currentPage}"]`);
if (activeLink) {
    activeLink.classList.add("active");
}

// ========== PROJECT FILTER FUNCTIONALITY ==========
const filterButtons = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");

if (filterButtons.length > 0 && projectCards.length > 0) {
    filterButtons.forEach((button) => {
        button.addEventListener("click", () => {
            // Remove active class from all buttons
            filterButtons.forEach((btn) => btn.classList.remove("active"));
            // Add active class to clicked button
            button.classList.add("active");

            const filterValue = button.getAttribute("data-filter");

            projectCards.forEach((card) => {
                if (
                    filterValue === "all" ||
                    card.getAttribute("data-category") === filterValue
                ) {
                    card.style.display = "block";
                    card.style.animation = "fadeIn 0.3s ease";
                } else {
                    card.style.display = "none";
                }
            });
        });
    });
}
