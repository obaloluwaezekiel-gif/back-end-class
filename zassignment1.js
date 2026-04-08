// Assignment: Simple Online Bookstore
let customerName = "Suzan"
let customerAge = "24"
let bookTitle = ["Textbook", "Notebook", "Handbook"]
let bookPrice = {Textbook:15000, Notebook:10000, Handbook:5000}
let Textbook = 3500
let Notebook = 2000
let Handbook = 1000
const quantity = 3
let isStudent = true;

// Task 2

const totalPrice = (Textbook+Notebook+Handbook)
//console.log(totalPrice)

// Task 3

let isCustomerAnAdult = customerAge > 18
//console.log(isCustomerAnAdult)
//console.log(p)
let BuyingMoreThan3books = quantity > 3
//console.log (r)
let isBookPrice5000 = totalPrice === 5000
//console.log(s)

//Task 4

const customerOrder = {customerName, bookTitle, quantity, totalPrice}


// Task 5

const display = {customerName, totalPrice, bookTitle, isCustomerAnAdult, BuyingMoreThan3books, isBookPrice5000 }
console.log(display)