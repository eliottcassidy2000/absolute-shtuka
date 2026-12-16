# A fourth complementary Frobenius chart makes the median fiber an invariant-subspace lattice

In the [three-axis normal form](https://github.com/eliottcassidy2000/absolute-shtuka/blob/40a044e0b0a400c3fbbba70a2076bb506a2e8878/notes/cubic-frobenius-all-median-fibers-descended-grassmannian.md), all medians come from a diagonal choice D⊕D. Add a fourth chart, still assuming every pair is complementary in the same 2r-dimensional ambient space. Even in this clean case a new mark is necessary: a linear cross-ratio T. All nontrivial subset meet and join ranks, including quadruple ranks, can agree while one Frobenius orbit has six middle-rank median repairs and another has none.

## Four complementary charts

Normalize the first three charts to the two axes and the diagonal of E⊕E. The fourth is Γ(T), the graph of an invertible T on E with T−I invertible. A candidate W reaches the minimum total rank distance iff it lies on every pair geodesic. In fact each perfect matching of the four comparisons gives the same lower bound 4r, attained at 0 and E⊕E. Equality makes both triangle inequalities in *each* matching tight, hence imposes all six geodesic conditions. The first three force W=D⊕D by the cubic calculation. Splitting also against Γ(T) forces T(D)=D: splitting with one axis gives T(D)⊂D, and invertibility and dimension give equality. Conversely a T-invariant D makes D⊕D split with all four charts. Thus even with identical pair distances, the minimizing lattice records the actual cross-ratio module.

## Four-cycle Frobenius

Let K/k be a quartic finite-field extension, with generator σ. A semilinear Frobenius cycling the two axes, diagonal, and Γ(T) has the form
```
F(x,y)=(b(y),(T−I)b(x)+b(y)),     bTb⁻¹=I−T,
```
where b is invertible and σ-semilinear. The first two chart transitions force the form up to the factor T−I; the third fixes that factor and the fourth gives the displayed conjugation. Conversely these identities suffice for the chart transitions. Multiplying the two alternating block matrices gives
```
F⁴ = T(T−I)·diag(b⁴,b⁴)
```
where the same linear T(T−I) acts on each axis. Hence b⁴=[T(T−I)]⁻¹ is exactly the ordinary ambient descent condition. A minimizing D⊕D descends iff bD=D in addition to TD=D. This is a marked joint invariant-subspace test, not the full Grassmannian that occurs in the cubic case.

## Two exact carriers whose entire subset rank decks agree

Take k=F₅, K=F₆₂₅, and r=2. Any F as above with F⁴=1 is linearly conjugate to coefficient Frobenius by finite Galois descent, so both examples give genuine quartic coefficient orbits.

1. **Six middle-rank repairs:** T=3I and b=σ coordinatewise. Then I−T=T and T(T−I)=I. Every σ-invariant line D is allowed. There are six such lines over F₅, giving six descended medians of rank 2 in addition to the unique ranks 0 and 4.
2. **No middle-rank repairs:** T=diag(2,4). Let S swap the two coordinates and choose β∈K× of norm 3 to k; finite-field norm surjectivity gives such a β. Set b=βSσ. Then bTb⁻¹=I−T and b⁴=3I=[T(T−I)]⁻¹. The only T-invariant lines are the coordinate lines and b swaps them. The only descended medians are ranks 0 and 4.

Both orbits have four distinct rank-two charts. For every subset of size at least two, the meet is zero and join is the entire rank-four space. Thus every individual, pair, triple, **and quadruple** meet/join rank agrees; the price agrees as well (each descended median has rank distance 2 to each chart). Yet the repair count and admissible repair ranks differ. The missing datum is the named cross-ratio and its Frobenius action. This is a finite same-prime calculation, not a statement about arbitrary quartic orbits, cross-prime gluing or the existence of an absolute shtuka.
