interface ChangeSpeed {
    speedUp(amount: number): void;
    slowDown(amount: number): void;
    stop(): void;
}
class Vehicle implements ChangeSpeed {
    private speed: number;

    constructor(initialSpeed: number = 0) {
        this.speed = initialSpeed;
    }

    speedUp(amount: number): void {
        this.speed += amount;
        console.log(`Tăng tốc thêm ${amount} km/h. Tốc độ hiện tại: ${this.speed} km/h`);
    }
    slowDown(amount: number): void {
        this.speed = Math.max(0, this.speed - amount);
        console.log(`Giảm tốc ${amount} km/h. Tốc độ hiện tại: ${this.speed} km/h`);
    }
    stop(): void {
        this.speed = 0;
        console.log(`Dừng phương tiện. Tốc độ hiện tại: ${this.speed} km/h`);
    }
}

const myVehicle = new Vehicle();
myVehicle.speedUp(50);   
myVehicle.slowDown(20);  
myVehicle.stop();        
