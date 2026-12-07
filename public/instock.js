let editId = null;

// ================= LOAD CUSTOMERS =================
async function loadinstock() {
    const res = await fetch('/api/instock');
    const data = await res.json();

    const tbody = document.querySelector("tbody");
    tbody.innerHTML = "";

    data.forEach(c => {
        tbody.insertAdjacentHTML("beforeend", `
            <tr>
                <td><input type="checkbox" class="rowCheckbox" value="${c._id}"></td>
                <td>${c.instock_id || c._id}</td>
                <td>${c.po_id}</td>
                <td>${c.supplier_id}</td>
                <td>${c.receive_date ? new Date(c.receive_date).toLocaleDateString() : ""}</td>
                <td>${c.received_by || ""}</td>

                <td>
                    <button class="btn edit" onclick="editInstock('${c._id}','${c.po_id}','${c.supplier_id}','${c.receive_date}','${c.received_by}')">Edit</button>
                    <button class="btn delete" onclick="deleteInstock('${c._id}')">Delete</button>
                </td>
            </tr>
        `);
    });
}


// ================= ADD / UPDATE =================
document.querySelector("form").addEventListener("submit", async (e) => {
    e.preventDefault();

    const name = document.querySelector("input[placeholder='Enter name']").value;
    const phone = document.querySelector("input[placeholder='Enter phone']").value;
    // const email = document.querySelector("input[placeholder='Enter email']").value;
    const address = document.querySelector("textarea").value;

    if (editId) {
        // UPDATE
        await fetch(`/api/instock/${editId}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            // 
            body: JSON.stringify({
                po_id: name,
                supplier_id: phone,
                receive_date: address,
                received_by: receivedBy
            })
        });

        alert("Instock Updated!");
        editId = null;

    } else {
        // CREATE
        await fetch('/api/instock', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            // 
            body: JSON.stringify({
                po_id: name,
                supplier_id: phone,
                receive_date: address,
                received_by: receivedBy
            })
        });

        alert("Instock Added!");
    }

    document.querySelector("form").reset();
    loadinstock();
});
loadinstock();


// ================= EDIT =================
function editInstock(id, po_id, supplier_id, receive_date, received_by){

    editId=id;

    document.querySelector("input[placeholder='Enter PO ID']").value=po_id;

    document.querySelector("input[placeholder='Enter Supplier ID']").value=supplier_id;

    document.querySelector("input[type='date']").value=receive_date ? receive_date.substring(0,10) : "";

    document.querySelector("input[placeholder='Received By']").value=received_by;

}

// ================= DELETE =================
async function deleteInstock(id) {
    if (confirm("Delete this instock?")) {
        await fetch(`/api/instock/${id}`, {
            method: "DELETE"
        });
        loadinstock();
    }
}

// ================= ADD / UPDATE =================
document.querySelector("form").addEventListener("submit", async (e) => {
    e.preventDefault();

    const name = document.querySelector("input[placeholder='Enter PO ID']").value;
    const phone = document.querySelector("input[placeholder='Enter Supplier ID']").value;
    const address = document.querySelector("input[type='date']").value;
    const receivedBy = document.querySelector("input[placeholder='Received By']").value;

    if (editId) {
        await fetch(`/api/instock/${editId}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
           
            body: JSON.stringify({
                po_id: name,
                supplier_id: phone,
                receive_date: address,
                received_by: receivedBy
            })
        });
        alert("Instock Updated!");
        editId = null;
    } else {
        await fetch("/api/instock", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
           
            body: JSON.stringify({
                po_id: name,
                supplier_id: phone,
                receive_date: address,
                received_by: receivedBy
            })
        });
        alert("Instock Added!");
    }

    document.querySelector("form").reset();
    loadinstock();
});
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
// ================= DELETE SELECTED InStock =================
async function deleteSelected(){

    const checkboxes =
    document.querySelectorAll(".rowCheckbox:checked");

    if(checkboxes.length === 0){
        alert("Please select instock to delete");
        return;
    }

    if(!confirm("Delete selected instock?")){
        return;
    }

    for(const cb of checkboxes){

        const id = cb.value;

        await fetch(`/api/instock/${id}`,{
            method:"DELETE"
        });

    }

    alert("Selected items deleted");

    loadinstock();
}

loadinstock();
