export default function Navbar() {
  return (
    <header className="site-header">
      <div className="logo-container">
        <div className="logo">
          <div className="logo-char">
            <span className="span-text"></span> A
          </div>
        </div>
      </div>

      <nav className="nav-bar">
        <ul className="nav-list">
          <li><a href="#about">About</a></li>
          <li><a href="#experience">Experience</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#contact">Contact</a></li>
          <li>
            <a href="/files/Anas_Abualsuod_CV.pdf" className="resume-btn" download>
              Resume
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
}