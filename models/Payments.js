const mongoose = require('mongoose');

const PaymentSchema = new mongoose.Schema({
    
//    _id:String,
    order_id:String,
    payment_type:String,
    amount:Number,
    payment_date:Date,
    
    


});
module.exports=mongoose.model('Payments',PaymentSchema,'Payments');