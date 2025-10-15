import { Container } from "react-bootstrap";

import classes from "./TheFooter.module.css";

function TheFooter() {
  return (
    <footer className={classes["cstm-bg"]}>
      <Container>
        <p className="text-center">react project copyright</p>
      </Container>
    </footer>
  );
}

export default TheFooter;
