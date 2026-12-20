# Low-degree corrections on the three radial seams are rigid

[The corner-tape seam calculation](https://github.com/eliottcassidy2000/abstract-structures/blob/878bb22c4195dea1e95d563b76d43625d7af68c5/abstract-concepts/witt-radial-corner-tape-degree-seams.md) aligns two palettes off the three seams s=0, t=0, s=t using a correction of degree at most n=m−1 on W², W=F_2^n. Which further corrections can change only those seams without increasing that degree?

For n≥3, a Boolean function supported on the union of the three seams, pinned to zero at (0,0), has degree at most n **exactly** when it is constant on each punctured seam and the three constants sum to zero. In particular no nonzero seam-only correction has smaller degree. There are four choices for a scalar and sixteen choices for a two-bit label. These lowest-degree choices automatically commute with the diagonal Frobenius. This is a statement about localized corrections, not arbitrary degree-n repairs or exact nearest costs.

## The top two coefficient levels see the seams

Use binary coordinates and the unique squarefree polynomial of f(s,t). Let the punctured-seam values be a(s)=f(s,0), b(t)=f(0,t), c(s)=f(s,s) for nonzero arguments. For fixed s≠0, only t=0,s may contribute. The coefficient of the full t monomial is the XOR of all those values, so it is a(s)+c(s). If total degree is at most n, that coefficient is constant in s, say p.

The coefficient of the product of all t coordinates except j is the XOR over t with t_j=0. For s≠0 this is
     
    a(s)+(1+s_j)c(s) = p+s_j c(s).

The coefficient is affine in s because it has t degree n−1. After subtracting p it vanishes at every nonzero s with s_j=0. Those points affinely span the hyperplane s_j=0 when n≥3, so it is a scalar multiple of s_j. In particular c(s) is constant over all s with s_j=1. Intersecting any two such sets shows that c is one constant on all nonzero s. Then a is also constant. Interchanging s and t gives the same conclusion for b. At s=0 the full t coefficient is b because the origin is pinned to zero and the punctured seam has odd cardinality. Thus b=p=a+c.

Conversely the sum of the three seam indicators multiplied by their corresponding constants has degree at most n and vanishes at the origin precisely when the constants sum to zero. Any nonzero triple has at least one nonzero constant; among a+b, b+c, a+c at least one is nonzero. Equivalently, the full degree-n monomial along one row or column slice has a nonzero coefficient (the pinned seam has an odd number of identical nonzero values). Hence a nonzero permitted correction has exact degree n. Both output bits obey the scalar result independently.

For F_32, this means that after off-seam alignment one cannot use a degree-four seam patch to treat two orbits on the same punctured seam differently. The only degree-four patches shift complete seams with balanced XOR. Higher-degree patches or corrections that also alter the off-seam system are not classified here.
