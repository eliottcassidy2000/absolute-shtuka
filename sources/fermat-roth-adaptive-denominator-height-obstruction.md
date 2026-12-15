# A denominator can be chosen after the prime, but a bounded-height bank still cannot buy the first degree

This strengthens the [fixed-denominator Padé result](https://github.com/eliottcassidy2000/math/blob/4e15a61953feb432bff5aa86c4d8f509f7d35b6d/research/roth_pade_root_gate_no_fixed_denominator_saving_20261215.md). Here a rational denominator need not be pole-free at every prime: it can be rejected whenever it has a pole. The obstruction applies even if the coefficients are chosen after p, as long as they have bounded height. The reason is arithmetic, not the geometric equal-modulus test.

## A two-transitive weight test

Let the r nonzero distinct roots of a fixed polynomial Q over Q be a two-transitive Galois set. Let w_a be any weight assigned equivariantly to the roots. If a sum over one proper nonempty subset S of size k vanishes in the splitting field, all sums over conjugates of S vanish. These conjugates need not be all k-subsets. Let N be the size of this orbit, and let m=Nk/r and l=Nk(k−1)/(r(r−1)) be the numbers of orbit subsets containing a given root and a given distinct pair, respectively. The orbit incidence Gram is (m−l)I+lJ. Its quadratic form is
```
sum over conjugates T of |sum_{a in T} w_a|^2
 = (m−l) sum_a |w_a|² + l |sum_a w_a|².
```
Here m−l>0; use any complex embedding. Thus every w_a must vanish. With full symmetric group this also follows by subtracting two k-subsets that differ in one position. The same proof works for equivariant data supplied by any other root-gate construction with a two-transitive Galois action.

## Apply it before reduction

For the one-axis Padé form tQ, use the [Bessel/Symmetric-group source](https://github.com/eliottcassidy2000/math/blob/933628932ce2be3047dd3e4e599b6925a8926a1b/research/roth_pade_root_floor_bessel_frobenius_density_and_archimedean_gate_20261215.md). Let D be a primitive integer representative of the denominator, of degree ≤M, coefficient height B=max |[t^j]D|. The pole-free condition is on the selected finite torus only; D can have poles elsewhere and at other primes. At a good prime with exactly k roots, 0<k<r, the first weighted Fourier coefficient of the correction numerator is proportional to
```
  sum over rational unit roots a mod p of a^3 Q'(a) D(a) .
```
Indeed the correction at a root is a fixed nonzero scalar multiple of a²Q'(a), and the coefficient of t^(p−2) is minus the sum of the values times a over the torus. Multiplying the bounded-degree nonroot report by D contributes nothing at this order when p exceeds the sum of the two degree bounds plus 2. As usual reduce the numerator to degree at most p−2 using t^(p−1)=1 on the torus.

Choose the integer scaling of Q once, and let A be its nonzero leading coefficient. Then Aa is an algebraic integer and L=A^(r+M+2) clears the root denominators in L a³Q'(a)D(a). (Choosing integer Q in place of the rational original introduces only a fixed scalar and finitely many excluded primes.) Since Q is irreducible, a D sharing a root shares all roots, and cannot be pole-free on the selected torus with k>0. Otherwise the equivariant weight vector is nonzero and, by the orbit Gram, none of the N orbit sums vanishes in characteristic zero. Their product
```
 H_D = product over T in Orb(S) of [ L sum_{a in T} a^3 Q'(a)D(a) ]
```
is a nonzero rational algebraic integer. Its absolute value is at most (C_(Q,M) B)^N by bounding all fixed root magnitudes in the finite complex embedding and using the triangle inequality. If the top coefficient vanishes at a good prime not dividing A, choose a prime of the splitting field above p and lift the set of rational roots to a subset S. One factor in H_D vanishes modulo that prime, so p divides H_D. In the Padé S_r case N=binom(r,k). Consequently
```
p ≤ (C_(Q,M) B)^binom(r,k).
```
A denominator producing even the first degree saving must therefore have primitive height at least p^(1/binom(r,k))/C_(Q,M). This is independent of how it was chosen. In particular a fixed finite menu of arbitrary rational denominators cannot save the degree at sufficiently large partial primes, even when the menu is allowed to be selected adaptively and only the surviving member has to be pole-free. For k=1 the single nonzero term cannot cancel at all, regardless of height or degree. This bound is not asserted sharp when k≥2.

As a contrasting existence statement, if k≥2 then a genuinely p-dependent denominator of degree at most k can save the first degree: impose the one moment equation on polynomials of degree ≤k. Each evaluation at a root is nonzero as a functional on that kernel (choose another root to enforce the moment). At a nonroot the vanishing product of the k named roots belongs to the kernel and evaluates nonzero. There are p−1 proper evaluation hyperplanes; their union has size at most (p−1)/p of the kernel. A denominator outside the union pays no poles and kills the top coefficient. Its integer representative may have height O(p), which does not conflict with the lower bound.

## Scope

This is the arithmetic height of an everywhere finite-torus report, not a cap on the original selected nonroot read. It contrasts with [point-fixed primitive vertical normalization](fermat-roth-two-axis-point-normalization.md): there the evaluation point is fixed first, and one integral covector survives the entire prime selection without new costs. A common Galois orbit of partial root sets can have a height cost even when no individual prime has a finite-field existence obstruction. No global shtuka or common bounded Witt lattice follows.
