const swiper = new Swiper(".restaurantSwiper", {
    loop: true,
    speed: 5000,
    autoplay: {
        delay: 0,
        disableOnInteraction: false,
        pauseOnMouseEnter: true,
    },

    freeMode: true,

    grabCursor: true,

    slidesPerView: 1.2,

    spaceBetween: 30,

    breakpoints: {
        640: {
            slidesPerView: 1.5,
        },
        768: {
            slidesPerView: 2.2,
        },
        1024: {
            slidesPerView: 3,
        },
        1400: {
            slidesPerView: 3.6,
        },
    },
});
document.addEventListener("DOMContentLoaded", () => {

    const counters = document.querySelectorAll(".counter");

    const observer = new IntersectionObserver((entries, observer) => {

        entries.forEach(entry => {

            if (!entry.isIntersecting) return;

            const counter = entry.target;
            const target = Number(counter.dataset.target);
            const suffix = counter.dataset.suffix || "";

            let current = 0;
            const duration = 1800;
            const start = performance.now();

            function update(time) {

                const progress = Math.min(
                    (time - start) / duration,
                    1
                );

                const eased = 1 - Math.pow(1 - progress, 3);

                current = Math.floor(target * eased);

                counter.textContent = current + suffix;

                if (progress < 1) {
                    requestAnimationFrame(update);
                } else {
                    counter.textContent = target + suffix;
                }
            }

            requestAnimationFrame(update);

            observer.unobserve(counter);
        });

    }, {
        threshold: 0.5
    });

    counters.forEach(counter => observer.observe(counter));

});
// =====================================
// LUXURY FAQ — USER CONTROLLED
// =====================================

document.addEventListener("DOMContentLoaded", () => {

    const faqItems = document.querySelectorAll(".faq-item");

    if (!faqItems.length) return;


    // ===============================
    // FAQ INTERACTION
    // ===============================

    faqItems.forEach((item) => {

        item.addEventListener("toggle", () => {

            const icon = item.querySelector(".faq-icon");

            if (!icon) return;

            if (item.open) {

                // + → ×
                icon.classList.add("bg-amber-500");
                icon.classList.add("text-black");
                icon.classList.add("rotate-45");

            } else {

                // × → +
                icon.classList.remove("bg-amber-500");
                icon.classList.remove("text-black");
                icon.classList.remove("rotate-45");

            }

        });

    });

});
/* =========================================================
   M.SIMPLE — À PROPOS ANIMATIONS
========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    const revealElements =
        document.querySelectorAll("[data-reveal]");

    if (!revealElements.length) return;


    /* =====================================================
       SCROLL REVEAL
    ====================================================== */

    const revealObserver =
        new IntersectionObserver(
            (entries, observer) => {

                entries.forEach((entry) => {

                    if (!entry.isIntersecting) return;

                    entry.target.classList.add("is-visible");

                    observer.unobserve(entry.target);

                });

            },
            {
                threshold: 0.12,
                rootMargin: "0px 0px -60px 0px"
            }
        );


    revealElements.forEach((element) => {

        revealObserver.observe(element);

    });


    /* =====================================================
       FIRE VIDEO — SUBTLE PARALLAX
    ====================================================== */

    const fireVideo =
        document.getElementById("apropos-fire-video");

    const apropos =
        document.getElementById("apropos");


    if (!fireVideo || !apropos) return;


    let ticking = false;


    function updateFireParallax() {

        const rect =
            apropos.getBoundingClientRect();

        const viewport =
            window.innerHeight;


        const progress =
            (viewport - rect.top) /
            (viewport + rect.height);


        const clamped =
            Math.max(
                0,
                Math.min(1, progress)
            );


        const movement =
            (clamped - 0.5) * 16;


        fireVideo.style.transform =
    `translate3d(0, ${movement}px, 0) scale(1.04)`;


        ticking = false;

    }


    function requestFireParallax() {

        if (ticking) return;

        window.requestAnimationFrame(
            updateFireParallax
        );

        ticking = true;

    }


    window.addEventListener(
        "scroll",
        requestFireParallax,
        {
            passive: true
        }
    );


    updateFireParallax();

});
/* =========================================================
   M.SIMPLE — RESERVATION → WHATSAPP (Secured & Optimized)
========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    const reservationForm = document.getElementById("reservation-form");
    
    if (!reservationForm) return;

    reservationForm.addEventListener("submit", (event) => {
        event.preventDefault();

        /* ===============================
           GET & SANITIZE FORM DATA
        =============================== */
        const sanitizeInput = (value) => {
            return value ? value.trim().replace(/[<>]/g, "") : "";
        };

        const nom = sanitizeInput(document.getElementById("nom").value);
        const telephone = sanitizeInput(document.getElementById("telephone").value);
        
        const restaurant = document.getElementById("restaurant");
        const restaurantName = restaurant && restaurant.selectedIndex >= 0 
            ? restaurant.options[restaurant.selectedIndex].text 
            : "Non spécifié";

        const personnes = sanitizeInput(document.getElementById("personnes").value);
        const date = sanitizeInput(document.getElementById("date").value);
        const heure = sanitizeInput(document.getElementById("heure").value);
        const message = sanitizeInput(document.getElementById("message").value);

        /* ===============================
           WHATSAPP MESSAGE
        =============================== */
        const whatsappMessage = 
