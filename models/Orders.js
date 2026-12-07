const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
    Product: String,
    order_id: String,
    customer_id: String,
    order_date: Date,
    total_amount: Number
}, { timestamps: true });
module.exports=mongoose.model('Orders',orderSchema,'Orders');