document.addEventListener("DOMContentLoaded", () => {

    /* ===============================
       MOBILE NAVBAR TOGGLE
    =============================== */
    const navLinks = document.getElementById("navLinks");

    window.toggleMenu = function () {
        navLinks.classList.toggle("active");
    };

    /* ===============================
       ACTIVE NAV LINK ON SCROLL
    =============================== */
    const sections = document.querySelectorAll("section");
    const navItems = document.querySelectorAll(".nav-links li a");

    window.addEventListener("scroll", () => {
        let current = "";

        sections.forEach(section => {
            const sectionTop = section.offsetTop - 120;
            const sectionHeight = section.clientHeight;

            if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
                current = section.getAttribute("id");
            }
        });

        navItems.forEach(link => {
            link.classList.remove("active-link");
            if (link.getAttribute("href") === "#" + current) {
                link.classList.add("active-link");
            }
        });
    });

    /* ===============================
       SMOOTH SCROLL FOR NAV LINKS
    =============================== */
    navItems.forEach(link => {
        link.addEventListener("click", (e) => {
            e.preventDefault();

            const targetId = link.getAttribute("href").substring(1);
            const targetSection = document.getElementById(targetId);

            window.scrollTo({
                top: targetSection.offsetTop - 80,
                behavior: "smooth"
            });

            // close mobile menu after click
            navLinks.classList.remove("active");
        });
    });

    /* ===============================
       FORM SUBMIT (NO REFRESH)
    =============================== */
    const form = document.querySelector("form");

    if (form) {
        form.addEventListener("submit", (e) => {
            e.preventDefault();

            const name = form.querySelector("input[type='text']").value;

            alert(`Thanks ${name}! Your message has been sent 🚀`);

            form.reset();
        });
    }

    /* ===============================
       SCROLL REVEAL ANIMATION
    =============================== */
    const revealElements = document.querySelectorAll(".section, .glass-card, .card");

    const revealOnScroll = () => {
        const windowHeight = window.innerHeight;

        revealElements.forEach(el => {
            const elementTop = el.getBoundingClientRect().top;

            if (elementTop < windowHeight - 100) {
                el.style.opacity = "1";
                el.style.transform = "translateY(0)";
                el.style.transition = "0.8s ease";
            }
        });
    };

    // initial hidden state
    revealElements.forEach(el => {
        el.style.opacity = "0";
        el.style.transform = "translateY(30px)";
    });

    window.addEventListener("scroll", revealOnScroll);
    revealOnScroll();

});document.addEventListener("DOMContentLoaded", () => {

    const form = document.querySelector("form");

    if (!form) return;

    form.addEventListener("submit", (e) => {
        e.preventDefault();

        const name = form.querySelector("input[type='text']");
        const email = form.querySelector("input[type='email']");
        const message = form.querySelector("textarea");

        // =========================
        // BASIC VALIDATION
        // =========================
        if (!name.value || !email.value || !message.value) {
            showMessage("❗ Please fill in all fields", "error");
            return;
        }

        if (!validateEmail(email.value)) {
            showMessage("❗ Please enter a valid email", "error");
            return;
        }

        // =========================
        // SUCCESS ACTION
        // =========================
        showMessage(`🚀 Thanks ${name.value}, message sent!`, "success");

        form.reset();
    });

    // =========================
    // EMAIL VALIDATION FUNCTION
    // =========================
    function validateEmail(email) {
        const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return pattern.test(email);
    }

    // =========================
    // POPUP MESSAGE FUNCTION
    // =========================
    function showMessage(text, type) {

        let msg = document.createElement("div");
        msg.className = `form-msg ${type}`;
        msg.innerText = text;

        document.body.appendChild(msg);

        // animation in
        setTimeout(() => {
            msg.classList.add("show");
        }, 100);

        // remove after 3 seconds
        setTimeout(() => {
            msg.classList.remove("show");
            setTimeout(() => msg.remove(), 300);
        }, 3000);
    }

});