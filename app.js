class Student {
    constructor() {
        this.name = "";
        this.age = 0;
    }
}

let s1 = new Student();
let s2 = new Student();

s1.name = "Murad";
s1.age = 18;

s2.name = "Ali";
s2.age = 20;

console.log(s1.name + " " + s1.age);
console.log(s2.name + " " + s2.age);