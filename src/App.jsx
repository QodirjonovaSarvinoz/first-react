import "./App.css";

function App() {
  return (
    <div className="container">
      <nav className="navbar">
        <div className="nav-left">
          <img src="/logo.png" alt="logo" />
        </div>

        <ul className="nav-links">
          <li>Home</li>
          <li>About</li>
          <li>Services</li>
          <li>Articles</li>
          <li>Contact</li>
        </ul>

        <div className="nav-right">
          <span>Cart (0)</span>
          <button className="quote-btn">Get a free quote</button>
        </div>
      </nav>

      <section className="hero">
        <div className="hero-left">
          <h1>Quality cleaning<br />for your home</h1>
          <p>
            Condimentum mauris sit cursus amet id non neque pharetra <br /> nulla ornare sed facilisis senectus dapibus nibh ultrices eget <br /> suscipit aliquet et nulla magna lacus penatibus.
          </p>

          <div className="hero-buttons">
            <button className="quote-btn">Get a free quote</button>

            <div className="call-box">
              <div className="call-icon">
                <img src="/call.png" alt="call" />
              </div>
              <div>
                <p className="small">CALL US NOW</p>
                <strong>(414) 567 - 2109</strong>
              </div>
            </div>
          </div>
        </div>

        <div className="hero-right">
          <img src="/cleaner.png" className="hero-img" />
        </div>
      </section>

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
            Sagittis nibh scelerisque vitae egetmolent vulputate sem elementum.
          </p>
        </div>

        <div className="about-card">
          <img src="/card.png" className="about-img" />
          <h3>2. Pay online easily</h3>
          <p>
            Vitae ut accumsan blandit ullamcorperl ipsum sed dui gravida amet at nunc.
          </p>
        </div>

        <div className="about-card">
          <img src="/cleaning.png" className="about-img" />
          <h3>3. Get your house cleaned</h3>
          <p>
            Nunc maecenas sollicitudin metus tellus mattis sed porttitor cursus.
          </p>
        </div>
      </div>

      <div className="about-buttons">
        <button className="quote-btn">Get a free quote</button>
        <button className="white-btn">Explore services</button>
      </div>
    </section>
  <section>
    
  </section>
    </div>

  );
}




import AboutSection from "./components/about-section";

export default App;
