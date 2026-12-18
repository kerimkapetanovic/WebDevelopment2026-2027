import fs from "node:fs";
import { readFile } from "node:fs/promises";

const filePath = new URL("./message.txt", import.meta.url);

// 1. Synchronous file reading
console.log("Synchronous reading:");

const content = fs.readFileSync(filePath, "utf8");

console.log(content);


// 2. Asynchronous file reading with callback
fs.readFile(filePath, "utf8", (error, data) => {
    if (error) {
        console.log(error.message);
        return;
    }

    console.log("Callback result:");
    console.log(data);
});


// 3. Asynchronous file reading with async/await
async function readMessage() {
    try {
        const data = await readFile(filePath, "utf8");

        console.log("Async/await result:");
        console.log(data);
    } catch (error) {
        console.log(error.message);
    }
}

readMessage();

console.log("Main program finished");