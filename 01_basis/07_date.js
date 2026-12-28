//dates
let mydate = new Date()
console.log(mydate)
console.log(mydate.toString())
console.log(mydate.toDateString())
console.log(mydate.toISOString())
console.log(mydate.toJSON())
console.log(mydate.toLocaleString())

console.log(typeof mydate) //object
console.log(typeof Date) //function

let mynewdate = new Date(2023,0,23)// we can enter teh syntax we want month will start with 1 if we write "2023-01-14"
console.log(mynewdate.toDateString()) // month start with 0 in js

console.log(Date.now()) // gives value in millisecond from 1 jan 1970 
console.log(mynewdate.getTime())// give the new date time in millisecond


//.getMonth() + 1  , .getDay(), 
// `${newdate.getDay()}` .. 


