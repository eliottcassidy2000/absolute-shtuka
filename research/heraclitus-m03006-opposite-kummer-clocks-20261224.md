# M03006: opposite Kummer poles separate the generation and Veronese clocks

Continue the [hyperelliptic fixed-extension-degree result](https://github.com/eliottcassidy2000/absolute-shtuka/commit/79f871f0d95adf124129a1f93160e31fd04a3a49) and [monomial threshold](https://github.com/eliottcassidy2000/absolute-shtuka/commit/c68960124c50ffa5b6bc278a478993bbdfa72c21). Re-read the actual [M03006 w831843](https://github.com/Deicyde/alpoge-dec14/blob/0cb509cce46cf3c52b5514417d83a031936988ce/Arithmetic/project-01/src/P/M03006.lean#L298) and named [valuation-bounded graded spaces](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/main/Edition/P/AdditionalResults/V/ValuationBoundedGradedSubspaces.lean). There is a sharp new distinction: changing polynomial degree by only two, on opposite sides of a multiple of the extension degree, changes the optimal homogeneous rescaling by a factor of order that extension degree.

Take k algebraically closed characteristic zero, m≥2, q≥1, f squarefree of degree d≥1 coprime to m, Ω=k(x,y), y^m=f(x), a=(1,x). The ratio-field degree is m (Eisenstein at a simple root of f). Define c_b=ceil(db/m) for 0≤b<m. The literal all-valuation subspace of M03006 is
```
B_j = ⊕_(0≤b<m) span {x^i y^b : 0≤i≤j−c_b}.
```
Empty summands are omitted. Proof: no finite poles since a=(1,x); the affine curve is smooth by squarefreeness and characteristic zero, so simultaneous finite regularity gives its normal coordinate ring. The unique pole at infinity is totally ramified since m and d are coprime; orders of poles of x and y are m and d. Different b have different residues of pole order mod m, so no cancellation between the summands. Conversely for an arbitrary valuation over k one has val(y)^m≤M^d with M=max(1,val(x)); taking mth powers proves the valuation inequality for every displayed basis monomial. Thus this is exact for all valuation subrings, not just chosen divisors.

The minimal module clock r₀ in source gen equals max_b c_b = ceil(d(m−1)/m): multiplication by span(1,x) supplies each already-appeared summand's next power, and fails at the latest new summand. Every r≥r₀ satisfies the homogeneous representation clause: put the entire y^b in one factor, contributing x-power up to r−c_b, and the remaining j−1 factors contribute powers up to r. The ratio field is full and the degree-r envelope attained by (1,x^r). This pair is homogeneous-independent (x^r transcendental). Appending the displayed basis supplies every final clause of w831843.

## Two opposite exact clocks

**d=qm+1.** Then c_0=0, c_b=qb+1 for b>0. The optimal *positive* r is q(m−1)+1, exactly r₀. Suppose r<r₀ and let B=floor((r−1)/q)≤m−2 (if r too small no y at all). Every basis monomial in B_r has y-exponent ≤B. Choose b=m−1 and any j with jr≥qb+1. In the target B_(rj), the highest x-degree at y^b is jr−qb−1. A product of j basis monomials having total y-exponent b+mc, c≥0, reduces to x^A f(x)^c y^b. If s factors have positive y-exponent, then their total exponent b+mc≤sB. Because B<b and B<m this forces s≥c+2. The x-degree after reduction is at most
```
jr−q(b+mc)−s+(qm+1)c = jr−qb−s+c ≤ jr−qb−2.
```
Thus *all* products miss the highest monomial, even allowing wraparound through y^m=f(x); linear combinations cannot increase degree. This proves sharp failure below r₀ for arbitrary nonmonomial banks as well.

**d=qm−1.** Here c_b=qb for every b<m. The optimal positive r is exactly q, despite the module clock q(m−1). For r<q no y-bearing monomial exists, so the ratio field remains k(x), not Ω. At r=q every monomial x^i y^b in B_(qj) has i≤q(j−b). Put y alone in b of the j factors and distribute x powers in chunks ≤q into the remaining factors. This meets every homogeneous clause, while the same pair (1,x^q) attains the valuation maximum. The generator clock is genuinely smaller than the original module clock by a factor m−1.

For q=1 the two polynomial degrees are m−1 and m+1, the extension degree and coordinate count stay fixed, and the optimal Veronese clocks are 1 and m. This is a literal algebraic staircase/carry effect: the ceiling costs qb and qb+1 differ by one on every nonzero y-residue, but the cost is paid separately by each factor in the latter model. The missing top exponent survives every wrap of the ramified generator. These exact curves make it impossible to identify the source's generic finite-generation parameter, optimal rescaling and degree of the extension as one common number.

## Scope

The theorem works for every squarefree f of the indicated degree; coefficients may have arbitrary arithmetic heights and the valuations trivial on k cannot price them. We have not derived any global arithmetic or absolute-shtuka height result. The comparison is a concrete extension of M03006's exact characteristic-zero subspace and rescaling dependency. Next read: distinguish the actual source's quantitative arithmetic height coefficient from these realized genus and semigroup clocks.
