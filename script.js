
// ==========================================
// IEES 2027
// WEBSITE JAVASCRIPT
// ==========================================

document.addEventListener("DOMContentLoaded", function () {

    // MOBILE NAVIGATION

    const menuToggle = document.querySelector(".menu-toggle");
    const navLinks = document.querySelector(".nav-links");

    if (menuToggle && navLinks) {

        menuToggle.addEventListener("click", function () {

            navLinks.classList.toggle("active");

            const menuIsOpen = navLinks.classList.contains("active");

            menuToggle.setAttribute("aria-expanded", menuIsOpen);

            menuToggle.innerHTML = menuIsOpen ? "&times;" : "&#9776;";

        });

        // CLOSE MENU AFTER CLICKING A LINK

        const navigationLinks = navLinks.querySelectorAll("a");

        navigationLinks.forEach(function (link) {

            link.addEventListener("click", function () {

                navLinks.classList.remove("active");

                menuToggle.setAttribute("aria-expanded", "false");

                menuToggle.innerHTML = "&#9776;";

            });

        });

        // CLOSE MENU WHEN CLICKING OUTSIDE

        document.addEventListener("click", function (event) {

            if (
                !menuToggle.contains(event.target) &&
                !navLinks.contains(event.target)
            ) {

                navLinks.classList.remove("active");

                menuToggle.setAttribute("aria-expanded", "false");

                menuToggle.innerHTML = "&#9776;";

            }

        });

        // CLOSE MENU WHEN WINDOW IS RESIZED

        window.addEventListener("resize", function () {

            if (window.innerWidth > 768) {

                navLinks.classList.remove("active");

                menuToggle.setAttribute("aria-expanded", "false");

                menuToggle.innerHTML = "&#9776;";

            }

        });

    }


    // AUTOMATICALLY HIGHLIGHT CURRENT PAGE

    const currentPage = window.location.pathname.split("/").pop() || "index.html";

    const allNavigationLinks = document.querySelectorAll(".nav-links a");

    allNavigationLinks.forEach(function (link) {

        const linkPage = link.getAttribute("href");

        if (linkPage === currentPage) {

            link.classList.add("active");

        } else {

            link.classList.remove("active");

        }

    });

});
