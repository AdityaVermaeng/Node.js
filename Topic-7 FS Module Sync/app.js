
const fs=require("fs");
/**
 * !fs.readFileSync()
 *
**/

console.log("start");


const data=fs.readFileSync("demo.txt","utf-8");
console.log("data:",data);


console.log("End")

