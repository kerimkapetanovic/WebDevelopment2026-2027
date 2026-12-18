// Synchronous callback
function calculate(a, b, callback) {
    return callback(a, b);
}

const result = calculate(5, 3, (a, b) => a + b);

console.log("Result:", result);


// Asynchronous callback
function getUser(userId, callback) {
    setTimeout(() => {
        if (userId <= 0) {
            callback(new Error("Invalid user ID"), null);
            return;
        }

        const user = {
            id: userId,
            name: "John Smith"
        };

        callback(null, user);
    }, 2000);
}

// Error-first callback
getUser(1, (error, user) => {
    if (error) {
        console.log("Error:", error.message);
        return;
    }

    console.log("User:", user);
});