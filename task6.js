function getPrice() {
    return 25000;
}

let price = getPrice();

let gst = price * 0.18;

let totalPrice = price + gst;

console.log("Price : " + price);
console.log("GST : " + gst);
console.log("Total Price : " + totalPrice);