import { setWorldConstructor, World, IWorldOptions } from "@cucumber/cucumber";
import { Page, BrowserContext } from "@playwright/test";
import * as fs from "fs";
import * as path from "path";

export class CustomWorld extends World {
  config: any;
  page!: Page;
  context!: BrowserContext;

  constructor(options: IWorldOptions) {
    super(options);
    const env = options.parameters.env || "dev";
    const configPath = path.resolve(__dirname, `../config/${env}.json`);
    this.config = JSON.parse(fs.readFileSync(configPath, "utf-8"));
  }
}

setWorldConstructor(CustomWorld);
