import "./Recommended.css";
import logo from "./assets/logo2.png";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { FaSearch, FaUser } from "react-icons/fa";

const recommendedBooks = [
  {
    id: 1,
    title: "Clean Code",
    author: "Robert C. Martin",
    image: "https://via.placeholder.com/150"
  },
  {
    id: 2,
    title: "Atomic Habits",
    author: "James Clear",
    image: "https://via.placeholder.com/150"
  },
  {
    id: 3,
    title: "Deep Work",
    author: "Cal Newport",
    image: "https://via.placeholder.com/150"
  },
  {
    id: 4,
    title: "The Alchemist",
    author: "Paulo Coelho",
    image: "https://via.placeholder.com/150"
  }
];

const Recommended = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("RECOMMENDED");

  const menuItems = ["HOME", "BOOKS", "CART", "RECOMMENDED"];

  const handleMenuClick = (item) => {
    setActiveTab(item);

    if (item === "HOME") {
      navigate("/dashboard");
    } else if (item === "BOOKS") {
      navigate("/books");
    } else if (item === "CART") {
      navigate("/cart");
    }
  };

  return (
    <div className="recommended-container">
      {/* Header */}
      <header className="header">
        <div className="logo-container">
          <img src={logo} alt="Librora Logo" className="logo-img" />
          <h1 className="logo-text">LIBRORA</h1>
        </div>

        <div className="header-right">
          <div className="search-box">
            <FaSearch className="search-icon" />
            <input
              type="text"
              placeholder="Search books..."
              className="search-input"
            />
          </div>

          <div className="profile-icon">
            <FaUser />
          </div>
        </div>
      </header>

      {/* Navigation */}
      <nav className="nav">
        {menuItems.map((item) => (
          <span
            key={item}
            className={`nav-item ${activeTab === item ? "active" : ""}`}
            onClick={() => handleMenuClick(item)}
          >
            {item}
          </span>
        ))}
      </nav>

      <div className="recommended-content">
        <h2 className="section-title">Recommended For You</h2>

        <div className="book-grid">
          {recommendedBooks.map((book) => (
            <div key={book.id} className="book-card">
              <div className="book-image">
                <img src={book.image} alt={book.title} />
              </div>
              <div className="book-info">
                <h3>{book.title}</h3>
                <p className="author">{book.author}</p>
                <button className="add-btn">Add to Cart</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Recommended;