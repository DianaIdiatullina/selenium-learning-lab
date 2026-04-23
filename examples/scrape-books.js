const fs = require("fs");
const path = require("path");
const { Builder, By } = require("selenium-webdriver");

const OUTPUT_DIR = path.join(__dirname, "..", "output");
const BOOKS_CSV = path.join(OUTPUT_DIR, "books.csv");

function ensureOutputDir() {
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });
}

async function scrapeBooks() {
  let driver = await new Builder().forBrowser("chrome").build();

  try {
    await driver.get("http://books.toscrape.com/");

    // Arrays to store titles and prices
    let titles = [];
    let prices = [];

    // Loop through the first two pages
    for (let page = 1; page <= 2; page++) {
      // Wait for the page to load
      await driver.sleep(2000);

      // Find all the book elements
      let books = await driver.findElements(By.css("article.product_pod"));

      // Extract title and price from each book
      for (let book of books) {
        let titleElement = await book.findElement(By.css("h3 > a"));
        let title = await titleElement.getAttribute("title");

        let priceElement = await book.findElement(By.css("p.price_color"));
        let price = await priceElement.getText();

        titles.push(title);
        prices.push(price);
      }

      // Navigate to next page if not on the last page
      if (page < 2) {
        let nextButton = await driver.findElement(By.css("li.next > a"));
        await nextButton.click();
      }
    }

    // Print the results
    for (let i = 0; i < titles.length; i++) {
      console.log(`Title: ${titles[i]}, Price: ${prices[i]}`);
    }

    // Save the results to a CSV file
    let csvContent = "Title,Price\n";
    for (let i = 0; i < titles.length; i++) {
      csvContent += `"${titles[i]}","${prices[i]}"\n`;
    }
    ensureOutputDir();
    fs.writeFileSync(BOOKS_CSV, csvContent);
    console.log("Saved:", path.relative(path.join(__dirname, ".."), BOOKS_CSV));
  } catch (error) {
    console.error(error);
  } finally {
    // Ensure the driver quits in case of an error or after completion
    await driver.quit();
  }
};

scrapeBooks();