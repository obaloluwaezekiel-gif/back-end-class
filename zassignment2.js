// Assignment

// Number 1

const str = "Nigeria is awesome";
console.log(str.substring(0,7));
console.log(str.slice(11));
console.log(str.slice(8, 10));

// Number 2

const names = "John,Jane,Doe";
let nameSplit = names.split(",");
let join = nameSplit.join(" ");
console.log(nameSplit);
console.log(join); 

const path = "/user/home/docs";
let pathSplit = path.split("/");
console.log(pathSplit);
console.log(pathSplit.indexOf("home"));

// Number 3
const email = "user@example.com";
console.log(email.split("@")[0]);
console.log(email.endsWith(".com"));
console.log(email.replace("@", "AT"));