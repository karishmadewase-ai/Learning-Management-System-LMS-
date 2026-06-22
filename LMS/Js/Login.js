document
.getElementById("loginForm")
.addEventListener("submit",(e)=>{

    e.preventDefault();

    const username =
    document.getElementById("username").value;

    localStorage.setItem(
        "studentName",
        username
    );

    window.location.href =
    "dashboard.html";
});