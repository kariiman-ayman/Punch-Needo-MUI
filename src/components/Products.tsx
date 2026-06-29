import type { RefObject } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { Box, Typography, Button } from "@mui/material";

import design1 from "../assets/design1.png";
import design2 from "../assets/design2.png";
import design3 from "../assets/design3.png";
import design4 from "../assets/design4.png";
import design5 from "../assets/design5.png";

type ProductsProps = {
  refProp: RefObject<HTMLDivElement | null>;
};

const Products = ({ refProp }: ProductsProps) => {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const images = [
    {
      src: design1,
      sx: { borderRadius: "120px 20px 20px 20px", transform: "rotate(-3deg)" },
    },
    {
      src: design2,
      sx: { borderRadius: "20px", transform: "translateY(-20px)" },
    },
    {
      src: design3,
      sx: { borderRadius: "50% 50% 0 0", transform: "rotate(2deg)" },
    },
    {
      src: design4,
      sx: { borderRadius: "20px", transform: "translateY(20px)" },
    },
    {
      src: design5,
      sx: { borderRadius: "20px 120px 20px 20px", transform: "rotate(-1deg)" },
    },
  ];

  return (
    <Box
      ref={refProp}
      sx={{
        padding: "60px 5%",
        textAlign: "center",
        backgroundColor: "rgba(215, 189, 176, 0.75)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "40px",
      }}
    >
      <Box>
        <Typography
          variant="h2"
          sx={{
            fontSize: "clamp(24px, 5vw, 40px)",
            color: "var(--color-text-main)",
            opacity: 0.8,
            fontWeight: "bold",
            mb: 2,
          }}
        >
          {t("products.title")}
        </Typography>
        <Typography
          sx={{
            fontSize: "clamp(16px, 3vw, 22px)",
            color: "var(--color-text-muted)",
            fontWeight: "bold",
            maxWidth: "700px",
            margin: "0 auto",
          }}
        >
          {t("products.body")}
        </Typography>
      </Box>

      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          gap: "20px",
          flexWrap: "wrap",
        }}
      >
        {images.map((img, index) => (
          <Box
            key={index}
            component="img"
            src={img.src}
            sx={{
              width: "clamp(150px, 30vw, 250px)",
              height: "clamp(220px, 40vw, 350px)",
              objectFit: "cover",
              border: "6px solid var(--color-card)",
              boxShadow: "var(--shadow-soft)",
              transition: "all 0.3s ease",
              ...img.sx,
              "&:hover": {
                transform: "translateY(-10px) rotate(0deg) scale(1.05)",
                zIndex: 10,
                borderColor: "var(--color-accent)",
              },
            }}
          />
        ))}
      </Box>

      <Button
        variant="contained"
        onClick={() => navigate("/products")}
        sx={{
          padding: "12px 30px",
          borderRadius: "10px",
          backgroundColor: "var(--color-primary-dark)",
          color: "white",
          fontSize: "1.2rem",
          fontWeight: "bold",
          textTransform: "none",
          boxShadow: "0 4px 15px rgba(0,0,0,0.2)",
          "&:hover": {
            backgroundColor: "var(--color-primary)",
            transform: "scale(1.05)",
          },
        }}
      >
        {t("products.view_all_btn")}
      </Button>
    </Box>
  );
};

export default Products;
