import dotenv from "dotenv";

dotenv.config();

export const BASE_URL = process.env.BASE_URL;
export const OUTPUT_FILE = process.env.OUTPUT_FILE;
export const REQUEST_DELAY = Number(process.env.REQUEST_DELAY);
export const TIMEOUT = Number(process.env.TIMEOUT);

export const HEADERS = {
  "User-Agent": process.env.USER_AGENT,
  Accept: "text/html",
};