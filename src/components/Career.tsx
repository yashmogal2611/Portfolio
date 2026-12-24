import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          Education <span>&</span>
          <br /> experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>B.E. - Artificial Intelligence & Data Science</h4>
                <h5>Dr. D. Y. Patil Institute of Technology, Pimpri, Pune</h5>
              </div>
              <h3>2027</h3>
            </div>
            <p>
              Final-year student, August 2023 to May 2027. CGPA: 8.0 / 10.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Higher Secondary Certificate (HSC)</h4>
                <h5>Deogiri College, Aurangabad, Maharashtra</h5>
              </div>
              <h3>2022</h3>
            </div>
            <p>
              Maharashtra State Board. Percentage: 81.83%.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Secondary School Certificate (SSC)</h4>
                <h5>Wonder Garten Highschool, Aurangabad</h5>
              </div>
              <h3>2020</h3>
            </div>
            <p>
              Maharashtra State Board. Percentage: 90.60%.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Artificial Intelligence Intern</h4>
                <h5>CodeAlpha - Virtual Internship</h5>
              </div>
              <h3>2026</h3>
            </div>
            <p>
              January 1 to January 30, 2026. Built NLP chatbot applications and
              a multilingual translation tool using Python, REST APIs, JSON,
              and debugging workflows.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
