
// Flask API URL (same server)
const API_URL = "";

// HTML elements
const productList = document.getElementById("product-list");
const productForm = document.getElementById("product-form");


// Load all products
async function loadProducts() {
    try {
        const response = await fetch(`${API_URL}/products`);

        if (!response.ok) {
            throw new Error("Unable to load products");
        }

        // Flask returns: { products: [...] }
        const data = await response.json();
        const products = data.products;

        productList.innerHTML = "";

        let totalValue = 0;

        products.forEach(product => {

            const quantity = Number(product.quantity);
            const price = Number(product.price);

            totalValue += quantity * price;

            const row = document.createElement("tr");

            // Product ID
            const idCell = document.createElement("td");
            idCell.textContent = product.id;
            row.appendChild(idCell);

            // Product Name
            const nameCell = document.createElement("td");
            nameCell.textContent = product.name;
            row.appendChild(nameCell);

            // Quantity
            const quantityCell = document.createElement("td");
            quantityCell.textContent = quantity;
            row.appendChild(quantityCell);

            // Price
            const priceCell = document.createElement("td");
            priceCell.textContent = `₹${price.toFixed(2)}`;
            row.appendChild(priceCell);

            // Delete button
            const actionCell = document.createElement("td");
            const deleteButton = document.createElement("button");

            deleteButton.textContent = "Delete";
            deleteButton.className = "delete-btn";

            deleteButton.addEventListener("click", () => {
                deleteProduct(product.id);
            });

            actionCell.appendChild(deleteButton);
            row.appendChild(actionCell);

            productList.appendChild(row);
        });

        // Update dashboard summary
        document.getElementById("total-products").textContent =
            products.length;

        document.getElementById("total-value").textContent =
            `₹${totalValue.toFixed(2)}`;

    } catch (error) {
        console.error("Load error:", error);
        alert("Unable to load products. Please check Flask backend.");
    }
}


// Add a new product
productForm.addEventListener("submit", async (event) => {

    event.preventDefault();

    const product = {
        name: document.getElementById("product-name").value.trim(),
        quantity: Number(
            document.getElementById("product-quantity").value
        ),
        price: Number(
            document.getElementById("product-price").value
        )
    };

    if (
        !product.name ||
        !Number.isInteger(product.quantity) ||
        product.quantity < 0 ||
        !Number.isFinite(product.price) ||
        product.price < 0
    ) {
        alert("Please enter valid product details.");
        return;
    }

    try {
        const response = await fetch(`${API_URL}/products`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(product)
        });

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.error || "Unable to add product");
        }

        alert("Product added successfully!");

        productForm.reset();

        await loadProducts();

    } catch (error) {
        console.error("Add error:", error);
        alert(error.message);
    }
});


// Delete a product
async function deleteProduct(productId) {

    if (!confirm("Are you sure you want to delete this product?")) {
        return;
    }

    try {
        const response = await fetch(
            `${API_URL}/products/${productId}`,
            {
                method: "DELETE"
            }
        );

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.error || "Unable to delete product");
        }

        alert("Product deleted successfully!");

        await loadProducts();

    } catch (error) {
        console.error("Delete error:", error);
        alert(error.message);
    }
}


// Load products when dashboard opens
loadProducts();
