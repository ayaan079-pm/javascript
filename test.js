
// 1.creating objects using object literal-(3 Questions)

let student={
    name:"Amina",
    age:20,
    course:"Data Science"
}
console.log(student);

let car={
    brand:"Toyota",
    model:"Corolla",
    year:2020
}
console.log(car);

let phone={
    company:"Samsung",
    storage:"128GB",
    battery:"85%"
}
console.log(phone);

// 2. Creating objects using constructor functions-(3 Questions)

function Employee(name, salary, role){
    this.name=name;
    this.salary=salary;
    this.role=role;
}
let emp1=new Employee("Khalid",500,"Manager");
console.log(emp1);

function Product(productName, price, inStock){
    this.productName=productName;
    this.price=price;
    this.inStock=inStock;
}
let p1=new Product("Laptop",1200,true);
console.log(p1);

function book(title, author, pages){
    this.title=title;
    this.author=author;
    this.pages=pages;
}
let book1=new Book("JavaScript Basics","John Doe",250);
console.log(book1)

// 3.creating Objecs using Es6 Classes-(3 Questions)

class Teacher{
    constructor(name,subject,experience){
        this.name=name;
        this.subject=subject;
        this.experience=experience;
    }
}
let teacher1=new Teacher("Fatima","Math",5);
console.log(teacher1)

class BankAccount{
    constructor(accountNumber,ownerName,balance){
        this.accountNumber=accountNumber;
        this.ownerName=ownerName;
        this.balance=balance;
    }
}
let acc1=new BankAccount("AC12345","Abdirahman",3000);
console.log(acc1)

class Animal{
    constructor(type,color,age){
        this.type=type;
        this.color=color;
        this.age=age;
    }
}
let animal1=new Animal("Cat","White",2);
console.log(a1)

// 4.accessing and updating elements-(3 Questions)

let laptop={
    brand:"Dell",
    ram:"8GB",
    price:700
}

console.log(laptop.brand)
laptop.ram="16GB"
console.log(laptop)

let user={
    username:"Ali2025",
    email:"ali@example.com",
    age:22
}
console.log(user.email)
user.email="ali.new@example.com"
console.log(user)

let room={
    roomNumber:105,
    price:50,
    type:"Single"
}
console.log(room.price)
room.price=40
console.log(room)


// 5. adding new elements (dot and brackets)-(3 Questions)

let car2={
    brand:"Honda",
    model:"Civic",
    year:2019
}
car2.owner="Omar"
car2["last-service-date"]="2025-01-01"
console.log(car2)


let student2={
    name:"Maryam",
    grade:"A",
    school:"Afbaro Academy"
}
student2.age=18
student2["favorite-subject"]="Physics"
console.log(student2)


let item={
    itemName:"Milk",
    price:2,
    category:"Food"
}
item.quantity=30
item["discount-percentage"]=10
console.log(item)

// 6.iterating through objrcts-(3 Questions)
let menu={
    burger:5,
    pizza:8,
    juice:3
}
for(let x in menu){
    console.log(x,menu[x])
}

let city={
    population:500000,
    mayor:"Hassan",
    area:"200 sq km"
}
for(let x in city){
    console.log(x,city[x])
}

let schedule={
    math:"8:00 AM",
    english:"10:00 AM",
    science:"1:00 PM"
}
for(let x in schedule){
    console.log(x,schedule[x])
}

// 7.converting objects to JSON $JSON to objects-(3 Questions)


let movie={
    title:"Inception",
    duration:"2h 30m",
    rating:9
}

let jsonMovie=JSON.stringify(movie)
console.log(jsonMovie)


let jsonStr='{"name":"Sara","age":25,"country":"Kenya"}'

let obj=JSON.parse(jsonStr)
console.log(obj.name)
console.log(obj.age)
console.log(obj.country)



let weather={
    temperature:32,
    humidity:"70%",
    condition:"Sunny"
}

let jsonWeather=JSON.stringify(weather)
let backToObject=JSON.parse(jsonWeather)
console.log(backToObject)







