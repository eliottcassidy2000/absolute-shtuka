# Exact census and lifespan of projectively fixed wild fields

Use the [projective Frobenius norm and complement theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/f52b2def609474f7ef88c5c4af382b3663e74787/research/wild-tower-projective-frobenius-norm-and-complement-count.md). Fix odd p, F=Q_p, and E/F unramified of degree h. Write a=v_p(h), u=gcd(h,p−1), and count cyclic totally ramified degree-p^r fields over E whose isomorphism class is fixed by arithmetic Frobenius. Put A_r=Z/p^r.

For each scalar α∈A_r^× with α^h=1, there is exactly **one** projectively fixed surjective unit-character line with that scalar. Its normalized uniformizer values z give distinct fields. Exactly p^s of its fields are Frobenius-fixed, where s=min(r,v_p(α−1)); equivalently these are the z in the annihilator of α−1. Consequently the full count of fixed fields is
```
p^r + (u−1) p^min(a,r−1)
    + Σ_(j=1)^min(a,r−1) φ(p^j) p^(r−j).
```
The terms are respectively the central scalar, scalars whose tame part is nontrivial, and nontrivial wild scalars with trivial tame part. The normalized character for each of these fields has conductor r+1: its unit coefficient is invertible and the unramified trace is surjective on every positive layer.

## The exact persistence bound

For a field at level r with scalar α of **nontrivial wild part** of order p^j, let b be the valuation of its nonzero carry z (set b=∞ for z=0). Its exact maximum level as a Frobenius-fixed extension in the *same* E/F is
```
r + min(a,b) − j.
```
Zero carry attains the scalar's maximum r+a−j; a nonzero carry can make the branch die sooner. A tame-only scalar (including the identity) admits fixed extensions through all levels, with the same Teichmüller scalar. This is a statement about fixed extensions, not about whether they have F-forms; for actual descent the norm equation is a separate test.

For instance E/Q₇ unramified of degree 49 has at level two six nontrivial wild scalars, each with seven fixed fields. Exactly six of those 42 fields (the zero-carry choices) extend to a fixed degree-7³ field, and none extend to degree-7⁴. At level three an extending scalar has wild order 49, which exhausts the available 7-adic part of the base period. This is independent of whether a given carry vanishes.

## Proof

Choose one integral normal-basis generator for E/Q_p and use the perfect trace pairing with log(u/ω(u))/p to write primitive unit characters as coefficients in O_E/p^r. Frobenius permutes the h basis coordinates cyclically. The eigenvector equation for a prescribed scalar α forces those coordinates to be a geometric progression of ratio α (or α⁻¹ according to the action convention). The wrap condition is α^h=1; primitivity makes the initial coordinate a unit, and unique scaling sets it to 1. This normalization is compatible under reduction: it identifies an extension of fields with a compatible extension of normalized pairs (α,z). Fixation of the uniformizer value requires (α−1)z=0. Counting units of each order in the cyclic wild factor of (Z/p^r)^× yields the formula.

Write α as its Teichmüller part times its wild part. When the latter has order p^j>1, its difference from 1 has valuation r−j, and this valuation is unchanged under any lift to level R≥r. The lifted wild order is therefore p^(R−r+j), so α^h=1 at level R holds exactly if R≤r+a−j. For permitted R and nontrivial tame part the carry was already zero and may remain zero. With trivial tame part the old z is divisible by p^j; the valuation of the lifted scalar minus 1 stays r−j, so the new required carry divisibility is p^(R−r+j). A nonzero old z with valuation b<r can be lifted only if b≥R−r+j; for z=0 it can be lifted as zero. Thus the uniform upper bound on R is attained when z=0, but the exact individual lifetime is
```
R_max = r + min(a,b) − j,   b=v_p(z) if z≠0, b=∞ if z=0.
```
For tame-only α the compatible choice is its Teichmüller lift, with zero carry when the tame scalar is nontrivial and arbitrary compatible carry otherwise.

The fixed-field census retains both marks at once: the underlying cyclic orbit of the basis and the annihilator at its uniformizer. The [gluing atlas A07](https://github.com/eliottcassidy2000/abstract-structures/blob/main/cards/kaczynski-observation-gluing-atlas.md) separates the return period from the cokernel; the [central tower note](https://github.com/eliottcassidy2000/absolute-shtuka/blob/a70740bbe9564ef3965e9103dc064f775099e26c/research/wild-cyclic-tower-finite-repair-versus-coherent-descent.md) concerns instead how long already-descended forms persist. These are different finite-level counts.
