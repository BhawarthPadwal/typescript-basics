// class User {
//     email: string
//     name: string
//     constructor(email: string, name: string) {
//         this.email = email;
//         this.name = name;
//     }
// }

class User {
   
    private _courseCount = 1;
    constructor(
        public email: string,
        public name: string
    ) {}


    get getAppleEmail(): String {
        return `apple ${this.email}`
    }

    get courseCount(): number {
        return this._courseCount
    }

    set courseCount(courseNumber: number) {
        if (courseNumber <= 1) {
            throw new Error("Course count should be more than 1")
        }
        this._courseCount = courseNumber
    }
}

const myName = new User("b@b.con", "bbb")
console.log(myName)
const myEmail = myName.getAppleEmail
console.log(myEmail)
console.log(myName.courseCount)
myName.courseCount = 2
console.log(myName.courseCount)

export {}