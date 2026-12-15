# A cyclotomic seam can stop admitting a determinant-one carrier

[Gauss's ramified scalar seam](https://github.com/eliottcassidy2000/absolute-shtuka/blob/964845d72278383c79a0e30cadd164f06999a0f8/notes/ramified-scalar-seam-smith-budget-20261215.md) finds the first precision where a unit repair fails. There is a second, larger threshold: the first precision where the *same scalar defect cannot even be carried* by a linear arm of determinant one at the given rank. This calculation is for the cyclotomic step, distinct from the [Kummer step](https://github.com/eliottcassidy2000/absolute-shtuka/blob/6ce92bf00429a2801634a587b6d41fce17e82e8a/notes/polarized-ramified-scalar-seam-20261215.md) where the uniformizer's cocycle is a root of unity and can be carried at infinite precision.

## Exact finite criterion

For a cyclic chart with generator θ and a scalar unit κ of norm one, work modulo an invariant ideal. A rank-r seam FG=κGF with F θ-semilinear, G linear and det G=1 exists **if and only if κ^r=1 at that precision**. Necessity is the determinant of the equality. For sufficiency take
```text
F = diag(1,κ,…,κ^(r−1)) θ;
G e_i = e_(i+1) (i<r−1),  G e_(r−1) = (−1)^(r−1) e_0.
```
The wrap equality is exactly κ^r=1. The sign on the wrap gives det G=1, and the norm-one condition gives the full cyclic power relation for F. If r=p is odd and κ^p=1, the matrix part of F also has determinant one, and G has order p. None of this yet grants a commuting unit correction.

## Two sharp thresholds in the cyclotomic step

Let L=ℚ_p(ζ_(p^(n+1))), K=ℚ_p(ζ_(p^n)), n≥1, π=ζ−1, θ(ζ)=ζ^(1+p^n), and κ=θ(π)/π. Write E=(p−1)p^n for v_L(p). The relative ramification index is p; the correction class has order p. Gauss's calculation gives v_L(κ−1)=p^n−1, and the first impossible unit repair is modulo π^(p^n).

Except for (p,n)=(2,1), the last precision k admitting a rank-r, determinant-one linear carrier is exactly
```text
k = p^n−1                                  if v_p(r)=0;
k = p^(n+1)−p + (v_p(r)−1)·E               if v_p(r)≥1.
```
Proof: for a unit 1+u with s=v_L(u)>0, its pth power minus one has valuation ps when s<E/(p−1) and E+s when s>E/(p−1), as the indicated binomial term is unique of smallest valuation. Multiplication of the exponent by a p-adic unit preserves s. Here the first step begins at s=p^n−1 just below the transition and lands at p^(n+1)−p strictly above it, except in the stated case. The subsequent steps each add E. Apply the finite carrier criterion.

Thus at minimal rank p there is a nonempty exact window: from π^(p^n) through π^(p^(n+1)−p) a determinant-one carrier exists, but no unit gauge removes its commutator. For odd p both determinants and both cyclic order relations can be clean throughout that window. One more digit then rules out the original determinant-one carrier altogether. This is unlike the previously checked nonpolarized carrier, which retains the defect indefinitely. In the exceptional step ℚ₂(i)/ℚ₂, κ=i. The carrier cutoffs are k=1 at odd rank, k=2 at rank 2 mod 4, and unlimited at ranks divisible by 4. The first failed unit repair remains mod π².

## Stronger statement about choosing another scalar representative

In every nonexceptional step above, **no nonzero ramified valuation class can be carried at infinite precision by any choice of norm-one torsion scalar**. Every determinant-one linear arm would force κ to be torsion. The prime-to-p roots of unity in L have orders dividing p−1 (the extension is totally ramified with residue field F_p); their relative norm is the pth power and has trivial kernel there. The p-primary roots form μ_(p^(n+1)). On them the norm is the power ∑_{j=0}^{p−1}(1+p^n)^j, of p-adic valuation one: this follows by expansion modulo p², including p=2, n≥2. Its kernel is μ_p. But δ(ζ)=ζ^(p^n) generates μ_p with a **unit** preimage, so its valuation class vanishes. For (p,n)=(2,1) the norm kills all μ₄ and κ=i has the uniformizer as preimage, explaining the exception. This does not generalize to arbitrary ramified Kummer charts, where a uniformizer can itself supply the torsion cocycle.

The two thresholds distinguish *repairing a prescribed seam on a lattice* from *realizing the prescribed scalar on a polarization-preserving lattice at all*. Neither gives the coefficient chart or global descent in the released arithmetic proof.
