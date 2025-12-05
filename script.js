// Wait for DOM
document.addEventListener("DOMContentLoaded", function () {
    // Current year in footer
    const yearSpan = document.getElementById("year");
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }

    // Current date in declaration
    const dateSpan = document.getElementById("current-date");
    if (dateSpan) {
        const today = new Date();
        const options = { day: "2-digit", month: "long", year: "numeric" };
        dateSpan.textContent = today.toLocaleDateString("en-IN", options);
    }
});

// jQuery interactions
$(document).ready(function () {
    // Theme toggle
    $("#toggle-theme-btn").on("click", function () {
        $("body").toggleClass("dark-theme");
    });

    // Mobile menu toggle
    $("#menu-toggle").on("click", function () {
        $(".nav-links").toggleClass("show");
    });

    // Close nav when a link is clicked (on mobile)
    $(".nav-links a").on("click", function () {
        $(".nav-links").removeClass("show");
    });
});
