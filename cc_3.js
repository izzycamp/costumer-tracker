let customers=[
    {
        name: "Axel Herrera",
        email: "axel@gmail.com",
        purchases: ["Notebook", "Pens"]
    },
    {
        name: "Bryan Willis",
        email: "bryanw@gmail.com",
        purchases: ["Backpack"]
    },
    {
       name: "Angelica Mendoza",
       email: "angelicam@gmail.com",
       purchases: ["Laptop Sleeve", "Mouse"]
    }
];

console.log("Initial costumers:", customers);

customers.push({
    name: "David Lee",
    email: "davidlee@gmail.com",
    purchases: ["USB Cable"]
});

customers.shift();

console.log("After add/remove:", customers);

customers[0].email = "bryanmandm@gmail.com";
customers[1].purchases.push("Keyboard");

console.log("After updates:", customers);

customers.forEach(function (customer) {
    console.log(
        `Name: ${customer.name}, Email: ${customer.email}, Total Purchases: ${customer.purchases.length}`
    );
});