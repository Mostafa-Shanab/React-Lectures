import { Container, Nav } from "react-bootstrap";
import "./TheHeader.css";
import { NavLink, Link } from "react-router";

const navLinks = [
  { path: "/", title: "Home" },
  { path: "/cart", title: "Cart" },
  { path: "/product-details", title: "Product Details" },
  { path: "/category", title: "Category" },
  { path: "/login", title: "Login" },
  { path: "/register", title: "Register" },
];
function TheHeader() {
  return (
    <header>
      <Container>
        <Nav>
          <ul className="nav-list">
            {navLinks.map(({ path, title }) => (
              <li key={path} className="nav-item">
                <NavLink to={path}>{title}</NavLink>
              </li>
            ))}
          </ul>
        </Nav>
      </Container>
    </header>
  );
}

export default TheHeader;
