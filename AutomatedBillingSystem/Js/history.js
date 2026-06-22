// Get all saved bills from local storage
const bills =
JSON.parse(
localStorage.getItem("bills")
) || [];

// Get table body where bill records will be displayed
const body =
document.getElementById("historyBody");

// Show message if no bills are available
if(bills.length === 0){

    body.innerHTML = `

    <tr>

    <td colspan="5"
    class="text-center">

    No Bills Found

    </td>

    </tr>

    `;

}else{

    // Display all bills in table format
    bills.forEach((bill,index)=>{

        body.innerHTML += `

        <tr>

        <td>${index + 1}</td>

        <td>${bill.customer}</td>

        <td>${bill.date}</td>

        <td>₹${bill.total.toFixed(2)}</td>

        <td>

        <button
        class="btn btn-success btn-sm"
        onclick="printBill(${index})">

        Print

        </button>

        <button
        class="btn btn-danger btn-sm"
        onclick="deleteBill(${index})">

        Delete

        </button>

        </td>

        </tr>

        `;

    });

}

// Open a printable invoice for the selected bill
function printBill(index){

    const bill = bills[index];

    const printWindow =
    window.open("","","width=600,height=600");

    printWindow.document.write(`

    <h2>Invoice</h2>

    <hr>

    <p>
    Customer:
    ${bill.customer}
    </p>

    <p>
    Date:
    ${bill.date}
    </p>

    <p>
    Amount:
    ₹${bill.total.toFixed(2)}
    </p>

    `);

    // Open browser print dialog
    printWindow.print();

}

// Delete a bill from history
function deleteBill(index){

    // Ask for confirmation before deleting
    if(confirm(
    "Delete this bill?"
    )){

        // Remove selected bill
        bills.splice(index,1);

        // Update local storage
        localStorage.setItem(
        "bills",
        JSON.stringify(bills)
        );

        // Refresh page to show updated data
        location.reload();

    }

}