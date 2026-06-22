console.log("app.js loaded");

const buttons = document.querySelectorAll(".enrollBtn");

console.log(buttons.length);

buttons.forEach(button => {

    button.addEventListener("click", () => {

        console.log("Enroll clicked");

        const course =
        button.getAttribute("data-course");

        let courses =
        JSON.parse(
        localStorage.getItem("courses")
        ) || [];

        if(!courses.includes(course)){

            courses.push(course);

            localStorage.setItem(
                "courses",
                JSON.stringify(courses)
            );

            alert(course + " Enrolled Successfully");
        }

    });

});
