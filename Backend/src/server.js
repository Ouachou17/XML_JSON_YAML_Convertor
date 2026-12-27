
import express from "express";
import cors from "cors";
import converterRoutes from "./routes/converter.routes.js";

const app = express();

app.use(cors());

// Parse JSON requests
app.use(express.json({ limit: "2mb" }));

// Parse raw XML, YAML and TOON requests
app.use(express.text({
    type: [
        "application/xml",
        "text/xml",
        "application/yaml",
        "text/yaml",
        "application/x-yaml",
        "text/toon"
    ],
    limit: "2mb"
}));

// Routes
app.use("/convert", converterRoutes);

// Start server
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
