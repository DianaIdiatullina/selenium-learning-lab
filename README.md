# Selenium learning examples (Node.js)

Small set of [Selenium WebDriver 4](https://www.selenium.dev/documentation/webdriver/) samples for Node.js: open a site, fill a login form, scrape a catalog, and compare live prices with a CSV file.

## Requirements

- [Node.js](https://nodejs.org/) 18 or newer
- [Google Chrome](https://www.google.com/chrome/) (the matching driver is resolved via Selenium Manager)
- Network access (scripts call public demo sites)

## Setup

```bash
npm install
```

## Examples

| Command | Description |
|--------|-------------|
| `npm run example:google` | Opens Google; dismisses the consent banner when that button is present |
| `npm run example:login` | Logs in at [the-internet.herokuapp.com/login](https://the-internet.herokuapp.com/login); saves screenshots under `output/` |
| `npm run example:scrape` | Scrapes titles and prices from [books.toscrape.com](http://books.toscrape.com/) into `output/books.csv` |
| `npm run example:verify` | Loads `output/books.csv`, scrapes the first two catalog pages, compares prices, and writes `output/price_discrepancies.csv` when mismatches exist |

Demo credentials for the login example are the ones shown on that practice page (not real user secrets).

## Layout

- `examples/` — scripts in order of increasing scope
- `output/` — all generated files: `books.csv` (scraped or sample), `price_discrepancies.csv` (when verify finds mismatches), and login screenshots (PNG files under `output/` are gitignored)
