{} //scope 
if(true){   
    let a=10
    const b=20
    var c =30
}
// console.log(a)// .. it says a is not define as out of {}
// console.log(b) //.. b is not define as out of {}
// console.log(c) // it give 30 as it is out of scope still gives output 
// so if using var then it will create a lot of issue as it will modify the one inside {} from outside of {}
 

//global scope here and global scope in inspect console ,both are different 

function one(){
    const username= "mahesh"
    function two(){
        const website ="artyzia"
        console.log(username)
    }
    // console.log(website) // it wont work , two can fetch from one but vice versa isnt true
    two()
}
one()

//+++++++++++++++++++++++interesting++++++++++++++++
console.log(addone(4))

function addone(num){ // in this type .. you can call function before defining that
 return num+1
}

console.log(addtwo(5))
const addtwo = function(num){ // in this you cant call before this 
    return num+2
}

