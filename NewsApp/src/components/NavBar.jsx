import React, { Component } from "react";

export default class NavBar extends Component {
  // List of categories
  categories = [
    "business",
    "entertainment",
    "health",
    "science",
    "sports",
    "technology",
  ];

  render() {
    const { currentCategory, currentPage, onCategoryChange, onPageChange } =
      this.props;

    return (
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark sticky-top">
        <a className="navbar-brand text-info fw-bold" href="#">
          NewsHub
        </a>

        <button
          className="navbar-toggler"
          type="button"
          data-toggle="collapse"
          data-target="#navbarSupportedContent"
          aria-controls="navbarSupportedContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarSupportedContent">
          {/* Left side: Home + Categories */}
          <ul className="navbar-nav mr-auto">
            {/* Home button */}
            <li className="nav-item">
              <button
                className={`nav-link ${
                  currentPage === "news" && currentCategory === "general"
                    ? "text-warning"
                    : "text-white"
                }`}
                style={{
                  background: "none",
                  border: "none",
                  outline: "none",
                  padding: "0.5rem 1rem",
                }}
                onClick={(e) => {
                  e.preventDefault();
                  onCategoryChange("general");
                  onPageChange("news");
                }}
              >
                Home
              </button>
            </li>

            {/* Category buttons */}
            {this.categories.map((cat) => (
              <li className="nav-item" key={cat}>
                <button
                  className={`nav-link ${
                    currentCategory === cat && currentPage === "news"
                      ? "text-warning"
                      : "text-white"
                  }`}
                  style={{
                    background: "none",
                    border: "none",
                    outline: "none",
                    padding: "0.5rem 1rem",
                  }}
                  onClick={(e) => {
                    e.preventDefault();
                    onCategoryChange(cat);
                    onPageChange("news");
                  }}
                >
                  {cat.charAt(0).toUpperCase() + cat.slice(1)}
                </button>
              </li>
            ))}
          </ul>

          {/* Right side: About + Developer */}
          <ul className="navbar-nav ml-auto">
            <li className="nav-item">
              <button
                className={`nav-link ${
                  currentPage === "about" ? "text-warning" : "text-white"
                }`}
                style={{
                  background: "none",
                  border: "none",
                  outline: "none",
                  padding: "0.5rem 1rem",
                }}
                onClick={(e) => {
                  e.preventDefault();
                  onPageChange("about");
                }}
              >
                About
              </button>
            </li>

            <li className="nav-item">
              <button
                className={`nav-link ${
                  currentPage === "developer" ? "text-warning" : "text-white"
                }`}
                style={{
                  background: "none",
                  border: "none",
                  outline: "none",
                  padding: "0.5rem 1rem",
                }}
                onClick={(e) => {
                  e.preventDefault();
                  onPageChange("developer");
                }}
              >
                Developer
              </button>
            </li>
          </ul>
        </div>
      </nav>
    );
  }
}
