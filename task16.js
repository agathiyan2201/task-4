
function* fruits() {
    yield "Apple";
    yield "Orange";
    yield "Banana";
}


let fruitList = fruits();


console.log(fruitList.next().value);
console.log(fruitList.next().value);
console.log(fruitList.next().value);