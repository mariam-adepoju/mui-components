import { Box, Typography, Container } from "@mui/material";

const Footer: React.FC = () => {
  return (
    <Box sx={{ bgcolor: "#f5f5f5", py: 3, mt: 6 }}>
      <Container>
        <Typography textAlign="center" color="text.secondary" variant="body2">
          © {new Date().getFullYear()} ShopMate. All rights reserved.
        </Typography>
      </Container>
    </Box>
  );
};

export default Footer;
