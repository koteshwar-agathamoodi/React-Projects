import React, { Component } from "react";
import NavBar from "./components/NavBar";
import News from "./components/News";
import About from "./components/About";
import Developer from "./components/Developer";

export default class App extends Component {
  constructor() {
    super();
    this.state = {
      category: "general",
      currentPage: "news",
    };
  }

  handleCategoryChange = (newCategory) => {
    this.setState({ category: newCategory, currentPage: "news" });
  };

  handlePageChange = (page) => {
    this.setState({ currentPage: page });
  };

  render() {
    const { category, currentPage } = this.state;

    return (
      <div>
        <NavBar
          currentCategory={category}
          currentPage={currentPage}
          onCategoryChange={this.handleCategoryChange}
          onPageChange={this.handlePageChange}
        />

        {currentPage === "news" && <News category={category} />}
        {currentPage === "about" && <About />}
        {currentPage === "developer" && <Developer />}
      </div>
    );
  }
}
