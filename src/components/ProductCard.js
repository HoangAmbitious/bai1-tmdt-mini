import { Card, CardContent, CardMedia, Button, Typography } from "@mui/material";
import { useNavigate } from "react-router-dom";

const ProductCard = ({ product }) => {
  const navigate = useNavigate();

  return (
    <Card>
      <CardMedia
        component="img"
        height="200"
        image={product.image}
        alt={product.title}
      />
      <CardContent>
        <Typography variant="h6" noWrap>
          {product.title}
        </Typography>
        <Typography>${product.price}</Typography>

        <Button
          variant="outlined"
          onClick={() => navigate(`/product/${product.id}`)}
        >
          Xem chi tiết
        </Button>
      </CardContent>
    </Card>
  );
};

export default ProductCard;
