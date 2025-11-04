/// Difference between let, const and var
/// let (The new way) -> BlockScoped -> We can't redeclared but can be reassign new value
/// const -> BlockScoped -> We can't neither redeclare nor reassign value
/// var (The old way)-> FunctionScoped -> We can redeclare and reassign new value

let greeting = "Hello World";
console.log(greeting);

var user = {name: "hitesh", age: 10}
console.log(user.name);

let greets: String = "Hi";
console.log(greets);

let mynum = 6;

let isLoggedIn = false;

let hero // without type -> any
// let hero: string -> explicit string type

function getHero() {
    return "thor"
}

hero = getHero()

function getDetails(id: number) {
    return "details" + id;
}
function getDetails2(id: number) : number{
    return id + 1;
}

// var is function-scoped
for (var i = 0; i < 3; i++) {
  setTimeout(() => console.log("var:", i), 1000);
}

// let is block-scoped, so each iteration gets a new i.
for (let i = 0; i < 3; i++) {
  setTimeout(() => console.log("let:", i), 1000);
}

// block-scoped -> let, const
// var leaks out of block
function test() {
  if (true) {
    var x = 10;
    let y = 20;
    const z = 30;
  }

  console.log(x); //  Works (var is function-scoped)
//   console.log(y); //  ReferenceError (let is block-scoped)
//   console.log(z); //  ReferenceError (const is block-scoped)
}

test();

// Re-declaration & Re-assignment

var language = "JavaScript";
var language = "TypeScript"; //  Allowed

let topic = "Scope";
// let topic = "Block";  // Error: Identifier already declared
topic = " sd"

const framework = "Flutter";
// framework = "React";  // Error: Cannot reassign const


// Even though const can’t be reassigned, the contents of objects/arrays can still change.
const student = {name: "Bhawarth", age: 22};
student.name = "Padwal";
console.log(student.name);

const nums = [1,2,3]
nums.push(4)
console.log(nums)


// functions

function consoleError(errmsg: string) : void{
    console.log(errmsg);
}


/// The 'never' type represents values whoch are never observed.
/// In a return type, this means that the function throws an exception or 'terminates' execution of program
function handleError(errmsg: string) : never{
    throw new Error(errmsg);
}

export {}