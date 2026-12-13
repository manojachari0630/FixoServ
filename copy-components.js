const fs = require("fs");

fs.cpSync("components", "dist/components", {
    recursive: true
});

console.log("Navbar and footer copied successfully!");
