function discount(price) {
    return function (discountPercent) {
        let discountAmount = (price * discountPercent) / 100;
        let finalPrice = price - discountAmount;

        console.log("Final Price : " + finalPrice);
    };
}

discount(1000)(10);