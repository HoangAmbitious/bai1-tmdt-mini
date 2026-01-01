import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import { Container, Typography, Button } from "@mui/material";

const ProductDetail = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    axios
      .get(`https://fakestoreapi.com/products/${id}`)
      .then((res) => setProduct(res.data));
  }, [id]);

  const addToCart = () => {
    const carts = JSON.parse(localStorage.getItem("carts")) || [];
    carts.push(product.id);
    localStorage.setItem("carts", JSON.stringify(carts));
    alert("Đã thêm vào giỏ hàng");
  };

  if (!product) return null;

  return (
    <Container>
      <Typography variant="h4">{product.title}</Typography>
      <img src={product.image} width="300" alt="" />
      <Typography>{product.description}</Typography>
      <Typography variant="h6">${product.price}</Typography>

      <Button variant="contained" onClick={addToCart}>
        Thêm vào giỏ hàng
      </Button>
    </Container>
  );
};

export default ProductDetail;
