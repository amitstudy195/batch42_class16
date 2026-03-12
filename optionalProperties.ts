// optional properties allow an object property to be present or absent while creating the object, the optional property is not required.


interface Mobile {
    name:string,
    price?:number
}
let iphone:Mobile={
    name:"iphone 17 pro"
}

let samsung:Mobile={
    name:"samsung latest",
    price:10000
}
console.log(iphone);
console.log(samsung);

interface SignUp{
    username:string,
    email:string,
    phone?:number,
    address?:number
}
let user:SignUp={
    username:"rama",
    email:"ram@gmail.com"
}
console.log(user);

interface Student{
    name:string,
    address:{
        city:string,
        pincode?:number
    }
}
let student:Student={
    name:"sai",
    address:{
        city:"patna"
    }
}
console.log(student);
