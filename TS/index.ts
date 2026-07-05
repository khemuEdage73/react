// let userName : string = "Aarav"

// let age:number = 25;
// let isActive: boolean = true;

// console.log(age, isActive);

// let num : number = 30;

// let marks:number[] = [85, 90, 30]

// let names:string[]= ['Sneha', 'Rahul'];

// let a:any = 5; //any -> turn off type check
// a = 'sneha'

// let value: unknown = 12.4585;

// if(typeof value === 'string'){
//     console.log(value.toLocaleUpperCase())
// }
// else if(typeof value === 'number'){
//     console.log(value.toFixed(4));
// }
// else{
//     console.log("some other type");
// }

// let a : number | string; //unions
// a ='alice';
// a = 12354;

// let status : 'idle' | 'loading' | 'completed'

// function add(a:number, b:number):number{
//     return a + b;
// }
// console.log(add(2, 4));

// function logMsg(msg:string):void{
//    console.log(msg);
// }

// logMsg("hello");

// const mult = (a: number, b:number):number => a*b;
// console.log(mult(3, 4));

// function powerExpo(base:number, exp:number = 2):number{
//     return base ** exp
// }
// console.log(powerExpo(5, 3))

// let user:{name: string, age:number} = {
//     name: 'sam',
//     age: 25
// }

// interface User{
//     name: string | number;
//     age:number;
//     email?: string;
//     readonly id: number
// }

// let u:User = {
//     name:123,
//     age:30,
//     id:1
// }

// interface Admin extends User{
//     role: string
// }

// const a:Admin = {
//     name:"Aakash",
//     age: 25,
//     id:2,
//     role:'lead'
// }

// type ID = string | number
// let myId : ID = "Hello"
// myId = 1134;

// interface std{
//     name:string;
//     marks: number;
//     address:{
//         city:string;
//         pin: string
//     };
//     subjects:string[]
// }

// const students: std[] = [
//     {
//         name:'same',
//         marks: 25,
//         address:{
//             city: 'bangalore',
//             pin:'123'
//         },
//         subjects: ['maths', 'eng']
//     }
// ]

//tuples ->fixed length and known type for each position

// let person:[string, number] = ['Aarya', 75]
// let point:[number, number] = [25, 25]
// console.log(person);

// function minMax(nums:number[]):[number, number]{
//     return [Math.min(...nums), Math.max(...nums)]
// }

// const [low, high] = minMax([2, 5, 8, 3]);
// console.log(`min: ${low}, max:${high}`);

//null, undefined, narrowing - handling null values

// function getLength(text:string | null):number{
//     if(text === null) return 0
//     return text.length
// }

// console.log(getLength("Hello"))
// console.log(getLength(null))

// function format(x: string | number): string {
// if(typeof x === 'string') return x.toLocaleUpperCase()
//     return x.toFixed(2)
// }
// console.log(format("hi"), format(3.1242))

// //? -> optional chaining

// type User ={
//  name:string;
//  address?:{
//     city?:string
//  }
// }

// const user1: User ={
//      name:'Sanjay',
// }
// const user2: User ={
//      name:'Virat',
//      address:{}
// }
// const user3: User ={
//      name:'Virat',
//      address:{
//         city:"Mumbai"
//      }
// }

// console.log(user1.name, user1.address?.city)
// console.log(user2.name, user1.address?.city)
// console.log(user3.name, user3.address?.city)

// //?? -> fallback value

// console.log(user1.name, user1.address?.city ?? "unknown")
// console.log(user2.name, user1.address?.city ?? "unknown")
// console.log(user3.name, user3.address?.city ?? "unknown")

// // ||

// const score = 0
// console.log(score??10)
// console.log(score||10)

//type assertion -> as
//value as type

//parsing json

//  type User ={
//  name:string,
//  address?:{
//     city?:string
//  }
// }

// const user1 = `{"name": "Aadi", "address":{"city":"Bangalore"}}
// `
// const data = JSON.parse(user1) as User

// console.log(data.address, data.name)

//classes

class emp {
  public name: string;
  private salary: number;
  readonly id: number;

  constructor(name: string, salary: number, id: number) {
    this.name = name;
    this.salary = salary;
    this.id = id;
  }
  getSalary(): number {
    return this.salary;
  }
}

const e = new emp("Sam", 5000, 1);

console.log(e.name);
// console.log(e.salary)
console.log(e.getSalary());
console.log(e.id);

class Emp2 {
  constructor(
    public name: string,
    private salary: number,
    readonly id: number,
  ) {
    
    }
    getSalary():number{
        return this.salary
  }
}

const e2 = new Emp2("Shiva", 9555, 2)

console.log(e2.name)
console.log(e2.getSalary())

class person{
    constructor(private ssn: string, protected age:number){

    }
}

class std extends person{
    describe(): string{
        return `${ this.age}`
    }
}