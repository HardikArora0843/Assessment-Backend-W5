import axios from "axios";
import { BASE_URL, HEADERS, REQUEST_DELAY, TIMEOUT } from "./constants.js";
import { delay } from "./delay.js";
import { parseQuotes } from "./parser.js";
import { loadRobots, isAllowed } from "./robots.js";

export const scrapeWebsite = async () => {
  await loadRobots();

  const records = [];
  let currentUrl = BASE_URL;

  while (currentUrl) {
    if (!isAllowed(currentUrl)) {
      console.log(`Skipping disallowed URL: ${currentUrl}`);
      break;
    }

    console.log(`Scraping: ${currentUrl}`);

    try {
      const response = await axios.get(currentUrl, {
        headers: HEADERS,
        timeout: TIMEOUT,
      });

      const { records: pageRecords, nextPage } = parseQuotes(
        response.data,
        currentUrl
      );

      records.push(...pageRecords);

      if (nextPage) {
        currentUrl = new URL(nextPage, BASE_URL).href;
        await delay(REQUEST_DELAY);
      } else {
        currentUrl = null;
      }
    } catch (error) {
      console.error(`Failed to scrape ${currentUrl}`);
      console.error(error.message);
      break;
    }
  }

  return records;
};