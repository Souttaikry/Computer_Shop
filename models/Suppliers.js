const mongoose = require('mongoose');

const supplierSchema = new mongoose.Schema({
    supplier_id: String,
    name: String,
    phone: String,
    email: String,
    address: String
}, { timestamps: true });
module.exports=mongoose.model('Suppliers',supplierSchema,'Suppliers');