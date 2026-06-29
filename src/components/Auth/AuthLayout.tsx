import { Container, Paper, Box } from "@mui/material";
import type { ReactNode } from "react";
import LanguageSwitcher from "../LanguageSwitcher";
import { useTranslation } from "react-i18next";

const AuthLayout = ({ children }: { children: ReactNode }) => {
  const { i18n } = useTranslation();
  const isRTL = i18n.language === "ar";

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        bgcolor: "var(--color-bg)",
        position: "relative",
        direction: isRTL ? "rtl" : "ltr",
      }}
    >
      <Box
        sx={{
          position: "absolute",
          top: 20,
          right: 20,
          direction: "ltr",
        }}
      >
        <LanguageSwitcher />
      </Box>

      <Container maxWidth="xs">
        <Paper
          elevation={0}
          sx={{
            p: 4,
            borderRadius: 4,
            textAlign: isRTL ? "right" : "left",
            border: "1px solid",
            borderColor: "var(--color-border)",
            backgroundColor: "var(--color-card)",
            boxShadow: "var(--shadow-soft)",
          }}
        >
          {children}
        </Paper>
      </Container>
    </Box>
  );
};

export default AuthLayout;
