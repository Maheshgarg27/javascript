// switch(key){
//     case value:
//         break;
//     default:
//         break;
// }

const key =3 
switch(key){ // if no break then it will all code below case aftet match except default, but here it is printing default too 
    case 2:
        console.log("2")
    case 3:
        console.log("3")
        break;
    case 4:
        console.log("4")
         break;
    default:
        console.log("default")
        break;
        
    }
    console.log("hi")