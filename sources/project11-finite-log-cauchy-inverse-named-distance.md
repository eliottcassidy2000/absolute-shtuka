# Finite-log flow is inverse reciprocal-difference flow

This extends the [23-prime split census](https://github.com/eliottcassidy2000/absolute-shtuka/blob/b847f9fb5db2b79f101df31326e857393adf3375/sources/project11-fully-split-wild-determinant-minimum-at-twenty-three.md) and the [primitive chart](https://github.com/eliottcassidy2000/absolute-shtuka/blob/f122e1d045a6adaf640e588a48fef64a2a191096/sources/project11-hole-flow-antiderivative-and-root-budget.md). It gives an exact named read budget on a fixed support, not an all-prime minimum integer inventory and not the terminal auxiliary-polynomial construction of M05058.

Over F_p, index both axes by the nonzero marked residues, and put
```
K[c,d] = c ell(d/c),  ell(t) = sum_(j=1)^(p-1) t^j/j.
C[c,d] = 1/(c-d) if c≠d, else 0.
```
Both are skew, and **C K = K C = I** on the whole named board. Indeed, K evaluates the canonical zero-constant primitive of the degree-at-most-p−2 interpolant of the population. To check its inverse directly, extend C to all of F_p. For any polynomial f of degree ≤p−1, on the full field the reciprocal-difference operator is f': writing d=c+t, only the linear term in −sum_(t≠0) f(c+t)/t survives, because sum(t^i) vanishes for i=−1 and 1≤i≤p−2, and sum 1=−1. Restricting to f(0)=0 permits deletion of its zero coordinate. In particular the two descriptions use exactly the same marks; multiplication-table quotients in K become additive differences in C.

Writing n=p−1, the monomial basis makes K a weighted cyclic shift with consecutive coefficients 1,1/2,…,1/n. Wilson's theorem gives K^n=−I and characteristic polynomial X^n+1. Since det K=1, Jacobi's complementary-minor identity gives det K[I,I]=det C[I^c,I^c] for every named subset I, including singular restrictions. This is an exact duality for the weighted tournament, not for just the signs of its edges.

## The named code

Let H be the k holes and U the s occupied positions. Write q=Km, where m=0 on H. Once the common hole charge λ is fixed, the difference Δq between two valid reports vanishes on H. Therefore, for the variable coordinates on U,
```
R(z) = sum_(u∈U) Δq_u/(z-u)
```
vanishes at every hole. The numerator over A(z)=∏_(u∈U)(z-u) has degree ≤s−1. Fixing W modulo p requires R(0)=0, since W=Σ q_u/u with the sum here taken over all nonzero residues. Fixing g requires ΣΔq_u=0, dropping the numerator degree by one. Thus when all three marks are fixed, the difference numerators are exactly
```
z B(z) S(z),     B(z)=∏_(c∈H)(z-c),      deg S≤s-k-3.
```
The reverse direction is exact: take residues at U, set Δq=0 on H, and apply C; it produces a population difference vanishing on H and preserving the two other marks.

Hence for s≥k+3 this is a generalized Reed–Solomon difference code of length s, dimension s−k−2, and distance k+3. Each coordinate is S(u) scaled by uB(u)/A'(u) ≠0. Any s−k−2 named clean reads reconstruct the entire residue inventory. With a wrong reports and b erasures among L distinct positions, the sharp uniform bound for the full affine field sector is L≥s−k−2+2a+b, provided L≤s. Proof: any restriction of the scaled evaluation code has distance L−(s−k−2)+1 once L reaches the dimension; if the distance is at most 2a+b, one common transcript follows by erasing b differences and assigning each remaining discrepancy to one of the two candidates. At s=k+1 or k+2, fixing the three marks leaves at most one inventory. Integer nonnegativity/least-residue budget may improve these read bounds on a smaller subset; this claim does not impose them.

At p=23, the 18-packet witness has k=5, s=17 and marks (λ,W,g)=(7,18,1). Its named affine sector has dimension 10 and distance 8: ten clean reads, twelve for one wrong read, and seventeen tolerate three wrong reads plus one erasure. The exact census says the physical minimum sector is much smaller; the general bound is for the affine sector before imposing integer packet cost.

Replay: checked C K = I entrywise at primes 5 through 43 (7,704 entries), and independently recovered all five charges 7, W=18 and g=1 from the 23-inventory.
