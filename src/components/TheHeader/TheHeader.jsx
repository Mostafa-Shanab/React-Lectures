import { useEffect } from "react";

import "./TheHeader.css";

function TheHeader({ headerLinks }) {
  console.log("BEFORE useEffect inside TheHeader");

  useEffect(() => {
    console.log("useEffect inside TheHeader");
  }, []);
  useEffect(() => {
    console.log("useEffect inside TheHeader UNMOUNT 'Deleted'");
    return () => console.log("useEffect inside TheHeader UNMOUNT 'Deleted' In RETURN");
  }, []);

  console.log("After useEffect inside TheHeader");
  return (
    <header>
      <nav>
        <ul>
          {headerLinks.map(({ title, path }) => (
            <li key={path}>
              <a href={path}>{title}</a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}

export default TheHeader;
