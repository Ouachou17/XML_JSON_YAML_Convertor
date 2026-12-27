import { Router } from "express";
import { convert } from "../services/converter.service.js";

const router = Router();

router.post("/", (req, res) => {
    try {
        const from = String(req.query.from || "").toLowerCase();
        const to = String(req.query.to || "").toLowerCase();

        const data = req.body;

        if (!from || !to || data === undefined || data === null) {
            return res.status(400).json({
                success: false,
                error: "from, to and data are required"
            });
        }

        const result = convert(data, from, to);

        if (to === "xml") {
            return res.type("application/xml").send(
                `<?xml version="1.0" encoding="UTF-8"?>\n${result}`
            );
        }

        if (to === "yaml") {
            return res.type("text/yaml").send(result);
        }

        if (to === "toon") {
            return res.type("text/plain").send(result);
        }

        return res.json(result);

    } catch (error) {
        return res.status(400).json({
            success: false,
            error: error.message || "Conversion failed"
        });
    }
});

export default router;