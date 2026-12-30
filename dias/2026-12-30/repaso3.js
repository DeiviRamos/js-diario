let s = 0;
for (const x of [900, 1500, 600]) {
  s = s + x;
  console.log("debug", s);
}
console.log("Total:", s);
