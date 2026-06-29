import { useTranslation } from "react-i18next";
import { Box, Typography } from "@mui/material";

const Vision = () => {
  const { t } = useTranslation();

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        padding: "60px 5%",
        gap: "30px",
        backgroundColor: "var(--color-bg)",
        textAlign: "center",
      }}
    >
      <Typography
        variant="h2"
        sx={{
          fontSize: "clamp(28px, 6vw, 48px)",
          fontWeight: "bold",
          color: "var(--color-text-main)",
          opacity: 0.8,
        }}
      >
        {t("vision.title")}
      </Typography>

      <Box
        sx={{
          fontSize: "clamp(16px, 3vw, 20px)",
          fontWeight: "bold",
          maxWidth: "700px",
          color: "var(--color-text-muted)",
          display: "flex",
          flexDirection: "column",
          gap: "20px",
        }}
      >
        <Typography>{t("vision.intro")}</Typography>
        <Typography>{t("vision.outro")}</Typography>
      </Box>
    </Box>
  );
};

export default Vision;
