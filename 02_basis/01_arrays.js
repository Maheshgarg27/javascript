// array
const myarr =[0,1,2,3,4,true,"mahesh"] // we can include different data types too
console.log(myarr[6][0])// m
// shallow copy -  share same refrence (heap)
//deep copy - share different refrence 
//in js array create shallow copy 
// print myarr in console inspect ( you will get many features)

//+++++++++++ Array Methos++++++++++
myarr.push(6)
myarr.push(7)
myarr.pop()//remove last value
console.log(myarr)
myarr.unshift(9) // to add value in starting, but it is time consuming as it have to shift all values 
console.log(myarr)
myarr.shift()// remove first value
console.log(myarr)
console.log(myarr.includes(9))//is it include 9 yes or no ..
myarr.indexOf(3)// give index of 3.. if not exist give -1 

const newarr = myarr.join()
console.log(newarr)//convert the array in string 

//*******  slice splice****************
//slice (1,3) = include index 1,2 and just copy from array
//splice (1,3)=  include index 1,2,3 and cut from array
const newone =[0,1,2,3]
console.log("A "+ newone)
const slicenewone = newone.slice(1,3)
console.log(slicenewone)
console.log("B "+ newone)
const splicenewone = newone.splice(1,3)
console.log(splicenewone)
console.log("C "+ newone)

// console.log()