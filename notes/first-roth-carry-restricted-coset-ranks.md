# First Roth carry on restricted multiplicative address cosets

The [released binary graph and its separated-rank calculation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/e374c1642b83d050d2ffb8fafd626f404e875922/research/roth-first-higher-witt-graph-exact-binary-carry-rank.md) leave open whether a restriction of the marked X and Y head sets can cut the rank. For binomial F=A X^d+B Y^d and p odd with AB nonzero mod p, the first mixed carry is, up to a nonzero scalar,
   
    v L(αu/v),  u=x^d, v=y^d, α=−A/B,
    L(z)=Σ_(1≤j<p) z^j/j.

Repeated u or v from the power map are just duplicate rows or columns, so work on the actual powered address sets. Multiplying by v also does not change rank.

## Exact Fourier blocks for any two unions of cosets

Let H≤F_p^× be a subgroup of order h, set g=(p−1)/h, and let the powered row and column sets be disjoint unions Σ_(a∈I) aH and Σ_(b∈J) bH. The representatives a,b are actual field elements. For i=1,…,h define an |I| by |J| matrix

    M_i(a,b)=Σ_(0≤t<g) (αa/b)^(i+th)/(i+th).

Then the separated rank is exactly Σ_i rank(M_i). Indeed on the coset pair write u=aξ, v=bη. The original matrix, after the column rescaling, is a sum of the kernels M_i(a,b) ξ^iη^(−i). Both character bases are bases of all functions on H since the character evaluation matrices are square invertible Vandermonde matrices. Thus in these bases the maps split into h blocks, with no cancellation between blocks.

Each block for the complete g-coset quotient is invertible: its character expansion on that quotient has g nonzero coefficients 1/(i+th), up to nonzero basis changes and scalars. Hence for arbitrary I,J the rank is at least h·max(0,|I|+|J|−g); if either side uses all g cosets then the smaller side has full possible rank. The full quotient statement follows directly by using the quotient variable a^h and b^h, after factoring the nonzero row/column factors (αa/b)^i.

## Sharp single-coset answer at index two

Suppose h=(p−1)/2 and keep one row coset aH and one column coset bH. Put ρ=(αa/b)^h∈{1,−1}. A lane vanishes exactly when 1/i+ρ/(i+h)=0. For ρ=−1 none vanishes. For ρ=1 this is 2i+h=0 mod p, with 1≤i≤h. The only possible equality is 2i+h=p=2h+1, so exactly one lane is lost when h is odd, namely i=(h+1)/2. Thus the rank is h−1 precisely for p≡3 mod 4 and αa/b a square, and h otherwise. For the cubic with d invertible mod p−1 this applies to ordinary square/nonsquare original heads as well, after taking their third powers. If the chosen boxes are halves but one side's coset may change, the missing character is not an invariant of box size alone.

Checked 25627 modular table/block ranks, including 172 direct tests of the index-two formula. This does not assert the Lean-selected head table has these Cartesian cosets, nor does it price the rational-center Smith loss or the vertical graph quotient; those concern different marked carriers. The [mixed-digit Newton test](https://github.com/eliottcassidy2000/math/blob/bffa35cedf6642089dc587391198da4392948a47/research/witt_fiber_affine_returns_exact_mixed_newton_code_criterion_20261215.md) applies to a fixed fiber's read code, while this calculation measures how its intercept varies over the selected head pairs.
