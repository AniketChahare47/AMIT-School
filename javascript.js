//  NAVBAR 
function toggleMenu() {
    document.getElementById("navLinks").classList.toggle("show");
}

const dropdown = document.querySelector(".dropdown");
const link = document.getElementById("admissionLink");
const menu = document.getElementById("dropdownMenu");

/* hover open */
dropdown.addEventListener("mouseenter", () => {
    dropdown.classList.add("active");
});

/* hover leave close */
dropdown.addEventListener("mouseleave", () => {
    dropdown.classList.remove("active");
});

/* click on link should NOT open page */
link.addEventListener("click", (e) => {
    e.preventDefault();
    dropdown.classList.toggle("active");
});
//  NAVBAR END

// HERO SECTION


document.addEventListener("DOMContentLoaded", () => {
    const slides = document.querySelectorAll(".hero-slider .slide");
    let index = 0;

    setInterval(() => {
        slides[index].classList.remove("active");
        index = (index + 1) % slides.length;
        slides[index].classList.add("active");
    }, 4000); // change every 4 seconds
});
// FAQ

const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach(item => {
    const question = item.querySelector(".faq-question");

    question.addEventListener("click", () => {
        item.classList.toggle("active");
    });
});