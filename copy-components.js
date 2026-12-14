const fs = require("fs");

fs.cpSync("components", "dist/components", {
    recursive: true
});

fs.cpSync("images", "dist/images", {
    recursive: true
});

console.log("Components and images copied successfully!");