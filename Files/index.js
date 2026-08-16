// // const math = require('./math.js');
// import {add, substract} from './math.js';
// console.log("Hello, World!");
// console.log(process.version);
// console.log(process.platform);
// console.log(add(5, 10));
// console.log(substract(10, 5));
// import fs from "fs";

// fs.writeFileSync("hello.txt", "Hello from Node.js");

// console.log("File created");
import fs from "fs";

const data = fs.readFileSync("hello.txt", "utf-8");

console.log(data);