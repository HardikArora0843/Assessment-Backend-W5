import { scrapeWebsite } from "./scraper.js";
import { saveRecords } from "./saver.js";

const main = async () => {
  try {
    console.log("Starting polite scraper...\n");

    const records = await scrapeWebsite();

    await saveRecords(records);

    console.log("\nScraping completed successfully.");
  } catch (error) {
    console.error("Application failed.");
    console.error(error.message);
  }
};

main();