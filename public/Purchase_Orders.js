let editId = null;

// ================= LOAD PURCHASE ORDERS =================
async function LoadPurchaseOrders() {

    const res = await fetch('/api/Purchase_Orders');
    const data = await res.json();

    const tbody = document.querySelector("tbody");
    tbody.innerHTML = "";

    data.forEach(p => {

        tbody.insertAdjacentHTML("beforeend", `
            <tr>
                <td><input type="checkbox" class="rowCheckbox" value="${p._id}"></td>
                <td>${p.po_id || p._id}</td>
                <td>${p.supplier_id}</td>
                <td>${new Date(p.order_date).toLocaleDateString()}</td>
                <td>${p.status}</td>
                <td>${p.items}</td>
                <td>${p.total_cost}</td>

                <td>
                    <button class="btn edit"
                        onclick="editPO('${p._id}','${p.po_id}','${p.supplier_id}','${p.order_date}','${p.status}','${p.items}','${p.total_cost}')">
                        Edit
                    </button>

                    <button class="btn delete"
                        onclick="deletePO('${p._id}')">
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

    const po_id = document.getElementById("po_id").value;
    const supplier_id = document.getElementById("supplier_id").value;
    const order_date = document.getElementById("order_date").value;
    const status = document.getElementById("status").value;
    const items = document.getElementById("items").value;
    const total_cost = document.getElementById("total_cost").value;

    const data = {
        po_id,
        supplier_id,
        order_date,
        status,
        items,
        total_cost
    };

    if (editId) {

        await fetch(`/api/Purchase_Orders/${editId}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data)
        });

        alert("Purchase Order Updated!");
        editId = null;

    } else {

        await fetch("/api/Purchase_Orders", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data)
        });

        alert("Purchase Order Added!");
    }

    document.querySelector("form").reset();
    LoadPurchaseOrders();

});


// ================= EDIT =================
function editPO(id, po_id, supplier_id, order_date, status, items, total_cost) {

    editId = id;

    document.getElementById("po_id").value = po_id;
    document.getElementById("supplier_id").value = supplier_id;
    document.getElementById("order_date").value = order_date.split("T")[0];
    document.getElementById("status").value = status;
    document.getElementById("items").value = items;
    document.getElementById("total_cost").value = total_cost;

}


// ================= DELETE =================
async function deletePO(id) {

    if (confirm("Delete this purchase order?")) {

        await fetch(`/api/Purchase_Orders/${id}`, {
            method: "DELETE"
        });

        LoadPurchaseOrders();
    }

}


// ================= SEARCH PURCHASE ORDERS =================
function searchPurchaseOrders() {

    const input = document.getElementById("searchInput");

    if (!input) return; // prevent error if element not found

    const searchValue = input.value.toLowerCase();

    const rows = document.querySelectorAll("tbody tr");

    rows.forEach(row => {

        const text = row.textContent.toLowerCase();

        if (text.includes(searchValue)) {
            row.style.display = "";
        } else {
            row.style.display = "none";
        }

    });

}


// ================= DELETE SELECTED =================
async function deleteSelected(){

    const checkboxes =
    document.querySelectorAll(".rowCheckbox:checked");

    if(checkboxes.length === 0){
        alert("Please select purchase orders to delete");
        return;
    }

    if(!confirm("Delete selected purchase orders?")){
        return;
    }

    for(const cb of checkboxes){

        const id = cb.value;

        await fetch(`/api/Purchase_Orders/${id}`,{
            method:"DELETE"
        });

    }

    alert("Selected purchase orders deleted");

    LoadPurchaseOrders();
}


// ================= LOAD PAGE =================
LoadPurchaseOrders();