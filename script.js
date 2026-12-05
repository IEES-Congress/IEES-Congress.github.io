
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

            if (window.innerWidth <= 768) {

                const isAlreadyOpen = dropdown.classList.contains("open");

                // First tap: open the dropdown.
                if (!isAlreadyOpen) {

                    event.preventDefault();

                    dropdowns.forEach(function (item) {
                        item.classList.remove("open");
                    });

                    dropdown.classList.add("open");

                }

                // Second tap: follow the main page link.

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
       4. CLOSE DROPDOWNS WHEN SELECTING A LINK
    ========================================== */

    navLinks.forEach(function (link) {

        link.addEventListener("click", function () {

            const isDropdownParent =
                this.parentElement.classList.contains("dropdown");

            if (
                isDropdownParent &&
                window.innerWidth <= 768 &&
                !this.parentElement.classList.contains("open")
            ) {
                return;
            }

            // Close dropdowns when a submenu or direct link is selected.
            if (
                !isDropdownParent ||
                window.innerWidth > 768
            ) {

                dropdowns.forEach(function (dropdown) {
                    dropdown.classList.remove("open");
                });

            }

        });

    });

    /* ==========================================
       5. SMOOTH SCROLLING FOR PAGE ANCHORS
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

            }

        });

    });

    /* ==========================================
       6. FOOTER YEAR
    ========================================== */

    const footer = document.querySelector("footer p");

    if (footer) {

        footer.innerHTML = footer.innerHTML.replace(
            /©\s*\d{4}/,
            "© 2027"
        );

    }

    /* ==========================================
       7. RESET DROPDOWNS WHEN RESIZING
    ========================================== */

    window.addEventListener("resize", function () {

        dropdowns.forEach(function (dropdown) {
            dropdown.classList.remove("open");
        });

    });

});
