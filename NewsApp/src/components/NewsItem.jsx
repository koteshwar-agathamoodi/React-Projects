import React, { Component } from "react";

export default class NewsItem extends Component {
  render() {
    const { title, description, imglink, newsUrl, author, date } = this.props;

    const defaultImage =
      "https://dummyimage.com/600x400/ced4da/000000&text=No+Image";

    return (
      <div className="card h-100">
        {/* News image (fallback if no image provided) */}
        <img
          src={imglink || defaultImage}
          className="card-img-top"
          alt="News"
          style={{ height: "180px", objectFit: "cover" }}
        />

        {/* Card body */}
        <div className="card-body d-flex flex-column">
          {/* Title */}
          <h5 className="card-title text-truncate">
            {title || "No Title"}
          </h5>

          {/* Description */}
          <p className="card-text flex-grow-1">
            {description || "No description available."}
          </p>

          {/* Author & Date */}
          <p className="text-muted mb-1" style={{ fontSize: "0.85rem" }}>
            By {author || "Unknown"} | {date || "Unknown Date"}
          </p>

          {/* Read more button */}
          <a
            href={newsUrl}
            target="_blank"
            rel="noreferrer"
            className="btn btn-dark btn-sm mt-auto"
          >
            Read More
          </a>
        </div>
      </div>
    );
  }
}
onabort