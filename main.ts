// Three-word production outage alert with a parenthetical reason.
// The headline is kept to exactly three words; the aside carries the joke.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

class Alert {
  headline: string;
  aside: string;

  constructor(headline: string, aside: string) {
    this.headline = headline;
    this.aside = aside;
  }

  render(): string {
    const words = this.headline.trim().split(/\s+/);
    if (words.length !== 3) {
      throw new Error(`headline must be three words, got ${words.length}`);
    }
    return `${this.headline} (${this.aside})`;
  }
}

const alert = new Alert(
  "Pager Won't Stop",
  "we rolled back the fix, kept the outage",
);

const line = alert.render();
if (line.length > 140) {
  throw new Error(`alert is ${line.length} characters, over the 140 cap`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
console.log(`wrote ${line.length} characters`);
