//iife= immediately invoked function expressions
(function chai() { // named iife
console.log("db connected")
})();
// chai()// instead this enclose the function in ( ) , and then write ()
// so kai bar global scope k pollution se problem hoti h , so to remove the declaration/pollution of global scope we used iife and to execute the function fastly
// it will invoke but dont know when to stop .. so write  ;  at end
//you can use arrow function also in this

// unamed iife ..below both 

(()=>{   
 console.log("b")
})();

((num1,num2)=>{
    // console.log("b")
    console.log(num1+num2)
}) (3,4);
