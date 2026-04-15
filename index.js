const express = require("express");
const handlebars = require("express-handlebars");

const app = express();
const hbs = handlebars.create({
  partialsDir: "views/partials",
});

app.engine("handlebars", hbs.engine);
app.set("view engine", "handlebars");

app.use(express.static("public"));

app.get("/", (req, res) => {
  res.render("home");
});

const products = [
  {
    id: 1,
    name: "Produto A",
    price: 10.99,
    description: "Descrição detalhada do Produto A",
  },
  {
    id: 2,
    name: "Produto B",
    price: 19.99,
    description: "Descrição detalhada do Produto B",
  },
  {
    id: 3,
    name: "Produto C",
    price: 5.49,
    description: "Descrição detalhada do Produto C",
  },
];

app.get("/products", (req, res) => {
  const productsWithLink = products.map((product) => ({
    ...product,
    link: `/products/${product.id}`,
  }));

  res.render("products", { products: productsWithLink });
});

app.get("/products/:id", (req, res) => {
  const product = products.find((p) => p.id === parseInt(req.params.id));

  if (!product) {
    return res.status(404).render("404");
  }

  res.render("product-detail", { product });
});

app.listen(3000, () => {
  console.log("Server is running on port 3000");
});
