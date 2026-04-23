const { Builder, By } = require("selenium-webdriver");

/**
 * Opens Google in Chrome and dismisses the consent banner when it appears.
 */
async function openGoogleInChrome() {
  let driver;
  try {
    driver = await new Builder().forBrowser("chrome").build();

    await driver.get("https://www.google.com");
    await driver.manage().window().maximize();
    await driver.sleep(3000);

    try {
      const agreeButton = await driver.findElement(By.id("L2AGLb"));
      await agreeButton.click();
    } catch {
      // Button id/locale varies; ignore if not found.
    }
  } catch (error) {
    console.error("Selenium failed to start:", error.message);
  } finally {
    if (driver) {
      await driver.quit();
    }
  }
}

openGoogleInChrome();
