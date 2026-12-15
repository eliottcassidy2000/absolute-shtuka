# Cauchy coefficients for the complete depth-three Boolean erasure profile

The [source-admissible top-slot erasure fixture](https://github.com/eliottcassidy2000/absolute-shtuka/blob/f600c5022d7987d71add5d60f6ea6cb7f23e87f5/sources/project11-genuine-odd-prime-witt-erasure-maximal-source-arity.md) has signed full interaction 5/12 at the largest allowed Boolean arity. For lower arities in the same fixture, the entire interaction table is one classical generating function. A lower arity can vanish at a specific prime even though both adjacent interactions survive. A base-point shift can restore it.

## Formula

For p≥5 take q=p−j with 2≤j≤p−2. In the same relation ρ=pΣ_i X_i−Z at Witt depth three, take the input values to be large multiples of p³ plus q Boolean increments, and allow their constant sum to be c mod p². Put z=pΣ_i X_i as an integer. The first-stage intact read is zero, while erasing only Witt coordinate number two of z gives the response
```
f(c+s) = (c+s−(c+s)^p)/p mod p,   s=number of Boolean ones.
```
The erased response uses a literal Witt coordinate, not the ordinary top digit of an integer residue. The q-way mixed difference is exactly
```
Δ^q f(c) = [w^j] (1+w)^c · w/((1+w) log(1+w)) mod p.
```
The formula is p-integral in the stated range. At c=0 the coefficient is the signed [Cauchy number of the second kind](https://oerior.uniud.it/wp-content/uploads/2018/12/MerliniSprugnoliVerri2006.pdf) divided by j!.

Indeed the q-th difference of the affine term c+s vanishes. The q-fold difference of (c+s)^p at zero is
```
p! [z^p] e^(cz)(e^z−1)^q
 = p! [z^j] e^(cz) ((e^z−1)/z)^q.
```
Divide by p, use Wilson with the minus sign, and put T=(e^z−1)/z. To degree j<p, T^p≡1 mod p, so replace T^q by T^(−j). The resulting coefficient is the formal residue of e^(cz) dz/(z(e^z−1)^j). Substitute w=e^z−1, i.e. z=log(1+w). The residue becomes the stated coefficient. The same substitution shows the alternative expression
```
Δ^q f(c) = ∫_0^1 binom(c−t,j) dt mod p,
```
where the integral is applied to a rational polynomial before reduction. Its highest coefficient as a polynomial in c is 1/j!, and its denominators are prime to p since j+1<p. In particular at most j of the p shifts are blind. In the unshifted case it is a nonzero rational of sign (−1)^j by the rising-factorial integral. For each fixed j, only finitely many admissible primes can suppress that interaction.

## A blind arity and its repair

For j=2,3,4,5 the unshifted coefficients are 5/12, −3/8, 251/720, −475/1440. Thus at p=251, the 247-way interaction vanishes on the unshifted 247-cube, while the 246-way interaction is 11 and the 248-way one is 31 on their respective cubes. The erased scalar has exact Boolean degree 246 on the unshifted 247-cube: it is symmetric, so every multilinear coefficient of a given order is the same forward difference at zero. Shifting the constant sum by one restores the full 247-way interaction: the new coefficient is the sum of the old j=4 and j=3 coefficients, hence 31 modulo 251.

For the published source fixture at p≥7 still take k=p−1, and use the same sole factor Z, exponent k, and equal weights. There are q+1≤k slots. Adding a bounded offset c to one large positive input does not change the limiting strict source inequalities: point and factor heights are as in the maximal-arity fixture, with fixed relation coefficient heights; all constant terms of the relation remain zero. The true evaluation still vanishes on the whole first-stage cut at the fixture prime, not only on this generator. What changes is the *modified* scalar read after erasure. This does not show that any genuine evaluation misses a carry or that erasure defines an allowed point substitution.

Replay: 5,920 pairs (p,j) with 5≤p≤251 and 2≤j≤p−2. Evaluate f via modular powering modulo p², use in-place forward differences of the residues, and compare with the independent rising-factorial integral modulo p. The sign, the vanishing at (251,4), and the adjoining nonzero interactions agree.

The [ramified Frobenius register](https://github.com/eliottcassidy2000/abstract-structures/tree/main/concepts/ramified-frobenius) emphasizes the named coordinate before a scalar read. Here the sharp diagnostic depends not only on which coordinate is erased but on which interaction order and base-point shift are marked.
