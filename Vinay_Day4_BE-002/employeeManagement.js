const employees = [
    {
        id: 1,
        name: "Vinay",
        department: "IT",
        salary: 50000
    },
    {
        id: 2,
        name: "Rahul",
        department: "HR",
        salary: 40000
    }
];

console.log("Employees:");
console.log(employees);

employees.push({
    id: 3,
    name: "Kiran",
    department: "Finance",
    salary: 45000
});

console.log("\nAfter Adding Employee:");
console.log(employees);

employees[1].salary = 45000;

console.log("\nAfter Updating Salary:");
console.log(employees);

const highSalary = employees.filter(emp => emp.salary > 45000);

console.log("\nEmployees Above 45000:");
console.log(highSalary);