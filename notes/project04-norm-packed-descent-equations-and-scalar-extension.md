# Project 04: sharp degree cost of packing coordinate equations by norms

This supplements the [finite coefficient-descent reading of M93769](https://github.com/eliottcassidy2000/absolute-shtuka/blob/b0983db4e125c897b2e1c1d6f244b938e0340d99/sources/heraclitus-project04-finite-coefficient-descent-profile-20261215.md). The original all-dual step is [w807418 and w657581](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-04/src/P/M93769.lean#L123-L142), corresponding to the reading edition's [down2 and cut_out_preimage_algebraMap](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/380a2195bb2447f0e92392874a715a2e7744c80b/Edition/P/UniformPoints/C/CutOutSetsDescentAndProjection.lean#L129-L142). The following is an additional ordinary-algebra fact, not a reinterpretation of the Lean degree bound, a Lean build, or an absolute shtuka construction.

Let k be F_q, and take the sharp rank-r test P=Σ u_i X_i with independent coefficients over k. Its descended k-point zero set is the origin in k^r. For every positive degree cap D the minimum number of base-field polynomial equations of total degree at most D cutting out this **point set** is exactly ceil(r/D).

For the lower bound, if the sum of the degrees were smaller than r, the Chevalley–Warning counting argument would make the number of common k-points divisible by char(k), contrary to a single point. Here the short direct argument is to sum Π(1−f_i(x)^(q−1)) over all x in k^r. Its total degree is below r(q−1), so each monomial has at least one coordinate power below q−1. Summing that factor over k gives zero in k, including exponent zero, which sums to q. The original sum is 1 in k, a contradiction.

For the upper bound, split the coordinates into blocks of lengths a≤D. Choose a k-basis v_j of F_(q^a) for each length a, and use one equation
```
Norm(F_(q^a)/k)(Σ v_j X_j) = 0
```
per block. The norm is a degree-a polynomial over k and is zero on k-points iff the corresponding block vanishes. This simultaneously attains total degree r. On a general descended system of r basis equations each of degree ≤δ, the same packing gives ceil(r/D) equations of degree ≤Dδ preserving the k-point set; sharpness asserted above is for the linear test. Over a formally real k, instead, a sum of squares packages any finite system into one equation of degree at most twice its maximum degree on k-points. Thus the rank/degree trade is genuinely field-sensitive.

## Exactly when the compression survives a finite scalar extension

The norm on a full block of a independent variables still cuts out the origin on F_(q^b)-points **iff gcd(a,b)=1**. After scalar extension the norm is the determinant of multiplication in
```
F_(q^a) ⊗_k F_(q^b) ≅ ∏_(j=1)^gcd(a,b) F_(q^lcm(a,b)).
```
Indeed the Frobenius to the bth power permutes the a embeddings in gcd(a,b) cycles of length a/gcd(a,b). If there is one factor it is a field and its norm detects zero. If there is more than one, the basis variables can represent a nonzero zero-divisor, which has determinant zero. This is an actual new false zero, not just a possible loss of coordinate rank. On the whole packed linear test the equivalence survives exactly when each block length is coprime to b.

The original coordinate equations survive arbitrary scalar extension **when evaluated in the tensor comparison algebra**, as in the finite-descent note. Scalar compression into a norm tests invertibility there rather than equality to zero. Over all field extensions at once the same single norm does not replace the coordinate register. This is the exact reason not to use the pointwise Chevalley–Warning savings inside the original degree-bounded scheme argument without naming the evaluation category.
