# Exact two-level gluing premium with unequal digit prices

The [finite-kernel coupling](https://github.com/eliottcassidy2000/absolute-shtuka/blob/196fa19c6df70fe738b11220793da65614a0bc50/research/hadamard-project11-two-level-premium-all-hosts-finite-kernel.md) works between **any two levels**, even nonconsecutive ones, and has a sharp unequal-price form. Let G→Q be a finite abelian surjection with kernel size m, Q nontrivial. Multiply common edge weights by α>0 at the quotient level and β>0 at the upper level. If A,B are the two *unscaled* separate failure weights, and C is the optimal common cost, then

    C ≤ βB + min(αB, α(α+β)A/(α+β/m)),
    C/(αA+βB) ≤ (α+β)² / (α²+αβ(1+1/m)+β²).

The factor is sharp for every α,β. Equal price gives the largest factor for fixed m. This requires proportional edge weights across the two levels, not arbitrary unrelated weight assignments.

Use the same random lift indexed by the class of the quotient correction: it keeps a zero correction difference exactly zero on both levels. A formerly quotient-bad edge now repaired drops in expected cost by α+β/m. Newly quotient-bad edges increase cost by α+β if formerly upper-good, and by α otherwise. Starting from an upper optimum with quotient failure weight O≤B, the two candidates give C≤βB+min(αO,(α+β)A−βO/m). The maximum over O is the first bound. The worst ratio occurs where the two caps coincide, at A/B=(α+β/m)/(α+β), giving the displayed factor.

For equality use m different labels of weight 1 in one fiber, and a single other-fiber label of weight t=(mα+β)/(α+β). Here 1≤t≤m; the separate unscaled optima are t and m. Choosing a main-fiber label costs αt+β(t+m−1)=(α+β)m; choosing the outlier costs the same. Arbitrarily subdividing the parallel paths with fixed per-path prices preserves the example.

In an integral residue tower, picking levels a and a+b gives m=p^b in the simple p-adic scalar model. Thus the gap is controlled by the size of the intervening fiber, not by the absolute depth. This does not cover charging every intermediate level at once, or establish integral descent.
