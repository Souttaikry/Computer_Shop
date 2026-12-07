async function Loadingform(){
    
    const response = await fetch('/api/stats/getTotalCustomers');
    const data = await response.json();
    const customerName = document.getElementById('customer-count');
    if (customerName) {
        customerName.innerText = data.total;
    }

    const responseinstock = await fetch('/api/stats/getTotalInStock');
    const datainstock = await responseinstock.json();
    const inStockName = document.getElementById('instock-count');
    if (inStockName) {
        inStockName.innerText = datainstock.total3;
    }

    const responseorders = await fetch('/api/stats/getTotalOrders');
    const dataorders = await responseorders.json();

    const ordersName = document.getElementById('orders-count');
    if (ordersName) {
         ordersName.innerText = dataorders.total1;
    }

    const responsepayments = await fetch('/api/stats/getTotalPayments');
    const datapayments = await responsepayments.json();
    const paymentsName = document.getElementById('payments-count');
    if (paymentsName) {
        paymentsName.innerText = datapayments.total2;
    }
}

window .onload =() => {
    Loadingform();
};
