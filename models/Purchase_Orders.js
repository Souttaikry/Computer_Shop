const mongoose = require('mongoose');

const Purchase_OrderSchema = new mongoose.Schema({

    // _id: String,
    po_id: String,
    supplier_id: String,
    order_date: Date,
    status: String,
    items: String,
    total_cost: Number

},{ timestamps: true });
module.exports=mongoose.model('Purchase_Orders',Purchase_OrderSchema,'Purchase_Orders');