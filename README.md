# Data Format Converter

A full-stack application that converts structured data between **JSON, XML, YAML, and TOON** formats. It also provides XML validation against an **XSD schema**.

## Features

- Convert data between JSON, XML, YAML, and TOON.
- Validate XML syntax.
- Validate XML structure using an external `.xsd` schema file.
- Simple React interface built with Tailwind CSS.
- REST API built with Node.js and Express.

## Technologies

- **Frontend:** React, Tailwind CSS
- **Backend:** Node.js, Express.js
- **Libraries:** fast-xml-parser, yaml, @toon-format/toon, xmllint-wasm
- **Validation:** XML Schema Definition (XSD)

## Project Structure

```text
project/
├── backend/
│   ├── src/
│   │   ├── routes/
│   │   │   ├── converter.routes.js
│   │   │   └── validation.routes.js
│   │   ├── services/
│   │   │   ├── converter.service.js
│   │   │   ├── xml.service.js
│   │   │   ├── yaml.service.js
│   │   │   ├── toon.service.js
│   │   │   └── xsd.service.js
│   │   ├── schemas/
│   │   │   └── student.xsd
│   │   └── server.js
│   └── package.json
└── frontend/
    └── src/
        └── App.jsx
```

## Installation

Clone the repository and install the dependencies:

```bash
cd backend
npm install
npm run dev
```

Start the frontend separately using its development command.

## API Endpoints

### 1. Convert Data

```http
POST /convert?from=json&to=xml
```

Converts data from the source format to the requested target format.

Supported formats: `json`, `xml`, `yaml`, `toon`.

### 2. Validate XML

```http
POST /validate/xml
```

Example request:

```json
{
  "xml": "<student><name>Oussama</name><age>22</age><email>oussama@example.com</email></student>"
}
```

The API validates the XML against `src/schemas/student.xsd` and returns the validation result.

## XML Validation

The project uses two levels of XML validation:

- **XML syntax validation:** Checks whether the XML document is correctly formed.
- **XSD validation:** Checks whether the XML follows the structure and data types defined in `student.xsd`.

## Purpose

This project demonstrates data format conversion, REST API development, and XML schema validation through a simple web application.
