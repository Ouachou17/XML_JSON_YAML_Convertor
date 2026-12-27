
import { xmlToJson, jsonToXml } from "./xml.service.js";
import { yamlToJson, jsonToYaml } from "./yaml.service.js";
import { toonToJson, jsonToToon } from "./toon.service.js";

const supportedFormats = ["json", "xml", "yaml", "toon"];

export function convert(data, from, to, root = "root") {

    if (!supportedFormats.includes(from)) {
        throw new Error(`Unsupported source format: ${from}`);
    }

    if (!supportedFormats.includes(to)) {
        throw new Error(`Unsupported target format: ${to}`);
    }

    // Step 1: Convert input into a JavaScript object
    let json;

    switch (from) {
        case "json":
            json = data;
            break;

        case "xml":
            json = xmlToJson(data);
            break;

        case "yaml":
            json = yamlToJson(data);
            break;

        case "toon":
            json = toonToJson(data);
            break;
    }

    // Step 2: Convert JavaScript object into target format
    switch (to) {
        case "json":
            return json;

        case "xml":
            return jsonToXml(json, root);

        case "yaml":
            return jsonToYaml(json);

        case "toon":
            return jsonToToon(json);
    }
}
