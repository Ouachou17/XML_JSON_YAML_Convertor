
import express from "express";
import cors from "cors";
import converterRoutes from "./routes/converter.routes.js";
import validationRoutes from "./routes/validation.routes.js";

const app = express();

app.use(cors());

app.use(express.json({ limit: "2mb" }));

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

app.use("/convert", converterRoutes);
app.use("/validate", validationRoutes);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
