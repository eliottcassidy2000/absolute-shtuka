# Exact weighted transition for packing two binary point lanes

For the full target point register on F_2² inside F_4², give source variables x,y positive weights a≤b. The least possible **maximum weighted degree** of all four fiber indicators of a point retraction is
```
min(3b, 2a+2b).
```
Use the next integer for the strict cutoff when weights are integral. The transition is at b=2a. This is exact among all set retractions, including nonlinear ones. It extends the [unit-weight packing law](https://github.com/eliottcassidy2000/absolute-shtuka/blob/b6f53c069b3618044dbf0411e760f0acac08c68d/research/shannon-project11-witt-packed-depth-one-point-cutoff.md).

## Upper bound

Pack via x+αy for α∈F_4 outside F_2, and decode its four values to the four binary pairs. The largest degree is at most 3b by univariate interpolation. Or use two independent relative traces with coefficients of trace one, giving one-bit fiber indicators of degree at most two in each variable. Multiplying the indicators yields degree at most 2a+2b.

## Lower bound: a forbidden fiber profile

Reduce both variable degrees below four without increasing weighted degree. Suppose all four indicators had degrees strictly below the claimed minimum. Then none can contain any y^3 term, whose weight is at least 3b, or any x^i y² term with i≥2, whose weight is at least 2a+2b.

For an indicator F of a single fiber, fix x. Write S_x for the set of y in this fiber. In characteristic two the point indicator at y=s is 1+(y+s)^3. Thus the y³ coefficient of F is |S_x| modulo two; its absence means each slice has even cardinality. The y² coefficient is A(x)=Σ_(s in S_x) s, and A must be affine in x.

Suppose the fiber belongs to (x_0,y_0)∈F_2². At x=x_0 it contains y_0 but not the other binary y. The slice is even, hence has this binary point plus one nonbinary point. This yields A(x_0)∈F_4 outside F_2. At x=1−x_0, the slice contains neither binary y, so it consists of both nonbinary points or is empty. Its sum belongs to F_2. Therefore A is nonconstant and assumes all four field values exactly once. In each of the three slices with A(x)≠0, the even cardinality is at least two. Each of the four disjoint fibers would then contain **at least six** points, which is impossible in a sixteen-point source. This proof does not use linearity of the retraction.

The weighted obstruction is not visible in a smallest-fiber estimate alone. The two fixed binary rows force a distinction between the leading y coefficient, which reads parity, and the next one, which reads the field sum. Compare the [marked matrix-half dictionary](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/marked-binary-matrix-halves/README.md): preserving a shared index requires more than preserving unmarked counts. This is finite point transport, not Frobenius equivariance or integral descent.

## Full wild Frobenius forces the largest possible read

More generally let Q=q^(p^h), q a power of p, and let relative Frobenius x↦x^q act diagonally on F_Q^m with target F_q^m. Give the source any positive weights w_i. Among retractions invariant under this Frobenius, the minimum maximum weighted degree for the full target point register is exactly (Q−1)Σw_i. In fact **every single fiber indicator requires that degree**. This includes arbitrary nonlinear maps, and is distinct from the [tame additive clock](https://github.com/eliottcassidy2000/absolute-shtuka/blob/a61443e8b960771483d288947aa4d1c53fad8ff8/research/gauss-project11-witt-packed-clock-exact-additive-cost.md).

Each fiber contains exactly one fixed point: its target point. All other relative Frobenius orbits in that fiber have size divisible by p, so its size is 1 modulo p. In the reduced polynomial representation of a function on F_Q^m, the coefficient of the monomial x_1^(Q−1)···x_m^(Q−1) is (−1)^m times the sum of the function over the full grid. This follows by summing monomials: in each coordinate only exponent Q−1 has a nonzero sum. Therefore that coefficient is nonzero in every fiber indicator. Conversely the reduced degree cannot exceed the stated maximum; invariant retractions exist by sending each nontrivial orbit to a chosen target point. For unit weights and F_4²→F_2² this changes the strict cutoff from 4 without symmetry to 7 with full relative Frobenius invariance.

Finite checks: the weighted unconstrained minimum agrees with an exhaustive enumeration of admissible fiber masks and disjoint covers for 65 integer weight pairs. In the binary 4-by-4 Frobenius case, all 4^6 invariant assignments of the six nonfixed orbits have a nonzero top monomial in each of the four indicators.

The same orbit proof works at every common Witt length n, since on Witt coordinates over a perfect field the relative Frobenius raises each digit to q and its fixed points are exactly W_n(F_q)^m. Give coordinate (i,j) weight w_i p^j. For full target transport the sharp invariant degree is then (Q−1)(Σ_i w_i)(1+p+···+p^(n−1)). In F_4²→F_2² the invariant strict cutoffs are 7,19,43 at lengths 1,2,3, compared with the [unconstrained additive cutoffs](https://github.com/eliottcassidy2000/absolute-shtuka/blob/4abd53b113c6aa94624ea7656180348132b36b9d/research/shannon-project11-witt-packed-point-cutoff-all-depths.md) 4,10,22. The invariant maps in this wild case are allowed to be nonlinear; existence is by an orbit-wise map, not by relative trace.
