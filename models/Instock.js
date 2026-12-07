const mongoose = require('mongoose');

const instockSchema = new mongoose.Schema({
    
    // instock_id:{
    //     type:String,
    //     unique:true
    // },

    // po_id:String,
    // supplier_id:String,
    // receive_date:Date,
    // received_by:String
    instock_id: Number,
    po_id: String,
    supplier_id: String,
    receive_date: Date,
    received_by: String

},{timestamps:true});
module.exports = mongoose.model('Instock', instockSchema, 'Instock');