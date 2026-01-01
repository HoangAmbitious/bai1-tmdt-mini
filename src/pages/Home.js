import { useEffect, useState } from "react";
import axios from "axios";
import { Grid, Container, Typography } from "@mui/material";
import ProductCard from "../components/ProductCard";

const Home = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    axios
      .get("https://fakestoreapi.com/products")
      .then((res) => setProducts(res.data));
  }, []);

  return (
    <Container>
      <Typography variant="h4" mt={3} mb={3}>
        Product List
      </Typography>

      <Grid container spacing={2}>
        {products.map((p) => (
          <Grid item xs={12} sm={6} md={4} key={p.id}>
            <ProductCard product={p} />
          </Grid>
        ))}
      </Grid>
    </Container>
  );
};

export default Home;
