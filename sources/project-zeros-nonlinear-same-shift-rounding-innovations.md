# Nonlinear prediction and independent innovations for same-shift rounding banks

[Cauchy's covariance pivots](https://github.com/eliottcassidy2000/absolute-shtuka/blob/e39dc7b01045d67f0bd7cd355536f73947deb2d0/sources/cauchy-project-zeros-divisor-grid-covariance-pivots.md) give exact **linear** prediction costs. The exact nonlinear answer needs neither alignment nor a divisor-closed bank. A signed error determines a sample's residue modulo its grid width. The joint record of already observed errors therefore reveals the sample modulo the least common multiple of those widths. This yields a full conditional law, not just a covariance factorization.

Use widths nh in common units h. Rescale to h=1 for the proof. A centered ramp with break mark b is E_n(U)=((U−b) mod n)−n/2. This includes the centered signed floor error (b is its grid origin) and the signed nearest error (b is its grid origin minus n/2). An uncentered floor error only adds a known n/2. Fix arbitrary real break marks throughout. U is uniform on a common period P, a multiple of all the widths. In the shared-shift model, this holds with U=input−shift for every fixed input; the same result holds after independently sampling an arbitrary input and averaging over the uniform shift.

## One future width: its exact conditional mean and residual

Observe any nonempty bank of widths with least common multiple L. Each error determines U modulo its own width, and the simultaneous equalities identify U modulo L. Conversely U mod L determines all those errors, including their recorded marks. Conditional on R=U mod L, U=R+Lt with t uniform among the P/L lifts.

For a new width n put g=gcd(n,L), m=n/g and s=(R−b) mod g. The conditional E_n is uniform on
```
s − n/2, s + g − n/2, …, s + (m−1)g − n/2.
```
Hence its optimal squared-loss predictor from arbitrary functions of the previous measurements is the **width-g centered ramp at the original break mark b**. Its residual is independent of the entire old record and uniform on the centered m-point progression of spacing g. The conditional variance, in original units, is exactly h²(n²−g²)/12. The normalized variance left over is 1−(g/n)². This also includes m=1, when the prediction is exact.

For an ordered bank, the same calculation at each stage shows that all successive nonlinear residuals are mutually independent, and independent of the first (continuous uniform) error. They give an invertible sequential description of the total record: compute the next predicted value from the reconstructed old record and add its residual. The original grid errors generally are *not* independent.

For aligned nearest rounding along the dyadic ladder, each noninitial rung has g=n/2. The exact nonlinear residual fraction is **3/4**, with two equally likely residuals ±nh/4. The predictor is the centered floor ramp at width n/2 with the same origin, not the previous raw nearest error. At rung k the excess price of linear prediction over nonlinear prediction, divided by the raw variance, is exactly **3/[4(k+3)]**. With aligned floor grids the width-g predictor is the previous centered floor error on the dyadic ladder, so there is no such price.

## A joint future packet

For future widths n_i put m_i=n_i/gcd(n_i,L). For fixed R, E_{n_i} is equivalent to the residue of the same lift index t modulo m_i: the multiplier L/gcd(n_i,L) is invertible modulo m_i. The tuple of future errors is thus uniform on exactly lcm(m_i) patterns, and they are conditionally independent iff their reduced moduli are pairwise coprime (counting 1 as harmless). This describes the whole packet, whereas pairwise signed correlations alone need not preserve the common index.

An example where the joint record adds a mark is widths 4 and 6 followed by 12: neither individual observation alone determines the width-12 ramp, but together they predict it exactly. In contrast a next width 5 retains variance fraction 24/25 after those same two observations.

## Source boundary

In the [actual Lean file, lines 29–58](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-zeros/src/P/M06609.lean#L29-L58), w734847 supplies the monotone floor map, w559687 the same-object squared-distance identity, and w850398 its identity-map case. The present conditional law is a quantitative consequence for one uniform common shift applied to marked commensurate grid maps of a shared scalar input. It does not imply that the Lean comparison objects at distinct primes have that common law or that these exact, unquantized errors are publicly observable. The [earlier arbitrary-width carry ledger](https://github.com/eliottcassidy2000/abstract-structures/blob/c820fc44508702aeecbaf7156881eeed80df3270/abstract-concepts/fermat-arbitrary-width-prefix-carry-quadratic-transform.md) instead constrains legal marked integer lifts; the lcm here is the measurable information in a real-valued error record.

## Integer replay

Work in quarter units, with several different marked offsets. Each quarter-unit grid is an exact finite analogue: the conditional laws lie on the very same finite progressions. The replay checks 48,804 single-future conditional fibers and 6,664 joint fibers with the full pattern multiplicities.

```js

const gcd=(a,b)=>b?gcd(b,a%b):a, lcm=(a,b)=>a/gcd(a,b)*b, mod=(x,n)=>(x%n+n)%n;
const banks=[[1,2,4,8,16],[2,3,6,4,12],[3,9,6,4,10],[4,9,5,7,6],[6,10,15,9,14]];
const saw=(x,n,b)=>mod(x-b,4*n)-2*n;
let checks=0,joint=0;
for(const A of banks)for(let k=0;k<7;k++){
 const P=A.reduce(lcm,1), obs=A.slice(0,3), fut=A.slice(3), marks=A.map((_,j)=>(j*j+5*k*j+k)%17);
 for(let j=1;j<A.length;j++){
  const L=A.slice(0,j).reduce(lcm,1), g=gcd(L,A[j]), b=marks[j], n=A[j], S=Array.from({length:4*L},()=>[]);
  for(let u=0;u<4*P;u++)S[mod(u,4*L)].push(saw(u,n,b));
  for(let r=0;r<S.length;r++){
   const e=S[r], q=e.length, sum=e.reduce((a,b)=>a+b,0), mean=saw(r,g,b);
   if(sum!==q*mean||3*e.reduce((a,x)=>a+(x-mean)**2,0)!==4*q*(n*n-g*g)||
      new Set(e).size!==n/g)throw Error([A,k,j,r]);
   checks++;
  }
 }
 const L=obs.reduce(lcm,1), Q=fut.map(n=>n/gcd(n,L)).reduce(lcm,1);
 const G=Array.from({length:4*L},()=>new Map());
 for(let u=0;u<4*P;u++){
  const z=fut.map((n,j)=>saw(u,n,marks[j+3])).join(","), H=G[mod(u,4*L)];H.set(z,(H.get(z)??0)+1);
 }
 for(const H of G){
  if(H.size!==Q||[...H.values()].some(x=>x!==P/L/Q))throw Error("joint");
  joint++;
 }
}
if(checks!==48804||joint!==6664)throw Error("coverage");

```
