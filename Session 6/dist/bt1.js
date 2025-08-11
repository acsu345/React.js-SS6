"use strict";
class Shape {
    getName() {
        return `${this.name}`;
    }
    constructor(name) {
        this.name = name;
    }
}
class Rectangle extends Shape {
    constructor(name, width, height) {
        super(name);
        this.height = height;
        this.width = width;
    }
    getSize() {
        console.log(`Chiều rộng: ${this.width}, Chiều cao: ${this.height}`);
    }
}
const rect = new Rectangle("Hình chữ nhật", 10, 5);
console.log("Tên hình:", rect.getName());
rect.getSize();
