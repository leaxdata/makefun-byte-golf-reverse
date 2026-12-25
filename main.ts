import fs from "node:fs";

const file = fs.readdirSync("/input")[0];
const text = fs.readFileSync("/input/" + file, "utf8");
const lines = text.replace(/\n$/, "").split("\n");
const output = lines.map((line) => [...line].reverse().join("")).join("\n");

fs.writeFileSync("/output/" + file.slice(0, -3) + ".out", text ? output + "\n" : "");
