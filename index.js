console.log("Server file loaded");
const express = require('express');
const mongoose = require('mongoose');
const Customer = require('./models/Customers');
const Instock = require('./models/Instock');
const ItemOrders = require('./models/Item_Orders'); 
const Payments = require('./models/Payments');
const Purchase_Orders = require('./models/Purchase_Orders');
const Suppliers = require('./models/Suppliers');
const Orders = require('./models/Orders');
const Product = require('./models/Product');

const path = require('path');
const app = express();

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')
,{index:"false"}));
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'testing.html'));
});
mongoose.connect('mongodb://localhost:27017/Computer_shop');//switch to mongodb 
app.listen(5000, () => {
    console.log('Server is running on port 5000');
});
module.exports = app;

// ===== Dashboard Statistics API =====

app.get('/api/stats/getTotalCustomers', async (req, res) => {
    const count = await Customer.countDocuments();
    res.status(200).json({ total: count });
});

app.get('/api/stats/getTotalInStock', async (req, res) => {
    const count = await Instock.countDocuments();
    res.status(200).json({ total3: count });
});

app.get('/api/stats/getTotalOrders', async (req, res) => {
    const count = await Orders.countDocuments();
    res.status(200).json({ total1: count });
});

app.get('/api/stats/getTotalPayments', async (req, res) => {
    const count = await Payments.countDocuments();
    res.status(200).json({ total2: count });
});


