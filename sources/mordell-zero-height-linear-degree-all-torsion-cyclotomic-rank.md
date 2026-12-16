# Linear-degree zero-height Mordell shifts, including all roots of unity

**Proved at the source norm interface, not a Lean rebuild.** For a finite list of forbidden evaluations at nonzero branch values, there is a polynomial shift of degree linear in the number of records, with every nonconstant coefficient in {0,1}. There is no dependency on a common order multiple for the roots of unity. This upgrades the [monomial/torsion split](https://github.com/eliottcassidy2000/absolute-shtuka/blob/d99da2c5575688f444e186a60a761d56eb36140f/sources/mordell-torsion-split-monomial-and-binary-shifts.md) and complements the [prefix and signed-period method](https://github.com/eliottcassidy2000/math/blob/6f2c584d4b2b6d94f4481b24d0a9f08fefd65558/research/mordell-zero-height-linear-shift-and-torsion-split.md). The distinction is to retain independent cyclotomic directions instead of projecting all powers onto one real line.

## Uniform collision bound away from orders 1 and 2

Let z be a root of unity of order n≥3, f=φ(n), and let B_m(z)=Σ_(j=1)^m ε_j z^j for independent fair bits. For any value r in the algebraic closure,
```
Pr[B_m(z)=r] ≤ 10/(m+1).
```
Indeed the first min(f,m) powers are independent over Q. Conditioning on all other bits gives probability at most 2^(−min(f,m)). A second bound takes the residue classes 1,…,f modulo n, whose powers are again independent over Q. Each class supplies at least q=⌊m/n⌋ independent bits, giving independent binomial counts. After conditioning on every other bit, a specified value pins each of these counts individually. Thus the probability is at most (q+1)^(−f/2) by the central-binomial bound. This also works when the target is outside Q(z), in which case the conditioned probability is zero.

If m+1≤2^f, the first bound is already ≤1/(m+1). Otherwise m≥2^f and the second is at most (n/m)^(f/2). For f=2,4,6,8,10 the maximum possible n is 6,12,18,30,22 respectively. These finite lists follow by checking n≤2f², which itself follows from multiplying φ(p^a)^2/p^a≥1 for odd p and ≥1/2 for p=2. On these five f values, (m+1)(n/m)^(f/2) decreases for m≥2^f; evaluating at 2^f gives respectively ≤7.5, 9.5625, 1.45, 0.049, 0.00001. For f≥12 use 2f²/2^f≤1/8 (true at 12, decreasing thereafter) to get (m+1)(n/m)^(f/2)≤(1+2^(−f))2^(−f/2)<1. The claimed universal constant follows. Only elementary cyclotomic dimension and a finite totient check are used.

## Three disjoint coefficient blocks

Let U count forbidden records at nontorsion nonzero values, V those at roots of unity other than ±1, and W those at ±1. Deduplicate if desired. Fix a constant c for the zero branch by the [usual finite-residue argument](https://github.com/eliottcassidy2000/absolute-shtuka/blob/aa6cf6ea874c4bfe94fe843db79e5b0bc39660f9/sources/mordell-littlewood-offord-zero-height-polynomial-shift.md). Use
```
ℓ(t) = c + Σ_(i=1)^m ε_i t^i + Σ_(i=1)^K t^(m+2i) + t^J,
m = 30V, B = 3W,  K uniform in {0,…,B},
J uniform in {m+2B+1,…,m+2B+3U+1}.
```
If U=0, omit the last block. Blocks are disjoint and all choices independent. For a nontorsion record, condition on everything except J: at most one J fails. For a nontrivial cyclotomic record of order ≥3, condition off the binary block and apply its collision bound. At ±1, the K block evaluates to the signed counter (±1)^m K, so each forbidden value eliminates at most one of its B+1 choices, after conditioning on the other blocks. The sum of failure probabilities is at most
`U/(3U+1)+10V/(30V+1)+W/(3W+1)<1`.
Thus the degree bound is 3U+30V+6W+1, and every nonconstant coefficient has logarithmic height zero. If all records are at b=1, forbidding V consecutive possible coefficient sums forces degree at least V in the binary model. Linear dependence cannot generally be replaced by sublinear dependence.

If the interface only requires total nonnegative integer loss ≤A, and if loss is bounded by a sum of known weights on the forbidden evaluation events, the same expectation argument applies to weighted totals U,V,W. For example, use m=floor(30V/(A+1)), B=floor(3W/(A+1)), and monomial block length floor(3U/(A+1))+1 (omit empty families as above); the expected charge is <A+1. This does not treat higher-jet cancellation as determined by the evaluation alone: the weights must be valid upper bounds, or a separate exact local jet test is needed.

## Combine the sharper atom bound with optimal degree allocation

The simultaneous [independent all-torsion proof](https://github.com/eliottcassidy2000/absolute-shtuka/blob/80a81855df5cc47df42b95e935bde8e3acd01395/sources/mordell-zero-height-linear-degree-all-torsion.md) sharpens the atom bound to 6/m. Using its stronger constant in the disjoint blocks above, put S=√U+√(6V)+√(2W). The degree can be bounded by **S²+6**: take L strictly above S√U, m strictly above S√(6V), and B+1 strictly above S√(W/2), choosing the nearest integer above each threshold and omitting absent blocks. Then U/L+6V/m+W/(B+1)<1, while L+m+2B≤S²+6. This allocation minimizes the continuous bound with those three block costs, by Cauchy–Schwarz. It has no extra common-order factor. With weighted allowed loss A, divide the three threshold budgets by A+1, giving degree at most **S²/(A+1)+6** with valid loss weights. The separate paired-even/odd construction in that note remains available; take the cheaper bound for the actual record profile.

## Source interface

The [reading edition's weighted-curve interface](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/27f503132a1e1376bd250e5b37119efe12c8e033/Edition/P/Arithmetic/N/NumberFieldCurveHeightStatementsPart2.lean#L18-L56) charges the sum of the coefficient heights of a homogeneous shift, while the [denominator construction](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/27f503132a1e1376bd250e5b37119efe12c8e033/Edition/P/ExplicitBounds/N/NormDenominatorToPolynomialData.lean#L312-L439) specializes to a constant. Homogenize the chosen polynomial to the prescribed degree; at every finite chart its regularity and residue avoidance give exactly the same full finite ramification denominator as in the binary-polynomial refinement. Its degree bound fits the released source's degree reservoir by an even wider margin. The only remaining shift charge is the possible constant c, and no claim is made about an updated final global bound, the Lean build, or the global shtuka definition.

The transplantable idea is that repeat weights at torsion are not independent as complex directions, but their counts along a rational cyclotomic basis are independently readable. This turns a single antichain budget into a higher-rank local certificate.
