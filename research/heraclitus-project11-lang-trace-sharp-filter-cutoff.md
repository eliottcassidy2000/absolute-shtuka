# Project 11 carry support and the exact Lang trace cutoff

## Original dependency and scope

The current reading edition is [f43740422600d2ee86e973ff98fc44bd437d142e](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/commit/f43740422600d2ee86e973ff98fc44bd437d142e), with no open PR at inspection. The original archive is pinned separately. Read [M36453 lines 32–49](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-11/src/P/M36453.lean#L32-L49): w269440 is a lane-normalized real weight; w731930 is the unnormalized per-lane weight p^i, and w271546/w240864 distinguish weak and strict cutoffs. In [M59446 lines 11–34](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-11/src/P/M59446.lean#L11-L34), w419313 applies w625388 to the two banks of formal Witt coefficients. The actual dependency is [Q.M31110 lines 230–278](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-11/src/Q/M31110.lean#L230-L278): w394201 handles two inputs with vanishing lower digits via Verschiebung, and w625388 isolates the top carry in any subring containing the strictly lower input coefficients, by splitting both inputs and their lower sum at digit j.

The following exact assay concerns the ordinary Artin–Schreier–Witt map (see [étale comparison notes](https://kskedlaya.org/prismatic/sec_etale-comparison.html)), not the finite-field inclusion retraction in [the prior Project 11 note](https://github.com/eliottcassidy2000/math/blob/f4edec2a640361b351525fc23a8446666e41a0ba/research/project11-witt-point-retraction-sharp-weight-cost.md). The latter is a trace between coefficient fields on Witt points. Here the trace is the *coordinate-algebra trace of a ramification-free translation quotient*, is zero on 1, and drops weight exactly at its sharp cutoff. No standalone Lean build or cross-prime geometric descent is claimed.

## Filtered algebra and theorem

Put R=k[x_0,…,x_(d−1)] over any field of characteristic p. Give x_j weight p^j. Write Y=F(x)−x in Witt addition and let A=k[Y_0,…,Y_(d−1)] inside R. Then:

1. Y_j has weighted leading term x_j^p, and all other terms have strictly lower weight. Therefore the induced graded inclusion has image k[x_0^p,…,x_(d−1)^p].
2. R is filtered free over A on x^a with 0≤a_j<p, with no weight cancellation between basis times coefficient leading monomials. In particular the source coordinate algebra retains exactly p^d independent registers over its invariant coordinate algebra.
3. The trace R→A kills every basis monomial except the top one B=∏x_j^(p−1), whose trace is (−1)^d. Thus trace lowers weight by at least p^d−1. The first possible nonzero trace is at exactly that degree. For cutoff in the original source normalization in a single lane of depth d and lane scale ω, multiply the degree gap by ω p^(1−d).

## Proof

The universal Witt addition and inverse polynomials are homogeneous with digit weights p^j: equality of the integral ghost polynomials proves this recursively. Addition at digit j is the two linear top coordinates plus a lower carry. Every carry monomial has a positive contribution from *both* banks, since setting either bank to zero kills the polynomial. On substituting F(x) in the first bank and −x in the second, the first bank's weight multiplies by p and the second keeps its weight. Every surviving mixed term therefore has weight strictly less than p·p^j. The inverse coordinate on its own has weight p^j. This proves assertion 1.

Adjoin x_j successively over A, imposing x_j^p−x_j=Y_j minus the strictly lower-coordinate correction. Each equation is monic of degree p in the new variable. Alternatively replacing any x_j^p by Y_j and lower-weight terms proves spanning inductively; for independence, distinct products of Y^b with the proposed basis have distinct leading monomials x^(pb+a). The same argument proves the exact filtration rule. Taking derivatives of the degree-p monic equations with respect to each new variable gives −1. The resulting cover is finite étale. Its p^d translations by W_d(F_p) fix Y and are distinct elements of the deck group; they are all of it on the fraction fields. Thus A is the invariant subalgebra: the fixed fraction field is Frac A, and an invariant in R is integral over the integrally closed polynomial ring A.

For the individual degree-p step, after splitting the polynomial, the roots are x_j+c, c∈F_p. Their i-th powers sum to zero for 0≤i<p−1 and to −1 for i=p−1, by the elementary sums of powers over F_p. Trace in a tower composes, so it extracts just the coefficient of B multiplied by (−1)^d. Its filtration cost follows from the independent leading monomials; the weight of B is (p−1)Σp^j=p^d−1. In particular a trace-one polynomial exists and has a sharp minimum weight, but there is no polynomial *point* section: the very first equation x_0^p−x_0=Y_0 would remain impossible on setting all the other Y_j to zero and comparing degrees in Y_0. This is a test that separates linear comparison from geometric descent even in the actual Witt coordinates.

## Nontrivial finite replay

At p=2,d=2 over F_4, L(x_0,x_1)=(x_0²+x_0,x_1²+x_1+x_0²+x_0³). The following exact replay checks all 16 points, four translation fibers of size four, and 64 orbit-sum checks. It includes nonzero target fibers and the mixed carry.

```js
const mul=(a,b)=>{let r=0;while(b){if(b&1)r^=a;b>>=1;a<<=1;if(a&4)a^=7;}return r;};
const sq=a=>mul(a,a);
const add=([a,b],[c,d])=>[a^c,b^d^mul(a,c)];
const L=([a,b])=>[sq(a)^a,sq(b)^b^sq(a)^mul(sq(a),a)];
const key=v=>v.join(",");
const points=Array.from({length:16},(_,i)=>[i>>2,i&3]);
const H=points.filter(([a,b])=>a<2&&b<2);
const fibers=new Map();
for(const x of points){
 const z=L(x);
 const orbit=H.map(h=>add(x,h));
 if(new Set(orbit.map(key)).size!==4 || orbit.some(y=>key(L(y))!==key(z)))throw Error("orbit");
 fibers.set(key(z),1+(fibers.get(key(z))||0));
 for(const a of [0,1])for(const b of [0,1]){
  let sum=0;
  for(const y of orbit)sum^=mul(a?y[0]:1,b?y[1]:1);
  if(sum!==(a*b))throw Error("trace");
 }
}
if(fibers.size!==4||[...fibers.values()].some(n=>n!==4))throw Error("fibers");
```
