import {NavLink,Link} from "react-router-dom";

function Header({ children }) {
  return (
    <>
      <header className="site-header">
        <Link className="site-logo" to="/">My CMS App</Link>
        <nav>
          <ul className="main-nav">
            <li><NavLink to="/country">Countries</NavLink></li>
            <li><NavLink to="/languages">Languages</NavLink></li>
            <li><NavLink to="/states">States</NavLink></li>
          </ul>
        </nav>
      </header>
      {children}
    </>
  );
}
export default Header;