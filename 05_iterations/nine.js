// reduce
const mynum =[2,3,4,5]
// const initialvalue

const total = mynum.reduce(function(accumulator,currentvalue){
    console.log(accumulator)
    return accumulator+currentvalue
},0  /*value of accumulator in starting*/)
console.log(total)

//in arrow function

const mytotal= mynum.reduce((acc,currval)=>{
    return acc+currval
},0)
console.log(mytotal)

// shoppingcart.reduce((acc,item)=>acc+item.price,0)