
function* couponSystem() {
    yield "10% Discount";
    yield "20% Discount";
    yield "30% Discount";
    yield "Better Luck Next Time";
}

let coupons1 = couponSystem();

console.log(coupons1.next().value);
console.log(coupons1.next().value);
console.log(coupons1.next().value);
console.log(coupons1.next().value);