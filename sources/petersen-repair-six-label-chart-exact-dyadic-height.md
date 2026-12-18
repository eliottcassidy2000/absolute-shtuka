# A six-label chart with an exact marked dyadic lift

A finite model motivated by the [Petersen planar repair graph](https://github.com/eliottcassidy2000/math/blob/c178c8b2b45bdf0145d1156782e6cd0938cd4167/research/petersen-planar-repair-graph-is-line-k6.md). It does not construct the absolute shtuka. The 15 marked repair sites form L(K6); A is their integer adjacency matrix and J is the fifteen-by-fifteen all-ones matrix. Since every pair of distinct sites has four common neighbors and each site has eight neighbors, A²=4I+4J and AJ=8J. Therefore

    A⁻¹=(2A−J)/8.

For a target report y on the 15 sites let s=sum(y). The *same* integral lift exists exactly when s is even and (Ay)_e≡s/2 mod 4 at every named site e. The unique lift then has coordinates ((Ay)_e−s/2)/4. Thus checking only separate neighbor parities is not enough: all reports must use the same global residue s/2.

The exact Smith diagonal is 1^4, 2^6, 4^4, 8^1. Proof: det(A) has absolute value 8·2^14, since on the constant space A=8 and A²=4 on its orthogonal complement. The integer unsigned vertex-edge incidence matrix B of K6 satisfies A≡BᵗB mod 2. The image of B is the five-dimensional even-sum subspace and the kernel of Bᵗ is the all-ones line, which lies in that subspace. Hence rank(A mod 2)=4. The direct inverse shows exponents at most 3 and rank(8A⁻¹ mod 2)=rank(J mod 2)=1, so precisely one Smith exponent is 3. After accounting for four zeros and one 3, the remaining ten exponents are 1 or 2 and sum to 14, giving six ones and four twos. No odd primes contribute.

The exact unweighted sup-norm height amplification is 15/8: each entry of A⁻¹ is ±1/8, with positive sign exactly at an admissible neighbor. A single row's signs realize equality by choosing the fifteen reports accordingly; to witness the same sharp factor on the integral image, multiply those sign reports by 8. This example separates a rationally exact observer, an integral image condition, and an archimedean bound for the actual common lift.
