let appointments =
JSON.parse(
localStorage.getItem("appointments")
) || [];

displayAppointments();

document
.getElementById("appointmentForm")
.addEventListener("submit", function(e){

    e.preventDefault();

    let patientName =
    document.getElementById(
        "patientName"
    ).value;

    let doctor =
    document.getElementById(
        "doctor"
    ).value;

    let date =
    document.getElementById(
        "date"
    ).value;

    let time =
    document.getElementById(
        "time"
    ).value;

    let status =
    document.getElementById(
        "status"
    ).value;

    appointments.push({

        patientName,
        doctor,
        date,
        time,
        status

    });

    localStorage.setItem(
        "appointments",
        JSON.stringify(appointments)
    );

    document
    .getElementById(
        "appointmentForm"
    ).reset();

    displayAppointments();

});

function displayAppointments(){

    let container =
    document.getElementById(
        "appointmentContainer"
    );

    container.innerHTML = "";

    let pending = 0;
    let completed = 0;

    appointments.forEach((a,index)=>{

        if(a.status==="Pending")
            pending++;

        if(a.status==="Completed")
            completed++;

        let badge =
        a.status==="Completed"
        ?
        `<span class="badge bg-success">
        Completed
        </span>`
        :
        `<span class="badge bg-warning">
        Pending
        </span>`;

        container.innerHTML += `

        <div class="col-md-4">

        <div class="appointment-card">

            <h5>${a.patientName}</h5>

            <p>
            Doctor:
            ${a.doctor}
            </p>

            <p>
            Date:
            ${a.date}
            </p>

            <p>
            Time:
            ${a.time}
            </p>

            ${badge}

            <hr>

            <button
            class="btn btn-danger btn-sm"
            onclick="deleteAppointment(${index})">

            Delete

            </button>

        </div>

        </div>
        `;
    });

    document
    .getElementById(
        "totalAppointments"
    ).innerText =
    appointments.length;

    document
    .getElementById(
        "pendingCount"
    ).innerText =
    pending;

    document
    .getElementById(
        "completedCount"
    ).innerText =
    completed;
}

function deleteAppointment(index){

    appointments.splice(index,1);

    localStorage.setItem(
        "appointments",
        JSON.stringify(appointments)
    );

    displayAppointments();
}

document
.getElementById("search")
.addEventListener("keyup",
function(){

    let value =
    this.value.toLowerCase();

    let cards =
    document.querySelectorAll(
        ".appointment-card"
    );

    cards.forEach(card=>{

        let name =
        card.querySelector("h5")
        .innerText
        .toLowerCase();

        card.parentElement.style.display =
        name.includes(value)
        ? "block"
        : "none";
    });

});