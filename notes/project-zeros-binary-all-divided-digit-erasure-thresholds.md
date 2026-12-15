# Exact binary character erasure thresholds for every divided digit

For G=(C_2)^r, fix the identity mark. Suppose two rational virtual characters agree in their lower divided digits at **all** marks, and must agree as exact integers at the retained marks. Index divided digits from zero, so digit k is the coefficient of 2^k in d(x)=(χ(x)−χ(0))/2. The smallest erasure set that can hide digit k has size

    2^max(r−k−1,0).

In rank four, the thresholds by depth are 8, 4, 2, 1 and then stay 1. This is a graded question: lower-digit agreement at the erased marks is an explicit hypothesis.

The [first-digit threshold](https://github.com/eliottcassidy2000/absolute-shtuka/blob/6dbce7b320e0f0fdc126a42a35f76ceec3913e47/notes/project-zeros-character-first-digit-exact-erasure-all-ranks.md) used only the reduction of the divided character lattice. Here one can calculate its entire filtered image over the integers.

For each nonempty set J of basis indices, let x_J be the squarefree Boolean coordinate monomial. The elementary linear character associated with a subset A of basis coordinates gives the divided difference, up to sign,

    1[⊕_(i in A) x_i = 1] = Σ_(∅≠J⊆A) (−2)^(|J|−1) x_J.

This is the expansion of (1−∏_(i in A)(1−2x_i))/2. Inclusion–exclusion over the subsets A shows that the exact normalized integer lattice has basis (−2)^(|J|−1)x_J over all nonempty J. The Boolean evaluation map on all points except 0 is unimodular (its integer inverse is Möbius inversion, with the origin fixed at zero). Thus a vector divisible by 2^k in its values is divisible by 2^k in its ordinary squarefree coefficients. After dividing by 2^k and reducing modulo 2, the surviving monomials are exactly the nonconstant ones of degree ≤min(k+1,r). Every such polynomial arises.

Write d=min(k+1,r). A nonzero Boolean polynomial of degree at most d has at least 2^(r−d) nonzero evaluations (the ordinary Reed–Muller distance). An elementary proof takes a coordinate on which it depends and writes it as g+x_i h; the support on the paired slices is at least the support of nonzero h, of degree at most d−1, and induction gives the bound. A nonzero constant has full support. Since the relevant polynomials vanish at zero, excluding the identity mark does not change the support size.

Choose |J|=d. The integer vector 2^k x_J is in the exact divided lattice by the basis above. It vanishes as an integer off its support, agrees with zero in all lower divided digits, and is nonzero in digit k at all 2^(r−d) support points. This gives a sharp integral witness at every depth. More generally each minimum-support Reed–Muller word at this degree is the indicator of an affine codimension-d subspace, here necessarily avoiding zero; this is the binary case of the [affine minimum-word theorem](https://arxiv.org/abs/1001.2554). The threshold itself needs only the elementary proof and the exhibited exact-support lift.

This entirely scalar calculation does not identify any source projective interpolation or show absolute descent. At odd primes the analogous higher-digit filtration is not proved here.
