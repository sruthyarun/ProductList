import { useState } from "react";
import Navbar from "./components/Navbar";
import ProductList from "./components/ProductList";
import productsData from "./data/products";
import "./App.css";

function App() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("");

  let products = [...productsData];

  // Search
  products = products.filter((product) =>
    product.name.toLowerCase().includes(search.toLowerCase())
  );

  // Category Filter
  if (category !== "All") {
    products = products.filter(
      (product) => product.category === category
    );
  }

  // Sorting
  if (sort === "low-high") {
    products.sort((a, b) => a.price - b.price);
  }

  if (sort === "high-low") {
    products.sort((a, b) => b.price - a.price);
  }

  if (sort === "rating") {
    products.sort((a, b) => b.rating - a.rating);
  }

  const categories = [
    "All",
    ...new Set(productsData.map((item) => item.category))
  ];

  return (
    <>
      <Navbar />
      <header className="header">
        <h1></h1>
      </header>

      <div className="controls">
        <input
          type="text"
          placeholder="Search Product..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          {categories.map((cat) => (
            <option key={cat}>
              {cat}
            </option>
          ))}
        </select>

        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
        >
          <option value="">Sort By</option>
          <option value="low-high">
            Price: Low to High
          </option>
          <option value="high-low">
            Price: High to Low
          </option>
          <option value="rating">
            Rating
          </option>
        </select>
      </div>

      <ProductList products={products} />
    </>
  );
}

export default App;