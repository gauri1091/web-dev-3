//crud
//async
// --->call back based method
// --> promises based method


import fs from 'fs'

fs.writeFileSync("notes.txt", "helllo world")

const data = fs.readFileSync("notes.txt", "utf8")
console.log