// ================= GET ALL CUSTOMERS =================
app.get('/api/customers', async (req, res) => {
    try {
        const customers = await Customer.find().sort({ createdAt: -1 });
        res.json(customers);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});


// ================= CREATE CUSTOMER =================
// app.post('/api/customers', async (req, res) => {
//     try {
//         const newCustomer = new Customer(req.body);
//         await newCustomer.save();
//         res.status(201).json(newCustomer);
//     } catch (err) {
//         console.log("ERROR:", err.message);
//         res.status(500).json({ error: err.message });
//     }
// });
app.post('/api/customers', async (req, res) => {

    const count = await Customer.countDocuments();

    const newCustomer = new Customer({
        customer_id: count + 1,
        name: req.body.name,
        phone: req.body.phone,
        address: req.body.address
    });

    await newCustomer.save();

    res.json(newCustomer);

});


// ================= UPDATE CUSTOMER =================
app.put('/api/customers/:id', async (req, res) => {
    try {
        const updatedCustomer = await Customer.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );

        res.json(updatedCustomer);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});


// ================= DELETE CUSTOMER =================
app.delete('/api/customers/:id', async (req, res) => {
    try {
        await Customer.findByIdAndDelete(req.params.id);
        res.json({ message: "Customer deleted" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});


// ================= GET ALL instock =================
app.get('/api/instock', async (req, res) => {
    try {
        const instock = await Instock.find().sort({ createdAt: -1 });
        res.json(instock);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});


// ================= CREATE instock =================
// app.post('/api/instock', async (req, res) => {
//     try {
//         const newInstock = new Instock(req.body);
//         await newInstock.save();
//         res.status(201).json(newInstock);
//     } catch (err) {
//         console.log("ERROR:", err.message);
//         res.status(500).json({ error: err.message });
//     }
// });

// app.post('/api/instock', async (req, res) => {
//     try {

//         const count = await Instock.countDocuments();

//         const newInstock = new Instock({
//             instock_id: count + 1,
//             po_id: req.body.po_id,
//             supplier_id: req.body.supplier_id,
//             receive_date: req.body.receive_date,
//             received_by: req.body.received_by || ""
//         });

//         await newInstock.save();

//         res.json(newInstock);

//     } catch (err) {
//         console.log("ERROR:", err.message);
//         res.status(500).json({ error: err.message });
//     }
// });



// ================= UPDATE instock =================
app.put('/api/instock/:id', async (req, res) => {
    try {
        const updatedInstock = await Instock.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );

        res.json(updatedInstock);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});


// ================= DELETE instock =================
app.delete('/api/instock/:id', async (req, res) => {
    try {
        await Instock.findByIdAndDelete(req.params.id);
        res.json({ message: "Instock deleted" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});


// ================= GET ALL instock =================
app.get('/api/Item_Orders', async (req, res) => {
    try {
        const itemOrders = await ItemOrders.find().sort({ createdAt: -1 });
        res.json(itemOrders);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});


// ================= CREATE ItemOrders =================
app.post('/api/Item_Orders', async (req, res) => {
    try {
        const newItemOrder = new ItemOrders(req.body);
        await newItemOrder.save();
        res.status(201).json(newItemOrder);
    } catch (err) {
        console.log("ERROR:", err.message);
        res.status(500).json({ error: err.message });
    }
});


// ================= UPDATE ItemOrders =================
app.put('/api/Item_Orders/:id', async (req, res) => {
    try {
        const updatedItemOrder = await ItemOrders.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );

        res.json(updatedItemOrder);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});


// ================= DELETE ItemOrders =================
app.delete('/api/Item_Orders/:id', async (req, res) => {
    try {
        await ItemOrders.findByIdAndDelete(req.params.id);
        res.json({ message: "Item Order deleted" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});


// ================= GET ALL ORDERS =================
app.get('/api/order', async (req, res) => {
    try {

        const orders = await Orders.find().sort({ createdAt: -1 });

        res.json(orders);

    } catch (err) {

        res.status(500).json({ error: err.message });

    }
});


// ================= CREATE ORDER =================
app.post('/api/order', async (req, res) => {
    try {

        const newOrder = new Orders({
            Product: req.body.Product,
            order_id: req.body.order_id,
            customer_id: req.body.customer_id,
            order_date: req.body.order_date,
            total_amount: req.body.total_amount
        });

        await newOrder.save();

        res.status(201).json(newOrder);

    } catch (err) {

        console.log("ERROR:", err.message);

        res.status(500).json({ error: err.message });

    }
});


// ================= UPDATE ORDER =================
app.put('/api/order/:id', async (req, res) => {
    try {

        const updatedOrder = await Orders.findByIdAndUpdate(
            req.params.id,
            {
                Product: req.body.Product,
                order_id: req.body.order_id,
                customer_id: req.body.customer_id,
                order_date: req.body.order_date,
                total_amount: req.body.total_amount
            },
            { new: true }
        );

        res.json(updatedOrder);

    } catch (err) {

        res.status(500).json({ error: err.message });

    }
});


// ================= DELETE ORDER =================
app.delete('/api/order/:id', async (req, res) => {
    try {

        await Orders.findByIdAndDelete(req.params.id);

        res.json({ message: "Order deleted" });

    } catch (err) {

        res.status(500).json({ error: err.message });

    }
});

// ================= DELETE order =================
app.delete('/api/orders/:id', async (req, res) => {
    try {
        await Orders.findByIdAndDelete(req.params.id);
        res.json({ message: "Order deleted" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});


// ================= GET ALL instock =================
app.get('/api/Item_Orders', async (req, res) => {
    try {
        const itemOrders = await ItemOrders.find().sort({ createdAt: -1 });
        res.json(itemOrders);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});


// ================= CREATE instock =================
app.post('/api/Item_Orders', async (req, res) => {
    try {
        const newItemOrder  = new ItemOrders(req.body);
        await newItemOrder.save();
        res.status(201).json(newItemOrder);
    } catch (err) {
        console.log("ERROR:", err.message);
        res.status(500).json({ error: err.message });
    }
});


// ================= UPDATE order =================
app.put('/api/Item_Orders/:id', async (req, res) => {
    try {
        const updatedItemOrder = await ItemOrders.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );

        res.json(updatedItemOrder);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});


// ================= DELETE order =================
app.delete('/api/Item_Orders/:id', async (req, res) => {
    try {
        await Orders.findByIdAndDelete(req.params.id);
        res.json({ message: "Order deleted" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// ================= GET ALL SUPPLIERS =================
app.get('/api/supplier', async (req, res) => {
    try {

        const suppliers = await Supplier.find().sort({ createdAt: -1 });

        res.json(suppliers);

    } catch (err) {

        res.status(500).json({ error: err.message });

    }
});


// ================= CREATE SUPPLIER =================
app.post('/api/supplier', async (req, res) => {
    try {

        const newSupplier = new Supplier({
            supplier_id: req.body.supplier_id,
            name: req.body.name,
            phone: req.body.phone,
            address: req.body.address
        });

        await newSupplier.save();

        res.status(201).json(newSupplier);

    } catch (err) {

        console.log(err);

        res.status(500).json({ error: err.message });

    }
});


// ================= UPDATE SUPPLIER =================
app.put('/api/supplier/:id', async (req, res) => {
    try {

        const updatedSupplier = await Supplier.findByIdAndUpdate(
            req.params.id,
            {
                supplier_id: req.body.supplier_id,
                name: req.body.name,
                phone: req.body.phone,
                address: req.body.address
            },
            { new: true }
        );

        res.json(updatedSupplier);

    } catch (err) {

        res.status(500).json({ error: err.message });

    }
});


// ================= DELETE SUPPLIER =================
app.delete('/api/supplier/:id', async (req, res) => {
    try {

        await Supplier.findByIdAndDelete(req.params.id);

        res.json({ message: "Supplier deleted" });

    } catch (err) {

        res.status(500).json({ error: err.message });

    }
});


// ================= GET ALL PAYMENTS =================
app.get('/api/payment', async (req, res) => {
    try {

        const payments = await Payments.find().sort({ createdAt: -1 });

        res.json(payments);

    } catch (err) {

        res.status(500).json({ error: err.message });

    }
});


// ================= CREATE PAYMENT =================
app.post('/api/payment', async (req, res) => {
    try {

        const newPayment = new Payments({
            order_id: req.body.order_id,
            payment_type: req.body.payment_type,
            amount: req.body.amount,
            payment_date: req.body.payment_date
        });

        await newPayment.save();

        res.status(201).json(newPayment);

    } catch (err) {

        console.log("ERROR:", err.message);

        res.status(500).json({ error: err.message });

    }
});


// ================= UPDATE PAYMENT =================
app.put('/api/payment/:id', async (req, res) => {
    try {

        const updatedPayment = await Payments.findByIdAndUpdate(
            req.params.id,
            {
                order_id: req.body.order_id,
                payment_type: req.body.payment_type,
                amount: req.body.amount,
                payment_date: req.body.payment_date
            },
            { new: true }
        );

        res.json(updatedPayment);

    } catch (err) {

        res.status(500).json({ error: err.message });

    }
});


// ================= DELETE PAYMENT =================
app.delete('/api/payment/:id', async (req, res) => {
    try {

        await Payments.findByIdAndDelete(req.params.id);

        res.json({ message: "Payment deleted" });

    } catch (err) {

        res.status(500).json({ error: err.message });

    }
});

// ================= GET ALL PRODUCTS =================
app.get('/api/Products', async (req, res) => {
    try {
        const products = await Product.find().sort({ createdAt: -1 });
        res.json(products);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});


// ================= CREATE PRODUCT =================
app.post('/api/Products', async (req, res) => {
    try {

        const newProduct = new Product(req.body);
        await newProduct.save();

        res.status(201).json(newProduct);

    } catch (err) {
        console.log("ERROR:", err.message);
        res.status(500).json({ error: err.message });
    }
});


// ================= UPDATE PRODUCT =================
app.put('/api/Products/:id', async (req, res) => {
    try {

        const updatedProduct = await Product.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );

        res.json(updatedProduct);

    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});


// ================= DELETE PRODUCT =================
app.delete('/api/Products/:id', async (req, res) => {
    try {

        await Product.findByIdAndDelete(req.params.id);

        res.json({ message: "Product deleted" });

    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});


// ================= GET ALL =================
app.get('/api/Purchase_Orders', async (req,res)=>{

    try{

        const data = await Purchase_Orders.find().sort({createdAt:-1});
        res.json(data);

    }catch(err){

        res.status(500).json({error:err.message});

    }

});


// ================= CREATE =================
app.post('/api/Purchase_Orders', async (req,res)=>{

    try{

        const newPO = new Purchase_Orders(req.body);
        await newPO.save();

        res.status(201).json(newPO);

    }catch(err){

        res.status(500).json({error:err.message});

    }

});


// ================= UPDATE =================
app.put('/api/Purchase_Orders/:id', async (req,res)=>{

    try{

        const updated = await Purchase_Orders.findByIdAndUpdate(
            req.params.id,
            req.body,
            {new:true}
        );

        res.json(updated);

    }catch(err){

        res.status(500).json({error:err.message});

    }

});


// ================= DELETE =================
app.delete('/api/Purchase_Orders/:id', async (req,res)=>{

    try{

        await Purchase_Orders.findByIdAndDelete(req.params.id);

        res.json({message:"Purchase Order deleted"});

    }catch(err){

        res.status(500).json({error:err.message});

    }

});

// ================= DELETE Supplier =================
app.delete('/api/suppliers/:id', async (req, res) => {
    try {
        await Suppliers.findByIdAndDelete(req.params.id);
        res.json({ message: "Supplier deleted" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});


