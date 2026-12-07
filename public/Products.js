let editId = null;

// ================= LOAD PRODUCTS =================
async function LoadProducts() {

    const res = await fetch('/api/Products');
    const data = await res.json();

    const tbody = document.querySelector("tbody");
    tbody.innerHTML = "";

    data.forEach(p => {

        tbody.insertAdjacentHTML("beforeend", `
            <tr>
                <td><input type="checkbox" class="rowCheckbox" value="${p._id}"></td>
                <td>${p.product_id || p._id}</td>
                <td>${p.name}</td>
                <td>${p.category}</td>
                <td>${p.price}</td>
                <td>${p.stock}</td>

                <td>
                    <button class="btn edit"
                        onclick="editProduct('${p._id}','${p.product_id}','${p.name}','${p.category}','${p.price}','${p.stock}')">
                        Edit
                    </button>

                    <button class="btn delete"
                        onclick="deleteProduct('${p._id}')">
                        Delete
                    </button>
                </td>
            </tr>
        `);

    });

}


// ================= ADD / UPDATE =================
document.querySelector("form").addEventListener("submit", async (e) => {

    e.preventDefault();

    const product_id = document.getElementById("product_id").value;
    const name = document.getElementById("name").value;
    const category = document.getElementById("category").value;
    const price = document.getElementById("price").value;
    const stock = document.getElementById("stock").value;

    const data = {
        product_id,
        name,
        category,
        price,
        stock
    };

    if (editId) {

        await fetch(`/api/Products/${editId}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data)
        });

        alert("Product Updated!");
        editId = null;

    } else {

        await fetch("/api/Products", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data)
        });

        alert("Product Added!");
    }

    document.querySelector("form").reset();
    LoadProducts();

});


// ================= EDIT =================
function editProduct(id, product_id, name, category, price, stock) {

    editId = id;

    document.getElementById("product_id").value = product_id;
    document.getElementById("name").value = name;
    document.getElementById("category").value = category;
    document.getElementById("price").value = price;
    document.getElementById("stock").value = stock;

}


// ================= DELETE =================
async function deleteProduct(id) {

    if (confirm("Delete this product?")) {

        await fetch(`/api/Products/${id}`, {
            method: "DELETE"
        });

        LoadProducts();
    }

}


// ================= SEARCH PRODUCTS =================
function searchProducts(){

    const searchValue = document
    .getElementById("searchInput")
    .value
    .toLowerCase();

    const rows = document.querySelectorAll("tbody tr");

    rows.forEach(row => {

        const text = row.innerText.toLowerCase();

        if(text.includes(searchValue)){
            row.style.display = "";
        }else{
            row.style.display = "none";
        }

    });

}


// ================= DELETE SELECTED PRODUCTS =================
async function deleteSelected(){

    const checkboxes =
    document.querySelectorAll(".rowCheckbox:checked");

    if(checkboxes.length === 0){
        alert("Please select products to delete");
        return;
    }

    if(!confirm("Delete selected products?")){
        return;
    }

    for(const cb of checkboxes){

        const id = cb.value;

        await fetch(`/api/Products/${id}`,{
            method:"DELETE"
        });

    }

    alert("Selected products deleted");

    LoadProducts();
}


// ================= LOAD PAGE =================
LoadProducts();