`Bonjour M.Simple 👋

Je souhaite faire une demande de réservation.

👤 Nom : ${nom}
📞 Téléphone : ${telephone}
🍽️ Restaurant : ${restaurantName}
👥 Nombre de personnes : ${personnes}
📅 Date : ${date}
🕐 Heure : ${heure}
💬 Message : ${message || "Aucune demande particulière."}

Merci de confirmer ma réservation.`;

        /* ===============================
           WHATSAPP NUMBER
        =============================== */
        const whatsappNumber = "212650753920";

        /* ===============================
           SECURE OPEN WHATSAPP
        =============================== */
        const whatsappURL = `https://api.whatsapp.com/send?phone=${whatsappNumber}&text=${encodeURIComponent(whatsappMessage)}`;

        // فتح الرابط بطريقة آمنة في تبويب جديد مع حماية التوجيه
        const newWindow = window.open(whatsappURL, '_blank');
        if (newWindow) {
            newWindow.opener = null; // حماية إضافية ضد ثغرات Tabnabbing
        } else {
            // كحل بديل في حال المتصفح حظر النافذة المنبثقة
            window.location.assign(whatsappURL);
        }
    });

});
/* =========================================
   M.SIMPLE — IMAGE ERROR HANDLING
========================================= */

document.addEventListener("error", (event) => {

    const img = event.target;

    if (!(img instanceof HTMLImageElement)) return;

    // Contact map image
    if (img.matches(".map-preview-image")) {
        img.style.display = "none";
        return;
    }

    // Favorite images
    if (img.matches(".food-image")) {
        img.style.display = "none";

        const placeholder = img.nextElementSibling;

        if (placeholder?.classList.contains("image-placeholder")) {
            placeholder.style.display = "flex";
        }

        return;
    }

    // Other favorite images
    if (img.matches(".fav-image-element")) {
        img.style.display = "none";
        return;
    }

    // Category card images
    if (img.matches(".category-card-image")) {
        img.style.display = "none";
        return;
    }

    // Category images with fallback
    if (img.matches(".category-visual-image")) {

        if (img.dataset.fallback !== "1") {
            img.dataset.fallback = "1";
            img.src = "../images/catégories/hero.webp";
        } else {
            img.style.visibility = "hidden";
        }

        return;
    }

    // Simple category images
    if (img.matches(".cat-image-element")) {
        if (img.parentElement) {
            img.parentElement.style.display = "none";
        }
    }

}, true);