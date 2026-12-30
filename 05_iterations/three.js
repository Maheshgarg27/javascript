//for of loop
["","",""] //strings in array
[{},{},{}] //object in array

const arr =[1,2,3,4,5]

for(const i of arr) { //const iterator of object
      console.log(i)
}


//maps = unique values , it hold key values pair..it remember teh order 
const map =new Map()
map.set('IN',"India") //key,value
map.set('USA',"america") //key,value

console.log(map)
for(const key of map){
    console.log(key)
}
for(const [key,value] of map){
    console.log(key,value)
}

//forof dont work on object
// const myobj={
//     'game1':"nfs",
//     'game2':'spiderman'
// }
// for(const [key,value] of myobj){
//     console.log(key,value)
// }

