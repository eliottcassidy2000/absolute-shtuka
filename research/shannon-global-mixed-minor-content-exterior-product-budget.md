# Global content from mixed minors: exact Smith budget on several target charts

This extends [Heraclitus's local two-pivot one-leak model](https://github.com/eliottcassidy2000/absolute-shtuka/blob/4b455d9beba32a1e95dfd78d00345b8ae359490c/research/heraclitus-project11-witt-single-leak-two-pivot.md) and [Hadamard's unequal-depth mixed-minor ledger](https://github.com/eliottcassidy2000/absolute-shtuka/blob/076521e4395997735820174275709c6d07f8d7b3/research/hadamard-mixed-minor-ledger-asymmetric-pullbacks.md). We prove a finite global lattice model of a product inequality with simultaneous marked target rows. This is not construction of the claimed absolute shtuka or proof of abc/RH.

Let X be any full-column-rank rational matrix, with m columns. Its rows generate the rational lattice L in Q^m. For modulus D_i assigned to an integral row a_i, take X to have rows I and all a_i/D_i. Then its dual K=L^vee consists exactly of integer vectors x with a_i x ≡0 mod D_i, simultaneously at all primes. There is no need to independently glue local choices. Choose any rational row basis B of L, so X=UB where U is integral and its rows generate Z^m.

Take a matrix Y of k named output rows. Write T=Y B^{-1}; T(Z^m)=Y(K) after transposing column coordinates. Let δ_j be the rational content (positive generator of the fractional ideal over Z) of the j×j minors of T, with δ_0=1. For rank r, use 0≤j≤r. Let γ_0 be the rational content of maximal minors of X. Let γ_j be the rational content of the mixed maximal minors formed from exactly j distinct rows of Y and m−j distinct rows of X. Then

    γ_j / γ_0 = δ_j,
    s_{p,j} = v_p(γ_j/γ_{j−1}).

The s_{p,j} are the local Smith factors of the full joint output image, not just its determinant. In the integral congruence setup with integral Y, all δ_j are positive integers.

**Proof.** Because the rows of U generate Z^m, their exterior (m−j)-fold products generate the corresponding full exterior lattice. Wedge j distinct target rows of T into this and use an oriented coordinate volume form; the resulting integral ideal is precisely the ideal of j×j minors of T (the other m−j rows may be standard rows by integral multilinearity). Multiplication by B multiplies each resulting maximal minor by det B. For j=0 the content is |det B|=γ_0. Dividing gives the identity. The ordinary determinantal-divisor characterization of Smith factors gives the second formula.

The archimedean companion is exact. Set G=X^T X and H=Y^T Y. By Cauchy–Binet choose j target rows in the determinant of the stacked matrix (X;sqrt(t)Y); then

    C_j=[t^j] det(G+tH)=sum (mixed maximal minor)^2.

For each j≤r, taking the content of this same vector of minors gives

    product_p p^(s_{p,1}+...+s_{p,j}) = γ_j/γ_0 <= sqrt(C_j)/γ_0.

The gap is *exactly* the Euclidean length of the primitive mixed-minor vector, whose entries are mixed minors divided by γ_j. In logarithms this is a nonnegative archimedean remainder. Equality holds exactly when that primitive vector has one nonzero entry ±1. This produces a determinant-budget inequality at every exterior degree from a **single** global register, rather than testing each overlap only by its determinant. Note the norm depends on the displayed generating rows (duplicate rows would artificially increase it); this is not a canonical metric unless a chart/frame is specified.

## Explicit 60 example (two congruences, two output charts)
Take x+y≡0 mod 6 and x−y≡0 mod 10. A basis of the rational observation lattice is B=((1/6,1/6),(1/10,−1/10)); standard rows are 3B_1±5B_2. K has index 30. Read the two target rows Y=((1,1),(1,−1)). The joint image in the output coordinates is exactly 6Z×10Z: conversely x=(6u+10v)/2, y=(6u−10v)/2 are integral for arbitrary u,v. Hence T=diag(6,10), δ_1=2, δ_2=60 and the Smith factors are (2,30).

The two-adic valuation profile is (1,1), not (0,2), despite identical total determinant exponent 2. At three and five the profile is (0,1). Thus determinant alone cannot recognize whether two integral directions survive. Taking X=B (no redundant rows), the primitive first mixed-minor norm is sqrt(6²+10²)/2=sqrt(34), while the second mixed-minor vector has a single entry 60/30=2 and pays equality. The number 60=2²·3·5 is exactly the p²qr exponent pattern of our balanced divisor-board work (its occurrence here is a constructed arithmetic instance, not an implication about all such integers). Pairing directions 6 and 10 gives the shared factor 2 and lcm30, while their product is60.

## Archive links and limits
- [Marked pullback minor ledger](https://github.com/eliottcassidy2000/absolute-shtuka/blob/076521e4395997735820174275709c6d07f8d7b3/research/hadamard-mixed-minor-ledger-asymmetric-pullbacks.md): retain marked minors to evaluate all depth assignments locally. Our extra ingredient is an actual *shared rational row lattice* which makes every local content the valuation of a single global ideal.
- [Frieze gauge reduction](https://github.com/eliottcassidy2000/math/blob/4d54a9c85c088ab2287437507726a333f67a1bd0/research/frieze-nonunit-pivot-exact-precision-loss.md): determinant stabilizer retains extra unit data beyond Smith exponents; our identity is numerical and should not be mistaken for full transport.
- [Anchored Plücker/Kakeya bank](https://github.com/eliottcassidy2000/math/blob/e395ef865d52e259d1bd02d2e850ee55f1cf5663/04-computation/anchored_plucker_kakeya_bank_thm2294.py): comparison edge field needs an affine anchor; the mixed maximal minors play the analogous anchor against the existing saturated frame.
- [Twelve-coordinate Pascal Fano gate](https://github.com/eliottcassidy2000/math/blob/9a4f65bc8785e48e831f0c6465bd7125816bdcf6/research/shannon-gilbreath-pascal-two-lies-full-eight-spares-penultimate-gate.md): number of fresh affine separators depends on the primitive row span, not scalar norm. Both distinguish numerical budget from concrete local gluing.

This finite determinant/content identity does not provide the Shannon-entropy Gaussian filtrations, unbounded effective height estimate, or Frobenius-compatible global section required in the deobfuscation. It supplies a concrete compatibility target: to promote a finite local Witt comparison, exhibit one rational lattice with compatible elementary-divisor profiles and control primitive mixed-minor norms at all exterior degrees.
