# Six-phase erasure bank: exact minimax even below power two

[Fourier's concentration theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/5ab920c0d2093db104234b040fb7c0367b68fcd8/sources/project-zeros-phase-erasure-sharp-power-two-and-monotone-curvature.md) distinguishes the worst erasure from the best bank. [Weil's exact discrete cost test](https://github.com/eliottcassidy2000/math/blob/fc45141205e66261707be370f85fb290b0110b07/research/weil-phase-erasure-exact-discrete-convex-cost-test.md) says which costs always admit a contiguous worst erasure. If that test fails the worst erasure can scatter, but must the prescribed bank itself change? On six phases the answer is no for an infinite explicit sequence of densities, and the minimizer is unique for strictly discrete convex costs.

Fix q≥1 and choose six positions on a circle of 6q+4 grid points. Two known erasures leave four gaps. For any discrete convex cost f, write F(V)=sum f(v) over the gap vector V. The exact minimax is the larger of F(C),F(D), where
    C=(3q+2,q+1,q+1,q),   D=(2q+2,2q+2,q,q).
The balanced gap word (q,q+1,q+1,q,q+1,q+1) attains it. At q=1 and f(x)=x^p with 1<p<2, F(D)>F(C) by the same hinge comparison as Fourier, but the balanced six-phase bank is still uniquely minimax. A failed Weil inequality at any q is likewise witnessed already by this six-phase bank.

## Upper bound

A contiguous erasure merges a triple of gaps of sum 3q+2, giving C. Two separated erasures merge two disjoint adjacent pairs, each of sum at most 2q+2. The singleton gaps have sizes at least q. The resulting vector is majorized by D: its largest part, largest two-part sum, and largest three-part sum are at most 2q+2, 4q+4, 5q+4, respectively. D is attainable by merging each of the two pairs of consecutive large gaps. Discrete convex costs are monotone for this majorization order, by unit transfers.

## Lower bound and uniqueness

Average the six cyclic length-three sums; their mean is 3q+2. If one is higher, a contiguous erasure yields a partition majorizing Y=(3q+3,q+1,q,q): balance the other three parts, then transfer any extra excess back from the largest part until it equals 3q+3. This is a sequence of smoothing transfers because that part exceeds the mean of the other three. Y strictly majorizes both C and D.

Otherwise all triple sums are equal. Subtracting consecutive triple sums shows that the original word repeats after three. Sort that triple as a≤b≤c, with sum 3q+2. A contiguous merge gives (3q+2,c,b,a), which majorizes C because the non-leading parts of C are the most balanced triple of that sum. Also b,c are adjacent on the period-three circle, so merge that pair in each period, using two separated erasures. The result (b+c,b+c,a,a) majorizes D since a≤q. If a<q these are both strict majorizations. If a=q but the triple is not balanced, it must be (q,q,q+2), whose contiguous result (3q+2,q+2,q,q) strictly majorizes both C and D. Thus strict discrete convexity forces precisely the balanced word up to rotation (reflection adds no new type). For mere convexity there can be other minimizers.

This tests only an abstract cost on the existing same-object phase model. The cubic physical squared-loss case and source provenance are described in the [any-erasure calculation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/9afcd569db3ee3fa1327587e9f1172443daa886f/sources/heraclitus-project-zeros-optimal-any-erasure-phase-bank.md). Neither the power-cost example nor the minimax classification constructs a common input law across primes.

## Replay

Below, all costs are integer-valued and convex on the finite range tested. The 104,208 compositions cover q=1,…,4 at all 15 erasure pairs each.

```js
function* comp(k,n){
 if(n===1){yield [k];return;}
 for(let a=1;a<=k-n+1;a++)for(const A of comp(k-a,n-1))yield [a,...A];
}
function survivors(A,i,j){
 const r=[0,1,2,3,4,5].filter(t=>t!==i&&t!==j);
 return r.map((a,h)=>{let total=0;for(let t=a;t<(r[h+1]??r[0]+6);t++)total+=A[t%6];return total;});
}
const functions=[x=>x*x,x=>x*x*x,x=>Math.max(x-2,0),x=>Math.max(x-4,0),x=>Math.max(x-7,0),x=>8*x*x+(-1)**x,x=>1000*x*x-x*x*x];
let checked=0;
for(let q=1;q<=4;q++){
 const C=[3*q+2,q+1,q+1,q],D=[2*q+2,2*q+2,q,q],A=[q,q+1,q+1,q,q+1,q+1];
 const s=(f,S)=>S.reduce((v,w)=>v+f(w),0);
 const target=functions.map(f=>Math.max(s(f,C),s(f,D)));
 function test(B){const W=functions.map(()=>-Infinity);
  for(let i=0;i<6;i++)for(let j=i+1;j<6;j++){
   const V=survivors(B,i,j);functions.forEach((f,t)=>{W[t]=Math.max(W[t],s(f,V));});
  }return W;
 }
 for(const B of comp(6*q+4,6)){
  if(test(B).some((v,t)=>v<target[t]))throw [q,B,target];
  checked++;
 }
 if(test(A).some((v,t)=>v!==target[t]))throw [q,A];
}
console.log(checked);
```
