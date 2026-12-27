
import { XMLParser, XMLBuilder, XMLValidator } from "fast-xml-parser";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const { validateXML } = require("xmllint-wasm");

const parser = new XMLParser({
    ignoreAttributes: false,
    attributeNamePrefix: "@_",
    parseTagValue: true,
    trimValues: true
});

const builder = new XMLBuilder({
    format: true,
    ignoreAttributes: false,
    attributeNamePrefix: "@_"
});

// XML syntax validation
export function xmlToJson(xml) {
    const validation = XMLValidator.validate(xml);

    if (validation !== true) {
        throw new Error(`Invalid XML: ${validation.err.msg}`);
    }

    return parser.parse(xml);
}

// JSON to XML
export function jsonToXml(data, root = "root") {
    return builder.build({
        [root]: Array.isArray(data)
            ? { item: data }
            : data
    });
}

// XML + XSD validation
export async function validateXmlAgainstXsd(xml, xsd) {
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
