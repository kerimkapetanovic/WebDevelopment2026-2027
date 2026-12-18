function getUser(callback) {
    setTimeout(() => {
        callback({ id: 1, name: "John" });
    }, 1000);
}

function getOrders(userId, callback) {
    setTimeout(() => {
        callback([
            { id: 101, userId: userId }
        ]);
    }, 1000);
}

function getOrderDetails(orderId, callback) {
    setTimeout(() => {
        callback({
            orderId: orderId,
            product: "Laptop"
        });
    }, 1000);
}

// Nested callbacks
getUser(user => {
    console.log("User:", user);

    getOrders(user.id, orders => {
        console.log("Orders:", orders);

        getOrderDetails(orders[0].id, details => {
            console.log("Details:", details);
        });
    });
});