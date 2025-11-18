const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000;

// Serve static files from the "public" folder
app.use(express.static(path.join(__dirname, 'public')));

// Product data (in-memory)
const products = [
    { id: 1, name: "Laptop", category: "Electronics", price: 45000, inStock: true },
    { id: 2, name: "Smartphone", category: "Electronics", price: 25000, inStock: true },
    { id: 3, name: "Headphones", category: "Accessories", price: 2000, inStock: false },
    { id: 4, name: "Desk Chair", category: "Furniture", price: 7000, inStock: true },
    { id: 5, name: "Mouse", category: "Accessories", price: 1500, inStock: false }
];

// GET /products - Return all products
app.get('/products', (req, res) => {
    res.json(products);
});

// GET /products/categories - Return unique categories
app.get('/products/categories', (req, res) => {
    const categories = [...new Set(products.map(product => product.category))];
    res.json({ categories });
});

// GET /products/instock - Return only products in stock
app.get('/products/instock', (req, res) => {
    const inStockProducts = products.filter(product => product.inStock);
    res.json(inStockProducts);
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});