import fs from "node:fs";

const array = []

const input = fs.readFileSync("./input").toString();
const lines = input.split("\n").filter(a => a).map(Number)
lines.forEach(l => array.find(a => a.n === l) ? array.at(array.findIndex(a => a.n === l)).c += 1 : array.push({n: l, c: 1}));

console.log(array.sort((a, b) => b.c - a.c).slice(0, 3).reduce((acc, curr) => acc * curr.n, 1));