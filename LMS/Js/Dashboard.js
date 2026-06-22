const container =
document.getElementById("courseContainer");

const username =
localStorage.getItem("studentName");

document.getElementById("welcome")
.innerHTML =
`Welcome, ${username} 👋`;

const courses =
JSON.parse(
localStorage.getItem("courses")
) || [];

document.getElementById("courseCount")
.innerText = courses.length;

if(courses.length === 0){

    container.innerHTML =
    "<h4 class='text-center'>No Courses Enrolled Yet</h4>";

}else{

    courses.forEach(course => {

        container.innerHTML += `

        <div class="card p-3 mb-3 shadow">

            <h4>${course}</h4>

            <p>Progress Tracking</p>

            <div class="progress">

                <div
                class="progress-bar bg-success"
                style="width:70%">

                70%

                </div>

            </div>

        </div>

        `;

    });

}

function logout(){

    localStorage.clear();

    window.location.href =
    "login.html";
}