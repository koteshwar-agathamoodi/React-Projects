import React, { Component } from "react";

export default class About extends Component {
  render() {
    return (
      <div className="container my-5">
        <h2 className="text-center mb-4">About NewsHub</h2>
        <p>
          Welcome to <strong>NewsHub</strong> – your one-stop platform for the
          latest news from around the world. Stay updated with breaking news,
          top headlines, and articles from various categories including business,
          entertainment, health, science, sports, and technology.
        </p>
        <p>
          <strong>Features:</strong>
        </p>
        <ul>
          <li>Browse news by category or view the latest general news.</li>
          <li>Pagination support to navigate through multiple pages of articles.</li>
          <li>Read full articles via external links with one click.</li>
          <li>Fallback articles are shown in case of API errors.</li>
        </ul>
        <p>
          NewsHub is built with <strong>React</strong> and powered by{" "}
          <a
            href="https://newsapi.org/"
            target="_blank"
            rel="noreferrer"
            className="text-decoration-none"
          >
            NewsAPI.org
          </a>
          .
        </p>
        <p className="text-muted">&copy; 2026 NewsHub. All rights reserved.</p>
      </div>
    );
  }
}
