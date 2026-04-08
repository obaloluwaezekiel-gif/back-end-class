// Functions

function greet(){
    console.log("Good evening, Alaye")
}

greet()

function soccer (goal){
    console.log("nice pass" +goal)
}

soccer(" Oba")


// Static function used for numbers

function add (){
    x = 3
    y = 4
    return x + y
}

console.log(add())

// Dynamic function

function power( a, b){
    return a * b
}

console.log(power(7,2))


// using Function and conditional statement 

function votersage(number){
    if (number>=18){
        console.log("You are eligible to vote")
    }else {
        console.log("You need to be 18 years of age")
    }    
}

votersage(21)

// Boolean in function
function votingage(figure){
   console.log(figure >= 18)
}

console.log(votingage(21))

// Conditional, function, logical and comparison operators

let username = "Ope"
let password = "0000"
if (username === "Obaloluwa" && password === 1304){
    function Welcome(){
        console.log("Good evening Obaloluwa")
    }
    Welcome()
}else if(username === "Obaloluwa" || password === 1111){
    console.log("Invalid password")
}else if(username === "" || password === 1111){
    console.log("Invalid username and password")
}else{
    console.log("You are not register")
}