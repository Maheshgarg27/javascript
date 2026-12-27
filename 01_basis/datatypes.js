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
