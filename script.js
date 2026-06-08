function fibs(n) {
  if (n <= 0) return [];
  if (n === 1) return [0];

  const result = [0, 1];
  for (let i = 2; i < n; i++) {
    result.push(result[i - 1] + result[i - 2]);
  }
  return result;
}

function fibsRec(n) {
  if (n <= 0) return [];
  if (n === 1) return [0];
  if (n === 2) return [0, 1];

  const arr = fibsRec(n - 1);
  arr.push(arr[arr.length - 1] + arr[arr.length - 2]);
  return arr;
}

// Test both versions
const testCases = [0, 1, 2, 8, 15, 20];

console.log("n | Iterative | Recursive");
console.log("---|-------------------|-------------------");
testCases.forEach(n => {
  const iter = JSON.stringify(fibs(n));
  const rec = JSON.stringify(fibsRec(n));
  const match = iter === rec? "✓" : "✗";
  console.log(`${n.toString().padEnd(2)} | ${iter.padEnd(17)} | ${rec} ${match}`);
});