const products = [
    {
        id: 1,
        name: "Laptop",
        price: 50000,
        stock: 10
    },
    {
        id: 2,
        name: "Mobile",
        price: 25000,
        stock: 20
    }
];

console.log("Products:");
console.log(products);

products.push({
    id: 3,
    name: "Keyboard",
    price: 1000,
    stock: 15
});

console.log("\nAfter Adding Product:");
console.log(products);

products[0].stock = 8;

console.log("\nAfter Updating Stock:");
console.log(products);

const available = products.filter(product => product.stock > 5);

console.log("\nAvailable Products:");
console.log(available);