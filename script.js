/* =====================================================
   THE MUSCLE CULTURE
   JAVASCRIPT
===================================================== */


/* =====================================================
   PRELOADER
===================================================== */

window.addEventListener("load", () => {

    const preloader = document.querySelector(".preloader");

    setTimeout(() => {
        preloader.classList.add("hide");
    }, 1700);

});


/* =====================================================
   NAVBAR SCROLL
===================================================== */

const navbar = document.getElementById("navbar");

window.addEventListener("scroll", () => {

    if (window.scrollY > 60) {
        navbar.classList.add("scrolled");
    } else {
        navbar.classList.remove("scrolled");
    }

});


/* =====================================================
   MOBILE MENU
===================================================== */

const menuToggle = document.getElementById("menuToggle");
const mobileMenu = document.getElementById("mobileMenu");

menuToggle.addEventListener("click", () => {

    mobileMenu.classList.toggle("active");

    document.body.classList.toggle("menu-open");

});


const mobileLinks = mobileMenu.querySelectorAll("a");

mobileLinks.forEach(link => {

    link.addEventListener("click", () => {

        mobileMenu.classList.remove("active");

        document.body.classList.remove("menu-open");

    });

});


/* =====================================================
   SCROLL REVEAL
===================================================== */

const revealElements = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver(
    (entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("active");

                revealObserver.unobserve(entry.target);

            }

        });

    },
    {
        threshold: 0.12
    }
);


revealElements.forEach(element => {

    revealObserver.observe(element);

});


/* =====================================================
   COUNTER ANIMATION
===================================================== */

const counters = document.querySelectorAll("[data-counter]");

let countersStarted = false;

const startCounters = () => {

    if (countersStarted) return;

    countersStarted = true;

    counters.forEach(counter => {

        const target = Number(counter.dataset.counter);

        let current = 0;

        const duration = 1600;

        const startTime = performance.now();

        const updateCounter = (currentTime) => {

            const progress = Math.min(
                (currentTime - startTime) / duration,
                1
            );

            const easedProgress =
                1 - Math.pow(1 - progress, 3);

            current =
                Math.floor(target * easedProgress);

            counter.textContent = current + "+";

            if (progress < 1) {
                requestAnimationFrame(updateCounter);
            }

        };

        requestAnimationFrame(updateCounter);

    });

};


const hero = document.querySelector(".hero");

const counterObserver = new IntersectionObserver(
    entries => {

        if (entries[0].isIntersecting) {

            startCounters();

            counterObserver.disconnect();

        }

    },
    {
        threshold: 0.3
    }
);

counterObserver.observe(hero);


/* =====================================================
   REVIEW SLIDER
===================================================== */

const reviewTrack =
    document.getElementById("reviewTrack");

const reviews =
    document.querySelectorAll(".review");

const nextReview =
    document.getElementById("nextReview");

const prevReview =
    document.getElementById("prevReview");

let reviewIndex = 0;


function updateReview() {

    reviewTrack.style.transform =
        `translateX(-${reviewIndex * 100}%)`;

}


nextReview.addEventListener("click", () => {

    reviewIndex++;

    if (reviewIndex >= reviews.length) {
        reviewIndex = 0;
    }

    updateReview();

});


prevReview.addEventListener("click", () => {

    reviewIndex--;

    if (reviewIndex < 0) {
        reviewIndex = reviews.length - 1;
    }

    updateReview();

});


/* Auto rotate reviews */

let autoReview = setInterval(() => {

    reviewIndex++;

    if (reviewIndex >= reviews.length) {
        reviewIndex = 0;
    }

    updateReview();

}, 5000);


/* Stop autoplay while interacting */

const reviewSlider =
    document.querySelector(".review-slider");

reviewSlider.addEventListener("mouseenter", () => {

    clearInterval(autoReview);

});


reviewSlider.addEventListener("mouseleave", () => {

    autoReview = setInterval(() => {

        reviewIndex++;

        if (reviewIndex >= reviews.length) {
            reviewIndex = 0;
        }

        updateReview();

    }, 5000);

});


/* =====================================================
   SMOOTH ANCHOR OFFSET
===================================================== */

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function(event) {

        const targetId =
            this.getAttribute("href");

        if (
            !targetId ||
            targetId === "#"
        ) return;

        const target =
            document.querySelector(targetId);

        if (!target) return;

        event.preventDefault();

        const navbarHeight =
            navbar.offsetHeight;

        const targetPosition =
            target.getBoundingClientRect().top +
            window.scrollY -
            navbarHeight;

        window.scrollTo({
            top: targetPosition,
            behavior: "smooth"
        });

    });

});


/* =====================================================
   BUTTON RIPPLE EFFECT
===================================================== */

document.querySelectorAll(".btn").forEach(button => {

    button.addEventListener("click", function(event) {

        const ripple =
            document.createElement("span");

        const rect =
            this.getBoundingClientRect();

        const size =
            Math.max(rect.width, rect.height);

        ripple.style.width = size + "px";
        ripple.style.height = size + "px";

        ripple.style.left =
            event.clientX -
            rect.left -
            size / 2 +
            "px";

        ripple.style.top =
            event.clientY -
            rect.top -
            size / 2 +
            "px";

        ripple.classList.add("ripple");

        this.appendChild(ripple);

        setTimeout(() => {
            ripple.remove();
        }, 600);

    });

});


/* =====================================================
   PARALLAX HERO
===================================================== */

const heroGrid =
    document.querySelector(".hero-grid");

window.addEventListener("mousemove", event => {

    if (window.innerWidth < 800) return;

    const x =
        (event.clientX / window.innerWidth - .5) * 12;

    const y =
        (event.clientY / window.innerHeight - .5) * 12;

    heroGrid.style.transform =
        `translate(${x}px, ${y}px)`;

});


/* =====================================================
   ACTIVE NAV LINK
===================================================== */

const sections =
    document.querySelectorAll("section[id]");

const navLinks =
    document.querySelectorAll(".desktop-nav a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop =
            section.offsetTop - 150;

        if (window.scrollY >= sectionTop) {
            current = section.getAttribute("id");
        }

    });


    navLinks.forEach(link => {

        link.classList.remove("active");

        if (
            link.getAttribute("href") ===
            `#${current}`
        ) {

            link.classList.add("active");

        }

    });

});


/* =====================================================
   CONSOLE BRANDING
===================================================== */

console.log(
`
╔══════════════════════════════════╗
      THE MUSCLE CULTURE
      EXECUTION OVER EXCUSES
╚══════════════════════════════════╝
`
);
