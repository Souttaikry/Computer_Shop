let editId = null;

// ================= LOAD ITEM ORDERS =================
async function LoadItem_Orders() {

    const res = await fetch('/api/Item_Orders');
    const data = await res.json();

    const tbody = document.querySelector("tbody");
    tbody.innerHTML = "";

    data.forEach(c => {

        tbody.insertAdjacentHTML("beforeend", `
            <tr>
                <td><input type="checkbox" class="rowCheckbox" value="${c._id}"></td>
                <td>${c.order_id || c._id}</td>
                <td>${c.product_id}</td>
                <td>${c.quantity}</td>
                <td>${c.price}</td>

                <td>
                    <button class="btn edit"
                        onclick="editItemOrder('${c._id}','${c.order_id}','${c.product_id}','${c.quantity}','${c.price}')">
                        Edit
                    </button>

                    <button class="btn delete"
                        onclick="deleteItemOrder('${c._id}')">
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

    const order_id = document.getElementById("order_id").value;
    const product_id = document.getElementById("product_id").value;
    const quantity = document.getElementById("quantity").value;
    const price = document.getElementById("price").value;

    const data = {
        order_id,
        product_id,
        quantity,
        price
    };

    if (editId) {

        await fetch(`/api/Item_Orders/${editId}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data)
        });

        alert("Item Order Updated!");
        editId = null;

    } else {

        await fetch("/api/Item_Orders", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data)
        });

        alert("Item Order Added!");
    }

    document.querySelector("form").reset();
    LoadItem_Orders();

});


// ================= EDIT =================
function editItemOrder(id, order_id, product_id, quantity, price) {

    editId = id;

    document.getElementById("order_id").value = order_id;
    document.getElementById("product_id").value = product_id;
    document.getElementById("quantity").value = quantity;
    document.getElementById("price").value = price;

}


// ================= DELETE =================
async function deleteItemOrder(id) {

    if (confirm("Delete this item order?")) {

        await fetch(`/api/Item_Orders/${id}`, {
            method: "DELETE"
        });

        LoadItem_Orders();
    }

}
// ================= SEARCH ITEM ORDERS =================
function searchItemOrders(){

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
// ================= DELETE SELECTED ITEM ORDERS =================
async function deleteSelected(){

    const checkboxes =
    document.querySelectorAll(".rowCheckbox:checked");

    if(checkboxes.length === 0){
        alert("Please select items to delete");
        return;
    }

    if(!confirm("Delete selected item orders?")){
        return;
    }

    for(const cb of checkboxes){

        const id = cb.value;

        await fetch(`/api/Item_Orders/${id}`,{
            method:"DELETE"
        });

    }

    alert("Selected items deleted");

    LoadItem_Orders();
}
// LoadItem_Orders();

// ================= LOAD PAGE =================
LoadItem_Orders();