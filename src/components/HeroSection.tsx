import { Box, Typography, Button, Container } from "@mui/material";

const HeroSection: React.FC = () => {
  return (
    <Box
      sx={{
        bgcolor: "primary.main",
        color: "white",
        textAlign: "center",
        py: { xs: 6, md: 10 },
      }}
    >
      <Container>
        <Typography variant="h3" fontWeight={600} gutterBottom>
          Discover the Best Tech Gadgets
        </Typography>
        <Typography variant="h6" mb={3}>
          Upgrade your lifestyle with our latest collections.
        </Typography>
        <Button variant="contained" color="secondary" size="large">
          Shop Now
        </Button>
      </Container>
    </Box>
  );
};

export default HeroSection;
