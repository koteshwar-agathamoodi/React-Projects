import React, { Component } from "react";
import profileImg from "../assets/img4.jpg"; // Correct path

export default class Developer extends Component {
  render() {
    return (
      <div className="container my-5">
        <h2 className="text-center mb-4">Developer Profile</h2>
        <div className="card p-4 shadow-sm">
          <div className="row">
            {/* Profile Picture */}
            <div className="col-md-4 text-center">
              <img
                src={profileImg}
                alt="Developer"
                className="rounded-circle img-fluid mb-3"
              />
            </div>

            {/* Profile Info */}
            <div className="col-md-8">
              <h4>Koteshwar Rao Agathamoodi</h4>
              <p>
                Passionate software developer specializing in <strong>Java Full Stack Development</strong>.
                Experienced in building modern web applications using Java, Spring Boot, REST APIs, and
                front-end technologies like React.js, HTML, CSS, and JavaScript.
              </p>

              <h5>Skills & Expertise:</h5>
              <ul>
                <li>Java (Core, OOP, Collections, Streams)</li>
                <li>Spring Boot, Spring MVC, Spring Security</li>
                <li>RESTful APIs</li>
                <li>Front-end: React.js, HTML5, CSS3, JavaScript</li>
                <li>Database: MySQL, PostgreSQL</li>
                <li>Version Control: Git & GitHub</li>
                <li>Agile Development & Team Collaboration</li>
              </ul>

              <p className="text-muted mt-3">
                &copy; 2026 Koteshwar Rao Agathamoodi
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }
}
