import { useTranslation } from "react-i18next";
import { IconButton, Box, Menu, MenuItem } from "@mui/material";
import LanguageIcon from "@mui/icons-material/Language";
import { useEffect, useState } from "react";

interface LanguageSwitcherProps {
  iconColor?: string;
  hoverBg?: string;
}

const LanguageSwitcher = ({
  iconColor = "var(--color-primary)",
  hoverBg = "rgba(121,72,52,0.08)",
}: LanguageSwitcherProps) => {
  const { i18n } = useTranslation();
  const [langAnchor, setLangAnchor] = useState<null | HTMLElement>(null);
  const isArabic = i18n.language.startsWith("ar");

  useEffect(() => {
    document.documentElement.lang = i18n.language;
    document.documentElement.dir = i18n.language === "ar" ? "rtl" : "ltr";
  }, [i18n.language]);

  const handleLangChange = (lang: string) => {
    i18n.changeLanguage(lang);
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    setLangAnchor(null);
  };

  return (
    <>
      <IconButton
        onClick={(e) => setLangAnchor(e.currentTarget)}
        aria-label="change language"
        sx={{
          color: iconColor,
          borderRadius: "10px",
          px: 1.5,
          "&:hover": { bgcolor: hoverBg },
          transition: "all 0.2s",
        }}
      >
        <LanguageIcon fontSize="small" />
      </IconButton>

      <Menu
        anchorEl={langAnchor}
        open={Boolean(langAnchor)}
        onClose={() => setLangAnchor(null)}
        slotProps={{
          paper: {
            sx: {
              borderRadius: "12px",
              mt: 1,
              minWidth: 130,
              boxShadow: "var(--shadow-soft)",
              direction: "ltr",
            },
          },
        }}
      >
        <MenuItem
          onClick={() => handleLangChange("en")}
          selected={!isArabic}
          sx={{
            fontFamily: "'Quicksand', sans-serif",
            fontWeight: !isArabic ? 700 : 400,
            color: "var(--color-primary)",
            gap: 1,
          }}
        >
          <Box
            component="img"
            src="https://flagcdn.com/w40/us.png"
            alt="English"
            sx={{
              width: 24,
              height: 16,
              objectFit: "cover",
              borderRadius: "2px",
            }}
          />
          English
        </MenuItem>

        <MenuItem
          onClick={() => handleLangChange("ar")}
          selected={isArabic}
          sx={{
            fontFamily: "'Cairo', sans-serif",
            fontWeight: isArabic ? 700 : 400,
            color: "var(--color-primary)",
            gap: 1,
          }}
        >
          <Box
            component="img"
            src="https://flagcdn.com/w40/sa.png"
            alt="العربية"
            sx={{
              width: 24,
              height: 16,
              objectFit: "cover",
              borderRadius: "2px",
            }}
          />
          العربية
        </MenuItem>
      </Menu>
    </>
  );
};

export default LanguageSwitcher;
