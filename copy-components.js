const fs = require("fs");

fs.cpSync("components", "dist/components", {
    recursive: true
});

fs.cpSync("images", "dist/images", {
    recursive: true
});

console.log("Components and images copied successfully!");


fs.cpSync("js/footer.js", "dist/js/footer.js");

console.log("Footer script copied successfully!");