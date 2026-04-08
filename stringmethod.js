// String method

let Fruit = "Mango"
function fruitNumber(number){
    console.log("The number is" +number)
} 

fruitNumber( Fruit.length)

// Uppercase and lowercase

let Name = "ObA"
let uppercase = Name.toUpperCase()
let smallletter = Name.toLowerCase()
console.log(uppercase)
console.log(smallletter)

//Trim: to remove white spaces

let text = " Wahala "
let trim = text.trim()
let trimstart = text.trimStart()
let trimend = text.trimEnd()
console.log(trim, trimstart, trimend)


// Real world application

let signupName = "Jolade pemi"
let signinName = " Jolade Pemi"
let typeinName = "Jolade Pemi"
if (typeinName === signupName){
    function greeting(welcome){
        console.log("welcome back" +welcome)
    }
    greeting( typeinName)
}else if(typeinName === signinName){
    console.log("try again")
}
else{
    console.log("invalid login")
}


// index of: to search for the number at which text is in sentence
// include: to ascertain a text in boolean

let password = "oba1304"
let passwordIndex = password.indexOf("3")
let passwordInclude = password.includes("4")
console.log(passwordInclude)
console.log(passwordIndex) 

// Start with and End with

let myProfession ="Engr. Oba GMNSE"
let startCheck = myProfession.startsWith("Engr.")
let endCheck = myProfession.endsWith("GMNSE")
console.log(startCheck, endCheck)


// Slice and Substring: to cut out or extract a piece of strings

let pickNumber = 5
let multiplication = pickNumber * 2
let addition = multiplication + 5
let finalMultiply = addition * 50
let age = 32
let finalSum = finalMultiply + age - 365 + 115
let Year = finalSum.toString().slice(1)
//console.log(Year)

if (pickNumber >= 2 && pickNumber <= 9){
    function result(currentage){
        console.log("You are" + currentage)
    }

    result(Year)
}else{
    console.log("Retry Again Dude")
}


// Masking number

let phoneNumber = "08168326582"
let masking = phoneNumber.slice(0,3)+ '*****' + phoneNumber.slice(-2)
console.log(masking)



let sentence = "Oba is good, Oba is Kind, Oba is Stubborn!"
console.log(sentence.replace("Oba", "Ezekiel"))
console.log(sentence.replaceAll("Oba", "Love"))
console.log(sentence.split(","))

// Practice

let str = "Coding is fun"
console.log(str.substring(0,6))
console.log(str.slice(10,13))
console.log(str.slice(7,9))

const colours = "red, green,blue"
console.log(colours.split(","))
let join = colours.split(",").join(" - ")
console.log(join)

const url = "/api/v1/users"
let split = url.split("/")
console.log(split)
console.log(split.indexOf("v1"))

const email = "test@school.edu"
let emailSplit = email.split("@")
console.log(emailSplit[0])
console.log(email.endsWith(".edu"))
console.log(email.replace("@", "AT"))

//Class Exercise

const msg = " Hello World "

let removalExtraspaces = msg.trim()
console.log(removalExtraspaces)

let startWith = msg.startsWith("Hello")
console.log(startWith)

let endWith = msg.endsWith("World")
console.log(endWith)

let lowerCase = msg.toLowerCase()
console.log(lowerCase)

let posiTion = msg.indexOf("World")
console.log(posiTion)

let rePlace = msg.replace("World", "Nigeria")
console.log (rePlace)

let replaceAll = msg.replaceAll("l", "1")
console.log(replaceAll)

let CharaCters = msg.slice(3,8)
console.log(CharaCters)
