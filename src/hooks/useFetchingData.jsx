import { useState } from "react";
import { useParams } from "react-router";

function useFetchingData(url) {
  const { id } = useParams();
  const [isLoading, setIsLoading] = useState(true);
  const [isError, setIsError] = useState(false);
  const [productData, setProductData] = useState(null);

  const getProductDetails = async () => {
    try {
      console.log("🚀 ~ getProductDetails ~ Number(id):", isNaN(id));
      if (isNaN(id)) throw new Error("Invalid ID!");
      const response = await fetch(`${url}${id}`);
      if (!response.ok) throw new Error("Failed to Fetch Data! Shanab");
      const data = await response.json();
      setProductData(data);
      console.log("🚀 ~ ProductDetails ~ data:", data);
    } catch (err) {
      console.error("error : ", err);
      setIsError(true);
    } finally {
      console.log("Finally !!!");
      setIsLoading(false);
    }
  };

  return {
    isLoading,
    isError,
    productData,
    getProductDetails,
  };
}

export default useFetchingData;
