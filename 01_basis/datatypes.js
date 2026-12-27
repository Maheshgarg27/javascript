//primitive(7): call by value
// string ,number ,bool ,null,undefined,symbol,BigInt

const id1 =Symbol('123')
const id2 =Symbol('123')
console.log(id1==id2)
console.log(id1===id2)
console.table([id1,id2])
console.log(typeof id1)


// Refrence ( non primitive):
// arrays, objects,funcitons
const heros =["papa"]
let myobject={
    name :"mahesh",
    age:5,
}

const myfunction =  function(){
console.log("hi");
}
console.log(typeof myfunction)//function


// ****************************memory****************************
//stack( primitive )here we get copy of value , heap( non primitive) -  here we get value by refrence
 //stack
let nameone="mahesh"
let nametwo =nameone

nametwo ="agrawal"
console.table([nameone,nametwo]) //here we change in copy of nameone not in orignial name one
 //heap
let userone ={
    email: "xyz",
    id:12
}

usertwo=userone
usertwo.email ="abc"

console.table([userone,usertwo])// so it changes the original one too that is userone mail id coz here we gave refrence not a copy