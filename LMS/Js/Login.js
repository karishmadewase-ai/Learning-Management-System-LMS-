// ===============================
// Learning Management System
// Login Page JavaScript
// ===============================

// Wait until the page is fully loaded
document.addEventListener("DOMContentLoaded", function () {

    // Get the login form
    const loginForm = document.getElementById("loginForm");

    // Check if the form exists
    if (loginForm) {

        // Handle form submission
        loginForm.addEventListener("submit", function (e) {

            // Prevent page refresh
            e.preventDefault();

            // Get username
            const username = document.getElementById("username").value.trim();

            // Validate input
            if (username === "") {
                alert("Please enter your name.");
                return;
            }

            // Save username in Local Storage
            localStorage.setItem("studentName", username);

            // Redirect to Course Page
            window.location.href = "index.html";

        });

    }

});