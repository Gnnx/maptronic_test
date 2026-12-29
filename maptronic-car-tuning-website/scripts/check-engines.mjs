import { build } from "esbuild";
await build({ entryPoints: ["src/data/engines.ts"], bundle: true, format: "esm", outfile: "/tmp/engines.mjs", logLevel: "silent" });
await build({ entryPoints: ["src/data/cars.ts"], bundle: true, format: "esm", outfile: "/tmp/cars.mjs", logLevel: "silent" });
const { getEngines, OTHER_ENGINE, parseEngineYear } = await import("/tmp/engines.mjs");
const { CAR_BRANDS } = await import("/tmp/cars.mjs");

let fails = 0;
const check = (cond, msg) => { if (!cond) { console.log("FAIL:", msg); fails++; } };

let total = 0;
for (const [brand, models] of Object.entries(CAR_BRANDS)) {
  for (const model of models) {
    total++;
    const list = getEngines(brand, model);
    check(list.length >= 2, `${brand}|${model} list too short: ${list}`);
    check(list[list.length - 1] === OTHER_ENGINE, `${brand}|${model} missing Other`);
    check(new Set(list).size === list.length, `${brand}|${model} duplicates: ${list}`);
    const fallback = getEngines(brand, "");
    check(JSON.stringify(list) !== JSON.stringify(fallback), `${brand}|${model} fell back to brand list`);
  }
}
console.log(`checked ${total} models`);

const has = (b, m, s) => getEngines(b, m).some(e => e.includes(s));
const none = (b, m, arr) => arr.forEach(s => check(!has(b, m, s), `${b}|${m} must not offer "${s}": ${getEngines(b, m)}`));
const some = (b, m, arr) => arr.forEach(s => check(has(b, m, s), `${b}|${m} must offer "${s}": ${getEngines(b, m)}`));

none("Volkswagen", "Golf", ["3.0", "3.6", "4.2", "V6", "V8", "W12", "V10"]);
some("Volkswagen", "Golf", ["1.4 TSI", "2.0 TDI"]);
none("Volkswagen", "Polo", ["2.0 TSI", "3.0", "V6", "V8"]);
some("Volkswagen", "Polo GTI", ["2.0 TSI"]);
none("Volkswagen", "Golf GTI", ["1.0 TSI", "3.0 TDI", "V6"]);
some("Volkswagen", "Touareg", ["3.0 TDI", "3.6 V6"]);
some("Volkswagen", "Phaeton", ["6.0 W12", "4.2 V8"]);
check(JSON.stringify(getEngines("Volkswagen","Golf")) !== JSON.stringify(getEngines("Volkswagen","Touareg")), "Golf vs Touareg same list");

none("Audi", "A1", ["5.2", "4.2", "V10", "2.5 TFSI"]);
some("Audi", "A3", ["1.5 TFSI", "2.0 TDI"]);
some("Audi", "RS3", ["2.5 TFSI"]);
some("Audi", "R8", ["5.2 FSI V10"]);
none("Audi", "Q2", ["V10", "4.2", "6.0"]);

none("BMW", "1 Series", ["5.0 V10", "4.4 V8"]);
some("BMW", "M5", ["4.4 V8"]);
none("BMW", "X1", ["V8", "V10"]);

none("Mercedes-Benz", "A-Class", ["6.0 V12", "5.5 V8", "4.0 V8"]);
some("Mercedes-Benz", "AMG S63 / S65", ["V8"]);

none("Ford", "Fiesta", ["5.0 V8", "3.5 EcoBoost"]);
some("Ford", "Mustang", ["5.0 V8"]);
some("Ford", "Fiesta ST", ["EcoBoost"]);
check(!has("Ford","Transit","5.0 V8"), "Transit must not offer 5.0 V8");

check(getEngines("Volkswagen","").includes("1.0 TSI (3-cilindrash turbo benzinë)"), "custom VW model brand fallback");
check(getEngines("Tjetër (Markë jashtë listës)","").length > 10, "custom brand generic fallback");
check(getEngines("Volkswagen","").at(-1) === OTHER_ENGINE, "fallback ends with Other");

console.log(fails === 0 ? "ALL CHECKS PASSED" : `${fails} FAILURES`);
process.exit(fails ? 1 : 0);
