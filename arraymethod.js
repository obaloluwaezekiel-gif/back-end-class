// Array.length
let array = ["Bisi", "Pemi", "2"]
console.log(array.length)
console.log(array[2])

// Array methods
// foreach: to run a function once without repition

let Attendees = ["Lawrence", "Victor", "Pemi"]

Attendees.forEach(function(Attendees){
    console.log("Welcome, Minister" + Attendees)
})

//Map: used for increase

let mathematicsScore = [90, 80, 60]
let newScore = mathematicsScore.map(x => x+5)
console.log(newScore)

let trueScore = mathematicsScore.map(x => {
    console.log("your new score are")
    return x + 5
})
console.log(trueScore)

let updatedScore = mathematicsScore.map(function(name){
    console.log("your new score are " + (name+5))
    
})


//filter: to bring out condition that are true

let mathScore = [40,50,60,70,80]
let passMark = mathScore.filter(function(score){
    return score >= 50
})
console.log(passMark)

let failed = mathScore.filter(score => {
    return score <= 49
})
console.log(failed)


// Find: return first element

const names = ["Oyetunji Obaloluwa Felix", "Oyetunji Obaloluwa Chibueze", "Oyetunji Obaloluwa Ezekiel", "Oyetunji Obaloluwa Ezekiel"]
let display = names.filter(x => x === "Oyetunji Obaloluwa Ezekiel")
let displayFind = names.find(x => x === "Oyetunji Obaloluwa Ezekiel")
console.log(display)
console.log(displayFind)

// Reduce: slim fit to one value

let productPrice = [2000, 1000, 1500, 500]
let payablePrice = productPrice.reduce(function(startprice, currentprice){
    return startprice + currentprice
}, 0)
console.log(payablePrice)

let grossPayment = productPrice.reduce((startprice, currentprice) => startprice + currentprice, 0)
let addedVat = grossPayment * (1+ 10/100)
console.log(addedVat)

// higher order array method
// Push, Pop, Shift, Unshift

let rainbow = ["Orange", "Yellow", "Green", "Blue", "Indigo"]
console.log(rainbow.push("violet"))
console.log(rainbow.pop())
console.log(rainbow.unshift("Red"))
console.log(rainbow.shift())

rainbow.push("Violet")
console.log(rainbow)

rainbow.pop()
console.log(rainbow)

rainbow.unshift("Red")
console.log(rainbow)

rainbow.shift()
console.log(rainbow)


/*  Class exercise
    Number 1 */

    const number = [1, 2, 3, 4, 5]
    let doubleNumber = number.map(x => x **2)
    console.log(doubleNumber)
    
    // Number 2
    
    const score = [250, 300, 350, 200, 400, 180, 160]
    let greaterScore = score.filter(function(names){
        return names >= 300
    })
    console.log(greaterScore)
    
    // Number 3
    
    const sum = [2000, 3000, 400, 100, 600]
    let sumUp = sum.reduce((initial, sumup) => initial + sumup, 0)
    console.log(sumUp)
    
    // Number 4
    
    const colors = ["blue", "yellow", "red"]
    colors.pop()
    console.log(colors)
    colors.push("green")
    console.log(colors)
    