import { Container, Nav } from "react-bootstrap";
import { NavLink, Link } from "react-router";

import classes from "./TheHeader.module.css";

const navLinks = [
  { path: "/", title: "Home" },
  { path: "/admin", title: "Admin" },
  { path: "/cart", title: "Cart" },
  { path: "/product-details/1", title: "Product Details" },
  { path: "/category", title: "Category" },
  { path: "/login", title: "Login" },
  { path: "/register", title: "Register" },
];
function TheHeader() {
  return (
    <header className={classes["cstm-bg"]}>
      <Container>
        <Nav>
          <ul className="nav-list">
            {navLinks.map(({ path, title }) => (
              <li key={path} className="nav-item">
                <NavLink to={path} className={classes["child-item"]}>
                  {title}
                </NavLink>
              </li>
            ))}
          </ul>
        </Nav>
      </Container>
    </header>
  );
}

export default TheHeader;
