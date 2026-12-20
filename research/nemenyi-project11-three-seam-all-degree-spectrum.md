# Exact all-degree spectrum of three-seam corrections

Let W=F_2^n, n≥3. Consider Boolean functions on W² supported on the three seams s=0, t=0, s=t and pinned to zero at the origin. The [degree-n rigidity theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/e5c2a126786bbc8b84a57c37ae425b743fa33683/research/erdos-project11-low-degree-three-seam-rigidity.md) is the first step in this exact spectrum. Write S=3(2^n−1), the punctured support size. The dimensions at degree at most D are
```
D < n                 : 0
n ≤ D ≤ 2n−3          : 3 Σ_(j=0)^(D−n) binom(n,j) − 1
D = 2n−2              : S−1−2n
D = 2n−1              : S−1
D ≥ 2n                : S.
```
In the middle range, choose three Boolean profiles A,B,C on W of degree at most D−n with A(0)+B(0)+C(0)=0. Their punctured profiles are exactly the three seam restrictions, with no other constraint. For a two-bit output the two scalar choices are independent.

## Why the degree filtration splits

On a binary N-cube, degree ≤D is the orthogonal complement of degree ≤N−D−1 for the pairing that sums pointwise products. For the inclusion, a product of two such polynomials has degree at most N−1, and every monomial that omits a variable has zero sum over the cube. Complementary binomial dimensions give equality. Take N=2n and r=2n−D−1, then restrict the dual test polynomials to the punctured seams.

If r≥2, the restrictions are exactly the span of the common constant and independent nonconstant monomials of degree at most r on each seam. Indeed, any monomial on the diagonal with two or more distinct variables can be supplied by a mixed monomial using both s and t slots; a linear diagonal monomial x_i is supplied by s_i t_i of degree two. These mixed monomials vanish on both axes. The pure monomials on s or t can then be corrected by these diagonal reads to isolate either axis. When r<n, the nonconstant monomials and the constant stay independent on the punctured n-cube: the only possible nonzero polynomial vanishing there is the origin indicator of degree n. For r≥n the nonconstant monomials alone span all functions on the punctured cube, so the localized correction space is zero.

For n≤D≤2n−3, extend each punctured profile to the origin by its parity on the puncture. Each extended profile then has zero total sum. The isolated nonconstant tests plus that parity make it orthogonal to every polynomial of degree ≤r, hence of degree ≤n−r−1=D−n. The common constant test is exactly the balance condition on their values at zero. Conversely one can explicitly glue them as
```
1[t=0] A(s) + 1[s=0] B(t) + 1[s=t] C(s),
```
whose degree is at most D and whose origin is pinned by the balance. At r=1, the dual tests are just one shared constant and 2n independent coordinate reads; at r=0 there is only the shared constant. This proves the final rows of the spectrum.

## Odd rotation or Frobenius

Let a finite odd-order group G act linearly on W, diagonally on W². The same middle-range parameterization commutes with G, so its invariant dimension is 3 dim(RM(D−n,n)^G)−1. Here RM denotes the Boolean polynomial space; evaluation at zero is onto via the constant. If o is the number of G-orbits in the punctured W and f is the dimension of the invariant linear reads on W, the last three invariant dimensions are 3o−1−2f, 3o−1, 3o. This follows by averaging the restriction and dual test spaces (odd order makes averaging a projection); the restricted pairing on invariants is nondegenerate because a paired witness can be averaged. For the full odd Frobenius on F_(2^m)/F_2, f=0: the trace-zero representative identifies W with a complement to the fixed binary line, and the sum of the clock operators on it vanishes. Thus the penultimate degree levels coincide. These are finite localized correction dimensions; they do not settle the global radial repair constraints.
