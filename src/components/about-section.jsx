import "./about-section.css";

function AboutSection() {
  return (
    <section className="about">
      <h2>About Us</h2>
      <p className="about-text">
        Sagittis nibh scelerisque vitae eget vulputate sem elementum sed neque nisi 
        felis non ultrices massa id egestas quam velit pretium nu.
      </p>

      <div className="about-cards">
        <div className="about-card">
          <img src="/calendar.png" className="about-img" />
          <h3>1. Schedule online</h3>
          <p>
           Sagittis nibh scelerisque vitae egetolment <br /> vulputate sem elementum.
          </p>
        </div>

        <div className="about-card">
          <img src="/card.png" className="about-img" />
          <h3>2. Pay online easily</h3>
          <p>
            Vitae ut accumsan blandit ullamcorperl <br /> ipsum sed dui gravida amet at nunc.
          </p>
        </div>

        <div className="about-card">
          <img src="/cleaning.png" className="about-img" />
          <h3>3. Get your house cleaned</h3>
          <p>
            Nunc maecenas sollicitudin metus tellus <br /> mattis sed porttitor cursus.
          </p>
        </div>
      </div>

      <div className="about-buttons">
        <button className="quote-btn">Get a free quote</button>
        <button className="white-btn">Explore services</button>
      </div>
    </section>
  );
}

export default AboutSection;
