# Three saturated clocks: intrinsic torsion needs at least twice its length plus one cycles

[Euclid's forest reduction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/94543993ef89bd6a83723ef59ac5535a24acabb1/research/euclid-project03-forest-cycle-reduction-sharp-three-cycle-torsion-threshold.md) proves the cycle-rank-three threshold for any residue-prime torsion. [Parmenides's incidence-polytope bound](https://github.com/eliottcassidy2000/abstract-structures/blob/4c007674b102d46b9c9030ff0535e75019a812be/abstract-concepts/project03-cycle-minor-polytope-and-sharp-disjoint-three-cycle-prime.md) removes the extra Euclidean factor per single-clock row. Their combination yields an exact higher-depth necessity: for three saturated prime-field clocks, if the residual integer matrix has rational rank r and intrinsic p-primary Smith length E>0, then **r≥2E+1**. In particular a proper cyclic p² channel needs first-two cycle rank at least five. A new explicit five-cycle construction attains this bound at E=2: first-two cycle rank five, residual integer Smith diagonal (1,1,1,1,p²). This is a rank minimum, not a minimum residue prime or physical-root count.

## General bound

Let the first two coset counts be m,n, d=gcd(m,n), μ=min(m,n)/d, and q≥2 the common regular pivot size. Then μ²≤(p−1)/q. Each reduced fundamental-cycle row in the third clock has positive and negative coefficient sums each at most μ. It lies in μ times the convex hull of 0, ±e_i, e_i−e_j, and this directed incidence vertex set has all square minors 0 or ±1. By determinant multilinearity every r×r minor has magnitude at most μ^r≤((p−1)/q)^(r/2)<p^(r/2). If E is the sum of valuations of the nonzero Smith factors, every maximal minor is divisible by p^E. Hence E<r/2, equivalently E≤floor((r−1)/2) for positive rank. The same bound holds for every nonzero minor of any chosen order after replacing r by that order. This proof does not require disjoint fundamental cycles. It bounds intrinsic integer torsion, not arbitrary unequal-cap intermediate depths, and it assumes exactly one remaining clock after the first two.

## A literal five-cycle p² example

Take q=2, coset counts m=10000019, n=10000079, h=6, and

```
p = 1 + 12 m n = 1200011760018013,
b = 1075658,
(c0,c1,c2,c3,c4) = (263215,6349,99802,−142582,1075658).
```

These satisfy sum_(i=0)^4 c_i b^i=p². The rank-five signed residual matrix has four rows b e_i−e_(i+1) for i=1,…,4 and final row (c0,…,c4). Its determinant is p² by expansion or the substitution chain. Its first four rows on columns 2,…,5 have determinant 1, so its integral Smith diagonal is exactly (1,1,1,1,p²).

Realize each row by one disjoint even cycle on the first two shores. Its half-length is the maximum of its positive and negative sums; the first four are b and the fifth is 1,445,024. In each alternating traversal mark positive and negative edges by the five nonblind third-shore labels with exactly the required signed multiplicities; fill excess edges by third-shore label zero. The necessary distinct nonblind labels on both first shores number 5,747,656, less than both m−1 and n−1. There are exactly twice as many physical roots, and one may allocate the first two coordinates consecutively in five disjoint blocks. Every first-two pair used in these simple cycles is unique. The three counts are pairwise coprime and their product is (p−1)/2. CRT gives distinct roots for every such triple and none is a polygon pivot. At saturation the third-clock indicator columns are the usual unit-Vandermonde transforms. Thus the construction exists without enumerating its 11,495,312 physical roots individually.

The following exact certificate verifies primality and the determinant identity: m and n are trial-divided, and 2 has order p−1 modulo p because each prime divisor of the completely factored p−1 is tested. An element of order p−1 forces a prime modulus. The coset geometry is certified by the symbolic allocation, not by a full large-matrix scan.

```js
let p=1200011760018013n,m=10000019,n=10000079,b=1075658n,Q=p-1n;
const c=[263215n,6349n,99802n,-142582n,1075658n];
const pow=(a,b,m)=>{let x=1n;while(b){if(b&1n)x=x*a%m;a=a*a%m;b>>=1n;}return x};
for(const z of [m,n])for(let d=2;d*d<=z;d++)if(z%d===0)throw Error("factor is composite");
if(Q!==12n*BigInt(m)*BigInt(n)||pow(2n,Q,p)!==1n||[2,3,m,n].some(f=>pow(2n,Q/BigInt(f),p)===1n))throw Error("order certificate");
if(c.reduce((s,a,i)=>s+a*b**BigInt(i),0n)!==p*p)throw Error("determinant");
const pos=c.reduce((s,a)=>s+(a>0n?a:0n),0n),neg=c.reduce((s,a)=>s+(a<0n?-a:0n),0n);
const C=pos>neg?pos:neg;
if(4n*b+C>=BigInt(Math.min(m,n)))throw Error("not enough physical labels");
console.log(String(p),String(4n*b+C),String(2n*(4n*b+C)));
```

## Source and archive ledger

[Original Project 03, M10217.w481071](https://github.com/Deicyde/alpoge-dec14/blob/0cb509cce46cf3c52b5514417d83a031936988ce/Arithmetic/project-03/src/P/M10217.lean#L48-L74) groups powered roots and their coefficient polynomials; [reading-edition head](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/commit/f43740422600d2ee86e973ff98fc44bd437d142e) remains a separate reading map. The present computation is an independent local companion, not a result asserted by that Lean code or a new build.

- [Induced rectangle quotas](https://github.com/eliottcassidy2000/math/blob/fd54a559dd4ee85d43db743d515bfed899dee28e/research/erdos600-induced-rectangle-quota-pair-matching.md) retains actual pair multiplicities and capacities after grouping. Our cycle rows similarly consume individual first/second labels, rather than only prescribing signed coefficients.
- [SL₂ nonunit frieze gauge](https://github.com/eliottcassidy2000/math/blob/fd54a559dd4ee85d43db743d515bfed899dee28e/research/frieze-nonunit-pivot-sl2-gauge-orbits.md) distinguishes the determinant of an integral pivot from residual orientation multiplicity. Here the small unit minor identifies the single large remaining Smith factor rather than inferring it from determinant alone.
- [October 175 valuation lattices](https://github.com/eliottcassidy2000/math/blob/fd54a559dd4ee85d43db743d515bfed899dee28e/05-knowledge/results/session101_denominator_connections_20261029/lattices/VALUATION_LATTICE_AND_SQUARE_CLASSES.md) gives an exact example where the rational rank is full yet an integral index remains. This separates r from E; the quotient is not a rational or residue-rank count.

No global absolute-shtuka reconstruction, proof of arithmetic conjectures, or computation of a full prime-field bank is claimed.
