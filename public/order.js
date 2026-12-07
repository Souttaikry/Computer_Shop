let editId = null;

// ================= LOAD ORDERS =================
async function loadOrders() {

    const res = await fetch('/api/order');
    const data = await res.json();

    const tbody = document.querySelector("tbody");
    tbody.innerHTML = "";

    data.forEach(o => {

        tbody.insertAdjacentHTML("beforeend", `
            <tr>
                <td><input type="checkbox" class="rowCheckbox" value="${o._id}"></td>
                <td>${o.order_id || o._id}</td>
                <td>${o.Product}</td>
                <td>${o.customer_id}</td>
                <td>${o.order_date ? new Date(o.order_date).toLocaleDateString() : ""}</td>
                <td>${o.total_amount}</td>

                <td>
                    <button class="btn edit"
                        onclick="editOrder('${o._id}','${o.Product}','${o.customer_id}','${o.order_id}','${o.order_date}','${o.total_amount}')">
                        Edit
                    </button>

                    <button class="btn delete"
                        onclick="deleteOrder('${o._id}')">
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

    const Product = document.getElementById("Product").value;
    const customer_id = document.getElementById("customer_id").value;
    const order_id = document.getElementById("order_id").value;
    const order_date = document.getElementById("order_date").value;
    const total_amount = document.getElementById("total_amount").value;

    const data = {
        Product,
        customer_id,
        order_id,
        order_date,
        total_amount
    };

    if (editId) {

        await fetch(`/api/order/${editId}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data)
        });

        alert("Order Updated!");
        editId = null;

    } else {

        await fetch("/api/order", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data)
        });

        alert("Order Added!");
    }

    document.querySelector("form").reset();
    loadOrders();

});


// ================= EDIT =================
function editOrder(id, Product, customer_id, order_id, order_date, total_amount) {

    editId = id;

    document.getElementById("Product").value = Product;
    document.getElementById("customer_id").value = customer_id;
    document.getElementById("order_id").value = order_id;

    document.getElementById("order_date").value =
        order_date ? new Date(order_date).toISOString().split("T")[0] : "";

    document.getElementById("total_amount").value = total_amount;

}


// ================= DELETE =================
async function deleteOrder(id) {

    if (confirm("Delete this order?")) {

        await fetch(`/api/order/${id}`, {
            method: "DELETE"
        });

        loadOrders();
    }

}


// ================= SEARCH =================
function searchOrders(){

    const searchValue =
    document.getElementById("searchInput")
    .value
    .toLowerCase();

    const rows = document.querySelectorAll("tbody tr");

    rows.forEach(row => {

        const text = row.innerText.toLowerCase();

        row.style.display = text.includes(searchValue) ? "" : "none";

    });

}


// ================= DELETE SELECTED =================
async function deleteSelected(){

    const checkboxes =
    document.querySelectorAll(".rowCheckbox:checked");

    if(checkboxes.length === 0){
        alert("Please select orders to delete");
        return;
    }

    if(!confirm("Delete selected orders?")){
        return;
    }

    for(const cb of checkboxes){

        const id = cb.value;

        await fetch(`/api/order/${id}`,{
            method:"DELETE"
        });

    }

    alert("Selected orders deleted");

    loadOrders();
}


// ================= LOAD PAGE =================
loadOrders();