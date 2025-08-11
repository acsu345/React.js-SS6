abstract class Job{
    type : string;
    constructor(type :string){
        this.type = type;
    }
    printType():void{
        console.log(`Loại công việc: ${this.type}`);
    }
    abstract calculateSalary(): number
}
class Fulltime extends Job{
    constructor(){
        super("Fulltime");
    }
    calculateSalary(): number {
        return 10000000;
    }
}
class Parttime extends Job{
    workingHour : number;
    constructor(workingHour: number){
        super("Parttime");
        this.workingHour = workingHour;
    }
    calculateSalary(): number {
        return 30000*this.workingHour;
    }
}
const fulltime = new Fulltime();
const parttime = new Parttime(100);
fulltime.printType();
console.log(`Lương: ${fulltime.calculateSalary()} VND`);
parttime.printType();
console.log(`Lương: ${parttime.calculateSalary()} VND`);

