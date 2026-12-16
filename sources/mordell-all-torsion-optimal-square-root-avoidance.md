# All nonreal Mordell torsion tests cost only square-root degree

The [uniform prefix counters](https://github.com/eliottcassidy2000/absolute-shtuka/blob/c4f83cdb412f484ca0f8d49c10e952013fb79ca0/sources/mordell-uniform-prefix-counters-for-small-cyclotomic-orbits.md) reduce the cost at fourth and eighth roots to O(sqrt(V)). The same order holds for **all nonreal torsion tests together**, without a common multiple of their orders, and is optimal in the worst-case residue-test model. Only roots of order dividing 48 need counters. On every other nonreal torsion root, the original fair paired block has a uniform inverse-square atom bound.

Specifically, let V₀ count the nonreal forbidden records at orders dividing 48, and V₁ all remaining nonreal torsion records. Let the counter block have m slots per track and the fair block n four-slot groups. Their combined forbidden probability is at most
```
V₀/(m+1)^2 + (25/4) V₁/n² .
```
With m≥sqrt(3V₀) and n≥sqrt(75V₁/4), each summand is at most a third. These contribute 48m+4n+O(1) degrees. The ±1 and zero-branch mechanisms stay separate. The [nontorsion polylog bound](https://github.com/eliottcassidy2000/absolute-shtuka/blob/3bba769d69e7191898b8b5598235cc960e8a4dc0/sources/ramanujan_mordell_nontorsion_polylog_zero_height_shift.md) may reuse the fair block, taking the larger group count and allowing its own failure budget. Strict inequality is automatic from the counter term when present; otherwise use a strict threshold in the remaining budgets.

## Large orders: quadratically small atoms from fair bits

For a fixed nonreal root b with order not dividing 48 let q=b⁴, d=ord(q), and r=φ(d). Then r≥4: the orders d of totient at most two are 1,2,3,4,6, and they would force ord(b) to divide 48. The normalized paired block is
```
S = Σ_(j=0)^(n−1) (ε_j + bη_j) q^j
```
with independent fair bits. Let p_k denote the maximal atom of k fair bits, so p_k²≤2/(3k+2)≤1/(k+1), as in the [sharp inverse-linear bound](https://github.com/eliottcassidy2000/absolute-shtuka/blob/eb933665fa884fa6ca07c09f37b66f168f125f47/sources/mordell-two-track-torsion-sharp-uniform-constant.md).

### Separate directions: b not in Q(q)

The two independent tracks lie in the direct sum Q(q)⊕bQ(q). For n≥r the same basis-count argument gives
```
Pr[S=x] ≤ min(4^(−r), (d/n)^r).
```
Multiply by n². The envelope is maximized at n=4d, so n²Pr≤16d²/4^r. For r=4 the only d are 5,8,10,12, and d=12 is excluded here because it forces ord(b)=48. Thus the bound at r=4 is at most 25/4. For r=6,8 the maxima d=18,30 are enough. For r≥10 the general d≤2r² gives 64r⁴/4^r<25/4. When n<r the bound n²4^−n≤1 suffices.

### Joined directions: b in Q(q)

Now d is odd and b=±q^h, by the same cyclotomic degree argument. Complement the second-track bits when necessary. Every one of the r basis directions receives at least 2k coins, where k=floor(n/d). Thus, for n≥d,
```
n² Pr[S=x] ≤ d²(k+1)²/(3k+1)^(r/2) ≤ 4d²/2^r.
```
The last bound takes k=1 since r≥4. For n<d the first track alone gives n²2^−min(n,r), bounded by 9/8 when n≤r and by d²/2^r otherwise. The maximal odd d for r=4,6,8,10,12,14,16,18 are respectively 5,9,15,11,21, none,17,27. Check these by enumerating d≤2r²; all give 4d²/2^r≤25/4. For r≥20 the weaker 16r⁴/2^r is decreasing and is already below 25/4. This proves the large-order bound uniformly.

## Small orders and optimality of the exponent

For every nonreal b whose order divides 48, repeat the two-counter construction with slots starting every 48 exponents. Each slot has an even and an odd choice, each moved by two exponents if switched. For two independent uniform prefix lengths X,Y in {0,…,m}, every such b sees the same formula up to a common nonzero scalar:
```
(b²−1)(X+bY).
```
It is injective in the two integer counts. The counter block and the fair block can be disjoint, so one conditions off the other in each estimate. Both preserve evaluations at ±1 because a move never changes the parity of an exponent. The fixed period 48 is independent of the input, and there is no common order multiple for the high-order tests.

Already at b=i, any polynomial bank of degree D with binary nonconstant coefficients has only O(D²) possible values after a fixed constant term. Hence O(D²) arbitrary forbidden values at that single root can cover the whole bank. This is the matching worst-case lower bound on the exponent, not a statement that actual Mordell ramification data attain that obstruction.

This is an improvement of the polynomial selector in the [zero-height weighted norm interface](https://github.com/eliottcassidy2000/absolute-shtuka/blob/aa6cf6ea874c4bfe94fe843db79e5b0bc39660f9/sources/mordell-littlewood-offord-zero-height-polynomial-shift.md), not a Lean rebuild or a stronger global height estimate.
