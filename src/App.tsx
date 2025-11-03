import { ThemeProvider, CssBaseline } from "@mui/material";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import { theme } from "./theme/theme";
import "@fontsource/poppins/300.css";
import "@fontsource/poppins/400.css";
import "@fontsource/poppins/500.css";
import "@fontsource/poppins/700.css";
import HeroSection from "./components/HeroSection";
import ProductGrid from "./components/ProductGrid";
function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Navbar />
      <HeroSection />
      <ProductGrid />
      <Footer />
    </ThemeProvider>
  );
}

export default App;
