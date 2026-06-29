import logo from "../assets/transparent_logo.png";
import { useTranslation } from "react-i18next";
import { Box, Typography, Link } from "@mui/material";

const Footer = () => {
  const { t } = useTranslation();

  const buttonStyle = {
    padding: "10px 16px",
    borderRadius: "6px",
    backgroundColor: "var(--color-bg)",
    color: "var(--color-primary-dark)",
    cursor: "pointer",
    display: "inline-flex",
    alignItems: "center",
    gap: "10px",
    textDecoration: "none",
    transition: "all 0.3s ease",
    "&:hover": {
      backgroundColor: "var(--color-surface)",
      transform: "translateY(-2px)",
    },
  };

  return (
    <Box
      component="footer"
      sx={{
        backgroundColor: "var(--color-primary-dark)",
        color: "var(--color-bg)",
        padding: "40px 20px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
      }}
    >
      <Typography
        sx={{
          fontSize: "clamp(28px, 6vw, 48px)",
          fontWeight: "bold",
          mb: "20px",
        }}
      >
        {t("footer.heading")}
      </Typography>

      <Typography sx={{ fontSize: "clamp(16px, 3vw, 24px)", mb: "24px" }}>
        {t("footer.desc")}
      </Typography>

      <Box
        sx={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          alignItems: "center",
          gap: "20px",
          mb: "20px",
          width: "100%",
        }}
      >
        <Link
          href="https://www.youtube.com/@PunchNeedo"
          target="_blank"
          sx={buttonStyle}
        >
          <i className="fa-brands fa-youtube"></i>
          <span>{t("footer.youtube")}</span>
        </Link>

        <Link
          href="https://www.tiktok.com/@punch.needo"
          target="_blank"
          sx={buttonStyle}
        >
          <i className="fa-brands fa-tiktok"></i>
          <span>{t("footer.tiktok")}</span>
        </Link>
      </Box>

      <Box
        component="img"
        src={logo}
        alt="Punch Needo Logo"
        sx={{ width: "clamp(120px, 30vw, 200px)" }}
      />

      <Typography sx={{ fontSize: "clamp(14px, 3vw, 18px)", mb: "20px" }}>
        {t("footer.slogan")}
      </Typography>

      <Typography sx={{ fontSize: "14px", opacity: 0.6 }}>
        {t("footer.copyright")}
      </Typography>
    </Box>
  );
};

export default Footer;
