import express from "express";
import { fileURLToPath } from "url";
import { dirname, join } from "path";
import { setupVite, serveStatic } from "./vite.js";
import { apiRoutes } from "./routes.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const app = express();
const PORT = process.env.PORT || 5000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// API routes
app.use("/api", apiRoutes);

if (process.env.NODE_ENV === "development") {
  await setupVite(app);
} else {
  serveStatic(app, join(__dirname, "..", "dist"));
}

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server running on port ${PORT}`);
});