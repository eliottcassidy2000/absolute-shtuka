# All divided-digit erasure thresholds for elementary abelian character lattices

Let G=(C_p)^r, hold the identity value fixed, and write d(x)=(χ(x)−χ(0))/p on the nonidentity projective marks for a rational virtual character χ. To test loss of digit k (k=0 is the first divided digit), the lower divided digits must agree at **all** marks, while all retained values agree as exact integers. The smallest possible erased support is
```
2 p^(r−k−2),   0≤k≤r−2;
1,             k≥r−1.
```
At p=2 this is the [known binary law](https://github.com/eliottcassidy2000/absolute-shtuka/blob/31daf408d06f5641b35f2c5c6ca6eb6133726e41/notes/project-zeros-binary-all-divided-digit-erasure-thresholds.md). In ternary rank four the thresholds are 18,6,2,1. In addition, the complete Smith profile of the normalized character lattice has factor p^(j−1) with multiplicity the coefficient of z^(j(p−1)) in (1+z+…+z^(p−1))^r, for 1≤j≤r. For ternary rank four the multiplicities are 10,19,10,1.

## Exact filtered image

Write ζ for a primitive pth root and π=ζ−1 in the p-adic cyclotomic integer ring O. In the group algebra of the character group over O, the augmentation monomials
```
b_a = product_i (g_i−1)^a_i,     0≤a_i≤p−1
```
are a basis by triangular binomial change of coordinates from the group elements. The Fourier evaluation of b_a at x∈F_p^r is π^|a| times an O-valued function u_a reducing mod π to x^a. The matrix of u_a on the affine grid is unimodular over O: its reduction is the tensor product of the p-point Vandermonde matrices. Thus a Fourier value vector is divisible by π^D exactly when every coefficient of b_a multiplied by π^|a| is divisible by π^D.

Now take D=(k+1)(p−1), so π^D and p^(k+1) generate the same ideal. For a rational virtual character with value zero at the identity and values divisible by p^(k+1), divide by p^(k+1) and reduce. By the basis argument only reduced monomials of degree at most D survive; the constant coefficient is zero. The values are invariant under x↦λx for λ∈F_p^×. Uniqueness of reduced polynomials therefore keeps only degrees divisible by p−1. Conversely, for any such positive monomial of degree |a|, start with p^(k+1−|a|/(p−1)) b_a in the integer group algebra. Its Fourier values are divisible by π^D. Sum its Galois conjugates and multiply by a suitable integer prime to p to normalize the mod-p coefficient. The conjugation sum gives an integral linear combination of orbit characters, all values are now rational integers divisible by p^(k+1), and the reduction of the normalized value is x^a: each conjugate has the same leading polynomial since the degree is a multiple of p−1. The multiplier p−1 is invertible mod p. All orbit characters do come from rational representations of the elementary abelian group by inflation of the cyclotomic representation of C_p.

Every such monomial can be raised to homogeneous degree D without changing its values, by adding multiples of p−1 to one exponent that is already positive. Therefore the digit-k code is exactly the degree-D projective Reed–Muller code. The dimension of this successive divided image counts reduced monomials through degree D and equals the number of Smith losses at most k; differencing gives the stated multiplicities. No other prime appears in the Smith factors: p^r times the indicator of each projective mark lies in the undivided lattice, by the exact construction below.

## Exact integrally supported erasures

The [projective minimum-distance theorem, with corrected proof](https://arxiv.org/abs/2310.03574) gives distance 2p^(r−k−2) at D=(k+1)(p−1)≤(r−1)(p−1). For a matching **integral** witness, choose k independent zero tests ℓ_1=…=ℓ_k=0 and two additional independent forms u,v on that subspace. The virtual character
```
p^(k+1) · product_i 1[ℓ_i=0] · (1[u≠0]−1[v≠0])
```
is a product of inflated regular characters p·1[ℓ_i=0] with the difference of the two complementary virtual characters p·1[u≠0], p·1[v≠0]. It is zero at the identity and zero **as an integer** outside the two punctured hyperplanes inside the common subspace, exactly 2p^(r−k−2) projective marks. This avoids inferring an integral lift supported on the erased set merely from a codeword. At k≥r−1 use r−1 zero tests and one independent nonzero test to isolate one mark, then multiply by the necessary power of p. The rank-one case uses this last construction alone.

This is an integral scalar character comparison, not a proof of a projective Lean lift or absolute reconstruction.
