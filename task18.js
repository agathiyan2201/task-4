function salary(base) {
    return function (bonus) {
        return function (allowance) {
            let total = base + bonus + allowance;
            console.log(total);
        };
    };
}

salary(30000)(5000)(2000);