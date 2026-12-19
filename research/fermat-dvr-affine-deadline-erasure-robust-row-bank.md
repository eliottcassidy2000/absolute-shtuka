# An erasure-robust named row bank on a DVR deadline ray

Extend the [homogeneous deadline-ray basis](https://github.com/eliottcassidy2000/absolute-shtuka/blob/571671557eb775676d2bb36e7037cf137d84f4d1/research/hadamard-pullback-one-basis-for-deadline-ray.md) and [affine rank-plus-one witness](https://github.com/eliottcassidy2000/absolute-shtuka/blob/b743ec828a96458f6758d8a4679ccc634fa2d85e/research/euler-affine-deadline-ray-small-inconsistency-witness.md). Unlike a precision audit, the erased objects are physical constraint rows, not requested depths or replies. This is ordinary local lattice algebra.

Fix any marked affine rows a_i x=b_i with relative depths h_i, over a DVR O, and let the common depth increase t vary. At t the i-th test passes iff v(a_i x−b_i)≥h_i+t. Let r be the fraction-field rank of the coefficient rows. For e≥0, one can retain at most (e+1)(r+1) named rows, independent of t and x, satisfying both:

1. After any set of at most e physical rows is erased, the original and retained banks minus those rows have exactly the same solution set at all common depths.
2. For each x,t, the number of violated tests in the original and retained banks is identical after clipping both counts at e+1. In particular the set of candidates with at most e violations is preserved, even with unknown outlier locations.

The uniform bound is sharp, including at residue characteristic two. Homogeneous constraints use at most (e+1)r, also sharp.

## Construction

Work with the normalized augmented rows w_i=π^(−h_i)(a_i,−b_i). They lie in a fraction-field vector space of dimension at most r+1. Starting with all labeled rows, choose a physical O-basis of their O-span, remove its labels, and repeat for e+1 rounds or until the remaining module is zero. Each choice is possible: the finite O-module spanned by those rows is free, and a basis of its reduction modulo π can be selected from the generating rows and lifted by Nakayama. The homogeneous case omits the last coordinate.

If an original row is not retained, it lies in the span of each selected basis: it was present at every selection. For each x,t where it fails, at least one row of *each* selected basis must fail, since the multiplication and addition coefficients are integral and π^t O is a submodule even at negative t. The bases use disjoint physical labels, so this gives e+1 retained failures. If the rounds stop early, any unretained rows are zero and cannot fail. Therefore if the retained bank shows fewer than e+1 violations then no unretained test fails. Otherwise both clipped counts are e+1.

The same argument proves the erasure claim (any hidden failure leaves e+1 retained failures before erasing) and shows the exact necessity of the pointwise clipped-count condition: if fewer than e+1 retained failures hide any other failing row, erase all the retained failures. The original remaining bank still rejects that candidate. Thus clipping is not just a sufficient strengthening.

## Sharpness

In rank r≥1 at depth one take e+1 marked copies of each equation x_i=0, plus e+1 marked copies of Σ_i x_i=1. Each group is essential: excluding the sum group make x=0 the witness; excluding coordinate i use x=e_i. Each candidate fails exactly the excluded group. If any group has fewer than e+1 retained rows, erase its retained rows and the reduced bank incorrectly admits that candidate. This requires (e+1)(r+1). Repeated equations can have distinct labeled coefficients by multiplication by distinct units. For r=0 use e+1 false constant rows. For homogeneous constraints take only the repeated coordinate equations.

## Finite replay and scope

A residue calculation checked 96 deterministic nine-row augmented banks in (Z/8)^3. At each round it selected a generating subset of the remaining finite row module by deleting any redundant generator. For all two-variable inputs mod 8, precisions 1,2,3 and e=0,1,2, the clipped counts agreed: 55,296 comparisons. The proof over O, not the residue computation, is what makes the same named selection valid along the entire precision ray. No choice of rows for unrelated varying relative deadlines, false numerical replies, or Frobenius descent is asserted.
