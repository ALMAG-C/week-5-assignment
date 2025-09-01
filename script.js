// variable declarations and conditionals (part 1
let age = 25;
let isStudent = true;
console.log("Age:", age);
console.log("Is Student:", isStudent);
if (age < 18) {
    console.log("Minor");
} else {
    console.log("Adult");
}
// variable declarations and conditionals (part 2)
let score = 85;
let grade;
if (score >= 90) {
    grade = 'A';
}
else if (score >= 80) {
    grade = 'B';
}
else if (score >= 70) {
    grade = 'C';
}
else if (score >= 60) {
    grade = 'D';
} else {
    grade = 'F';
}
console.log("Grade:", grade);
// loops (part 1)
for (let i = 1; i <= 5; i++) {
    console.log("Iteration:", i);
}
// loops (part 2)
let fruits = ['apple', 'banana', 'cherry'];
for (let fruit of fruits) {
    console.log("Fruit:", fruit);
}

// functions (part 1)
function greet(name) {
    return `Hello, ${name}!`;
}
console.log(greet("Alice"));
// functions (part 2)
function factorial(n) {
    if (n === 0 || n === 1) {
        return 1;
    }
    return n * factorial(n - 1);
}
console.log("Factorial of 5:", factorial(5));
// arrays and objects (part 1)
let colors = ['red', 'green', 'blue'];
console.log("Colors:", colors);

// arrays and objects (part 2)
let person = {   
    name: "Bob",
    age: 30,
    isEmployed: true
};
console.log("Person:", person); 
console.log("Name:", person.name);
console.log("Age:", person.age);
console.log("Is Employed:", person.isEmployed);
// string manipulation (part 1)
let message = "Hello, World!";
console.log("Message Length:", message.length);
console.log("Uppercase:", message.toUpperCase());
console.log("Lowercase:", message.toLowerCase());
console.log("Substring (0,5):", message.substring(0, 5));
console.log("Index of 'World':", message.indexOf("World"));
// string manipulation (part 2)
let csv = "apple,banana,cherry";
let fruitsArray = csv.split(",");
console.log("Fruits Array:", fruitsArray);
let joinedString = fruitsArray.join(" - ");
console.log("Joined String:", joinedString);
// error handling (part 1)
try {
    let result = 10 / 0;
    if (!isFinite(result)) {
        throw new Error("Division by zero");
    }   console.log("Result:", result);     
} catch (error) {
    console.error("Error:", error.message);
} finally {
    console.log("Execution completed");
}
// error handling (part 2)
function parseJSON(jsonString) {
    try {
        let obj = JSON.parse(jsonString);
        console.log("Parsed Object:", obj);
    } catch (error) {
        console.error("Invalid JSON:", error.message);
    }           
}
parseJSON('{"name": "Alice", "age": 25}');
parseJSON('Invalid JSON String');
// comments and documentation (part 1)
// This function adds two numbers and returns the result
function add(a, b) {
    return a + b;
}
console.log("Sum of 5 and 3:", add(5, 3));
// comments and documentation (part 2)
/**
 * Calculates the area of a rectangle.
 * @param {number} width - The width of the rectangle.
 * @param {number} height - The height of the rectangle.
 * @returns {number} The area of the rectangle.
 */
function calculateArea(width, height) {
    return width * height;
        
}
console.log("Area of 5x10 rectangle:", calculateArea(5, 10));
// ES6 features (part 1)
const pi = 3.14159;
let radius = 5;
let area = pi * radius ** 2;
console.log("Area of circle with radius 5:", area);
// ES6 features (part 2)
let numbers = [1, 2, 3, 4, 5];
let squaredNumbers = numbers.map(n => n ** 2);
console.log("Squared Numbers:", squaredNumbers);
let evenNumbers = numbers.filter(n => n % 2 === 0);         
console.log("Even Numbers:", evenNumbers);
let sum = numbers.reduce((acc, n) => acc + n, 0);
console.log("Sum of Numbers:", sum);    
// asynchronous programming (part 1)
function fetchData(callback) {
    setTimeout(() => {
        callback("Data fetched");
    }, 2000);
}
fetchData((data) => {
    console.log(data);
});
// asynchronous programming (part 2)
function fetchDataPromise() {
    return new Promise((resolve, reject) => {   
        setTimeout(() => {
            resolve("Data fetched with Promise");
        }
        , 2000);
    });
}   
fetchDataPromise()
    .then(data => console.log(data))
    .catch(error => console.error("Error:", error));
// asynchronous programming (part 3)
async function fetchDataAsync() {
    try {       
        let data = await fetchDataPromise();
        console.log(data);
    }
    catch (error) {     
        console.error("Error:", error);
    }   
}
fetchDataAsync();   

