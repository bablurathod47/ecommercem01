import React from "react";
import "./App.css";

const phones = [
  {
    name: "iPhone 11 Pro",
    price: "$999",
    img: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400",
  },
  {
    name: "Samsung Galaxy Note10+",
    price: "$799",
    img: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=400",
  },
  {
    name: "Redmi Note",
    price: "$699",
    img: "https://images.unsplash.com/photo-1580910051074-3eb694886505?w=400",
  },
];

const laptops = [
  {
    name: "Asus VivoBook",
    price: "$999",
    img: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400",
  },
  {
    name: "Razer Blade 15",
    price: "$2799",
    img: "https://images.unsplash.com/photo-1517336714739-489689fd1ca8?w=400",
  },
  {
    name: "Xiaomi Mi Notebook",
    price: "$999",
    img: "https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=400",
  },
];

function ProductCard({ item }) {
  return (
    <div className="card">
      <img src={item.img} alt={item.name} />
      <h3>{item.name}</h3>
      <p>{item.price}</p>
      <button>BUY NOW</button>
    </div>
  );
}

export default function App() {
  return (
    <div className="container">

      {/* Navbar */}
      <nav className="navbar">
        <h2>HOT GADGETS</h2>
        <ul>
          <li>Home</li>
          <li>Product</li>
          <li>About Us</li>
          <li>Contact Us</li>
        </ul>
      </nav>

      {/* Hero Section */}
      <section className="hero">
        <div>
          <h1>Macbook Pro</h1>
          <p>
            Contrary to popular belief, Lorem Ipsum is not simply random text.
          </p>
          <button>BUY NOW</button>
        </div>

        <img
          src="https://images.unsplash.com/photo-1517336714739-489689fd1ca8?w=700"
          alt="Macbook"
        />
      </section>

      {/* Smartphones */}
      <section>
        <div className="heading">
          <h2>Smartphone</h2>
          <span>See All</span>
        </div>

        <div className="grid">
          {phones.map((item, index) => (
            <ProductCard key={index} item={item} />
          ))}
        </div>
      </section>

      {/* Laptops */}
      <section>
        <div className="heading">
          <h2>Laptop</h2>
          <span>See All</span>
        </div>

        <div className="grid">
          {laptops.map((item, index) => (
            <ProductCard key={index} item={item} />
          ))}
        </div>
      </section>

      {/* Categories */}
      <section className="categories">
        <h2>Categories</h2>

        <div className="cat-grid">
          <div className="cat-box">Bag</div>
          <div className="cat-box">Beauty</div>
          <div className="cat-box">Shoes</div>

          <img
            src="https://cdn.pixabay.com/photo/2017/01/31/13/14/laptop-2027144_1280.png"
            alt="laptop"
          />
        </div>
      </section>
    </div>
  );
}