// Get the logged-in user's name from local storage
const username =
localStorage.getItem("username");

// Show welcome message on dashboard
document
.getElementById("welcomeUser")
.innerHTML =
`Welcome ${username} 👋`;

// Get all generated bills from local storage
const bills =
JSON.parse(
localStorage.getItem("bills")
) || [];

// Display total number of bills
document
.getElementById("billCount")
.innerText =
bills.length;

// Calculate total revenue from all bills
let revenue = 0;

bills.forEach(bill => {

    revenue += bill.total;

});

// Show total revenue on dashboard
document
.getElementById("revenue")
.innerText =
"₹" + revenue;

// Display total customers
// (currently counting each bill as one customer)
document
.getElementById("customers")
.innerText =
bills.length;

// Logout function
function logout(){

    // Clear all stored data
    localStorage.clear();

    // Redirect user back to login page
    window.location.href =
    "login.html";

}