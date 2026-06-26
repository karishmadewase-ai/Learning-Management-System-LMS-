// ===============================
// Learning Management System
// Course Enrollment JavaScript
// ===============================

document.addEventListener("DOMContentLoaded", function () {

    console.log("app.js loaded successfully");

    // Get all enroll buttons
    const buttons = document.querySelectorAll(".enrollBtn");

    // Add click event to every button
    buttons.forEach(function (button) {

        button.addEventListener("click", function () {

            // Get course name
            const course = button.getAttribute("data-course");

            // Get already enrolled courses
            let courses = JSON.parse(localStorage.getItem("courses")) || [];

            // Check duplicate enrollment
            if (courses.includes(course)) {

                alert("You have already enrolled in " + course);
                return;

            }

            // Add course
            courses.push(course);

            // Save back to localStorage
            localStorage.setItem("courses", JSON.stringify(courses));

            alert(course + " enrolled successfully!");

        });

    });

});