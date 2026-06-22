// Get the product dropdown element
const productSelect =
document.getElementById("product");

// Get all saved products from local storage
const products =
JSON.parse(
localStorage.getItem("products")
) || [];

// Add all products to the dropdown list
products.forEach(product => {

    productSelect.innerHTML += `
    <option value="${product.price}">
    ${product.name} - ₹${product.price}
    </option>
    `;

});

let items = [];

function addItem(){

    const product =
    document.getElementById("product");

    const quantity =
    parseInt(
    document.getElementById("quantity").value
    );

    if(!quantity){

        alert("Enter Quantity");

        return;

    }

    const productName =
    product.options[
    product.selectedIndex
    ].text;

    const price =
    parseInt(product.value);

    const total =
    price * quantity;

    items.push({

        product: productName,
        price: price,
        qty: quantity,
        total: total

    });

    displayItems();

}

function displayItems(){

    const body =
    document.getElementById("billBody");

    body.innerHTML = "";

    let subtotal = 0;

    items.forEach(item => {

        subtotal += item.total;

        body.innerHTML += `

        <tr>

        <td>${item.product}</td>
        <td>₹${item.price}</td>
        <td>${item.qty}</td>
        <td>₹${item.total}</td>

        </tr>

        `;

    });

    const gst =
    subtotal * 0.18;

    const grandTotal =
    subtotal + gst;

    document.getElementById(
    "subtotal"
    ).innerText =
    "Subtotal: ₹" + subtotal;

    document.getElementById(
    "gst"
    ).innerText =
    "GST (18%): ₹" +
    gst.toFixed(2);

    document.getElementById(
    "grandTotal"
    ).innerText =
    "Grand Total: ₹" +
    grandTotal.toFixed(2);

}

function generateBill(){

    const customer =
    document.getElementById(
    "customerName"
    ).value;

    if(customer === ""){

        alert(
        "Enter Customer Name"
        );

        return;

    }

    let subtotal = 0;

    items.forEach(item => {

        subtotal += item.total;

    });

    const gst =
    subtotal * 0.18;

    const grandTotal =
    subtotal + gst;

    const bills =
    JSON.parse(
    localStorage.getItem("bills")
    ) || [];

    bills.push({

        customer: customer,

        date:
        new Date().toLocaleString(),

        total: grandTotal

    });

    localStorage.setItem(
    "bills",
    JSON.stringify(bills)
    );

    alert(
    "Bill Generated Successfully"
    );

    window.location.href =
    "dashboard.html";

}