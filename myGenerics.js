var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
var score = [];
function functionOne(val) {
    return val;
}
function functionTwo(val) {
    return val;
}
function functionThree(val) {
    return val;
}
functionThree(2);
function functionFour(val) {
    return val;
}
functionFour("s");
functionFour({ brand: "nike", type: 123 });
function getSearchData(products) {
    // do some database operations
    var myIndex = 3;
    return products[myIndex];
}
var getMoreData = function (products) {
    // do some database operations
    var myIndex = 3;
    return products;
};
// function printName<T extends {name: string}>(obj: T) {
//     console.log(obj.name);
// }
// works fine
function printName(obj) {
    console.log(obj.name);
    console.log(obj.age);
}
var Animal = /** @class */ (function () {
    function Animal() {
    }
    Animal.prototype.eat = function () {
        console.log('Animal can eat');
    };
    return Animal;
}());
var Dog = /** @class */ (function (_super) {
    __extends(Dog, _super);
    function Dog() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    Dog.prototype.bark = function () {
        console.log('Animal can bark');
    };
    return Dog;
}(Animal));
/// Here, only classes that extend or match Animal are accepted.
function feedAnimal(animal) {
    console.log(animal.eat());
    // console.log(animal.bark); // don't allow
}
// function feedAnimal<T extends Dog>(animal: T) {
//     console.log(animal.eat());
//     console.log(animal.bark()); // don't allow    
// }
// function 
var animal = new Animal();
var dog = new Dog();
feedAnimal(animal);
function getProperty(obj, key) {
    return obj[key];
}
var student = { name: "john", age: 22 };
console.log(getProperty(student, "name")); // john
console.log(getProperty(student, "age")); // 22
var Sellable = /** @class */ (function () {
    function Sellable() {
        this.cart = [];
    }
    Sellable.prototype.addToChart = function (product) {
        this.cart.push(product);
    };
    return Sellable;
}());
var sellable = new Sellable();
sellable.addToChart("Rohit");
sellable.addToChart("Virat");
sellable.addToChart("Shikhar");
console.log(sellable.cart);
function whoIsHe(player) {
    if ("isCaptain" in player) {
        return player.isCaptain;
    }
    return player;
}
console.log(whoIsHe({ name: "Suresh Raina", jerseyNo: 3 }));
console.log(whoIsHe({ name: "MSD", jerseyNo: 7, isCaptain: true }));
// instanceof 
function logValue(x) {
    if (x instanceof Date) {
        console.log(x.toUTCString());
    }
    else {
        console.log(x.toUpperCase());
    }
}
logValue(new Date());
logValue("Hey! Hii");
function isFish(pet) {
    return pet.swim !== undefined;
}
function getFood(pet) {
    if (isFish(pet)) {
        pet;
        return "fish food";
    }
    else {
        pet;
        return "bird food";
    }
}
console.log(getFood({ swim: function () {
        return "swimming";
    }, }));
console.log(getFood({ fly: function () {
        return "flying";
    }, }));
function getTrueShape(shape) {
    if (shape.kind === "circle") {
        return Math.PI * Math.pow(shape.radius, 2);
    }
    // return shape.side ** 2
}
function getArea(shape) {
    switch (shape.kind) {
        case "circle":
            return Math.PI * Math.pow(shape.radius, 2);
        case "square":
            return Math.pow(shape.side, 2);
        case "rectangle":
            return shape.length * shape.breadth;
        default:
            var _defaultForShape = shape;
            return _defaultForShape;
    }
}
console.log(getTrueShape({ kind: "circle", radius: 2 }));
console.log(getTrueShape({ kind: "square", side: 5 }));
console.log(getArea({ kind: "rectangle", length: 10, breadth: 20 }));
