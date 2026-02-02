import { useState } from "react";
import { useNavigate } from "react-router-dom";

import "./Dashboard.css";
import logo from "./assets/logo2.png";
import {
  FaBook,
  FaList,
  FaRecycle,
  FaUsers,
  FaUser,
  FaTags,
  FaSearch,
  FaMicrophone,
  FaBell,
  FaDownload,
  FaUpload,
  FaFire,
  FaTrophy,
  FaClock
} from "react-icons/fa";

const stats = [
  { icon: <FaBook />, count: 2, label: "Books Listed", color: "green" },
  { icon: <FaList />, count: 6, label: "Times Books Issued", color: "blue" },
  { icon: <FaRecycle />, count: 3, label: "Times Books Returned", color: "brown" },
  { icon: <FaUsers />, count: 6, label: "Registered Users", color: "red" },
  { icon: <FaUser />, count: 2, label: "Authors Listed", color: "green" },
  { icon: <FaTags />, count: 6, label: "Listed Categories", color: "blue" }
];

const recentActivities = [
  { id: 1, action: "You issued", book: "The Great Gatsby", time: "Yesterday" },
  { id: 2, action: "You returned", book: "To Kill a Mockingbird", time: "2 days ago" },
  { id: 3, action: "Book due in", book: "1984", time: "3 days" },
  { id: 4, action: "New arrival", book: "Atomic Habits", time: "Today" },
  { id: 5, action: "You issued", book: "Dune", time: "5 days ago" }
];

const notifications = [
  { id: 1, type: "due", message: "Book '1984' due in 3 days", icon: <FaClock /> },
  { id: 2, type: "arrival", message: "New book 'Atomic Habits' arrived", icon: <FaFire /> },
  { id: 3, type: "offer", message: "Special offer: 20% on new arrivals", icon: <FaTags /> }
];

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState("HOME");
  const [userName] = useState("Sarah");
  const [booksReadThisMonth] = useState(7);
  const [showNotifications, setShowNotifications] = useState(false);
  const [unreadCount] = useState(3);
  const navigate = useNavigate();

  const menuItems = ["HOME", "BOOKS", "CART", "RECOMMENDED"];

  const handleMenuClick = (item) => {
    setActiveTab(item);

    if (item === "BOOKS") {
      navigate("/books");
    } else if (item === "CART") {
      navigate("/cart");
    } else if (item === "RECOMMENDED") {
      navigate("/recommended");
    }
  };

  const handleIssueBook = () => {
    navigate("/books");
  };

  const handleReturnBook = () => {
    navigate("/cart");
  };

  return (
    <div className="dashboard-container">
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
            <FaMicrophone className="audio-search-icon" />
          </div>

          {/* Notifications Bell */}
          <div className="notification-bell" onClick={() => setShowNotifications(!showNotifications)}>
            <FaBell className="bell-icon" />
            {unreadCount > 0 && <span className="notification-badge">{unreadCount}</span>}
            
            {/* Notification Dropdown */}
            {showNotifications && (
              <div className="notification-dropdown">
                <h4>Notifications</h4>
                {notifications.map((notif) => (
                  <div key={notif.id} className="notification-item">
                    <span className="notif-icon">{notif.icon}</span>
                    <p className="notif-message">{notif.message}</p>
                  </div>
                ))}
              </div>
            )}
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

      {/* Welcome Section */}
      <div className="welcome-section">
        <h2 className="welcome-title">Welcome back, <span className="user-name">{userName}</span>! 👋</h2>
        <p className="welcome-subtitle">Here's your reading progress and library activities</p>
      </div>

      {/* Quick Actions & Progress Tracker */}
      <div className="quick-actions-row">
        {/* Progress Tracker */}
        <div className="progress-tracker">
          <div className="progress-header">
            <FaTrophy className="progress-icon" />
            <h3>Reading Progress</h3>
          </div>
          <div className="progress-content">
            <p className="progress-stat">{booksReadThisMonth} <span>books read this month</span></p>
            <div className="progress-bar">
              <div className="progress-fill" style={{ width: `${(booksReadThisMonth / 10) * 100}%` }}></div>
            </div>
            <p className="progress-target">Goal: 10 books/month</p>
          </div>
        </div>

        {/* Quick Action Buttons */}
        <div className="quick-action-buttons">
          <button className="action-btn issue-btn" onClick={handleIssueBook}>
            <FaDownload className="btn-icon" />
            <span>Issue Book</span>
          </button>
          <button className="action-btn return-btn" onClick={handleReturnBook}>
            <FaUpload className="btn-icon" />
            <span>Return Book</span>
          </button>
        </div>
      </div>

      {/* Two Column Layout: Stats and Activity Feed */}
      <div className="dashboard-main">
        {/* Left: Stats */}
        <div className="stats-section">
          <h3 className="section-title">Library Statistics</h3>
          <div className="stats-grid">
            {stats.map((item, index) => (
              <div key={index} className={`stat-card ${item.color}`}>
                <div className="stat-icon">{item.icon}</div>
                <h3>{item.count}</h3>
                <p>{item.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Recent Activity Feed */}
        <div className="activity-feed">
          <h3 className="section-title">Recent Activity</h3>
          <ul className="activity-list">
            {recentActivities.map((activity, index) => (
              <li key={activity.id} className="activity-item" style={{ animationDelay: `${index * 100}ms` }}>
                <div className="activity-avatar">
                  <FaBook />
                </div>
                <div className="activity-content">
                  <p className="activity-text">
                    <strong>{activity.action}</strong> <em>{activity.book}</em>
                  </p>
                  <span className="activity-time">{activity.time}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
