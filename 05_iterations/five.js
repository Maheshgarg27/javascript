//for each

const coding =["js" ,"python","cpp","c"]

coding.forEach(function /*name*/ (item) {
    console.log(item)
}  ) // we didnt give name of function as it is callback  and in ( )  we can give want we wanna call value of these arrays

coding.forEach( (item)=>{}) //via arrow function

//
function printme(item){
    console.log(item)
}

coding.forEach(printme) // here we give the refrence of the print me function 

coding.forEach((item,index,arr)=>{
console.log(item,index,arr) //so in foreach order is this item, index,arr
})
//so via for each we can use array of object very well

const mycode=[
    {
        languagename:"javascript",
        filename:"js"
    },
    {
        languagename:"python",
        filename:"py"
    },
    {
        languagename:"cpp",
        filename:"cpp"
    }
]

mycode.forEach((item)=>{
    console.log(item.languagename)
})