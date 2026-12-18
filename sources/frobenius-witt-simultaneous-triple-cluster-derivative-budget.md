# Simultaneous triple clusters consume two derivative slots apiece

The [sharp isolated triple law](https://github.com/eliottcassidy2000/math/blob/a01f15c1d95b3c661cc06ec2eef4b43b8515b614/research/frobenius-witt-sharp-triple-cluster-good-slope-factorization.md) gives one factor of collision depth. Several clusters have independent depth choices up to a sharp algebraic boundary for this construction: if they use all the degree slots, at least one prescribed derivative must stay primitive.

Work in the critical model with even d jets, g=3d/2 integral nodes, and three marks. Suppose k disjoint triples, with centers a_i in distinct residue classes, are each wholly congruent to their center modulo pi^(c_i), c_i>=1. Suppose all other nodes and the cluster centers occupy distinct residue classes. Set C=Σ_i c_i; no restriction is needed on differing depths. With 2k<=d, the critical slope satisfies the following explicit lower bounds:
```
2k < d:
  κ >= (1−q^-3)^(k+1) q^(3C) ∏_i(c_i+1).
2k = d:
  κ >= (1−q^-3)^k q^(3C) [∏_i(c_i+1) − ∏_i c_i].
```
These are lower bounds for the full slope. The second expression describes exactly which depth strata this proof can count; it does not claim a matching upper bound on the slope.

## The named Hermite registers

For F of degree <d with three coordinates, read X_i=F(a_i) and Y_i=F'(a_i) in the original frame. The map to these 2k vector evaluations is an integral split surjection: reduce modulo pi, interpolate modulo the pairwise coprime squared linear factors by the polynomial CRT, and lift a full-rank minor. Equivalently, one can use exact division by the monic product of the squared linear factors. For 2k<d, retain in addition the first coefficient of the quotient by that monic product. These coordinates are independent uniform vectors. In particular each X_i and Y_i is independent of all other such registers.

For h_i in {0,...,c_i}, impose v(X_i)>=c_i+h_i and v(Y_i)=h_i. At every node in triple i, Taylor's polynomial identity gives v(F)>=c_i+h_i: the remainder beyond the linear term has depth at least 2c_i. This uses only integral coefficients and is valid even at 2. The probability and the three evaluation weights give a combined contribution at least
```
(1−q^-3) q^[-3(c_i+2h_i)] q^[6(c_i+h_i)]
  = (1−q^-3) q^(3c_i).
```
The isolated nodes contribute at least one, and different h-vectors are disjoint.

If there is a spare degree slot, require the retained quotient coefficient to be primitive. This ensures F is primitive and costs another factor 1−q^-3. If 2k=d the Hermite map is an isomorphism even on residue fields: all X_i reduce to zero, so F is primitive exactly when some h_i=0. The number of such h-vectors is ∏(c_i+1)−∏c_i. This proves both assertions directly on the primitive shell.

If all internal brackets have exactly their cluster depth and the other brackets are units, then v(Δ)=3C. At common cluster depth c, the bounds give respectively an extra factor of order c^k or c^(k−1) over the inverse Vandermonde scale. In the first nontrivial saturated case d=4 with two triples, the displayed enhancement is exactly c_1+c_2+1 in the lower bound, not (c_1+1)(c_2+1). The same proof works at finite report depth at least 2 max_i c_i in the primitive Fourier increment.

This is a simultaneous local estimate. It retains the shared primitive-shell constraint that would be lost by multiplying separate cluster lower bounds; it is not a cross-prime height estimate.
