# Freezing the binary leg can merge the constant and wild Skolem blocks

In the [Project 03 grouping source, M10217 lines 48–65](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-03/src/P/M10217.lean#L48-L65), equal L-th powers of bases are grouped before discarding identically zero coefficient polynomials. Compare the [distinct pointwise coefficient test](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-03/src/P/M28172.lean#L49-L59). The [reading edition f437404](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/f43740422600d2ee86e973ff98fc44bd437d142e/Guides/SkolemProblem.md) is unchanged, and the [MIT verification ledger](https://math.mit.edu/~drew/alpoge-anon-claude/index.html) links the checked source. This note does not rebuild Lean or identify the geometric shtuka.

In the [affine parity-wheel specimen](https://github.com/eliottcassidy2000/absolute-shtuka/blob/5f694929fc76d038754752b3d23734794b3be2e5/research/heraclitus-project03-skolem-affine-zero-tape-alias-and-distance.md), freeze the binary prime by an even stride, and let the visible odd primes be ℓ and the primes dividing M, where ℓ is the odd prime used for precision, M is squarefree, and ℓ does not divide M. Let C be the frozen sign. Define
```
a=C ∏_(p|M)(1−2/p),   c=(1−a)/2,    v=ord_ℓ(a).
```
In a tame splitting ring the trivial M-character block is the ℓ-cycle c+a·1_[n=r], for the marked residue r at ℓ. For nontrivial tame characters of conductor q|M their valuations are v(q)=Σ_(p|M,p∤q) ord_ℓ(p−2), just as in the [unrestricted-stride odd visibility theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/289f3e56d667ef460e5cb8bf9602b15f412785d3/research/heraclitus-project03-skolem-odd-prime-visibility-with-wild-block.md). Each visible such character forces all ℓ root copies.

Over ℤ/ℓ^k the exact recurrence order is
```
d₀(k) + ℓ Σ_(q|M,q>1,v(q)<k) φ(q),
d₀(k)=1                         if k≤v,
      ℓ−1                       if k>v and a+ℓc ≡0 mod ℓ^(k−v) and v>0,
      ℓ                         otherwise.
```
Multiplying the whole sequence by a unit geometric progression preserves this order by rescaling the shift.

## The merged block

Translate r to zero and use cyclic convolution in R[X]/(X^ℓ−1), writing S=1+X+⋯+X^(ℓ−1). A shift polynomial P annihilates the block exactly when aP+cP(1)S vanishes. Reduce P to degree less than ℓ. When k≤v the block is a unit constant. For k>v coefficient differences force all coefficients of the reduced polynomial to agree mod ℓ^(k−v). In particular no monic polynomial of degree below ℓ−1 works. At degree ℓ−1 write P=S+ℓ^(k−v)Q, with deg Q<ℓ−1. The one remaining equation is
```
a+ℓc + cℓ^(k−v)Q(1)=0 mod ℓ^k.
```
If v>0, c is a unit and this is soluble exactly under the stated congruence. If v=0, a+ℓc is a unit and there is no solution. In either case X^ℓ−1 works. For the combined lower bound, any annihilator reduced mod ℓ must have the claimed multiplicity at 1: a nonzero remainder proportional to S when d₀=ℓ could be normalized to a monic degree-(ℓ−1) relation, which was excluded. At the other distinct tame roots the standard nonzero cyclic-sum test gives multiplicity ℓ. The projectors use E^ℓ and split M, so their denominator is a unit. Multiply the monic trivial-block relation by the full-length visible wild factors, grouped by conductors to stay over the base ring. This attains the sum of the required multiplicities.

For D=30 and ℓ=3, restricting to even n gives a=−3/5 and a+3c=9/5. The total orders at precisions 3,9,27,81 are 13,14,14,15. Restricting to odd n instead gives a=3/5 and a+3c=6/5; its orders are 13,14,15,15. Both have identical nontrivial conductor counts; the extra precision step comes solely from the merged constant and wild block. Thus a root-collision grouping can affect the recurrence order even when the visible-root inventory off the merged block stays fixed. No general Skolem or absolute-shtuka assertion follows.
