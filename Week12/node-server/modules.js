import os from "node:os";
import path from "node:path";

// Operating system information
console.log("Platform:", os.platform());
console.log("Architecture:", os.arch());
console.log("CPU cores:", os.cpus().length);

// File path operations
const filePath = path.join("data", "users.json");

console.log("File path:", filePath);
console.log("File extension:", path.extname(filePath));
console.log("File name:", path.basename(filePath));