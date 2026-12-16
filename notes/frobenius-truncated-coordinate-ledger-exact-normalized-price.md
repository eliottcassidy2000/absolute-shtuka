# The exact normalized price hidden by a truncated coordinate rank ledger

This extends the [penultimate-rank Catalan obstruction](https://github.com/eliottcassidy2000/abstract-structures/blob/17d5f833f17768222f10a6bef27ffdd71c8d5c44/abstract-concepts/frobenius-odd-degree-penultimate-ledger-catalan.md). For coordinate-split orbits it prices *every* arity of the ledger, in units of ambient rank rather than the minimum dimension needed for a nonzero counterexample.

## Exact finite approximation formula

For n chart labels and a ledger of all named meet/join ranks through k labels, set h=floor(k/2), and use the radius grid
```
X = { |2j−n|/n : j=0,...,n }.
```
Let E_h be the best uniform error of approximating x on X by a polynomial in x² of degree at most h. Then the largest possible difference in **normalized mean rank repair price** (mean over the n charts, divided by ambient rank) is **E_h**. At k≥2 and E_h>0 it is attained by genuine degree-n Frobenius coordinate orbits at some common integral ambient rank.

Proof. An axis with membership size j pays min(j,n−j)/n=(1−x)/2 in the majority repair. Average each candidate membership distribution over all permutations of the labels, then over complementation. These operations preserve the price gap and matching ledger. For label-symmetric distributions the order-l meet reads E[(j)_l]/(n)_l; joins add nothing by inclusion-exclusion. Complement symmetry kills all odd centered moments, leaving exactly the first h moments of x². Conversely any two such radius distributions with equal moments give a matching labeled ledger after distributing the weight uniformly within each of the two complementary layers.

For any polynomial the two expectations of it cancel, so the normalized price gap is at most the best error E_h. Equality is the discrete Chebyshev dual: maximize the signed functional with vanishing polynomial moments and total variation ≤1, then take the doubled positive and negative parts as probability distributions; the factor of two is canceled by the (1−x)/2 price. An elementary finite formula is
```
E_h = max over h+2 distinct x_i in X of
      |sum_i x_i b_i| / sum_i |b_i|,   b_i=1/product_(j≠i)(x_i²−x_j²).
```
An extreme nonzero signed measure needs at most h+2 support points (preserve the h+1 moments and the signed norm while varying on its support) and at least h+2 by the Vandermonde determinant. The displayed barycentric null vector is the only one there up to scale. If the grid has at most h+1 points, interpolate and the gap is zero. Rational weights clear denominators; implement each membership layer with equally many axes at every named subset, and rotate labels by finite-field Frobenius. For k≥2 a nonzero extremal trade gives each carrier an intermediate membership layer: otherwise one distribution has radius identically 1 and its first squared moment forces the other to do the same. A consecutive subset in that layer has full cyclic orbit, so both charts really have degree n. For k=0,1 the unrestricted optimum may use a fixed chart; padding both sides by the same full-period block gives the same supremum among exact degree-n orbits.

## Pairs, triples, and the arity cutoff

Let a=min X. At k=2 or 3 the exact answer is
```
max_(x in X) (x−a)(1−x) / [2(1+a)].
```
The chord interpolating x against x² at the extreme radii is (x²+a)/(1+a). The graph stands above it by (x−a)(1−x)/(1+a). Shift the chord up by half the largest gap; the endpoints and a maximizing interior radius give an alternating certificate. Equivalently put one carrier at that interior radius and match its squared moment by mixing the endpoint layers in the other. If 4 divides n, the price difference is exactly **1/8 of ambient rank**. Keeping every triple rank, not just every pair rank, gives no improvement at this normalization. The gap for k=2,3 at n=5 is 1/15, realized already by the earlier dimension-15 example.

For k=4 or 5 the same formula enumerates four radii; for example n=8 gives **1/15**, from radii (0,1/4,3/4,1). In the dense-grid limit the gap is approximately 0.0676208993: the best even quartic error for |x| on [−1,1]. To derive it directly, the error on [0,1] alternates at 0,u,v,1. Setting the derivative to zero at u,v and making the errors at 0,v equal gives u/v=(sqrt(3)−1)/2=:α, quadratic coefficient 3/(2v), and quartic coefficient −1/(2v³). Put H=α−3α²/2+α⁴/2. The remaining equality gives 1−3/(2v)+1/(2v³)=vH, with v∈(0,1); the error is vH/2. The alternating signs prove optimality. Finite-grid errors converge to this continuous error by boundedness of the interpolating coefficients on any three separated squared nodes and compactness of the coefficient space.

Finally the exact zero-gap cutoff is k=2 floor(n/2): interpolate sqrt(z) at all distinct squared radii; one fewer degree cannot do it because the top divided difference of sqrt(z) on this grid does not vanish. For a grid containing zero, the same strict sign follows from sqrt(z)= (1/π) integral_0^∞ [z/(z+t)] t^(-1/2) dt and the divided difference of 1/(z+t). This explains why the top odd-degree parity alias cancels but the next one does not. This is a coordinate-split result at one prime, not a bound for arbitrary subspaces or any cross-prime comparison.

The lesson is to price what the observation forgets rather than just counting the number of coordinates: compare [the parity-trade classification](https://github.com/eliottcassidy2000/abstract-structures/blob/cd182a5b0503350674ba76db513eb2fd86c0d454/abstract-concepts/frobenius-proper-rank-parity-trade-and-catalan-price.md), [the one-bit Pell observer](https://github.com/eliottcassidy2000/math/blob/91d94f193e609ac420f53ba2aed4c4d0f2cd55e1/research/collatz-pell-one-bit-adaptive-full-clock.md), and [independent-block threshold inflation](frobenius-independent-blocks-sharp-threshold-inflation.md).
