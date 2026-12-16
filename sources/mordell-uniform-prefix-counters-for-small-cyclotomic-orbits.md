# Use uniform prefix counters on the troublesome small Mordell torsion orbits

The [sharp two-track atom bound](https://github.com/eliottcassidy2000/absolute-shtuka/blob/eb933665fa884fa6ca07c09f37b66f168f125f47/sources/mordell-two-track-torsion-sharp-uniform-constant.md) is linear in 1/m because of order 4 (and the same binomial model at order 8). That sharpness is for independent fair coins. Keeping the very same binary coefficient alphabet but changing the law on those coefficients yields a **quadratic** saving in the atom probability for all order 4 and 8 records at once. The choices still preserve the evaluations at ±1 exactly.

## Two uniform nested counters

In each of m blocks of eight successive exponents, at exponents 8k,8k+1,8k+2,8k+3 choose one even and one odd coefficient to be 1 and leave the rest 0. Initially choose 8k and 8k+1. Independently choose X,Y uniformly on {0,...,m}. Move the first X even choices ahead two slots, and the first Y odd choices ahead two slots. Translate the whole exponent bank away from the constant term and from any previously chosen coefficient blocks.

At b=±1 each move has value change zero. At a primitive fourth or eighth root b, the value difference from the initial polynomial is exactly
```
b^j (b^2-1)(X+bY)
```
where j is the first exponent of the block. Neither scalar factor vanishes, and 1,b are linearly independent over Q. Every forbidden value at any of these roots therefore has probability either zero or **(m+1)^(-2)**, exactly. This holds after conditioning on every choice outside the counter bank. The degree expense is at most 8m for V_0 records. In a stand-alone order-4/8 problem, m=ceil(sqrt(V_0)) suffices. No term has nonzero coefficient height, and the construction does not require a common period for the remaining torsion.

For the remaining nonreal roots the old fair-coin block gives atom probability <=5/(8n), since their fourth powers are nonreal. Keep it on disjoint slots. After selecting a constant and any ±1 control, write V_1 for those other torsion records. The exact sufficient mixed test is
```
V_0/(m+1)^2 + 5 V_1/(8n) + (any nontorsion failure budget) < 1.
```
The two torsion costs enter as 8m+4n in degree. Nontorsion tests may still reuse the fair-coin block by the [independent power estimate](https://github.com/eliottcassidy2000/absolute-shtuka/blob/3bba769d69e7191898b8b5598235cc960e8a4dc0/sources/ramanujan_mordell_nontorsion_polylog_zero_height_shift.md): condition on the counters, then use the existing estimate. Thus the counter does not change which shifts are admitted by the [height interface](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/27f503132a1e1376bd250e5b37119efe12c8e033/Edition/P/Arithmetic/N/NumberFieldCurveHeightStatementsPart2.lean#L18-L56). Compare with the uniform coin budget and take the smaller. There is no claim that the hybrid beats it for every distribution of branch orders.

## Finite-order extension and sharpness of the exponent at i

Fix a finite set of nonreal torsion orders, let L be an even common multiple, and put D=max phi(order) on the set. Use D disjoint packets of m slots, each slot the pair of exponents j+rL and j+rL+2 for the jth packet (r runs over separate consecutive blocks of m integers, after a common translation). If needed enlarge L to an even multiple with L>D+2 so every packet is disjoint. In each packet use a uniform nested count X_j as above. At any marked root b the difference is a nonzero common scalar times Σ b^j X_j. On conditioning on the last D-phi(ord b) counters, the first phi(ord b) counters are determined by a hit, so the atom bound is exactly at most (m+1)^(-phi(ord b)). This combines the marked-prefix carry read with the cyclotomic-rank approach: a fixed multiplicative phase does not mean a fixed additive coordinate.

At b=i, any polynomial with coefficients in {0,1} and at most D available nonconstant coefficients has real and imaginary changes lying in an integer rectangle of side at most D+1. Thus an arbitrary list of O(D²) forbidden values can cover all readings of a degree-D bank. The square-root degree exponent for order-4 records is best possible in this worst-case residue-test model, not a claim about actual branch residue lists. Example: m=3 gives 16 distinct readings at each primitive fourth or eighth root, despite all choices having identical evaluations at 1 and -1. Direct injectivity follows from the independent coordinates, and every possible pair of counters is physically a distinct binary polynomial.

If single-branch value hits also carry different denominator losses, replace record counts by valid weights in the sum and compare its expectation to the admissible loss threshold. See the [weighted prefix ledger](https://github.com/eliottcassidy2000/absolute-shtuka/blob/bb66845efc19ccc6695ffd4f2330cedf66e041ea/sources/mordell-zero-height-prefix-bank-with-cyclotomic-loss-ledger.md). This checkpoint concerns one finite norm comparison; Lean was not rebuilt and the final arithmetic height estimate and absolute shtuka comparison remain open.
