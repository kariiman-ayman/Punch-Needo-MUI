import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
  useLocation,
} from "react-router-dom";
import { Box, Typography, Button, Paper } from "@mui/material";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";

import Login from "./pages/Login";
import SignUp from "./pages/SignUp";
import Home from "./pages/Home";
import ProductsPage from "./pages/Products";

import Navbar from "./components/Navbar";

const isAuthenticated = () => !!sessionStorage.getItem("punch_needo_token");

const SuccessPage = () => {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();
  const isArabic = i18n.language.startsWith("ar");

  return (
    <Box
      sx={{
        minHeight: "100vh",
        bgcolor: "var(--color-bg)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        direction: isArabic ? "rtl" : "ltr",
      }}
    >
      <Paper
        elevation={6}
        sx={{
          p: 6,
          borderRadius: "24px",
          textAlign: "center",
          maxWidth: 480,
          mx: 2,
          boxShadow: "var(--shadow-soft)",
          fontFamily: isArabic ? "'Cairo', sans-serif" : "'Quicksand', sans-serif",
        }}
      >
        <CheckCircleIcon
          sx={{ fontSize: 80, color: "var(--color-primary)", mb: 2 }}
        />

        <Typography
          variant="h4"
          sx={{
            fontWeight: "bold",
            color: "var(--color-primary)",
            mb: 1,
            fontFamily: isArabic ? "'Cairo', sans-serif" : "'Quicksand', sans-serif",
          }}
        >
          {t("success.title")}
        </Typography>

        <Typography
          variant="body1"
          sx={{
            color: "var(--color-text-muted)",
            mb: 4,
            fontFamily: isArabic ? "'Cairo', sans-serif" : "'Quicksand', sans-serif",
          }}
        >
          {t("success.message")}
        </Typography>

        <Button
          variant="contained"
          size="large"
          onClick={() => navigate("/home")}
          sx={{
            bgcolor: "var(--color-primary)",
            color: "white",
            fontWeight: "bold",
            borderRadius: "12px",
            textTransform: "none",
            px: 5,
            fontFamily: isArabic ? "'Cairo', sans-serif" : "'Quicksand', sans-serif",
            "&:hover": { bgcolor: "var(--btn-primary-hover)" },
          }}
        >
          {t("success.back_btn")}
        </Button>
      </Paper>
    </Box>
  );
};

const Layout = ({ children }: { children: React.ReactNode }) => {
  const location = useLocation();
  const hideNavbar = ["/", "/signup", "/success"].includes(location.pathname);

  return (
    <>
      {!hideNavbar && isAuthenticated() && <Navbar />}
      <Box component="main">{children}</Box>
    </>
  );
};

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/signup" element={<SignUp />} />

          <Route
            path="/home"
            element={isAuthenticated() ? <Home /> : <Navigate to="/" />}
          />
          <Route
            path="/products"
            element={isAuthenticated() ? <ProductsPage /> : <Navigate to="/" />}
          />

          <Route path="/success" element={<SuccessPage />} />

          <Route
            path="*"
            element={<Navigate to={isAuthenticated() ? "/home" : "/"} />}
          />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
