const marvel_heros =["ironman","spiderman","thor"]
const dc=["spuerman", "flash" ,"batman"]

const all = marvel_heros.concat(dc)
console.log(all)// here it will merge both arrays in a new array

// marvel_heros.push(dc)
// console.log(marvel_heros)// here array came in already existing array

const allnew = [...marvel_heros,...dc] // (spread operator) it spreads each array and then it will combine in allnew
console.log(allnew)

const another_array=[1,2,3,[4,5,6], 7,[6,7,[4,5]]]
const realarr=another_array.flat(Infinity)//return all new array with all sub array elements 
//Infinity = here we have to give the depts.. in our data it was till depth two if we want to expand all array then write infinity
console.log(realarr)

console.log(Array.isArray("mahesh")) //false 
console.log(Array.from("mahesh")) // ["m","a", "h","e","s","h"] ..it will make array from mahesh
console.log(Array.from({name:"mahesh"})) // it will give the empty array..as it is unable to make key value pair array
//you can use the Array.of(value1,value2,value3)
