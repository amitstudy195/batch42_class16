// type alias is used to create a custom name for the type...type helps us to define the structure of the data.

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


type User = {
    name:string,
    age:number,
    productId:number|string
}
let user1: User = {
    name:"rama",
    age:27,
    productId:9876
}
let user2: User = {
    name:"shiva",
    age:37,
    productId:"d8488hee8e"
}
console.log(user1);
console.log(user2);

// intersection 
type Product = {
    name:string,
    price:number
}
type FestivalOffer = {
    offerPrice:number
}
type Pongal = Product & FestivalOffer;

let LG:Pongal = {
    name:"LG AC",
    price:55000,
    offerPrice:45000
}
console.log(LG);

type Theme ="light"|"dark"|"auto";

let currentTheme:Theme="dark";
console.log(currentTheme);

let preTheme:Theme="light";
console.log(preTheme);

