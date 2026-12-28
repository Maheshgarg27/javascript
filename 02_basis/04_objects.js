// const tinderuser = new Object() // singleton object 
const tinderuser ={} // non singleton object 

tinderuser.id=123
tinderuser.name="mahesh"
tinderuser.isloggedin=false

const regularuser={
    email:"xyz@gmail.com",
    fullname:{ // object inside object
        userfullname:{
            firstname: "mahesh",
            lastname: " agrawal" // again an nested object 
        }
    }
}

console.log(regularuser.fullname.userfullname.firstname)//mahesh

const obj1= {1:"a",2:"b"}
const obj2= {3:"c",4:"d"}
// const obj3= {obj1,obj2}  // it will give object inside object
const obj3={...obj1,...obj2} // if obj2 = 1-c, 2-d ..then in output it gives 1 c 2 d ( rewrite 1 a 2 b) 
console.log(obj3)
//or 
const obj4= Object.assign({},obj1,obj2) // adding {} wont do any thing . it just act as target and obj1 ,obj2 etc act as source..

console.log(obj4)


const user =[
    {
        id:1,
        email:" abc"

    },
    {
        id:2,
        email:" abc"

    },
    {
        id:3,
        email:" abc"

    }
]// array of objects 
console.log(user[0].id)//1

console.log(tinderuser)
console.log(Object.keys(tinderuser)) //give all keys , similarly use Object.values
console.log(Object.entries(tinderuser)) // it make array of key value pair.. 

console.log(tinderuser.hasOwnProperty('isloggedin'))// is this property exist in tinderuser 

// to know all such different features print obj in inspect console  

//************ destructuring**************************
const course ={
    coursename:"js",
    price:999,
    courseinstructor:"Hitesh sir"
}
