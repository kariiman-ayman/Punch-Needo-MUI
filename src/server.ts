import express from "express";
import Stripe from "stripe";
import cors from "cors";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { OAuth2Client } from "google-auth-library";

const app = express();

app.use(cors({
  origin: process.env.CLIENT_URL || "http://localhost:5173",
  methods: ["POST", "GET"],
  allowedHeaders: ["Content-Type", "Authorization"],
}));

app.use((_req, res, next) => {
  res.setHeader("Cross-Origin-Opener-Policy", "unsafe-none");
  res.setHeader("Cross-Origin-Embedder-Policy", "unsafe-none");
  next();
});

app.use(express.json());

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const USERS_PATH = path.join(__dirname, "users.json");

const stripeKey = process.env.STRIPE_SECRET_KEY;
if (!stripeKey) {
  console.error("STRIPE_SECRET_KEY is missing!");
  process.exit(1);
}
const stripe = new Stripe(stripeKey);

const JWT_SECRET = process.env.JWT_SECRET || "fallback-secret";
const GOOGLE_CLIENT_ID = process.env.VITE_GOOGLE_CLIENT_ID;
const googleClient = GOOGLE_CLIENT_ID ? new OAuth2Client(GOOGLE_CLIENT_ID) : null;

interface AppUser {
  id: number;
  name: string;
  email: string;
  password?: string;
  isGoogleUser?: boolean;
}

function readUsers(): AppUser[] {
  try {
    const data = fs.readFileSync(USERS_PATH, "utf-8");
    return JSON.parse(data).users || [];
  } catch {
    return [];
  }
}

function writeUsers(users: AppUser[]) {
  fs.writeFileSync(USERS_PATH, JSON.stringify({ users }, null, 2));
}

function getNextId(users: AppUser[]): number {
  return users.length > 0 ? Math.max(...users.map((u) => u.id)) + 1 : 1;
}

function stripPassword(user: AppUser) {
  return { id: user.id, name: user.name, email: user.email, isGoogleUser: user.isGoogleUser };
}

function signToken(user: AppUser): string {
  return jwt.sign(
    { id: user.id, email: user.email, name: user.name },
    JWT_SECRET,
    { expiresIn: "24h" },
  );
}

app.post("/api/auth/signup", async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ error: "Name, email, and password are required" });
    }

    if (password.length < 6) {
      return res.status(400).json({ error: "Password must be at least 6 characters" });
    }

    const users = readUsers();

    if (users.some((u) => u.email === email)) {
      return res.status(409).json({ error: "Email already registered" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser: AppUser = {
      id: getNextId(users),
      name,
      email,
      password: hashedPassword,
    };

    users.push(newUser);
    writeUsers(users);

    const token = signToken(newUser);

    res.status(201).json({ user: stripPassword(newUser), token });
  } catch (err) {
    console.error("Signup error:", err);
    res.status(500).json({ error: "Server error" });
  }
});

app.post("/api/auth/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: "Email and password are required" });
    }

    const users = readUsers();
    const user = users.find((u) => u.email === email);

    if (!user) {
      return res.status(401).json({ error: "Invalid email or password" });
    }

    if (user.isGoogleUser) {
      return res.status(401).json({ error: "use_google_login" });
    }

    if (!user.password) {
      return res.status(401).json({ error: "Invalid email or password" });
    }

    const valid = await bcrypt.compare(password, user.password);
    if (!valid) {
      return res.status(401).json({ error: "Invalid email or password" });
    }

    const token = signToken(user);
    res.json({ user: stripPassword(user), token });
  } catch (err) {
    console.error("Login error:", err);
    res.status(500).json({ error: "Server error" });
  }
});

app.post("/api/auth/google", async (req, res) => {
  try {
    const { credential } = req.body;

    if (!credential) {
      return res.status(400).json({ error: "Google credential is required" });
    }

    if (!googleClient) {
      return res.status(500).json({ error: "Google Client ID not configured on server" });
    }

    const ticket = await googleClient.verifyIdToken({
      idToken: credential,
      audience: GOOGLE_CLIENT_ID,
    });

    const payload = ticket.getPayload();
    if (!payload || !payload.email) {
      return res.status(400).json({ error: "Invalid Google token" });
    }

    const users = readUsers();
    let user = users.find((u) => u.email === payload.email);

    if (!user) {
      user = {
        id: getNextId(users),
        name: payload.name || payload.email,
        email: payload.email,
        isGoogleUser: true,
      };
      users.push(user);
      writeUsers(users);
    } else if (!user.isGoogleUser) {
      return res.status(401).json({ error: "no_google_account" });
    }

    const token = signToken(user);
    res.json({ user: stripPassword(user), token });
  } catch (err) {
    console.error("Google auth error:", err);
    res.status(401).json({ error: "Google authentication failed" });
  }
});

app.post("/create-checkout-session", async (req, res) => {
  try {
    const { name, price } = req.body;

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      line_items: [
        {
          price_data: {
            currency: "egp",
            product_data: { name },
            unit_amount: Math.round(price * 100),
          },
          quantity: 1,
        },
      ],
      mode: "payment",
      success_url: `${process.env.CLIENT_URL || "http://localhost:5173"}/success`,
      cancel_url: `${process.env.CLIENT_URL || "http://localhost:5173"}/products`,
    });

    res.json({ url: session.url });
  } catch (error: unknown) {
    const msg = error instanceof Error ? error.message : "Unknown error";
    console.error("Stripe error:", msg);
    res.status(500).json({ error: msg });
  }
});

app.listen(5001, () =>
  console.log("Server running on http://localhost:5001"),
);
