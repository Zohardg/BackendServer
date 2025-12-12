const router = require("express").Router();
const fs = require("fs");
const path = require("path");
const filePath = path.join(__dirname, "products.json");


router.get("/", (req, res)=> {
    try {
    const data = fs.readFileSync(filePath, "utf-8");
    const products = JSON.parse(data);
    res.json(products);
    }
    catch(err) {
        res.status(500).json({ error: " the file students.json was not found " });
    }
})

router.post("/", (req, res) => {
    const newProduct = req.body;
    const data = fs.readFileSync(filePath, "utf-8");
    const products = JSON.parse(data);
    products.push(newProduct);
    fs.writeFileSync(filePath, JSON.stringify(products));
    res.status(201).json(newProduct);
});

router.delete("/:id", (req, res) => {
    const id = Number(req.params.id);
    const data = fs.readFileSync(filePath, "utf-8");
    const products = JSON.parse(data);
    products = products.filter(product => product.id !== id);
    fs.writeFileSync(filePath, JSON.stringify(products));
    res.json(products)
});
module.exports = router;