async function loadCount(url, elementId, field) {
    const element = document.getElementById(elementId);
    if (!element) return;

    try {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error(`Could not load ${elementId} (${response.status})`);
        }

        const data = await response.json();
        if (!Number.isFinite(data[field])) {
            throw new Error(`Invalid count returned for ${elementId}`);
        }
        element.innerText = data[field];
    } catch (error) {
        console.error(error);
        element.innerText = "—";
    }
}

function Loadingform() {
    return Promise.all([
        loadCount('/api/stats/getTotalCustomers', 'customer-count', 'total'),
        loadCount('/api/stats/getTotalInStock', 'instock-count', 'total3'),
        loadCount('/api/stats/getTotalOrders', 'orders-count', 'total1'),
        loadCount('/api/stats/getTotalPayments', 'payments-count', 'total2')
    ]);
}

window.onload = () => {
    Loadingform();
};