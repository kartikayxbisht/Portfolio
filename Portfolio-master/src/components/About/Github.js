import React from "react";
import GitHubCalendar from "react-github-calendar";
import { Row } from "react-bootstrap";

function Github() {
  return (
    <>
      {/* GitHub Section */}
      <Row
        style={{
          justifyContent: "center",
          paddingBottom: "20px",
          color: "white",
        }}
      >
        <h1 className="project-heading pb-4">
          Days I <strong className="purple">Code</strong>
        </h1>

        <GitHubCalendar
          username="kartikayxbisht"
          blockSize={20}
          blockMargin={5}
          color="#c084f5"
          fontSize={16}
        />
      </Row>

    </>
  );
}

export default Github;