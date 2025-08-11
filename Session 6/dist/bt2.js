"use strict";
class Job {
    constructor(type) {
        this.type = type;
    }
    printType() {
        console.log(`Loại công việc: ${this.type}`);
    }
}
class Fulltime extends Job {
    constructor() {
        super("Fulltime");
    }
    calculateSalary() {
        return 10000000;
    }
}
class Parttime extends Job {
    constructor(workingHour) {
        super("Parttime");
        this.workingHour = workingHour;
    }
    calculateSalary() {
        return 30000 * this.workingHour;
    }
}
const fulltime = new Fulltime();
const parttime = new Parttime(100);
fulltime.printType();
console.log(`Lương: ${fulltime.calculateSalary()} VND`);
parttime.printType();
console.log(`Lương: ${parttime.calculateSalary()} VND`);
