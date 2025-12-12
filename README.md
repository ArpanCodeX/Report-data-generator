# Report Data Generator

A simple Node.js script that generates random report data entries and uploads them to your backend API.

## Features

- Generates random dates within a specified date range
- Assigns random count values to each date
- Ensures no duplicate dates
- Uploads data entries to a REST API endpoint
- Configurable parameters for easy customization

## Prerequisites

- [Node.js](https://nodejs.org/) (v12 or higher)
- npm (comes with Node.js)

## Installation

1. Clone this repository:
   ```bash
   git clone https://github.com/arpancodex/report-data-generator.git
   cd report-data-generator
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

## Configuration

Open `generate-report-data.js` and modify the `CONFIG` object at the top of the file:

```javascript
const CONFIG = {
  // API endpoint to upload data
  API_URL: "http://localhost:8000/api/report-data",
  
  // Date range for generating random data
  START_DATE: "2020-01-01",
  END_DATE: "2025-12-31",
  
  // Number of random days to generate
  TOTAL_DAYS: 100,
  
  // Random count range per day
  MIN_COUNT: 1,
  MAX_COUNT: 10
};
```

### Configuration Options

| Option | Description | Default |
|--------|-------------|---------|
| `API_URL` | The endpoint where data will be POSTed | `http://localhost:8000/api/report-data` |
| `START_DATE` | Start of the date range (YYYY-MM-DD) | `2020-01-01` |
| `END_DATE` | End of the date range (YYYY-MM-DD) | `2025-12-31` |
| `TOTAL_DAYS` | Number of random days to generate | `100` |
| `MIN_COUNT` | Minimum random count value | `1` |
| `MAX_COUNT` | Maximum random count value | `10` |

## Usage

1. Make sure your backend API is running and accessible at the configured `API_URL`

2. Run the script:
   ```bash
   node generate-report-data.js
   ```

3. The script will generate random data and upload each entry to your API:
   ```
   ✓ Added: { date: '2020-03-15', count: 5 }
   ✓ Added: { date: '2020-07-22', count: 8 }
   ...
   🎉 All random report entries uploaded!
   ```

## API Requirements

Your backend API should accept POST requests with the following JSON body:

```json
{
  "date": "YYYY-MM-DD",
  "count": <number>
}
```

## License

MIT License - feel free to use and modify as needed.
