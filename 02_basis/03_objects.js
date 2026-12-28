//singleton = only one object .. (not multilple instances)
//when we declare like literals then singleton will not form

//  object.create- method to create constructior and in this singleton is build=t

//object literals
const mysym = Symbol("key1")

const jsuser={
    "name":"mahesh",
    "sur name": "agrawal",
    [mysym]:"mykey1",
    // mysym:"mykey1",
    age:18,
    email:"maheshgiitbhilai.ac.in",
    isloggedIn:false,
    lastloginday:["monday","tuesday"]
}                                 //declartion of object it contains keys and values

console.log(jsuser.name)// correct but not good
console.log(jsuser["name"])//we can access by both way
// but if in object instead of name:"mahesh" we have writtne "name":"mahesh" , then we can access by both ways
//if and only if key isnt separated by space..like full name 
console.log(jsuser["sur name"])


// we cant use symbol like that mysym="mykey1".. it will treat mysym as a string only , to make it a symbol add square brackets [mysym]
// console.log(typeof jsuser.mysym)// string previously 
console.log(jsuser[mysym])//mykey1

jsuser.email="newone.com"
// Object.freeze(jsuser) //after that we cant change any value
jsuser.email ="change.com"
// console.log(jsuser)  // here see the output  symbol(key1): 'mykey1'

jsuser.greeting = function(){
    console.log("hello jsuser")
}



console.log(jsuser.greeting()) // it wont work if we have freezed the js user 
// it will return hello user
console.log(jsuser.greeting) // it will give [function(anonymous)]

jsuser.greetingtwo = function(){
    console.log(`hello ${jsuser.name}`) // here both works this.name , jsuer.name  , but `` are mandatory to use instead " "
}
console.log(jsuser.greetingtwo())