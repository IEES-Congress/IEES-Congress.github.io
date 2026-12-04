
document.addEventListener("DOMContentLoaded", function () {

    /* ==========================================
       1. NAVIGATION ELEMENTS
    ========================================== */

    const navLinks = document.querySelectorAll(".nav-links a");
    const dropdowns = document.querySelectorAll(".nav-links .dropdown");


    /* ==========================================
       2. DROPDOWN MENU INTERACTIONS
    ========================================== */

    dropdowns.forEach(function (dropdown) {

        const dropdownLink = dropdown.querySelector(":scope > a");

        if (!dropdownLink) return;

        dropdownLink.addEventListener("click", function (event) {

            // Desktop: allow hover to control dropdowns.
            if (window.innerWidth > 768) {
                return;
            }

            event.preventDefault();

            const isAlreadyOpen = dropdown.classList.contains("open");

            // Close all other dropdowns.
            dropdowns.forEach(function (item) {
                item.classList.remove("open");
            });

            // Toggle the selected dropdown.
            if (!isAlreadyOpen) {
                dropdown.classList.add("open");
            }

        });

    });


    /* ==========================================
       3. CLOSE DROPDOWNS WHEN CLICKING OUTSIDE
    ========================================== */

    document.addEventListener("click", function (event) {

        if (!event.target.closest(".dropdown")) {

            dropdowns.forEach(function (dropdown) {
                dropdown.classList.remove("open");
            });

        }

    });


    /* ==========================================
       4. CLOSE DROPDOWNS WHEN CLICKING A LINK
    ========================================== */

    navLinks.forEach(function (link) {

        link.addEventListener("click", function () {

            const isDropdownParent =
                this.parentElement.classList.contains("dropdown");

            // Keep the parent dropdown open when opening it on mobile.
            if (
                isDropdownParent &&
                window.innerWidth <= 768
            ) {
                return;
            }

            dropdowns.forEach(function (dropdown) {
                dropdown.classList.remove("open");
            });

        });

    });


    /* ==========================================
       5. SMOOTH SCROLLING
    ========================================== */

    const allInternalLinks = document.querySelectorAll('a[href^="#"]');

    allInternalLinks.forEach(function (link) {

        link.addEventListener("click", function (event) {

            const targetId = this.getAttribute("href");

            if (!targetId || targetId === "#") return;

            const targetSection = document.querySelector(targetId);

            if (targetSection) {

                event.preventDefault();

                targetSection.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });

                // Close dropdowns after navigation.
                dropdowns.forEach(function (dropdown) {
                    dropdown.classList.remove("open");
                });

            }

        });

    });


    /* ==========================================
       6. ACTIVE NAVIGATION MENU
    ========================================== */

    const sections = document.querySelectorAll("section[id]");

    function updateActiveLink() {

        let currentSection = "";

        sections.forEach(function (section) {

            const sectionTop =
                section.getBoundingClientRect().top + window.scrollY - 150;

            const sectionBottom =
                sectionTop + section.offsetHeight;

            if (
                window.scrollY >= sectionTop &&
                window.scrollY < sectionBottom
            ) {
                currentSection = section.getAttribute("id");
            }

        });

        navLinks.forEach(function (link) {

            link.classList.remove("active");

            if (
                link.getAttribute("href") === "#" + currentSection
            ) {
                link.classList.add("active");
            }

        });

    }

    window.addEventListener("scroll", updateActiveLink);

    updateActiveLink();


    /* ==========================================
       7. HERO BUTTONS SMOOTH SCROLLING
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
                        behavior: "smooth",
                        block: "start"
                    });

                }

            }

        });

    });


    /* ==========================================
       8. CURRENT YEAR IN FOOTER
    ========================================== */

    const footer = document.querySelector("footer p");

    if (footer) {

        footer.innerHTML = footer.innerHTML.replace(
            /©\s*\d{4}/,
            "© 2027"
        );

    }


    /* ==========================================
       9. RESET DROPDOWNS WHEN RESIZING
    ========================================== */

    window.addEventListener("resize", function () {

        if (window.innerWidth > 768) {

            dropdowns.forEach(function (dropdown) {
                dropdown.classList.remove("open");
            });

        }

    });

});
