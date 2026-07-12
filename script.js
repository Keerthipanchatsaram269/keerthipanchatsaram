// Fade-in animation
window.addEventListener("load", function () {
    document.body.style.opacity = "1";
});

// Initial body animation
document.body.style.opacity = "0";
document.body.style.transition = "opacity 1.5s ease";

// Smooth Scroll
document.querySelectorAll('nav a').forEach(link => {
    link.addEventListener('click', function (e) {
        e.preventDefault();

        const target = document.querySelector(this.getAttribute('href'));

        target.scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// Active Navigation
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll("nav ul li a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 120;

        if (pageYOffset >= sectionTop) {
            current = section.getAttribute("id");
        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") == "#" + current) {
            link.classList.add("active");
        }

    });

});

// Profile Photo Animation
const profile = document.querySelector(".profile");

profile.addEventListener("mouseover", () => {
    profile.style.transform = "scale(1.08) rotate(3deg)";
});

profile.addEventListener("mouseout", () => {
    profile.style.transform = "scale(1) rotate(0deg)";
});