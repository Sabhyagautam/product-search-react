import React, { useState } from "react";
import "./App.css";

function App() {
const products = [
  {
    id: 1,
    name: "Laptop",
    category: "Electronics",
    price: "$900",
    img: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8"
  },
  {
    id: 2,
    name: "Phone",
    category: "Electronics",
    price: "$600",
    img: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9"
  },
  {
    id: 3,
    name: "Shirt",
    category: "Clothing",
    price: "$40",
    img: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab"
  },
  {
    id: 4,
    name: "Shoes",
    category: "Clothing",
    price: "$120",
    img: "https://images.unsplash.com/photo-1542291026-7eec264c27ff"
  },
  {
    id: 5,
    name: "Apple",
    category: "Food",
    price: "$3",
    img: "https://images.unsplash.com/photo-1567306226416-28f0efdc88ce"
  },
  {
  id: 6,
  name: "Banana",
  category: "Food",
  price: "$2",
  img: "https://images.unsplash.com/photo-1574226516831-e1dff420e12"
}
];
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const filteredProducts = products.filter((product) => {
    return (
      product.name.toLowerCase().includes(search.toLowerCase()) &&
      (category === "All" || product.category === category)
    );
  });

  return (
    <div className="container">

      <h1>Product Search</h1>

      <div className="controls">

        <input
          type="text"
          placeholder="Search product..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="All">All</option>
          <option value="Electronics">Electronics</option>
          <option value="Clothing">Clothing</option>
          <option value="Food">Food</option>
        </select>

      </div>

      <div className="product-grid">

        {filteredProducts.map((product) => (
          <div key={product.id} className="card">

            <img src={product.img} alt={product.name} />

            <h3>{product.name}</h3>

            <p>{product.category}</p>

            <span className="price">{product.price}</span>

          </div>
        ))}

      </div>

    </div>
  );
}

export default App;