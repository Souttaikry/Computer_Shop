let editId = null;

async function loadSuppliers() {
    const res = await fetch('/api/suppliers');
    if (!res.ok) {
        throw new Error(`Could not load suppliers (${res.status})`);
    }

    const data = await res.json();
    const tbody = document.querySelector("tbody");
    tbody.innerHTML = "";

    data.forEach(s => {
        tbody.insertAdjacentHTML("beforeend", `
            <tr>
                <td><input type="checkbox" class="rowCheckbox" value="${s._id}"></td>
                <td>${s.supplier_id || ""}</td>
                <td>${s.name || ""}</td>
                <td>${s.phone || ""}</td>
                <td>${s.email || ""}</td>
                <td>${s.address || ""}</td>
                <td>
                    <button class="btn edit" onclick="editSupplier('${s._id}','${s.supplier_id || ""}','${s.name || ""}','${s.phone || ""}','${s.email || ""}','${s.address || ""}')">Edit</button>
                    <button class="btn delete" onclick="deleteSupplier('${s._id}')">Delete</button>
                </td>
            </tr>
        `);
    });
}

function searchSuppliers() {
    const searchValue = document.getElementById("searchInput").value.toLowerCase();
    document.querySelectorAll("tbody tr").forEach(row => {
        row.style.display = row.innerText.toLowerCase().includes(searchValue) ? "" : "none";
    });
}

document.querySelector("form").addEventListener("submit", async (e) => {
    e.preventDefault();

    const data = {
        supplier_id: document.getElementById("supplier_id").value,
        name: document.getElementById("name").value,
        phone: document.getElementById("phone").value,
        email: document.getElementById("email").value,
        address: document.getElementById("address").value
    };

    try {
        const res = await fetch(editId ? `/api/suppliers/${editId}` : "/api/suppliers", {
            method: editId ? "PUT" : "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data)
        });
        if (!res.ok) {
            throw new Error(`Could not ${editId ? "update" : "add"} supplier (${res.status})`);
        }

        alert(editId ? "Supplier Updated" : "Supplier Added");
        editId = null;
        document.querySelector("form").reset();
        await loadSuppliers();
    } catch (error) {
        alert(error.message);
    }
});

function editSupplier(id, supplier_id, name, phone, email, address) {
    editId = id;
    document.getElementById("supplier_id").value = supplier_id;
    document.getElementById("name").value = name;
    document.getElementById("phone").value = phone;
    document.getElementById("email").value = email;
    document.getElementById("address").value = address;
}

async function deleteSupplier(id) {
    if (!confirm("Delete this supplier?")) return;

    const res = await fetch(`/api/suppliers/${id}`, { method: "DELETE" });
    if (!res.ok) {
        throw new Error(`Could not delete supplier (${res.status})`);
    }
    await loadSuppliers();
}

async function deleteSelected() {
    const checkboxes = document.querySelectorAll(".rowCheckbox:checked");
    if (checkboxes.length === 0) {
        alert("Please select suppliers to delete");
        return;
    }
    if (!confirm("Delete selected suppliers?")) return;

    for (const checkbox of checkboxes) {
        const res = await fetch(`/api/suppliers/${checkbox.value}`, { method: "DELETE" });
        if (!res.ok) {
            throw new Error(`Could not delete supplier (${res.status})`);
        }
    }

    alert("Selected suppliers deleted");
    await loadSuppliers();
}

loadSuppliers();
