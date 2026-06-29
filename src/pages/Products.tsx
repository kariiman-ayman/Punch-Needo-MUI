import {
  Box,
  Typography,
  Button,
  Container,
  Grid,
  Card,
  CardMedia,
  CardContent,
  CardActions,
  Snackbar,
  Alert,
} from "@mui/material";

import { useState } from "react";
import { useTranslation } from "react-i18next";

import design1 from "../assets/design1.png";
import design2 from "../assets/design2.png";
import design3 from "../assets/design3.png";
import design4 from "../assets/design4.png";
import design5 from "../assets/design5.png";

interface Product {
  id: string;
  nameKey: string;
  price: number;
  image: string;
  descKey: string;
}

const PRODUCTS: Product[] = [
  {
    id: "prod_coffee_wall",
    nameKey: "products.items.coffee_wall.name",
    price: 450,
    image: design1,
    descKey: "products.items.coffee_wall.desc",
  },
  {
    id: "prod_birds_pillow",
    nameKey: "products.items.birds_pillow.name",
    price: 350,
    image: design2,
    descKey: "products.items.birds_pillow.desc",
  },
  {
    id: "prod_floral_birds",
    nameKey: "products.items.floral_birds.name",
    price: 600,
    image: design3,
    descKey: "products.items.floral_birds.desc",
  },
  {
    id: "prod_parrot_wall",
    nameKey: "products.items.parrot_wall.name",
    price: 250,
    image: design4,
    descKey: "products.items.parrot_wall.desc",
  },
  {
    id: "prod_horse_wall",
    nameKey: "products.items.horse_wall.name",
    price: 550,
    image: design5,
    descKey: "products.items.horse_wall.desc",
  },
];

const ProductsPage = () => {
  const { t } = useTranslation();
  const [snackbarOpen, setSnackbarOpen] = useState(false);

  const API_URL =
    import.meta.env.VITE_API_URL || "http://localhost:5001";

  const handleCheckout = async (product: Product) => {
    try {
      const response = await fetch(
        `${API_URL}/create-checkout-session`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name: t(product.nameKey),
            price: product.price,
          }),
        },
      );

      if (!response.ok) {
        throw new Error(`Server responded with ${response.status}`);
      }

      const data = await response.json();
      window.location.assign(data.url);
    } catch (err) {
      console.error("Checkout error:", err);
      setSnackbarOpen(true);
    }
  };

  return (
    <>
      <Snackbar
        open={snackbarOpen}
        autoHideDuration={5000}
        onClose={() => setSnackbarOpen(false)}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert
          onClose={() => setSnackbarOpen(false)}
          severity="error"
          variant="filled"
        >
          {t("products.checkout_error")}
        </Alert>
      </Snackbar>
    <Box
      sx={{
        bgcolor: "var(--color-bg)",
        minHeight: "100vh",
        py: 8,
        position: "relative",
      }}
    >
      <Container maxWidth="lg">
        <Typography
          variant="h3"
          align="center"
          sx={{
            fontWeight: "bold",
            mb: 2,
            mt: 5,
            color: "var(--color-primary)",
          }}
        >
          {t("products.page_title", "Shop Our Products")}
        </Typography>

        <Typography
          variant="h6"
          align="center"
          sx={{ mb: 6, color: "var(--color-text-muted)" }}
        >
          {t(
            "products.page_desc",
            "Handcrafted punch needle art for your home.",
          )}
        </Typography>

        <Grid container spacing={4} sx={{ justifyContent: "center" }}>
          {PRODUCTS.map((product) => (
            <Grid
              key={product.id}
              sx={{
                flexBasis: {
                  xs: "100%",
                  sm: "50%",
                  md: "33.33%",
                },
                maxWidth: {
                  xs: "100%",
                  sm: "50%",
                  md: "33.33%",
                },
                display: "flex",
                justifyContent: "center",
              }}
            >
              <Card
                sx={{
                  width: "100%",
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",
                  borderRadius: "16px",
                  boxShadow: "var(--shadow-soft)",
                  transition: "transform 0.3s ease",
                  "&:hover": { transform: "translateY(-8px)" },
                }}
              >
                <CardMedia
                  component="img"
                  sx={{ height: 260, objectFit: "cover" }}
                  image={product.image}
                  alt={t(product.nameKey)}
                />
                <CardContent sx={{ flexGrow: 1 }}>
                  <Typography
                    gutterBottom
                    variant="h5"
                    sx={{ fontWeight: "bold", color: "var(--color-primary)" }}
                  >
                    {t(product.nameKey)}
                  </Typography>
                  <Typography
                    variant="body2"
                    sx={{ color: "var(--color-primary-dark)" }}
                  >
                    {t(product.descKey)}
                  </Typography>
                  <Typography
                    variant="h6"
                    sx={{
                      mt: 2,
                      color: "var(--color-primary-dark)",
                      fontWeight: "bold",
                    }}
                  >
                    {product.price} EGP
                  </Typography>
                </CardContent>
                <CardActions sx={{ p: 2, pt: 0 }}>
                  <Button
                    fullWidth
                    variant="contained"
                    onClick={() => handleCheckout(product)}
                    sx={{
                      bgcolor: "var(--color-primary)",
                      color: "white",
                      fontWeight: "bold",
                      borderRadius: "8px",
                      textTransform: "none",
                      "&:hover": { bgcolor: "var(--btn-primary-hover)" },
                    }}
                  >
                    {t("products.buy_now", "Buy Now")}
                  </Button>
                </CardActions>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
    </>
  );
};

export default ProductsPage;
