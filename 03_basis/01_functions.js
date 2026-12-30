function myname() {
    console.log("mahesh")
}
//   another way

 const mynamee =function(){
     console.log("mahesh")
  }

  
// myname  it is refrence , myname() it is execution
myname()

function add(num1,num2){ // no need to give datatype , these num1,num2 parameters 
    return num1+num2 
    //or  console.log(num1+num2) but with this we cant store the value in result
}
console.log(add(1,2)) // these 1,2 are arguments
console.log(add(1,"2")) //12
console.log(add(1,"a")) //1a
console.log(add(1,null)) //1
const result = add(1,3)
console.log("result" ,result)

function loginusermessage(username){// or to give default value :  username ="you"
    if(username==undefined){ // or if(!username)
        return console.log("please enter username")
    }
     return `${username} just logged in`
}

console.log(loginusermessage("mahesh")) // undefined just logged in ( if we didnt pass anything) so we added if statement


function calculatecartprice(num1){
  return num1
}
console.log(calculatecartprice(200,400,500)) // it just give output as 200 but what about 400,500, so instead num1 use ...num1

function price(...num1){ // if it was num1,num2, ...num3 => it means give first val to num1 , second to num2 and all other to num3 
    return num1
}
console.log(price(200,400,500)) 

const user= { // how to pass object to function 
    username:"mahesh",
    price:199

}

function handleobject(anyobject){
    console.log(`username is ${anyobject.username} and price is ${anyobject.price}`)  
    //but user have .username and .price too , these things will automatically check in typescript

} 
handleobject(user) 
handleobject({username:"Krishna" ,price:"free"}) // so we can directly pass the object here

//now we will pass array 

const mynewarr =[ 200,400,500,600]
function returnsecondvalue (getarray){
       return getarray[1]

}
console.log(returnsecondvalue(mynewarr))
console.log(returnsecondvalue([200,300,400]))