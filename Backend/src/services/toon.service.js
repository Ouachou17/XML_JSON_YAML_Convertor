
import { encode, decode } from "@toon-format/toon";

// JSON to TOON
export function jsonToToon(data) {
    return encode(data);
}

// TOON to JSON
export function toonToJson(data) {
    return decode(data);
}
