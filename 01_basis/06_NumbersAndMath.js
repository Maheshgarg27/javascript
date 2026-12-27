const score = 400
console.log(score) // 400
const balance = new Number(100) //another way to do ... [number:100] , with this we can have extra feature in console (inspect)
console.log(balance)

console.log(balance.toString().length)// we make balance as string
console.log(balance.toFixed(2))// give value upto 2 decimal place 

const hundreds =10000000
console.log(hundreds.toLocaleString('en-IN'))

//*********************************** maths *************************
console.log(Math) //to see in detail print the same in console of inspect
console.log(Math.abs(-4))
console.log(Math.round(4.6))//similarly use ceil, floor

console.log(Math.random()) //between 0 and 1 

const min =10
const max= 20
console.log(Math.floor(Math.random() *(max-min+1))+min )

