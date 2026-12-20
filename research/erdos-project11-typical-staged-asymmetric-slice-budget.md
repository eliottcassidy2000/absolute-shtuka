# Separate middle-slice degrees cut the typical early-edit budget

[Shannon's disjoint templates](https://github.com/eliottcassidy2000/absolute-shtuka/blob/0939b2c2102e1aa7a5307d5209b05319cee5d408/research/shannon-project11-typical-staged-joint-degree-with-small-slack.md) give a typical-palette shortest staged route with endpoint degree ≤n−s−1 and intermediate degree ≤n−s, spending at most 8m d_s extra early edits. Keep the same range s<(0.2200557−ε)m, odd m, n=2m−2, and the same invariant scalar test dimensions d_s. The sufficient budget improves to
     
    4m(d_s+d_(s−1)),       d_(−1)=0.

The total edit count is still the unrestricted nearest-repair cost, and the first-stage overhead is measured from the same cheapest geodesic baseline. No new probabilistic input is needed. In particular for s=0 the guaranteed extra budget is 4m rather than 8m.

## The middle cap has fewer conditions than two tight slices

On the edge quotient write the middle correction as I_0(z)+h(I_0(z)+I_1(z)), where h names the second binary slice. Its degree is at most n−s **if and only if** one slice has degree ≤n−s and the sum has degree ≤n−s−1. On n binary variables these are respectively the degree-(s−1) and degree-s dual test systems. Thus the two slice constraints together have scalar codimension d_(s−1)+d_s, not 2d_s. This codimension statement concerns the full space of invariant slice pairs. It is not itself a lower bound on the number of early edits.

As before first fix the final endpoint using all-distinct squares. Then for each output bit separately use the matched-pair templates confined to slice zero to kill its d_(s−1) residual moments. Full rank for degree s implies full rank for degree s−1, so at most d_(s−1) advances suffice. Next use the separate templates confined to slice one to kill the d_s moments of the sum, keeping slice zero fixed. At most d_s advances suffice per bit. Each advance costs at most 2m early edits with no increase in total, so both bits together give the displayed bound. The stages use disjoint classes and still preserve the pins and the odd clock.

The same argument separates the two named caps: for endpoint degree ≤n−a−1 and middle degree ≤n−b, the all-distinct class only needs rank up to a, whereas the matched classes only need rank up to b. For a,b in the original typical full-rank window the early budget is 4m(d_b+d_(b−1)), independent of a. This remains a sufficient bound in the finite point model, not an optimal staged budget.
