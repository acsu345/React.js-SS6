"use strict";
class CAnimal {
    // Normal method - có sẵn logic
    breathe() {
        console.log(`${this.constructor.name} đang thở`);
    }
}
//Lớp con
class Dog extends CAnimal {
    makeSound() {
        console.log("Gâu gâu!");
    }
}
// Lớp con
class Cat extends CAnimal {
    makeSound() {
        console.log("Meo meo!");
    }
}
const dog = new Dog();
dog.breathe();
dog.makeSound();
const cat = new Cat();
cat.breathe();
cat.makeSound();
//Abstract method: đảm bảo tất cả các lớp con đều phải có phương thức đó những tuỳ từng cách sử dụng cửa từng lớp con
//Normal method: cung cấp một cách thực hiện mặc định cho phương thức hoặc logic chung
