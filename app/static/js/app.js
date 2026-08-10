// ===============================
// CloudDeploy Dashboard
// app.js
// ===============================

// Reveal animation
const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }
    });
}, {
    threshold: 0.15
});

document.querySelectorAll(".section, .card, .step, .tech-card").forEach((el) => {
    el.classList.add("hidden");
    observer.observe(el);
});

// Active Navigation
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 120;

        if (window.scrollY >= sectionTop) {
            current = section.getAttribute("id");
        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {
            link.classList.add("active");
        }

    });

});

// Navbar Background
const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {

    if (window.scrollY > 40) {

        navbar.style.background = "rgba(15,23,42,.90)";
        navbar.style.backdropFilter = "blur(12px)";
        navbar.style.boxShadow = "0 10px 25px rgba(0,0,0,.3)";
        navbar.style.padding = "18px 35px";
        navbar.style.borderRadius = "15px";

    } else {

        navbar.style.background = "transparent";
        navbar.style.backdropFilter = "none";
        navbar.style.boxShadow = "none";
        navbar.style.padding = "0";
    }

});

// Current Time
const footer = document.querySelector("footer");

const time = document.createElement("p");

time.style.marginTop = "15px";

footer.appendChild(time);

function updateClock() {

    const now = new Date();

    time.innerHTML = "Local Time : " + now.toLocaleString();

}

updateClock();

setInterval(updateClock, 1000);

// Counter Animation
const counters = document.querySelectorAll(".counter");

counters.forEach(counter => {

    counter.innerText = "0";

    const update = () => {

        const target = +counter.getAttribute("data-target");

        const count = +counter.innerText;

        const increment = target / 100;

        if (count < target) {

            counter.innerText = `${Math.ceil(count + increment)}`;

            setTimeout(update, 20);

        } else {

            counter.innerText = target;

        }

    };

    update();

});

// Button Hover Effect
document.querySelectorAll(".btn").forEach(btn => {

    btn.addEventListener("mouseenter", () => {

        btn.style.transform = "translateY(-4px) scale(1.03)";

    });

    btn.addEventListener("mouseleave", () => {

        btn.style.transform = "translateY(0) scale(1)";

    });

});

// Deployment Status Pulse
const status = document.querySelector(".success");

if (status) {

    setInterval(() => {

        status.style.opacity = ".4";

        setTimeout(() => {

            status.style.opacity = "1";

        }, 500);

    }, 1000);

}

// Smooth Scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function (e) {

        e.preventDefault();

        document.querySelector(this.getAttribute("href")).scrollIntoView({

            behavior: "smooth"

        });

    });

});

// Auto Refresh Every 60 Seconds
setTimeout(() => {

    location.reload();

}, 60000);

console.log("%cCloudDeploy Dashboard Loaded",
    "color:#38bdf8;font-size:18px;font-weight:bold;");