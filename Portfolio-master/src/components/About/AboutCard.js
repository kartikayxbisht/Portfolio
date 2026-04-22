import React from "react";
import Card from "react-bootstrap/Card";
import { ImPointRight } from "react-icons/im";

function AboutCard() {
  return (
    <Card className="quote-card-view">
      <Card.Body>
        <blockquote className="blockquote mb-0">
          <p style={{ textAlign: "justify" }}>
            Hi everyone! I’m <span className="purple">Kartikay Bisht</span>{" "}
            from <span className="purple">Uttarakhand, India</span>.
            <br />
            I’m currently pursuing my Bachelors in{" "}
            <span className="purple">Computer Science and Engineering</span> from{" "}
            <span className="purple">Chandigarh University</span>.
            <br />In my Academic Journey I hold{" "}
            <span className="purple">CGPA of 7.8 </span> and hands of experience on problem solving{" "}
            <br />
            <br />
            Outside of coding, I love engaging in activities that keep me
            creative and inspired:
          </p>

          <ul>
            <li className="about-activity">
              <ImPointRight /> Playing Games 🎮
            </li>
            <li className="about-activity">
              <ImPointRight /> Cooking 🧑‍🍳
            </li>
            <li className="about-activity">
              <ImPointRight /> Traveling and Exploring New Places 🌍
            </li>
          </ul>

          <p style={{ color: "rgb(155 126 172)" }}>
            "Strive to solve things that make a difference!"{" "}
          </p>
          <footer className="blockquote-footer">Kartikay</footer>
        </blockquote>
      </Card.Body>
    </Card>
  );
}

export default AboutCard;
