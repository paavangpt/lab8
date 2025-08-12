const fs = require("fs");

fs.readFile("./data.json", "utf8", (err, data) => {
    if (err) {
        console.log("Some error happened");
    } else {
        console.log("File content is: " + JSON.parse(data));
    }
});

// fs.writeFile("output.txt", "ABCD", (err) => {
//     if (err) {
//         console.log("Some error occured");
//     } else {
//         console.log("File written successfully");
//     }
// });
