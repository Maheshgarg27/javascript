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
