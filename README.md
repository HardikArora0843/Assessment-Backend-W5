# The Polite Scraper

A Node.js web scraper that collects data from a practice website, extracts useful information, cleans the extracted content, and stores it as structured JSON while following responsible web scraping practices such as custom user identification, request delays, and robots.txt checking.

---

## Objective

The goal of this project is to demonstrate the complete web scraping pipeline:

* Fetch web pages
* Parse HTML content
* Extract useful information
* Clean and structure the extracted data
* Save the results in JSON format
* Follow ethical and polite scraping practices

---

## Features

* Scrapes quotes from the Quotes to Scrape practice website
* Extracts quote text, author, tags, and source URL
* Cleans whitespace and unnecessary formatting
* Stores structured records in JSON format
* Uses a custom User-Agent
* Implements request delays between page requests
* Checks robots.txt before scraping
* Modular project structure
* Handles request errors gracefully

---

## Technologies Used

* Node.js
* Axios
* Cheerio
* dotenv
* robots-parser
* JavaScript (ES Modules)

---

## Project Structure

```text
polite-scraper/
│
├── package.json
├── .env
├── README.md
│
├── src/
│   ├── index.js
│   ├── scraper.js
│   ├── parser.js
│   ├── cleaner.js
│   ├── saver.js
│   ├── robots.js
│   ├── delay.js
│   └── constants.js
│
├── output/
│   └── records.json
│
└── logs/
    └── scraper.log
```

---

## Installation

Clone the repository:

```bash
git clone <repository-url>
```

Move into the project directory:

```bash
cd polite-scraper
```

Install dependencies:

```bash
npm install
```

---

## Environment Variables

Create a `.env` file in the project root.

```env
BASE_URL=https://quotes.toscrape.com
OUTPUT_FILE=output/records.json
REQUEST_DELAY=1500
USER_AGENT=HardikBot/1.0 (Educational Scraper)
TIMEOUT=10000
```

---

## Running the Project

Start the scraper:

```bash
npm start
```

If using Nodemon:

```bash
npm run dev
```

---

## Scraping Workflow

1. Load project configuration.
2. Fetch and parse `robots.txt`.
3. Verify that the target URL is allowed.
4. Send an HTTP request with a custom User-Agent.
5. Parse the HTML using Cheerio.
6. Extract quote information.
7. Clean the extracted text.
8. Follow pagination until no more pages exist.
9. Save all records to `output/records.json`.

---

## Output Format

Example:

```json
[
  {
    "quote": "The world as we have created it is a process of our thinking.",
    "author": "Albert Einstein",
    "tags": [
      "change",
      "thinking",
      "world"
    ],
    "url": "https://quotes.toscrape.com"
  }
]
```

---

## Polite Scraping Practices

This project follows responsible scraping techniques:

* Uses a custom User-Agent.
* Checks robots.txt before scraping.
* Adds a delay between requests.
* Avoids sending rapid consecutive requests.
* Handles request failures gracefully.
* Extracts only the required information.

---

## Learning Outcomes

Through this project, I learned how to:

* Build a modular web scraper in Node.js.
* Fetch web pages using Axios.
* Parse HTML using Cheerio.
* Clean and structure extracted data.
* Save structured JSON records.
* Implement ethical web scraping practices.
* Respect robots.txt and rate limiting.

---

## Future Improvements

* Export data to CSV or a database.
* Add retry logic for failed requests.
* Implement file-based logging.
* Support concurrent scraping with configurable limits.
* Add command-line options for different target websites.

---

## Author

**Hardik Arora**


