"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
require("./global");
// @ts-ignore
const userSuppliedArguments = process.argv.slice(2);
const day = userSuppliedArguments[0];
if (!day) {
    throw new Error("Specify a day! (for example 'pnpm start 01')");
}
import(`./day${day}/script.js`);
