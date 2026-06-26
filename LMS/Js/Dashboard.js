// ===============================
// Learning Management System
// Dashboard JavaScript
// ===============================

document.addEventListener("DOMContentLoaded", function () {

    // Check login
    const username = localStorage.getItem("studentName");

    if (!username) {
        alert("Please login first.");
        window.location.href = "login.html";
        return;
    }

    // Welcome Message
    const welcome = document.getElementById("welcome");
    if (welcome) {
        welcome.innerHTML = `Welcome, ${username} 👋`;
    }

    // Get Courses
    const courses = JSON.parse(localStorage.getItem("courses")) || [];

    // Total Courses
    const courseCount = document.getElementById("courseCount");
    if (courseCount) {
        courseCount.innerText = courses.length;
    }

    // Course Container
    const container = document.getElementById("courseContainer");

    if (!container) return;

    // No Courses
    if (courses.length === 0) {

        container.innerHTML = `
            <div class="alert alert-warning text-center">
                No Courses Enrolled Yet.
            </div>
        `;

        return;
    }

    // Display Courses
    courses.forEach(function(course){

        container.innerHTML += `
            <div class="card shadow mb-3">
                <div class="card-body">

                    <h4>${course}</h4>

                    <p><strong>Status:</strong> Enrolled</p>

                    <p>Progress</p>

                    <div class="progress">

                        <div
                            class="progress-bar bg-success"
                            role="progressbar"
                            style="width:70%;"
                            aria-valuenow="70"
                            aria-valuemin="0"
                            aria-valuemax="100">

                            70%

                        </div>

                    </div>

                </div>
            </div>
        `;

    });

});

// Logout Function
function logout() {

    localStorage.removeItem("studentName");

    window.location.href = "login.html";

}