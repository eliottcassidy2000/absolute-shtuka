# One cubic coordinate reads every normalized digit of a six-address Witt carry orbit

[Parmenides's six-address symmetry and first nontriangular zero](https://github.com/eliottcassidy2000/absolute-shtuka/blob/25bb369ecc0b8300f7cd7d20a2ea14d9221f746a/sources/odd-return-first-nontriangular-witt-carry-p13-order183.md) show that the carry's first nonzero digit is invariant on the orbit. Here a natural unit normalization makes **every digit itself** invariant, and a single integral cubic recurrence computes it without choosing an extension-field root. This is an odd-return-board slice, not the full Project 11 shear.

## The marked cubic

For odd p and z≠0,−1 put x=1, y=z, w=−1−z, and let e_2,e_3 be their second and third elementary symmetric functions. Thus e_2=−(1+z+z²), e_3=−z(1+z). Away from the triangular sites e_2=0, put
```
lambda=e_2/e_3,    J=e_2³/e_3².
```
The three numbers lambda x, lambda y, lambda w are the roots of
```
                  T³ + JT − J.
```
Indeed their sum is zero and their second and third elementary symmetric functions are both J. For the split carry E(z)=1+[z]−[1+z] in the p-typical Witt ring, the normalized packet [lambda]E(z) is the sum of the Teichmüller lifts of the three cubic roots. Permuting x,y,w and resetting the first to 1 permutes that cubic root set and changes no digit. The factor [lambda] is a unit, so the first nonzero digit of this normalized packet is also the first nonzero digit of E. At triangular sites the carry itself is zero by 1+z=−z².

## A scalar recurrence for every digit

For the universal cubic, let S_n be the power sum of its three roots. Then
```
S_0=3, S_1=0, S_2=−2J,
S_n=J(S_(n−3)−S_(n−2))   (n≥3).
```
The i-th normalized Witt coordinate is the reduction of the integral polynomial H_i(J) defined by
```
H_0=0,
p^i H_i = S_(p^i) − Σ_(j<i) p^j H_j^(p^(i−j)).
```
Integrality is not a divisibility assumption on evaluated finite-field residues: the universal addition coordinates of three Teichmüller lifts are symmetric integer polynomials in the three variables, hence integral polynomials in the elementary symmetric functions ([Witt conventions](https://math.mit.edu/~larsh/papers/s03/wittsurvey.pdf)). Substitution of 0,J,J gives the displayed recursion over Z[J]. In particular H_i has degree at most floor(p^i/2). This recovers the normalized higher digits over the field of the orbit parameter, even when the three marked sites live in an extension. It does not recover the individual site or original unnormalized digit without the scale mark.

## First-carry compression and Frobenius

With e_1=0, the coefficient of t^p in −log(1+e_2 t²−e_3 t³) is the power sum divided by p. Hence for p≥5
```
S_p/p = Σ_(2a+3b=p) [ (−1)^a binom(a+b,a)/(a+b) ] e_2^a e_3^b.
```
The denominators are prime to p. Since b is odd, outside the two excluded loci this is a unit times a polynomial in J of degree at most floor((p−5)/6). Thus the six-address problem compresses before any finite-field factorization. If J is rational over F_p and the cubic is separable, its root permutation under Frobenius has type identity, transposition or 3-cycle. The six ordered address ratios have the same action as ordered pairs of distinct cubic roots (regular action outside the degenerate orbits). In the irreducible cubic case every ratio has norm 1, hence odd multiplicative order dividing p²+p+1. For t one of the roots, z=t^p/t has z^((p²+p+1)/3)=J^((p−1)/3) when p≡1 mod 3, since Norm(t)=J. This gives a named order-three test without factoring a sextic.

**At 11:** the generic root parameter is J=1. The normalized cubic factors as (T−9)(T²+9T+5). Its two conjugate roots b,c have b/c+c/b=1, so b/c has order six. The other ratios b/9 and c/9 are conjugate, and cannot both be odd-order because their ratio has order six. This accounts for every member of that generic orbit. At p=5,7 there is no generic factor; p=2,3 are the short direct cases in Parmenides's note.

**At 13:** the generic factor has J=2. The cubic T³+2T−2 is irreducible over F_13, so the six ratios have order dividing 183. A ratio of cubic roots of order three would force their sum-zero triple to be proportional to (1,ω,ω²), contradicting e_2=J≠0. The norm formula gives z^61=2^4=3 mod 13, so order 61 is also impossible. Thus all six have order 183. The normalized second coordinate is **12**: S_13(2)=0 over Z and S_169(2)=2028 mod 13³, so H_2(2)=12 mod 13. No cubic-extension Witt calculation is needed for this digit.

**At 17:** the generic parameters are 10 and 12. At J=10 the cubic is irreducible (check the 17 possible roots). Its ratios have order dividing 307, which is prime, hence have exact order 307. The scalar recurrence gives H_1(10)=0 and H_2(10)=4 mod 17. This is a second explicit nontriangular one-digit delay. The p=13 and 17 second-coordinate claims follow from the recurrence modulo p³; no earliest order or higher-delay census is claimed.

The zero at p=13 is not an intersection point of arbitrary observed jet spaces: the normalization reexpresses precisely this odd-return specialization. In Project 11, replacing a six-address family by the one J-packet is justified only for these carry reads; it is not a shortcut for the retained geometric marks, the joint source certificate, or an integral pivot.
