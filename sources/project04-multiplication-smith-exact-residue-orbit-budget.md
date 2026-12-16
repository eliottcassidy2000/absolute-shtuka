# The residue-orbit budget for actual multiplication matrices

The [sharp Hessenberg budget for arbitrary matrices](https://github.com/eliottcassidy2000/absolute-shtuka/blob/85c3778cf7019a04e87d382079c6ce98f0680b3c/sources/project04-sharp-smith-specialization-budget-hessenberg-realization.md) has one bin for each minor size. Project 04 also has a narrower [multiplication-matrix chart for coefficient denominators](https://github.com/eliottcassidy2000/abstract-structures/blob/eb81a171f4e1b49de55b366b112c59f5463b3092/translations/absolute-shtuka/project04-ground-denominator-smith-profile.md). Here the exact specialization budget is smaller and the bins index **residue branches**, not minors.

Let O be a complete DVR with residue field k=F_q and fraction field K. Let B be a product of rings of integers O_i of finite separable extensions of K, with ramification index e_i and residue degree f_i. For Q∈B[T] whose components Q_i are all nonzero and have degree at most D, consider multiplication by Q on the finite free base algebra, over the Gauss DVR of K(T). An address on the k-line is represented by a monic irreducible P∈k[T] of degree s and is read after adjoining any unramified lift of that residue field.

**Exact marked budget.** For any candidate set S of distinct addresses, some address in S is universally guaranteed to preserve the entire generic Smith profile **if and only if** its members cannot be packed into one bin of capacity D per branch i, where a degree-s address costs
[
c_i(s)=s/\gcd(s,f_i).
]
The cost is independent of e_i. In particular, for a menu all of one degree s, one needs exactly
[
1+sum_ileft\lfloor \frac{D\gcd(s,f_i)}{s}\right\rfloor
]
addresses if that many exist; if the field has fewer such addresses, the entire degree-s menu can fail. This version allows a branch to **charge a different price for the same address**; counting Galois conjugates as independent addresses would give the wrong price.

## Proof

Write m_i for the Gauss valuation of Q_i in units of a uniformizer π_i, and write R_i for the nonzero reduction of π_i^(−m_i) Q_i, in k_i[T] with k_i=F_(q^f_i). Multiplication by Q_i over the generic Gauss DVR has the same Smith exponents as multiplication by π_i^m_i, since the residual unit multiplies invertibly. In detail: write m_i=a_i e_i+b_i, 0≤b_i<e_i. Its list has a_i+1 repeated f_i b_i times and a_i repeated f_i(e_i−b_i) times. One can read this from the f_i-dimensional uniformizer layers in the quotient. On the base Gauss DVR, the finite extension algebra on each branch is local with uniformizer π_i and residue field k_i(T), so this calculation applies literally.

At an unramified specialization of residue degree s the i-th branch splits into gcd(s,f_i) factors, each with the same ramification index e_i and residual degree f_i/gcd(s,f_i) over the new base. No valuation of Q can decrease. If each normalized R_i remains nonzero on all factors, the exponents and their aggregate multiplicities are unchanged. If one R_i becomes zero on some factor, the determinant valuation strictly increases there (or the determinant becomes zero); the other factors cannot cancel the increase. Thus the entire Smith profile is preserved exactly when every branch succeeds. The same criterion holds for every integral representative of the residue address.

Over k_i the irreducible P factors into gcd(s,f_i) factors of degree c_i(s). The components read the distinct Frobenius orbits of its root over k_i. At least one component on branch i fails exactly when R_i is divisible by **one** of those irreducible factors. Distinct ground P yield disjoint factor sets. Therefore, if a Q spoils every address, assign each P to a branch where it fails, charging the degree of one factor in that branch. Degrees of the selected factors fit the bin D. Conversely, for a proposed packing, take R_i to be the product of one chosen factor for each address assigned to i, using 1 for an empty bin. Lift each R_i coefficientwise (and multiply by π_i^m_i if a generic exponent is prescribed). This single Q spoils every designated address with no degree overspend. This also proves the exact fixed-degree formula.

## Small sharp example

Over F₃, an unramified quadratic coefficient branch and entry degree one can spoil one prescribed quadratic address: choose T−α for one root α in F₉. It cannot spoil two distinct quadratic addresses, and it cannot spoil even one cubic address. If instead the coefficient algebra has two split branches, *every* quadratic address works at degree one; if it is totally ramified of degree two, the same is true. These cases all have base rank two. Even though multiplication determinants and their valuations still certify failure, the degree of the norm alone cannot recover this marked address budget.

This is a finite-residue specialization result for the reconstructed multiplication chart, not a claim of global arithmetic compatibility or of descent for the full source.
