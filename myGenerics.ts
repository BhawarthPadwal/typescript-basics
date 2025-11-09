const score: Array<number> = []

function functionOne(val: number | boolean) : number | boolean {
    return val
}

function functionTwo(val: any): any {
    return val
}

function functionThree<Type>(val: Type): Type {
    return val
}

functionThree(2)

function functionFour<T>(val: T): T {
    return val
}

functionFour("s")


interface Bottle {
    brand: string
    type: number
}

functionFour<Bottle>({brand: "nike", type: 123})


function getSearchData<T>(products: T[]): T {
    // do some database operations
    const myIndex = 3
    return products[myIndex]!;
}

const getMoreData = <T>(products: T[]): T[] => {
    // do some database operations
    const myIndex = 3
    return products;
}



// function printName<T>(obj: T) {
//     console.log(obj.name) // this throws error as name does not exists in type T
// }

/// TO RESOLVE this we use extend keyword

type User = {
    name: string
    age: number
}

// function printName<T extends {name: string}>(obj: T) {
//     console.log(obj.name);
    
// }
// works fine
function printName<T extends User>(obj: T) {
    console.log(obj.name);
    console.log(obj.age);
    
}

class Animal {
    eat() {
        console.log('Animal can eat');
        
    }
}

class Dog extends Animal {
    bark() {
        console.log('Animal can bark');
        
    }
}

/// Here, only classes that extend or match Animal are accepted.
function feedAnimal<T extends Animal>(animal: T) {
    console.log(animal.eat());
    // console.log(animal.bark); // don't allow
    
}
// function feedAnimal<T extends Dog>(animal: T) {
//     console.log(animal.eat());
//     console.log(animal.bark()); // don't allow    
// }


// function 

const animal = new Animal()
const dog = new Dog()
feedAnimal(animal)


function getProperty<T, K extends keyof T>(obj: T, key: K) {
    return obj[key]
}

const student = {name: "john", age: 22}
console.log(getProperty(student, "name")); // john
console.log(getProperty(student, "age")); // 22

class Sellable<T> {
    public cart: T[] = []

    addToChart(product: T) {
        this.cart.push(product)
    }
}

const sellable = new Sellable<string>()
sellable.addToChart("Rohit")
sellable.addToChart("Virat")
sellable.addToChart("Shikhar")
console.log(sellable.cart);


// console.log(5 === '5');
// console.log(true === 1);


// let x: number = 5
// let y: string = "5"
// if (x == y) {
//     console.log();
    
// }

// == compares only values (after converting types), while === compares both value and type — always use === for safer checks.


/// in operator

interface Player {
    name: string
    jerseyNo: number
}

interface Captain {
    name: string
    jerseyNo: number
    isCaptain: boolean
}

function whoIsHe(player: Player | Captain ) {
    if ("isCaptain" in player) {
        return player.isCaptain
    }
    return player
}

console.log(whoIsHe({name: "Suresh Raina", jerseyNo: 3}));
console.log(whoIsHe({name: "MSD", jerseyNo: 7, isCaptain: true}));

// instanceof 

function logValue(x: Date | string) {
    if (x instanceof Date) {
        console.log(x.toUTCString());
    } else {
        console.log(x.toUpperCase());
        
    }
}

logValue(new Date())
logValue("Hey! Hii")


type Fish = {swim: () => {}} 
type Bird = {fly: () => {}} 

function isFish(pet: Fish | Bird) : pet is Fish {
    return (pet as Fish).swim !== undefined
}

function getFood(pet: Fish | Bird) {
    if (isFish(pet)) {
        pet
        return "fish food"
    } else {
        pet 
        return "bird food"
    }
}

console.log(getFood({swim() {
    return "swimming"
},}));

console.log(getFood({fly() {
    return "flying"
},}));


/// Discriminated Union and Exhaustiveness Checking with never

interface Circle {
    kind: "circle"
    radius: number
}

interface Square {
    kind: "square"
    side: number
}

interface Rectangle {
    kind: "rectangle"
    length: number
    breadth: number
}

type Shape = Circle | Square | Rectangle

function getTrueShape(shape: Shape) {
    if (shape.kind === "circle") {
        return Math.PI * shape.radius ** 2
    }
    // return shape.side ** 2
}


function getArea(shape: Shape) {
    switch (shape.kind) {
        case "circle":
            return Math.PI * shape.radius ** 2
        case "square":
            return shape.side ** 2
        case "rectangle":
            return shape.length * shape.breadth
        default:
            const _defaultForShape: never = shape
            return _defaultForShape
    }
}


console.log(getTrueShape({kind: "circle", radius: 2}));
console.log(getTrueShape({kind: "square", side: 5}));
console.log(getArea({kind: "rectangle", length: 10, breadth: 10}))

