//house...contains many rooms
//a class is a template to create objects with properties and methods

class Building { //blue print
    name:string; //property

    constructor(name:string){
        this.name = name;
    }
    buildingType():void{
        console.log("building type"+this.name);
        
    }
}

const b1 = new Building("Admin building"); //must and should create the object
b1.buildingType()


//constructor is the special method inside the class that runs automatically when the object is created
//a constructor runs automatically when the object is created 
//constructor help to pass the data while creating object


//no classes
const admin1 ={
    adminName:"ram",
    buildingName:"Guvi bulding",
    totalRooms:0,

    addRoom(){
        this.totalRooms++
    },

    showDetails(){
        console.log("admin", this.adminName);
        console.log("building", this.buildingName);
        console.log("rooms", this.totalRooms);
        
        
    }
}
admin1.addRoom();
admin1.showDetails()


const admin2 ={
    adminName:"amit",
    buildingName:"hcl bulding",
    totalRooms:0,

    addRoom(){
        this.totalRooms++
    },

    showDetails(){
        console.log("admin", this.adminName);
        console.log("building", this.buildingName);
        console.log("rooms", this.totalRooms);
        
        
    }
}
admin2.addRoom();
admin2.showDetails()

class BuildingAdmin{
    adminName:string;
    buildingName:string;
    totalRoom:number;

    constructor( adminName:string, buildingName:string, totalRoom:number){
        this.adminName = adminName;
        this.buildingName = buildingName;
        this.totalRoom = totalRoom;
    }
    addRoom(){
        this.totalRoom++
    }
    showDetails(){
        console.log("admin", this.adminName);
        console.log("building", this.buildingName);
        console.log("rooms", this.totalRoom)
        
    }
}

//create the objects
const admin3 = new BuildingAdmin("amit","HOD",100);
const admin4 = new BuildingAdmin("ram","cm",200);

admin3.addRoom();
admin3.showDetails();
admin4.addRoom();
admin4.showDetails();

