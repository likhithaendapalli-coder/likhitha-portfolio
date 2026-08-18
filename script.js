// Portfolio JavaScript

// Show a message when the website is loaded
document.addEventListener("DOMContentLoaded", function () {
    console.log("Welcome to Likhitha's Portfolio!");
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(function (link) {
    link.addEventListener("click", function (event) {
        event.preventDefault();

        const target = document.querySelector(this.getAttribute("href"));

        if (target) {
            target.scrollIntoView({
                behavior: "smooth"
            });
        }
    });
});