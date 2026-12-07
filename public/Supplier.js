let editId = null;


// ================= LOAD SUPPLIERS =================
async function loadSuppliers(){

    const res = await fetch('/api/suppliers');
    const data = await res.json();

    const tbody = document.querySelector("tbody");
    tbody.innerHTML = "";

    data.forEach(s => {

        tbody.insertAdjacentHTML("beforeend", `
        <tr>
            <td><input type="checkbox" class="rowCheckbox" value="${s._id}"></td>
            <td>${s.supplier_id}</td>
            <td>${s.name}</td>
            <td>${s.phone}</td>
            <td>${s.email}</td>
            <td>${s.address}</td>

            <td>
                <button class="btn edit"
                onclick="editSupplier('${s._id}','${s.supplier_id}','${s.name}','${s.phone}','${s.email}','${s.address}')">
                Edit
                </button>

                <button class="btn delete"
                onclick="deleteSupplier('${s._id}')">
                Delete
                </button>
            </td>
        </tr>
        `);

    });

}


// ================= ADD / UPDATE =================
document.addEventListener("DOMContentLoaded", () => {

const form = document.querySelector("form");

form.addEventListener("submit", async (e)=>{

    e.preventDefault();

    const supplier_id = document.getElementById("supplier_id").value;
    const name = document.getElementById("name").value;
    const phone = document.getElementById("phone").value;
    const email = document.getElementById("email").value;
    const address = document.getElementById("address").value;

    const data = { supplier_id, name, phone, email, address };

    if(editId){

        await fetch(`/api/suppliers/${editId}`,{
            method:"PUT",
            headers:{ "Content-Type":"application/json"},
            body: JSON.stringify(data)
        });

        alert("Supplier Updated");
        editId = null;

    }else{

        await fetch('/api/suppliers',{
            method:"POST",
            headers:{ "Content-Type":"application/json"},
            body: JSON.stringify(data)
        });

        alert("Supplier Added");
    }

    form.reset();
    loadSuppliers();

});

loadSuppliers();

});


// ================= EDIT =================
function editSupplier(id, supplier_id, name, phone, email, address){

    editId = id;

    document.getElementById("supplier_id").value = supplier_id;
    document.getElementById("name").value = name;
    document.getElementById("phone").value = phone;
    document.getElementById("email").value = email;
    document.getElementById("address").value = address;

}


// ================= DELETE =================
async function deleteSupplier(id){

    if(confirm("Delete this supplier?")){

        await fetch(`/api/suppliers/${id}`,{
            method:"DELETE"
        });

        loadSuppliers();
    }

}

loadSuppliers();
