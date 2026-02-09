import React, { Component } from "react";
import NewsItem from "./NewsItem";

export default class News extends Component {
  fallbackArticles = [
    {
      source: { id: null, name: "Press Herald" },
      author: "Andrew Rice, Morgan Womack",
      title:
        "Cumberland County DA cancels news conference on ICE activity after state court concern",
      description:
        "Officials in Maine's largest cities anticipate increased ICE activity.",
      url: "https://www.pressherald.com/",
      urlToImage:
        "https://www.pressherald.com/wp-content/uploads/sites/4/2026/01/MixCollage-15-Jan-2026-04-08-PM-7984.jpg?w=780",
      publishedAt: new Date().toISOString(),
    },
  ];

  constructor(props) {
    super(props);
    this.state = {
      articles: [],
      loading: false,
      error: null,
      page: 1,
    };
  }

  updateDocumentTitle = () => {
    const cat = this.props.category
      ? this.props.category.toUpperCase()
      : "GENERAL";
    document.title = `${cat} - NewsHub`;
  };

  componentDidMount() {
    this.updateDocumentTitle();
    this.fetchNews();
  }

  componentDidUpdate(prevProps) {
    if (prevProps.category !== this.props.category) {
      this.setState({ page: 1 }, () => {
        this.updateDocumentTitle();
        this.fetchNews();
      });
    }
  }

  fetchNews = async () => {
    this.setState({ loading: true });
    const { page } = this.state;
    const category = this.props.category;

    const url = `https://newsapi.org/v2/top-headlines?country=us&category=${category}&page=${page}&pageSize=10&apiKey=caad84d1b0a046608b2600e2c34d0499`;

    try {
      const response = await fetch(url);
      const data = await response.json();

      if (data.status === "ok" && data.articles.length > 0) {
        this.setState({
          articles: data.articles,
          loading: false,
          error: null,
        });
      } else {
        this.setState({
          articles: this.fallbackArticles,
          loading: false,
          error: data.message || "No articles found",
        });
      }
    } catch (error) {
      this.setState({
        articles: this.fallbackArticles,
        loading: false,
        error: error.message,
      });
    }
  };

  handlePreClick = async () => {
    if (this.state.page > 1) {
      await this.setState({ page: this.state.page - 1 });
      this.fetchNews();
    }
  };

  handleNextClick = async () => {
    await this.setState({ page: this.state.page + 1 });
    this.fetchNews();
  };

  render() {
    const { articles, loading, error, page } = this.state;
    const category = this.props.category;

    return (
      <div className="m-4">
        <h2 className="mb-4 text-center">
          {category.toUpperCase()} - NewsHub
        </h2>

        {loading && <p className="text-center">Loading...</p>}
        {error && <p className="text-danger text-center">{error}</p>}

        {/* Row with spacing between rows and columns */}
        <div className="col mb-5">
        <div className="row row-cols-lg-5 row-cols-md-3 row-cols-sm-2 g-4 gy-4">
          {articles.map((article) => {
            const formattedDate = article.publishedAt
              ? new Date(article.publishedAt).toLocaleString()
              : "Unknown Date";

            return (
              <div className="col" key={article.url}>
                <NewsItem
                  title={article.title}
                  description={article.description}
                  imglink={article.urlToImage}
                  newsUrl={article.url}
                  author={article.author}
                  date={formattedDate}
                />
              </div>
            );
          })}
        </div>
        </div>

        {/* Pagination buttons */}
        <div className="d-flex justify-content-center mt-4">
          <button
            className="btn btn-dark m-2"
            disabled={page <= 1}
            onClick={this.handlePreClick}
          >
            &larr; Previous
          </button>

          <button className="btn btn-dark m-2" onClick={this.handleNextClick}>
            Next &rarr;
          </button>
        </div>
      </div>
    );
  }
}
