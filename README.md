# NestJS CSV Service

A simple NestJS TypeScript service that converts CSV files to JSON format.

## Features

- **GET endpoint**: Returns a welcome message
- **POST endpoint**: Accepts an ID parameter and converts the corresponding CSV file to JSON

## Installation

```bash
npm install
```

## Running the app

```bash
# development
npm run start:dev

# production mode
npm run start:prod
```

## API Endpoints

### GET /
Returns a welcome message.

**Response:**
```json
{
  "message": "Welcome to NestJS CSV Service"
}
```

### POST /data/:id
Converts a CSV file to JSON format based on the provided ID.

**Parameters:**
- `id` (path parameter): The ID of the CSV file to load (without .csv extension)

**Example Request:**
```bash
POST http://localhost:3000/data/1
```

**Example Response:**
```json
{
  "id": "1",
  "count": 4,
  "data": [
    {
      "name": "John Doe",
      "age": "30",
      "city": "New York",
      "email": "john.doe@example.com"
    },
    ...
  ]
}
```

## Data Files

CSV files should be placed in the `data/` directory with the naming convention: `{id}.csv`

Example:
- `data/1.csv` - Accessible via POST `/data/1`
- `data/2.csv` - Accessible via POST `/data/2`

## Project Structure

```
nodejsatherion/
├── src/
│   ├── app.controller.ts    # Controller with GET and POST endpoints
│   ├── app.module.ts        # Main application module
│   ├── csv.service.ts       # Service for CSV parsing
│   └── main.ts              # Application entry point
├── data/                    # CSV files directory
│   ├── 1.csv
│   └── 2.csv
├── package.json
└── tsconfig.json
```

