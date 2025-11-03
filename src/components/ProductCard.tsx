import React from "react";
import {
  Card,
  CardContent,
  CardMedia,
  Typography,
  Button,
  CardActions,
  Box,
} from "@mui/material";

const ProductCard: React.FC<Product> = ({ title, price, image }) => {
  return (
    <Card
      sx={{
        padding: 2,
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        height: "100%",
        borderRadius: 3,
        boxShadow: 3,
        transition: "0.3s",
        "&:hover": { boxShadow: 6, transform: "translateY(-4px)" },
      }}
    >
      <Box>
        <CardMedia component="img" height="200" image={image} alt={title} />
        <CardContent>
          <Typography
            // variant="h7"
            sx={{ fontWeight: 600, textAlign: "center" }}
          >
            {title}
          </Typography>
          <Typography
            variant="body2"
            color="text.secondary"
            sx={{ textAlign: "center" }}
          >
            ${price}
          </Typography>
        </CardContent>
      </Box>
      <CardActions sx={{ mt: "auto" }}>
        <Button fullWidth variant="outlined" color="primary">
          Add to Cart
        </Button>
      </CardActions>
    </Card>
  );
};

export default ProductCard;
