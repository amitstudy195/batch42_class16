interface User {
    name:string,
    age:number,
    isEmployee:boolean
}

let user:User= {
    name:"Amit",
    age:25,
    isEmployee:false
}
console.log(user);

// Create a tuple to store:

// Username

// Age

// Print both values.

//  Expected Output:
let student:[string, number] = ["Amit", 25]
console.log(student);

// Create an interface for Product:

// id

// price

// Create a function to calculate total price of products.
// interface Product {
//     prices:number[]
// }

function calculate(prices:number[]):number{
     let total = 0;
     for(let price of prices){
        total += price
     }
      return total
}
console.log(calculate([100,200]));


