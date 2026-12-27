
import {
    XMLParser,
    XMLBuilder,
    XMLValidator
} from "fast-xml-parser";

import { validateXML } from "xmllint-wasm";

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

// XML to JSON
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

// Advanced XML validation
export async function validateXml(xml) {
    return validateXML({
        xml: [
            {
                fileName: "document.xml",
                contents: xml
            }
        ]
    });
}
