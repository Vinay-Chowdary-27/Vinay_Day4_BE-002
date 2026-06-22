const user = {
    name: "Vinay",
    age: 22,
    role: "Developer"
};

const jsonData = JSON.stringify(user);

console.log("Object to JSON:");
console.log(jsonData);

const parsedData = JSON.parse(jsonData);

console.log("\nJSON to Object:");
console.log(parsedData);