import { useTranslation } from "react-i18next";
import { Box, Typography } from "@mui/material";

const Learning = () => {
  const { t } = useTranslation();

  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-around",
        padding: "50px 5%",
        gap: "50px",
        backgroundColor: "var(--color-bg)",
        flexWrap: { xs: "wrap", md: "nowrap" },
      }}
    >
      <Box
        component="iframe"
        src="https://www.youtube.com/embed/nwJZ8NSly7k"
        sx={{
          border: "none",
          width: "100%",
          maxWidth: "560px",
          aspectRatio: "16/9",
          borderRadius: "16px",
          boxShadow: "var(--shadow-soft)",
          transition: "transform 0.3s ease",
          "&:hover": { transform: "scale(1.05)" },
        }}
        title="YouTube Video Player"
        allowFullScreen
      />

      <Box
        sx={{
          maxWidth: "600px",
          display: "flex",
          flexDirection: "column",
          gap: "20px",
          fontWeight: "bold",
          textAlign: { xs: "center", md: "start" },
          width: { md: "50%" },
        }}
      >
        <Typography
          sx={{
            fontSize: "clamp(24px, 5vw, 36px)",
            color: "var(--color-text-main)",
            opacity: 0.85,
          }}
        >
          {t("learning.title")}
        </Typography>

        <Typography
          variant="body1"
          sx={{
            fontSize: "clamp(16px, 3vw, 20px)",
            color: "var(--color-text-muted)",
          }}
        >
          {t("learning.body")}
        </Typography>
      </Box>
    </Box>
  );
};

export default Learning;
