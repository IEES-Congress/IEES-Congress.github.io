
/* ==========================================
   1. SMOOTH SCROLLING
========================================== */

document.addEventListener("DOMContentLoaded", function () {

    const navLinks = document.querySelectorAll(".nav-links a");

    navLinks.forEach(function (link) {

        link.addEventListener("click", function (event) {

            const targetId = this.getAttribute("href");

            if (targetId && targetId.startsWith("#")) {

                const targetSection = document.querySelector(targetId);

                if (targetSection) {
                    event.preventDefault();

                    targetSection.scrollIntoView({
                        behavior: "smooth",
                        block: "start"
                    });
                }
            }

        });

    });


    /* ==========================================
       2. ACTIVE NAVIGATION MENU
    ========================================== */

    const sections = document.querySelectorAll("section[id]");

    function updateActiveLink() {

        let currentSection = "";

        sections.forEach(function (section) {

            const sectionTop = section.offsetTop - 150;
            const sectionBottom = sectionTop + section.offsetHeight;

            if (
                window.scrollY >= sectionTop &&
                window.scrollY < sectionBottom
            ) {
                currentSection = section.getAttribute("id");
            }

        });

        navLinks.forEach(function (link) {

            link.classList.remove("active");

            if (link.getAttribute("href") === "#" + currentSection) {
                link.classList.add("active");
            }

        });

    }

    window.addEventListener("scroll", updateActiveLink);

    updateActiveLink();


    /* ==========================================
       3. HERO BUTTONS SMOOTH SCROLLING
    ========================================== */

    const heroButtons = document.querySelectorAll(".hero-buttons a");

    heroButtons.forEach(function (button) {

        button.addEventListener("click", function (event) {

            const targetId = this.getAttribute("href");

            if (targetId && targetId.startsWith("#")) {

                const targetSection = document.querySelector(targetId);

                if (targetSection) {
                    event.preventDefault();

                    targetSection.scrollIntoView({
                        behavior: "smooth"
                    });
                }
            }

        });

    });


    /* ==========================================
       4. CURRENT YEAR IN FOOTER
    ========================================== */

    const footer = document.querySelector("footer p");

    if (footer) {
        footer.innerHTML = footer.innerHTML.replace(
            /©\s*\d{4}/,
            "© 2027"
        );
    }

});
