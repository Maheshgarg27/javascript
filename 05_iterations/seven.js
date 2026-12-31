const mynums  = [ 2,3,4,5,6,6,7,8,8]

const newnums= mynums.map((item)=>{
    // return item>3 // returns false true
    return item +10
})
console.log(newnums)
// const newnums= mynums.filter((item)=>{ // it will return the numbers only it cant modify it just filter
//     return item+10
// })
// console.log(newnums) 

const num =mynums.map((item)=>item*10) .map((item=>item+1)) // for second map item will not be 2,3 .. it will be 20, 30 ..
console.log(num)
const num2 =mynums.map((item)=>item*10) .map((item=>item+1)).filter((item)=>item>50) // for second map item will not be 2,3 .. it will be 20, 30 ..
console.log(num2)

