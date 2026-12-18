#!/usr/bin/env node
import { stdin } from "node:process";

export const countWords = (text) => text.split(/\s+/).filter(Boolean).length;

if (import.meta.url === `file://${process.argv[1]}`) {
  let text = "";
  stdin.setEncoding("utf8");
  stdin.on("data", (chunk) => (text += chunk));
  stdin.on("end", () => console.log(countWords(text)));
}
