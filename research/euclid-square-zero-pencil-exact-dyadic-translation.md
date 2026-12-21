# Exact dyadic threshold for translating all square-zero pencil minors

The [odd-prime equal-scale theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/9fc4b9bf681fa737db35ba32ee83bcdfcae2cd0f/research/square-zero-wild-pencil-all-minors-translation-blindness.md) leaves open p=2, where the linear term of the next-to-last generator need not be a unit. Here is the exact replacement. This is a local matrix model, not a general Skolem result. The distinction from [atlas A05](https://github.com/eliottcassidy2000/abstract-structures/blob/main/cards/kaczynski-observation-gluing-atlas.md) is that an integral marked quotient can distinguish shifts that all polynomial minor ideals forget.

Work over Z/2^h, with n≥3 and k≥1 equal-scale square-zero 2-by-2 blocks of scale 2^s, 0≤s<h, plus n−2k zero singleton blocks. Write d=v₂(δ) for the valuation of a scalar shift. The full pencil minor sequence is unchanged under b↦b+δ precisely when
```
d ≥ max(s, ceil(h/2), h−v₂(n), h−s−1,
        h−sk if n>2k).
```
Omit the final term in the balanced case. In contrast to odd p, s+d=h−1 is possible: take n=4, k=2, h=4, s=1, δ=4. Thus the same matrix-pencil ideals cannot distinguish 2E₁₂+2E₃₄ from 4I+2E₁₂+2E₃₄ mod 16, although the saturated-image quotient reads the shift.

## Proof

Use the preceding paper's monomial generators, valid also at 2:
```
I_r=(2^(sj)b^(r−j): 0≤j≤m),    m=min(k,r,n−r).
```
The first ideal forces d≥s; the coefficient of b^(n−1) in (b+δ)^n forces d≥h−v₂(n). If n is odd that is already d≥h, so assume n even. When n≡2 mod 4 and h≥2 it implies 2d≥h. For h=1 every nonzero shift fails the constant term of the determinant. When 4|n, the coefficient of b^(n−3) in the shifted pure generator of I_(n−1) is binom(n−1,2)δ², with an odd binomial coefficient; this coefficient has to be zero. Thus 2d≥h in every case. If 4|n, shifting the scale generator of that same ideal requires s+d+v₂(n−2)≥h, which is exactly s+d≥h−1. For n≡2 mod 4 this follows already from the determinant condition. If n>2k, I_(k+1) has the generator 2^(sk)b and no constants, giving d+sk≥h.

Conversely d≥s makes any first-order term from a generator j<m legal via the next generator. All terms of order at least two in δ vanish since 2d≥h. There remain only the linear terms from j=m with r>m; they must vanish. If r=n, use d+v₂(n)≥h. If m=n−r≥1, then r−m=2r−n is even, so sm+d+v₂(r−m)≥s+d+1≥h. If m=k and n>2k, use sk+d≥h. The only balanced case with m=k has r=k=m, hence no linear term. If m=r there is no linear term either. This gives inclusion, and shifting back by −δ gives equality.
