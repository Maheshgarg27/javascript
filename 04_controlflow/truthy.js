// truthy and falsy values

//falsy values
 /*  false, 0 , -0, 0n (in bigint)  ,""(empty string),null,undefined,Nan */

//true values
  // truthy values..all other except these falsy
  /* true, "0" , 'false', " " (here space is added , so it is not empty string) ,[] (empty array),{ }(empty object) ,function (){}(empty function)*/

  const user=[]
  if(user.length==0){
    console.log("empty array")
  }

  const object={

  }
  if(Object.keys(object).length == 0){
    console.log("empty object")
  }

  //false==0 ,false == '',0=='' all are true 


  //nullish coalescing operator(??):null undefined 

  let val1;
  val1 =5 ?? 10 
  console.log(val1)
  val2 = null ??10//same as undefined??10
  console.log(val2)
  // so if value is null then assign differen value
  val3= null??10??20 //first come first serve 
  console.log(val3)

  //Terniary operator 
  //condition ? true : false
  const ice= 100
  ice>80 ? console.log("yes more than 80"):console.log("no")