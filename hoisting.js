// function greet(){
//     var a =10
// }
// console.log(a)


//higher order function

function applyop(a,b,operation){
  return operation(a,b)
}
const minus=(x,y)=>x-y;
const add=(x,y)=>x+y;
const multiply=(x,y)=>x*y;
console.log(applyop(2,6,add))
console.log(applyop(6,4,minus))
console.log(applyop(6,4,multiply))



