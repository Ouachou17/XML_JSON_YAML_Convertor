import express from "express";
import { XMLBuilder, XMLParser } from "fast-xml-parser";
import cors from "cors";

const app = express();
app.use(cors());
const parser = new XMLParser({ ignoreAttributes: false, attributeNamePrefix: "@_" });
const builder = new XMLBuilder({ format: true, ignoreAttributes: false, attributeNamePrefix: "@_" });

app.use(express.json({ limit: "2mb" }));
app.use(express.text({ type: ["application/xml", "text/xml"], limit: "2mb" }));

app.post("/convert", async (req, res) => {
  const isRawXml = typeof req.body === "string";
  const bodyObj = isRawXml ? {} : (req.body ?? {});

  const from = String(bodyObj.from ?? req.query.from ?? (isRawXml ? "xml" : "")).toLowerCase();
  const to = String(bodyObj.to ?? req.query.to ?? (isRawXml ? "json" : "")).toLowerCase();
  const data = isRawXml ? req.body : (bodyObj.data ?? req.body);
  const root = String(bodyObj.root ?? req.query.root ?? "root");

  if (from === "json" && to === "xml") {
    const xml = builder.build({ [root]: data });
    return res.type("application/xml").send(`<?xml version="1.0" encoding="UTF-8"?>\n${xml}`);
  }

  if (from === "xml" && to === "json") {
    return res.json(parser.parse(String(data)));
  }
});

app.listen(Number(process.env.PORT ?? 3000));