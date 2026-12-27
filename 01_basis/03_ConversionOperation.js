let score ="33"
// let score =33 -- numver
console.log(typeof score)// sometime its hard to know whether its string on number 
console.log(typeof (score))//anohter way

let valueInnumber= Number(score)
console.log(typeof valueInnumber) //converted in number but what if score ="33abc" then also it convert in nubmer

score ="33abc"

value =Number(score)
console.log(typeof value) //number
console.log(value) //NaN ..thats why we use typescript 
 
//if score = null then it gives output as , number  ,0 then it can give error to oru program .. as may be we werer using 0 too
// if socre = undefined => number ,undefined
// if score = true => number , 1 
// if score = "abc" =>number , nan


let isLoggedIn =1 // if isloggedin = ""  o/p =false ;  if isloggedin= "mahesh" o/p= true 
let booleanIsloggedin =Boolean(isLoggedIn)
console.log(booleanIsloggedin) //true

// *******************Operations********************
console.log(2+2)// you can perform such operation here

console.log(1+"2") //12
console.log("1"+2+2 )//122
console.log(1+2+"2") //32

//it depends on the value type which come first.
console.log(3+4*5%3) //not good thing to write code 
console.log(true)//true
console.log(+true) //1
console.log(+"")//0


let num1 ,num2,num3
num1=num2=num3=4 // correct but not good
console.table([num1,num2,num3]) 


let x=3
let y=++x 
let a=3
let b=a++
console.table([a,b,x,y]) // 4 3 4 4

 x=3
 y=1+x 
 a=3
 b=a+1
console.table([a,b,x,y]) // 3 4 3 4 
