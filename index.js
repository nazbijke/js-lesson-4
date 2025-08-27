function sayHello(name){
    return `Hello ${name}`
}

console.log(sayHello("Nazbyike"));
console.log(sayHello("Nurel"));
console.log(sayHello("Umar"));
console.log(sayHello("Akmat"));

function twoSamNumber(a, b){
    return a + b
}

function two(c, d){
    return c - d
}

function three(e, f){
    return e * f
}

function four(g, h){
    return g / h
}

console.log(twoSamNumber(10, 10));
console.log(two(20, 10));
console.log(three(30, 10));
console.log(four(40, 10));

function sumArray(array){
    return array.reduce((acc, cur) => cur + acc, 0);
}

console.log(sumArray([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]), "-----");
console.log(sumArray([10, 20, 30, 40, 50, 60, 70, 80, 90, 100]), "+++++++");

function calculateAverge(array){
    let sum = array.reduce((acc, cur) => cur + acc, 0);

    return sum / array.length;
}

let arr = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

console.log(arr);

console.log(calculateAverge([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]));