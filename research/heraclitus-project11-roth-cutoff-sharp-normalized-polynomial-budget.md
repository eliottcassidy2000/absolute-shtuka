# An exact worst-case Project 11 polynomial cutoff on the Roth grid

The [sharp square-clock envelope](https://github.com/eliottcassidy2000/absolute-shtuka/blob/f0cebe31f79ad8cc421caedd4268d37544e48d10/research/heraclitus-project11-roth-log-budget-sharp-grid-square.md) prices a factor used in w641949. This separate edge prices the **input k** passed to w641949 by the neighboring source lemma w431419. The [reading edition](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/tree/f43740422600d2ee86e973ff98fc44bd437d142e) remains unchanged. The formulas below are from the original archive, not inferred from renamed documentation.

* [M10391](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-11/src/P/M10391.lean#L7-L28): w886195, w356611, w591814 and w149115 define the scale, auxiliary term, dimension and transformed accuracy.
* [M74725](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-11/src/P/M74725.lean#L8-L12): w909624 → w885794 → w002529 is the actual polynomial cutoff. In particular, it is not w858573's earlier tower.
* [M00090](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-11/src/P/M00090.lean): w431419 bounds w002529 at w149115 by 2^(45Pn) before w641949 uses it; w978737 supplies the actual dimension and budget.

Let s=t+1, P=floor(log₂(ds))+2, n=12(floor(log₂d)+1)s²+2, and write
```
E=384 n d² s,  B=E+2n+2,  K=(d−1)(n+2)(E+1),  m=4n−2,
k=6(B^m+K+4n)+E+8(d+2).
```
These are exact natural-number identities on d≥2, s≥1. The factor 384 uses transformed accuracy (12t+11)+1=12s. Since E+1,n+2,d+2≤B, one has 6B^m≤k<7B^m<B^(4n) (bound the additive remainder by 6B³+33B; n≥26). On the actual grid the uniform bound **k<2^(22Pn)** follows; 22 is the least integer coefficient. The precise real supremum of log₂(k)/(Pn) is attained at **P=3, d=3, s=1**, and is about **21.552779**. The wider lemma with non-grid n is not changed.

## Proof and exact maximizer at fixed P

Write H=2^(P−1), so ds<H. For P≥4 the unique simultaneous maxima of n and E are at d=2, s=H/2−1. The dimension envelope was proved in the preceding grid note (for d≥3 it is strict here: if floor(log₂d)=1 then s<H/3, and for higher log bins the dimension multiplier is strictly suboptimal). For E, use
```
n d²s = 12(floor(log₂d)+1)(ds)^3/d + 2(ds)d.
```
For d≥3 the ratio (floor(log₂d)+1)/d is at most 3/4, giving an upper bound 9(H−1)^3+2(H−1)^2. At d=2, s=H/2−1 the value is 12(H−2)^3+4(H−2). For H≥16 the latter is strictly greater: 12(14/15)^3>9+2/15, and the left-hand ratio only increases while the right decreases. H=8 is the six-degree check below, maximizing over s at each d by monotonicity. Within d=2 the endpoint is unique by strict monotonicity. This also proves the actual maximum of k at that point: whenever n<n_max use 7 B_max^(m_max−4)<6 B_max^m_max. For P=3 there are only d=2,3 with s=1; n=26 in both, and k is larger at d=3.

For P≥5, the exact maximal base is
```
B_max=384[12(H−2)^3+4(H−2)]+12(H−2)^2+6 < 4608H³ < 2^(3P+10).
```
The strict first inequality follows by expanding the cube difference, or lower-bounding H³−(H−2)³ by 6(H−2)². Hence log₂(k)/(Pn)<12+40/P≤20. At P=4 the exact base maximum is 1,004,982<2²⁰, giving the same strict bound 20. At P=3 the maximizing input has E=89,856, B=89,910, and exactly 2^(21·78)<k<2^(22·78). That proves both sharp statements.

```js
const n=(d,s)=>12n*BigInt(d.toString(2).length)*s*s+2n;
const eb=(d,s)=>384n*n(d,s)*d*d*s;
let end=[];
for(let d=2n;d<8n;d++)end.push(eb(d,7n/d));
if(end[0]!==1004544n||end.slice(1).some(e=>e>=end[0]))throw Error("H=8");
if(12n*14n**3n<=9n*15n**3n+2n*15n**2n)throw Error("H=16");
const d=3n,s=1n,N=n(d,s),E=eb(d,s),B=E+2n*N+2n,K=(d-1n)*(N+2n)*(E+1n);
const k=6n*(B**(4n*N-2n)+K+4n*N)+E+8n*(d+2n);
if(N!==26n||B!==89910n||k<=1n<<1638n||k>=1n<<1716n)throw Error("sharp integer coefficient");
```

The arithmetic is a paper-level refinement of the input paid at the source edge. No Lean rebuild, unchanged downstream bounds, and no reconstruction of the global shtuka are claimed.
