import { useEffect, useState } from "react";
import axios from "axios";
import { Container, Typography } from "@mui/material";

const Cart = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const cartIds = JSON.parse(localStorage.getItem("carts")) || [];

    Promise.all(
      cartIds.map((id) =>
        axios.get(`https://fakestoreapi.com/products/${id}`)
      )
    ).then((res) => setProducts(res.map((r) => r.data)));
  }, []);

  const total = products.reduce((sum, p) => sum + p.price, 0);

  return (
    <Container>
      <Typography variant="h4">Cart</Typography>

      {products.map((p) => (
        <Typography key={p.id}>
          {p.title} - ${p.price}
        </Typography>
      ))}

      <Typography variant="h6">Total: ${total}</Typography>
    </Container>
  );
};

export default Cart;
