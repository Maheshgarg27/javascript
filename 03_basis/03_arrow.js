//arrow function dont have "this"
const user ={
    username:"mahesh",
    prince:199,
    welcomemessage : function(){
        console.log(`${this.username } welcome to website`)// you can use user.username
        // console.log(this) // it tells about current context
    }

}
user.welcomemessage()
user.username="sam"
user.welcomemessage()
console.log(this) // it give empty coz currently we dont have global context
// in inspect console it will give window
// global object in browser is windows , as previously js wasnt independent we only able to run in the brwoser so it doesnt return empty{}, it gives window 

function chai(){ // by arrow function const chai= ()=>{ }
    let username ="mahesh"
    console.log(this)// now it will gives a lot of this related to this function 
    console.log(this.username) //undefined , we can use this only in objects not in functions 
}
chai()

const coffee =()=>{
            let username ="mahesh"
            console.log(this) // empty paranthesis 
            console.log(this.username) // undefined 
}
 coffee()

 const addtw =(num1, num2)=>{
    return num1+num2
 }

 console.log(addtw(3,4))

 // another way to use arrow = implicit return , now no need to write return , {}

 const addtwo=(num1,num2)=> num1+num2 // for one line statement, also no need to write return or wrap in ( ), if wrap in { } write return , if wrap in ( ) no need to write return  
 const nme=(num1,num2)=>({username:"mahesh"}) // to retunr object enclose in () is must 
console.log(nme(2,3))

const myarr=[2,5,6]
myarr.forEach( /* function() {} or ()=>() */)
