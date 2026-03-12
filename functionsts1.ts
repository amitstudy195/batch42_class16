function add(a:number, b:number){
    return a+b
}

console.log(add(10, 50));

//function with string example

function greet(name:string):string{
    return 'hello' + name;

}
console.log(greet("venkat"));

//function with boolean return
function isAdult(age:number):boolean{
    return age>=18
}
console.log(isAdult(21));

//optional parameter are not required while calling a function
function displayUser(name:string, age?:number):string{
    return age ?`${name} is ${age} years old `:name
}
console.log(displayUser("amit", 25));
console.log(displayUser("venkat"));


//default parameter
function welcome(name:string="Guest"):string{
    return "welcome" + name 
}
console.log(welcome("ram"));
console.log(welcome());

//function with object parameter

//user object type
function userDetails(user:{
    name:string,
    age:number
}):string{
    return `${user.name} is ${user.age} years old`
}
console.log(userDetails({name:"ram", age:27}));

//use the interface in function
//define the structure

interface User{
    name:string,
    email:string
}

//function using inerface
function getUserInfo(user:User):string{
    return `${user.name}-${user.email}`
}
console.log(getUserInfo({name:"venkat", email:"venkat@gmail.com"}));

//arrow function in ts
const multiply = (a:number, b:number):number => {
    return a*b
}
console.log(multiply(5,4))

//function with union type
function printID(id:number | string){
    console.log("ID", id);
    
}
printID(101);
printID("print101")



