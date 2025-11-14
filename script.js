// =============================
// 1. SMOOTH SCROLLING
// =============================
document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: "smooth" });
        }
    });
});


// =============================
// 2. MOBILE MENU TOGGLE
// =============================
const menuBtn = document.getElementById("menu-btn");
const navLinks = document.getElementById("nav-links");

if (menuBtn) {
    menuBtn.addEventListener("click", () => {
        navLinks.classList.toggle("active");
    });
}


// =============================
// 3. SIMPLE IMAGE SLIDER (AUTO)
// =============================
let slideIndex = 0;
function autoSlide() {
    const slides = document.querySelectorAll(".slider img");
    slides.forEach(img => img.style.display = "none");

    slideIndex++;
    if (slideIndex > slides.length) { slideIndex = 1; }

    if (slides[slideIndex - 1]) {
        slides[slideIndex - 1].style.display = "block";
    }

    setTimeout(autoSlide, 3000); // 3 seconds
}

if (document.querySelector(".slider")) {
    autoSlide();
}


// =============================
// 4. WELCOME POP-UP
// =============================
window.addEventListener("load", () => {
    setTimeout(() => {
        alert("Welcome to CoolPark Restaurant — Enjoy your visit its meshack website designer!");
    }, 500);
});


// =============================
// 5. FORM VALIDATION
// =============================
const form = document.getElementById("contact-form");
if (form) {
    form.addEventListener("submit", function (e) {
        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const message = document.getElementById("message").value.trim();

        if (name === "" || email === "" || message === "") {
            e.preventDefault();
            alert("Please fill in all fields");
        } else if (!email.includes("@") || !email.includes(".")) {
            e.preventDefault();
            alert("Please enter a valid email address");
        }
    });
}


// =============================
// 6. DARK/LIGHT MODE TOGGLE
// =============================
const modeBtn = document.getElementById("mode-btn");
if (modeBtn) {
    modeBtn.addEventListener("click", () => {
        document.body.classList.toggle("dark-mode");

        if (document.body.classList.contains("dark-mode")) {
            modeBtn.textContent = "Light Mode";
        } else {
            modeBtn.textContent = "Dark Mode";
        }
    });
}


// =============================
// 7. GLOWING HEADER ANIMATION
// =============================
setInterval(() => {
    const header = document.querySelector(".glow-text");
    if (header) {
        header.classList.toggle("active-glow");
    }
}, 1200);
const openModal = document.getElementById("openModal");
const closeModal = document.getElementById("closeModal");
const modal = document.getElementById("modal");

openModal.onclick = () => modal.style.display = "block";
closeModal.onclick = () => modal.style.display = "none";

window.onclick = (e) => {
    if (e.target == modal) modal.style.display = "none";
};
const fadeElements = document.querySelectorAll(".fade");

function fadeOnScroll() {
    fadeElements.forEach(el => {
        const pos = el.getBoundingClientRect().top;
        if (pos < window.innerHeight - 50) {
            el.classList.add("visible");
        }
    });
}

window.addEventListener("scroll", fadeOnScroll);
fadeOnScroll();


