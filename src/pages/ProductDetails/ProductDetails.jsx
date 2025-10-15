import { useEffect } from "react";
import { Container } from "react-bootstrap";

import Card from "react-bootstrap/Card";
import ListGroup from "react-bootstrap/ListGroup";
import useFetchingData from "../../hooks/useFetchingData";

const URL = "https://fakestoreapi.com/products/";

function ProductDetails() {
  console.log("🚀 ~ ProductDetails Component")
  const { isLoading, isError, productData, getProductDetails } =
    useFetchingData(URL);

  // // to automatically get Data
  // useEffect(() => {
  //   getProductDetails();
  // }, []);

  return (
    <div className="product-details">
      <Container>
        <button onClick={getProductDetails}>Get Data</button>
        {isLoading && <div>Loading ....</div>}
        {!isLoading && isError && <div>Error Fetching Data!</div>}
        {!isLoading && !isError && (
          <div>
            <p>Loaded Successfully! id = {productData.id}</p>
            <Card style={{ width: "18rem" }}>
              <Card.Img variant="top" src={productData.image} />
              <Card.Body>
                <Card.Title>Card Title</Card.Title>
                <Card.Text>{productData.title}</Card.Text>
              </Card.Body>
              <ListGroup className="list-group-flush">
                <ListGroup.Item>{productData.category}</ListGroup.Item>
                <ListGroup.Item className="text-center fw-bold">
                  {productData.price} $
                </ListGroup.Item>
                <ListGroup.Item>{productData.description}</ListGroup.Item>
                <ListGroup.Item>{productData.rating.count}</ListGroup.Item>
              </ListGroup>
            </Card>
          </div>
        )}
      </Container>
    </div>
  );
}

export default ProductDetails;
