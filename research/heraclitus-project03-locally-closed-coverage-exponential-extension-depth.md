# Project03 locally-closed coverage: sharp exponential extension-depth obstructions

2026-12-22 source pass. Public pins unchanged: original [Deicyde/alpoge-dec14@0cb509c](https://github.com/Deicyde/alpoge-dec14/tree/0cb509cce46cf3c52b5514417d83a031936988ce), [MIT archive @d4095ec](https://github.com/AndrewVSutherland/alpoge-anon-claude/tree/d4095ece07abc1a29b3b774a14932f72dc158b13), [independent reading edition @89c1871](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/tree/89c18719ab6e85eec95ed09d8bcd0a8456d594a8). This is a source-led structural obstruction, not an independent Lean rebuild or a reconstructed absolute shtuka.

## Exact source edge
[Original M10272.lean lines 41–42](https://github.com/Deicyde/alpoge-dec14/blob/0cb509cce46cf3c52b5514417d83a031936988ce/Arithmetic/project-03/src/P/M10272.lean#L41-L42) defines w329431, called HitsLocallyClosed in [reading edition ProjectiveCoversAndDensityDefs](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/89c18719ab6e85eec95ed09d8bcd0a8456d594a8/Edition/P/AdditionalResults/P/ProjectiveCoversAndDensityDefs.lean): for every closed C and open V with nonempty intersection, some tested field-valued point has its image inside C∩V. This is **strictly stronger than ordinary density**. In [M57733](https://github.com/Deicyde/alpoge-dec14/blob/0cb509cce46cf3c52b5514417d83a031936988ce/Arithmetic/project-03/src/P/M57733.lean), w018069 uses it to detect vanishing on reduced schemes via the nonempty basic open of a nonzero section; ext' uses density to compare maps into separated targets. But v569708 at lines76 onward needs the stronger property when it applies hM to the CLOSED COMPLEMENT of the union of proposed local charts. Agreeing maps on a dense collection of points does not say the charts cover the scheme. v134199 then builds the global map. M38224 w791496 constructs the charts from multihomogeneous formulas; M74768 v960740 uses the resulting glued subtraction map and rational identity to obtain the group variety. This marks the next independent source condition after the trace coefficient bank and geometric cone primality.

## 1. Exact extension-level criterion for the full point grids

On a finite-type scheme over F_q, every nonempty locally closed subset contains a closed point (finite-type schemes over a field are Jacobson, as are their locally closed finite-type subschemes). A closed point of degree d occurs under an F_(q^r)-valued point precisely when d divides r. Thus the union of complete field grids for a set of extension indices R meets every nonempty locally closed subset if and only if it meets every closed point, equivalently each occurring degree divides some r in R. On P^n for n≥1 all positive degrees occur (already on a P¹ inside it), so the condition is exactly
```
for every d≥1 there exists r in R with d|r.
```
Unbounded field sizes alone do not suffice. Taking *all odd extension degrees* yields an ordinary Zariski-dense point set but misses every even-degree closed point. This is an explicit violation of the source cover-detection hypothesis despite eventual separation of every fixed nonzero polynomial. The growing-grid geometric primality tests in the previous session address a different part of the source protocol.

For P¹ and nonempty finite R let h(R) be the smallest positive integer not dividing any r in R. Then h≥2 since degree1 always occurs. The smallest degree of a homogeneous form whose basic open contains every sampled point but fails to be the full P¹ is exactly h(R). Indeed an irreducible polynomial of degree h(R) provides such a homogeneous form (monic, so infinity does not vanish). Conversely any common geometric zero of a family of nonzero homogeneous forms of degrees≤d lies in their common homogeneous gcd; its closed point degree is ≤d. Thus any arbitrary collection of degree≤d basic opens covering the sampled points covers P¹ whenever d<h(R). This result concerns simultaneous coverage, not the first polynomial vanishing at all sampled points (which instead grows with q).

## 2. Sharp degree bound for zero-dimensional chart omissions

Suppose finitely many homogeneous equations over F_q of degree at most D define a nonempty zero-dimensional closed subset in P^n. Over the algebraic closure multiply by all monomials of suitable degrees to form a same-degree-D linear system with the same projective base locus. Choose n generic members successively avoiding every positive-dimensional component (an infinite field suffices); their projective intersection is zero-dimensional. Bézout's theorem bounds its length by D^n, hence bounds the number of distinct geometric points in the given closed subset. Frobenius acts as a permutation of that subset, so each closed point degree is at most D^n. Therefore testing every field extension of indices 1,...,D^n guarantees detection of every such chart omission. Equivalently a single field with extension degree divisible by lcm(1,...,D^n) suffices. This upper bound is for ZERO-DIMENSIONAL missing sets; no analogous claim about arbitrary positive-dimensional complements is used.

For many D the bound is exactly sharp for detection by successive degrees. Assume D≥2, every prime divisor of D divides q−1, and if D is even require q≡1 mod4. Choose a generator a of F_q^*. Consider the n equations of degree D:
```
X_(i+1) X_0^(D−1) = X_i^D  (i=1,...,n−1),
X_n^D = a X_0^D.
```
At infinity they force all X_i=0, which is impossible. In the X_0=1 chart this is the single equation x_1^(D^n)=a, with the other coordinates exactly its successive D-powers. If α is a root, its multiplicative order must be (q−1)D^n: dividing its order by gcd(order,D^n) gives exactly q−1, and every prime of D already divides q−1. For each prime ℓ|D, lifting the exponent gives
    v_ℓ(q^r−1)=v_ℓ(q−1)+v_ℓ(r)
(the even case uses q≡1 mod4). Thus the order of α divides q^r−1 exactly when D^n|r. All roots have degree D^n and the binomial is separable. The omitted closed set is one closed point of degree D^n, though defined by n low-degree equations. This proves sharpness. In particular QUADRATIC chart data at q=5 can conceal a missing point up to extension depth 2^n−1, with all sampled points (even the infinite collection of extension degrees not divisible by 2^n) covered.

No positive-dimensional omission or nonreduced structure is needed. This model also distinguishes literal Frobenius cycles, which have D^n conjugate geometric points, from a single closed point on the base scheme.

## 3. Exact finite fixtures

The following checks binomial irreducibility via its Frobenius equation and the polynomial gcd test for all prime divisors of degree D^n, not a root scan over exponentially large fields. It covers 20 triples, q=5,7,13,17, D=2,3,6,4 respectively, up to residual degree256. This is a verification of examples of the proof above, not an empirical extrapolation.
```js
let fixtures=[];function mod(a,q){return ((a%q)+q)%q}
function inv(a,q){let b=1;while(a*b%q!==1)b++;return b}
function strip(A){while(A.length&&A.at(-1)===0)A.pop();return A}
function gcd(A,B,q){A=strip(A.slice());B=strip(B.slice());while(B.length){let R=A.slice(),b=inv(B.at(-1),q);while(R.length>=B.length){let z=R.length-B.length,c=R.at(-1)*b%q;for(let i=0;i<B.length;i++)R[i+z]=mod(R[i+z]-c*B[i],q);strip(R)}A=B;B=R}return A}
function pow(a,e,q){let x=1n,b=BigInt(a),m=BigInt(q);while(e){if(e&1n)x=x*b%m;b=b*b%m;e>>=1n}return Number(x)}
for(let [q,d,a,maxn] of [[5,2,2,8],[7,3,3,5],[13,6,2,3],[17,4,3,4]])for(let n=1;n<=maxn;n++){let D=d**n,T=Array(D+1).fill(0);T[0]=q-a;T[D]=1;let E=BigInt(q)**BigInt(D);if(E%BigInt(D)!==1n||pow(a,E/BigInt(D),q)!==1)throw Error("Frobenius");let tests=[];for(let l=2;l<=D;l++)if(D%l===0&&Array.from({length:l-2},(_,i)=>i+2).every(i=>l%i)){let e=BigInt(q)**BigInt(D/l),r=Number(e%BigInt(D)),g=Array(Math.max(2,r+1)).fill(0);g[r]=pow(a,e/BigInt(D),q);g[1]=mod(g[1]-1,q);let z=gcd(T,g,q);if(z.length!==1)throw Error("reducible");tests.push(l)}fixtures.push({q,d,n,D,tests})}return fixtures;
```

## Three independent older archive mechanisms
- [Project04 joint closed-point norm-depth register](https://github.com/eliottcassidy2000/math/commit/4b3e4f13f07b022ada2ce50a4ce5ae5b64bca88e): degree of a literal irreducible point contributes to the exact local cost, whereas separate summaries can lose it. Here that degree governs whether a whole locally closed test is ever present.
- [Odd free-cover cyclotomic gluing and exact prime-power Smith heights](https://github.com/eliottcassidy2000/math/commit/1f2c652026147654fe3eb868213becd302895d9b): a named nested tower may hide growing exact field/integral costs despite small step descriptors. Here n degree-D steps conceal one exponentially high closed-point degree, with no isogeny assertion imported.
- [Frobenius partial tournament chart full-cover threshold](https://github.com/eliottcassidy2000/math/commit/1b4032e947e046ea6ed4cc0452dc5b64e6d53bba): local charts and a whole-domain union are different tests even when overlaps are permitted. This model exhibits an analogous exact missed-locus witness, now algebraic rather than tournament support.

The source's reducedness, local projective chart normalization, and separatedness provide other necessary gates. This result explains why an arbitrarily large but divisibility-incomplete finite Frobenius panel cannot substitute for the locally-closed coverage predicate in the actual morphism construction.
