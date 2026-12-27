console.log(2>1) // true
//problem come if we dont compare same data type
console.log("2">1) // ture
console.log("2">1) // true .. it automatically convert the data types

console.log(null>0) //false
console.log(null==0)//false
console.log(null>=0)//true ..">" convert null into zero or nan ..so we cant say anything about this ..  but  ==  doesnt 
// undefined give false for every situation  =0,>0,<0 ..

// === it check data type too "2" ==2 true but "2" === 2 is false



