# The complete local admissibility test for fixed Bézout columns

For marks e₁,e₂,(1,4), fix a primitive column (r,s) and write its integral rows with ra+sb=1 as
```
a=a₀+s t,    b=b₀−r t,    c=a+4b=c₀+(s−4r)t.
```
A prime p obstructs the whole column when every t mod p makes at least one of a,b,c vanish. **There is no obstructing prime if and only if gcd(r+s,6)=1.** In particular exactly one half of primitive columns in growing boxes are admissible. This tests local feasibility in the one-parameter family, not existence of infinitely many prime rows.

## Proof and exact prime-by-prime masks

If s≡0 mod p, the constant a is 1/r mod p; if r≡0, the constant b is 1/s. If s−4r≡0, the constant c is 1/r. Since the column is primitive, the denominators in these statements are nonzero. Thus no form is identically zero mod p, and a nonconstant form excludes at most one parameter. Only p=2 or 3 could obstruct the entire column.

At 2, c and a agree, and all three reads are odd precisely when r+s is odd and the free parity is chosen accordingly. At odd p, the three marked directions have pairwise determinants ±1 or ±4, hence are pairwise independent. Two of the three read forms cannot share a root: that would force (a,b)=(0,0) mod p, contrary to ra+sb=1. The number of forbidden residues is therefore exactly the number of nonzero slopes among s, −r, s−4r. At three, all are nonzero exactly when r+s=0 mod 3, using column primitivity. At an admissible column the number excluded is two at three, one at two, and for p≥5 it is two when p divides rs(s−4r), three otherwise. This gives every local factor without scanning t. Among the three nonzero column classes mod 2, two are good; among the eight nonzero classes mod 3, six are good. The box density conditioned on primitivity is therefore (2/3)(6/8)=1/2, by CRT and the standard Möbius count of primitive pairs.

The only primitive columns for which one read is constant over the integers, up to simultaneous column sign, are (1,0), (0,1), (1,4). Their constant is 1. In particular there is a **third prime-pair direction**, distinct from the two axes: (1,4) gives
```
(a,b)=(1−4t,t),    c=1,    H=4 max(|1−4t|,|t|).
```
Its large valid rows reduce to the prime-pair forms |t| and |4t−1|, but pay the extra column-height factor. All other admissible directions give three genuinely varying forms. Away from a finite initial range in a fixed direction, the marks are equivalent to three primes up to sign whenever H=O(B).

This refines the [bounded-column reduction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/8753330152d09fb9ed0ae8dfbb3b4ea8eb2ba0af/research/euler-three-line-linear-idempotent-height-is-sparse.md) and the [explicit early height bands](https://github.com/eliottcassidy2000/absolute-shtuka/blob/9bd4827286969016129e510930f34b9816593800/research/riemann-shtuka-three-mark-third-height-band.md). For example the excluded opposite-sign height-two columns have sum divisible by 3, while height-three columns can have either row-sign pattern, depending on which signed column is chosen. Local admissibility alone does not provide an all-place projection.
