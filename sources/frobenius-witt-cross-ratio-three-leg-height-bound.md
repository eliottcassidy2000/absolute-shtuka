# Three cross-ratio legs double the split height decay exponent

The [cross-ratio height bound](frobenius-witt-residual-product-cross-ratio-northcott.md) used a single rational ratio. Keeping its complementary ratio as part of the same named quartet doubles the uniform exponent, without any new local Haar estimates.

Let the split critical bank have g>=6 labelled rational nodes, and let H be the largest multiplicative height among all ordered cross-ratios. With delta=(g−3)/(3(g−1)), for every epsilon>0 the normalized residual product satisfies
```
U <= C_(d,epsilon) H^(-2delta+epsilon).
```
More precisely the same upper bound is C times |abc|^(-delta+epsilon) for any ordered cross-ratio r=a/c in lowest terms, with b=c−a. This is a three-leg height, not a bound involving the radical of abc.

## The joint local register

For a named quartet, the two complementary ratios r and 1−r are ratios of the three possible matching products of bracket coordinates (up to signs). At any finite place, for each clade separately the valuations of the three matching products gain the same increment unless exactly two quartet names belong to the clade. In the exceptional case only one matching product gains one unit per unit of depth. Therefore the spread of the three matching valuations is bounded by L_p, the sum of the charged clade lengths. In particular
```
max(|v_p(r)|, |v_p(1−r)|) <= L_p.
```
For a,b,c pairwise coprime, the left side is precisely v_p(abc), with absolute values of the integers understood. If the place divides c, both ratios have the same negative valuation, and it is charged only once. This is the same labelled-ports principle as the [two-state forest gluing](split-witt-clade-forest-two-state-gluing.md): neither separately optimized marginal replaces the shared comparison.

The [local forest bound](https://github.com/eliottcassidy2000/math/blob/83e8d0d23d3a3e9aeafce7fd9994f8dafe110a14/research/frobenius-witt-graphic-forest-factor-uniform-euler-upper.md) absorbs its polynomial factor into p^(epsilon L_p), exactly as in the first height bound. For any eta in (0,delta), multiplying gives U <= C_(d,eta) (prod_p p^L_p)^(-delta+eta) <= C_(d,eta) |abc|^(-delta+eta).

## Two large archimedean legs

Choose r of height H, so max(|a|,|c|)=H. As a+b=c, at least one of the other two legs has size at least H/2. All three are nonzero integers for four distinct nodes. Thus |abc|>=H²/2, proving the doubled exponent after setting eta sufficiently small. When all three legs have comparable size, this same bound gives decay H^(-3delta+epsilon). One cannot require three large legs from just one ratio: r=1/N has legs 1,N−1,N.

This is a projective height bound for the split toy invariant. The proof sees prime *multiplicity* in abc, not just its support, and therefore supplies no abc inequality or general absolute-shtuka gluing.
