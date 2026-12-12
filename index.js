// const bcrypt = require("bcrypt");

// const password = "apple";
// const hash = bcrypt.hashSync(password, 10);

// console.log(hash);

// if(bcrypt.compareSync("apple", hash)) {
//     console.log("Correct password");
// } else {
//     console.log("Error: Incorrect password");
// }

const jwt = require("jsonwebtoken");

const user = { name: "Eve", age: 22 };
const secret = "BpYp63WW_UqYxiy6A9Y&";

const token = jwt.sign(user, secret);

console.log(token);

const decode = jwt.verify(
    "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJuYW1lIjoiRXZlIiwiYWdlIjoyMiwiaWF0IjoxNzk3MDY4Mzg4fQ.ptWSoEIN4Q76L1Xy0e47VJMvKpBu9Q2xgC_x-fdsulI",
    secret
);

console.log(decode);