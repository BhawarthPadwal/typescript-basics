"use strict";
/// Difference between let, const and var
/// let (The new way) -> BlockScoped -> We can't redeclared but can be reassign new value
/// const -> BlockScoped -> We can't neither redeclare nor reassign value
/// var (The old way)-> FunctionScoped -> We can redeclare and reassign new value
Object.defineProperty(exports, "__esModule", { value: true });
var greeting = "Hello World";
console.log(greeting);
var user = { name: "hitesh", age: 10 };
console.log(user.name);
var greets = "Hi";
console.log(greets);
var mynum = 6;
var isLoggedIn = false;
var hero; // without type -> any
// let hero: string -> explicit string type
function getHero() {
    return "thor";
}
hero = getHero();
function getDetails(id) {
    return "details" + id;
}
function getDetails2(id) {
    return id + 1;
}
// var is function-scoped
for (var i = 0; i < 3; i++) {
    setTimeout(function () { return console.log("var:", i); }, 1000);
}
var _loop_1 = function (i_1) {
    setTimeout(function () { return console.log("let:", i_1); }, 1000);
};
// let is block-scoped, so each iteration gets a new i.
for (var i_1 = 0; i_1 < 3; i_1++) {
    _loop_1(i_1);
}
// block-scoped -> let, const
// var leaks out of block
function test() {
    if (true) {
        var x = 10;
        var y = 20;
        var z = 30;
    }
    console.log(x); //  Works (var is function-scoped)
    //   console.log(y); //  ReferenceError (let is block-scoped)
    //   console.log(z); //  ReferenceError (const is block-scoped)
}
test();
// Re-declaration & Re-assignment
var language = "JavaScript";
var language = "TypeScript"; //  Allowed
var topic = "Scope";
// let topic = "Block";  // Error: Identifier already declared
topic = " sd";
var framework = "Flutter";
// framework = "React";  // Error: Cannot reassign const
// Even though const can’t be reassigned, the contents of objects/arrays can still change.
var student = { name: "Bhawarth", age: 22 };
student.name = "Padwal";
console.log(student.name);
var nums = [1, 2, 3];
nums.push(4);
console.log(nums);
// functions
function consoleError(errmsg) {
    console.log(errmsg);
}
/// The 'never' type represents values whoch are never observed.
/// In a return type, this means that the function throws an exception or 'terminates' execution of program
function handleError(errmsg) {
    throw new Error(errmsg);
}
