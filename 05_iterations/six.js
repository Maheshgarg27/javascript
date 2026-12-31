const coding=["js","python","c++","C"]
const values =coding.forEach((item)=>{
    // console.log(item)
    // return item
})

console.log(values)// return undefined .. 


// filter operation
const mynums=[1,2,3,4,5,6,7,8]
const newnum = mynums.filter((item)=>{
    // console.log(item >4) //will tell weither true or false
    return item>4
})

console.log(newnum) // gives 5,6,7,8

//doing the same thing via forEach
const newnums=[]
mynums.forEach((item)=>{
    if(item>4) newnums.push(item)
})
console.log(newnums)
