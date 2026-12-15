# Exact scalar character erasure threshold in every rank

Let G=(C_p)^r, r≥2. Keep the identity value of a rational virtual character and erase some projective marks (values at the nonidentity generators of cyclic subgroups). The smallest erasure set that can hide a **first divided digit** has exactly

    2 p^(r−2)

marks. Thus the rank-three threshold 2p becomes 2p² in rank four, with no gap in any rank. The first divided digit compares (character(L)−character(1))/p modulo p. The result concerns the scalar character model, not a projective lift.

The [rank-jump analysis](https://github.com/eliottcassidy2000/absolute-shtuka/commit/ce430c9c11e4e7fd81b5e508f466a7243e4cc459) used a weakened condition: the divided difference must be in the kernel of hyperplane incidence. Instead use the **primal generator matrix** of the actual character lattice. This is different from the [minimum obstruction for retained line-free marks](https://github.com/eliottcassidy2000/absolute-shtuka/blob/3160579807ec5c18ace36bffb7654d291f67d4f3/notes/project-zeros-line-free-character-obstruction-and-punctured-star.md), which asks for a relation rather than a codeword.

## The actual first-digit image

Rational virtual characters are integral combinations of the trivial character and the orbit sums χ_ℓ of the p−1 nontrivial multiples of each nonzero complex linear character ℓ. Indeed the Galois action permutes the complex character basis, so rational-valued virtual characters have constant multiplicity on each orbit. Each such sum evaluates to p−1 on ker ℓ and −1 elsewhere. Subtracting (p−1) copies of the trivial character makes its identity value zero and leaves −p·1[ℓ(L)≠0].

Consequently the normalized lattice mod p is spanned by evaluations of ℓ^(p−1), hence equals the projective homogeneous evaluation code of degree p−1. For completeness, a linear form on the space of degree-(p−1) polynomials annihilating every ℓ^(p−1) would induce a polynomial in the coefficients of ℓ, of degree <p in each variable, vanishing on the whole grid F_p^r. It is identically zero, and each multinomial coefficient of degree p−1 is nonzero modulo p. This proves spanning. A difference of two extensions with equal identity vanishes **exactly** at each retained mark; the support of its normalized first digit can only lie in the erased set.

## Elementary minimum-support bound

For r=2 a nonzero homogeneous binary polynomial of degree p−1 has at most p−1 projective zeros, and thus at least two nonzero marks. Induct on r. If the support misses a projective hyperplane, choose that hyperplane as x_0=0. The restriction polynomial vanishes on that whole vector grid (including zero), and all individual degrees are <p. Thus x_0 divides the polynomial. In the chart x_0=1 it has degree at most p−2; the elementary polynomial zero bound gives at least 2p^(r−2) nonzero values on the chart. If the support meets every hyperplane, each restriction is nonzero and induction gives at least 2p^(r−3) support points in each. There are pM+1 hyperplanes, with M through a given point, so double counting gives strictly more than 2p^(r−2).

Take ℓ_1,ℓ_2 with distinct kernels. The actual integral difference χ_ℓ1−χ_ℓ2 vanishes at the identity and outside the symmetric difference of their projective kernels. There it takes ±p, so this gives an integral lift with exactly 2p^(r−2) marks and proves the sharp bound.

## All minimum first-digit words

An equality case must have an empty hyperplane. The affine polynomial in its complement is a minimum-weight word of degree ≤p−2. The [affine Reed–Muller minimum-word theorem, as proved by Leducq](https://arxiv.org/abs/1001.2554), says its support is two parallel affine hyperplanes (for p=2, the entire affine chart). In the odd case the polynomial is constant on each of the two parallel slices, and the nonzero values are opposites. To see constancy, choose the slice direction as the first coordinate and factor off each of the p−2 slice polynomials on which it vanishes identically. The coefficient left has degree zero. The sum of the resulting univariate polynomial over F_p is zero; only the two slice values survive. The projective closures of these two slices meet in the omitted hyperplane. Hence every minimum word is a scalar multiple of the difference of two projective hyperplane indicators, and the orbit-character construction above lifts every minimum word without extra support.

For odd p, the support identifies its two hyperplanes: any third hyperplane meets the support in at most 2p^(r−3), fewer than the p^(r−2) points on a defining hyperplane (in rank two the hyperplanes are simply points). With H=(p^r−1)/(p−1), the number of minimum words is (p−1) binom(H,2). In particular p=3 gives 156 words in rank three and 1,560 in rank four. For p=2 the minimum supports are the complements of the H hyperplanes, and the only nonzero scalar is 1.

The first-digit code captures the threshold exactly because its minimum words have explicit integral lifts on their own supports. It need not capture higher divided digits or guarantee a compatible projective source construction.
