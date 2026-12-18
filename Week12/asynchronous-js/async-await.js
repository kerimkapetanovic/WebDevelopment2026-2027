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

// Async/await
async function main() {
    try {
        const user = await getUser(1);
        console.log("User:", user);

        const orders = await getOrders(user.id);
        console.log("Orders:", orders);

        const details = await getOrderDetails(orders[0].id);
        console.log("Details:", details);

    } catch (error) {
        console.log("Error:", error.message);

    } finally {
        console.log("Operation finished");
    }
}

main();