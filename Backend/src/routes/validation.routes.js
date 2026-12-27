
import { Router } from "express";
import { validateXml } from "../services/xsd.service.js";

const router = Router();

router.post("/xml", async (req, res) => {
    try {
        const { xml } = req.body ?? {};

        if (!xml) {
            return res.status(400).json({
                success: false,
                error: "XML data is required."
            });
        }

        const result = await validateXml(xml);

        return res.status(result.valid ? 200 : 422).json({
            success: true,
            valid: result.valid,
            message: result.valid
                ? "XML is valid against example.xsd."
                : "XML does not match example.xsd.",
            errors: result.errors
        });

    } catch (error) {
        return res.status(400).json({
            success: false,
            error: error.message || "XSD validation failed."
        });
    }
});

export default router;
