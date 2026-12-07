const mongoose = require('mongoose');

const customerSchema = new mongoose.Schema({
    customer_id: String,

    name:String,
    phone:String,
    address:String // ✅ ADD THIS
});
module.exports=mongoose.model('Customers',customerSchema,'Customers');