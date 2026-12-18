function getUser(userId) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (userId <= 0) {
                reject(new Error("Invalid user ID"));
                return;
            }

            resolve({ id: userId, name: "John" });
        }, 1000);
    });
}

function getOrders(userId) {
    return new Promise(resolve => {
        setTimeout(() => {
            resolve([
                { id: 101, userId: userId }
            ]);
        }, 1000);
    });
}

function getOrderDetails(orderId) {
    return new Promise(resolve => {
        setTimeout(() => {
            resolve({
                orderId: orderId,
                product: "Laptop"
            });
        }, 1000);
    });
}

// Promise chaining
getUser(1)
    .then(user => {
        console.log("User:", user);
        return getOrders(user.id);
    })
    .then(orders => {
        console.log("Orders:", orders);
        return getOrderDetails(orders[0].id);
    })
    .then(details => {
        console.log("Details:", details);
    })
    .catch(error => {
        console.log("Error:", error.message);
    })
    .finally(() => {
        console.log("Operation finished");
    });