import {
  Grid,
  Typography,
  Container,
  CircularProgress,
  Alert,
} from "@mui/material";
import ProductCard from "./ProductCard";
import { useEffect, useState } from "react";
import { getProducts } from "../service/api";

const ProductGrid: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const data = await getProducts();
        setProducts(data);
      } catch (error: unknown) {
        console.error("Failed to fetch products:", error);
        setError(
          `Failed to load products. ${
            error instanceof Error ? error.message : ""
          }`
        );
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  if (loading) {
    return (
      <Container sx={{ py: 8, textAlign: "center" }}>
        <CircularProgress />
      </Container>
    );
  }
  if (error) {
    return (
      <Container sx={{ py: 8, textAlign: "center" }}>
        <Alert severity="error">{error}</Alert>
      </Container>
    );
  }

  return (
    <Container sx={{ py: 8 }}>
      <Typography variant="h4" textAlign="center" fontWeight={600} mb={4}>
        Featured Products
      </Typography>
      <Grid container spacing={3} alignItems="stretch">
        <Grid
          display="grid"
          gridTemplateColumns="repeat(auto-fit, minmax(250px, 1fr))"
          justifyContent="center"
          alignItems="center"
          size="grow"
          gap={3}
        >
          {products.map((product) => (
            <ProductCard key={product.id} {...product} />
          ))}
        </Grid>
      </Grid>
    </Container>
  );
};

export default ProductGrid;
