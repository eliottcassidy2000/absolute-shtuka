# An unconditional subquadratic height bound for every admissible planar mark bank

**Theorem.** Let W be a fixed finite bank of primitive integer columns in Z². Assume that for every prime p there is a row over F_p nonzero on every column. Let H_W(B) be the least max-entry height of a rank-one integral idempotent whose marked reads are units at every prime p≤B. Then **H_W(B)=o(B²)** as B→∞. In particular this improves the quadratic upper bound for the bank e₁,e₂,(1,4). It does not claim a linear or power-saving bound, a single projection at all places, or an absolute shtuka.

The obstruction for any fixed bounded Bézout direction remains the [one-variable prime-pattern condition](https://github.com/eliottcassidy2000/absolute-shtuka/blob/5e0b066d0cb28065ab8f65dbad61449858e5865a/research/three-line-projection-height-prime-pattern-thresholds.md). We do not fix a direction. Instead we arrange several terminal rows in a two-variable prime pattern, then choose one according to a bounded shift of the Bézout column.

## 1. Fix the parity and the terminal rows

Make a fixed unimodular change of coordinates so that (1,1) is a good row modulo 2. This is possible because integral elementary matrices lift GL₂(F₂); the change multiplies max-entry height by a bounded constant in the old coordinates. Write the resulting columns as (α_i,β_i), let S_i=α_i+β_i, and discard duplicates up to sign. Every S_i is odd and nonzero. If the bank is empty or spans a line, a fixed integral projection suffices, so assume two nonparallel columns.

Let Q be the product of odd primes dividing some S_i, with Q=1 if empty. Fix a large dyadic integer D>2Q+1. For each multiple t of Q in [−D+1,0], prepare the row
```
(A_t,B_t) = (b+(t+D)d, b+t d),   b≡1 mod D,  d≡0 mod D.
```
Its ith read is
```
L_(i,t)(b,d) = S_i b + (S_i t + α_i D)d.
```
Require every signed form sgn(S_i)L_(i,t) simultaneously prime. There is no local obstruction:
- At 2 all the reads are odd by construction.
- At any odd prime not dividing Q, choose b=1,d=0 modulo that prime.
- At an odd prime dividing Q, a good row modulo p must have unequal coordinates, since one S_i vanishes. Scale such a good row so that the difference of its two coordinates is D, set b to its second coordinate and d=1 modulo p. All t are 0 modulo p, so the same witness works for the whole bank.
At the odd primes the lattice conditions modulo D impose no restriction.

No two signed forms are proportional over Q. Proportionality would force
```
t−u = D(α_j/S_j − α_i/S_i).
```
The denominator of the difference is odd. Since t−u is integral and D is dyadic, the difference must be integral; since |t−u|<D it must be zero. Then t=u and the two primitive columns coincide up to sign, already removed. Substituting b=1+D z and d=D w gives affine forms with no proportional linear parts. Thus they have finite complexity.

Apply the [Green–Tao linear forms theorem](https://annals.math.princeton.edu/2010/171-3/p08), made unconditional in all finite complexities by the [Green–Tao–Ziegler inverse theorem](https://annals.math.princeton.edu/2012/176-2/p11). For each fixed sufficiently large D and all sufficiently large B it gives prime forms in the fixed positive-area box
```
2B < b < 3B,      B/D² < d < 2B/D² .
```
All requested values then exceed B and are O_W(B): the perturbation away from S_i b is O_W(B/D), uniformly over the finite terminal bank. This use of the prime theorem is at fixed D before taking B to infinity. It requires no uniform estimate in growing complexity.

Since t=0 is in the bank, two nonparallel marks there give distinct absolute prime reads: if their positive S-values differ, the b-term dominates for large fixed D; if these values agree, the nonzero difference of their signed α-values times Dd distinguishes them. Any common divisor of b and d would divide both primes. Thus gcd(b,d)=1.

## 2. Match the Bézout digit to an admissible terminal row

Start with a=b+d, and choose ax+by=1 with |x|≤b/2. Set s=x+y, so b s+d x=1. Replacing (x,y) by (x+j b,y−j(b+d)) changes (x,s) to (x_j,s_j)=(x+j b,s−j d). For |j|≤Q we have
```
x_j ≡ x+j mod D,   s_j ≡ 1 mod D,
|x_j| = O_Q(B),     |s_j| = O_Q(B/D²)+O(1/B).
```
The 2Q+1 consecutive residues x+j have representatives in [−D+1,0] containing a contiguous block of length at least Q: the list wraps at most once. Pick one representative t divisible by Q and the corresponding j. Then
```
x'=(x_j−t s_j)/D,   y'=s_j−x'
```
are integers of size O_Q(B/D). The identity
```
A_t x' + B_t y' = b s_j + d(t s_j + D x') = 1
```
shows that the outer product (x',y')ᵗ(A_t,B_t) is an idempotent. The column is primitive because its pairing with the row is one. Consequently the marked vector's content at any prime equals that of its scalar read, all of which are prime up to sign and have magnitude bigger than B. The max-entry height is O_W(B²/D), with a constant independent of D. For each target fraction choose a fixed large D, then let B grow. This proves the claimed little-o bound.

## Scope and cross-links

The finite bank needs identical admissibility over all residue fields, not only a large-prime cutoff. A fixed prime obstruction already prevents such projections once B reaches that prime. A linear bound would require a very different control on the growing Bézout direction. The result does not quantify how slowly D may grow with B.

Three independent archive mechanisms motivate the construction: [one height](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/shared-height/README.md) asks to reduce the actual marked matrix height rather than just the row; [guarded ternary allocation](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/guarded-ternary-allocation/README.md) preserves a named carry through an ostensibly coarse coordinate; [ramified Frobenius](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/ramified-frobenius/README.md) keeps an integral comparison object instead of independently splitting its scalar reads. These are method parallels, not a theorem identifying the finite construction with arithmetic descent.
