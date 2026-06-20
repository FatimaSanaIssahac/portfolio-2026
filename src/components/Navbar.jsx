import "./Navbar.css";

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="navbar-logo">
        Fatima Sana
      </div>

      <div className="navbar-links">
        <a href="#about">About</a>
        <a href="#skills">Skills</a>
        <a href="#projects">Projects</a>
        <a href="#leadership">Leadership</a>
        <a href="#contact">Contact</a>
      </div>
    </nav>
  );
};

export default Navbar;