let editId = null;

// ================= LOAD PAYMENTS =================
async function loadPayments() {

    const res = await fetch('/api/payment');
    const data = await res.json();

    const tbody = document.querySelector("tbody");
    tbody.innerHTML = "";

    data.forEach(p => {

        tbody.insertAdjacentHTML("beforeend", `
            <tr>
                <td><input type="checkbox" class="rowCheckbox" value="${p._id}"></td>
                <td>${p.order_id}</td>
                <td>${p.payment_type}</td>
                <td>${p.amount}</td>
                <td>${p.payment_date ? new Date(p.payment_date).toLocaleDateString() : ""}</td>

                <td>
                    <button class="btn edit"
                        onclick="editPayment('${p._id}','${p.order_id}','${p.payment_type}','${p.amount}','${p.payment_date}')">
                        Edit
                    </button>

                    <button class="btn delete"
                        onclick="deletePayment('${p._id}')">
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
    const payment_type = document.getElementById("payment_type").value;
    const amount = document.getElementById("amount").value;
    const payment_date = document.getElementById("payment_date").value;

    const data = {
        order_id,
        payment_type,
        amount,
        payment_date
    };

    if (editId) {

        await fetch(`/api/payment/${editId}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data)
        });

        alert("Payment Updated!");
        editId = null;

    } else {

        await fetch("/api/payment", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data)
        });

        alert("Payment Added!");
    }

    document.querySelector("form").reset();
    loadPayments();

});


// ================= EDIT =================
function editPayment(id, order_id, payment_type, amount, payment_date) {

    editId = id;

    document.getElementById("order_id").value = order_id;
    document.getElementById("payment_type").value = payment_type;
    document.getElementById("amount").value = amount;

    document.getElementById("payment_date").value =
        payment_date ? new Date(payment_date).toISOString().split("T")[0] : "";

}


// ================= DELETE =================
async function deletePayment(id) {

    if (confirm("Delete this payment?")) {

        await fetch(`/api/payment/${id}`, {
            method: "DELETE"
        });

        loadPayments();
    }

}


// ================= SEARCH =================
function searchPayments(){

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
        alert("Please select payments to delete");
        return;
    }

    if(!confirm("Delete selected payments?")){
        return;
    }

    for(const cb of checkboxes){

        const id = cb.value;

        await fetch(`/api/payment/${id}`,{
            method:"DELETE"
        });

    }

    alert("Selected payments deleted");

    loadPayments();
}


// ================= LOAD PAGE =================
loadPayments();