
import YAML from "yaml";

// YAML to JSON
export function yamlToJson(data) {
    return YAML.parse(data);
}

// JSON to YAML
export function jsonToYaml(data) {
    return YAML.stringify(data);
}
