import fs from "fs/promises";
import path from "path";
import { OUTPUT_FILE } from "./constants.js";

export const saveRecords = async (records) => {
  const directory = path.dirname(OUTPUT_FILE);

  await fs.mkdir(directory, {
    recursive: true,
  });

  await fs.writeFile(
    OUTPUT_FILE,
    JSON.stringify(records, null, 2),
    "utf-8"
  );

  console.log(`Saved ${records.length} records to ${OUTPUT_FILE}`);
};