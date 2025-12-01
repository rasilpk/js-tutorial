
//function declration
//------------------------

// function greet(name){
//     console.log(`my name  is ${name}`)
// }
// greet("rasil")

// function greet(name,age){
//     console.log(`my name is ${name} age is ${age}`)
// }
// greet("rasil",21)

// function sum(a,b){
//     console.log(a+b)
// }
// sum(10,20)
// sum(20,50)
// sum(40,80)

// function sum(a,b,c){
//     console.log(a+b-c)
// }
// sum(12,45,33)

// function sum(a,b){
//     return a+b
// }

// console.log(sum(23,87))


// function sum(a,b){
//     return a+b
// }

// c=sum(23,87)
// console.log(c+10)


//function expression
//-------------------------

// const greet=function(name){
//     console.log(`MY NAME IS ${name}`)
// }
// greet("rasil")

//arrow function shorter syntax 
//-------------------------------


// const greet=(name) =>`my name is ${name}`
// console.log(greet("rasil"))

// const sum=(a,b) =>`${a-b}`
// console.log(sum(12,45))
// console.log(sum(100,45))

//default parameter
//---------------------

// function greet(name="rasil"){
//     console.log(`my name is ${name}` )
// }
// greet("nikhil")
   

//reduce
//------
// function sum(...numbers){
//     return numbers.reduce((a,b)=>a+b,0) 
// }
// console.log(sum(1,3,4,4,3))

//map
//-------
// function sum(...numbers){
//     return numbers.map(a=>a**2) 
// }
// console.log(sum(1,3,4,4,3))

//filter
//---------
// function sum(...numbers){
//     return numbers.filter(a=>a%2!=0) 
// }
// console.log(sum(1,3,4,4,3,8,5,10))

// function sum(...numbers){
//     return numbers.filter(a=>a%2==0) 
// }
// console.log(sum(1,3,4,4,3,8,5,10))