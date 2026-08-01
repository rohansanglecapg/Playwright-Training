class Person {
    #age;

    constructor(name, address) {
        this.name = name;
        this.address = address;
    }

    get age() {
        return this.#age;
    }

    set age(age) {
        this.#age = age;
    }

    displayInfo() {
        console.log(`${this.name} has address ${this.address}`);
    }
}

const p = new Person("rohan", "pune");
console.log(p.address);
p.displayInfo();
p.age = 23; // set
console.log(p.age); //get
p.age = 26; //set/update
console.log(p.age);


