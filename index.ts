class Vehicle<T> {
    status: "started" | "stopped" = "stopped";
    wheels: number;
    make: T | T[]
    model: T | T[];

    constructor(make: T | T[], model: T | T[], wheels: number) {
        this.make = make;
        this.model = model;
        this.wheels = wheels;
    }
    start() {
        this.status = "started";
    }
    stop() {
        this.status = "stopped";
    }
}

// class Car extends Vehicle {
//     constructor(make: string, model: string) {
//         super(make, model, 4);
//     }
// }

// class MotorCycle extends Vehicle {
//     constructor(make: string, model: string) {
//         super(make, model, 2);
//     }
// }

// function printStatus(vehicle: Vehicle) {
//     if (vehicle.status === "running") {
//         console.log("The vehicle is running.");
//     } else {
//         console.log("The vehicle is stopped.");
//     }
// }

// const myHarley = new MotorCycle("Harley-Davidson", "Low Rider");
// myHarley.start();
// printStatus(myHarley);
// console.log(myHarley.make.toUpperCase());

// const myBuick: Car = new Car("Buick", "Regal");
// myBuick.wheels = myBuick.wheels - 1;
// console.log(myBuick.wheels);



class NCycle<T> extends Vehicle<T> {
    constructor(make: T | T[], model: T | T[], wheels: number) {
        super(make, model, wheels);
    }

    print(index: number = 0): void {
        // Case 1: make & model are NOT arrays
        if (!Array.isArray(this.make) && !Array.isArray(this.model)) {
            console.log(`This is a ${this.make} ${this.model} NCycle.`);
            return;
        }

        // Case 2: both are arrays and index exists
        if (
            Array.isArray(this.make) &&
            Array.isArray(this.model) &&
            this.make[index] !== undefined &&
            this.model[index] !== undefined
        ) {
            console.log(
                `This NCycle has a ${this.make[index]} ${this.model[index]} at ${index}.`
            );
            return;
        }

        // Case 3: everything else
        console.log("This NCycle was not created properly.");
    }

    printAll(): void {
        // Non-array case
        if (!Array.isArray(this.make) && !Array.isArray(this.model)) {
            console.log(`This is a ${this.make} ${this.model} NCycle.`);
            return;
        }

        // Array case
        if (Array.isArray(this.make) && Array.isArray(this.model)) {
            const length = Math.min(this.make.length, this.model.length);

            for (let i = 0; i < length; i++) {
                console.log(
                    `This NCycle has a ${this.make[i]} ${this.model[i]} at ${i}.`
                );
            }
            return;
        }

        console.log("This NCycle was not created properly.");
    }
}


const testCycle1 = new NCycle<number>(1, 2, 3);

testCycle1.print();

testCycle1.printAll();



const testCycle2 = new NCycle<string>("This", "That", 4);

testCycle2.print();

testCycle2.printAll();



const testCycle3 = new NCycle<string | number>("Make", 10, 4);

testCycle3.print(4);

testCycle3.printAll();



const makes4 = ["Volkswagon", "Tesla", "Audi"];

const models4 = ["Passat", "Model X", "A4"];

const testCycle4 = new NCycle<string>(makes4, models4, 4);

testCycle4.print(2);

testCycle4.printAll();



const makes5 = [1, 2, 3, 4, 5, 6, 7, 8, 9];

const models5 = [1, 1, 2, 3, 5];

const testCycle5 = new NCycle<number>(makes5, models5, 0);

testCycle5.print(7);

testCycle5.printAll();



function add(x: number, y: number): number {

    return x + y;

}

if (!Array.isArray(testCycle1.make) && Array.isArray(testCycle5.model)) {
    add(testCycle1.make, testCycle5.model[1]);
}

// Error expected here

// @ts-expect-error Intentional type error for the assignment exercise.
add(testCycle2.make, testCycle4.model[1]);
