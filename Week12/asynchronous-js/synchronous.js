console.log("Start");

function blockingTask() {
    const startTime = Date.now();

    // Block execution for 3 seconds
    while (Date.now() - startTime < 3000) { }

    console.log("Task completed");
}

blockingTask();

console.log("End");