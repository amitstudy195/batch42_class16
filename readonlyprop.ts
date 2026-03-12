// readonly properties cannot after initialization
//id, configuration, security data


interface UIDAI {
   readonly id:number,
    name:string
}
let Amitaadhar:UIDAI={
    id:847467334477,
    name:"amit"
}
//Amitaadhar.id = 74672887638; //we cant we have added readonly
console.log(Amitaadhar);

interface AppConfig{
    readonly appName:string,
    category:string
}
let flipkart:AppConfig={
    appName:"flipkart",
    category:"shopping site"
}
//flipkart.appName = "amazon"
console.log(flipkart);
