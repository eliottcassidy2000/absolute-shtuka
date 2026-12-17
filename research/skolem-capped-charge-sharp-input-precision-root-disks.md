# The Skolem capped charge needs only a input digits

The [determinant-pencil implementation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/989fb30ddcb223b0f8f953e30639201de9eaabd7/research/skolem-capped-critical-values-determinant-pencil-versus-smith.md) works through precision (D−1)a+1. That is a bound on intermediate arithmetic, not on the input precision. In equal residue characteristic zero, for integral H of degree D with unit leading coefficient and integer a>=1, the capped charge C(a)=sum over critical points of min(a,val(H(c))) depends only on H mod t^a. This extends the constant-residual stability result to *arbitrary* moving H, including all collisions below the cap.

## Read from the zero-root tree

Use t-adic Gauss valuation with independent Y and work over a valued splitting field. Put r_1,...,r_D for the roots of H (with multiplicity), which are integral. For each i let s_i be the unique positive rational solution of
```
sum_j min(s_i, val(r_i-r_j)) = a.
```
Self-pairs and repeated roots contribute s_i. The left side starts at zero and increases strictly without bound because of the self-pair. The formula is
```
C(a) = D*a - sum_i s_i.
```

For a proof use the closed disks of center r_i and depth s_i. If two such disks overlap then they are identical: for depths up to val(r_i−r_j), the sums of the truncated distances from the two centers are identical by the ultrametric inequality, and the first time either reaches a is the same. Thus the disks partition the marked roots. After substituting w=r_i+t^s Z for one of them (choose a ramified extension to realize the scale), the minimum coefficient valuation of H is a, by factoring into its linear factors and multiplying Gauss norms. The residual polynomial of t^(-a)H(r_i+t^s Z) has degree exactly the number m of roots in the disk: each internal factor contributes one linear factor, each external one a nonzero constant.

Replace H by H+t^a G for any integral polynomial G preserving degree and unit leading coefficient. On this disk the extra term of t^(-a)(H+t^a G) reduces to the constant G(r_i) mod the maximal ideal because s>0. Subtract Y. In characteristic zero the resulting degree-m polynomial has m simple residual roots: its derivative is fixed over the algebraic residue field, and none of its critical values can equal the independent Y. Hensel lifting gives m roots of H+t^a G−t^aY inside the disk, totaling D over the partition. At each root in a disk of depth s the derivative of the unscaled polynomial has valuation exactly a−s, by differentiating in Z and using residual simplicity. The derivative product formula for the discriminant now gives the stated sum, for both H and its deformation. The leading coefficient is a unit and does not change the valuation.

## Input precision is sharp

For H=w^D, all s_i=a/D and the charge is (D−1)a. For H=w^D+t^(a−1) the roots are equally separated at depth (a−1)/D, and the terminal depth lies beyond that separation. Explicitly s_i=a−(D−1)(a−1)/D=(a+D−1)/D, and the charge is (D−1)(a−1). Thus H mod t^(a−1) does not determine the charge (take a>=2). The example may also be verified immediately since H' has just the critical point zero of multiplicity D−1.

The practical distinction: coefficients above the first a input digits can be set to zero *before* forming the derivative quotient or choosing pencil shifts, even when the removable exponent is much larger than a. This leaves the Skolem recurrence and arithmetic gluing unchanged.
