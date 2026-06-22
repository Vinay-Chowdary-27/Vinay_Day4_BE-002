const students = [
    { id: 1, name: "Vinay", course: "JavaScript" },
    { id: 2, name: "Rahul", course: "Node.js" }
];

console.log("All Students:");
console.log(students);

students.push({
    id: 3,
    name: "Amit",
    course: "React"
});

console.log("\nAfter Adding Student:");
console.log(students);

students[0].course = "MERN Stack";

console.log("\nAfter Updating Student:");
console.log(students);

students.splice(1, 1);

console.log("\nAfter Deleting Student:");
console.log(students);