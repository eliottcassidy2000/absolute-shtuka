# Exterior coefficients of the box norm: which digits survive repeated scalar action?

## Source boundary

The original [P.M78287:219–249](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M78287.lean#L219-L249) forms the norm of a quotient element by taking the determinant of its multiplication matrix in the box basis. Its displayed norm argument uses the determinant, not all exterior coefficients. Euler's [row-ideal refinement](https://github.com/eliottcassidy2000/math/blob/c2f843359389d41b91e8dd308c93e9bfea148d79/research/absolute_shtuka_abc_box_norm_filtered_row_ideals_20261215.md) and the [entrywise matching refinement](https://github.com/eliottcassidy2000/math/blob/2dae2072cbac19f49ec5ff0d7378986c5be92e3d/research/abc-witt-norm-row-column-precision-certificate.md) concern the actual matrix bound. The result below concerns a different issue: in a scalar comparison block, does remembering the *whole* characteristic polynomial, instead of the trace or determinant, repair the multiplicity loss? It is not an assumption about the actual multiplication matrix.

## Exact law

Let R be an unramified p-adic DVR, m a positive rank, t = v_p(m), and 1 ≤ D ≤ m. Multiplication by a base-ring mark x on any free rank-m R-algebra has matrix xI. Its exterior report through arity D is

    e_k(x) = [Z^k] det(I + Z xI) = binom(m,k) x^k,  1 ≤ k ≤ D.

For distinct x,y in R put s=v_p(x−y). The minimum valuation of the difference of the reports is exactly

    s = 0:  max(0, t − floor(log_p D));
    s ≥ 1:  t+s.

The first line follows from k binom(m,k)=m binom(m−1,k−1) and from choosing k=p^j, j=min(t,floor(log_p D)). At that k, binom(m−1,k−1) is a unit by the lowest t digits of m−1, and x^k−y^k is a unit by residue-field Frobenius injectivity. For the second line, expand x^k−y^k with x=y+δ. Its jth term has valuation at least v_p(k)−v_p(j)+js ≥ v_p(k)+s; hence every report difference has valuation at least t+s, and k=1 attains it. This proof includes p=2 and nonunit marks; no unit logarithm is needed.

Consequently at output precision p^n:

* If n>t, the report (even the full characteristic polynomial) gives exactly x mod p^(n−t), no more. The trace already reads that entire depth.
* If n≤t, the report is constant if D<p^(t−n+1), and otherwise gives exactly x mod p.
* In particular, modulo p the first arity revealing the residue of a mark on m=p^t copies is p^t. The next digit still cannot be read at output precisions up to p^(t+1). Exterior multiplicity buys the residue, not analogous precision at each layer.

For R=Z_p, exhaustive direct evaluation matched these formulas for 100,440 cases with 1 ≤ m ≤ 30, p in {2,3,5,7}, 0 ≤ x ≤ 8, x<y≤10 and every D. This checks the calculation, not the released ABC result.

## Transfer

Paired with the [Frobenius-equivariant coefficient read](project11-coefficient-descent-with-a-frobenius-return-mark.md), this isolates where to retain an actual marked coefficient: in the fixed-scalar block B/E of p-divisible rank, replacing one coefficient by a determinant or an entire characteristic report cannot retain its second digit at unchanged precision. Moving the mark before taking the norm is a genuinely different comparison. For nonscalar overlaps a natural exact next test is to carry the coefficient of Z^k along inexpensive matchings of the relevant principal minors, without identifying their residual cancellations. This note proves only the scalar-block case.

Separate archive operations: [trace augmentation denominator](https://github.com/eliottcassidy2000/abstract-structures/blob/aa86833736a036e14db2052c0f15fedb02f4b98c/abstract-concepts/frobenius-precision-trace-augmentation-only-defect.md), [binomial clock coefficients before readout](https://github.com/eliottcassidy2000/translations/blob/4b11fa1baf5634f6a1ddf3ee62ac821738af3cb5/gilbreath/frobenius-clock-binomial-to-integer-matrix-height.md), and [mixed-precision norm with seam labels](https://github.com/eliottcassidy2000/each-problem/blob/b5ac9f55c61a2ef5b30fb7aed0d580e64ce701c3/absolute-shtuka/mixed-precision-unipotent-norm-gluing.md). No finite model here supplies a global height comparison.
