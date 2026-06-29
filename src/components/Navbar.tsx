import {
  AppBar,
  Toolbar,
  IconButton,
  Box,
  Button,
  Divider,
  Typography,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import LogoutIcon from "@mui/icons-material/Logout";
import StorefrontIcon from "@mui/icons-material/Storefront";
import HomeIcon from "@mui/icons-material/Home";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";
import LanguageSwitcher from "./LanguageSwitcher";
import { useNavigate, useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useEffect, useState } from "react";
import logo from "../assets/transparent_logo.png";

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { t, i18n } = useTranslation();
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const isArabic = i18n.language.startsWith("ar");
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleLogout = () => {
    sessionStorage.removeItem("punch_needo_user");
    navigate("/", { replace: true });
  };

  const handleNavigate = (path: string) => {
    navigate(path);
    setDrawerOpen(false);
  };

  const navLinks = [
    {
      labelKey: "navbar.home",
      path: "/home",
      icon: <HomeIcon fontSize="small" />,
    },
    {
      labelKey: "navbar.shop",
      path: "/products",
      icon: <StorefrontIcon fontSize="small" />,
    },
  ];

  const isHome = location.pathname === "/home";
  const showSolid = !isHome || scrolled;

  const iconColor = "white";
  const hoverBg = showSolid ? "rgba(255,255,255,0.08)" : "rgba(121,72,52,0.08)";
  const fontFamily = isArabic
    ? "'Cairo', sans-serif"
    : "'Quicksand', sans-serif";

  return (
    <>
      <AppBar
        position="fixed"
        elevation={0}
        sx={{
          background: showSolid
            ? "linear-gradient(135deg, var(--color-primary) 0%, var(--color-primary-dark) 100%)"
            : "none",
          boxShadow: "none",
          backdropFilter: showSolid ? "blur(12px)" : "none",
          transition: "all 0.4s ease",
        }}
      >
        <Toolbar
          sx={{
            justifyContent: "space-between",
            px: { xs: 2, md: 4 },
            py: 0.5,
            direction: "ltr",
          }}
        >
          <Box
            onClick={() => navigate("/home")}
            sx={{
              display: "flex",
              alignItems: "center",
              cursor: "pointer",
              "&:hover": { opacity: 0.85 },
              transition: "opacity 0.2s",
            }}
          >
            <Box
              component="img"
              src={logo}
              alt="Punch Needo"
              sx={{
                margin: "-8px",
                height: 84,
                width: "auto",
                objectFit: "contain",
                filter: showSolid ? "brightness(0) invert(1)" : "none",
                transition: "filter 0.4s ease",
              }}
            />
          </Box>

          {!isMobile && (
            <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
              {navLinks.map((link) => {
                const isActive = location.pathname === link.path;
                return (
                  <Button
                    key={link.path}
                    onClick={() => navigate(link.path)}
                    startIcon={link.icon}
                    sx={{
                      color: iconColor,
                      fontWeight: isActive ? 700 : 400,
                      textTransform: "none",
                      borderRadius: "10px",
                      px: 2,
                      py: 0.8,
                      fontSize: "0.95rem",
                      fontFamily,
                      bgcolor: isActive
                        ? "rgba(255,255,255,0.12)"
                        : "transparent",
                      "&:hover": { bgcolor: hoverBg },
                      transition: "all 0.2s",
                    }}
                  >
                    {t(link.labelKey)}
                  </Button>
                );
              })}

              <Divider
                orientation="vertical"
                flexItem
                sx={{ borderColor: "rgba(255,255,255,0.15)", mx: 1, my: 1 }}
              />

              <LanguageSwitcher iconColor={iconColor} hoverBg={hoverBg} />

              <Divider
                orientation="vertical"
                flexItem
                sx={{ borderColor: "rgba(255,255,255,0.15)", mx: 1, my: 1 }}
              />

              <IconButton
                onClick={handleLogout}
                aria-label="logout"
                sx={{
                  color: iconColor,
                  borderRadius: "10px",
                  px: 1.5,
                  gap: 0.5,
                  "&:hover": { bgcolor: hoverBg },
                  transition: "all 0.2s",
                }}
              >
                <LogoutIcon fontSize="small" />
                <Typography
                  variant="body2"
                  sx={{ fontWeight: 500, fontSize: "0.9rem", fontFamily }}
                >
                  {t("navbar.logout")}
                </Typography>
              </IconButton>
            </Box>
          )}

          {isMobile && (
            <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
              <LanguageSwitcher iconColor={iconColor} hoverBg={hoverBg} />
              <IconButton
                onClick={() => setDrawerOpen(true)}
                sx={{ color: iconColor }}
                aria-label="open menu"
              >
                <MenuIcon />
              </IconButton>
            </Box>
          )}
        </Toolbar>
      </AppBar>

      <Drawer
        anchor="right"
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        slotProps={{
          paper: {
            sx: {
              width: 260,
              bgcolor: "var(--color-surface)",
              direction: "ltr",
            },
          },
        }}
      >
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            px: 2,
            py: 1.5,
            background:
              "linear-gradient(135deg, var(--color-primary) 0%, var(--color-primary-dark) 100%)",
          }}
        >
          <Box
            component="img"
            src={logo}
            alt="Punch Needo"
            sx={{
              height: 48,
              width: "auto",
              objectFit: "contain",
              filter: "brightness(0) invert(1)",
            }}
          />
          <IconButton
            onClick={() => setDrawerOpen(false)}
            sx={{ color: "white" }}
          >
            <CloseIcon />
          </IconButton>
        </Box>

        <List sx={{ pt: 2 }}>
          {navLinks.map((link) => {
            const isActive = location.pathname === link.path;
            return (
              <ListItem key={link.path} disablePadding>
                <ListItemButton
                  onClick={() => handleNavigate(link.path)}
                  sx={{
                    px: 3,
                    py: 1.5,
                    bgcolor: isActive ? "rgba(121,72,52,0.1)" : "transparent",
                    borderRight: isActive
                      ? "3px solid var(--color-primary)"
                      : "3px solid transparent",
                    "&:hover": { bgcolor: "rgba(121,72,52,0.08)" },
                  }}
                >
                  <ListItemIcon
                    sx={{ color: "var(--color-primary)", minWidth: 36 }}
                  >
                    {link.icon}
                  </ListItemIcon>
                  <ListItemText
                    primary={t(link.labelKey)}
                    slotProps={{
                      primary: {
                        sx: {
                          fontFamily,
                          fontWeight: isActive ? 700 : 400,
                          color: "var(--color-primary)",
                          fontSize: "0.95rem",
                        },
                      },
                    }}
                  />
                </ListItemButton>
              </ListItem>
            );
          })}
        </List>

        <Divider sx={{ borderColor: "var(--color-border)", mx: 2 }} />

        <List>
          <ListItem disablePadding>
            <ListItemButton
              onClick={handleLogout}
              sx={{
                px: 3,
                py: 1.5,
                "&:hover": { bgcolor: "rgba(121,72,52,0.08)" },
              }}
            >
              <ListItemIcon
                sx={{ color: "var(--color-primary)", minWidth: 36 }}
              >
                <LogoutIcon fontSize="small" />
              </ListItemIcon>
              <ListItemText
                primary={t("navbar.logout")}
                slotProps={{
                  primary: {
                    sx: {
                      fontFamily,
                      fontWeight: 500,
                      color: "var(--color-primary)",
                      fontSize: "0.95rem",
                    },
                  },
                }}
              />
            </ListItemButton>
          </ListItem>
        </List>
      </Drawer>
    </>
  );
};

export default Navbar;
