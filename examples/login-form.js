const fs = require("fs");
const path = require("path");
const { Builder, By } = require("selenium-webdriver");

const OUTPUT_DIR = path.join(__dirname, "..", "output");

function ensureOutputDir() {
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });
}

async function saveScreenshot(driver, filename) {
  ensureOutputDir();
  const image = await driver.takeScreenshot();
  const filePath = path.join(OUTPUT_DIR, filename);
  fs.writeFileSync(filePath, image, "base64");
  console.log("Screenshot saved:", path.relative(process.cwd(), filePath));
}

/**
 * Demo: login form on the-internet.herokuapp.com (practice app; credentials are on the page).
 */
async function checkLoginForm() {
  let driver;
  try {
    driver = await new Builder().forBrowser("chrome").build();

    await driver.get("https://the-internet.herokuapp.com/login");
    await driver.manage().window().maximize();
    await driver.sleep(1000);

    const usernameField = await driver.findElement(By.id("username"));
    await usernameField.sendKeys("tomsmith");

    const passwordField = await driver.findElement(By.id("password"));
    await passwordField.sendKeys("SuperSecretPassword!");

    const loginButton = await driver.findElement(By.css("#login button"));
    await loginButton.click();

    try {
      await driver.findElement(By.css(".flash.success"));
      console.log("Successfully logged in");
      await saveScreenshot(driver, "login_success.png");
    } catch (error) {
      console.error("Failed to log in:", error.message);
      await saveScreenshot(driver, "login_failure.png");
    }

    await driver.sleep(2000);
  } catch (error) {
    console.error("Selenium failed to start:", error.message);
  } finally {
    if (driver) {
      await driver.quit();
    }
  }
}

checkLoginForm();
