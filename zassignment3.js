// Section A: forEach
// Number 1

const numbers = [2, 4, 6, 8, 10]
let multiplyNumber = numbers.forEach(function(figure){
    console.log(figure*2)
})

// Number 2

const names = ["Esther", "John", "Ada", "Mike"]
let printName = names.forEach(function(name){
    console.log("Hello " +name +"!")
})


// Section B: map()

// Question 1

const str = [1, 2, 3, 4, 5]
let squaredNumber = str.map(x => x **2)
console.log(squaredNumber)

// Question 2

const costPrice = [100, 200, 300]
let discountPrice = costPrice.map(x => x *(1 - 10/100))
console.log(discountPrice)

//Section C: filter()

//Number 1

const figure = [5, 12, 8, 20, 3]
let greaterNumber = figure.filter(x => x > 10)
console.log(greaterNumber) 

//Number 2

const ages = [15, 22, 17, 30, 18]
let eligibleAge = ages.filter(function(age){
    return age >= 18
})
console.log(eligibleAge)

//Number 3

let num = [10, 15, 20, 25, 30]
let filterNumber = num.filter(function(digit){
    return digit > 20
})
console.log(filterNumber)

let doubleDigit = filterNumber.map(x => x*2)
console.log(doubleDigit)

                  // Thanks