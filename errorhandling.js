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