
// ============================================
// THOMAS DE VISSER - PERSONAL PORTFOLIO
// JavaScript
// ============================================

document.addEventListener("DOMContentLoaded", function () {

    // 1. AUTOMATIC NAVIGATION
    // Highlights the current page in the navbar

    const currentPage = window.location.pathname
        .split("/")
        .pop() || "index.html";

    const navLinks = document.querySelectorAll(
        "header nav a:not(.logo)"
    );

    navLinks.forEach(link => {
        const linkPage = link.getAttribute("href");

        if (linkPage === currentPage) {
            link.classList.add("actief");
        } else {
            link.classList.remove("actief");
        }
    });


    // 2. SMOOTH SCROLLING
    // Smooth movement when clicking internal links

    document.querySelectorAll('a[href^="#"]').forEach(link => {

        link.addEventListener("click", function (event) {

            const target = document.querySelector(
                this.getAttribute("href")
            );

            if (target) {
                event.preventDefault();

                target.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });
            }

        });

    });


    // 3. SCROLL ANIMATIONS
    // Makes content appear smoothly when scrolling

    const animatedElements = document.querySelectorAll(
        ".intro, .kaarten article, main h1, main h2, main table, main form"
    );

    if ("IntersectionObserver" in window) {

        const observer = new IntersectionObserver(
            function (entries) {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        entry.target.style.opacity = "1";
                        entry.target.style.transform = "translateY(0)";

                        observer.unobserve(entry.target);

                    }

                });

            },
            {
                threshold: 0.1
            }
        );

        animatedElements.forEach(element => {

            element.style.opacity = "0";
            element.style.transform = "translateY(20px)";
            element.style.transition =
                "opacity 0.6s ease, transform 0.6s ease";

            observer.observe(element);

        });

    }


    // 4. CONTACT FORM
    // Opens the user's email application with the message

    const contactForm = document.querySelector("form");

    if (contactForm) {

        contactForm.addEventListener("submit", function (event) {

            event.preventDefault();

            const naam = document.getElementById("naam").value.trim();
            const email = document.getElementById("email").value.trim();
            const onderwerp = document.getElementById("onderwerp").value;
            const bericht = document.getElementById("bericht").value.trim();

            if (!naam || !email || !bericht) {
                alert("Vul alle verplichte velden in.");
                return;
            }

            const emailOnderwerp = encodeURIComponent(onderwerp);

            const emailBericht = encodeURIComponent(
                "Naam: " + naam +
                "\nE-mailadres: " + email +
                "\n\nBericht:\n" + bericht
            );

            const mailLink =
                "mailto:9032079@student.zadkine.nl" +
                "?subject=" + emailOnderwerp +
                "&body=" + emailBericht;

            window.location.href = mailLink;

        });

    }


    // 5. AUTOMATIC COPYRIGHT YEAR
    // Updates the year automatically

    const copyrightElements = document.querySelectorAll(
        "footer p"
    );

    copyrightElements.forEach(element => {

        if (element.textContent.includes("Copyright")) {

            element.innerHTML =
                "Copyright &copy; " +
                new Date().getFullYear() +
                " Thomas de Visser";

        }

    });


    // 6. BACK TO TOP
    // Creates a button to return to the top

    const backToTop = document.createElement("button");

    backToTop.textContent = "↑";
    backToTop.id = "back-to-top";
    backToTop.setAttribute("aria-label", "Terug naar boven");

    backToTop.style.cssText = `
        position: fixed;
        bottom: 25px;
        right: 25px;
        width: 45px;
        height: 45px;
        border: none;
        border-radius: 50%;
        background: #1f4e79;
        color: white;
        font-size: 24px;
        cursor: pointer;
        display: none;
        z-index: 100;
    `;

    document.body.appendChild(backToTop);

    window.addEventListener("scroll", function () {

        backToTop.style.display =
            window.scrollY > 300 ? "block" : "none";

    });

    backToTop.addEventListener("click", function () {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });


    // 7. CONSOLE MESSAGE

    console.log("Thomas de Visser - Portfolio loaded!");
    console.log("JavaScript is working correctly.");

});
