/* Sparse-hole exact inventory replay. Default p=19 calibrates the independent
 * Euler census 126/18. `node split-wild-hole-enumeration-replay.js 23` runs the
 * denser support bands through budget 20. At half support use the separate
 * primitive census in sources/project11-hole-flow-antiderivative-and-root-budget.md.
 * Scope: p=19 or 23; packed keys use at most four field digits.
 */
undefined
const p=Number(process.argv[2]??19);
if(![19,23].includes(p))throw Error('Use 19 or 23');
const r=p===19?fast(19,16,9):fast(23,20);
if(p===19&&(String(r.T[16])!=='126,18'||r.T.slice(0,16).some(([a,b])=>a||b)))throw Error('calibration mismatch');
console.log(JSON.stringify(r));
