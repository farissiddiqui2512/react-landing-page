import './App.css';

function App() {

  const handleClick = () => {
    alert("Welcome! Thanks for clicking the button 🚀");
  };

  return (
    <>
      {/* Header */}
      <header>
        <nav>
          <h1 className="logo">SIDDIQUI CLOTHING BRAND</h1>
          <ul>
            <li><a href="#">Home</a></li>
            <li><a href="#">About</a></li>
            <li><a href="#">Services</a></li>
            <li><a href="#">Contact</a></li>
          </ul>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="hero">
        <h2>Welcome to My Landing Page</h2>
        <p>This is a simple landing page which contains React & Javascipt.</p>
        <button className="btn" onClick={handleClick}>Get Started</button>
      </section>

      {/* Footer */}
      <footer>
        <p>© 2025 MyBrand | All Rights Reserved</p>
      </footer>
    </>
  );
}

export default App;
