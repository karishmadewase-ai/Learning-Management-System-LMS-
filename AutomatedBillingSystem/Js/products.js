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