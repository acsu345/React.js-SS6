interface IAnimal{
    name: string
    age : number
    category: string
    
    sound():string;
    getDetails(): string;
    move():void
    feed(): void;
}

abstract class Animal implements IAnimal{
    name: string;
    age: number;
    category: string;
    foodType :string;
    constructor(name:string, age:number, category:string, foodType:string){
        this.name = name;
        this.age = age;
        this.category = category;
        this. foodType = foodType;
    }

    getDetails(): string {
        return `Name ${this.name}, Age: ${this.age}, Category: ${this.category}, Food types: ${this.foodType}`
    }

    abstract sound():string;

    abstract move():void

    abstract feed():void
}

class Mammal extends Animal{
    private furColor : string;
    constructor(name: string, age:number,  furColor: string){
        super(name, age, "Mammal", "Mammal foodTypes");
        this.furColor = furColor;
    }
    sound(): string {
        return `Mammal sound`
    }
    move(): void {
        console.log("Lạch cạch");
        
    }
    feed(): void {
        throw new Error("Method not implemented.");
    }
    get getFurColor(){
        return this.furColor
    }
    set setFurColor(furColor :string){
        this.furColor = furColor
    }
}
class Bird extends Animal{
    wingSpan: number;
    constructor(name: string, age:number, wingSpan: number){
        super(name, age, "Bird", "Bird food types");
        this.wingSpan = wingSpan;
    }
    sound(): string {
     return `Bird sound`   
    }
    move(): void {
        console.log("Flying....");
    }
    feed(): void {
        throw new Error("Method not implemented.");
    }
    
}
class Reptile extends Animal{
    venomous: boolean;
    constructor(name: string, age:number,  venomous: boolean){
        super(name, age, "Reptile" , "Reptile food types");
        this.venomous = venomous;
    }
    sound(): string {
     return `Reptile sound`   
    }
    move(): void {
        console.log("Đang bò");
        
    }
    feed(): void {
        throw new Error("Method not implemented.");
    }
}

const animals: Animal[] = [
    new Mammal("lion", 10, "brown"),
    new Bird("Parrot", 4, 14),
    new Reptile("Lizard", 5, false)
];
animals.forEach((animal) => {
    console.log(animal.getDetails());
    console.log(animal.move());
    console.log(animal.sound());
})