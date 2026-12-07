const mongoose = require('mongoose');

    const ItemOrdersSchema = new mongoose.Schema({

    order_id: String,
    product_id: String,
    quantity: String,
    price: String,
    // instock_id: Number

    });
module.exports=mongoose.model('Item_Orders',ItemOrdersSchema,'Item_Orders');