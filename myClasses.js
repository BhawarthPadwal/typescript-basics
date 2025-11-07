"use strict";
// class User {
//     email: string
//     name: string
//     constructor(email: string, name: string) {
//         this.email = email;
//         this.name = name;
//     }
// }
Object.defineProperty(exports, "__esModule", { value: true });
var User = /** @class */ (function () {
    function User(email, name) {
        this.email = email;
        this.name = name;
        this._courseCount = 1;
    }
    Object.defineProperty(User.prototype, "getAppleEmail", {
        get: function () {
            return "apple ".concat(this.email);
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(User.prototype, "courseCount", {
        get: function () {
            return this._courseCount;
        },
        set: function (courseNumber) {
            if (courseNumber <= 1) {
                throw new Error("Course count should be more than 1");
            }
            this._courseCount = courseNumber;
        },
        enumerable: false,
        configurable: true
    });
    return User;
}());
var myName = new User("b@b.con", "bbb");
console.log(myName);
var myEmail = myName.getAppleEmail;
console.log(myEmail);
console.log(myName.courseCount);
myName.courseCount = 2;
console.log(myName.courseCount);
