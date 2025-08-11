"use strict";
class Animal {
    constructor(name, age, category, foodType) {
        this.name = name;
        this.age = age;
        this.category = category;
        this.foodType = foodType;
    }
    getDetails() {
        return `Name ${this.name}, Age: ${this.age}, Category: ${this.category}, Food types: ${this.foodType}`;
    }
}
class Mammal extends Animal {
    constructor(name, age, furColor) {
        super(name, age, "Mammal", "Mammal foodTypes");
        this.furColor = furColor;
    }
    sound() {
        return `Mammal sound`;
    }
    move() {
        console.log("Lạch cạch");
    }
    feed() {
        throw new Error("Method not implemented.");
    }
    get getFurColor() {
        return this.furColor;
    }
    set setFurColor(furColor) {
        this.furColor = furColor;
    }
}
class Bird extends Animal {
    constructor(name, age, wingSpan) {
        super(name, age, "Bird", "Bird food types");
        this.wingSpan = wingSpan;
    }
    sound() {
        return `Bird sound`;
    }
    move() {
        console.log("Flying....");
    }
    feed() {
        throw new Error("Method not implemented.");
    }
}
class Reptile extends Animal {
    constructor(name, age, venomous) {
        super(name, age, "Reptile", "Reptile food types");
        this.venomous = venomous;
    }
    sound() {
        return `Reptile sound`;
    }
    move() {
        console.log("Đang bò");
    }
    feed() {
        throw new Error("Method not implemented.");
    }
}
const animals = [
    new Mammal("lion", 10, "brown"),
    new Bird("Parrot", 4, 14),
    new Reptile("Lizard", 5, false)
];
animals.forEach((animal) => {
    console.log(animal.getDetails());
    console.log(animal.move());
    console.log(animal.sound());
});
