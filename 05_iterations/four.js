const myobject ={
    js:'javascript',
    cpp:'c++',
    rb:'ruby'
}

//forin loop 
for(const key in myobject){
    console.log(key,myobject[key])
}

const myarr =[2,3,4,4,5]
for(const key of myarr){
console.log(key) // key give values
}

for(const key in myarr){
console.log(key,myarr[key]) // key give index
}

const map =new Map()
map.set('IN',"India") //key,value
map.set('USA',"america") //key,value

for(const key in map){
    console.log(map[key]) // gives nothing as map isnt iteratable   
}