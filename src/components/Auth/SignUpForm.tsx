import { useState } from "react";
import {
  Box,
  Button,
  TextField,
  Typography,
  Divider,
  Alert,
} from "@mui/material";
import { GoogleLogin, type CredentialResponse } from "@react-oauth/google";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";

type AppUser = {
  id?: number;
  name: string;
  email: string;
  password?: string;
  isGoogleUser?: boolean;
};

const SERVER_ERROR_MAP: Record<string, string> = {
  "no_google_account": "auth.no_google_account",
  "Invalid email or password": "auth.invalid_credentials",
  "Email already registered": "auth.email_exists",
  "Name, email, and password are required": "auth.required_fields",
  "Email and password are required": "auth.required_fields",
  "Password must be at least 6 characters": "auth.short_password",
  "Google Client ID not configured on server": "auth.google_error",
  "Google authentication failed": "auth.google_error",
  "Server error": "auth.server_error",
};

const SignUpForm = () => {
  const { t } = useTranslation();
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [errorKey, setErrorKey] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5001";

  const getErrorKey = (serverError?: string, fallback?: string): string => {
    if (!serverError) return fallback || "auth.server_error";
    return SERVER_ERROR_MAP[serverError] || fallback || "auth.server_error";
  };

  const saveSession = (user: AppUser, token: string) => {
    sessionStorage.setItem("punch_needo_user", JSON.stringify(user));
    sessionStorage.setItem("punch_needo_token", token);
  };

  const validateEmail = (value: string) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

  const validate = () => {
    if (!form.name || !form.email || !form.password) {
      setErrorKey("auth.required_fields");
      return false;
    }
    if (!validateEmail(form.email)) {
      setErrorKey("auth.invalid_email");
      return false;
    }
    if (form.password.length < 6) {
      setErrorKey("auth.short_password");
      return false;
    }
    return true;
  };

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorKey(null);
    if (!validate()) return;

    setLoading(true);
    try {
      const res = await fetch(`${API_URL}/api/auth/signup`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (!res.ok) {
        setErrorKey(getErrorKey(data.error, "auth.server_error"));
        return;
      }

      saveSession(data.user, data.token);
      window.location.href = "/home";
    } catch {
      setErrorKey("auth.server_error");
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSuccess = async (
    credentialResponse: CredentialResponse,
  ) => {
    if (!credentialResponse.credential) return;

    setLoading(true);
    try {
      const res = await fetch(`${API_URL}/api/auth/google`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ credential: credentialResponse.credential }),
      });

      const data = await res.json();

      if (!res.ok) {
        setErrorKey(getErrorKey(data.error, "auth.google_error"));
        return;
      }

      saveSession(data.user, data.token);
      window.location.href = "/home";
    } catch {
      setErrorKey("auth.google_error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box component="form" onSubmit={handleSignUp} noValidate>
      <Typography
        variant="h4"
        gutterBottom
        sx={{
          textAlign: "center",
          color: "var(--color-primary)",
          fontWeight: 700,
        }}
      >
        {t("auth.signup_title")}
      </Typography>

      {errorKey && (
        <Alert severity="error" sx={{ mb: 1 }}>
          {t(errorKey)}
        </Alert>
      )}

      <TextField
        fullWidth
        label={t("auth.name")}
        margin="normal"
        value={form.name}
        onChange={(e) => setForm({ ...form, name: e.target.value })}
      />

      <TextField
        fullWidth
        label={t("auth.email")}
        margin="normal"
        value={form.email}
        onChange={(e) => setForm({ ...form, email: e.target.value })}
      />

      <TextField
        fullWidth
        label={t("auth.password")}
        type="password"
        margin="normal"
        value={form.password}
        onChange={(e) => setForm({ ...form, password: e.target.value })}
      />

      <Button fullWidth type="submit" variant="contained" disabled={loading} sx={{ mt: 2 }}>
        {loading ? "..." : t("auth.signup_btn")}
      </Button>

      <Divider sx={{ my: 2 }}>{t("auth.or")}</Divider>

      <Box sx={{ display: "flex", justifyContent: "center", direction: "ltr" }}>
        <Box sx={{ opacity: loading ? 0.6 : 1, pointerEvents: loading ? "none" : "auto" }}>
          <GoogleLogin onSuccess={handleGoogleSuccess} text="signup_with" />
        </Box>
      </Box>

      <Typography
        sx={{ textAlign: "center", mt: 2, color: "var(--color-text-muted)" }}
      >
        {t("auth.has_account")}{" "}
        <Link
          to="/"
          style={{
            color: "var(--color-primary)",
            fontWeight: 600,
            textDecoration: "none",
          }}
        >
          {t("auth.login_link")}
        </Link>
      </Typography>
    </Box>
  );
};

export default SignUpForm;
