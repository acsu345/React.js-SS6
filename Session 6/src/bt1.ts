abstract class Shape{
    name : string;
    getName():string{
        return `${this.name}`
    }
    abstract getSize(): void;
    constructor(name: string){
        this.name = name
    }
}
class Rectangle extends Shape{
    width : number;
    height : number;
    constructor(name: string, width : number, height : number){
        super(name);
        this.height = height;
        this.width = width;
    }
    getSize(): void {
        console.log(`Chiều rộng: ${this.width}, Chiều cao: ${this.height}`);
    }
}
const rect = new Rectangle("Hình chữ nhật", 10, 5);
console.log("Tên hình:", rect.getName());
rect.getSize();