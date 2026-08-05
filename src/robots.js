import axios from "axios";
import robotsParser from "robots-parser";
import { BASE_URL, HEADERS, TIMEOUT } from "./constants.js";

let robots;

export const loadRobots = async () => {
  const robotsUrl = `${BASE_URL}/robots.txt`;

  try {
    const response = await axios.get(robotsUrl, {
      headers: HEADERS,
      timeout: TIMEOUT,
    });

    robots = robotsParser(robotsUrl, response.data);

    console.log("robots.txt loaded");
  } catch (error) {
    console.log("robots.txt not found. Continuing with caution.");
    robots = robotsParser(robotsUrl, "");
  }
};

export const isAllowed = (url) => {
  if (!robots) return true;

  return robots.isAllowed(url, HEADERS["User-Agent"]);
};