const express = require("express");
const path = require("path");
const app = express();
const port = process.env.PORT || 3000;

// Serve static files from the "public" folder
app.use(express.static(path.join(__dirname, "public")));

// Route for homepage
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public/index.html"));
});

// Routes for other pages
app.get("/krishi", (req, res) => {
  res.sendFile(path.join(__dirname, "public/krishi.html"));
});

app.get("/sanjeevani", (req, res) => {
  res.sendFile(path.join(__dirname, "public/sanjeevani.html"));
});

app.get("/swatantram", (req, res) => {
  res.sendFile(path.join(__dirname, "public/swatantram.html"));
});

app.get("/swabhiman", (req, res) => {
  res.sendFile(path.join(__dirname, "public/swabhiman.html"));
});

app.get("/hdi", (req, res) => {
  res.sendFile(path.join(__dirname, "public/hdi.html"));
});

app.get("/hdi-2", (req, res) => {
  res.sendFile(path.join(__dirname, "public/hdi-2.html"));
});

app.get("/kalyanahelu", (req, res) => {
  res.sendFile(path.join(__dirname, "public/kalyanahelu.html"));
});

// Fallback route for undefined paths
app.get("*", (req, res) => {
  res.status(404).sendFile(path.join(__dirname, "public/404.html"));
});

// Start the server
app.listen(port, () => {
  console.log(`✅ Server running at http://localhost:${port}`);
});
