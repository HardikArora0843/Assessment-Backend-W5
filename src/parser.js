import * as cheerio from "cheerio";
import { cleanTags, cleanText } from "./cleaner.js";

export const parseQuotes = (html, pageUrl) => {
  const $ = cheerio.load(html);
  const records = [];

  $(".quote").each((_, element) => {
    const quote = cleanText($(element).find(".text").text());
    const author = cleanText($(element).find(".author").text());

    const tags = [];
    $(element)
      .find(".tags .tag")
      .each((_, tag) => {
        tags.push($(tag).text());
      });

    records.push({
      quote,
      author,
      tags: cleanTags(tags),
      url: pageUrl,
    });
  });

  const nextPage = $(".pager .next a").attr("href");

  return {
    records,
    nextPage,
  };
};