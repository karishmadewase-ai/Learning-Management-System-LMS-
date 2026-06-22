// When the login form is submitted
document
.getElementById("loginForm")
.addEventListener("submit",(e)=>{

    // Stop the page from refreshing
    e.preventDefault();

    // Get the username entered by the user
    const username =
    document.getElementById("username").value;

    // Save the username in local storage
    // so we can use it on other pages
    localStorage.setItem(
        "username",
        username
    );

    // After successful login,
    // move the user to the dashboard page
    window.location.href =
    "dashboard.html";

});