# Four geometric binary roots: exact noise budgets through two extra bits

Take the known roots 1,g,g²,g³ with odd integer g>1 and g≡1 mod 4. Let D denote the clean denominator loss at times 0,1,2,3. For target mod 2^t, sample at precision t+D+b, where b is the number of extra bits. Put d=2e+h+1 for e wrong values and h flagged erasures. The exact fixed budgets are:

|Extra bits b|Minimum number of distinct times|
|--|--:|
|0|4d|
|1|2 ceil(4d/3)|
|2|max(d+3,2d)|

In particular two extra bits reduce the one-wrong-value bank from twelve times to six. These are root-specific results, not claimed for arbitrary four-root clusters.

## An exact valuation criterion, even for overdetermined banks

The row at time n is evaluation of a polynomial of degree at most 3 at x=g^n. For four distinct times n_i, the largest inverse loss is
```
3v_2(g−1) + max_i Σ_(j≠i) v_2(n_i−n_j).
```
The inverse columns are the Lagrange polynomials whose numerators are monic, so the loss is the exact maximum denominator valuation. Also v_2(g^a−g^b)=v_2(g−1)+v_2(a−b) by successive squaring and the odd-exponent factor. At clean consecutive times the maximum sum is 1, so D=3v_2(g−1)+1.

For any larger bank there is a four-row subset generating its entire 2-adic row module. Choose successive nodes x_j greedily minimizing the valuation of ∏_(i<j)(x−x_i) among available nodes. Divide each Newton polynomial ∏_(i<j)(X−x_i) by its value at the chosen x_j. The four resulting polynomials are integral on the whole bank by the greedy rule. Their evaluations on the chosen rows form a triangular matrix with unit diagonal, hence the full bank rows are integral combinations of those rows after the common invertible rational basis change. Therefore a surviving bank recovers exactly when it contains four times with max_i Σ v_2(n_i−n_j)≤1+b. Fewer than four rows necessarily fail by the primitive rational kernel. This explains why an individual square determinant loss is not used as an unsupported lower bound for an overdetermined bank.

## Residue structure and exact budgets

At b=0, the four times must be in all four classes mod 4; this is the prime-power clean law. At b=1 the successful profiles have two times of each parity with the two in each parity different mod 8. A 3+1 profile is impossible since among three in one parity two coincide mod 4; their valuation sum is at least three. Thus a bank is robust iff, separately in each parity, the total count minus the largest mod-8 class count is at least d. Four classes are available there, so balanced counts give optimum ceil(4d/3) in each parity.

At b=2 the four-time witnesses are either (i) two per parity, distinct mod 16 within each, or (ii) three of one parity, distinct mod 8, with one of the other parity. Indeed for three in one parity the sum for a listed node contains two same-parity differences: if one is divisible by 8 the sum exceeds three, and otherwise the three distinct mod-8 classes give sums at most three. Four in one parity fail because each time already pays three and a mod-4 collision adds another bit.

Let A_i be the number of times of parity i, H_i the largest mod-16 class count in that parity, and J_i the sum of the two largest mod-8 class counts there. The maximum size of a nonrecovering subbank at b=2 is exactly
```
max(A_0,A_1,H_0+J_1,H_1+J_0).
```
A one-parity bank always fails. Otherwise failure of (i) requires one parity to live in a single mod-16 class. That parity cannot supply the triple, and the other parity failing (ii) is contained in at most two mod-8 classes. The converse is immediate, and the bound can be attained by retaining exactly the named classes. The effective minimum distance is total size minus this bad-subbank maximum (the largest agreeing set of two inequivalent outputs).

If N times tolerate d−1 deletions, then both parity counts are at least d, and N≥d+3 by the four-row lower bound. For d≥3 put d in each parity distributed cyclically over its eight mod-16 classes with paired mod-8 classes, so H_i=ceil(d/8) and J_i=2 floor(d/4)+min(d mod 4,2) simultaneously. Their sum is at most d (check d=3,4,5, then use 5d/8+2≤d at d≥6). Hence the distance is d. For d=2 choose parity counts 2 and 3 in separate mod-8 classes, yielding distance two at N=5. For d=1 four times in separate mod-4 classes suffice. The usual distance threshold for mixed faults proves the table.

## Interpretation

The [scalar collision p-ordering atlas](https://github.com/eliottcassidy2000/math/blob/bfc301cd41b0f44cb745a5c7659c7d4c796c4e6d/research/project_zeros_scalar_interpolation_p_ordering_observer_precision_20261215.md) groups complete residue classes before computing Smith loss. In this case geometric roots transpose the time problem into evaluations at physical nodes, permitting the same Newton operation on arbitrary finite banks. The [three-root extra-precision criterion](https://github.com/eliottcassidy2000/absolute-shtuka/blob/20a12afd381963283f2f9c56271a9127f161a22b/sources/project03-binary-three-root-all-extra-precision-time-classes.md) is uniform in the roots; the geometric transposition here trades such generality for exact higher-rank answers. No noisy claim is made about the exact Lean theorem.
