let editId = null;

async function loadinstock() {
    const res = await fetch('/api/instock');
    if (!res.ok) {
        throw new Error(`Could not load In Stock records (${res.status})`);
    }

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

document.querySelector("form").addEventListener("submit", async (e) => {
    e.preventDefault();

    const data = {
        po_id: document.querySelector("input[placeholder='Enter PO ID']").value,
        supplier_id: document.querySelector("input[placeholder='Enter Supplier ID']").value,
        receive_date: document.getElementById("receive_date").value,
        received_by: document.querySelector("input[placeholder='Received By']").value
    };

    try {
        const res = await fetch(editId ? `/api/instock/${editId}` : "/api/instock", {
            method: editId ? "PUT" : "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data)
        });
        if (!res.ok) {
            throw new Error(`Could not ${editId ? "update" : "add"} In Stock record (${res.status})`);
        }

        alert(editId ? "Instock Updated!" : "Instock Added!");
        editId = null;
        document.querySelector("form").reset();
        await loadinstock();
    } catch (error) {
        alert(error.message);
    }
});

function editInstock(id, po_id, supplier_id, receive_date, received_by) {
    editId = id;
    document.querySelector("input[placeholder='Enter PO ID']").value = po_id;
    document.querySelector("input[placeholder='Enter Supplier ID']").value = supplier_id;
    document.getElementById("receive_date").value = receive_date ? receive_date.substring(0, 10) : "";
    document.querySelector("input[placeholder='Received By']").value = received_by || "";
}

async function deleteInstock(id) {
    if (!confirm("Delete this instock?")) return;

    const res = await fetch(`/api/instock/${id}`, { method: "DELETE" });
    if (!res.ok) {
        throw new Error(`Could not delete In Stock record (${res.status})`);
    }
    await loadinstock();
}

function searchInstock() {
    const searchValue = document.getElementById("searchInput").value.toLowerCase();
    document.querySelectorAll("tbody tr").forEach(row => {
        row.style.display = row.innerText.toLowerCase().includes(searchValue) ? "" : "none";
    });
}

async function deleteSelected() {
    const checkboxes = document.querySelectorAll(".rowCheckbox:checked");
    if (checkboxes.length === 0) {
        alert("Please select instock to delete");
        return;
    }
    if (!confirm("Delete selected instock?")) return;

    for (const checkbox of checkboxes) {
        const res = await fetch(`/api/instock/${checkbox.value}`, { method: "DELETE" });
        if (!res.ok) {
            throw new Error(`Could not delete In Stock record (${res.status})`);
        }
    }

    alert("Selected items deleted");
    await loadinstock();
}

loadinstock();
