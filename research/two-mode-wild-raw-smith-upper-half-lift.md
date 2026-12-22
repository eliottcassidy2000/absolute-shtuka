# Two-mode raw Smith spectrum: only the upper half pays the Fourier digit

This extends the [exact worst-cost addition on full wild fibers](https://github.com/eliottcassidy2000/absolute-shtuka/blob/f5c9793170815356309c6d95f9fd9f0faa52f34a/research/gauss-project03-sharp-raw-grouped-root-precision.md) to the entire Smith list for N=2. It uses [Shannon’s one-mode transport staircase](https://github.com/eliottcassidy2000/absolute-shtuka/blob/29116636502bf1a0f3fa6f0b184521cc66691997/research/shannon-project03-one-mode-raw-truncated-factorial-smith.md). This is a local calculation, not a general Skolem or absolute-shtuka theorem.

Work over Z₂, with the two Fourier modes + and −, even translocation L, polynomials of degree ≤D, and all raw reads. Write n=D+1 and b=v₂(L/2). Put
```
 t_j=j+sum_(h=1)^b floor(j/2^h), 0≤j≤D.
```
**Exact full spectrum:** duplicate the list of t_j and add one to its largest n entries, counting multiplicities. In particular for L=2 and D=1 the raw spectrum is (0,0,2,2), not the tensor sum (0,1,1,2). The worst loss still adds, as expected.

## Work in the same marked overlap

Write S=P₀+P₁ and T=P₀−P₁. The input lattice in these coordinates is M={(S,T):S≡T mod 2 coefficientwise}, of ambient index 2^n. At even phase use S, and at odd phase use T. For a precision threshold h let B_h be the ambient product lattice of pairs with all raw observations divisible by 2^h, forgetting the congruence. In each factor, the monic Newton basis on the roots c+2(j mod 2^b), with c=0 or 1, gives a divisibility threshold max(0,h−t_j) on the j-th coordinate. The unit triangular marked solve is exactly the one-mode calculation. Hence
```
 log₂[ambient:B_h] = 2 sum_j (h−t_j)_+.
```
Put r_h=#{j:t_j<h}. Mod two, the surviving Newton columns in the even chart are Y^j with j≥r_h, and in the odd chart are (Y−1)^j with j≥r_h. The intersection of the two residue filtrations therefore consists of multiples of Y^r_h(Y−1)^r_h; its dimension is (n−2r_h)_+. Each individual residue space has dimension n−r_h. The difference map from B_h onto the sum of those two residue spaces has kernel B_h∩M. Consequently
```
 log₂[M:B_h∩M]
   = 2 sum_j (h−t_j)_+ +2(n−r_h)−(n−2r_h)_+−n
   = 2 sum_j (h−t_j)_+ − (2r_h−n)_+.
```
For a list of Smith exponents s, this logarithm is sum_s(h−s)_+. Now start with the duplicated t-list. Increasing one entry by one subtracts exactly one from that sum when its old entry is below h. Of the largest n entries exactly (2r_h−n)_+ lie below h. Thus the claimed profile has the required index for every h, which determines all Smith factors individually.

The two residue flags are not independent copies of a single Fourier block: their common marked residue must vanish to order r_h at two different points of the binary line. The tensor-sum model keeps the worst precision but misses this redistribution of the lower losses.

## Arbitrary raw phase banks in the same two-mode model

The same proof covers any raw bank meeting both residue classes, strengthening the [largest-valuation result](https://github.com/eliottcassidy2000/absolute-shtuka/blob/2174a12c12b4ed077a729fdd5da6eb847db040d1/research/euler-project03-full-wild-fiber-arbitrary-raw-phase-bank.md) in the two-mode case. For c=0,1 let T_c be the entire one-mode transport list on the inner bank (r−c)/2, at scale L/2, with an extra j in its j-th entry to account for the scaling Y=c+2Z. The list is determined by [Euler's arbitrary-bank tree rule](https://github.com/eliottcassidy2000/absolute-shtuka/blob/1628da2d6eb698234862e46b15ac46b3aa9e0908/research/euler-one-mode-raw-smith-arbitrary-phase-bank.md). **Merge T₀ and T₁, then add one to the largest n entries of the merged list.**

Indeed now write r_c(h) for the number of entries of T_c below h. The Newton roots in chart c are still all congruent to c mod two. Thus the two reduction flags have codimensions r₀(h) and r₁(h), and their intersection has dimension (n−r₀(h)−r₁(h))_+. The same index calculation subtracts (r₀(h)+r₁(h)−n)_+ from the sum of the two one-mode index functions, exactly accounting for the shift of the merged upper half. A missing chart leaves a rational kernel, so is excluded.

Example: L=8 and D=2, keep only phase 0 on the even side and all four odd classes. The two transport lists are (0,3,6) and (0,1,3); the exact full profile is (0,0,1,4,4,7). With both sides full it is (0,0,1,2,4,4). The extra digit is assigned after merging, not separately within each phase class.
