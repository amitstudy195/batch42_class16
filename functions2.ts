//login validation

function validateLogin(email:string, password:string):boolean{
    //check if email and password are entered
    if(email.length>0 && password.length>5){
        return true
    }
    return false 
}

console.log(validateLogin("amit@gamil.com", "1789"));

//password strength
function checkPassword(password:string):string{
    if (password.length<6) {
        return "weak password"
    }
    if (password.length<10) {
        return "medium password"
    }
    return "strong"
}
console.log(checkPassword("Amit@1223"));

//role bases access
type Role = "admin" | "manager"
function canEdit(role:Role):boolean{
    return role === "admin"
}
function canModify(role:Role):boolean{
    return role === "manager"
}
console.log(canEdit("admin"));
console.log(canModify("manager"));


function calCulateTotal(prices:number[]):number{
    let total = 0;
    //for loop
    for(let price of prices){
        total += price
    }
    return total
}
console.log(calCulateTotal([100,200,400,200]));
