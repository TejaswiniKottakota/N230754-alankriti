const helloBtn = document.getElementById("helloBtn");
helloBtn.addEventListener("click", function () {
    alert("Welcome to Alankriti! Explore our beautiful collections.");
});
const storyBtn = document.getElementById("storyBtn");

storyBtn.addEventListener("click", function () {

    document.getElementById("storyMessage").textContent =
        "At Alankriti, every jewel is inspired by beauty, tradition and elegance.";

});
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");
menuBtn.addEventListener("click", function () {
    navLinks.classList.toggle("active");
    const isOpen = navLinks.classList.contains("active");
    menuBtn.setAttribute("aria-expanded", isOpen);
    menuBtn.textContent = isOpen ? "✕" : "☰";

});
const navItems = document.querySelectorAll(".nav-links a");
navItems.forEach(function (item) {
    item.addEventListener("click", function () {
        navLinks.classList.remove("active");
        menuBtn.textContent = "☰";
        menuBtn.setAttribute("aria-expanded", "false");
    });
});
const contactForm = document.getElementById("contactForm");
contactForm.addEventListener("submit", function (event) {
    event.preventDefault();
    const name = document.getElementById("name").value;
    document.getElementById("formMessage").textContent =
        "Thank you, " + name + "! Your enquiry has been received.";
    contactForm.reset();
});
document.getElementById("year").textContent =
    new Date().getFullYear();
