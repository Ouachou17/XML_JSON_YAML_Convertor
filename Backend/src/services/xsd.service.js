
import { createRequire } from "node:module";
import { readFile } from "node:fs/promises";
import path from "node:path";

const require = createRequire(import.meta.url);
const { validateXML } = require("xmllint-wasm");

const schemaPath = path.join(
    import.meta.dirname,
    "../schemas/example.xsd"
);

export async function validateXml(xml) {
    const xsd = await readFile(schemaPath, "utf-8");

    const result = await validateXML({
        xml: [
            {
                fileName: "document.xml",
                contents: xml
            }
        ],
        schema: [xsd]
    });

    return {
        valid: result.valid,
        errors: result.errors.map(error => ({
            message: error.message,
            line: error.loc?.lineNumber ?? null
        }))
    };
}
