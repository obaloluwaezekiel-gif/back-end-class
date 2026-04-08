/* Object method
    Accessing an object*/

let myProfile = {
    name: "Obaloluwa",
    favoriteColour: "Blue",
    club: "chelsea"
}
console.log(myProfile.name)
console.log(myProfile["club"])

// Object destructuring

const {favoriteColour} = myProfile
console.log(favoriteColour)

// renaming key

const {favoriteColour : bestColour} = myProfile
console.log(bestColour)
console.log(myProfile)

//Spread: adding key and value to an object

let updatedprofile = {
    ...myProfile,
    city : "Ikire"
}
console.log(updatedprofile)
//console.log(myProfile[key])

// rest


//Iteration over object
//For of

const Profile = {
    name: "Oba",
    city: "Osogbo",
    state: "Osun"
}
for (let key in Profile){
    console.log(key)
    // or
    console.log(Profile[key])
}

try{
    console.log(Object.keys(Profile))
    console.log(Object.values(Profile))
    console.log(Object.entries(Profile))
} catch(error){
    console.log("An error occured " + error.name + " check through")
    console.log("An error occured " + error.message + " check through")
    //console.log("An error occured " + error.stack + " check through")
} finally {
    console.log("I only understand the finally only")
}