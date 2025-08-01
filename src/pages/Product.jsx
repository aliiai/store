import axios from "axios";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

export default function Product() {
  const [Product, setProduct] = useState([]);
const {id} = useParams()

  const fetchData = async () => {
    try {
      const response = await axios.get(`https://fakestoreapi.com/products/${id}`);
      setProduct(response.data);
    } catch (error) {
      console.error("Error fetching data:", error); // Proper error logging
    }
  };
  useEffect(() => {
    fetchData();
  }, []);
  return (
    <div>
      <img src={Product.image} alt="" width={200} height={200} />
      <h1>title : {Product.title}</h1>
      <p>description : {Product.description}</p>
      <h3>Price : {Product.price}</h3>
    </div>
  );
}
