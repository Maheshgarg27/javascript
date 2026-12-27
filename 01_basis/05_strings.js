
const name ="mahesh"
const surname ="agrawal"
// console.log(name+ " "+surname)  //outdated
console.log(`hello ${name} , surname ${surname}`) //so use `` 


const game = new String('pubg') // with this we can access a lot of more feature in console for pubg , 
//  and then pubg will be in key value pairs , 0 =p , 1=u,2=b,3=g
console.log(game[0])
console.log(game.__proto__) //it shows it give emmpty object but it contain a lot of features if you saw in console(inspect)
console.log(game.length)
console.log(game.charAt(2));
const newstring= game.substring(0,2)//pu

newstring.trim()//remove strating and end space

url = " https//abc%20xyz"

console.log(url.replace('%20', '-'))//replace %20 by -
console.log(url.includes('hello')) //true or false

const anotherstring ="i-am-a-boy"
console.log(anotherstring.split('-'))//split on base of - 



