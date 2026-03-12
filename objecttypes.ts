//in ts....object types define the structure of the object
// this ensure that object contains the correct properties and data types





let user:{name:string, country:string} = {
    name:"venkat",
    country:"india"
}

user.country = "USA";
console.log(user);

function printUser(user:{name:string}){
    console.log(user.name);
    
}
printUser({name:"venkat"})

let apiData:{id:number, product:string, price:number}= {
    id:1,
    product:"laptop",
    price:50000
}
let totalCart = apiData.price+1000;
console.log(totalCart);
