//interface is used to define the shape of an object

// let user1:{name:string, age:number}={
//     name:"rama";
//     age:27
// }

// let user2:{name:string, age:number} ={
//     name:"shiva",
//     age:28
// }
// console.log(user1);
// console.log(user2);

// with interface..one structure and reuse

interface User {
    name:string,
    age:number
}

let user1:User = {
    name:"rama",
    age:27
}

let user2:User ={
    name:"shiva",
    age:28
}
console.log(user1);
console.log(user2);

// function without interface

// function register(user:{
//     name:string,
//     email:string,
// }){

//     console.log("registered user is:", user.name);
// }

// register({
//     name:"amit",
//     email:"amit@gmail.com"
// })

// with interface 
interface RegisterUser{
    name:string,
    email:string
}

function register(user:RegisterUser){
    console.log("registered user is ", user.name);
    
}
register({
    name:"amit",
    email:"amit@gmail.com"
})

//flipkart page
interface Product {
    id:number,
    name:string,
    price:number,
    inStock:boolean
}

let cart:Product[] =[];

cart.push({
    id:1,
    name:"Laptop",
    price:60000,
    inStock:true
})
cart.push({
    id:2,
    name:"mobiles",
    price:10000,
    inStock:true
})
console.log(cart);
