"use client";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import "./dashboard.css";

export default function Dashboard() {
  const [user, setUser] = useState(null);
  const router = useRouter();

  useEffect(() => {
    const stored = localStorage.getItem("user");
    if (!stored) {
      router.push("/login");
    } else {
      setUser(JSON.parse(stored));
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("user");
    router.push("/login");
  };

  const products = [
    {
      name: "Apple iPhone 15",
      image: "https://via.placeholder.com/150",
    },
    {
      name: "Samsung Galaxy S24",
      image: "https://via.placeholder.com/150",
    },
    {
      name: "Sony Headphones",
      image: "https://via.placeholder.com/150",
    },
    {
      name: "Amazon Echo Dot",
      image: "https://via.placeholder.com/150",
    },
    {
      name: "MacBook Air M2",
      image: "https://via.placeholder.com/150",
    },
    {
      name: "Fitbit Versa 4",
      price: "$179",
      image: "https://via.placeholder.com/150",
    },
  ];

  return (
    <div className="dashboard-wrapper">
      {/* Sidebar */}
      <aside className="sidebar">
        <h2>Dashboard</h2>
        <ul>
          <li>Home</li>
          <li>Orders</li>
          <li>Wishlist</li>
          <li>Profile</li>
          <li>Settings</li>
          <li onClick={handleLogout} className="logout-link">
            Logout
          </li>
        </ul>
      </aside>

      {/* Main content */}
      <main className="main-content">
        {/* Top navbar */}
        <div className="top-navbar">
          <h1>Welcome, {user ? user.name : "Loading"} </h1>
        </div>

        {/* Banner */}
        <div className="banner">
          <h2>Special Deals for You</h2>
          <p>Check out our latest offers and discounts!</p>
        </div>

        {/* Products grid */}
        <div className="products-grid">
          {products.map((product, idx) => (
            <div key={idx} className="product-card">
              <img src={product.image} alt={product.name} />
              <h3>{product.name}</h3>
              <p className="price">{product.price}</p>
              <button>Add to Cart</button>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
