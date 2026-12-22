# Six live signed registers improve the three-clock radix cost to 2.464966

[Weil's heptagonal six-gate radix compiler](https://github.com/eliottcassidy2000/absolute-shtuka/blob/b7adcc0e88aaf7a4cc0cd165d84fc241f5f16dc7/research/weil-project03-three-clock-heptagonal-green-radix-compression.md) attains 2.568522 roots per input bit asymptotically. Keeping all six signed registers live gives a faster six-gate word. **The coefficient is at most 2.464966+ε** for any ε>0, up to a fixed setup cost, for a single terminal cap Ht=0. The theorem uses the same grounded three-shore incidence model and does not address a globally minimal coefficient or global shtuka descent.

Store the magnitudes v=(X+,Y+,Z+,X−,Y−,Z−), with actual signs indicated. Start a radix multiplication with all six magnitudes equal to t_0; every update is a new named variable on that shore (the old variable remains present). Repeat:

    Z+ ← X− + Y−
    X− ← Y+ + Z+
    Y+ ← X− + Z−
    Z− ← X+ + Y+
    X+ ← Y− + Z−
    Y− ← X+ + Z+

Here the input magnitudes are added; the actual signed relation always sums three variables on different shores to zero. A direct multiplication gives the six-step transfer
```
[[1,1,0,1,2,1],[0,1,0,1,1,1],[0,0,0,1,1,0],[0,1,0,1,1,0],[1,1,0,2,3,1],[1,1,0,1,1,1]]
```
The old Z+ column vanishes, and the other five coordinates form the invariant autonomous matrix
```
[[1,1,1,2,1],[0,1,1,1,1],[0,1,1,1,0],[1,1,2,3,1],[1,1,1,1,1]]
```
Its square is strictly positive and its characteristic polynomial is
    f(λ)=λ⁵−7λ⁴+9λ³−2λ²−1.
The Perron root is λ=5.404313580736...; exact rational componentwise bounds on Q^24·1 place it between 5.404313580 and 5.404313581. Consequently 6/log₂ λ=2.464965255... . Every growing register, in particular Y−, has output magnitude B_k t_0 with B_k asymptotic to a positive constant times λ^k. The first Y− radix sizes are 1,8,45,245,1326,7168,38740,209365.

## Integer cap instead of only real growth

For a fixed k, precompute all six signed copies of every j·t for 1≤j<B_k. This costs O(B_k) named unit-defining relations using blind-reference copies and additions; zero is the blind register. Start in the copies of the leading base-B_k digit of H. After each k-block multiplication, negative Y gives −B_k t_0. Add a stored negative digit on Z to obtain the next positive X accumulator using one allowed relation, then supply its other five signed copies by blind-reference unit definitions. Thus a radix digit costs at most 6k+6 fresh relations. At the terminal gate impose Ht=0 using the accumulated variable and two blind labels.

All definitions introduce exactly one new named unknown with coefficient +1 in its own relation. Unit elimination leaves a single free seed t until the cap, then exactly the one integer relation Ht=0; no extra torsion or rational-only elimination is involved. Distinct definitions use fresh variable labels. Given enough three-clock coset labels, the CRT construction of Weil lifts these relations literally. For fixed k the cost is (6k+6)log_{B_k}H+O(B_k). Taking k large first makes the coefficient relative to log₂ H tend to 6/log₂ λ. For H=p^b the same argument gives the stated bit cost times b log₂ p. Precomputation is deliberately amortized; this is not a small-p minimality result.

## Replay

```js
const w=[2,3,1,5,0,4],M=Array.from({length:6},(_,i)=>Array.from({length:6},(_,j)=>+(i===j)));
for(const i of w){
 let [a,b]=[0,1,2].filter(j=>j!==i%3).map(j=>j+3*(i<3?1:0));
 M[i]=M[a].map((x,j)=>x+M[b][j]);
}
if(JSON.stringify(M)!==JSON.stringify([[1,1,0,1,2,1],[0,1,0,1,1,1],[0,0,0,1,1,0],[0,1,0,1,1,0],[1,1,0,2,3,1],[1,1,0,1,1,1]]))throw Error("transfer");
let S=[0,1,3,4,5],Q=S.map(i=>S.map(j=>M[i][j]));
let B=Array.from({length:5},(_,i)=>Array.from({length:5},(_,j)=>+(i===j))),cs=[1];
for(let k=1;k<=5;k++){
 let C=Q.map(r=>B[0].map((_,j)=>r.reduce((s,x,i)=>s+x*B[i][j],0)));
 let c=-C.reduce((s,r,i)=>s+r[i],0)/k;cs.push(c);B=C.map((r,i)=>r.map((x,j)=>x+(i===j?c:0)));
}
if(cs.join()!=="1,-7,9,-2,0,-1")throw Error("characteristic");
const mv=(A,v)=>A.map(r=>r.reduce((s,x,j)=>s+BigInt(x)*v[j],0n));
let v=Array(5).fill(1n);for(let i=0;i<24;i++)v=mv(Q,v);
let y=mv(Q,v);
for(let i=0;i<5;i++)if(y[i]*1000000000n<=5404313580n*v[i]||y[i]*1000000000n>=5404313581n*v[i])throw Error("Perron interval");
let V=Array(6).fill(1n);for(let r of [1,8,45,245,1326,7168,38740,209365]){if(V[4]!==BigInt(r))throw Error("radix");V=mv(M,V);}
```

Discovery was a bounded heuristic search of six-register gate schedules; no optimality of this word is asserted. The displayed transfer and bit-cost construction are exact and do not depend on that search.

## Three archived mechanisms
- [Hexagonal and Moore cycle axes](https://github.com/eliottcassidy2000/math/blob/bcaa26a7bd5c8149b540f9ca824905b44741000b/05-knowledge/results/hexagonal_moore_cycle_axes_20261201/README.md): marks distinct directed geometric axes rather than freezing half of the signed register.
- [S106 Collatz transfer audit](https://github.com/eliottcassidy2000/math/blob/bcaa26a7bd5c8149b540f9ca824905b44741000b/05-knowledge/results/session106_collatz_transfer_20261029/audit_transfer/REPORT.md): distinguishes a transfer's spectral boundary from the separate cost of reading the state.
- [Rule90 joint-scale digit transfer](https://github.com/eliottcassidy2000/math/blob/bcaa26a7bd5c8149b540f9ca824905b44741000b/research/gilbreath-rule90-joint-scale-apex-digit-transfer.md): motivates reading a Perron root of the actual matrix rather than extrapolating one marginal clock.
