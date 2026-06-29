import logo from "../assets/transparent_logo.png";
import heroImg from "../assets/hero-img.jpg";
import { useTranslation } from "react-i18next";
import { Box, Typography, Button } from "@mui/material";

interface HeroProps {
  onExploreClick: () => void;
}

const Hero = ({ onExploreClick }: HeroProps) => {
  const { t } = useTranslation();

  return (
    <Box
      component="section"
      sx={{
        width: "100%",
        minHeight: "100vh",
        background: `linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.8)), url("${heroImg}")`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        padding: "20px",
        textAlign: "center",
        position: "relative",
      }}
    >
      <Box
        sx={{
          "& img": {
            width: "100%",
            maxWidth: { xs: "250px", sm: "400px" },
            height: "auto",
          },
        }}
      >
        <img src={logo} alt="Punch Needo Logo" />
      </Box>

      <Box>
        <Typography
          variant="h1"
          sx={{
            fontSize: "clamp(20px, 4vw, 36px)",
            fontWeight: "bold",
            color: "var(--color-bg)",
            mb: 4,
            mt: -5,
          }}
        >
          {t("hero.slogan")}
        </Typography>
        <Button
          onClick={onExploreClick}
          sx={{
            padding: "12px 20px",
            borderRadius: "10px",
            backgroundColor: "var(--color-primary)",
            color: "var(--color-bg)",
            fontSize: "clamp(16px, 2.5vw, 24px)",
            fontWeight: "bold",
            textTransform: "none",
            boxShadow: "0 10px 30px rgba(0, 0, 0, 0.2)",
            "&:hover": {
              backgroundColor: "var(--btn-primary-hover)",
              transform: "scale(1.03)",
            },
          }}
        >
          {t("hero.button")}
        </Button>
      </Box>
    </Box>
  );
};

export default Hero;
