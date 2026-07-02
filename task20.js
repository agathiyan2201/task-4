
// Arrow function - Welcome message
const welcome2 = () => {
    console.log("Welcome to Employee Salary Management System");
};

// Anonymous function - Department
let showDepartment = function () {
    console.log("Department : IT");
};

// Function - Calculate salary + bonus
function calculateSalary(salary1, bonus) {
    return salary1 + bonus;
}

// Higher-order function - Login simulation
function login(callback) {
    console.log("Login Successful");
    callback();
}

// Callback function - Dashboard
function loadDashboard() {
    console.log("Employee Dashboard Loaded");
}

// Generator function - Bonus coupons
function* bonusCoupons() {
    yield "₹1000 Bonus Coupon";
    yield "₹2000 Bonus Coupon";
    yield "₹3000 Bonus Coupon";
}

// Currying function - Tax calculation
function taxCalculator(salary1) {
    return function (taxPercent) {
        return function (bonus) {
            let gross = salary1 + bonus;
            let tax = (gross * taxPercent) / 100;
            return gross - tax;
        };
    };
}

// Employee details
let name = "Agathiyan";
let salary1 = 40000;
let bonus = 5000;

// Execution starts here

welcome2(); // Arrow function

console.log("Employee Name : " + name);

showDepartment(); // Anonymous function

let totalSalary1 = calculateSalary(salary1, bonus);
console.log("Salary1 + Bonus : " + totalSalary1);

// Login + callback
login(loadDashboard);

// Generator usage
let coupons2 = bonusCoupons();
console.log("Bonus Coupons:");
console.log(coupons2.next().value);
console.log(coupons2.next().value);
console.log(coupons2.next().value);

// Currying tax calculation
let finalSalary = taxCalculator(salary1)(10)(bonus);
console.log("Final Salary after Tax : " + finalSalary);

// Final report
console.log("----- Employee Report -----");
console.log("Name : " + name);
console.log("Total Salary : " + totalSalary1);
console.log("Final Salary (After Tax) : " + finalSalary);