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

// --- Year filtering: engines must match the selected year too ---
check(parseEngineYear("Para vitit 1995") === 1994, "parseEngineYear sentinel");
check(parseEngineYear("") === null && parseEngineYear(undefined) === null, "parseEngineYear empty");
check(parseEngineYear("2017") === 2017 && parseEngineYear(2017) === 2017, "parseEngineYear numeric");

const hasY = (b, m, y, s) => getEngines(b, m, y).some(e => e.includes(s));
const noneY = (b, m, y, arr) => arr.forEach(s => check(!hasY(b, m, y, s), `${b}|${m}|${y} must not offer "${s}": ${getEngines(b, m, y)}`));
const someY = (b, m, y, arr) => arr.forEach(s => check(hasY(b, m, y, s), `${b}|${m}|${y} must offer "${s}": ${getEngines(b, m, y)}`));

// The classic case: no 1.9 TDI in a 2017 Golf (that engine ended in 2009).
noneY("Volkswagen", "Golf", 2017, ["1.9 TDI", "1.6 MPI"]);
someY("Volkswagen", "Golf", 2017, ["1.0 TSI", "1.5 TSI", "1.6 TDI", "2.0 TDI"]);
someY("Volkswagen", "Golf", 2006, ["1.9 TDI", "1.4 TSI", "2.0 TDI"]);
noneY("Volkswagen", "Golf", 2006, ["1.0 TSI", "1.5 TSI", "1.6 TDI", "Plug-in"]);
someY("Volkswagen", "Golf", 2020, ["1.0 TSI", "1.5 TSI"]);
noneY("Volkswagen", "Golf", 2020, ["1.9 TDI"]);
someY("Volkswagen", "Golf", "Para vitit 1995", ["1.9 TDI"]);
noneY("Volkswagen", "Golf", "Para vitit 1995", ["1.0 TSI", "2.0 TDI", "1.6 TDI", "Plug-in"]);

noneY("Volkswagen", "Polo", 2005, ["1.0 TSI", "1.2 TSI"]);
someY("Volkswagen", "Polo", 2006, ["1.9 TDI"]);

someY("Volkswagen", "Touareg", 2008, ["5.0 TDI", "4.2 TDI", "2.5 TDI", "3.0 TDI"]);
noneY("Volkswagen", "Touareg", 2021, ["5.0 TDI", "4.2 TDI", "2.5 TDI"]);
someY("Volkswagen", "Touareg", 2021, ["3.0 TDI"]);

someY("Audi", "Q7", 2012, ["4.2 TDI"]);
noneY("Audi", "Q7", 2018, ["4.2 TDI", "6.0 V12 TDI"]);
someY("Audi", "Q7", 2010, ["6.0 V12 TDI"]);

// Brand fallbacks (custom model path) are year-filtered too.
noneY("Audi", "", 2010, ["1.0 TFSI"]);
someY("Audi", "", 2018, ["1.0 TFSI"]);
noneY("Ford", "", 2008, ["1.0 EcoBoost"]);
someY("Ford", "", 2015, ["1.0 EcoBoost"]);
noneY("Volkswagen", "", 1998, ["1.0 TSI", "2.0 TDI"]);
someY("Volkswagen", "", 1998, ["2.5 TDI"]);

// No year selected yet -> full list, unchanged behaviour.
check(has("Volkswagen", "Golf", "1.9 TDI"), "no-year Golf keeps 1.9 TDI");
check(getEngines("Volkswagen", "Golf", 2017).at(-1) === OTHER_ENGINE, "year-filtered list ends with Other");

// Every model still returns a valid list for sample years.
for (const y of [1998, 2008, 2016, 2024]) {
  for (const [brand, models] of Object.entries(CAR_BRANDS)) {
    for (const model of models) {
      const list = getEngines(brand, model, y);
      check(list.length >= 1 && list[list.length - 1] === OTHER_ENGINE, `${brand}|${model}|${y} bad filtered list`);
      check(new Set(list).size === list.length, `${brand}|${model}|${y} duplicates after year filter`);
    }
  }
}

// --- Year coverage for the other brands' engine families ---
// BMW / MINI engine codes (brand fallback pool)
noneY("BMW", "", 2006, ["N47"]);
someY("BMW", "", 2012, ["N47"]);
noneY("BMW", "", 2010, ["N20"]);
someY("BMW", "", 2018, ["B48"]);
noneY("BMW", "", 2010, ["B58"]);
someY("BMW", "", 2018, ["B58"]);
noneY("BMW", "", 2004, ["N54"]);
someY("BMW", "", 2008, ["N54"]);
someY("BMW", "", 2010, ["S65"]);
noneY("BMW", "", 2018, ["S65"]);
noneY("BMW", "", 2003, ["S85"]);
someY("BMW", "", 2007, ["S85"]);
// Mercedes-Benz engine codes (brand fallback pool)
noneY("Mercedes-Benz", "", 2005, ["OM651"]);
someY("Mercedes-Benz", "", 2012, ["OM651"]);
noneY("Mercedes-Benz", "", 2010, ["OM654"]);
someY("Mercedes-Benz", "", 2018, ["OM654"]);
noneY("Mercedes-Benz", "", 2014, ["M282"]);
someY("Mercedes-Benz", "", 2020, ["M282"]);
noneY("Mercedes-Benz", "", 2004, ["OM642"]);
someY("Mercedes-Benz", "", 2010, ["OM642"]);
noneY("Mercedes-Benz", "", 2016, ["M139"]);
someY("Mercedes-Benz", "", 2021, ["M139"]);
// Toyota / Honda (brand fallback pools)
noneY("Toyota", "", 1999, ["D-4D"]);
someY("Toyota", "", 2005, ["D-4D"]);
noneY("Honda", "", 2005, ["i-DTEC"]);
someY("Honda", "", 2010, ["i-DTEC"]);
noneY("Honda", "", 2012, ["1.5 VTEC Turbo"]);
someY("Honda", "", 2018, ["1.5 VTEC Turbo"]);
// Verified model pools: Hyundai/Kia, Nissan, Mazda, Fiat, Land Rover, Volvo
noneY("Hyundai", "Accent", 2000, ["CRDi"]);
someY("Hyundai", "Accent", 2012, ["CRDi"]);
noneY("Nissan", "Juke", 2008, ["DIG-T"]);
someY("Nissan", "Juke", 2015, ["DIG-T"]);
noneY("Mazda", "Mazda3", 2008, ["Skyactiv"]);
someY("Mazda", "Mazda3", 2018, ["Skyactiv-D"]);
noneY("Fiat", "500", 2000, ["MultiJet"]);
someY("Fiat", "500", 2010, ["MultiJet"]);
noneY("Land Rover", "Discovery Sport", 2010, ["Ingenium"]);
someY("Land Rover", "Discovery Sport", 2018, ["Ingenium"]);
noneY("Volvo", "S80", 1998, ["2.4 Dizel (D5)"]);
someY("Volvo", "S80", 2005, ["2.4 Dizel (D5)"]);

console.log(fails === 0 ? "ALL CHECKS PASSED" : `${fails} FAILURES`);
process.exit(fails ? 1 : 0);
