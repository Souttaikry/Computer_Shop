// 
let editId = null;

// ================= LOAD CUSTOMERS =================
async function loadCustomers() {
    const tbody = document.querySelector("tbody");
    tbody.innerHTML = '<tr><td colspan="7">Loading customers...</td></tr>';

    try {
        const res = await fetch('/api/customers');
        if (!res.ok) {
            throw new Error(`Could not load customers (${res.status})`);
        }
        const data = await res.json();

        tbody.innerHTML = "";
        data.forEach(c => {
            tbody.insertAdjacentHTML("beforeend", `
                <tr>
                    <td><input type="checkbox" class="rowCheckbox" value="${c._id}"></td>
                    <td>${c._id}</td>
                    <td>${c.customer_id || ""}</td>
                    <td>${c.name || ""}</td>
                    <td>${c.phone || ""}</td>
                    <td>${c.address || ""}</td>

                    <td>
                        <button class="btn edit"
                            onclick="editCustomer('${c._id}','${c.customer_id || ""}','${c.name || ""}','${c.phone || ""}','${c.address || ""}')">
                            Edit
                        </button>

                        <button class="btn delete"
                            onclick="deleteCustomer('${c._id}')">
                            Delete
                        </button>
                    </td>
                </tr>
            `);
        });

        if (data.length === 0) {
            tbody.innerHTML = '<tr><td colspan="7">No customers found.</td></tr>';
        }
    } catch (error) {
        console.error(error);
        tbody.innerHTML = '<tr><td colspan="7">Could not load customers. Check the database connection.</td></tr>';
    }

}

// ================= ADD / UPDATE =================
document.querySelector("form").addEventListener("submit", async (e) => {

    e.preventDefault();

    const customer_id = document.querySelector("input[placeholder='Enter customer ID']").value;
    const name = document.querySelector("input[placeholder='Enter name']").value;
    const phone = document.querySelector("input[placeholder='Enter phone']").value;
    const address = document.querySelector("textarea").value;

    const data = { customer_id, name, phone, address };

    if (editId) {

        await fetch(`/api/customers/${editId}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data)
        });

        alert("Customer Updated!");
        editId = null;

    } else {

        await fetch("/api/customers", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data)
        });

        alert("Customer Added!");
    }

    document.querySelector("form").reset();
    loadCustomers();

});

// ================= EDIT =================
function editCustomer(id, customer_id, name, phone, address) {

    editId = id;

    document.querySelector("input[placeholder='Enter customer ID']").value = customer_id;
    document.querySelector("input[placeholder='Enter name']").value = name;
    document.querySelector("input[placeholder='Enter phone']").value = phone;
    document.querySelector("textarea").value = address;

}

// ================= DELETE =================
async function deleteCustomer(id) {

    if (confirm("Delete this customer?")) {

        await fetch(`/api/customers/${id}`, {
            method: "DELETE"
        });

        loadCustomers();
    }

}

// ================= SEARCH =================
// function searchCustomers(){

//     const searchValue =
//         document.getElementById("searchInput")
//         .value
//         .toLowerCase();

//     const rows = document.querySelectorAll("tbody tr");

//     rows.forEach(row => {

//         const text = row.innerText.toLowerCase();

//         if(text.includes(searchValue)){
//             row.style.display = "";
//         }else{
//             row.style.display = "none";
//         }

//     });

// }
function searchCustomers(){

    const searchValue =
        document.getElementById("searchInput")
        .value
        .toLowerCase();

    const rows = document.querySelectorAll("tbody tr");

    rows.forEach(row => {

        const text = row.innerText.toLowerCase();

        row.style.display = text.includes(searchValue)
            ? ""
            : "none";

    });

}

// ================= DELETE SELECTED =================
async function deleteSelected(){

    const checkboxes = document.querySelectorAll(".rowCheckbox:checked");

    if(checkboxes.length === 0){
        alert("Please select customer to delete");
        return;
    }

    if(!confirm("Delete selected customers?")){
        return;
    }

    for(const cb of checkboxes){

        const id = cb.value;

        await fetch(`/api/customers/${id}`,{
            method:"DELETE"
        });

    }

    alert("Selected customers deleted");

    loadCustomers();
}

// ================= LOAD PAGE =================
loadCustomers();