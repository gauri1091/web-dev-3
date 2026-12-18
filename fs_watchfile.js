const fs = require('fs')

fs.watchFile("info.txt", (curr, prev)=>{
    console.log("curr:", curr);
    console.log("prev:", prev);
}) 